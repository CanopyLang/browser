// Canopy Browser FFI -- Browser program setup, DOM operations, navigation, and events
//
// Imported in Browser modules via:
//   foreign import javascript "external/browser.js" as BrowserFFI


// ============================================================================
// ELEMENT PROGRAM
// ============================================================================


/**
 * Initialize an element program that renders into a specific DOM node.
 *
 * Accepts init, view, update, and subscriptions as individual curried
 * arguments rather than a record. This avoids field-name minification
 * mismatches when called from optimised Canopy builds: field names on
 * Canopy records are renamed to short identifiers in production mode,
 * so passing individual functions keeps the FFI boundary clean.
 *
 * The remaining three arguments (flagDecoder, debugMetadata, args) are
 * supplied by the Canopy platform runtime, not by user code.
 *
 * @canopy-type a -> b -> c -> d -> e
 * @name element
 */
var element = F4(function(init, view, update, subscriptions)
{
	return F3(function(flagDecoder, debugMetadata, args)
	{
		return _Platform_initialize(
			flagDecoder,
			args,
			init,
			update,
			subscriptions,
			function(sendToApp, initialModel) {
				var domNode = args['node'];
				var currNode = _VirtualDom_virtualize(domNode);

				return _Browser_makeAnimator(initialModel, function(model)
				{
					var nextNode = view(model);
					domNode = _VirtualDom_update(domNode, currNode, nextNode, sendToApp);
					currNode = nextNode;
				});
			}
		);
	});
});


// ============================================================================
// DOCUMENT PROGRAM
// ============================================================================


/**
 * Internal document program helper used by `application`.
 *
 * Accepts an impl JS object with {init, view, update, subscriptions, setup}
 * fields. Called only from JavaScript (never directly from Canopy code), so
 * field-name minification is not a concern here.
 *
 * @canopy-type a -> b
 * @name document
 */
var document_ = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.setup && impl.setup(sendToApp);
			var view = impl.view;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				var doc;
				_VirtualDom_divertHrefToApp_push(divertHrefToApp);
				try
				{
					doc = view(model);
					var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
					bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
					currNode = nextNode;
				}
				finally { _VirtualDom_divertHrefToApp_pop(); }
				(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
			});
		}
	);
});


/**
 * Initialize a document program that controls the entire page.
 *
 * Accepts init, view, update, and subscriptions as individual curried
 * arguments rather than a record, for the same reason as `element`: field
 * names on Canopy records are minified in production builds, so passing
 * individual functions keeps the FFI boundary clean.
 *
 * The remaining three arguments (flagDecoder, debugMetadata, args) are
 * supplied by the Canopy platform runtime, not by user code.
 *
 * @canopy-type a -> b -> c -> d -> e
 * @name documentProgram
 */
