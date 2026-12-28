import { r as reactExports, b as _objectSpread2, c as _defineProperty, R as React, j as jsxRuntimeExports, _ as _typeof } from "./react-dnd-vendor-BCI56p8z.js";
import { i as isNil, m as merge$1, F as FieldContext, u as useGridHelpers, n as nanoid, d as useRefFunction, E as EditOrReadOnlyContext, e as FormListContext, r as runFunction, f as isDeepEqualReact, g as ProFormContext, G as GridContext, h as conversionMomentValue, j as ProFormItem } from "./index-DZF8Sx1x.js";
import { S as Icon, T as _extends, bt as ConfigProvider, c as classNames, aA as _slicedToArray, a8 as _asyncToGenerator, a9 as _regeneratorRuntime, _ as _toConsumableArray, bU as get, cs as set, Q as useMergedState, aS as RefIcon$1, B as Button, o as omit, a6 as _objectWithoutProperties, bv as noteOnce } from "./index-DIDChr1b.js";
import { u as useStyle$2, f as useSWR, e as useIntl, p as proTheme, P as ProConfigProvider } from "./index-BIHa3Eo2.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { b as Space } from "./index-WcdP_fil.js";
import { F as Form } from "./index-DX5guFs9.js";
import { S as Spin } from "./index-BvCFar_K.js";
var InfoCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { "tag": "path", "attrs": { "d": "M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z" } }] }, "name": "info-circle", "theme": "outlined" };
var InfoCircleOutlined = function InfoCircleOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: InfoCircleOutlined$1
  }));
};
var RefIcon = /* @__PURE__ */ reactExports.forwardRef(InfoCircleOutlined);
var genProStyle$1 = function genProStyle(token) {
  return _defineProperty({}, token.componentCls, {
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    "&-icon": {
      display: "block",
      marginInlineStart: "4px",
      cursor: "pointer",
      "&:hover": {
        color: token.colorPrimary
      }
    },
    "&-title": {
      display: "inline-flex",
      flex: "1"
    },
    "&-subtitle ": {
      marginInlineStart: 8,
      color: token.colorTextSecondary,
      fontWeight: "normal",
      fontSize: token.fontSize,
      whiteSpace: "nowrap"
    },
    "&-title-ellipsis": {
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      wordBreak: "keep-all"
    }
  });
};
function useStyle$1(prefixCls) {
  return useStyle$2("LabelIconTip", function(token) {
    var proToken = _objectSpread2(_objectSpread2({}, token), {}, {
      componentCls: ".".concat(prefixCls)
    });
    return [genProStyle$1(proToken)];
  });
}
var LabelIconTip = /* @__PURE__ */ React.memo(function(props) {
  var label = props.label, tooltip = props.tooltip, ellipsis = props.ellipsis, subTitle = props.subTitle;
  var _useContext = reactExports.useContext(ConfigProvider.ConfigContext), getPrefixCls = _useContext.getPrefixCls;
  var className = getPrefixCls("pro-core-label-tip");
  var _useStyle = useStyle$1(className), wrapSSR = _useStyle.wrapSSR, hashId = _useStyle.hashId;
  if (!tooltip && !subTitle) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, {
      children: label
    });
  }
  var tooltipProps = typeof tooltip === "string" || /* @__PURE__ */ React.isValidElement(tooltip) ? {
    title: tooltip
  } : tooltip;
  var icon = (tooltipProps === null || tooltipProps === void 0 ? void 0 : tooltipProps.icon) || /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, {});
  return wrapSSR(/* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: classNames(className, hashId),
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    },
    onMouseLeave: function onMouseLeave(e) {
      return e.stopPropagation();
    },
    onMouseMove: function onMouseMove(e) {
      return e.stopPropagation();
    },
    children: [/* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      className: classNames("".concat(className, "-title"), hashId, _defineProperty({}, "".concat(className, "-title-ellipsis"), ellipsis)),
      children: label
    }), subTitle && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      className: "".concat(className, "-subtitle ").concat(hashId).trim(),
      children: subTitle
    }), tooltip && /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, _objectSpread2(_objectSpread2({}, tooltipProps), {}, {
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
        className: "".concat(className, "-icon ").concat(hashId).trim(),
        children: icon
      })
    }))]
  }));
});
var testId = 0;
function useFetchData(props) {
  var abortRef = reactExports.useRef(null);
  var _useState = reactExports.useState(function() {
    if (props.proFieldKey) {
      return props.proFieldKey.toString();
    }
    testId += 1;
    return testId.toString();
  }), _useState2 = _slicedToArray(_useState, 1), cacheKey = _useState2[0];
  var proFieldKeyRef = reactExports.useRef(cacheKey);
  var fetchData = /* @__PURE__ */ (function() {
    var _ref = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee() {
      var _abortRef$current, _props$request;
      var abort, loadData;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            (_abortRef$current = abortRef.current) === null || _abortRef$current === void 0 || _abortRef$current.abort();
            abort = new AbortController();
            abortRef.current = abort;
            _context.next = 5;
            return Promise.race([(_props$request = props.request) === null || _props$request === void 0 ? void 0 : _props$request.call(props, props.params, props), new Promise(function(_, reject) {
              var _abortRef$current2;
              (_abortRef$current2 = abortRef.current) === null || _abortRef$current2 === void 0 || (_abortRef$current2 = _abortRef$current2.signal) === null || _abortRef$current2 === void 0 || _abortRef$current2.addEventListener("abort", function() {
                reject(new Error("aborted"));
              });
            })]);
          case 5:
            loadData = _context.sent;
            return _context.abrupt("return", loadData);
          case 7:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    return function fetchData2() {
      return _ref.apply(this, arguments);
    };
  })();
  reactExports.useEffect(function() {
    return function() {
      testId += 1;
    };
  }, []);
  var _useSWR = useSWR([proFieldKeyRef.current, props.params], fetchData, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    revalidateOnReconnect: false
  }), data = _useSWR.data, error = _useSWR.error;
  return [data || error];
}
var usePrevious = function usePrevious2(state) {
  var ref = reactExports.useRef();
  reactExports.useEffect(function() {
    ref.current = state;
  });
  return ref.current;
};
function listCacheClear() {
  this.__data__ = [];
  this.size = 0;
}
function eq(value, other) {
  return value === other || value !== value && other !== other;
}
function assocIndexOf(array, key) {
  var length = array.length;
  while (length--) {
    if (eq(array[length][0], key)) {
      return length;
    }
  }
  return -1;
}
var arrayProto = Array.prototype;
var splice = arrayProto.splice;
function listCacheDelete(key) {
  var data = this.__data__, index = assocIndexOf(data, key);
  if (index < 0) {
    return false;
  }
  var lastIndex = data.length - 1;
  if (index == lastIndex) {
    data.pop();
  } else {
    splice.call(data, index, 1);
  }
  --this.size;
  return true;
}
function listCacheGet(key) {
  var data = this.__data__, index = assocIndexOf(data, key);
  return index < 0 ? void 0 : data[index][1];
}
function listCacheHas(key) {
  return assocIndexOf(this.__data__, key) > -1;
}
function listCacheSet(key, value) {
  var data = this.__data__, index = assocIndexOf(data, key);
  if (index < 0) {
    ++this.size;
    data.push([key, value]);
  } else {
    data[index][1] = value;
  }
  return this;
}
function ListCache(entries) {
  var index = -1, length = entries == null ? 0 : entries.length;
  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}
