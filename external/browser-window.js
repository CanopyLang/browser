// Canopy Browser.Window FFI — Title, Fullscreen, Pointer Lock, Scroll Restoration
//
// Imported in Browser/Window.can via:
//   foreign import javascript "external/browser-window.js" as WindowFFI


/**
 * Set the document title shown in the browser tab.
 *
 * Schedules the operation on the next animation frame for consistent
 * timing with other DOM operations.
 *
 * @canopy-type String -> a
 * @name setTitle
 */
function setTitle(title)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			_Browser_doc.title = title;
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
}


/**
 * Get the current document title.
 *
 * @canopy-type a
 * @name getTitle
 */
var getTitle = _Scheduler_binding(function(callback)
{
	_Browser_requestAnimationFrame(function()
	{
		callback(_Scheduler_succeed(_Browser_doc.title));
	});
});


/**
 * Request fullscreen mode for the element with the given ID.
 *
 * Silently ignored if the element is not found or the API is unavailable.
 * The browser may also deny the request if it was not triggered by a user gesture.
 *
 * @canopy-type String -> a
 * @name requestFullscreen
 */
function requestFullscreen(id)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			var node = _Browser_doc.getElementById(id);
			if (node && node.requestFullscreen)
			{
				node.requestFullscreen();
			}
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
}


/**
 * Exit fullscreen mode. No-op if not currently fullscreen.
 *
 * @canopy-type a
 * @name exitFullscreen
 */
var exitFullscreen = _Scheduler_binding(function(callback)
{
	_Browser_requestAnimationFrame(function()
	{
		if (_Browser_doc.exitFullscreen)
		{
			_Browser_doc.exitFullscreen();
		}
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


/**
 * Lock the mouse pointer to the element with the given ID.
 *
 * Silently ignored if the element is not found or the API is unavailable.
 * The browser may also deny the request if not triggered by a user gesture.
 *
 * @canopy-type String -> a
 * @name lockPointer
 */
function lockPointer(id)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function()
		{
			var node = _Browser_doc.getElementById(id);
			if (node && node.requestPointerLock)
			{
				node.requestPointerLock();
			}
			callback(_Scheduler_succeed(_Utils_Tuple0));
		});
	});
}


/**
 * Release the pointer lock. No-op if the pointer is not locked.
 *
 * @canopy-type a
 * @name unlockPointer
 */
var unlockPointer = _Scheduler_binding(function(callback)
{
	_Browser_requestAnimationFrame(function()
	{
		if (_Browser_doc.exitPointerLock)
		{
			_Browser_doc.exitPointerLock();
		}
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


/**
 * Set the history scroll restoration mode.
 *
 * Accepts "auto" (browser restores scroll position on history navigation)
 * or "manual" (app controls scroll restoration, useful for SPAs that want
 * to scroll to the top on every navigation).
 *
 * @canopy-type String -> a
 * @name setScrollRestoration
 */
function setScrollRestoration(mode)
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
}


/**
 * Get a MediaQueryList for the given CSS media query string.
 *
 * The returned object is an EventTarget; it accepts addEventListener /
 * removeEventListener, so it can be used as the "node" argument in the
 * Browser.Events effect manager to subscribe to media query changes.
 *
 * @canopy-type String -> b
 * @name matchMedia
 */
function matchMedia(query)
{
	return _Browser_window.matchMedia(query);
}