var documentProgram = F4(function(init, view, update, subscriptions)
{
	return F3(function(flagDecoder, debugMetadata, args)
	{
		return _Platform_initialize(
			flagDecoder,
			args,
			init,
			update,
			subscriptions,
			function(sendToApp, initialModel) {
				var title = _VirtualDom_doc.title;
				var bodyNode = _VirtualDom_doc.body;
				var currNode = _VirtualDom_virtualize(bodyNode);
				return _Browser_makeAnimator(initialModel, function(model)
				{
					var doc;
					_VirtualDom_divertHrefToApp_push(null);
					try
					{
						doc = view(model);
						var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
						bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
						currNode = nextNode;
					}
					finally { _VirtualDom_divertHrefToApp_pop(); }
					(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
				});
			}
		);
	});
});


// ============================================================================
// ANIMATION LOOP
// ============================================================================


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


/**
 * Create an animation loop that batches model updates into animation frames.
 *
 * Uses requestAnimationFrame to coalesce multiple synchronous model updates
 * into a single render pass. Tracks three states: NO_REQUEST (idle),
 * PENDING_REQUEST (update scheduled), and EXTRA_REQUEST (trailing frame to
 * ensure final state is rendered).
 *
 * @canopy-type model -> (model -> ()) -> (model -> Bool -> ())
 * @name makeAnimator
 */
function _Browser_makeAnimator(model, draw)
{
	var state = 0; /* NO_REQUEST */
	var drawing = false;

	function drawNow()
	{
		drawing = true;
		_Browser_safeDraw(draw, model);
		drawing = false;
	}

	// The state is set before drawing: a message sent by the drawing itself sets
	// it to PENDING_REQUEST again, so that message is drawn in the next frame.
	function updateIfNeeded()
	{
		if (state === 2 /* EXTRA_REQUEST */)
		{
			state = 0 /* NO_REQUEST */;
			return;
		}
		_Browser_requestAnimationFrame(updateIfNeeded);
		state = 2 /* EXTRA_REQUEST */;
		drawNow();
	}

	drawNow();

	return function(nextModel, isSync)
	{
		model = nextModel;

		// Removing a focused element sends its blur event while drawing. A draw
		// inside a draw would patch the DOM with a stale tree, so that one waits.
		if (isSync && !drawing)
		{
			state === 1 /* PENDING_REQUEST */ && (state = 2 /* EXTRA_REQUEST */);
			drawNow();
			return;
		}

		state === 0 /* NO_REQUEST */ && _Browser_requestAnimationFrame(updateIfNeeded);
		state = 1 /* PENDING_REQUEST */;
	};
}


/**
 * Safely call the draw function, catching and reporting errors to prevent
 * an infinite requestAnimationFrame loop. Without this, a virtual DOM error
 * would cause the animation loop to re-throw on every frame, consuming CPU
 * and flooding the console.
 */
function _Browser_safeDraw(draw, model)
{
	try { draw(model); }
	catch (e) { console.error('Canopy draw error:', e); }
}


// ============================================================================
// LINKS
// ============================================================================


/**
 * The absolute URL an application has to handle when a link is clicked, or
 * null when the click is the browser's: no destination, a download, another
 * window, a modifier key, or a click whose default the view already prevented.
 * Reads attributes, because `href` and `target` of an SVG link are objects.
 */
function _Browser_linkToDivert(domNode, event)
{
	var href = domNode.getAttribute('href') || domNode.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
	var target = domNode.getAttribute('target');
	if (!href
		|| event.defaultPrevented
		|| event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
		|| event.button >= 1
		|| target && target.toLowerCase() !== '_self'
		|| domNode.hasAttribute('download'))
	{
		return null;
	}
	try { return new URL(href, domNode.baseURI).href; }
	catch (e) { return typeof domNode.href === 'string' ? domNode.href : href; }
}


// ============================================================================
// APPLICATION PROGRAM
// ============================================================================


/**
 * Initialize a full application program with URL management.
 *
 * Accepts init, view, update, subscriptions, onUrlRequest, and onUrlChange
 * as individual curried arguments (plus urlFromString) rather than a record.
 * This prevents field-name minification mismatches when called from optimised
 * Canopy builds, where record field names are renamed to short identifiers.
 *
 * @canopy-type a -> b -> c -> d -> e -> f -> g -> h
 * @name application
 */
var application = F7(function(urlFromString, init, view, update, subscriptions, onUrlRequest, onUrlChange)
{
	function getUrl() {
		var parsed = urlFromString(_VirtualDom_doc.location.href);
		if (parsed.a) { return parsed.a; }

		// Graceful fallback: construct a minimal Url record from location properties
		// rather than crashing the entire application on parse failure.
		var loc = _VirtualDom_doc.location;
		var protocol = loc.protocol === 'https:' ? (__canopy_debug ? { $: 'Https' } : { $: 1 }) : (__canopy_debug ? { $: 'Http' } : { $: 0 });
		var port_ = loc.port ? _Maybe_Just(parseInt(loc.port, 10)) : _Maybe_Nothing;
		return {
			protocol: protocol,
			host: loc.hostname || 'localhost',
			port_: port_,
			path: loc.pathname || '/',
			query: loc.search ? _Maybe_Just(loc.search.slice(1)) : _Maybe_Nothing,
			fragment: loc.hash ? _Maybe_Just(loc.hash.slice(1)) : _Maybe_Nothing
		};
	}

	var key = function() { key.__sendToApp && key.__sendToApp(onUrlChange(getUrl())); };

	return document_({
		setup: function(sendToApp)
		{
			key.__sendToApp = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				var href = _Browser_linkToDivert(domNode, event);
				if (href !== null)
				{
					event.preventDefault();
					var curr = getUrl();
					var next = urlFromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.protocol === next.protocol
							&& curr.host === next.host
							&& curr.port_.a === next.port_.a
						)
							? { $: __canopy_debug ? 'Internal' : 0, a: next }
							: { $: __canopy_debug ? 'External' : 1, a: href }
					));
				}
			});
		},
		init: function(flags)
		{
			return A3(init, flags, getUrl(), key);
		},
		view: view,
		update: update,
		subscriptions: subscriptions
	});
});