ListCache.prototype.clear = listCacheClear;
ListCache.prototype["delete"] = listCacheDelete;
ListCache.prototype.get = listCacheGet;
ListCache.prototype.has = listCacheHas;
ListCache.prototype.set = listCacheSet;
function stackClear() {
  this.__data__ = new ListCache();
  this.size = 0;
}
function stackDelete(key) {
  var data = this.__data__, result = data["delete"](key);
  this.size = data.size;
  return result;
}
function stackGet(key) {
  return this.__data__.get(key);
}
function stackHas(key) {
  return this.__data__.has(key);
}
var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
var freeSelf = typeof self == "object" && self && self.Object === Object && self;
var root = freeGlobal || freeSelf || Function("return this")();
var Symbol$1 = root.Symbol;
var objectProto$9 = Object.prototype;
var hasOwnProperty$7 = objectProto$9.hasOwnProperty;
var nativeObjectToString$1 = objectProto$9.toString;
var symToStringTag$1 = Symbol$1 ? Symbol$1.toStringTag : void 0;
function getRawTag(value) {
  var isOwn = hasOwnProperty$7.call(value, symToStringTag$1), tag = value[symToStringTag$1];
  try {
    value[symToStringTag$1] = void 0;
    var unmasked = true;
  } catch (e) {
  }
  var result = nativeObjectToString$1.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag$1] = tag;
    } else {
      delete value[symToStringTag$1];
    }
  }
  return result;
}
var objectProto$8 = Object.prototype;
var nativeObjectToString = objectProto$8.toString;
function objectToString(value) {
  return nativeObjectToString.call(value);
}
var nullTag = "[object Null]", undefinedTag = "[object Undefined]";
var symToStringTag = Symbol$1 ? Symbol$1.toStringTag : void 0;
function baseGetTag(value) {
  if (value == null) {
    return value === void 0 ? undefinedTag : nullTag;
  }
  return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
}
function isObject(value) {
  var type = typeof value;
  return value != null && (type == "object" || type == "function");
}
var asyncTag = "[object AsyncFunction]", funcTag$1 = "[object Function]", genTag = "[object GeneratorFunction]", proxyTag = "[object Proxy]";
function isFunction(value) {
  if (!isObject(value)) {
    return false;
  }
  var tag = baseGetTag(value);
  return tag == funcTag$1 || tag == genTag || tag == asyncTag || tag == proxyTag;
}
var coreJsData = root["__core-js_shared__"];
var maskSrcKey = (function() {
  var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
  return uid ? "Symbol(src)_1." + uid : "";
})();
function isMasked(func) {
  return !!maskSrcKey && maskSrcKey in func;
}
var funcProto$2 = Function.prototype;
var funcToString$2 = funcProto$2.toString;
function toSource(func) {
  if (func != null) {
    try {
      return funcToString$2.call(func);
    } catch (e) {
    }
    try {
      return func + "";
    } catch (e) {
    }
  }
  return "";
}
var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
var reIsHostCtor = /^\[object .+?Constructor\]$/;
var funcProto$1 = Function.prototype, objectProto$7 = Object.prototype;
var funcToString$1 = funcProto$1.toString;
var hasOwnProperty$6 = objectProto$7.hasOwnProperty;
var reIsNative = RegExp(
  "^" + funcToString$1.call(hasOwnProperty$6).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function baseIsNative(value) {
  if (!isObject(value) || isMasked(value)) {
    return false;
  }
  var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
  return pattern.test(toSource(value));
}
function getValue(object, key) {
  return object == null ? void 0 : object[key];
}
function getNative(object, key) {
  var value = getValue(object, key);
  return baseIsNative(value) ? value : void 0;
}
var Map$1 = getNative(root, "Map");
var nativeCreate = getNative(Object, "create");
function hashClear() {
  this.__data__ = nativeCreate ? nativeCreate(null) : {};
  this.size = 0;
}
function hashDelete(key) {
  var result = this.has(key) && delete this.__data__[key];
  this.size -= result ? 1 : 0;
  return result;
}
var HASH_UNDEFINED$1 = "__lodash_hash_undefined__";
var objectProto$6 = Object.prototype;
var hasOwnProperty$5 = objectProto$6.hasOwnProperty;
function hashGet(key) {
  var data = this.__data__;
  if (nativeCreate) {
    var result = data[key];
    return result === HASH_UNDEFINED$1 ? void 0 : result;
  }
  return hasOwnProperty$5.call(data, key) ? data[key] : void 0;
}
var objectProto$5 = Object.prototype;
var hasOwnProperty$4 = objectProto$5.hasOwnProperty;
function hashHas(key) {
  var data = this.__data__;
  return nativeCreate ? data[key] !== void 0 : hasOwnProperty$4.call(data, key);
}
var HASH_UNDEFINED = "__lodash_hash_undefined__";
function hashSet(key, value) {
  var data = this.__data__;
  this.size += this.has(key) ? 0 : 1;
  data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
  return this;
}
function Hash(entries) {
  var index = -1, length = entries == null ? 0 : entries.length;
  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}
Hash.prototype.clear = hashClear;
Hash.prototype["delete"] = hashDelete;
Hash.prototype.get = hashGet;
Hash.prototype.has = hashHas;
Hash.prototype.set = hashSet;
function mapCacheClear() {
  this.size = 0;
  this.__data__ = {
    "hash": new Hash(),
    "map": new (Map$1 || ListCache)(),
    "string": new Hash()
  };
}
function isKeyable(value) {
  var type = typeof value;
  return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
}
function getMapData(map, key) {
  var data = map.__data__;
  return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
}
function mapCacheDelete(key) {
  var result = getMapData(this, key)["delete"](key);
  this.size -= result ? 1 : 0;
  return result;
}
function mapCacheGet(key) {
  return getMapData(this, key).get(key);
}
function mapCacheHas(key) {
  return getMapData(this, key).has(key);
}
function mapCacheSet(key, value) {
  var data = getMapData(this, key), size = data.size;
  data.set(key, value);
  this.size += data.size == size ? 0 : 1;
  return this;
}
function MapCache(entries) {
  var index = -1, length = entries == null ? 0 : entries.length;
  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}
MapCache.prototype.clear = mapCacheClear;
MapCache.prototype["delete"] = mapCacheDelete;
MapCache.prototype.get = mapCacheGet;
MapCache.prototype.has = mapCacheHas;
MapCache.prototype.set = mapCacheSet;
var LARGE_ARRAY_SIZE = 200;
function stackSet(key, value) {
  var data = this.__data__;
  if (data instanceof ListCache) {
    var pairs = data.__data__;
    if (!Map$1 || pairs.length < LARGE_ARRAY_SIZE - 1) {
      pairs.push([key, value]);
      this.size = ++data.size;
      return this;
    }
    data = this.__data__ = new MapCache(pairs);
  }
  data.set(key, value);
  this.size = data.size;
  return this;
}
function Stack(entries) {
  var data = this.__data__ = new ListCache(entries);
  this.size = data.size;
}
Stack.prototype.clear = stackClear;
Stack.prototype["delete"] = stackDelete;
Stack.prototype.get = stackGet;
Stack.prototype.has = stackHas;
Stack.prototype.set = stackSet;
var defineProperty = (function() {
  try {
    var func = getNative(Object, "defineProperty");
    func({}, "", {});
    return func;
  } catch (e) {
  }
})();
function baseAssignValue(object, key, value) {
  if (key == "__proto__" && defineProperty) {
    defineProperty(object, key, {
      "configurable": true,
      "enumerable": true,
      "value": value,
      "writable": true
    });
  } else {
    object[key] = value;
  }
}
function assignMergeValue(object, key, value) {
  if (value !== void 0 && !eq(object[key], value) || value === void 0 && !(key in object)) {
    baseAssignValue(object, key, value);
  }
}
function createBaseFor(fromRight) {
  return function(object, iteratee, keysFunc) {
    var index = -1, iterable = Object(object), props = keysFunc(object), length = props.length;
    while (length--) {
      var key = props[++index];
      if (iteratee(iterable[key], key, iterable) === false) {
        break;
      }
    }
    return object;
  };
}
var baseFor = createBaseFor();
var freeExports$2 = typeof exports == "object" && exports && !exports.nodeType && exports;
var freeModule$2 = freeExports$2 && typeof module == "object" && module && !module.nodeType && module;
var moduleExports$2 = freeModule$2 && freeModule$2.exports === freeExports$2;
var Buffer$1 = moduleExports$2 ? root.Buffer : void 0;
Buffer$1 ? Buffer$1.allocUnsafe : void 0;
function cloneBuffer(buffer, isDeep) {
  {
    return buffer.slice();
  }
}
var Uint8Array = root.Uint8Array;
function cloneArrayBuffer(arrayBuffer) {
  var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
  new Uint8Array(result).set(new Uint8Array(arrayBuffer));
  return result;
}
function cloneTypedArray(typedArray, isDeep) {
  var buffer = cloneArrayBuffer(typedArray.buffer);
  return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
}
function copyArray(source, array) {
  var index = -1, length = source.length;
  array || (array = Array(length));
  while (++index < length) {
    array[index] = source[index];
  }
  return array;
}
var objectCreate = Object.create;
var baseCreate = /* @__PURE__ */ (function() {
  function object() {
  }
  return function(proto) {
    if (!isObject(proto)) {
      return {};
    }
    if (objectCreate) {
      return objectCreate(proto);
    }
    object.prototype = proto;
    var result = new object();
    object.prototype = void 0;
    return result;
  };
})();
function overArg(func, transform) {
  return function(arg) {
    return func(transform(arg));
  };
}
var getPrototype = overArg(Object.getPrototypeOf, Object);
var objectProto$4 = Object.prototype;
function isPrototype(value) {
  var Ctor = value && value.constructor, proto = typeof Ctor == "function" && Ctor.prototype || objectProto$4;
  return value === proto;
}
function initCloneObject(object) {
  return typeof object.constructor == "function" && !isPrototype(object) ? baseCreate(getPrototype(object)) : {};
}
function isObjectLike(value) {
  return value != null && typeof value == "object";
}
var argsTag$1 = "[object Arguments]";
function baseIsArguments(value) {
  return isObjectLike(value) && baseGetTag(value) == argsTag$1;
}
var objectProto$3 = Object.prototype;
var hasOwnProperty$3 = objectProto$3.hasOwnProperty;
var propertyIsEnumerable = objectProto$3.propertyIsEnumerable;
var isArguments = baseIsArguments(/* @__PURE__ */ (function() {
  return arguments;
})()) ? baseIsArguments : function(value) {
  return isObjectLike(value) && hasOwnProperty$3.call(value, "callee") && !propertyIsEnumerable.call(value, "callee");
};
var isArray = Array.isArray;
var MAX_SAFE_INTEGER$1 = 9007199254740991;
function isLength(value) {
  return typeof value == "number" && value > -1 && value % 1 == 0 && value <= MAX_SAFE_INTEGER$1;
}
function isArrayLike(value) {
  return value != null && isLength(value.length) && !isFunction(value);
}
function isArrayLikeObject(value) {
  return isObjectLike(value) && isArrayLike(value);
}
function stubFalse() {
  return false;
}
var freeExports$1 = typeof exports == "object" && exports && !exports.nodeType && exports;
var freeModule$1 = freeExports$1 && typeof module == "object" && module && !module.nodeType && module;
var moduleExports$1 = freeModule$1 && freeModule$1.exports === freeExports$1;
var Buffer = moduleExports$1 ? root.Buffer : void 0;
var nativeIsBuffer = Buffer ? Buffer.isBuffer : void 0;
var isBuffer = nativeIsBuffer || stubFalse;
var objectTag$1 = "[object Object]";
var funcProto = Function.prototype, objectProto$2 = Object.prototype;
var funcToString = funcProto.toString;
var hasOwnProperty$2 = objectProto$2.hasOwnProperty;
var objectCtorString = funcToString.call(Object);
function isPlainObject(value) {
  if (!isObjectLike(value) || baseGetTag(value) != objectTag$1) {
    return false;
  }
  var proto = getPrototype(value);
  if (proto === null) {
    return true;
  }
  var Ctor = hasOwnProperty$2.call(proto, "constructor") && proto.constructor;
  return typeof Ctor == "function" && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
}
var argsTag = "[object Arguments]", arrayTag = "[object Array]", boolTag = "[object Boolean]", dateTag = "[object Date]", errorTag = "[object Error]", funcTag = "[object Function]", mapTag = "[object Map]", numberTag = "[object Number]", objectTag = "[object Object]", regexpTag = "[object RegExp]", setTag = "[object Set]", stringTag = "[object String]", weakMapTag = "[object WeakMap]";
var arrayBufferTag = "[object ArrayBuffer]", dataViewTag = "[object DataView]", float32Tag = "[object Float32Array]", float64Tag = "[object Float64Array]", int8Tag = "[object Int8Array]", int16Tag = "[object Int16Array]", int32Tag = "[object Int32Array]", uint8Tag = "[object Uint8Array]", uint8ClampedTag = "[object Uint8ClampedArray]", uint16Tag = "[object Uint16Array]", uint32Tag = "[object Uint32Array]";
var typedArrayTags = {};
typedArrayTags[float32Tag] = typedArrayTags[float64Tag] = typedArrayTags[int8Tag] = typedArrayTags[int16Tag] = typedArrayTags[int32Tag] = typedArrayTags[uint8Tag] = typedArrayTags[uint8ClampedTag] = typedArrayTags[uint16Tag] = typedArrayTags[uint32Tag] = true;
typedArrayTags[argsTag] = typedArrayTags[arrayTag] = typedArrayTags[arrayBufferTag] = typedArrayTags[boolTag] = typedArrayTags[dataViewTag] = typedArrayTags[dateTag] = typedArrayTags[errorTag] = typedArrayTags[funcTag] = typedArrayTags[mapTag] = typedArrayTags[numberTag] = typedArrayTags[objectTag] = typedArrayTags[regexpTag] = typedArrayTags[setTag] = typedArrayTags[stringTag] = typedArrayTags[weakMapTag] = false;
function baseIsTypedArray(value) {
  return isObjectLike(value) && isLength(value.length) && !!typedArrayTags[baseGetTag(value)];
}
function baseUnary(func) {
  return function(value) {
    return func(value);
  };
}
var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
var moduleExports = freeModule && freeModule.exports === freeExports;
var freeProcess = moduleExports && freeGlobal.process;
var nodeUtil = (function() {
  try {
    var types = freeModule && freeModule.require && freeModule.require("util").types;
    if (types) {
      return types;
    }
    return freeProcess && freeProcess.binding && freeProcess.binding("util");
  } catch (e) {
  }
})();
var nodeIsTypedArray = nodeUtil && nodeUtil.isTypedArray;
var isTypedArray = nodeIsTypedArray ? baseUnary(nodeIsTypedArray) : baseIsTypedArray;
function safeGet(object, key) {
  if (key === "constructor" && typeof object[key] === "function") {
    return;
  }
  if (key == "__proto__") {
    return;
  }
  return object[key];
}
var objectProto$1 = Object.prototype;
var hasOwnProperty$1 = objectProto$1.hasOwnProperty;
function assignValue(object, key, value) {
  var objValue = object[key];
  if (!(hasOwnProperty$1.call(object, key) && eq(objValue, value)) || value === void 0 && !(key in object)) {
    baseAssignValue(object, key, value);
  }
}
function copyObject(source, props, object, customizer) {
  var isNew = !object;
  object || (object = {});
  var index = -1, length = props.length;
  while (++index < length) {
    var key = props[index];
    var newValue = void 0;
    if (newValue === void 0) {
      newValue = source[key];
    }
    if (isNew) {
      baseAssignValue(object, key, newValue);
    } else {
      assignValue(object, key, newValue);
    }
  }
  return object;
}
function baseTimes(n, iteratee) {
  var index = -1, result = Array(n);
  while (++index < n) {
    result[index] = iteratee(index);
  }
  return result;
}
var MAX_SAFE_INTEGER = 9007199254740991;
var reIsUint = /^(?:0|[1-9]\d*)$/;
function isIndex(value, length) {
  var type = typeof value;
  length = length == null ? MAX_SAFE_INTEGER : length;
  return !!length && (type == "number" || type != "symbol" && reIsUint.test(value)) && (value > -1 && value % 1 == 0 && value < length);
}
function arrayLikeKeys(value, inherited) {
  var isArr = isArray(value), isArg = !isArr && isArguments(value), isBuff = !isArr && !isArg && isBuffer(value), isType = !isArr && !isArg && !isBuff && isTypedArray(value), skipIndexes = isArr || isArg || isBuff || isType, result = skipIndexes ? baseTimes(value.length, String) : [], length = result.length;
  for (var key in value) {
    if (!(skipIndexes && // Safari 9 has enumerable `arguments.length` in strict mode.
    (key == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    isBuff && (key == "offset" || key == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    isType && (key == "buffer" || key == "byteLength" || key == "byteOffset") || // Skip index properties.
    isIndex(key, length)))) {
      result.push(key);
    }
  }
  return result;
}
function nativeKeysIn(object) {
  var result = [];
  if (object != null) {
    for (var key in Object(object)) {
      result.push(key);
    }
  }
  return result;
}
var objectProto = Object.prototype;
var hasOwnProperty = objectProto.hasOwnProperty;
function baseKeysIn(object) {
  if (!isObject(object)) {
    return nativeKeysIn(object);
  }
  var isProto = isPrototype(object), result = [];
  for (var key in object) {
    if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
      result.push(key);
    }
  }
  return result;
}
function keysIn(object) {
  return isArrayLike(object) ? arrayLikeKeys(object) : baseKeysIn(object);
}
function toPlainObject(value) {
  return copyObject(value, keysIn(value));
}
function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
  var objValue = safeGet(object, key), srcValue = safeGet(source, key), stacked = stack.get(srcValue);
  if (stacked) {
    assignMergeValue(object, key, stacked);
    return;
  }
  var newValue = customizer ? customizer(objValue, srcValue, key + "", object, source, stack) : void 0;
  var isCommon = newValue === void 0;
  if (isCommon) {
    var isArr = isArray(srcValue), isBuff = !isArr && isBuffer(srcValue), isTyped = !isArr && !isBuff && isTypedArray(srcValue);
    newValue = srcValue;
    if (isArr || isBuff || isTyped) {
      if (isArray(objValue)) {
        newValue = objValue;
      } else if (isArrayLikeObject(objValue)) {
        newValue = copyArray(objValue);
      } else if (isBuff) {
        isCommon = false;
        newValue = cloneBuffer(srcValue);
      } else if (isTyped) {
        isCommon = false;
        newValue = cloneTypedArray(srcValue);
      } else {
        newValue = [];
      }
    } else if (isPlainObject(srcValue) || isArguments(srcValue)) {
      newValue = objValue;
      if (isArguments(objValue)) {
        newValue = toPlainObject(objValue);
      } else if (!isObject(objValue) || isFunction(objValue)) {
        newValue = initCloneObject(srcValue);
      }
    } else {
      isCommon = false;
    }
  }
  if (isCommon) {
    stack.set(srcValue, newValue);
    mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
    stack["delete"](srcValue);
  }
  assignMergeValue(object, key, newValue);
}
function baseMerge(object, source, srcIndex, customizer, stack) {
  if (object === source) {
    return;
  }
  baseFor(source, function(srcValue, key) {
    stack || (stack = new Stack());
    if (isObject(srcValue)) {
      baseMergeDeep(object, source, key, srcIndex, baseMerge, customizer, stack);
    } else {
      var newValue = customizer ? customizer(safeGet(object, key), srcValue, key + "", object, source, stack) : void 0;
      if (newValue === void 0) {
        newValue = srcValue;
      }
      assignMergeValue(object, key, newValue);
    }
  }, keysIn);
}
function identity(value) {
  return value;
}
function apply(func, thisArg, args) {
  switch (args.length) {
    case 0:
      return func.call(thisArg);
    case 1:
      return func.call(thisArg, args[0]);
    case 2:
      return func.call(thisArg, args[0], args[1]);
    case 3:
      return func.call(thisArg, args[0], args[1], args[2]);
  }
  return func.apply(thisArg, args);
}
var nativeMax = Math.max;
function overRest(func, start, transform) {
  start = nativeMax(start === void 0 ? func.length - 1 : start, 0);
  return function() {
    var args = arguments, index = -1, length = nativeMax(args.length - start, 0), array = Array(length);
    while (++index < length) {
      array[index] = args[start + index];
    }
    index = -1;
    var otherArgs = Array(start + 1);
    while (++index < start) {
      otherArgs[index] = args[index];
    }
    otherArgs[start] = transform(array);
    return apply(func, this, otherArgs);
  };
}
function constant(value) {
  return function() {
    return value;
  };
}
var baseSetToString = !defineProperty ? identity : function(func, string) {
  return defineProperty(func, "toString", {
    "configurable": true,
    "enumerable": false,
    "value": constant(string),
    "writable": true
  });
};
var HOT_COUNT = 800, HOT_SPAN = 16;
var nativeNow = Date.now;
function shortOut(func) {
  var count = 0, lastCalled = 0;
  return function() {
    var stamp = nativeNow(), remaining = HOT_SPAN - (stamp - lastCalled);
    lastCalled = stamp;
    if (remaining > 0) {
      if (++count >= HOT_COUNT) {
        return arguments[0];
      }
    } else {
      count = 0;
    }
    return func.apply(void 0, arguments);
  };
}
var setToString = shortOut(baseSetToString);
function baseRest(func, start) {
  return setToString(overRest(func, start, identity), func + "");
}
function isIterateeCall(value, index, object) {
  if (!isObject(object)) {
    return false;
  }
  var type = typeof index;
  if (type == "number" ? isArrayLike(object) && isIndex(index, object.length) : type == "string" && index in object) {
    return eq(object[index], value);
  }
  return false;
}
function createAssigner(assigner) {
  return baseRest(function(object, sources) {
    var index = -1, length = sources.length, customizer = length > 1 ? sources[length - 1] : void 0, guard = length > 2 ? sources[2] : void 0;
    customizer = assigner.length > 3 && typeof customizer == "function" ? (length--, customizer) : void 0;
    if (guard && isIterateeCall(sources[0], sources[1], guard)) {
      customizer = length < 3 ? void 0 : customizer;
      length = 1;
    }
    object = Object(object);
    while (++index < length) {
      var source = sources[index];
      if (source) {
        assigner(object, source, index, customizer);
      }
    }
    return object;
  });
}
var merge = createAssigner(function(object, source, srcIndex) {
  baseMerge(object, source, srcIndex);
});
function isPlainObj(itemValue) {
  if (_typeof(itemValue) !== "object") return false;
  if (itemValue === null) return true;
  if (/* @__PURE__ */ React.isValidElement(itemValue)) return false;
  if (itemValue.constructor === RegExp) return false;
  if (itemValue instanceof Map) return false;
  if (itemValue instanceof Set) return false;
  if (itemValue instanceof HTMLElement) return false;
  if (itemValue instanceof Blob) return false;
  if (itemValue instanceof File) return false;
  if (Array.isArray(itemValue)) return false;
  return true;
}
var transformKeySubmitValue = function transformKeySubmitValue2(values, dataFormatMapRaw) {
  var omit2 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
  var dataFormatMap = Object.keys(dataFormatMapRaw).reduce(function(ret, key) {
    var value = dataFormatMapRaw[key];
    if (!isNil(value)) {
      ret[key] = value;
    }
    return ret;
  }, {});
  if (Object.keys(dataFormatMap).length < 1) {
    return values;
  }
  if (typeof window === "undefined") return values;
  if (_typeof(values) !== "object" || isNil(values) || values instanceof Blob) {
    return values;
  }
  var finalValues = Array.isArray(values) ? [] : {};
  var gen = function gen2(tempValues, parentsKey) {
    var isArrayValues = Array.isArray(tempValues);
    var result = isArrayValues ? [] : {};
    if (tempValues == null || tempValues === void 0) {
      return result;
    }
    Object.keys(tempValues).forEach(function(entityKey) {
      var transformForArray = function transformForArray2(transformList, subItemValue) {
        if (!Array.isArray(transformList)) return entityKey;
        transformList.forEach(function(transform2, idx) {
          if (!transform2) return;
          var subTransformItem = subItemValue === null || subItemValue === void 0 ? void 0 : subItemValue[idx];
          if (typeof transform2 === "function") {
            subItemValue[idx] = transform2(subItemValue, entityKey, tempValues);
          }
          if (_typeof(transform2) === "object" && !Array.isArray(transform2)) {
            Object.keys(transform2).forEach(function(transformArrayItem) {
              var subTransformItemValue = subTransformItem === null || subTransformItem === void 0 ? void 0 : subTransformItem[transformArrayItem];
              if (typeof transform2[transformArrayItem] === "function" && subTransformItemValue) {
                var res = transform2[transformArrayItem](subTransformItem[transformArrayItem], entityKey, tempValues);
                subTransformItem[transformArrayItem] = _typeof(res) === "object" ? res[transformArrayItem] : res;
              } else if (_typeof(transform2[transformArrayItem]) === "object" && Array.isArray(transform2[transformArrayItem]) && subTransformItemValue) {
                transformForArray2(transform2[transformArrayItem], subTransformItemValue);
              }
            });
          }
          if (_typeof(transform2) === "object" && Array.isArray(transform2) && subTransformItem) {
            transformForArray2(transform2, subTransformItem);
          }
        });
        return entityKey;
      };
      var key = parentsKey ? [parentsKey, entityKey].flat(1) : [entityKey].flat(1);
      var itemValue = tempValues[entityKey];
      var transformFunction = get(dataFormatMap, key);
      var transform = function transform2() {
        var tempKey, transformedResult, isTransformedResultPrimitive = false;
        if (typeof transformFunction === "function") {
          transformedResult = transformFunction === null || transformFunction === void 0 ? void 0 : transformFunction(itemValue, entityKey, tempValues);
          var typeOfResult = _typeof(transformedResult);
          if (typeOfResult !== "object" && typeOfResult !== "undefined") {
            tempKey = entityKey;
            isTransformedResultPrimitive = true;
          } else {
            tempKey = transformedResult;
          }
        } else {
          tempKey = transformForArray(transformFunction, itemValue);
        }
        if (Array.isArray(tempKey)) {
          result = set(result, tempKey, itemValue);
          return;
        }
        if (_typeof(tempKey) === "object" && !Array.isArray(finalValues)) {
          finalValues = merge(finalValues, tempKey);
        } else if (_typeof(tempKey) === "object" && Array.isArray(finalValues)) {
          result = _objectSpread2(_objectSpread2({}, result), tempKey);
        } else if (tempKey !== null || tempKey !== void 0) {
          result = set(result, [tempKey], isTransformedResultPrimitive ? transformedResult : itemValue);
        }
      };
      if (transformFunction && typeof transformFunction === "function") {
        transform();
      }
      if (typeof window === "undefined") return;
      if (isPlainObj(itemValue)) {
        var genValues = gen2(itemValue, key);
        if (Object.keys(genValues).length < 1) {
          return;
        }
        result = set(result, [entityKey], genValues);
        return;
      }
      transform();
    });
    return omit2 ? result : tempValues;
  };
  finalValues = Array.isArray(values) && Array.isArray(finalValues) ? _toConsumableArray(gen(values)) : merge$1({}, gen(values), finalValues);
  return finalValues;
};
var __assign = function() {
  __assign = Object.assign || function(t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
        t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
function setQueryToCurrentUrl(params) {
  var _a;
  var URL = (typeof window !== "undefined" ? window : {}).URL;
  var url = new URL((_a = window === null || window === void 0 ? void 0 : window.location) === null || _a === void 0 ? void 0 : _a.href);
  Object.keys(params).forEach(function(key) {
    var value = params[key];
    if (value !== null && value !== void 0) {
      if (Array.isArray(value)) {
        url.searchParams.delete(key);
        value.forEach(function(valueItem) {
          url.searchParams.append(key, valueItem);
        });
      } else if (value instanceof Date) {
        if (!Number.isNaN(value.getTime())) {
          url.searchParams.set(key, value.toISOString());
        }
      } else if (typeof value === "object") {
        url.searchParams.set(key, JSON.stringify(value));
      } else {
        url.searchParams.set(key, value);
      }
    } else {
      url.searchParams.delete(key);
    }
  });
  return url;
}
function useUrlSearchParams(initial, config) {
  var _a;
  if (initial === void 0) {
    initial = {};
  }
  if (config === void 0) {
    config = { disabled: false };
  }
  var _b = reactExports.useState(), forceUpdate = _b[1];
  var locationSearch = typeof window !== "undefined" && ((_a = window === null || window === void 0 ? void 0 : window.location) === null || _a === void 0 ? void 0 : _a.search);
  var urlSearchParams = reactExports.useMemo(function() {
    if (config.disabled)
      return {};
    return new URLSearchParams(locationSearch || {});
  }, [config.disabled, locationSearch]);
  var params = reactExports.useMemo(function() {
    if (config.disabled)
      return {};
    if (typeof window === "undefined" || !window.URL)
      return {};
    var result = [];
    urlSearchParams.forEach(function(value, key) {
      result.push({
        key,
        value
      });
    });
    result = result.reduce(function(acc, val) {
      (acc[val.key] = acc[val.key] || []).push(val);
      return acc;
    }, {});
    result = Object.keys(result).map(function(key) {
      var valueGroup = result[key];
      if (valueGroup.length === 1) {
        return [key, valueGroup[0].value];
      }
      return [key, valueGroup.map(function(_a2) {
        var value = _a2.value;
        return value;
      })];
    });
    var newParams = __assign({}, initial);
    result.forEach(function(_a2) {
      var key = _a2[0], value = _a2[1];
      newParams[key] = parseValue(key, value, {}, initial);
    });
    return newParams;
  }, [config.disabled, initial, urlSearchParams]);
  function redirectToNewSearchParams(newParams) {
    if (typeof window === "undefined" || !window.URL)
      return;
    var url = setQueryToCurrentUrl(newParams);
    if (window.location.search !== url.search) {
      window.history.replaceState({}, "", url.toString());
    }
    if (urlSearchParams.toString() !== url.searchParams.toString()) {
      forceUpdate({});
    }
  }
  reactExports.useEffect(function() {
    if (config.disabled)
      return;
    if (typeof window === "undefined" || !window.URL)
      return;
    redirectToNewSearchParams(__assign(__assign({}, initial), params));
  }, [config.disabled, params]);
  var setParams = function(newParams) {
    redirectToNewSearchParams(newParams);
  };
  reactExports.useEffect(function() {
    if (config.disabled)
      return function() {
      };
    if (typeof window === "undefined" || !window.URL)
      return function() {
      };
    var onPopState = function() {
      forceUpdate({});
    };
    window.addEventListener("popstate", onPopState);
    return function() {
      window.removeEventListener("popstate", onPopState);
    };
  }, [config.disabled]);
  return [params, setParams];
}
var booleanValues = {
  true: true,
  false: false
};
function parseValue(key, _value, types, defaultParams) {
  if (!types)
    return _value;
  var type = types[key];
  var value = _value === void 0 ? defaultParams[key] : _value;
  if (type === Number) {
    return Number(value);
  }
  if (type === Boolean || _value === "true" || _value === "false") {
    return booleanValues[value];
  }
  if (Array.isArray(type)) {
    return type.find(function(item) {
      return item == value;
    }) || defaultParams[key];
  }
  return value;
}
var genProStyle2 = function genProStyle3(token) {
  return _defineProperty({}, token.componentCls, {
    "&-title": {
      marginBlockEnd: token.marginXL,
      fontWeight: "bold"
    },
    "&-container": _defineProperty({
      flexWrap: "wrap",
      maxWidth: "100%"
    }, "> div".concat(token.antCls, "-space-item"), {
      maxWidth: "100%"
    }),
    "&-twoLine": _defineProperty(_defineProperty(_defineProperty(_defineProperty({
      display: "block",
      width: "100%"
    }, "".concat(token.componentCls, "-title"), {
      width: "100%",
      margin: "8px 0"
    }), "".concat(token.componentCls, "-container"), {
      paddingInlineStart: 16
    }), "".concat(token.antCls, "-space-item,").concat(token.antCls, "-form-item"), {
      width: "100%"
    }), "".concat(token.antCls, "-form-item"), {
      "&-control": {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        "&-input": {
          alignItems: "center",
          justifyContent: "flex-end",
          "&-content": {
            flex: "none"
          }
        }
      }
    })
  });
};
function useStyle(prefixCls) {
  return useStyle$2("ProFormGroup", function(token) {
    var proToken = _objectSpread2(_objectSpread2({}, token), {}, {
      componentCls: ".".concat(prefixCls)
    });
    return [genProStyle2(proToken)];
  });
}
var Group = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  var _React$useContext = React.useContext(FieldContext), groupProps = _React$useContext.groupProps;
  var _groupProps$props = _objectSpread2(_objectSpread2({}, groupProps), props), children = _groupProps$props.children, collapsible = _groupProps$props.collapsible, defaultCollapsed = _groupProps$props.defaultCollapsed, style = _groupProps$props.style, labelLayout = _groupProps$props.labelLayout, _groupProps$props$tit = _groupProps$props.title, title = _groupProps$props$tit === void 0 ? props.label : _groupProps$props$tit, tooltip = _groupProps$props.tooltip, _groupProps$props$ali = _groupProps$props.align, align = _groupProps$props$ali === void 0 ? "start" : _groupProps$props$ali, direction = _groupProps$props.direction, _groupProps$props$siz = _groupProps$props.size, size = _groupProps$props$siz === void 0 ? 32 : _groupProps$props$siz, titleStyle = _groupProps$props.titleStyle, titleRender = _groupProps$props.titleRender, spaceProps = _groupProps$props.spaceProps, extra = _groupProps$props.extra, autoFocus = _groupProps$props.autoFocus;
  var _useMountMergeState = useMergedState(function() {
    return defaultCollapsed || false;
  }, {
    value: props.collapsed,
    onChange: props.onCollapse
  }), _useMountMergeState2 = _slicedToArray(_useMountMergeState, 2), collapsed = _useMountMergeState2[0], setCollapsed = _useMountMergeState2[1];
  var _useContext = reactExports.useContext(ConfigProvider.ConfigContext), getPrefixCls = _useContext.getPrefixCls;
  var _useGridHelpers = useGridHelpers(props), ColWrapper = _useGridHelpers.ColWrapper, RowWrapper = _useGridHelpers.RowWrapper;
  var className = getPrefixCls("pro-form-group");
  var _useStyle = useStyle(className), wrapSSR = _useStyle.wrapSSR, hashId = _useStyle.hashId;
  var collapsibleButton = collapsible && /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon$1, {
    style: {
      marginInlineEnd: 8
    },
    rotate: !collapsed ? 90 : void 0
  });
  var label = /* @__PURE__ */ jsxRuntimeExports.jsx(LabelIconTip, {
    label: collapsibleButton ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      children: [collapsibleButton, title]
    }) : title,
    tooltip
  });
  var Wrapper = reactExports.useCallback(function(_ref) {
    var dom = _ref.children;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Space, _objectSpread2(_objectSpread2({}, spaceProps), {}, {
      className: classNames("".concat(className, "-container ").concat(hashId), spaceProps === null || spaceProps === void 0 ? void 0 : spaceProps.className),
      size,
      align,
      direction,
      style: _objectSpread2({
        rowGap: 0
      }, spaceProps === null || spaceProps === void 0 ? void 0 : spaceProps.style),
      children: dom
    }));
  }, [align, className, direction, hashId, size, spaceProps]);
  var titleDom = titleRender ? titleRender(label, props) : label;
  var _useMemo = reactExports.useMemo(function() {
    var hiddenChildren = [];
    var childrenList = React.Children.toArray(children).map(function(element, index) {
      var _element$props;
      if (/* @__PURE__ */ React.isValidElement(element) && element !== null && element !== void 0 && (_element$props = element.props) !== null && _element$props !== void 0 && _element$props.hidden) {
        hiddenChildren.push(element);
        return null;
      }
      if (index === 0 && /* @__PURE__ */ React.isValidElement(element) && autoFocus) {
        return /* @__PURE__ */ React.cloneElement(element, _objectSpread2(_objectSpread2({}, element.props), {}, {
          autoFocus
        }));
      }
      return element;
    });
    return [/* @__PURE__ */ jsxRuntimeExports.jsx(RowWrapper, {
      Wrapper,
      children: childrenList
    }, "children"), hiddenChildren.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      style: {
        display: "none"
      },
      children: hiddenChildren
    }) : null];
  }, [children, RowWrapper, Wrapper, autoFocus]), _useMemo2 = _slicedToArray(_useMemo, 2), childrenDoms = _useMemo2[0], hiddenDoms = _useMemo2[1];
  return wrapSSR(/* @__PURE__ */ jsxRuntimeExports.jsx(ColWrapper, {
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: classNames(className, hashId, _defineProperty({}, "".concat(className, "-twoLine"), labelLayout === "twoLine")),
      style,
      ref,
      children: [hiddenDoms, (title || tooltip || extra) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: "".concat(className, "-title ").concat(hashId).trim(),
        style: titleStyle,
        onClick: function onClick() {
          setCollapsed(!collapsed);
        },
        children: extra ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
          style: {
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between"
          },
          children: [titleDom, /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
            onClick: function onClick(e) {
              return e.stopPropagation();
            },
            children: extra
          })]
        }) : titleDom
      }), /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        style: {
          display: collapsible && collapsed ? "none" : void 0
        },
        children: childrenDoms
      })]
    })
  }));
});
Group.displayName = "ProForm-Group";
var Submitter = function Submitter2(props) {
  var intl = useIntl();
  var form = Form.useFormInstance();
  if (props.render === false) {
    return null;
  }
  var onSubmit = props.onSubmit, render = props.render, onReset = props.onReset, _props$searchConfig = props.searchConfig, searchConfig = _props$searchConfig === void 0 ? {} : _props$searchConfig, submitButtonProps = props.submitButtonProps, resetButtonProps = props.resetButtonProps;
  var _proTheme$useToken = proTheme.useToken(), token = _proTheme$useToken.token;
  var submit = function submit2() {
    form.submit();
    onSubmit === null || onSubmit === void 0 || onSubmit();
  };
  var reset = function reset2() {
    form.resetFields();
    onReset === null || onReset === void 0 || onReset();
  };
  var _searchConfig$submitT = searchConfig.submitText, submitText = _searchConfig$submitT === void 0 ? intl.getMessage("tableForm.submit", "提交") : _searchConfig$submitT, _searchConfig$resetTe = searchConfig.resetText, resetText = _searchConfig$resetTe === void 0 ? intl.getMessage("tableForm.reset", "重置") : _searchConfig$resetTe;
  var dom = [];
  if (resetButtonProps !== false) {
    dom.push(/* @__PURE__ */ reactExports.createElement(Button, _objectSpread2(_objectSpread2({}, omit(resetButtonProps !== null && resetButtonProps !== void 0 ? resetButtonProps : {}, ["preventDefault"])), {}, {
      key: "rest",
      onClick: function onClick(e) {
        var _resetButtonProps$onC;
        if (!(resetButtonProps !== null && resetButtonProps !== void 0 && resetButtonProps.preventDefault)) reset();
        resetButtonProps === null || resetButtonProps === void 0 || (_resetButtonProps$onC = resetButtonProps.onClick) === null || _resetButtonProps$onC === void 0 || _resetButtonProps$onC.call(resetButtonProps, e);
      }
    }), resetText));
  }
  if (submitButtonProps !== false) {
    dom.push(/* @__PURE__ */ reactExports.createElement(Button, _objectSpread2(_objectSpread2({
      type: "primary"
    }, omit(submitButtonProps || {}, ["preventDefault"])), {}, {
      key: "submit",
      onClick: function onClick(e) {
        var _submitButtonProps$on;
        if (!(submitButtonProps !== null && submitButtonProps !== void 0 && submitButtonProps.preventDefault)) submit();
        submitButtonProps === null || submitButtonProps === void 0 || (_submitButtonProps$on = submitButtonProps.onClick) === null || _submitButtonProps$on === void 0 || _submitButtonProps$on.call(submitButtonProps, e);
      }
    }), submitText));
  }
  var renderDom = render ? render(_objectSpread2(_objectSpread2({}, props), {}, {
    form,
    submit,
    reset
  }), dom) : dom;
  if (!renderDom) {
    return null;
  }
  if (Array.isArray(renderDom)) {
    if ((renderDom === null || renderDom === void 0 ? void 0 : renderDom.length) < 1) {
      return null;
    }
    if ((renderDom === null || renderDom === void 0 ? void 0 : renderDom.length) === 1) {
      return renderDom[0];
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      style: {
        display: "flex",
        gap: token.marginXS,
        alignItems: "center"
      },
      children: renderDom
    });
  }
  return renderDom;
};
var _excluded = ["children", "contentRender", "submitter", "fieldProps", "formItemProps", "groupProps", "transformKey", "formRef", "onInit", "form", "loading", "formComponentType", "extraUrlParams", "syncToUrl", "onUrlSearchChange", "onReset", "omitNil", "isKeyPressSubmit", "autoFocusFirstInput", "grid", "rowProps", "colProps"], _excluded2 = ["extraUrlParams", "syncToUrl", "isKeyPressSubmit", "syncToUrlAsImportant", "syncToInitialValues", "children", "contentRender", "submitter", "fieldProps", "proFieldProps", "formItemProps", "groupProps", "dateFormatter", "formRef", "onInit", "form", "formComponentType", "onReset", "grid", "rowProps", "colProps", "omitNil", "request", "params", "initialValues", "formKey", "readonly", "onLoadingChange", "loading"];
var genParams = function genParams2(syncUrl, params, type) {
  if (syncUrl === true) {
    return params;
  }
  return runFunction(syncUrl, params, type);
};
var covertFormName = function covertFormName2(name) {
  if (!name) return name;
  if (Array.isArray(name)) return name;
  return [name];
};
function BaseFormComponents(props) {
  var _ConfigProvider$useCo;
  var children = props.children, contentRender = props.contentRender, submitter = props.submitter;
  props.fieldProps;
  props.formItemProps;
  props.groupProps;
  var transformKey = props.transformKey, propsFormRef = props.formRef, onInit = props.onInit, form = props.form, loading = props.loading;
  props.formComponentType;
  var _props$extraUrlParams = props.extraUrlParams, extraUrlParams = _props$extraUrlParams === void 0 ? {} : _props$extraUrlParams, syncToUrl = props.syncToUrl, onUrlSearchChange = props.onUrlSearchChange, _onReset = props.onReset, _props$omitNil = props.omitNil, omitNil = _props$omitNil === void 0 ? true : _props$omitNil;
  props.isKeyPressSubmit;
  var _props$autoFocusFirst = props.autoFocusFirstInput, autoFocusFirstInput = _props$autoFocusFirst === void 0 ? true : _props$autoFocusFirst, grid = props.grid, rowProps = props.rowProps, colProps = props.colProps, rest = _objectWithoutProperties(props, _excluded);
  var formInstance = Form.useFormInstance();
  var _ref = (ConfigProvider === null || ConfigProvider === void 0 || (_ConfigProvider$useCo = ConfigProvider.useConfig) === null || _ConfigProvider$useCo === void 0 ? void 0 : _ConfigProvider$useCo.call(ConfigProvider)) || {
    componentSize: "middle"
  }, componentSize = _ref.componentSize;
  var formRef = reactExports.useRef(form || formInstance);
  var _useGridHelpers = useGridHelpers({
    grid,
    rowProps
  }), RowWrapper = _useGridHelpers.RowWrapper;
  var getFormInstance = useRefFunction(function() {
    return formInstance;
  });
  var formatValues = reactExports.useMemo(function() {
    return {
      /**
       * 获取被 ProForm 格式化后的所有数据
       * @param allData boolean
       * @returns T
       *
       * @example  getFieldsFormatValue(true) ->返回所有数据，即使没有被 form 托管的
       */
      getFieldsFormatValue: function getFieldsFormatValue(allData) {
        var _getFormInstance;
        return transformKey((_getFormInstance = getFormInstance()) === null || _getFormInstance === void 0 ? void 0 : _getFormInstance.getFieldsValue(allData), omitNil);
      },
      /**
       * 获取被 ProForm 格式化后的单个数据
       * @param nameList (string|number)[]
       * @returns T
       *
       * @example {a:{b:value}} -> getFieldFormatValue(['a', 'b']) -> value
       */
      /** 获取格式化之后的单个数据 */
      getFieldFormatValue: function getFieldFormatValue() {
        var _getFormInstance2;
        var paramsNameList = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
        var nameList = covertFormName(paramsNameList);
        if (!nameList) throw new Error("nameList is require");
        var value = (_getFormInstance2 = getFormInstance()) === null || _getFormInstance2 === void 0 ? void 0 : _getFormInstance2.getFieldValue(nameList);
        var obj = nameList ? set({}, nameList, value) : value;
        var newNameList = _toConsumableArray(nameList);
        newNameList.shift();
        return get(transformKey(obj, omitNil, newNameList), nameList);
      },
      /**
       * 获取被 ProForm 格式化后的单个数据, 包含他的 name
       * @param nameList (string|number)[]
       * @returns T
       *
       * @example  {a:{b:value}} -> getFieldFormatValueObject(['a', 'b']) -> {a:{b:value}}
       */
      /** 获取格式化之后的单个数据 */
      getFieldFormatValueObject: function getFieldFormatValueObject(paramsNameList) {
        var _getFormInstance3;
        var nameList = covertFormName(paramsNameList);
        var value = (_getFormInstance3 = getFormInstance()) === null || _getFormInstance3 === void 0 ? void 0 : _getFormInstance3.getFieldValue(nameList);
        var obj = nameList ? set({}, nameList, value) : value;
        return transformKey(obj, omitNil, nameList);
      },
      /** 
      /**
       *验字段后返回格式化之后的所有数据
       * @param nameList (string|number)[]
       * @returns T
       * 
       * @example validateFieldsReturnFormatValue -> {a:{b:value}}
       */
      validateFieldsReturnFormatValue: (function() {
        var _validateFieldsReturnFormatValue = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee(nameList) {
          var _getFormInstance4;
          var values, transformedKey;
          return _regeneratorRuntime().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                if (!(!Array.isArray(nameList) && nameList)) {
                  _context.next = 2;
                  break;
                }
                throw new Error("nameList must be array");
              case 2:
                _context.next = 4;
                return (_getFormInstance4 = getFormInstance()) === null || _getFormInstance4 === void 0 ? void 0 : _getFormInstance4.validateFields(nameList);
              case 4:
                values = _context.sent;
                transformedKey = transformKey(values, omitNil);
                return _context.abrupt("return", transformedKey ? transformedKey : {});
              case 7:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }));
        function validateFieldsReturnFormatValue(_x) {
          return _validateFieldsReturnFormatValue.apply(this, arguments);
        }
        return validateFieldsReturnFormatValue;
      })()
    };
  }, [omitNil, transformKey]);
  var items = reactExports.useMemo(function() {
    return React.Children.toArray(children).map(function(item, index) {
      if (index === 0 && /* @__PURE__ */ React.isValidElement(item) && autoFocusFirstInput) {
        return /* @__PURE__ */ React.cloneElement(item, _objectSpread2(_objectSpread2({}, item.props), {}, {
          autoFocus: autoFocusFirstInput
        }));
      }
      return item;
    });
  }, [autoFocusFirstInput, children]);
  var submitterProps = reactExports.useMemo(function() {
    return typeof submitter === "boolean" || !submitter ? {} : submitter;
  }, [submitter]);
  var submitterNode = reactExports.useMemo(function() {
    if (submitter === false) return void 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Submitter, _objectSpread2(_objectSpread2({}, submitterProps), {}, {
      onReset: function onReset() {
        var _formRef$current, _submitterProps$onRes;
        var finalValues = transformKey((_formRef$current = formRef.current) === null || _formRef$current === void 0 ? void 0 : _formRef$current.getFieldsValue(), omitNil);
        submitterProps === null || submitterProps === void 0 || (_submitterProps$onRes = submitterProps.onReset) === null || _submitterProps$onRes === void 0 || _submitterProps$onRes.call(submitterProps, finalValues);
        _onReset === null || _onReset === void 0 || _onReset(finalValues);
        if (syncToUrl) {
          var _formRef$current2;
          var params = Object.keys(transformKey((_formRef$current2 = formRef.current) === null || _formRef$current2 === void 0 ? void 0 : _formRef$current2.getFieldsValue(), false)).reduce(function(pre, next) {
            return _objectSpread2(_objectSpread2({}, pre), {}, _defineProperty({}, next, finalValues[next] || void 0));
          }, extraUrlParams);
          onUrlSearchChange(genParams(syncToUrl, params || {}, "set"));
        }
      },
      submitButtonProps: _objectSpread2({
        loading
      }, submitterProps.submitButtonProps)
    }), "submitter");
  }, [submitter, submitterProps, loading, transformKey, omitNil, _onReset, syncToUrl, extraUrlParams, onUrlSearchChange]);
  var content = reactExports.useMemo(function() {
    var wrapItems = grid ? /* @__PURE__ */ jsxRuntimeExports.jsx(RowWrapper, {
      children: items
    }) : items;
    if (contentRender) {
      return contentRender(wrapItems, submitterNode, formRef.current);
    }
    return wrapItems;
  }, [grid, RowWrapper, items, contentRender, submitterNode]);
  var preInitialValues = usePrevious(props.initialValues);
  reactExports.useEffect(function() {
    if (syncToUrl || !props.initialValues || !preInitialValues || rest.request) return;
    var isEqual = isDeepEqualReact(props.initialValues, preInitialValues);
    noteOnce(isEqual, "initialValues 只在 form 初始化时生效，如果你需要异步加载推荐使用 request，或者 initialValues ? <Form/> : null ");
    noteOnce(isEqual, "The initialValues only take effect when the form is initialized, if you need to load asynchronously recommended request, or the initialValues ? <Form/> : null ");
  }, [props.initialValues]);
  reactExports.useImperativeHandle(propsFormRef, function() {
    return _objectSpread2(_objectSpread2({}, formRef.current), formatValues);
  }, [formatValues, formRef.current]);
  reactExports.useEffect(function() {
    var _formRef$current3, _formRef$current3$get;
    var finalValues = transformKey((_formRef$current3 = formRef.current) === null || _formRef$current3 === void 0 || (_formRef$current3$get = _formRef$current3.getFieldsValue) === null || _formRef$current3$get === void 0 ? void 0 : _formRef$current3$get.call(_formRef$current3, true), omitNil);
    onInit === null || onInit === void 0 || onInit(finalValues, _objectSpread2(_objectSpread2({}, formRef.current), formatValues));
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProFormContext.Provider, {
    value: _objectSpread2(_objectSpread2({}, formatValues), {}, {
      formRef
    }),
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ConfigProvider, {
      componentSize: rest.size || componentSize,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GridContext.Provider, {
        value: {
          grid,
          colProps
        },
        children: [rest.component !== false && /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
          type: "text",
          style: {
            display: "none"
          }
        }), content]
      })
    })
  });
}
var requestFormCacheId = 0;
function BaseForm(props) {
  var _props$extraUrlParams2 = props.extraUrlParams, extraUrlParams = _props$extraUrlParams2 === void 0 ? {} : _props$extraUrlParams2, syncToUrl = props.syncToUrl, isKeyPressSubmit = props.isKeyPressSubmit, _props$syncToUrlAsImp = props.syncToUrlAsImportant, syncToUrlAsImportant = _props$syncToUrlAsImp === void 0 ? false : _props$syncToUrlAsImp, _props$syncToInitialV = props.syncToInitialValues, syncToInitialValues = _props$syncToInitialV === void 0 ? true : _props$syncToInitialV;
  props.children;
  props.contentRender;
  props.submitter;
  var fieldProps = props.fieldProps, proFieldProps = props.proFieldProps, formItemProps = props.formItemProps, groupProps = props.groupProps, _props$dateFormatter = props.dateFormatter, dateFormatter = _props$dateFormatter === void 0 ? "string" : _props$dateFormatter, propsFormRef = props.formRef;
  props.onInit;
  var form = props.form, formComponentType = props.formComponentType;
  props.onReset;
  props.grid;
  props.rowProps;
  props.colProps;
  var _props$omitNil2 = props.omitNil, omitNil = _props$omitNil2 === void 0 ? true : _props$omitNil2, request = props.request, params = props.params, initialValues = props.initialValues, _props$formKey = props.formKey, formKey = _props$formKey === void 0 ? requestFormCacheId : _props$formKey;
  props.readonly;
  var onLoadingChange = props.onLoadingChange, propsLoading = props.loading, propRest = _objectWithoutProperties(props, _excluded2);
  var formRef = reactExports.useRef({});
  var _useMountMergeState = useMergedState(false, {
    onChange: onLoadingChange,
    value: propsLoading
  }), _useMountMergeState2 = _slicedToArray(_useMountMergeState, 2), loading = _useMountMergeState2[0], setLoading = _useMountMergeState2[1];
  var _useUrlSearchParams = useUrlSearchParams({}, {
    disabled: !syncToUrl
  }), _useUrlSearchParams2 = _slicedToArray(_useUrlSearchParams, 2), urlSearch = _useUrlSearchParams2[0], setUrlSearch = _useUrlSearchParams2[1];
  var curFormKey = reactExports.useRef(nanoid());
  reactExports.useEffect(function() {
    requestFormCacheId += 0;
  }, []);
  var _useFetchData = useFetchData({
    request,
    params,
    proFieldKey: formKey
  }), _useFetchData2 = _slicedToArray(_useFetchData, 1), initialData = _useFetchData2[0];
  var _useContext = reactExports.useContext(ConfigProvider.ConfigContext), getPrefixCls = _useContext.getPrefixCls;
  var prefixCls = getPrefixCls("pro-form");
  var _useStyle = useStyle$2("ProForm", function(token) {
    return _defineProperty({}, ".".concat(prefixCls), _defineProperty({}, "> div:not(".concat(token.proComponentsCls, "-form-light-filter)"), {
      ".pro-field": {
        maxWidth: "100%",
        "@media screen and (max-width: 575px)": {
          // 减少了 form 的 padding
          maxWidth: "calc(93vw - 48px)"
        },
        // 适用于短数字，短文本或者选项
        "&-xs": {
          width: 104
        },
        "&-s": {
          width: 216
        },
        // 适用于较短字段录入、如姓名、电话、ID 等。
        "&-sm": {
          width: 216
        },
        "&-m": {
          width: 328
        },
        // 标准宽度，适用于大部分字段长度
        "&-md": {
          width: 328
        },
        "&-l": {
          width: 440
        },
        // 适用于较长字段录入，如长网址、标签组、文件路径等。
        "&-lg": {
          width: 440
        },
        // 适用于长文本录入，如长链接、描述、备注等，通常搭配自适应多行输入框或定高文本域使用。
        "&-xl": {
          width: 552
        }
      }
    }));
  }), wrapSSR = _useStyle.wrapSSR, hashId = _useStyle.hashId;
  var _useState = reactExports.useState(function() {
    if (!syncToUrl) {
      return {};
    }
    return genParams(syncToUrl, urlSearch, "get");
  }), _useState2 = _slicedToArray(_useState, 2), urlParamsMergeInitialValues = _useState2[0], setUrlParamsMergeInitialValues = _useState2[1];
  var transformKeyRef = reactExports.useRef({});
  var fieldsValueType = reactExports.useRef({});
  var transformKey = useRefFunction(function(values, paramsOmitNil, parentKey) {
    return transformKeySubmitValue(conversionMomentValue(values, dateFormatter, fieldsValueType.current, paramsOmitNil, parentKey), transformKeyRef.current, paramsOmitNil);
  });
  reactExports.useEffect(function() {
    if (syncToInitialValues) return;
    setUrlParamsMergeInitialValues({});
  }, [syncToInitialValues]);
  var getGenParams = useRefFunction(function() {
    return _objectSpread2(_objectSpread2({}, urlSearch), extraUrlParams);
  });
  reactExports.useEffect(function() {
    if (!syncToUrl) return;
    setUrlSearch(genParams(syncToUrl, getGenParams(), "set"));
  }, [extraUrlParams, getGenParams, syncToUrl]);
  var getPopupContainer = reactExports.useMemo(function() {
    if (typeof window === "undefined") return void 0;
    if (formComponentType && ["DrawerForm"].includes(formComponentType)) {
      return function(e) {
        return e.parentNode || document.body;
      };
    }
    return void 0;
  }, [formComponentType]);
  var onFinish = useRefFunction(/* @__PURE__ */ _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2() {
    var _formRef$current4, _formRef$current4$get, finalValues, response, _formRef$current5, _formRef$current5$get, syncToUrlParams;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          if (propRest.onFinish) {
            _context2.next = 2;
            break;
          }
          return _context2.abrupt("return");
        case 2:
          if (!loading) {
            _context2.next = 4;
            break;
          }
          return _context2.abrupt("return");
        case 4:
          _context2.prev = 4;
          finalValues = formRef === null || formRef === void 0 || (_formRef$current4 = formRef.current) === null || _formRef$current4 === void 0 || (_formRef$current4$get = _formRef$current4.getFieldsFormatValue) === null || _formRef$current4$get === void 0 ? void 0 : _formRef$current4$get.call(_formRef$current4);
          response = propRest.onFinish(finalValues);
          if (response instanceof Promise) {
            setLoading(true);
          }
          _context2.next = 10;
          return response;
        case 10:
          if (syncToUrl) {
            syncToUrlParams = Object.keys(formRef === null || formRef === void 0 || (_formRef$current5 = formRef.current) === null || _formRef$current5 === void 0 || (_formRef$current5$get = _formRef$current5.getFieldsFormatValue) === null || _formRef$current5$get === void 0 ? void 0 : _formRef$current5$get.call(_formRef$current5, void 0, false)).reduce(function(pre, next) {
              var _finalValues$next;
              return _objectSpread2(_objectSpread2({}, pre), {}, _defineProperty({}, next, (_finalValues$next = finalValues[next]) !== null && _finalValues$next !== void 0 ? _finalValues$next : void 0));
            }, extraUrlParams);
            Object.keys(urlSearch).forEach(function(key) {
              if (syncToUrlParams[key] !== false && syncToUrlParams[key] !== 0 && !syncToUrlParams[key]) {
                syncToUrlParams[key] = void 0;
              }
            });
            setUrlSearch(genParams(syncToUrl, syncToUrlParams, "set"));
          }
          setLoading(false);
          _context2.next = 18;
          break;
        case 14:
          _context2.prev = 14;
          _context2.t0 = _context2["catch"](4);
          console.log(_context2.t0);
          setLoading(false);
        case 18:
        case "end":
          return _context2.stop();
      }
    }, _callee2, null, [[4, 14]]);
  })));
  reactExports.useImperativeHandle(propsFormRef, function() {
    return formRef.current;
  }, [!initialData]);
  if (!initialData && props.request) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
      style: {
        paddingTop: 50,
        paddingBottom: 50,
        textAlign: "center"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {})
    });
  }
  return wrapSSR(/* @__PURE__ */ jsxRuntimeExports.jsx(EditOrReadOnlyContext.Provider, {
    value: {
      mode: props.readonly ? "read" : "edit"
    },
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProConfigProvider, {
      needDeps: true,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(FieldContext.Provider, {
        value: {
          formRef,
          fieldProps,
          proFieldProps,
          formItemProps,
          groupProps,
          formComponentType,
          getPopupContainer,
          formKey: curFormKey.current,
          setFieldValueType: function setFieldValueType(name, _ref4) {
            var _ref4$valueType = _ref4.valueType, valueType = _ref4$valueType === void 0 ? "text" : _ref4$valueType, dateFormat = _ref4.dateFormat, transform = _ref4.transform;
            if (!Array.isArray(name)) return;
            transformKeyRef.current = set(transformKeyRef.current, name, transform);
            fieldsValueType.current = set(fieldsValueType.current, name, {
              valueType,
              dateFormat
            });
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormListContext.Provider, {
          value: {},
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Form, _objectSpread2(_objectSpread2({
            onKeyPress: function onKeyPress(event) {
              if (!isKeyPressSubmit) return;
              if (event.key === "Enter") {
                var _formRef$current6;
                (_formRef$current6 = formRef.current) === null || _formRef$current6 === void 0 || _formRef$current6.submit();
              }
            },
            autoComplete: "off",
            form
          }, omit(propRest, ["ref", "labelWidth", "autoFocusFirstInput"])), {}, {
            ref: function ref(instance) {
              if (!formRef.current) return;
              formRef.current.nativeElement = instance === null || instance === void 0 ? void 0 : instance.nativeElement;
            },
            initialValues: syncToUrlAsImportant ? _objectSpread2(_objectSpread2(_objectSpread2({}, initialValues), initialData), urlParamsMergeInitialValues) : _objectSpread2(_objectSpread2(_objectSpread2({}, urlParamsMergeInitialValues), initialValues), initialData),
            onValuesChange: function onValuesChange(changedValues, values) {
              var _propRest$onValuesCha;
              propRest === null || propRest === void 0 || (_propRest$onValuesCha = propRest.onValuesChange) === null || _propRest$onValuesCha === void 0 || _propRest$onValuesCha.call(propRest, transformKey(changedValues, !!omitNil), transformKey(values, !!omitNil));
            },
            className: classNames(props.className, prefixCls, hashId),
            onFinish,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(BaseFormComponents, _objectSpread2(_objectSpread2({
              transformKey,
              autoComplete: "off",
              loading,
              onUrlSearchChange: setUrlSearch
            }, props), {}, {
              formRef,
              initialValues: _objectSpread2(_objectSpread2({}, initialValues), initialData)
            }))
          }))
        })
      })
    })
  }));
}
function ProForm(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(BaseForm, _objectSpread2({
    layout: "vertical",
    contentRender: function contentRender(items, submitter) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {
        children: [items, submitter]
      });
    }
  }, props));
}
ProForm.Group = Group;
ProForm.useForm = Form.useForm;
ProForm.Item = ProFormItem;
ProForm.useWatch = Form.useWatch;
ProForm.ErrorList = Form.ErrorList;
ProForm.Provider = Form.Provider;
ProForm.useFormInstance = Form.useFormInstance;
ProForm.EditOrReadOnlyContext = EditOrReadOnlyContext;
const Vector = "data:image/svg+xml,%3csvg%20width='18'%20height='14'%20viewBox='0%200%2018%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Vector'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9%204.1875C7.4467%204.1875%206.1875%205.4467%206.1875%207C6.1875%208.5533%207.4467%209.8125%209%209.8125C10.5533%209.8125%2011.8125%208.5533%2011.8125%207C11.8125%205.4467%2010.5533%204.1875%209%204.1875ZM7.3125%207C7.3125%206.06802%208.06802%205.3125%209%205.3125C9.93198%205.3125%2010.6875%206.06802%2010.6875%207C10.6875%207.93198%209.93198%208.6875%209%208.6875C8.06802%208.6875%207.3125%207.93198%207.3125%207Z'%20fill='black'%20fill-opacity='0.8'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9%200.4375C5.6144%200.4375%203.33397%202.46565%202.01043%204.18515L1.98656%204.21615C1.68723%204.6049%201.41155%204.96294%201.22452%205.3863C1.02423%205.83965%200.9375%206.33377%200.9375%207C0.9375%207.66623%201.02423%208.16035%201.22452%208.6137C1.41155%209.03706%201.68723%209.3951%201.98656%209.78386L2.01043%209.81485C3.33397%2011.5344%205.6144%2013.5625%209%2013.5625C12.3856%2013.5625%2014.666%2011.5344%2015.9896%209.81485L16.0134%209.78387C16.3128%209.39511%2016.5885%209.03707%2016.7755%208.6137C16.9758%208.16035%2017.0625%207.66623%2017.0625%207C17.0625%206.33377%2016.9758%205.83965%2016.7755%205.3863C16.5885%204.96293%2016.3128%204.60489%2016.0134%204.21613L15.9896%204.18515C14.666%202.46565%2012.3856%200.4375%209%200.4375ZM2.90191%204.87135C4.12398%203.28369%206.11277%201.5625%209%201.5625C11.8872%201.5625%2013.876%203.28369%2015.0981%204.87135C15.427%205.29869%2015.6197%205.55404%2015.7464%205.84091C15.8649%206.10901%2015.9375%206.4367%2015.9375%207C15.9375%207.5633%2015.8649%207.89099%2015.7464%208.15909C15.6197%208.44596%2015.427%208.70131%2015.0981%209.12865C13.876%2010.7163%2011.8872%2012.4375%209%2012.4375C6.11277%2012.4375%204.12398%2010.7163%202.90191%209.12865C2.57298%208.70131%202.3803%208.44596%202.25357%208.15909C2.13513%207.89099%202.0625%207.5633%202.0625%207C2.0625%206.4367%202.13513%206.10901%202.25357%205.84091C2.3803%205.55404%202.57298%205.29869%202.90191%204.87135Z'%20fill='black'%20fill-opacity='0.8'/%3e%3c/g%3e%3c/svg%3e";
const EyeClosed = "data:image/svg+xml,%3csvg%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_5137_41300)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M16.7215%204.73313C17.0071%204.8555%2017.1393%205.18618%2017.017%205.47172L16.4999%205.25014C17.017%205.47172%2017.017%205.47159%2017.017%205.47172L17.0164%205.47298L17.0156%205.47485L17.0132%205.48037L17.0052%205.49842C16.9985%205.51353%2016.9889%205.53469%2016.9764%205.56145C16.9515%205.61496%2016.9149%205.69095%2016.8666%205.78576C16.77%205.97525%2016.6256%206.24065%2016.4313%206.55249C16.1121%207.06477%2015.6543%207.70839%2015.0464%208.34778L15.7727%209.07403C15.9924%209.2937%2015.9924%209.64985%2015.7727%209.86952C15.553%2010.0892%2015.1969%2010.0892%2014.9772%209.86952L14.2268%209.11909C13.732%209.53361%2013.1646%209.92267%2012.5213%2010.2423L13.2214%2011.3184C13.3909%2011.5788%2013.3171%2011.9272%2013.0567%2012.0966C12.7963%2012.2661%2012.4479%2012.1923%2012.2785%2011.9319L11.4616%2010.6765C10.8771%2010.8674%2010.2442%2010.9971%209.56244%2011.0436V12.3751C9.56244%2012.6858%209.3106%2012.9376%208.99994%2012.9376C8.68928%2012.9376%208.43744%2012.6858%208.43744%2012.3751V11.0436C7.77667%2010.9985%207.16182%2010.8753%206.59237%2010.6939L5.78681%2011.932C5.61738%2012.1924%205.26895%2012.2661%205.00855%2012.0967C4.74816%2011.9272%204.67443%2011.5788%204.84386%2011.3184L5.52817%2010.2667C4.87988%209.95014%204.30786%209.56277%203.80882%209.14884L3.08808%209.86957C2.86841%2010.0892%202.51226%2010.0892%202.29259%209.86957C2.07292%209.6499%202.07292%209.29375%202.29259%209.07408L2.98541%208.38125C2.36699%207.73649%201.90144%207.08506%201.57708%206.56614C1.37988%206.25067%201.23345%205.98188%201.13541%205.78991C1.08636%205.69386%201.04933%205.61685%201.02403%205.56262C1.01137%205.5355%201.00165%205.51406%200.994811%205.49876L0.986716%205.48046L0.984284%205.47488L0.98347%205.47299L0.983163%205.47228C0.983106%205.47215%200.982924%205.47172%201.49994%205.25014L0.983163%205.47228C0.860788%205.18674%200.992821%204.8555%201.27836%204.73313C1.56367%204.61085%201.89404%204.74281%202.01666%205.02786C2.01662%205.02776%202.0167%205.02796%202.01666%205.02786L2.01738%205.0295L2.02193%205.03979C2.02635%205.04968%202.03355%205.06557%202.04354%205.087C2.06354%205.12987%202.09472%205.19483%202.13732%205.27825C2.22259%205.44521%202.35321%205.68535%202.53104%205.96984C2.88775%206.5405%203.42868%207.28046%204.1667%207.96634C4.81613%208.56987%205.61194%209.12581%206.56374%209.492C7.2796%209.76742%208.08903%209.93764%208.99994%209.93764C9.93123%209.93764%2010.7565%209.75972%2011.4843%209.47326C12.4303%209.10089%2013.2207%208.54133%2013.865%207.93664C14.5921%207.25412%2015.1251%206.52151%2015.4765%205.95755C15.6517%205.67637%2015.7804%205.43934%2015.8644%205.27465C15.9064%205.19236%2015.9371%205.12832%2015.9568%205.08608C15.9666%205.06496%2015.9737%205.04931%2015.9781%205.03957L15.9825%205.02946L15.9829%205.02856C15.9829%205.02864%2015.983%205.02849%2015.9829%205.02856M16.7215%204.73313C16.4361%204.61078%2016.1054%204.74318%2015.9829%205.02856L16.7215%204.73313ZM2.01666%205.02786C2.01662%205.02776%202.0167%205.02796%202.01666%205.02786V5.02786Z'%20fill='%23C5CEE0'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_5137_41300'%3e%3crect%20width='18'%20height='18'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
export {
  EyeClosed as E,
  ProForm as P,
  Vector as V
};
