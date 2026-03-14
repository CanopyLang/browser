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