// ============================================================================
// NAVIGATION
// ============================================================================


/**
 * Navigate the browser history by a relative number of steps.
 *
 * Wraps history.go(n) in a command. A positive n goes forward, negative goes
 * back. The application hears about it from `popstate`, once the browser has
 * moved; before that the URL is still the old one. A value of 0 is a no-op.
 *
 * @canopy-type a -> b -> Int -> c
 * @name go
 */
var go = F3(function(taskPerform, key, n)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function() {
		n && history.go(n);
	}));
});


/**
 * Push a new URL onto the browser history stack.
 *
 * Uses history.pushState to change the URL without triggering a page load.
 * Creates a new history entry that the user can navigate back to. After
 * pushing, triggers the key callback to notify the application.
 *
 * @canopy-type a -> b -> String -> c
 * @name pushUrl
 */
var pushUrl = F3(function(taskPerform, key, url)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});


/**
 * Replace the current URL in the browser history.
 *
 * Uses history.replaceState to change the URL without creating a new history
 * entry. Useful for search parameters or other transient state that should
 * not pollute the back button history. Triggers the key callback afterward.
 *
 * @canopy-type a -> b -> String -> c
 * @name replaceUrl
 */
var replaceUrl = F3(function(taskPerform, key, url)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});


// ============================================================================
// GLOBAL EVENT LISTENERS
// ============================================================================


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;


/**
 * Attach a global event listener to a DOM node (document or window).
 *
 * Spawns a process that listens for the named event on the given node.
 * When the event fires, the sendToSelf callback is invoked with the event
 * object as a Json.Decode.Value (wrapped in debug builds, like every other
 * Value, so decodeEvent can treat it the same as a Value built in Canopy).
 * Uses passive listeners where supported for better scroll
 * performance. Returns a Task that resolves to the process ID.
 *
 * @canopy-type a -> String -> (Json.Decode.Value -> b) -> c
 * @name on
 */
var on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(_Json_wrap(event))); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});


/**
 * Attempt to decode a JSON event using a decoder.
 *
 * Runs the provided JSON decoder against an event Value (see `on`). Returns
 * Just msg on successful decode, Nothing on failure. Used by the event
 * effect manager to filter and transform raw events into application messages.
 *
 * @canopy-type Json.Decode.Decoder msg -> Json.Decode.Value -> Maybe msg
 * @name decodeEvent
 */
var decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, _Json_unwrap(event));
	return _Result_isOk(result) ? _Maybe_Just(result.a) : _Maybe_Nothing;
});


// ============================================================================
// PAGE VISIBILITY
// ============================================================================


/**
 * Detect the vendor-prefixed visibility API property names.
 *
 * Different browsers use different property names for the Page Visibility API.
 * This function detects the correct property names for the current browser,
 * returning a record with `hidden` (the property name) and `change` (the
 * event name). Checks standard, moz, ms, and webkit prefixes.
 *
 * @canopy-type () -> { hidden : String, change : String }
 * @name visibilityInfo
 */
function visibilityInfo(_v)
{
	return (typeof _Browser_doc.hidden !== 'undefined')
		? { hidden: 'hidden', change: 'visibilitychange' }
		:
	(typeof _Browser_doc.mozHidden !== 'undefined')
		? { hidden: 'mozHidden', change: 'mozvisibilitychange' }
		:
	(typeof _Browser_doc.msHidden !== 'undefined')
		? { hidden: 'msHidden', change: 'msvisibilitychange' }
		:
	(typeof _Browser_doc.webkitHidden !== 'undefined')
		? { hidden: 'webkitHidden', change: 'webkitvisibilitychange' }
		: { hidden: 'hidden', change: 'visibilitychange' };
}


// ============================================================================
// ANIMATION FRAMES
// ============================================================================


/**
 * Request a single animation frame callback.
 *
 * Returns a scheduler binding that resolves with the current timestamp
 * (in milliseconds since epoch) on the next animation frame. The binding
 * provides a cancellation function that calls cancelAnimationFrame.
 *
 * @canopy-type () -> Task x Int
 * @name rAF
 */
function rAF(_v)
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


/**
 * Get the current time in milliseconds since epoch.
 *
 * Returns a scheduler binding that immediately resolves with Date.now().
 * Used by the animation manager to capture the initial time when starting
 * animation frame subscriptions.
 *
 * @canopy-type () -> Task x Int
 * @name now
 */
