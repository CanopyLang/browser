(function(scope){'use strict';
var _Debugger_unsafeCoerce = function(value) { return value; };

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}
function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}
var __canopy_debug = true;
function _Platform_export(exports)
{
	if (__canopy_debug)
	{
		scope['Elm']
			? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
			: scope['Elm'] = exports;
	}
	else
	{
		scope['Elm']
			? _Platform_mergeExportsProd(scope['Elm'], exports)
			: scope['Elm'] = exports;
	}
}


/** @canopy-type a -> a -> () */
function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}

// CAPABILITY GRANT (phantom type value — compile-time enforcement only)
// fromKernel "Kernel.Capability" "grant" produces _Kernel_Capability_grant
/** @canopy-type Capability */
var _Kernel_Capability_grant = 0;

// ============================================================
// End Canopy Runtime
// ============================================================

function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


/** @canopy-type String -> a -> a -> () */
function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		__subMap: _Platform_incomingPortMap,
		__converter: converter,
		__portSetup: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


/** @canopy-type (a -> msg) -> (Json.Value -> a) -> Json.Value -> msg */
function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].__converter;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].__init = init;
	_Platform_effectManagers[name].__onEffects = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		_Result_isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES

/** @canopy-type a -> () */
var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


/** @canopy-type String -> (msg -> ()) -> { send : Json.Value -> () } */
function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		__cmdMap: _Platform_outgoingPortMap,
		__converter: converter,
		__portSetup: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


/** @canopy-type (a -> msg) -> a -> a */
function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].__converter;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].__init = init;
	_Platform_effectManagers[name].__onEffects = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		if (typeof callback !== 'function')
		{
			throw new Error('Trying to subscribe an invalid callback on port `' + name + '`');
		}

		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


/** @canopy-type String -> Json.Decoder a -> (a -> msg) -> Sub msg */
var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


/** @canopy-type String -> { subscribe : (Json.Value -> ()) -> (), unsubscribe : (Json.Value -> ()) -> () } */
function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


/** @canopy-type String -> (a -> Json.Value) -> (a -> Cmd msg) */
var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: _Platform_MAP,
		__func: tagger,
		__bag: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS

/** @canopy-type List { managers : Dict String Process, cmdBag : Cmd msg, subBag : Sub msg } */
function _Platform_batch(list)
{
	return {
		$: _Platform_NODE,
		__bags: list
	};
}


/** @canopy-type (a -> msg) -> Cmd a -> Cmd msg */
function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: _Platform_LEAF,
			__home: home,
			__value: value
		};
	};
}


/** @canopy-type List (Cmd msg) -> Cmd msg */
var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.__selfProcess, {
		$: _Platform_SELF,
		a: msg
	});
});



// BAGS


/** @canopy-type String -> a -> Cmd msg */
var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.__sendToApp(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


/** @canopy-type Router msg -> msg -> Task x () */
function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		__init: init,
		__onEffects: onEffects,
		__onSelfMsg: onSelfMsg,
		__cmdMap: cmdMap,
		__subMap: subMap
	};
}


/** @canopy-type EffectManager -> (msg -> ()) -> Process */
function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


/** @canopy-type Dict String EffectManager */
var _Platform_preload = new Set();


/** @canopy-type String -> () */
var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.init,
		impl.update,
		impl.subscriptions,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


/** @canopy-type Json.Decoder flags -> flags -> (flags -> ( model, Cmd msg )) -> (msg -> model -> ( model, Cmd msg )) -> (model -> Sub msg) -> ((msg -> ()) -> model -> (model -> () -> ())) -> { ports : ports } */
function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.__root;
		if (task.$ === _Scheduler_BINDING && task.__kill)
		{
			task.__kill();
		}

		proc.__root = null;
		proc.__stack = null;
		proc.__mailbox = [];

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


/** @canopy-type Bool */
var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

/** @canopy-type Process -> Task x () */
function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

/** @canopy-type Process -> msg -> () */
var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: _Scheduler_ON_ERROR,
		__callback: callback,
		__task: task
	};
});

/** @canopy-type (msg -> Task x a) -> Task x a */
function _Scheduler_fail(error)
{
	return {
		$: _Scheduler_FAIL,
		__value: error
	};
}

/** @canopy-type ((Task x a -> ()) -> Maybe (() -> ())) -> Task x a */
function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}


// ============================================================
// SCHEDULER
// ============================================================

// Task discriminant tags
/** @canopy-type Int */
function _Scheduler_binding(callback)
{
	return {
		$: _Scheduler_BINDING,
		__callback: callback,
		__kill: null
	};
}

/** @canopy-type (a -> Task x b) -> Task x a -> Task x b */
function _Scheduler_succeed(value)
{
	return {
		$: _Scheduler_SUCCEED,
		__value: value
	};
}

/** @canopy-type x -> Task x a */
function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}

/** @canopy-type Int -> a */
function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}

/** @canopy-type a -> String */
function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

/** @canopy-type String -> Region -> a -> String -> b */
var _Debug_log = __canopy_debug
	? F2(function(tag, value)
	{
		console.log(tag + ': ' + _Debug_toString(value));
		return value;
	})
	: F2(function(tag, value)
	{
		return value;
	});

/** @canopy-type String -> Region -> String -> a */
var _Basics_xor = F2(function(a, b) { return a !== b; });


// ============================================================
// DEBUG (code generator primitives)
// ============================================================


/** @canopy-type String -> a -> a */
var _Basics_or  = F2(function(a, b) { return a || b; });
/** @canopy-type Bool -> Bool -> Bool */
var _Basics_and = F2(function(a, b) { return a && b; });
/** @canopy-type Bool -> Bool -> Bool */
function _Basics_not(bool) { return !bool; }
/** @canopy-type Bool -> Bool -> Bool */
var _Basics_isNaN = isNaN;

/** @canopy-type Bool -> Bool */
var _Basics_log = Math.log;
/** @canopy-type Float -> Bool */
var _Basics_sqrt = Math.sqrt;
/** @canopy-type Float -> Float */
var _Basics_round = Math.round;
/** @canopy-type Float -> Float */
var _Basics_floor = Math.floor;
/** @canopy-type Float -> Int */
var _Basics_ceiling = Math.ceil;
/** @canopy-type Float -> Int */
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

/** @canopy-type Float -> Int */
function _Basics_truncate(n) { return n | 0; }
/** @canopy-type Float -> Bool */
function _Basics_toFloat(x) { return x; }
/** @canopy-type Float -> Int */
var _Basics_atan2 = F2(Math.atan2);

/** @canopy-type Int -> Float */
var _Basics_atan = Math.atan;
/** @canopy-type Float -> Float -> Float */
var _Basics_asin = Math.asin;
/** @canopy-type Float -> Float */
var _Basics_acos = Math.acos;
/** @canopy-type Float -> Float */
var _Basics_tan = Math.tan;
/** @canopy-type Float -> Float */
var _Basics_sin = Math.sin;
/** @canopy-type Float -> Float */
var _Basics_cos = Math.cos;
/** @canopy-type Float -> Float */
var _Basics_e = Math.E;
/** @canopy-type Float -> Float */
var _Basics_pi = Math.PI;
/** @canopy-type Float */
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});

/** @canopy-type Float */
var _Basics_remainderBy = F2(function(b, a) { return a % b; });

/** @canopy-type Int -> Int -> Int */
var _Basics_pow = F2(Math.pow);

/** @canopy-type Int -> Int -> Int */
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
/** @canopy-type number -> number -> number */
var _Basics_fdiv = F2(function(a, b) { return a / b; });
/** @canopy-type Int -> Int -> Int */
var _Basics_mul = F2(function(a, b) { return a * b; });
/** @canopy-type Float -> Float -> Float */
var _Basics_sub = F2(function(a, b) { return a - b; });
/** @canopy-type number -> number -> number */
var _Basics_add = F2(function(a, b) { return a + b; });
/** @canopy-type number -> number -> number */
function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}


// ============================================================
// BASICS (compiler built-ins)
// ============================================================

/** @canopy-type Order */
var _List_cons = F2(_List_Cons);

/** @canopy-type Array a -> List a */
var _Utils_append = F2(_Utils_ap);

/** @canopy-type appendable -> appendable -> appendable */
function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}


// ============================================================
// LIST (code generator primitives)
// ============================================================


/** @canopy-type List a */
function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

/** @canopy-type appendable -> appendable -> appendable */
function _Utils_chr(c) { return __canopy_debug ? new String(c) : c; }


// RECORDS

/** @canopy-type record -> record -> record */
function _Utils_Tuple3(a, b, c) { return __canopy_debug ? { $: '#3', a: a, b: b, c: c } : { a: a, b: b, c: c }; }

/** @canopy-type String -> Char */
var _Utils_Tuple0 = __canopy_debug ? { $: '#0' } : 0;

/** @canopy-type a -> b -> ( a, b ) */
var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? _Basics_LT : n ? _Basics_GT : _Basics_EQ;
});


// COMMON VALUES

/** @canopy-type () */
var _Basics_GT = __canopy_debug ? { $: 'GT' } : 2;

// Math operators — curried wrappers for partially-applied uses
/** @canopy-type number -> number -> number */
var _Basics_EQ = __canopy_debug ? { $: 'EQ' } : 1;
/** @canopy-type Order */
var _Basics_LT = __canopy_debug ? { $: 'LT' } : 0;
/** @canopy-type Order */
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

/** @canopy-type comparable -> comparable -> Order */
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
/** @canopy-type comparable -> comparable -> Bool */
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
/** @canopy-type comparable -> comparable -> Bool */
var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
/** @canopy-type comparable -> comparable -> Bool */
function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	if (__canopy_debug)
	{
		if (x instanceof String)
		{
			var a = x.valueOf();
			var b = y.valueOf();
			return a === b ? 0 : a < b ? -1 : 1;
		}
	}

	if (__canopy_debug ? x.$[0] === '#' : typeof x.$ === 'undefined')
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	if (!x.b && !y.b && typeof x.$ === 'undefined' && !__canopy_debug)
	{
		return 0;
	}
	if (__canopy_debug && !x.b && x.$ !== '::' && x.$ !== '[]')
	{
		throw new Error('Canopy runtime: _Utils_cmp called on non-comparable object');
	}
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

/** @canopy-type comparable -> comparable -> Bool */
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

/** @canopy-type comparable -> comparable -> Int */
var _Utils_equal = F2(_Utils_eq);
/** @canopy-type a -> a -> Bool */
function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

/** @canopy-type a -> a -> Int -> List ( a, a ) -> Bool */
function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || typeof y !== 'object' || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (x instanceof String)
	{
		return x.valueOf() === y.valueOf();
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	if (__canopy_debug)
	{
		if (x.$ === 'Set_elm_builtin')
		{
			x = _Set_toList(x);
			y = _Set_toList(y);
		}
		if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
		{
			x = _Dict_toList(x);
			y = _Dict_toList(y);
		}
	}
	else
	{
		if (x.$ < 0)
		{
			x = _Dict_toList(x);
			y = _Dict_toList(y);
		}
	}

	if (typeof DataView === "function" && x instanceof DataView) {
		var length = x.byteLength;

		if (y.byteLength !== length) {
			return false;
		}

		for (var i = 0; i < length; ++i) {
			if (x.getUint8(i) !== y.getUint8(i)) {
				return false;
			}
		}
	}

	for (var key in x)
	{
		if (!Object.prototype.hasOwnProperty.call(x, key)) continue;
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

/** @canopy-type a -> a -> Bool */
function _Basics_never(_) { /* unreachable by design */ }


// ============================================================
// JSON DECODER PRIMITIVES (early availability for cross-package FFI)
// ============================================================
// These must be defined before any FFI IIFE that references them
// (e.g., file.js uses _Json_decodePrim before json.js IIFE loads).
// The json.js IIFE will override these with its own definitions.

/** @canopy-type Int */
var _Json_decodePrim = function(decoder) { return { $: _Json_PRIM, __decoder: decoder }; };


// ============================================================
// DICT / SET HELPERS
// ============================================================

/** @canopy-type Dict comparable v -> List ( comparable, v ) */
var _Json_PRIM = 2;
/** @canopy-type (Json.Value -> a) -> Json.Decoder a */
function _Result_Err(a) { return { $: __canopy_debug ? 'Err' : 1, a: a }; }
/** @canopy-type Result x a -> Bool */
function _Result_Ok(a) { return { $: __canopy_debug ? 'Ok' : 0, a: a }; }
/** @canopy-type x -> Result x a */
function _Maybe_isJust(m) { return m.$ === (__canopy_debug ? 'Just' : 0); }

/** @canopy-type a -> Result x a */
var _Maybe_Nothing = { $: __canopy_debug ? 'Nothing' : 1 };
/** @canopy-type Maybe a -> Bool */
function _Maybe_Just(a) { return { $: __canopy_debug ? 'Just' : 0, a: a }; }
/** @canopy-type Maybe a */
var _Json_run = F2(function(decoder, value) {
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

// _Json_errorToString is a compiled Canopy function. Provide a fallback
// for the rare case where flag decoding fails during _Platform_initialize.
/** @canopy-type Json.Error -> String */
function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	_Result_isOk(result) || _Debug_crash(2, __canopy_debug ? _Json_errorToString(result.a) : undefined);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS


/** @canopy-type Set String */
function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ __managers: managers, __cmdBag: cmdBag, __subBag: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	try
	{
		for (var fx; fx = _Platform_effectsQueue.shift(); )
		{
			_Platform_dispatchEffects(fx.__managers, fx.__cmdBag, fx.__subBag);
		}
	}
	finally
	{
		_Platform_effectsActive = false;
	}
}


/** @canopy-type Dict String Process -> Cmd msg -> Sub msg -> () */
function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { __cmds: _List_Nil, __subs: _List_Nil }
		});
	}
}


/** @canopy-type Bool -> Cmd msg -> Dict String { cmds : List cmd, subs : List sub } -> List (a -> msg) -> () */
function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case _Platform_LEAF:
			var home = bag.__home;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.__value);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case _Platform_NODE:
			for (var list = bag.__bags; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case _Platform_MAP:
			_Platform_gatherEffects(isCmd, bag.__bag, effectsDict, {
				__tagger: bag.__func,
				__rest: taggers
			});
			return;
	}
}


/** @canopy-type Bool -> String -> List (a -> msg) -> a -> cmd */
function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { __cmds: _List_Nil, __subs: _List_Nil };

	isCmd
		? (effects.__cmds = _List_Cons(newEffect, effects.__cmds))
		: (effects.__subs = _List_Cons(newEffect, effects.__subs));

	return effects;
}



// PORTS


/** @canopy-type String -> () */
function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.__rest)
		{
			x = temp.__tagger(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].__cmdMap
		: _Platform_effectManagers[home].__subMap;

	return A2(map, applyTaggers, value)
}


/** @canopy-type Bool -> cmd -> { cmds : List cmd, subs : List sub } -> { cmds : List cmd, subs : List sub } */
var _Platform_MAP  = 3;


// PROGRAMS


/** @canopy-type { init : flags -> ( model, Cmd msg ), update : msg -> model -> ( model, Cmd msg ), subscriptions : model -> Sub msg } -> Json.Decoder flags -> () -> flags -> Program flags model msg */
var _Platform_NODE = 2;
/** @canopy-type Int */
var _Platform_LEAF = 1;
/** @canopy-type Int */
function _Scheduler_rawSend(proc, msg)
{
	proc.__mailbox.push(msg);
	_Scheduler_enqueue(proc);
}

/** @canopy-type Process -> msg -> Task x () */
var _Platform_effectsActive = false;


/** @canopy-type Dict String Process -> Cmd msg -> Sub msg -> () */
var _Platform_effectsQueue = [];
/** @canopy-type Bool */
function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.__portSetup)
		{
			ports = ports || {};
			ports[key] = manager.__portSetup(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


/** @canopy-type Task Never state -> (Router msg -> List cmd -> List sub -> state -> Task Never state) -> (Router msg -> self -> state -> Task Never state) -> (cmd -> cmd) -> (sub -> sub) -> EffectManager */
function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		__sendToApp: sendToApp,
		__selfProcess: undefined
	};

	var onEffects = info.__onEffects;
	var onSelfMsg = info.__onSelfMsg;
	var cmdMap = info.__cmdMap;
	var subMap = info.__subMap;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === _Platform_SELF)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.__cmds, value.__subs, state)
				: A3(onEffects, router, cmdMap ? value.__cmds : value.__subs, state);
		}));
	}

	return router.__selfProcess = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.__init));
}



// ROUTING


/** @canopy-type Router msg -> msg -> Task x () */
var _Platform_SELF = 0;
/** @canopy-type Int */
function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		__id: (_Scheduler_guid = (_Scheduler_guid + 1) % 9007199254740991),
		__root: task,
		__stack: null,
		__mailbox: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

/** @canopy-type Task x a -> Task y Process */
function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	try
	{
		while (proc = _Scheduler_queue.shift())
		{
			_Scheduler_step(proc);
		}
	}
	finally
	{
		_Scheduler_working = false;
	}
}


/** @canopy-type Process -> () */
function _Scheduler_step(proc)
{
	while (proc.__root)
	{
		var rootTag = proc.__root.$;
		if (rootTag === _Scheduler_SUCCEED || rootTag === _Scheduler_FAIL)
		{
			while (proc.__stack && proc.__stack.$ !== rootTag)
			{
				proc.__stack = proc.__stack.__rest;
			}
			if (!proc.__stack)
			{
				return;
			}
			proc.__root = proc.__stack.__callback(proc.__root.__value);
			proc.__stack = proc.__stack.__rest;
		}
		else if (rootTag === _Scheduler_BINDING)
		{
			proc.__root.__kill = proc.__root.__callback(function(newRoot) {
				proc.__root = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === _Scheduler_RECEIVE)
		{
			if (proc.__mailbox.length === 0)
			{
				return;
			}
			proc.__root = proc.__root.__callback(proc.__mailbox.shift());
		}
		else // if (rootTag === _Scheduler_AND_THEN || rootTag === _Scheduler_ON_ERROR)
		{
			proc.__stack = {
				$: rootTag === _Scheduler_AND_THEN ? _Scheduler_SUCCEED : _Scheduler_FAIL,
				__callback: proc.__root.__callback,
				__rest: proc.__stack
			};
			proc.__root = proc.__root.__task;
		}
	}
}


// ============================================================
// PLATFORM
// ============================================================

// Effect bag discriminant tags
/** @canopy-type Int */
var _Scheduler_ON_ERROR = 4;
/** @canopy-type Int */
var _Scheduler_BINDING  = 2;
/** @canopy-type Int */
var _Scheduler_FAIL     = 1;
/** @canopy-type Int */
var _Scheduler_SUCCEED  = 0;
/** @canopy-type Int */
var _Scheduler_queue = [];


/** @canopy-type Process -> () */
var _Scheduler_working = false;
/** @canopy-type List Process */
var _Scheduler_guid = 0;

/** @canopy-type Task x a -> Process */
function _Scheduler_receive(callback)
{
	return {
		$: _Scheduler_RECEIVE,
		__callback: callback
	};
}


// PROCESSES

/** @canopy-type Int */
var _Scheduler_RECEIVE  = 5;


// TASKS

/** @canopy-type a -> Task x a */
var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: _Scheduler_AND_THEN,
		__callback: callback,
		__task: task
	};
});

/** @canopy-type (x -> Task y a) -> Task x a -> Task y a */
var _Scheduler_AND_THEN = 3;
/** @canopy-type Int */
var _Platform_effectManagers = {};


/** @canopy-type Dict String EffectManager -> (msg -> ()) -> Maybe (Dict String Port) */
var _Debug_crash = __canopy_debug
	? function(identifier, fact1, fact2, fact3, fact4)
	{
		switch(identifier)
		{
			case 0:
				throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

			case 1:
				throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

			case 2:
				var jsonErrorString = fact1;
				throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

			case 3:
				var portName = fact1;
				throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

			case 4:
				var portName = fact1;
				var problem = fact2;
				throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

			case 5:
				throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

			case 6:
				var moduleName = fact1;
				throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

			case 8:
				var moduleName = fact1;
				var region = fact2;
				var message = fact3;
				throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

			case 9:
				var moduleName = fact1;
				var region = fact2;
				var value = fact3;
				var message = fact4;
				throw new Error(
					'TODO in module `' + moduleName + '` from the `case` expression '
					+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
					+ _Debug_toString(value).replace('\n', '\n    ')
					+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
				);

			case 10:
				throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

			case 11:
				throw new Error('Cannot perform mod 0. Division by zero error.');
		}
	}
	: function(identifier)
	{
		throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
	};

/** @canopy-type Region -> String */
function _Debug_regionToString(region)
{
	if (region.start.line === region.end.line)
	{
		return 'on line ' + region.start.line;
	}
	return 'on lines ' + region.start.line + ' through ' + region.end.line;
}


// ============================================================
// PROCESS (timer-based sleep)
// ============================================================


/** @canopy-type Float -> Task x () */
var _Debug_toString = __canopy_debug
	? function(value) { return _Debug_toAnsiString(false, value); }
	: function(value) { return '<internals>'; };

/** @canopy-type Bool -> a -> String */
function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, _Set_toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, _Dict_toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, _Array_toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

/** @canopy-type String -> Bool -> String */
function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

/** @canopy-type Int -> String */
function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

/** @canopy-type Bool -> String -> String */
function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

/** @canopy-type Bool -> String -> String */
function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

/** @canopy-type Bool -> String -> String */
function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

/** @canopy-type Bool -> String -> String */
function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

/** @canopy-type Bool -> String -> String */
function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, "\\\"");
	}
}

/** @canopy-type Bool -> String -> String */
function _Set_toList(set) {
	return _Set_toListHelp(set.a, _List_Nil);
}
/** @canopy-type Set comparable -> List comparable -> List comparable */
function _Set_toListHelp(set, list) {
	if (set.$ === (__canopy_debug ? 'RBEmpty_elm_builtin' : -2)) return list;
	list = _Set_toListHelp(set.e, list);
	list = _List_Cons(set.b, list);
	return _Set_toListHelp(set.d, list);
}


// ============================================================
// UTILS
// ============================================================


// EQUALITY

/** @canopy-type a -> a -> Bool */
function _Dict_toList(dict) {
	return _Dict_toListHelp(dict, _List_Nil);
}
/** @canopy-type Dict comparable v -> List ( comparable, v ) -> List ( comparable, v ) */
function _Dict_toListHelp(dict, list) {
	if (dict.$ === (__canopy_debug ? 'RBEmpty_elm_builtin' : -2)) return list;
	list = _Dict_toListHelp(dict.e, list);
	list = _List_Cons(_Utils_Tuple2(dict.b, dict.c), list);
	return _Dict_toListHelp(dict.d, list);
}

/** @canopy-type Set comparable -> List comparable */
function _Utils_Tuple2(a, b) { return __canopy_debug ? { $: '#2', a: a, b: b } : { a: a, b: b }; }

/** @canopy-type a -> b -> c -> ( a, b, c ) */
function _Result_isOk(r) { return r.$ === (__canopy_debug ? 'Ok' : 0); }

/** @canopy-type Never -> a */
function _Json_errorToString(error) {
	return '<json decode error>';
}

// _Array_toList is needed by Debug.toString (debug mode only).
// Elm Arrays store data in a tree; the leaf array is in .d field.
/** @canopy-type Array a -> List a */
function _Array_toList(array) {
	return _List_fromArray(array.d || []);
}


// ============================================================
// COMMON TYPE CONSTRUCTORS
// ============================================================
//
// Shared constructors used across multiple FFI files.
// Debug mode uses string tags; prod uses integer tags.

/** @canopy-type a -> Maybe a */
function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

/** @canopy-type List a -> Array a */
function _List_Cons(hd, tl) { return __canopy_debug ? { $: '::', a: hd, b: tl } : { $: 1, a: hd, b: tl }; }

/** @canopy-type a -> List a -> List a */
var _List_Nil = __canopy_debug ? { $: '[]' } : { $: 0 };

/** @canopy-type a -> List a -> List a */


// ============================================================
// Canopy FFI Runtime (embedded - no npm install required)
// ============================================================


// $canopy - Type marshalling helpers
var $canopy = {
  // Result constructors
  /** @canopy-type a -> Result x a */
  Ok: function(a) { return { $: 'Ok', a: a }; },
  /** @canopy-type x -> Result x a */
  Err: function(a) { return { $: 'Err', a: a }; },

  // Maybe constructors
  /** @canopy-type a -> Maybe a */
  Just: function(a) { return { $: 'Just', a: a }; },
  /** @canopy-type Maybe a */
  Nothing: Object.freeze({ $: 'Nothing' }),

  // Convert nullable to Maybe
  /** @canopy-type a -> Maybe a */
  fromNullable: function(v) {
    return v == null ? { $: 'Nothing' } : { $: 'Just', a: v };
  },

  // List conversion (Array <-> Canopy List)
  /** @canopy-type Array a -> List a */
  toList: function(arr) {
    var r = { $: '[]' };
    for (var i = arr.length - 1; i >= 0; i--) {
      r = { $: '::', a: arr[i], b: r };
    }
    return r;
  },

  /** @canopy-type List a -> Array a */
  fromList: function(l) {
    var r = [];
    while (l && l.$ === '::') {
      r.push(l.a);
      l = l.b;
    }
    return r;
  },

  // Map over a Canopy List
  /** @canopy-type (a -> b) -> List a -> List b */
  mapList: function(f, l) {
    var arr = [];
    while (l && l.$ === '::') {
      arr.push(f(l.a));
      l = l.b;
    }
    var r = { $: '[]' };
    for (var i = arr.length - 1; i >= 0; i--) {
      r = { $: '::', a: arr[i], b: r };
    }
    return r;
  },

  // Task/Promise helpers
  /** @canopy-type a -> Task x (Result x a) */
  taskOk: function(a) {
    return Promise.resolve({ $: 'Ok', a: a });
  },

  /** @canopy-type x -> Task x (Result x a) */
  taskErr: function(a) {
    return Promise.resolve({ $: 'Err', a: String(a) });
  },

  /** @canopy-type Promise a -> Task String (Result String a) */
  wrapPromise: function(p) {
    return p.then(
      function(a) { return { $: 'Ok', a: a }; },
      function(e) { return { $: 'Err', a: String(e) }; }
    );
  },

  // Initialized state wrappers
  /** @canopy-type a -> InitState a */
  Fresh: function(a) { return { $: 'Fresh', a: a }; },
  /** @canopy-type a -> InitState a */
  Running: function(a) { return { $: 'Running', a: a }; },
  /** @canopy-type a -> InitState a */
  Suspended: function(a) { return { $: 'Suspended', a: a }; },
  /** @canopy-type a -> InitState a */
  Closed: function(a) { return { $: 'Closed', a: a }; },

  // Tuple helpers
  /** @canopy-type a -> b -> ( a, b ) */
  tuple2: function(a, b) { return { a: a, b: b }; },
  /** @canopy-type a -> b -> c -> ( a, b, c ) */
  tuple3: function(a, b, c) { return { a: a, b: b, c: c }; },

  // Unwrap helpers
  /** @canopy-type { a : a } -> a */
  unwrap: function(w) { return w.a; },
  /** @canopy-type Result x a -> Maybe a */
  unwrapOk: function(r) { return r.$ === 'Ok' ? r.a : null; },
  /** @canopy-type Maybe a -> Maybe a */
  unwrapJust: function(m) { return m.$ === 'Just' ? m.a : null; },

  // Type checks
  /** @canopy-type Result x a -> Bool */
  isOk: function(r) { return r.$ === 'Ok'; },
  /** @canopy-type Result x a -> Bool */
  isErr: function(r) { return r.$ === 'Err'; },
  /** @canopy-type Maybe a -> Bool */
  isJust: function(m) { return m.$ === 'Just'; },
  /** @canopy-type Maybe a -> Bool */
  isNothing: function(m) { return m.$ === 'Nothing'; }
};


// $validate - Runtime type validators
var $validate = {
  // Primitive validators
  /** @canopy-type a -> String -> Int */
  Int: function(v, p) {
    if (typeof v !== 'number') {
      throw new Error('FFI type error at ' + p + ': expected Int, got ' + typeof v);
    }
    if (!Number.isInteger(v)) {
      throw new Error('FFI type error at ' + p + ': expected Int, got Float (' + v + ')');
    }
    if (v < -9007199254740991 || v > 9007199254740991) {
      throw new Error('FFI type error at ' + p + ': integer overflow');
    }
    return v;
  },

  /** @canopy-type a -> String -> Float */
  Float: function(v, p) {
    if (typeof v !== 'number') {
      throw new Error('FFI type error at ' + p + ': expected Float, got ' + typeof v);
    }
    if (!Number.isFinite(v)) {
      throw new Error('FFI type error at ' + p + ': expected finite Float, got ' + v);
    }
    return v;
  },

  /** @canopy-type a -> String -> String */
  String: function(v, p) {
    if (typeof v !== 'string') {
      throw new Error('FFI type error at ' + p + ': expected String, got ' + typeof v);
    }
    return v;
  },

  /** @canopy-type a -> String -> Bool */
  Bool: function(v, p) {
    if (typeof v !== 'boolean') {
      throw new Error('FFI type error at ' + p + ': expected Bool, got ' + typeof v);
    }
    return v;
  },

  // Composite validators
  /** @canopy-type (a -> String -> b) -> a -> String -> List b */
  List: function(f) {
    return function(v, p) {
      if (!Array.isArray(v)) {
        throw new Error('FFI type error at ' + p + ': expected Array, got ' + typeof v);
      }
      var validated = v.map(function(e, i) { return f(e, p + '[' + i + ']'); });
      var list = { $: '[]' };
      for (var i = validated.length - 1; i >= 0; i--) {
        list = { $: '::', a: validated[i], b: list };
      }
      return list;
    };
  },

  /** @canopy-type (a -> String -> b) -> a -> String -> Maybe b */
  Maybe: function(f) {
    return function(v, p) {
      if (v == null) {
        return { $: 'Nothing' };
      }
      return { $: 'Just', a: f(v, p) };
    };
  },

  /** @canopy-type (a -> String -> x) -> (a -> String -> b) -> a -> String -> Result x b */
  Result: function(errV, okV) {
    return function(v, p) {
      if (typeof v !== 'object' || v === null || !Object.prototype.hasOwnProperty.call(v, '$')) {
        throw new Error('FFI type error at ' + p + ': expected Result object with $ tag');
      }
      if (v.$ === 'Ok') {
        return { $: 'Ok', a: okV(v.a, p + '.Ok') };
      }
      if (v.$ === 'Err') {
        return { $: 'Err', a: errV(v.a, p + '.Err') };
      }
      throw new Error('FFI type error at ' + p + ': invalid Result tag: ' + v.$);
    };
  },

  /** @canopy-type (a -> String -> x) -> (a -> String -> b) -> a -> String -> Task x b */
  Task: function(errV, okV) {
    return function(v, p) {
      // Already a Canopy scheduler task (numeric $ tag: 0=SUCCEED, 1=FAIL, 2=BINDING, etc.).
      // Pass through unchanged — the scheduler protocol handles it directly.
      if (typeof v === 'object' && v !== null && typeof v.$ === 'number') {
        return v;
      }
      // Native Promise: wrap into a Canopy BINDING task using the correct scheduler
      // field names (__callback, __kill, __value) as defined in runtime.js.
      if (typeof v === 'object' && v !== null && typeof v.then === 'function') {
        return {
          $: 2,
          __callback: function(callback) {
            v.then(
              function(ok) {
                try { callback({ $: 0, __value: okV(ok, p + '.then') }); }
                catch (e) { callback({ $: 1, __value: errV(String(e), p + '.validation') }); }
              },
              function(err) {
                try { callback({ $: 1, __value: errV(err, p + '.catch') }); }
                catch (e) { callback({ $: 1, __value: String(e) }); }
              }
            );
            return null;
          },
          __kill: null
        };
      }
      throw new Error('FFI type error at ' + p + ': expected Task or Promise');
    };
  },

  /** @canopy-type List (a -> String -> b) -> a -> String -> tuple */
  Tuple: function() {
    var validators = Array.prototype.slice.call(arguments);
    return function(v, p) {
      if (!Array.isArray(v)) {
        throw new Error('FFI type error at ' + p + ': expected Tuple (Array)');
      }
      if (v.length !== validators.length) {
        throw new Error('FFI type error at ' + p + ': expected Tuple of ' + validators.length + ' elements, got ' + v.length);
      }
      var validated = validators.map(function(f, i) { return f(v[i], p + '[' + i + ']'); });
      if (validated.length === 2) { return { a: validated[0], b: validated[1] }; }
      if (validated.length === 3) { return { a: validated[0], b: validated[1], c: validated[2] }; }
      return validated;
    };
  },

  // Record validator (field presence + type checking)
  /** @canopy-type List (String, Validator) -> a -> String -> a */
  Record: function(fields) {
    return function(v, p) {
      if (typeof v !== 'object' || v === null || Array.isArray(v)) {
        throw new Error('FFI type error at ' + p + ': expected Record, got ' + (v === null ? 'null' : typeof v));
      }
      for (var i = 0; i < fields.length; i++) {
        var name = fields[i][0];
        var validator = fields[i][1];
        if (!Object.prototype.hasOwnProperty.call(v, name)) {
          throw new Error('FFI type error at ' + p + ': missing field "' + name + '"');
        }
        validator(v[name], p + '.' + name);
      }
      return v;
    };
  },

  // Opaque type validator (null/undefined + optional instanceof check)
  /** @canopy-type String -> Maybe Constructor -> a -> String -> a */
  Opaque: function(name, ctor) {
    return function(v, p) {
      if (v == null) {
        throw new Error('FFI type error at ' + p + ': expected ' + name + ', got ' + (v === null ? 'null' : 'undefined'));
      }
      if (ctor && !(v instanceof ctor)) {
        throw new Error('FFI type error at ' + p + ': expected ' + name + ' instance');
      }
      return v;
    };
  },

  // Function validator
  /** @canopy-type a -> String -> (a -> b) */
  Function: function(v, p) {
    if (typeof v !== 'function') {
      throw new Error('FFI type error at ' + p + ': expected Function, got ' + typeof v);
    }
    return v;
  },

  // Unit validator (always passes)
  /** @canopy-type a -> String -> () */
  Unit: function(v, p) { return v; },

  // Type variable validator (rejects undefined)
  /** @canopy-type a -> String -> a */
  Any: function(v, p) {
    if (typeof v === 'undefined') {
      throw new Error('FFI type error at ' + p + ': got undefined');
    }
    return v;
  }
};


// $smart - Smart validation with coercion detection
var $smart = {
  // Validation level: 'disabled', 'permissive', 'strict', 'smart', 'paranoid'
  /** @canopy-type String */
  level: 'smart',

  /** @canopy-type String -> () */
  setLevel: function(l) { $smart.level = l; },

  // Smart Int validator with coercion detection
  /** @canopy-type a -> String -> Int */
  Int: function(v, p) {
    if ($smart.level === 'disabled') return v;

    // Detect numeric string coercion
    if (typeof v === 'string') {
      var n = Number(v);
      if (!isNaN(n)) {
        var msg = 'FFI coercion at ' + p + ': string "' + v + '" would coerce to ' + n;
        if ($smart.level === 'permissive') {
          console.warn(msg + '. Use parseInt() explicitly.');
          return Math.floor(n);
        }
        throw new Error(msg + '. Use parseInt() explicitly.');
      }
    }

    // Detect NaN from failed coercion
    if (typeof v === 'number' && Number.isNaN(v)) {
      throw new Error('FFI coercion error at ' + p + ': got NaN (invalid coercion)');
    }

    return $validate.Int(v, p);
  },

  // Smart Float validator
  /** @canopy-type a -> String -> Float */
  Float: function(v, p) {
    if ($smart.level === 'disabled') return v;

    if (typeof v === 'string') {
      var n = Number(v);
      if (!isNaN(n)) {
        var msg = 'FFI coercion at ' + p + ': string "' + v + '" would coerce to ' + n;
        if ($smart.level === 'permissive') {
          console.warn(msg + '. Use parseFloat() explicitly.');
          return n;
        }
        throw new Error(msg + '. Use parseFloat() explicitly.');
      }
    }

    if (typeof v === 'number' && !Number.isFinite(v)) {
      var msg = 'FFI constraint at ' + p + ': got ' + (Number.isNaN(v) ? 'NaN' : (v > 0 ? 'Infinity' : '-Infinity'));
      if ($smart.level === 'permissive') {
        console.warn(msg);
        return v;
      }
      throw new Error(msg);
    }

    return $validate.Float(v, p);
  },

  // Smart String validator
  /** @canopy-type a -> String -> String */
  String: function(v, p) {
    if ($smart.level === 'disabled') return v;

    if (typeof v === 'number') {
      var msg = 'FFI coercion at ' + p + ': number ' + v + ' would coerce to string';
      if ($smart.level === 'permissive') {
        console.warn(msg + '. Use String() explicitly.');
        return String(v);
      }
      throw new Error(msg + '. Use String() explicitly.');
    }

    return $validate.String(v, p);
  },

  // Detect coercion in binary operations
  /** @canopy-type String -> a -> a -> a -> String -> () */
  detectCoercion: function(op, a, b, result, p) {
    if ($smart.level === 'disabled') return;

    // Detect string concatenation when addition was intended
    if (op === '+' && typeof result === 'string') {
      if (typeof a === 'number' || typeof b === 'number') {
        var msg = 'FFI coercion at ' + p + ': ' + JSON.stringify(a) + ' + ' + JSON.stringify(b) + ' = "' + result + '"';
        if ($smart.level === 'permissive') {
          console.warn(msg + ' (string concat instead of addition)');
        } else {
          throw new Error(msg + ' - possible unintended string concatenation');
        }
      }
    }

    // Detect NaN result
    if (typeof result === 'number' && Number.isNaN(result)) {
      var msg = 'FFI coercion at ' + p + ': ' + a + ' ' + op + ' ' + b + ' = NaN';
      if ($smart.level === 'permissive') {
        console.warn(msg);
      } else {
        throw new Error(msg);
      }
    }
  }
};


// $env - Environment and capability detection
var $env = {
  // Runtime detection
  /** @canopy-type Bool */
  isBrowser: typeof window !== 'undefined' && typeof document !== 'undefined',
  /** @canopy-type Bool */
  isNode: typeof process !== 'undefined' && process.versions && process.versions.node != null,
  /** @canopy-type Bool */
  isDeno: typeof Deno !== 'undefined',
  /** @canopy-type Bool */
  isBun: typeof Bun !== 'undefined',
  /** @canopy-type Bool */
  isWebWorker: typeof self !== 'undefined' && typeof importScripts === 'function' && typeof window === 'undefined',

  /** @canopy-type () -> String */
  getRuntime: function() {
    if ($env.isBun) return 'bun';
    if ($env.isDeno) return 'deno';
    if ($env.isNode) return 'node';
    if ($env.isWebWorker) return 'worker';
    if ($env.isBrowser) return 'browser';
    return 'unknown';
  },

  // Security context
  /** @canopy-type () -> Bool */
  isSecureContext: function() {
    if (typeof window !== 'undefined' && window.isSecureContext !== undefined) {
      return window.isSecureContext;
    }
    return true; // Non-browser assumed secure
  },

  // User activation (required for audio, fullscreen, clipboard, etc.)
  /** @canopy-type () -> Bool */
  hasUserActivation: function() {
    if (typeof navigator !== 'undefined' && navigator.userActivation) {
      return navigator.userActivation.isActive;
    }
    return true; // Non-browser: assume available
  },

  /** @canopy-type () -> Bool */
  hasBeenActivated: function() {
    if (typeof navigator !== 'undefined' && navigator.userActivation) {
      return navigator.userActivation.hasBeenActive;
    }
    return true;
  },

  // API availability checks
  /** @canopy-type () -> Bool */
  hasAudioContext: function() {
    return typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined';
  },

  /** @canopy-type () -> Bool */
  hasWebGL: function() {
    if (typeof document === 'undefined') return false;
    try {
      var c = document.createElement('canvas');
      return !!(c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (e) { return false; }
  },

  /** @canopy-type () -> Bool */
  hasWebGL2: function() {
    if (typeof document === 'undefined') return false;
    try {
      return !!document.createElement('canvas').getContext('webgl2');
    } catch (e) { return false; }
  },

  /** @canopy-type () -> Bool */
  hasWebGPU: function() {
    return typeof navigator !== 'undefined' && 'gpu' in navigator;
  },

  /** @canopy-type () -> Bool */
  hasServiceWorker: function() {
    return typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  },

  /** @canopy-type () -> Bool */
  hasClipboard: function() {
    return typeof navigator !== 'undefined' && 'clipboard' in navigator;
  },

  /** @canopy-type () -> Bool */
  hasGeolocation: function() {
    return typeof navigator !== 'undefined' && 'geolocation' in navigator;
  },

  /** @canopy-type () -> Bool */
  hasNotifications: function() {
    return typeof Notification !== 'undefined';
  },

  /** @canopy-type () -> Bool */
  hasMediaDevices: function() {
    return typeof navigator !== 'undefined' && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function';
  },

  /** @canopy-type () -> Bool */
  hasWebCrypto: function() {
    return typeof crypto !== 'undefined' && crypto.subtle;
  },

  /** @canopy-type () -> Bool */
  hasIndexedDB: function() {
    return typeof indexedDB !== 'undefined';
  },

  /** @canopy-type () -> Bool */
  hasLocalStorage: function() {
    try { return typeof localStorage !== 'undefined' && localStorage !== null; }
    catch (e) { return false; }
  },

  // Permission queries
  /** @canopy-type String -> Task x String */
  queryPermission: function(name) {
    if (typeof navigator === 'undefined' || !navigator.permissions) {
      return Promise.resolve('unavailable');
    }
    return navigator.permissions.query({ name: name })
      .then(function(r) { return r.state; })
      .catch(function() { return 'unavailable'; });
  },

  /** @canopy-type () -> String */
  getNotificationPermission: function() {
    if (typeof Notification === 'undefined') return 'unavailable';
    return Notification.permission;
  }
};



// ============================================================
// End Canopy FFI Runtime
// ============================================================


// FFI JavaScript content and bindings

// From external/basics.js (IIFE-isolated)
var _basics_BasicsFFIIIFE = (function() {
// Canopy Basics FFI — Bridges to runtime arithmetic and math primitives
//
// The actual implementations live in runtime.js as compiler infrastructure
// (prefixed with _Basics_). This FFI file re-exports them so that
// Basics.can can use the standard foreign import mechanism instead of
// Canopy.Kernel.Basics references.
//
// Imported in Basics.can via:
//   foreign import javascript "external/basics.js" as BasicsFFI


// -- ARITHMETIC --

/**
 * Add two numbers.
 * @canopy-type number -> number -> number
 * @name add
 */
var add = _Basics_add;

/**
 * Subtract two numbers.
 * @canopy-type number -> number -> number
 * @name sub
 */
var sub = _Basics_sub;

/**
 * Multiply two numbers.
 * @canopy-type number -> number -> number
 * @name mul
 */
var mul = _Basics_mul;

/**
 * Floating-point division.
 * @canopy-type Float -> Float -> Float
 * @name fdiv
 */
var fdiv = _Basics_fdiv;

/**
 * Integer division, truncating toward zero.
 * @canopy-type Int -> Int -> Int
 * @name idiv
 */
var idiv = _Basics_idiv;

/**
 * Exponentiation.
 * @canopy-type number -> number -> number
 * @name pow
 */
var pow = _Basics_pow;


// -- CONVERSIONS --

/**
 * Convert an integer to a float (identity in JS).
 * @canopy-type Int -> Float
 * @name toFloat
 */
var toFloat = _Basics_toFloat;

/**
 * Round to the nearest integer.
 * @canopy-type Float -> Int
 * @name round
 */
var round = _Basics_round;

/**
 * Round down to the nearest integer.
 * @canopy-type Float -> Int
 * @name floor
 */
var floor = _Basics_floor;

/**
 * Round up to the nearest integer.
 * @canopy-type Float -> Int
 * @name ceiling
 */
var ceiling = _Basics_ceiling;

/**
 * Truncate toward zero.
 * @canopy-type Float -> Int
 * @name truncate
 */
var truncate = _Basics_truncate;


// -- MODULAR ARITHMETIC --

/**
 * Modular arithmetic (result has the sign of the modulus).
 * @canopy-type Int -> Int -> Int
 * @name modBy
 */
var modBy = _Basics_modBy;

/**
 * Remainder after division (result has the sign of the dividend).
 * @canopy-type Int -> Int -> Int
 * @name remainderBy
 */
var remainderBy = _Basics_remainderBy;


// -- TRIGONOMETRY & MATH --

/**
 * Pi constant.
 * @canopy-type Float
 * @name pi
 */
var pi = _Basics_pi;

/**
 * Euler's number.
 * @canopy-type Float
 * @name e
 */
var e = _Basics_e;

/**
 * Cosine.
 * @canopy-type Float -> Float
 * @name cos
 */
var cos = _Basics_cos;

/**
 * Sine.
 * @canopy-type Float -> Float
 * @name sin
 */
var sin = _Basics_sin;

/**
 * Tangent.
 * @canopy-type Float -> Float
 * @name tan
 */
var tan = _Basics_tan;

/**
 * Arccosine.
 * @canopy-type Float -> Float
 * @name acos
 */
var acos = _Basics_acos;

/**
 * Arcsine.
 * @canopy-type Float -> Float
 * @name asin
 */
var asin = _Basics_asin;

/**
 * Arctangent.
 * @canopy-type Float -> Float
 * @name atan
 */
var atan = _Basics_atan;

/**
 * Two-argument arctangent.
 * @canopy-type Float -> Float -> Float
 * @name atan2
 */
var atan2 = _Basics_atan2;

/**
 * Square root.
 * @canopy-type Float -> Float
 * @name sqrt
 */
var sqrt = _Basics_sqrt;

/**
 * Natural logarithm.
 * @canopy-type Float -> Float
 * @name log
 */
var log = _Basics_log;


// -- FLOAT CHECKS --

/**
 * Check if a float is NaN.
 * @canopy-type Float -> Bool
 * @name isNaN
 */
var _isNaN = _Basics_isNaN;

/**
 * Check if a float is positive or negative infinity.
 * @canopy-type Float -> Bool
 * @name isInfinite
 */
var isInfinite = _Basics_isInfinite;


// -- BOOLEAN OPERATORS --

/**
 * Boolean NOT.
 * @canopy-type Bool -> Bool
 * @name not
 */
var not = _Basics_not;

/**
 * Boolean AND (short-circuiting).
 * @canopy-type Bool -> Bool -> Bool
 * @name and
 */
var and = _Basics_and;

/**
 * Boolean OR (short-circuiting).
 * @canopy-type Bool -> Bool -> Bool
 * @name or
 */
var or = _Basics_or;

/**
 * Boolean exclusive-or.
 * @canopy-type Bool -> Bool -> Bool
 * @name xor
 */
var xor = _Basics_xor;


// -- SAFE INTEGER CHECKS --

/**
 * The maximum safe integer in JavaScript (2^53 - 1).
 * @canopy-type Int
 * @name maxSafeInteger
 */
var maxSafeInteger = Number.MAX_SAFE_INTEGER;

/**
 * Check if a number is a safe integer.
 * @canopy-type Int -> Bool
 * @name isSafeInteger
 */
var isSafeInteger = Number.isSafeInteger;

return { add: add, sub: sub, mul: mul, fdiv: fdiv, idiv: idiv, pow: pow, toFloat: toFloat, round: round, floor: floor, ceiling: ceiling, truncate: truncate, modBy: modBy, remainderBy: remainderBy, pi: pi, e: e, cos: cos, sin: sin, tan: tan, acos: acos, asin: asin, atan: atan, atan2: atan2, sqrt: sqrt, log: log, _isNaN: _isNaN, isInfinite: isInfinite, not: not, and: and, or: or, xor: xor, maxSafeInteger: maxSafeInteger, isSafeInteger: isSafeInteger, _isNaN: _isNaN };
})();
var _isNaN = _basics_BasicsFFIIIFE._isNaN;
var _Basics_add = _basics_BasicsFFIIIFE.add;
var _Basics_sub = _basics_BasicsFFIIIFE.sub;
var _Basics_mul = _basics_BasicsFFIIIFE.mul;
var _Basics_fdiv = _basics_BasicsFFIIIFE.fdiv;
var _Basics_idiv = _basics_BasicsFFIIIFE.idiv;
var _Basics_pow = _basics_BasicsFFIIIFE.pow;
var _Basics_toFloat = _basics_BasicsFFIIIFE.toFloat;
var _Basics_round = _basics_BasicsFFIIIFE.round;
var _Basics_floor = _basics_BasicsFFIIIFE.floor;
var _Basics_ceiling = _basics_BasicsFFIIIFE.ceiling;
var _Basics_truncate = _basics_BasicsFFIIIFE.truncate;
var _Basics_modBy = _basics_BasicsFFIIIFE.modBy;
var _Basics_remainderBy = _basics_BasicsFFIIIFE.remainderBy;
var _Basics_pi = _basics_BasicsFFIIIFE.pi;
var _Basics_e = _basics_BasicsFFIIIFE.e;
var _Basics_cos = _basics_BasicsFFIIIFE.cos;
var _Basics_sin = _basics_BasicsFFIIIFE.sin;
var _Basics_tan = _basics_BasicsFFIIIFE.tan;
var _Basics_acos = _basics_BasicsFFIIIFE.acos;
var _Basics_asin = _basics_BasicsFFIIIFE.asin;
var _Basics_atan = _basics_BasicsFFIIIFE.atan;
var _Basics_atan2 = _basics_BasicsFFIIIFE.atan2;
var _Basics_sqrt = _basics_BasicsFFIIIFE.sqrt;
var _Basics_log = _basics_BasicsFFIIIFE.log;
var _Basics__isNaN = _basics_BasicsFFIIIFE._isNaN;
var _Basics_isInfinite = _basics_BasicsFFIIIFE.isInfinite;
var _Basics_not = _basics_BasicsFFIIIFE.not;
var _Basics_and = _basics_BasicsFFIIIFE.and;
var _Basics_or = _basics_BasicsFFIIIFE.or;
var _Basics_xor = _basics_BasicsFFIIIFE.xor;
var _Basics_maxSafeInteger = _basics_BasicsFFIIIFE.maxSafeInteger;
var _Basics_isSafeInteger = _basics_BasicsFFIIIFE.isSafeInteger;

// Bindings for external/basics.js
var BasicsFFI = BasicsFFI || {};
var $author$project$BasicsFFI$add = F2(function(_0, _1) { return $validate.Any((_basics_BasicsFFIIIFE.add.f||_basics_BasicsFFIIIFE.add)(_0, _1), 'BasicsFFI.add'); });
BasicsFFI.add = $author$project$BasicsFFI$add;
var $author$project$BasicsFFI$sub = F2(function(_0, _1) { return $validate.Any((_basics_BasicsFFIIIFE.sub.f||_basics_BasicsFFIIIFE.sub)(_0, _1), 'BasicsFFI.sub'); });
BasicsFFI.sub = $author$project$BasicsFFI$sub;
var $author$project$BasicsFFI$mul = F2(function(_0, _1) { return $validate.Any((_basics_BasicsFFIIIFE.mul.f||_basics_BasicsFFIIIFE.mul)(_0, _1), 'BasicsFFI.mul'); });
BasicsFFI.mul = $author$project$BasicsFFI$mul;
var $author$project$BasicsFFI$fdiv = F2(function(_0, _1) { return $validate.Float((_basics_BasicsFFIIIFE.fdiv.f||_basics_BasicsFFIIIFE.fdiv)(_0, _1), 'BasicsFFI.fdiv'); });
BasicsFFI.fdiv = $author$project$BasicsFFI$fdiv;
var $author$project$BasicsFFI$idiv = F2(function(_0, _1) { return $validate.Int((_basics_BasicsFFIIIFE.idiv.f||_basics_BasicsFFIIIFE.idiv)(_0, _1), 'BasicsFFI.idiv'); });
BasicsFFI.idiv = $author$project$BasicsFFI$idiv;
var $author$project$BasicsFFI$pow = F2(function(_0, _1) { return $validate.Any((_basics_BasicsFFIIIFE.pow.f||_basics_BasicsFFIIIFE.pow)(_0, _1), 'BasicsFFI.pow'); });
BasicsFFI.pow = $author$project$BasicsFFI$pow;
var $author$project$BasicsFFI$toFloat = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.toFloat(_0), 'BasicsFFI.toFloat'); };
BasicsFFI.toFloat = $author$project$BasicsFFI$toFloat;
var $author$project$BasicsFFI$round = function(_0) { return $validate.Int(_basics_BasicsFFIIIFE.round(_0), 'BasicsFFI.round'); };
BasicsFFI.round = $author$project$BasicsFFI$round;
var $author$project$BasicsFFI$floor = function(_0) { return $validate.Int(_basics_BasicsFFIIIFE.floor(_0), 'BasicsFFI.floor'); };
BasicsFFI.floor = $author$project$BasicsFFI$floor;
var $author$project$BasicsFFI$ceiling = function(_0) { return $validate.Int(_basics_BasicsFFIIIFE.ceiling(_0), 'BasicsFFI.ceiling'); };
BasicsFFI.ceiling = $author$project$BasicsFFI$ceiling;
var $author$project$BasicsFFI$truncate = function(_0) { return $validate.Int(_basics_BasicsFFIIIFE.truncate(_0), 'BasicsFFI.truncate'); };
BasicsFFI.truncate = $author$project$BasicsFFI$truncate;
var $author$project$BasicsFFI$modBy = F2(function(_0, _1) { return $validate.Int((_basics_BasicsFFIIIFE.modBy.f||_basics_BasicsFFIIIFE.modBy)(_0, _1), 'BasicsFFI.modBy'); });
BasicsFFI.modBy = $author$project$BasicsFFI$modBy;
var $author$project$BasicsFFI$remainderBy = F2(function(_0, _1) { return $validate.Int((_basics_BasicsFFIIIFE.remainderBy.f||_basics_BasicsFFIIIFE.remainderBy)(_0, _1), 'BasicsFFI.remainderBy'); });
BasicsFFI.remainderBy = $author$project$BasicsFFI$remainderBy;
var $author$project$BasicsFFI$pi = function() { return $validate.Float(_basics_BasicsFFIIIFE.pi(), 'BasicsFFI.pi'); };
BasicsFFI.pi = $author$project$BasicsFFI$pi;
var $author$project$BasicsFFI$e = function() { return $validate.Float(_basics_BasicsFFIIIFE.e(), 'BasicsFFI.e'); };
BasicsFFI.e = $author$project$BasicsFFI$e;
var $author$project$BasicsFFI$cos = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.cos(_0), 'BasicsFFI.cos'); };
BasicsFFI.cos = $author$project$BasicsFFI$cos;
var $author$project$BasicsFFI$sin = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.sin(_0), 'BasicsFFI.sin'); };
BasicsFFI.sin = $author$project$BasicsFFI$sin;
var $author$project$BasicsFFI$tan = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.tan(_0), 'BasicsFFI.tan'); };
BasicsFFI.tan = $author$project$BasicsFFI$tan;
var $author$project$BasicsFFI$acos = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.acos(_0), 'BasicsFFI.acos'); };
BasicsFFI.acos = $author$project$BasicsFFI$acos;
var $author$project$BasicsFFI$asin = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.asin(_0), 'BasicsFFI.asin'); };
BasicsFFI.asin = $author$project$BasicsFFI$asin;
var $author$project$BasicsFFI$atan = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.atan(_0), 'BasicsFFI.atan'); };
BasicsFFI.atan = $author$project$BasicsFFI$atan;
var $author$project$BasicsFFI$atan2 = F2(function(_0, _1) { return $validate.Float((_basics_BasicsFFIIIFE.atan2.f||_basics_BasicsFFIIIFE.atan2)(_0, _1), 'BasicsFFI.atan2'); });
BasicsFFI.atan2 = $author$project$BasicsFFI$atan2;
var $author$project$BasicsFFI$sqrt = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.sqrt(_0), 'BasicsFFI.sqrt'); };
BasicsFFI.sqrt = $author$project$BasicsFFI$sqrt;
var $author$project$BasicsFFI$log = function(_0) { return $validate.Float(_basics_BasicsFFIIIFE.log(_0), 'BasicsFFI.log'); };
BasicsFFI.log = $author$project$BasicsFFI$log;
var $author$project$BasicsFFI$isNaN = function(_0) { return $validate.Bool(_basics_BasicsFFIIIFE._isNaN(_0), 'BasicsFFI.isNaN'); };
BasicsFFI.isNaN = $author$project$BasicsFFI$isNaN;
var $author$project$BasicsFFI$isInfinite = function(_0) { return $validate.Bool(_basics_BasicsFFIIIFE.isInfinite(_0), 'BasicsFFI.isInfinite'); };
BasicsFFI.isInfinite = $author$project$BasicsFFI$isInfinite;
var $author$project$BasicsFFI$not = function(_0) { return $validate.Bool(_basics_BasicsFFIIIFE.not(_0), 'BasicsFFI.not'); };
BasicsFFI.not = $author$project$BasicsFFI$not;
var $author$project$BasicsFFI$and = F2(function(_0, _1) { return $validate.Bool((_basics_BasicsFFIIIFE.and.f||_basics_BasicsFFIIIFE.and)(_0, _1), 'BasicsFFI.and'); });
BasicsFFI.and = $author$project$BasicsFFI$and;
var $author$project$BasicsFFI$or = F2(function(_0, _1) { return $validate.Bool((_basics_BasicsFFIIIFE.or.f||_basics_BasicsFFIIIFE.or)(_0, _1), 'BasicsFFI.or'); });
BasicsFFI.or = $author$project$BasicsFFI$or;
var $author$project$BasicsFFI$xor = F2(function(_0, _1) { return $validate.Bool((_basics_BasicsFFIIIFE.xor.f||_basics_BasicsFFIIIFE.xor)(_0, _1), 'BasicsFFI.xor'); });
BasicsFFI.xor = $author$project$BasicsFFI$xor;
var $author$project$BasicsFFI$maxSafeInteger = function() { return $validate.Int(_basics_BasicsFFIIIFE.maxSafeInteger(), 'BasicsFFI.maxSafeInteger'); };
BasicsFFI.maxSafeInteger = $author$project$BasicsFFI$maxSafeInteger;
var $author$project$BasicsFFI$isSafeInteger = function(_0) { return $validate.Bool(_basics_BasicsFFIIIFE.isSafeInteger(_0), 'BasicsFFI.isSafeInteger'); };
BasicsFFI.isSafeInteger = $author$project$BasicsFFI$isSafeInteger;


// From external/bitwise.js (IIFE-isolated)
var _bitwise_BitwiseFFIIIFE = (function() {
// Canopy Bitwise FFI — Bitwise integer operations
//
// Imported in Bitwise.can via:
//   foreign import javascript "external/bitwise.js" as BitwiseFFI


/**
 * Bitwise AND of two integers.
 * @canopy-type Int -> Int -> Int
 * @name and
 * @param {number} a - First operand
 * @param {number} b - Second operand
 * @returns {number} Bitwise AND result
 */
var and = F2(function(a, b)
{
	return a & b;
});

/**
 * Bitwise OR of two integers.
 * @canopy-type Int -> Int -> Int
 * @name or
 * @param {number} a - First operand
 * @param {number} b - Second operand
 * @returns {number} Bitwise OR result
 */
var or = F2(function(a, b)
{
	return a | b;
});

/**
 * Bitwise XOR of two integers.
 * @canopy-type Int -> Int -> Int
 * @name xor
 * @param {number} a - First operand
 * @param {number} b - Second operand
 * @returns {number} Bitwise XOR result
 */
var xor = F2(function(a, b)
{
	return a ^ b;
});

/**
 * Bitwise XOR of two integers.
 * @canopy-type Int -> Int -> Int
 * @name xor
 * @param {number} a - First operand
 * @param {number} b - Second operand
 * @returns {number} Bitwise XOR result
 */
var xor = F2(function(a, b)
{
	return a ^ b;
});

/**
 * Bitwise complement (NOT) of an integer.
 * Flips every bit.
 * @canopy-type Int -> Int
 * @name complement
 * @param {number} a - Operand
 * @returns {number} Bitwise complement
 */
function complement(a)
{
	return ~a;
}

/**
 * Shift bits to the left by the given offset.
 * Fills with zeros on the right.
 * @canopy-type Int -> Int -> Int
 * @name shiftLeftBy
 * @param {number} offset - Number of bits to shift
 * @param {number} a - Value to shift
 * @returns {number} Left-shifted value
 */
var shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

/**
 * Shift bits to the right by the given offset.
 * Fills with the sign bit on the left (arithmetic shift).
 * @canopy-type Int -> Int -> Int
 * @name shiftRightBy
 * @param {number} offset - Number of bits to shift
 * @param {number} a - Value to shift
 * @returns {number} Right-shifted value (sign-preserving)
 */
var shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

/**
 * Shift bits to the right by the given offset.
 * Fills with zeros on the left (logical shift).
 * @canopy-type Int -> Int -> Int
 * @name shiftRightZfBy
 * @param {number} offset - Number of bits to shift
 * @param {number} a - Value to shift
 * @returns {number} Right-shifted value (zero-filling)
 */
var shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});

/**
 * Shift bits to the right by the given offset.
 * Fills with zeros on the left (logical shift).
 * @canopy-type Int -> Int -> Int
 * @name shiftRightZfBy
 * @param {number} offset - Number of bits to shift
 * @param {number} a - Value to shift
 * @returns {number} Right-shifted value (zero-filling)
 */
var shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});

return { and: and, or: or, xor: xor, complement: complement, shiftLeftBy: shiftLeftBy, shiftRightBy: shiftRightBy, shiftRightZfBy: shiftRightZfBy };
})();
var _Bitwise_and = _bitwise_BitwiseFFIIIFE.and;
var _Bitwise_or = _bitwise_BitwiseFFIIIFE.or;
var _Bitwise_xor = _bitwise_BitwiseFFIIIFE.xor;
var _Bitwise_complement = _bitwise_BitwiseFFIIIFE.complement;
var _Bitwise_shiftLeftBy = _bitwise_BitwiseFFIIIFE.shiftLeftBy;
var _Bitwise_shiftRightBy = _bitwise_BitwiseFFIIIFE.shiftRightBy;
var _Bitwise_shiftRightZfBy = _bitwise_BitwiseFFIIIFE.shiftRightZfBy;

// Bindings for external/bitwise.js
var BitwiseFFI = BitwiseFFI || {};
var $author$project$BitwiseFFI$and = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.and.f||_bitwise_BitwiseFFIIIFE.and)(_0, _1), 'BitwiseFFI.and'); });
BitwiseFFI.and = $author$project$BitwiseFFI$and;
var $author$project$BitwiseFFI$or = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.or.f||_bitwise_BitwiseFFIIIFE.or)(_0, _1), 'BitwiseFFI.or'); });
BitwiseFFI.or = $author$project$BitwiseFFI$or;
var $author$project$BitwiseFFI$xor = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.xor.f||_bitwise_BitwiseFFIIIFE.xor)(_0, _1), 'BitwiseFFI.xor'); });
BitwiseFFI.xor = $author$project$BitwiseFFI$xor;
var $author$project$BitwiseFFI$complement = function(_0) { return $validate.Int(_bitwise_BitwiseFFIIIFE.complement(_0), 'BitwiseFFI.complement'); };
BitwiseFFI.complement = $author$project$BitwiseFFI$complement;
var $author$project$BitwiseFFI$shiftLeftBy = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.shiftLeftBy.f||_bitwise_BitwiseFFIIIFE.shiftLeftBy)(_0, _1), 'BitwiseFFI.shiftLeftBy'); });
BitwiseFFI.shiftLeftBy = $author$project$BitwiseFFI$shiftLeftBy;
var $author$project$BitwiseFFI$shiftRightBy = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.shiftRightBy.f||_bitwise_BitwiseFFIIIFE.shiftRightBy)(_0, _1), 'BitwiseFFI.shiftRightBy'); });
BitwiseFFI.shiftRightBy = $author$project$BitwiseFFI$shiftRightBy;
var $author$project$BitwiseFFI$shiftRightZfBy = F2(function(_0, _1) { return $validate.Int((_bitwise_BitwiseFFIIIFE.shiftRightZfBy.f||_bitwise_BitwiseFFIIIFE.shiftRightZfBy)(_0, _1), 'BitwiseFFI.shiftRightZfBy'); });
BitwiseFFI.shiftRightZfBy = $author$project$BitwiseFFI$shiftRightZfBy;


// From external/browser.js (IIFE-isolated)
var _browser_BrowserFFIIIFE = (function() {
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
				_VirtualDom_divertHrefToApp_push(divertHrefToApp);
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
				bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp_pop();
				(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
			});
		}
	);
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
				_VirtualDom_divertHrefToApp_push(divertHrefToApp);
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
				bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp_pop();
				(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
			});
		}
	);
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
				_VirtualDom_divertHrefToApp_push(divertHrefToApp);
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
				bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp_pop();
				(title !== doc.title) && (_VirtualDom_doc.title = title = doc.title);
			});
		}
	);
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
				_VirtualDom_divertHrefToApp_push(divertHrefToApp);
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
				bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp_pop();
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
					_VirtualDom_divertHrefToApp_push(null);
					var doc = view(model);
					var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.body);
					bodyNode = _VirtualDom_update(bodyNode, currNode, nextNode, sendToApp);
					currNode = nextNode;
					_VirtualDom_divertHrefToApp_pop();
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
	_Browser_safeDraw(draw, model);

	var state = 0; /* NO_REQUEST */

	function updateIfNeeded()
	{
		state = state === 2 /* EXTRA_REQUEST */
			? 0 /* NO_REQUEST */
			: ( _Browser_requestAnimationFrame(updateIfNeeded), _Browser_safeDraw(draw, model), 2 /* EXTRA_REQUEST */ );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( _Browser_safeDraw(draw, model),
				state === 1 /* PENDING_REQUEST */ && (state = 2 /* EXTRA_REQUEST */)
				)
			: ( state === 0 /* NO_REQUEST */ && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 1 /* PENDING_REQUEST */
				);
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
				var href = domNode.getAttribute('href');
				if (!href || href === '')
				{
					return;
				}
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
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
 * back. After navigating, triggers the key callback to notify the application
 * of the URL change. A value of 0 is a no-op.
 *
 * @canopy-type a -> b -> Int -> c
 * @name go
 */
var go = F3(function(taskPerform, key, n)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});


// ============================================================================
// NAVIGATION
// ============================================================================


/**
 * Navigate the browser history by a relative number of steps.
 *
 * Wraps history.go(n) in a command. A positive n goes forward, negative goes
 * back. After navigating, triggers the key callback to notify the application
 * of the URL change. A value of 0 is a no-op.
 *
 * @canopy-type a -> b -> Int -> c
 * @name go
 */
var go = F3(function(taskPerform, key, n)
{
	return A2(taskPerform, _Basics_never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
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
 * When the event fires, the sendToSelf callback is invoked with the raw
 * event object. Uses passive listeners where supported for better scroll
 * performance. Returns a Task that resolves to the process ID.
 *
 * @canopy-type a -> String -> (Json.Decode.Value -> b) -> c
 * @name on
 */
var on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});


/**
 * Attach a global event listener to a DOM node (document or window).
 *
 * Spawns a process that listens for the named event on the given node.
 * When the event fires, the sendToSelf callback is invoked with the raw
 * event object. Uses passive listeners where supported for better scroll
 * performance. Returns a Task that resolves to the process ID.
 *
 * @canopy-type a -> String -> (Json.Decode.Value -> b) -> c
 * @name on
 */
var on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});


/**
 * Attach a global event listener to a DOM node (document or window).
 *
 * Spawns a process that listens for the named event on the given node.
 * When the event fires, the sendToSelf callback is invoked with the raw
 * event object. Uses passive listeners where supported for better scroll
 * performance. Returns a Task that resolves to the process ID.
 *
 * @canopy-type a -> String -> (Json.Decode.Value -> b) -> c
 * @name on
 */
var on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});


/**
 * Attempt to decode a JSON event using a decoder.
 *
 * Runs the provided JSON decoder against a raw DOM event value. Returns
 * Just msg on successful decode, Nothing on failure. Used by the event
 * effect manager to filter and transform raw events into application messages.
 *
 * @canopy-type Json.Decode.Decoder msg -> Json.Decode.Value -> Maybe msg
 * @name decodeEvent
 */
var decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return _Result_isOk(result) ? _Maybe_Just(result.a) : _Maybe_Nothing;
});


/**
 * Attempt to decode a JSON event using a decoder.
 *
 * Runs the provided JSON decoder against a raw DOM event value. Returns
 * Just msg on successful decode, Nothing on failure. Used by the event
 * effect manager to filter and transform raw events into application messages.
 *
 * @canopy-type Json.Decode.Decoder msg -> Json.Decode.Value -> Maybe msg
 * @name decodeEvent
 */
var decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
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
			var node = document.getElementById(id);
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
		viewport: {
			x: _Browser_window.pageXOffset,
			y: _Browser_window.pageYOffset,
			width: _Browser_doc.documentElement.clientWidth,
			height: _Browser_doc.documentElement.clientHeight
		}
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
	return {
		width: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		height: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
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
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			scene: _Browser_getScene(),
			viewport: {
				x: x,
				y: y,
				width: _Browser_doc.documentElement.clientWidth,
				height: _Browser_doc.documentElement.clientHeight
			},
			element: {
				x: x + rect.left,
				y: y + rect.top,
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
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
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
		try
		{
			_Browser_window.location = url;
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

return { element: element, document_: document_, documentProgram: documentProgram, _Browser_makeAnimator: _Browser_makeAnimator, application: application, go: go, pushUrl: pushUrl, replaceUrl: replaceUrl, on: on, decodeEvent: decodeEvent, visibilityInfo: visibilityInfo, rAF: rAF, now: now, _Browser_withNode: _Browser_withNode, withWindow: withWindow, call: call, scrollIntoView: scrollIntoView, getViewport: getViewport, _Browser_getScene: _Browser_getScene, setViewport: setViewport, getViewportOf: getViewportOf, setViewportOf: setViewportOf, getElement: getElement, reload: reload, load: load, doc: doc, window_: window_, openDebuggerPopup: openDebuggerPopup, renderDebuggerPopup: renderDebuggerPopup, _Browser_cancelAnimationFrame: _Browser_cancelAnimationFrame, _Browser_requestAnimationFrame: _Browser_requestAnimationFrame, _Browser_makeAnimator: _Browser_makeAnimator, _Browser_safeDraw: _Browser_safeDraw, _Browser_fakeNode: _Browser_fakeNode, _Browser_doc: _Browser_doc, _Browser_window: _Browser_window, _Browser_withNode: _Browser_withNode, _Browser_getScene: _Browser_getScene };
})();
var _Browser_cancelAnimationFrame = _browser_BrowserFFIIIFE._Browser_cancelAnimationFrame;
var _Browser_requestAnimationFrame = _browser_BrowserFFIIIFE._Browser_requestAnimationFrame;
var _Browser_makeAnimator = _browser_BrowserFFIIIFE._Browser_makeAnimator;
var _Browser_safeDraw = _browser_BrowserFFIIIFE._Browser_safeDraw;
var _Browser_fakeNode = _browser_BrowserFFIIIFE._Browser_fakeNode;
var _Browser_doc = _browser_BrowserFFIIIFE._Browser_doc;
var _Browser_window = _browser_BrowserFFIIIFE._Browser_window;
var _Browser_withNode = _browser_BrowserFFIIIFE._Browser_withNode;
var _Browser_getScene = _browser_BrowserFFIIIFE._Browser_getScene;
var _Browser_element = _browser_BrowserFFIIIFE.element;
var _Browser_document_ = _browser_BrowserFFIIIFE.document_;
var _Browser_documentProgram = _browser_BrowserFFIIIFE.documentProgram;
var _Browser__Browser_makeAnimator = _browser_BrowserFFIIIFE._Browser_makeAnimator;
var _Browser_application = _browser_BrowserFFIIIFE.application;
var _Browser_go = _browser_BrowserFFIIIFE.go;
var _Browser_pushUrl = _browser_BrowserFFIIIFE.pushUrl;
var _Browser_replaceUrl = _browser_BrowserFFIIIFE.replaceUrl;
var _Browser_on = _browser_BrowserFFIIIFE.on;
var _Browser_decodeEvent = _browser_BrowserFFIIIFE.decodeEvent;
var _Browser_visibilityInfo = _browser_BrowserFFIIIFE.visibilityInfo;
var _Browser_rAF = _browser_BrowserFFIIIFE.rAF;
var _Browser_now = _browser_BrowserFFIIIFE.now;
var _Browser__Browser_withNode = _browser_BrowserFFIIIFE._Browser_withNode;
var _Browser_withWindow = _browser_BrowserFFIIIFE.withWindow;
var _Browser_call = _browser_BrowserFFIIIFE.call;
var _Browser_scrollIntoView = _browser_BrowserFFIIIFE.scrollIntoView;
var _Browser_getViewport = _browser_BrowserFFIIIFE.getViewport;
var _Browser__Browser_getScene = _browser_BrowserFFIIIFE._Browser_getScene;
var _Browser_setViewport = _browser_BrowserFFIIIFE.setViewport;
var _Browser_getViewportOf = _browser_BrowserFFIIIFE.getViewportOf;
var _Browser_setViewportOf = _browser_BrowserFFIIIFE.setViewportOf;
var _Browser_getElement = _browser_BrowserFFIIIFE.getElement;
var _Browser_reload = _browser_BrowserFFIIIFE.reload;
var _Browser_load = _browser_BrowserFFIIIFE.load;
var _Browser_doc = _browser_BrowserFFIIIFE.doc;
var _Browser_window_ = _browser_BrowserFFIIIFE.window_;
var _Browser_openDebuggerPopup = _browser_BrowserFFIIIFE.openDebuggerPopup;
var _Browser_renderDebuggerPopup = _browser_BrowserFFIIIFE.renderDebuggerPopup;

// Bindings for external/browser.js
var BrowserFFI = BrowserFFI || {};
var $author$project$BrowserFFI$element = F4(function(_0, _1, _2, _3) { return $validate.Any((_browser_BrowserFFIIIFE.element.f||_browser_BrowserFFIIIFE.element)(_0, _1, _2, _3), 'BrowserFFI.element'); });
BrowserFFI.element = $author$project$BrowserFFI$element;
var $author$project$BrowserFFI$document = function(_0) { return $validate.Any(_browser_BrowserFFIIIFE.document_(_0), 'BrowserFFI.document'); };
BrowserFFI.document = $author$project$BrowserFFI$document;
var $author$project$BrowserFFI$documentProgram = F4(function(_0, _1, _2, _3) { return $validate.Any((_browser_BrowserFFIIIFE.documentProgram.f||_browser_BrowserFFIIIFE.documentProgram)(_0, _1, _2, _3), 'BrowserFFI.documentProgram'); });
BrowserFFI.documentProgram = $author$project$BrowserFFI$documentProgram;
var $author$project$BrowserFFI$makeAnimator = F2(function(_0, _1) { return $validate.Unit((_browser_BrowserFFIIIFE._Browser_makeAnimator.f||_browser_BrowserFFIIIFE._Browser_makeAnimator)(_0, _1), 'BrowserFFI.makeAnimator'); });
BrowserFFI.makeAnimator = $author$project$BrowserFFI$makeAnimator;
var $author$project$BrowserFFI$application = F7(function(_0, _1, _2, _3, _4, _5, _6) { return $validate.Any((_browser_BrowserFFIIIFE.application.f||_browser_BrowserFFIIIFE.application)(_0, _1, _2, _3, _4, _5, _6), 'BrowserFFI.application'); });
BrowserFFI.application = $author$project$BrowserFFI$application;
var $author$project$BrowserFFI$go = F3(function(_0, _1, _2) { return $validate.Any((_browser_BrowserFFIIIFE.go.f||_browser_BrowserFFIIIFE.go)(_0, _1, _2), 'BrowserFFI.go'); });
BrowserFFI.go = $author$project$BrowserFFI$go;
var $author$project$BrowserFFI$pushUrl = F3(function(_0, _1, _2) { return $validate.Any((_browser_BrowserFFIIIFE.pushUrl.f||_browser_BrowserFFIIIFE.pushUrl)(_0, _1, _2), 'BrowserFFI.pushUrl'); });
BrowserFFI.pushUrl = $author$project$BrowserFFI$pushUrl;
var $author$project$BrowserFFI$replaceUrl = F3(function(_0, _1, _2) { return $validate.Any((_browser_BrowserFFIIIFE.replaceUrl.f||_browser_BrowserFFIIIFE.replaceUrl)(_0, _1, _2), 'BrowserFFI.replaceUrl'); });
BrowserFFI.replaceUrl = $author$project$BrowserFFI$replaceUrl;
var $author$project$BrowserFFI$on = F3(function(_0, _1, _2) { return $validate.Any((_browser_BrowserFFIIIFE.on.f||_browser_BrowserFFIIIFE.on)(_0, _1, _2), 'BrowserFFI.on'); });
BrowserFFI.on = $author$project$BrowserFFI$on;
var $author$project$BrowserFFI$decodeEvent = F2(function(_0, _1) { return $validate.Maybe($validate.Any)((_browser_BrowserFFIIIFE.decodeEvent.f||_browser_BrowserFFIIIFE.decodeEvent)(_0, _1), 'BrowserFFI.decodeEvent'); });
BrowserFFI.decodeEvent = $author$project$BrowserFFI$decodeEvent;
var $author$project$BrowserFFI$visibilityInfo = function(_0) { return $validate.Record([['hidden', $validate.String], ['change', $validate.String]])(_browser_BrowserFFIIIFE.visibilityInfo(_0), 'BrowserFFI.visibilityInfo'); };
BrowserFFI.visibilityInfo = $author$project$BrowserFFI$visibilityInfo;
var $author$project$BrowserFFI$rAF = function(_0) { return $validate.Task($validate.Any, $validate.Int)(_browser_BrowserFFIIIFE.rAF(_0), 'BrowserFFI.rAF'); };
BrowserFFI.rAF = $author$project$BrowserFFI$rAF;
var $author$project$BrowserFFI$now = function(_0) { return $validate.Task($validate.Any, $validate.Int)(_browser_BrowserFFIIIFE.now(_0), 'BrowserFFI.now'); };
BrowserFFI.now = $author$project$BrowserFFI$now;
var $author$project$BrowserFFI$withNode = F2(function(_0, _1) { return $validate.Any((_browser_BrowserFFIIIFE._Browser_withNode.f||_browser_BrowserFFIIIFE._Browser_withNode)(_0, _1), 'BrowserFFI.withNode'); });
BrowserFFI.withNode = $author$project$BrowserFFI$withNode;
var $author$project$BrowserFFI$withWindow = function(_0) { return $validate.Any(_browser_BrowserFFIIIFE.withWindow(_0), 'BrowserFFI.withWindow'); };
BrowserFFI.withWindow = $author$project$BrowserFFI$withWindow;
var $author$project$BrowserFFI$call = F2(function(_0, _1) { return $validate.Any((_browser_BrowserFFIIIFE.call.f||_browser_BrowserFFIIIFE.call)(_0, _1), 'BrowserFFI.call'); });
BrowserFFI.call = $author$project$BrowserFFI$call;
var $author$project$BrowserFFI$scrollIntoView = function(_0) { return $validate.Any(_browser_BrowserFFIIIFE.scrollIntoView(_0), 'BrowserFFI.scrollIntoView'); };
BrowserFFI.scrollIntoView = $author$project$BrowserFFI$scrollIntoView;
var $author$project$BrowserFFI$getViewport = function(_0) { return $validate.Record([['scene', $validate.Record([['width', $validate.Float], ['height', $validate.Float]])]])(_browser_BrowserFFIIIFE.getViewport(_0), 'BrowserFFI.getViewport'); };
BrowserFFI.getViewport = $author$project$BrowserFFI$getViewport;
var $author$project$BrowserFFI$getScene = function(_0) { return $validate.Record([['width', $validate.Float], ['height', $validate.Float]])(_browser_BrowserFFIIIFE._Browser_getScene(_0), 'BrowserFFI.getScene'); };
BrowserFFI.getScene = $author$project$BrowserFFI$getScene;
var $author$project$BrowserFFI$setViewport = F2(function(_0, _1) { return $validate.Any((_browser_BrowserFFIIIFE.setViewport.f||_browser_BrowserFFIIIFE.setViewport)(_0, _1), 'BrowserFFI.setViewport'); });
BrowserFFI.setViewport = $author$project$BrowserFFI$setViewport;
var $author$project$BrowserFFI$getViewportOf = function(_0) { return $validate.Any(_browser_BrowserFFIIIFE.getViewportOf(_0), 'BrowserFFI.getViewportOf'); };
BrowserFFI.getViewportOf = $author$project$BrowserFFI$getViewportOf;
var $author$project$BrowserFFI$setViewportOf = F3(function(_0, _1, _2) { return $validate.Any((_browser_BrowserFFIIIFE.setViewportOf.f||_browser_BrowserFFIIIFE.setViewportOf)(_0, _1, _2), 'BrowserFFI.setViewportOf'); });
BrowserFFI.setViewportOf = $author$project$BrowserFFI$setViewportOf;
var $author$project$BrowserFFI$getElement = function(_0) { return $validate.Any(_browser_BrowserFFIIIFE.getElement(_0), 'BrowserFFI.getElement'); };
BrowserFFI.getElement = $author$project$BrowserFFI$getElement;
var $author$project$BrowserFFI$reload = F2(function(_0, _1) { return $validate.Any((_browser_BrowserFFIIIFE.reload.f||_browser_BrowserFFIIIFE.reload)(_0, _1), 'BrowserFFI.reload'); });
BrowserFFI.reload = $author$project$BrowserFFI$reload;
var $author$project$BrowserFFI$load = F2(function(_0, _1) { return $validate.Any((_browser_BrowserFFIIIFE.load.f||_browser_BrowserFFIIIFE.load)(_0, _1), 'BrowserFFI.load'); });
BrowserFFI.load = $author$project$BrowserFFI$load;
var $author$project$BrowserFFI$doc = function() { return $validate.Opaque('Node')(_browser_BrowserFFIIIFE.doc(), 'BrowserFFI.doc'); };
BrowserFFI.doc = $author$project$BrowserFFI$doc;
var $author$project$BrowserFFI$window = function() { return $validate.Opaque('Node')(_browser_BrowserFFIIIFE.window_(), 'BrowserFFI.window'); };
BrowserFFI.window = $author$project$BrowserFFI$window;
var $author$project$BrowserFFI$openDebuggerPopup = F3(function(_0, _1, _2) { return $validate.Opaque('Window')((_browser_BrowserFFIIIFE.openDebuggerPopup.f||_browser_BrowserFFIIIFE.openDebuggerPopup)(_0, _1, _2), 'BrowserFFI.openDebuggerPopup'); });
BrowserFFI.openDebuggerPopup = $author$project$BrowserFFI$openDebuggerPopup;
var $author$project$BrowserFFI$renderDebuggerPopup = F2(function(_0, _1) { return $validate.Unit((_browser_BrowserFFIIIFE.renderDebuggerPopup.f||_browser_BrowserFFIIIFE.renderDebuggerPopup)(_0, _1), 'BrowserFFI.renderDebuggerPopup'); });
BrowserFFI.renderDebuggerPopup = $author$project$BrowserFFI$renderDebuggerPopup;


// From external/char.js (IIFE-isolated)
var _char_CharFFIIIFE = (function() {
// Canopy Char FFI — Character operation primitives
//
// Imported in Char.can via:
//   foreign import javascript "external/char.js" as CharFFI


/**
 * Get the Unicode code point of a character.
 * Handles surrogate pairs for characters outside the Basic Multilingual Plane.
 * @canopy-type Char -> Int
 * @name toCode
 * @param {string} char - Single character (may be a surrogate pair)
 * @returns {number} Unicode code point
 */
function toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

/**
 * Create a character from a Unicode code point.
 * Returns the Unicode replacement character for out-of-range values.
 * @canopy-type Int -> Char
 * @name fromCode
 * @param {number} code - Unicode code point (0 to 0x10FFFF)
 * @returns {string} Character for the given code point
 */
function fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

/**
 * Convert a character to upper case using Unicode rules.
 * @canopy-type Char -> Char
 * @name toUpper
 * @param {string} char - Input character
 * @returns {string} Uppercased character
 */
function toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

/**
 * Convert a character to lower case using Unicode rules.
 * @canopy-type Char -> Char
 * @name toLower
 * @param {string} char - Input character
 * @returns {string} Lowercased character
 */
function toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

/**
 * Convert a character to upper case using locale-specific rules.
 * @canopy-type Char -> Char
 * @name toLocaleUpper
 * @param {string} char - Input character
 * @returns {string} Locale-uppercased character
 */
function toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

/**
 * Convert a character to lower case using locale-specific rules.
 * @canopy-type Char -> Char
 * @name toLocaleLower
 * @param {string} char - Input character
 * @returns {string} Locale-lowercased character
 */
function toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}

return { toCode: toCode, fromCode: fromCode, toUpper: toUpper, toLower: toLower, toLocaleUpper: toLocaleUpper, toLocaleLower: toLocaleLower };
})();
var _Char_toCode = _char_CharFFIIIFE.toCode;
var _Char_fromCode = _char_CharFFIIIFE.fromCode;
var _Char_toUpper = _char_CharFFIIIFE.toUpper;
var _Char_toLower = _char_CharFFIIIFE.toLower;
var _Char_toLocaleUpper = _char_CharFFIIIFE.toLocaleUpper;
var _Char_toLocaleLower = _char_CharFFIIIFE.toLocaleLower;

// Bindings for external/char.js
var CharFFI = CharFFI || {};
var $author$project$CharFFI$toCode = function(_0) { return $validate.Int(_char_CharFFIIIFE.toCode(_0), 'CharFFI.toCode'); };
CharFFI.toCode = $author$project$CharFFI$toCode;
var $author$project$CharFFI$fromCode = function(_0) { return $validate.Opaque('Char')(_char_CharFFIIIFE.fromCode(_0), 'CharFFI.fromCode'); };
CharFFI.fromCode = $author$project$CharFFI$fromCode;
var $author$project$CharFFI$toUpper = function(_0) { return $validate.Opaque('Char')(_char_CharFFIIIFE.toUpper(_0), 'CharFFI.toUpper'); };
CharFFI.toUpper = $author$project$CharFFI$toUpper;
var $author$project$CharFFI$toLower = function(_0) { return $validate.Opaque('Char')(_char_CharFFIIIFE.toLower(_0), 'CharFFI.toLower'); };
CharFFI.toLower = $author$project$CharFFI$toLower;
var $author$project$CharFFI$toLocaleUpper = function(_0) { return $validate.Opaque('Char')(_char_CharFFIIIFE.toLocaleUpper(_0), 'CharFFI.toLocaleUpper'); };
CharFFI.toLocaleUpper = $author$project$CharFFI$toLocaleUpper;
var $author$project$CharFFI$toLocaleLower = function(_0) { return $validate.Opaque('Char')(_char_CharFFIIIFE.toLocaleLower(_0), 'CharFFI.toLocaleLower'); };
CharFFI.toLocaleLower = $author$project$CharFFI$toLocaleLower;


// From external/debug.js (IIFE-isolated)
var _debug_DebugFFIIIFE = (function() {
/**
 * @name toString
 * @canopy-type a -> String
 */
var toString = _Debug_toString;

/**
 * @name log
 * @canopy-type String -> a -> a
 */
var log = _Debug_log;

/**
 * @name todo
 * @canopy-type String -> a
 */
var todo = _Debug_todo;

return { toString: toString, log: log, todo: todo };
})();
var _Debug_toString = _debug_DebugFFIIIFE.toString;
var _Debug_log = _debug_DebugFFIIIFE.log;
var _Debug_todo = _debug_DebugFFIIIFE.todo;

// Bindings for external/debug.js
var DebugFFI = DebugFFI || {};
var $author$project$DebugFFI$toString = function(_0) { return $validate.String(_debug_DebugFFIIIFE.toString(_0), 'DebugFFI.toString'); };
DebugFFI.toString = $author$project$DebugFFI$toString;
var $author$project$DebugFFI$log = F2(function(_0, _1) { return $validate.Any((_debug_DebugFFIIIFE.log.f||_debug_DebugFFIIIFE.log)(_0, _1), 'DebugFFI.log'); });
DebugFFI.log = $author$project$DebugFFI$log;
var $author$project$DebugFFI$todo = function(_0) { return $validate.Any(_debug_DebugFFIIIFE.todo(_0), 'DebugFFI.todo'); };
DebugFFI.todo = $author$project$DebugFFI$todo;


// From external/jsarray.js (IIFE-isolated)
var _jsarray_JsArrayFFIIIFE = (function() {
// Canopy JsArray FFI — Low-level JavaScript array operations
//
// These are the performance-critical array primitives used by the
// Array module's internal tree representation. They operate on raw
// JavaScript arrays (not Canopy Lists).
//
// Imported in Canopy/JsArray.can via:
//   foreign import javascript "external/jsarray.js" as JsArrayFFI


/**
 * An empty JavaScript array.
 * @canopy-type JsArray a
 * @name empty
 */
var empty = [];

/**
 * Create a single-element array.
 * @canopy-type a -> JsArray a
 * @name singleton
 * @param {*} value - Element value
 * @returns {Array} Single-element array
 */
function singleton(value)
{
    return [value];
}

/**
 * Get the number of elements in a JavaScript array.
 * @canopy-type JsArray a -> Int
 * @name length
 * @param {Array} array - Input array
 * @returns {number} Number of elements
 */
function length(array)
{
    return array.length;
}

/**
 * Initialize an array of a given size using an index-mapping function.
 * @canopy-type Int -> Int -> (Int -> a) -> JsArray a
 * @name initialize
 * @param {number} size - Number of elements
 * @param {number} offset - Starting index passed to func
 * @param {function} func - Maps index to element
 * @returns {Array} Initialized array
 */
var initialize = F3(function(size, offset, func)
{
    if (size < 0) { size = 0; }
    if (size > 67108864) { size = 67108864; }
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

/**
 * Initialize an array of a given size using an index-mapping function.
 * @canopy-type Int -> Int -> (Int -> a) -> JsArray a
 * @name initialize
 * @param {number} size - Number of elements
 * @param {number} offset - Starting index passed to func
 * @param {function} func - Maps index to element
 * @returns {Array} Initialized array
 */
var initialize = F3(function(size, offset, func)
{
    if (size < 0) { size = 0; }
    if (size > 67108864) { size = 67108864; }
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

/**
 * Initialize an array from a Canopy List, taking at most max elements.
 * Returns a tuple of (array, remaining list).
 * @canopy-type Int -> List a -> ( JsArray a, List a )
 * @name initializeFromList
 * @param {number} max - Maximum elements to take
 * @param {Object} ls - Canopy List
 * @returns {Object} Tuple of (array, remaining list)
 */
var initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

/**
 * Initialize an array from a Canopy List, taking at most max elements.
 * Returns a tuple of (array, remaining list).
 * @canopy-type Int -> List a -> ( JsArray a, List a )
 * @name initializeFromList
 * @param {number} max - Maximum elements to take
 * @param {Object} ls - Canopy List
 * @returns {Object} Tuple of (array, remaining list)
 */
var initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

/**
 * Get an element at the given index without bounds checking.
 * Caller must guarantee index is in range.
 * @canopy-type Int -> JsArray a -> a
 * @name unsafeGet
 * @param {number} index - Array index
 * @param {Array} array - Source array
 * @returns {*} Element at index
 */
var unsafeGet = F2(function(index, array)
{
    return array[index];
});

/**
 * Set an element at the given index, returning a new array.
 * Does not mutate the original. Caller must guarantee index is in range.
 * @canopy-type Int -> a -> JsArray a -> JsArray a
 * @name unsafeSet
 * @param {number} index - Array index
 * @param {*} value - New element value
 * @param {Array} array - Source array
 * @returns {Array} New array with element replaced
 */
var unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

/**
 * Set an element at the given index, returning a new array.
 * Does not mutate the original. Caller must guarantee index is in range.
 * @canopy-type Int -> a -> JsArray a -> JsArray a
 * @name unsafeSet
 * @param {number} index - Array index
 * @param {*} value - New element value
 * @param {Array} array - Source array
 * @returns {Array} New array with element replaced
 */
var unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

/**
 * Append an element to the end of an array, returning a new array.
 * @canopy-type a -> JsArray a -> JsArray a
 * @name push
 * @param {*} value - Element to append
 * @param {Array} array - Source array
 * @returns {Array} New array with element appended
 */
var push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

/**
 * Reduce an array from the left.
 * @canopy-type (a -> b -> b) -> b -> JsArray a -> b
 * @name foldl
 * @param {function} func - Reducer function
 * @param {*} acc - Initial accumulator
 * @param {Array} array - Source array
 * @returns {*} Final accumulator value
 */
var foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

/**
 * Reduce an array from the right.
 * @canopy-type (a -> b -> b) -> b -> JsArray a -> b
 * @name foldr
 * @param {function} func - Reducer function
 * @param {*} acc - Initial accumulator
 * @param {Array} array - Source array
 * @returns {*} Final accumulator value
 */
var foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

/**
 * Reduce an array from the right.
 * @canopy-type (a -> b -> b) -> b -> JsArray a -> b
 * @name foldr
 * @param {function} func - Reducer function
 * @param {*} acc - Initial accumulator
 * @param {Array} array - Source array
 * @returns {*} Final accumulator value
 */
var foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

/**
 * Map a function over every element of an array.
 * @canopy-type (a -> b) -> JsArray a -> JsArray b
 * @name map
 * @param {function} func - Mapping function
 * @param {Array} array - Source array
 * @returns {Array} New array with transformed elements
 */
var map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

/**
 * Map a function over every element with its index.
 * @canopy-type (Int -> a -> b) -> Int -> JsArray a -> JsArray b
 * @name indexedMap
 * @param {function} func - Mapping function receiving (offset + i, element)
 * @param {number} offset - Starting index
 * @param {Array} array - Source array
 * @returns {Array} New array with transformed elements
 */
var indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

/**
 * Map a function over every element with its index.
 * @canopy-type (Int -> a -> b) -> Int -> JsArray a -> JsArray b
 * @name indexedMap
 * @param {function} func - Mapping function receiving (offset + i, element)
 * @param {number} offset - Starting index
 * @param {Array} array - Source array
 * @returns {Array} New array with transformed elements
 */
var indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

/**
 * Extract a sub-array from index 'from' (inclusive) to 'to' (exclusive).
 * @canopy-type Int -> Int -> JsArray a -> JsArray a
 * @name slice
 * @param {number} from - Start index (inclusive)
 * @param {number} to - End index (exclusive)
 * @param {Array} array - Source array
 * @returns {Array} Sub-array
 */
var slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

/**
 * Extract a sub-array from index 'from' (inclusive) to 'to' (exclusive).
 * @canopy-type Int -> Int -> JsArray a -> JsArray a
 * @name slice
 * @param {number} from - Start index (inclusive)
 * @param {number} to - End index (exclusive)
 * @param {Array} array - Source array
 * @returns {Array} Sub-array
 */
var slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

/**
 * Extract a sub-array from index 'from' (inclusive) to 'to' (exclusive).
 * @canopy-type Int -> Int -> JsArray a -> JsArray a
 * @name slice
 * @param {number} from - Start index (inclusive)
 * @param {number} to - End index (exclusive)
 * @param {Array} array - Source array
 * @returns {Array} Sub-array
 */
var slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

/**
 * Append elements from source to dest until dest has n elements.
 * Used internally by the Array tree builder.
 * @canopy-type Int -> JsArray a -> JsArray a -> JsArray a
 * @name appendN
 * @param {number} n - Target length for result
 * @param {Array} dest - Destination array
 * @param {Array} source - Source array to copy from
 * @returns {Array} New array with at most n elements
 */
var appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy < 0) { itemsToCopy = 0; }

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});

/**
 * Append elements from source to dest until dest has n elements.
 * Used internally by the Array tree builder.
 * @canopy-type Int -> JsArray a -> JsArray a -> JsArray a
 * @name appendN
 * @param {number} n - Target length for result
 * @param {Array} dest - Destination array
 * @param {Array} source - Source array to copy from
 * @returns {Array} New array with at most n elements
 */
var appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy < 0) { itemsToCopy = 0; }

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});

/**
 * Append elements from source to dest until dest has n elements.
 * Used internally by the Array tree builder.
 * @canopy-type Int -> JsArray a -> JsArray a -> JsArray a
 * @name appendN
 * @param {number} n - Target length for result
 * @param {Array} dest - Destination array
 * @param {Array} source - Source array to copy from
 * @returns {Array} New array with at most n elements
 */
var appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy < 0) { itemsToCopy = 0; }

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});

return { empty: empty, singleton: singleton, length: length, initialize: initialize, initializeFromList: initializeFromList, unsafeGet: unsafeGet, unsafeSet: unsafeSet, push: push, foldl: foldl, foldr: foldr, map: map, indexedMap: indexedMap, slice: slice, appendN: appendN };
})();
var _JsArray_empty = _jsarray_JsArrayFFIIIFE.empty;
var _JsArray_singleton = _jsarray_JsArrayFFIIIFE.singleton;
var _JsArray_length = _jsarray_JsArrayFFIIIFE.length;
var _JsArray_initialize = _jsarray_JsArrayFFIIIFE.initialize;
var _JsArray_initializeFromList = _jsarray_JsArrayFFIIIFE.initializeFromList;
var _JsArray_unsafeGet = _jsarray_JsArrayFFIIIFE.unsafeGet;
var _JsArray_unsafeSet = _jsarray_JsArrayFFIIIFE.unsafeSet;
var _JsArray_push = _jsarray_JsArrayFFIIIFE.push;
var _JsArray_foldl = _jsarray_JsArrayFFIIIFE.foldl;
var _JsArray_foldr = _jsarray_JsArrayFFIIIFE.foldr;
var _JsArray_map = _jsarray_JsArrayFFIIIFE.map;
var _JsArray_indexedMap = _jsarray_JsArrayFFIIIFE.indexedMap;
var _JsArray_slice = _jsarray_JsArrayFFIIIFE.slice;
var _JsArray_appendN = _jsarray_JsArrayFFIIIFE.appendN;

// Bindings for external/jsarray.js
var JsArrayFFI = JsArrayFFI || {};
var $author$project$JsArrayFFI$empty = function() { return $validate.Opaque('JsArray')(_jsarray_JsArrayFFIIIFE.empty(), 'JsArrayFFI.empty'); };
JsArrayFFI.empty = $author$project$JsArrayFFI$empty;
var $author$project$JsArrayFFI$singleton = function(_0) { return $validate.Opaque('JsArray')(_jsarray_JsArrayFFIIIFE.singleton(_0), 'JsArrayFFI.singleton'); };
JsArrayFFI.singleton = $author$project$JsArrayFFI$singleton;
var $author$project$JsArrayFFI$length = function(_0) { return $validate.Int(_jsarray_JsArrayFFIIIFE.length(_0), 'JsArrayFFI.length'); };
JsArrayFFI.length = $author$project$JsArrayFFI$length;
var $author$project$JsArrayFFI$initialize = F3(function(_0, _1, _2) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.initialize.f||_jsarray_JsArrayFFIIIFE.initialize)(_0, _1, _2), 'JsArrayFFI.initialize'); });
JsArrayFFI.initialize = $author$project$JsArrayFFI$initialize;
var $author$project$JsArrayFFI$initializeFromList = F2(function(_0, _1) { return $validate.Tuple($validate.Opaque('JsArray'), $validate.List($validate.Any))((_jsarray_JsArrayFFIIIFE.initializeFromList.f||_jsarray_JsArrayFFIIIFE.initializeFromList)(_0, _1), 'JsArrayFFI.initializeFromList'); });
JsArrayFFI.initializeFromList = $author$project$JsArrayFFI$initializeFromList;
var $author$project$JsArrayFFI$unsafeGet = F2(function(_0, _1) { return $validate.Any((_jsarray_JsArrayFFIIIFE.unsafeGet.f||_jsarray_JsArrayFFIIIFE.unsafeGet)(_0, _1), 'JsArrayFFI.unsafeGet'); });
JsArrayFFI.unsafeGet = $author$project$JsArrayFFI$unsafeGet;
var $author$project$JsArrayFFI$unsafeSet = F3(function(_0, _1, _2) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.unsafeSet.f||_jsarray_JsArrayFFIIIFE.unsafeSet)(_0, _1, _2), 'JsArrayFFI.unsafeSet'); });
JsArrayFFI.unsafeSet = $author$project$JsArrayFFI$unsafeSet;
var $author$project$JsArrayFFI$push = F2(function(_0, _1) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.push.f||_jsarray_JsArrayFFIIIFE.push)(_0, _1), 'JsArrayFFI.push'); });
JsArrayFFI.push = $author$project$JsArrayFFI$push;
var $author$project$JsArrayFFI$foldl = F3(function(_0, _1, _2) { return $validate.Any((_jsarray_JsArrayFFIIIFE.foldl.f||_jsarray_JsArrayFFIIIFE.foldl)(_0, _1, _2), 'JsArrayFFI.foldl'); });
JsArrayFFI.foldl = $author$project$JsArrayFFI$foldl;
var $author$project$JsArrayFFI$foldr = F3(function(_0, _1, _2) { return $validate.Any((_jsarray_JsArrayFFIIIFE.foldr.f||_jsarray_JsArrayFFIIIFE.foldr)(_0, _1, _2), 'JsArrayFFI.foldr'); });
JsArrayFFI.foldr = $author$project$JsArrayFFI$foldr;
var $author$project$JsArrayFFI$map = F2(function(_0, _1) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.map.f||_jsarray_JsArrayFFIIIFE.map)(_0, _1), 'JsArrayFFI.map'); });
JsArrayFFI.map = $author$project$JsArrayFFI$map;
var $author$project$JsArrayFFI$indexedMap = F3(function(_0, _1, _2) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.indexedMap.f||_jsarray_JsArrayFFIIIFE.indexedMap)(_0, _1, _2), 'JsArrayFFI.indexedMap'); });
JsArrayFFI.indexedMap = $author$project$JsArrayFFI$indexedMap;
var $author$project$JsArrayFFI$slice = F3(function(_0, _1, _2) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.slice.f||_jsarray_JsArrayFFIIIFE.slice)(_0, _1, _2), 'JsArrayFFI.slice'); });
JsArrayFFI.slice = $author$project$JsArrayFFI$slice;
var $author$project$JsArrayFFI$appendN = F3(function(_0, _1, _2) { return $validate.Opaque('JsArray')((_jsarray_JsArrayFFIIIFE.appendN.f||_jsarray_JsArrayFFIIIFE.appendN)(_0, _1, _2), 'JsArrayFFI.appendN'); });
JsArrayFFI.appendN = $author$project$JsArrayFFI$appendN;


// From external/json.js (IIFE-isolated)
var _json_JsonFFIIIFE = (function() {
// Canopy JSON FFI — JSON encoding and decoding primitives
//
// Imported in Json/Decode.can and Json/Encode.can via:
//   foreign import javascript "external/json.js" as JsonFFI


// ============================================================================
// INTERNAL CONSTANTS — Decoder type tags
// ============================================================================

var _Json_SUCCEED   = 0;
var _Json_FAIL      = 1;
var _Json_PRIM      = 2;
var _Json_LIST      = 3;
var _Json_NULL      = 4;
var _Json_FIELD     = 5;
var _Json_INDEX     = 6;
var _Json_KEY_VALUE = 7;
var _Json_MAP       = 8;
var _Json_AND_THEN  = 9;
var _Json_ONE_OF    = 10;


// ============================================================================
// INTERNAL HELPERS — Result constructors
// ============================================================================

function _Json_ok(a) { return __canopy_debug ? { $: 'Ok', a: a } : { $: 0, a: a }; }
function _Json_err(a) { return __canopy_debug ? { $: 'Err', a: a } : { $: 1, a: a }; }
function _Json_isOk(r) { return r.$ === (__canopy_debug ? 'Ok' : 0); }


// ============================================================================
// INTERNAL HELPERS — Json.Decode.Error constructors
// ============================================================================

var _Json_Failure = F2(function(msg, value) {
	return __canopy_debug
		? { $: 'Failure', a: msg, b: value }
		: { $: 3, a: msg, b: value };
});

var _Json_Field = F2(function(name, error) {
	return __canopy_debug
		? { $: 'Field', a: name, b: error }
		: { $: 0, a: name, b: error };
});

var _Json_Index = F2(function(index, error) {
	return __canopy_debug
		? { $: 'Index', a: index, b: error }
		: { $: 1, a: index, b: error };
});

var _Json_Index = F2(function(index, error) {
	return __canopy_debug
		? { $: 'Index', a: index, b: error }
		: { $: 1, a: index, b: error };
});

function _Json_OneOf(errors) {
	return __canopy_debug
		? { $: 'OneOf', a: errors }
		: { $: 2, a: errors };
}


// ============================================================================
// INTERNAL HELPERS — List reverse
// ============================================================================

function _Json_listReverse(list) {
	var result = _List_Nil;
	for (; list.b; list = list.b)
	{
		result = _List_Cons(list.a, result);
	}
	return result;
}


// ============================================================================
// CORE DECODERS
// ============================================================================


/**
 * Create a decoder that always succeeds with the given value,
 * regardless of the JSON input.
 * @canopy-type a -> Decoder a
 * @name succeed
 * @param {*} msg - The value to produce on success
 * @returns {Object} A decoder that always succeeds with the given value
 */
function succeed(msg)
{
	return {
		$: _Json_SUCCEED,
		__msg: msg
	};
}

/**
 * Create a decoder that always fails with the given error message,
 * regardless of the JSON input.
 * @canopy-type String -> Decoder a
 * @name fail
 * @param {string} msg - The error message to report
 * @returns {Object} A decoder that always fails with the given message
 */
function fail(msg)
{
	return {
		$: _Json_FAIL,
		__msg: msg
	};
}

/**
 * Internal helper to create a primitive decoder from a validation function.
 * Not exposed to Canopy code — used only by other FFI functions in this file.
 * @param {function} decoder - Validation function that returns Ok or Err
 * @returns {Object} A primitive decoder
 */
function _Json_decodePrim(decoder)
{
	return { $: _Json_PRIM, __decoder: decoder };
}

/**
 * Decode a JSON value as a Canopy Int.
 * Accepts whole numbers within the safe integer range.
 * @canopy-type Decoder Int
 * @name decodeInt
 */
var decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? _Json_ok(value)
		:
	(isFinite(value) && !(value % 1) && Math.abs(value) <= 9007199254740991)
		? _Json_ok(value)
		: _Json_expecting('an INT', value);
});

/**
 * Decode a JSON value as a Canopy Bool.
 * Only accepts true or false.
 * @canopy-type Decoder Bool
 * @name decodeBool
 */
var decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? _Json_ok(value)
		: _Json_expecting('a BOOL', value);
});

/**
 * Decode a JSON value as a Canopy Float.
 * Accepts any JavaScript number.
 * @canopy-type Decoder Float
 * @name decodeFloat
 */
var decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? _Json_ok(value)
		: _Json_expecting('a FLOAT', value);
});

/**
 * Decode a JSON value and bring it into Canopy as a raw Value
 * without any transformation or validation.
 * @canopy-type Decoder Value
 * @name decodeValue
 */
var decodeValue = _Json_decodePrim(function(value) {
	return _Json_ok(_Json_wrap(value));
});

/**
 * Decode a JSON value as a Canopy String.
 * Accepts JavaScript strings and String objects.
 * @canopy-type Decoder String
 * @name decodeString
 */
var decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? _Json_ok(value)
		: (value instanceof String)
			? _Json_ok(value + '')
			: _Json_expecting('a STRING', value);
});

/**
 * Decode a JSON array into a Canopy List using the given element decoder.
 * @canopy-type Decoder a -> Decoder (List a)
 * @name decodeList
 * @param {Object} decoder - Decoder for each element
 * @returns {Object} A decoder producing a Canopy List
 */
function decodeList(decoder) { return { $: _Json_LIST, __decoder: decoder }; }

/**
 * Decode a JSON null value into the given Canopy value.
 * Fails if the JSON value is not null.
 * @canopy-type a -> Decoder a
 * @name decodeNull
 * @param {*} value - The Canopy value to produce when null is encountered
 * @returns {Object} A decoder that accepts null
 */
function decodeNull(value) { return { $: _Json_NULL, __value: value }; }

/**
 * Decode a JSON object field by name using the given decoder.
 * Fails if the field is missing or the inner decoder fails.
 * @canopy-type String -> Decoder a -> Decoder a
 * @name decodeField
 * @param {string} field - The field name to look up
 * @param {Object} decoder - Decoder for the field value
 * @returns {Object} A decoder that extracts and decodes an object field
 */
var decodeField = F2(function(field, decoder)
{
	return {
		$: _Json_FIELD,
		__field: field,
		__decoder: decoder
	};
});

/**
 * Decode a JSON array element at the given index using the given decoder.
 * Fails if the index is out of bounds or the inner decoder fails.
 * @canopy-type Int -> Decoder a -> Decoder a
 * @name decodeIndex
 * @param {number} index - The zero-based array index
 * @param {Object} decoder - Decoder for the element value
 * @returns {Object} A decoder that extracts and decodes an array element
 */
var decodeIndex = F2(function(index, decoder)
{
	return {
		$: _Json_INDEX,
		__index: index,
		__decoder: decoder
	};
});

/**
 * Decode a JSON object into a list of key-value pairs
 * using the given decoder for each value.
 * @canopy-type Decoder a -> Decoder (List ( String, a ))
 * @name decodeKeyValuePairs
 * @param {Object} decoder - Decoder for each value in the object
 * @returns {Object} A decoder producing a list of ( key, value ) pairs
 */
function decodeKeyValuePairs(decoder)
{
	return {
		$: _Json_KEY_VALUE,
		__decoder: decoder
	};
}

/**
 * Internal helper that creates a map decoder from a function and
 * an array of sub-decoders.
 * Not exposed to Canopy code.
 * @param {function} f - The combining function
 * @param {Array} decoders - Array of sub-decoders
 * @returns {Object} A map decoder
 */
function _Json_mapMany(f, decoders)
{
	return {
		$: _Json_MAP,
		__func: f,
		__decoders: decoders
	};
}

/**
 * Chain decoders: run the first decoder, then pass its result to a callback
 * that returns a second decoder to run on the same JSON value.
 * @canopy-type (a -> Decoder b) -> Decoder a -> Decoder b
 * @name andThen
 * @param {function} callback - Function from decoded value to next decoder
 * @param {Object} decoder - Initial decoder
 * @returns {Object} A chained decoder
 */
var andThen = F2(function(callback, decoder)
{
	return {
		$: _Json_AND_THEN,
		__decoder: decoder,
		__callback: callback
	};
});

/**
 * Chain decoders: run the first decoder, then pass its result to a callback
 * that returns a second decoder to run on the same JSON value.
 * @canopy-type (a -> Decoder b) -> Decoder a -> Decoder b
 * @name andThen
 * @param {function} callback - Function from decoded value to next decoder
 * @param {Object} decoder - Initial decoder
 * @returns {Object} A chained decoder
 */
var andThen = F2(function(callback, decoder)
{
	return {
		$: _Json_AND_THEN,
		__decoder: decoder,
		__callback: callback
	};
});

/**
 * Try a list of decoders in order, succeeding with the first one that works.
 * If all fail, collects all errors into a OneOf error.
 * @canopy-type List (Decoder a) -> Decoder a
 * @name oneOf
 * @param {Object} decoders - Canopy List of decoders to try
 * @returns {Object} A decoder that tries each option
 */
function oneOf(decoders)
{
	return {
		$: _Json_ONE_OF,
		__decoders: decoders
	};
}


// ============================================================================
// MAP FUNCTIONS
// ============================================================================


/**
 * Transform the result of a decoder with the given function.
 * @canopy-type (a -> value) -> Decoder a -> Decoder value
 * @name map1
 * @param {function} f - Transformation function
 * @param {Object} d1 - Source decoder
 * @returns {Object} A decoder that applies f to the result
 */
var map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

/**
 * Combine the results of two decoders with the given function.
 * @canopy-type (a -> b -> value) -> Decoder a -> Decoder b -> Decoder value
 * @name map2
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @returns {Object} A decoder that combines two results
 */
var map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

/**
 * Combine the results of three decoders with the given function.
 * @canopy-type (a -> b -> c -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder value
 * @name map3
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @returns {Object} A decoder that combines three results
 */
var map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

/**
 * Combine the results of four decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder value
 * @name map4
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @returns {Object} A decoder that combines four results
 */
var map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

/**
 * Combine the results of five decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder value
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @returns {Object} A decoder that combines five results
 */
var map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

/**
 * Combine the results of six decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder value
 * @name map6
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @returns {Object} A decoder that combines six results
 */
var map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

/**
 * Combine the results of seven decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder value
 * @name map7
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @returns {Object} A decoder that combines seven results
 */
var map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});

/**
 * Combine the results of eight decoders with the given function.
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> value) -> Decoder a -> Decoder b -> Decoder c -> Decoder d -> Decoder e -> Decoder f -> Decoder g -> Decoder h -> Decoder value
 * @name map8
 * @param {function} f - Combining function
 * @param {Object} d1 - First decoder
 * @param {Object} d2 - Second decoder
 * @param {Object} d3 - Third decoder
 * @param {Object} d4 - Fourth decoder
 * @param {Object} d5 - Fifth decoder
 * @param {Object} d6 - Sixth decoder
 * @param {Object} d7 - Seventh decoder
 * @param {Object} d8 - Eighth decoder
 * @returns {Object} A decoder that combines eight results
 */
var map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// ============================================================================
// DECODER EXECUTION
// ============================================================================


/**
 * Parse a JSON string and run the given decoder on the result.
 * Returns Err if the string is not valid JSON or the decoder fails.
 * @canopy-type Decoder a -> String -> Result Error a
 * @name runOnString
 * @param {Object} decoder - The decoder to run
 * @param {string} string - The JSON string to parse
 * @returns {Object} Ok with the decoded value or Err with a structured error
 */
var runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return _Json_err(A2(_Json_Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});


// ============================================================================
// DECODER EXECUTION
// ============================================================================


/**
 * Parse a JSON string and run the given decoder on the result.
 * Returns Err if the string is not valid JSON or the decoder fails.
 * @canopy-type Decoder a -> String -> Result Error a
 * @name runOnString
 * @param {Object} decoder - The decoder to run
 * @param {string} string - The JSON string to parse
 * @returns {Object} Ok with the decoded value or Err with a structured error
 */
var runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return _Json_err(A2(_Json_Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

/**
 * Run the given decoder on a Canopy Value (already-parsed JSON).
 * @canopy-type Decoder a -> Value -> Result Error a
 * @name run
 * @param {Object} decoder - The decoder to run
 * @param {*} value - The Canopy Value to decode
 * @returns {Object} Ok with the decoded value or Err with a structured error
 */
var run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

/**
 * Internal recursive decoder execution engine.
 * Dispatches on decoder type tag and runs the appropriate logic.
 * Not exposed to Canopy code.
 * @param {Object} decoder - The decoder to execute
 * @param {*} value - The raw JavaScript value to decode
 * @returns {Object} Ok or Err result
 */
function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case _Json_PRIM:
			return decoder.__decoder(value);

		case _Json_NULL:
			return (value === null)
				? _Json_ok(decoder.__value)
				: _Json_expecting('null', value);

		case _Json_LIST:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.__decoder, value, _List_fromArray);

		case _Json_FIELD:
			var field = decoder.__field;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an object with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.__decoder, value[field]);
			return (_Json_isOk(result)) ? result : _Json_err(A2(_Json_Field, field, result.a));

		case _Json_INDEX:
			var index = decoder.__index;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.__decoder, value[index]);
			return (_Json_isOk(result)) ? result : _Json_err(A2(_Json_Index, index, result.a));

		case _Json_KEY_VALUE:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an object', value);
			}

			var keyValuePairs = _List_Nil;
			for (var key in value)
			{
				if (value.hasOwnProperty(key))
				{
					var result = _Json_runHelp(decoder.__decoder, value[key]);
					if (!_Json_isOk(result))
					{
						return _Json_err(A2(_Json_Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return _Json_ok(_Json_listReverse(keyValuePairs));

		case _Json_MAP:
			var answer = decoder.__func;
			var decoders = decoder.__decoders;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!_Json_isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return _Json_ok(answer);

		case _Json_AND_THEN:
			var result = _Json_runHelp(decoder.__decoder, value);
			return (!_Json_isOk(result))
				? result
				: _Json_runHelp(decoder.__callback(result.a), value);

		case _Json_ONE_OF:
			var errors = _List_Nil;
			for (var temp = decoder.__decoders; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if (_Json_isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return _Json_err(_Json_OneOf(_Json_listReverse(errors)));

		case _Json_FAIL:
			return _Json_err(A2(_Json_Failure, decoder.__msg, _Json_wrap(value)));

		case _Json_SUCCEED:
			return _Json_ok(decoder.__msg);
	}
}

/**
 * Internal helper to decode a JSON array element-by-element.
 * Used by decodeList.
 * Not exposed to Canopy code.
 * @param {Object} decoder - Element decoder
 * @param {Array} value - JavaScript array to decode
 * @param {function} toCanopyValue - Conversion function (fromArray for List)
 * @returns {Object} Ok or Err result
 */
function _Json_runArrayDecoder(decoder, value, toCanopyValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!_Json_isOk(result))
		{
			return _Json_err(A2(_Json_Index, i, result.a));
		}
		array[i] = result.a;
	}
	return _Json_ok(toCanopyValue(array));
}

/**
 * Internal helper to detect JavaScript arrays and browser array-like
 * collection types that can appear in DOM event data.
 * Not exposed to Canopy code.
 * @param {*} value - Value to check
 * @returns {boolean} True if value is an array or a browser collection type
 */
function _Json_isArray(value)
{
	return Array.isArray(value)
		|| (typeof FileList !== 'undefined' && value instanceof FileList)
		|| (typeof TouchList !== 'undefined' && value instanceof TouchList)
		|| (typeof HTMLCollection !== 'undefined' && value instanceof HTMLCollection)
		|| (typeof NodeList !== 'undefined' && value instanceof NodeList)
		|| (typeof DOMTokenList !== 'undefined' && value instanceof DOMTokenList);
}

/**
 * Internal helper to create a type-mismatch error.
 * Not exposed to Canopy code.
 * @param {string} type - The expected type description
 * @param {*} value - The actual value that was encountered
 * @returns {Object} Err result with a Failure error
 */
function _Json_expecting(type, value)
{
	return _Json_err(A2(_Json_Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// ============================================================================
// DECODER EQUALITY
// ============================================================================


/**
 * Structural equality check for two decoders.
 * Used internally by the runtime for decoder comparison.
 * Not exposed to Canopy code.
 * @param {Object} x - First decoder
 * @param {Object} y - Second decoder
 * @returns {boolean} True if decoders are structurally equal
 */
function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case _Json_SUCCEED:
		case _Json_FAIL:
			return x.__msg === y.__msg;

		case _Json_PRIM:
			return x.__decoder === y.__decoder;

		case _Json_NULL:
			return x.__value === y.__value;

		case _Json_LIST:
		case _Json_KEY_VALUE:
			return _Json_equality(x.__decoder, y.__decoder);

		case _Json_FIELD:
			return x.__field === y.__field && _Json_equality(x.__decoder, y.__decoder);

		case _Json_INDEX:
			return x.__index === y.__index && _Json_equality(x.__decoder, y.__decoder);

		case _Json_MAP:
			return x.__func === y.__func && _Json_arrayEquality(x.__decoders, y.__decoders);

		case _Json_AND_THEN:
			return x.__callback === y.__callback && _Json_equality(x.__decoder, y.__decoder);

		case _Json_ONE_OF:
			return _Json_listEquality(x.__decoders, y.__decoders);
	}
}

/**
 * Internal helper to check equality of JS arrays of decoders.
 * Used by MAP decoders where __decoders is a JavaScript array.
 * Not exposed to Canopy code.
 * @param {Array} aDecoders - First array of decoders
 * @param {Array} bDecoders - Second array of decoders
 * @returns {boolean} True if all corresponding decoders are equal
 */
function _Json_arrayEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}

/**
 * Internal helper to check equality of Canopy linked lists of decoders.
 * Used by ONE_OF decoders where __decoders is a Canopy List
 * (linked list with .a for head and .b for tail).
 * Not exposed to Canopy code.
 * @param {Object} a - First Canopy List of decoders
 * @param {Object} b - Second Canopy List of decoders
 * @returns {boolean} True if all corresponding decoders are equal
 */
function _Json_listEquality(a, b)
{
	for (; a.b && b.b; a = a.b, b = b.b)
	{
		if (!_Json_equality(a.a, b.a))
		{
			return false;
		}
	}
	return !a.b && !b.b;
}


// ============================================================================
// ENCODING
// ============================================================================


/**
 * Convert a Canopy Value to a JSON string with the given indentation level.
 * An indentation of 0 produces compact output with no extra whitespace.
 * @canopy-type Int -> Value -> String
 * @name encode
 * @param {number} indentLevel - Number of spaces for indentation (0 for compact)
 * @param {*} value - The Canopy Value to encode
 * @returns {string} JSON string representation
 */
var encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

/**
 * Wrap a raw JavaScript value as a Canopy Value.
 * In debug mode, wraps in a tagged object; in production, identity.
 * Used by encoding functions to mark JS values as Canopy Values.
 * @canopy-type a -> Value
 * @name wrap
 * @param {*} value - Raw JavaScript value
 * @returns {*} Canopy Value
 */
function _Json_wrap(value) { return __canopy_debug ? { $: 0, a: value } : value; }

/**
 * Unwrap a Canopy Value to get the raw JavaScript value.
 * In debug mode, extracts the `.a` field; in production, identity.
 * Used by VirtualDom to read property values from JSON-wrapped facts.
 * @canopy-type Value -> a
 * @name unwrap
 */
function _Json_unwrap(value) { return __canopy_debug ? value.a : value; }

/**
 * Create an empty JavaScript array for building JSON arrays.
 * @canopy-type () -> List a
 * @name emptyArray
 * @returns {Array} Empty JavaScript array
 */
function emptyArray(_v) { return []; }

/**
 * Create an empty JavaScript object for building JSON objects.
 * @canopy-type () -> {}
 * @name emptyObject
 * @returns {Object} Empty JavaScript object
 */
function emptyObject(_v) { return {}; }

/**
 * Add a key-value pair to a JavaScript object being built for JSON encoding.
 * Mutates the object in place and returns it.
 * @canopy-type String -> Value -> a -> a
 * @name addField
 * @param {string} key - The field name
 * @param {*} value - The Canopy Value to store
 * @param {Object} object - The object being built
 * @returns {Object} The same object with the new field added
 */
var addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

/**
 * Add a key-value pair to a JavaScript object being built for JSON encoding.
 * Mutates the object in place and returns it.
 * @canopy-type String -> Value -> a -> a
 * @name addField
 * @param {string} key - The field name
 * @param {*} value - The Canopy Value to store
 * @param {Object} object - The object being built
 * @returns {Object} The same object with the new field added
 */
var addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

/**
 * Add a key-value pair to a JavaScript object being built for JSON encoding.
 * Mutates the object in place and returns it.
 * @canopy-type String -> Value -> a -> a
 * @name addField
 * @param {string} key - The field name
 * @param {*} value - The Canopy Value to store
 * @param {Object} object - The object being built
 * @returns {Object} The same object with the new field added
 */
var addField = F3(function(key, value, object)
{
	object[key] = _Json_unwrap(value);
	return object;
});

/**
 * Create a curried function that adds a transformed entry to a JavaScript array.
 * The returned function takes an entry and an array, applies the transform,
 * unwraps the result, and pushes it onto the array.
 * @canopy-type (a -> Value) -> a -> b -> b
 * @name addEntry
 * @param {function} func - Transform function from element to Canopy Value
 * @returns {function} Curried function (entry, array) -> array
 */
var addEntry = F3(function(func, entry, array)
{
	array.push(_Json_unwrap(func(entry)));
	return array;
});

/**
 * Create a curried function that adds a transformed entry to a JavaScript array.
 * The returned function takes an entry and an array, applies the transform,
 * unwraps the result, and pushes it onto the array.
 * @canopy-type (a -> Value) -> a -> b -> b
 * @name addEntry
 * @param {function} func - Transform function from element to Canopy Value
 * @returns {function} Curried function (entry, array) -> array
 */
var addEntry = F3(function(func, entry, array)
{
	array.push(_Json_unwrap(func(entry)));
	return array;
});

/**
 * Create a curried function that adds a transformed entry to a JavaScript array.
 * The returned function takes an entry and an array, applies the transform,
 * unwraps the result, and pushes it onto the array.
 * @canopy-type (a -> Value) -> a -> b -> b
 * @name addEntry
 * @param {function} func - Transform function from element to Canopy Value
 * @returns {function} Curried function (entry, array) -> array
 */
var addEntry = F3(function(func, entry, array)
{
	array.push(_Json_unwrap(func(entry)));
	return array;
});

/**
 * A pre-built Canopy Value representing JSON null.
 * @canopy-type Value
 * @name encodeNull
 */
var encodeNull = _Json_wrap(null);

return { succeed: succeed, fail: fail, decodeInt: decodeInt, decodeBool: decodeBool, decodeFloat: decodeFloat, decodeValue: decodeValue, decodeString: decodeString, decodeList: decodeList, decodeNull: decodeNull, decodeField: decodeField, decodeIndex: decodeIndex, decodeKeyValuePairs: decodeKeyValuePairs, andThen: andThen, oneOf: oneOf, map1: map1, map2: map2, map3: map3, map4: map4, map5: map5, map6: map6, map7: map7, map8: map8, runOnString: runOnString, run: run, encode: encode, _Json_wrap: _Json_wrap, _Json_unwrap: _Json_unwrap, emptyArray: emptyArray, emptyObject: emptyObject, addField: addField, addEntry: addEntry, encodeNull: encodeNull, _Json_SUCCEED: _Json_SUCCEED, _Json_FAIL: _Json_FAIL, _Json_PRIM: _Json_PRIM, _Json_LIST: _Json_LIST, _Json_NULL: _Json_NULL, _Json_FIELD: _Json_FIELD, _Json_INDEX: _Json_INDEX, _Json_KEY_VALUE: _Json_KEY_VALUE, _Json_MAP: _Json_MAP, _Json_AND_THEN: _Json_AND_THEN, _Json_ONE_OF: _Json_ONE_OF, _Json_ok: _Json_ok, _Json_err: _Json_err, _Json_isOk: _Json_isOk, _Json_Failure: _Json_Failure, _Json_Field: _Json_Field, _Json_Index: _Json_Index, _Json_OneOf: _Json_OneOf, _Json_listReverse: _Json_listReverse, _Json_decodePrim: _Json_decodePrim, _Json_mapMany: _Json_mapMany, _Json_runHelp: _Json_runHelp, _Json_runArrayDecoder: _Json_runArrayDecoder, _Json_isArray: _Json_isArray, _Json_expecting: _Json_expecting, _Json_equality: _Json_equality, _Json_arrayEquality: _Json_arrayEquality, _Json_listEquality: _Json_listEquality, _Json_wrap: _Json_wrap, _Json_unwrap: _Json_unwrap };
})();
var _Json_SUCCEED = _json_JsonFFIIIFE._Json_SUCCEED;
var _Json_FAIL = _json_JsonFFIIIFE._Json_FAIL;
var _Json_PRIM = _json_JsonFFIIIFE._Json_PRIM;
var _Json_LIST = _json_JsonFFIIIFE._Json_LIST;
var _Json_NULL = _json_JsonFFIIIFE._Json_NULL;
var _Json_FIELD = _json_JsonFFIIIFE._Json_FIELD;
var _Json_INDEX = _json_JsonFFIIIFE._Json_INDEX;
var _Json_KEY_VALUE = _json_JsonFFIIIFE._Json_KEY_VALUE;
var _Json_MAP = _json_JsonFFIIIFE._Json_MAP;
var _Json_AND_THEN = _json_JsonFFIIIFE._Json_AND_THEN;
var _Json_ONE_OF = _json_JsonFFIIIFE._Json_ONE_OF;
var _Json_ok = _json_JsonFFIIIFE._Json_ok;
var _Json_err = _json_JsonFFIIIFE._Json_err;
var _Json_isOk = _json_JsonFFIIIFE._Json_isOk;
var _Json_Failure = _json_JsonFFIIIFE._Json_Failure;
var _Json_Field = _json_JsonFFIIIFE._Json_Field;
var _Json_Index = _json_JsonFFIIIFE._Json_Index;
var _Json_OneOf = _json_JsonFFIIIFE._Json_OneOf;
var _Json_listReverse = _json_JsonFFIIIFE._Json_listReverse;
var _Json_decodePrim = _json_JsonFFIIIFE._Json_decodePrim;
var _Json_mapMany = _json_JsonFFIIIFE._Json_mapMany;
var _Json_runHelp = _json_JsonFFIIIFE._Json_runHelp;
var _Json_runArrayDecoder = _json_JsonFFIIIFE._Json_runArrayDecoder;
var _Json_isArray = _json_JsonFFIIIFE._Json_isArray;
var _Json_expecting = _json_JsonFFIIIFE._Json_expecting;
var _Json_equality = _json_JsonFFIIIFE._Json_equality;
var _Json_arrayEquality = _json_JsonFFIIIFE._Json_arrayEquality;
var _Json_listEquality = _json_JsonFFIIIFE._Json_listEquality;
var _Json_wrap = _json_JsonFFIIIFE._Json_wrap;
var _Json_unwrap = _json_JsonFFIIIFE._Json_unwrap;
var _Json_succeed = _json_JsonFFIIIFE.succeed;
var _Json_fail = _json_JsonFFIIIFE.fail;
var _Json_decodeInt = _json_JsonFFIIIFE.decodeInt;
var _Json_decodeBool = _json_JsonFFIIIFE.decodeBool;
var _Json_decodeFloat = _json_JsonFFIIIFE.decodeFloat;
var _Json_decodeValue = _json_JsonFFIIIFE.decodeValue;
var _Json_decodeString = _json_JsonFFIIIFE.decodeString;
var _Json_decodeList = _json_JsonFFIIIFE.decodeList;
var _Json_decodeNull = _json_JsonFFIIIFE.decodeNull;
var _Json_decodeField = _json_JsonFFIIIFE.decodeField;
var _Json_decodeIndex = _json_JsonFFIIIFE.decodeIndex;
var _Json_decodeKeyValuePairs = _json_JsonFFIIIFE.decodeKeyValuePairs;
var _Json_andThen = _json_JsonFFIIIFE.andThen;
var _Json_oneOf = _json_JsonFFIIIFE.oneOf;
var _Json_map1 = _json_JsonFFIIIFE.map1;
var _Json_map2 = _json_JsonFFIIIFE.map2;
var _Json_map3 = _json_JsonFFIIIFE.map3;
var _Json_map4 = _json_JsonFFIIIFE.map4;
var _Json_map5 = _json_JsonFFIIIFE.map5;
var _Json_map6 = _json_JsonFFIIIFE.map6;
var _Json_map7 = _json_JsonFFIIIFE.map7;
var _Json_map8 = _json_JsonFFIIIFE.map8;
var _Json_runOnString = _json_JsonFFIIIFE.runOnString;
var _Json_run = _json_JsonFFIIIFE.run;
var _Json_encode = _json_JsonFFIIIFE.encode;
var _Json__Json_wrap = _json_JsonFFIIIFE._Json_wrap;
var _Json__Json_unwrap = _json_JsonFFIIIFE._Json_unwrap;
var _Json_emptyArray = _json_JsonFFIIIFE.emptyArray;
var _Json_emptyObject = _json_JsonFFIIIFE.emptyObject;
var _Json_addField = _json_JsonFFIIIFE.addField;
var _Json_addEntry = _json_JsonFFIIIFE.addEntry;
var _Json_encodeNull = _json_JsonFFIIIFE.encodeNull;

// Bindings for external/json.js
var JsonFFI = JsonFFI || {};
var $author$project$JsonFFI$succeed = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.succeed(_0), 'JsonFFI.succeed'); };
JsonFFI.succeed = $author$project$JsonFFI$succeed;
var $author$project$JsonFFI$fail = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.fail(_0), 'JsonFFI.fail'); };
JsonFFI.fail = $author$project$JsonFFI$fail;
var $author$project$JsonFFI$decodeInt = function() { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeInt(), 'JsonFFI.decodeInt'); };
JsonFFI.decodeInt = $author$project$JsonFFI$decodeInt;
var $author$project$JsonFFI$decodeBool = function() { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeBool(), 'JsonFFI.decodeBool'); };
JsonFFI.decodeBool = $author$project$JsonFFI$decodeBool;
var $author$project$JsonFFI$decodeFloat = function() { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeFloat(), 'JsonFFI.decodeFloat'); };
JsonFFI.decodeFloat = $author$project$JsonFFI$decodeFloat;
var $author$project$JsonFFI$decodeValue = function() { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeValue(), 'JsonFFI.decodeValue'); };
JsonFFI.decodeValue = $author$project$JsonFFI$decodeValue;
var $author$project$JsonFFI$decodeString = function() { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeString(), 'JsonFFI.decodeString'); };
JsonFFI.decodeString = $author$project$JsonFFI$decodeString;
var $author$project$JsonFFI$decodeList = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeList(_0), 'JsonFFI.decodeList'); };
JsonFFI.decodeList = $author$project$JsonFFI$decodeList;
var $author$project$JsonFFI$decodeNull = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeNull(_0), 'JsonFFI.decodeNull'); };
JsonFFI.decodeNull = $author$project$JsonFFI$decodeNull;
var $author$project$JsonFFI$decodeField = F2(function(_0, _1) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.decodeField.f||_json_JsonFFIIIFE.decodeField)(_0, _1), 'JsonFFI.decodeField'); });
JsonFFI.decodeField = $author$project$JsonFFI$decodeField;
var $author$project$JsonFFI$decodeIndex = F2(function(_0, _1) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.decodeIndex.f||_json_JsonFFIIIFE.decodeIndex)(_0, _1), 'JsonFFI.decodeIndex'); });
JsonFFI.decodeIndex = $author$project$JsonFFI$decodeIndex;
var $author$project$JsonFFI$decodeKeyValuePairs = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.decodeKeyValuePairs(_0), 'JsonFFI.decodeKeyValuePairs'); };
JsonFFI.decodeKeyValuePairs = $author$project$JsonFFI$decodeKeyValuePairs;
var $author$project$JsonFFI$andThen = F2(function(_0, _1) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.andThen.f||_json_JsonFFIIIFE.andThen)(_0, _1), 'JsonFFI.andThen'); });
JsonFFI.andThen = $author$project$JsonFFI$andThen;
var $author$project$JsonFFI$oneOf = function(_0) { return $validate.Opaque('Decoder')(_json_JsonFFIIIFE.oneOf(_0), 'JsonFFI.oneOf'); };
JsonFFI.oneOf = $author$project$JsonFFI$oneOf;
var $author$project$JsonFFI$map1 = F2(function(_0, _1) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map1.f||_json_JsonFFIIIFE.map1)(_0, _1), 'JsonFFI.map1'); });
JsonFFI.map1 = $author$project$JsonFFI$map1;
var $author$project$JsonFFI$map2 = F3(function(_0, _1, _2) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map2.f||_json_JsonFFIIIFE.map2)(_0, _1, _2), 'JsonFFI.map2'); });
JsonFFI.map2 = $author$project$JsonFFI$map2;
var $author$project$JsonFFI$map3 = F4(function(_0, _1, _2, _3) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map3.f||_json_JsonFFIIIFE.map3)(_0, _1, _2, _3), 'JsonFFI.map3'); });
JsonFFI.map3 = $author$project$JsonFFI$map3;
var $author$project$JsonFFI$map4 = F5(function(_0, _1, _2, _3, _4) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map4.f||_json_JsonFFIIIFE.map4)(_0, _1, _2, _3, _4), 'JsonFFI.map4'); });
JsonFFI.map4 = $author$project$JsonFFI$map4;
var $author$project$JsonFFI$map5 = F6(function(_0, _1, _2, _3, _4, _5) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map5.f||_json_JsonFFIIIFE.map5)(_0, _1, _2, _3, _4, _5), 'JsonFFI.map5'); });
JsonFFI.map5 = $author$project$JsonFFI$map5;
var $author$project$JsonFFI$map6 = F7(function(_0, _1, _2, _3, _4, _5, _6) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map6.f||_json_JsonFFIIIFE.map6)(_0, _1, _2, _3, _4, _5, _6), 'JsonFFI.map6'); });
JsonFFI.map6 = $author$project$JsonFFI$map6;
var $author$project$JsonFFI$map7 = F8(function(_0, _1, _2, _3, _4, _5, _6, _7) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map7.f||_json_JsonFFIIIFE.map7)(_0, _1, _2, _3, _4, _5, _6, _7), 'JsonFFI.map7'); });
JsonFFI.map7 = $author$project$JsonFFI$map7;
var $author$project$JsonFFI$map8 = F9(function(_0, _1, _2, _3, _4, _5, _6, _7, _8) { return $validate.Opaque('Decoder')((_json_JsonFFIIIFE.map8.f||_json_JsonFFIIIFE.map8)(_0, _1, _2, _3, _4, _5, _6, _7, _8), 'JsonFFI.map8'); });
JsonFFI.map8 = $author$project$JsonFFI$map8;
var $author$project$JsonFFI$runOnString = F2(function(_0, _1) { return $validate.Result($validate.Opaque('Error'), $validate.Any)((_json_JsonFFIIIFE.runOnString.f||_json_JsonFFIIIFE.runOnString)(_0, _1), 'JsonFFI.runOnString'); });
JsonFFI.runOnString = $author$project$JsonFFI$runOnString;
var $author$project$JsonFFI$run = F2(function(_0, _1) { return $validate.Result($validate.Opaque('Error'), $validate.Any)((_json_JsonFFIIIFE.run.f||_json_JsonFFIIIFE.run)(_0, _1), 'JsonFFI.run'); });
JsonFFI.run = $author$project$JsonFFI$run;
var $author$project$JsonFFI$encode = F2(function(_0, _1) { return $validate.String((_json_JsonFFIIIFE.encode.f||_json_JsonFFIIIFE.encode)(_0, _1), 'JsonFFI.encode'); });
JsonFFI.encode = $author$project$JsonFFI$encode;
var $author$project$JsonFFI$wrap = function(_0) { return $validate.Opaque('Value')(_json_JsonFFIIIFE._Json_wrap(_0), 'JsonFFI.wrap'); };
JsonFFI.wrap = $author$project$JsonFFI$wrap;
var $author$project$JsonFFI$unwrap = function(_0) { return $validate.Any(_json_JsonFFIIIFE._Json_unwrap(_0), 'JsonFFI.unwrap'); };
JsonFFI.unwrap = $author$project$JsonFFI$unwrap;
var $author$project$JsonFFI$emptyArray = function(_0) { return $validate.List($validate.Any)(_json_JsonFFIIIFE.emptyArray(_0), 'JsonFFI.emptyArray'); };
JsonFFI.emptyArray = $author$project$JsonFFI$emptyArray;
var $author$project$JsonFFI$emptyObject = function(_0) { return $validate.Record([])(_json_JsonFFIIIFE.emptyObject(_0), 'JsonFFI.emptyObject'); };
JsonFFI.emptyObject = $author$project$JsonFFI$emptyObject;
var $author$project$JsonFFI$addField = F3(function(_0, _1, _2) { return $validate.Any((_json_JsonFFIIIFE.addField.f||_json_JsonFFIIIFE.addField)(_0, _1, _2), 'JsonFFI.addField'); });
JsonFFI.addField = $author$project$JsonFFI$addField;
var $author$project$JsonFFI$addEntry = F3(function(_0, _1, _2) { return $validate.Any((_json_JsonFFIIIFE.addEntry.f||_json_JsonFFIIIFE.addEntry)(_0, _1, _2), 'JsonFFI.addEntry'); });
JsonFFI.addEntry = $author$project$JsonFFI$addEntry;
var $author$project$JsonFFI$encodeNull = function() { return $validate.Opaque('Value')(_json_JsonFFIIIFE.encodeNull(), 'JsonFFI.encodeNull'); };
JsonFFI.encodeNull = $author$project$JsonFFI$encodeNull;


// From external/list.js (IIFE-isolated)
var _list_ListFFIIIFE = (function() {
// Canopy List FFI — List operations beyond the runtime primitives
//
// The core List primitives (_List_Nil, _List_Cons, _List_fromArray,
// _List_toArray) are in runtime.js as compiler infrastructure.
// This file provides the higher-level operations used by List.can.
//
// Imported in List.can via:
//   foreign import javascript "external/list.js" as ListFFI


/**
 * Prepend an element to the front of a list.
 * @canopy-type a -> List a -> List a
 * @name cons
 * @param {*} hd - Element to prepend
 * @param {Object} tl - Canopy List tail
 * @returns {Object} Canopy List with hd at the front
 */
var cons = _List_cons;


/**
 * Apply a function to pairs of elements from two lists.
 * Stops at the shorter list.
 * @canopy-type (a -> b -> result) -> List a -> List b -> List result
 * @name map2
 * @param {function} f - Combining function
 * @param {Object} xs - First Canopy List
 * @param {Object} ys - Second Canopy List
 * @returns {Object} Canopy List of results
 */
var map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to triples of elements from three lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> result) -> List a -> List b -> List c -> List result
 * @name map3
 * @param {function} f - Combining function
 * @param {Object} xs - First list
 * @param {Object} ys - Second list
 * @param {Object} zs - Third list
 * @returns {Object} Canopy List of results
 */
var map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quadruples of elements from four lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> result) -> List a -> List b -> List c -> List d -> List result
 * @name map4
 * @param {function} f - Combining function
 * @param {Object} ws - First list
 * @param {Object} xs - Second list
 * @param {Object} ys - Third list
 * @param {Object} zs - Fourth list
 * @returns {Object} Canopy List of results
 */
var map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quintuples of elements from five lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> e -> result) -> List a -> List b -> List c -> List d -> List e -> List result
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} vs - First list
 * @param {Object} ws - Second list
 * @param {Object} xs - Third list
 * @param {Object} ys - Fourth list
 * @param {Object} zs - Fifth list
 * @returns {Object} Canopy List of results
 */
var map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quintuples of elements from five lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> e -> result) -> List a -> List b -> List c -> List d -> List e -> List result
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} vs - First list
 * @param {Object} ws - Second list
 * @param {Object} xs - Third list
 * @param {Object} ys - Fourth list
 * @param {Object} zs - Fifth list
 * @returns {Object} Canopy List of results
 */
var map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quintuples of elements from five lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> e -> result) -> List a -> List b -> List c -> List d -> List e -> List result
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} vs - First list
 * @param {Object} ws - Second list
 * @param {Object} xs - Third list
 * @param {Object} ys - Fourth list
 * @param {Object} zs - Fifth list
 * @returns {Object} Canopy List of results
 */
var map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quintuples of elements from five lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> e -> result) -> List a -> List b -> List c -> List d -> List e -> List result
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} vs - First list
 * @param {Object} ws - Second list
 * @param {Object} xs - Third list
 * @param {Object} ys - Fourth list
 * @param {Object} zs - Fifth list
 * @returns {Object} Canopy List of results
 */
var map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Apply a function to quintuples of elements from five lists.
 * Stops at the shortest list.
 * @canopy-type (a -> b -> c -> d -> e -> result) -> List a -> List b -> List c -> List d -> List e -> List result
 * @name map5
 * @param {function} f - Combining function
 * @param {Object} vs - First list
 * @param {Object} ws - Second list
 * @param {Object} xs - Third list
 * @param {Object} ys - Fourth list
 * @param {Object} zs - Fifth list
 * @returns {Object} Canopy List of results
 */
var map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

/**
 * Sort a list by a derived comparable value.
 * Uses JavaScript's native sort with a comparison wrapper.
 * @canopy-type (a -> comparable) -> List a -> List a
 * @name sortBy
 * @param {function} f - Function producing a comparable value
 * @param {Object} xs - Canopy List to sort
 * @returns {Object} Sorted Canopy List
 */
var sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

/**
 * Sort a list using a custom comparison function.
 * The comparison function should return an Order (LT, EQ, GT).
 * @canopy-type (a -> a -> Order) -> List a -> List a
 * @name sortWith
 * @param {function} f - Comparison function returning Order
 * @param {Object} xs - Canopy List to sort
 * @returns {Object} Sorted Canopy List
 */
var sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === _Basics_EQ ? 0 : ord === _Basics_LT ? -1 : 1;
	}));
});

/**
 * Sort a list using a custom comparison function.
 * The comparison function should return an Order (LT, EQ, GT).
 * @canopy-type (a -> a -> Order) -> List a -> List a
 * @name sortWith
 * @param {function} f - Comparison function returning Order
 * @param {Object} xs - Canopy List to sort
 * @returns {Object} Sorted Canopy List
 */
var sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === _Basics_EQ ? 0 : ord === _Basics_LT ? -1 : 1;
	}));
});

return { cons: cons, map2: map2, map3: map3, map4: map4, map5: map5, sortBy: sortBy, sortWith: sortWith };
})();
var _List_cons = _list_ListFFIIIFE.cons;
var _List_map2 = _list_ListFFIIIFE.map2;
var _List_map3 = _list_ListFFIIIFE.map3;
var _List_map4 = _list_ListFFIIIFE.map4;
var _List_map5 = _list_ListFFIIIFE.map5;
var _List_sortBy = _list_ListFFIIIFE.sortBy;
var _List_sortWith = _list_ListFFIIIFE.sortWith;

// Bindings for external/list.js
var ListFFI = ListFFI || {};
var $author$project$ListFFI$cons = F2(function(_0, _1) { return $validate.List($validate.Any)((_list_ListFFIIIFE.cons.f||_list_ListFFIIIFE.cons)(_0, _1), 'ListFFI.cons'); });
ListFFI.cons = $author$project$ListFFI$cons;
var $author$project$ListFFI$map2 = F3(function(_0, _1, _2) { return $validate.List($validate.Any)((_list_ListFFIIIFE.map2.f||_list_ListFFIIIFE.map2)(_0, _1, _2), 'ListFFI.map2'); });
ListFFI.map2 = $author$project$ListFFI$map2;
var $author$project$ListFFI$map3 = F4(function(_0, _1, _2, _3) { return $validate.List($validate.Any)((_list_ListFFIIIFE.map3.f||_list_ListFFIIIFE.map3)(_0, _1, _2, _3), 'ListFFI.map3'); });
ListFFI.map3 = $author$project$ListFFI$map3;
var $author$project$ListFFI$map4 = F5(function(_0, _1, _2, _3, _4) { return $validate.List($validate.Any)((_list_ListFFIIIFE.map4.f||_list_ListFFIIIFE.map4)(_0, _1, _2, _3, _4), 'ListFFI.map4'); });
ListFFI.map4 = $author$project$ListFFI$map4;
var $author$project$ListFFI$map5 = F6(function(_0, _1, _2, _3, _4, _5) { return $validate.List($validate.Any)((_list_ListFFIIIFE.map5.f||_list_ListFFIIIFE.map5)(_0, _1, _2, _3, _4, _5), 'ListFFI.map5'); });
ListFFI.map5 = $author$project$ListFFI$map5;
var $author$project$ListFFI$sortBy = F2(function(_0, _1) { return $validate.List($validate.Any)((_list_ListFFIIIFE.sortBy.f||_list_ListFFIIIFE.sortBy)(_0, _1), 'ListFFI.sortBy'); });
ListFFI.sortBy = $author$project$ListFFI$sortBy;
var $author$project$ListFFI$sortWith = F2(function(_0, _1) { return $validate.List($validate.Any)((_list_ListFFIIIFE.sortWith.f||_list_ListFFIIIFE.sortWith)(_0, _1), 'ListFFI.sortWith'); });
ListFFI.sortWith = $author$project$ListFFI$sortWith;


// From external/platform-cmd.js (IIFE-isolated)
var _platform_cmd_PlatformFFIIIFE = (function() {
/**
 * @name batch
 * @canopy-type List a -> b
 */
var batch = _Platform_batch;

/**
 * @name map
 * @canopy-type (a -> b) -> c -> d
 */
var map = _Platform_map;

return { batch: batch, map: map };
})();
var _Platform_batch = _platform_cmd_PlatformFFIIIFE.batch;
var _Platform_map = _platform_cmd_PlatformFFIIIFE.map;

// Bindings for external/platform-cmd.js
var PlatformFFI = PlatformFFI || {};
var $author$project$PlatformFFI$batch = function(_0) { return $validate.Any(_platform_cmd_PlatformFFIIIFE.batch(_0), 'PlatformFFI.batch'); };
PlatformFFI.batch = $author$project$PlatformFFI$batch;
var $author$project$PlatformFFI$map = F2(function(_0, _1) { return $validate.Any((_platform_cmd_PlatformFFIIIFE.map.f||_platform_cmd_PlatformFFIIIFE.map)(_0, _1), 'PlatformFFI.map'); });
PlatformFFI.map = $author$project$PlatformFFI$map;


// From external/platform-sub.js (IIFE-isolated)
var _platform_sub_PlatformFFIIIFE = (function() {
/**
 * @name batch
 * @canopy-type List a -> b
 */
var batch = _Platform_batch;

/**
 * @name map
 * @canopy-type (a -> b) -> c -> d
 */
var map = _Platform_map;

return { batch: batch, map: map };
})();
var _Platform_batch = _platform_sub_PlatformFFIIIFE.batch;
var _Platform_map = _platform_sub_PlatformFFIIIFE.map;

// Bindings for external/platform-sub.js
var PlatformFFI = PlatformFFI || {};
var $author$project$PlatformFFI$batch = function(_0) { return $validate.Any(_platform_sub_PlatformFFIIIFE.batch(_0), 'PlatformFFI.batch'); };
PlatformFFI.batch = $author$project$PlatformFFI$batch;
var $author$project$PlatformFFI$map = F2(function(_0, _1) { return $validate.Any((_platform_sub_PlatformFFIIIFE.map.f||_platform_sub_PlatformFFIIIFE.map)(_0, _1), 'PlatformFFI.map'); });
PlatformFFI.map = $author$project$PlatformFFI$map;


// From external/platform.js (IIFE-isolated)
var _platform_PlatformFFIIIFE = (function() {
/**
 * @name worker
 * @canopy-type a -> Program flags model msg
 */
var worker = _Platform_worker;

/**
 * @name sendToApp
 * @canopy-type a -> b -> c
 */
var sendToApp = _Platform_sendToApp;

/**
 * @name sendToSelf
 * @canopy-type a -> b -> c
 */
var sendToSelf = _Platform_sendToSelf;

return { worker: worker, sendToApp: sendToApp, sendToSelf: sendToSelf };
})();
var _Platform_worker = _platform_PlatformFFIIIFE.worker;
var _Platform_sendToApp = _platform_PlatformFFIIIFE.sendToApp;
var _Platform_sendToSelf = _platform_PlatformFFIIIFE.sendToSelf;

// Bindings for external/platform.js
var PlatformFFI = PlatformFFI || {};
var $author$project$PlatformFFI$worker = function(_0) { return $validate.Opaque('Program')(_platform_PlatformFFIIIFE.worker(_0), 'PlatformFFI.worker'); };
PlatformFFI.worker = $author$project$PlatformFFI$worker;
var $author$project$PlatformFFI$sendToApp = F2(function(_0, _1) { return $validate.Any((_platform_PlatformFFIIIFE.sendToApp.f||_platform_PlatformFFIIIFE.sendToApp)(_0, _1), 'PlatformFFI.sendToApp'); });
PlatformFFI.sendToApp = $author$project$PlatformFFI$sendToApp;
var $author$project$PlatformFFI$sendToSelf = F2(function(_0, _1) { return $validate.Any((_platform_PlatformFFIIIFE.sendToSelf.f||_platform_PlatformFFIIIFE.sendToSelf)(_0, _1), 'PlatformFFI.sendToSelf'); });
PlatformFFI.sendToSelf = $author$project$PlatformFFI$sendToSelf;


// From external/process.js (IIFE-isolated)
var _process_ProcessFFIIIFE = (function() {
/**
 * @name sleep
 * @canopy-type Float -> a
 */
var sleep = _Process_sleep;

return { sleep: sleep };
})();
var _Process_sleep = _process_ProcessFFIIIFE.sleep;

// Bindings for external/process.js
var ProcessFFI = ProcessFFI || {};
var $author$project$ProcessFFI$sleep = function(_0) { return $validate.Any(_process_ProcessFFIIIFE.sleep(_0), 'ProcessFFI.sleep'); };
ProcessFFI.sleep = $author$project$ProcessFFI$sleep;


// From external/scheduler-process.js (IIFE-isolated)
var _scheduler_process_SchedulerFFIIIFE = (function() {
/**
 * @name spawn
 * @canopy-type a -> b
 */
var spawn = _Scheduler_spawn;

/**
 * @name kill
 * @canopy-type a -> b
 */
var kill = _Scheduler_kill;

return { spawn: spawn, kill: kill };
})();
var _Scheduler_spawn = _scheduler_process_SchedulerFFIIIFE.spawn;
var _Scheduler_kill = _scheduler_process_SchedulerFFIIIFE.kill;

// Bindings for external/scheduler-process.js
var SchedulerFFI = SchedulerFFI || {};
var $author$project$SchedulerFFI$spawn = function(_0) { return $validate.Any(_scheduler_process_SchedulerFFIIIFE.spawn(_0), 'SchedulerFFI.spawn'); };
SchedulerFFI.spawn = $author$project$SchedulerFFI$spawn;
var $author$project$SchedulerFFI$kill = function(_0) { return $validate.Any(_scheduler_process_SchedulerFFIIIFE.kill(_0), 'SchedulerFFI.kill'); };
SchedulerFFI.kill = $author$project$SchedulerFFI$kill;


// From external/scheduler-task.js (IIFE-isolated)
var _scheduler_task_SchedulerFFIIIFE = (function() {
/**
 * @name succeed
 * @canopy-type a -> b
 */
var succeed = _Scheduler_succeed;

/**
 * @name fail
 * @canopy-type a -> b
 */
var fail = _Scheduler_fail;

/**
 * @name andThen
 * @canopy-type (a -> b) -> c -> d
 */
var andThen = _Scheduler_andThen;

/**
 * @name onError
 * @canopy-type (a -> b) -> c -> d
 */
var onError = _Scheduler_onError;

/**
 * @name spawn
 * @canopy-type a -> b
 */
var spawn = _Scheduler_spawn;

return { succeed: succeed, fail: fail, andThen: andThen, onError: onError, spawn: spawn };
})();
var _Scheduler_succeed = _scheduler_task_SchedulerFFIIIFE.succeed;
var _Scheduler_fail = _scheduler_task_SchedulerFFIIIFE.fail;
var _Scheduler_andThen = _scheduler_task_SchedulerFFIIIFE.andThen;
var _Scheduler_onError = _scheduler_task_SchedulerFFIIIFE.onError;
var _Scheduler_spawn = _scheduler_task_SchedulerFFIIIFE.spawn;

// Bindings for external/scheduler-task.js
var SchedulerFFI = SchedulerFFI || {};
var $author$project$SchedulerFFI$succeed = function(_0) { return $validate.Any(_scheduler_task_SchedulerFFIIIFE.succeed(_0), 'SchedulerFFI.succeed'); };
SchedulerFFI.succeed = $author$project$SchedulerFFI$succeed;
var $author$project$SchedulerFFI$fail = function(_0) { return $validate.Any(_scheduler_task_SchedulerFFIIIFE.fail(_0), 'SchedulerFFI.fail'); };
SchedulerFFI.fail = $author$project$SchedulerFFI$fail;
var $author$project$SchedulerFFI$andThen = F2(function(_0, _1) { return $validate.Any((_scheduler_task_SchedulerFFIIIFE.andThen.f||_scheduler_task_SchedulerFFIIIFE.andThen)(_0, _1), 'SchedulerFFI.andThen'); });
SchedulerFFI.andThen = $author$project$SchedulerFFI$andThen;
var $author$project$SchedulerFFI$onError = F2(function(_0, _1) { return $validate.Any((_scheduler_task_SchedulerFFIIIFE.onError.f||_scheduler_task_SchedulerFFIIIFE.onError)(_0, _1), 'SchedulerFFI.onError'); });
SchedulerFFI.onError = $author$project$SchedulerFFI$onError;
var $author$project$SchedulerFFI$spawn = function(_0) { return $validate.Any(_scheduler_task_SchedulerFFIIIFE.spawn(_0), 'SchedulerFFI.spawn'); };
SchedulerFFI.spawn = $author$project$SchedulerFFI$spawn;


// From external/string.js (IIFE-isolated)
var _string_StringFFIIIFE = (function() {
// Canopy String FFI — String manipulation primitives
//
// Imported in String.can via:
//   foreign import javascript "external/string.js" as StringFFI


/**
 * Prepend a character to a string.
 * @canopy-type Char -> String -> String
 * @name cons
 * @param {string} chr - Single character
 * @param {string} str - String to prepend to
 * @returns {string} Character followed by string
 */
var cons = F2(function(chr, str)
{
	return chr + str;
});

/**
 * Split a non-empty string into its first character and remaining string.
 * Returns Nothing for empty strings.
 * @canopy-type String -> Maybe ( Char, String )
 * @name uncons
 * @param {string} string - Input string
 * @returns {Object} Just (char, rest) or Nothing
 */
function uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? _Maybe_Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: _Maybe_Nothing;
}

/**
 * Append two strings.
 * @canopy-type String -> String -> String
 * @name append
 * @param {string} a - First string
 * @param {string} b - Second string
 * @returns {string} Concatenated string
 */
var append = F2(function(a, b)
{
	return a + b;
});

/**
 * Append two strings.
 * @canopy-type String -> String -> String
 * @name append
 * @param {string} a - First string
 * @param {string} b - Second string
 * @returns {string} Concatenated string
 */
var append = F2(function(a, b)
{
	return a + b;
});

/**
 * Get the length of a string in UTF-16 code units.
 * @canopy-type String -> Int
 * @name length
 * @param {string} str - Input string
 * @returns {number} Length of string
 */
function length(str)
{
	return str.length;
}

/**
 * Transform every character in a string.
 * Handles surrogate pairs correctly for Unicode characters.
 * @canopy-type (Char -> Char) -> String -> String
 * @name map
 * @param {function} func - Character transformation
 * @param {string} string - Input string
 * @returns {string} Transformed string
 */
var map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

/**
 * Keep only characters that satisfy the predicate.
 * @canopy-type (Char -> Bool) -> String -> String
 * @name filter
 * @param {function} isGood - Predicate function
 * @param {string} str - Input string
 * @returns {string} Filtered string
 */
var filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

/**
 * Reverse a string, preserving surrogate pairs.
 * @canopy-type String -> String
 * @name reverse
 * @param {string} str - Input string
 * @returns {string} Reversed string
 */
function reverse(str)
{
	return Array.from(str).reverse().join('');
}

/**
 * Reduce a string from the left, one character at a time.
 * @canopy-type (Char -> b -> b) -> b -> String -> b
 * @name foldl
 * @param {function} func - Reducer function
 * @param {*} state - Initial accumulator
 * @param {string} string - Input string
 * @returns {*} Final accumulator value
 */
var foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

/**
 * Reduce a string from the right, one character at a time.
 * @canopy-type (Char -> b -> b) -> b -> String -> b
 * @name foldr
 * @param {function} func - Reducer function
 * @param {*} state - Initial accumulator
 * @param {string} string - Input string
 * @returns {*} Final accumulator value
 */
var foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i-- > 0)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

/**
 * Reduce a string from the right, one character at a time.
 * @canopy-type (Char -> b -> b) -> b -> String -> b
 * @name foldr
 * @param {function} func - Reducer function
 * @param {*} state - Initial accumulator
 * @param {string} string - Input string
 * @returns {*} Final accumulator value
 */
var foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i-- > 0)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

/**
 * Split a string on a given separator.
 * @canopy-type String -> String -> List String
 * @name split
 * @param {string} sep - Separator
 * @param {string} str - String to split
 * @returns {Object} Canopy List of string segments
 */
var split = F2(function(sep, str)
{
	return _List_fromArray(str.split(sep));
});

/**
 * Join a list of strings with a separator.
 * @canopy-type String -> List String -> String
 * @name join
 * @param {string} sep - Separator
 * @param {Object} strs - Canopy List of strings
 * @returns {string} Joined string
 */
var join = F2(function(sep, strs)
{
	return _List_toArray(strs).join(sep);
});

/**
 * Join a list of strings with a separator.
 * @canopy-type String -> List String -> String
 * @name join
 * @param {string} sep - Separator
 * @param {Object} strs - Canopy List of strings
 * @returns {string} Joined string
 */
var join = F2(function(sep, strs)
{
	return _List_toArray(strs).join(sep);
});

/**
 * Extract a substring given start and end indices.
 * @canopy-type Int -> Int -> String -> String
 * @name slice
 * @param {number} start - Start index (inclusive)
 * @param {number} end - End index (exclusive)
 * @param {string} str - Input string
 * @returns {string} Substring
 */
var slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

/**
 * Extract a substring given start and end indices.
 * @canopy-type Int -> Int -> String -> String
 * @name slice
 * @param {number} start - Start index (inclusive)
 * @param {number} end - End index (exclusive)
 * @param {string} str - Input string
 * @returns {string} Substring
 */
var slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

/**
 * Remove whitespace from both ends of a string.
 * @canopy-type String -> String
 * @name trim
 * @param {string} str - Input string
 * @returns {string} Trimmed string
 */
function trim(str)
{
	return str.trim();
}

/**
 * Remove whitespace from the beginning of a string.
 * @canopy-type String -> String
 * @name trimLeft
 * @param {string} str - Input string
 * @returns {string} Left-trimmed string
 */
function trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

/**
 * Remove whitespace from the end of a string.
 * @canopy-type String -> String
 * @name trimRight
 * @param {string} str - Input string
 * @returns {string} Right-trimmed string
 */
function trimRight(str)
{
	return str.replace(/\s+$/, '');
}

/**
 * Break a string into words separated by whitespace.
 * @canopy-type String -> List String
 * @name words
 * @param {string} str - Input string
 * @returns {Object} Canopy List of words
 */
function words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

/**
 * Break a string into lines.
 * @canopy-type String -> List String
 * @name lines
 * @param {string} str - Input string
 * @returns {Object} Canopy List of lines
 */
function lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

/**
 * Convert a string to all upper case.
 * @canopy-type String -> String
 * @name toUpper
 * @param {string} str - Input string
 * @returns {string} Uppercased string
 */
function toUpper(str)
{
	return str.toUpperCase();
}

/**
 * Convert a string to all lower case.
 * @canopy-type String -> String
 * @name toLower
 * @param {string} str - Input string
 * @returns {string} Lowercased string
 */
function toLower(str)
{
	return str.toLowerCase();
}

/**
 * Determine whether any character satisfies the predicate.
 * @canopy-type (Char -> Bool) -> String -> Bool
 * @name any
 * @param {function} isGood - Predicate function
 * @param {string} string - Input string
 * @returns {boolean} True if any character matches
 */
var any = F2(function(isGood, string)
{
	var i = string.length;
	while (i-- > 0)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

/**
 * Determine whether all characters satisfy the predicate.
 * @canopy-type (Char -> Bool) -> String -> Bool
 * @name all
 * @param {function} isGood - Predicate function
 * @param {string} string - Input string
 * @returns {boolean} True if all characters match
 */
var all = F2(function(isGood, string)
{
	var i = string.length;
	while (i-- > 0)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

/**
 * Determine whether all characters satisfy the predicate.
 * @canopy-type (Char -> Bool) -> String -> Bool
 * @name all
 * @param {function} isGood - Predicate function
 * @param {string} string - Input string
 * @returns {boolean} True if all characters match
 */
var all = F2(function(isGood, string)
{
	var i = string.length;
	while (i-- > 0)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

/**
 * Check if the second string contains the first.
 * @canopy-type String -> String -> Bool
 * @name contains
 * @param {string} sub - Substring to search for
 * @param {string} str - String to search in
 * @returns {boolean} True if sub is found in str
 */
var contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

/**
 * Check if the second string starts with the first.
 * @canopy-type String -> String -> Bool
 * @name startsWith
 * @param {string} sub - Prefix to check
 * @param {string} str - String to check
 * @returns {boolean} True if str starts with sub
 */
var startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

/**
 * Check if the second string ends with the first.
 * @canopy-type String -> String -> Bool
 * @name endsWith
 * @param {string} sub - Suffix to check
 * @param {string} str - String to check
 * @returns {boolean} True if str ends with sub
 */
var endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

/**
 * Get all indices where a substring appears.
 * @canopy-type String -> String -> List Int
 * @name indexes
 * @param {string} sub - Substring to find
 * @param {string} str - String to search
 * @returns {Object} Canopy List of indices
 */
var indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});

/**
 * Get all indices where a substring appears.
 * @canopy-type String -> String -> List Int
 * @name indexes
 * @param {string} sub - Substring to find
 * @param {string} str - String to search
 * @returns {Object} Canopy List of indices
 */
var indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


/**
 * Convert a number to its string representation.
 * @canopy-type number -> String
 * @name fromNumber
 * @param {number} number - Numeric value
 * @returns {string} String representation
 */
function fromNumber(number)
{
	return number + '';
}


/**
 * Try to parse a string as an integer.
 * @canopy-type String -> Maybe Int
 * @name toInt
 * @param {string} str - String to parse
 * @returns {Object} Just int or Nothing
 */
function toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return _Maybe_Nothing;
		}
		total = 10 * total + (code - 0x30);
		if (!Number.isSafeInteger(total))
		{
			return _Maybe_Nothing;
		}
	}

	return i == start
		? _Maybe_Nothing
		: _Maybe_Just(code0 == 0x2D ? -total : total);
}


/**
 * Try to parse a string as a floating-point number.
 * @canopy-type String -> Maybe Float
 * @name toFloat
 * @param {string} s - String to parse
 * @returns {Object} Just float or Nothing
 */
function toFloat(s)
{
	if (s.length === 0 || !/^[+-]?(\d+\.?\d*|\d*\.?\d+)([eE][+-]?\d+)?$/.test(s))
	{
		return _Maybe_Nothing;
	}
	var n = +s;
	return n === n ? _Maybe_Just(n) : _Maybe_Nothing;
}

/**
 * Convert a list of characters into a string.
 * @canopy-type List Char -> String
 * @name fromList
 * @param {Object} chars - Canopy List of characters
 * @returns {string} Concatenated string
 */
function fromList(chars)
{
	return _List_toArray(chars).join('');
}

return { cons: cons, uncons: uncons, append: append, length: length, map: map, filter: filter, reverse: reverse, foldl: foldl, foldr: foldr, split: split, join: join, slice: slice, trim: trim, trimLeft: trimLeft, trimRight: trimRight, words: words, lines: lines, toUpper: toUpper, toLower: toLower, any: any, all: all, contains: contains, startsWith: startsWith, endsWith: endsWith, indexes: indexes, fromNumber: fromNumber, toInt: toInt, toFloat: toFloat, fromList: fromList };
})();
var _String_cons = _string_StringFFIIIFE.cons;
var _String_uncons = _string_StringFFIIIFE.uncons;
var _String_append = _string_StringFFIIIFE.append;
var _String_length = _string_StringFFIIIFE.length;
var _String_map = _string_StringFFIIIFE.map;
var _String_filter = _string_StringFFIIIFE.filter;
var _String_reverse = _string_StringFFIIIFE.reverse;
var _String_foldl = _string_StringFFIIIFE.foldl;
var _String_foldr = _string_StringFFIIIFE.foldr;
var _String_split = _string_StringFFIIIFE.split;
var _String_join = _string_StringFFIIIFE.join;
var _String_slice = _string_StringFFIIIFE.slice;
var _String_trim = _string_StringFFIIIFE.trim;
var _String_trimLeft = _string_StringFFIIIFE.trimLeft;
var _String_trimRight = _string_StringFFIIIFE.trimRight;
var _String_words = _string_StringFFIIIFE.words;
var _String_lines = _string_StringFFIIIFE.lines;
var _String_toUpper = _string_StringFFIIIFE.toUpper;
var _String_toLower = _string_StringFFIIIFE.toLower;
var _String_any = _string_StringFFIIIFE.any;
var _String_all = _string_StringFFIIIFE.all;
var _String_contains = _string_StringFFIIIFE.contains;
var _String_startsWith = _string_StringFFIIIFE.startsWith;
var _String_endsWith = _string_StringFFIIIFE.endsWith;
var _String_indexes = _string_StringFFIIIFE.indexes;
var _String_fromNumber = _string_StringFFIIIFE.fromNumber;
var _String_toInt = _string_StringFFIIIFE.toInt;
var _String_toFloat = _string_StringFFIIIFE.toFloat;
var _String_fromList = _string_StringFFIIIFE.fromList;

// Bindings for external/string.js
var StringFFI = StringFFI || {};
var $author$project$StringFFI$cons = F2(function(_0, _1) { return $validate.String((_string_StringFFIIIFE.cons.f||_string_StringFFIIIFE.cons)(_0, _1), 'StringFFI.cons'); });
StringFFI.cons = $author$project$StringFFI$cons;
var $author$project$StringFFI$uncons = function(_0) { return $validate.Maybe($validate.Tuple($validate.Opaque('Char'), $validate.String))(_string_StringFFIIIFE.uncons(_0), 'StringFFI.uncons'); };
StringFFI.uncons = $author$project$StringFFI$uncons;
var $author$project$StringFFI$append = F2(function(_0, _1) { return $validate.String((_string_StringFFIIIFE.append.f||_string_StringFFIIIFE.append)(_0, _1), 'StringFFI.append'); });
StringFFI.append = $author$project$StringFFI$append;
var $author$project$StringFFI$length = function(_0) { return $validate.Int(_string_StringFFIIIFE.length(_0), 'StringFFI.length'); };
StringFFI.length = $author$project$StringFFI$length;
var $author$project$StringFFI$map = F2(function(_0, _1) { return $validate.String((_string_StringFFIIIFE.map.f||_string_StringFFIIIFE.map)(_0, _1), 'StringFFI.map'); });
StringFFI.map = $author$project$StringFFI$map;
var $author$project$StringFFI$filter = F2(function(_0, _1) { return $validate.String((_string_StringFFIIIFE.filter.f||_string_StringFFIIIFE.filter)(_0, _1), 'StringFFI.filter'); });
StringFFI.filter = $author$project$StringFFI$filter;
var $author$project$StringFFI$reverse = function(_0) { return $validate.String(_string_StringFFIIIFE.reverse(_0), 'StringFFI.reverse'); };
StringFFI.reverse = $author$project$StringFFI$reverse;
var $author$project$StringFFI$foldl = F3(function(_0, _1, _2) { return $validate.Any((_string_StringFFIIIFE.foldl.f||_string_StringFFIIIFE.foldl)(_0, _1, _2), 'StringFFI.foldl'); });
StringFFI.foldl = $author$project$StringFFI$foldl;
var $author$project$StringFFI$foldr = F3(function(_0, _1, _2) { return $validate.Any((_string_StringFFIIIFE.foldr.f||_string_StringFFIIIFE.foldr)(_0, _1, _2), 'StringFFI.foldr'); });
StringFFI.foldr = $author$project$StringFFI$foldr;
var $author$project$StringFFI$split = F2(function(_0, _1) { return $validate.List($validate.String)((_string_StringFFIIIFE.split.f||_string_StringFFIIIFE.split)(_0, _1), 'StringFFI.split'); });
StringFFI.split = $author$project$StringFFI$split;
var $author$project$StringFFI$join = F2(function(_0, _1) { return $validate.String((_string_StringFFIIIFE.join.f||_string_StringFFIIIFE.join)(_0, _1), 'StringFFI.join'); });
StringFFI.join = $author$project$StringFFI$join;
var $author$project$StringFFI$slice = F3(function(_0, _1, _2) { return $validate.String((_string_StringFFIIIFE.slice.f||_string_StringFFIIIFE.slice)(_0, _1, _2), 'StringFFI.slice'); });
StringFFI.slice = $author$project$StringFFI$slice;
var $author$project$StringFFI$trim = function(_0) { return $validate.String(_string_StringFFIIIFE.trim(_0), 'StringFFI.trim'); };
StringFFI.trim = $author$project$StringFFI$trim;
var $author$project$StringFFI$trimLeft = function(_0) { return $validate.String(_string_StringFFIIIFE.trimLeft(_0), 'StringFFI.trimLeft'); };
StringFFI.trimLeft = $author$project$StringFFI$trimLeft;
var $author$project$StringFFI$trimRight = function(_0) { return $validate.String(_string_StringFFIIIFE.trimRight(_0), 'StringFFI.trimRight'); };
StringFFI.trimRight = $author$project$StringFFI$trimRight;
var $author$project$StringFFI$words = function(_0) { return $validate.List($validate.String)(_string_StringFFIIIFE.words(_0), 'StringFFI.words'); };
StringFFI.words = $author$project$StringFFI$words;
var $author$project$StringFFI$lines = function(_0) { return $validate.List($validate.String)(_string_StringFFIIIFE.lines(_0), 'StringFFI.lines'); };
StringFFI.lines = $author$project$StringFFI$lines;
var $author$project$StringFFI$toUpper = function(_0) { return $validate.String(_string_StringFFIIIFE.toUpper(_0), 'StringFFI.toUpper'); };
StringFFI.toUpper = $author$project$StringFFI$toUpper;
var $author$project$StringFFI$toLower = function(_0) { return $validate.String(_string_StringFFIIIFE.toLower(_0), 'StringFFI.toLower'); };
StringFFI.toLower = $author$project$StringFFI$toLower;
var $author$project$StringFFI$any = F2(function(_0, _1) { return $validate.Bool((_string_StringFFIIIFE.any.f||_string_StringFFIIIFE.any)(_0, _1), 'StringFFI.any'); });
StringFFI.any = $author$project$StringFFI$any;
var $author$project$StringFFI$all = F2(function(_0, _1) { return $validate.Bool((_string_StringFFIIIFE.all.f||_string_StringFFIIIFE.all)(_0, _1), 'StringFFI.all'); });
StringFFI.all = $author$project$StringFFI$all;
var $author$project$StringFFI$contains = F2(function(_0, _1) { return $validate.Bool((_string_StringFFIIIFE.contains.f||_string_StringFFIIIFE.contains)(_0, _1), 'StringFFI.contains'); });
StringFFI.contains = $author$project$StringFFI$contains;
var $author$project$StringFFI$startsWith = F2(function(_0, _1) { return $validate.Bool((_string_StringFFIIIFE.startsWith.f||_string_StringFFIIIFE.startsWith)(_0, _1), 'StringFFI.startsWith'); });
StringFFI.startsWith = $author$project$StringFFI$startsWith;
var $author$project$StringFFI$endsWith = F2(function(_0, _1) { return $validate.Bool((_string_StringFFIIIFE.endsWith.f||_string_StringFFIIIFE.endsWith)(_0, _1), 'StringFFI.endsWith'); });
StringFFI.endsWith = $author$project$StringFFI$endsWith;
var $author$project$StringFFI$indexes = F2(function(_0, _1) { return $validate.List($validate.Int)((_string_StringFFIIIFE.indexes.f||_string_StringFFIIIFE.indexes)(_0, _1), 'StringFFI.indexes'); });
StringFFI.indexes = $author$project$StringFFI$indexes;
var $author$project$StringFFI$fromNumber = function(_0) { return $validate.String(_string_StringFFIIIFE.fromNumber(_0), 'StringFFI.fromNumber'); };
StringFFI.fromNumber = $author$project$StringFFI$fromNumber;
var $author$project$StringFFI$toInt = function(_0) { return $validate.Maybe($validate.Int)(_string_StringFFIIIFE.toInt(_0), 'StringFFI.toInt'); };
StringFFI.toInt = $author$project$StringFFI$toInt;
var $author$project$StringFFI$toFloat = function(_0) { return $validate.Maybe($validate.Float)(_string_StringFFIIIFE.toFloat(_0), 'StringFFI.toFloat'); };
StringFFI.toFloat = $author$project$StringFFI$toFloat;
var $author$project$StringFFI$fromList = function(_0) { return $validate.String(_string_StringFFIIIFE.fromList(_0), 'StringFFI.fromList'); };
StringFFI.fromList = $author$project$StringFFI$fromList;


// From external/time.js (IIFE-isolated)
var _time_TimeFFIIIFE = (function() {
// Canopy Time FFI -- Time operations for POSIX times and time zones
//
// Imported in Time.can via:
//   foreign import javascript "external/time.js" as TimeFFI


/**
 * Get the current POSIX time as a Task.
 *
 * Takes a millisToPosix conversion function and returns a scheduler binding
 * that resolves to the current time wrapped in a Posix value.
 *
 * @canopy-type (Int -> a) -> b
 * @name now
 * @param {function} millisToPosix - Converts raw milliseconds to a Posix value
 * @returns {object} A scheduler binding that resolves to the current Posix time
 */
function now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

/**
 * Repeatedly execute a task at a fixed interval.
 *
 * Sets up a JavaScript setInterval timer that spawns the given task
 * on each tick. Returns a cleanup function to clear the interval.
 *
 * @canopy-type Float -> a -> b
 * @name setInterval
 * @param {number} interval - The interval in milliseconds between task executions
 * @param {object} task - The scheduler task to spawn on each tick
 * @returns {object} A scheduler binding that never resolves (runs until killed)
 */
var setInterval_ = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

/**
 * Repeatedly execute a task at a fixed interval.
 *
 * Sets up a JavaScript setInterval timer that spawns the given task
 * on each tick. Returns a cleanup function to clear the interval.
 *
 * @canopy-type Float -> a -> b
 * @name setInterval
 * @param {number} interval - The interval in milliseconds between task executions
 * @param {object} task - The scheduler task to spawn on each tick
 * @returns {object} A scheduler binding that never resolves (runs until killed)
 */
var setInterval_ = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

/**
 * Get the current time zone as a Task.
 *
 * Uses the browser's timezone offset to construct a Zone value. This can only
 * produce simple offset-based zones (like Etc/GMT+5), not full IANA zones.
 *
 * @canopy-type (Int -> a -> b) -> c
 * @name here
 * @param {function} customZone - Constructor that builds a Zone from offset and eras
 * @returns {object} A scheduler binding that resolves to the local Zone
 */
function here(customZone)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2(customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}

/**
 * Get the IANA time zone name as a Task.
 *
 * Attempts to use the Intl API to get the IANA time zone name (e.g.
 * "Europe/Moscow"). Falls back to the UTC offset in minutes if the
 * Intl API is not available.
 *
 * @canopy-type (String -> a) -> (Int -> a) -> b
 * @name getZoneName
 * @param {function} nameTag - The Name constructor for ZoneName
 * @param {function} offsetTag - The Offset constructor for ZoneName
 * @returns {object} A scheduler binding that resolves to a ZoneName (Name or Offset)
 */
var getZoneName = F2(function(nameTag, offsetTag)
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = nameTag(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = offsetTag(-(new Date().getTimezoneOffset()));
		}
		callback(_Scheduler_succeed(name));
	});
});

/**
 * Get the IANA time zone name as a Task.
 *
 * Attempts to use the Intl API to get the IANA time zone name (e.g.
 * "Europe/Moscow"). Falls back to the UTC offset in minutes if the
 * Intl API is not available.
 *
 * @canopy-type (String -> a) -> (Int -> a) -> b
 * @name getZoneName
 * @param {function} nameTag - The Name constructor for ZoneName
 * @param {function} offsetTag - The Offset constructor for ZoneName
 * @returns {object} A scheduler binding that resolves to a ZoneName (Name or Offset)
 */
var getZoneName = F2(function(nameTag, offsetTag)
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = nameTag(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = offsetTag(-(new Date().getTimezoneOffset()));
		}
		callback(_Scheduler_succeed(name));
	});
});

return { now: now, setInterval_: setInterval_, here: here, getZoneName: getZoneName };
})();
var _Time_now = _time_TimeFFIIIFE.now;
var _Time_setInterval_ = _time_TimeFFIIIFE.setInterval_;
var _Time_here = _time_TimeFFIIIFE.here;
var _Time_getZoneName = _time_TimeFFIIIFE.getZoneName;

// Bindings for external/time.js
var TimeFFI = TimeFFI || {};
var $author$project$TimeFFI$now = function(_0) { return $validate.Any(_time_TimeFFIIIFE.now(_0), 'TimeFFI.now'); };
TimeFFI.now = $author$project$TimeFFI$now;
var $author$project$TimeFFI$setInterval = F2(function(_0, _1) { return $validate.Any((_time_TimeFFIIIFE.setInterval_.f||_time_TimeFFIIIFE.setInterval_)(_0, _1), 'TimeFFI.setInterval'); });
TimeFFI.setInterval = $author$project$TimeFFI$setInterval;
var $author$project$TimeFFI$here = function(_0) { return $validate.Any(_time_TimeFFIIIFE.here(_0), 'TimeFFI.here'); };
TimeFFI.here = $author$project$TimeFFI$here;
var $author$project$TimeFFI$getZoneName = F2(function(_0, _1) { return $validate.Any((_time_TimeFFIIIFE.getZoneName.f||_time_TimeFFIIIFE.getZoneName)(_0, _1), 'TimeFFI.getZoneName'); });
TimeFFI.getZoneName = $author$project$TimeFFI$getZoneName;


// From external/url.js (IIFE-isolated)
var _url_UrlFFIIIFE = (function() {
// Canopy Url FFI — Percent-encoding primitives
//
// Imported in Url.can via:
//   foreign import javascript "external/url.js" as UrlFFI

/**
 * Percent-encode a string using encodeURIComponent.
 * Escapes all characters except A-Z a-z 0-9 - _ . ! ~ * ' ( ) so they can be
 * safely included in a URI path or query parameter.
 * @canopy-type String -> String
 * @name percentEncode
 * @param {string} string - The raw string to encode
 * @returns {string} The percent-encoded string
 */
function percentEncode(string)
{
	return encodeURIComponent(string);
}

/**
 * Decode a percent-encoded string using decodeURIComponent.
 * Returns Nothing if the string contains invalid percent-encoding sequences
 * (e.g. lone `%`, non-hex digits after `%`, or truncated multi-byte UTF-8).
 * @canopy-type String -> Maybe String
 * @name percentDecode
 * @param {string} string - The percent-encoded string to decode
 * @returns {Object} Just decoded on success, Nothing on invalid encoding
 */
function percentDecode(string)
{
	try
	{
		return _Maybe_Just(decodeURIComponent(string));
	}
	catch (e)
	{
		return _Maybe_Nothing;
	}
}

return { percentEncode: percentEncode, percentDecode: percentDecode };
})();
var _Url_percentEncode = _url_UrlFFIIIFE.percentEncode;
var _Url_percentDecode = _url_UrlFFIIIFE.percentDecode;

// Bindings for external/url.js
var UrlFFI = UrlFFI || {};
var $author$project$UrlFFI$percentEncode = function(_0) { return $validate.String(_url_UrlFFIIIFE.percentEncode(_0), 'UrlFFI.percentEncode'); };
UrlFFI.percentEncode = $author$project$UrlFFI$percentEncode;
var $author$project$UrlFFI$percentDecode = function(_0) { return $validate.Maybe($validate.String)(_url_UrlFFIIIFE.percentDecode(_0), 'UrlFFI.percentDecode'); };
UrlFFI.percentDecode = $author$project$UrlFFI$percentDecode;


// From external/utils.js (IIFE-isolated)
var _utils_UtilsFFIIIFE = (function() {
// Canopy Utils FFI — Bridges to runtime equality, comparison, and append
//
// The actual implementations live in runtime.js as compiler infrastructure
// (prefixed with _Utils_). This FFI file re-exports them so that
// Basics.can can use the standard foreign import mechanism instead of
// Canopy.Kernel.Utils references.
//
// Imported in Basics.can via:
//   foreign import javascript "external/utils.js" as UtilsFFI


/**
 * Structural equality check.
 * @canopy-type a -> a -> Bool
 * @name equal
 */
var equal = _Utils_equal;

/**
 * Structural inequality check.
 * @canopy-type a -> a -> Bool
 * @name notEqual
 */
var notEqual = _Utils_notEqual;

/**
 * Less-than comparison for comparable values.
 * @canopy-type comparable -> comparable -> Bool
 * @name lt
 */
var lt = _Utils_lt;

/**
 * Greater-than comparison for comparable values.
 * @canopy-type comparable -> comparable -> Bool
 * @name gt
 */
var gt = _Utils_gt;

/**
 * Less-than-or-equal comparison for comparable values.
 * @canopy-type comparable -> comparable -> Bool
 * @name le
 */
var le = _Utils_le;

/**
 * Greater-than-or-equal comparison for comparable values.
 * @canopy-type comparable -> comparable -> Bool
 * @name ge
 */
var ge = _Utils_ge;

/**
 * Compare two comparable values, returning an Order (LT, EQ, GT).
 * @canopy-type comparable -> comparable -> Order
 * @name compare
 */
var compare = _Utils_compare;

/**
 * Append two appendable values (strings or lists).
 * @canopy-type appendable -> appendable -> appendable
 * @name append
 */
var append = _Utils_append;

return { equal: equal, notEqual: notEqual, lt: lt, gt: gt, le: le, ge: ge, compare: compare, append: append };
})();
var _Utils_equal = _utils_UtilsFFIIIFE.equal;
var _Utils_notEqual = _utils_UtilsFFIIIFE.notEqual;
var _Utils_lt = _utils_UtilsFFIIIFE.lt;
var _Utils_gt = _utils_UtilsFFIIIFE.gt;
var _Utils_le = _utils_UtilsFFIIIFE.le;
var _Utils_ge = _utils_UtilsFFIIIFE.ge;
var _Utils_compare = _utils_UtilsFFIIIFE.compare;
var _Utils_append = _utils_UtilsFFIIIFE.append;

// Bindings for external/utils.js
var UtilsFFI = UtilsFFI || {};
var $author$project$UtilsFFI$equal = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.equal.f||_utils_UtilsFFIIIFE.equal)(_0, _1), 'UtilsFFI.equal'); });
UtilsFFI.equal = $author$project$UtilsFFI$equal;
var $author$project$UtilsFFI$notEqual = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.notEqual.f||_utils_UtilsFFIIIFE.notEqual)(_0, _1), 'UtilsFFI.notEqual'); });
UtilsFFI.notEqual = $author$project$UtilsFFI$notEqual;
var $author$project$UtilsFFI$lt = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.lt.f||_utils_UtilsFFIIIFE.lt)(_0, _1), 'UtilsFFI.lt'); });
UtilsFFI.lt = $author$project$UtilsFFI$lt;
var $author$project$UtilsFFI$gt = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.gt.f||_utils_UtilsFFIIIFE.gt)(_0, _1), 'UtilsFFI.gt'); });
UtilsFFI.gt = $author$project$UtilsFFI$gt;
var $author$project$UtilsFFI$le = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.le.f||_utils_UtilsFFIIIFE.le)(_0, _1), 'UtilsFFI.le'); });
UtilsFFI.le = $author$project$UtilsFFI$le;
var $author$project$UtilsFFI$ge = F2(function(_0, _1) { return $validate.Bool((_utils_UtilsFFIIIFE.ge.f||_utils_UtilsFFIIIFE.ge)(_0, _1), 'UtilsFFI.ge'); });
UtilsFFI.ge = $author$project$UtilsFFI$ge;
var $author$project$UtilsFFI$compare = F2(function(_0, _1) { return $validate.Opaque('Order')((_utils_UtilsFFIIIFE.compare.f||_utils_UtilsFFIIIFE.compare)(_0, _1), 'UtilsFFI.compare'); });
UtilsFFI.compare = $author$project$UtilsFFI$compare;
var $author$project$UtilsFFI$append = F2(function(_0, _1) { return $validate.Any((_utils_UtilsFFIIIFE.append.f||_utils_UtilsFFIIIFE.append)(_0, _1), 'UtilsFFI.append'); });
UtilsFFI.append = $author$project$UtilsFFI$append;


// From external/virtual-dom.js (IIFE-isolated)
var _virtual_dom_VirtualDomFFIIIFE = (function() {
// Canopy VirtualDom FFI — Core virtual DOM implementation
//
// Imported in VirtualDom.can via:
//   foreign import javascript "external/virtual-dom.js" as VirtualDomFFI
//
// This is the largest single FFI module in Canopy. It contains the complete
// virtual DOM implementation: node creation, attribute handling, diffing,
// patching, and rendering. Internal helper functions (prefixed with
// _VirtualDom_) are used by the runtime but not exported to Canopy code.
// Only the functions with FFI annotations are part of the public surface.


// ============================================================================
// HELPERS
// ============================================================================


var _VirtualDom_divertHrefToApp_stack = [];
function _VirtualDom_divertHrefToApp_push(fn) { _VirtualDom_divertHrefToApp_stack.push(fn); }
function _VirtualDom_divertHrefToApp_pop() { _VirtualDom_divertHrefToApp_stack.pop(); }
function _VirtualDom_divertHrefToApp_current() { return _VirtualDom_divertHrefToApp_stack[_VirtualDom_divertHrefToApp_stack.length - 1]; }

var _VirtualDom_eventNodes = new WeakMap();

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};

var _VirtualDom_nextMarkerId = 0;
var _VirtualDom_MARKER = 'data-canopy';

var _VirtualDom_JSON_SUCCEED = 0;

var __2_TEXT = 0;
var __2_NODE = 1;
var __2_KEYED_NODE = 2;
var __2_CUSTOM = 3;
var __2_TAGGER = 4;
var __2_THUNK = 5;


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}


function _VirtualDom_toHandlerInt(handler)
{
	if (__canopy_debug)
	{
		switch (handler.$)
		{
			case 'Normal': return 0;
			case 'MayStopPropagation': return 1;
			case 'MayPreventDefault': return 2;
			case 'Custom': return 3;
		}
	}
	return handler.$;
}


function _VirtualDom_isOk(result)
{
	return result.$ === (__canopy_debug ? 'Ok' : 0);
}


/**
 * Initialize a virtual DOM application by replacing a DOM node with the
 * rendered virtual node tree. Used internally by the runtime to bootstrap
 * Canopy applications.
 * @canopy-type Node msg -> Json.Decode.Decoder flags -> a -> b -> {}
 * @name init
 */
var init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	var node = args['node'];

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});


/**
 * Initialize a virtual DOM application by replacing a DOM node with the
 * rendered virtual node tree. Used internally by the runtime to bootstrap
 * Canopy applications.
 * @canopy-type Node msg -> Json.Decode.Decoder flags -> a -> b -> {}
 * @name init
 */
var init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	var node = args['node'];

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});


/**
 * Initialize a virtual DOM application by replacing a DOM node with the
 * rendered virtual node tree. Used internally by the runtime to bootstrap
 * Canopy applications.
 * @canopy-type Node msg -> Json.Decode.Decoder flags -> a -> b -> {}
 * @name init
 */
var init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	var node = args['node'];

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});


/**
 * Initialize a virtual DOM application by replacing a DOM node with the
 * rendered virtual node tree. Used internally by the runtime to bootstrap
 * Canopy applications.
 * @canopy-type Node msg -> Json.Decode.Decoder flags -> a -> b -> {}
 * @name init
 */
var init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	var node = args['node'];

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// ============================================================================
// TEXT
// ============================================================================


/**
 * Create a virtual text node containing the given string. The string will be
 * escaped by the browser so it appears exactly as specified.
 * @canopy-type String -> Node msg
 * @name text
 * @param {string} string - The text content
 * @returns {Object} A virtual text node
 */
function text(string)
{
	return {
		$: __2_TEXT,
		__text: string
	};
}



// ============================================================================
// NODE
// ============================================================================


/**
 * Create a namespaced virtual DOM node. The namespace is used for SVG and
 * MathML elements. Pass undefined for standard HTML elements. Returns a
 * curried function that takes a fact list and child list.
 * @canopy-type String -> String -> List (Attribute msg) -> List (Node msg) -> Node msg
 * @name nodeNS
 * @param {string|undefined} namespace - XML namespace URI, or undefined for HTML
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and kids
 */
var nodeNS = F4(function(namespace, tag, factList, kidList)
{
	for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
	{
		var kid = kidList.a;
		descendantsCount += (kid.__descendantsCount || 0);
		kids.push(kid);
	}
	descendantsCount += kids.length;

	return {
		$: __2_NODE,
		__tag: tag,
		__facts: _VirtualDom_organizeFacts(factList),
		__kids: kids,
		__namespace: namespace,
		__descendantsCount: descendantsCount
	};
});


/**
 * Create a virtual DOM node without a namespace (standard HTML). This is
 * a convenience wrapper around nodeNS with namespace set to undefined.
 * @canopy-type String -> List (Attribute msg) -> List (Node msg) -> Node msg
 * @name node
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and kids
 */
var node = F3(function(tag, factList, kidList)
{
	return A4(nodeNS, undefined, tag, factList, kidList);
});



// ============================================================================
// KEYED NODE
// ============================================================================


/**
 * Create a namespaced keyed virtual DOM node. Each child is a (key, node)
 * pair that enables more efficient list diffing when children are reordered,
 * inserted, or removed.
 * @canopy-type String -> String -> List (Attribute msg) -> List ( String, Node msg ) -> Node msg
 * @name keyedNodeNS
 * @param {string|undefined} namespace - XML namespace URI, or undefined for HTML
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and keyed kids
 */
var keyedNodeNS = F4(function(namespace, tag, factList, kidList)
{
	for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
	{
		var kid = kidList.a;
		descendantsCount += (kid.b.__descendantsCount || 0);
		kids.push(kid);
	}
	descendantsCount += kids.length;

	return {
		$: __2_KEYED_NODE,
		__tag: tag,
		__facts: _VirtualDom_organizeFacts(factList),
		__kids: kids,
		__namespace: namespace,
		__descendantsCount: descendantsCount
	};
});



// ============================================================================
// KEYED NODE
// ============================================================================


/**
 * Create a namespaced keyed virtual DOM node. Each child is a (key, node)
 * pair that enables more efficient list diffing when children are reordered,
 * inserted, or removed.
 * @canopy-type String -> String -> List (Attribute msg) -> List ( String, Node msg ) -> Node msg
 * @name keyedNodeNS
 * @param {string|undefined} namespace - XML namespace URI, or undefined for HTML
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and keyed kids
 */
var keyedNodeNS = F4(function(namespace, tag, factList, kidList)
{
	for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
	{
		var kid = kidList.a;
		descendantsCount += (kid.b.__descendantsCount || 0);
		kids.push(kid);
	}
	descendantsCount += kids.length;

	return {
		$: __2_KEYED_NODE,
		__tag: tag,
		__facts: _VirtualDom_organizeFacts(factList),
		__kids: kids,
		__namespace: namespace,
		__descendantsCount: descendantsCount
	};
});


/**
 * Create a keyed virtual DOM node without a namespace (standard HTML).
 * Convenience wrapper around keyedNodeNS with namespace set to undefined.
 * @canopy-type String -> List (Attribute msg) -> List ( String, Node msg ) -> Node msg
 * @name keyedNode
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and keyed kids
 */
var keyedNode = F3(function(tag, factList, kidList)
{
	return A4(keyedNodeNS, undefined, tag, factList, kidList);
});


/**
 * Create a keyed virtual DOM node without a namespace (standard HTML).
 * Convenience wrapper around keyedNodeNS with namespace set to undefined.
 * @canopy-type String -> List (Attribute msg) -> List ( String, Node msg ) -> Node msg
 * @name keyedNode
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and keyed kids
 */
var keyedNode = F3(function(tag, factList, kidList)
{
	return A4(keyedNodeNS, undefined, tag, factList, kidList);
});


/**
 * Create a keyed virtual DOM node without a namespace (standard HTML).
 * Convenience wrapper around keyedNodeNS with namespace set to undefined.
 * @canopy-type String -> List (Attribute msg) -> List ( String, Node msg ) -> Node msg
 * @name keyedNode
 * @param {string} tag - Element tag name
 * @returns {Function} Curried function accepting facts and keyed kids
 */
var keyedNode = F3(function(tag, factList, kidList)
{
	return A4(keyedNodeNS, undefined, tag, factList, kidList);
});



// ============================================================================
// CUSTOM
// ============================================================================


/**
 * Create a custom virtual DOM node backed by a user-supplied render function
 * and diff function. Used internally for embedding non-virtual-DOM widgets.
 * @canopy-type List (Attribute msg) -> model -> (model -> DomNode) -> (model -> model -> Maybe Patch) -> Node msg
 * @name custom
 */
function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: __2_CUSTOM,
		__facts: _VirtualDom_organizeFacts(factList),
		__model: model,
		__render: render,
		__diff: diff
	};
}



// ============================================================================
// MAP
// ============================================================================


/**
 * Transform the messages produced by a virtual DOM node by applying a
 * function to each message. This is essential for composing nested
 * components in the Canopy Architecture.
 * @canopy-type (a -> msg) -> Node a -> Node msg
 * @name map
 * @param {Function} tagger - Function to transform messages
 * @param {Object} node - Virtual DOM node whose messages to transform
 * @returns {Object} A tagger virtual node wrapping the original
 */
var map = F2(function(tagger, node)
{
	return {
		$: __2_TAGGER,
		__tagger: tagger,
		__node: node,
		__descendantsCount: 1 + (node.__descendantsCount || 0)
	};
});



// ============================================================================
// LAZY
// ============================================================================


/**
 * Create a thunk (lazy) virtual node. The thunk stores references for
 * equality checking and a deferred computation. During diffing, if all
 * refs are referentially equal to the previous render, the subtree is
 * skipped entirely.
 * @param {Array} refs - Reference values for equality checking
 * @param {Function} thunk - Deferred computation producing a virtual node
 * @returns {Object} A thunk virtual node
 */
function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: __2_THUNK,
		__refs: refs,
		__thunk: thunk,
		__node: undefined
	};
}

/**
 * Lazily evaluate a view function with one argument. The virtual DOM subtree
 * is only rebuilt when the argument changes (by reference equality).
 * @canopy-type (a -> Node msg) -> a -> Node msg
 * @name lazy
 * @param {Function} func - View function
 * @param {*} a - Argument to check for changes
 * @returns {Object} A thunk virtual node
 */
var lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

/**
 * Lazily evaluate a view function with two arguments. The subtree is only
 * rebuilt when either argument changes (by reference equality).
 * @canopy-type (a -> b -> Node msg) -> a -> b -> Node msg
 * @name lazy2
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @returns {Object} A thunk virtual node
 */
var lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

/**
 * Lazily evaluate a view function with three arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> Node msg) -> a -> b -> c -> Node msg
 * @name lazy3
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @returns {Object} A thunk virtual node
 */
var lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

/**
 * Lazily evaluate a view function with four arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> Node msg) -> a -> b -> c -> d -> Node msg
 * @name lazy4
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @returns {Object} A thunk virtual node
 */
var lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

/**
 * Lazily evaluate a view function with five arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> Node msg) -> a -> b -> c -> d -> e -> Node msg
 * @name lazy5
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @returns {Object} A thunk virtual node
 */
var lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

/**
 * Lazily evaluate a view function with six arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> Node msg) -> a -> b -> c -> d -> e -> f -> Node msg
 * @name lazy6
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @returns {Object} A thunk virtual node
 */
var lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

/**
 * Lazily evaluate a view function with seven arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> Node msg
 * @name lazy7
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @returns {Object} A thunk virtual node
 */
var lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});

/**
 * Lazily evaluate a view function with eight arguments. The subtree is only
 * rebuilt when any argument changes (by reference equality).
 * @canopy-type (a -> b -> c -> d -> e -> f -> g -> h -> Node msg) -> a -> b -> c -> d -> e -> f -> g -> h -> Node msg
 * @name lazy8
 * @param {Function} func - View function
 * @param {*} a - First argument
 * @param {*} b - Second argument
 * @param {*} c - Third argument
 * @param {*} d - Fourth argument
 * @param {*} e - Fifth argument
 * @param {*} f - Sixth argument
 * @param {*} g - Seventh argument
 * @param {*} h - Eighth argument
 * @returns {Object} A thunk virtual node
 */
var lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// ============================================================================
// FACTS (Attributes, Properties, Styles, Events)
// ============================================================================


/**
 * Create an event handler fact. Wraps a handler (decoder + behavior tag)
 * so it can be attached to a virtual DOM node and later bound to a real
 * DOM event listener.
 * @canopy-type String -> Handler msg -> Attribute msg
 * @name on
 * @param {string} key - DOM event name (e.g. "click", "input")
 * @param {Object} handler - Handler value containing decoder and behavior tag
 * @returns {Object} An event fact record
 */
var on = F2(function(key, handler)
{
	return {
		$: 'a__1_EVENT',
		__key: key,
		__value: handler
	};
});



// ============================================================================
// FACTS (Attributes, Properties, Styles, Events)
// ============================================================================


/**
 * Create an event handler fact. Wraps a handler (decoder + behavior tag)
 * so it can be attached to a virtual DOM node and later bound to a real
 * DOM event listener.
 * @canopy-type String -> Handler msg -> Attribute msg
 * @name on
 * @param {string} key - DOM event name (e.g. "click", "input")
 * @param {Object} handler - Handler value containing decoder and behavior tag
 * @returns {Object} An event fact record
 */
var on = F2(function(key, handler)
{
	return {
		$: 'a__1_EVENT',
		__key: key,
		__value: handler
	};
});

/**
 * Create a CSS style fact. Multiple styles on the same node are merged by
 * the fact organizer.
 * @canopy-type String -> String -> Attribute msg
 * @name style
 * @param {string} key - CSS property name (e.g. "backgroundColor")
 * @param {string} value - CSS property value (e.g. "red")
 * @returns {Object} A style fact record
 */
var style = F2(function(key, value)
{
	return {
		$: 'a__1_STYLE',
		__key: key,
		__value: value
	};
});

/**
 * Create a DOM property fact. Properties are set via JavaScript property
 * assignment (e.g. `node.className = 'foo'`) rather than setAttribute.
 * The value is a Json.Decode.Value (wrapped JS value).
 * @canopy-type String -> Json.Decode.Value -> Attribute msg
 * @name property
 * @param {string} key - Property name (e.g. "className", "htmlFor")
 * @param {*} value - Json-wrapped property value
 * @returns {Object} A property fact record
 */
var property = F2(function(key, value)
{
	return {
		$: 'a__1_PROP',
		__key: key,
		__value: value
	};
});

/**
 * Create an HTML attribute fact. Attributes are set via setAttribute
 * (e.g. `node.setAttribute('class', 'foo')`).
 * @canopy-type String -> String -> Attribute msg
 * @name attribute
 * @param {string} key - Attribute name (e.g. "class", "for")
 * @param {string} value - Attribute value
 * @returns {Object} An attribute fact record
 */
var attribute = F2(function(key, value)
{
	return {
		$: 'a__1_ATTR',
		__key: key,
		__value: value
	};
});

/**
 * Create a namespaced HTML attribute fact. Used for XML-namespaced
 * attributes like xlink:href in SVG.
 * @canopy-type String -> String -> String -> Attribute msg
 * @name attributeNS
 * @param {string} namespace - XML namespace URI
 * @param {string} key - Attribute name
 * @param {string} value - Attribute value
 * @returns {Object} A namespaced attribute fact record
 */
var attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a__1_ATTR_NS',
		__key: key,
		__value: { __namespace: namespace, __value: value }
	};
});

/**
 * Create a namespaced HTML attribute fact. Used for XML-namespaced
 * attributes like xlink:href in SVG.
 * @canopy-type String -> String -> String -> Attribute msg
 * @name attributeNS
 * @param {string} namespace - XML namespace URI
 * @param {string} key - Attribute name
 * @param {string} value - Attribute value
 * @returns {Object} A namespaced attribute fact record
 */
var attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a__1_ATTR_NS',
		__key: key,
		__value: { __namespace: namespace, __value: value }
	};
});

/**
 * Create a namespaced HTML attribute fact. Used for XML-namespaced
 * attributes like xlink:href in SVG.
 * @canopy-type String -> String -> String -> Attribute msg
 * @name attributeNS
 * @param {string} namespace - XML namespace URI
 * @param {string} key - Attribute name
 * @param {string} value - Attribute value
 * @returns {Object} A namespaced attribute fact record
 */
var attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a__1_ATTR_NS',
		__key: key,
		__value: { __namespace: namespace, __value: value }
	};
});



// ============================================================================
// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions that are not fully self-contained. The benefit is more that the js
// and js_html ones are so weird that I prefer to see them near each other.
// ============================================================================


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


/**
 * Sanitize tag names by replacing "script" with "p" to prevent XSS via
 * injected script elements.
 * @canopy-type String -> String
 * @name noScript
 * @param {string} tag - Tag name to sanitize
 * @returns {string} Sanitized tag name ("p" if script, otherwise unchanged)
 */
function noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

/**
 * Sanitize attribute keys by prefixing "on*" event handlers and "formAction"
 * with "data-" to prevent XSS via inline event handlers.
 * @canopy-type String -> String
 * @name noOnOrFormAction
 * @param {string} key - Attribute key to sanitize
 * @returns {string} Sanitized key (prefixed with "data-" if dangerous)
 */
function noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

/**
 * Sanitize property keys by prefixing "innerHTML" and "formAction" with
 * "data-" to prevent XSS via dangerous DOM properties.
 * @canopy-type String -> String
 * @name noInnerHtmlOrFormAction
 * @param {string} key - Property key to sanitize
 * @returns {string} Sanitized key (prefixed with "data-" if dangerous)
 */
function noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'formAction' || key == 'srcdoc' ? 'data-' + key : key;
}

/**
 * Sanitize URI string values by stripping javascript: protocol URIs to
 * prevent XSS.
 * @canopy-type String -> String
 * @name noJavaScriptUri
 * @param {string} value - URI value to sanitize
 * @returns {string} Empty string if javascript: URI, otherwise unchanged
 */
function noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value) ? '' : value;
}

/**
 * Sanitize URI string values by stripping both javascript: and data:text/html
 * protocol URIs to prevent XSS.
 * @canopy-type String -> String
 * @name noJavaScriptOrHtmlUri
 * @param {string} value - URI value to sanitize
 * @returns {string} Empty string if dangerous URI, otherwise unchanged
 */
function noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value) ? '' : value;
}

/**
 * Sanitize JSON-wrapped values that might contain javascript: or data:text/html
 * URIs. Unwraps the JSON value, checks the string, and re-wraps if dangerous.
 * @canopy-type Json.Decode.Value -> Json.Decode.Value
 * @name noJavaScriptOrHtmlJson
 * @param {*} value - Json-wrapped value to sanitize
 * @returns {*} Json-wrapped empty string if dangerous, otherwise unchanged
 */
function noJavaScriptOrHtmlJson(value)
{
	return (typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		? _Json_wrap('') : value;
}


/**
 * Check if a property key is dangerous (could cause prototype pollution).
 * Blocks __proto__, constructor, and prototype to prevent attackers from
 * polluting Object.prototype via crafted virtual DOM properties.
 * @param {string} key - Property key to check
 * @returns {boolean} True if the key is dangerous
 */
function _VirtualDom_dangerousProperty(key)
{
	return key === '__proto__' || key === 'constructor' || key === 'prototype';
}



// ============================================================================
// MAP FACTS
// ============================================================================


/**
 * Transform the messages in an attribute by applying a function. Only event
 * handler attributes are affected; style, property, and attribute facts
 * pass through unchanged.
 * @canopy-type (a -> b) -> Attribute a -> Attribute b
 * @name mapAttribute
 * @param {Function} func - Function to transform messages
 * @param {Object} attr - Attribute to transform
 * @returns {Object} Transformed attribute
 */
var mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a__1_EVENT')
		? A2(on, attr.__key, _VirtualDom_mapHandler(func, attr.__value))
		: attr;
});



// ============================================================================
// MAP FACTS
// ============================================================================


/**
 * Transform the messages in an attribute by applying a function. Only event
 * handler attributes are affected; style, property, and attribute facts
 * pass through unchanged.
 * @canopy-type (a -> b) -> Attribute a -> Attribute b
 * @name mapAttribute
 * @param {Function} func - Function to transform messages
 * @param {Object} attr - Attribute to transform
 * @returns {Object} Transformed attribute
 */
var mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a__1_EVENT')
		? A2(on, attr.__key, _VirtualDom_mapHandler(func, attr.__value))
		: attr;
});

/**
 * Transform the decoder inside an event handler by mapping over the
 * decoded message value. Handles all four handler variants (Normal,
 * MayStopPropagation, MayPreventDefault, Custom).
 * @param {Function} func - Function to transform messages
 * @param {Object} handler - Event handler to transform
 * @returns {Object} Transformed handler with mapped decoder
 */
function _VirtualDom_mapHandler(func, handler)
{
	var tag = _VirtualDom_toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? _Json_mapMany(func, [handler.a])
				:
			_Json_mapMany(
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				[{ $: _VirtualDom_JSON_SUCCEED, __msg: func }, handler.a]
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		message: func(record.message),
		stopPropagation: record.stopPropagation,
		preventDefault: record.preventDefault
	}
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		message: func(record.message),
		stopPropagation: record.stopPropagation,
		preventDefault: record.preventDefault
	}
});



// ============================================================================
// ORGANIZE FACTS
//
// Converts the linked list of fact records into a plain JS object grouped
// by category (props at top level, styles/events/attrs/attrNS in sub-objects).
// ============================================================================


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.__key;
		var value = entry.__value;

		if (tag === 'a__1_PROP')
		{
			if (_VirtualDom_dangerousProperty(key)) { continue; }

			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a__1_ATTR' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// ============================================================================
// RENDER
//
// Convert a virtual DOM tree into real DOM nodes. The eventNode parameter
// is a linked list of tagger functions that transform messages as they
// bubble up through nested `map` calls.
// ============================================================================


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === __2_THUNK)
	{
		return _VirtualDom_render(vNode.__node || (vNode.__node = vNode.__thunk()), eventNode);
	}

	if (tag === __2_TEXT)
	{
		return _VirtualDom_doc.createTextNode(vNode.__text);
	}

	if (tag === __2_TAGGER)
	{
		var subNode = vNode.__node;
		var tagger = vNode.__tagger;

		while (subNode.$ === __2_TAGGER)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.__tagger]
				: tagger.push(subNode.__tagger);

			subNode = subNode.__node;
		}

		var subEventRoot = { __tagger: tagger, __parent: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		_VirtualDom_eventNodes.set(domNode, subEventRoot);
		return domNode;
	}

	if (tag === __2_CUSTOM)
	{
		var domNode = vNode.__render(vNode.__model);
		if (domNode.setAttribute) { domNode.setAttribute(_VirtualDom_MARKER, _VirtualDom_nextMarkerId++); }
		_VirtualDom_applyFacts(domNode, eventNode, vNode.__facts);
		return domNode;
	}

	// at this point `tag` must be __2_NODE or __2_KEYED_NODE

	var domNode = vNode.__namespace
		? _VirtualDom_doc.createElementNS(vNode.__namespace, vNode.__tag)
		: _VirtualDom_doc.createElement(vNode.__tag);

	// Stamp marker for tNode-based DOM pairing
	domNode.setAttribute(_VirtualDom_MARKER, _VirtualDom_nextMarkerId++);

	var _divertHref = _VirtualDom_divertHrefToApp_current();
	if (_divertHref && vNode.__tag == 'a')
	{
		domNode.addEventListener('click', _divertHref(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.__facts);

	for (var kids = vNode.__kids, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === __2_NODE ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// ============================================================================
// APPLY FACTS
//
// Apply the organized facts object to a real DOM node. Dispatches to
// specialized helpers for styles, attributes, namespaced attributes,
// events, and plain properties.
// ============================================================================


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		if (!Object.prototype.hasOwnProperty.call(facts, key)) continue;
		var value = facts[key];

		key === 'a__1_STYLE'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a__1_EVENT'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a__1_ATTR'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a__1_ATTR_NS'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		!_VirtualDom_dangerousProperty(key)
			&& ((key !== 'value' && key !== 'checked') || domNode[key] !== value)
			&& (domNode[key] = value);
	}
}



// ============================================================================
// APPLY STYLES
// ============================================================================


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		if (!Object.prototype.hasOwnProperty.call(styles, key)) continue;
		var value = styles[key];
		if (key.indexOf('--') === 0)
		{
			value
				? domNodeStyle.setProperty(key, value)
				: domNodeStyle.removeProperty(key);
		}
		else
		{
			domNodeStyle[key] = value;
		}
	}
}



// ============================================================================
// APPLY ATTRS
// ============================================================================


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		if (!Object.prototype.hasOwnProperty.call(attrs, key)) continue;
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// ============================================================================
// APPLY NAMESPACED ATTRS
// ============================================================================


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		if (!Object.prototype.hasOwnProperty.call(nsAttrs, key)) continue;
		var pair = nsAttrs[key];
		var namespace = pair.__namespace;
		var value = pair.__value;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// ============================================================================
// APPLY EVENTS
// ============================================================================


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.canopyFs || (domNode.canopyFs = {});

	for (var key in events)
	{
		if (!Object.prototype.hasOwnProperty.call(events, key)) continue;
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.__handler;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.__handler = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: _VirtualDom_toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// ============================================================================
// PASSIVE EVENTS
// ============================================================================


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// ============================================================================
// SCOPED CSS (Styled Components)
//
// CSS facts are hashed into class names and injected as <style> rules.
// This enables pseudo-classes, media queries, and other CSS features that
// inline styles cannot express.
// ============================================================================


var _VirtualDom_cssRuleCache = {};  // cssText → className (deduplicates by full text, not hash)
var _VirtualDom_cssSheet = null;    // lazily created CSSStyleSheet

function _VirtualDom_getCssSheet()
{
	if (_VirtualDom_cssSheet) { return _VirtualDom_cssSheet; }

	var styleEl = _VirtualDom_doc.getElementById
		? _VirtualDom_doc.getElementById('canopy-styled')
		: null;

	if (!styleEl && _VirtualDom_doc.createElement)
	{
		styleEl = _VirtualDom_doc.createElement('style');
		styleEl.id = 'canopy-styled';
		var parent = _VirtualDom_doc.head || _VirtualDom_doc.documentElement;
		if (parent) { parent.appendChild(styleEl); }
	}

	// Only cache when we actually get a sheet — avoids permanently caching
	// null in SSR environments where the sheet becomes available later
	if (styleEl && styleEl.sheet)
	{
		_VirtualDom_cssSheet = styleEl.sheet;
	}

	return _VirtualDom_cssSheet;
}


/**
 * FNV-1a hash (32-bit) to generate stable, short class names from CSS text.
 * Uses codePointAt for correct Unicode handling (surrogate pairs, emoji).
 */
function _VirtualDom_hashCss(cssText)
{
	var hash = 0x811c9dc5;
	for (var i = 0; i < cssText.length;)
	{
		var cp = cssText.codePointAt(i);
		hash ^= cp;
		hash = (hash * 0x01000193) >>> 0;
		i += cp > 0xFFFF ? 2 : 1;
	}
	return '_c_' + hash.toString(36);
}


/**
 * Create a scoped CSS fact with pseudo-class/media query support.
 * Takes a Canopy linked list of { selector : String, declarations : String }
 * records. The declarations are hashed into a deterministic class name,
 * CSS rules are injected into a shared stylesheet, and the class is applied
 * to the element.
 *
 * Selectors starting with `@` (media/container queries) are wrapped around
 * the class selector. Other selectors are appended to `.className` directly
 * (e.g. `:hover` → `.className:hover`, ` .child` → `.className .child`).
 *
 * @canopy-type List { selector : String, declarations : String } -> Attribute msg
 * @name cssScoped
 */
function _VirtualDom_cssScoped(ruleList)
{
	// Collect rules from Canopy linked list into a JS array, and build
	// the hash input string in one pass
	var rules = [];
	var allText = '';
	for (var list = ruleList; list.b; list = list.b)
	{
		var rule = list.a;
		rules.push(rule);
		allText += rule.selector + '{' + rule.declarations + '}';
	}

	// Cache by full CSS text to prevent hash collisions from silently
	// dropping different CSS that hashes to the same class name
	var cached = _VirtualDom_cssRuleCache[allText];
	if (cached)
	{
		return { $: 'a__1_ATTR', __key: 'class', __value: cached };
	}

	var className = _VirtualDom_hashCss(allText);

	// Handle the (extremely rare) case where two different CSS texts produce
	// the same hash — append a disambiguating suffix
	var candidateName = className;
	var suffix = 0;
	while (_VirtualDom_cssRuleCache['__name__' + candidateName])
	{
		suffix++;
		candidateName = className + '_' + suffix;
	}
	className = candidateName;

	var sheet = _VirtualDom_getCssSheet();
	if (sheet)
	{
		for (var i = 0; i < rules.length; i++)
		{
			var selectorText = rules[i].selector;
			var cssRule;

			if (selectorText.charAt(0) === '@')
			{
				// @media / @container queries: wrap the class selector
				// e.g. "@media (max-width: 768px)" → "@media (...) { .cls { decls } }"
				cssRule = selectorText + ' { .' + className + ' { ' + rules[i].declarations + ' } }';
			}
			else
			{
				// Pseudo-class/element: append to class (e.g. ":hover" → ".cls:hover")
				// Nested selector: already has leading space (e.g. " .child" → ".cls .child")
				// Base: empty selector → just ".cls"
				cssRule = '.' + className + selectorText + ' { ' + rules[i].declarations + ' }';
			}

			try { sheet.insertRule(cssRule, sheet.cssRules.length); }
			catch (e) { /* invalid CSS — skip silently */ }
		}
	}

	_VirtualDom_cssRuleCache[allText] = className;
	_VirtualDom_cssRuleCache['__name__' + className] = true;

	return {
		$: 'a__1_ATTR',
		__key: 'class',
		__value: className
	};
}



// ============================================================================
// EVENT HANDLERS
//
// Creates a callback closure that: decodes the event, extracts the message,
// handles stopPropagation / preventDefault based on the handler type, and
// walks up the tagger chain to transform the message before dispatching.
// ============================================================================


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.__handler;
		var result = _Json_runHelp(handler.a, event);

		if (!_VirtualDom_isOk(result))
		{
			return;
		}

		var tag = _VirtualDom_toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.message;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.stopPropagation;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.preventDefault) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.__tagger)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.__parent;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.__handler = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}



// ============================================================================
// DIFF FACTS
// ============================================================================


function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (!Object.prototype.hasOwnProperty.call(x, xKey)) continue;
		if (xKey === 'a__1_STYLE' || xKey === 'a__1_EVENT' || xKey === 'a__1_ATTR' || xKey === 'a__1_ATTR_NS')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a__1_STYLE')
					? ''
					:
				(category === 'a__1_EVENT' || category === 'a__1_ATTR')
					? undefined
					:
				{ __namespace: x[xKey].__namespace, __value: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a__1_EVENT' && _VirtualDom_equalEvents(xValue, yValue)
			|| category === 'a__1_ATTR_NS' && xValue.__namespace === yValue.__namespace && xValue.__value === yValue.__value)
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!Object.prototype.hasOwnProperty.call(y, yKey)) continue;
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// ============================================================================
// VIRTUALIZE
//
// Convert a real DOM node tree back into virtual DOM nodes. Used by the
// debugger to capture the current state of the DOM.
// ============================================================================


function _VirtualDom_virtualize(domNode)
{
	// TEXT NODES

	if (domNode.nodeType === 3)
	{
		return text(domNode.textContent);
	}


	// WEIRD NODES

	if (domNode.nodeType !== 1)
	{
		return text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = domNode.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(attribute, name, value), attrList );
	}

	var tag = domNode.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = domNode.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(node, tag, attrList, kidList);
}



// ============================================================================
// DEKEY
//
// Convert a keyed node into a regular node by stripping the keys from
// each child. Used during diffing when one tree uses keyed nodes and
// the other does not.
// ============================================================================


function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.__kids;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: __2_NODE,
		__tag: keyedNode.__tag,
		__facts: keyedNode.__facts,
		__kids: kids,
		__namespace: keyedNode.__namespace,
		__descendantsCount: keyedNode.__descendantsCount
	};
}



// ============================================================================
// COMBINED DIFF + PATCH (tNode Architecture)
//
// Instead of producing a patch list and then applying it in a second pass,
// walk old vdom + new vdom + DOM simultaneously, applying changes inline.
// Uses data-canopy markers to identify own DOM nodes, skipping any nodes
// injected by browser extensions (Grammarly, LastPass, 1Password, etc.).
// ============================================================================


/**
 * Get the "own" children of a DOM node — those with data-canopy markers or
 * text nodes — skipping any element nodes injected by browser extensions.
 * Also handles Google Translate which wraps text in <font> tags.
 */
function _VirtualDom_ownChildren(domNode)
{
	var result = [];
	var childNodes = domNode.childNodes;
	for (var i = 0; i < childNodes.length; i++)
	{
		var child = childNodes[i];
		if (child.nodeType === 3)
		{
			// Text node — always ours
			result.push(child);
		}
		else if (child.nodeType === 1 && child.hasAttribute(_VirtualDom_MARKER))
		{
			// Element node with our marker — ours
			result.push(child);
		}
		// Otherwise skip (extension-injected)
	}
	return result;
}


/**
 * Replace a DOM node with a freshly rendered vdom node, preserving the
 * parent relationship. Returns the new DOM node.
 */
function _VirtualDom_redraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!_VirtualDom_eventNodes.has(newNode))
	{
		var oldEventNode = _VirtualDom_eventNodes.get(domNode);
		if (oldEventNode) { _VirtualDom_eventNodes.set(newNode, oldEventNode); }
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


/**
 * Combined diff+patch: walk old vdom, new vdom, and the live DOM tree
 * simultaneously, applying changes inline. Returns the (possibly replaced)
 * DOM node for this position.
 *
 * This eliminates the separate addDomNodes traversal and makes the
 * implementation resilient to browser-extension-injected DOM nodes.
 */
function _VirtualDom_update(domNode, x, y, eventNode)
{
	// Same reference — nothing to do
	if (x === y)
	{
		return domNode;
	}

	var xType = x.$;
	var yType = y.$;

	// Type mismatch — redraw, unless NODE↔KEYED_NODE which we can dekey
	if (xType !== yType)
	{
		if (xType === __2_NODE && yType === __2_KEYED_NODE)
		{
			y = _VirtualDom_dekey(y);
			yType = __2_NODE;
		}
		else
		{
			return _VirtualDom_redraw(domNode, y, eventNode);
		}
	}

	switch (yType)
	{
		case __2_TEXT:
			if (x.__text !== y.__text)
			{
				// Detect translated text (browser/extension translation):
				// if DOM text doesn't match old vdom, a translator changed it.
				// We preserve the translation by not updating.
				if (domNode.nodeType === 3 && domNode.data === x.__text)
				{
					domNode.replaceData(0, domNode.length, y.__text);
				}
			}
			return domNode;

		case __2_THUNK:
			var xRefs = x.__refs;
			var yRefs = y.__refs;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.__node = x.__node;
				return domNode;
			}
			y.__node = y.__thunk();
			return _VirtualDom_update(domNode, x.__node || (x.__node = x.__thunk()), y.__node, eventNode);

		case __2_TAGGER:
			var xTaggers = x.__tagger;
			var yTaggers = y.__tagger;
			var nesting = false;

			var xSubNode = x.__node;
			while (xSubNode.$ === __2_TAGGER)
			{
				nesting = true;
				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.__tagger]
					: xTaggers.push(xSubNode.__tagger);
				xSubNode = xSubNode.__node;
			}

			var ySubNode = y.__node;
			while (ySubNode.$ === __2_TAGGER)
			{
				nesting = true;
				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.__tagger]
					: yTaggers.push(ySubNode.__tagger);
				ySubNode = ySubNode.__node;
			}

			if (nesting && xTaggers.length !== yTaggers.length)
			{
				return _VirtualDom_redraw(domNode, y, eventNode);
			}

			// Update tagger chain
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				var existingEventNode = _VirtualDom_eventNodes.get(domNode);
				if (existingEventNode)
				{
					existingEventNode.__tagger = yTaggers;
				}
				else
				{
					_VirtualDom_eventNodes.set(domNode, { __tagger: yTaggers, __parent: eventNode });
				}
			}

			var subEventNode = _VirtualDom_eventNodes.get(domNode) || eventNode;
			return _VirtualDom_update(domNode, xSubNode, ySubNode, subEventNode);

		case __2_NODE:
			if (x.__tag !== y.__tag || x.__namespace !== y.__namespace)
			{
				return _VirtualDom_redraw(domNode, y, eventNode);
			}

			var factsDiff = _VirtualDom_diffFacts(x.__facts, y.__facts);
			if (factsDiff) { _VirtualDom_applyFacts(domNode, eventNode, factsDiff); }

			_VirtualDom_updateKids(domNode, x.__kids, y.__kids, eventNode);
			return domNode;

		case __2_KEYED_NODE:
			if (x.__tag !== y.__tag || x.__namespace !== y.__namespace)
			{
				return _VirtualDom_redraw(domNode, y, eventNode);
			}

			var factsDiff = _VirtualDom_diffFacts(x.__facts, y.__facts);
			if (factsDiff) { _VirtualDom_applyFacts(domNode, eventNode, factsDiff); }

			_VirtualDom_updateKeyedKids(domNode, x.__kids, y.__kids, eventNode);
			return domNode;

		case __2_CUSTOM:
			if (x.__render !== y.__render)
			{
				return _VirtualDom_redraw(domNode, y, eventNode);
			}

			var factsDiff = _VirtualDom_diffFacts(x.__facts, y.__facts);
			if (factsDiff) { _VirtualDom_applyFacts(domNode, eventNode, factsDiff); }

			var patch = y.__diff(x.__model, y.__model);
			if (patch) { patch(domNode); }
			return domNode;
	}

	return domNode;
}


/**
 * Update non-keyed children inline. Matches DOM children to vdom children
 * using markers to skip extension-injected nodes.
 */
function _VirtualDom_updateKids(domNode, xKids, yKids, eventNode)
{
	var xLen = xKids.length;
	var yLen = yKids.length;
	var minLen = xLen < yLen ? xLen : yLen;

	// Get our own DOM children (skip extension-injected)
	var domKids = _VirtualDom_ownChildren(domNode);

	// Update existing children pairwise
	for (var i = 0; i < minLen; i++)
	{
		var newDom = _VirtualDom_update(domKids[i], xKids[i], yKids[i], eventNode);
		if (newDom !== domKids[i])
		{
			domKids[i] = newDom;
		}
	}

	// Remove excess old children
	for (var i = xLen - 1; i >= yLen; i--)
	{
		domNode.removeChild(domKids[i]);
	}

	// Append new children
	for (var i = xLen; i < yLen; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(yKids[i], eventNode));
	}
}


/**
 * Update keyed children inline. Uses a map from key→{vnode, dom} to match
 * children efficiently, handling insertions, removals, and reorders.
 * Prefers Element.prototype.moveBefore (Chrome 133+) for reordering when
 * available, falling back to insertBefore.
 */
function _VirtualDom_updateKeyedKids(domNode, xKids, yKids, eventNode)
{
	var domKids = _VirtualDom_ownChildren(domNode);

	// Build map: key → { vnode, dom, used }
	var oldMap = {};
	for (var i = 0; i < xKids.length; i++)
	{
		oldMap[xKids[i].a] = { vnode: xKids[i].b, dom: domKids[i], used: false };
	}

	// Build new DOM order
	var newDomOrder = [];
	for (var i = 0; i < yKids.length; i++)
	{
		var key = yKids[i].a;
		var yKid = yKids[i].b;
		var old = oldMap[key];

		if (old)
		{
			// Update existing node
			var newDom = _VirtualDom_update(old.dom, old.vnode, yKid, eventNode);
			old.used = true;
			newDomOrder.push(newDom);
		}
		else
		{
			// Create new node
			newDomOrder.push(_VirtualDom_render(yKid, eventNode));
		}
	}

	// Remove unused old nodes
	for (var key in oldMap)
	{
		if (Object.prototype.hasOwnProperty.call(oldMap, key) && !oldMap[key].used)
		{
			domNode.removeChild(oldMap[key].dom);
		}
	}

	// Reorder DOM children to match newDomOrder.
	// Use moveBefore (Chrome 133+) when available for better animation
	// preservation, fall back to insertBefore.
	var _moveBefore = domNode.moveBefore ? domNode.moveBefore.bind(domNode) : null;

	// Walk through the desired order, inserting/moving as needed
	var domChildNodes = domNode.childNodes;
	var cursor = 0;
	for (var i = 0; i < newDomOrder.length; i++)
	{
		var desired = newDomOrder[i];

		// Skip extension-injected nodes in the cursor scan
		while (cursor < domChildNodes.length
			&& domChildNodes[cursor].nodeType === 1
			&& !domChildNodes[cursor].hasAttribute(_VirtualDom_MARKER)
			&& domChildNodes[cursor] !== desired)
		{
			cursor++;
		}

		if (cursor < domChildNodes.length && domChildNodes[cursor] === desired)
		{
			// Already in the right position
			cursor++;
		}
		else if (desired.parentNode === domNode)
		{
			// Needs to move — use moveBefore if available
			if (_moveBefore)
			{
				_moveBefore(desired, domChildNodes[cursor] || null);
			}
			else
			{
				domNode.insertBefore(desired, domChildNodes[cursor] || null);
			}
			cursor++;
		}
		else
		{
			// New node — insert at cursor position
			domNode.insertBefore(desired, domChildNodes[cursor] || null);
			cursor++;
		}
	}
}



// ============================================================================
// SSR HYDRATION
//
// Walk existing server-rendered DOM, attach data-canopy markers, and wire
// up event handlers without re-rendering. This enables server-side rendering
// without a full client re-render.
// ============================================================================


/**
 * Hydrate a server-rendered DOM tree by walking vdom and existing DOM in
 * parallel. Attaches markers, event handlers, and builds the mapping needed
 * for subsequent updates.
 *
 * @canopy-type DomNode -> Node msg -> (msg -> ()) -> DomNode
 * @name hydrate
 */
function _VirtualDom_hydrate(domNode, vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === __2_THUNK)
	{
		return _VirtualDom_hydrate(domNode, vNode.__node || (vNode.__node = vNode.__thunk()), eventNode);
	}

	if (tag === __2_TEXT)
	{
		// Text node — nothing to hydrate (no events on text)
		return domNode;
	}

	if (tag === __2_TAGGER)
	{
		var subNode = vNode.__node;
		var tagger = vNode.__tagger;

		while (subNode.$ === __2_TAGGER)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.__tagger]
				: tagger.push(subNode.__tagger);
			subNode = subNode.__node;
		}

		var subEventRoot = { __tagger: tagger, __parent: eventNode };
		_VirtualDom_eventNodes.set(domNode, subEventRoot);
		return _VirtualDom_hydrate(domNode, subNode, subEventRoot);
	}

	if (tag === __2_CUSTOM)
	{
		if (domNode.setAttribute) { domNode.setAttribute(_VirtualDom_MARKER, _VirtualDom_nextMarkerId++); }
		_VirtualDom_applyFacts(domNode, eventNode, vNode.__facts);
		return domNode;
	}

	// NODE or KEYED_NODE
	domNode.setAttribute(_VirtualDom_MARKER, _VirtualDom_nextMarkerId++);

	var _divertHref = _VirtualDom_divertHrefToApp_current();
	if (_divertHref && vNode.__tag == 'a')
	{
		domNode.addEventListener('click', _divertHref(domNode));
	}

	// Apply only events (styles/attrs are already in the server-rendered HTML)
	var facts = vNode.__facts;
	if (facts['a__1_EVENT'])
	{
		_VirtualDom_applyEvents(domNode, eventNode, facts['a__1_EVENT']);
	}

	// Recurse into children
	var kids = vNode.__kids;
	var domKids = _VirtualDom_ownChildren(domNode);
	var isKeyed = tag === __2_KEYED_NODE;

	for (var i = 0; i < kids.length && i < domKids.length; i++)
	{
		_VirtualDom_hydrate(domKids[i], isKeyed ? kids[i].b : kids[i], eventNode);
	}

	return domNode;
}

return { init: init, text: text, nodeNS: nodeNS, node: node, keyedNodeNS: keyedNodeNS, keyedNode: keyedNode, _VirtualDom_custom: _VirtualDom_custom, map: map, lazy: lazy, lazy2: lazy2, lazy3: lazy3, lazy4: lazy4, lazy5: lazy5, lazy6: lazy6, lazy7: lazy7, lazy8: lazy8, on: on, style: style, property: property, attribute: attribute, attributeNS: attributeNS, noScript: noScript, noOnOrFormAction: noOnOrFormAction, noInnerHtmlOrFormAction: noInnerHtmlOrFormAction, noJavaScriptUri: noJavaScriptUri, noJavaScriptOrHtmlUri: noJavaScriptOrHtmlUri, noJavaScriptOrHtmlJson: noJavaScriptOrHtmlJson, mapAttribute: mapAttribute, _VirtualDom_cssScoped: _VirtualDom_cssScoped, _VirtualDom_hydrate: _VirtualDom_hydrate, _VirtualDom_divertHrefToApp_stack: _VirtualDom_divertHrefToApp_stack, _VirtualDom_divertHrefToApp_push: _VirtualDom_divertHrefToApp_push, _VirtualDom_divertHrefToApp_pop: _VirtualDom_divertHrefToApp_pop, _VirtualDom_divertHrefToApp_current: _VirtualDom_divertHrefToApp_current, _VirtualDom_eventNodes: _VirtualDom_eventNodes, _VirtualDom_doc: _VirtualDom_doc, _VirtualDom_nextMarkerId: _VirtualDom_nextMarkerId, _VirtualDom_MARKER: _VirtualDom_MARKER, _VirtualDom_JSON_SUCCEED: _VirtualDom_JSON_SUCCEED, __2_TEXT: __2_TEXT, __2_NODE: __2_NODE, __2_KEYED_NODE: __2_KEYED_NODE, __2_CUSTOM: __2_CUSTOM, __2_TAGGER: __2_TAGGER, __2_THUNK: __2_THUNK, _VirtualDom_appendChild: _VirtualDom_appendChild, _VirtualDom_toHandlerInt: _VirtualDom_toHandlerInt, _VirtualDom_isOk: _VirtualDom_isOk, _VirtualDom_custom: _VirtualDom_custom, _VirtualDom_thunk: _VirtualDom_thunk, _VirtualDom_RE_script: _VirtualDom_RE_script, _VirtualDom_RE_on_formAction: _VirtualDom_RE_on_formAction, _VirtualDom_RE_js: _VirtualDom_RE_js, _VirtualDom_RE_js_html: _VirtualDom_RE_js_html, _VirtualDom_dangerousProperty: _VirtualDom_dangerousProperty, _VirtualDom_mapHandler: _VirtualDom_mapHandler, _VirtualDom_mapEventTuple: _VirtualDom_mapEventTuple, _VirtualDom_mapEventRecord: _VirtualDom_mapEventRecord, _VirtualDom_organizeFacts: _VirtualDom_organizeFacts, _VirtualDom_addClass: _VirtualDom_addClass, _VirtualDom_render: _VirtualDom_render, _divertHref: _divertHref, _VirtualDom_applyFacts: _VirtualDom_applyFacts, _VirtualDom_applyStyles: _VirtualDom_applyStyles, _VirtualDom_applyAttrs: _VirtualDom_applyAttrs, _VirtualDom_applyAttrsNS: _VirtualDom_applyAttrsNS, _VirtualDom_applyEvents: _VirtualDom_applyEvents, _VirtualDom_passiveSupported: _VirtualDom_passiveSupported, _VirtualDom_cssRuleCache: _VirtualDom_cssRuleCache, _VirtualDom_cssSheet: _VirtualDom_cssSheet, _VirtualDom_getCssSheet: _VirtualDom_getCssSheet, _VirtualDom_hashCss: _VirtualDom_hashCss, _VirtualDom_cssScoped: _VirtualDom_cssScoped, _VirtualDom_makeCallback: _VirtualDom_makeCallback, _VirtualDom_equalEvents: _VirtualDom_equalEvents, _VirtualDom_pairwiseRefEqual: _VirtualDom_pairwiseRefEqual, _VirtualDom_diffFacts: _VirtualDom_diffFacts, _VirtualDom_virtualize: _VirtualDom_virtualize, _VirtualDom_dekey: _VirtualDom_dekey, _VirtualDom_ownChildren: _VirtualDom_ownChildren, _VirtualDom_redraw: _VirtualDom_redraw, _VirtualDom_update: _VirtualDom_update, _VirtualDom_updateKids: _VirtualDom_updateKids, _VirtualDom_updateKeyedKids: _VirtualDom_updateKeyedKids, _moveBefore: _moveBefore, _VirtualDom_hydrate: _VirtualDom_hydrate, _divertHref: _divertHref };
})();
var _VirtualDom_divertHrefToApp_stack = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_divertHrefToApp_stack;
var _VirtualDom_divertHrefToApp_push = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_divertHrefToApp_push;
var _VirtualDom_divertHrefToApp_pop = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_divertHrefToApp_pop;
var _VirtualDom_divertHrefToApp_current = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_divertHrefToApp_current;
var _VirtualDom_eventNodes = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_eventNodes;
var _VirtualDom_doc = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_doc;
var _VirtualDom_nextMarkerId = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_nextMarkerId;
var _VirtualDom_MARKER = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_MARKER;
var _VirtualDom_JSON_SUCCEED = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_JSON_SUCCEED;
var __2_TEXT = _virtual_dom_VirtualDomFFIIIFE.__2_TEXT;
var __2_NODE = _virtual_dom_VirtualDomFFIIIFE.__2_NODE;
var __2_KEYED_NODE = _virtual_dom_VirtualDomFFIIIFE.__2_KEYED_NODE;
var __2_CUSTOM = _virtual_dom_VirtualDomFFIIIFE.__2_CUSTOM;
var __2_TAGGER = _virtual_dom_VirtualDomFFIIIFE.__2_TAGGER;
var __2_THUNK = _virtual_dom_VirtualDomFFIIIFE.__2_THUNK;
var _VirtualDom_appendChild = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_appendChild;
var _VirtualDom_toHandlerInt = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_toHandlerInt;
var _VirtualDom_isOk = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_isOk;
var _VirtualDom_custom = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_custom;
var _VirtualDom_thunk = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_thunk;
var _VirtualDom_RE_script = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_RE_script;
var _VirtualDom_RE_on_formAction = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_RE_on_formAction;
var _VirtualDom_RE_js = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_RE_js;
var _VirtualDom_RE_js_html = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_RE_js_html;
var _VirtualDom_dangerousProperty = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_dangerousProperty;
var _VirtualDom_mapHandler = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_mapHandler;
var _VirtualDom_mapEventTuple = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_mapEventTuple;
var _VirtualDom_mapEventRecord = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_mapEventRecord;
var _VirtualDom_organizeFacts = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_organizeFacts;
var _VirtualDom_addClass = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_addClass;
var _VirtualDom_render = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_render;
var _divertHref = _virtual_dom_VirtualDomFFIIIFE._divertHref;
var _VirtualDom_applyFacts = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_applyFacts;
var _VirtualDom_applyStyles = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_applyStyles;
var _VirtualDom_applyAttrs = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_applyAttrs;
var _VirtualDom_applyAttrsNS = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_applyAttrsNS;
var _VirtualDom_applyEvents = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_applyEvents;
var _VirtualDom_passiveSupported = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_passiveSupported;
var _VirtualDom_cssRuleCache = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_cssRuleCache;
var _VirtualDom_cssSheet = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_cssSheet;
var _VirtualDom_getCssSheet = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_getCssSheet;
var _VirtualDom_hashCss = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_hashCss;
var _VirtualDom_cssScoped = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_cssScoped;
var _VirtualDom_makeCallback = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_makeCallback;
var _VirtualDom_equalEvents = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_equalEvents;
var _VirtualDom_pairwiseRefEqual = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_pairwiseRefEqual;
var _VirtualDom_diffFacts = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_diffFacts;
var _VirtualDom_virtualize = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_virtualize;
var _VirtualDom_dekey = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_dekey;
var _VirtualDom_ownChildren = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_ownChildren;
var _VirtualDom_redraw = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_redraw;
var _VirtualDom_update = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_update;
var _VirtualDom_updateKids = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_updateKids;
var _VirtualDom_updateKeyedKids = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_updateKeyedKids;
var _moveBefore = _virtual_dom_VirtualDomFFIIIFE._moveBefore;
var _VirtualDom_hydrate = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_hydrate;
var _divertHref = _virtual_dom_VirtualDomFFIIIFE._divertHref;
var _VirtualDom_init = _virtual_dom_VirtualDomFFIIIFE.init;
var _VirtualDom_text = _virtual_dom_VirtualDomFFIIIFE.text;
var _VirtualDom_nodeNS = _virtual_dom_VirtualDomFFIIIFE.nodeNS;
var _VirtualDom_node = _virtual_dom_VirtualDomFFIIIFE.node;
var _VirtualDom_keyedNodeNS = _virtual_dom_VirtualDomFFIIIFE.keyedNodeNS;
var _VirtualDom_keyedNode = _virtual_dom_VirtualDomFFIIIFE.keyedNode;
var _VirtualDom__VirtualDom_custom = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_custom;
var _VirtualDom_map = _virtual_dom_VirtualDomFFIIIFE.map;
var _VirtualDom_lazy = _virtual_dom_VirtualDomFFIIIFE.lazy;
var _VirtualDom_lazy2 = _virtual_dom_VirtualDomFFIIIFE.lazy2;
var _VirtualDom_lazy3 = _virtual_dom_VirtualDomFFIIIFE.lazy3;
var _VirtualDom_lazy4 = _virtual_dom_VirtualDomFFIIIFE.lazy4;
var _VirtualDom_lazy5 = _virtual_dom_VirtualDomFFIIIFE.lazy5;
var _VirtualDom_lazy6 = _virtual_dom_VirtualDomFFIIIFE.lazy6;
var _VirtualDom_lazy7 = _virtual_dom_VirtualDomFFIIIFE.lazy7;
var _VirtualDom_lazy8 = _virtual_dom_VirtualDomFFIIIFE.lazy8;
var _VirtualDom_on = _virtual_dom_VirtualDomFFIIIFE.on;
var _VirtualDom_style = _virtual_dom_VirtualDomFFIIIFE.style;
var _VirtualDom_property = _virtual_dom_VirtualDomFFIIIFE.property;
var _VirtualDom_attribute = _virtual_dom_VirtualDomFFIIIFE.attribute;
var _VirtualDom_attributeNS = _virtual_dom_VirtualDomFFIIIFE.attributeNS;
var _VirtualDom_noScript = _virtual_dom_VirtualDomFFIIIFE.noScript;
var _VirtualDom_noOnOrFormAction = _virtual_dom_VirtualDomFFIIIFE.noOnOrFormAction;
var _VirtualDom_noInnerHtmlOrFormAction = _virtual_dom_VirtualDomFFIIIFE.noInnerHtmlOrFormAction;
var _VirtualDom_noJavaScriptUri = _virtual_dom_VirtualDomFFIIIFE.noJavaScriptUri;
var _VirtualDom_noJavaScriptOrHtmlUri = _virtual_dom_VirtualDomFFIIIFE.noJavaScriptOrHtmlUri;
var _VirtualDom_noJavaScriptOrHtmlJson = _virtual_dom_VirtualDomFFIIIFE.noJavaScriptOrHtmlJson;
var _VirtualDom_mapAttribute = _virtual_dom_VirtualDomFFIIIFE.mapAttribute;
var _VirtualDom__VirtualDom_cssScoped = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_cssScoped;
var _VirtualDom__VirtualDom_hydrate = _virtual_dom_VirtualDomFFIIIFE._VirtualDom_hydrate;

// Bindings for external/virtual-dom.js
var VirtualDomFFI = VirtualDomFFI || {};
var $author$project$VirtualDomFFI$init = F4(function(_0, _1, _2, _3) { return $validate.Record([])((_virtual_dom_VirtualDomFFIIIFE.init.f||_virtual_dom_VirtualDomFFIIIFE.init)(_0, _1, _2, _3), 'VirtualDomFFI.init'); });
VirtualDomFFI.init = $author$project$VirtualDomFFI$init;
var $author$project$VirtualDomFFI$text = function(_0) { return $validate.Opaque('Node')(_virtual_dom_VirtualDomFFIIIFE.text(_0), 'VirtualDomFFI.text'); };
VirtualDomFFI.text = $author$project$VirtualDomFFI$text;
var $author$project$VirtualDomFFI$nodeNS = F4(function(_0, _1, _2, _3) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.nodeNS.f||_virtual_dom_VirtualDomFFIIIFE.nodeNS)(_0, _1, _2, _3), 'VirtualDomFFI.nodeNS'); });
VirtualDomFFI.nodeNS = $author$project$VirtualDomFFI$nodeNS;
var $author$project$VirtualDomFFI$node = F3(function(_0, _1, _2) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.node.f||_virtual_dom_VirtualDomFFIIIFE.node)(_0, _1, _2), 'VirtualDomFFI.node'); });
VirtualDomFFI.node = $author$project$VirtualDomFFI$node;
var $author$project$VirtualDomFFI$keyedNodeNS = F4(function(_0, _1, _2, _3) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.keyedNodeNS.f||_virtual_dom_VirtualDomFFIIIFE.keyedNodeNS)(_0, _1, _2, _3), 'VirtualDomFFI.keyedNodeNS'); });
VirtualDomFFI.keyedNodeNS = $author$project$VirtualDomFFI$keyedNodeNS;
var $author$project$VirtualDomFFI$keyedNode = F3(function(_0, _1, _2) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.keyedNode.f||_virtual_dom_VirtualDomFFIIIFE.keyedNode)(_0, _1, _2), 'VirtualDomFFI.keyedNode'); });
VirtualDomFFI.keyedNode = $author$project$VirtualDomFFI$keyedNode;
var $author$project$VirtualDomFFI$custom = F4(function(_0, _1, _2, _3) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE._VirtualDom_custom.f||_virtual_dom_VirtualDomFFIIIFE._VirtualDom_custom)(_0, _1, _2, _3), 'VirtualDomFFI.custom'); });
VirtualDomFFI.custom = $author$project$VirtualDomFFI$custom;
var $author$project$VirtualDomFFI$map = F2(function(_0, _1) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.map.f||_virtual_dom_VirtualDomFFIIIFE.map)(_0, _1), 'VirtualDomFFI.map'); });
VirtualDomFFI.map = $author$project$VirtualDomFFI$map;
var $author$project$VirtualDomFFI$lazy = F2(function(_0, _1) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy.f||_virtual_dom_VirtualDomFFIIIFE.lazy)(_0, _1), 'VirtualDomFFI.lazy'); });
VirtualDomFFI.lazy = $author$project$VirtualDomFFI$lazy;
var $author$project$VirtualDomFFI$lazy2 = F3(function(_0, _1, _2) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy2.f||_virtual_dom_VirtualDomFFIIIFE.lazy2)(_0, _1, _2), 'VirtualDomFFI.lazy2'); });
VirtualDomFFI.lazy2 = $author$project$VirtualDomFFI$lazy2;
var $author$project$VirtualDomFFI$lazy3 = F4(function(_0, _1, _2, _3) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy3.f||_virtual_dom_VirtualDomFFIIIFE.lazy3)(_0, _1, _2, _3), 'VirtualDomFFI.lazy3'); });
VirtualDomFFI.lazy3 = $author$project$VirtualDomFFI$lazy3;
var $author$project$VirtualDomFFI$lazy4 = F5(function(_0, _1, _2, _3, _4) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy4.f||_virtual_dom_VirtualDomFFIIIFE.lazy4)(_0, _1, _2, _3, _4), 'VirtualDomFFI.lazy4'); });
VirtualDomFFI.lazy4 = $author$project$VirtualDomFFI$lazy4;
var $author$project$VirtualDomFFI$lazy5 = F6(function(_0, _1, _2, _3, _4, _5) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy5.f||_virtual_dom_VirtualDomFFIIIFE.lazy5)(_0, _1, _2, _3, _4, _5), 'VirtualDomFFI.lazy5'); });
VirtualDomFFI.lazy5 = $author$project$VirtualDomFFI$lazy5;
var $author$project$VirtualDomFFI$lazy6 = F7(function(_0, _1, _2, _3, _4, _5, _6) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy6.f||_virtual_dom_VirtualDomFFIIIFE.lazy6)(_0, _1, _2, _3, _4, _5, _6), 'VirtualDomFFI.lazy6'); });
VirtualDomFFI.lazy6 = $author$project$VirtualDomFFI$lazy6;
var $author$project$VirtualDomFFI$lazy7 = F8(function(_0, _1, _2, _3, _4, _5, _6, _7) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy7.f||_virtual_dom_VirtualDomFFIIIFE.lazy7)(_0, _1, _2, _3, _4, _5, _6, _7), 'VirtualDomFFI.lazy7'); });
VirtualDomFFI.lazy7 = $author$project$VirtualDomFFI$lazy7;
var $author$project$VirtualDomFFI$lazy8 = F9(function(_0, _1, _2, _3, _4, _5, _6, _7, _8) { return $validate.Opaque('Node')((_virtual_dom_VirtualDomFFIIIFE.lazy8.f||_virtual_dom_VirtualDomFFIIIFE.lazy8)(_0, _1, _2, _3, _4, _5, _6, _7, _8), 'VirtualDomFFI.lazy8'); });
VirtualDomFFI.lazy8 = $author$project$VirtualDomFFI$lazy8;
var $author$project$VirtualDomFFI$on = F2(function(_0, _1) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.on.f||_virtual_dom_VirtualDomFFIIIFE.on)(_0, _1), 'VirtualDomFFI.on'); });
VirtualDomFFI.on = $author$project$VirtualDomFFI$on;
var $author$project$VirtualDomFFI$style = F2(function(_0, _1) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.style.f||_virtual_dom_VirtualDomFFIIIFE.style)(_0, _1), 'VirtualDomFFI.style'); });
VirtualDomFFI.style = $author$project$VirtualDomFFI$style;
var $author$project$VirtualDomFFI$property = F2(function(_0, _1) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.property.f||_virtual_dom_VirtualDomFFIIIFE.property)(_0, _1), 'VirtualDomFFI.property'); });
VirtualDomFFI.property = $author$project$VirtualDomFFI$property;
var $author$project$VirtualDomFFI$attribute = F2(function(_0, _1) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.attribute.f||_virtual_dom_VirtualDomFFIIIFE.attribute)(_0, _1), 'VirtualDomFFI.attribute'); });
VirtualDomFFI.attribute = $author$project$VirtualDomFFI$attribute;
var $author$project$VirtualDomFFI$attributeNS = F3(function(_0, _1, _2) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.attributeNS.f||_virtual_dom_VirtualDomFFIIIFE.attributeNS)(_0, _1, _2), 'VirtualDomFFI.attributeNS'); });
VirtualDomFFI.attributeNS = $author$project$VirtualDomFFI$attributeNS;
var $author$project$VirtualDomFFI$noScript = function(_0) { return $validate.String(_virtual_dom_VirtualDomFFIIIFE.noScript(_0), 'VirtualDomFFI.noScript'); };
VirtualDomFFI.noScript = $author$project$VirtualDomFFI$noScript;
var $author$project$VirtualDomFFI$noOnOrFormAction = function(_0) { return $validate.String(_virtual_dom_VirtualDomFFIIIFE.noOnOrFormAction(_0), 'VirtualDomFFI.noOnOrFormAction'); };
VirtualDomFFI.noOnOrFormAction = $author$project$VirtualDomFFI$noOnOrFormAction;
var $author$project$VirtualDomFFI$noInnerHtmlOrFormAction = function(_0) { return $validate.String(_virtual_dom_VirtualDomFFIIIFE.noInnerHtmlOrFormAction(_0), 'VirtualDomFFI.noInnerHtmlOrFormAction'); };
VirtualDomFFI.noInnerHtmlOrFormAction = $author$project$VirtualDomFFI$noInnerHtmlOrFormAction;
var $author$project$VirtualDomFFI$noJavaScriptUri = function(_0) { return $validate.String(_virtual_dom_VirtualDomFFIIIFE.noJavaScriptUri(_0), 'VirtualDomFFI.noJavaScriptUri'); };
VirtualDomFFI.noJavaScriptUri = $author$project$VirtualDomFFI$noJavaScriptUri;
var $author$project$VirtualDomFFI$noJavaScriptOrHtmlUri = function(_0) { return $validate.String(_virtual_dom_VirtualDomFFIIIFE.noJavaScriptOrHtmlUri(_0), 'VirtualDomFFI.noJavaScriptOrHtmlUri'); };
VirtualDomFFI.noJavaScriptOrHtmlUri = $author$project$VirtualDomFFI$noJavaScriptOrHtmlUri;
var $author$project$VirtualDomFFI$noJavaScriptOrHtmlJson = function(_0) { return $validate.Opaque('Json.Decode.Value')(_virtual_dom_VirtualDomFFIIIFE.noJavaScriptOrHtmlJson(_0), 'VirtualDomFFI.noJavaScriptOrHtmlJson'); };
VirtualDomFFI.noJavaScriptOrHtmlJson = $author$project$VirtualDomFFI$noJavaScriptOrHtmlJson;
var $author$project$VirtualDomFFI$mapAttribute = F2(function(_0, _1) { return $validate.Opaque('Attribute')((_virtual_dom_VirtualDomFFIIIFE.mapAttribute.f||_virtual_dom_VirtualDomFFIIIFE.mapAttribute)(_0, _1), 'VirtualDomFFI.mapAttribute'); });
VirtualDomFFI.mapAttribute = $author$project$VirtualDomFFI$mapAttribute;
var $author$project$VirtualDomFFI$cssScoped = function(_0) { return $validate.Opaque('Attribute')(_virtual_dom_VirtualDomFFIIIFE._VirtualDom_cssScoped(_0), 'VirtualDomFFI.cssScoped'); };
VirtualDomFFI.cssScoped = $author$project$VirtualDomFFI$cssScoped;
var $author$project$VirtualDomFFI$hydrate = F3(function(_0, _1, _2) { return $validate.Opaque('DomNode')((_virtual_dom_VirtualDomFFIIIFE._VirtualDom_hydrate.f||_virtual_dom_VirtualDomFFIIIFE._VirtualDom_hydrate)(_0, _1, _2), 'VirtualDomFFI.hydrate'); });
VirtualDomFFI.hydrate = $author$project$VirtualDomFFI$hydrate;


// FFI type validators (generated by canopy)
function _validate_Var_number(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_number(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_number(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Var_number(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Var_e(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_e(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Fn_Unit(v, ctx) {
  if (typeof v !== 'function') {
    throw new Error('FFI type error at ' + ctx + ': expected Function, got ' + typeof v);
  }
  return v;
}

function _validate_Var_model(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Unit(v, ctx) {
  return v;
}

function _validate_Var_h(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Maybe_Var_msg(v, ctx) {
  if (v == null) { return { $: 'Nothing' }; }
  return { $: 'Just', a: _validate_Var_msg(v, ctx) };
}

function _validate_Var_msg(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Rec_hidden_change(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  if (!Object.prototype.hasOwnProperty.call(v, 'hidden')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field hidden), got ' + typeof v);
  }
  _validate_String(v.hidden, ctx + '.hidden');
  if (!Object.prototype.hasOwnProperty.call(v, 'change')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field change), got ' + typeof v);
  }
  _validate_String(v.change, ctx + '.change');
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Task_Var_x_Int(v, ctx) {
  if (typeof v !== 'object' || v === null || typeof v.then !== 'function') {
    throw new Error('FFI type error at ' + ctx + ': expected Task (expected Promise), got ' + typeof v);
  }
  return v.then(
    function(ok) {
      try { return { $: 'Ok', a: _validate_Int(ok, ctx + '.then') }; }
      catch (e) { return { $: 'Err', a: _validate_Var_x(String(e), ctx + '.validation') }; }
    },
    function(err) {
      try { return { $: 'Err', a: _validate_Var_x(err, ctx + '.catch') }; }
      catch (e) { return { $: 'Err', a: String(e) }; }
    }
  );
}

function _validate_Var_x(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Task_Var_x_Int(v, ctx) {
  if (typeof v !== 'object' || v === null || typeof v.then !== 'function') {
    throw new Error('FFI type error at ' + ctx + ': expected Task (expected Promise), got ' + typeof v);
  }
  return v.then(
    function(ok) {
      try { return { $: 'Ok', a: _validate_Int(ok, ctx + '.then') }; }
      catch (e) { return { $: 'Err', a: _validate_Var_x(String(e), ctx + '.validation') }; }
    },
    function(err) {
      try { return { $: 'Err', a: _validate_Var_x(err, ctx + '.catch') }; }
      catch (e) { return { $: 'Err', a: String(e) }; }
    }
  );
}

function _validate_Var_x(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Rec_scene(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  if (!Object.prototype.hasOwnProperty.call(v, 'scene')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field scene), got ' + typeof v);
  }
  _validate_Rec_width_height(v.scene, ctx + '.scene');
  return v;
}

function _validate_Rec_width_height(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  if (!Object.prototype.hasOwnProperty.call(v, 'width')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field width), got ' + typeof v);
  }
  _validate_Float(v.width, ctx + '.width');
  if (!Object.prototype.hasOwnProperty.call(v, 'height')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field height), got ' + typeof v);
  }
  _validate_Float(v.height, ctx + '.height');
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Rec_width_height(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  if (!Object.prototype.hasOwnProperty.call(v, 'width')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field width), got ' + typeof v);
  }
  _validate_Float(v.width, ctx + '.width');
  if (!Object.prototype.hasOwnProperty.call(v, 'height')) {
    throw new Error('FFI type error at ' + ctx + ': expected Record (missing field height), got ' + typeof v);
  }
  _validate_Float(v.height, ctx + '.height');
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Window(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Window, got ' + typeof v);
  }
  return v;
}

function _validate_Unit(v, ctx) {
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Tuple_Opaque_JsArray_List_Var_a(v, ctx) {
  if (!Array.isArray(v) || v.length !== 2) {
    throw new Error('FFI type error at ' + ctx + ': expected Tuple2, got ' + typeof v);
  }
  return [_validate_Opaque_JsArray(v[0], ctx + '[0]'), _validate_List_Var_a(v[1], ctx + '[1]')];
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_a(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_a(el, ctx + '[' + i + ']'); });
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsArray(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected JsArray, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Decoder(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Decoder, got ' + typeof v);
  }
  return v;
}

function _validate_Result_Opaque_Error_Var_a(v, ctx) {
  if (typeof v !== 'object' || v === null || !Object.prototype.hasOwnProperty.call(v, '$')) {
    throw new Error('FFI type error at ' + ctx + ': expected Result, got ' + typeof v);
  }
  if (v.$ === 'Ok') {
    return { $: 'Ok', a: _validate_Var_a(v.a, ctx + '.Ok') };
  } else if (v.$ === 'Err') {
    return { $: 'Err', a: _validate_Opaque_Error(v.a, ctx + '.Err') };
  }
  throw new Error('FFI type error at ' + ctx + ': expected Result (invalid $), got ' + typeof v);
}

function _validate_Opaque_Error(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Error, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Result_Opaque_Error_Var_a(v, ctx) {
  if (typeof v !== 'object' || v === null || !Object.prototype.hasOwnProperty.call(v, '$')) {
    throw new Error('FFI type error at ' + ctx + ': expected Result, got ' + typeof v);
  }
  if (v.$ === 'Ok') {
    return { $: 'Ok', a: _validate_Var_a(v.a, ctx + '.Ok') };
  } else if (v.$ === 'Err') {
    return { $: 'Err', a: _validate_Opaque_Error(v.a, ctx + '.Err') };
  }
  throw new Error('FFI type error at ' + ctx + ': expected Result (invalid $), got ' + typeof v);
}

function _validate_Opaque_Error(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Error, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Value(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_a(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_a(el, ctx + '[' + i + ']'); });
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Rec_(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Value(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_a(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_a(el, ctx + '[' + i + ']'); });
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_result(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_result(el, ctx + '[' + i + ']'); });
}

function _validate_Var_result(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_result(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_result(el, ctx + '[' + i + ']'); });
}

function _validate_Var_result(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_result(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_result(el, ctx + '[' + i + ']'); });
}

function _validate_Var_result(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_result(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_result(el, ctx + '[' + i + ']'); });
}

function _validate_Var_result(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_a(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_a(el, ctx + '[' + i + ']'); });
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_Var_a(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Var_a(el, ctx + '[' + i + ']'); });
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_d(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_d(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Program(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Program, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_a(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_d(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_d(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Maybe_Tuple_Opaque_Char_String(v, ctx) {
  if (v == null) { return { $: 'Nothing' }; }
  return { $: 'Just', a: _validate_Tuple_Opaque_Char_String(v, ctx) };
}

function _validate_Tuple_Opaque_Char_String(v, ctx) {
  if (!Array.isArray(v) || v.length !== 2) {
    throw new Error('FFI type error at ' + ctx + ': expected Tuple2, got ' + typeof v);
  }
  return [_validate_Opaque_Char(v[0], ctx + '[0]'), _validate_String(v[1], ctx + '[1]')];
}

function _validate_Opaque_Char(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Char, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_List_String(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_String(el, ctx + '[' + i + ']'); });
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_List_String(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_String(el, ctx + '[' + i + ']'); });
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_List_String(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_String(el, ctx + '[' + i + ']'); });
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_List_Int(v, ctx) {
  if (!Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected List, got ' + typeof v);
  }
  return v.map(function(el, i) { return _validate_Int(el, ctx + '[' + i + ']'); });
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Maybe_Int(v, ctx) {
  if (v == null) { return { $: 'Nothing' }; }
  return { $: 'Just', a: _validate_Int(v, ctx) };
}

function _validate_Int(v, ctx) {
  if (!Number.isInteger(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Int, got ' + typeof v);
  }
  return v;
}

function _validate_Maybe_Float(v, ctx) {
  if (v == null) { return { $: 'Nothing' }; }
  return { $: 'Just', a: _validate_Float(v, ctx) };
}

function _validate_Float(v, ctx) {
  if (typeof v !== 'number') {
    throw new Error('FFI type error at ' + ctx + ': expected Float, got ' + typeof v);
  }
  if (!Number.isFinite(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected finite Float, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_c(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Var_b(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Maybe_String(v, ctx) {
  if (v == null) { return { $: 'Nothing' }; }
  return { $: 'Just', a: _validate_String(v, ctx) };
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Bool(v, ctx) {
  if (typeof v !== 'boolean') {
    throw new Error('FFI type error at ' + ctx + ': expected Bool, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Order(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Order, got ' + typeof v);
  }
  return v;
}

function _validate_Var_appendable(v, ctx) {
  if (typeof v === 'undefined') {
    throw new Error('FFI type error at ' + ctx + ': expected non-undefined value, got ' + typeof v);
  }
  return v;
}

function _validate_Rec_(v, ctx) {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) {
    throw new Error('FFI type error at ' + ctx + ': expected Record, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Node(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Node, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_String(v, ctx) {
  if (typeof v !== 'string') {
    throw new Error('FFI type error at ' + ctx + ': expected String, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_JsonDecodeValue(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Json.Decode.Value, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_Attribute(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected Attribute, got ' + typeof v);
  }
  return v;
}

function _validate_Opaque_DomNode(v, ctx) {
  if (v == null) {
    throw new Error('FFI type error at ' + ctx + ': expected DomNode, got ' + typeof v);
  }
  return v;
}

 console.warn('Compiled in DEV mode. Follow the advice at https://canopy-lang.org/0.19.1/optimize for better performance and smaller assets.');
var $canopy$core$Task$succeed = SchedulerFFI.succeed;
var $canopy$core$Task$init = $canopy$core$Task$succeed( _Utils_Tuple0);
var $canopy$core$Task$discardValue = function(_v0){ return ( _Utils_Tuple0);};
var $canopy$core$List$foldl = F3( function(func,acc,list){foldl: while (true ){if (! list.b ) return ( acc); else{var x = list.a;var xs = list.b;var $temp$list = xs, $temp$acc = A2( func, x, acc), $temp$func = func
;func = $temp$func;acc = $temp$acc;list = $temp$list; continue foldl;};}});
var $canopy$core$Basics$gt = UtilsFFI.gt;
var $canopy$core$List$cons = ListFFI.cons;
var $canopy$core$List$reverse = function(list){ return ( A3( $canopy$core$List$foldl, $canopy$core$List$cons, _List_Nil, list));};
var $canopy$core$List$foldrHelper = F4( function(fn,acc,ctr,ls){if (! ls.b ) return ( acc); else{var a = ls.a;var r1 = ls.b;if (! r1.b ) return ( A2( fn, a, acc)); else{var b = r1.a;var r2 = r1.b;if (! r2.b ) return ( A2( fn, a, A2( fn, b, acc))); else{var c = r2.a;var r3 = r2.b;if (! r3.b ) return ( A2( fn, a, A2( fn, b, A2( fn, c, acc)))); else{var d = r3.a;var r4 = r3.b;var res =( ctr >500)? A3( $canopy$core$List$foldl, fn, acc, $canopy$core$List$reverse( r4)): A4( $canopy$core$List$foldrHelper, fn, acc, ctr +1, r4); return ( A2( fn, a, A2( fn, b, A2( fn, c, A2( fn, d, res)))));}}}}});
var $canopy$core$List$foldr = F3( function(fn,acc,ls){ return ( A4( $canopy$core$List$foldrHelper, fn, acc,0, ls));});
var $canopy$core$List$mapHelper = F3( function(f,x,acc){ return ( A2( $canopy$core$List$cons, f( x), acc));});
var $canopy$core$List$map = F2( function(f,xs){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$mapHelper( f), _List_Nil, xs));});
var $canopy$core$Task$andThen = SchedulerFFI.andThen;
var $canopy$core$Basics$apR = F2( function(x,f){ return ( f( x));});
var $canopy$core$Task$mapApply = F2( function(func,a){ return ( $canopy$core$Task$succeed( func( a)));});
var $canopy$core$Task$map = F2( function(func,taskA){ return ( A2( $canopy$core$Task$andThen, $canopy$core$Task$mapApply( func), taskA));});
var $canopy$core$Task$map2Final = F3( function(func,a,b){ return ( $canopy$core$Task$succeed( A2( func, a, b)));});
var $canopy$core$Task$map2Step = F3( function(func,taskB,a){ return ( A2( $canopy$core$Task$andThen, A2( $canopy$core$Task$map2Final, func, a), taskB));});
var $canopy$core$Task$map2 = F3( function(func,taskA,taskB){ return ( A2( $canopy$core$Task$andThen, A2( $canopy$core$Task$map2Step, func, taskB), taskA));});
var $canopy$core$Task$sequence = function(tasks){ return ( A3( $canopy$core$List$foldr, $canopy$core$Task$map2( $canopy$core$List$cons), $canopy$core$Task$succeed( _List_Nil), tasks));};
var $canopy$core$Platform$sendToApp = PlatformFFI.sendToApp;
var $canopy$core$Task$spawnCmd = F2( function(router,_v0){var task = _v0.a; return ( SchedulerFFI.spawn( A2( $canopy$core$Task$andThen, $canopy$core$Platform$sendToApp( router), task)));});
var $canopy$core$Task$onEffects = F3( function(router,commands,state){ return ( A2( $canopy$core$Task$map, $canopy$core$Task$discardValue, $canopy$core$Task$sequence( A2( $canopy$core$List$map, $canopy$core$Task$spawnCmd( router), commands))));});
var $canopy$core$Task$onSelfMsg = F3( function(_v0,_v1,_v2){ return ( $canopy$core$Task$succeed( _Utils_Tuple0));});
var $canopy$core$Basics$identity = function(x){ return ( x);};
var $canopy$core$Task$Perform = function(a){ return ({$ :'Perform',a : a});};
var $canopy$core$Task$cmdMap = F2( function(tagger,_v0){var task = _v0.a; return ( $canopy$core$Task$Perform( A2( $canopy$core$Task$map, tagger, task)));});
 _Platform_effectManagers['Task'] = _Platform_createManager( $canopy$core$Task$init, $canopy$core$Task$onEffects, $canopy$core$Task$onSelfMsg, $canopy$core$Task$cmdMap)
var $canopy$core$Task$command = _Platform_leaf('Task');
var $canopy$time$Time$State = F2( function(taggers,processes){ return ({processes : processes,taggers : taggers});});
var $canopy$core$Dict$RBEmpty_elm_builtin ={$ :'RBEmpty_elm_builtin'};
var $canopy$core$Dict$empty = $canopy$core$Dict$RBEmpty_elm_builtin;
var $canopy$time$Time$init = $canopy$core$Task$succeed( A2( $canopy$time$Time$State, $canopy$core$Dict$empty, $canopy$core$Dict$empty));
var $canopy$core$Maybe$Just = function(a){ return ({$ :'Just',a : a});};
var $canopy$core$Maybe$Nothing ={$ :'Nothing'};
var $canopy$core$Basics$compare = UtilsFFI.compare;
var $canopy$core$Dict$get = F2( function(targetKey,dict){get: while (true ){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( $canopy$core$Maybe$Nothing); else{var key = dict.b;var value = dict.c;var left = dict.d;var right = dict.e;var _v1 = A2( $canopy$core$Basics$compare, targetKey, key); switch( _v1.$){ case 'LT' :var $temp$dict = left, $temp$targetKey = targetKey
;targetKey = $temp$targetKey;dict = $temp$dict; continue get; case 'EQ' : return ( $canopy$core$Maybe$Just( value)); default :var $temp$dict = right, $temp$targetKey = targetKey
;targetKey = $temp$targetKey;dict = $temp$dict; continue get;}};}});
var $canopy$core$Dict$Black ={$ :'Black'};
var $canopy$core$Dict$RBNode_elm_builtin = F5( function(a,b,c,d,e){ return ({$ :'RBNode_elm_builtin',a : a,b : b,c : c,d : d,e : e});});
var $canopy$core$Dict$Red ={$ :'Red'};
var $canopy$core$Dict$balance = F5( function(color,key,value,left,right){if ( right.$ ==='RBNode_elm_builtin' && right.a.$ ==='Red' ){var _v1 = right.a;var rK = right.b;var rV = right.c;var rLeft = right.d;var rRight = right.e;if ( left.$ ==='RBNode_elm_builtin' && left.a.$ ==='Red' ){var _v3 = left.a;var lK = left.b;var lV = left.c;var lLeft = left.d;var lRight = left.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, key, value, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, lK, lV, lLeft, lRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, rK, rV, rLeft, rRight)));} else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, rK, rV, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, key, value, left, rLeft), rRight));} else if ( left.$ ==='RBNode_elm_builtin' && left.a.$ ==='Red' && left.d.$ ==='RBNode_elm_builtin' && left.d.a.$ ==='Red' ){var _v5 = left.a;var lK = left.b;var lV = left.c;var _v6 = left.d;var _v7 = _v6.a;var llK = _v6.b;var llV = _v6.c;var llLeft = _v6.d;var llRight = _v6.e;var lRight = left.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, llK, llV, llLeft, llRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, key, value, lRight, right)));} else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, value, left, right));});
var $canopy$core$Dict$insertHelp = F3( function(key,value,dict){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, key, value, $canopy$core$Dict$RBEmpty_elm_builtin, $canopy$core$Dict$RBEmpty_elm_builtin)); else{var nColor = dict.a;var nKey = dict.b;var nValue = dict.c;var nLeft = dict.d;var nRight = dict.e;var _v1 = A2( $canopy$core$Basics$compare, key, nKey); switch( _v1.$){ case 'LT' : return ( A5( $canopy$core$Dict$balance, nColor, nKey, nValue, A3( $canopy$core$Dict$insertHelp, key, value, nLeft), nRight)); case 'EQ' : return ( A5( $canopy$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight)); default : return ( A5( $canopy$core$Dict$balance, nColor, nKey, nValue, nLeft, A3( $canopy$core$Dict$insertHelp, key, value, nRight)));}}});
var $canopy$core$Dict$insert = F3( function(key,value,dict){var _v0 = A3( $canopy$core$Dict$insertHelp, key, value, dict);if ( _v0.$ ==='RBNode_elm_builtin' && _v0.a.$ ==='Red' ){var _v1 = _v0.a;var k = _v0.b;var v = _v0.c;var l = _v0.d;var r = _v0.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, l, r));} else{var x = _v0; return ( x);}});
var $canopy$time$Time$addMySub = F2( function(_v0,state){var interval = _v0.a;var tagger = _v0.b;var _v1 = A2( $canopy$core$Dict$get, interval, state);if ( _v1.$ ==='Nothing' ) return ( A3( $canopy$core$Dict$insert, interval, _List_fromArray([ tagger]), state)); else{var taggers = _v1.a; return ( A3( $canopy$core$Dict$insert, interval, A2( $canopy$core$List$cons, tagger, taggers), state));}});
var $canopy$time$Time$continueKills = F2( function(kills,_v0){ return ( kills);});
var $canopy$core$Process$kill = SchedulerFFI.kill;
var $canopy$core$Dict$foldl = F3( function(func,acc,dict){foldl: while (true ){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( acc); else{var key = dict.b;var value = dict.c;var left = dict.d;var right = dict.e;var $temp$dict = right, $temp$acc = A3( func, key, value, A3( $canopy$core$Dict$foldl, func, acc, left)), $temp$func = func
;func = $temp$func;acc = $temp$acc;dict = $temp$dict; continue foldl;};}});
var $canopy$core$Dict$mergeLeftovers = F3( function(leftStep,_v0,result){var k = _v0.a;var v = _v0.b; return ( A3( leftStep, k, v, result));});
var $canopy$core$Basics$lt = UtilsFFI.lt;
var $canopy$core$Dict$mergeStepState = F6( function(leftStep,bothStep,rightStep,rKey,rValue,_v0){mergeStepState: while (true ){var list = _v0.a;var result = _v0.b;if (! list.b ) return ( _Utils_Tuple2( list, A3( rightStep, rKey, rValue, result))); else{var _v2 = list.a;var lKey = _v2.a;var lValue = _v2.b;var rest = list.b;if ( _Utils_cmp( lKey, rKey) <0 ){var $temp$_v0 = _Utils_Tuple2( rest, A3( leftStep, lKey, lValue, result)), $temp$rValue = rValue, $temp$rKey = rKey, $temp$rightStep = rightStep, $temp$bothStep = bothStep, $temp$leftStep = leftStep
;leftStep = $temp$leftStep;bothStep = $temp$bothStep;rightStep = $temp$rightStep;rKey = $temp$rKey;rValue = $temp$rValue;_v0 = $temp$_v0; continue mergeStepState;} else{if ( _Utils_cmp( lKey, rKey) >0 ){ return ( _Utils_Tuple2( list, A3( rightStep, rKey, rValue, result)));} else{ return ( _Utils_Tuple2( rest, A4( bothStep, lKey, lValue, rValue, result)));}}}}});
var $canopy$core$Dict$foldr = F3( function(func,acc,t){foldr: while (true ){if ( t.$ ==='RBEmpty_elm_builtin' ) return ( acc); else{var key = t.b;var value = t.c;var left = t.d;var right = t.e;var $temp$t = left, $temp$acc = A3( func, key, value, A3( $canopy$core$Dict$foldr, func, acc, right)), $temp$func = func
;func = $temp$func;acc = $temp$acc;t = $temp$t; continue foldr;};}});
var $canopy$core$Dict$toListHelper = F3( function(key,value,list){ return ( A2( $canopy$core$List$cons, _Utils_Tuple2( key, value), list));});
var $canopy$core$Dict$toList = function(dict){ return ( A3( $canopy$core$Dict$foldr, $canopy$core$Dict$toListHelper, _List_Nil, dict));};
var $canopy$core$Dict$merge = F6( function(leftStep,bothStep,rightStep,leftDict,rightDict,initialResult){var _v0 = A3( $canopy$core$Dict$foldl, A3( $canopy$core$Dict$mergeStepState, leftStep, bothStep, rightStep), _Utils_Tuple2( $canopy$core$Dict$toList( leftDict), initialResult), rightDict);var leftovers = _v0.a;var intermediateResult = _v0.b; return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$mergeLeftovers( leftStep), intermediateResult, leftovers));});
var $canopy$core$Platform$sendToSelf = PlatformFFI.sendToSelf;
var $canopy$time$Time$setInterval = TimeFFI.setInterval;
var $canopy$core$Process$spawn = SchedulerFFI.spawn;
var $canopy$time$Time$spawnHelp = F3( function(router,intervals,processes){if (! intervals.b ) return ( $canopy$core$Task$succeed( processes)); else{var interval = intervals.a;var rest = intervals.b;var spawnTimer = $canopy$core$Process$spawn( A2( $canopy$time$Time$setInterval, interval, A2( $canopy$core$Platform$sendToSelf, router, interval)));var spawnRest = function(id){ return ( A3( $canopy$time$Time$spawnHelp, router, rest, A3( $canopy$core$Dict$insert, interval, id, processes)));}; return ( A2( $canopy$core$Task$andThen, spawnRest, spawnTimer));}});
var $canopy$time$Time$startSpawning = F4( function(router,spawnList,existingDict,_v0){ return ( A3( $canopy$time$Time$spawnHelp, router, spawnList, existingDict));});
var $canopy$time$Time$succeedWithTaggers = F2( function(taggers,processes){ return ( $canopy$core$Task$succeed( A2( $canopy$time$Time$State, taggers, processes)));});
var $canopy$time$Time$onEffects = F3( function(router,subs,_v0){var processes = _v0.processes;var rightStep = F3( function(_v4,id,_v5){var spawns = _v5.a;var existing = _v5.b;var kills = _v5.c; return ( _Utils_Tuple3( spawns, existing, A2( $canopy$core$Task$andThen, $canopy$time$Time$continueKills( kills), $canopy$core$Process$kill( id))));});var newTaggers = A3( $canopy$core$List$foldl, $canopy$time$Time$addMySub, $canopy$core$Dict$empty, subs);var leftStep = F3( function(interval,taggers,_v3){var spawns = _v3.a;var existing = _v3.b;var kills = _v3.c; return ( _Utils_Tuple3( A2( $canopy$core$List$cons, interval, spawns), existing, kills));});var bothStep = F4( function(interval,taggers,id,_v2){var spawns = _v2.a;var existing = _v2.b;var kills = _v2.c; return ( _Utils_Tuple3( spawns, A3( $canopy$core$Dict$insert, interval, id, existing), kills));});var _v1 = A6( $canopy$core$Dict$merge, leftStep, bothStep, rightStep, newTaggers, processes, _Utils_Tuple3( _List_Nil, $canopy$core$Dict$empty, $canopy$core$Task$succeed( _Utils_Tuple0)));var spawnList = _v1.a;var existingDict = _v1.b;var killTask = _v1.c; return ( A2( $canopy$core$Task$andThen, $canopy$time$Time$succeedWithTaggers( newTaggers), A2( $canopy$core$Task$andThen, A3( $canopy$time$Time$startSpawning, router, spawnList, existingDict), killTask)));});
var $canopy$time$Time$Posix = function(a){ return ({$ :'Posix',a : a});};
var $canopy$time$Time$millisToPosix = $canopy$time$Time$Posix;
var $canopy$time$Time$now = TimeFFI.now( $canopy$time$Time$millisToPosix);
var $canopy$time$Time$returnState = F2( function(state,_v0){ return ( $canopy$core$Task$succeed( state));});
var $canopy$time$Time$sendTagger = F3( function(router,time,tagger){ return ( A2( $canopy$core$Platform$sendToApp, router, tagger( time)));});
var $canopy$time$Time$onSelfMsg = F3( function(router,interval,state){var _v0 = A2( $canopy$core$Dict$get, interval, state.taggers);if ( _v0.$ ==='Nothing' ) return ( $canopy$core$Task$succeed( state)); else{var taggers = _v0.a;var tellTaggers = function(time){ return ( $canopy$core$Task$sequence( A2( $canopy$core$List$map, A2( $canopy$time$Time$sendTagger, router, time), taggers)));}; return ( A2( $canopy$core$Task$andThen, $canopy$time$Time$returnState( state), A2( $canopy$core$Task$andThen, tellTaggers, $canopy$time$Time$now)));}});
var $canopy$time$Time$Every = F2( function(a,b){ return ({$ :'Every',a : a,b : b});});
var $canopy$core$Basics$composeL = F3( function(g,f,x){ return ( g( f( x)));});
var $canopy$time$Time$subMap = F2( function(f,_v0){var interval = _v0.a;var tagger = _v0.b; return ( A2( $canopy$time$Time$Every, interval, A2( $canopy$core$Basics$composeL, f, tagger)));});
 _Platform_effectManagers['Time'] = _Platform_createManager( $canopy$time$Time$init, $canopy$time$Time$onEffects, $canopy$time$Time$onSelfMsg,0, $canopy$time$Time$subMap)
var $canopy$time$Time$subscription = _Platform_leaf('Time');
var $canopy$url$Url$Builder$Absolute ={$ :'Absolute'};
var $canopy$time$Time$Apr ={$ :'Apr'};
var $canopy$core$Array$Array_elm_builtin = F4( function(a,b,c,d){ return ({$ :'Array_elm_builtin',a : a,b : b,c : c,d : d});});
var $canopy$virtual_dom$VirtualDom$Attribute ={$ :'Attribute'};
var $canopy$time$Time$Aug ={$ :'Aug'};
var $canopy$core$Array$Builder = F3( function(tail,nodeList,nodeListSize){ return ({nodeList : nodeList,nodeListSize : nodeListSize,tail : tail});});
var $canopy$core$Char$Char ={$ :'Char'};
var $canopy$core$Platform$Cmd$Cmd ={$ :'Cmd'};
var $canopy$url$Url$Builder$CrossOrigin = function(a){ return ({$ :'CrossOrigin',a : a});};
var $canopy$virtual_dom$VirtualDom$Custom = function(a){ return ({$ :'Custom',a : a});};
var $canopy$time$Time$Dec ={$ :'Dec'};
var $canopy$json$Json$Decode$Decoder ={$ :'Decoder'};
var $canopy$browser$Browser$Document = F2( function(title,body){ return ({body : body,title : title});});
var $canopy$core$Basics$EQ ={$ :'EQ'};
var $canopy$time$Time$Era = F2( function(start,offset){ return ({offset : offset,start : start});});
var $canopy$core$Result$Err = function(a){ return ({$ :'Err',a : a});};
var $canopy$browser$Browser$External = function(a){ return ({$ :'External',a : a});};
var $canopy$json$Json$Decode$Failure = F2( function(a,b){ return ({$ :'Failure',a : a,b : b});});
var $canopy$core$Basics$False ={$ :'False'};
var $canopy$time$Time$Feb ={$ :'Feb'};
var $canopy$json$Json$Decode$Field = F2( function(a,b){ return ({$ :'Field',a : a,b : b});});
var $canopy$core$Basics$Float ={$ :'Float'};
var $canopy$time$Time$Fri ={$ :'Fri'};
var $canopy$core$Basics$GT ={$ :'GT'};
var $canopy$url$Url$Http ={$ :'Http'};
var $canopy$url$Url$Https ={$ :'Https'};
var $canopy$json$Json$Decode$Index = F2( function(a,b){ return ({$ :'Index',a : a,b : b});});
var $canopy$core$Basics$Int ={$ :'Int'};
var $canopy$browser$Browser$Internal = function(a){ return ({$ :'Internal',a : a});};
var $canopy$core$FFI$Invalid = function(a){ return ({$ :'Invalid',a : a});};
var $canopy$core$FFI$InvalidStructure = function(a){ return ({$ :'InvalidStructure',a : a});};
var $canopy$time$Time$Jan ={$ :'Jan'};
var $canopy$core$Elm$JsArray$JsArray = function(a){ return ({$ :'JsArray',a : a});};
var $canopy$time$Time$Jul ={$ :'Jul'};
var $canopy$time$Time$Jun ={$ :'Jun'};
var $canopy$core$Basics$JustOneMore = function(a){ return ({$ :'JustOneMore',a : a});};
var $canopy$browser$Browser$Navigation$Key ={$ :'Key'};
var $canopy$core$Basics$LT ={$ :'LT'};
var $canopy$core$Array$Leaf = function(a){ return ({$ :'Leaf',a : a});};
var $canopy$time$Time$Mar ={$ :'Mar'};
var $canopy$time$Time$May ={$ :'May'};
var $canopy$virtual_dom$VirtualDom$MayPreventDefault = function(a){ return ({$ :'MayPreventDefault',a : a});};
var $canopy$virtual_dom$VirtualDom$MayStopPropagation = function(a){ return ({$ :'MayStopPropagation',a : a});};
var $canopy$time$Time$Mon ={$ :'Mon'};
var $canopy$time$Time$Name = function(a){ return ({$ :'Name',a : a});};
var $canopy$virtual_dom$VirtualDom$Node ={$ :'Node'};
var $canopy$virtual_dom$VirtualDom$Normal = function(a){ return ({$ :'Normal',a : a});};
var $canopy$time$Time$Nov ={$ :'Nov'};
var $canopy$core$FFI$NullValue = function(a){ return ({$ :'NullValue',a : a});};
var $canopy$time$Time$Oct ={$ :'Oct'};
var $canopy$time$Time$Offset = function(a){ return ({$ :'Offset',a : a});};
var $canopy$core$Result$Ok = function(a){ return ({$ :'Ok',a : a});};
var $canopy$json$Json$Decode$OneOf = function(a){ return ({$ :'OneOf',a : a});};
var $canopy$core$FFI$OutOfBounds = function(a){ return ({$ :'OutOfBounds',a : a});};
var $canopy$url$Url$Parser$Parser = function(a){ return ({$ :'Parser',a : a});};
var $canopy$url$Url$Parser$Internal$Parser = function(a){ return ({$ :'Parser',a : a});};
var $canopy$core$Platform$ProcessId ={$ :'ProcessId'};
var $canopy$core$Platform$Program ={$ :'Program'};
var $canopy$url$Url$Builder$QueryParameter = F2( function(a,b){ return ({$ :'QueryParameter',a : a,b : b});});
var $canopy$url$Url$Builder$Relative ={$ :'Relative'};
var $canopy$core$Platform$Router ={$ :'Router'};
var $canopy$time$Time$Sat ={$ :'Sat'};
var $canopy$time$Time$Sep ={$ :'Sep'};
var $canopy$core$Set$Set_elm_builtin = function(a){ return ({$ :'Set_elm_builtin',a : a});};
var $canopy$url$Url$Parser$State = F5( function(visited,unvisited,params,frag,value){ return ({frag : frag,params : params,unvisited : unvisited,value : value,visited : visited});});
var $canopy$core$String$String ={$ :'String'};
var $canopy$core$Platform$Sub$Sub ={$ :'Sub'};
var $canopy$core$Array$SubTree = function(a){ return ({$ :'SubTree',a : a});};
var $canopy$time$Time$Sun ={$ :'Sun'};
var $canopy$core$Platform$Task ={$ :'Task'};
var $canopy$time$Time$Thu ={$ :'Thu'};
var $canopy$core$Basics$True ={$ :'True'};
var $canopy$time$Time$Tue ={$ :'Tue'};
var $canopy$core$FFI$TypeMismatch = function(a){ return ({$ :'TypeMismatch',a : a});};
var $canopy$core$FFI$UndefinedValue = function(a){ return ({$ :'UndefinedValue',a : a});};
var $canopy$url$Url$Url = F6( function(protocol,host,port_,path,query,fragment){ return ({fragment : fragment,host : host,path : path,port_ : port_,protocol : protocol,query : query});});
var $canopy$core$FFI$Valid = function(a){ return ({$ :'Valid',a : a});};
var $canopy$core$FFI$ValidationFailed = function(a){ return ({$ :'ValidationFailed',a : a});};
var $canopy$json$Json$Encode$Value ={$ :'Value'};
var $canopy$time$Time$Wed ={$ :'Wed'};
var $canopy$time$Time$Zone = F2( function(a,b){ return ({$ :'Zone',a : a,b : b});});
var $canopy$core$List$any = F2( function(isOkay,list){any: while (true ){if (! list.b ) return false; else{var x = list.a;var xs = list.b;if ( isOkay( x) ){ return true;} else{var $temp$list = xs, $temp$isOkay = isOkay
;isOkay = $temp$isOkay;list = $temp$list; continue any;}};}});
var $canopy$core$Elm$JsArray$appendN = JsArrayFFI.appendN;
var $canopy$core$Array$branchFactor =32;
var $canopy$core$Elm$JsArray$empty = JsArrayFFI.empty;
var $canopy$core$Basics$eq = UtilsFFI.equal;
var $canopy$core$Elm$JsArray$length = JsArrayFFI.length;
var $canopy$core$Elm$JsArray$slice = JsArrayFFI.slice;
var $canopy$core$Array$appendHelpBuilder = F2( function(tail,builder){var tailLen = $canopy$core$Elm$JsArray$length( tail);var notAppended = $canopy$core$Array$branchFactor - $canopy$core$Elm$JsArray$length( builder.tail) - tailLen;var appended = A3( $canopy$core$Elm$JsArray$appendN, $canopy$core$Array$branchFactor, builder.tail, tail); return (( notAppended <0)?{nodeList : A2( $canopy$core$List$cons, $canopy$core$Array$Leaf( appended), builder.nodeList),nodeListSize : builder.nodeListSize +1,tail : A3( $canopy$core$Elm$JsArray$slice, notAppended, tailLen, tail)}:(! notAppended)?{nodeList : A2( $canopy$core$List$cons, $canopy$core$Array$Leaf( appended), builder.nodeList),nodeListSize : builder.nodeListSize +1,tail : $canopy$core$Elm$JsArray$empty}:{nodeList : builder.nodeList,nodeListSize : builder.nodeListSize,tail : appended});});
var $canopy$core$Elm$JsArray$foldl = JsArrayFFI.foldl;
var $canopy$core$Array$appendBuilderFoldHelper = F2( function(node,builder){if ( node.$ ==='SubTree' ){var tree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$appendBuilderFoldHelper, builder, tree));} else{var leaf = node.a; return ( A2( $canopy$core$Array$appendHelpBuilder, leaf, builder));}});
var $canopy$core$Bitwise$and = BitwiseFFI.and;
var $canopy$core$Basics$apL = F2( function(f,x){ return ( f( x));});
var $canopy$core$Bitwise$shiftRightZfBy = BitwiseFFI.shiftRightZfBy;
var $canopy$core$Basics$ceiling = BasicsFFI.ceiling;
var $canopy$core$Basics$fdiv = BasicsFFI.fdiv;
var $canopy$core$Basics$logBase = F2( function(base,number){ return ( BasicsFFI.log( number) / BasicsFFI.log( base));});
var $canopy$core$Basics$toFloat = BasicsFFI.toFloat;
var $canopy$core$Array$shiftStep = $canopy$core$Basics$ceiling( A2( $canopy$core$Basics$logBase,2, $canopy$core$Array$branchFactor));
var $canopy$core$Array$bitMask =4294967295 >>>32 - $canopy$core$Array$shiftStep;
var $canopy$core$Basics$ge = UtilsFFI.ge;
var $canopy$core$Elm$JsArray$push = JsArrayFFI.push;
var $canopy$core$Elm$JsArray$singleton = JsArrayFFI.singleton;
var $canopy$core$Elm$JsArray$unsafeGet = JsArrayFFI.unsafeGet;
var $canopy$core$Elm$JsArray$unsafeSet = JsArrayFFI.unsafeSet;
var $canopy$core$Array$insertTailInTree = F4( function(shift,index,tail,tree){var pos = $canopy$core$Array$bitMask & index >>> shift;if ( _Utils_cmp( pos, $canopy$core$Elm$JsArray$length( tree)) >-1 ){if ( shift ===5 ){ return ( A2( $canopy$core$Elm$JsArray$push, $canopy$core$Array$Leaf( tail), tree));} else{var newSub = $canopy$core$Array$SubTree( A4( $canopy$core$Array$insertTailInTree, shift - $canopy$core$Array$shiftStep, index, tail, $canopy$core$Elm$JsArray$empty)); return ( A2( $canopy$core$Elm$JsArray$push, newSub, tree));}} else{var value = A2( $canopy$core$Elm$JsArray$unsafeGet, pos, tree);if ( value.$ ==='SubTree' ){var subTree = value.a;var newSub = $canopy$core$Array$SubTree( A4( $canopy$core$Array$insertTailInTree, shift - $canopy$core$Array$shiftStep, index, tail, subTree)); return ( A3( $canopy$core$Elm$JsArray$unsafeSet, pos, newSub, tree));} else{var newSub = $canopy$core$Array$SubTree( A4( $canopy$core$Array$insertTailInTree, shift - $canopy$core$Array$shiftStep, index, tail, $canopy$core$Elm$JsArray$singleton( value))); return ( A3( $canopy$core$Elm$JsArray$unsafeSet, pos, newSub, tree));}}});
var $canopy$core$Bitwise$shiftLeftBy = BitwiseFFI.shiftLeftBy;
var $canopy$core$Array$unsafeReplaceTail = F2( function(newTail,_v0){var len = _v0.a;var startShift = _v0.b;var tree = _v0.c;var tail = _v0.d;var originalTailLen = $canopy$core$Elm$JsArray$length( tail);var newTailLen = $canopy$core$Elm$JsArray$length( newTail);var newArrayLen = len +( newTailLen - originalTailLen);if ( _Utils_eq( newTailLen, $canopy$core$Array$branchFactor) ){var overflow = _Utils_cmp( newArrayLen >>> $canopy$core$Array$shiftStep,1 << startShift) >0;if ( overflow ){var newShift = startShift + $canopy$core$Array$shiftStep;var newTree = A4( $canopy$core$Array$insertTailInTree, newShift, len, newTail, $canopy$core$Elm$JsArray$singleton( $canopy$core$Array$SubTree( tree))); return ( A4( $canopy$core$Array$Array_elm_builtin, newArrayLen, newShift, newTree, $canopy$core$Elm$JsArray$empty));} else{ return ( A4( $canopy$core$Array$Array_elm_builtin, newArrayLen, startShift, A4( $canopy$core$Array$insertTailInTree, startShift, len, newTail, tree), $canopy$core$Elm$JsArray$empty));}} else{ return ( A4( $canopy$core$Array$Array_elm_builtin, newArrayLen, startShift, tree, newTail));}});
var $canopy$core$Array$appendHelpTree = F2( function(toAppend,array){var len = array.a;var tree = array.c;var tail = array.d;var itemsToAppend = $canopy$core$Elm$JsArray$length( toAppend);var notAppended = $canopy$core$Array$branchFactor - $canopy$core$Elm$JsArray$length( tail) - itemsToAppend;var appended = A3( $canopy$core$Elm$JsArray$appendN, $canopy$core$Array$branchFactor, tail, toAppend);var newArray = A2( $canopy$core$Array$unsafeReplaceTail, appended, array);if ( notAppended <0 ){var nextTail = A3( $canopy$core$Elm$JsArray$slice, notAppended, itemsToAppend, toAppend); return ( A2( $canopy$core$Array$unsafeReplaceTail, nextTail, newArray));} else{ return ( newArray);}});
var $canopy$core$Array$appendTreeFoldHelper = F2( function(node,array){if ( node.$ ==='SubTree' ){var tree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$appendTreeFoldHelper, array, tree));} else{var leaf = node.a; return ( A2( $canopy$core$Array$appendHelpTree, leaf, array));}});
var $canopy$core$Array$builderFromArrayHelper = F2( function(node,acc){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$builderFromArrayHelper, acc, subTree));} else return ( A2( $canopy$core$List$cons, node, acc));});
var $canopy$core$Basics$append = UtilsFFI.append;
var $canopy$core$Maybe$reverseList = F2( function(list,acc){reverseList: while (true ){if (! list.b ) return ( acc); else{var first = list.a;var rest = list.b;var $temp$acc = _Utils_ap( _List_fromArray([ first]), acc), $temp$list = rest
;list = $temp$list;acc = $temp$acc; continue reverseList;};}});
var $canopy$core$Maybe$combineHelp = F2( function(maybes,acc){combineHelp: while (true ){if (! maybes.b ) return ( $canopy$core$Maybe$Just( A2( $canopy$core$Maybe$reverseList, acc, _List_Nil))); else{var first = maybes.a;var rest = maybes.b;if ( first.$ ==='Just' ){var value = first.a;var $temp$acc = _Utils_ap( _List_fromArray([ value]), acc), $temp$maybes = rest
;maybes = $temp$maybes;acc = $temp$acc; continue combineHelp;} else return ( $canopy$core$Maybe$Nothing);};}});
var $canopy$core$Result$reverseListHelp = F2( function(list,acc){reverseListHelp: while (true ){if (! list.b ) return ( acc); else{var x = list.a;var rest = list.b;var $temp$acc = _Utils_ap( _List_fromArray([ x]), acc), $temp$list = rest
;list = $temp$list;acc = $temp$acc; continue reverseListHelp;};}});
var $canopy$core$Result$reverseList = function(list){ return ( A2( $canopy$core$Result$reverseListHelp, list, _List_Nil));};
var $canopy$core$Result$combineHelp = F2( function(results,acc){combineHelp: while (true ){if (! results.b ) return ( $canopy$core$Result$Ok( $canopy$core$Result$reverseList( acc))); else if ( results.a.$ ==='Ok' ){var a = results.a.a;var rest = results.b;var $temp$acc = _Utils_ap( _List_fromArray([ a]), acc), $temp$results = rest
;results = $temp$results;acc = $temp$acc; continue combineHelp;} else{var e = results.a.a; return ( $canopy$core$Result$Err( e));};}});
var $canopy$core$Result$combineMapHelp = F3( function(f,list,acc){combineMapHelp: while (true ){if (! list.b ) return ( $canopy$core$Result$Ok( $canopy$core$Result$reverseList( acc))); else{var x = list.a;var rest = list.b;var _v1 = f( x);if ( _v1.$ ==='Ok' ){var b = _v1.a;var $temp$acc = _Utils_ap( _List_fromArray([ b]), acc), $temp$list = rest, $temp$f = f
;f = $temp$f;list = $temp$list;acc = $temp$acc; continue combineMapHelp;} else{var e = _v1.a; return ( $canopy$core$Result$Err( e));}};}});
var $canopy$core$Elm$JsArray$initializeFromList = JsArrayFFI.initializeFromList;
var $canopy$core$Array$compressNodes = F2( function(nodes,acc){compressNodes: while (true ){var _v0 = A2( $canopy$core$Elm$JsArray$initializeFromList, $canopy$core$Array$branchFactor, nodes);var node = _v0.a;var remainingNodes = _v0.b;var newAcc = A2( $canopy$core$List$cons, $canopy$core$Array$SubTree( node), acc);if (! remainingNodes.b ) return ( $canopy$core$List$reverse( newAcc)); else{var $temp$acc = newAcc, $temp$nodes = remainingNodes
;nodes = $temp$nodes;acc = $temp$acc; continue compressNodes;}}});
var $canopy$core$Basics$le = UtilsFFI.le;
var $canopy$core$List$drop = F2( function(n,list){drop: while (true ){if ( n <=0 ){ return ( list);} else{if (! list.b ) return ( list); else{var x = list.a;var xs = list.b;var $temp$list = xs, $temp$n = n -1
;n = $temp$n;list = $temp$list; continue drop;}};}});
var $canopy$core$List$dropWhile = F2( function(pred,list){dropWhile: while (true ){if (! list.b ) return ( _List_Nil); else{var x = list.a;var xs = list.b;if ( pred( x) ){var $temp$list = xs, $temp$pred = pred
;pred = $temp$pred;list = $temp$list; continue dropWhile;} else{ return ( list);}};}});
var $canopy$core$String$all = StringFFI.all;
var $canopy$core$Basics$and = BasicsFFI.and;
var $canopy$json$Json$Encode$encode = JsonFFI.encode;
var $canopy$core$String$fromInt = StringFFI.fromNumber;
var $canopy$core$String$join = F2( function(sep,chunks){ return ( A2( StringFFI.join, sep, chunks));});
var $canopy$core$String$split = F2( function(sep,string){ return ( A2( StringFFI.split, sep, string));});
var $canopy$json$Json$Decode$indent = function(str){ return ( A2( $canopy$core$String$join,'\n    ', A2( $canopy$core$String$split,'\n', str)));};
var $canopy$core$List$lengthHelper = F2( function(_v0,i){ return ( i +1);});
var $canopy$core$List$length = function(xs){ return ( A3( $canopy$core$List$foldl, $canopy$core$List$lengthHelper,0, xs));};
var $canopy$core$List$map2 = ListFFI.map2;
var $canopy$core$List$rangeHelp = F3( function(lo,hi,list){rangeHelp: while (true ){if ( _Utils_cmp( lo, hi) <1 ){var $temp$list = A2( $canopy$core$List$cons, hi, list), $temp$hi = hi -1, $temp$lo = lo
;lo = $temp$lo;hi = $temp$hi;list = $temp$list; continue rangeHelp;} else{ return ( list);};}});
var $canopy$core$List$range = F2( function(lo,hi){ return ( A3( $canopy$core$List$rangeHelp, lo, hi, _List_Nil));});
var $canopy$core$List$indexedMap = F2( function(f,xs){ return ( A3( $canopy$core$List$map2, f, A2( $canopy$core$List$range,0, $canopy$core$List$length( xs) -1), xs));});
var $canopy$core$Basics$neq = UtilsFFI.notEqual;
var $canopy$core$Char$toLower = CharFFI.toLower;
var $canopy$core$Char$toUpper = CharFFI.toUpper;
var $canopy$core$Char$isLower = function(_char){ return ( _Utils_eq( _char, $canopy$core$Char$toLower( _char)) &&! _Utils_eq( _char, $canopy$core$Char$toUpper( _char)));};
var $canopy$core$Char$isUpper = function(_char){ return ( _Utils_eq( _char, $canopy$core$Char$toUpper( _char)) &&! _Utils_eq( _char, $canopy$core$Char$toLower( _char)));};
var $canopy$core$Basics$or = BasicsFFI.or;
var $canopy$core$Char$isAlpha = function(_char){ return ( $canopy$core$Char$isLower( _char) || $canopy$core$Char$isUpper( _char));};
var $canopy$core$Char$toCode = CharFFI.toCode;
var $canopy$core$Char$isDigit = function(_char){var code = $canopy$core$Char$toCode( _char); return ( code <=57 &&48 <= code);};
var $canopy$core$Char$isAlphaNum = function(_char){ return ( $canopy$core$Char$isLower( _char) ||( $canopy$core$Char$isUpper( _char) || $canopy$core$Char$isDigit( _char)));};
var $canopy$core$String$uncons = StringFFI.uncons;
var $canopy$json$Json$Decode$errorOneOf = F2( function(i,error){ return ('\n\n(' +( $canopy$core$String$fromInt( i +1) +(') ' + $canopy$json$Json$Decode$indent( $canopy$json$Json$Decode$errorToString( error)))));});
var $canopy$json$Json$Decode$errorToString = function(error){ return ( A2( $canopy$json$Json$Decode$errorToStringHelp, error, _List_Nil));};
var $canopy$json$Json$Decode$errorToStringHelp = F2( function(error,context){errorToStringHelp: while (true ){ switch( error.$){ case 'Field' :var f = error.a;var err = error.b;var isSimple = function(){var _v1 = $canopy$core$String$uncons( f);if ( _v1.$ ==='Nothing' ) return false; else{var _v2 = _v1.a;var _char = _v2.a;var rest = _v2.b; return ( $canopy$core$Char$isAlpha( _char) && A2( $canopy$core$String$all, $canopy$core$Char$isAlphaNum, rest));}}();var fieldName = isSimple?('.' + f):('[\'' +( f +'\']'));var $temp$context = A2( $canopy$core$List$cons, fieldName, context), $temp$error = err
;error = $temp$error;context = $temp$context; continue errorToStringHelp; case 'Index' :var i = error.a;var err = error.b;var indexName ='[' +( $canopy$core$String$fromInt( i) +']');var $temp$context = A2( $canopy$core$List$cons, indexName, context), $temp$error = err
;error = $temp$error;context = $temp$context; continue errorToStringHelp; case 'OneOf' :var errors = error.a;if (! errors.b ) return ('Ran into a Json.Decode.oneOf with no possibilities' + function(){if (! context.b ) return '!'; else return (' at json' + A2( $canopy$core$String$join,'', $canopy$core$List$reverse( context)));}()); else if (! errors.b.b ){var err = errors.a;var $temp$context = context, $temp$error = err
;error = $temp$error;context = $temp$context; continue errorToStringHelp;} else{var starter = function(){if (! context.b ) return 'Json.Decode.oneOf'; else return ('The Json.Decode.oneOf at json' + A2( $canopy$core$String$join,'', $canopy$core$List$reverse( context)));}();var introduction = starter +(' failed in the following ' +( $canopy$core$String$fromInt( $canopy$core$List$length( errors)) +' ways:')); return ( A2( $canopy$core$String$join,'\n\n', A2( $canopy$core$List$cons, introduction, A2( $canopy$core$List$indexedMap, $canopy$json$Json$Decode$errorOneOf, errors))));} default :var msg = error.a;var json = error.b;var introduction = function(){if (! context.b ) return 'Problem with the given value:\n\n'; else return ('Problem with the value at json' +( A2( $canopy$core$String$join,'', $canopy$core$List$reverse( context)) +':\n\n    '));}(); return ( introduction +( $canopy$json$Json$Decode$indent( A2( $canopy$json$Json$Encode$encode,4, json)) +('\n\n' + msg)));};}});
var $canopy$core$Array$fetchNewTail = F4( function(shift,end,treeEnd,tree){fetchNewTail: while (true ){var pos = $canopy$core$Array$bitMask & treeEnd >>> shift;var _v0 = A2( $canopy$core$Elm$JsArray$unsafeGet, pos, tree);if ( _v0.$ ==='SubTree' ){var sub = _v0.a;var $temp$tree = sub, $temp$treeEnd = treeEnd, $temp$end = end, $temp$shift = shift - $canopy$core$Array$shiftStep
;shift = $temp$shift;end = $temp$end;treeEnd = $temp$treeEnd;tree = $temp$tree; continue fetchNewTail;} else{var values = _v0.a; return ( A3( $canopy$core$Elm$JsArray$slice,0, $canopy$core$Array$bitMask & end, values));}}});
var $canopy$core$List$find = F2( function(pred,list){find: while (true ){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b;if ( pred( x) ){ return ( $canopy$core$Maybe$Just( x));} else{var $temp$list = xs, $temp$pred = pred
;pred = $temp$pred;list = $temp$list; continue find;}};}});
var $canopy$core$List$findIndexHelp = F3( function(i,pred,list){findIndexHelp: while (true ){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b;if ( pred( x) ){ return ( $canopy$core$Maybe$Just( i));} else{var $temp$list = xs, $temp$pred = pred, $temp$i = i +1
;i = $temp$i;pred = $temp$pred;list = $temp$list; continue findIndexHelp;}};}});
var $canopy$core$List$findIndicesHelp = F4( function(pred,i,list,acc){findIndicesHelp: while (true ){if (! list.b ) return ( acc); else{var x = list.a;var xs = list.b;if ( pred( x) ){var $temp$acc = A2( $canopy$core$List$cons, i, acc), $temp$list = xs, $temp$i = i +1, $temp$pred = pred
;pred = $temp$pred;i = $temp$i;list = $temp$list;acc = $temp$acc; continue findIndicesHelp;} else{var $temp$acc = acc, $temp$list = xs, $temp$i = i +1, $temp$pred = pred
;pred = $temp$pred;i = $temp$i;list = $temp$list;acc = $temp$acc; continue findIndicesHelp;}};}});
var $canopy$core$String$findLastSpaceHelp = F3( function(chars,idx,lastFound){findLastSpaceHelp: while (true ){if (! chars.b ) return ( lastFound); else{var c = chars.a;var rest = chars.b;if ( _Utils_eq( c, _Utils_chr(' ')) ){var $temp$lastFound = idx, $temp$idx = idx +1, $temp$chars = rest
;chars = $temp$chars;idx = $temp$idx;lastFound = $temp$lastFound; continue findLastSpaceHelp;} else{var $temp$lastFound = lastFound, $temp$idx = idx +1, $temp$chars = rest
;chars = $temp$chars;idx = $temp$idx;lastFound = $temp$lastFound; continue findLastSpaceHelp;}};}});
var $canopy$core$String$indexes = StringFFI.indexes;
var $canopy$core$String$slice = StringFFI.slice;
var $canopy$core$String$left = F2( function(n,string){ return (( n <1)?'': A3( $canopy$core$String$slice,0, n, string));});
var $canopy$url$Url$paramKey = function(pair){var _v0 = A2( $canopy$core$String$indexes,'=', pair);if (! _v0.b ) return ( pair); else{var i = _v0.a; return ( A2( $canopy$core$String$left, i, pair));}};
var $canopy$core$String$length = StringFFI.length;
var $canopy$core$String$dropLeft = F2( function(n,string){ return (( n <1)? string: A3( $canopy$core$String$slice, n, $canopy$core$String$length( string), string));});
var $canopy$url$Url$paramValue = function(pair){var _v0 = A2( $canopy$core$String$indexes,'=', pair);if (! _v0.b ) return ''; else{var i = _v0.a; return ( A2( $canopy$core$String$dropLeft, i +1, pair));}};
var $canopy$url$Url$percentDecode = UrlFFI.percentDecode;
var $canopy$url$Url$percentEncode = UrlFFI.percentEncode;
var $canopy$url$Url$findParam = F2( function(key,params){findParam: while (true ){var encodedKey = $canopy$url$Url$percentEncode( key);if (! params.b ) return ( $canopy$core$Maybe$Nothing); else{var pair = params.a;var rest = params.b;if ( _Utils_eq( $canopy$url$Url$paramKey( pair), encodedKey) ){ return ( $canopy$url$Url$percentDecode( $canopy$url$Url$paramValue( pair)));} else{var $temp$params = rest, $temp$key = key
;key = $temp$key;params = $temp$params; continue findParam;}}}});
var $canopy$core$Array$foldlHelper = F3( function(func,node,acc){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$foldlHelper( func), acc, subTree));} else{var values = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, func, acc, values));}});
var $canopy$core$Elm$JsArray$foldr = JsArrayFFI.foldr;
var $canopy$core$Array$foldrHelper = F3( function(func,node,acc){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldr, $canopy$core$Array$foldrHelper( func), acc, subTree));} else{var values = node.a; return ( A3( $canopy$core$Elm$JsArray$foldr, func, acc, values));}});
var $canopy$core$List$countHelper = F3( function(pred,x,n){ return ( pred( x)?( n +1): n);});
var $canopy$core$List$count = F2( function(pred,list){ return ( A3( $canopy$core$List$foldl, $canopy$core$List$countHelper( pred),0, list));});
var $canopy$core$List$frequenciesEq = F2( function(target,x){ return ( _Utils_eq( x, target));});
var $canopy$core$List$frequenciesHelp = F2( function(keys,list){if (! keys.b ) return ( _List_Nil); else{var k = keys.a;var ks = keys.b; return ( A2( $canopy$core$List$cons, _Utils_Tuple2( k, A2( $canopy$core$List$count, $canopy$core$List$frequenciesEq( k), list)), A2( $canopy$core$List$frequenciesHelp, ks, list)));}});
var $canopy$core$Basics$floor = BasicsFFI.floor;
var $canopy$core$Basics$max = F2( function(x,y){ return (( _Utils_cmp( x, y) >0)? x: y);});
var $canopy$core$Tuple$first = function(_v0){var x = _v0.a; return ( x);};
var $canopy$core$Array$treeFromBuilder = F2( function(nodeList,nodeListSize){treeFromBuilder: while (true ){var newNodeSize = $canopy$core$Basics$ceiling( nodeListSize / $canopy$core$Array$branchFactor);if ( newNodeSize ===1 ){ return ( A2( $canopy$core$Elm$JsArray$initializeFromList, $canopy$core$Array$branchFactor, nodeList).a);} else{var $temp$nodeListSize = newNodeSize, $temp$nodeList = A2( $canopy$core$Array$compressNodes, nodeList, _List_Nil)
;nodeList = $temp$nodeList;nodeListSize = $temp$nodeListSize; continue treeFromBuilder;}}});
var $canopy$core$Array$builderToArray = F2( function(reverseNodeList,builder){if (! builder.nodeListSize ){ return ( A4( $canopy$core$Array$Array_elm_builtin, $canopy$core$Elm$JsArray$length( builder.tail), $canopy$core$Array$shiftStep, $canopy$core$Elm$JsArray$empty, builder.tail));} else{var treeLen = builder.nodeListSize * $canopy$core$Array$branchFactor;var depth = $canopy$core$Basics$floor( A2( $canopy$core$Basics$logBase, $canopy$core$Array$branchFactor, treeLen -1));var correctNodeList = reverseNodeList? $canopy$core$List$reverse( builder.nodeList): builder.nodeList;var tree = A2( $canopy$core$Array$treeFromBuilder, correctNodeList, builder.nodeListSize); return ( A4( $canopy$core$Array$Array_elm_builtin, $canopy$core$Elm$JsArray$length( builder.tail) + treeLen, A2( $canopy$core$Basics$max,5, depth * $canopy$core$Array$shiftStep), tree, builder.tail));}});
var $canopy$core$Array$fromListHelp = F3( function(list,nodeList,nodeListSize){fromListHelp: while (true ){var _v0 = A2( $canopy$core$Elm$JsArray$initializeFromList, $canopy$core$Array$branchFactor, list);var jsArray = _v0.a;var remainingItems = _v0.b;if ( _Utils_cmp( $canopy$core$Elm$JsArray$length( jsArray), $canopy$core$Array$branchFactor) <0 ){ return ( A2( $canopy$core$Array$builderToArray,true,{nodeList : nodeList,nodeListSize : nodeListSize,tail : jsArray}));} else{var $temp$nodeListSize = nodeListSize +1, $temp$nodeList = A2( $canopy$core$List$cons, $canopy$core$Array$Leaf( jsArray), nodeList), $temp$list = remainingItems
;list = $temp$list;nodeList = $temp$nodeList;nodeListSize = $temp$nodeListSize; continue fromListHelp;}}});
var $canopy$core$List$partitionHelper = F3( function(pred,x,_v0){var trues = _v0.a;var falses = _v0.b; return ( pred( x)? _Utils_Tuple2( A2( $canopy$core$List$cons, x, trues), falses): _Utils_Tuple2( trues, A2( $canopy$core$List$cons, x, falses)));});
var $canopy$core$List$partition = F2( function(pred,list){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$partitionHelper( pred), _Utils_Tuple2( _List_Nil, _List_Nil), list));});
var $canopy$core$List$gatherWith = F2( function(pred,list){if (! list.b ) return ( _List_Nil); else{var x = list.a;var xs = list.b;var _v1 = A2( $canopy$core$List$partition, pred( x), xs);var matches = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$List$cons, _Utils_Tuple2( x, matches), A2( $canopy$core$List$gatherWith, pred, rest)));}});
var $canopy$url$Url$Parser$getFirstMatch = function(states){getFirstMatch: while (true ){if (! states.b ) return ( $canopy$core$Maybe$Nothing); else{var state = states.a;var rest = states.b;var _v1 = state.unvisited;if (! _v1.b ) return ( $canopy$core$Maybe$Just( state.value)); else if ( _v1.a ==='' &&! _v1.b.b ) return ( $canopy$core$Maybe$Just( state.value)); else{var $temp$states = rest
;states = $temp$states; continue getFirstMatch;}};}};
var $canopy$core$Array$getHelp = F3( function(shift,index,tree){getHelp: while (true ){var pos = $canopy$core$Array$bitMask & index >>> shift;var _v0 = A2( $canopy$core$Elm$JsArray$unsafeGet, pos, tree);if ( _v0.$ ==='SubTree' ){var subTree = _v0.a;var $temp$tree = subTree, $temp$index = index, $temp$shift = shift - $canopy$core$Array$shiftStep
;shift = $temp$shift;index = $temp$index;tree = $temp$tree; continue getHelp;} else{var values = _v0.a; return ( A2( $canopy$core$Elm$JsArray$unsafeGet, $canopy$core$Array$bitMask & index, values));}}});
var $canopy$core$Dict$getMin = function(dict){getMin: while (true ){if ( dict.$ ==='RBNode_elm_builtin' && dict.d.$ ==='RBNode_elm_builtin' ){var left = dict.d;var $temp$dict = left
;dict = $temp$dict; continue getMin;} else return ( dict);;}};
var $canopy$core$List$takeReverse = F3( function(n,list,kept){takeReverse: while (true ){if ( n <=0 ){ return ( kept);} else{if (! list.b ) return ( kept); else{var x = list.a;var xs = list.b;var $temp$kept = A2( $canopy$core$List$cons, x, kept), $temp$list = xs, $temp$n = n -1
;n = $temp$n;list = $temp$list;kept = $temp$kept; continue takeReverse;}};}});
var $canopy$core$List$takeTailRec = F2( function(n,list){ return ( $canopy$core$List$reverse( A3( $canopy$core$List$takeReverse, n, list, _List_Nil)));});
var $canopy$core$List$takeFast = F3( function(ctr,n,list){if ( n <=0 ){ return ( _List_Nil);} else{if (! list.b ) return ( list); else{var x = list.a;var rest = list.b;if ( n ===1 ){ return ( _List_fromArray([ x]));} else{if ( rest.b ){var y = rest.a;var rest2 = rest.b;if ( n ===2 ){ return ( _List_fromArray([ x , y]));} else{if ( rest2.b ){var z = rest2.a;var rest3 = rest2.b;if ( n ===3 ){ return ( _List_fromArray([ x , y , z]));} else{if ( rest3.b ){var w = rest3.a;var tl = rest3.b; return (( ctr >1000)? A2( $canopy$core$List$cons, x, A2( $canopy$core$List$cons, y, A2( $canopy$core$List$cons, z, A2( $canopy$core$List$cons, w, A2( $canopy$core$List$takeTailRec, n -4, tl))))): A2( $canopy$core$List$cons, x, A2( $canopy$core$List$cons, y, A2( $canopy$core$List$cons, z, A2( $canopy$core$List$cons, w, A3( $canopy$core$List$takeFast, ctr +1, n -4, tl))))));} else return ( list);}} else return ( list);}} else return ( list);}}}});
var $canopy$core$List$take = F2( function(n,list){ return ( A3( $canopy$core$List$takeFast,0, n, list));});
var $canopy$core$List$splitAt = F2( function(n,list){ return ( _Utils_Tuple2( A2( $canopy$core$List$take, n, list), A2( $canopy$core$List$drop, n, list)));});
var $canopy$core$List$greedyGroupsOfHelp = F2( function(n,list){if (! list.b ) return ( _List_Nil); else{var _v1 = A2( $canopy$core$List$splitAt, n, list);var group = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$List$cons, group, A2( $canopy$core$List$greedyGroupsOfHelp, n, rest)));}});
var $canopy$core$List$groupWhileHelp = F3( function(pred,prev,list){if (! list.b ) return ( _Utils_Tuple2( _List_fromArray([ prev]), _List_Nil)); else{var x = list.a;var xs = list.b;if ( A2( pred, prev, x) ){var _v1 = A3( $canopy$core$List$groupWhileHelp, pred, x, xs);var group = _v1.a;var rest = _v1.b; return ( _Utils_Tuple2( A2( $canopy$core$List$cons, prev, group), rest));} else{ return ( _Utils_Tuple2( _List_fromArray([ prev]), list));}}});
var $canopy$core$List$groupWhile = F2( function(pred,list){if (! list.b ) return ( _List_Nil); else{var x = list.a;var xs = list.b;var _v1 = A3( $canopy$core$List$groupWhileHelp, pred, x, xs);var group = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$List$cons, group, A2( $canopy$core$List$groupWhile, pred, rest)));}});
var $canopy$core$List$groupsOfHelp = F2( function(n,list){if ( _Utils_cmp( $canopy$core$List$length( list), n) <0 ){ return ( _List_Nil);} else{var _v0 = A2( $canopy$core$List$splitAt, n, list);var group = _v0.a;var rest = _v0.b; return ( A2( $canopy$core$List$cons, group, A2( $canopy$core$List$groupsOfHelp, n, rest)));}});
var $canopy$core$List$groupsOfWithStepHelp = F3( function(size,step_,list){if (! list.b ) return ( _List_Nil); else{var group = A2( $canopy$core$List$take, size, list); return (( _Utils_cmp( $canopy$core$List$length( group), size) <0)? _List_Nil: A2( $canopy$core$List$cons, group, A3( $canopy$core$List$groupsOfWithStepHelp, size, step_, A2( $canopy$core$List$drop, step_, list))));}});
var $canopy$core$Array$hoistTree = F3( function(oldShift,newShift,tree){hoistTree: while (true ){if ( _Utils_cmp( oldShift, newShift) <1 ||! $canopy$core$Elm$JsArray$length( tree) ){ return ( tree);} else{var _v0 = A2( $canopy$core$Elm$JsArray$unsafeGet,0, tree);if ( _v0.$ ==='SubTree' ){var sub = _v0.a;var $temp$tree = sub, $temp$newShift = newShift, $temp$oldShift = oldShift - $canopy$core$Array$shiftStep
;oldShift = $temp$oldShift;newShift = $temp$newShift;tree = $temp$tree; continue hoistTree;} else return ( tree);};}});
var $canopy$core$List$indexedFoldlHelp = F4( function(fn,i,acc,list){indexedFoldlHelp: while (true ){if (! list.b ) return ( acc); else{var x = list.a;var xs = list.b;var $temp$list = xs, $temp$acc = A3( fn, i, x, acc), $temp$i = i +1, $temp$fn = fn
;fn = $temp$fn;i = $temp$i;acc = $temp$acc;list = $temp$list; continue indexedFoldlHelp;};}});
var $canopy$core$List$indexedFoldrHelp = F4( function(fn,i,acc,list){if (! list.b ) return ( acc); else{var x = list.a;var xs = list.b; return ( A3( fn, i, x, A4( $canopy$core$List$indexedFoldrHelp, fn, i +1, acc, xs)));}});
var $canopy$core$Elm$JsArray$indexedMap = JsArrayFFI.indexedMap;
var $canopy$core$Array$indexedMapHelper = F3( function(func,node,builder){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$indexedMapHelper( func), builder, subTree));} else{var leaf = node.a;var offset = builder.nodeListSize * $canopy$core$Array$branchFactor;var mappedLeaf = $canopy$core$Array$Leaf( A3( $canopy$core$Elm$JsArray$indexedMap, func, offset, leaf)); return ({nodeList : A2( $canopy$core$List$cons, mappedLeaf, builder.nodeList),nodeListSize : builder.nodeListSize +1,tail : builder.tail});}});
var $canopy$core$Basics$idiv = BasicsFFI.idiv;
var $canopy$core$Elm$JsArray$initialize = JsArrayFFI.initialize;
var $canopy$core$Array$initializeHelp = F5( function(fn,fromIndex,len,nodeList,tail){initializeHelp: while (true ){if ( fromIndex <0 ){ return ( A2( $canopy$core$Array$builderToArray,false,{nodeList : nodeList,nodeListSize : len / $canopy$core$Array$branchFactor |0,tail : tail}));} else{var leaf = $canopy$core$Array$Leaf( A3( $canopy$core$Elm$JsArray$initialize, $canopy$core$Array$branchFactor, fromIndex, fn));var $temp$tail = tail, $temp$nodeList = A2( $canopy$core$List$cons, leaf, nodeList), $temp$len = len, $temp$fromIndex = fromIndex - $canopy$core$Array$branchFactor, $temp$fn = fn
;fn = $temp$fn;fromIndex = $temp$fromIndex;len = $temp$len;nodeList = $temp$nodeList;tail = $temp$tail; continue initializeHelp;};}});
var $canopy$core$Array$intersperseHelper = F2( function(sep,list){if (! list.b ) return ( _List_Nil); else if (! list.b.b ){var x = list.a; return ( _List_fromArray([ x]));} else{var x = list.a;var rest = list.b; return ( A2( $canopy$core$List$cons, x, A2( $canopy$core$List$cons, sep, A2( $canopy$core$Array$intersperseHelper, sep, rest))));}});
var $canopy$core$List$interweave = F2( function(xs,ys){if (! xs.b ) return ( ys); else{var x = xs.a;var xrest = xs.b; return ( A2( $canopy$core$List$cons, x, A2( $canopy$core$List$interweave, ys, xrest)));}});
var $canopy$core$List$iterateHelp = F4( function(n,fn,current,acc){iterateHelp: while (true ){if ( n <=0 ){ return ( acc);} else{var $temp$acc = A2( $canopy$core$List$cons, current, acc), $temp$current = fn( current), $temp$fn = fn, $temp$n = n -1
;n = $temp$n;fn = $temp$fn;current = $temp$current;acc = $temp$acc; continue iterateHelp;};}});
var $canopy$core$List$last = function(list){last: while (true ){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else if (! list.b.b ){var x = list.a; return ( $canopy$core$Maybe$Just( x));} else{var xs = list.b;var $temp$list = xs
;list = $temp$list; continue last;};}};
var $canopy$core$Dict$map = F2( function(func,dict){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( $canopy$core$Dict$RBEmpty_elm_builtin); else{var color = dict.a;var key = dict.b;var value = dict.c;var left = dict.d;var right = dict.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, A2( func, key, value), A2( $canopy$core$Dict$map, func, left), A2( $canopy$core$Dict$map, func, right)));}});
var $canopy$core$List$mapAccumlHelp = F4( function(fn,acc,results,list){mapAccumlHelp: while (true ){if (! list.b ) return ( _Utils_Tuple2( acc, $canopy$core$List$reverse( results))); else{var x = list.a;var xs = list.b;var _v1 = A2( fn, acc, x);var newAcc = _v1.a;var result = _v1.b;var $temp$list = xs, $temp$results = A2( $canopy$core$List$cons, result, results), $temp$acc = newAcc, $temp$fn = fn
;fn = $temp$fn;acc = $temp$acc;results = $temp$results;list = $temp$list; continue mapAccumlHelp;};}});
var $canopy$core$List$mapAccumrHelp = F4( function(fn,acc,list,results){mapAccumrHelp: while (true ){if (! list.b ) return ( _Utils_Tuple2( acc, results)); else{var x = list.a;var xs = list.b;var _v1 = A2( fn, acc, x);var newAcc = _v1.a;var result = _v1.b;var $temp$results = A2( $canopy$core$List$cons, result, results), $temp$list = xs, $temp$acc = newAcc, $temp$fn = fn
;fn = $temp$fn;acc = $temp$acc;list = $temp$list;results = $temp$results; continue mapAccumrHelp;};}});
var $canopy$core$Elm$JsArray$map = JsArrayFFI.map;
var $canopy$core$Array$mapHelper = F2( function(func,node){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( $canopy$core$Array$SubTree( A2( $canopy$core$Elm$JsArray$map, $canopy$core$Array$mapHelper( func), subTree)));} else{var values = node.a; return ( $canopy$core$Array$Leaf( A2( $canopy$core$Elm$JsArray$map, func, values)));}});
var $canopy$core$Basics$never = function(_v0){never: while (true ){var nvr = _v0.a;var $temp$_v0 = nvr
;_v0 = $temp$_v0; continue never;}};
var $canopy$core$FFI$Validator$oneOf = F3( function(validators,path,value){oneOf: while (true ){if (! validators.b ) return ( $canopy$core$Maybe$Just( $canopy$core$FFI$ValidationFailed({message :'No validator matched',path : path}))); else{var first = validators.a;var rest = validators.b;var _v1 = A2( first, path, value);if ( _v1.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var $temp$value = value, $temp$path = path, $temp$validators = rest
;validators = $temp$validators;path = $temp$path;value = $temp$value; continue oneOf;}};}});
var $canopy$core$Maybe$orList = function(maybes){orList: while (true ){if (! maybes.b ) return ( $canopy$core$Maybe$Nothing); else{var first = maybes.a;var rest = maybes.b;if ( first.$ ==='Just' ) return ( first); else{var $temp$maybes = rest
;maybes = $temp$maybes; continue orList;}};}};
var $canopy$core$Result$partitionHelp = F3( function(results,errs,oks){partitionHelp: while (true ){if (! results.b ) return ( _Utils_Tuple2( $canopy$core$Result$reverseList( errs), $canopy$core$Result$reverseList( oks))); else if ( results.a.$ ==='Ok' ){var a = results.a.a;var rest = results.b;var $temp$oks = _Utils_ap( _List_fromArray([ a]), oks), $temp$errs = errs, $temp$results = rest
;results = $temp$results;errs = $temp$errs;oks = $temp$oks; continue partitionHelp;} else{var e = results.a.a;var rest = results.b;var $temp$oks = oks, $temp$errs = _Utils_ap( _List_fromArray([ e]), errs), $temp$results = rest
;results = $temp$results;errs = $temp$errs;oks = $temp$oks; continue partitionHelp;};}});
var $canopy$core$List$append = F2( function(xs,ys){if (! ys.b ) return ( xs); else return ( A3( $canopy$core$List$foldr, $canopy$core$List$cons, ys, xs));});
var $canopy$core$List$concat = function(lists){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$append, _List_Nil, lists));};
var $canopy$core$List$concatMap = F2( function(f,list){ return ( $canopy$core$List$concat( A2( $canopy$core$List$map, f, list)));});
var $canopy$core$List$removeFirst = F2( function(target,list){if (! list.b ) return ( _List_Nil); else{var x = list.a;var xs = list.b; return ( _Utils_eq( x, target)? xs: A2( $canopy$core$List$cons, x, A2( $canopy$core$List$removeFirst, target, xs)));}});
var $canopy$core$List$permutations = function(list){if (! list.b ) return ( _List_fromArray([ _List_Nil])); else return ( A2( $canopy$core$List$concatMap, function(x){ return ( A2( $canopy$core$List$map, function(perm){ return ( A2( $canopy$core$List$cons, x, perm));}, $canopy$core$List$permutations( A2( $canopy$core$List$removeFirst, x, list))));}, list));};
var $canopy$url$Url$Parser$removeFinalEmpty = function(segments){if (! segments.b ) return ( _List_Nil); else if ( segments.a ==='' &&! segments.b.b ) return ( _List_Nil); else{var segment = segments.a;var rest = segments.b; return ( A2( $canopy$core$List$cons, segment, $canopy$url$Url$Parser$removeFinalEmpty( rest)));}};
var $canopy$core$Dict$moveRedLeft = function(dict){if ( dict.$ ==='RBNode_elm_builtin' && dict.d.$ ==='RBNode_elm_builtin' && dict.e.$ ==='RBNode_elm_builtin' )if ( dict.e.d.$ ==='RBNode_elm_builtin' && dict.e.d.a.$ ==='Red' ){var clr = dict.a;var k = dict.b;var v = dict.c;var _v1 = dict.d;var lClr = _v1.a;var lK = _v1.b;var lV = _v1.c;var lLeft = _v1.d;var lRight = _v1.e;var _v2 = dict.e;var rClr = _v2.a;var rK = _v2.b;var rV = _v2.c;var rLeft = _v2.d;var _v3 = rLeft.a;var rlK = rLeft.b;var rlV = rLeft.c;var rlL = rLeft.d;var rlR = rLeft.e;var rRight = _v2.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rlK, rlV, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, lLeft, lRight), rlL), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, rK, rV, rlR, rRight)));} else{var clr = dict.a;var k = dict.b;var v = dict.c;var _v4 = dict.d;var lClr = _v4.a;var lK = _v4.b;var lV = _v4.c;var lLeft = _v4.d;var lRight = _v4.e;var _v5 = dict.e;var rClr = _v5.a;var rK = _v5.b;var rV = _v5.c;var rLeft = _v5.d;var rRight = _v5.e;if ( clr.$ ==='Black' ) return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, lLeft, lRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rK, rV, rLeft, rRight))); else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, lLeft, lRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rK, rV, rLeft, rRight)));} else return ( dict);};
var $canopy$core$Dict$moveRedRight = function(dict){if ( dict.$ ==='RBNode_elm_builtin' && dict.d.$ ==='RBNode_elm_builtin' && dict.e.$ ==='RBNode_elm_builtin' )if ( dict.d.d.$ ==='RBNode_elm_builtin' && dict.d.d.a.$ ==='Red' ){var clr = dict.a;var k = dict.b;var v = dict.c;var _v1 = dict.d;var lClr = _v1.a;var lK = _v1.b;var lV = _v1.c;var _v2 = _v1.d;var _v3 = _v2.a;var llK = _v2.b;var llV = _v2.c;var llLeft = _v2.d;var llRight = _v2.e;var lRight = _v1.e;var _v4 = dict.e;var rClr = _v4.a;var rK = _v4.b;var rV = _v4.c;var rLeft = _v4.d;var rRight = _v4.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, llK, llV, llLeft, llRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, lRight, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rK, rV, rLeft, rRight))));} else{var clr = dict.a;var k = dict.b;var v = dict.c;var _v5 = dict.d;var lClr = _v5.a;var lK = _v5.b;var lV = _v5.c;var lLeft = _v5.d;var lRight = _v5.e;var _v6 = dict.e;var rClr = _v6.a;var rK = _v6.b;var rV = _v6.c;var rLeft = _v6.d;var rRight = _v6.e;if ( clr.$ ==='Black' ) return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, lLeft, lRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rK, rV, rLeft, rRight))); else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, lK, lV, lLeft, lRight), A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, rK, rV, rLeft, rRight)));} else return ( dict);};
var $canopy$core$Dict$removeHelpPrepEQGT = F7( function(targetKey,dict,color,key,value,left,right){if ( left.$ ==='RBNode_elm_builtin' && left.a.$ ==='Red' ){var _v1 = left.a;var lK = left.b;var lV = left.c;var lLeft = left.d;var lRight = left.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, lK, lV, lLeft, A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Red, key, value, lRight, right)));} else{_v2$2: while (true )if ( right.$ ==='RBNode_elm_builtin' && right.a.$ ==='Black' )if ( right.d.$ ==='RBNode_elm_builtin' )if ( right.d.a.$ ==='Black' ){var _v3 = right.a;var _v4 = right.d;var _v5 = _v4.a; return ( $canopy$core$Dict$moveRedRight( dict));} else break _v2$2; else{var _v6 = right.a;var _v7 = right.d; return ( $canopy$core$Dict$moveRedRight( dict));} else break _v2$2; return ( dict);}});
var $canopy$core$Dict$removeMin = function(dict){if ( dict.$ ==='RBNode_elm_builtin' && dict.d.$ ==='RBNode_elm_builtin' ){var color = dict.a;var key = dict.b;var value = dict.c;var left = dict.d;var lColor = left.a;var lLeft = left.d;var right = dict.e;if ( lColor.$ ==='Black' )if ( lLeft.$ ==='RBNode_elm_builtin' && lLeft.a.$ ==='Red' ){var _v3 = lLeft.a; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, value, $canopy$core$Dict$removeMin( left), right));} else{var _v4 = $canopy$core$Dict$moveRedLeft( dict);if ( _v4.$ ==='RBNode_elm_builtin' ){var nColor = _v4.a;var nKey = _v4.b;var nValue = _v4.c;var nLeft = _v4.d;var nRight = _v4.e; return ( A5( $canopy$core$Dict$balance, nColor, nKey, nValue, $canopy$core$Dict$removeMin( nLeft), nRight));} else return ( $canopy$core$Dict$RBEmpty_elm_builtin);} else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, value, $canopy$core$Dict$removeMin( left), right));} else return ( $canopy$core$Dict$RBEmpty_elm_builtin);};
var $canopy$core$Dict$removeHelp = F2( function(targetKey,dict){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( $canopy$core$Dict$RBEmpty_elm_builtin); else{var color = dict.a;var key = dict.b;var value = dict.c;var left = dict.d;var right = dict.e;if ( _Utils_cmp( targetKey, key) <0 ){if ( left.$ ==='RBNode_elm_builtin' && left.a.$ ==='Black' ){var _v4 = left.a;var lLeft = left.d;if ( lLeft.$ ==='RBNode_elm_builtin' && lLeft.a.$ ==='Red' ){var _v6 = lLeft.a; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, value, A2( $canopy$core$Dict$removeHelp, targetKey, left), right));} else{var _v7 = $canopy$core$Dict$moveRedLeft( dict);if ( _v7.$ ==='RBNode_elm_builtin' ){var nColor = _v7.a;var nKey = _v7.b;var nValue = _v7.c;var nLeft = _v7.d;var nRight = _v7.e; return ( A5( $canopy$core$Dict$balance, nColor, nKey, nValue, A2( $canopy$core$Dict$removeHelp, targetKey, nLeft), nRight));} else return ( $canopy$core$Dict$RBEmpty_elm_builtin);}} else return ( A5( $canopy$core$Dict$RBNode_elm_builtin, color, key, value, A2( $canopy$core$Dict$removeHelp, targetKey, left), right));} else{ return ( A2( $canopy$core$Dict$removeHelpEQGT, targetKey, A7( $canopy$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right)));}}});
var $canopy$core$Dict$removeHelpEQGT = F2( function(targetKey,dict){if ( dict.$ ==='RBNode_elm_builtin' ){var color = dict.a;var key = dict.b;var value = dict.c;var left = dict.d;var right = dict.e;if ( _Utils_eq( targetKey, key) ){var _v1 = $canopy$core$Dict$getMin( right);if ( _v1.$ ==='RBNode_elm_builtin' ){var minKey = _v1.b;var minValue = _v1.c; return ( A5( $canopy$core$Dict$balance, color, minKey, minValue, left, $canopy$core$Dict$removeMin( right)));} else return ( $canopy$core$Dict$RBEmpty_elm_builtin);} else{ return ( A5( $canopy$core$Dict$balance, color, key, value, left, A2( $canopy$core$Dict$removeHelp, targetKey, right)));}} else return ( $canopy$core$Dict$RBEmpty_elm_builtin);});
var $canopy$core$List$repeatHelp = F3( function(result,n,value){repeatHelp: while (true ){if ( n <=0 ){ return ( result);} else{var $temp$value = value, $temp$n = n -1, $temp$result = A2( $canopy$core$List$cons, value, result)
;result = $temp$result;n = $temp$n;value = $temp$value; continue repeatHelp;};}});
var $canopy$core$Bitwise$shiftRightBy = BitwiseFFI.shiftRightBy;
var $canopy$core$String$repeatHelp = F3( function(n,result,chunk){repeatHelp: while (true ){if ( n <=0 ){ return ( result);} else{var $temp$chunk = _Utils_ap( chunk, chunk), $temp$result =(( n &1) ===1)? _Utils_ap( result, chunk): result, $temp$n = n >>1
;n = $temp$n;result = $temp$result;chunk = $temp$chunk; continue repeatHelp;};}});
var $canopy$core$List$filterHelper = F3( function(isGood,x,xs){ return ( isGood( x)? A2( $canopy$core$List$cons, x, xs): xs);});
var $canopy$core$List$filter = F2( function(isGood,list){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$filterHelper( isGood), _List_Nil, list));});
var $canopy$url$Url$replaceRemainingParam = F2( function(encodedKey,params){ return ( A2( $canopy$core$List$filter, function(pair){ return (! _Utils_eq( $canopy$url$Url$paramKey( pair), encodedKey));}, params));});
var $canopy$url$Url$replaceParam = F3( function(encodedKey,encodedValue,params){var newPair = encodedKey +('=' + encodedValue);if (! params.b ) return ( _List_fromArray([ newPair])); else{var pair = params.a;var rest = params.b; return ( _Utils_eq( $canopy$url$Url$paramKey( pair), encodedKey)? A2( $canopy$core$List$cons, newPair, A2( $canopy$url$Url$replaceRemainingParam, encodedKey, rest)): A2( $canopy$core$List$cons, pair, A3( $canopy$url$Url$replaceParam, encodedKey, encodedValue, rest)));}});
var $canopy$core$List$scanlHelper = F4( function(fn,acc,list,results){scanlHelper: while (true ){if (! list.b ) return ( A2( $canopy$core$List$cons, acc, results)); else{var x = list.a;var xs = list.b;var $temp$results = A2( $canopy$core$List$cons, acc, results), $temp$list = xs, $temp$acc = A2( fn, x, acc), $temp$fn = fn
;fn = $temp$fn;acc = $temp$acc;list = $temp$list;results = $temp$results; continue scanlHelper;};}});
var $canopy$core$List$scanr = F3( function(fn,acc,list){if (! list.b ) return ( _List_fromArray([ acc])); else{var x = list.a;var xs = list.b;var rest = A3( $canopy$core$List$scanr, fn, acc, xs);if ( rest.b ){var top = rest.a; return ( A2( $canopy$core$List$cons, A2( fn, x, top), rest));} else return ( _List_fromArray([ A2( fn, x, acc)]));}});
var $canopy$core$Array$setHelp = F4( function(shift,index,value,tree){var pos = $canopy$core$Array$bitMask & index >>> shift;var _v0 = A2( $canopy$core$Elm$JsArray$unsafeGet, pos, tree);if ( _v0.$ ==='SubTree' ){var subTree = _v0.a;var newSub = A4( $canopy$core$Array$setHelp, shift - $canopy$core$Array$shiftStep, index, value, subTree); return ( A3( $canopy$core$Elm$JsArray$unsafeSet, pos, $canopy$core$Array$SubTree( newSub), tree));} else{var values = _v0.a;var newLeaf = A3( $canopy$core$Elm$JsArray$unsafeSet, $canopy$core$Array$bitMask & index, value, values); return ( A3( $canopy$core$Elm$JsArray$unsafeSet, pos, $canopy$core$Array$Leaf( newLeaf), tree));}});
var $canopy$core$Dict$sizeHelp = F2( function(n,dict){sizeHelp: while (true ){if ( dict.$ ==='RBEmpty_elm_builtin' ) return ( n); else{var left = dict.d;var right = dict.e;var $temp$dict = left, $temp$n = A2( $canopy$core$Dict$sizeHelp, n +1, right)
;n = $temp$n;dict = $temp$dict; continue sizeHelp;};}});
var $canopy$core$Array$sliceLeftHelper = F2( function(node,acc){if ( node.$ ==='SubTree' ){var subTree = node.a; return ( A3( $canopy$core$Elm$JsArray$foldr, $canopy$core$Array$sliceLeftHelper, acc, subTree));} else{var leaf = node.a; return ( A2( $canopy$core$List$cons, leaf, acc));}});
var $canopy$core$Array$sliceTree = F3( function(shift,endIdx,tree){var lastPos = $canopy$core$Array$bitMask & endIdx >>> shift;var _v0 = A2( $canopy$core$Elm$JsArray$unsafeGet, lastPos, tree);if ( _v0.$ ==='SubTree' ){var sub = _v0.a;var newSub = A3( $canopy$core$Array$sliceTree, shift - $canopy$core$Array$shiftStep, endIdx, sub); return ((! $canopy$core$Elm$JsArray$length( newSub))? A3( $canopy$core$Elm$JsArray$slice,0, lastPos, tree): A3( $canopy$core$Elm$JsArray$unsafeSet, lastPos, $canopy$core$Array$SubTree( newSub), A3( $canopy$core$Elm$JsArray$slice,0, lastPos +1, tree)));} else return ( A3( $canopy$core$Elm$JsArray$slice,0, lastPos, tree));});
var $canopy$core$List$spanHelp = F3( function(pred,front,remaining){spanHelp: while (true ){if (! remaining.b ) return ( _Utils_Tuple2( $canopy$core$List$reverse( front), _List_Nil)); else{var x = remaining.a;var xs = remaining.b;if ( pred( x) ){var $temp$remaining = xs, $temp$front = A2( $canopy$core$List$cons, x, front), $temp$pred = pred
;pred = $temp$pred;front = $temp$front;remaining = $temp$remaining; continue spanHelp;} else{ return ( _Utils_Tuple2( $canopy$core$List$reverse( front), remaining));}};}});
var $canopy$core$List$splitWhenHelp = F3( function(pred,front,remaining){splitWhenHelp: while (true ){if (! remaining.b ) return ( _Utils_Tuple2( $canopy$core$List$reverse( front), _List_Nil)); else{var x = remaining.a;var xs = remaining.b;if ( pred( x) ){ return ( _Utils_Tuple2( $canopy$core$List$reverse( front), remaining));} else{var $temp$remaining = xs, $temp$front = A2( $canopy$core$List$cons, x, front), $temp$pred = pred
;pred = $temp$pred;front = $temp$front;remaining = $temp$remaining; continue splitWhenHelp;}};}});
var $canopy$core$Basics$modBy = BasicsFFI.modBy;
var $canopy$core$List$stepHelp = F3( function(n,i,list){stepHelp: while (true ){if (! list.b ) return ( _List_Nil); else{var x = list.a;var xs = list.b;if (! A2( $canopy$core$Basics$modBy, n, i) ){ return ( A2( $canopy$core$List$cons, x, A3( $canopy$core$List$stepHelp, n, i +1, xs)));} else{var $temp$list = xs, $temp$i = i +1, $temp$n = n
;n = $temp$n;i = $temp$i;list = $temp$list; continue stepHelp;}};}});
var $canopy$core$List$stripPrefix = F2( function(prefix,list){stripPrefix: while (true ){if (! prefix.b ) return ( $canopy$core$Maybe$Just( list)); else{var p = prefix.a;var ps = prefix.b;if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b;if ( _Utils_eq( p, x) ){var $temp$list = xs, $temp$prefix = ps
;prefix = $temp$prefix;list = $temp$list; continue stripPrefix;} else{ return ( $canopy$core$Maybe$Nothing);}}};}});
var $canopy$core$String$stripTagsHelp = F3( function(inTag,acc,chars){stripTagsHelp: while (true ){if (! chars.b ) return ( acc); else{var c = chars.a;var rest = chars.b;if ( _Utils_eq( c, _Utils_chr('<')) ){var $temp$chars = rest, $temp$acc = acc, $temp$inTag =true
;inTag = $temp$inTag;acc = $temp$acc;chars = $temp$chars; continue stripTagsHelp;} else{if ( _Utils_eq( c, _Utils_chr('>')) ){var $temp$chars = rest, $temp$acc = acc, $temp$inTag =false
;inTag = $temp$inTag;acc = $temp$acc;chars = $temp$chars; continue stripTagsHelp;} else{if ( inTag ){var $temp$chars = rest, $temp$acc = acc, $temp$inTag =true
;inTag = $temp$inTag;acc = $temp$acc;chars = $temp$chars; continue stripTagsHelp;} else{var $temp$chars = rest, $temp$acc = A2( $canopy$core$List$cons, c, acc), $temp$inTag =false
;inTag = $temp$inTag;acc = $temp$acc;chars = $temp$chars; continue stripTagsHelp;}}}};}});
var $canopy$core$List$subsequences = function(list){if (! list.b ) return ( _List_fromArray([ _List_Nil])); else{var x = list.a;var xs = list.b;var rest = $canopy$core$List$subsequences( xs); return ( A2( $canopy$core$List$append, rest, A2( $canopy$core$List$map, function(s){ return ( A2( $canopy$core$List$cons, x, s));}, rest)));}};
var $canopy$core$List$tailsHelp = F2( function(list,acc){tailsHelp: while (true ){if (! list.b ) return ( A2( $canopy$core$List$cons, _List_Nil, acc)); else{var rest = list.b;var $temp$acc = A2( $canopy$core$List$cons, list, acc), $temp$list = rest
;list = $temp$list;acc = $temp$acc; continue tailsHelp;};}});
var $canopy$core$List$takeWhileHelp = F3( function(pred,acc,list){takeWhileHelp: while (true ){if (! list.b ) return ( acc); else{var x = list.a;var xs = list.b;if ( pred( x) ){var $temp$list = xs, $temp$acc = A2( $canopy$core$List$cons, x, acc), $temp$pred = pred
;pred = $temp$pred;acc = $temp$acc;list = $temp$list; continue takeWhileHelp;} else{ return ( acc);}};}});
var $canopy$time$Time$toAdjustedMinutesHelp = F3( function(defaultOffset,posixMinutes,eras){toAdjustedMinutesHelp: while (true ){if (! eras.b ) return ( posixMinutes + defaultOffset); else{var era = eras.a;var olderEras = eras.b;if ( _Utils_cmp( era.start, posixMinutes) <0 ){ return ( posixMinutes + era.offset);} else{var $temp$eras = olderEras, $temp$posixMinutes = posixMinutes, $temp$defaultOffset = defaultOffset
;defaultOffset = $temp$defaultOffset;posixMinutes = $temp$posixMinutes;eras = $temp$eras; continue toAdjustedMinutesHelp;}};}});
var $canopy$core$List$maybeCons = F3( function(f,mx,xs){var _v0 = f( mx);if ( _v0.$ ==='Just' ){var x = _v0.a; return ( A2( $canopy$core$List$cons, x, xs));} else return ( xs);});
var $canopy$core$List$filterMap = F2( function(f,xs){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$maybeCons( f), _List_Nil, xs));});
var $canopy$core$List$head = function(list){if ( list.b ){var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( x));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$List$tail = function(list){if ( list.b ){var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( xs));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$List$transpose = function(matrix){transpose: while (true ){if (! matrix.b ) return ( _List_Nil); else if (! matrix.a.b ){var xss = matrix.b;var $temp$matrix = xss
;matrix = $temp$matrix; continue transpose;} else{var _v1 = matrix.a;var x = _v1.a;var xs = _v1.b;var xss = matrix.b;var remainders = A2( $canopy$core$List$filterMap, $canopy$core$List$tail, xss);var heads = A2( $canopy$core$List$filterMap, $canopy$core$List$head, xss); return ( A2( $canopy$core$List$cons, A2( $canopy$core$List$cons, x, heads), $canopy$core$List$transpose( A2( $canopy$core$List$cons, xs, remainders))));};}};
var $canopy$core$Maybe$traverseHelp = F3( function(f,list,acc){traverseHelp: while (true ){if (! list.b ) return ( $canopy$core$Maybe$Just( A2( $canopy$core$Maybe$reverseList, acc, _List_Nil))); else{var first = list.a;var rest = list.b;var _v1 = f( first);if ( _v1.$ ==='Just' ){var value = _v1.a;var $temp$acc = _Utils_ap( _List_fromArray([ value]), acc), $temp$list = rest, $temp$f = f
;f = $temp$f;list = $temp$list;acc = $temp$acc; continue traverseHelp;} else return ( $canopy$core$Maybe$Nothing);};}});
var $canopy$core$List$unconsLastHelp = F2( function(front,remaining){unconsLastHelp: while (true ){if (! remaining.b ) return ( $canopy$core$Maybe$Nothing); else if (! remaining.b.b ){var x = remaining.a; return ( $canopy$core$Maybe$Just( _Utils_Tuple2( $canopy$core$List$reverse( front), x)));} else{var x = remaining.a;var xs = remaining.b;var $temp$remaining = xs, $temp$front = A2( $canopy$core$List$cons, x, front)
;front = $temp$front;remaining = $temp$remaining; continue unconsLastHelp;};}});
var $canopy$core$List$unfoldrHelp = F3( function(fn,seed,acc){unfoldrHelp: while (true ){var _v0 = fn( seed);if ( _v0.$ ==='Nothing' ) return ( acc); else{var _v1 = _v0.a;var value = _v1.a;var nextSeed = _v1.b;var $temp$acc = A2( $canopy$core$List$cons, value, acc), $temp$seed = nextSeed, $temp$fn = fn
;fn = $temp$fn;seed = $temp$seed;acc = $temp$acc; continue unfoldrHelp;}}});
var $canopy$core$List$memberHelper = F2( function(x,a){ return ( _Utils_eq( a, x));});
var $canopy$core$List$member = F2( function(x,xs){ return ( A2( $canopy$core$List$any, $canopy$core$List$memberHelper( x), xs));});
var $canopy$core$List$uniqueHelp = F2( function(seen,remaining){uniqueHelp: while (true ){if (! remaining.b ) return ( _List_Nil); else{var x = remaining.a;var xs = remaining.b;if ( A2( $canopy$core$List$member, x, seen) ){var $temp$remaining = xs, $temp$seen = seen
;seen = $temp$seen;remaining = $temp$remaining; continue uniqueHelp;} else{ return ( A2( $canopy$core$List$cons, x, A2( $canopy$core$List$uniqueHelp, A2( $canopy$core$List$cons, x, seen), xs)));}};}});
var $canopy$core$List$uniquePairsHelper = F2( function(x,y){ return ( _Utils_Tuple2( x, y));});
var $canopy$core$List$uniquePairs = function(list){if (! list.b ) return ( _List_Nil); else{var x = list.a;var rest = list.b; return ( A2( $canopy$core$List$append, A2( $canopy$core$List$map, $canopy$core$List$uniquePairsHelper( x), rest), $canopy$core$List$uniquePairs( rest)));}};
var $canopy$core$FFI$Validator$validateList = F4( function(validator,basePath,index,items){validateList: while (true ){if (! items.b ) return ( $canopy$core$Maybe$Nothing); else{var first = items.a;var rest = items.b;var itemPath = basePath +('[' +( $canopy$core$String$fromInt( index) +']'));var _v1 = A2( validator, itemPath, first);if ( _v1.$ ==='Just' ){var err = _v1.a; return ( $canopy$core$Maybe$Just( err));} else{var $temp$items = rest, $temp$index = index +1, $temp$basePath = basePath, $temp$validator = validator
;validator = $temp$validator;basePath = $temp$basePath;index = $temp$index;items = $temp$items; continue validateList;}};}});
var $canopy$core$Maybe$valuesHelp = F2( function(maybes,acc){valuesHelp: while (true ){if (! maybes.b ) return ( A2( $canopy$core$Maybe$reverseList, acc, _List_Nil)); else{var first = maybes.a;var rest = maybes.b;if ( first.$ ==='Just' ){var value = first.a;var $temp$acc = _Utils_ap( _List_fromArray([ value]), acc), $temp$maybes = rest
;maybes = $temp$maybes;acc = $temp$acc; continue valuesHelp;} else{var $temp$acc = acc, $temp$maybes = rest
;maybes = $temp$maybes;acc = $temp$acc; continue valuesHelp;}};}});
var $canopy$virtual_dom$VirtualDom$node = function(tag){ return ( VirtualDomFFI.node( VirtualDomFFI.noScript( tag)));};
var $canopy$html$Html$a = $canopy$virtual_dom$VirtualDom$node('a');
var $canopy$html$Html$abbr = $canopy$virtual_dom$VirtualDom$node('abbr');
var $canopy$core$Basics$negate = function(n){ return (- n);};
var $canopy$core$Basics$abs = function(n){ return (( n <0)?(- n): n);};
var $canopy$url$Url$Builder$toQueryPair = function(_v0){var key = _v0.a;var value = _v0.b; return ( key +('=' + value));};
var $canopy$url$Url$Builder$toQuery = function(parameters){if (! parameters.b ) return ''; else return ('?' + A2( $canopy$core$String$join,'&', A2( $canopy$core$List$map, $canopy$url$Url$Builder$toQueryPair, parameters)));};
var $canopy$url$Url$Builder$absolute = F2( function(pathSegments,parameters){ return ('/' +( A2( $canopy$core$String$join,'/', pathSegments) + $canopy$url$Url$Builder$toQuery( parameters)));});
var $canopy$virtual_dom$VirtualDom$attribute = F2( function(key,value){ return ( A2( VirtualDomFFI.attribute, VirtualDomFFI.noOnOrFormAction( key), VirtualDomFFI.noJavaScriptOrHtmlUri( value)));});
var $canopy$html$Html$Attributes$accept = $canopy$virtual_dom$VirtualDom$attribute('accept');
var $canopy$html$Html$Attributes$acceptCharset = $canopy$virtual_dom$VirtualDom$attribute('accept-charset');
var $canopy$core$String$cons = StringFFI.cons;
var $canopy$core$String$fromChar = function(_char){ return ( A2( $canopy$core$String$cons, _char,''));};
var $canopy$html$Html$Attributes$accesskey = function(_char){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'accesskey', $canopy$core$String$fromChar( _char)));};
var $canopy$core$Basics$acos = BasicsFFI.acos;
var $canopy$html$Html$Attributes$action = $canopy$virtual_dom$VirtualDom$attribute('action');
var $canopy$core$Basics$add = BasicsFFI.add;
var $canopy$json$Json$Encode$addFieldFromDict = F5( function(toKey,toValue,key,value,obj){ return ( A3( JsonFFI.addField, toKey( key), toValue( value), obj));});
var $canopy$json$Json$Encode$addFieldFromPair = F2( function(_v0,obj){var k = _v0.a;var v = _v0.b; return ( A3( JsonFFI.addField, k, v, obj));});
var $canopy$url$Url$Parser$addToParametersHelp = F2( function(value,maybeList){if ( maybeList.$ ==='Nothing' ) return ( $canopy$core$Maybe$Just( _List_fromArray([ value]))); else{var list = maybeList.a; return ( $canopy$core$Maybe$Just( A2( $canopy$core$List$cons, value, list)));}});
var $canopy$core$Dict$remove = F2( function(key,dict){var _v0 = A2( $canopy$core$Dict$removeHelp, key, dict);if ( _v0.$ ==='RBNode_elm_builtin' && _v0.a.$ ==='Red' ){var _v1 = _v0.a;var k = _v0.b;var v = _v0.c;var l = _v0.d;var r = _v0.e; return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, k, v, l, r));} else{var x = _v0; return ( x);}});
var $canopy$core$Dict$update = F3( function(targetKey,alter,dictionary){var _v0 = alter( A2( $canopy$core$Dict$get, targetKey, dictionary));if ( _v0.$ ==='Just' ){var value = _v0.a; return ( A3( $canopy$core$Dict$insert, targetKey, value, dictionary));} else return ( A2( $canopy$core$Dict$remove, targetKey, dictionary));});
var $canopy$url$Url$Parser$addParam = F2( function(segment,dict){var _v0 = A2( $canopy$core$String$split,'=', segment);if ( _v0.b && _v0.b.b &&! _v0.b.b.b ){var rawKey = _v0.a;var _v1 = _v0.b;var rawValue = _v1.a;var _v2 = $canopy$url$Url$percentDecode( rawKey);if ( _v2.$ ==='Nothing' ) return ( dict); else{var key = _v2.a;var _v3 = $canopy$url$Url$percentDecode( rawValue);if ( _v3.$ ==='Nothing' ) return ( dict); else{var value = _v3.a; return ( A3( $canopy$core$Dict$update, key, $canopy$url$Url$Parser$addToParametersHelp( value), dict));}}} else return ( dict);});
var $canopy$url$Url$addPort = F2( function(maybePort,starter){if ( maybePort.$ ==='Nothing' ) return ( starter); else{var port_ = maybePort.a; return ( starter +(':' + $canopy$core$String$fromInt( port_)));}});
var $canopy$url$Url$addPrefixed = F3( function(prefix,maybeSegment,starter){if ( maybeSegment.$ ==='Nothing' ) return ( starter); else{var segment = maybeSegment.a; return ( _Utils_ap( starter, _Utils_ap( prefix, segment)));}});
var $canopy$html$Html$address = $canopy$virtual_dom$VirtualDom$node('address');
var $canopy$html$Html$Attributes$align = $canopy$virtual_dom$VirtualDom$attribute('align');
var $canopy$core$Basics$not = BasicsFFI.not;
var $canopy$core$List$all = F2( function(isOkay,list){ return (! A2( $canopy$core$List$any, A2( $canopy$core$Basics$composeL, $canopy$core$Basics$not, isOkay), list));});
var $canopy$core$Set$allHelper = F4( function(pred,key,_v0,acc){ return ( acc && pred( key));});
var $canopy$core$Set$all = F2( function(pred,_v0){var dict = _v0.a; return ( A3( $canopy$core$Dict$foldl, $canopy$core$Set$allHelper( pred),true, dict));});
var $canopy$html$Html$Attributes$alt = $canopy$virtual_dom$VirtualDom$attribute('alt');
var $canopy$core$Basics$always = F2( function(a,_v0){ return ( a);});
var $canopy$html$Html$Events$alwaysPreventDefault = function(msg){ return ( _Utils_Tuple2( msg,true));};
var $canopy$html$Html$Events$alwaysStop = function(x){ return ( _Utils_Tuple2( x,true));};
var $canopy$core$List$andMapApply = F2( function(f,x){ return ( f( x));});
var $canopy$core$List$andMap = F2( function(values,fns){ return ( A3( $canopy$core$List$map2, $canopy$core$List$andMapApply, fns, values));});
var $canopy$core$Maybe$andMap = F2( function(maybeFunc,maybeValue){if ( maybeFunc.$ ==='Just' ){var func = maybeFunc.a;if ( maybeValue.$ ==='Just' ){var value = maybeValue.a; return ( $canopy$core$Maybe$Just( func( value)));} else return ( $canopy$core$Maybe$Nothing);} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$Result$andMap = F2( function(resultFunc,resultVal){if ( resultFunc.$ ==='Err' ){var x = resultFunc.a; return ( $canopy$core$Result$Err( x));} else{var f = resultFunc.a;if ( resultVal.$ ==='Err' ){var x = resultVal.a; return ( $canopy$core$Result$Err( x));} else{var a = resultVal.a; return ( $canopy$core$Result$Ok( f( a)));}}});
var $canopy$json$Json$Decode$andThen = JsonFFI.andThen;
var $canopy$core$Maybe$andThen = F2( function(callback,maybeValue){if ( maybeValue.$ ==='Just' ){var value = maybeValue.a; return ( callback( value));} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$Result$andThen = F2( function(callback,result){if ( result.$ ==='Ok' ){var value = result.a; return ( callback( value));} else{var msg = result.a; return ( $canopy$core$Result$Err( msg));}});
var $canopy$core$FFI$andThenValidated = F2( function(f,validated){if ( validated.$ ==='Valid' ){var a = validated.a; return ( f( a));} else{var err = validated.a; return ( $canopy$core$FFI$Invalid( err));}});
var $canopy$core$Set$anyHelper = F4( function(pred,key,_v0,acc){ return ( acc || pred( key));});
var $canopy$core$Set$any = F2( function(pred,_v0){var dict = _v0.a; return ( A3( $canopy$core$Dict$foldl, $canopy$core$Set$anyHelper( pred),false, dict));});
var $canopy$core$String$any = StringFFI.any;
var $canopy$core$Array$builderFromArray = function(_v0){var len = _v0.a;var tree = _v0.c;var tail = _v0.d; return ({nodeList : A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$builderFromArrayHelper, _List_Nil, tree),nodeListSize : len / $canopy$core$Array$branchFactor |0,tail : tail});};
var $canopy$core$Array$append = F2( function(a,_v0){var aTail = a.d;var bLen = _v0.a;var bTree = _v0.c;var bTail = _v0.d; return (( _Utils_cmp( bLen, $canopy$core$Array$branchFactor *4) <1)? A2( $canopy$core$Array$appendHelpTree, bTail, A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$appendTreeFoldHelper, a, bTree)): A2( $canopy$core$Array$builderToArray,true, A2( $canopy$core$Array$appendHelpBuilder, bTail, A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$appendBuilderFoldHelper, $canopy$core$Array$builderFromArray( a), bTree))));});
var $canopy$core$String$append = StringFFI.append;
var $canopy$core$String$contains = StringFFI.contains;
var $canopy$core$String$isEmpty = function(string){ return ( string ==='');};
var $canopy$core$String$toInt = StringFFI.toInt;
var $canopy$url$Url$chompBeforePath = F5( function(protocol,path,params,frag,str){if ( $canopy$core$String$isEmpty( str) || A2( $canopy$core$String$contains,'@', str) ){ return ( $canopy$core$Maybe$Nothing);} else{var _v0 = A2( $canopy$core$String$indexes,':', str);if (! _v0.b ) return ( $canopy$core$Maybe$Just( A6( $canopy$url$Url$Url, protocol, str, $canopy$core$Maybe$Nothing, path, params, frag))); else if (! _v0.b.b ){var i = _v0.a;var _v1 = $canopy$core$String$toInt( A2( $canopy$core$String$dropLeft, i +1, str));if ( _v1.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var port_ = _v1; return ( $canopy$core$Maybe$Just( A6( $canopy$url$Url$Url, protocol, A2( $canopy$core$String$left, i, str), port_, path, params, frag)));}} else return ( $canopy$core$Maybe$Nothing);}});
var $canopy$url$Url$chompBeforeQuery = F4( function(protocol,params,frag,str){if ( $canopy$core$String$isEmpty( str) ){ return ( $canopy$core$Maybe$Nothing);} else{var _v0 = A2( $canopy$core$String$indexes,'/', str);if (! _v0.b ) return ( A5( $canopy$url$Url$chompBeforePath, protocol,'/', params, frag, str)); else{var i = _v0.a; return ( A5( $canopy$url$Url$chompBeforePath, protocol, A2( $canopy$core$String$dropLeft, i, str), params, frag, A2( $canopy$core$String$left, i, str)));}}});
var $canopy$url$Url$chompBeforeFragment = F3( function(protocol,frag,str){if ( $canopy$core$String$isEmpty( str) ){ return ( $canopy$core$Maybe$Nothing);} else{var _v0 = A2( $canopy$core$String$indexes,'?', str);if (! _v0.b ) return ( A4( $canopy$url$Url$chompBeforeQuery, protocol, $canopy$core$Maybe$Nothing, frag, str)); else{var i = _v0.a; return ( A4( $canopy$url$Url$chompBeforeQuery, protocol, $canopy$core$Maybe$Just( A2( $canopy$core$String$dropLeft, i +1, str)), frag, A2( $canopy$core$String$left, i, str)));}}});
var $canopy$url$Url$chompAfterProtocol = F2( function(protocol,str){if ( $canopy$core$String$isEmpty( str) ){ return ( $canopy$core$Maybe$Nothing);} else{var _v0 = A2( $canopy$core$String$indexes,'#', str);if (! _v0.b ) return ( A3( $canopy$url$Url$chompBeforeFragment, protocol, $canopy$core$Maybe$Nothing, str)); else{var i = _v0.a; return ( A3( $canopy$url$Url$chompBeforeFragment, protocol, $canopy$core$Maybe$Just( A2( $canopy$core$String$dropLeft, i +1, str)), A2( $canopy$core$String$left, i, str)));}}});
var $canopy$core$String$startsWith = StringFFI.startsWith;
var $canopy$url$Url$fromString = function(str){ return ( A2( $canopy$core$String$startsWith,'http://', str)? A2( $canopy$url$Url$chompAfterProtocol, $canopy$url$Url$Http, A2( $canopy$core$String$dropLeft,7, str)): A2( $canopy$core$String$startsWith,'https://', str)? A2( $canopy$url$Url$chompAfterProtocol, $canopy$url$Url$Https, A2( $canopy$core$String$dropLeft,8, str)): $canopy$core$Maybe$Nothing);};
var $canopy$browser$Browser$application = function(impl){ return ( A7( BrowserFFI.application, $canopy$url$Url$fromString, impl.init, impl.view, impl.update, impl.subscriptions, impl.onUrlRequest, impl.onUrlChange));};
var $canopy$core$Array$map = F2( function(func,_v0){var len = _v0.a;var startShift = _v0.b;var tree = _v0.c;var tail = _v0.d; return ( A4( $canopy$core$Array$Array_elm_builtin, len, startShift, A2( $canopy$core$Elm$JsArray$map, $canopy$core$Array$mapHelper( func), tree), A2( $canopy$core$Elm$JsArray$map, func, tail)));});
var $canopy$core$Array$applyHelper = F3( function(vals,f,acc){ return ( A2( $canopy$core$Array$append, acc, A2( $canopy$core$Array$map, f, vals)));});
var $canopy$core$Array$empty = A4( $canopy$core$Array$Array_elm_builtin,0, $canopy$core$Array$shiftStep, $canopy$core$Elm$JsArray$empty, $canopy$core$Elm$JsArray$empty);
var $canopy$core$Array$foldl = F3( function(func,baseCase,_v0){var tree = _v0.c;var tail = _v0.d; return ( A3( $canopy$core$Elm$JsArray$foldl, func, A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$foldlHelper( func), baseCase, tree), tail));});
var $canopy$core$Array$apply = F2( function(fns,vals){ return ( A3( $canopy$core$Array$foldl, $canopy$core$Array$applyHelper( vals), $canopy$core$Array$empty, fns));});
var $canopy$core$Tuple$apply = F2( function(fn,_v0){var x = _v0.a;var y = _v0.b; return ( A2( fn, x, y));});
var $canopy$core$Array$fromList = function(list){if (! list.b ) return ( $canopy$core$Array$empty); else return ( A3( $canopy$core$Array$fromListHelp, list, _List_Nil,0));};
var $canopy$json$Json$Decode$list = JsonFFI.decodeList;
var $canopy$json$Json$Decode$map = JsonFFI.map1;
var $canopy$json$Json$Decode$array = function(decoder){ return ( A2( $canopy$json$Json$Decode$map, $canopy$core$Array$fromList, $canopy$json$Json$Decode$list( decoder)));};
var $canopy$json$Json$Encode$array = F2( function(func,entries){ return ( JsonFFI.wrap( A3( $canopy$core$Array$foldl, JsonFFI.addEntry( func), JsonFFI.emptyArray( _Utils_Tuple0), entries)));});
var $canopy$html$Html$article = $canopy$virtual_dom$VirtualDom$node('article');
var $canopy$html$Html$aside = $canopy$virtual_dom$VirtualDom$node('aside');
var $canopy$core$Basics$asin = BasicsFFI.asin;
var $canopy$json$Json$Decode$field = JsonFFI.decodeField;
var $canopy$json$Json$Decode$at = F2( function(fields,decoder){ return ( A3( $canopy$core$List$foldr, $canopy$json$Json$Decode$field, decoder, fields));});
var $canopy$core$FFI$Validator$atPath = F4( function(prefix,validator,basePath,value){var fullPath = $canopy$core$String$isEmpty( basePath)? prefix:( basePath +('.' + prefix)); return ( A2( validator, fullPath, value));});
var $canopy$core$Basics$atan = BasicsFFI.atan;
var $canopy$core$Basics$atan2 = BasicsFFI.atan2;
var $canopy$core$Task$onError = SchedulerFFI.onError;
var $canopy$core$Task$attempt = F2( function(resultToMessage,task){ return ( $canopy$core$Task$command( $canopy$core$Task$Perform( A2( $canopy$core$Task$onError, A2( $canopy$core$Basics$composeL, A2( $canopy$core$Basics$composeL, $canopy$core$Task$succeed, resultToMessage), $canopy$core$Result$Err), A2( $canopy$core$Task$andThen, A2( $canopy$core$Basics$composeL, A2( $canopy$core$Basics$composeL, $canopy$core$Task$succeed, resultToMessage), $canopy$core$Result$Ok), task)))));});
var $canopy$html$Html$Attributes$attribute = $canopy$virtual_dom$VirtualDom$attribute;
var $canopy$virtual_dom$VirtualDom$attributeNS = F3( function(namespace,key,value){ return ( A3( VirtualDomFFI.attributeNS, namespace, VirtualDomFFI.noOnOrFormAction( key), VirtualDomFFI.noJavaScriptOrHtmlUri( value)));});
var $canopy$html$Html$audio = $canopy$virtual_dom$VirtualDom$node('audio');
var $canopy$html$Html$Attributes$autocompleteSetting = function(bool){ return ( bool?'on':'off');};
var $canopy$html$Html$Attributes$autocomplete = function(bool){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'autocomplete', $canopy$html$Html$Attributes$autocompleteSetting( bool)));};
var $canopy$json$Json$Encode$bool = JsonFFI.wrap;
var $canopy$virtual_dom$VirtualDom$property = F2( function(key,value){ return ( A2( VirtualDomFFI.property, VirtualDomFFI.noInnerHtmlOrFormAction( key), VirtualDomFFI.noJavaScriptOrHtmlJson( value)));});
var $canopy$html$Html$Attributes$boolProperty = F2( function(key,bool){ return ( A2( $canopy$virtual_dom$VirtualDom$property, key, $canopy$json$Json$Encode$bool( bool)));});
var $canopy$html$Html$Attributes$autofocus = $canopy$html$Html$Attributes$boolProperty('autofocus');
var $canopy$html$Html$Attributes$autoplay = $canopy$html$Html$Attributes$boolProperty('autoplay');
var $canopy$html$Html$b = $canopy$virtual_dom$VirtualDom$node('b');
var $canopy$core$Task$perform = F2( function(toMessage,task){ return ( $canopy$core$Task$command( $canopy$core$Task$Perform( A2( $canopy$core$Task$map, toMessage, task))));});
var $canopy$browser$Browser$Navigation$back = F2( function(key,n){ return ( A3( BrowserFFI.go, $canopy$core$Task$perform, key,- n));});
var $canopy$core$Platform$Cmd$batch = PlatformFFI.batch;
var $canopy$core$Platform$Sub$batch = PlatformFFI.batch;
var $canopy$html$Html$bdi = $canopy$virtual_dom$VirtualDom$node('bdi');
var $canopy$html$Html$bdo = $canopy$virtual_dom$VirtualDom$node('bdo');
var $canopy$html$Html$blockquote = $canopy$virtual_dom$VirtualDom$node('blockquote');
var $canopy$core$FFI$Validator$bool = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$json$Json$Decode$bool = JsonFFI.decodeBool;
var $canopy$html$Html$Attributes$boolString = function(bool){ return ( bool?'true':'false');};
var $canopy$html$Html$br = $canopy$virtual_dom$VirtualDom$node('br');
var $canopy$core$List$breakHelper = F2( function(pred,x){ return (! pred( x));});
var $canopy$core$List$span = F2( function(pred,list){ return ( A3( $canopy$core$List$spanHelp, pred, _List_Nil, list));});
var $canopy$core$List$break = F2( function(pred,list){ return ( A2( $canopy$core$List$span, $canopy$core$List$breakHelper( pred), list));});
var $canopy$core$String$break = F2( function(pos,str){ return ( _Utils_Tuple2( A2( $canopy$core$String$left, pos, str), A2( $canopy$core$String$dropLeft, pos, str)));});
var $canopy$html$Html$button = $canopy$virtual_dom$VirtualDom$node('button');
var $canopy$html$Html$canvas = $canopy$virtual_dom$VirtualDom$node('canvas');
var $canopy$core$String$capitalizeWord = function(str){var _v0 = $canopy$core$String$uncons( str);if ( _v0.$ ==='Nothing' ) return ''; else{var _v1 = _v0.a;var first = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$String$cons, $canopy$core$Char$toUpper( first), rest));}};
var $canopy$html$Html$caption = $canopy$virtual_dom$VirtualDom$node('caption');
var $canopy$html$Html$Attributes$checked = $canopy$html$Html$Attributes$boolProperty('checked');
var $canopy$html$Html$cite = $canopy$virtual_dom$VirtualDom$node('cite');
var $canopy$html$Html$Attributes$cite = $canopy$virtual_dom$VirtualDom$attribute('cite');
var $canopy$core$Basics$clamp = F3( function(low,high,number){ return (( _Utils_cmp( number, low) <0)? low:( _Utils_cmp( number, high) >0)? high: number);});
var $canopy$html$Html$Attributes$class = $canopy$virtual_dom$VirtualDom$attribute('class');
var $canopy$core$Tuple$second = function(_v0){var y = _v0.b; return ( y);};
var $canopy$html$Html$Attributes$classList = function(classes){ return ( $canopy$html$Html$Attributes$class( A2( $canopy$core$String$join,' ', A2( $canopy$core$List$map, $canopy$core$Tuple$first, A2( $canopy$core$List$filter, $canopy$core$Tuple$second, classes)))));};
var $canopy$core$String$concat = function(strings){ return ( A2( $canopy$core$String$join,'', strings));};
var $canopy$core$String$fromList = StringFFI.fromList;
var $canopy$core$String$isNonEmpty = function(s){ return (! $canopy$core$String$isEmpty( s));};
var $canopy$core$List$isEmpty = function(xs){if (! xs.b ) return true; else return false;};
var $canopy$core$String$finalizeSplitWords = function(_v0){var current = _v0.a;var result = _v0.b; return ( $canopy$core$List$isEmpty( current)? $canopy$core$List$reverse( result): $canopy$core$List$reverse( A2( $canopy$core$List$cons, $canopy$core$List$reverse( current), result)));};
var $canopy$core$String$isSeparator = function(c){ return ( _Utils_eq( c, _Utils_chr('_')) ||( _Utils_eq( c, _Utils_chr('-')) ||( _Utils_eq( c, _Utils_chr(' ')) ||( _Utils_eq( c, _Utils_chr('\t')) ||( _Utils_eq( c, _Utils_chr('\n')) || _Utils_eq( c, _Utils_chr('\r')))))));};
var $canopy$core$String$isLowerChar = function(c){ return ( $canopy$core$Char$isAlpha( c) && $canopy$core$Char$isLower( c));};
var $canopy$core$String$isUpperChar = function(c){ return ( $canopy$core$Char$isAlpha( c) && $canopy$core$Char$isUpper( c));};
var $canopy$core$Maybe$withDefault = F2( function(_default,maybe){if ( maybe.$ ==='Just' ){var value = maybe.a; return ( value);} else return ( _default);});
var $canopy$core$String$listHead = function(chars){ return ( A2( $canopy$core$Maybe$withDefault, _Utils_chr(' '), $canopy$core$List$head( chars)));};
var $canopy$core$String$listTail = function(chars){ return ( A2( $canopy$core$Maybe$withDefault, _List_Nil, $canopy$core$List$tail( chars)));};
var $canopy$core$String$splitWordsTransition = F3( function(c,current,result){var prevChar = $canopy$core$String$listHead( current);if ( $canopy$core$Char$isUpper( c) && $canopy$core$String$isLowerChar( prevChar) ){ return ( _Utils_Tuple2( _List_fromArray([ c]), A2( $canopy$core$List$cons, $canopy$core$List$reverse( current), result)));} else{if ( $canopy$core$Char$isLower( c) &&( $canopy$core$String$isUpperChar( prevChar) && $canopy$core$List$length( current) >1) ){var rest = $canopy$core$String$listTail( current);var lastUpper = $canopy$core$String$listHead( current); return ( _Utils_Tuple2( _List_fromArray([ c , lastUpper]), A2( $canopy$core$List$cons, $canopy$core$List$reverse( rest), result)));} else{ return ( _Utils_Tuple2( A2( $canopy$core$List$cons, c, current), result));}}});
var $canopy$core$String$splitWordsCharStep = F3( function(c,current,result){ return ( $canopy$core$List$isEmpty( current)? _Utils_Tuple2( _List_fromArray([ c]), result): A3( $canopy$core$String$splitWordsTransition, c, current, result));});
var $canopy$core$String$splitWordsStep = F2( function(c,_v0){var current = _v0.a;var result = _v0.b; return ( $canopy$core$String$isSeparator( c)? $canopy$core$List$isEmpty( current)? _Utils_Tuple2( _List_Nil, result): _Utils_Tuple2( _List_Nil, A2( $canopy$core$List$cons, $canopy$core$List$reverse( current), result)): A3( $canopy$core$String$splitWordsCharStep, c, current, result));});
var $canopy$core$String$splitWordsHelp = function(chars){ return ( $canopy$core$String$finalizeSplitWords( A3( $canopy$core$List$foldl, $canopy$core$String$splitWordsStep, _Utils_Tuple2( _List_Nil, _List_Nil), chars)));};
var $canopy$core$String$foldr = StringFFI.foldr;
var $canopy$core$String$toList = function(string){ return ( A3( $canopy$core$String$foldr, $canopy$core$List$cons, _List_Nil, string));};
var $canopy$core$String$splitWords = function(str){ return ( A2( $canopy$core$List$filter, $canopy$core$String$isNonEmpty, A2( $canopy$core$List$map, $canopy$core$String$fromList, $canopy$core$String$splitWordsHelp( $canopy$core$String$toList( str)))));};
var $canopy$core$String$toPascalCase = function(str){ return ( $canopy$core$String$concat( A2( $canopy$core$List$map, $canopy$core$String$capitalizeWord, $canopy$core$String$splitWords( str))));};
var $canopy$core$String$classify = $canopy$core$String$toPascalCase;
var $canopy$core$String$words = StringFFI.words;
var $canopy$core$String$clean = function(str){ return ( A2( $canopy$core$String$join,' ', A2( $canopy$core$List$filter, $canopy$core$String$isNonEmpty, $canopy$core$String$words( str))));};
var $canopy$html$Html$code = $canopy$virtual_dom$VirtualDom$node('code');
var $canopy$html$Html$col = $canopy$virtual_dom$VirtualDom$node('col');
var $canopy$html$Html$colgroup = $canopy$virtual_dom$VirtualDom$node('colgroup');
var $canopy$html$Html$Attributes$cols = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'cols', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$Attributes$colspan = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'colspan', $canopy$core$String$fromInt( n)));};
var $canopy$core$Maybe$combine = function(maybes){ return ( A2( $canopy$core$Maybe$combineHelp, maybes, _List_Nil));};
var $canopy$core$Result$combine = function(results){ return ( A2( $canopy$core$Result$combineHelp, results, _List_Nil));};
var $canopy$core$Result$combineMap = F2( function(f,list){ return ( A3( $canopy$core$Result$combineMapHelp, f, list, _List_Nil));});
var $canopy$core$Bitwise$complement = BitwiseFFI.complement;
var $canopy$core$Basics$composeR = F3( function(f,g,x){ return ( g( f( x)));});
var $canopy$core$Dict$union = F2( function(t1,t2){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$insert, t2, t1));});
var $canopy$core$Set$union = F2( function(_v0,_v1){var dict1 = _v0.a;var dict2 = _v1.a; return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$union, dict1, dict2)));});
var $canopy$core$Set$concatMapHelper = F3( function(fn,key,acc){ return ( A2( $canopy$core$Set$union, fn( key), acc));});
var $canopy$core$Set$empty = $canopy$core$Set$Set_elm_builtin( $canopy$core$Dict$empty);
var $canopy$core$Set$foldlHelper = F4( function(func,key,_v0,state){ return ( A2( func, key, state));});
var $canopy$core$Set$foldl = F3( function(func,initialState,_v0){var dict = _v0.a; return ( A3( $canopy$core$Dict$foldl, $canopy$core$Set$foldlHelper( func), initialState, dict));});
var $canopy$core$Set$concatMap = F2( function(fn,set){ return ( A3( $canopy$core$Set$foldl, $canopy$core$Set$concatMapHelper( fn), $canopy$core$Set$empty, set));});
var $canopy$core$Maybe$cons = F2( function(value,maybeList){if ( maybeList.$ ==='Just' ){var list = maybeList.a; return ( _Utils_ap( _List_fromArray([ value]), list));} else return ( _List_fromArray([ value]));});
var $canopy$html$Html$Attributes$contenteditable = function(bool){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'contenteditable', $canopy$html$Html$Attributes$boolString( bool)));};
var $canopy$html$Html$Attributes$contextmenu = $canopy$virtual_dom$VirtualDom$attribute('contextmenu');
var $canopy$html$Html$Attributes$controls = $canopy$html$Html$Attributes$boolProperty('controls');
var $canopy$html$Html$Attributes$coords = $canopy$virtual_dom$VirtualDom$attribute('coords');
var $canopy$core$Basics$cos = BasicsFFI.cos;
var $canopy$core$String$countOccurrences = F2( function(needle,haystack){ return ( $canopy$core$String$isEmpty( needle)?0: $canopy$core$List$length( A2( $canopy$core$String$indexes, needle, haystack)));});
var $canopy$url$Url$Builder$crossOrigin = F3( function(prePath,pathSegments,parameters){ return ( prePath +('/' +( A2( $canopy$core$String$join,'/', pathSegments) + $canopy$url$Url$Builder$toQuery( parameters))));});
var $canopy$virtual_dom$VirtualDom$cssAttribute = VirtualDomFFI.cssScoped;
var $canopy$core$FFI$Validator$custom = F4( function(predicate,expectedDesc,path,value){ return ( predicate( value)? $canopy$core$Maybe$Nothing: $canopy$core$Maybe$Just( $canopy$core$FFI$ValidationFailed({message :'Expected ' + expectedDesc,path : path})));});
var $canopy$virtual_dom$VirtualDom$on = VirtualDomFFI.on;
var $canopy$html$Html$Events$custom = F2( function(event,decoder){ return ( A2( $canopy$virtual_dom$VirtualDom$on, event, $canopy$virtual_dom$VirtualDom$Custom( decoder)));});
var $canopy$url$Url$Builder$rootToPrePath = function(root){ switch( root.$){ case 'Absolute' : return '/'; case 'Relative' : return ''; default :var prePath = root.a; return ( prePath +'/');}};
var $canopy$url$Url$Builder$custom = F4( function(root,pathSegments,parameters,maybeFragment){var fragmentless = _Utils_ap( $canopy$url$Url$Builder$rootToPrePath( root), _Utils_ap( A2( $canopy$core$String$join,'/', pathSegments), $canopy$url$Url$Builder$toQuery( parameters)));if ( maybeFragment.$ ==='Nothing' ) return ( fragmentless); else{var fragment = maybeFragment.a; return ( fragmentless +('#' + fragment));}});
var $canopy$url$Url$Parser$customStep = F2( function(stringToSomething,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited;if (! unvisited.b ) return ( _List_Nil); else{var next = unvisited.a;var rest = unvisited.b;var _v2 = stringToSomething( next);if ( _v2.$ ==='Just' ){var nextValue = _v2.a; return ( _List_fromArray([ A5( $canopy$url$Url$Parser$State, A2( $canopy$core$List$cons, next, visited), rest, params, frag, value( nextValue))]));} else return ( _List_Nil);}});
var $canopy$url$Url$Parser$custom = F2( function(tipe,stringToSomething){ return ( $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$customStep( stringToSomething)));});
var $canopy$url$Url$Parser$Query$customStep = F3( function(key,func,dict){ return ( func( A2( $canopy$core$Maybe$withDefault, _List_Nil, A2( $canopy$core$Dict$get, key, dict))));});
var $canopy$url$Url$Parser$Query$custom = F2( function(key,func){ return ( $canopy$url$Url$Parser$Internal$Parser( A2( $canopy$url$Url$Parser$Query$customStep, key, func)));});
var $canopy$time$Time$customZone = $canopy$time$Time$Zone;
var $canopy$core$List$repeat = F2( function(n,value){ return ( A3( $canopy$core$List$repeatHelp, _List_Nil, n, value));});
var $canopy$core$List$cycle = F2( function(n,list){ return ( $canopy$core$List$concat( A2( $canopy$core$List$repeat, n, list)));});
var $canopy$core$String$replace = F3( function(before,after,string){ return ( A2( $canopy$core$String$join, after, A2( $canopy$core$String$split, before, string)));});
var $canopy$core$String$dasherize = function(str){ return ( A3( $canopy$core$String$replace,' ','-', A3( $canopy$core$String$replace,'_','-', str)));};
var $canopy$html$Html$datalist = $canopy$virtual_dom$VirtualDom$node('datalist');
var $canopy$html$Html$Attributes$datetime = $canopy$virtual_dom$VirtualDom$attribute('datetime');
var $canopy$html$Html$dd = $canopy$virtual_dom$VirtualDom$node('dd');
var $canopy$core$String$decapitalize = function(str){var _v0 = $canopy$core$String$uncons( str);if ( _v0.$ ==='Nothing' ) return ''; else{var _v1 = _v0.a;var first = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$String$cons, $canopy$core$Char$toLower( first), rest));}};
var $canopy$json$Json$Decode$decodeString = JsonFFI.runOnString;
var $canopy$json$Json$Decode$decodeValue = JsonFFI.run;
var $canopy$html$Html$Attributes$default = $canopy$html$Html$Attributes$boolProperty('default');
var $canopy$core$Basics$mul = BasicsFFI.mul;
var $canopy$core$Basics$pi = BasicsFFI.pi;
var $canopy$core$Basics$degrees = function(angleInDegrees){ return ( angleInDegrees * $canopy$core$Basics$pi /180);};
var $canopy$html$Html$del = $canopy$virtual_dom$VirtualDom$node('del');
var $canopy$core$Maybe$destruct = F3( function(_default,func,maybe){if ( maybe.$ ==='Just' ){var a = maybe.a; return ( func( a));} else return ( _default);});
var $canopy$html$Html$details = $canopy$virtual_dom$VirtualDom$node('details');
var $canopy$html$Html$dfn = $canopy$virtual_dom$VirtualDom$node('dfn');
var $canopy$core$Dict$fromListHelper = F2( function(_v0,dict){var key = _v0.a;var value = _v0.b; return ( A3( $canopy$core$Dict$insert, key, value, dict));});
var $canopy$core$Dict$fromList = function(assocs){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$fromListHelper, $canopy$core$Dict$empty, assocs));};
var $canopy$json$Json$Decode$keyValuePairs = JsonFFI.decodeKeyValuePairs;
var $canopy$json$Json$Decode$dict = function(decoder){ return ( A2( $canopy$json$Json$Decode$map, $canopy$core$Dict$fromList, $canopy$json$Json$Decode$keyValuePairs( decoder)));};
var $canopy$json$Json$Encode$dict = F3( function(toKey,toValue,dictionary){ return ( JsonFFI.wrap( A3( $canopy$core$Dict$foldl, A2( $canopy$json$Json$Encode$addFieldFromDict, toKey, toValue), JsonFFI.emptyObject( _Utils_Tuple0), dictionary)));});
var $canopy$core$Dict$diffHelper = F3( function(k,v,t){ return ( A2( $canopy$core$Dict$remove, k, t));});
var $canopy$core$Dict$diff = F2( function(t1,t2){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$diffHelper, t1, t2));});
var $canopy$core$Set$diff = F2( function(_v0,_v1){var dict1 = _v0.a;var dict2 = _v1.a; return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$diff, dict1, dict2)));});
var $canopy$html$Html$Attributes$dir = $canopy$virtual_dom$VirtualDom$attribute('dir');
var $canopy$html$Html$Attributes$disabled = $canopy$html$Html$Attributes$boolProperty('disabled');
var $canopy$html$Html$div = $canopy$virtual_dom$VirtualDom$node('div');
var $canopy$html$Html$dl = $canopy$virtual_dom$VirtualDom$node('dl');
var $canopy$browser$Browser$document = function(impl){ return ( A4( BrowserFFI.documentProgram, impl.init, impl.view, impl.update, impl.subscriptions));};
var $canopy$html$Html$Attributes$download = $canopy$virtual_dom$VirtualDom$attribute('download');
var $canopy$html$Html$Attributes$draggable = $canopy$virtual_dom$VirtualDom$attribute('draggable');
var $canopy$core$String$dropRight = F2( function(n,string){ return (( n <1)? string: A3( $canopy$core$String$slice,0,- n, string));});
var $canopy$html$Html$Attributes$dropzone = $canopy$virtual_dom$VirtualDom$attribute('dropzone');
var $canopy$html$Html$dt = $canopy$virtual_dom$VirtualDom$node('dt');
var $canopy$core$Basics$e = BasicsFFI.e;
var $canopy$core$List$elemIndexHelper = F2( function(target,x){ return ( _Utils_eq( x, target));});
var $canopy$core$List$findIndex = F2( function(pred,list){ return ( A3( $canopy$core$List$findIndexHelp,0, pred, list));});
var $canopy$core$List$elemIndex = F2( function(target,list){ return ( A2( $canopy$core$List$findIndex, $canopy$core$List$elemIndexHelper( target), list));});
var $canopy$browser$Browser$element = function(impl){ return ( A4( BrowserFFI.element, impl.init, impl.view, impl.update, impl.subscriptions));};
var $canopy$core$String$ellipsis = F2( function(maxLen,str){ return (( _Utils_cmp( $canopy$core$String$length( str), maxLen) <1)? str:( maxLen <=3)? A2( $canopy$core$String$left, maxLen,'...'):( A2( $canopy$core$String$left, maxLen -3, str) +'...'));});
var $canopy$html$Html$em = $canopy$virtual_dom$VirtualDom$node('em');
var $canopy$html$Html$embed = $canopy$virtual_dom$VirtualDom$node('embed');
var $canopy$html$Html$Attributes$enctype = $canopy$virtual_dom$VirtualDom$attribute('enctype');
var $canopy$core$String$endsWith = StringFFI.endsWith;
var $canopy$url$Url$Parser$Query$enumListToMaybe = F2( function(dict,stringList){if ( stringList.b &&! stringList.b.b ){var str = stringList.a; return ( A2( $canopy$core$Dict$get, str, dict));} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$url$Url$Parser$Query$enum = F2( function(key,dict){ return ( A2( $canopy$url$Url$Parser$Query$custom, key, $canopy$url$Url$Parser$Query$enumListToMaybe( dict)));});
var $canopy$core$Result$error = function(result){if ( result.$ ==='Ok' ) return ( $canopy$core$Maybe$Nothing); else{var x = result.a; return ( $canopy$core$Maybe$Just( x));}};
var $canopy$time$Time$every = F2( function(interval,tagger){ return ( $canopy$time$Time$subscription( A2( $canopy$time$Time$Every, interval, tagger)));});
var $canopy$json$Json$Decode$fail = JsonFFI.fail;
var $canopy$core$Task$fail = SchedulerFFI.fail;
var $canopy$core$FFI$Validator$field = F6( function(fieldName,getter,fieldValidator,recordValidator,path,value){var _v0 = A2( recordValidator, path, value);if ( _v0.$ ==='Just' ){var err = _v0.a; return ( $canopy$core$Maybe$Just( err));} else return ( A2( fieldValidator, path +('.' + fieldName), getter( value)));});
var $canopy$html$Html$fieldset = $canopy$virtual_dom$VirtualDom$node('fieldset');
var $canopy$html$Html$figcaption = $canopy$virtual_dom$VirtualDom$node('figcaption');
var $canopy$html$Html$figure = $canopy$virtual_dom$VirtualDom$node('figure');
var $canopy$core$Array$filterHelper = F3( function(isGood,x,xs){ return ( isGood( x)? A2( $canopy$core$List$cons, x, xs): xs);});
var $canopy$core$Array$foldr = F3( function(func,baseCase,_v0){var tree = _v0.c;var tail = _v0.d; return ( A3( $canopy$core$Elm$JsArray$foldr, $canopy$core$Array$foldrHelper( func), A3( $canopy$core$Elm$JsArray$foldr, func, baseCase, tail), tree));});
var $canopy$core$Array$filter = F2( function(isGood,array){ return ( $canopy$core$Array$fromList( A3( $canopy$core$Array$foldr, $canopy$core$Array$filterHelper( isGood), _List_Nil, array)));});
var $canopy$core$Dict$filterHelper = F4( function(isGood,k,v,d){ return ( A2( isGood, k, v)? A3( $canopy$core$Dict$insert, k, v, d): d);});
var $canopy$core$Dict$filter = F2( function(isGood,dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$filterHelper( isGood), $canopy$core$Dict$empty, dict));});
var $canopy$core$Maybe$filter = F2( function(pred,maybe){if ( maybe.$ ==='Just' ){var value = maybe.a; return ( pred( value)? $canopy$core$Maybe$Just( value): $canopy$core$Maybe$Nothing);} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$Result$filter = F3( function(pred,err,result){if ( result.$ ==='Err' ) return ( result); else{var a = result.a; return ( pred( a)? result: $canopy$core$Result$Err( err));}});
var $canopy$core$Set$filterHelper = F3( function(isGood,key,_v0){ return ( isGood( key));});
var $canopy$core$Set$filter = F2( function(isGood,_v0){var dict = _v0.a; return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$filter, $canopy$core$Set$filterHelper( isGood), dict)));});
var $canopy$core$String$filter = StringFFI.filter;
var $canopy$core$Array$filterMapHelper = F3( function(fn,x,acc){var _v0 = fn( x);if ( _v0.$ ==='Just' ){var val = _v0.a; return ( A2( $canopy$core$List$cons, val, acc));} else return ( acc);});
var $canopy$core$Array$filterMap = F2( function(fn,array){ return ( $canopy$core$Array$fromList( A3( $canopy$core$Array$foldr, $canopy$core$Array$filterMapHelper( fn), _List_Nil, array)));});
var $canopy$core$Dict$filterMapHelper = F4( function(func,k,v,d){var _v0 = A2( func, k, v);if ( _v0.$ ==='Just' ){var newValue = _v0.a; return ( A3( $canopy$core$Dict$insert, k, newValue, d));} else return ( d);});
var $canopy$core$Dict$filterMap = F2( function(func,dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$filterMapHelper( func), $canopy$core$Dict$empty, dict));});
var $canopy$core$List$findIndices = F2( function(pred,list){ return ( $canopy$core$List$reverse( A4( $canopy$core$List$findIndicesHelp, pred,0, list, _List_Nil)));});
var $canopy$core$String$findLastSpace = function(str){ return ( A3( $canopy$core$String$findLastSpaceHelp, $canopy$core$String$toList( str),0,0));};
var $canopy$core$FFI$Validator$float = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$json$Json$Decode$float = JsonFFI.decodeFloat;
var $canopy$json$Json$Encode$float = JsonFFI.wrap;
var $canopy$time$Time$flooredDiv = F2( function(numerator,denominator){ return ( $canopy$core$Basics$floor( numerator / denominator));});
var $canopy$core$String$foldl = StringFFI.foldl;
var $canopy$core$Set$foldrHelper = F4( function(func,key,_v0,state){ return ( A2( func, key, state));});
var $canopy$core$Set$foldr = F3( function(func,initialState,_v0){var dict = _v0.a; return ( A3( $canopy$core$Dict$foldr, $canopy$core$Set$foldrHelper( func), initialState, dict));});
var $canopy$html$Html$footer = $canopy$virtual_dom$VirtualDom$node('footer');
var $canopy$html$Html$Attributes$for = $canopy$virtual_dom$VirtualDom$attribute('for');
var $canopy$html$Html$form = $canopy$virtual_dom$VirtualDom$node('form');
var $canopy$html$Html$Attributes$form = $canopy$virtual_dom$VirtualDom$attribute('form');
var $canopy$browser$Browser$Navigation$forward = F2( function(key,n){ return ( A3( BrowserFFI.go, $canopy$core$Task$perform, key, n));});
var $canopy$url$Url$Parser$fragmentStep = F2( function(toFrag,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited; return ( _List_fromArray([ A5( $canopy$url$Url$Parser$State, visited, unvisited, params, frag, value( toFrag( frag)))]));});
var $canopy$url$Url$Parser$fragment = function(toFrag){ return ( $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$fragmentStep( toFrag)));};
var $canopy$core$Dict$frequenciesHelper = F2( function(item,dict){var count = function(){var _v0 = A2( $canopy$core$Dict$get, item, dict);if ( _v0.$ ==='Just' ){var n = _v0.a; return ( n);} else return 0;}(); return ( A3( $canopy$core$Dict$insert, item, count +1, dict));});
var $canopy$core$Dict$frequencies = function(list){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$frequenciesHelper, $canopy$core$Dict$empty, list));};
var $canopy$core$List$unique = function(list){ return ( A2( $canopy$core$List$uniqueHelp, _List_Nil, list));};
var $canopy$core$List$frequencies = function(list){ return ( A2( $canopy$core$List$frequenciesHelp, $canopy$core$List$unique( list), list));};
var $canopy$core$Char$fromCode = CharFFI.fromCode;
var $canopy$core$String$fromFloat = StringFFI.fromNumber;
var $canopy$core$Set$insert = F2( function(key,_v0){var dict = _v0.a; return ( $canopy$core$Set$Set_elm_builtin( A3( $canopy$core$Dict$insert, key, _Utils_Tuple0, dict)));});
var $canopy$core$Set$fromList = function(list){ return ( A3( $canopy$core$List$foldl, $canopy$core$Set$insert, $canopy$core$Set$empty, list));};
var $canopy$core$Dict$fromListByHelper = F3( function(toKey,item,dict){ return ( A3( $canopy$core$Dict$insert, toKey( item), item, dict));});
var $canopy$core$Dict$fromListBy = F2( function(toKey,list){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$fromListByHelper( toKey), $canopy$core$Dict$empty, list));});
var $canopy$core$Dict$insertDedupe = F4( function(combine,key,value,dict){var _v0 = A2( $canopy$core$Dict$get, key, dict);if ( _v0.$ ==='Just' ){var oldValue = _v0.a; return ( A3( $canopy$core$Dict$insert, key, A2( combine, oldValue, value), dict));} else return ( A3( $canopy$core$Dict$insert, key, value, dict));});
var $canopy$core$Dict$fromListDedupeHelper = F3( function(combine,_v0,dict){var key = _v0.a;var value = _v0.b; return ( A4( $canopy$core$Dict$insertDedupe, combine, key, value, dict));});
var $canopy$core$Dict$fromListDedupe = F2( function(combine,list){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$fromListDedupeHelper( combine), $canopy$core$Dict$empty, list));});
var $canopy$core$Result$fromMaybe = F2( function(err,maybe){if ( maybe.$ ==='Just' ){var v = maybe.a; return ( $canopy$core$Result$Ok( v));} else return ( $canopy$core$Result$Err( err));});
var $canopy$core$Task$fromMaybe = F2( function(err,maybe){if ( maybe.$ ==='Just' ){var a = maybe.a; return ( $canopy$core$Task$succeed( a));} else return ( $canopy$core$Task$fail( err));});
var $canopy$core$Basics$sin = BasicsFFI.sin;
var $canopy$core$Basics$fromPolar = function(_v0){var radius = _v0.a;var theta = _v0.b; return ( _Utils_Tuple2( radius * $canopy$core$Basics$cos( theta), radius * $canopy$core$Basics$sin( theta)));};
var $canopy$core$FFI$fromResult = function(result){if ( result.$ ==='Ok' ){var a = result.a; return ( $canopy$core$FFI$Valid( a));} else{var err = result.a; return ( $canopy$core$FFI$Invalid( err));}};
var $canopy$core$Task$fromResult = function(result){if ( result.$ ==='Ok' ){var a = result.a; return ( $canopy$core$Task$succeed( a));} else{var x = result.a; return ( $canopy$core$Task$fail( x));}};
var $canopy$core$List$gatherEqualsHelper = F2( function(a,b){ return ( _Utils_eq( a, b));});
var $canopy$core$List$gatherEquals = function(list){ return ( A2( $canopy$core$List$gatherWith, $canopy$core$List$gatherEqualsHelper, list));};
var $canopy$core$List$gatherEqualsByHelper = F3( function(fn,a,b){ return ( _Utils_eq( fn( a), fn( b)));});
var $canopy$core$List$gatherEqualsBy = F2( function(fn,list){ return ( A2( $canopy$core$List$gatherWith, $canopy$core$List$gatherEqualsByHelper( fn), list));});
var $canopy$core$Array$tailIndex = function(len){ return ( len >>>5 <<5);};
var $canopy$core$Array$get = F2( function(index,_v0){var len = _v0.a;var startShift = _v0.b;var tree = _v0.c;var tail = _v0.d; return (( index <0 || _Utils_cmp( index, len) >-1)? $canopy$core$Maybe$Nothing:( _Utils_cmp( index, $canopy$core$Array$tailIndex( len)) >-1)? $canopy$core$Maybe$Just( A2( $canopy$core$Elm$JsArray$unsafeGet, $canopy$core$Array$bitMask & index, tail)): $canopy$core$Maybe$Just( A3( $canopy$core$Array$getHelp, startShift, index, tree)));});
var $canopy$core$List$getAt = F2( function(i,list){ return (( i <0)? $canopy$core$Maybe$Nothing: $canopy$core$List$head( A2( $canopy$core$List$drop, i, list)));});
var $canopy$url$Url$splitQueryParams = function(queryString){ return ( A2( $canopy$core$String$split,'&', queryString));};
var $canopy$url$Url$getQueryParam = F2( function(key,url){var _v0 = url.query;if ( _v0.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var queryString = _v0.a; return ( A2( $canopy$url$Url$findParam, key, $canopy$url$Url$splitQueryParams( queryString)));}});
var $canopy$time$Time$getZoneName = A2( TimeFFI.getZoneName, $canopy$time$Time$Name, $canopy$time$Time$Offset);
var $canopy$core$List$greedyGroupsOf = F2( function(n,list){ return (( n <=0)? _List_Nil: A2( $canopy$core$List$greedyGroupsOfHelp, n, list));});
var $canopy$core$Dict$groupByHelper = F3( function(toKey,item,dict){var key = toKey( item);var existing = function(){var _v0 = A2( $canopy$core$Dict$get, key, dict);if ( _v0.$ ==='Just' ){var lst = _v0.a; return ( lst);} else return ( _List_Nil);}(); return ( A3( $canopy$core$Dict$insert, key, _Utils_ap( existing, _List_fromArray([ item])), dict));});
var $canopy$core$Dict$groupBy = F2( function(toKey,list){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$groupByHelper( toKey), $canopy$core$Dict$empty, list));});
var $canopy$core$List$groupsOf = F2( function(n,list){ return (( n <=0)? _List_Nil: A2( $canopy$core$List$groupsOfHelp, n, list));});
var $canopy$core$List$groupsOfWithStep = F3( function(size,step_,list){ return (( size <=0 || step_ <=0)? _List_Nil: A3( $canopy$core$List$groupsOfWithStepHelp, size, step_, list));});
var $canopy$html$Html$h1 = $canopy$virtual_dom$VirtualDom$node('h1');
var $canopy$html$Html$h2 = $canopy$virtual_dom$VirtualDom$node('h2');
var $canopy$html$Html$h3 = $canopy$virtual_dom$VirtualDom$node('h3');
var $canopy$html$Html$h4 = $canopy$virtual_dom$VirtualDom$node('h4');
var $canopy$html$Html$h5 = $canopy$virtual_dom$VirtualDom$node('h5');
var $canopy$html$Html$h6 = $canopy$virtual_dom$VirtualDom$node('h6');
var $canopy$html$Html$header = $canopy$virtual_dom$VirtualDom$node('header');
var $canopy$html$Html$Attributes$headers = $canopy$virtual_dom$VirtualDom$attribute('headers');
var $canopy$html$Html$Attributes$height = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'height', $canopy$core$String$fromInt( n)));};
var $canopy$time$Time$here = TimeFFI.here( $canopy$time$Time$customZone);
var $canopy$html$Html$Attributes$hidden = $canopy$html$Html$Attributes$boolProperty('hidden');
var $canopy$html$Html$hr = $canopy$virtual_dom$VirtualDom$node('hr');
var $canopy$html$Html$Attributes$href = $canopy$virtual_dom$VirtualDom$attribute('href');
var $canopy$html$Html$Attributes$hreflang = $canopy$virtual_dom$VirtualDom$attribute('hreflang');
var $canopy$core$String$toLower = StringFFI.toLower;
var $canopy$core$String$toSentenceCase = function(str){var _v0 = $canopy$core$String$uncons( str);if ( _v0.$ ==='Nothing' ) return ''; else{var _v1 = _v0.a;var first = _v1.a;var rest = _v1.b; return ( A2( $canopy$core$String$cons, $canopy$core$Char$toUpper( first), $canopy$core$String$toLower( rest)));}};
var $canopy$core$String$humanize = function(str){ return ( $canopy$core$String$toSentenceCase( A2( $canopy$core$String$join,' ', A2( $canopy$core$List$map, $canopy$core$String$toLower, $canopy$core$String$splitWords( str)))));};
var $canopy$html$Html$i = $canopy$virtual_dom$VirtualDom$node('i');
var $canopy$html$Html$Attributes$id = $canopy$virtual_dom$VirtualDom$attribute('id');
var $canopy$html$Html$iframe = $canopy$virtual_dom$VirtualDom$node('iframe');
var $canopy$html$Html$img = $canopy$virtual_dom$VirtualDom$node('img');
var $canopy$json$Json$Decode$index = JsonFFI.decodeIndex;
var $canopy$core$List$indexedFoldl = F3( function(fn,acc,list){ return ( A4( $canopy$core$List$indexedFoldlHelp, fn,0, acc, list));});
var $canopy$core$List$indexedFoldr = F3( function(fn,acc,list){ return ( A4( $canopy$core$List$indexedFoldrHelp, fn,0, acc, list));});
var $canopy$core$Array$indexedMap = F2( function(func,_v0){var len = _v0.a;var tree = _v0.c;var tail = _v0.d;var initialBuilder = A3( $canopy$core$Array$Builder, A3( $canopy$core$Elm$JsArray$indexedMap, func, $canopy$core$Array$tailIndex( len), tail), _List_Nil,0); return ( A2( $canopy$core$Array$builderToArray,true, A3( $canopy$core$Elm$JsArray$foldl, $canopy$core$Array$indexedMapHelper( func), initialBuilder, tree)));});
var $canopy$core$Array$indexedMapToListHelper = F2( function(fn,_v0){var i = _v0.a;var x = _v0.b; return ( A2( fn, i, x));});
var $canopy$core$Array$toIndexedListHelper = F2( function(entry,_v0){var index = _v0.a;var list = _v0.b; return ( _Utils_Tuple2( index -1, A2( $canopy$core$List$cons, _Utils_Tuple2( index, entry), list)));});
var $canopy$core$Array$toIndexedList = function(array){var len = array.a; return ( A3( $canopy$core$Array$foldr, $canopy$core$Array$toIndexedListHelper, _Utils_Tuple2( len -1, _List_Nil), array).b);};
var $canopy$core$Array$indexedMapToList = F2( function(fn,array){ return ( A2( $canopy$core$List$map, $canopy$core$Array$indexedMapToListHelper( fn), $canopy$core$Array$toIndexedList( array)));});
var $canopy$core$String$indices = StringFFI.indexes;
var $canopy$core$List$init = function(list){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else return ( $canopy$core$Maybe$Just( A2( $canopy$core$List$take, $canopy$core$List$length( list) -1, list)));};
var $canopy$core$Basics$remainderBy = BasicsFFI.remainderBy;
var $canopy$core$Array$initialize = F2( function(len,fn){if ( len <=0 ){ return ( $canopy$core$Array$empty);} else{var tailLen = len % $canopy$core$Array$branchFactor;var tail = A3( $canopy$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);var initialFromIndex = len - tailLen - $canopy$core$Array$branchFactor; return ( A5( $canopy$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail));}});
var $canopy$core$List$initsHelper = F2( function(list,n){ return ( A2( $canopy$core$List$take, n, list));});
var $canopy$core$List$inits = function(list){var len = $canopy$core$List$length( list); return ( A2( $canopy$core$List$map, $canopy$core$List$initsHelper( list), A2( $canopy$core$List$range,0, len)));};
var $canopy$html$Html$input = $canopy$virtual_dom$VirtualDom$node('input');
var $canopy$html$Html$ins = $canopy$virtual_dom$VirtualDom$node('ins');
var $canopy$core$Array$length = function(_v0){var len = _v0.a; return ( len);};
var $canopy$core$Array$push = F2( function(a,array){var tail = array.d; return ( A2( $canopy$core$Array$unsafeReplaceTail, A2( $canopy$core$Elm$JsArray$push, a, tail), array));});
var $canopy$core$Array$sliceLeft = F2( function(from,array){var len = array.a;var tree = array.c;var tail = array.d;if (! from ){ return ( array);} else{if ( _Utils_cmp( from, $canopy$core$Array$tailIndex( len)) >-1 ){ return ( A4( $canopy$core$Array$Array_elm_builtin, len - from, $canopy$core$Array$shiftStep, $canopy$core$Elm$JsArray$empty, A3( $canopy$core$Elm$JsArray$slice, from - $canopy$core$Array$tailIndex( len), $canopy$core$Elm$JsArray$length( tail), tail)));} else{var skipNodes = from / $canopy$core$Array$branchFactor |0;var leafNodes = A3( $canopy$core$Elm$JsArray$foldr, $canopy$core$Array$sliceLeftHelper, _List_fromArray([ tail]), tree);var nodesToInsert = A2( $canopy$core$List$drop, skipNodes, leafNodes);if (! nodesToInsert.b ) return ( $canopy$core$Array$empty); else{var head = nodesToInsert.a;var rest = nodesToInsert.b;var firstSlice = from - skipNodes * $canopy$core$Array$branchFactor;var initialBuilder ={nodeList : _List_Nil,nodeListSize :0,tail : A3( $canopy$core$Elm$JsArray$slice, firstSlice, $canopy$core$Elm$JsArray$length( head), head)}; return ( A2( $canopy$core$Array$builderToArray,true, A3( $canopy$core$List$foldl, $canopy$core$Array$appendHelpBuilder, initialBuilder, rest)));}}}});
var $canopy$core$Array$sliceRight = F2( function(end,array){var len = array.a;var startShift = array.b;var tree = array.c;var tail = array.d;if ( _Utils_eq( end, len) ){ return ( array);} else{if ( _Utils_cmp( end, $canopy$core$Array$tailIndex( len)) >-1 ){ return ( A4( $canopy$core$Array$Array_elm_builtin, end, startShift, tree, A3( $canopy$core$Elm$JsArray$slice,0, $canopy$core$Array$bitMask & end, tail)));} else{var endIdx = $canopy$core$Array$tailIndex( end);var depth = $canopy$core$Basics$floor( A2( $canopy$core$Basics$logBase, $canopy$core$Array$branchFactor, A2( $canopy$core$Basics$max,1, endIdx -1)));var newShift = A2( $canopy$core$Basics$max,5, depth * $canopy$core$Array$shiftStep); return ( A4( $canopy$core$Array$Array_elm_builtin, end, newShift, A3( $canopy$core$Array$hoistTree, startShift, newShift, A3( $canopy$core$Array$sliceTree, startShift, endIdx, tree)), A4( $canopy$core$Array$fetchNewTail, startShift, end, endIdx, tree)));}}});
var $canopy$core$Array$translateIndex = F2( function(index,_v0){var len = _v0.a;var posIndex =( index <0)?( len + index): index; return (( posIndex <0)?0:( _Utils_cmp( posIndex, len) >0)? len: posIndex);});
var $canopy$core$Array$slice = F3( function(from,to,array){var correctTo = A2( $canopy$core$Array$translateIndex, to, array);var correctFrom = A2( $canopy$core$Array$translateIndex, from, array); return (( _Utils_cmp( correctFrom, correctTo) >0)? $canopy$core$Array$empty: A2( $canopy$core$Array$sliceLeft, correctFrom, A2( $canopy$core$Array$sliceRight, correctTo, array)));});
var $canopy$core$Array$insertAt = F3( function(index,value,array){var len = $canopy$core$Array$length( array);var clampedIndex =( index <0)?0:( _Utils_cmp( index, len) >0)? len: index; return ( A2( $canopy$core$Array$append, A2( $canopy$core$Array$push, value, A3( $canopy$core$Array$slice,0, clampedIndex, array)), A3( $canopy$core$Array$slice, clampedIndex, len, array)));});
var $canopy$core$List$insertAt = F3( function(i,value,list){var idx = A2( $canopy$core$Basics$max,0, i);var front = A2( $canopy$core$List$take, idx, list);var back = A2( $canopy$core$List$drop, idx, list); return ( A2( $canopy$core$List$append, front, A2( $canopy$core$List$cons, value, back)));});
var $canopy$core$String$insertAt = F3( function(pos,substr,str){ return ( _Utils_ap( A2( $canopy$core$String$left, pos, str), _Utils_ap( substr, A2( $canopy$core$String$dropLeft, pos, str))));});
var $canopy$core$FFI$Validator$int = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$json$Json$Decode$int = JsonFFI.decodeInt;
var $canopy$json$Json$Encode$int = JsonFFI.wrap;
var $canopy$url$Url$Builder$int = F2( function(key,value){ return ( A2( $canopy$url$Url$Builder$QueryParameter, $canopy$url$Url$percentEncode( key), $canopy$core$String$fromInt( value)));});
var $canopy$url$Url$Parser$int = A2( $canopy$url$Url$Parser$custom,'NUMBER', $canopy$core$String$toInt);
var $canopy$url$Url$Parser$Query$intListToMaybe = function(stringList){if ( stringList.b &&! stringList.b.b ){var str = stringList.a; return ( $canopy$core$String$toInt( str));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$url$Url$Parser$Query$int = function(key){ return ( A2( $canopy$url$Url$Parser$Query$custom, key, $canopy$url$Url$Parser$Query$intListToMaybe));};
var $canopy$core$List$intersperseHelper = F3( function(sep,x,rest){ return ( A2( $canopy$core$List$cons, sep, A2( $canopy$core$List$cons, x, rest)));});
var $canopy$core$List$intersperse = F2( function(sep,xs){if (! xs.b ) return ( _List_Nil); else{var hd = xs.a;var tl = xs.b; return ( A2( $canopy$core$List$cons, hd, A3( $canopy$core$List$foldr, $canopy$core$List$intersperseHelper( sep), _List_Nil, tl)));}});
var $canopy$core$List$intercalate = F2( function(sep,lists){ return ( $canopy$core$List$concat( A2( $canopy$core$List$intersperse, sep, lists)));});
var $canopy$core$Dict$member = F2( function(key,dict){var _v0 = A2( $canopy$core$Dict$get, key, dict);if ( _v0.$ ==='Just' ) return true; else return false;});
var $canopy$core$Dict$intersectHelper = F3( function(t2,k,_v0){ return ( A2( $canopy$core$Dict$member, k, t2));});
var $canopy$core$Dict$intersect = F2( function(t1,t2){ return ( A2( $canopy$core$Dict$filter, $canopy$core$Dict$intersectHelper( t2), t1));});
var $canopy$core$Set$intersect = F2( function(_v0,_v1){var dict1 = _v0.a;var dict2 = _v1.a; return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$intersect, dict1, dict2)));});
var $canopy$core$Array$toList = function(array){ return ( A3( $canopy$core$Array$foldr, $canopy$core$List$cons, _List_Nil, array));};
var $canopy$core$Array$intersperse = F2( function(sep,array){ return (( $canopy$core$Array$length( array) <=1)? array: $canopy$core$Array$fromList( A2( $canopy$core$Array$intersperseHelper, sep, $canopy$core$Array$toList( array))));});
var $canopy$core$Dict$invertHelper = F3( function(k,v,d){ return ( A3( $canopy$core$Dict$insert, v, k, d));});
var $canopy$core$Dict$invert = function(dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$invertHelper, $canopy$core$Dict$empty, dict));};
var $canopy$core$String$trim = StringFFI.trim;
var $canopy$core$String$isBlank = function(str){ return ( $canopy$core$String$isEmpty( $canopy$core$String$trim( str)));};
var $canopy$core$Array$isEmpty = function(_v0){var len = _v0.a; return (! len);};
var $canopy$core$Dict$isEmpty = function(dict){if ( dict.$ ==='RBEmpty_elm_builtin' ) return true; else return false;};
var $canopy$core$Set$isEmpty = function(_v0){var dict = _v0.a; return ( $canopy$core$Dict$isEmpty( dict));};
var $canopy$core$Result$isErr = function(result){if ( result.$ ==='Ok' ) return false; else return true;};
var $canopy$core$Char$isHexDigit = function(_char){var code = $canopy$core$Char$toCode( _char); return (48 <= code && code <=57 ||(65 <= code && code <=70 ||97 <= code && code <=102));};
var $canopy$core$Basics$isInfinite = BasicsFFI.isInfinite;
var $canopy$core$Maybe$isJust = function(maybe){if ( maybe.$ ==='Just' ) return true; else return false;};
var $canopy$core$Basics$isNaN = BasicsFFI.isNaN;
var $canopy$core$Maybe$isNothing = function(maybe){if ( maybe.$ ==='Just' ) return false; else return true;};
var $canopy$core$Char$isOctDigit = function(_char){var code = $canopy$core$Char$toCode( _char); return ( code <=55 &&48 <= code);};
var $canopy$core$Result$isOk = function(result){if ( result.$ ==='Ok' ) return true; else return false;};
var $canopy$core$Basics$isSafeInteger = BasicsFFI.isSafeInteger;
var $canopy$html$Html$Attributes$ismap = $canopy$html$Html$Attributes$boolProperty('isMap');
var $canopy$html$Html$Attributes$itemprop = $canopy$virtual_dom$VirtualDom$attribute('itemprop');
var $canopy$core$List$iterate = F3( function(n,fn,seed){ return ( $canopy$core$List$reverse( A4( $canopy$core$List$iterateHelp, n, fn, seed, _List_Nil)));});
var $canopy$core$Maybe$join = function(maybeMaybe){if ( maybeMaybe.$ ==='Just' ){var value = maybeMaybe.a; return ( value);} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$Result$join = function(result){if ( result.$ ==='Ok' ){var inner = result.a; return ( inner);} else{var x = result.a; return ( $canopy$core$Result$Err( x));}};
var $canopy$url$Url$joinQueryParams = function(params){ return ( A2( $canopy$core$String$join,'&', params));};
var $canopy$core$String$joinReversedWords = function(lineWords){ return ( A2( $canopy$core$String$join,' ', $canopy$core$List$reverse( lineWords)));};
var $canopy$html$Html$kbd = $canopy$virtual_dom$VirtualDom$node('kbd');
var $canopy$core$Dict$keepOnlyHelper = F3( function(source,key,acc){var _v0 = A2( $canopy$core$Dict$get, key, source);if ( _v0.$ ==='Just' ){var value = _v0.a; return ( A3( $canopy$core$Dict$insert, key, value, acc));} else return ( acc);});
var $canopy$core$Dict$keepOnly = F2( function(keyList,dict){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$keepOnlyHelper( dict), $canopy$core$Dict$empty, keyList));});
var $canopy$html$Html$Events$keyCode = A2( $canopy$json$Json$Decode$field,'keyCode', $canopy$json$Json$Decode$int);
var $canopy$virtual_dom$VirtualDom$keyedNode = function(tag){ return ( VirtualDomFFI.keyedNode( VirtualDomFFI.noScript( tag)));};
var $canopy$virtual_dom$VirtualDom$keyedNodeNS = F2( function(namespace,tag){ return ( A2( VirtualDomFFI.keyedNodeNS, namespace, VirtualDomFFI.noScript( tag)));});
var $canopy$core$Dict$keysHelper = F3( function(key,value,keyList){ return ( A2( $canopy$core$List$cons, key, keyList));});
var $canopy$core$Dict$keys = function(dict){ return ( A3( $canopy$core$Dict$foldr, $canopy$core$Dict$keysHelper, _List_Nil, dict));};
var $canopy$html$Html$Attributes$kind = $canopy$virtual_dom$VirtualDom$attribute('kind');
var $canopy$html$Html$label = $canopy$virtual_dom$VirtualDom$node('label');
var $canopy$html$Html$Attributes$lang = $canopy$virtual_dom$VirtualDom$attribute('lang');
var $canopy$virtual_dom$VirtualDom$lazy = VirtualDomFFI.lazy;
var $canopy$html$Html$Lazy$lazy = $canopy$virtual_dom$VirtualDom$lazy;
var $canopy$json$Json$Decode$succeed = JsonFFI.succeed;
var $canopy$json$Json$Decode$lazy = function(thunk){ return ( A2( $canopy$json$Json$Decode$andThen, thunk, $canopy$json$Json$Decode$succeed( _Utils_Tuple0)));};
var $canopy$virtual_dom$VirtualDom$lazy2 = VirtualDomFFI.lazy2;
var $canopy$html$Html$Lazy$lazy2 = $canopy$virtual_dom$VirtualDom$lazy2;
var $canopy$virtual_dom$VirtualDom$lazy3 = VirtualDomFFI.lazy3;
var $canopy$html$Html$Lazy$lazy3 = $canopy$virtual_dom$VirtualDom$lazy3;
var $canopy$virtual_dom$VirtualDom$lazy4 = VirtualDomFFI.lazy4;
var $canopy$html$Html$Lazy$lazy4 = $canopy$virtual_dom$VirtualDom$lazy4;
var $canopy$virtual_dom$VirtualDom$lazy5 = VirtualDomFFI.lazy5;
var $canopy$html$Html$Lazy$lazy5 = $canopy$virtual_dom$VirtualDom$lazy5;
var $canopy$virtual_dom$VirtualDom$lazy6 = VirtualDomFFI.lazy6;
var $canopy$html$Html$Lazy$lazy6 = $canopy$virtual_dom$VirtualDom$lazy6;
var $canopy$virtual_dom$VirtualDom$lazy7 = VirtualDomFFI.lazy7;
var $canopy$html$Html$Lazy$lazy7 = $canopy$virtual_dom$VirtualDom$lazy7;
var $canopy$virtual_dom$VirtualDom$lazy8 = VirtualDomFFI.lazy8;
var $canopy$html$Html$Lazy$lazy8 = $canopy$virtual_dom$VirtualDom$lazy8;
var $canopy$html$Html$legend = $canopy$virtual_dom$VirtualDom$node('legend');
var $canopy$html$Html$li = $canopy$virtual_dom$VirtualDom$node('li');
var $canopy$core$List$lift2 = $canopy$core$List$map2;
var $canopy$core$String$lineLengthStep = F2( function(w,acc){ return ( acc + $canopy$core$String$length( w));});
var $canopy$core$String$lineLength = function(wordList){var totalChars = A3( $canopy$core$List$foldl, $canopy$core$String$lineLengthStep,0, wordList);var spaces = $canopy$core$List$length( wordList) -1; return (( spaces <0)?0:( totalChars + spaces));};
var $canopy$core$String$lines = StringFFI.lines;
var $canopy$core$FFI$Validator$list = F3( function(elementValidator,path,values){ return ( A4( $canopy$core$FFI$Validator$validateList, elementValidator, path,0, values));});
var $canopy$html$Html$Attributes$list = $canopy$virtual_dom$VirtualDom$attribute('list');
var $canopy$json$Json$Encode$list = F2( function(func,entries){ return ( JsonFFI.wrap( A3( $canopy$core$List$foldl, JsonFFI.addEntry( func), JsonFFI.emptyArray( _Utils_Tuple0), entries)));});
var $canopy$browser$Browser$Navigation$load = function(url){ return ( A2( BrowserFFI.load, $canopy$core$Task$perform, url));};
var $canopy$core$Debug$log = DebugFFI.log;
var $canopy$html$Html$Attributes$loop = $canopy$html$Html$Attributes$boolProperty('loop');
var $canopy$html$Html$main_ = $canopy$virtual_dom$VirtualDom$node('main');
var $canopy$html$Html$Attributes$manifest = $canopy$virtual_dom$VirtualDom$attribute('manifest');
var $canopy$virtual_dom$VirtualDom$map = VirtualDomFFI.map;
var $canopy$html$Html$map = $canopy$virtual_dom$VirtualDom$map;
var $canopy$virtual_dom$VirtualDom$mapAttribute = VirtualDomFFI.mapAttribute;
var $canopy$html$Html$Attributes$map = $canopy$virtual_dom$VirtualDom$mapAttribute;
var $canopy$core$Maybe$map = F2( function(f,maybe){if ( maybe.$ ==='Just' ){var value = maybe.a; return ( $canopy$core$Maybe$Just( f( value)));} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$Platform$Cmd$map = PlatformFFI.map;
var $canopy$core$Platform$Sub$map = PlatformFFI.map;
var $canopy$core$Result$map = F2( function(func,ra){if ( ra.$ ==='Ok' ){var a = ra.a; return ( $canopy$core$Result$Ok( func( a)));} else{var e = ra.a; return ( $canopy$core$Result$Err( e));}});
var $canopy$core$Set$mapHelper = F3( function(func,x,xs){ return ( A2( $canopy$core$List$cons, func( x), xs));});
var $canopy$core$Set$map = F2( function(func,set){ return ( $canopy$core$Set$fromList( A3( $canopy$core$Set$foldl, $canopy$core$Set$mapHelper( func), _List_Nil, set)));});
var $canopy$core$String$map = StringFFI.map;
var $canopy$url$Url$Parser$mapState = F2( function(func,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited; return ( A5( $canopy$url$Url$Parser$State, visited, unvisited, params, frag, func( value)));});
var $canopy$url$Url$Parser$mapStep = F3( function(subValue,parseArg,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited; return ( A2( $canopy$core$List$map, $canopy$url$Url$Parser$mapState( value), parseArg( A5( $canopy$url$Url$Parser$State, visited, unvisited, params, frag, subValue))));});
var $canopy$url$Url$Parser$map = F2( function(subValue,_v0){var parseArg = _v0.a; return ( $canopy$url$Url$Parser$Parser( A2( $canopy$url$Url$Parser$mapStep, subValue, parseArg)));});
var $canopy$url$Url$Parser$Query$mapStep = F3( function(func,a,dict){ return ( func( a( dict)));});
var $canopy$url$Url$Parser$Query$map = F2( function(func,_v0){var a = _v0.a; return ( $canopy$url$Url$Parser$Internal$Parser( A2( $canopy$url$Url$Parser$Query$mapStep, func, a)));});
var $canopy$core$Array$map2 = F3( function(fn,a,b){ return ( $canopy$core$Array$fromList( A3( $canopy$core$List$map2, fn, $canopy$core$Array$toList( a), $canopy$core$Array$toList( b))));});
var $canopy$json$Json$Decode$map2 = JsonFFI.map2;
var $canopy$core$Maybe$map2 = F3( function(func,ma,mb){if ( ma.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var a = ma.a;if ( mb.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var b = mb.a; return ( $canopy$core$Maybe$Just( A2( func, a, b)));}}});
var $canopy$core$Result$map2 = F3( function(func,ra,rb){if ( ra.$ ==='Err' ){var x = ra.a; return ( $canopy$core$Result$Err( x));} else{var a = ra.a;if ( rb.$ ==='Err' ){var x = rb.a; return ( $canopy$core$Result$Err( x));} else{var b = rb.a; return ( $canopy$core$Result$Ok( A2( func, a, b)));}}});
var $canopy$url$Url$Parser$Query$map2Step = F4( function(func,a,b,dict){ return ( A2( func, a( dict), b( dict)));});
var $canopy$url$Url$Parser$Query$map2 = F3( function(func,_v0,_v1){var a = _v0.a;var b = _v1.a; return ( $canopy$url$Url$Parser$Internal$Parser( A3( $canopy$url$Url$Parser$Query$map2Step, func, a, b)));});
var $canopy$json$Json$Decode$map3 = JsonFFI.map3;
var $canopy$core$List$map3 = ListFFI.map3;
var $canopy$core$Maybe$map3 = F4( function(func,ma,mb,mc){if ( ma.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var a = ma.a;if ( mb.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var b = mb.a;if ( mc.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var c = mc.a; return ( $canopy$core$Maybe$Just( A3( func, a, b, c)));}}}});
var $canopy$core$Result$map3 = F4( function(func,ra,rb,rc){if ( ra.$ ==='Err' ){var x = ra.a; return ( $canopy$core$Result$Err( x));} else{var a = ra.a;if ( rb.$ ==='Err' ){var x = rb.a; return ( $canopy$core$Result$Err( x));} else{var b = rb.a;if ( rc.$ ==='Err' ){var x = rc.a; return ( $canopy$core$Result$Err( x));} else{var c = rc.a; return ( $canopy$core$Result$Ok( A3( func, a, b, c)));}}}});
var $canopy$core$Task$map3Final = F4( function(func,a,b,c){ return ( $canopy$core$Task$succeed( A3( func, a, b, c)));});
var $canopy$core$Task$map3StepB = F4( function(func,taskC,a,b){ return ( A2( $canopy$core$Task$andThen, A3( $canopy$core$Task$map3Final, func, a, b), taskC));});
var $canopy$core$Task$map3StepA = F4( function(func,taskB,taskC,a){ return ( A2( $canopy$core$Task$andThen, A3( $canopy$core$Task$map3StepB, func, taskC, a), taskB));});
var $canopy$core$Task$map3 = F4( function(func,taskA,taskB,taskC){ return ( A2( $canopy$core$Task$andThen, A3( $canopy$core$Task$map3StepA, func, taskB, taskC), taskA));});
var $canopy$url$Url$Parser$Query$map3Step = F5( function(func,a,b,c,dict){ return ( A3( func, a( dict), b( dict), c( dict)));});
var $canopy$url$Url$Parser$Query$map3 = F4( function(func,_v0,_v1,_v2){var a = _v0.a;var b = _v1.a;var c = _v2.a; return ( $canopy$url$Url$Parser$Internal$Parser( A4( $canopy$url$Url$Parser$Query$map3Step, func, a, b, c)));});
var $canopy$json$Json$Decode$map4 = JsonFFI.map4;
var $canopy$core$List$map4 = ListFFI.map4;
var $canopy$core$Maybe$map4 = F5( function(func,ma,mb,mc,md){if ( ma.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var a = ma.a;if ( mb.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var b = mb.a;if ( mc.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var c = mc.a;if ( md.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var d = md.a; return ( $canopy$core$Maybe$Just( A4( func, a, b, c, d)));}}}}});
var $canopy$core$Result$map4 = F5( function(func,ra,rb,rc,rd){if ( ra.$ ==='Err' ){var x = ra.a; return ( $canopy$core$Result$Err( x));} else{var a = ra.a;if ( rb.$ ==='Err' ){var x = rb.a; return ( $canopy$core$Result$Err( x));} else{var b = rb.a;if ( rc.$ ==='Err' ){var x = rc.a; return ( $canopy$core$Result$Err( x));} else{var c = rc.a;if ( rd.$ ==='Err' ){var x = rd.a; return ( $canopy$core$Result$Err( x));} else{var d = rd.a; return ( $canopy$core$Result$Ok( A4( func, a, b, c, d)));}}}}});
var $canopy$core$Task$map4Final = F5( function(func,a,b,c,d){ return ( $canopy$core$Task$succeed( A4( func, a, b, c, d)));});
var $canopy$core$Task$map4StepC = F5( function(func,taskD,a,b,c){ return ( A2( $canopy$core$Task$andThen, A4( $canopy$core$Task$map4Final, func, a, b, c), taskD));});
var $canopy$core$Task$map4StepB = F5( function(func,taskC,taskD,a,b){ return ( A2( $canopy$core$Task$andThen, A4( $canopy$core$Task$map4StepC, func, taskD, a, b), taskC));});
var $canopy$core$Task$map4StepA = F5( function(func,taskB,taskC,taskD,a){ return ( A2( $canopy$core$Task$andThen, A4( $canopy$core$Task$map4StepB, func, taskC, taskD, a), taskB));});
var $canopy$core$Task$map4 = F5( function(func,taskA,taskB,taskC,taskD){ return ( A2( $canopy$core$Task$andThen, A4( $canopy$core$Task$map4StepA, func, taskB, taskC, taskD), taskA));});
var $canopy$url$Url$Parser$Query$map4Step = F6( function(func,a,b,c,d,dict){ return ( A4( func, a( dict), b( dict), c( dict), d( dict)));});
var $canopy$url$Url$Parser$Query$map4 = F5( function(func,_v0,_v1,_v2,_v3){var a = _v0.a;var b = _v1.a;var c = _v2.a;var d = _v3.a; return ( $canopy$url$Url$Parser$Internal$Parser( A5( $canopy$url$Url$Parser$Query$map4Step, func, a, b, c, d)));});
var $canopy$json$Json$Decode$map5 = JsonFFI.map5;
var $canopy$core$List$map5 = ListFFI.map5;
var $canopy$core$Maybe$map5 = F6( function(func,ma,mb,mc,md,me){if ( ma.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var a = ma.a;if ( mb.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var b = mb.a;if ( mc.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var c = mc.a;if ( md.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var d = md.a;if ( me.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var e = me.a; return ( $canopy$core$Maybe$Just( A5( func, a, b, c, d, e)));}}}}}});
var $canopy$core$Result$map5 = F6( function(func,ra,rb,rc,rd,re){if ( ra.$ ==='Err' ){var x = ra.a; return ( $canopy$core$Result$Err( x));} else{var a = ra.a;if ( rb.$ ==='Err' ){var x = rb.a; return ( $canopy$core$Result$Err( x));} else{var b = rb.a;if ( rc.$ ==='Err' ){var x = rc.a; return ( $canopy$core$Result$Err( x));} else{var c = rc.a;if ( rd.$ ==='Err' ){var x = rd.a; return ( $canopy$core$Result$Err( x));} else{var d = rd.a;if ( re.$ ==='Err' ){var x = re.a; return ( $canopy$core$Result$Err( x));} else{var e = re.a; return ( $canopy$core$Result$Ok( A5( func, a, b, c, d, e)));}}}}}});
var $canopy$core$Task$map5Final = F6( function(func,a,b,c,d,e){ return ( $canopy$core$Task$succeed( A5( func, a, b, c, d, e)));});
var $canopy$core$Task$map5StepD = F6( function(func,taskE,a,b,c,d){ return ( A2( $canopy$core$Task$andThen, A5( $canopy$core$Task$map5Final, func, a, b, c, d), taskE));});
var $canopy$core$Task$map5StepC = F6( function(func,taskD,taskE,a,b,c){ return ( A2( $canopy$core$Task$andThen, A5( $canopy$core$Task$map5StepD, func, taskE, a, b, c), taskD));});
var $canopy$core$Task$map5StepB = F6( function(func,taskC,taskD,taskE,a,b){ return ( A2( $canopy$core$Task$andThen, A5( $canopy$core$Task$map5StepC, func, taskD, taskE, a, b), taskC));});
var $canopy$core$Task$map5StepA = F6( function(func,taskB,taskC,taskD,taskE,a){ return ( A2( $canopy$core$Task$andThen, A5( $canopy$core$Task$map5StepB, func, taskC, taskD, taskE, a), taskB));});
var $canopy$core$Task$map5 = F6( function(func,taskA,taskB,taskC,taskD,taskE){ return ( A2( $canopy$core$Task$andThen, A5( $canopy$core$Task$map5StepA, func, taskB, taskC, taskD, taskE), taskA));});
var $canopy$url$Url$Parser$Query$map5Step = F7( function(func,a,b,c,d,e,dict){ return ( A5( func, a( dict), b( dict), c( dict), d( dict), e( dict)));});
var $canopy$url$Url$Parser$Query$map5 = F6( function(func,_v0,_v1,_v2,_v3,_v4){var a = _v0.a;var b = _v1.a;var c = _v2.a;var d = _v3.a;var e = _v4.a; return ( $canopy$url$Url$Parser$Internal$Parser( A6( $canopy$url$Url$Parser$Query$map5Step, func, a, b, c, d, e)));});
var $canopy$json$Json$Decode$map6 = JsonFFI.map6;
var $canopy$url$Url$Parser$Query$map6Step = F8( function(func,a,b,c,d,e,f,dict){ return ( A6( func, a( dict), b( dict), c( dict), d( dict), e( dict), f( dict)));});
var $canopy$url$Url$Parser$Query$map6 = F7( function(func,_v0,_v1,_v2,_v3,_v4,_v5){var a = _v0.a;var b = _v1.a;var c = _v2.a;var d = _v3.a;var e = _v4.a;var f = _v5.a; return ( $canopy$url$Url$Parser$Internal$Parser( A7( $canopy$url$Url$Parser$Query$map6Step, func, a, b, c, d, e, f)));});
var $canopy$json$Json$Decode$map7 = JsonFFI.map7;
var $canopy$url$Url$Parser$Query$map7Step = F9( function(func,a,b,c,d,e,f,g,dict){ return ( A7( func, a( dict), b( dict), c( dict), d( dict), e( dict), f( dict), g( dict)));});
var $canopy$url$Url$Parser$Query$map7 = F8( function(func,_v0,_v1,_v2,_v3,_v4,_v5,_v6){var a = _v0.a;var b = _v1.a;var c = _v2.a;var d = _v3.a;var e = _v4.a;var f = _v5.a;var g = _v6.a; return ( $canopy$url$Url$Parser$Internal$Parser( A8( $canopy$url$Url$Parser$Query$map7Step, func, a, b, c, d, e, f, g)));});
var $canopy$json$Json$Decode$map8 = JsonFFI.map8;
var $canopy$url$Url$Parser$Query$map8Step = function(func){ return ( function(a){ return ( function(b){ return ( function(c){ return ( function(d){ return ( function(e){ return ( function(f){ return ( function(g){ return ( function(h){ return ( function(dict){ return ( A8( func, a( dict), b( dict), c( dict), d( dict), e( dict), f( dict), g( dict), h( dict)));});});});});});});});});});};
var $canopy$url$Url$Parser$Query$map8 = F9( function(func,_v0,_v1,_v2,_v3,_v4,_v5,_v6,_v7){var a = _v0.a;var b = _v1.a;var c = _v2.a;var d = _v3.a;var e = _v4.a;var f = _v5.a;var g = _v6.a;var h = _v7.a; return ( $canopy$url$Url$Parser$Internal$Parser( A9( $canopy$url$Url$Parser$Query$map8Step, func, a, b, c, d, e, f, g, h)));});
var $canopy$core$List$mapAccuml = F3( function(fn,acc0,list){ return ( A4( $canopy$core$List$mapAccumlHelp, fn, acc0, _List_Nil, list));});
var $canopy$core$List$mapAccumr = F3( function(fn,acc,list){ return ( A4( $canopy$core$List$mapAccumrHelp, fn, acc, $canopy$core$List$reverse( list), _List_Nil));});
var $canopy$core$Result$mapBoth = F3( function(errFunc,okFunc,result){if ( result.$ ==='Ok' ){var a = result.a; return ( $canopy$core$Result$Ok( okFunc( a)));} else{var x = result.a; return ( $canopy$core$Result$Err( errFunc( x)));}});
var $canopy$core$Tuple$mapBoth = F3( function(funcA,funcB,_v0){var x = _v0.a;var y = _v0.b; return ( _Utils_Tuple2( funcA( x), funcB( y)));});
var $canopy$core$Result$mapError = F2( function(f,result){if ( result.$ ==='Ok' ){var v = result.a; return ( $canopy$core$Result$Ok( v));} else{var e = result.a; return ( $canopy$core$Result$Err( f( e)));}});
var $canopy$core$Task$mapError = F2( function(convert,task){ return ( A2( $canopy$core$Task$onError, A2( $canopy$core$Basics$composeL, $canopy$core$Task$fail, convert), task));});
var $canopy$core$Tuple$mapFirst = F2( function(func,_v0){var x = _v0.a;var y = _v0.b; return ( _Utils_Tuple2( func( x), y));});
var $canopy$core$Dict$mapKeysHelper = F4( function(func,k,v,d){ return ( A3( $canopy$core$Dict$insert, func( k), v, d));});
var $canopy$core$Dict$mapKeys = F2( function(func,dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$mapKeysHelper( func), $canopy$core$Dict$empty, dict));});
var $canopy$core$Tuple$mapSecond = F2( function(func,_v0){var x = _v0.a;var y = _v0.b; return ( _Utils_Tuple2( x, func( y)));});
var $canopy$core$Array$mapToListHelper = F3( function(fn,x,acc){ return ( A2( $canopy$core$List$cons, fn( x), acc));});
var $canopy$core$Array$mapToList = F2( function(fn,array){ return ( A3( $canopy$core$Array$foldr, $canopy$core$Array$mapToListHelper( fn), _List_Nil, array));});
var $canopy$core$FFI$mapValidated = F2( function(f,validated){if ( validated.$ ==='Valid' ){var a = validated.a; return ( $canopy$core$FFI$Valid( f( a)));} else{var err = validated.a; return ( $canopy$core$FFI$Invalid( err));}});
var $canopy$html$Html$mark = $canopy$virtual_dom$VirtualDom$node('mark');
var $canopy$html$Html$math = $canopy$virtual_dom$VirtualDom$node('math');
var $canopy$html$Html$Attributes$max = $canopy$virtual_dom$VirtualDom$attribute('max');
var $canopy$core$List$maxByHelper = F3( function(toKey,candidate,best){ return (( _Utils_cmp( toKey( candidate), toKey( best)) >0)? candidate: best);});
var $canopy$core$Basics$maxSafeInteger = BasicsFFI.maxSafeInteger;
var $canopy$core$List$maxWithHelper = F3( function(cmp,candidate,best){var _v0 = A2( cmp, candidate, best);if ( _v0.$ ==='GT' ) return ( candidate); else return ( best);});
var $canopy$core$List$maximum = function(list){if ( list.b ){var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$Basics$max, x, xs)));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$List$maximumBy = F2( function(toKey,list){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$List$maxByHelper( toKey), x, xs)));}});
var $canopy$core$List$maximumWith = F2( function(cmp,list){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$List$maxWithHelper( cmp), x, xs)));}});
var $canopy$html$Html$Attributes$maxlength = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'maxlength', $canopy$core$String$fromInt( n)));};
var $canopy$core$FFI$Validator$maybe = F3( function(valueValidator,path,maybeValue){if ( maybeValue.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else{var value = maybeValue.a; return ( A2( valueValidator, path +'.value', value));}});
var $canopy$json$Json$Decode$oneOf = JsonFFI.oneOf;
var $canopy$json$Json$Decode$maybe = function(decoder){ return ( $canopy$json$Json$Decode$oneOf( _List_fromArray([ A2( $canopy$json$Json$Decode$map, $canopy$core$Maybe$Just, decoder) , $canopy$json$Json$Decode$succeed( $canopy$core$Maybe$Nothing)])));};
var $canopy$html$Html$Attributes$media = $canopy$virtual_dom$VirtualDom$attribute('media');
var $canopy$core$Array$memberHelper = F3( function(target,x,acc){ return ( acc || _Utils_eq( x, target));});
var $canopy$core$Array$member = F2( function(target,array){ return ( A3( $canopy$core$Array$foldl, $canopy$core$Array$memberHelper( target),false, array));});
var $canopy$core$Set$member = F2( function(key,_v0){var dict = _v0.a; return ( A2( $canopy$core$Dict$member, key, dict));});
var $canopy$html$Html$menu = $canopy$virtual_dom$VirtualDom$node('menu');
var $canopy$html$Html$menuitem = $canopy$virtual_dom$VirtualDom$node('menuitem');
var $canopy$core$Result$merge = function(result){if ( result.$ ==='Ok' ){var a = result.a; return ( a);} else{var a = result.a; return ( a);}};
var $canopy$html$Html$meter = $canopy$virtual_dom$VirtualDom$node('meter');
var $canopy$html$Html$Attributes$method = $canopy$virtual_dom$VirtualDom$attribute('method');
var $canopy$core$Basics$min = F2( function(x,y){ return (( _Utils_cmp( x, y) <0)? x: y);});
var $canopy$html$Html$Attributes$min = $canopy$virtual_dom$VirtualDom$attribute('min');
var $canopy$core$List$minByHelper = F3( function(toKey,candidate,best){ return (( _Utils_cmp( toKey( candidate), toKey( best)) <0)? candidate: best);});
var $canopy$core$List$minWithHelper = F3( function(cmp,candidate,best){var _v0 = A2( cmp, candidate, best);if ( _v0.$ ==='LT' ) return ( candidate); else return ( best);});
var $canopy$core$List$minimum = function(list){if ( list.b ){var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$Basics$min, x, xs)));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$List$minimumBy = F2( function(toKey,list){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$List$minByHelper( toKey), x, xs)));}});
var $canopy$core$List$minimumWith = F2( function(cmp,list){if (! list.b ) return ( $canopy$core$Maybe$Nothing); else{var x = list.a;var xs = list.b; return ( $canopy$core$Maybe$Just( A3( $canopy$core$List$foldl, $canopy$core$List$minWithHelper( cmp), x, xs)));}});
var $canopy$html$Html$Attributes$minlength = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'minlength', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$Attributes$multiple = $canopy$html$Html$Attributes$boolProperty('multiple');
var $canopy$html$Html$Attributes$name = $canopy$virtual_dom$VirtualDom$attribute('name');
var $canopy$html$Html$nav = $canopy$virtual_dom$VirtualDom$node('nav');
var $canopy$virtual_dom$VirtualDom$noJavaScriptOrHtmlJson = VirtualDomFFI.noJavaScriptOrHtmlJson;
var $canopy$virtual_dom$VirtualDom$noJavaScriptOrHtmlUri = VirtualDomFFI.noJavaScriptOrHtmlUri;
var $canopy$virtual_dom$VirtualDom$noJavaScriptUri = VirtualDomFFI.noJavaScriptUri;
var $canopy$virtual_dom$VirtualDom$noScript = VirtualDomFFI.noScript;
var $canopy$html$Html$node = $canopy$virtual_dom$VirtualDom$node;
var $canopy$html$Html$Keyed$node = $canopy$virtual_dom$VirtualDom$keyedNode;
var $canopy$virtual_dom$VirtualDom$nodeNS = F2( function(namespace,tag){ return ( A2( VirtualDomFFI.nodeNS, namespace, VirtualDomFFI.noScript( tag)));});
var $canopy$core$String$nonBlank = function(str){ return ( $canopy$core$String$isBlank( str)? $canopy$core$Maybe$Nothing: $canopy$core$Maybe$Just( str));};
var $canopy$core$String$nonEmpty = function(str){ return ( $canopy$core$String$isEmpty( str)? $canopy$core$Maybe$Nothing: $canopy$core$Maybe$Just( str));};
var $canopy$core$Platform$Cmd$none = $canopy$core$Platform$Cmd$batch( _List_Nil);
var $canopy$core$Platform$Sub$none = $canopy$core$Platform$Sub$batch( _List_Nil);
var $canopy$virtual_dom$VirtualDom$text = VirtualDomFFI.text;
var $canopy$html$Html$text = $canopy$virtual_dom$VirtualDom$text;
var $canopy$html$Html$nothing = $canopy$html$Html$text('');
var $canopy$html$Html$Attributes$novalidate = $canopy$html$Html$Attributes$boolProperty('noValidate');
var $canopy$json$Json$Decode$null = JsonFFI.decodeNull;
var $canopy$json$Json$Encode$null = JsonFFI.encodeNull;
var $canopy$core$FFI$Validator$nullable = F4( function(defaultValue,validator,path,value){ return ( A2( validator, path, value));});
var $canopy$json$Json$Decode$nullable = function(decoder){ return ( $canopy$json$Json$Decode$oneOf( _List_fromArray([ $canopy$json$Json$Decode$null( $canopy$core$Maybe$Nothing) , A2( $canopy$json$Json$Decode$map, $canopy$core$Maybe$Just, decoder)])));};
var $canopy$time$Time$numberToMonth = function(n){ switch( n){ case 1 : return ( $canopy$time$Time$Jan); case 2 : return ( $canopy$time$Time$Feb); case 3 : return ( $canopy$time$Time$Mar); case 4 : return ( $canopy$time$Time$Apr); case 5 : return ( $canopy$time$Time$May); case 6 : return ( $canopy$time$Time$Jun); case 7 : return ( $canopy$time$Time$Jul); case 8 : return ( $canopy$time$Time$Aug); case 9 : return ( $canopy$time$Time$Sep); case 10 : return ( $canopy$time$Time$Oct); case 11 : return ( $canopy$time$Time$Nov); default : return ( $canopy$time$Time$Dec);}};
var $canopy$time$Time$numberToWeekday = function(n){ switch( n){ case 0 : return ( $canopy$time$Time$Thu); case 1 : return ( $canopy$time$Time$Fri); case 2 : return ( $canopy$time$Time$Sat); case 3 : return ( $canopy$time$Time$Sun); case 4 : return ( $canopy$time$Time$Mon); case 5 : return ( $canopy$time$Time$Tue); default : return ( $canopy$time$Time$Wed);}};
var $canopy$html$Html$object = $canopy$virtual_dom$VirtualDom$node('object');
var $canopy$json$Json$Encode$object = function(pairs){ return ( JsonFFI.wrap( A3( $canopy$core$List$foldl, $canopy$json$Json$Encode$addFieldFromPair, JsonFFI.emptyObject( _Utils_Tuple0), pairs)));};
var $canopy$html$Html$ol = $canopy$virtual_dom$VirtualDom$node('ol');
var $canopy$html$Html$Keyed$ol = $canopy$html$Html$Keyed$node('ol');
var $canopy$html$Html$Events$on = F2( function(event,decoder){ return ( A2( $canopy$virtual_dom$VirtualDom$on, event, $canopy$virtual_dom$VirtualDom$Normal( decoder)));});
var $canopy$html$Html$Events$onBlur = function(msg){ return ( A2( $canopy$html$Html$Events$on,'blur', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$targetChecked = A2( $canopy$json$Json$Decode$at, _List_fromArray(['target' ,'checked']), $canopy$json$Json$Decode$bool);
var $canopy$html$Html$Events$onCheck = function(tagger){ return ( A2( $canopy$html$Html$Events$on,'change', A2( $canopy$json$Json$Decode$map, tagger, $canopy$html$Html$Events$targetChecked)));};
var $canopy$html$Html$Events$onClick = function(msg){ return ( A2( $canopy$html$Html$Events$on,'click', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onDoubleClick = function(msg){ return ( A2( $canopy$html$Html$Events$on,'dblclick', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onFocus = function(msg){ return ( A2( $canopy$html$Html$Events$on,'focus', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$stopPropagationOn = F2( function(event,decoder){ return ( A2( $canopy$virtual_dom$VirtualDom$on, event, $canopy$virtual_dom$VirtualDom$MayStopPropagation( decoder)));});
var $canopy$json$Json$Decode$string = JsonFFI.decodeString;
var $canopy$html$Html$Events$targetValue = A2( $canopy$json$Json$Decode$at, _List_fromArray(['target' ,'value']), $canopy$json$Json$Decode$string);
var $canopy$html$Html$Events$onInput = function(tagger){ return ( A2( $canopy$html$Html$Events$stopPropagationOn,'input', A2( $canopy$json$Json$Decode$map, $canopy$html$Html$Events$alwaysStop, A2( $canopy$json$Json$Decode$map, tagger, $canopy$html$Html$Events$targetValue))));};
var $canopy$html$Html$Events$onMouseDown = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mousedown', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onMouseEnter = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mouseenter', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onMouseLeave = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mouseleave', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onMouseOut = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mouseout', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onMouseOver = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mouseover', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$onMouseUp = function(msg){ return ( A2( $canopy$html$Html$Events$on,'mouseup', $canopy$json$Json$Decode$succeed( msg)));};
var $canopy$html$Html$Events$preventDefaultOn = F2( function(event,decoder){ return ( A2( $canopy$virtual_dom$VirtualDom$on, event, $canopy$virtual_dom$VirtualDom$MayPreventDefault( decoder)));});
var $canopy$html$Html$Events$onSubmit = function(msg){ return ( A2( $canopy$html$Html$Events$preventDefaultOn,'submit', A2( $canopy$json$Json$Decode$map, $canopy$html$Html$Events$alwaysPreventDefault, $canopy$json$Json$Decode$succeed( msg))));};
var $canopy$url$Url$Parser$unwrapAndApply = F2( function(state,_v0){var parser = _v0.a; return ( parser( state));});
var $canopy$url$Url$Parser$oneOfStep = F2( function(parsers,state){ return ( A2( $canopy$core$List$concatMap, $canopy$url$Url$Parser$unwrapAndApply( state), parsers));});
var $canopy$url$Url$Parser$oneOf = function(parsers){ return ( $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$oneOfStep( parsers)));};
var $canopy$json$Json$Decode$oneOrMoreHelp = F2( function(toValue,xs){if (! xs.b ) return ( $canopy$json$Json$Decode$fail('a ARRAY with at least ONE element')); else{var y = xs.a;var ys = xs.b; return ( $canopy$json$Json$Decode$succeed( A2( toValue, y, ys)));}});
var $canopy$json$Json$Decode$oneOrMore = F2( function(toValue,decoder){ return ( A2( $canopy$json$Json$Decode$andThen, $canopy$json$Json$Decode$oneOrMoreHelp( toValue), $canopy$json$Json$Decode$list( decoder)));});
var $canopy$html$Html$optgroup = $canopy$virtual_dom$VirtualDom$node('optgroup');
var $canopy$html$Html$option = $canopy$virtual_dom$VirtualDom$node('option');
var $canopy$core$Bitwise$or = BitwiseFFI.or;
var $canopy$core$Maybe$or = F2( function(first,second){if ( first.$ ==='Just' ) return ( first); else return ( second);});
var $canopy$core$Result$or = F2( function(first,second){if ( first.$ ==='Ok' ) return ( first); else return ( second);});
var $canopy$core$Maybe$orElse = F2( function(fallback,primary){if ( primary.$ ==='Just' ) return ( primary); else return ( fallback);});
var $canopy$core$Result$orElse = F2( function(fallback,primary){if ( primary.$ ==='Ok' ) return ( primary); else return ( fallback);});
var $canopy$core$Maybe$orLazy = F2( function(thunk,maybe){if ( maybe.$ ==='Just' ) return ( maybe); else return ( thunk( _Utils_Tuple0));});
var $canopy$core$Result$orLazy = F2( function(fallback,primary){if ( primary.$ ==='Ok' ) return ( primary); else return ( fallback( _Utils_Tuple0));});
var $canopy$html$Html$output = $canopy$virtual_dom$VirtualDom$node('output');
var $canopy$html$Html$p = $canopy$virtual_dom$VirtualDom$node('p');
var $canopy$core$String$repeat = F2( function(n,chunk){ return ( A3( $canopy$core$String$repeatHelp, n,'', chunk));});
var $canopy$core$String$pad = F3( function(n,_char,string){var half =( n - $canopy$core$String$length( string)) /2; return ( _Utils_ap( A2( $canopy$core$String$repeat, $canopy$core$Basics$ceiling( half), $canopy$core$String$fromChar( _char)), _Utils_ap( string, A2( $canopy$core$String$repeat, $canopy$core$Basics$floor( half), $canopy$core$String$fromChar( _char)))));});
var $canopy$core$String$padLeft = F3( function(n,_char,string){ return ( _Utils_ap( A2( $canopy$core$String$repeat, n - $canopy$core$String$length( string), $canopy$core$String$fromChar( _char)), string));});
var $canopy$core$String$padRight = F3( function(n,_char,string){ return ( _Utils_ap( string, A2( $canopy$core$String$repeat, n - $canopy$core$String$length( string), $canopy$core$String$fromChar( _char))));});
var $canopy$core$Tuple$pair = F2( function(a,b){ return ( _Utils_Tuple2( a, b));});
var $canopy$html$Html$param = $canopy$virtual_dom$VirtualDom$node('param');
var $canopy$url$Url$Parser$preparePath = function(path){var _v0 = A2( $canopy$core$String$split,'/', path);if ( _v0.b && _v0.a ==='' ){var segments = _v0.b; return ( $canopy$url$Url$Parser$removeFinalEmpty( segments));} else{var segments = _v0; return ( $canopy$url$Url$Parser$removeFinalEmpty( segments));}};
var $canopy$url$Url$Parser$prepareQuery = function(maybeQuery){if ( maybeQuery.$ ==='Nothing' ) return ( $canopy$core$Dict$empty); else{var qry = maybeQuery.a; return ( A3( $canopy$core$List$foldr, $canopy$url$Url$Parser$addParam, $canopy$core$Dict$empty, A2( $canopy$core$String$split,'&', qry)));}};
var $canopy$url$Url$Parser$parse = F2( function(_v0,url){var parser = _v0.a; return ( $canopy$url$Url$Parser$getFirstMatch( parser( A5( $canopy$url$Url$Parser$State, _List_Nil, $canopy$url$Url$Parser$preparePath( url.path), $canopy$url$Url$Parser$prepareQuery( url.query), url.fragment, $canopy$core$Basics$identity))));});
var $canopy$core$Dict$partitionHelper = F4( function(isGood,key,value,_v0){var t1 = _v0.a;var t2 = _v0.b; return ( A2( isGood, key, value)? _Utils_Tuple2( A3( $canopy$core$Dict$insert, key, value, t1), t2): _Utils_Tuple2( t1, A3( $canopy$core$Dict$insert, key, value, t2)));});
var $canopy$core$Dict$partition = F2( function(isGood,dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$partitionHelper( isGood), _Utils_Tuple2( $canopy$core$Dict$empty, $canopy$core$Dict$empty), dict));});
var $canopy$core$Result$partition = function(results){ return ( A3( $canopy$core$Result$partitionHelp, results, _List_Nil, _List_Nil));};
var $canopy$core$Set$partitionHelper = F3( function(isGood,key,_v0){ return ( isGood( key));});
var $canopy$core$Set$partition = F2( function(isGood,_v0){var dict = _v0.a;var _v1 = A2( $canopy$core$Dict$partition, $canopy$core$Set$partitionHelper( isGood), dict);var dict1 = _v1.a;var dict2 = _v1.b; return ( _Utils_Tuple2( $canopy$core$Set$Set_elm_builtin( dict1), $canopy$core$Set$Set_elm_builtin( dict2)));});
var $canopy$html$Html$Attributes$pattern = $canopy$virtual_dom$VirtualDom$attribute('pattern');
var $canopy$core$FFI$Validator$permissive = F3( function(validator,path,value){var _v0 = A2( validator, path, value);if ( _v0.$ ==='Nothing' ) return ( $canopy$core$Maybe$Nothing); else return ( $canopy$core$Maybe$Nothing);});
var $canopy$html$Html$Attributes$ping = $canopy$virtual_dom$VirtualDom$attribute('ping');
var $canopy$html$Html$Attributes$placeholder = $canopy$virtual_dom$VirtualDom$attribute('placeholder');
var $canopy$time$Time$posixToMillis = function(_v0){var millis = _v0.a; return ( millis);};
var $canopy$html$Html$Attributes$poster = $canopy$virtual_dom$VirtualDom$attribute('poster');
var $canopy$core$Basics$pow = BasicsFFI.pow;
var $canopy$html$Html$pre = $canopy$virtual_dom$VirtualDom$node('pre');
var $canopy$html$Html$Attributes$preload = $canopy$virtual_dom$VirtualDom$attribute('preload');
var $canopy$core$List$product = function(numbers){ return ( A3( $canopy$core$List$foldl, $canopy$core$Basics$mul,1, numbers));};
var $canopy$html$Html$progress = $canopy$virtual_dom$VirtualDom$node('progress');
var $canopy$html$Html$Attributes$property = $canopy$virtual_dom$VirtualDom$property;
var $canopy$html$Html$Attributes$pubdate = $canopy$virtual_dom$VirtualDom$attribute('pubdate');
var $canopy$browser$Browser$Navigation$pushUrl = F2( function(key,url){ return ( A3( BrowserFFI.pushUrl, $canopy$core$Task$perform, key, url));});
var $canopy$html$Html$q = $canopy$virtual_dom$VirtualDom$node('q');
var $canopy$url$Url$Parser$queryStep = F2( function(queryParser,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited; return ( _List_fromArray([ A5( $canopy$url$Url$Parser$State, visited, unvisited, params, frag, value( queryParser( params)))]));});
var $canopy$url$Url$Parser$query = function(_v0){var queryParser = _v0.a; return ( $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$queryStep( queryParser)));};
var $canopy$url$Url$Builder$queryParam = F2( function(key,value){ return ( $canopy$url$Url$percentEncode( key) +('=' + $canopy$url$Url$percentEncode( value)));});
var $canopy$url$Url$Builder$queryParamFromPair = function(_v0){var key = _v0.a;var value = _v0.b; return ( $canopy$url$Url$percentEncode( key) +('=' + $canopy$url$Url$percentEncode( value)));};
var $canopy$url$Url$Builder$queryParams = function(pairs){ return ( A2( $canopy$core$String$join,'&', A2( $canopy$core$List$map, $canopy$url$Url$Builder$queryParamFromPair, pairs)));};
var $canopy$url$Url$Parser$slashStep = F3( function(parseBefore,parseAfter,state){ return ( A2( $canopy$core$List$concatMap, parseAfter, parseBefore( state)));});
var $canopy$url$Url$Parser$slash = F2( function(_v0,_v1){var parseBefore = _v0.a;var parseAfter = _v1.a; return ( $canopy$url$Url$Parser$Parser( A2( $canopy$url$Url$Parser$slashStep, parseBefore, parseAfter)));});
var $canopy$url$Url$Parser$questionMark = F2( function(parser,queryParser){ return ( A2( $canopy$url$Url$Parser$slash, parser, $canopy$url$Url$Parser$query( queryParser)));});
var $canopy$core$Basics$radians = function(angleInRadians){ return ( angleInRadians);};
var $canopy$html$Html$Attributes$readonly = $canopy$html$Html$Attributes$boolProperty('readOnly');
var $canopy$core$FFI$Validator$record = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$html$Html$Attributes$rel = $canopy$virtual_dom$VirtualDom$attribute('rel');
var $canopy$url$Url$Builder$relative = F2( function(pathSegments,parameters){ return ( _Utils_ap( A2( $canopy$core$String$join,'/', pathSegments), $canopy$url$Url$Builder$toQuery( parameters)));});
var $canopy$browser$Browser$Navigation$reload = A2( BrowserFFI.reload, $canopy$core$Task$perform,false);
var $canopy$browser$Browser$Navigation$reloadAndSkipCache = A2( BrowserFFI.reload, $canopy$core$Task$perform,true);
var $canopy$core$Set$remove = F2( function(key,_v0){var dict = _v0.a; return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$remove, key, dict)));});
var $canopy$core$Array$removeAt = F2( function(index,array){var len = $canopy$core$Array$length( array); return (( index <0 || _Utils_cmp( index, len) >-1)? array: A2( $canopy$core$Array$append, A3( $canopy$core$Array$slice,0, index, array), A3( $canopy$core$Array$slice, index +1, len, array)));});
var $canopy$core$List$removeAt = F2( function(i,list){if ( i <0 ){ return ( list);} else{var front = A2( $canopy$core$List$take, i, list);var back = A2( $canopy$core$List$drop, i +1, list); return (( _Utils_cmp( $canopy$core$List$length( front), i) <0)? list: A2( $canopy$core$List$append, front, back));}});
var $canopy$core$String$removeAt = F3( function(start,len,str){ return ( _Utils_ap( A2( $canopy$core$String$left, start, str), A2( $canopy$core$String$dropLeft, start + len, str)));});
var $canopy$core$Dict$removeMany = F2( function(keyList,dict){ return ( A3( $canopy$core$List$foldl, $canopy$core$Dict$remove, dict, keyList));});
var $canopy$url$Url$removeQueryParam = F2( function(key,url){var _v0 = url.query;if ( _v0.$ ==='Nothing' ) return ( url); else{var queryString = _v0.a;var params = $canopy$url$Url$splitQueryParams( queryString);var encodedKey = $canopy$url$Url$percentEncode( key);var filtered = A2( $canopy$core$List$filter, function(pair){ return (! _Utils_eq( $canopy$url$Url$paramKey( pair), encodedKey));}, params);if (! filtered.b ) return ( _Utils_update( url,{query : $canopy$core$Maybe$Nothing})); else return ( _Utils_update( url,{query : $canopy$core$Maybe$Just( $canopy$url$Url$joinQueryParams( filtered))}));}});
var $canopy$core$Dict$removeWhenHelper = F4( function(pred,k,v,d){ return ( A2( pred, k, v)? d: A3( $canopy$core$Dict$insert, k, v, d));});
var $canopy$core$Dict$removeWhen = F2( function(pred,dict){ return ( A3( $canopy$core$Dict$foldl, $canopy$core$Dict$removeWhenHelper( pred), $canopy$core$Dict$empty, dict));});
var $canopy$core$Array$repeatHelper = F2( function(e,_v0){ return ( e);});
var $canopy$core$Array$repeat = F2( function(n,e){ return ( A2( $canopy$core$Array$initialize, n, $canopy$core$Array$repeatHelper( e)));});
var $canopy$core$List$replaceIfHelper = F3( function(pred,replacement,x){ return ( pred( x)? replacement: x);});
var $canopy$core$List$replaceIf = F3( function(pred,replacement,list){ return ( A2( $canopy$core$List$map, A2( $canopy$core$List$replaceIfHelper, pred, replacement), list));});
var $canopy$core$String$replaceSlice = F4( function(replacement,start,end,str){ return ( _Utils_ap( A2( $canopy$core$String$left, start, str), _Utils_ap( replacement, A2( $canopy$core$String$dropLeft, end, str))));});
var $canopy$browser$Browser$Navigation$replaceUrl = F2( function(key,url){ return ( A3( BrowserFFI.replaceUrl, $canopy$core$Task$perform, key, url));});
var $canopy$html$Html$Attributes$required = $canopy$html$Html$Attributes$boolProperty('required');
var $canopy$core$FFI$Validator$result = F4( function(errValidator,okValidator,path,resultValue){if ( resultValue.$ ==='Ok' ){var value = resultValue.a; return ( A2( okValidator, path +'.ok', value));} else{var err = resultValue.a; return ( A2( errValidator, path +'.err', err));}});
var $canopy$core$Array$reverse = function(array){ return ( $canopy$core$Array$fromList( $canopy$core$List$reverse( $canopy$core$Array$toList( array))));};
var $canopy$core$String$reverse = StringFFI.reverse;
var $canopy$core$List$reverseMapHelper = F3( function(fn,x,acc){ return ( A2( $canopy$core$List$cons, fn( x), acc));});
var $canopy$core$List$reverseMap = F2( function(fn,list){ return ( A3( $canopy$core$List$foldl, $canopy$core$List$reverseMapHelper( fn), _List_Nil, list));});
var $canopy$html$Html$Attributes$reversed = $canopy$html$Html$Attributes$boolProperty('reversed');
var $canopy$core$String$right = F2( function(n,string){ return (( n <1)?'': A3( $canopy$core$String$slice,- n, $canopy$core$String$length( string), string));});
var $canopy$core$Basics$round = BasicsFFI.round;
var $canopy$html$Html$Attributes$rows = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'rows', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$Attributes$rowspan = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'rowspan', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$rp = $canopy$virtual_dom$VirtualDom$node('rp');
var $canopy$html$Html$rt = $canopy$virtual_dom$VirtualDom$node('rt');
var $canopy$html$Html$ruby = $canopy$virtual_dom$VirtualDom$node('ruby');
var $canopy$html$Html$s = $canopy$virtual_dom$VirtualDom$node('s');
var $canopy$url$Url$Parser$sStep = F2( function(str,_v0){var value = _v0.value;var frag = _v0.frag;var params = _v0.params;var unvisited = _v0.unvisited;var visited = _v0.visited;if (! unvisited.b ) return ( _List_Nil); else{var next = unvisited.a;var rest = unvisited.b; return ( _Utils_eq( next, str)? _List_fromArray([ A5( $canopy$url$Url$Parser$State, A2( $canopy$core$List$cons, next, visited), rest, params, frag, value)]): _List_Nil);}});
var $canopy$url$Url$Parser$s = function(str){ return ( $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$sStep( str)));};
var $canopy$html$Html$samp = $canopy$virtual_dom$VirtualDom$node('samp');
var $canopy$browser$Browser$sandboxInit = F2( function(model,_v0){ return ( _Utils_Tuple2( model, $canopy$core$Platform$Cmd$none));});
var $canopy$browser$Browser$sandboxSubscriptions = function(_v0){ return ( $canopy$core$Platform$Sub$none);};
var $canopy$browser$Browser$sandboxUpdate = F3( function(update,msg,model){ return ( _Utils_Tuple2( A2( update, msg, model), $canopy$core$Platform$Cmd$none));});
var $canopy$browser$Browser$sandbox = function(impl){ return ( A4( BrowserFFI.element, $canopy$browser$Browser$sandboxInit( impl.init), impl.view, $canopy$browser$Browser$sandboxUpdate( impl.update), $canopy$browser$Browser$sandboxSubscriptions));};
var $canopy$html$Html$Attributes$sandbox = $canopy$virtual_dom$VirtualDom$attribute('sandbox');
var $canopy$core$List$scanl = F3( function(fn,acc,list){ return ( $canopy$core$List$reverse( A4( $canopy$core$List$scanlHelper, fn, acc, list, _List_Nil)));});
var $canopy$html$Html$Attributes$scope = $canopy$virtual_dom$VirtualDom$attribute('scope');
var $canopy$html$Html$section = $canopy$virtual_dom$VirtualDom$node('section');
var $canopy$html$Html$select = $canopy$virtual_dom$VirtualDom$node('select');
var $canopy$html$Html$Attributes$selected = $canopy$html$Html$Attributes$boolProperty('selected');
var $canopy$core$Array$set = F3( function(index,value,array){var len = array.a;var startShift = array.b;var tree = array.c;var tail = array.d; return (( index <0 || _Utils_cmp( index, len) >-1)? array:( _Utils_cmp( index, $canopy$core$Array$tailIndex( len)) >-1)? A4( $canopy$core$Array$Array_elm_builtin, len, startShift, tree, A3( $canopy$core$Elm$JsArray$unsafeSet, $canopy$core$Array$bitMask & index, value, tail)): A4( $canopy$core$Array$Array_elm_builtin, len, startShift, A4( $canopy$core$Array$setHelp, startShift, index, value, tree), tail));});
var $canopy$json$Json$Encode$set = F2( function(func,entries){ return ( JsonFFI.wrap( A3( $canopy$core$Set$foldl, JsonFFI.addEntry( func), JsonFFI.emptyArray( _Utils_Tuple0), entries)));});
var $canopy$core$List$setAtHelper = F2( function(value,_v0){ return ( value);});
var $canopy$core$List$updateAt = F3( function(i,fn,list){if ( i <0 ){ return ( list);} else{var front = A2( $canopy$core$List$take, i, list);var back = A2( $canopy$core$List$drop, i, list);if ( back.b ){var x = back.a;var xs = back.b; return (( _Utils_cmp( $canopy$core$List$length( front), i) <0)? list: A2( $canopy$core$List$append, front, A2( $canopy$core$List$cons, fn( x), xs)));} else return ( list);}});
var $canopy$core$List$setAt = F3( function(i,value,list){ return ( A3( $canopy$core$List$updateAt, i, $canopy$core$List$setAtHelper( value), list));});
var $canopy$url$Url$setQueryParam = F3( function(key,value,url){var encodedValue = $canopy$url$Url$percentEncode( value);var encodedKey = $canopy$url$Url$percentEncode( key);var newPair = encodedKey +('=' + encodedValue);var _v0 = url.query;if ( _v0.$ ==='Nothing' ) return ( _Utils_update( url,{query : $canopy$core$Maybe$Just( newPair)})); else{var queryString = _v0.a;var params = $canopy$url$Url$splitQueryParams( queryString);var replaced = A3( $canopy$url$Url$replaceParam, encodedKey, encodedValue, params); return ( _Utils_update( url,{query : $canopy$core$Maybe$Just( $canopy$url$Url$joinQueryParams( replaced))}));}});
var $canopy$html$Html$Attributes$shape = $canopy$virtual_dom$VirtualDom$attribute('shape');
var $canopy$core$Dict$singleton = F2( function(key,value){ return ( A5( $canopy$core$Dict$RBNode_elm_builtin, $canopy$core$Dict$Black, key, value, $canopy$core$Dict$RBEmpty_elm_builtin, $canopy$core$Dict$RBEmpty_elm_builtin));});
var $canopy$core$List$singleton = function(value){ return ( _List_fromArray([ value]));};
var $canopy$core$Set$singleton = function(key){ return ( $canopy$core$Set$Set_elm_builtin( A2( $canopy$core$Dict$singleton, key, _Utils_Tuple0)));};
var $canopy$core$Dict$size = function(dict){ return ( A2( $canopy$core$Dict$sizeHelp,0, dict));};
var $canopy$html$Html$Attributes$size = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'size', $canopy$core$String$fromInt( n)));};
var $canopy$core$Set$size = function(_v0){var dict = _v0.a; return ( $canopy$core$Dict$size( dict));};
var $canopy$core$Process$sleep = ProcessFFI.sleep;
var $canopy$core$Array$sliceFrom = F2( function(start,array){ return ( A3( $canopy$core$Array$slice, start, $canopy$core$Array$length( array), array));});
var $canopy$core$Array$sliceUntil = F2( function(end,array){ return ( A3( $canopy$core$Array$slice,0, end, array));});
var $canopy$html$Html$small = $canopy$virtual_dom$VirtualDom$node('small');
var $canopy$core$String$softEllipsis = F2( function(maxLen,str){if ( _Utils_cmp( $canopy$core$String$length( str), maxLen) <1 ){ return ( str);} else{if ( maxLen <=3 ){ return ( A2( $canopy$core$String$left, maxLen,'...'));} else{var truncated = A2( $canopy$core$String$left, maxLen -3, str);var lastSpaceIdx = $canopy$core$String$findLastSpace( truncated); return (( lastSpaceIdx <=0)?( A2( $canopy$core$String$left, maxLen -3, str) +'...'):( A2( $canopy$core$String$left, lastSpaceIdx, truncated) +'...'));}}});
var $canopy$core$String$wrapWordStep = F3( function(width,word,acc){if (! acc.b ) return ( _List_fromArray([ _List_fromArray([ word])])); else{var currentLine = acc.a;var restLines = acc.b;var wordLen = $canopy$core$String$length( word);var currentLen = $canopy$core$String$lineLength( currentLine);var newLen =(! currentLen)? wordLen:( currentLen +1 + wordLen); return (( _Utils_cmp( newLen, width) <1)? A2( $canopy$core$List$cons, A2( $canopy$core$List$cons, word, currentLine), restLines): A2( $canopy$core$List$cons, _List_fromArray([ word]), A2( $canopy$core$List$cons, currentLine, restLines)));}});
var $canopy$core$String$wrapWordsHelp = F2( function(width,wordList){ return ( $canopy$core$List$reverse( A2( $canopy$core$List$map, $canopy$core$String$joinReversedWords, A3( $canopy$core$List$foldl, $canopy$core$String$wrapWordStep( width), _List_Nil, wordList))));});
var $canopy$core$String$wrapWith = F3( function(separator,width,str){ return ( A2( $canopy$core$String$join, separator, A2( $canopy$core$String$wrapWordsHelp, width, $canopy$core$String$words( str))));});
var $canopy$core$String$softWrap = F2( function(width,str){ return ( A3( $canopy$core$String$wrapWith,'\n', width, str));});
var $canopy$core$List$sortBy = ListFFI.sortBy;
var $canopy$core$List$sort = function(xs){ return ( A2( $canopy$core$List$sortBy, $canopy$core$Basics$identity, xs));};
var $canopy$core$List$sortWith = ListFFI.sortWith;
var $canopy$core$Tuple$sortWith = F2( function(cmp,_v0){var x = _v0.a;var y = _v0.b;var _v1 = A2( cmp, x, y);if ( _v1.$ ==='GT' ) return ( _Utils_Tuple2( y, x)); else return ( _Utils_Tuple2( x, y));});
var $canopy$html$Html$source = $canopy$virtual_dom$VirtualDom$node('source');
var $canopy$html$Html$span = $canopy$virtual_dom$VirtualDom$node('span');
var $canopy$html$Html$Attributes$spellcheck = function(bool){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'spellcheck', $canopy$html$Html$Attributes$boolString( bool)));};
var $canopy$core$Array$splitAt = F2( function(index,array){ return ( _Utils_Tuple2( A2( $canopy$core$Array$sliceUntil, index, array), A2( $canopy$core$Array$sliceFrom, index, array)));});
var $canopy$core$List$splitWhen = F2( function(pred,list){ return ( A3( $canopy$core$List$splitWhenHelp, pred, _List_Nil, list));});
var $canopy$core$Basics$sqrt = BasicsFFI.sqrt;
var $canopy$html$Html$Attributes$src = $canopy$virtual_dom$VirtualDom$attribute('src');
var $canopy$html$Html$Attributes$srcdoc = $canopy$virtual_dom$VirtualDom$attribute('srcdoc');
var $canopy$html$Html$Attributes$srclang = $canopy$virtual_dom$VirtualDom$attribute('srclang');
var $canopy$html$Html$Attributes$start = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'start', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$static = $canopy$html$Html$map( $canopy$core$Basics$never);
var $canopy$html$Html$Attributes$step = $canopy$virtual_dom$VirtualDom$attribute('step');
var $canopy$core$List$step = F2( function(n,list){ return (( n <=0)? _List_Nil: A3( $canopy$core$List$stepHelp, n,0, list));});
var $canopy$core$FFI$Validator$string = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$json$Json$Encode$string = JsonFFI.wrap;
var $canopy$url$Url$Builder$string = F2( function(key,value){ return ( A2( $canopy$url$Url$Builder$QueryParameter, $canopy$url$Url$percentEncode( key), $canopy$url$Url$percentEncode( value)));});
var $canopy$url$Url$Parser$string = A2( $canopy$url$Url$Parser$custom,'STRING', $canopy$core$Maybe$Just);
var $canopy$url$Url$Parser$Query$stringListToMaybe = function(stringList){if ( stringList.b &&! stringList.b.b ){var str = stringList.a; return ( $canopy$core$Maybe$Just( str));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$url$Url$Parser$Query$string = function(key){ return ( A2( $canopy$url$Url$Parser$Query$custom, key, $canopy$url$Url$Parser$Query$stringListToMaybe));};
var $canopy$html$Html$Attributes$stringProperty = F2( function(key,string){ return ( A2( $canopy$virtual_dom$VirtualDom$property, key, $canopy$json$Json$Encode$string( string)));});
var $canopy$core$List$stripSuffix = F2( function(suffix,list){var _v0 = A2( $canopy$core$List$stripPrefix, $canopy$core$List$reverse( suffix), $canopy$core$List$reverse( list));if ( _v0.$ ==='Just' ){var rest = _v0.a; return ( $canopy$core$Maybe$Just( $canopy$core$List$reverse( rest)));} else return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$String$stripTags = function(str){ return ( $canopy$core$String$fromList( $canopy$core$List$reverse( A3( $canopy$core$String$stripTagsHelp,false, _List_Nil, $canopy$core$String$toList( str)))));};
var $canopy$html$Html$strong = $canopy$virtual_dom$VirtualDom$node('strong');
var $canopy$virtual_dom$VirtualDom$style = VirtualDomFFI.style;
var $canopy$html$Html$Attributes$style = $canopy$virtual_dom$VirtualDom$style;
var $canopy$core$Basics$sub = BasicsFFI.sub;
var $canopy$html$Html$sub = $canopy$virtual_dom$VirtualDom$node('sub');
var $canopy$core$List$sum = function(numbers){ return ( A3( $canopy$core$List$foldl, $canopy$core$Basics$add,0, numbers));};
var $canopy$html$Html$summary = $canopy$virtual_dom$VirtualDom$node('summary');
var $canopy$html$Html$sup = $canopy$virtual_dom$VirtualDom$node('sup');
var $canopy$core$String$surround = F2( function(wrapper,str){ return ( _Utils_ap( wrapper, _Utils_ap( str, wrapper)));});
var $canopy$core$Tuple$swap = function(_v0){var x = _v0.a;var y = _v0.b; return ( _Utils_Tuple2( y, x));};
var $canopy$core$List$swapAt = F3( function(i,j,list){var _v0 = _Utils_Tuple2( A2( $canopy$core$List$getAt, i, list), A2( $canopy$core$List$getAt, j, list));if ( _v0.a.$ ==='Just' && _v0.b.$ ==='Just' ){var vi = _v0.a.a;var vj = _v0.b.a; return ( A3( $canopy$core$List$setAt, j, vi, A3( $canopy$core$List$setAt, i, vj, list)));} else return ( list);});
var $canopy$core$Set$symmetricDifference = F2( function(s1,s2){ return ( A2( $canopy$core$Set$diff, A2( $canopy$core$Set$union, s1, s2), A2( $canopy$core$Set$intersect, s1, s2)));});
var $canopy$html$Html$Attributes$tabindex = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'tabIndex', $canopy$core$String$fromInt( n)));};
var $canopy$html$Html$table = $canopy$virtual_dom$VirtualDom$node('table');
var $canopy$core$List$tails = function(list){ return ( $canopy$core$List$reverse( A2( $canopy$core$List$tailsHelp, list, _List_Nil)));};
var $canopy$core$List$takeWhile = F2( function(pred,list){ return ( $canopy$core$List$reverse( A3( $canopy$core$List$takeWhileHelp, pred, _List_Nil, list)));});
var $canopy$core$Basics$tan = BasicsFFI.tan;
var $canopy$html$Html$Attributes$target = $canopy$virtual_dom$VirtualDom$attribute('target');
var $canopy$html$Html$tbody = $canopy$virtual_dom$VirtualDom$node('tbody');
var $canopy$html$Html$td = $canopy$virtual_dom$VirtualDom$node('td');
var $canopy$html$Html$textarea = $canopy$virtual_dom$VirtualDom$node('textarea');
var $canopy$html$Html$tfoot = $canopy$virtual_dom$VirtualDom$node('tfoot');
var $canopy$html$Html$th = $canopy$virtual_dom$VirtualDom$node('th');
var $canopy$html$Html$thead = $canopy$virtual_dom$VirtualDom$node('thead');
var $canopy$html$Html$time = $canopy$virtual_dom$VirtualDom$node('time');
var $canopy$html$Html$Attributes$title = $canopy$virtual_dom$VirtualDom$attribute('title');
var $canopy$time$Time$toAdjustedMinutes = F2( function(_v0,time){var defaultOffset = _v0.a;var eras = _v0.b; return ( A3( $canopy$time$Time$toAdjustedMinutesHelp, defaultOffset, A2( $canopy$time$Time$flooredDiv, $canopy$time$Time$posixToMillis( time),60000), eras));});
var $canopy$core$String$toCamelCase = function(str){var _v0 = $canopy$core$String$splitWords( str);if (! _v0.b ) return ''; else{var first = _v0.a;var rest = _v0.b; return ( _Utils_ap( $canopy$core$String$toLower( first), $canopy$core$String$concat( A2( $canopy$core$List$map, $canopy$core$String$capitalizeWord, rest))));}};
var $canopy$time$Time$toCivil = function(minutes){var rawDay = A2( $canopy$time$Time$flooredDiv, minutes,1440) +719468;var era =(( rawDay >=0)? rawDay:( rawDay -146096)) /146097 |0;var dayOfEra = rawDay - era *146097;var yearOfEra =( dayOfEra -( dayOfEra /1460 |0) +( dayOfEra /36524 |0) -( dayOfEra /146096 |0)) /365 |0;var dayOfYear = dayOfEra -(365 * yearOfEra +( yearOfEra /4 |0) -( yearOfEra /100 |0));var mp =(5 * dayOfYear +2) /153 |0;var month = mp +(( mp <10)?3:(-9));var year = yearOfEra + era *400; return ({day : dayOfYear -((153 * mp +2) /5 |0) +1,month : month,year : year +(( month <=2)?1:0)});};
var $canopy$time$Time$toDay = F2( function(zone,time){ return ( $canopy$time$Time$toCivil( A2( $canopy$time$Time$toAdjustedMinutes, zone, time)).day);});
var $canopy$core$String$toFloat = StringFFI.toFloat;
var $canopy$virtual_dom$VirtualDom$toHandlerInt = function(handler){ switch( handler.$){ case 'Normal' : return 0; case 'MayStopPropagation' : return 1; case 'MayPreventDefault' : return 2; default : return 3;}};
var $canopy$time$Time$toHour = F2( function(zone,time){ return ( A2( $canopy$core$Basics$modBy,24, A2( $canopy$time$Time$flooredDiv, A2( $canopy$time$Time$toAdjustedMinutes, zone, time),60)));});
var $canopy$core$String$toKebabCase = function(str){ return ( A2( $canopy$core$String$join,'-', A2( $canopy$core$List$map, $canopy$core$String$toLower, $canopy$core$String$splitWords( str))));};
var $canopy$core$Maybe$toList = function(maybe){if ( maybe.$ ==='Just' ){var value = maybe.a; return ( _List_fromArray([ value]));} else return ( _List_Nil);};
var $canopy$core$Set$toList = function(_v0){var dict = _v0.a; return ( $canopy$core$Dict$keys( dict));};
var $canopy$core$Char$toLocaleLower = CharFFI.toLocaleLower;
var $canopy$core$Char$toLocaleUpper = CharFFI.toLocaleUpper;
var $canopy$core$Result$toMaybe = function(result){if ( result.$ ==='Ok' ){var v = result.a; return ( $canopy$core$Maybe$Just( v));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$time$Time$toMillis = F2( function(_v0,time){ return ( A2( $canopy$core$Basics$modBy,1000, $canopy$time$Time$posixToMillis( time)));});
var $canopy$time$Time$toMinute = F2( function(zone,time){ return ( A2( $canopy$core$Basics$modBy,60, A2( $canopy$time$Time$toAdjustedMinutes, zone, time)));});
var $canopy$time$Time$toMonth = F2( function(zone,time){ return ( $canopy$time$Time$numberToMonth( $canopy$time$Time$toCivil( A2( $canopy$time$Time$toAdjustedMinutes, zone, time)).month));});
var $canopy$core$Basics$toPolar = function(_v0){var x = _v0.a;var y = _v0.b; return ( _Utils_Tuple2( $canopy$core$Basics$sqrt( x * x + y * y), A2( $canopy$core$Basics$atan2, y, x)));};
var $canopy$core$FFI$toResult = function(validated){if ( validated.$ ==='Valid' ){var a = validated.a; return ( $canopy$core$Result$Ok( a));} else{var err = validated.a; return ( $canopy$core$Result$Err( err));}};
var $canopy$time$Time$toSecond = F2( function(_v0,time){ return ( A2( $canopy$core$Basics$modBy,60, A2( $canopy$time$Time$flooredDiv, $canopy$time$Time$posixToMillis( time),1000)));});
var $canopy$core$String$toSnakeCase = function(str){ return ( A2( $canopy$core$String$join,'_', A2( $canopy$core$List$map, $canopy$core$String$toLower, $canopy$core$String$splitWords( str))));};
var $canopy$core$Debug$toString = DebugFFI.toString;
var $canopy$url$Url$toString = function(url){var http = function(){var _v0 = url.protocol;if ( _v0.$ ==='Http' ) return 'http://'; else return 'https://';}(); return ( A3( $canopy$url$Url$addPrefixed,'#', url.fragment, A3( $canopy$url$Url$addPrefixed,'?', url.query, _Utils_ap( A2( $canopy$url$Url$addPort, url.port_, _Utils_ap( http, url.host)), url.path))));};
var $canopy$core$String$toTitleCase = function(str){ return ( A2( $canopy$core$String$join,' ', A2( $canopy$core$List$map, $canopy$core$String$capitalizeWord, $canopy$core$String$words( str))));};
var $canopy$core$String$toUpper = StringFFI.toUpper;
var $canopy$time$Time$toWeekday = F2( function(zone,time){ return ( $canopy$time$Time$numberToWeekday( A2( $canopy$core$Basics$modBy,7, A2( $canopy$time$Time$flooredDiv, A2( $canopy$time$Time$toAdjustedMinutes, zone, time),1440))));});
var $canopy$time$Time$toYear = F2( function(zone,time){ return ( $canopy$time$Time$toCivil( A2( $canopy$time$Time$toAdjustedMinutes, zone, time)).year);});
var $canopy$core$Debug$todo = DebugFFI.todo;
var $canopy$core$Set$toggle = F2( function(value,set){ return ( A2( $canopy$core$Set$member, value, set)? A2( $canopy$core$Set$remove, value, set): A2( $canopy$core$Set$insert, value, set));});
var $canopy$url$Url$Parser$topStep = function(state){ return ( _List_fromArray([ state]));};
var $canopy$url$Url$Parser$top = $canopy$url$Url$Parser$Parser( $canopy$url$Url$Parser$topStep);
var $canopy$html$Html$tr = $canopy$virtual_dom$VirtualDom$node('tr');
var $canopy$html$Html$track = $canopy$virtual_dom$VirtualDom$node('track');
var $canopy$core$Maybe$traverse = F2( function(f,list){ return ( A3( $canopy$core$Maybe$traverseHelp, f, list, _List_Nil));});
var $canopy$core$String$trimLeft = StringFFI.trimLeft;
var $canopy$core$String$trimRight = StringFFI.trimRight;
var $canopy$core$Basics$truncate = BasicsFFI.truncate;
var $canopy$core$FFI$Validator$tuple2 = F4( function(validatorA,validatorB,path,_v0){var a = _v0.a;var b = _v0.b;var _v1 = A2( validatorA, path +'._0', a);if ( _v1.$ ==='Just' ){var err = _v1.a; return ( $canopy$core$Maybe$Just( err));} else return ( A2( validatorB, path +'._1', b));});
var $canopy$core$FFI$Validator$tuple3 = F5( function(validatorA,validatorB,validatorC,path,_v0){var a = _v0.a;var b = _v0.b;var c = _v0.c;var _v1 = A2( validatorA, path +'._0', a);if ( _v1.$ ==='Just' ){var err = _v1.a; return ( $canopy$core$Maybe$Just( err));} else{var _v2 = A2( validatorB, path +'._1', b);if ( _v2.$ ==='Just' ){var err = _v2.a; return ( $canopy$core$Maybe$Just( err));} else return ( A2( validatorC, path +'._2', c));}});
var $canopy$core$Basics$turns = function(angleInTurns){ return (2 * $canopy$core$Basics$pi * angleInTurns);};
var $canopy$html$Html$Attributes$type_ = $canopy$virtual_dom$VirtualDom$attribute('type');
var $canopy$html$Html$u = $canopy$virtual_dom$VirtualDom$node('u');
var $canopy$html$Html$ul = $canopy$virtual_dom$VirtualDom$node('ul');
var $canopy$html$Html$Keyed$ul = $canopy$html$Html$Keyed$node('ul');
var $canopy$core$List$unconsLast = function(list){ return ( A2( $canopy$core$List$unconsLastHelp, _List_Nil, list));};
var $canopy$core$String$underscore = function(str){ return ( A3( $canopy$core$String$replace,' ','_', A3( $canopy$core$String$replace,'-','_', str)));};
var $canopy$core$List$unfoldr = F2( function(fn,seed){ return ( $canopy$core$List$reverse( A3( $canopy$core$List$unfoldrHelp, fn, seed, _List_Nil)));});
var $canopy$core$Set$unionMany = function(sets){ return ( A3( $canopy$core$List$foldl, $canopy$core$Set$union, $canopy$core$Set$empty, sets));};
var $canopy$core$List$uniqueBy = F2( function(toKey,list){var uniqueByStep = F2( function(x,_v1){var keys = _v1.a;var acc = _v1.b;var k = toKey( x); return ( A2( $canopy$core$List$member, k, keys)? _Utils_Tuple2( keys, acc): _Utils_Tuple2( A2( $canopy$core$List$cons, k, keys), A2( $canopy$core$List$cons, x, acc)));});var _v0 = A3( $canopy$core$List$foldl, uniqueByStep, _Utils_Tuple2( _List_Nil, _List_Nil), list);var result = _v0.b; return ( $canopy$core$List$reverse( result));});
var $canopy$core$FFI$Validator$unit = F2( function(path,value){ return ( $canopy$core$Maybe$Nothing);});
var $canopy$core$FFI$unwrap = function(validated){if ( validated.$ ==='Valid' ){var a = validated.a; return ( $canopy$core$Maybe$Just( a));} else return ( $canopy$core$Maybe$Nothing);};
var $canopy$core$List$unzipHelper = F2( function(_v0,_v1){var x = _v0.a;var y = _v0.b;var xs = _v1.a;var ys = _v1.b; return ( _Utils_Tuple2( A2( $canopy$core$List$cons, x, xs), A2( $canopy$core$List$cons, y, ys)));});
var $canopy$core$List$unzip = function(pairs){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$unzipHelper, _Utils_Tuple2( _List_Nil, _List_Nil), pairs));};
var $canopy$core$List$unzip3Helper = F2( function(_v0,_v1){var a = _v0.a;var b = _v0.b;var c = _v0.c;var as_ = _v1.a;var bs = _v1.b;var cs = _v1.c; return ( _Utils_Tuple3( A2( $canopy$core$List$cons, a, as_), A2( $canopy$core$List$cons, b, bs), A2( $canopy$core$List$cons, c, cs)));});
var $canopy$core$List$unzip3 = function(triples){ return ( A3( $canopy$core$List$foldr, $canopy$core$List$unzip3Helper, _Utils_Tuple3( _List_Nil, _List_Nil, _List_Nil), triples));};
var $canopy$core$Array$update = F3( function(index,fn,array){var _v0 = A2( $canopy$core$Array$get, index, array);if ( _v0.$ ==='Nothing' ) return ( array); else{var value = _v0.a; return ( A3( $canopy$core$Array$set, index, fn( value), array));}});
var $canopy$html$Html$Attributes$usemap = $canopy$virtual_dom$VirtualDom$attribute('usemap');
var $canopy$time$Time$utc = A2( $canopy$time$Time$Zone,0, _List_Nil);
var $canopy$core$FFI$validate = F2( function(validator,value){var _v0 = validator( value);if ( _v0.$ ==='Nothing' ) return ( $canopy$core$FFI$Valid( value)); else{var err = _v0.a; return ( $canopy$core$FFI$Invalid( err));}});
var $canopy$core$FFI$validateTask = F2( function(validator,validatedResult){if ( validatedResult.$ ==='Invalid' ){var err = validatedResult.a; return ( $canopy$core$FFI$Invalid( err));} else{var result = validatedResult.a;if ( result.$ ==='Err' ){var x = result.a; return ( $canopy$core$FFI$Valid( $canopy$core$Result$Err( x)));} else{var value = result.a;var _v2 = validator( value);if ( _v2.$ ==='Nothing' ) return ( $canopy$core$FFI$Valid( $canopy$core$Result$Ok( value))); else{var err = _v2.a; return ( $canopy$core$FFI$Invalid( err));}}}});
var $canopy$html$Html$Attributes$value = $canopy$html$Html$Attributes$stringProperty('value');
var $canopy$json$Json$Decode$value = JsonFFI.decodeValue;
var $canopy$core$Dict$valuesHelper = F3( function(key,value,valueList){ return ( A2( $canopy$core$List$cons, value, valueList));});
var $canopy$core$Dict$values = function(dict){ return ( A3( $canopy$core$Dict$foldr, $canopy$core$Dict$valuesHelper, _List_Nil, dict));};
var $canopy$core$Maybe$values = function(maybes){ return ( A2( $canopy$core$Maybe$valuesHelp, maybes, _List_Nil));};
var $canopy$html$Html$var = $canopy$virtual_dom$VirtualDom$node('var');
var $canopy$html$Html$video = $canopy$virtual_dom$VirtualDom$node('video');
var $canopy$html$Html$viewIf = F2( function(condition,html){ return ( condition? html: $canopy$html$Html$nothing);});
var $canopy$html$Html$viewList = F2( function(items,toHtml){ return ( A2( $canopy$core$List$map, toHtml, items));});
var $canopy$html$Html$viewMaybe = F2( function(maybeValue,toHtml){if ( maybeValue.$ ==='Just' ){var value = maybeValue.a; return ( toHtml( value));} else return ( $canopy$html$Html$nothing);});
var $canopy$html$Html$wbr = $canopy$virtual_dom$VirtualDom$node('wbr');
var $canopy$html$Html$Attributes$width = function(n){ return ( A2( $canopy$virtual_dom$VirtualDom$attribute,'width', $canopy$core$String$fromInt( n)));};
var $canopy$core$Result$withDefault = F2( function(def,result){if ( result.$ ==='Ok' ){var a = result.a; return ( a);} else return ( def);});
var $canopy$core$Maybe$withDefaultLazy = F2( function(thunk,maybe){if ( maybe.$ ==='Just' ){var value = maybe.a; return ( value);} else return ( thunk( _Utils_Tuple0));});
var $canopy$url$Url$withFragment = F2( function(fragment,url){ return ( _Utils_update( url,{fragment : fragment}));});
var $canopy$url$Url$withHost = F2( function(host,url){ return ( _Utils_update( url,{host : host}));});
var $canopy$url$Url$withPath = F2( function(path,url){ return ( _Utils_update( url,{path : path}));});
var $canopy$url$Url$withPort = F2( function(port_,url){ return ( _Utils_update( url,{port_ : port_}));});
var $canopy$url$Url$withQuery = F2( function(query,url){ return ( _Utils_update( url,{query : query}));});
var $canopy$core$Platform$worker = PlatformFFI.worker;
var $canopy$core$FFI$wrap = function(value){ return ( $canopy$core$FFI$Valid( value));};
var $canopy$html$Html$Attributes$wrap = $canopy$virtual_dom$VirtualDom$attribute('wrap');
var $canopy$core$String$wrap = F2( function(width,str){ return ( A3( $canopy$core$String$wrapWith,'\n', width, str));});
var $canopy$core$Basics$xor = BasicsFFI.xor;
var $canopy$core$Bitwise$xor = BitwiseFFI.xor;
var $canopy$core$Array$zipPairHelper = F2( function(a,b){ return ( _Utils_Tuple2( a, b));});
var $canopy$core$Array$zip = F2( function(a,b){ return ( A3( $canopy$core$Array$map2, $canopy$core$Array$zipPairHelper, a, b));});
var $canopy$core$List$zipPair = F2( function(a,b){ return ( _Utils_Tuple2( a, b));});
var $canopy$core$List$zip = F2( function(xs,ys){ return ( A3( $canopy$core$List$map2, $canopy$core$List$zipPair, xs, ys));});
var $canopy$core$List$zip3Triple = F3( function(a,b,c){ return ( _Utils_Tuple3( a, b, c));});
var $canopy$core$List$zip3 = F3( function(xs,ys,zs){ return ( A4( $canopy$core$List$map3, $canopy$core$List$zip3Triple, xs, ys, zs));});
_Platform_export({});scope['Canopy'] = scope['Elm'];
if (typeof global !== 'undefined') { global.Canopy = scope['Canopy']; global.Elm = scope['Elm']; }
}(typeof window !== 'undefined' ? window : this));
//# sourceMappingURL=canopy.js.map
