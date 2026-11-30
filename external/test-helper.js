// Test helper FFI for browser tests
//
// Provides synthetic DOM event dispatch for testing effect manager code paths
// that only execute when real DOM events fire (onSelfMsg, spawn callback).
//
// Imported in test modules via:
//   foreign import javascript "external/test-helper.js" as TestHelperFFI


/**
 * Dispatch a synthetic DOM event on the document object.
 *
 * Creates and dispatches a new Event with the given name on document.
 * Returns a Task that succeeds with unit after the event has been dispatched.
 * The event bubbles so that listeners on document and window can both receive it.
 *
 * @canopy-type String -> Task Never ()
 * @name dispatchOnDocument
 */
function dispatchOnDocument(eventName)
{
	return _Scheduler_binding(function(callback)
	{
		var event = new Event(eventName, { bubbles: true });
		document.dispatchEvent(event);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/**
 * Dispatch a synthetic DOM event on the window object.
 *
 * Creates and dispatches a new Event with the given name on window.
 * Returns a Task that succeeds with unit after the event has been dispatched.
 *
 * @canopy-type String -> Task Never ()
 * @name dispatchOnWindow
 */
function dispatchOnWindow(eventName)
{
	return _Scheduler_binding(function(callback)
	{
		var event = new Event(eventName, { bubbles: true });
		window.dispatchEvent(event);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/**
 * Dispatch a synthetic KeyboardEvent on the document.
 *
 * Creates a KeyboardEvent with the specified event name and key value,
 * then dispatches it on document. Useful for testing keyboard event
 * subscriptions that decode key information from the event.
 *
 * @canopy-type String -> String -> Task Never ()
 * @name dispatchKeyEvent
 */
var dispatchKeyEvent = F2(function(eventName, key)
{
	return _Scheduler_binding(function(callback)
	{
		var event = new KeyboardEvent(eventName, { key: key, bubbles: true });
		document.dispatchEvent(event);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


/**
 * Run the animator with a drawing that sends another message while model 1 is
 * drawn. `sync` says how that message and the first one are sent. Gives the
 * models drawn after three frames, with a bracket for a draw inside a draw.
 *
 * @canopy-type Bool -> Bool -> Task Never String
 * @name drawDuringDraw
 */
var drawDuringDraw = F2(function(firstSync, innerSync)
{
	return _Scheduler_binding(function(callback)
	{
		var log = [];
		var depth = 0;
		var step = _Browser_makeAnimator(0, function(model)
		{
			log.push(depth ? '(' + model + ')' : model);
			depth++;
			if (model === 1) { step(2, innerSync); }
			depth--;
		});
		step(1, firstSync);

		var frames = 0;
		requestAnimationFrame(function next()
		{
			if (++frames < 4) { requestAnimationFrame(next); return; }
			callback(_Scheduler_succeed(log.join(' ')));
		});
	});
});


/**
 * Click a link in the page, with a listener that prevents the default first if
 * `prevented`, and give the URL an application has to handle, or "".
 *
 * @canopy-type String -> String -> Bool -> String
 * @name clickLink
 */
var clickLink = F3(function(html, init, prevented)
{
	var box = document.createElement('div');
	box.innerHTML = html;
	document.body.appendChild(box);
	var link = box.querySelector('a');
	var result = 'not clicked';
	if (prevented) { link.addEventListener('click', function(event) { event.preventDefault(); }); }
	link.addEventListener('click', function(event) {
		result = _Browser_linkToDivert(link, event) || '';
		event.preventDefault();
	});
	var options = JSON.parse(init);
	options.bubbles = options.cancelable = true;
	link.dispatchEvent(new MouseEvent('click', options));
	box.remove();
	return result;
});


/**
 * The http URL for a page with this URL.
 *
 * @canopy-type String -> String
 * @name httpHref
 */
function httpHref(href)
{
	return _Browser_httpHref(new URL(href));
}


/**
 * The tag of the element that has the size of the window, in a page with this
 * HTML.
 *
 * @canopy-type String -> String
 * @name viewportElement
 */
function viewportElement(html)
{
	var frame = document.createElement('iframe');
	document.body.appendChild(frame);
	frame.contentDocument.open();
	frame.contentDocument.write(html);
	frame.contentDocument.close();
	var tag = _Browser_viewportElement(frame.contentDocument).tagName;
	frame.remove();
	return tag;
}