function now(_v)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}


// ============================================================================
// DOM NODE OPERATIONS
// ============================================================================


/**
 * Find a DOM element by ID and perform an operation on it.
 *
 * Schedules a DOM lookup on the next animation frame to ensure the DOM is
 * up to date. If the element is found, runs doStuff and succeeds with the
 * result. If not found, fails with a NotFound error containing the ID.
 *
 * @canopy-type String -> (a -> b) -> c
 * @name withNode
 */
function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = _Browser_getById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail({ $: __canopy_debug ? 'NotFound' : 0, a: id })
			);
		});
	});
}


/**
 * Perform an operation with the window object on the next animation frame.
 *
 * Schedules a callback on the next animation frame that runs the provided
 * function and succeeds with its return value. Used for viewport queries
 * that need consistent timing with rendering.
 *
 * @canopy-type (() -> a) -> b
 * @name withWindow
 */
function withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// ============================================================================
// FOCUS AND BLUR
// ============================================================================


/**
 * Call a DOM method by name on an element found by ID.
 *
 * Looks up a DOM node by its ID and calls the named method (e.g. "focus"
 * or "blur") on it. Returns a Task that succeeds with unit on success or
 * fails with NotFound if the element ID does not exist in the DOM.
 *
 * @canopy-type String -> String -> a
 * @name call
 */
var call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});


// ============================================================================
// SCROLL INTO VIEW
// ============================================================================


/**
 * Scroll a DOM element into the visible area of the browser window.
 *
 * Looks up the element by ID and calls scrollIntoView() on it. Fails with
 * NotFound if the element ID does not exist in the DOM.
 *
 * @canopy-type String -> a
 * @name scrollIntoView
 */
function scrollIntoView(id)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollIntoView();
		return _Utils_Tuple0;
	});
}


// ============================================================================
// WINDOW VIEWPORT
// ============================================================================


/**
 * Get the current browser viewport dimensions and scroll position.
 *
 * Returns a Viewport record containing the full scene dimensions (total
 * scrollable area) and the viewport dimensions (visible area) with its
 * current scroll offset. Scene size is the maximum of body and
 * documentElement measurements.
 *
 * @canopy-type () -> { scene : { width : Float, height : Float }, viewport : { x : Float, y : Float, width : Float, height : Float } }
 * @name getViewport
 */
function getViewport(_v)
{
	return {
		scene: _Browser_getScene(),
		viewport: _Browser_getWindowViewport()
	};
}


/**
 * Get the total scene dimensions of the document.
 *
 * Calculates the full scrollable area by taking the maximum of various
 * width/height measurements from document.body and document.documentElement.
 * This accounts for browser differences in how they report document size.
 *
 * @canopy-type () -> { width : Float, height : Float }
 * @name getScene
 */
function _Browser_getScene(_v)
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	var m = _Browser_measure;
	return {
		width: Math.max(m(body, 'scrollWidth'), m(body, 'offsetWidth'), m(elem, 'scrollWidth'), m(elem, 'offsetWidth'), m(elem, 'clientWidth')),
		height: Math.max(m(body, 'scrollHeight'), m(body, 'offsetHeight'), m(elem, 'scrollHeight'), m(elem, 'offsetHeight'), m(elem, 'clientHeight'))
	};
}


/**
 * A numeric measurement of a node, or 0 when the node or the measurement is
 * missing: a host without a laid-out document (canopy/native's document stub,
 * a headless runtime) reports an empty scene and viewport instead of throwing.
 */
function _Browser_measure(node, key)
{
	var value = node ? node[key] : undefined;
	return typeof value === 'number' ? value : 0;
}


/**
 * The current window viewport: scroll offset and visible size.
 */
function _Browser_getWindowViewport()
{
	var elem = _Browser_doc.documentElement;
	return {
		x: _Browser_measure(_Browser_window, 'pageXOffset'),
		y: _Browser_measure(_Browser_window, 'pageYOffset'),
		width: _Browser_measure(elem, 'clientWidth'),
		height: _Browser_measure(elem, 'clientHeight')
	};
}


/**
 * The element with this id, or null (also on a host whose document cannot
 * look elements up, such as canopy/native's document stub).
 */
function _Browser_getById(id)
{
	return typeof _Browser_doc.getElementById === 'function' ? _Browser_doc.getElementById(id) : null;
}


/**
 * Set the browser window's scroll position.
 *
 * Scrolls the window to the given x,y coordinates on the next animation
 * frame. Returns a Task that succeeds with unit after scrolling.
 *
 * @canopy-type Float -> Float -> a
 * @name setViewport
 */
var setViewport = F2(function(x, y)
{
	return withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});


// ============================================================================
// ELEMENT VIEWPORT
// ============================================================================


/**
 * Get the viewport information for a specific scrollable DOM element.
 *
 * Looks up the element by ID and returns its scene (scrollWidth/scrollHeight)
 * and viewport (scrollLeft/scrollTop/clientWidth/clientHeight) dimensions.
 * Fails with NotFound if the element ID does not exist.
 *
 * @canopy-type String -> a
 * @name getViewportOf
 */
function getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			scene: {
				width: node.scrollWidth,
				height: node.scrollHeight
			},
			viewport: {
				x: node.scrollLeft,
				y: node.scrollTop,
				width: node.clientWidth,
				height: node.clientHeight
			}
		};
	});
}


/**
 * Set the scroll position of a specific DOM element.
 *
 * Looks up the element by ID and sets its scrollLeft and scrollTop to the
 * given x,y coordinates. Fails with NotFound if the element does not exist.
 * Values are clamped by the browser to stay within the scrollable range.
 *
 * @canopy-type String -> Float -> Float -> a
 * @name setViewportOf
 */
var setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});


// ============================================================================
// ELEMENT POSITION
// ============================================================================


/**
 * Get the position and size of a DOM element relative to the page.
 *
 * Looks up the element by ID and uses getBoundingClientRect to get its
 * position and size. Returns a record with the scene dimensions, viewport
 * position and size, and the element's absolute position and size (including
 * margins). Element coordinates are adjusted for the current scroll offset.
 *
 * @canopy-type String -> a
 * @name getElement
 */
function getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var viewport = _Browser_getWindowViewport();
		return {
			scene: _Browser_getScene(),
			viewport: viewport,
			element: {
				x: viewport.x + rect.left,
				y: viewport.y + rect.top,
				width: rect.width,
				height: rect.height
			}
		};
	});
}


// ============================================================================
// PAGE LOAD AND RELOAD
// ============================================================================


/**
 * Reload the current page.
 *
 * Forces a full page reload. When skipCache is true, bypasses the browser
 * cache. This command never completes (the page is unloading), so it
 * resolves with Never.
 *
 * @canopy-type a -> Bool -> b
 * @name reload
 */
var reload = F2(function(taskPerform, skipCache)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
});


/**
 * Navigate to a new URL, triggering a full page load.
 *
 * Sets window.location to the given URL. If Firefox throws
 * NS_ERROR_MALFORMED_URI for an invalid URL, falls back to reloading
 * the current page to maintain consistent cross-browser behavior.
 * This command never completes (the page is unloading).
 *
 * @canopy-type a -> String -> b
 * @name load
 */
var load = F2(function(taskPerform, url)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function(callback)
	{
		if (_VirtualDom_isScriptUri(url)) { return; }
		try
		{
			// setting a URL that only has another fragment loads nothing
			var loc = _VirtualDom_doc.location;
			var here = loc.href.split('#')[0];
			_Browser_window.location = url;
			if (url.indexOf('#') >= 0 && new URL(url, _VirtualDom_doc.baseURI).href.split('#')[0] === here) { loc.reload(); }
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
});


// ============================================================================
// WINDOW APIS — TITLE, FULLSCREEN, POINTER LOCK, SCROLL RESTORATION
// ============================================================================


/**
 * Set the document title shown in the browser tab.
 *
 * Schedules the assignment on the next animation frame for consistent
 * timing with other DOM operations.
 *
 * @canopy-type String -> a
 * @name setTitle
 */
var setTitle = function(title)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			_Browser_doc.title = title;
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
};


/**
 * Get the current document title.
 *
 * @canopy-type a
 * @name getTitle
 */
var getTitle = withWindow(function()
{
	return _Browser_doc.title;
});


/**
 * Request fullscreen mode for the element with the given ID.
 *
 * Silently ignored if the element is not found or the API is unavailable.
 *
 * @canopy-type String -> a
 * @name requestFullscreen
 */
var requestFullscreen = function(id)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			var node = _Browser_getById(id);
			if (node && node.requestFullscreen)
			{
				node.requestFullscreen();
			}
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
};


/**
 * Exit fullscreen mode. No-op if not currently fullscreen.
 *
 * @canopy-type a
 * @name exitFullscreen
 */
var exitFullscreen = withWindow(function()
{
	if (_Browser_doc.exitFullscreen)
	{
		_Browser_doc.exitFullscreen();
	}
	return _Utils_Tuple0;
});


/**
 * Lock the mouse pointer to the element with the given ID.
 *
 * Silently ignored if the element is not found or the API is unavailable.
 *
 * @canopy-type String -> a
 * @name lockPointer
 */
var lockPointer = function(id)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			var node = _Browser_getById(id);
			if (node && node.requestPointerLock)
			{
				node.requestPointerLock();
			}
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
};


/**
 * Release the pointer lock. No-op if the pointer is not locked.
 *
 * @canopy-type a
 * @name unlockPointer
 */
var unlockPointer = withWindow(function()
{
	if (_Browser_doc.exitPointerLock)
	{
		_Browser_doc.exitPointerLock();
	}
	return _Utils_Tuple0;
});


/**
 * Set the history scroll restoration mode to "auto" or "manual".
 *
 * @canopy-type String -> a
 * @name setScrollRestoration
 */
var setScrollRestoration = function(mode)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			if (_Browser_window.history && _Browser_window.history.scrollRestoration !== undefined)
			{
				_Browser_window.history.scrollRestoration = mode;
			}
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
};


/**
 * Get a MediaQueryList for the given CSS media query string.
 *
 * The returned object is an EventTarget and accepts addEventListener /
 * removeEventListener, making it usable as the "node" argument in the
 * Browser.Events effect manager.
 *
 * @canopy-type String -> b
 * @name matchMedia
 */
var matchMedia = function(query)
{
	return _Browser_window.matchMedia(query);
};


// ============================================================================
// DOCUMENT AND WINDOW REFERENCES
// ============================================================================


/**
 * Reference to the document object for event listener registration.
 *
 * Returns the global document object, or a fake node with no-op
 * addEventListener/removeEventListener if running outside a browser
 * (e.g. in Node.js for server-side rendering).
 *
 * @canopy-type Node
 * @name doc
 */
var doc = _Browser_doc;


/**
 * Reference to the window object for event listener registration.
 *
 * Returns the global window object, or a fake node with no-op
 * addEventListener/removeEventListener if running outside a browser.
 *
 * @canopy-type Node
 * @name window
 */
var window_ = _Browser_window;


// ============================================================================
// DEBUGGER POPUP SUPPORT
// ============================================================================


/**
 * Open a debugger popup window with correct styling for dark mode browsers.
 *
 * In Firefox (and other browsers that respect prefers-color-scheme for
 * about:blank), the debugger popup was rendered with white text on a dark
 * background, making it unreadable. This function explicitly sets the popup
 * document's background-color to white and text color to black, and sets
 * color-scheme to "light" to prevent the browser from applying dark mode
 * styles to the debugger content.
 *
 * @canopy-type String -> Int -> Int -> Window
 * @name openDebuggerPopup
 */
function openDebuggerPopup(title, width, height)
{
	var w = width || 900;
	var h = height || 600;
	var popup = _Browser_window.open('', '', 'width=' + w + ',height=' + h);

	if (popup && popup.document)
	{
		var doc = popup.document;
		doc.title = title || 'Canopy Debugger';

		// Fix dark mode rendering: explicitly set light background and text
		// colors on the popup document. Without this, Firefox's about:blank
		// inherits the OS dark mode preference, producing white text on a
		// dark background that is unreadable with the debugger's own styling.
		doc.documentElement.style.cssText = 'color-scheme: light; background-color: white; color: black;';
		doc.body.style.cssText = 'background-color: white; color: black; margin: 0; font-family: monospace;';
	}

	return popup;
}


/**
 * Render debugger content into a popup window with dark mode protection.
 *
 * Takes an existing popup window reference and HTML content string, and
 * writes the content with explicit light-mode styling to prevent dark
 * mode interference.
 *
 * @canopy-type Window -> String -> ()
 * @name renderDebuggerPopup
 */
function renderDebuggerPopup(popup, htmlContent)
{
	if (!popup || popup.closed) { return; }

	var doc = popup.document;
	doc.open();
	doc.write(
		'<!DOCTYPE html><html style="color-scheme: light; background-color: white; color: black;">' +
		'<head><title>Canopy Debugger</title></head>' +
		'<body style="background-color: white; color: black; margin: 0; font-family: monospace;">' +
		htmlContent +
		'</body></html>'
	);
	doc.close();
}
