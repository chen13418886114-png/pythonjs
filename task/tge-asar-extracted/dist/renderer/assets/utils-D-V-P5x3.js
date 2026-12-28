import { c as _defineProperty, _ as _typeof, R as React, b as _objectSpread2, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { a7 as warningOnce, a8 as _asyncToGenerator, a9 as _regeneratorRuntime, _ as _toConsumableArray, aa as _inherits, ab as _createSuper, ac as _classCallCheck, ad as _assertThisInitialized, ae as _createClass, a6 as _objectWithoutProperties, c as classNames, T as _extends, af as pickAttrs, ag as unit, ah as clearFix, ai as textEllipsis, aj as Keyframe, ak as initFadeMotion, al as blue, I as genStyleHooks, am as merge, an as genCollapseMotion, ao as resetComponent, S as Icon, C as ConfigContext, ap as CSSMotion, o as omit, aq as initCollapseMotion, ar as CSSMotionList, as as cloneElement, B as Button, at as RefIcon$6, u as useComponentConfig, au as DisabledContext, Q as useMergedState, J as useLocale, K as localeValues, a0 as reactDomExports } from "./index-DIDChr1b.js";
import { u as useForceUpdate } from "./zh_CN-Byg1xr3R.js";
import { R as RefIcon$4 } from "./index-DZF8Sx1x.js";
import { R as RefIcon$5 } from "./index-DlUmoXKA.js";
import { P as Progress } from "./progress-D1Q7e0aZ.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { t as trimProxyParts } from "./clipboard-YrV0vYe7.js";
const attrAccept = (function(file, acceptedFiles) {
  if (file && acceptedFiles) {
    var acceptedFilesArray = Array.isArray(acceptedFiles) ? acceptedFiles : acceptedFiles.split(",");
    var fileName = file.name || "";
    var mimeType = file.type || "";
    var baseMimeType = mimeType.replace(/\/.*$/, "");
    return acceptedFilesArray.some(function(type) {
      var validType = type.trim();
      if (/^\*(\/\*)?$/.test(type)) {
        return true;
      }
      if (validType.charAt(0) === ".") {
        var lowerFileName = fileName.toLowerCase();
        var lowerType = validType.toLowerCase();
        var affixList = [lowerType];
        if (lowerType === ".jpg" || lowerType === ".jpeg") {
          affixList = [".jpg", ".jpeg"];
        }
        return affixList.some(function(affix) {
          return lowerFileName.endsWith(affix);
        });
      }
      if (/\/\*$/.test(validType)) {
        return baseMimeType === validType.replace(/\/.*$/, "");
      }
      if (mimeType === validType) {
        return true;
      }
      if (/^\w+$/.test(validType)) {
        warningOnce(false, "Upload takes an invalidate 'accept' type '".concat(validType, "'.Skip for check."));
        return true;
      }
      return false;
    });
  }
  return true;
});
function getError(option, xhr) {
  var msg = "cannot ".concat(option.method, " ").concat(option.action, " ").concat(xhr.status, "'");
  var err = new Error(msg);
  err.status = xhr.status;
  err.method = option.method;
  err.url = option.action;
  return err;
}
function getBody(xhr) {
  var text = xhr.responseText || xhr.response;
  if (!text) {
    return text;
  }
  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}
function upload(option) {
  var xhr = new XMLHttpRequest();
  if (option.onProgress && xhr.upload) {
    xhr.upload.onprogress = function progress(e) {
      if (e.total > 0) {
        e.percent = e.loaded / e.total * 100;
      }
      option.onProgress(e);
    };
  }
  var formData = new FormData();
  if (option.data) {
    Object.keys(option.data).forEach(function(key) {
      var value = option.data[key];
      if (Array.isArray(value)) {
        value.forEach(function(item) {
          formData.append("".concat(key, "[]"), item);
        });
        return;
      }
      formData.append(key, value);
    });
  }
  if (option.file instanceof Blob) {
    formData.append(option.filename, option.file, option.file.name);
  } else {
    formData.append(option.filename, option.file);
  }
  xhr.onerror = function error(e) {
    option.onError(e);
  };
  xhr.onload = function onload() {
    if (xhr.status < 200 || xhr.status >= 300) {
      return option.onError(getError(option, xhr), getBody(xhr));
    }
    return option.onSuccess(getBody(xhr), xhr);
  };
  xhr.open(option.method, option.action, true);
  if (option.withCredentials && "withCredentials" in xhr) {
    xhr.withCredentials = true;
  }
  var headers = option.headers || {};
  if (headers["X-Requested-With"] !== null) {
    xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest");
  }
  Object.keys(headers).forEach(function(h) {
    if (headers[h] !== null) {
      xhr.setRequestHeader(h, headers[h]);
    }
  });
  xhr.send(formData);
  return {
    abort: function abort() {
      xhr.abort();
    }
  };
}
var traverseFileTree = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee4(files, isAccepted) {
    var flattenFileList, progressFileList, readDirectory, _readDirectory, readFile, _readFile, _traverseFileTree, wipIndex;
    return _regeneratorRuntime().wrap(function _callee4$(_context4) {
      while (1) switch (_context4.prev = _context4.next) {
        case 0:
          _readFile = function _readFile3() {
            _readFile = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee3(item) {
              return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                while (1) switch (_context3.prev = _context3.next) {
                  case 0:
                    return _context3.abrupt("return", new Promise(function(reslove) {
                      item.file(function(file) {
                        if (isAccepted(file)) {
                          if (item.fullPath && !file.webkitRelativePath) {
                            Object.defineProperties(file, {
                              webkitRelativePath: {
                                writable: true
                              }
                            });
                            file.webkitRelativePath = item.fullPath.replace(/^\//, "");
                            Object.defineProperties(file, {
                              webkitRelativePath: {
                                writable: false
                              }
                            });
                          }
                          reslove(file);
                        } else {
                          reslove(null);
                        }
                      });
                    }));
                  case 1:
                  case "end":
                    return _context3.stop();
                }
              }, _callee3);
            }));
            return _readFile.apply(this, arguments);
          };
          readFile = function _readFile2(_x4) {
            return _readFile.apply(this, arguments);
          };
          _readDirectory = function _readDirectory3() {
            _readDirectory = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2(directory) {
              var dirReader, entries, results, n, i;
              return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                while (1) switch (_context2.prev = _context2.next) {
                  case 0:
                    dirReader = directory.createReader();
                    entries = [];
                  case 2:
                    _context2.next = 5;
                    return new Promise(function(resolve) {
                      dirReader.readEntries(resolve, function() {
                        return resolve([]);
                      });
                    });
                  case 5:
                    results = _context2.sent;
                    n = results.length;
                    if (n) {
                      _context2.next = 9;
                      break;
                    }
                    return _context2.abrupt("break", 12);
                  case 9:
                    for (i = 0; i < n; i++) {
                      entries.push(results[i]);
                    }
                    _context2.next = 2;
                    break;
                  case 12:
                    return _context2.abrupt("return", entries);
                  case 13:
                  case "end":
                    return _context2.stop();
                }
              }, _callee2);
            }));
            return _readDirectory.apply(this, arguments);
          };
          readDirectory = function _readDirectory2(_x3) {
            return _readDirectory.apply(this, arguments);
          };
          flattenFileList = [];
          progressFileList = [];
          files.forEach(function(file) {
            return progressFileList.push(file.webkitGetAsEntry());
          });
          _traverseFileTree = /* @__PURE__ */ (function() {
            var _ref2 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee(item, path) {
              var _file, entries;
              return _regeneratorRuntime().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    if (item) {
                      _context.next = 2;
                      break;
                    }
                    return _context.abrupt("return");
                  case 2:
                    item.path = path || "";
                    if (!item.isFile) {
                      _context.next = 10;
                      break;
                    }
                    _context.next = 6;
                    return readFile(item);
                  case 6:
                    _file = _context.sent;
                    if (_file) {
                      flattenFileList.push(_file);
                    }
                    _context.next = 15;
                    break;
                  case 10:
                    if (!item.isDirectory) {
                      _context.next = 15;
                      break;
                    }
                    _context.next = 13;
                    return readDirectory(item);
                  case 13:
                    entries = _context.sent;
                    progressFileList.push.apply(progressFileList, _toConsumableArray(entries));
                  case 15:
                  case "end":
                    return _context.stop();
                }
              }, _callee);
            }));
            return function _traverseFileTree2(_x5, _x6) {
              return _ref2.apply(this, arguments);
            };
          })();
          wipIndex = 0;
        case 9:
          if (!(wipIndex < progressFileList.length)) {
            _context4.next = 15;
            break;
          }
          _context4.next = 12;
          return _traverseFileTree(progressFileList[wipIndex]);
        case 12:
          wipIndex++;
          _context4.next = 9;
          break;
        case 15:
          return _context4.abrupt("return", flattenFileList);
        case 16:
        case "end":
          return _context4.stop();
      }
    }, _callee4);
  }));
  return function traverseFileTree2(_x, _x2) {
    return _ref.apply(this, arguments);
  };
})();
var now = +/* @__PURE__ */ new Date();
var index = 0;
function uid() {
  return "rc-upload-".concat(now, "-").concat(++index);
}
var _excluded = ["component", "prefixCls", "className", "classNames", "disabled", "id", "name", "style", "styles", "multiple", "accept", "capture", "children", "directory", "openFileDialogOnClick", "onMouseEnter", "onMouseLeave", "hasControlInside"];
var AjaxUploader = /* @__PURE__ */ (function(_Component) {
  _inherits(AjaxUploader2, _Component);
  var _super = _createSuper(AjaxUploader2);
  function AjaxUploader2() {
    var _this;
    _classCallCheck(this, AjaxUploader2);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "state", {
      uid: uid()
    });
    _defineProperty(_assertThisInitialized(_this), "reqs", {});
    _defineProperty(_assertThisInitialized(_this), "fileInput", void 0);
    _defineProperty(_assertThisInitialized(_this), "_isMounted", void 0);
    _defineProperty(_assertThisInitialized(_this), "onChange", function(e) {
      var _this$props = _this.props, accept = _this$props.accept, directory = _this$props.directory;
      var files = e.target.files;
      var acceptedFiles = _toConsumableArray(files).filter(function(file) {
        return !directory || attrAccept(file, accept);
      });
      _this.uploadFiles(acceptedFiles);
      _this.reset();
    });
    _defineProperty(_assertThisInitialized(_this), "onClick", function(event) {
      var el = _this.fileInput;
      if (!el) {
        return;
      }
      var target = event.target;
      var onClick = _this.props.onClick;
      if (target && target.tagName === "BUTTON") {
        var parent = el.parentNode;
        parent.focus();
        target.blur();
      }
      el.click();
      if (onClick) {
        onClick(event);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onKeyDown", function(e) {
      if (e.key === "Enter") {
        _this.onClick(e);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onDataTransferFiles", /* @__PURE__ */ (function() {
      var _ref = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee(dataTransfer, existFileCallback) {
        var _this$props2, multiple, accept, directory, items, files, acceptFiles;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _this$props2 = _this.props, multiple = _this$props2.multiple, accept = _this$props2.accept, directory = _this$props2.directory;
              items = _toConsumableArray(dataTransfer.items || []);
              files = _toConsumableArray(dataTransfer.files || []);
              if (files.length > 0 || items.some(function(item) {
                return item.kind === "file";
              })) {
                existFileCallback === null || existFileCallback === void 0 || existFileCallback();
              }
              if (!directory) {
                _context.next = 11;
                break;
              }
              _context.next = 7;
              return traverseFileTree(Array.prototype.slice.call(items), function(_file) {
                return attrAccept(_file, _this.props.accept);
              });
            case 7:
              files = _context.sent;
              _this.uploadFiles(files);
              _context.next = 14;
              break;
            case 11:
              acceptFiles = _toConsumableArray(files).filter(function(file) {
                return attrAccept(file, accept);
              });
              if (multiple === false) {
                acceptFiles = files.slice(0, 1);
              }
              _this.uploadFiles(acceptFiles);
            case 14:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function(_x, _x2) {
        return _ref.apply(this, arguments);
      };
    })());
    _defineProperty(_assertThisInitialized(_this), "onFilePaste", /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee2(e) {
        var pastable, clipboardData;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              pastable = _this.props.pastable;
              if (pastable) {
                _context2.next = 3;
                break;
              }
              return _context2.abrupt("return");
            case 3:
              if (!(e.type === "paste")) {
                _context2.next = 6;
                break;
              }
              clipboardData = e.clipboardData;
              return _context2.abrupt("return", _this.onDataTransferFiles(clipboardData, function() {
                e.preventDefault();
              }));
            case 6:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      return function(_x3) {
        return _ref2.apply(this, arguments);
      };
    })());
    _defineProperty(_assertThisInitialized(_this), "onFileDragOver", function(e) {
      e.preventDefault();
    });
    _defineProperty(_assertThisInitialized(_this), "onFileDrop", /* @__PURE__ */ (function() {
      var _ref3 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee3(e) {
        var dataTransfer;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              e.preventDefault();
              if (!(e.type === "drop")) {
                _context3.next = 4;
                break;
              }
              dataTransfer = e.dataTransfer;
              return _context3.abrupt("return", _this.onDataTransferFiles(dataTransfer));
            case 4:
            case "end":
              return _context3.stop();
          }
        }, _callee3);
      }));
      return function(_x4) {
        return _ref3.apply(this, arguments);
      };
    })());
    _defineProperty(_assertThisInitialized(_this), "uploadFiles", function(files) {
      var originFiles = _toConsumableArray(files);
      var postFiles = originFiles.map(function(file) {
        file.uid = uid();
        return _this.processFile(file, originFiles);
      });
      Promise.all(postFiles).then(function(fileList) {
        var onBatchStart = _this.props.onBatchStart;
        onBatchStart === null || onBatchStart === void 0 || onBatchStart(fileList.map(function(_ref4) {
          var origin = _ref4.origin, parsedFile = _ref4.parsedFile;
          return {
            file: origin,
            parsedFile
          };
        }));
        fileList.filter(function(file) {
          return file.parsedFile !== null;
        }).forEach(function(file) {
          _this.post(file);
        });
      });
    });
    _defineProperty(_assertThisInitialized(_this), "processFile", /* @__PURE__ */ (function() {
      var _ref5 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee4(file, fileList) {
        var beforeUpload, transformedFile, action, mergedAction, data, mergedData, parsedData, parsedFile, mergedParsedFile;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              beforeUpload = _this.props.beforeUpload;
              transformedFile = file;
              if (!beforeUpload) {
                _context4.next = 14;
                break;
              }
              _context4.prev = 3;
              _context4.next = 6;
              return beforeUpload(file, fileList);
            case 6:
              transformedFile = _context4.sent;
              _context4.next = 12;
              break;
            case 9:
              _context4.prev = 9;
              _context4.t0 = _context4["catch"](3);
              transformedFile = false;
            case 12:
              if (!(transformedFile === false)) {
                _context4.next = 14;
                break;
              }
              return _context4.abrupt("return", {
                origin: file,
                parsedFile: null,
                action: null,
                data: null
              });
            case 14:
              action = _this.props.action;
              if (!(typeof action === "function")) {
                _context4.next = 21;
                break;
              }
              _context4.next = 18;
              return action(file);
            case 18:
              mergedAction = _context4.sent;
              _context4.next = 22;
              break;
            case 21:
              mergedAction = action;
            case 22:
              data = _this.props.data;
              if (!(typeof data === "function")) {
                _context4.next = 29;
                break;
              }
              _context4.next = 26;
              return data(file);
            case 26:
              mergedData = _context4.sent;
              _context4.next = 30;
              break;
            case 29:
              mergedData = data;
            case 30:
              parsedData = // string type is from legacy `transformFile`.
              // Not sure if this will work since no related test case works with it
              (_typeof(transformedFile) === "object" || typeof transformedFile === "string") && transformedFile ? transformedFile : file;
              if (parsedData instanceof File) {
                parsedFile = parsedData;
              } else {
                parsedFile = new File([parsedData], file.name, {
                  type: file.type
                });
              }
              mergedParsedFile = parsedFile;
              mergedParsedFile.uid = file.uid;
              return _context4.abrupt("return", {
                origin: file,
                data: mergedData,
                parsedFile: mergedParsedFile,
                action: mergedAction
              });
            case 35:
            case "end":
              return _context4.stop();
          }
        }, _callee4, null, [[3, 9]]);
      }));
      return function(_x5, _x6) {
        return _ref5.apply(this, arguments);
      };
    })());
    _defineProperty(_assertThisInitialized(_this), "saveFileInput", function(node) {
      _this.fileInput = node;
    });
    return _this;
  }
  _createClass(AjaxUploader2, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this._isMounted = true;
      var pastable = this.props.pastable;
      if (pastable) {
        document.addEventListener("paste", this.onFilePaste);
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this._isMounted = false;
      this.abort();
      document.removeEventListener("paste", this.onFilePaste);
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      var pastable = this.props.pastable;
      if (pastable && !prevProps.pastable) {
        document.addEventListener("paste", this.onFilePaste);
      } else if (!pastable && prevProps.pastable) {
        document.removeEventListener("paste", this.onFilePaste);
      }
    }
  }, {
    key: "post",
    value: function post(_ref6) {
      var _this2 = this;
      var data = _ref6.data, origin = _ref6.origin, action = _ref6.action, parsedFile = _ref6.parsedFile;
      if (!this._isMounted) {
        return;
      }
      var _this$props3 = this.props, onStart = _this$props3.onStart, customRequest = _this$props3.customRequest, name = _this$props3.name, headers = _this$props3.headers, withCredentials = _this$props3.withCredentials, method = _this$props3.method;
      var uid2 = origin.uid;
      var request = customRequest || upload;
      var requestOption = {
        action,
        filename: name,
        data,
        file: parsedFile,
        headers,
        withCredentials,
        method: method || "post",
        onProgress: function onProgress(e) {
          var onProgress2 = _this2.props.onProgress;
          onProgress2 === null || onProgress2 === void 0 || onProgress2(e, parsedFile);
        },
        onSuccess: function onSuccess(ret, xhr) {
          var onSuccess2 = _this2.props.onSuccess;
          onSuccess2 === null || onSuccess2 === void 0 || onSuccess2(ret, parsedFile, xhr);
          delete _this2.reqs[uid2];
        },
        onError: function onError(err, ret) {
          var onError2 = _this2.props.onError;
          onError2 === null || onError2 === void 0 || onError2(err, ret, parsedFile);
          delete _this2.reqs[uid2];
        }
      };
      onStart(origin);
      this.reqs[uid2] = request(requestOption);
    }
  }, {
    key: "reset",
    value: function reset() {
      this.setState({
        uid: uid()
      });
    }
  }, {
    key: "abort",
    value: function abort(file) {
      var reqs = this.reqs;
      if (file) {
        var uid2 = file.uid ? file.uid : file;
        if (reqs[uid2] && reqs[uid2].abort) {
          reqs[uid2].abort();
        }
        delete reqs[uid2];
      } else {
        Object.keys(reqs).forEach(function(uid3) {
          if (reqs[uid3] && reqs[uid3].abort) {
            reqs[uid3].abort();
          }
          delete reqs[uid3];
        });
      }
    }
  }, {
    key: "render",
    value: function render3() {
      var _this$props4 = this.props, Tag = _this$props4.component, prefixCls = _this$props4.prefixCls, className = _this$props4.className, _this$props4$classNam = _this$props4.classNames, classNames$1 = _this$props4$classNam === void 0 ? {} : _this$props4$classNam, disabled = _this$props4.disabled, id = _this$props4.id, name = _this$props4.name, style = _this$props4.style, _this$props4$styles = _this$props4.styles, styles = _this$props4$styles === void 0 ? {} : _this$props4$styles, multiple = _this$props4.multiple, accept = _this$props4.accept, capture = _this$props4.capture, children = _this$props4.children, directory = _this$props4.directory, openFileDialogOnClick = _this$props4.openFileDialogOnClick, onMouseEnter = _this$props4.onMouseEnter, onMouseLeave = _this$props4.onMouseLeave, hasControlInside = _this$props4.hasControlInside, otherProps = _objectWithoutProperties(_this$props4, _excluded);
      var cls = classNames(_defineProperty(_defineProperty(_defineProperty({}, prefixCls, true), "".concat(prefixCls, "-disabled"), disabled), className, className));
      var dirProps = directory ? {
        directory: "directory",
        webkitdirectory: "webkitdirectory"
      } : {};
      var events = disabled ? {} : {
        onClick: openFileDialogOnClick ? this.onClick : function() {
        },
        onKeyDown: openFileDialogOnClick ? this.onKeyDown : function() {
        },
        onMouseEnter,
        onMouseLeave,
        onDrop: this.onFileDrop,
        onDragOver: this.onFileDragOver,
        tabIndex: hasControlInside ? void 0 : "0"
      };
      return /* @__PURE__ */ React.createElement(Tag, _extends({}, events, {
        className: cls,
        role: hasControlInside ? void 0 : "button",
        style
      }), /* @__PURE__ */ React.createElement("input", _extends({}, pickAttrs(otherProps, {
        aria: true,
        data: true
      }), {
        id,
        name,
        disabled,
        type: "file",
        ref: this.saveFileInput,
        onClick: function onClick(e) {
          return e.stopPropagation();
        },
        key: this.state.uid,
        style: _objectSpread2({
          display: "none"
        }, styles.input),
        className: classNames$1.input,
        accept
      }, dirProps, {
        multiple,
        onChange: this.onChange
      }, capture != null ? {
        capture
      } : {})), children);
    }
  }]);
  return AjaxUploader2;
})(reactExports.Component);
function empty() {
}
var Upload$2 = /* @__PURE__ */ (function(_Component) {
  _inherits(Upload2, _Component);
  var _super = _createSuper(Upload2);
  function Upload2() {
    var _this;
    _classCallCheck(this, Upload2);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "uploader", void 0);
    _defineProperty(_assertThisInitialized(_this), "saveUploader", function(node) {
      _this.uploader = node;
    });
    return _this;
  }
  _createClass(Upload2, [{
    key: "abort",
    value: function abort(file) {
      this.uploader.abort(file);
    }
  }, {
    key: "render",
    value: function render3() {
      return /* @__PURE__ */ React.createElement(AjaxUploader, _extends({}, this.props, {
        ref: this.saveUploader
      }));
    }
  }]);
  return Upload2;
})(reactExports.Component);
_defineProperty(Upload$2, "defaultProps", {
  component: "span",
  prefixCls: "rc-upload",
  data: {},
  headers: {},
  name: "file",
  multipart: false,
  onStart: empty,
  onError: empty,
  onSuccess: empty,
  multiple: false,
  beforeUpload: null,
  customRequest: null,
  withCredentials: false,
  openFileDialogOnClick: true,
  hasControlInside: false
});
const genDraggerStyle = (token) => {
  const {
    componentCls,
    iconCls
  } = token;
  return {
    [`${componentCls}-wrapper`]: {
      [`${componentCls}-drag`]: {
        position: "relative",
        width: "100%",
        height: "100%",
        textAlign: "center",
        background: token.colorFillAlter,
        border: `${unit(token.lineWidth)} dashed ${token.colorBorder}`,
        borderRadius: token.borderRadiusLG,
        cursor: "pointer",
        transition: `border-color ${token.motionDurationSlow}`,
        [componentCls]: {
          padding: token.padding
        },
        [`${componentCls}-btn`]: {
          display: "table",
          width: "100%",
          height: "100%",
          outline: "none",
          borderRadius: token.borderRadiusLG,
          "&:focus-visible": {
            outline: `${unit(token.lineWidthFocus)} solid ${token.colorPrimaryBorder}`
          }
        },
        [`${componentCls}-drag-container`]: {
          display: "table-cell",
          verticalAlign: "middle"
        },
        [`
          &:not(${componentCls}-disabled):hover,
          &-hover:not(${componentCls}-disabled)
        `]: {
          borderColor: token.colorPrimaryHover
        },
        [`p${componentCls}-drag-icon`]: {
          marginBottom: token.margin,
          [iconCls]: {
            color: token.colorPrimary,
            fontSize: token.uploadThumbnailSize
          }
        },
        [`p${componentCls}-text`]: {
          margin: `0 0 ${unit(token.marginXXS)}`,
          color: token.colorTextHeading,
          fontSize: token.fontSizeLG
        },
        [`p${componentCls}-hint`]: {
          color: token.colorTextDescription,
          fontSize: token.fontSize
        },
        // ===================== Disabled =====================
        [`&${componentCls}-disabled`]: {
          [`p${componentCls}-drag-icon ${iconCls},
            p${componentCls}-text,
            p${componentCls}-hint
          `]: {
            color: token.colorTextDisabled
          }
        }
      }
    }
  };
};
const genListStyle = (token) => {
  const {
    componentCls,
    iconCls,
    fontSize,
    lineHeight,
    calc
  } = token;
  const itemCls = `${componentCls}-list-item`;
  const actionsCls = `${itemCls}-actions`;
  const actionCls = `${itemCls}-action`;
  return {
    [`${componentCls}-wrapper`]: {
      [`${componentCls}-list`]: Object.assign(Object.assign({}, clearFix()), {
        lineHeight: token.lineHeight,
        [itemCls]: {
          position: "relative",
          height: calc(token.lineHeight).mul(fontSize).equal(),
          marginTop: token.marginXS,
          fontSize,
          display: "flex",
          alignItems: "center",
          transition: `background-color ${token.motionDurationSlow}`,
          borderRadius: token.borderRadiusSM,
          "&:hover": {
            backgroundColor: token.controlItemBgHover
          },
          [`${itemCls}-name`]: Object.assign(Object.assign({}, textEllipsis), {
            padding: `0 ${unit(token.paddingXS)}`,
            lineHeight,
            flex: "auto",
            transition: `all ${token.motionDurationSlow}`
          }),
          [actionsCls]: {
            whiteSpace: "nowrap",
            [actionCls]: {
              opacity: 0
            },
            [iconCls]: {
              color: token.actionsColor,
              transition: `all ${token.motionDurationSlow}`
            },
            [`
              ${actionCls}:focus-visible,
              &.picture ${actionCls}
            `]: {
              opacity: 1
            }
          },
          [`${componentCls}-icon ${iconCls}`]: {
            color: token.colorIcon,
            fontSize
          },
          [`${itemCls}-progress`]: {
            position: "absolute",
            bottom: token.calc(token.uploadProgressOffset).mul(-1).equal(),
            width: "100%",
            paddingInlineStart: calc(fontSize).add(token.paddingXS).equal(),
            fontSize,
            lineHeight: 0,
            pointerEvents: "none",
            "> div": {
              margin: 0
            }
          }
        },
        [`${itemCls}:hover ${actionCls}`]: {
          opacity: 1
        },
        [`${itemCls}-error`]: {
          color: token.colorError,
          [`${itemCls}-name, ${componentCls}-icon ${iconCls}`]: {
            color: token.colorError
          },
          [actionsCls]: {
            [`${iconCls}, ${iconCls}:hover`]: {
              color: token.colorError
            },
            [actionCls]: {
              opacity: 1
            }
          }
        },
        [`${componentCls}-list-item-container`]: {
          transition: `opacity ${token.motionDurationSlow}, height ${token.motionDurationSlow}`,
          // For smooth removing animation
          "&::before": {
            display: "table",
            width: 0,
            height: 0,
            content: '""'
          }
        }
      })
    }
  };
};
const genMotionStyle = (token) => {
  const {
    componentCls
  } = token;
  const uploadAnimateInlineIn = new Keyframe("uploadAnimateInlineIn", {
    from: {
      width: 0,
      height: 0,
      padding: 0,
      opacity: 0,
      margin: token.calc(token.marginXS).div(-2).equal()
    }
  });
  const uploadAnimateInlineOut = new Keyframe("uploadAnimateInlineOut", {
    to: {
      width: 0,
      height: 0,
      padding: 0,
      opacity: 0,
      margin: token.calc(token.marginXS).div(-2).equal()
    }
  });
  const inlineCls = `${componentCls}-animate-inline`;
  return [{
    [`${componentCls}-wrapper`]: {
      [`${inlineCls}-appear, ${inlineCls}-enter, ${inlineCls}-leave`]: {
        animationDuration: token.motionDurationSlow,
        animationTimingFunction: token.motionEaseInOutCirc,
        animationFillMode: "forwards"
      },
      [`${inlineCls}-appear, ${inlineCls}-enter`]: {
        animationName: uploadAnimateInlineIn
      },
      [`${inlineCls}-leave`]: {
        animationName: uploadAnimateInlineOut
      }
    }
  }, {
    [`${componentCls}-wrapper`]: initFadeMotion(token)
  }, uploadAnimateInlineIn, uploadAnimateInlineOut];
};
const genPictureStyle = (token) => {
  const {
    componentCls,
    iconCls,
    uploadThumbnailSize,
    uploadProgressOffset,
    calc
  } = token;
  const listCls = `${componentCls}-list`;
  const itemCls = `${listCls}-item`;
  return {
    [`${componentCls}-wrapper`]: {
      // ${listCls} 增加优先级
      [`
        ${listCls}${listCls}-picture,
        ${listCls}${listCls}-picture-card,
        ${listCls}${listCls}-picture-circle
      `]: {
        [itemCls]: {
          position: "relative",
          height: calc(uploadThumbnailSize).add(calc(token.lineWidth).mul(2)).add(calc(token.paddingXS).mul(2)).equal(),
          padding: token.paddingXS,
          border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorBorder}`,
          borderRadius: token.borderRadiusLG,
          "&:hover": {
            background: "transparent"
          },
          [`${itemCls}-thumbnail`]: Object.assign(Object.assign({}, textEllipsis), {
            width: uploadThumbnailSize,
            height: uploadThumbnailSize,
            lineHeight: unit(calc(uploadThumbnailSize).add(token.paddingSM).equal()),
            textAlign: "center",
            flex: "none",
            [iconCls]: {
              fontSize: token.fontSizeHeading2,
              color: token.colorPrimary
            },
            img: {
              display: "block",
              width: "100%",
              height: "100%",
              overflow: "hidden"
            }
          }),
          [`${itemCls}-progress`]: {
            bottom: uploadProgressOffset,
            width: `calc(100% - ${unit(calc(token.paddingSM).mul(2).equal())})`,
            marginTop: 0,
            paddingInlineStart: calc(uploadThumbnailSize).add(token.paddingXS).equal()
          }
        },
        [`${itemCls}-error`]: {
          borderColor: token.colorError,
          // Adjust the color of the error icon : https://github.com/ant-design/ant-design/pull/24160
          [`${itemCls}-thumbnail ${iconCls}`]: {
            [`svg path[fill='${blue[0]}']`]: {
              fill: token.colorErrorBg
            },
            [`svg path[fill='${blue.primary}']`]: {
              fill: token.colorError
            }
          }
        },
        [`${itemCls}-uploading`]: {
          borderStyle: "dashed",
          [`${itemCls}-name`]: {
            marginBottom: uploadProgressOffset
          }
        }
      },
      [`${listCls}${listCls}-picture-circle ${itemCls}`]: {
        [`&, &::before, ${itemCls}-thumbnail`]: {
          borderRadius: "50%"
        }
      }
    }
  };
};
const genPictureCardStyle = (token) => {
  const {
    componentCls,
    iconCls,
    fontSizeLG,
    colorTextLightSolid,
    calc
  } = token;
  const listCls = `${componentCls}-list`;
  const itemCls = `${listCls}-item`;
  const uploadPictureCardSize = token.uploadPicCardSize;
  return {
    [`
      ${componentCls}-wrapper${componentCls}-picture-card-wrapper,
      ${componentCls}-wrapper${componentCls}-picture-circle-wrapper
    `]: Object.assign(Object.assign({}, clearFix()), {
      display: "block",
      [`${componentCls}${componentCls}-select`]: {
        width: uploadPictureCardSize,
        height: uploadPictureCardSize,
        textAlign: "center",
        verticalAlign: "top",
        backgroundColor: token.colorFillAlter,
        border: `${unit(token.lineWidth)} dashed ${token.colorBorder}`,
        borderRadius: token.borderRadiusLG,
        cursor: "pointer",
        transition: `border-color ${token.motionDurationSlow}`,
        [`> ${componentCls}`]: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          textAlign: "center"
        },
        [`&:not(${componentCls}-disabled):hover`]: {
          borderColor: token.colorPrimary
        }
      },
      // list
      [`${listCls}${listCls}-picture-card, ${listCls}${listCls}-picture-circle`]: {
        display: "flex",
        flexWrap: "wrap",
        "@supports not (gap: 1px)": {
          "& > *": {
            marginBlockEnd: token.marginXS,
            marginInlineEnd: token.marginXS
          }
        },
        "@supports (gap: 1px)": {
          gap: token.marginXS
        },
        [`${listCls}-item-container`]: {
          display: "inline-block",
          width: uploadPictureCardSize,
          height: uploadPictureCardSize,
          verticalAlign: "top"
        },
        "&::after": {
          display: "none"
        },
        "&::before": {
          display: "none"
        },
        [itemCls]: {
          height: "100%",
          margin: 0,
          "&::before": {
            position: "absolute",
            zIndex: 1,
            width: `calc(100% - ${unit(calc(token.paddingXS).mul(2).equal())})`,
            height: `calc(100% - ${unit(calc(token.paddingXS).mul(2).equal())})`,
            backgroundColor: token.colorBgMask,
            opacity: 0,
            transition: `all ${token.motionDurationSlow}`,
            content: '" "'
          }
        },
        [`${itemCls}:hover`]: {
          [`&::before, ${itemCls}-actions`]: {
            opacity: 1
          }
        },
        [`${itemCls}-actions`]: {
          position: "absolute",
          insetInlineStart: 0,
          zIndex: 10,
          width: "100%",
          whiteSpace: "nowrap",
          textAlign: "center",
          opacity: 0,
          transition: `all ${token.motionDurationSlow}`,
          [`
            ${iconCls}-eye,
            ${iconCls}-download,
            ${iconCls}-delete
          `]: {
            zIndex: 10,
            width: fontSizeLG,
            margin: `0 ${unit(token.marginXXS)}`,
            fontSize: fontSizeLG,
            cursor: "pointer",
            transition: `all ${token.motionDurationSlow}`,
            color: colorTextLightSolid,
            "&:hover": {
              color: colorTextLightSolid
            },
            svg: {
              verticalAlign: "baseline"
            }
          }
        },
        [`${itemCls}-thumbnail, ${itemCls}-thumbnail img`]: {
          position: "static",
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "contain"
        },
        [`${itemCls}-name`]: {
          display: "none",
          textAlign: "center"
        },
        [`${itemCls}-file + ${itemCls}-name`]: {
          position: "absolute",
          bottom: token.margin,
          display: "block",
          width: `calc(100% - ${unit(calc(token.paddingXS).mul(2).equal())})`
        },
        [`${itemCls}-uploading`]: {
          [`&${itemCls}`]: {
            backgroundColor: token.colorFillAlter
          },
          [`&::before, ${iconCls}-eye, ${iconCls}-download, ${iconCls}-delete`]: {
            display: "none"
          }
        },
        [`${itemCls}-progress`]: {
          bottom: token.marginXL,
          width: `calc(100% - ${unit(calc(token.paddingXS).mul(2).equal())})`,
          paddingInlineStart: 0
        }
      }
    }),
    [`${componentCls}-wrapper${componentCls}-picture-circle-wrapper`]: {
      [`${componentCls}${componentCls}-select`]: {
        borderRadius: "50%"
      }
    }
  };
};
const genRtlStyle = (token) => {
  const {
    componentCls
  } = token;
  return {
    [`${componentCls}-rtl`]: {
      direction: "rtl"
    }
  };
};
const genBaseStyle = (token) => {
  const {
    componentCls,
    colorTextDisabled
  } = token;
  return {
    [`${componentCls}-wrapper`]: Object.assign(Object.assign({}, resetComponent(token)), {
      [componentCls]: {
        outline: 0,
        "input[type='file']": {
          cursor: "pointer"
        }
      },
      [`${componentCls}-select`]: {
        display: "inline-block"
      },
      [`${componentCls}-hidden`]: {
        display: "none"
      },
      [`${componentCls}-disabled`]: {
        color: colorTextDisabled,
        cursor: "not-allowed"
      }
    })
  };
};
const prepareComponentToken = (token) => ({
  actionsColor: token.colorIcon
});
const useStyle = genStyleHooks("Upload", (token) => {
  const {
    fontSizeHeading3,
    fontHeight,
    lineWidth,
    controlHeightLG,
    calc
  } = token;
  const uploadToken = merge(token, {
    uploadThumbnailSize: calc(fontSizeHeading3).mul(2).equal(),
    uploadProgressOffset: calc(calc(fontHeight).div(2)).add(lineWidth).equal(),
    uploadPicCardSize: calc(controlHeightLG).mul(2.55).equal()
  });
  return [genBaseStyle(uploadToken), genDraggerStyle(uploadToken), genPictureStyle(uploadToken), genPictureCardStyle(uploadToken), genListStyle(uploadToken), genMotionStyle(uploadToken), genRtlStyle(uploadToken), genCollapseMotion(uploadToken)];
}, prepareComponentToken);
var FileTwoTone$1 = { "icon": function render(primaryColor, secondaryColor) {
  return { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M534 352V136H232v752h560V394H576a42 42 0 01-42-42z", "fill": secondaryColor } }, { "tag": "path", "attrs": { "d": "M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM602 137.8L790.2 326H602V137.8zM792 888H232V136h302v216a42 42 0 0042 42h216v494z", "fill": primaryColor } }] };
}, "name": "file", "theme": "twotone" };
var FileTwoTone = function FileTwoTone2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: FileTwoTone$1
  }));
};
var RefIcon$3 = /* @__PURE__ */ reactExports.forwardRef(FileTwoTone);
var PaperClipOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M779.3 196.6c-94.2-94.2-247.6-94.2-341.7 0l-261 260.8c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l261-260.8c32.4-32.4 75.5-50.2 121.3-50.2s88.9 17.8 121.2 50.2c32.4 32.4 50.2 75.5 50.2 121.2 0 45.8-17.8 88.8-50.2 121.2l-266 265.9-43.1 43.1c-40.3 40.3-105.8 40.3-146.1 0-19.5-19.5-30.2-45.4-30.2-73s10.7-53.5 30.2-73l263.9-263.8c6.7-6.6 15.5-10.3 24.9-10.3h.1c9.4 0 18.1 3.7 24.7 10.3 6.7 6.7 10.3 15.5 10.3 24.9 0 9.3-3.7 18.1-10.3 24.7L372.4 653c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l215.6-215.6c19.9-19.9 30.8-46.3 30.8-74.4s-11-54.6-30.8-74.4c-41.1-41.1-107.9-41-149 0L463 364 224.8 602.1A172.22 172.22 0 00174 724.8c0 46.3 18.1 89.8 50.8 122.5 33.9 33.8 78.3 50.7 122.7 50.7 44.4 0 88.8-16.9 122.6-50.7l309.2-309C824.8 492.7 850 432 850 367.5c.1-64.6-25.1-125.3-70.7-170.9z" } }] }, "name": "paper-clip", "theme": "outlined" };
var PaperClipOutlined = function PaperClipOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: PaperClipOutlined$1
  }));
};
var RefIcon$2 = /* @__PURE__ */ reactExports.forwardRef(PaperClipOutlined);
var PictureTwoTone$1 = { "icon": function render2(primaryColor, secondaryColor) {
  return { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2z", "fill": primaryColor } }, { "tag": "path", "attrs": { "d": "M424.6 765.8l-150.1-178L136 752.1V792h752v-30.4L658.1 489z", "fill": secondaryColor } }, { "tag": "path", "attrs": { "d": "M136 652.7l132.4-157c3.2-3.8 9-3.8 12.2 0l144 170.7L652 396.8c3.2-3.8 9-3.8 12.2 0L888 662.2V232H136v420.7zM304 280a88 88 0 110 176 88 88 0 010-176z", "fill": secondaryColor } }, { "tag": "path", "attrs": { "d": "M276 368a28 28 0 1056 0 28 28 0 10-56 0z", "fill": secondaryColor } }, { "tag": "path", "attrs": { "d": "M304 456a88 88 0 100-176 88 88 0 000 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z", "fill": primaryColor } }] };
}, "name": "picture", "theme": "twotone" };
var PictureTwoTone = function PictureTwoTone2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: PictureTwoTone$1
  }));
};
var RefIcon$1 = /* @__PURE__ */ reactExports.forwardRef(PictureTwoTone);
function file2Obj(file) {
  return Object.assign(Object.assign({}, file), {
    lastModified: file.lastModified,
    lastModifiedDate: file.lastModifiedDate,
    name: file.name,
    size: file.size,
    type: file.type,
    uid: file.uid,
    percent: 0,
    originFileObj: file
  });
}
function updateFileList(file, fileList) {
  const nextFileList = _toConsumableArray(fileList);
  const fileIndex = nextFileList.findIndex(({
    uid: uid2
  }) => uid2 === file.uid);
  if (fileIndex === -1) {
    nextFileList.push(file);
  } else {
    nextFileList[fileIndex] = file;
  }
  return nextFileList;
}
function getFileItem(file, fileList) {
  const matchKey = file.uid !== void 0 ? "uid" : "name";
  return fileList.filter((item) => item[matchKey] === file[matchKey])[0];
}
function removeFileItem(file, fileList) {
  const matchKey = file.uid !== void 0 ? "uid" : "name";
  const removed = fileList.filter((item) => item[matchKey] !== file[matchKey]);
  if (removed.length === fileList.length) {
    return null;
  }
  return removed;
}
const extname = (url = "") => {
  const temp = url.split("/");
  const filename = temp[temp.length - 1];
  const filenameWithoutSuffix = filename.split(/#|\?/)[0];
  return (/\.[^./\\]*$/.exec(filenameWithoutSuffix) || [""])[0];
};
const isImageFileType = (type) => type.indexOf("image/") === 0;
const isImageUrl = (file) => {
  if (file.type && !file.thumbUrl) {
    return isImageFileType(file.type);
  }
  const url = file.thumbUrl || file.url || "";
  const extension = extname(url);
  if (/^data:image\//.test(url) || /(webp|svg|png|gif|jpg|jpeg|jfif|bmp|dpg|ico|heic|heif)$/i.test(extension)) {
    return true;
  }
  if (/^data:/.test(url)) {
    return false;
  }
  if (extension) {
    return false;
  }
  return true;
};
const MEASURE_SIZE = 200;
function previewImage(file) {
  return new Promise((resolve) => {
    if (!file.type || !isImageFileType(file.type)) {
      resolve("");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = MEASURE_SIZE;
    canvas.height = MEASURE_SIZE;
    canvas.style.cssText = `position: fixed; left: 0; top: 0; width: ${MEASURE_SIZE}px; height: ${MEASURE_SIZE}px; z-index: 9999; display: none;`;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      const {
        width,
        height
      } = img;
      let drawWidth = MEASURE_SIZE;
      let drawHeight = MEASURE_SIZE;
      let offsetX = 0;
      let offsetY = 0;
      if (width > height) {
        drawHeight = height * (MEASURE_SIZE / width);
        offsetY = -(drawHeight - drawWidth) / 2;
      } else {
        drawWidth = width * (MEASURE_SIZE / height);
        offsetX = -(drawWidth - drawHeight) / 2;
      }
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      const dataURL = canvas.toDataURL();
      document.body.removeChild(canvas);
      window.URL.revokeObjectURL(img.src);
      resolve(dataURL);
    };
    img.crossOrigin = "anonymous";
    if (file.type.startsWith("image/svg+xml")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result && typeof reader.result === "string") {
          img.src = reader.result;
        }
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith("image/gif")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          resolve(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      img.src = window.URL.createObjectURL(file);
    }
  });
}
var DownloadOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M505.7 661a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z" } }] }, "name": "download", "theme": "outlined" };
var DownloadOutlined = function DownloadOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: DownloadOutlined$1
  }));
};
var RefIcon = /* @__PURE__ */ reactExports.forwardRef(DownloadOutlined);
const ListItem = /* @__PURE__ */ reactExports.forwardRef(({
  prefixCls,
  className,
  style,
  locale,
  listType,
  file,
  items,
  progress: progressProps,
  iconRender,
  actionIconRender,
  itemRender,
  isImgUrl,
  showPreviewIcon,
  showRemoveIcon,
  showDownloadIcon,
  previewIcon: customPreviewIcon,
  removeIcon: customRemoveIcon,
  downloadIcon: customDownloadIcon,
  extra: customExtra,
  onPreview,
  onDownload,
  onClose
}, ref) => {
  var _a, _b;
  const {
    status
  } = file;
  const [mergedStatus, setMergedStatus] = reactExports.useState(status);
  reactExports.useEffect(() => {
    if (status !== "removed") {
      setMergedStatus(status);
    }
  }, [status]);
  const [showProgress, setShowProgress] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      setShowProgress(true);
    }, 300);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  const iconNode = iconRender(file);
  let icon = /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-icon`
  }, iconNode);
  if (listType === "picture" || listType === "picture-card" || listType === "picture-circle") {
    if (mergedStatus === "uploading" || !file.thumbUrl && !file.url) {
      const uploadingClassName = classNames(`${prefixCls}-list-item-thumbnail`, {
        [`${prefixCls}-list-item-file`]: mergedStatus !== "uploading"
      });
      icon = /* @__PURE__ */ reactExports.createElement("div", {
        className: uploadingClassName
      }, iconNode);
    } else {
      const thumbnail = (isImgUrl === null || isImgUrl === void 0 ? void 0 : isImgUrl(file)) ? /* @__PURE__ */ reactExports.createElement("img", {
        src: file.thumbUrl || file.url,
        alt: file.name,
        className: `${prefixCls}-list-item-image`,
        crossOrigin: file.crossOrigin
      }) : iconNode;
      const aClassName = classNames(`${prefixCls}-list-item-thumbnail`, {
        [`${prefixCls}-list-item-file`]: isImgUrl && !isImgUrl(file)
      });
      icon = /* @__PURE__ */ reactExports.createElement("a", {
        className: aClassName,
        onClick: (e) => onPreview(file, e),
        href: file.url || file.thumbUrl,
        target: "_blank",
        rel: "noopener noreferrer"
      }, thumbnail);
    }
  }
  const listItemClassName = classNames(`${prefixCls}-list-item`, `${prefixCls}-list-item-${mergedStatus}`);
  const linkProps = typeof file.linkProps === "string" ? JSON.parse(file.linkProps) : file.linkProps;
  const removeIcon = (typeof showRemoveIcon === "function" ? showRemoveIcon(file) : showRemoveIcon) ? actionIconRender(
    (typeof customRemoveIcon === "function" ? customRemoveIcon(file) : customRemoveIcon) || /* @__PURE__ */ reactExports.createElement(RefIcon$4, null),
    () => onClose(file),
    prefixCls,
    locale.removeFile,
    // acceptUploadDisabled is true, only remove icon will follow Upload disabled prop
    // https://github.com/ant-design/ant-design/issues/46171
    true
  ) : null;
  const downloadIcon = (typeof showDownloadIcon === "function" ? showDownloadIcon(file) : showDownloadIcon) && mergedStatus === "done" ? actionIconRender((typeof customDownloadIcon === "function" ? customDownloadIcon(file) : customDownloadIcon) || /* @__PURE__ */ reactExports.createElement(RefIcon, null), () => onDownload(file), prefixCls, locale.downloadFile) : null;
  const downloadOrDelete = listType !== "picture-card" && listType !== "picture-circle" && /* @__PURE__ */ reactExports.createElement("span", {
    key: "download-delete",
    className: classNames(`${prefixCls}-list-item-actions`, {
      picture: listType === "picture"
    })
  }, downloadIcon, removeIcon);
  const extraContent = typeof customExtra === "function" ? customExtra(file) : customExtra;
  const extra = extraContent && /* @__PURE__ */ reactExports.createElement("span", {
    className: `${prefixCls}-list-item-extra`
  }, extraContent);
  const listItemNameClass = classNames(`${prefixCls}-list-item-name`);
  const fileName = file.url ? /* @__PURE__ */ reactExports.createElement("a", Object.assign({
    key: "view",
    target: "_blank",
    rel: "noopener noreferrer",
    className: listItemNameClass,
    title: file.name
  }, linkProps, {
    href: file.url,
    onClick: (e) => onPreview(file, e)
  }), file.name, extra) : /* @__PURE__ */ reactExports.createElement("span", {
    key: "view",
    className: listItemNameClass,
    onClick: (e) => onPreview(file, e),
    title: file.name
  }, file.name, extra);
  const previewIcon = (typeof showPreviewIcon === "function" ? showPreviewIcon(file) : showPreviewIcon) && (file.url || file.thumbUrl) ? /* @__PURE__ */ reactExports.createElement("a", {
    href: file.url || file.thumbUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    onClick: (e) => onPreview(file, e),
    title: locale.previewFile
  }, typeof customPreviewIcon === "function" ? customPreviewIcon(file) : customPreviewIcon || /* @__PURE__ */ reactExports.createElement(RefIcon$5, null)) : null;
  const pictureCardActions = (listType === "picture-card" || listType === "picture-circle") && mergedStatus !== "uploading" && /* @__PURE__ */ reactExports.createElement("span", {
    className: `${prefixCls}-list-item-actions`
  }, previewIcon, mergedStatus === "done" && downloadIcon, removeIcon);
  const {
    getPrefixCls
  } = reactExports.useContext(ConfigContext);
  const rootPrefixCls = getPrefixCls();
  const dom = /* @__PURE__ */ reactExports.createElement("div", {
    className: listItemClassName
  }, icon, fileName, downloadOrDelete, pictureCardActions, showProgress && /* @__PURE__ */ reactExports.createElement(CSSMotion, {
    motionName: `${rootPrefixCls}-fade`,
    visible: mergedStatus === "uploading",
    motionDeadline: 2e3
  }, ({
    className: motionClassName
  }) => {
    const loadingProgress = "percent" in file ? /* @__PURE__ */ reactExports.createElement(Progress, Object.assign({
      type: "line",
      percent: file.percent,
      "aria-label": file["aria-label"],
      "aria-labelledby": file["aria-labelledby"]
    }, progressProps)) : null;
    return /* @__PURE__ */ reactExports.createElement("div", {
      className: classNames(`${prefixCls}-list-item-progress`, motionClassName)
    }, loadingProgress);
  }));
  const message = file.response && typeof file.response === "string" ? file.response : ((_a = file.error) === null || _a === void 0 ? void 0 : _a.statusText) || ((_b = file.error) === null || _b === void 0 ? void 0 : _b.message) || locale.uploadError;
  const item = mergedStatus === "error" ? /* @__PURE__ */ reactExports.createElement(Tooltip, {
    title: message,
    getPopupContainer: (node) => node.parentNode
  }, dom) : dom;
  return /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-list-item-container`, className),
    style,
    ref
  }, itemRender ? itemRender(item, file, items, {
    download: onDownload.bind(null, file),
    preview: onPreview.bind(null, file),
    remove: onClose.bind(null, file)
  }) : item);
});
const InternalUploadList = (props, ref) => {
  const {
    listType = "text",
    previewFile = previewImage,
    onPreview,
    onDownload,
    onRemove,
    locale,
    iconRender,
    isImageUrl: isImgUrl = isImageUrl,
    prefixCls: customizePrefixCls,
    items = [],
    showPreviewIcon = true,
    showRemoveIcon = true,
    showDownloadIcon = false,
    removeIcon,
    previewIcon,
    downloadIcon,
    extra,
    progress = {
      size: [-1, 2],
      showInfo: false
    },
    appendAction,
    appendActionVisible = true,
    itemRender,
    disabled
  } = props;
  const forceUpdate = useForceUpdate();
  const [motionAppear, setMotionAppear] = reactExports.useState(false);
  const isPictureCardOrCirle = ["picture-card", "picture-circle"].includes(listType);
  reactExports.useEffect(() => {
    if (!listType.startsWith("picture")) {
      return;
    }
    (items || []).forEach((file) => {
      if (!(file.originFileObj instanceof File || file.originFileObj instanceof Blob) || file.thumbUrl !== void 0) {
        return;
      }
      file.thumbUrl = "";
      previewFile === null || previewFile === void 0 ? void 0 : previewFile(file.originFileObj).then((previewDataUrl) => {
        file.thumbUrl = previewDataUrl || "";
        forceUpdate();
      });
    });
  }, [listType, items, previewFile]);
  reactExports.useEffect(() => {
    setMotionAppear(true);
  }, []);
  const onInternalPreview = (file, e) => {
    if (!onPreview) {
      return;
    }
    e === null || e === void 0 ? void 0 : e.preventDefault();
    return onPreview(file);
  };
  const onInternalDownload = (file) => {
    if (typeof onDownload === "function") {
      onDownload(file);
    } else if (file.url) {
      window.open(file.url);
    }
  };
  const onInternalClose = (file) => {
    onRemove === null || onRemove === void 0 ? void 0 : onRemove(file);
  };
  const internalIconRender = (file) => {
    if (iconRender) {
      return iconRender(file, listType);
    }
    const isLoading = file.status === "uploading";
    if (listType.startsWith("picture")) {
      const loadingIcon = listType === "picture" ? /* @__PURE__ */ reactExports.createElement(RefIcon$6, null) : locale.uploading;
      const fileIcon = (isImgUrl === null || isImgUrl === void 0 ? void 0 : isImgUrl(file)) ? /* @__PURE__ */ reactExports.createElement(RefIcon$1, null) : /* @__PURE__ */ reactExports.createElement(RefIcon$3, null);
      return isLoading ? loadingIcon : fileIcon;
    }
    return isLoading ? /* @__PURE__ */ reactExports.createElement(RefIcon$6, null) : /* @__PURE__ */ reactExports.createElement(RefIcon$2, null);
  };
  const actionIconRender = (customIcon, callback, prefixCls2, title, acceptUploadDisabled) => {
    const btnProps = {
      type: "text",
      size: "small",
      title,
      onClick: (e) => {
        var _a, _b;
        callback();
        if (/* @__PURE__ */ reactExports.isValidElement(customIcon)) {
          (_b = (_a = customIcon.props).onClick) === null || _b === void 0 ? void 0 : _b.call(_a, e);
        }
      },
      className: `${prefixCls2}-list-item-action`,
      disabled: acceptUploadDisabled ? disabled : false
    };
    return /* @__PURE__ */ reactExports.isValidElement(customIcon) ? /* @__PURE__ */ reactExports.createElement(Button, Object.assign({}, btnProps, {
      icon: cloneElement(customIcon, Object.assign(Object.assign({}, customIcon.props), {
        onClick: () => {
        }
      }))
    })) : /* @__PURE__ */ reactExports.createElement(Button, Object.assign({}, btnProps), /* @__PURE__ */ reactExports.createElement("span", null, customIcon));
  };
  reactExports.useImperativeHandle(ref, () => ({
    handlePreview: onInternalPreview,
    handleDownload: onInternalDownload
  }));
  const {
    getPrefixCls
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("upload", customizePrefixCls);
  const rootPrefixCls = getPrefixCls();
  const listClassNames = classNames(`${prefixCls}-list`, `${prefixCls}-list-${listType}`);
  const listItemMotion = reactExports.useMemo(() => omit(initCollapseMotion(rootPrefixCls), ["onAppearEnd", "onEnterEnd", "onLeaveEnd"]), [rootPrefixCls]);
  const motionConfig = Object.assign(Object.assign({}, isPictureCardOrCirle ? {} : listItemMotion), {
    motionDeadline: 2e3,
    motionName: `${prefixCls}-${isPictureCardOrCirle ? "animate-inline" : "animate"}`,
    keys: _toConsumableArray(items.map((file) => ({
      key: file.uid,
      file
    }))),
    motionAppear
  });
  return /* @__PURE__ */ reactExports.createElement("div", {
    className: listClassNames
  }, /* @__PURE__ */ reactExports.createElement(CSSMotionList, Object.assign({}, motionConfig, {
    component: false
  }), ({
    key,
    file,
    className: motionClassName,
    style: motionStyle
  }) => /* @__PURE__ */ reactExports.createElement(ListItem, {
    key,
    locale,
    prefixCls,
    className: motionClassName,
    style: motionStyle,
    file,
    items,
    progress,
    listType,
    isImgUrl,
    showPreviewIcon,
    showRemoveIcon,
    showDownloadIcon,
    removeIcon,
    previewIcon,
    downloadIcon,
    extra,
    iconRender: internalIconRender,
    actionIconRender,
    itemRender,
    onPreview: onInternalPreview,
    onDownload: onInternalDownload,
    onClose: onInternalClose
  })), appendAction && /* @__PURE__ */ reactExports.createElement(CSSMotion, Object.assign({}, motionConfig, {
    visible: appendActionVisible,
    forceRender: true
  }), ({
    className: motionClassName,
    style: motionStyle
  }) => cloneElement(appendAction, (oriProps) => ({
    className: classNames(oriProps.className, motionClassName),
    style: Object.assign(Object.assign(Object.assign({}, motionStyle), {
      // prevent the element has hover css pseudo-class that may cause animation to end prematurely.
      pointerEvents: motionClassName ? "none" : void 0
    }), oriProps.style)
  }))));
};
const UploadList = /* @__PURE__ */ reactExports.forwardRef(InternalUploadList);
var __awaiter = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, [])).next());
  });
};
const LIST_IGNORE = `__LIST_IGNORE_${Date.now()}__`;
const InternalUpload = (props, ref) => {
  const config = useComponentConfig("upload");
  const {
    fileList,
    defaultFileList,
    onRemove,
    showUploadList = true,
    listType = "text",
    onPreview,
    onDownload,
    onChange,
    onDrop,
    previewFile,
    disabled: customDisabled,
    locale: propLocale,
    iconRender,
    isImageUrl: isImageUrl2,
    progress,
    prefixCls: customizePrefixCls,
    className,
    type = "select",
    children,
    style,
    itemRender,
    maxCount,
    data = {},
    multiple = false,
    hasControlInside = true,
    action = "",
    accept = "",
    supportServerRender = true,
    rootClassName
  } = props;
  const disabled = reactExports.useContext(DisabledContext);
  const mergedDisabled = customDisabled !== null && customDisabled !== void 0 ? customDisabled : disabled;
  const customRequest = props.customRequest || config.customRequest;
  const [mergedFileList, setMergedFileList] = useMergedState(defaultFileList || [], {
    value: fileList,
    postState: (list) => list !== null && list !== void 0 ? list : []
  });
  const [dragState, setDragState] = reactExports.useState("drop");
  const upload2 = reactExports.useRef(null);
  const wrapRef = reactExports.useRef(null);
  reactExports.useMemo(() => {
    const timestamp = Date.now();
    (fileList || []).forEach((file, index2) => {
      if (!file.uid && !Object.isFrozen(file)) {
        file.uid = `__AUTO__${timestamp}_${index2}__`;
      }
    });
  }, [fileList]);
  const onInternalChange = (file, changedFileList, event) => {
    let cloneList = _toConsumableArray(changedFileList);
    let exceedMaxCount = false;
    if (maxCount === 1) {
      cloneList = cloneList.slice(-1);
    } else if (maxCount) {
      exceedMaxCount = cloneList.length > maxCount;
      cloneList = cloneList.slice(0, maxCount);
    }
    reactDomExports.flushSync(() => {
      setMergedFileList(cloneList);
    });
    const changeInfo = {
      file,
      fileList: cloneList
    };
    if (event) {
      changeInfo.event = event;
    }
    if (!exceedMaxCount || file.status === "removed" || // We should ignore event if current file is exceed `maxCount`
    cloneList.some((f) => f.uid === file.uid)) {
      reactDomExports.flushSync(() => {
        onChange === null || onChange === void 0 ? void 0 : onChange(changeInfo);
      });
    }
  };
  const mergedBeforeUpload = (file, fileListArgs) => __awaiter(void 0, void 0, void 0, function* () {
    const {
      beforeUpload,
      transformFile
    } = props;
    let parsedFile = file;
    if (beforeUpload) {
      const result = yield beforeUpload(file, fileListArgs);
      if (result === false) {
        return false;
      }
      delete file[LIST_IGNORE];
      if (result === LIST_IGNORE) {
        Object.defineProperty(file, LIST_IGNORE, {
          value: true,
          configurable: true
        });
        return false;
      }
      if (typeof result === "object" && result) {
        parsedFile = result;
      }
    }
    if (transformFile) {
      parsedFile = yield transformFile(parsedFile);
    }
    return parsedFile;
  });
  const onBatchStart = (batchFileInfoList) => {
    const filteredFileInfoList = batchFileInfoList.filter((info) => !info.file[LIST_IGNORE]);
    if (!filteredFileInfoList.length) {
      return;
    }
    const objectFileList = filteredFileInfoList.map((info) => file2Obj(info.file));
    let newFileList = _toConsumableArray(mergedFileList);
    objectFileList.forEach((fileObj) => {
      newFileList = updateFileList(fileObj, newFileList);
    });
    objectFileList.forEach((fileObj, index2) => {
      let triggerFileObj = fileObj;
      if (!filteredFileInfoList[index2].parsedFile) {
        const {
          originFileObj
        } = fileObj;
        let clone;
        try {
          clone = new File([originFileObj], originFileObj.name, {
            type: originFileObj.type
          });
        } catch (_a) {
          clone = new Blob([originFileObj], {
            type: originFileObj.type
          });
          clone.name = originFileObj.name;
          clone.lastModifiedDate = /* @__PURE__ */ new Date();
          clone.lastModified = (/* @__PURE__ */ new Date()).getTime();
        }
        clone.uid = fileObj.uid;
        triggerFileObj = clone;
      } else {
        fileObj.status = "uploading";
      }
      onInternalChange(triggerFileObj, newFileList);
    });
  };
  const onSuccess = (response, file, xhr) => {
    try {
      if (typeof response === "string") {
        response = JSON.parse(response);
      }
    } catch (_a) {
    }
    if (!getFileItem(file, mergedFileList)) {
      return;
    }
    const targetItem = file2Obj(file);
    targetItem.status = "done";
    targetItem.percent = 100;
    targetItem.response = response;
    targetItem.xhr = xhr;
    const nextFileList = updateFileList(targetItem, mergedFileList);
    onInternalChange(targetItem, nextFileList);
  };
  const onProgress = (e, file) => {
    if (!getFileItem(file, mergedFileList)) {
      return;
    }
    const targetItem = file2Obj(file);
    targetItem.status = "uploading";
    targetItem.percent = e.percent;
    const nextFileList = updateFileList(targetItem, mergedFileList);
    onInternalChange(targetItem, nextFileList, e);
  };
  const onError = (error, response, file) => {
    if (!getFileItem(file, mergedFileList)) {
      return;
    }
    const targetItem = file2Obj(file);
    targetItem.error = error;
    targetItem.response = response;
    targetItem.status = "error";
    const nextFileList = updateFileList(targetItem, mergedFileList);
    onInternalChange(targetItem, nextFileList);
  };
  const handleRemove = (file) => {
    let currentFile;
    Promise.resolve(typeof onRemove === "function" ? onRemove(file) : onRemove).then((ret) => {
      var _a;
      if (ret === false) {
        return;
      }
      const removedFileList = removeFileItem(file, mergedFileList);
      if (removedFileList) {
        currentFile = Object.assign(Object.assign({}, file), {
          status: "removed"
        });
        mergedFileList === null || mergedFileList === void 0 ? void 0 : mergedFileList.forEach((item) => {
          const matchKey = currentFile.uid !== void 0 ? "uid" : "name";
          if (item[matchKey] === currentFile[matchKey] && !Object.isFrozen(item)) {
            item.status = "removed";
          }
        });
        (_a = upload2.current) === null || _a === void 0 ? void 0 : _a.abort(currentFile);
        onInternalChange(currentFile, removedFileList);
      }
    });
  };
  const onFileDrop = (e) => {
    setDragState(e.type);
    if (e.type === "drop") {
      onDrop === null || onDrop === void 0 ? void 0 : onDrop(e);
    }
  };
  reactExports.useImperativeHandle(ref, () => ({
    onBatchStart,
    onSuccess,
    onProgress,
    onError,
    fileList: mergedFileList,
    upload: upload2.current,
    nativeElement: wrapRef.current
  }));
  const {
    getPrefixCls,
    direction,
    upload: ctxUpload
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("upload", customizePrefixCls);
  const rcUploadProps = Object.assign(Object.assign({
    onBatchStart,
    onError,
    onProgress,
    onSuccess
  }, props), {
    customRequest,
    data,
    multiple,
    action,
    accept,
    supportServerRender,
    prefixCls,
    disabled: mergedDisabled,
    beforeUpload: mergedBeforeUpload,
    onChange: void 0,
    hasControlInside
  });
  delete rcUploadProps.className;
  delete rcUploadProps.style;
  if (!children || mergedDisabled) {
    delete rcUploadProps.id;
  }
  const wrapperCls = `${prefixCls}-wrapper`;
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls, wrapperCls);
  const [contextLocale] = useLocale("Upload", localeValues.Upload);
  const {
    showRemoveIcon,
    showPreviewIcon,
    showDownloadIcon,
    removeIcon,
    previewIcon,
    downloadIcon,
    extra
  } = typeof showUploadList === "boolean" ? {} : showUploadList;
  const realShowRemoveIcon = typeof showRemoveIcon === "undefined" ? !mergedDisabled : showRemoveIcon;
  const renderUploadList = (button, buttonVisible) => {
    if (!showUploadList) {
      return button;
    }
    return /* @__PURE__ */ reactExports.createElement(UploadList, {
      prefixCls,
      listType,
      items: mergedFileList,
      previewFile,
      onPreview,
      onDownload,
      onRemove: handleRemove,
      showRemoveIcon: realShowRemoveIcon,
      showPreviewIcon,
      showDownloadIcon,
      removeIcon,
      previewIcon,
      downloadIcon,
      iconRender,
      extra,
      locale: Object.assign(Object.assign({}, contextLocale), propLocale),
      isImageUrl: isImageUrl2,
      progress,
      appendAction: button,
      appendActionVisible: buttonVisible,
      itemRender,
      disabled: mergedDisabled
    });
  };
  const mergedCls = classNames(wrapperCls, className, rootClassName, hashId, cssVarCls, ctxUpload === null || ctxUpload === void 0 ? void 0 : ctxUpload.className, {
    [`${prefixCls}-rtl`]: direction === "rtl",
    [`${prefixCls}-picture-card-wrapper`]: listType === "picture-card",
    [`${prefixCls}-picture-circle-wrapper`]: listType === "picture-circle"
  });
  const mergedStyle = Object.assign(Object.assign({}, ctxUpload === null || ctxUpload === void 0 ? void 0 : ctxUpload.style), style);
  if (type === "drag") {
    const dragCls = classNames(hashId, prefixCls, `${prefixCls}-drag`, {
      [`${prefixCls}-drag-uploading`]: mergedFileList.some((file) => file.status === "uploading"),
      [`${prefixCls}-drag-hover`]: dragState === "dragover",
      [`${prefixCls}-disabled`]: mergedDisabled,
      [`${prefixCls}-rtl`]: direction === "rtl"
    });
    return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("span", {
      className: mergedCls,
      ref: wrapRef
    }, /* @__PURE__ */ reactExports.createElement("div", {
      className: dragCls,
      style: mergedStyle,
      onDrop: onFileDrop,
      onDragOver: onFileDrop,
      onDragLeave: onFileDrop
    }, /* @__PURE__ */ reactExports.createElement(Upload$2, Object.assign({}, rcUploadProps, {
      ref: upload2,
      className: `${prefixCls}-btn`
    }), /* @__PURE__ */ reactExports.createElement("div", {
      className: `${prefixCls}-drag-container`
    }, children))), renderUploadList()));
  }
  const uploadBtnCls = classNames(prefixCls, `${prefixCls}-select`, {
    [`${prefixCls}-disabled`]: mergedDisabled,
    [`${prefixCls}-hidden`]: !children
  });
  const uploadButton = /* @__PURE__ */ reactExports.createElement("div", {
    className: uploadBtnCls,
    style: mergedStyle
  }, /* @__PURE__ */ reactExports.createElement(Upload$2, Object.assign({}, rcUploadProps, {
    ref: upload2
  })));
  if (listType === "picture-card" || listType === "picture-circle") {
    return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("span", {
      className: mergedCls,
      ref: wrapRef
    }, renderUploadList(uploadButton, !!children)));
  }
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("span", {
    className: mergedCls,
    ref: wrapRef
  }, uploadButton, renderUploadList()));
};
const Upload$1 = /* @__PURE__ */ reactExports.forwardRef(InternalUpload);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Dragger = /* @__PURE__ */ reactExports.forwardRef((_a, ref) => {
  var {
    style,
    height,
    hasControlInside = false
  } = _a, restProps = __rest(_a, ["style", "height", "hasControlInside"]);
  return /* @__PURE__ */ reactExports.createElement(Upload$1, Object.assign({
    ref,
    hasControlInside
  }, restProps, {
    type: "drag",
    style: Object.assign(Object.assign({}, style), {
      height
    })
  }));
});
const Upload = Upload$1;
Upload.Dragger = Dragger;
Upload.LIST_IGNORE = LIST_IGNORE;
const AltArrowDownActiveIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.3185%207.80933L10.4852%2012.8093L4.65186%207.80933'%20stroke='white'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e";
function handlePasteCookie(pasted, platform, customDomainValue) {
  try {
    if (pasted.trim().startsWith("[")) {
      const cookies = JSON.parse(pasted);
      const now2 = Date.now();
      const defaultExpires = Math.floor(now2 / 1e3) + 365 * 24 * 60 * 60;
      const converted = cookies.map((c) => {
        let domain = String(c.domain || "");
        if (c.hostOnly === false && !domain.startsWith(".")) {
          domain = "." + domain;
        } else if (c.hostOnly === true && domain.startsWith(".")) {
          domain = domain.slice(1);
        }
        let expires = defaultExpires;
        const expiresValue = c.expires ?? c.expiry ?? c.expirationDate;
        if (expiresValue !== void 0 && expiresValue !== null && expiresValue !== "") {
          expires = Number(expiresValue);
        }
        const session = true;
        let sameSite = "unspecified";
        if (c.sameSite !== void 0) {
          const s = typeof c.sameSite === "string" ? c.sameSite.toLowerCase() : "";
          if (["no_restriction", "none", "lax", "strict", "unspecified"].includes(s)) {
            sameSite = s === "none" ? "no_restriction" : s;
          } else if (typeof c.sameSite === "number") {
            const numMap = {
              0: "no_restriction",
              1: "lax",
              2: "strict",
              "-1": "unspecified"
            };
            sameSite = numMap[c.sameSite] || "unspecified";
          }
        } else if (c.samesite !== void 0) {
          const s = typeof c.samesite === "string" ? c.samesite.toLowerCase() : "";
          if (["no_restriction", "none", "lax", "strict", "unspecified"].includes(s)) {
            sameSite = s === "none" ? "no_restriction" : s;
          }
        } else if (c.same_site !== void 0) {
          const s = typeof c.same_site === "string" ? c.same_site.toLowerCase() : "";
          if (["no_restriction", "none", "lax", "strict", "unspecified"].includes(s)) {
            sameSite = s === "none" ? "no_restriction" : s;
          }
        }
        const result = {
          name: String(c.name || c.key || ""),
          value: String(c.value ?? ""),
          domain: String(domain),
          path: String(c.path || "/"),
          httpOnly: !!(c.http_only ?? c.httpOnly),
          secure: !!(c.secure ?? false),
          session,
          expires,
          sameSite: String(sameSite)
        };
        if (c.hostOnly !== void 0) {
          result.hostOnly = !!c.hostOnly;
        }
        return result;
      });
      return JSON.stringify(converted);
    }
    if (pasted.includes("=") && pasted.includes(";")) {
      let domain = "";
      if (platform) {
        if (platform === "other") {
          domain = customDomainValue || "";
        } else {
          const platformDomainMap = {
            openai: ".openai.com",
            chatgpt: ".chatgpt.com",
            claude: ".claude.ai",
            google: ".google.com",
            bing: ".bing.com",
            github: ".github.com",
            twitter: ".twitter.com",
            x: ".x.com",
            facebook: ".facebook.com",
            instagram: ".instagram.com",
            linkedin: ".linkedin.com",
            reddit: ".reddit.com",
            youtube: ".youtube.com",
            tiktok: ".tiktok.com",
            amazon: ".amazon.com",
            netflix: ".netflix.com",
            baidu: ".baidu.com",
            bilibili: ".bilibili.com",
            douyin: ".douyin.com",
            juejin: ".juejin.cn",
            kuaishou: ".kuaishou.com",
            meituan: ".meituan.com"
          };
          domain = platformDomainMap[platform] || "";
        }
      }
      const now2 = Math.floor(Date.now() / 1e3);
      const defaultExpires = now2 + 365 * 24 * 60 * 60;
      const cookies = pasted.split(";").map((item) => {
        const [name, ...rest] = item.trim().split("=");
        const value = rest.join("=");
        return {
          name,
          value,
          domain,
          path: "/",
          httpOnly: false,
          secure: false,
          session: false,
          expires: defaultExpires,
          sameSite: "lax"
        };
      });
      return JSON.stringify(cookies);
    }
    return "";
  } catch (err) {
    console.warn("Cookie 解析失败:", err);
    return "";
  }
}
function isHeaderStringFormat(text) {
  return text.includes("=") && text.includes(";") && !text.trim().startsWith("[");
}
const ANDROID_VERSION_OPTIONS = [
  { key: "9.0.0", label: "Android 9", version: "9.0.0", major: "9" },
  { key: "10.0.0", label: "Android 10", version: "10.0.0", major: "10" },
  { key: "11.0.0", label: "Android 11", version: "11.0.0", major: "11" },
  { key: "12.0.0", label: "Android 12", version: "12.0.0", major: "12" },
  { key: "13.0.0", label: "Android 13", version: "13.0.0", major: "13" },
  { key: "14.0.0", label: "Android 14", version: "14.0.0", major: "14" },
  { key: "15.0.0", label: "Android 15", version: "15.0.0", major: "15" },
  { key: "16.0.0", label: "Android 16", version: "16.0.0", major: "16" }
];
const IOS_VERSION_OPTIONS = [
  { key: "11.0.0", label: "iOS 11", version: "11.0.0", major: "11" },
  { key: "12.0.0", label: "iOS 12", version: "12.0.0", major: "12" },
  { key: "13.0.0", label: "iOS 13", version: "13.0.0", major: "13" },
  { key: "14.0.0", label: "iOS 14", version: "14.0.0", major: "14" },
  { key: "15.0.0", label: "iOS 15", version: "15.0.0", major: "15" },
  { key: "16.0.0", label: "iOS 16", version: "16.0.0", major: "16" },
  { key: "17.0.0", label: "iOS 17", version: "17.0.0", major: "17" },
  { key: "18.0.0", label: "iOS 18", version: "18.0.0", major: "18" },
  { key: "26.0.0", label: "iOS 26", version: "26.0.0", major: "26" }
];
const WINDOWS_VERSION_OPTIONS = [
  { key: "10.0.0", label: "Windows 10", version: "10.0.0", major: "10" },
  { key: "15.0.0", label: "Windows 11", version: "15.0.0", major: "11" }
];
const MACOS_VERSION_OPTIONS = [
  { key: "10.15.7", label: "macOS 10", version: "10.15.7", major: "10" },
  { key: "11.7.10", label: "macOS 11", version: "11.7.10", major: "11" },
  { key: "12.6.3", label: "macOS 12", version: "12.6.3", major: "12" },
  { key: "13.3.0", label: "macOS 13", version: "13.3.0", major: "13" },
  { key: "14.7.2", label: "macOS 14", version: "14.7.2", major: "14" },
  { key: "15.7.6", label: "macOS 15", version: "15.7.6", major: "15" },
  { key: "26.1", label: "macOS 26", version: "26.1", major: "26" }
];
const LINUX_VERSION_OPTIONS = [
  { key: "6.2.0", label: "Linux ALL", version: "6.2.0", major: "ALL" }
];
const PLATFORM_VERSION_OPTIONS = {
  Windows: WINDOWS_VERSION_OPTIONS,
  macOS: MACOS_VERSION_OPTIONS,
  Android: ANDROID_VERSION_OPTIONS,
  iOS: IOS_VERSION_OPTIONS,
  Linux: LINUX_VERSION_OPTIONS
};
Object.fromEntries(
  Object.entries(PLATFORM_VERSION_OPTIONS).map(([os, options]) => [
    os,
    options.map((option) => option.major)
  ])
);
const DEFAULT_PLATFORM_VERSION = {
  Windows: "15.0.0",
  macOS: "26.1",
  Android: "15.0.0",
  iOS: "26.0.0",
  Linux: "6.2.0"
};
const LEGACY_VERSION_LABELS = {
  Windows: {
    "11.0.0": "Windows 11",
    "12.0.0": "Windows 11",
    "13.0.0": "Windows 11",
    "14.0.0": "Windows 11"
  },
  macOS: {
    "26.0.0": "macOS 26",
    "15.0.0": "macOS 15",
    "14.1.1": "macOS 14"
  }
};
const getVersionOptionsForOS = (os) => os && PLATFORM_VERSION_OPTIONS[os] || [];
const resolvePlatformVersionFromLabel = (os, label) => {
  const options = getVersionOptionsForOS(os);
  if (!options.length) return void 0;
  const raw = String(label ?? "").trim();
  if (!raw) return void 0;
  const lower = raw.toLowerCase();
  const byVersion = options.find((o) => o.version.toLowerCase() === lower);
  if (byVersion) return byVersion.version;
  const byLabel = options.find((o) => o.label.toLowerCase() === lower);
  if (byLabel) return byLabel.version;
  const byMajor = options.find((o) => o.major.toLowerCase() === lower);
  if (byMajor) return byMajor.version;
  return void 0;
};
const getDefaultPlatformVersion = (os) => os && DEFAULT_PLATFORM_VERSION[os] || void 0;
const getOSDisplayLabel$1 = (os, platformVersion) => {
  if (!platformVersion) return os;
  const options = getVersionOptionsForOS(os);
  const legacy = LEGACY_VERSION_LABELS[os] || {};
  const exact = options.find((o) => o.version === String(platformVersion))?.label ?? legacy[String(platformVersion)];
  if (exact) return exact;
  const major = String(platformVersion).split(".")[0];
  if (!major) return `${os} ${platformVersion}`;
  const byPrefix = options.find((o) => o.version.split(".")[0] === major)?.label ?? Object.entries(legacy).find(([k]) => k.split(".")[0] === major)?.[1];
  if (byPrefix) return byPrefix;
  return `${os} ${platformVersion}`;
};
const getOSDisplayLabel = (os, platformVersion) => getOSDisplayLabel$1(os, platformVersion);
const FONT_STYLES = {
  // 页面标题
  pageTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.625rem",
    // 26px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const FORM_FIELD_STYLES = {
  // 标准表单输入框（用于 fieldProps.style）
  input: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 40
  }
};
const TABLE_STYLES = {
  // 单元格基础样式 - 普通状态
  cellNormal: {
    padding: "0 0 0 1px",
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)",
    borderRight: "none",
    verticalAlign: "middle",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    backgroundColor: "transparent",
    transform: "translateZ(0)",
    willChange: "transform"
  },
  // 单元格基础样式 - 选中状态
  cellSelected: {
    padding: "0 0 0 1px",
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)",
    borderRight: "none",
    verticalAlign: "middle",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    backgroundColor: "var(--Global-Colors-Navy-25, #EDEDFF)",
    transform: "translateZ(0)",
    willChange: "transform",
    transition: "background-color 0.15s ease-in-out"
  },
  // 占位行
  spacerRow: {
    height: "0.625rem",
    // 10px
    contain: "layout style paint"
  },
  // 占位单元格
  spacerCell: {
    padding: 0,
    border: "none",
    height: "0.625rem",
    // 10px
    contain: "layout style paint"
  },
  // 单元格圆角
  cellRadius: {
    first: "0.625rem",
    // 10px
    last: "0.625rem"
    // 10px
  }
};
const LIST_STYLES = {
  // 菜单项样式
  menuItem: {
    minWidth: "9.625rem",
    // 154px
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC"
  },
  // 环境名称单元格
  envNameCell: {
    display: "flex",
    width: "100%",
    height: "3rem",
    // 48px
    justifyContent: "space-between",
    alignItems: "center"
  },
  // 环境名称文本
  envNameText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 浏览器信息单元格
  browserCell: {
    display: "flex",
    width: "100%",
    height: "100%",
    padding: "0.3125rem",
    // 5px
    justifyContent: "space-between",
    alignItems: "center",
    boxSizing: "border-box",
    marginLeft: "-0.75rem"
    // -12px
  },
  // 浏览器图标容器
  browserIconContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 预热指示点
  preheatedDot: {
    width: "0.375rem",
    // 6px
    height: "0.375rem",
    // 6px
    borderRadius: "50%",
    background: "var(--Success-6, #52c41a)"
  },
  // 浏览器图标
  browserIcon: {
    maxHeight: "1.25rem",
    // 20px
    maxWidth: "1.25rem",
    // 20px
    width: "auto",
    height: "auto",
    objectFit: "contain"
  },
  // 操作按钮基础样式
  actionButtonBase: {
    borderRadius: "0.25rem",
    // 4px
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem",
    // 26px
    height: 26
  },
  // 操作按钮 - 打开状态
  actionButtonOpen: {
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-25, #EDEDFF)"
  },
  // 操作按钮 - 关闭状态
  actionButtonClose: {
    border: "1px solid var(--Dust-Red-3, #FFA39E)",
    color: "var(--Dust-Red-6, #F5222D)",
    background: "var(--Danger-1, #FFF5F5)"
  },
  // 操作按钮 - 运行中状态
  actionButtonRunning: {
    border: "1px solid var(--success-5, #00C87F)",
    color: "var(--success-5, #00C87F)",
    background: "var(--success-1, #E5FFF3)"
  },
  // 操作按钮 - 错误状态
  actionButtonError: {
    border: "1px solid var(--Dust-Red-3, #FFA39E)",
    color: "var(--Dust-Red-6, #F5222D)",
    background: "var(--Danger-1, #FFF5F5)"
  },
  // 操作列容器
  actionColumnContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginLeft: "-0.75rem",
    // -12px
    gap: "0.5rem",
    // 8px
    minWidth: 0
    // 允许子元素收缩
  },
  // 操作按钮文本容器
  actionButtonTextContainer: {
    display: "inline-flex",
    alignItems: "center",
    width: "100%",
    height: "100%",
    lineHeight: "1.625rem",
    // 26px
    gap: 6,
    transition: "opacity 0.3s ease, transform 0.3s ease"
  },
  // 更多操作容器
  moreActionsContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    flexShrink: 0
    // 防止图标被压缩
  },
  // 账户信息单元格
  accountCell: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "0.125rem",
    // 2px
    width: "100%"
  },
  // 平台文本
  platformText: {
    fontSize: "0.75rem",
    // 12px
    color: "var(--app-text-muted)"
  },
  // 代理单元格
  proxyCell: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    height: "1.375rem",
    // 22px
    padding: "0.5625rem 0",
    // 9px 0
    flexShrink: 0
  },
  // 代理详情容器
  proxyDetailContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    // 4px
    justifyContent: "center"
  },
  // 代理行
  proxyRow: {
    display: "flex",
    flexDirection: "row",
    gap: "0.5rem",
    // 8px
    alignItems: "center"
  },
  // 时区行
  timezoneRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem"
    // 4px
  },
  // 时区文本
  timezoneText: {
    fontSize: "0.75rem",
    // 12px
    color: "var(--app-text-muted)"
  }
};
const PROXY_MODAL_STYLES = {
  // 操作链接
  actionLink: {
    color: "var(--Primary-6, #36F)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    cursor: "pointer",
    lineHeight: "1.5rem",
    // 24px
    transition: "all 0.2s ease"
  },
  // 选中项信息容器
  selectedItemsContainer: {
    display: "flex",
    padding: "0 0.75rem",
    // 0 12px
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 选中项标签
  selectedItemsLabel: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 选中项数量
  selectedItemsCount: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单内容容器
  formContentContainer: {
    display: "flex",
    padding: "0 1.5rem",
    // 0 24px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  },
  // 表单输入框
  formInput: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    height: 40
  },
  // 表单选择器
  formSelect: {
    width: "25rem",
    // 400px
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)"
    // 0 2px 0 0
  },
  // API 测试按钮
  apiTestButton: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // API 预览文本
  apiPreviewText: {
    marginTop: "0.5rem",
    // 8px
    fontSize: "0.75rem",
    // 12px
    color: "var(--Basic_light-6, #2E3A59)"
  },
  // Segmented 样式
  segmentedStyle: {
    border: "1px solid #d9d9d9",
    borderRadius: "0.5rem",
    // 8px
    display: "inline-flex",
    padding: "0.25rem",
    // 4px
    background: "var(--Basic_light-0)",
    height: 40
  },
  // 代理信息标题
  proxyInfoTitle: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 不同代理模式容器
  differentModeContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "3rem",
    // 48px
    alignSelf: "stretch"
  },
  // 代理表格外层容器
  proxyTableOuterContainer: {
    display: "flex",
    padding: "0 0.5rem",
    // 0 8px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.75rem",
    // 28px
    alignSelf: "stretch",
    position: "relative"
  },
  // 代理表格头部
  proxyTableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "stretch"
  },
  // 代理表格头部左侧
  proxyTableHeaderLeft: {
    display: "flex",
    alignItems: "center",
    gap: "0.3125rem"
    // 5px
  },
  // 协议选择器
  protocolSelect: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    width: "8.75rem",
    // 140px
    height: 40
  },
  // Segmented 容器
  segmentedContainer: {
    display: "flex",
    alignItems: "flex-start",
    alignSelf: "stretch",
    borderRadius: "0.125rem"
    // 2px
  },
  // Segmented 内部
  segmentedInner: {
    display: "flex",
    padding: "0.125rem",
    // 2px
    alignItems: "center",
    borderRadius: "0.5rem",
    // 8px
    background: "rgba(237, 241, 247, 0.70)"
  },
  // Segmented 选项
  segmentedOption: {
    display: "flex",
    padding: "0.4375rem 0.6875rem",
    // 7px 11px
    alignItems: "center",
    gap: "0.375rem",
    // 6px
    borderRadius: "0.375rem",
    // 6px
    cursor: "pointer",
    transition: "all 0.2s"
  },
  // Segmented 选项文本
  segmentedOptionText: {
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem"
    // 22px
  },
  // 检测按钮
  checkButton: {
    gap: "0.375rem",
    // 6px
    borderRadius: "0.625rem",
    // 10px
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Primary-6, #36F)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40,
    border: "none"
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 提示区域
  tipArea: {
    display: "flex",
    flexDirection: "column",
    padding: "1.25rem 0 0 0",
    // 20px 0 40px 0
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch",
    marginTop: "0.625rem"
    // 10px
  },
  // 提示标题容器
  tipTitleContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    width: "4.25rem"
    // 68px
  },
  // 协议选择器容器（不同模式）
  protocolSelectRow: {
    display: "flex",
    alignItems: "center",
    gap: "1.9375rem",
    // 31px
    flex: "1 0 0",
    alignSelf: "stretch"
  },
  // 协议选择器标签
  protocolLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 代理表格内容容器
  proxyTableContent: {
    display: "flex",
    height: "16rem",
    // 256px
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid rgba(0, 0, 0, 0.10)",
    position: "relative",
    overflow: "auto"
  },
  // 代理行
  proxyRow: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 代理行号容器
  proxyRowNumberContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem"
    // 24px
  },
  // 代理行号
  proxyRowNumber: {
    width: "1.875rem",
    // 30px
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 代理环境名称
  proxyEnvName: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 代理输入容器
  proxyInputContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    // 16px
    flex: "1 0 0"
  },
  // 代理分隔符
  proxySeparator: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const CREATE_PAGE_STYLES = {
  // 主按钮（检测代理、测试等）
  primaryButton: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // 表单输入框（400px 宽度）
  formInput: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 40
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 必填标记
  requiredMark: {
    color: "red",
    marginLeft: "0.125rem"
    // 2px
  },
  // 按钮容器（带间距）
  buttonContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  }
};
const BATCH_IMPORT_STYLES = {
  // 文本域样式（User-Agent 等）
  textareaStyle: {
    height: 76,
    width: "100%",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 刷新链接样式
  refreshLink: {
    position: "absolute",
    right: -10,
    bottom: -25,
    padding: "0.25rem 0.5rem",
    // 4px 8px
    height: "auto",
    color: "#5050FA",
    textAlign: "right",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    cursor: "pointer",
    userSelect: "none"
  },
  // 导入数据容器
  importDataContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0",
    width: 443
  },
  // 拖拽上传区域
  draggerStyle: {
    display: "flex",
    padding: "1rem 0",
    // 16px 0
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch",
    borderRadius: "0.375rem",
    // 6px
    border: "1px dashed var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)",
    width: 443
  },
  // 上传提示容器
  uploadHintContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    alignSelf: "stretch"
  },
  // 上传主文本
  uploadMainText: {
    alignSelf: "stretch",
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 上传副文本
  uploadSubText: {
    alignSelf: "stretch",
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 关闭按钮容器
  closeButtonContainer: {
    position: "absolute",
    top: "-0.5rem",
    // -8px
    right: "-0.5rem",
    // -8px
    cursor: "pointer",
    padding: "0.25rem",
    // 4px
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    boxShadow: "0 0.125rem 0.25rem rgba(0, 0, 0, 0.1)",
    // 0 2px 4px
    transition: "background-color 0.2s",
    zIndex: 1
  },
  // 错误提示文本
  errorText: {
    alignSelf: "stretch",
    color: "#ff4d4f",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1.125rem",
    // 18px
    marginTop: "0.25rem"
    // 4px
  },
  // 导出模板按钮
  exportTemplateButton: {
    color: "var(--White, #FFF)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem",
    // 22px
    borderRadius: "0.375rem",
    // 6px
    background: "var(--Global-Colors-Navy-400, #5050FA)"
  },
  // 导入其他浏览器链接
  importOtherBrowserLink: {
    color: "#5050FA",
    textAlign: "right",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    cursor: "pointer"
  },
  // 密码保护描述
  passwordProtectionDesc: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 添加/删除按钮
  addRemoveButton: {
    height: 40,
    padding: "0 0.75rem",
    // 0 12px
    fontSize: 20,
    cursor: "pointer",
    lineHeight: "2.5rem",
    // 40px
    userSelect: "none",
    marginBottom: 25
  },
  // Beta 标签
  betaTag: {
    display: "inline-flex",
    padding: "0 0.375rem",
    // 0 6px
    alignItems: "center",
    borderRadius: "0.25rem",
    // 4px
    background: "rgba(24, 144, 255, 0.1)",
    color: "#1890ff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.25rem"
    // 20px
  },
  // 指纹设置行
  fingerprintRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    marginTop: 10
  },
  // 指纹设置内行
  fingerprintInnerRow: {
    display: "flex",
    paddingLeft: "9.375rem",
    // 150px
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch",
    height: 45
  },
  // 指纹标签
  fingerprintLabel: {
    width: "3.75rem",
    // 60px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 平台 Modal 容器
  platformModalContainer: {
    display: "flex",
    flexDirection: "row",
    gap: "1.25rem",
    // 20px
    padding: "1.25rem 0",
    // 20px 0
    justifyContent: "center"
  },
  // 平台选择按钮
  platformSelectButton: {
    height: "7.5rem",
    // 120px
    width: "15rem",
    // 240px
    fontSize: "1rem",
    // 16px
    fontWeight: 500,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #d9d9d9",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.75rem"
    // 12px
  },
  // 底部按钮容器
  footerButtonContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "1rem"
    // 16px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.625rem",
    // 10px
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Basic_light-6)",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: 140,
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.625rem",
    // 10px
    background: "#5050FA",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "#FFF",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: 140,
    height: 40
  },
  // WebGL 标签（宽度 130px）
  webglLabel: {
    width: "8.125rem",
    // 130px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const LIST_TOOLBAR_STYLES = {
  // 批量操作按钮 - 打开
  batchOpenButton: {
    position: "relative",
    color: "var(--Fixed-F, #FFF)",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--AI, linear-gradient(270deg, #7D41FF 0%, #5E51FF 100%))",
    boxShadow: "0 0.0625rem 0 0 rgba(255, 255, 255, 0.05) inset, 0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.10)",
    // 0px 1px 0px 0px inset, 0px 4px 8px 0px
    transition: "opacity 0.2s"
  },
  // 打开按钮装饰图标
  batchOpenButtonIcon: {
    position: "absolute",
    top: "-0.5rem",
    // -8px
    right: "-0.5rem",
    // -8px
    width: 48,
    height: 48
  },
  // 批量操作按钮 - 关闭
  batchCloseButton: {
    borderRadius: "0.625rem",
    // 10px
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 42,
    flexShrink: 0
  },
  // 批量操作按钮 - 删除
  batchDeleteButton: {
    flexShrink: 0,
    background: "rgba(255, 237, 237, 0.50)",
    borderRadius: "0.625rem",
    // 10px
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 批量操作按钮 - 预热
  batchPreheatButton: {
    flexShrink: 0,
    borderRadius: "0.625rem",
    // 10px
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 批量操作按钮 - 更多
  batchMoreButton: {
    whiteSpace: "nowrap",
    padding: "0 0.75rem"
    // 0 12px
  },
  // 筛选按钮
  filterButton: {
    width: "2.375rem",
    // 38px
    height: 38,
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0px 0px 0px 2px
    flexShrink: 0
  },
  // 分组标题容器
  groupTitleContainer: {
    display: "flex",
    padding: "0.25rem 0.5rem",
    // 4px 8px
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 分组标题文本
  groupTitleText: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 选中提示文本
  selectedHintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选中数量文本
  selectedCountText: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const LIST_TABLE_STYLES = {
  // 右键菜单项
  contextMenuItem: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选中标签
  selectedTag: {
    display: "flex",
    padding: "0.3125rem 0.625rem",
    // 5px 10px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    borderRadius: "0.25rem",
    // 4px
    border: "0.5px solid #5050FA",
    background: "#EDEDFF"
  },
  // 快速设置标题
  quickSettingsTitle: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 快速设置头部容器
  quickSettingsHeader: {
    display: "flex",
    padding: "0.25rem 0.5rem",
    // 4px 8px
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  }
};
const BATCH_CREATE_STYLES = {
  // 下拉菜单容器
  dropdownContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    cursor: "pointer"
  },
  // 提示框样式
  tipBox: {
    marginTop: 12,
    marginBottom: 8,
    padding: "0.5rem 0.75rem",
    // 8px 12px
    borderRadius: "0.375rem",
    // 6px
    fontSize: "0.75rem",
    // 12px
    color: "#FF9800",
    lineHeight: "1.25rem"
    // 20px
  },
  // 展开/收起链接 - 激活状态
  toggleLinkActive: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem"
    // 24px
  },
  // 展开/收起链接 - 默认状态
  toggleLinkDefault: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    color: "var(--Basic_light-4, #C5CEE0)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem"
    // 24px
  },
  // 表单标签样式
  formLabelStyle: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单输入框样式
  formInputStyle: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 40
  },
  // 主按钮样式
  primaryButtonStyle: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // 账户卡片样式
  accountCardStyle: {
    background: "var(--Basic_light-0)",
    border: "1px solid var(--Basic_light-3, #E4E9F2)",
    borderRadius: "0.5rem",
    // 8px
    padding: "1rem",
    // 16px
    marginBottom: "1rem",
    // 16px
    position: "relative"
  },
  // 账户卡片头部
  accountCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.75rem",
    // 12px
    paddingBottom: "0.5rem",
    // 8px
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)"
  },
  // 账户卡片标题
  accountCardTitle: {
    fontWeight: 600,
    color: "var(--Basic_light-6, #2E3A59)",
    fontSize: "0.875rem"
    // 14px
  }
};
const BATCH_CREATE_FOOTER_STYLES = {
  // 底部容器
  footerContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "1rem"
    // 16px
  },
  // 重置按钮
  resetButton: {
    borderRadius: "0.625rem",
    // 10px
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Basic_light-6)",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: 140,
    height: 40
  },
  // 提交按钮
  submitButton: {
    borderRadius: "0.625rem",
    // 10px
    background: "#5050FA",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "#FFF",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: 140,
    height: 40
  },
  // 添加/删除按钮
  addRemoveButton: {
    height: 40,
    padding: "0 0.75rem",
    // 0 12px
    fontSize: 20,
    cursor: "pointer",
    lineHeight: "2.5rem",
    // 40px
    userSelect: "none",
    marginBottom: 25
  },
  // Beta 标签
  betaTagStyle: {
    display: "inline-flex",
    padding: "0 0.375rem",
    // 0 6px
    alignItems: "center",
    borderRadius: "0.25rem",
    // 4px
    background: "rgba(24, 144, 255, 0.1)",
    color: "#1890ff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.25rem"
    // 20px
  }
};
const EXPORT_ENV_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告提示容器
  warningContainer: {
    display: "flex",
    padding: "0.625rem 0.75rem",
    // 10px 12px
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #E4E9F2)",
    background: "var(--Basic_light-1, #F7F9FC)",
    boxShadow: "0 0 1px 0 rgba(12, 26, 75, 0.10)"
  },
  // 警告图标
  warningIcon: {
    width: "1.125rem",
    // 18px
    height: "1.125rem"
    // 18px
  },
  // 警告文本
  warningText: {
    color: "var(--Basic_light-8, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 信息提示容器
  infoContainer: {
    display: "flex",
    padding: "0.625rem 0.75rem",
    // 10px 12px
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--010, rgba(0, 0, 0, 0.10))",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0 1px 0 rgba(12, 26, 75, 0.10), 0 0.25rem 1.25rem -0.125rem rgba(50, 50, 71, 0.15)"
  },
  // 信息文本
  infoText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "0.625rem 2.25rem",
    // 10px 36px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 选中项文本
  selectedText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "center",
    gap: "1.875rem"
    // 30px
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 开关行
  switchRow: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 开关容器
  switchContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
    // 14px
    alignSelf: "stretch"
  }
};
const EDIT_START_PAGE_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    padding: "0.625rem 2.25rem",
    // 10px 36px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 提示文本
  tipText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 选中项标签
  selectedItemsLabel: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 选中项数量
  selectedItemsCount: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单标签
  formLabel: {
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 设置项标签
  settingLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 添加/删除按钮
  addRemoveButton: {
    height: 40,
    padding: "0 0.75rem",
    // 0 12px
    fontSize: 20,
    cursor: "pointer",
    lineHeight: "2.5rem",
    // 40px
    userSelect: "none",
    marginBottom: 10
  },
  // Beta 标签
  betaTag: {
    display: "inline-flex",
    padding: "0 0.375rem",
    // 0 6px
    alignItems: "center",
    borderRadius: "0.25rem",
    // 4px
    background: "rgba(24, 144, 255, 0.1)",
    color: "#1890ff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.25rem"
    // 20px
  },
  // 行容器（带间距）
  rowContainer: {
    display: "flex",
    alignItems: "flex-start",
    alignSelf: "stretch",
    gap: "1.875rem"
    // 30px
  },
  // 设置行容器
  settingRowContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem",
    // 14px
    alignSelf: "stretch"
  },
  // 设置项容器
  settingsContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 输入框
  urlInput: {
    width: 260,
    height: 40
  }
};
const EDIT_ENV_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem 1.5rem 2.5rem 1.5rem",
    // 20px 24px 40px 24px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 信息提示框
  infoBox: {
    display: "flex",
    padding: "0.625rem 0.75rem",
    // 10px 12px
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--010, rgba(0, 0, 0, 0.10))",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0 1px 0 rgba(12, 26, 75, 0.10), 0 0.25rem 1.25rem -0.125rem rgba(50, 50, 71, 0.15)"
    // 0px 0px 1px, 0px 4px 20px -2px
  },
  // 信息文本
  infoText: {
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 上传区域容器
  uploadAreaContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.5rem",
    // 24px
    alignSelf: "stretch"
  },
  // 拖拽上传区域
  draggerStyle: {
    display: "flex",
    height: "14.25rem",
    // 228px
    width: "39.9375rem",
    // 639px
    padding: "1rem",
    // 16px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch",
    borderRadius: "0.375rem",
    // 6px
    border: "1px dashed var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 拖拽内容容器
  draggerContent: {
    display: "flex",
    height: "100%",
    padding: "1rem",
    // 16px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 上传文本（主色）
  uploadTextPrimary: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 上传文本（次要）
  uploadTextSecondary: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 注意事项文本
  noteText: {
    alignSelf: "stretch",
    color: "var(--app-text-primary)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  }
};
const PROXY_FORM_STYLES = {
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 必填标记
  requiredMark: {
    color: "red",
    marginLeft: 4
  },
  // 必填标记（小间距）
  requiredMarkSmall: {
    color: "red",
    marginLeft: 2
  },
  // 提交按钮
  submitButton: {
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)"
  },
  // 输入框
  formInput: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0px 2px 0px 0px
    height: 40
  },
  // API 测试按钮
  apiTestButton: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: 36
  },
  // API 预览文本
  apiPreviewText: {
    marginTop: "0.5rem",
    // 8px
    fontSize: "0.75rem",
    // 12px
    color: "var(--Basic_light-6, #2E3A59)"
  }
};
const API_MODAL_STYLES = {
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem 3.625rem",
    // 20px 58px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 行容器
  rowContainer: {
    display: "flex",
    alignItems: "flex-start",
    alignSelf: "stretch"
  },
  // 行容器（居中）
  rowContainerCenter: {
    display: "flex",
    alignItems: "center",
    alignSelf: "stretch"
  },
  // 标签
  label: {
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    paddingTop: "0.125rem"
    // 2px
  },
  // 标签（无顶部内边距）
  labelNoPadding: {
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 内容列
  contentColumn: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 状态行
  statusRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem"
    // 4px
  },
  // 状态图标
  statusIcon: {
    width: "1rem",
    // 16px
    height: "1rem",
    // 16px
    verticalAlign: "middle"
  },
  // 状态文本
  statusText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 输入框
  input: {
    width: "20.6875rem",
    // 331px
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)"
  },
  // 操作按钮容器
  actionContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 操作图标容器
  actionIconContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 文档行容器
  docRowContainer: {
    display: "flex",
    height: "2.4375rem",
    // 39px
    alignItems: "center",
    alignSelf: "stretch"
  },
  // 文档链接容器
  docLinkContainer: {
    display: "flex",
    width: "14.5rem",
    // 232px
    padding: "0.125rem 1rem",
    // 2px 16px
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    alignSelf: "stretch",
    background: "var(---HitBox, rgba(255, 255, 255, 0.00))"
  },
  // 文档链接文本
  docLinkText: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "Roboto",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    cursor: "pointer",
    transition: "color 0.1s, transform 0.1s"
  },
  // 概述文本
  overviewText: {
    flex: "1 0 0",
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  }
};
const TRANSFER_ENV_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    padding: "1.25rem 1.5rem 2.5rem 1.5rem",
    // 20px 24px 40px 24px
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem"
    // 10px
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
    // 16px
  },
  // 警告框
  warningBox: {
    display: "flex",
    padding: "0.625rem 0.75rem",
    // 10px 12px
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--010, rgba(0, 0, 0, 0.10))",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0 1px rgba(12, 26, 75, 0.10), 0 0.25rem 1.25rem -0.125rem rgba(50, 50, 71, 0.15)"
  },
  // 警告文本
  warningText: {
    flex: 1,
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem"
    // 22px
  },
  // 选中项行
  selectedItemsRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0 0.75rem"
    // 0 12px
  },
  // 选中项标签
  selectedItemsLabel: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.625rem"
    // 26px
  },
  // 选中项数量
  selectedItemsCount: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontWeight: 600,
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.875rem",
    // 30px
    paddingLeft: "1rem"
    // 16px
  },
  // 表单标签
  formLabel: {
    width: "6.125rem",
    // 98px
    color: "var(--Basic_light-6, #2E3A59)",
    fontWeight: 600
  },
  // 表单内容列
  formContentColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem"
    // 10px
  },
  // 开关行
  switchRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem"
    // 14px
  },
  // 开关标签
  switchLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontWeight: 600
  },
  // 警告文本（黄色）
  warningTextYellow: {
    color: "var(--warning-6, #FA0)"
  },
  // 输入行容器
  inputRowContainer: {
    display: "flex",
    width: "35.8125rem",
    // 573px
    alignItems: "center",
    gap: "1.9375rem"
    // 31px
  },
  // 输入框
  input: {
    width: "27.75rem",
    // 444px
    height: 40
  },
  // 验证码行容器
  codeRowContainer: {
    display: "flex",
    width: "30.625rem",
    // 490px
    paddingLeft: "1rem",
    // 16px
    gap: "1.875rem"
    // 30px
  },
  // 验证码内容列
  codeContentColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    // 4px
    width: "21.1875rem"
    // 339px
  },
  // 验证码提示文本
  codeHintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontWeight: 500
  },
  // 邮箱高亮
  emailHighlight: {
    color: "var(--Primary-6, #36F)",
    fontWeight: 600
  },
  // 验证码输入组
  codeInputGroup: {
    width: "21.1875rem"
    // 339px
  },
  // 发送验证码按钮
  sendCodeButton: {
    height: 40,
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  }
};
const CLEAR_CACHE_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem 2.25rem 2.5rem 2.25rem",
    // 20px 36px 40px 36px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 表单行
  formRow: {
    display: "flex",
    width: "100%",
    alignItems: "flex-start",
    gap: "1.875rem"
    // 30px
  },
  // 表单标签
  formLabel: {
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选项列容器
  optionColumnContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.75rem",
    // 12px
    flex: "1 0 0"
  },
  // 选项行
  optionRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.75rem"
    // 12px
  },
  // 选项内容容器
  optionContentContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.125rem"
    // 2px
  },
  // 选项标题
  optionTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 选项描述
  optionDescription: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 表格容器
  tableContainer: {
    width: "100%"
  }
};
const EDIT_UA_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    padding: "0.625rem 2.25rem",
    // 10px 36px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 选中项文本
  selectedItemsText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start",
    alignSelf: "stretch"
  },
  // 标签容器
  labelContainer: {
    display: "flex",
    width: "9.375rem",
    // 150px
    paddingTop: "0.5rem",
    // 8px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 标签文本
  labelText: {
    flex: "1 0 0",
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 输入容器
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 选择框
  select: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0px 2px 0px 0px
    width: "100%",
    height: 40
  },
  // 提示文本
  hintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 警告文本
  warningText: {
    color: "var(--Basic_danger-1,rgb(248, 183, 3))"
  }
};
const DEL_ENV_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 32
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 32
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 内容列
  contentColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "0.5rem",
    // 8px
    flex: "1 0 0"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    alignSelf: "stretch"
  },
  // 标题文本
  titleText: {
    alignSelf: "stretch",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 描述容器
  descriptionContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    alignSelf: "stretch"
  },
  // 描述文本
  descriptionText: {
    alignSelf: "stretch",
    color: "var(--Basic_light-9, #151A30)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: "100%"
  },
  // 高亮文本（红色）
  highlightText: {
    color: "#F00",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 复选框行
  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 复选框文本
  checkboxText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  }
};
const COLUMN_SWITCH_STYLES = {
  // 容器
  container: {
    minWidth: "18.8125rem"
    // 301px
  },
  // 分隔线
  divider: {
    margin: "1rem 0 0.625rem 0"
    // 16px 0 10px 0
  },
  // 可排序项容器
  sortableItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    padding: "0.5rem 0"
    // 8px 0
  },
  // 可排序项内部容器
  sortableItemInner: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem"
    // 12px
  },
  // 列按钮
  columnButton: {
    display: "flex",
    height: "2.25rem",
    // 36px
    padding: "0.5rem 1rem",
    // 8px 16px
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0",
    borderRadius: "0.5rem",
    // 8px
    background: "rgba(237, 237, 255, 0.50)",
    width: "13.5625rem"
    // 217px
  },
  // 底部容器
  footerContainer: {
    display: "flex",
    padding: "0 0.5rem",
    // 0px 8px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 按钮行
  buttonRow: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 取消按钮
  cancelButton: {
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const DRAGGABLE_BUTTON_CONTENT_STYLES = {
  // 主容器
  container: {
    minWidth: "21.3125rem",
    // 341px
    padding: "0.75rem",
    // 12px
    background: "var(--Basic_light-0)",
    borderRadius: "0.5rem"
    // 8px
  },
  // 分隔线
  divider: {
    margin: "1rem 0 0.625rem 0"
    // 16px 0 10px 0
  },
  // 可排序项容器
  sortableItemContainer: {
    borderRadius: "0.25rem",
    // 4px
    cursor: "grab",
    userSelect: "none",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    alignSelf: "stretch"
  },
  // 按钮样式
  button: {
    display: "flex",
    height: "2.25rem",
    // 36px
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0",
    borderRadius: "0.5rem",
    // 8px
    background: "rgba(237, 237, 255, 0.50)",
    width: "13.5625rem"
    // 217px
  },
  // 滚动容器
  scrollContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch",
    maxHeight: "18.75rem",
    // 300px
    overflowY: "auto",
    padding: "0.25rem",
    // 4px
    scrollbarWidth: "thin",
    scrollbarColor: "rgba(0, 0, 0, 0.2) transparent"
  },
  // 顶部阴影
  topShadow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "0.5rem",
    // 8px
    background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.1), transparent)",
    zIndex: 1,
    pointerEvents: "none"
  },
  // 底部阴影
  bottomShadow: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "0.5rem",
    // 8px
    background: "linear-gradient(to top, rgba(0, 0, 0, 0.1), transparent)",
    zIndex: 1,
    pointerEvents: "none"
  },
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "0.5rem",
    // 8px
    padding: "0 0.5rem"
    // 0 8px
  },
  // 取消按钮
  cancelButton: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "#fff",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const EDIT_PAGE_STYLES = {
  // 页面标题
  pageTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.625rem",
    // 26px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 折叠按钮容器
  collapseButton: {
    marginRight: "1rem",
    // 16px
    display: "inline-flex",
    height: "2.875rem",
    // 46px
    padding: "0.625rem 1.25rem",
    // 10px 20px
    alignItems: "center",
    borderRadius: "0.75rem",
    // 12px
    border: "1px solid rgba(0, 0, 0, 0.05)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.25rem 1rem 0 rgba(0, 0, 0, 0.08)",
    // 0 4px 16px 0
    cursor: "pointer"
  },
  // 折叠按钮图标
  collapseIcon: {
    width: "1.5rem",
    // 24px
    height: "1.5rem"
    // 24px
  },
  // 表单输入框（带高度）
  formInputWithHeight: {
    width: "25rem",
    // 400px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 38
  },
  // 选择器样式
  selectStyle: {
    width: "25rem",
    // 400px
    height: 40
  },
  // UA 文本域容器
  uaContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    // 8px
    width: "25rem"
    // 400px
  },
  // UA 文本域
  uaTextarea: {
    height: 76,
    width: "100%",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 刷新链接
  refreshLink: {
    position: "absolute",
    right: "-0.625rem",
    // -10px
    bottom: "-1.5625rem",
    // -25px
    padding: "0.25rem 0.5rem",
    // 4px 8px
    height: "auto",
    color: "#5050FA",
    textAlign: "right",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    cursor: "pointer",
    userSelect: "none"
  },
  // 按钮容器（带间距）
  buttonContainerGap10: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 复制图标容器
  copyIconContainer: {
    display: "flex",
    alignItems: "center",
    height: 40
  },
  // 复制图标
  copyIcon: {
    cursor: "pointer",
    width: 20,
    height: 20
  },
  // 账户信息卡片
  accountCard: {
    background: "var(--Basic_light-0)",
    border: "1px solid var(--Basic_light-3, #E4E9F2)",
    borderRadius: "0.5rem",
    // 8px
    padding: "1rem",
    // 16px
    marginBottom: "1rem",
    // 16px
    position: "relative"
  },
  // 账户信息卡片头部
  accountCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.75rem",
    // 12px
    paddingBottom: "0.5rem",
    // 8px
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)"
  },
  // 账户信息卡片标题
  accountCardTitle: {
    fontWeight: 600,
    color: "var(--Basic_light-6, #2E3A59)",
    fontSize: "0.875rem"
    // 14px
  },
  // 密码图标容器
  passwordIconContainer: {
    width: 45,
    height: 56,
    display: "flex",
    alignItems: "center"
  },
  // 密码图标
  passwordIcon: {
    width: 24,
    height: 24,
    marginLeft: 12,
    marginRight: 10
  },
  // 提示文本
  hintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // Beta 标签
  betaTag: {
    display: "inline-flex",
    padding: "0 0.375rem",
    // 0 6px
    alignItems: "center",
    borderRadius: "0.25rem",
    // 4px
    background: "rgba(24, 144, 255, 0.1)",
    color: "#1890ff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.25rem"
    // 20px
  },
  // 地理位置标签
  geolocationLabel: {
    width: "3.75rem",
    // 60px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 底部按钮区域
  footerButtonArea: {
    borderTop: "0.0625rem solid #f0f0f0",
    // 1px
    background: "var(--Basic_light-0)"
  },
  // 底部按钮容器
  footerButtonContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "1rem"
    // 16px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.625rem",
    // 10px
    boxShadow: "0px 0px 0px 2px rgba(217, 217, 218, 0.25)",
    color: "var(--Basic_light-6)",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: "8.75rem",
    // 140px
    height: "3rem"
    // 48px
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.625rem",
    // 10px
    background: "#5050FA",
    boxShadow: "0px 0px 0px 2px rgba(217, 217, 218, 0.25)",
    color: "#FFF",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    width: "8.75rem",
    // 140px
    height: "3rem"
    // 48px
  },
  // 侧边栏刷新指纹按钮
  sidebarRefreshButton: {
    marginRight: "1.5rem",
    // 24px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    height: "2rem"
    // 32px
  },
  // 侧边栏标题
  sidebarTitle: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 侧边栏按钮容器
  sidebarButtonContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  }
};
const iconIOS = "data:image/svg+xml,%3csvg%20width='15'%20height='14'%20viewBox='0%200%2015%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%20clip-path='url(%23clip0_2196_17556)'%3e%3cpath%20id='Vector'%20d='M10.1914%200.103027H5.14194C4.51001%200.103027%203.99414%200.620043%203.99414%201.25075V12.7302C3.99414%2013.3615%204.51001%2013.878%205.14194%2013.878H10.1914C10.8227%2013.878%2011.3392%2013.3615%2011.3392%2012.7302V1.25074C11.3392%200.620029%2010.8227%200.103027%2010.1914%200.103027ZM6.97784%201.02097H8.35547C8.48226%201.02097%208.58583%201.12389%208.58583%201.25074C8.58583%201.37826%208.48226%201.48052%208.35547%201.48052H6.97784C6.85162%201.48052%206.74928%201.37826%206.74928%201.25074C6.74928%201.12389%206.8516%201.02097%206.97784%201.02097ZM7.66606%2013.4184C7.28605%2013.4184%206.97733%2013.1108%206.97733%2012.7302C6.97733%2012.3496%207.28605%2012.0408%207.66606%2012.0408C8.04782%2012.0408%208.35539%2012.3496%208.35539%2012.7302C8.3554%2013.1108%208.04784%2013.4184%207.66606%2013.4184ZM10.8813%2011.5824H4.45369V2.39854H10.8813V11.5824Z'%20fill='%238F9BB3'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2196_17556'%3e%3crect%20width='14'%20height='14'%20fill='white'%20transform='translate(0.666626%20-0.00927734)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const iconLinux = "" + new URL("Linux-Cw2Ppfxc.svg", import.meta.url).href;
const IOS_MINOR_VERSIONS = {
  8: [0, 1, 2],
  9: [0, 1, 2, 3],
  10: [0, 1, 2, 3],
  11: [0, 1, 2, 3],
  12: [0, 1, 2, 3, 4, 5],
  13: [0, 1, 2, 3, 4, 5, 6, 7],
  14: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  15: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  16: [0, 1, 2, 3, 4, 5, 6, 7],
  17: [0, 1, 2, 3, 4, 5, 6],
  18: [0, 1, 2, 3, 4, 5, 6, 7],
  // 19-25: Apple 跳过了这些版本号（18→26）
  26: [0, 1, 2, 3, 4, 5]
};
function genVersions(fromMajor, fromMinor, toMajor, toMinor) {
  const versions = [];
  for (let major = fromMajor; major <= toMajor; major++) {
    const minors = IOS_MINOR_VERSIONS[major] ?? [];
    for (const minor of minors) {
      if (major === fromMajor && minor < fromMinor) continue;
      if (major === toMajor && minor > toMinor) continue;
      versions.push(`iOS ${major}.${minor}`);
    }
  }
  return versions;
}
const DEVICE_IOS_RANGES = {
  // iPhone 17 系列 (2025年9月发布，预装 iOS 26)
  "iPhone 17 Pro Max": [26, 0, 26, 0],
  "iPhone 17 Pro": [26, 0, 26, 0],
  "iPhone 17 Plus": [26, 0, 26, 0],
  "iPhone 17": [26, 0, 26, 0],
  "iPhone 17 Air": [26, 0, 26, 0],
  // iPhone 16 系列 (2024年9月发布，支持 iOS 18-26)
  "iPhone 16 Pro Max": [18, 0, 26, 5],
  "iPhone 16 Pro": [18, 0, 26, 5],
  "iPhone 16 Plus": [18, 0, 26, 5],
  "iPhone 16": [18, 0, 26, 5],
  "iPhone 16e": [18, 0, 26, 5],
  // iPhone 15 系列 (2023年9月发布，支持 iOS 17-26)
  "iPhone 15 Pro Max": [17, 0, 26, 5],
  "iPhone 15 Pro": [17, 0, 26, 5],
  "iPhone 15 Plus": [17, 0, 26, 5],
  "iPhone 15": [17, 0, 26, 5],
  // iPhone 14 系列 (2022年9月发布，支持 iOS 16-18)
  "iPhone 14 Pro Max": [16, 0, 18, 7],
  "iPhone 14 Pro": [16, 0, 18, 7],
  "iPhone 14 Plus": [16, 0, 18, 7],
  "iPhone 14": [16, 0, 18, 7],
  // iPhone 13 系列 (2021年9月发布，支持 iOS 15-18)
  "iPhone 13 Pro Max": [15, 0, 18, 7],
  "iPhone 13 Pro": [15, 0, 18, 7],
  "iPhone 13 mini": [15, 0, 18, 7],
  "iPhone 13": [15, 0, 18, 7],
  // iPhone 12 系列 (2020年9月发布，支持 iOS 14-18)
  "iPhone 12 Pro Max": [14, 0, 18, 7],
  "iPhone 12 Pro": [14, 0, 18, 7],
  "iPhone 12 mini": [14, 0, 18, 7],
  "iPhone 12": [14, 0, 18, 7],
  // iPhone 11 系列 (2019年9月发布，支持 iOS 13-18)
  "iPhone 11 Pro Max": [13, 0, 18, 7],
  "iPhone 11 Pro": [13, 0, 18, 7],
  "iPhone 11": [13, 0, 18, 7],
  // iPhone SE 系列
  "iPhone SE 4": [18, 0, 26, 5],
  "iPhone SE 3": [15, 0, 18, 7],
  "iPhone SE 2": [13, 0, 16, 5],
  // iPhone X 系列 (2017-2018，支持 iOS 11-16)
  "iPhone XS Max": [12, 0, 16, 7],
  "iPhone XS": [12, 0, 16, 7],
  "iPhone XR": [12, 0, 16, 7],
  "iPhone X": [11, 0, 16, 7],
  // iPhone 8 系列 (2017，支持 iOS 11-16)
  "iPhone 8 Plus": [11, 0, 16, 7],
  "iPhone 8": [11, 0, 16, 7],
  // iPhone 7 系列 (2016，支持 iOS 10-15)
  "iPhone 7 Plus": [10, 0, 15, 8],
  "iPhone 7": [10, 0, 15, 8],
  // iPhone 6 系列 (2014，支持 iOS 8-12)
  "iPhone 6 Plus": [8, 0, 12, 5],
  "iPhone 6": [8, 0, 12, 5],
  // iPad (部分用户使用 iPad 上微信)
  "iPad Pro 13-inch (M4)": [17, 0, 26, 5],
  "iPad Pro 11-inch (M4)": [17, 0, 26, 5],
  "iPad Air 13-inch (M2)": [17, 0, 26, 5],
  "iPad Air 11-inch (M2)": [17, 0, 26, 5],
  "iPad mini 7": [18, 0, 26, 5],
  "iPad 11": [18, 0, 26, 5]
};
const IOS_VERSION_MAP = {};
for (const [name, range] of Object.entries(DEVICE_IOS_RANGES)) {
  IOS_VERSION_MAP[name] = range ? genVersions(range[0], range[1], range[2], range[3]) : ["iOS 17.0", "iOS 17.1", "iOS 17.2"];
}
const BRAND_VERSIONS = {
  // 有 androidDeviceConfigs 权威数据的品牌
  Samsung: [9, 15],
  // S9(Android9) ~ S25(Android15)
  Google: [9, 16],
  // Pixel3(Android9) ~ Pixel10(Android16)
  Xiaomi: [9, 15],
  // Mi8(Android9) ~ Xiaomi15(Android15)
  Redmi: [9, 15],
  OnePlus: [9, 15],
  // OnePlus6(Android9) ~ OnePlus13(Android15)
  ONEPLUS: [9, 15],
  OPPO: [9, 15],
  vivo: [9, 15],
  realme: [9, 15],
  ASUS: [11, 13],
  POCO: [10, 15],
  // 无权威数据的品牌（最低Android 9）
  Motorola: [9, 15],
  Tecno: [9, 14],
  TECNO: [9, 14],
  Infinix: [9, 14],
  iQOO: [10, 15],
  LGE: [9, 13],
  Nokia: [9, 14],
  Sony: [9, 13],
  Lenovo: [9, 13],
  Hisense: [9, 13],
  Alcatel: [9, 11],
  itel: [9, 13],
  BLU: [9, 13],
  Nothing: [12, 14],
  ZUUM: [10, 14],
  LAVA: [10, 13],
  UMIDIGI: [10, 13],
  Symphony: [10, 13],
  "T-Mobile": [10, 13],
  LT: [10, 13],
  Blackview: [10, 13],
  WIKO: [10, 13],
  Benco: [10, 13],
  Cricket: [10, 13],
  OUKITEL: [10, 13],
  Walton: [10, 13],
  DIALN: [10, 13],
  KDDI: [10, 13],
  Blackshark: [10, 13],
  CAT: [9, 11],
  Coolpad: [9, 11],
  Cubot: [10, 13],
  Hyundai: [9, 12],
  Kyocera: [9, 12],
  Micromax: [9, 12],
  nubia: [10, 15],
  // Z60/Z70 Ultra 为 Android 14/15，原 [10,13] 会把新旗舰发成 Android 13
  ONN: [10, 13],
  RAVOZ: [10, 13],
  SkyDevices: [10, 13],
  Ulefone: [10, 13],
  Vsmart: [10, 13],
  Whoop: [10, 13],
  "8849": [11, 14],
  Digicel: [10, 13],
  DOOGEE: [10, 13],
  Evertek: [10, 13],
  GIONEE: [9, 11],
  HTC: [9, 11],
  Jio: [10, 13],
  Maxwest: [10, 13],
  Mi: [11, 14],
  Orbic: [10, 13],
  Safaricom: [10, 13],
  SG: [10, 13],
  SKY: [10, 13],
  SSmooth: [10, 13],
  Sylvania: [10, 13],
  VGOTEL: [10, 13],
  Vortex: [10, 13],
  // 后续补录的品牌（下界取该品牌在库机型的最老出厂版本）
  Honor: [12, 15],
  // 荣耀 Magic4 Pro(Android12) ~ Magic8(Android15/16)
  RedMagic: [14, 15],
  // 红魔 9 Pro(Android14) ~ 10 Pro(Android15)
  Meizu: [13, 15]
  // 魅族 20(Android13) ~ 21(Android14)
};
function getDeviceBrand(deviceName) {
  const first = deviceName.split(" ")[0];
  const upper = first.toUpperCase();
  if (upper.startsWith("SM-") || upper.startsWith("SAMSUNG-") || upper.startsWith("SC-"))
    return "Samsung";
  const BRAND_CANONICAL = {
    ONEPLUS: "OnePlus",
    TECNO: "Tecno",
    POCO: "POCO",
    OPPO: "OPPO",
    VIVO: "vivo",
    ASUS: "ASUS",
    LGE: "LGE",
    HTC: "HTC",
    SONY: "Sony",
    NOKIA: "Nokia",
    ITEL: "itel",
    NUBIA: "nubia",
    REDMI: "Redmi",
    // 库里既有条目为 'Redmi'，但官方 2024 起改用全大写 REDMI
    HONOR: "Honor",
    MEIZU: "Meizu",
    REDMAGIC: "RedMagic"
  };
  return BRAND_CANONICAL[upper] ?? first;
}
function matchModelRange(deviceName, table) {
  const parts = deviceName.trim().split(/\s+/);
  const model = parts.slice(1).join(" ");
  if (!model) return void 0;
  const modelUp = model.toUpperCase();
  const tokens = modelUp.split(/[\s(]+/).filter(Boolean);
  let best;
  let bestLen = -1;
  for (const [key, range] of Object.entries(table)) {
    const k = key.toUpperCase();
    const hit = k.includes(" ") ? modelUp.includes(k) : tokens.some((t) => t.startsWith(k));
    if (hit && k.length > bestLen) {
      best = range;
      bestLen = k.length;
    }
  }
  return best;
}
const PIXEL_MODEL_VERSIONS = {
  "Pixel 2": [9, 9],
  "Pixel 2 XL": [9, 9],
  "Pixel 3": [9, 11],
  "Pixel 3 XL": [9, 11],
  "Pixel 3a": [9, 11],
  "Pixel 3a XL": [9, 11],
  "Pixel 4": [10, 12],
  "Pixel 4 XL": [10, 12],
  "Pixel 4a": [10, 12],
  "Pixel 4a (5G)": [10, 12],
  "Pixel 5": [11, 13],
  "Pixel 5a": [11, 13],
  "Pixel 6": [12, 14],
  "Pixel 6 Pro": [12, 14],
  "Pixel 6a": [12, 14],
  "Pixel 7": [13, 15],
  "Pixel 7 Pro": [13, 15],
  "Pixel 7a": [13, 15],
  "Pixel 8": [14, 15],
  "Pixel 8 Pro": [14, 15],
  "Pixel 8a": [14, 15],
  "Pixel 9": [14, 16],
  "Pixel 9 Pro": [14, 16],
  "Pixel 9 Pro XL": [14, 16],
  "Pixel 9a": [14, 16],
  "Pixel 10": [16, 16],
  "Pixel 10 Pro": [16, 16],
  "Pixel 10 Pro XL": [16, 16],
  "Pixel 10a": [16, 16]
};
const ANDROID_16_WHITELIST = /* @__PURE__ */ new Set([
  "Google Pixel 9",
  "Google Pixel 9 Pro",
  "Google Pixel 9 Pro XL",
  "Google Pixel 9a",
  "Google Pixel 10",
  "Google Pixel 10 Pro",
  "Google Pixel 10 Pro XL",
  "Google Pixel 10a",
  "Samsung Galaxy S24",
  "Samsung Galaxy S24+",
  "Samsung Galaxy S24 Ultra",
  "Samsung Galaxy S25",
  "Samsung Galaxy S25+",
  "Samsung Galaxy S25 Ultra",
  "Samsung SM-S921",
  "Samsung SM-S926",
  "Samsung SM-S928",
  "Samsung SM-S931",
  "Samsung SM-S936",
  "Samsung SM-S938",
  // 2025-2026 出厂即 Android 16 的机型（否则 range[1]>=16 会被压回 15）
  "Samsung Galaxy S26",
  "Xiaomi 17",
  "Redmi K90",
  "POCO F8",
  "OPPO Find X9",
  "vivo X300",
  "iQOO 15",
  "OnePlus 15",
  "Honor Magic8"
]);
const ONEPLUS_MODEL_VERSIONS = {
  A3000: [9, 10],
  // OnePlus 5
  A5000: [9, 10],
  // OnePlus 5T
  A5010: [9, 10],
  // OnePlus 5T
  A6000: [9, 11],
  // OnePlus 6
  A6010: [9, 11],
  // OnePlus 6T
  AC2001: [10, 12],
  // OnePlus Nord
  AC2003: [10, 12],
  // OnePlus Nord
  IN2017: [11, 13],
  // OnePlus 8T
  IN2019: [11, 13],
  // OnePlus 8T
  LE2123: [12, 14],
  // OnePlus 9 Pro
  MT2111: [13, 15],
  // OnePlus 11
  PHB110: [13, 15],
  // OnePlus 12
  CPH2401: [14, 15],
  // OnePlus 13
  CPH2409: [14, 15],
  // OnePlus 13
  CPH2411: [14, 15],
  // OnePlus 13
  CPH2413: [14, 15],
  // OnePlus 13
  CPH2423: [14, 15],
  // OnePlus 13
  CPH2447: [14, 15],
  // OnePlus 13
  CPH2451: [14, 15],
  // OnePlus 13
  CPH2465: [14, 15],
  // OnePlus 13
  CPH2467: [14, 15],
  // OnePlus 13
  CPH2469: [14, 15],
  // OnePlus 13
  CPH2487: [14, 15],
  // OnePlus 13
  CPH2491: [14, 15],
  // OnePlus 13
  // Ace / Nord 营销名（下方数字正则只覆盖 "OnePlus <n>"，Ace/Nord 会落到品牌区间）
  "Ace 2": [12, 14],
  "Ace 3": [13, 14],
  "Ace 3 Pro": [13, 14],
  "Ace 5": [15, 16],
  "Ace 5 Pro": [15, 16],
  "Nord 4": [14, 15],
  "Nord 5": [14, 15]
};
const VIVO_MODEL_VERSIONS = {
  V17: [9, 11],
  V18: [9, 11],
  V19: [10, 12],
  V20: [10, 12],
  V21: [11, 13],
  V22: [12, 14],
  V23: [13, 15],
  V24: [14, 15],
  Y11: [9, 11],
  Y12: [9, 11],
  Y15: [9, 11],
  Y17: [9, 11],
  Y19: [9, 11],
  Y20: [10, 12],
  Y21: [10, 12],
  Y22: [11, 13],
  Y27: [12, 14],
  Y33: [11, 13],
  Y35: [12, 14],
  Y36: [13, 14],
  Y56: [13, 14],
  Y78: [13, 14],
  Y79: [14, 15],
  Y100: [13, 14],
  Y100a: [13, 14],
  X50: [10, 12],
  X60: [11, 13],
  X70: [12, 14],
  X80: [12, 14],
  X90: [13, 14],
  X100: [14, 15],
  X200: [14, 15],
  S12: [11, 13],
  S15: [12, 14],
  S16: [13, 14],
  S17: [14, 15],
  T1: [11, 13],
  T2: [12, 14],
  T3: [13, 14],
  iQOO: [11, 14],
  // 2023-2025 新机
  "X200 Ultra": [15, 15],
  X300: [15, 16],
  S18: [13, 14],
  S19: [14, 15],
  S20: [14, 15],
  "X Fold3": [13, 14],
  "X Fold5": [14, 15]
};
const REALME_MODEL_VERSIONS = {
  RMX1: [9, 11],
  // 2019 models
  RMX2: [10, 12],
  // 2020 models
  RMX3: [11, 13],
  // 2021-2022 models
  RMP2: [13, 14],
  // 2023+ models
  "14 P": [14, 15],
  // realme 14 Pro
  GT: [12, 14]
  // GT series
};
const MOTOROLA_MODEL_VERSIONS = {
  "moto e32": [11, 13],
  "moto e32s": [11, 13],
  "moto e40": [11, 13],
  "moto g32": [12, 14],
  "moto g42": [12, 14],
  "moto g52": [12, 14],
  "moto g62": [12, 14],
  "moto g72": [12, 14],
  "moto g82": [12, 14],
  "moto g30": [11, 13],
  "moto g40": [11, 13],
  "moto g50": [11, 13],
  "moto g10": [10, 12],
  "moto g20": [10, 12],
  "moto g8": [9, 10],
  "moto g7": [9, 10],
  "moto g6": [9, 9],
  "moto g5": [9, 9],
  "moto e7": [10, 11],
  "moto e7i": [10, 11],
  "moto e7 Plus": [10, 11],
  "moto e6": [9, 10],
  "moto e5": [8, 9],
  "moto g 5G": [11, 13],
  "moto g 5G plus": [10, 12],
  "moto g24": [13, 14],
  "moto g34": [14, 15],
  "moto g44": [14, 15],
  "edge 20": [11, 13],
  "edge 30": [12, 14],
  "edge 40": [13, 14],
  "edge 50": [14, 15],
  one: [10, 12]
};
const OPPO_MODEL_VERSIONS = {
  CPH1: [9, 10],
  // 2018-2019 models
  CPH2: [10, 14],
  // 2020+ models
  PGQ: [13, 14],
  // Find X series
  PHB: [13, 14],
  // Reno series
  RMX1: [9, 11],
  // realme-based
  // Find / Reno 营销名（原表只有硬件代号，营销名机型会整体落到品牌区间 [9,15]）
  "Find X3": [11, 13],
  "Find X5": [12, 14],
  "Find X6": [13, 14],
  "Find X7": [14, 15],
  "Find X8": [14, 15],
  "Find X9": [15, 16],
  "Find N3": [13, 14],
  "Find N5": [14, 15],
  Reno10: [13, 14],
  Reno11: [13, 14],
  Reno12: [14, 15],
  Reno13: [14, 15],
  Reno14: [15, 16]
};
const REDMI_MODEL_VERSIONS = {
  S2: [9, 9],
  S3: [9, 9],
  // Redmi S2/S3 (2018)
  "5": [9, 10],
  "5A": [9, 10],
  "5C": [9, 10],
  "5Plus": [9, 10],
  "5Pro": [9, 10],
  "6": [9, 10],
  "6A": [9, 10],
  "6Pro": [9, 10],
  "7": [9, 11],
  "7A": [9, 11],
  "7Pro": [9, 11],
  "8": [9, 11],
  "8A": [9, 11],
  "8Pro": [9, 11],
  "9A": [9, 11],
  "9C": [9, 11],
  "9AT": [9, 11],
  "10": [10, 12],
  "10C": [11, 13],
  "10T": [10, 12],
  "11": [11, 13],
  "11C": [11, 13],
  "11T": [11, 13],
  "12": [12, 14],
  "12C": [12, 14],
  "12T": [12, 14],
  "13": [13, 14],
  "13C": [13, 14],
  "13T": [13, 14],
  "14": [14, 15],
  "14C": [14, 15],
  "14T": [14, 15],
  "Note 10": [10, 12],
  "Note 11": [11, 13],
  "Note 12": [12, 14],
  "Note 13": [13, 14],
  "Note 7": [9, 11],
  "Note 8": [9, 11],
  "Note 9": [9, 11],
  K20: [9, 11],
  K30: [10, 12],
  K40: [11, 13],
  K50: [12, 14],
  K60: [13, 14],
  K70: [14, 15],
  M2006: [9, 11],
  M2101: [11, 13],
  M2103: [12, 14],
  M2112: [12, 14],
  "2201": [11, 13],
  "2202": [11, 13],
  "2207": [12, 14],
  "2210": [12, 14],
  "2302": [13, 14],
  "2304": [13, 14],
  "2312": [13, 14],
  "Redmi 9": [9, 11],
  "Redmi 10": [10, 12],
  "Redmi 12": [12, 14],
  "Redmi 13": [13, 14],
  // 2023-2026 新机
  K80: [14, 15],
  "K80 Pro": [14, 15],
  K90: [15, 16],
  "Turbo 3": [14, 15],
  "Turbo 4": [15, 16],
  "Turbo 4 Pro": [15, 16],
  "Note 14": [14, 15],
  "Note 15": [15, 16]
};
const INFINIX_MODEL_VERSIONS = {
  X62: [9, 11],
  X63: [9, 11],
  X64: [9, 11],
  X65: [9, 11],
  X66: [10, 12],
  X67: [11, 13],
  X68: [12, 14],
  X69: [13, 14],
  X70: [14, 15],
  Hot: [9, 13],
  Note: [10, 14],
  Zero: [11, 14]
};
const XIAOMI_MODEL_VERSIONS = {
  "10": [10, 12],
  "11": [11, 13],
  "12": [12, 14],
  "13": [13, 14],
  "14": [14, 15],
  "15": [14, 15],
  "MIX 4": [11, 13],
  "MIX Fold": [11, 13],
  "MIX Fold 2": [12, 14],
  "MIX Fold 3": [13, 14],
  "MIX Fold 4": [14, 15],
  M2007: [10, 12],
  M2101: [11, 13],
  M2102: [12, 14],
  M2103: [12, 14],
  M2112: [12, 14],
  M2124: [13, 14],
  "2201": [12, 15],
  "2202": [12, 14],
  "2203": [12, 14],
  "2207": [12, 14],
  "2208": [12, 14],
  "2210": [12, 14],
  "2304": [13, 14],
  "2305": [13, 14],
  "2306": [13, 14],
  "2307": [13, 14],
  "2308": [13, 14],
  "2309": [13, 14],
  "2310": [13, 14],
  "2311": [13, 14],
  "2312": [13, 14],
  "2401": [14, 15],
  "2402": [14, 15],
  "2403": [14, 15],
  "2412": [14, 15],
  "2501": [14, 15],
  // 2025-2026 新旗舰（小米跳过 16 直接命名 17 系列）
  "17": [15, 16],
  "MIX Flip": [14, 15],
  "MIX Flip 2": [15, 16]
};
const POCO_MODEL_VERSIONS = {
  F3: [11, 13],
  F4: [12, 14],
  F5: [13, 14],
  F6: [14, 15],
  X3: [10, 12],
  X4: [11, 13],
  X5: [12, 14],
  X6: [13, 14],
  M3: [10, 12],
  M4: [11, 13],
  M5: [12, 14],
  M6: [13, 14],
  C40: [11, 13],
  C50: [12, 14],
  C55: [13, 14],
  "2201": [11, 13],
  "2202": [11, 13],
  "2207": [12, 14],
  "2210": [12, 14],
  "2304": [13, 14],
  "2310": [13, 14],
  "2312": [13, 14],
  // 2024-2025 新机
  F7: [14, 15],
  "F7 Pro": [14, 15],
  "F8 Pro": [14, 15],
  "F8 Ultra": [15, 16],
  X7: [14, 15],
  "X7 Pro": [14, 15]
};
const SAMSUNG_MODEL_VERSIONS = {
  // Galaxy S 系列
  G93: [9, 9],
  // S7 → 最低9
  G95: [9, 9],
  // S8 → 最低9
  G96: [9, 10],
  // S9
  G97: [9, 12],
  // S10
  G98: [10, 12],
  // S20
  G99: [11, 13],
  // S21
  S90: [12, 14],
  // S22
  S91: [13, 15],
  // S23
  S92: [14, 15],
  // S24
  S93: [15, 16],
  // S25
  // Galaxy Note 系列
  N95: [9, 9],
  // Note 8 → 最低9
  N96: [9, 9],
  // Note 9 → 最低9
  N97: [9, 12],
  // Note 10
  N98: [10, 13],
  // Note 20
  // Galaxy Z 系列
  F90: [9, 12],
  // Z Fold
  F70: [10, 12],
  // Z Flip
  // Galaxy A 系列
  A01: [10, 11],
  A02: [10, 12],
  A03: [11, 13],
  A10: [9, 11],
  A11: [10, 12],
  A12: [10, 13],
  A13: [11, 14],
  A14: [13, 14],
  A15: [14, 15],
  A16: [14, 15],
  A20: [9, 11],
  A21: [10, 12],
  A22: [11, 13],
  A23: [12, 14],
  A24: [13, 14],
  A25: [14, 15],
  A30: [9, 11],
  A31: [10, 12],
  A32: [11, 13],
  A33: [12, 14],
  A34: [13, 14],
  A35: [14, 15],
  A50: [9, 11],
  A51: [10, 12],
  A52: [11, 14],
  A53: [12, 14],
  A54: [13, 14],
  A55: [14, 15],
  A56: [14, 15],
  A60: [9, 10],
  A70: [9, 11],
  A71: [10, 13],
  A72: [11, 13],
  A73: [12, 14],
  A75: [9, 10],
  A80: [9, 11],
  A90: [9, 11],
  // Galaxy M 系列
  M10: [9, 10],
  M11: [10, 11],
  M12: [11, 13],
  M13: [12, 14],
  M14: [13, 14],
  M15: [14, 15],
  M20: [9, 11],
  M21: [10, 12],
  M22: [11, 13],
  M23: [12, 14],
  M24: [13, 14],
  M25: [14, 15],
  M30: [9, 11],
  M31: [10, 12],
  M32: [11, 13],
  M33: [12, 14],
  M34: [13, 14],
  M35: [14, 15],
  M50: [9, 11],
  M51: [10, 12],
  M52: [11, 13],
  M53: [12, 14],
  M54: [13, 14],
  M55: [14, 15],
  // Galaxy F 系列
  F12: [11, 13],
  F13: [12, 14],
  F14: [13, 14],
  F15: [14, 15],
  F22: [11, 13],
  F23: [12, 14],
  F24: [13, 14],
  F25: [14, 15],
  F32: [12, 14],
  F34: [13, 14],
  F35: [14, 15],
  F41: [10, 12],
  F52: [11, 13],
  F54: [13, 14],
  // Galaxy Tab 系列
  X20: [14, 15],
  X30: [13, 14],
  X40: [12, 14],
  X50: [11, 13],
  T22: [11, 13],
  T23: [12, 14],
  T24: [13, 14],
  T25: [14, 15],
  T38: [10, 12],
  T50: [10, 12],
  T55: [11, 13],
  T86: [12, 14],
  T87: [13, 14],
  T73: [11, 13],
  T74: [12, 14],
  T83: [11, 13],
  T84: [12, 14],
  // Galaxy J 系列
  J20: [9, 9],
  J26: [9, 9],
  J30: [9, 9],
  J33: [9, 9],
  J40: [9, 10],
  J50: [9, 10],
  J51: [9, 10],
  J53: [9, 10],
  J60: [9, 10],
  J70: [9, 9],
  J72: [9, 9],
  J73: [9, 9],
  J80: [9, 10]
};
const BRAND_MODEL_VERSIONS = {
  Honor: {
    Magic4: [12, 13],
    Magic5: [13, 14],
    Magic6: [14, 15],
    Magic7: [14, 15],
    Magic8: [15, 16],
    "Magic V3": [14, 15],
    "100": [13, 14],
    "200": [14, 15],
    "300": [14, 15]
  },
  iQOO: {
    "10": [12, 14],
    "11": [13, 15],
    "12": [13, 15],
    "13": [14, 15],
    "15": [15, 16],
    Neo8: [13, 14],
    Neo9: [13, 14],
    Neo10: [14, 15],
    Neo11: [15, 16]
  },
  RedMagic: {
    "9 Pro": [14, 15],
    "10 Pro": [15, 16]
  },
  Meizu: {
    "20": [13, 14],
    "21": [14, 15]
  },
  nubia: {
    Z60: [14, 15],
    Z70: [15, 16]
  }
};
function getAndroidVersionRange(deviceName) {
  const brand = getDeviceBrand(deviceName);
  let range;
  if (brand === "Samsung") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    const match = deviceName.match(/SM-([A-Z])(\d{2})/i);
    if (match) {
      const prefix = match[1].toUpperCase() + match[2];
      const modelRange = SAMSUNG_MODEL_VERSIONS[prefix];
      if (modelRange) range = modelRange;
    }
    if (deviceName.includes("Galaxy S26")) range = [15, 16];
    else if (deviceName.includes("Galaxy S25")) range = [15, 16];
    else if (deviceName.includes("Galaxy S24")) range = [14, 16];
    else if (deviceName.includes("Galaxy S23")) range = [13, 15];
    else if (deviceName.includes("Galaxy S22")) range = [12, 14];
    else if (deviceName.includes("Galaxy S21")) range = [11, 13];
    else if (deviceName.includes("Galaxy S20")) range = [10, 12];
    else if (deviceName.includes("Galaxy A5"))
      range = [13, 15];
    else if (deviceName.includes("Galaxy Z Fold7") || deviceName.includes("Galaxy Z Flip7"))
      range = [15, 16];
    else if (deviceName.includes("Galaxy Z Fold6") || deviceName.includes("Galaxy Z Flip6"))
      range = [14, 15];
    else if (deviceName.includes("Galaxy Z Fold5") || deviceName.includes("Galaxy Z Flip5"))
      range = [14, 15];
    else if (deviceName.includes("Galaxy Z Fold4") || deviceName.includes("Galaxy Z Flip4"))
      range = [12, 14];
    else if (deviceName.includes("Galaxy Z Fold3") || deviceName.includes("Galaxy Z Flip3"))
      range = [11, 13];
    else if (deviceName.includes("Galaxy Z Fold2")) range = [10, 12];
    else if (deviceName.includes("Galaxy Z Fold")) range = [9, 11];
    else if (deviceName.includes("Galaxy Z Flip")) range = [10, 12];
    else if (deviceName.includes("Galaxy Note20")) range = [10, 13];
    else if (deviceName.includes("Galaxy Note10")) range = [9, 12];
    else if (deviceName.includes("Galaxy Note9")) range = [9, 9];
    else if (deviceName.includes("Galaxy Note8")) range = [9, 9];
  } else if (brand === "Google") {
    range = BRAND_VERSIONS[brand] ?? [9, 16];
    for (const [model, modelRange] of Object.entries(PIXEL_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange;
        break;
      }
    }
  } else if (brand === "OnePlus" || brand === "ONEPLUS") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, ONEPLUS_MODEL_VERSIONS) ?? range;
    const m = deviceName.match(/OnePlus\s*(\d+T?)/i);
    if (m) {
      const n = m[1].replace("T", "");
      if (n === "6") range = [9, 11];
      else if (n === "7") range = [9, 12];
      else if (n === "8") range = [10, 13];
      else if (n === "9") range = [11, 14];
      else if (n === "10") range = [12, 15];
      else if (n === "11") range = [12, 15];
      else if (n === "12") range = [13, 15];
      else if (n === "13") range = [13, 15];
      else if (n === "15") range = [15, 16];
    }
  } else if (brand === "vivo") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, VIVO_MODEL_VERSIONS) ?? range;
  } else if (brand === "realme") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, REALME_MODEL_VERSIONS) ?? range;
  } else if (brand === "Motorola") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, MOTOROLA_MODEL_VERSIONS) ?? range;
  } else if (brand === "OPPO") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, OPPO_MODEL_VERSIONS) ?? range;
  } else if (brand === "Redmi") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, REDMI_MODEL_VERSIONS) ?? range;
  } else if (brand === "Infinix") {
    range = BRAND_VERSIONS[brand] ?? [9, 14];
    range = matchModelRange(deviceName, INFINIX_MODEL_VERSIONS) ?? range;
  } else if (brand === "Xiaomi" || brand === "Mi") {
    range = BRAND_VERSIONS[brand] ?? [9, 15];
    range = matchModelRange(deviceName, XIAOMI_MODEL_VERSIONS) ?? range;
  } else if (brand === "POCO") {
    range = BRAND_VERSIONS[brand] ?? [10, 15];
    range = matchModelRange(deviceName, POCO_MODEL_VERSIONS) ?? range;
  } else {
    range = BRAND_VERSIONS[brand] ?? [10, 13];
  }
  const perBrand = BRAND_MODEL_VERSIONS[brand];
  if (perBrand) range = matchModelRange(deviceName, perBrand) ?? range;
  const isWhiteListed = Array.from(ANDROID_16_WHITELIST).some((w) => deviceName.includes(w));
  if (isWhiteListed) return [range[0], 16];
  if (range[1] >= 16) return [range[0], 15];
  return range;
}
function isAndroidVersionSupported(deviceName, version) {
  const [min, max] = getAndroidVersionRange(deviceName);
  return version >= min && version <= max;
}
function majorOf(platformVersion) {
  return String(platformVersion ?? "").split(".")[0].trim();
}
function extractAndroidModelFromUA(ua) {
  const paren = ua.match(/\(([^)]*)\)/);
  if (!paren) return "";
  const segments = paren[1].split(";").map((segment) => segment.replace(/\s*build\/.*$/i, "").trim()).filter(Boolean);
  return segments.find(
    (segment) => !/^linux$/i.test(segment) && !/^android\b/i.test(segment) && !/^wv$/i.test(segment) && !/^[a-z]{1,2}$/i.test(segment) && !/^[a-z]{2}(?:[-_][a-z0-9]{2,4})?$/i.test(segment)
  ) || "";
}
function parseMobileUA(ua) {
  if (!ua) return null;
  const iosMatch = ua.match(/(?:iPhone|iPad)[^;)]*?OS (\d+)[_.](\d+)/);
  if (iosMatch) return { os: "iOS", majorVersion: iosMatch[1], model: "" };
  const androidMatch = ua.match(/Android\s+(\d+(?:\.\d+)*)/i);
  if (androidMatch) {
    return {
      os: "Android",
      majorVersion: androidMatch[1].split(".")[0],
      model: extractAndroidModelFromUA(ua)
    };
  }
  return null;
}
function isMobileVersionSupported(deviceName, os, platformVersion) {
  const major = majorOf(platformVersion);
  if (!major || major.toUpperCase() === "ALL") return true;
  if (os === "iOS") {
    const supported = IOS_VERSION_MAP[deviceName];
    if (!supported) return false;
    return supported.some((v) => v.replace("iOS ", "").split(".")[0] === major);
  }
  if (os === "Android") {
    const n = Number.parseInt(major, 10);
    if (!Number.isInteger(n)) return true;
    return isAndroidVersionSupported(deviceName, n);
  }
  return true;
}
function filterCompatibleMobileDevices(devices, os, platformVersion) {
  const major = majorOf(platformVersion);
  if (!major || major.toUpperCase() === "ALL") return devices;
  if (os !== "Android" && os !== "iOS") return devices;
  const compatible = devices.filter((d) => isMobileVersionSupported(d.name, os, platformVersion));
  return compatible.length > 0 ? compatible : devices;
}
function resolveMobileVersionForDevice(deviceName, os, requestedMajor) {
  const major = majorOf(requestedMajor);
  const n = Number.parseInt(major, 10);
  if (isMobileVersionSupported(deviceName, os, major)) return major;
  if (os === "Android") {
    const [min, max] = getAndroidVersionRange(deviceName);
    if (!Number.isInteger(n)) return String(max);
    return String(Math.min(Math.max(n, min), max));
  }
  if (os === "iOS") {
    const supported = (IOS_VERSION_MAP[deviceName] || []).map((v) => Number.parseInt(v.replace("iOS ", "").split(".")[0], 10)).filter((v) => Number.isInteger(v));
    if (supported.length === 0) return major;
    if (!Number.isInteger(n)) return String(supported[supported.length - 1]);
    return String(
      supported.reduce((best, v) => Math.abs(v - n) < Math.abs(best - n) ? v : best, supported[0])
    );
  }
  return major;
}
const timezones = [
  "Africa/Abidjan",
  "Africa/Accra",
  "Africa/Addis_Ababa",
  "Africa/Algiers",
  "Africa/Asmara",
  "Africa/Bamako",
  "Africa/Bangui",
  "Africa/Banjul",
  "Africa/Bissau",
  "Africa/Blantyre",
  "Africa/Brazzaville",
  "Africa/Bujumbura",
  "Africa/Cairo",
  "Africa/Casablanca",
  "Africa/Ceuta",
  "Africa/Conakry",
  "Africa/Dakar",
  "Africa/Dar_es_Salaam",
  "Africa/Djibouti",
  "Africa/Douala",
  "Africa/El_Aaiun",
  "Africa/Freetown",
  "Africa/Gaborone",
  "Africa/Harare",
  "Africa/Johannesburg",
  "Africa/Juba",
  "Africa/Kampala",
  "Africa/Khartoum",
  "Africa/Kigali",
  "Africa/Kinshasa",
  "Africa/Lagos",
  "Africa/Libreville",
  "Africa/Lome",
  "Africa/Luanda",
  "Africa/Lubumbashi",
  "Africa/Lusaka",
  "Africa/Malabo",
  "Africa/Maputo",
  "Africa/Maseru",
  "Africa/Mbabane",
  "Africa/Mogadishu",
  "Africa/Monrovia",
  "Africa/Nairobi",
  "Africa/Ndjamena",
  "Africa/Niamey",
  "Africa/Nouakchott",
  "Africa/Ouagadougou",
  "Africa/Porto-Novo",
  "Africa/Sao_Tome",
  "Africa/Tripoli",
  "Africa/Tunis",
  "Africa/Windhoek",
  "America/Adak",
  "America/Anchorage",
  "America/Anguilla",
  "America/Antigua",
  "America/Araguaina",
  "America/Argentina/Buenos_Aires",
  "America/Argentina/Catamarca",
  "America/Argentina/Cordoba",
  "America/Argentina/Jujuy",
  "America/Argentina/La_Rioja",
  "America/Argentina/Mendoza",
  "America/Argentina/Rio_Gallegos",
  "America/Argentina/Salta",
  "America/Argentina/San_Juan",
  "America/Argentina/San_Luis",
  "America/Argentina/Tucuman",
  "America/Argentina/Ushuaia",
  "America/Aruba",
  "America/Asuncion",
  "America/Atikokan",
  "America/Bahia",
  "America/Bahia_Banderas",
  "America/Barbados",
  "America/Belem",
  "America/Belize",
  "America/Blanc-Sablon",
  "America/Boa_Vista",
  "America/Bogota",
  "America/Boise",
  "America/Cambridge_Bay",
  "America/Campo_Grande",
  "America/Cancun",
  "America/Caracas",
  "America/Cayenne",
  "America/Cayman",
  "America/Chicago",
  "America/Chihuahua",
  "America/Ciudad_Juarez",
  "America/Costa_Rica",
  "America/Creston",
  "America/Cuiaba",
  "America/Curacao",
  "America/Danmarkshavn",
  "America/Dawson",
  "America/Dawson_Creek",
  "America/Denver",
  "America/Detroit",
  "America/Dominica",
  "America/Edmonton",
  "America/Eirunepe",
  "America/El_Salvador",
  "America/Fort_Nelson",
  "America/Fortaleza",
  "America/Glace_Bay",
  "America/Goose_Bay",
  "America/Grand_Turk",
  "America/Grenada",
  "America/Guadeloupe",
  "America/Guatemala",
  "America/Guayaquil",
  "America/Guyana",
  "America/Halifax",
  "America/Havana",
  "America/Hermosillo",
  "America/Indiana/Indianapolis",
  "America/Indiana/Knox",
  "America/Indiana/Marengo",
  "America/Indiana/Petersburg",
  "America/Indiana/Tell_City",
  "America/Indiana/Vevay",
  "America/Indiana/Vincennes",
  "America/Indiana/Winamac",
  "America/Inuvik",
  "America/Iqaluit",
  "America/Jamaica",
  "America/Juneau",
  "America/Kentucky/Louisville",
  "America/Kentucky/Monticello",
  "America/Kralendijk",
  "America/La_Paz",
  "America/Lima",
  "America/Los_Angeles",
  "America/Lower_Princes",
  "America/Maceio",
  "America/Managua",
  "America/Manaus",
  "America/Marigot",
  "America/Martinique",
  "America/Matamoros",
  "America/Mazatlan",
  "America/Menominee",
  "America/Merida",
  "America/Metlakatla",
  "America/Mexico_City",
  "America/Miquelon",
  "America/Moncton",
  "America/Monterrey",
  "America/Montevideo",
  "America/Montserrat",
  "America/Nassau",
  "America/New_York",
  "America/Nome",
  "America/Noronha",
  "America/North_Dakota/Beulah",
  "America/North_Dakota/Center",
  "America/North_Dakota/New_Salem",
  "America/Nuuk",
  "America/Ojinaga",
  "America/Panama",
  "America/Paramaribo",
  "America/Phoenix",
  "America/Port-au-Prince",
  "America/Port_of_Spain",
  "America/Porto_Velho",
  "America/Puerto_Rico",
  "America/Punta_Arenas",
  "America/Rainy_River",
  "America/Rankin_Inlet",
  "America/Recife",
  "America/Regina",
  "America/Resolute",
  "America/Rio_Branco",
  "America/Santarem",
  "America/Santiago",
  "America/Santo_Domingo",
  "America/Sao_Paulo",
  "America/Scoresbysund",
  "America/Sitka",
  "America/St_Barthelemy",
  "America/St_Johns",
  "America/St_Kitts",
  "America/St_Lucia",
  "America/St_Thomas",
  "America/St_Vincent",
  "America/Swift_Current",
  "America/Tegucigalpa",
  "America/Thule",
  "America/Tijuana",
  "America/Toronto",
  "America/Tortola",
  "America/Vancouver",
  "America/Whitehorse",
  "America/Winnipeg",
  "America/Yakutat",
  "America/Yellowknife",
  "Antarctica/Casey",
  "Antarctica/Davis",
  "Antarctica/DumontDUrville",
  "Antarctica/Macquarie",
  "Antarctica/Mawson",
  "Antarctica/McMurdo",
  "Antarctica/Palmer",
  "Antarctica/Rothera",
  "Antarctica/Syowa",
  "Antarctica/Troll",
  "Antarctica/Vostok",
  "Arctic/Longyearbyen",
  "Asia/Aden",
  "Asia/Almaty",
  "Asia/Amman",
  "Asia/Anadyr",
  "Asia/Aqtau",
  "Asia/Aqtobe",
  "Asia/Ashgabat",
  "Asia/Atyrau",
  "Asia/Baghdad",
  "Asia/Bahrain",
  "Asia/Baku",
  "Asia/Bangkok",
  "Asia/Barnaul",
  "Asia/Beirut",
  "Asia/Bishkek",
  "Asia/Brunei",
  "Asia/Chita",
  "Asia/Choibalsan",
  "Asia/Colombo",
  "Asia/Damascus",
  "Asia/Dhaka",
  "Asia/Dili",
  "Asia/Dubai",
  "Asia/Dushanbe",
  "Asia/Famagusta",
  "Asia/Gaza",
  "Asia/Hebron",
  "Asia/Ho_Chi_Minh",
  "Asia/Hong_Kong",
  "Asia/Hovd",
  "Asia/Irkutsk",
  "Asia/Jakarta",
  "Asia/Jayapura",
  "Asia/Jerusalem",
  "Asia/Kabul",
  "Asia/Kamchatka",
  "Asia/Karachi",
  "Asia/Kathmandu",
  "Asia/Khandyga",
  "Asia/Kolkata",
  "Asia/Krasnoyarsk",
  "Asia/Kuala_Lumpur",
  "Asia/Kuching",
  "Asia/Kuwait",
  "Asia/Macau",
  "Asia/Magadan",
  "Asia/Makassar",
  "Asia/Manila",
  "Asia/Muscat",
  "Asia/Nicosia",
  "Asia/Novokuznetsk",
  "Asia/Novosibirsk",
  "Asia/Omsk",
  "Asia/Oral",
  "Asia/Phnom_Penh",
  "Asia/Pontianak",
  "Asia/Pyongyang",
  "Asia/Qatar",
  "Asia/Qostanay",
  "Asia/Qyzylorda",
  "Asia/Riyadh",
  "Asia/Sakhalin",
  "Asia/Samarkand",
  "Asia/Seoul",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Asia/Srednekolymsk",
  "Asia/Taipei",
  "Asia/Tashkent",
  "Asia/Tbilisi",
  "Asia/Tehran",
  "Asia/Thimphu",
  "Asia/Tokyo",
  "Asia/Tomsk",
  "Asia/Ulaanbaatar",
  "Asia/Urumqi",
  "Asia/Ust-Nera",
  "Asia/Vientiane",
  "Asia/Vladivostok",
  "Asia/Yakutsk",
  "Asia/Yangon",
  "Asia/Yekaterinburg",
  "Asia/Yerevan",
  "Atlantic/Azores",
  "Atlantic/Bermuda",
  "Atlantic/Canary",
  "Atlantic/Cape_Verde",
  "Atlantic/Faroe",
  "Atlantic/Madeira",
  "Atlantic/Reykjavik",
  "Atlantic/South_Georgia",
  "Atlantic/St_Helena",
  "Atlantic/Stanley",
  "Australia/Adelaide",
  "Australia/Brisbane",
  "Australia/Broken_Hill",
  "Australia/Darwin",
  "Australia/Eucla",
  "Australia/Hobart",
  "Australia/Lindeman",
  "Australia/Lord_Howe",
  "Australia/Melbourne",
  "Australia/Perth",
  "Australia/Sydney",
  "Europe/Amsterdam",
  "Europe/Andorra",
  "Europe/Astrakhan",
  "Europe/Athens",
  "Europe/Belgrade",
  "Europe/Berlin",
  "Europe/Bratislava",
  "Europe/Brussels",
  "Europe/Bucharest",
  "Europe/Budapest",
  "Europe/Busingen",
  "Europe/Chisinau",
  "Europe/Copenhagen",
  "Europe/Dublin",
  "Europe/Gibraltar",
  "Europe/Guernsey",
  "Europe/Helsinki",
  "Europe/Isle_of_Man",
  "Europe/Istanbul",
  "Europe/Jersey",
  "Europe/Kaliningrad",
  "Europe/Kiev",
  "Europe/Kirov",
  "Europe/Kyiv",
  "Europe/Lisbon",
  "Europe/Ljubljana",
  "Europe/London",
  "Europe/Luxembourg",
  "Europe/Madrid",
  "Europe/Malta",
  "Europe/Mariehamn",
  "Europe/Minsk",
  "Europe/Monaco",
  "Europe/Moscow",
  "Europe/Oslo",
  "Europe/Paris",
  "Europe/Podgorica",
  "Europe/Prague",
  "Europe/Riga",
  "Europe/Rome",
  "Europe/Samara",
  "Europe/San_Marino",
  "Europe/Sarajevo",
  "Europe/Saratov",
  "Europe/Simferopol",
  "Europe/Skopje",
  "Europe/Sofia",
  "Europe/Stockholm",
  "Europe/Tallinn",
  "Europe/Tirane",
  "Europe/Ulyanovsk",
  "Europe/Vaduz",
  "Europe/Vatican",
  "Europe/Vienna",
  "Europe/Vilnius",
  "Europe/Volgograd",
  "Europe/Warsaw",
  "Europe/Zagreb",
  "Europe/Zaporozhye",
  "Europe/Zurich",
  "Indian/Antanan",
  "Indian/Chagos",
  "Indian/Christmas",
  "Indian/Cocos",
  "Indian/Kerguelen",
  "Indian/Mahe",
  "Indian/Maldives",
  "Indian/Mauritius",
  "Indian/Mayotte",
  "Indian/Reunion",
  "Pacific/Apia",
  "Pacific/Auckland",
  "Pacific/Bougainville",
  "Pacific/Chatham",
  "Pacific/Chuuk",
  "Pacific/Easter",
  "Pacific/Efate",
  "Pacific/Fakaofo",
  "Pacific/Fiji",
  "Pacific/Funafuti",
  "Pacific/Galapagos",
  "Pacific/Gambier",
  "Pacific/Guadalcanal",
  "Pacific/Guam",
  "Pacific/Honolulu",
  "Pacific/Kanton",
  "Pacific/Kiritimati",
  "Pacific/Kosrae",
  "Pacific/Kwajalein",
  "Pacific/Majuro",
  "Pacific/Marquesas",
  "Pacific/Midway",
  "Pacific/Nauru",
  "Pacific/Niue",
  "Pacific/Norfolk",
  "Pacific/Noumea",
  "Pacific/Pago_Pago",
  "Pacific/Palau",
  "Pacific/Pitcairn",
  "Pacific/Pohnpei",
  "Pacific/Port_Moresby",
  "Pacific/Rarotonga",
  "Pacific/Saipan",
  "Pacific/Tahiti",
  "Pacific/Tarawa",
  "Pacific/Tongatapu",
  "Pacific/Wake",
  "Pacific/Wallis"
];
const languages = [
  { value: "sq-AL", value1: "sq", macable: false, label: "阿尔巴尼亚语 - shqip" },
  { value: "ak", value1: "ak", macable: false, label: "阿肯语 - Akan" },
  { value: "ar", value1: "ar", macable: true, label: "阿拉伯语 - العربية" },
  { value: "an", value1: "an", macable: false, label: "阿拉贡语 - aragonés" },
  { value: "am", value1: "am", macable: true, label: "阿姆哈拉语 - አማርኛ" },
  { value: "as", value1: "as", macable: false, label: "阿萨姆语 - অসমীয়া" },
  { value: "az-Cyrl-AZ", value1: "az", macable: true, label: "阿塞拜疆语 - azərbaycan" },
  { value: "ast", value1: "ast", macable: true, label: "阿斯图里亚斯语 - asturianu" },
  { value: "ee", value1: "ee", macable: false, label: "埃维语 - Eʋegbe" },
  { value: "ay", value1: "ay", macable: false, label: "艾马拉语 - Aymar" },
  { value: "ga", value1: "ga", macable: true, label: "爱尔兰语 - Gaeilge" },
  { value: "et-EE", value1: "et", macable: true, label: "爱沙尼亚语 - eesti" },
  { value: "oc", value1: "oc", macable: true, label: "奥克语 - occitan" },
  { value: "or", value1: "or", macable: true, label: "奥里亚语 - ଓଡ଼ିଆ" },
  { value: "om", value1: "om", macable: true, label: "奥罗莫语 - Oromoo" },
  { value: "eu", value1: "eu", macable: true, label: "巴斯克语 - euskara" },
  { value: "be-BY", value1: "be", macable: true, label: "白俄罗斯语 - беларуская" },
  { value: "bm", value1: "bm", macable: false, label: "班巴拉语 - bamanakan" },
  { value: "bg-BG", value1: "bg", macable: true, label: "保加利亚语 - български" },
  { value: "nso", value1: "nso", macable: false, label: "北索托语 - Northern Sotho" },
  { value: "is-IS", value1: "is", macable: true, label: "冰岛语 - íslenska" },
  { value: "pl-PL", value1: "pl", macable: true, label: "波兰语 - polski" },
  { value: "bs", value1: "bs", macable: true, label: "波斯尼亚语 - bosanski" },
  { value: "fa", value1: "fa", macable: true, label: "波斯语 - فارسی" },
  { value: "bho", value1: "bho", macable: false, label: "博杰普尔语 - भोजपुरी" },
  { value: "br", value1: "br", macable: true, label: "布列塔尼语 - brezhoneg" },
  { value: "tn", value1: "tn", macable: true, label: "茨瓦纳语 - Tswana" },
  { value: "ts", value1: "ts", macable: false, label: "聪加语 - Xitsonga" },
  { value: "tt", value1: "tt", macable: true, label: "鞑靼语 - татар" },
  { value: "da-DK", value1: "da", macable: true, label: "丹麦语 - dansk" },
  { value: "de", value1: "de", macable: true, label: "德语 - Deutsch" },
  {
    value: "de-AT",
    value1: "de-AT",
    macable: true,
    label: "德语（奥地利） - Deutsch (Österreich)"
  },
  { value: "de-DE", value1: "de-DE", macable: true, label: "德语（德国） - Deutsch (Deutschland)" },
  {
    value: "de-LI",
    value1: "de-LI",
    macable: true,
    label: "德语（列支敦士登） - Deutsch (Liechtenstein)"
  },
  { value: "de-CH", value1: "de-CH", macable: true, label: "德语（瑞士） - Deutsch (Schweiz)" },
  { value: "dv", value1: "dv", macable: false, label: "迪维希语 - ދިވެހި" },
  { value: "doi", value1: "doi", macable: false, label: "多格拉语 - डोगरी" },
  { value: "ru", value1: "ru", macable: true, label: "俄语 - русский" },
  { value: "fo", value1: "fo", macable: true, label: "法罗语 - føroyskt" },
  { value: "fr", value1: "fr", macable: true, label: "法语 - français" },
  { value: "fr-FR", value1: "fr-FR", macable: true, label: "法语（法国） - français (France)" },
  { value: "fr-CA", value1: "fr-CA", macable: true, label: "法语（加拿大） - français (Canada)" },
  { value: "fr-CH", value1: "fr-CH", macable: true, label: "法语（瑞士） - français (Suisse)" },
  { value: "sa", value1: "sa", macable: false, label: "梵语 - संस्कृत भाषा" },
  { value: "fil-PH", value1: "fil", macable: true, label: "菲律宾语 - Filipino" },
  { value: "fi-FI", value1: "fi", macable: true, label: "芬兰语 - suomi" },
  { value: "km", value1: "km", macable: true, label: "高棉语 - ខ្មែរ" },
  { value: "ka-GE", value1: "ka", macable: true, label: "格鲁吉亚语 - ქართული" },
  { value: "gu", value1: "gu", macable: true, label: "古吉拉特语 - ગુજરાતી" },
  { value: "gn", value1: "gn", macable: true, label: "瓜拉尼语 - Guarani" },
  { value: "ia", value1: "ia", macable: false, label: "国际语 - interlingua" },
  { value: "kk", value1: "kk", macable: true, label: "哈萨克语 - қазақ тілі" },
  { value: "ht", value1: "ht", macable: true, label: "海地克里奥尔语 - créole haïtien" },
  { value: "ko", value1: "ko", macable: true, label: "韩语 - 한국어" },
  { value: "ha", value1: "ha", macable: true, label: "豪萨语 - Hausa" },
  { value: "nl-NL", value1: "nl", macable: true, label: "荷兰语 - Nederlands" },
  { value: "gl", value1: "gl", macable: true, label: "加利西亚语 - galego" },
  { value: "ca", value1: "ca", macable: true, label: "加泰罗尼亚语 - català" },
  { value: "cs-CZ", value1: "cs", macable: true, label: "捷克语 - čeština" },
  { value: "kn", value1: "kn", macable: true, label: "卡纳达语 - ಕನ್ನಡ" },
  { value: "ky", value1: "ky", macable: true, label: "柯尔克孜语 - кыргызча" },
  { value: "xh", value1: "xh", macable: true, label: "科萨语 - IsiXhosa" },
  { value: "co", value1: "co", macable: true, label: "科西嘉语 - Corsican" },
  { value: "hr-HR", value1: "hr", macable: true, label: "克罗地亚语 - hrvatski" },
  { value: "qu", value1: "qu", macable: true, label: "克丘亚语 - Runasimi" },
  { value: "kok", value1: "kok", macable: false, label: "孔卡尼语 - कोंकणी" },
  { value: "ku", value1: "ku", macable: true, label: "库尔德语 - Kurdî" },
  { value: "la", value1: "la", macable: true, label: "拉丁语 - Latin" },
  { value: "lv-LV", value1: "lv", macable: true, label: "拉脱维亚语 - latviešu" },
  { value: "lo-LA", value1: "lo", macable: true, label: "老挝语 - ລາວ" },
  { value: "lt-LT", value1: "lt", macable: true, label: "立陶宛语 - lietuvių" },
  { value: "ln", value1: "ln", macable: true, label: "林加拉语 - lingála" },
  { value: "lg", value1: "lg", macable: false, label: "卢干达语 - Luganda" },
  { value: "lb", value1: "lb", macable: true, label: "卢森堡语 - Lëtzebuergesch" },
  { value: "rw-RW", value1: "rw", macable: true, label: "卢旺达语 - Kinyarwanda" },
  { value: "ro-RO", value1: "ro", macable: true, label: "罗马尼亚语 - română" },
  {
    value: "mo",
    value1: "mo",
    macable: true,
    label: "罗马尼亚语（摩尔多瓦） - română (Republica Moldova)"
  },
  { value: "rm", value1: "rm", macable: true, label: "罗曼什语 - rumantsch" },
  { value: "mt-MT", value1: "mt", macable: true, label: "马耳他语 - Malti" },
  { value: "mr", value1: "mr", macable: true, label: "马拉地语 - मराठी" },
  { value: "mg", value1: "mg", macable: true, label: "马拉加斯语 - Malagasy" },
  { value: "ml", value1: "ml", macable: true, label: "马拉雅拉姆语 - മലയാളം" },
  { value: "ms", value1: "ms", macable: true, label: "马来语 - Melayu" },
  { value: "mk-MK", value1: "mk", macable: true, label: "马其顿语 - македонски" },
  { value: "mai", value1: "mai", macable: false, label: "迈蒂利语 - मैथिली" },
  {
    value: "mni-Mtei",
    value1: "mni",
    macable: false,
    label: "曼尼普尔语（曼尼普尔文） - mni (Mtei)"
  },
  { value: "mi", value1: "mi", macable: true, label: "毛利语 - Māori" },
  { value: "mn", value1: "mn", macable: true, label: "蒙古语 - монгол" },
  { value: "bn-BD", value1: "bn", macable: true, label: "孟加拉语 - বাংলা" },
  { value: "lus", value1: "lus", macable: true, label: "米佐语 - Mizo tawng" },
  { value: "my", value1: "my", macable: true, label: "缅甸语 - မြန်မာ" },
  { value: "hmn", value1: "hmn", macable: true, label: "苗语 - Hmong" },
  { value: "af", value1: "af", macable: true, label: "南非荷兰语 - Afrikaans" },
  { value: "st", value1: "st", macable: true, label: "南索托语 - Southern Sotho" },
  { value: "ne-NP", value1: "ne", macable: true, label: "尼泊尔语 - नेपाली" },
  { value: "nn", value1: "nn", macable: true, label: "挪威尼诺斯克语 - norsk nynorsk" },
  { value: "no", value1: "no", macable: true, label: "挪威语 - norsk" },
  { value: "pa", value1: "pa", macable: true, label: "旁遮普语 - ਪੰਜਾਬੀ" },
  { value: "pt", value1: "pt", macable: true, label: "葡萄牙语 - português" },
  {
    value: "pt-BR",
    value1: "pt-BR",
    macable: true,
    label: "葡萄牙语（巴西） - português (Brasil)"
  },
  { value: "ps", value1: "ps", macable: true, label: "普什图语 - پښتو" },
  { value: "ny", value1: "ny", macable: true, label: "齐切瓦语 - Nyanja" },
  { value: "tw", value1: "tw", macable: true, label: "契维语 - Twi" },
  { value: "chr", value1: "chr", macable: true, label: "切罗基语 - ᏣᎳᎩ" },
  { value: "ja-JP", value1: "ja", macable: true, label: "日语 - 日本語" },
  { value: "sv-SE", value1: "sv", macable: true, label: "瑞典语 - svenska" },
  { value: "sm", value1: "sm", macable: true, label: "萨摩亚语 - Samoan" },
  { value: "sh", value1: "sh", macable: true, label: "塞尔维亚-克罗地亚语 - srpskohrvatski" },
  { value: "sr-Latn-RS", value1: "sr", macable: true, label: "塞尔维亚语 - српски" },
  { value: "si", value1: "si", macable: true, label: "僧伽罗语 - සිංහල" },
  { value: "sn", value1: "sn", macable: true, label: "绍纳语 - chiShona" },
  { value: "eo", value1: "eo", macable: false, label: "世界语 - Esperanto" },
  { value: "nb", value1: "nb", macable: true, label: "书面挪威语 - norsk bokmål" },
  { value: "sk-SK", value1: "sk", macable: true, label: "斯洛伐克语 - slovenčina" },
  { value: "sl-SI", value1: "sl", macable: true, label: "斯洛文尼亚语 - slovenščina" },
  { value: "sw", value1: "sw", macable: true, label: "斯瓦希里语 - Kiswahili" },
  { value: "gd", value1: "gd", macable: true, label: "苏格兰盖尔语 - Gàidhlig" },
  { value: "ceb", value1: "ceb", macable: true, label: "宿务语 - Cebuano" },
  { value: "so", value1: "so", macable: true, label: "索马里语 - Soomaali" },
  { value: "tg", value1: "tg", macable: true, label: "塔吉克语 - тоҷикӣ" },
  { value: "te", value1: "te", macable: true, label: "泰卢固语 - తెలుగు" },
  { value: "ta", value1: "ta", macable: true, label: "泰米尔语 - தமிழ்" },
  { value: "th", value1: "th", macable: true, label: "泰语 - ไทย" },
  { value: "to", value1: "to", macable: true, label: "汤加语 - lea fakatonga" },
  { value: "ti", value1: "ti", macable: true, label: "提格利尼亚语 - ትግርኛ" },
  { value: "tr-TR", value1: "tr", macable: true, label: "土耳其语 - Türkçe" },
  { value: "tk", value1: "tk", macable: true, label: "土库曼语 - türkmen dili" },
  { value: "wa", value1: "wa", macable: true, label: "瓦隆语 - wa" },
  { value: "cy", value1: "cy", macable: true, label: "威尔士语 - Cymraeg" },
  { value: "ug", value1: "ug", macable: true, label: "维吾尔语 - ئۇيغۇرچە" },
  { value: "wo", value1: "wo", macable: true, label: "沃洛夫语 - Wolof" },
  { value: "ur", value1: "ur", macable: true, label: "乌尔都语 - اردو" },
  { value: "uk-UA", value1: "uk", macable: true, label: "乌克兰语 - українська" },
  { value: "uz", value1: "uz", macable: true, label: "乌兹别克语 - o‘zbek" },
  { value: "es", value1: "es", macable: true, label: "西班牙语 - español" },
  {
    value: "es-AR",
    value1: "es-AR",
    macable: true,
    label: "西班牙语（阿根廷） - español (Argentina)"
  },
  {
    value: "es-CO",
    value1: "es-CO",
    macable: true,
    label: "西班牙语（哥伦比亚） - español (Colombia)"
  },
  {
    value: "es-CR",
    value1: "es-CR",
    macable: true,
    label: "西班牙语（哥斯达黎加） - español (Costa Rica)"
  },
  {
    value: "es-HN",
    value1: "es-HN",
    macable: true,
    label: "西班牙语（洪都拉斯） - español (Honduras)"
  },
  {
    value: "es-419",
    value1: "es-419",
    macable: true,
    label: "西班牙语（拉丁美洲） - español (Latinoamérica)"
  },
  {
    value: "es-US",
    value1: "es-US",
    macable: true,
    label: "西班牙语（美国） - español (Estados Unidos)"
  },
  { value: "es-PE", value1: "es-PE", macable: true, label: "西班牙语（秘鲁） - español (Perú)" },
  {
    value: "es-MX",
    value1: "es-MX",
    macable: true,
    label: "西班牙语（墨西哥） - español (México)"
  },
  {
    value: "es-VE",
    value1: "es-VE",
    macable: true,
    label: "西班牙语（委内瑞拉） - español (Venezuela)"
  },
  {
    value: "es-UY",
    value1: "es-UY",
    macable: true,
    label: "西班牙语（乌拉圭） - español (Uruguay)"
  },
  { value: "es-CL", value1: "es-CL", macable: true, label: "西班牙语（智利） - español (Chile)" },
  { value: "fy", value1: "fy", macable: true, label: "西弗里西亚语 - Frysk" },
  { value: "he", value1: "he", macable: true, label: "希伯来语 - עברית" },
  { value: "el-GR", value1: "el", macable: true, label: "希腊语 - Ελληνικά" },
  { value: "haw", value1: "haw", macable: true, label: "夏威夷语 - ʻŌlelo Hawaiʻi" },
  { value: "sd", value1: "sd", macable: true, label: "信德语 - سنڌي" },
  { value: "hu-HU", value1: "hu", macable: true, label: "匈牙利语 - magyar" },
  { value: "su", value1: "su", macable: true, label: "巽他语 - Basa Sunda" },
  { value: "hy-AM", value1: "hy", macable: true, label: "亚美尼亚语 - հայերեն" },
  { value: "ig", value1: "ig", macable: true, label: "伊博语 - Igbo" },
  { value: "ilo", value1: "ilo", macable: false, label: "伊洛卡诺语 - Ilokano" },
  { value: "it", value1: "it", macable: true, label: "意大利语 - italiano" },
  {
    value: "it-CH",
    value1: "it-CH",
    macable: true,
    label: "意大利语（瑞士） - italiano (Svizzera)"
  },
  { value: "yi", value1: "yi", macable: false, label: "意第绪语 - ייִדיש" },
  { value: "hi", value1: "hi", macable: true, label: "印地语 - हिन्दी" },
  { value: "id-ID", value1: "id", macable: true, label: "印度尼西亚语 - Indonesia" },
  { value: "en", value1: "en", macable: true, label: "英语 - English" },
  { value: "en-IE", value1: "en-IE", macable: true, label: "英语（爱尔兰） - English (Ireland)" },
  {
    value: "en-AU",
    value1: "en-AU",
    macable: true,
    label: "英语（澳大利亚） - English (Australia)"
  },
  { value: "en-CA", value1: "en-CA", macable: true, label: "英语（加拿大） - English (Canada)" },
  {
    value: "en-US",
    value1: "en-US",
    macable: true,
    label: "英语（美国） - English (United States)"
  },
  {
    value: "en-ZA",
    value1: "en-ZA",
    macable: true,
    label: "英语（南非） - English (South Africa)"
  },
  {
    value: "en-NZ",
    value1: "en-NZ",
    macable: true,
    label: "英语（新西兰） - English (New Zealand)"
  },
  { value: "en-IN", value1: "en-IN", macable: true, label: "英语（印度） - English (India)" },
  {
    value: "en-GB-oxendict",
    value1: "en-GB-oxendict",
    macable: true,
    label: "英语（英国，《牛津英语词典》拼法） - English (United Kingdom"
  },
  {
    value: "en-GB",
    value1: "en-GB",
    macable: true,
    label: "英语（英国） - English (United Kingdom)"
  },
  { value: "yo", value1: "yo", macable: true, label: "约鲁巴语 - Èdè Yorùbá" },
  { value: "vi-VN", value1: "vi", macable: true, label: "越南语 - Tiếng Việt" },
  { value: "jv", value1: "jv", macable: true, label: "爪哇语 - Jawa" },
  { value: "ckb", value1: "ckb", macable: true, label: "中库尔德语 - کوردیی ناوەندی" },
  { value: "zh", value1: "zh", macable: true, label: "中文 - 中文" },
  { value: "zh-TW", value1: "zh-TW", macable: true, label: "中文（繁体） - 中文（繁體）" },
  { value: "zh-CN", value1: "zh-CN", macable: true, label: "中文（简体） - 中文（简体）" },
  { value: "zh-HK", value1: "zh-HK", macable: true, label: "中文（香港） - 中文（香港）" },
  { value: "zu", value1: "zu", macable: true, label: "祖鲁语 - isiZulu" }
];
const windowsResolutions = [
  "1024x768",
  "1280x720",
  "1280x800",
  "1280x960",
  "1280x1024",
  "1360x768",
  "1366x768",
  "1440x900",
  "1536x864",
  "1600x900",
  "1600x1200",
  "1680x1050",
  "1920x1080",
  "1920x1200",
  "2048x1152",
  "2304x1440",
  "2560x1440",
  "2560x1600",
  "3440x1440",
  "3840x2160",
  "5120x1440"
];
const macosResolutions = [
  "1280x800",
  "1440x900",
  "1512x982",
  "1680x1050",
  "1728x1117",
  "1800x1169",
  "1920x1200",
  "2056x1329",
  "2304x1440",
  "2560x1440",
  "2560x1600",
  "2560x1664",
  "2880x1800",
  "2880x1864",
  "3024x1964",
  "3456x2234",
  "3840x2160",
  "4096x2304",
  "4480x2520",
  "5120x2880",
  "6016x3384"
];
const resolutions = [.../* @__PURE__ */ new Set([...macosResolutions, ...windowsResolutions])];
const fonts = [
  "Tahoma",
  "Noto Sans Runic",
  "Malgun Gothic Semilight",
  "Yu Gothic Regular",
  "STIXSizeFiveSym",
  "Nimarla UI",
  "Noto Sans Bamum",
  "STIXSizeThreeSym-Bold",
  "Hiragino Kaku Gothic Std W8",
  "Norasi",
  "Avenir Medium",
  "STIXIntegralsUp-Bold",
  "Noto Sans NKo",
  "Noteworthy",
  "Hiragino Mincho ProN",
  "Hiragino Sans W4",
  "Gurmukhi MT",
  "Footlight MT Light",
  "Sitka Banner",
  "Liberation Sans Narrow",
  "STIXGeneral-Regular",
  "Hiragino Kaku Gothic Std",
  "Sinhala Sangam MN",
  "Proxy 3",
  "HoloLens MDL2 Assets Regular",
  "Mshtakan",
  "Noto Sans Inscriptional Pahlavi",
  "Proxy 1",
  "Bodoni 72 Smallcaps",
  "Noto Sans Osage",
  "Hiragino Sans W7",
  "AvantGarde Bk BT",
  "Samyak Malayalam",
  "Noto Sans Cypriot",
  "STIXGeneral-Bold",
  "Noto Sans Tai Viet",
  "Karumbi",
  "Gayathri",
  "Savoye LET",
  "LastResort",
  "Noto Sans Mongolian",
  "Yu Gothic Light",
  "Kinnari",
  "Impact Regular",
  "Kohinoor Gujarati",
  "KacstPoster",
  "Rachana",
  "Likhan",
  "Tw Cen MT",
  "French Script MT",
  "Leelawadee UI",
  "Hiragino Maru Gothic ProN",
  "Garamond",
  "Noto Sans Mono CJK KR",
  "Noto Sans Phoenician",
  "Hiragino Sans W5",
  "Noto Sans Buhid",
  "Vrinda",
  "STIXNonUnicode-BoldItalic",
  "Ubuntu Thin",
  "Kannada MN",
  "Arial Unicode MS",
  "Leelawadee UI Semilight",
  "PingFang SC",
  "Avenir Next Ultra Light",
  "Gayathri Thin",
  "system-ui",
  "Segoe MDL2 Assets",
  "Gill Sans MT",
  "Noto Serif Balinese",
  "Pothana2000",
  "Noto Sans Kayah Li",
  "Papyrus",
  "Samyak Devanagari",
  "Damascus",
  "Bahnschrift SemiBold",
  "Lucida Bright",
  "Small Fonts",
  "Hiragino Mincho Pro W3",
  "Bodoni 72 Oldstyle",
  "AnjaliOldLipi",
  "Noto Sans Glagolitic",
  "Pristina",
  "Iowan Old Style",
  "Beirut",
  "no-real-font-123",
  "MS PMincho",
  "Javanese Text Regular",
  "STKaiti",
  "Al Nile",
  "Ubuntu Condensed",
  "EUROSTILE",
  "MYRIAD PRO",
  "Noto Sans Osmanya",
  "Noto Sans Marchen",
  "NSimSun",
  "Tlwg Typist",
  "AR PL UKai TW",
  "Goudy Stout",
  "DengXian",
  "System Bold",
  "Noto Sans Pahawh Hmong",
  "Corsiva Hebrew",
  "Waseem",
  "Noto Sans Kannada",
  "Sitka Text",
  "Lohit Odia",
  "Magneto",
  "Poor Richard",
  "Hiragino Sans W0",
  "Meiryo",
  "KaiTi",
  "Noto Sans Lydian",
  "Geeza Pro",
  "Haettenschweiler",
  "Andale Mono",
  "SimSun-ExtB Regular",
  "Mallanna",
  "Gubbi",
  "Segoe MDL2 Assets Regular",
  "Gabriola Regular",
  "Myanmar Sangam MN",
  "DIN Condensed",
  "Noto Sans Kharoshthi",
  "Copperplate",
  "Jamrul",
  "AR PL UMing TW MBE",
  "Kalapi",
  "STIXSizeThreeSym",
  "Playbill",
  "Khmer Sangam MN",
  "Kannada Sangam MN",
  "Tlwg Typewriter",
  "Snap ITC",
  "Noto Sans Mahajani",
  "Padauk Book",
  "Small Fonts Regular",
  "GOTHAM",
  "Noto Sans Tirhuta",
  "Noto Nastaliq Urdu",
  "padmaa-Bold.1.1",
  "Noto Mono",
  "STFangsong",
  "Franklin Gothic Book",
  "Yrsa Medium",
  "STIXNonUnicode-Italic",
  "Meiryo UI",
  "Gloucester MT Extra Condensed",
  "MingLiU_HKSCS-ExtB Regular",
  "Rockwell",
  "Heiti TC",
  "Kohinoor Bangla",
  "Ayuthaya",
  "Noto Sans Syloti Nagri",
  "cursive",
  "Rekha",
  "AR PL UKai CN",
  "Telugu MN",
  "Arial Hebrew",
  "Cooper Black",
  "Avenir Next Demi Bold",
  "Noto Sans Chakma",
  "Agency FB",
  "Monotype Corsiva",
  "Dyuthi",
  "Manjari Thin",
  "Tlwg Mono",
  "Loma",
  "Chalkduster",
  "Noto Sans Mono CJK SC",
  "Noto Sans Tagbanwa",
  "Yrsa Light",
  "Avenir Next",
  "Webdings Regular",
  "Seravek",
  "Pagul",
  "Hiragino Kaku Gothic ProN W3",
  "STIXSizeOneSym-Regular",
  "Bell MT",
  "Noto Serif",
  "Menlo",
  "KacstScreen",
  "Avenir Black",
  "Plantagenet Cherokee",
  "Kristen ITC",
  "STIXSizeTwoSym",
  "Roboto",
  "Forte",
  "STIXSizeOneSym",
  "Noto Sans Tai Tham",
  "MingLiu-ExtB Regular",
  "SignPainter-HouseScript",
  "Kohinoor Telugu",
  "Harrington",
  "Apple Braille Outline 8 Dot",
  "Century Schoolbook",
  "Avenir Next Condensed Ultra Light",
  "PT Serif",
  "Kailasa",
  "News Gothic MT",
  "Gill Sans MT Condensed",
  "STFangSong",
  "Lucida Console Regular",
  "Noto Sans Mono",
  "Bodoni Ornaments",
  "SimHei",
  "Segoe UI Black",
  "Hiragino Sans W9",
  "Noto Sans Adlam",
  "Noto Sans Cuneiform",
  "STIXSizeFiveSym-Regular",
  "DengXian Light",
  "Noto Sans Old Italic",
  "Noto Sans CJK SC",
  "MingLiU"
];
const kernelToUA = {
  "131": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "133": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36",
  "135": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36",
  "137": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
  "139": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",
  "141": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
  "143": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
  "145": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36",
  "146": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
  "147": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",
  "148": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
  "149": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36",
  "150": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
  "151": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36"
};
const androidDeviceConfigs = {
  "9.0.0": [
    { model: "SM-G960F", brand: "samsung", buildId: "PPR1.180610.015", kernelVersion: "4.9.59" },
    { model: "SM-G965F", brand: "samsung", buildId: "PPR1.180610.015", kernelVersion: "4.9.59" },
    { model: "Pixel 3", brand: "google", buildId: "PPR1.180610.011", kernelVersion: "4.9.124" },
    { model: "Pixel 3 XL", brand: "google", buildId: "PPR1.180610.011", kernelVersion: "4.9.124" },
    { model: "Mi 8", brand: "Xiaomi", buildId: "PKQ1.180905.003", kernelVersion: "4.9.110" },
    { model: "Mi MIX 2S", brand: "Xiaomi", buildId: "PKQ1.180905.003", kernelVersion: "4.9.110" },
    {
      model: "ONEPLUS A6000",
      brand: "OnePlus",
      buildId: "PPR1.180610.011",
      kernelVersion: "4.9.110"
    },
    { model: "V1831A", brand: "vivo", buildId: "PPR1.180610.011", kernelVersion: "4.9.112" },
    { model: "PCT-TN10", brand: "OPPO", buildId: "PPR1.180610.011", kernelVersion: "4.9.112" },
    { model: "RMX1851", brand: "realme", buildId: "PPR1.180610.011", kernelVersion: "4.9.112" }
  ],
  "10.0.0": [
    { model: "SM-G981B", brand: "samsung", buildId: "QP1A.190711.019", kernelVersion: "4.19.112" },
    { model: "SM-G986B", brand: "samsung", buildId: "QP1A.190711.019", kernelVersion: "4.19.112" },
    { model: "Pixel 4", brand: "google", buildId: "QP1A.190711.020", kernelVersion: "4.14.161" },
    { model: "Pixel 4 XL", brand: "google", buildId: "QP1A.190711.020", kernelVersion: "4.14.161" },
    { model: "Mi 10", brand: "Xiaomi", buildId: "QKQ1.190825.002", kernelVersion: "4.19.104" },
    { model: "Redmi K30", brand: "Xiaomi", buildId: "QKQ1.190825.002", kernelVersion: "4.19.104" },
    {
      model: "ONEPLUS A8000",
      brand: "OnePlus",
      buildId: "QKQ1.190828.002",
      kernelVersion: "4.9.186"
    },
    { model: "V1931A", brand: "vivo", buildId: "QP1A.190711.020", kernelVersion: "4.19.112" },
    { model: "CPH2015", brand: "OPPO", buildId: "QP1A.190711.020", kernelVersion: "4.19.112" },
    { model: "RMX2001", brand: "realme", buildId: "QP1A.190711.020", kernelVersion: "4.19.112" }
  ],
  "11.0.0": [
    { model: "SM-G991B", brand: "samsung", buildId: "RP1A.200720.012", kernelVersion: "4.19.113" },
    { model: "SM-A525F", brand: "samsung", buildId: "RP1A.200720.012", kernelVersion: "4.14.113" },
    { model: "Pixel 5", brand: "google", buildId: "RQ3A.211001.001", kernelVersion: "4.19.110" },
    { model: "Pixel 4a", brand: "google", buildId: "RQ3A.210905.001", kernelVersion: "4.14.180" },
    { model: "Mi 11", brand: "Xiaomi", buildId: "RKQ1.200826.002", kernelVersion: "4.19.110" },
    {
      model: "Redmi Note 10 Pro",
      brand: "Xiaomi",
      buildId: "RKQ1.200826.002",
      kernelVersion: "4.14.186"
    },
    {
      model: "ONEPLUS A9001",
      brand: "OnePlus",
      buildId: "RKQ1.201217.002",
      kernelVersion: "4.19.110"
    },
    { model: "V2046", brand: "vivo", buildId: "RP1A.200720.012", kernelVersion: "4.14.186" },
    { model: "ASUS_I005DA", brand: "asus", buildId: "RKQ1.200710.002", kernelVersion: "5.4.61" },
    { model: "M2101K6G", brand: "Xiaomi", buildId: "RKQ1.200826.002", kernelVersion: "4.19.110" }
  ],
  "12.0.0": [
    { model: "SM-S908B", brand: "samsung", buildId: "SP1A.210812.016", kernelVersion: "5.10.43" },
    { model: "SM-G998B", brand: "samsung", buildId: "SP1A.210812.016", kernelVersion: "5.4.61" },
    { model: "Pixel 6", brand: "google", buildId: "SD1A.210817.036", kernelVersion: "5.10.43" },
    { model: "Pixel 6 Pro", brand: "google", buildId: "SD1A.210817.036", kernelVersion: "5.10.43" },
    { model: "2201123G", brand: "Xiaomi", buildId: "SKQ1.211006.001", kernelVersion: "5.4.61" },
    { model: "M2102K1G", brand: "Xiaomi", buildId: "SKQ1.210908.001", kernelVersion: "4.19.157" },
    { model: "LE2123", brand: "OnePlus", buildId: "SKQ1.210216.001", kernelVersion: "5.4.86" },
    { model: "CPH2399", brand: "OPPO", buildId: "SKQ1.210216.001", kernelVersion: "5.4.86" },
    { model: "V2145", brand: "vivo", buildId: "SP1A.210812.003", kernelVersion: "5.4.61" },
    { model: "RMX3370", brand: "realme", buildId: "SKQ1.210216.001", kernelVersion: "5.4.86" }
  ],
  "13.0.0": [
    { model: "SM-S918B", brand: "samsung", buildId: "TP1A.220624.014", kernelVersion: "5.10.107" },
    { model: "SM-S911B", brand: "samsung", buildId: "TP1A.220624.014", kernelVersion: "5.10.107" },
    { model: "Pixel 7", brand: "google", buildId: "TQ3A.230901.001", kernelVersion: "5.10.149" },
    {
      model: "Pixel 7 Pro",
      brand: "google",
      buildId: "TQ3A.230901.001",
      kernelVersion: "5.10.149"
    },
    { model: "2211133G", brand: "Xiaomi", buildId: "TKQ1.220829.002", kernelVersion: "5.10.101" },
    { model: "23013RK75C", brand: "Xiaomi", buildId: "TKQ1.221114.001", kernelVersion: "5.10.101" },
    { model: "CPH2449", brand: "OPPO", buildId: "TP1A.220905.001", kernelVersion: "5.10.101" },
    { model: "PHB110", brand: "OnePlus", buildId: "TP1A.220905.001", kernelVersion: "5.10.136" },
    { model: "V2227A", brand: "vivo", buildId: "TP1A.220624.014", kernelVersion: "5.10.101" },
    { model: "RMX3630", brand: "realme", buildId: "TP1A.220905.001", kernelVersion: "5.10.101" }
  ],
  "14.0.0": [
    { model: "SM-S928B", brand: "samsung", buildId: "UP1A.231005.007", kernelVersion: "5.15.123" },
    { model: "SM-S921B", brand: "samsung", buildId: "UP1A.231005.007", kernelVersion: "5.15.123" },
    { model: "Pixel 8", brand: "google", buildId: "UQ1A.240205.002", kernelVersion: "5.15.131" },
    {
      model: "Pixel 8 Pro",
      brand: "google",
      buildId: "UQ1A.240205.002",
      kernelVersion: "5.15.131"
    },
    { model: "2311DRK48G", brand: "Xiaomi", buildId: "UKQ1.231003.002", kernelVersion: "5.15.104" },
    { model: "23127PN0CG", brand: "Xiaomi", buildId: "UKQ1.231003.002", kernelVersion: "5.15.104" },
    { model: "CPH2581", brand: "OPPO", buildId: "UP1A.231005.007", kernelVersion: "5.15.104" },
    { model: "CPH2591", brand: "OnePlus", buildId: "UP1A.231005.007", kernelVersion: "5.15.104" },
    { model: "V2324A", brand: "vivo", buildId: "UP1A.231005.007", kernelVersion: "5.15.104" },
    { model: "RMX3888", brand: "realme", buildId: "UP1A.231005.007", kernelVersion: "5.15.104" }
  ],
  "15.0.0": [
    { model: "SM-S931B", brand: "samsung", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "SM-S936B", brand: "samsung", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "SM-S928B", brand: "samsung", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "Pixel 9", brand: "google", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "Pixel 9 Pro", brand: "google", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    {
      model: "Pixel 9 Pro XL",
      brand: "google",
      buildId: "AP1A.240305.019",
      kernelVersion: "6.1.43"
    },
    { model: "24129PN74G", brand: "Xiaomi", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "2501FPN6DC", brand: "Xiaomi", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "CPH2651", brand: "OnePlus", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "V2429A", brand: "vivo", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "CPH2639", brand: "OPPO", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" },
    { model: "RMX5001", brand: "realme", buildId: "AP1A.240305.019", kernelVersion: "6.1.43" }
  ],
  "16.0.0": [
    { model: "SM-S938B", brand: "samsung", buildId: "BP1A.250305.019", kernelVersion: "6.6.56" },
    { model: "SM-S931B", brand: "samsung", buildId: "BP1A.250305.019", kernelVersion: "6.6.56" },
    { model: "Pixel 10", brand: "google", buildId: "BP1A.250305.019", kernelVersion: "6.6.56" },
    { model: "Pixel 10 Pro", brand: "google", buildId: "BP1A.250305.019", kernelVersion: "6.6.56" },
    {
      model: "Pixel 10 Pro XL",
      brand: "google",
      buildId: "BP1A.250305.019",
      kernelVersion: "6.6.56"
    }
  ]
};
const iOSDeviceConfigs = {
  "11.0.0": [
    { model: "iPhone10,3", deviceName: "iPhone X", buildVersion: "15E148" },
    { model: "iPhone10,6", deviceName: "iPhone X", buildVersion: "15E148" },
    { model: "iPhone10,1", deviceName: "iPhone 8", buildVersion: "15E148" },
    { model: "iPhone10,4", deviceName: "iPhone 8", buildVersion: "15E148" },
    { model: "iPhone10,2", deviceName: "iPhone 8 Plus", buildVersion: "15E148" },
    { model: "iPhone10,5", deviceName: "iPhone 8 Plus", buildVersion: "15E148" }
  ],
  "12.0.0": [
    { model: "iPhone11,2", deviceName: "iPhone XS", buildVersion: "16A366" },
    { model: "iPhone11,4", deviceName: "iPhone XS Max", buildVersion: "16A366" },
    { model: "iPhone11,6", deviceName: "iPhone XS Max", buildVersion: "16A366" },
    { model: "iPhone11,8", deviceName: "iPhone XR", buildVersion: "16A366" },
    { model: "iPhone12,1", deviceName: "iPhone 11", buildVersion: "16A366" },
    { model: "iPhone12,3", deviceName: "iPhone 11 Pro", buildVersion: "16A366" },
    { model: "iPhone12,5", deviceName: "iPhone 11 Pro Max", buildVersion: "16A366" },
    { model: "iPhone10,1", deviceName: "iPhone 8", buildVersion: "16A366" },
    { model: "iPhone10,4", deviceName: "iPhone 8", buildVersion: "16A366" },
    { model: "iPhone10,2", deviceName: "iPhone 8 Plus", buildVersion: "16A366" }
  ],
  "13.0.0": [
    { model: "iPhone12,1", deviceName: "iPhone 11", buildVersion: "17A577" },
    { model: "iPhone12,3", deviceName: "iPhone 11 Pro", buildVersion: "17A577" },
    { model: "iPhone12,5", deviceName: "iPhone 11 Pro Max", buildVersion: "17A577" },
    { model: "iPhone11,2", deviceName: "iPhone XS", buildVersion: "17A577" },
    { model: "iPhone11,4", deviceName: "iPhone XS Max", buildVersion: "17A577" },
    { model: "iPhone11,6", deviceName: "iPhone XS Max", buildVersion: "17A577" },
    { model: "iPhone11,8", deviceName: "iPhone XR", buildVersion: "17A577" },
    { model: "iPhone10,3", deviceName: "iPhone X", buildVersion: "17A577" },
    { model: "iPhone10,1", deviceName: "iPhone 8", buildVersion: "17A577" },
    { model: "iPhone10,2", deviceName: "iPhone 8 Plus", buildVersion: "17A577" }
  ],
  "14.0.0": [
    { model: "iPhone13,1", deviceName: "iPhone 12 mini", buildVersion: "18A373" },
    { model: "iPhone13,2", deviceName: "iPhone 12", buildVersion: "18A373" },
    { model: "iPhone13,3", deviceName: "iPhone 12 Pro", buildVersion: "18A373" },
    { model: "iPhone13,4", deviceName: "iPhone 12 Pro Max", buildVersion: "18A373" },
    { model: "iPhone12,1", deviceName: "iPhone 11", buildVersion: "18A373" },
    { model: "iPhone12,3", deviceName: "iPhone 11 Pro", buildVersion: "18A373" },
    { model: "iPhone12,5", deviceName: "iPhone 11 Pro Max", buildVersion: "18A373" },
    { model: "iPhone11,2", deviceName: "iPhone XS", buildVersion: "18A373" },
    { model: "iPhone11,4", deviceName: "iPhone XS Max", buildVersion: "18A373" },
    { model: "iPhone11,8", deviceName: "iPhone XR", buildVersion: "18A373" }
  ],
  "15.0.0": [
    { model: "iPhone14,2", deviceName: "iPhone 13 Pro", buildVersion: "19A346" },
    { model: "iPhone14,3", deviceName: "iPhone 13 Pro Max", buildVersion: "19A346" },
    { model: "iPhone14,4", deviceName: "iPhone 13 mini", buildVersion: "19A346" },
    { model: "iPhone14,5", deviceName: "iPhone 13", buildVersion: "19A346" },
    { model: "iPhone13,1", deviceName: "iPhone 12 mini", buildVersion: "19A346" },
    { model: "iPhone13,2", deviceName: "iPhone 12", buildVersion: "19A346" },
    { model: "iPhone13,3", deviceName: "iPhone 12 Pro", buildVersion: "19A346" },
    { model: "iPhone13,4", deviceName: "iPhone 12 Pro Max", buildVersion: "19A346" },
    { model: "iPhone12,1", deviceName: "iPhone 11", buildVersion: "19A346" },
    { model: "iPhone12,3", deviceName: "iPhone 11 Pro", buildVersion: "19A346" }
  ],
  "16.0.0": [
    { model: "iPhone15,2", deviceName: "iPhone 14 Pro", buildVersion: "20A362" },
    { model: "iPhone15,3", deviceName: "iPhone 14 Pro Max", buildVersion: "20A362" },
    { model: "iPhone14,7", deviceName: "iPhone 14", buildVersion: "20A362" },
    { model: "iPhone14,8", deviceName: "iPhone 14 Plus", buildVersion: "20A362" },
    { model: "iPhone14,2", deviceName: "iPhone 13 Pro", buildVersion: "20A362" },
    { model: "iPhone14,3", deviceName: "iPhone 13 Pro Max", buildVersion: "20A362" },
    { model: "iPhone14,4", deviceName: "iPhone 13 mini", buildVersion: "20A362" },
    { model: "iPhone14,5", deviceName: "iPhone 13", buildVersion: "20A362" },
    { model: "iPhone13,2", deviceName: "iPhone 12", buildVersion: "20A362" },
    { model: "iPhone13,4", deviceName: "iPhone 12 Pro Max", buildVersion: "20A362" }
  ],
  "17.0.0": [
    { model: "iPhone16,1", deviceName: "iPhone 15 Pro", buildVersion: "21A342" },
    { model: "iPhone16,2", deviceName: "iPhone 15 Pro Max", buildVersion: "21A342" },
    { model: "iPhone15,4", deviceName: "iPhone 15", buildVersion: "21A342" },
    { model: "iPhone15,5", deviceName: "iPhone 15 Plus", buildVersion: "21A342" },
    { model: "iPhone15,2", deviceName: "iPhone 14 Pro", buildVersion: "21A342" },
    { model: "iPhone15,3", deviceName: "iPhone 14 Pro Max", buildVersion: "21A342" },
    { model: "iPhone14,7", deviceName: "iPhone 14", buildVersion: "21A342" },
    { model: "iPhone14,8", deviceName: "iPhone 14 Plus", buildVersion: "21A342" },
    { model: "iPhone14,2", deviceName: "iPhone 13 Pro", buildVersion: "21A342" },
    { model: "iPhone14,5", deviceName: "iPhone 13", buildVersion: "21A342" }
  ],
  "18.0.0": [
    { model: "iPhone17,1", deviceName: "iPhone 16 Pro", buildVersion: "22A3354" },
    { model: "iPhone17,2", deviceName: "iPhone 16 Pro Max", buildVersion: "22A3354" },
    { model: "iPhone17,3", deviceName: "iPhone 16", buildVersion: "22A3354" },
    { model: "iPhone17,4", deviceName: "iPhone 16 Plus", buildVersion: "22A3354" },
    { model: "iPhone16,1", deviceName: "iPhone 15 Pro", buildVersion: "22A3354" },
    { model: "iPhone16,2", deviceName: "iPhone 15 Pro Max", buildVersion: "22A3354" },
    { model: "iPhone15,4", deviceName: "iPhone 15", buildVersion: "22A3354" },
    { model: "iPhone15,5", deviceName: "iPhone 15 Plus", buildVersion: "22A3354" },
    { model: "iPhone15,2", deviceName: "iPhone 14 Pro", buildVersion: "22A3354" },
    { model: "iPhone15,3", deviceName: "iPhone 14 Pro Max", buildVersion: "22A3354" }
  ],
  "26.0.0": [
    { model: "iPhone18,1", deviceName: "iPhone 17 Pro Max", buildVersion: "23A3354" },
    { model: "iPhone18,2", deviceName: "iPhone 17 Pro", buildVersion: "23A3354" },
    { model: "iPhone18,3", deviceName: "iPhone 17", buildVersion: "23A3354" },
    { model: "iPhone18,4", deviceName: "iPhone 17 Plus", buildVersion: "23A3354" },
    { model: "iPhone17,1", deviceName: "iPhone 16 Pro", buildVersion: "23A3354" },
    { model: "iPhone17,2", deviceName: "iPhone 16 Pro Max", buildVersion: "23A3354" },
    { model: "iPhone17,3", deviceName: "iPhone 16", buildVersion: "23A3354" },
    { model: "iPhone17,4", deviceName: "iPhone 16 Plus", buildVersion: "23A3354" },
    { model: "iPhone16,1", deviceName: "iPhone 15 Pro", buildVersion: "23A3354" },
    { model: "iPhone16,2", deviceName: "iPhone 15 Pro Max", buildVersion: "23A3354" }
  ]
};
const getiOSConfigByDeviceName = (deviceName, platformVersion) => {
  const devices = iOSDeviceConfigs[platformVersion] || iOSDeviceConfigs["16.0.0"];
  const matchedDevice = devices.find(
    (d) => d.deviceName.toLowerCase() === deviceName.toLowerCase() || deviceName.toLowerCase().includes(d.deviceName.toLowerCase().replace("iphone ", ""))
  );
  if (matchedDevice) return matchedDevice;
  return devices[Math.floor(Math.random() * devices.length)];
};
const getRandomAndroidDevice = (platformVersion) => {
  const devices = androidDeviceConfigs[platformVersion] || androidDeviceConfigs["13.0.0"];
  return devices[Math.floor(Math.random() * devices.length)];
};
const getRandomiOSDevice = (platformVersion) => {
  const devices = iOSDeviceConfigs[platformVersion] || iOSDeviceConfigs["16.0.0"];
  return devices[Math.floor(Math.random() * devices.length)];
};
const CHROME_MINOR_VERSIONS = {
  "131": 6778,
  "133": 6943,
  "135": 7049,
  "137": 7151,
  "139": 7258,
  "141": 7390,
  "143": 7499,
  "145": 7632,
  "146": 7680,
  "147": 7727,
  "148": 7778,
  "149": 7827,
  "150": 7871,
  "151": 7922
};
const getChromeMinorVersion = (chromeVersion) => {
  if (chromeVersion in CHROME_MINOR_VERSIONS) {
    return CHROME_MINOR_VERSIONS[chromeVersion];
  }
  console.warn(`未知的 Chrome 版本: ${chromeVersion}，回退到 149`);
  return 7827;
};
const generateBuildNumber = () => {
  return Math.floor(Math.random() * 151);
};
const generateAndroidUA = (chromeVersion, platformVersion, mobileDevice) => {
  const requestedMajor = platformVersion.split(".")[0];
  const androidVersion = mobileDevice ? resolveMobileVersionForDevice(mobileDevice.name, "Android", requestedMajor) : requestedMajor;
  const minor = getChromeMinorVersion(chromeVersion);
  const build = generateBuildNumber();
  let deviceModel;
  if (mobileDevice) {
    deviceModel = mobileDevice.ua_model || mobileDevice.name;
  } else {
    const config = getRandomAndroidDevice(platformVersion);
    deviceModel = config.model;
  }
  return `Mozilla/5.0 (Linux; Android ${androidVersion}; ${deviceModel}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion}.0.${minor}.${build} Mobile Safari/537.36`;
};
const generateiOSUA = (chromeVersion, platformVersion, mobileDevice) => {
  const device = mobileDevice ? getiOSConfigByDeviceName(mobileDevice.name, platformVersion) : getRandomiOSDevice(platformVersion);
  const requestedMajor = platformVersion.split(".")[0];
  const iosVersion = mobileDevice ? resolveMobileVersionForDevice(mobileDevice.name, "iOS", requestedMajor) : requestedMajor;
  const minor = getChromeMinorVersion(chromeVersion);
  const build = generateBuildNumber();
  const iosVersionFormatted = `${iosVersion}_0`;
  return `Mozilla/5.0 (iPhone; CPU iPhone OS ${iosVersionFormatted} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/${chromeVersion}.0.${minor}.${build} Mobile/${device.buildVersion} Safari/604.1`;
};
const generateRandomUA = (chromeVersion, os, platformVersion, mobileDevice) => {
  const minor = getChromeMinorVersion(chromeVersion);
  const build = generateBuildNumber();
  switch (os) {
    case "Android":
      return generateAndroidUA(chromeVersion, platformVersion || "13.0.0", mobileDevice);
    case "Windows":
      return `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion}.0.${minor}.${build} Safari/537.36`;
    case "macOS": {
      return `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion}.0.${minor}.${build} Safari/537.36`;
    }
    case "Linux":
      return `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion}.0.${minor}.${build} Safari/537.36`;
    case "iOS":
      return generateiOSUA(chromeVersion, platformVersion || "16.0.0", mobileDevice);
    default:
      return "";
  }
};
const WINDOWS_ONLY_PATTERNS = [
  /^Tahoma$/,
  /^Segoe/i,
  /^SimSun/i,
  /^NSimSun$/,
  /^SimHei$/,
  /^MingLiU/i,
  /^MingLiu/i,
  /^MS /,
  /^Meiryo/,
  /^Malgun/,
  /^Yu Gothic/,
  /^DengXian/,
  /^KaiTi$/,
  /^STKaiti$/,
  /^STFangsong$/,
  /^STFangSong$/,
  /^Bahnschrift/,
  /^Javanese Text/,
  /^HoloLens/,
  /^Webdings/,
  /^Marlett$/,
  /^Gabriola/,
  /^Franklin Gothic/,
  /^Rockwell$/,
  /^Impact/,
  /^Agency FB$/,
  /^Haettenschweiler$/,
  /^Leelawadee/,
  /^Gill Sans MT/,
  /^Tw Cen MT$/,
  /^French Script MT$/,
  /^Gloucester MT/,
  /^Monotype Corsiva$/,
  /^Kristen ITC$/,
  /^Pristina$/,
  /^Forte$/,
  /^Harrington$/,
  /^Magneto$/,
  /^Snap ITC$/,
  /^Playbill$/,
  /^Goudy Stout$/,
  /^Poor Richard$/,
  /^Bell MT$/,
  /^News Gothic MT$/,
  /^Lucida Console/,
  /^Small Fonts/,
  /^System Bold$/,
  /^Sitka /,
  /^Vrinda$/,
  /^Footlight MT/,
  /^Gurmukhi MT$/,
  /^AvantGarde Bk BT$/,
  /^Vijaya$/,
  // 注意：字体池里的实际拼写是 `Nimarla UI`（Nirmala 的 r/m 换位误写），两种拼写都要拦，
  // 否则这个 Windows 专有字体会漏进 macOS 环境的字体列表
  /^(Nirmala|Nimarla) UI$/
];
const MACOS_ONLY_PATTERNS = [
  /^Hiragino/,
  /^PingFang/,
  /^Avenir/,
  /^Menlo$/,
  /^Noteworthy$/,
  /^Mshtakan$/,
  / MN$/,
  / Sangam MN$/,
  /^Bodoni 72/,
  /^Savoye LET$/,
  /^Chalkduster$/,
  /^Seravek$/,
  /^Iowan Old Style$/,
  /^Kailasa$/,
  /^Kohinoor/,
  /^Plantagenet Cherokee$/,
  /^SignPainter/,
  /^DIN Condensed$/,
  /^Apple /,
  /^Heiti /,
  /^LastResort$/,
  /^Copperplate$/,
  /^Geeza Pro$/,
  /^Al Nile$/,
  /^Beirut$/,
  /^Damascus$/,
  /^Andale Mono$/,
  /^Arial Hebrew$/,
  /^Papyrus$/
];
const LINUX_ONLY_PATTERNS = [
  /^Norasi$/,
  /^Kinnari$/,
  /^Tlwg /,
  /^Loma$/,
  /^Ayuthaya$/,
  /^Rachana$/,
  /^Karumbi$/,
  /^Gayathri/,
  /^Samyak /,
  /^Mallanna$/,
  /^Gubbi$/,
  /^Jamrul$/,
  /^Kalapi$/,
  /^AnjaliOldLipi$/,
  /^Rekha$/,
  /^Dyuthi$/,
  /^Manjari /,
  /^Pagul$/,
  /^Pothana2000$/,
  /^padmaa-/,
  /^Likhan$/,
  /^Lohit /,
  /^Padauk/,
  /^Yrsa /,
  /^Kacst/,
  /^AR PL /,
  /^Ubuntu /,
  /^Liberation /
];
const matchesAny = (font, patterns) => patterns.some((pattern) => pattern.test(font));
const filterFontsForOS = (fontList, os) => {
  const normalized = (os || "").toLowerCase();
  if (normalized === "macos" || normalized === "mac os" || normalized === "macintosh") {
    return fontList.filter(
      (font) => !matchesAny(font, WINDOWS_ONLY_PATTERNS) && !matchesAny(font, LINUX_ONLY_PATTERNS)
    );
  }
  if (normalized === "windows") {
    return fontList.filter(
      (font) => !matchesAny(font, MACOS_ONLY_PATTERNS) && !matchesAny(font, LINUX_ONLY_PATTERNS)
    );
  }
  if (normalized === "linux") {
    return fontList.filter(
      (font) => !matchesAny(font, WINDOWS_ONLY_PATTERNS) && !matchesAny(font, MACOS_ONLY_PATTERNS)
    );
  }
  return fontList.filter(
    (font) => !matchesAny(font, WINDOWS_ONLY_PATTERNS) && !matchesAny(font, MACOS_ONLY_PATTERNS) && !matchesAny(font, LINUX_ONLY_PATTERNS)
  );
};
const dedupeProfiles = (list) => {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const p of list) {
    const key = `${p.cpu}/${p.ram}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(p);
  }
  return out.sort((a, b) => a.cpu - b.cpu || a.ram - b.ram);
};
const IOS_DEVICE_HARDWARE = {
  "iPhone 17 Pro Max": { cpu: 6, ram: 12 },
  // A19 Pro
  "iPhone 17 Pro": { cpu: 6, ram: 12 },
  // A19 Pro
  "iPhone 17 Plus": { cpu: 6, ram: 8 },
  // 非官方机型，按 iPhone 17 处理
  "iPhone 17": { cpu: 6, ram: 8 },
  // A19
  "iPhone 16 Pro Max": { cpu: 6, ram: 8 },
  // A18 Pro
  "iPhone 16 Pro": { cpu: 6, ram: 8 },
  // A18 Pro
  "iPhone 16 Plus": { cpu: 6, ram: 8 },
  // A18
  "iPhone 16": { cpu: 6, ram: 8 },
  // A18
  "iPhone 16e": { cpu: 6, ram: 8 },
  // A18
  "iPhone 15 Pro Max": { cpu: 6, ram: 8 },
  // A17 Pro
  "iPhone 15 Pro": { cpu: 6, ram: 8 },
  // A17 Pro
  "iPhone 15": { cpu: 6, ram: 6 },
  // A16
  "iPhone 14 Pro Max": { cpu: 6, ram: 6 },
  // A16
  "iPhone 14 Pro": { cpu: 6, ram: 6 },
  // A16
  "iPhone 14": { cpu: 6, ram: 6 },
  // A15
  "iPhone SE 2": { cpu: 6, ram: 3 },
  // A13
  "iPhone 13 Pro": { cpu: 6, ram: 6 },
  // A15
  "iPhone 13": { cpu: 6, ram: 4 },
  // A15
  "iPhone 13 mini": { cpu: 6, ram: 4 },
  // A15
  "iPhone 12 Pro Max": { cpu: 6, ram: 6 },
  // A14
  "iPhone 12 Pro": { cpu: 6, ram: 6 },
  // A14
  "iPhone 12": { cpu: 6, ram: 4 },
  // A14
  "iPhone 12 mini": { cpu: 6, ram: 4 },
  // A14
  "iPhone 11 Pro": { cpu: 6, ram: 4 },
  // A13
  "iPhone XS": { cpu: 6, ram: 4 },
  // A12
  "iPhone X": { cpu: 6, ram: 3 },
  // A11
  "iPhone 8 Plus": { cpu: 6, ram: 3 },
  // A11
  "iPhone 8": { cpu: 6, ram: 2 },
  // A11
  "iPhone 7 Plus": { cpu: 4, ram: 3 },
  // A10
  "iPhone 7": { cpu: 4, ram: 2 },
  // A10
  "iPhone 6 Plus": { cpu: 2, ram: 1 },
  // A8
  "iPhone 6": { cpu: 2, ram: 1 }
  // A8
};
const IOS_PROFILES = dedupeProfiles(Object.values(IOS_DEVICE_HARDWARE));
const MACOS_PROFILES_BY_PREFIX = {
  // M1/M2/M3（8 核）8-24G；M4/M5（10 核）16-32G
  "MacBook-Air": [
    { cpu: 8, ram: 8 },
    { cpu: 8, ram: 16 },
    { cpu: 8, ram: 24 },
    { cpu: 10, ram: 16 },
    { cpu: 10, ram: 24 },
    { cpu: 10, ram: 32 }
  ],
  // M1 Pro/Max → M4 Pro/Max（10/12/14/16 核）
  "MacBook-Pro": [
    { cpu: 8, ram: 8 },
    { cpu: 8, ram: 16 },
    { cpu: 8, ram: 24 },
    { cpu: 10, ram: 16 },
    { cpu: 10, ram: 32 },
    { cpu: 10, ram: 64 },
    { cpu: 12, ram: 18 },
    { cpu: 12, ram: 32 },
    { cpu: 12, ram: 36 },
    { cpu: 14, ram: 24 },
    { cpu: 14, ram: 48 },
    { cpu: 14, ram: 64 },
    { cpu: 16, ram: 36 },
    { cpu: 16, ram: 48 },
    { cpu: 16, ram: 64 },
    { cpu: 16, ram: 128 }
  ],
  // M1/M3（8 核）8-24G；M4（10 核）16-32G
  iMac: [
    { cpu: 8, ram: 8 },
    { cpu: 8, ram: 16 },
    { cpu: 8, ram: 24 },
    { cpu: 10, ram: 16 },
    { cpu: 10, ram: 24 },
    { cpu: 10, ram: 32 }
  ],
  // M1/M2（8 核）、M2 Pro（12 核）、M4（10 核）、M4 Pro（14 核）
  "Mac-mini": [
    { cpu: 8, ram: 8 },
    { cpu: 8, ram: 16 },
    { cpu: 8, ram: 24 },
    { cpu: 10, ram: 16 },
    { cpu: 10, ram: 24 },
    { cpu: 10, ram: 32 },
    { cpu: 12, ram: 16 },
    { cpu: 12, ram: 32 },
    { cpu: 14, ram: 24 },
    { cpu: 14, ram: 48 },
    { cpu: 14, ram: 64 }
  ],
  // M1 Max/Ultra → M4 Max（10-32 核），内存 32G 起步
  "Mac-Studio": [
    { cpu: 10, ram: 32 },
    { cpu: 10, ram: 64 },
    { cpu: 12, ram: 32 },
    { cpu: 12, ram: 64 },
    { cpu: 12, ram: 96 },
    { cpu: 16, ram: 36 },
    { cpu: 16, ram: 64 },
    { cpu: 16, ram: 128 },
    { cpu: 20, ram: 64 },
    { cpu: 20, ram: 128 },
    { cpu: 24, ram: 64 },
    { cpu: 24, ram: 192 },
    { cpu: 32, ram: 256 },
    { cpu: 32, ram: 512 }
  ]
};
const MACOS_PROFILES = dedupeProfiles(Object.values(MACOS_PROFILES_BY_PREFIX).flat());
const DESKTOP_CORE_RAM = [
  [4, [4, 8, 16]],
  [6, [8, 16, 24, 32]],
  [8, [8, 16, 24, 32, 48]],
  [10, [16, 24, 32, 48]],
  [12, [16, 24, 32, 48, 64]],
  [14, [16, 24, 32, 48, 64]],
  [16, [16, 24, 32, 48, 64, 96]],
  [20, [32, 48, 64, 96, 128]],
  [24, [32, 48, 64, 96, 128]],
  [32, [64, 128, 256]]
];
const buildDesktopProfiles = (extra) => {
  const tiers = extra ? [...DESKTOP_CORE_RAM, ...extra] : DESKTOP_CORE_RAM;
  const out = [];
  for (const [cpu, rams] of tiers) for (const ram of rams) out.push({ cpu, ram });
  return dedupeProfiles(out);
};
const WINDOWS_PROFILES = buildDesktopProfiles();
const LINUX_PROFILES = buildDesktopProfiles([[32, [64, 128, 192, 256]]]);
const ANDROID_ENTRY = [
  { cpu: 4, ram: 2 },
  { cpu: 4, ram: 3 },
  { cpu: 4, ram: 4 },
  { cpu: 8, ram: 2 },
  { cpu: 8, ram: 3 },
  { cpu: 8, ram: 4 }
];
const ANDROID_MID = [
  { cpu: 6, ram: 4 },
  { cpu: 8, ram: 4 },
  { cpu: 8, ram: 6 },
  { cpu: 8, ram: 8 },
  { cpu: 8, ram: 12 }
];
const ANDROID_FLAGSHIP = [
  { cpu: 8, ram: 8 },
  { cpu: 8, ram: 12 },
  { cpu: 8, ram: 16 },
  { cpu: 10, ram: 12 }
];
const ANDROID_PROFILES = dedupeProfiles([...ANDROID_ENTRY, ...ANDROID_MID, ...ANDROID_FLAGSHIP]);
const ANDROID_FLAGSHIP_RULES = [
  /^Samsung SM-[SFN]\d/i,
  // Galaxy S / Fold / Flip / Note
  /^vivo X\d/i,
  /^OPPO Find/i,
  /^OnePlus \d/i,
  /^ONEPLUS \d/i,
  /^Xiaomi \d/i,
  // 小米数字系列（Redmi 子品牌另计）
  /^Redmi K/i,
  /^POCO F/i,
  /^Google Pixel/i,
  /^iQOO \d/i,
  /^realme GT/i,
  /^Motorola Edge/i,
  /^ASUS (ROG|ZS|AI)/i,
  /^Blackshark/i,
  /^Lenovo (Legion|TB)/i,
  /^Nubia/i,
  /^ZTE /i,
  /^Sony /i,
  /^Sharp /i,
  /^8849 TANK/i,
  // 8849 TANK 系列为大电池三防旗舰
  /^Ulefone Armor/i,
  /^Doogee (S|V|N)/i
];
const ANDROID_MID_RULES = [
  /^Samsung SM-A/i,
  /^Samsung SM-M/i,
  /^Samsung SM-G/i,
  /^vivo (Y|V|S)\d/i,
  /^OPPO A\d/i,
  /^OPPO Reno/i,
  /^Redmi (Note|\d)/i,
  /^POCO [MX]/i,
  /^realme (C|\d)/i,
  /^Motorola Moto/i,
  /^OnePlus Nord/i,
  /^ONEPLUS Nord/i,
  /^Xiaomi (Mi|Redmi)/i,
  /^Infinix (Note|Hot|Zero)/i,
  /^Tecno (Camon|Phantom|Spark)/i,
  /^LGE (LM|L)/i,
  /^Huawei /i,
  /^Honor /i,
  /^Nokia [GX]\d/i,
  /^ASUS X\d/i,
  /^Micromax /i,
  /^Lava (Agni|Blaze)/i
];
const PLATFORM_POOLS = {
  ios: IOS_PROFILES,
  android: ANDROID_PROFILES,
  macos: MACOS_PROFILES,
  linux: LINUX_PROFILES,
  windows: WINDOWS_PROFILES
};
const DEFAULT_PLATFORM_KEY = "windows";
const platformKeyOf = (os) => {
  const key = (os || "").toLowerCase();
  if (key === "mac os" || key === "macintosh") return "macos";
  return PLATFORM_POOLS[key] ? key : DEFAULT_PLATFORM_KEY;
};
const narrowByDevice = (key, deviceName) => {
  const name = deviceName || "";
  if (!name) return void 0;
  if (key === "ios") {
    const fixed = IOS_DEVICE_HARDWARE[name];
    return fixed ? [fixed] : void 0;
  }
  if (key === "macos") {
    for (const prefix of Object.keys(MACOS_PROFILES_BY_PREFIX)) {
      if (name.startsWith(prefix)) return MACOS_PROFILES_BY_PREFIX[prefix];
    }
    return void 0;
  }
  if (key === "android") {
    if (ANDROID_FLAGSHIP_RULES.some((re) => re.test(name))) return ANDROID_FLAGSHIP;
    if (ANDROID_MID_RULES.some((re) => re.test(name))) return ANDROID_MID;
    return ANDROID_ENTRY;
  }
  return void 0;
};
const getHardwareProfilesForOS = (os, deviceName) => {
  const key = platformKeyOf(os);
  const base = PLATFORM_POOLS[key];
  const narrowed = narrowByDevice(key, deviceName);
  return narrowed && narrowed.length >= 2 ? narrowed : base;
};
const getHardwareProfileForDevice = (os, deviceName, rand = Math.random) => {
  const pool = getHardwareProfilesForOS(os, deviceName);
  return pool[Math.floor(rand() * pool.length)];
};
const gpuData = /* @__PURE__ */ JSON.parse('[{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000M (0x00000FFB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x00006798) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6400 (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001288) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046B3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"Radeon RX 570 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 570 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001B83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000406) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000 (0x00000FFE) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 (0x00000FC8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7600 (0x00007480) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R2 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 (0x00001D01) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 640 (0x00006987) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 4000 (0x00001EB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004688) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K6000 (0x0000103A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x000011C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x000011C0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770 (0x00001184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x0000130A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.15019.1005","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K420 (0x00000FF3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x00006798) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001288) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K600 (0x00000FFA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 8 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 (0x00001287) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"VMware","glRender":"VMware, VMware SVGA 3D Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C8D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 240 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046B3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A380 Graphics (0x000056A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7900 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 (0x000013BB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004688) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 500 (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 505 (0x00005A84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A780) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 8GB (0x00001FF0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046AA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7700 Series (0x00006837) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon R7 200 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 (0x00001CB6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 610M (0x00001506) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00001282) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Pro 5300 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP (0x00006FDF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R4 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11022.14001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 3000 (0x00001F36) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 4GB (0x00001FF2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"Radeon RX 550X Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 2 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 200 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A788) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon 520 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R6 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 570 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C8D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 470 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 Graphics (0x0000130F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11022.14001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000406) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"VMware","glRender":"VMware SVGA 3D Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A68) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 645 (0x00003EA6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E61) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C20) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon RX 580 2048SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1200 Laptop GPU (0x00001FBC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.12027.7000","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 5000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 615, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 with Max-Q Design (0x00001BE0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 655, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000A06) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., SKL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006658) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris Pro OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A9) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1200 Laptop GPU (0x00001FBC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 655, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 650, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 640, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 615, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 6100, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., SKL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Pro Graphics 6200, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine (1x6x8 (fused) LP, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 617, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 4000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 5000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., KBL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 617, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris Pro OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., KBL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Pro Graphics 6200, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Pro Graphics 6200, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., KBL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine (1x6x8 (fused) LP, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 650, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 4000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 617, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 617, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 640, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine (1x6x8 (fused) LP, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 6100, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 615, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 4000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 540 (0x00001926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 655, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000402) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 640, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 650, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 645 (0x000011C4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001C03) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"Radeon RX 570 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BCA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.12027.7000","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 (0x00001FB0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine (1x6x8 (fused) LP, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) Graphics (0x000015E7) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006837) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00001315) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K6000 (0x0000103A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A770 Graphics (0x000056A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 240 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., SKL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 4000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C8D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R4 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 8 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P400 (0x00001CB3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A770 Graphics (0x000056A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 555 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX TITAN (0x00001005) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 640, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A9) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., KBL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001286) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 (0x00002531) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7770 GHz Edition (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00000FC2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 3000 (0x00001F36) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K420 (0x00000FF3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C20) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x00001185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K3100M (0x000011B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005906) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x0000040A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 260 (0x0000665C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005921) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 680 (0x00001180) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 430 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) Graphics (0x000015E7) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001B84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046B3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13023.4001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"Radeon Pro 555 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 5000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2200 (0x00001C31) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R6 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E61) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005921) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 (0x00001FB0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 2 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX 2000 Ada Generation Laptop GPU (0x000028B8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000406) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000M (0x00000FFB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6500 XT (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 670 (0x00001189) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00008A56) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x000011C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 650, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 500 (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001286) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 (0x00002531) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00000FC2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A720) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000412) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) Graphics (0x00007D55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., SKL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 645 (0x000011C4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A720) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 (0x000013BB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 6100, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 (0x00001D01) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2200 (0x00001436) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris Pro OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00000FC2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2200 (0x00001436) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BC4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000412) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046A3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.15019.1005","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX560XT Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11on12 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 6100, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7600 (0x00007480) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2000 (0x00001C30) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 550 (0x00001927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 655, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 (0x000013BC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006819) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K6000 (0x0000103A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003EA1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe MAX 100 Graphics (0x00004909) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 12GB (0x00002571) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6600 (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 2 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 750M (0x00000FE4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046AA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000M (0x000013B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6500 XT (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A68) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BC4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A52) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 635 (0x00001280) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000 (0x00000FFE) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000087CA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon VII (0x000066AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001BE1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P400 (0x00001CB3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x00009A49) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C8D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 505 (0x00005A84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Ti (0x000011C6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E90) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E90) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 (0x00001B80) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX590 GME (0x00006FDF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 605 (0x00003184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 650M (0x00000FD5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000416) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 (0x00001FB0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K420 (0x00000FF3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x000011C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe MAX 100 Graphics (0x00004909) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E93) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 (0x0000591C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BCA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7639","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A51) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P630 (0x0000591D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 540 (0x00001926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6600 (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 765M (0x000011E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 760M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series (0x00006617) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) HD 8330E (0x00009833) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004688) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series Graphics (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00008A56) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 (0x0000128B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 8330 (0x00009832) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B21) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 (0x00001CB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004626) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD 15DD Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001B84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7700 Series (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 340X (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 635 (0x00001280) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 (0x00003EA5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7770 GHz Edition (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Pro Graphics 6200, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 5500 XT (0x00007340) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 (0x00001B80) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000A06) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x0000130A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 780M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M5000 (0x000013F0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000468B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 12GB (0x00002571) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 500 (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 645 (0x00003EA6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 (0x00001FB0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 640 (0x00006987) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770 (0x00001184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 (0x00001287) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"Radeon (TM) RX 480 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A380 Graphics (0x000056A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00001606) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series (0x00006617) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001B81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 5000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046A3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K600 (0x00000FFA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E93) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000402) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x0000040A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006819) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"Radeon RX 560 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A750 Graphics (0x000056A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000M (0x00000FFB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 2 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti with Max-Q Design (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 590 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005921) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A16) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660M (0x00000FD4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 with Max-Q Design (0x00001BE0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 (0x00001CB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00001606) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000M (0x000013B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon Pro WX 3100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660M (0x00000FD4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, Radeon 520 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 (0x00003EA5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 260 (0x0000665C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Pro Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Ti (0x00001B82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.11030.22001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001B83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2000 (0x00001C30) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001B83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 Graphics (0x00001313) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 (0x00001CB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 (0x00000FC8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000412) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 (0x00001D01) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 605 (0x00003184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7900 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B21) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, Radeon RX560XT Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A51) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001286) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 615, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 (0x00001CB6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x00009850) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (192-bit) (0x0000118E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 640 (0x00005926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Plus Graphics 650 (0x00005927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00009BA8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6650 XT (0x000073EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00001315) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028E1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 635 (0x00001280) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris Pro OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon R7 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K3100M (0x000011B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 460 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 555 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 580 (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BCA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 with Max-Q Design (0x00001BE0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004628) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001B83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A5A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003EA1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 with Max-Q Design (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 750M (0x00000FE4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000M (0x00000FFB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 8GB (0x00001FF0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 590 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD 15DD Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX 2000 Ada Generation Laptop GPU (0x000028B8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 610M (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004628) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M1000M (0x000013B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon 760M Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2200 (0x00001C31) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A780) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005906) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 (0x0000128B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 240 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001288) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R2 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046AA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 580 (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 with Max-Q Design (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe MAX 100 Graphics (0x00004909) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 4GB (0x00001FF2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 (0x0000591E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E93) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 640 (0x00005926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon VII (0x000066AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 (0x00003185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BC4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R4 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 250 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K4000 (0x000011FA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00009BA8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 680 (0x00001180) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x000011C0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M1000M (0x000013B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Pro Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 965M (0x00001427) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 (0x00001287) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6650 XT (0x000073EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Ti (0x00001183) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K600 (0x00000FFA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000416) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 (0x000013BB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 with Max-Q Design (0x00001BE0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.11030.22001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E71) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 (0x00003EA5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 12GB (0x00002571) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Ti (0x000011C6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 (0x00001287) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A5000 (0x00002231) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000416) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2000 (0x00001C30) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.12027.7000","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.15019.1005","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11on12 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001288) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000402) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 645 (0x00003EA6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M4000 (0x000013F1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B21) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 500 (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 560 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P530 (0x0000191D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P4000 (0x00001BB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K3100M (0x000011B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7639","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A68) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD Radeon Pro WX 3100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00001282) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 780M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P4000 (0x00001BB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P530 (0x0000191D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6700 (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000406) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 (0x0000128B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 640 (0x00005926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX TITAN (0x00001005) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) Graphics (0x00007D55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 780 (0x00001004) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 460 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 200 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x00009850) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (0x00001187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A5A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BCA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Pro Graphics 580 (0x0000193B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x00000FC6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 680M (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000 (0x00001430) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6600 XT (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A770 Graphics (0x000056A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A5A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti with Max-Q Design (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Plus Graphics 650 (0x00005927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00001282) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 (0x00003185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 3000 (0x00001F36) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A16) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7E Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series Graphics (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (0x00001187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 8330 (0x00009832) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00001284) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660M (0x00000FD4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K3100M (0x000011B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000468B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (192-bit) (0x0000118E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004628) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 760M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x00000FC6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Pro WX 3100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770 (0x00001184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x0000040A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A16) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028E1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6700 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001C02) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Pro Graphics 580 (0x0000193B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 Graphics (0x0000130F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6400 (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) Graphics (0x00007D55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 550 (0x00001927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M5000 (0x000013F0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K4000 (0x000011FA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A750 Graphics (0x000056A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x00001185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A788) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00008A56) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A720) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 610M (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11on12 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P400 (0x00001CB3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.11030.22001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti with Max-Q Design (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x000067B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 (0x0000591E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX 2000 Ada Generation Laptop GPU (0x000028B8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001BA1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A720) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 550 (0x00001927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006658) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Ti BOOST (0x000011C2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 (0x0000162B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00001606) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2200 (0x000013BA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 670 (0x00001189) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004626) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 965M (0x00001427) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P4000 (0x00001BB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006837) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 2 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x0000040A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 (0x00001B80) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 with Max-Q Design (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 765M (0x000011E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00001284) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 605 (0x00003184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 250 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2050 (0x000025AD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000 (0x00001430) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13023.4001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P530 (0x0000191D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon RX 6750 XT Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A721) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A780) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E90) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000087CA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7E Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX TITAN (0x00001005) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B41) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 4000 (0x00001EB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A78) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C20) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon 760M Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 765M (0x000011E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 (0x0000591E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 750M (0x00000FE4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Ti (0x00001B82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 660M (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 (0x0000591C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 (0x00003185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7700 Series (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 (0x00002531) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A78) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x00009A49) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7800 Series (0x00006819) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M4000 (0x000013F1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A52) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x00001185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti with Max-Q Design (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560X (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 580X (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A750 Graphics (0x000056A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 340X (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 / HD 7900 Series (0x00006798) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (192-bit) (0x0000118E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon Pro 5300 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000468B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 560 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (0x00001187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x00000FC6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A380 Graphics (0x000056A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 505 (0x00005A84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 765M (0x000011E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K420 (0x00000FF3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000A06) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E71) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000087CA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Pro 5300 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00001282) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P400 (0x00001CB3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 4000 (0x00001EB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A78) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A380 Graphics (0x000056A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe MAX 100 Graphics (0x00004909) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2050 (0x000025AD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 (0x00001CB6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A788) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Ti (0x00001183) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 670 (0x00001189) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M5000 (0x000013F0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13023.4001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00000FC2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A16) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (0x00001187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00001284) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 4GB (0x00001FF2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX TITAN (0x00001005) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BA4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 (0x00000FC8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 (0x0000591C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 (0x000013BC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP (0x00006FDF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2050 (0x000025AD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770M (0x000011E0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 660M (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 8GB (0x00001FF0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560X (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x000011C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A51) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001C02) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 680 (0x00001180) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x00000FC6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K4000 (0x000011FA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P630 (0x0000591D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"ARM","glRender":"Mali-G57 MC3","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)650","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno 640","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno 540","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)640","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"ARM","glRender":"Mali-G715-Immortalis MC11","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)730","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)630","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"ARM","glRender":"Mali-400 MP","gpuVendor":"arm","gpuArch":"utgard"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)660","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)540","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)620","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)506","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno(TM)505","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno 618","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"X.Org","glRender":"AMD Radeon RX 7900 XTX (gfx1100, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"X.Org","glRender":"AMD Radeon Vega 8 (vangogh, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"gcn-5"},{"glVendor":"nouveau","glRender":"NV117","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce GTX 1650/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 3060/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 4070/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA Corporation","glRender":"Quadro P2000/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Apple Inc.","glRender":"Apple GPU","gpuVendor":"Apple","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046B3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 240 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1069","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000M (0x00000FFB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4080 Laptop GPU (0x000027E0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Pro 5300 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002560) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2060 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7196","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001E89) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00001282) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti with Max-Q Design (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P4000 (0x00001BB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon RX 580 2048SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6400 (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4835","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon R7 200 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E71) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 (0x00009BC8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6700 (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4060 Ti (0x00002803) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001F15) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2000 (0x00000FFE) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A788) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 (0x00001D01) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046A3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 5700 XT (0x0000731F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M5000 (0x000013F0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7196","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 710 (0x00004693) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x00006798) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_0 ps_4_0, D3D11-21.21.13.4201","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x000011C0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NULL","glRender":"RDPDD Chained DD Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll-10.18.10.4226","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 5100 (0x00000A2E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 OEM (0x00002508) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001F03) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001638) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 (0x00001CB6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004E61) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 640 (0x00006987) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-10.18.14.5074","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8783","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 Ti (0x00001E04) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A52) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 (0x00002216) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 (0x0000041E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 200 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Pro Graphics 5200 (0x00000D26) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.13031.18002","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 640 (0x00000FC0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 (0x00001E87) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001288) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9415","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 745 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 765M (0x000011E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 260 (0x0000665C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7263","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 (0x00002184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 500 (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 SUPER (0x00001F06) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9466","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1273","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9415","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP (0x00006FDF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Ti (0x00002414) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 5700 (0x0000731F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 (0x00002488) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon 520 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 960 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-24.21.13.9764","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C8D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00005A85) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 580 (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5500 (0x00001616) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 960 (0x00001401) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 510 (0x00001906) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002520) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 570 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R4 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Laptop GPU (0x000025E2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 (0x00001916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K600 (0x00000FFA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5500 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.5107","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 750 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K610M Direct3D11 vs_5_0 ps_5_0, D3D11-25.21.14.2531","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 680M (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 220 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 (0x00001912) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7600 (0x00007480) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 (0x00001287) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 (0x000013BB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8783","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000402) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 (0x00001E82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Pro Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"Radeon RX 570 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Ti Laptop GPU (0x000025A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 970 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7E Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Laptop GPU (0x0000249D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.5127","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009851) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 540 (0x00001926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 with Max-Q Design (0x00001BE0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R2 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 770 (0x00004680) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 (0x00000FC8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 430 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001B83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K6000 (0x0000103A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006819) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x000022B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1371","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7263","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004688) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4454","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) Graphics (0x00007D55) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 (0x00002582) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 (0x00001F02) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX 560 Series (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7700 Series (0x00006837) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13023.4001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 Ti (0x00002192) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4070 Laptop GPU (0x00002860) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770 (0x00001184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x000011C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 4000 (0x00001EB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 770 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 5600 XT (0x0000731F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 2 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4454","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 12GB (0x00002571) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E93) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 5000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon 760M Graphics (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 (0x00002206) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9749","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Ti (0x00002482) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 (0x00001F07) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000406) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 745 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 540 (0x00001926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB (0x00001C03) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 5500 XT (0x00007340) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C8C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3090 Ti (0x00002203) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x0000164C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11-21.21.13.6936","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1650 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 (0x00003E98) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001F08) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.12027.7000","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003E90) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 Ti (0x00001F95) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K420 (0x00000FF3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7323","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7111","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 350 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11-9.18.13.4475","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro 600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1404","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7141","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 (0x0000591B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x0000130A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Ti (0x000024C9) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A380 Graphics (0x000056A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe MAX 100 Graphics (0x00004909) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 980M (0x000013D7) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 505 (0x00005A84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Ti (0x00002489) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-24.21.13.9882","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 5500 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 580X (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 750 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-24.20.100.6345","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B21) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046AA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 (0x00004682) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7263","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1650 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 240 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001F11) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 (0x000013BC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4060 Ti (0x00002805) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.15.4279","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 (0x00004692) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A78B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD Radeon R7 240 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 (0x00001C91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 (0x00002503) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 8 Processor Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 (0x00001185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 SUPER (0x00002187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00001315) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 5100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) G41 Express Chipset Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD 760G Direct3D9Ex vs_3_0 ps_3_0, atiumd64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 660M (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 750M (0x00000FE4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9466","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A2000 (0x00002531) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8729","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7800 XT (0x0000747E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.15019.1005","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4578","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A780) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00003EA0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 (0x00002507) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 Ti (0x00001E07) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 960M (0x0000139B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 550 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 (0x00001B80) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro RTX 3000 (0x00001F36) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M1000M (0x000013B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 580 2048SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.15.4279","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6650 XT (0x000073EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A720) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2200 (0x00001C31) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 980 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3358","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 6100 (0x0000162B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 960 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.15019.1005","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 8GB (0x00001FF0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.11030.22001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A9) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"VMware","glRender":"VMware, VMware SVGA 3D Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"vmware","gpuArch":"vmware-svga"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon VII (0x000066AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F9D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Pro Graphics 5200 (0x00000D22) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 515 (0x0000191E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 655 (0x00003EA5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7900 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 250 (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00002188) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00001606) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 635 (0x00001280) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 770 (0x0000A780) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 460 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001BE1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 960 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 Graphics (0x00001313) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 5GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A68) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon Pro WX 3100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11022.14001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 SUPER (0x000021C4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006837) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 SUPER (0x00001F47) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD Radeon Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8853","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 610M (0x00001506) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7263","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX TITAN (0x00001005) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4070 (0x00002786) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11022.14001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1069","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 550 (0x00001927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 Ti (0x00002191) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 SUPER (0x00001E84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T400 4GB (0x00001FF2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 (0x00001C20) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x00009A49) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 3000 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000087CA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7900 XTX (0x0000744C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 960 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 2 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 (0x00002544) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Laptop GPU (0x000025A2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7637","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX560XT Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11on12 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7770 GHz Edition (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4080 (0x00002704) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-9.18.13.4419","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7111","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3430","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 3000 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 960 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3070 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 7900 XT (0x0000744C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll-27.20.20913.2000","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-24.21.13.9882","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 (0x00003E91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5000 (0x00000A26) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5500 Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 645 (0x00003EA6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series (0x000067FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1659","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9955","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4835","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 980 Ti (0x000017C8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 615 (0x0000591C) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 560X (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 680 (0x00001180) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX A5000 (0x00002231) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Laptop GPU (0x000024DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.13.6881","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3090 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA NVS 5100M Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1000 (0x00001FB0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 405 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4090 (0x00002684) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R6 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R4 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1404","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7111","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3200","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"Radeon RX 550X Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x00000A06) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-21.20.16.5164","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 470 Graphics (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550 (0x0000699F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 8330 (0x00009832) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2050 (0x000025AD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 6000 (0x00001626) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2070 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13023.4001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA T1200 Laptop GPU (0x00001FBC) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 645 (0x000011C4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Pro Graphics 580 (0x0000193B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, Radeon Pro 555 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001681) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004626) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F0A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1692","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P530 (0x0000191D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1191","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8682","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7700 Series (0x0000683D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 200 Series (0x00006658) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 (0x00002504) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 670 (0x00001189) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R7 Graphics (0x0000130F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.3383","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1631","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2200 (0x00001436) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 3000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.9135","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 980 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) Graphics (0x000015E7) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon RX 6750 XT Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 610M (0x0000164E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 380 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9466","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 705 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00003EA1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000412) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.5127","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00008A56) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4060 (0x00002882) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"VMware","glRender":"VMware SVGA 3D Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"vmware","gpuArch":"vmware-svga"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660 Ti (0x00001183) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8682","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 550X Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x000046A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K3100M (0x000011B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3090 (0x00002204) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1659","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Graphics 550 (0x00001927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4463","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7642","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 (0x00001F51) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3050 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA T400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5751","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 Super (0x00001ED1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8984","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00000FC2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 10 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 (0x00001921) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6900 XT (0x000073AF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 2 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 605 (0x00003184) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon R9 270 1024SP Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M2 Ultra, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1273","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., KBL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R5 340X (0x00006610) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 615, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M2 Max, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M1 Pro, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M3, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 617, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 5000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Apple","glRender":"Apple, Apple M3 Pro, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M1, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Apple","glRender":"Apple, Apple M1, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 980 (0x0000161A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 550, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Apple","glRender":"Apple, Apple M1 Pro, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) UHD Graphics 630, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Apple","glRender":"Apple, Apple M2 Pro, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9466","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 645, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009B41) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 650, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BCA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 6100, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series Graphics (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Imagination Technologies","glRender":"PowerVR Rogue GE8320","gpuVendor":"","gpuArch":""},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 630, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti (0x00001380) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M1 Ultra, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Graphics 540, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 (0x00004C8B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M1, Version 13.0.1 (Build 22A400","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., SKL Graphics, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Apple","glRender":"Apple, Apple M3 Max, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel HD Graphics 4000 OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Laptop GPU Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Apple","glRender":"Apple, Apple M1 Max, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A770 Graphics (0x000056A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M2 Pro, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 5300, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Imagination Technologies","glRender":"PowerVR Rogue GE8322","gpuVendor":"","gpuArch":""},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 655, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 (0x00002484) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, Radeon (TM) RX 480 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 5500 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine (1x6x8 (fused) LP, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel Iris Pro OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Pro Graphics 6200, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000098E4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Imagination Technologies","glRender":"PowerVR Rogue GE8300","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3090 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce G210 Direct3D11 vs_4_1 ps_4_1, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 780 (0x00001004) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 515, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-21.20.16.5164","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 6000, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M1 Max, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.3430","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics 640, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) HD Graphics 530, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Imagination Technologies","glRender":"PowerVR Rogue GM9446","gpuVendor":"","gpuArch":""},{"glVendor":"Apple","glRender":"Apple, Apple M2, OpenGL 4.1","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Apple","glRender":"Apple, ANGLE Metal Renderer: Apple M3 Pro, Unspecified Version","gpuVendor":"apple","gpuArch":"common-3"},{"glVendor":"Intel Inc.","glRender":"Intel Inc., Intel(R) Iris(TM) Plus Graphics OpenGL Engine, OpenGL 4.1","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Imagination Technologies","glRender":"PowerVR Rogue GE8100","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x000046D1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7637","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Arc(TM) A750 Graphics (0x000056A1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Ti (0x000011C6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 950 (0x00001402) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 5500 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.5107","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13031.1001","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"ANGLE (Samsung Xclipse 940) on Vulkan 1.3.231","gpuVendor":"","gpuArch":""},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 Ti (0x00002182) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 / HD 7900 Series (0x00006798) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 (0x0000128B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x0000679A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"Radeon RX 570 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NULL","glRender":"NULL, RDPDD Chained DD Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll-10.18.10.4226","gpuVendor":"","gpuArch":""},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"ANGLE (Samsung Xclipse 920) on Vulkan 1.3.231","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 720 (0x00001286) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 (0x00005912) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 (0x00001CB1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Mobile Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-26.21.14.4250","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 SUPER (0x00001E81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001B81) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 10 Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.6911","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD 15DD Graphics (0x000015DD) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 (0x00003E92) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 6GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A721) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P400 (0x00001CB3) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 Ti (0x00002208) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 (0x00000FC6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 (0x00001F50) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005921) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A5A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 (0x00001381) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9864","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14038.0","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5067","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Google Inc.","glRender":"Google SwiftShader 4.1.0.7","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-8.15.10.2555","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 580 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4578","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon Pro 5300 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9565","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 5100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 (0x00009BC5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001B84) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-0.0.0.0","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics 640 (0x00005926) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Ti Laptop GPU (0x000025E0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 (0x00009BA8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005906) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 770M (0x000011E0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics (0x0000040A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 775M Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 430 (0x00006611) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R7 370 Series (0x00006811) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 750 (0x00004C8A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"amd-unknown"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5074","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.100.9955","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Graphics 550 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5300 (0x0000161E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4481","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8853","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 (0x00006613) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6500 XT (0x0000743F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R5 340 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 560 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 650M (0x00000FD5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 950M (0x0000139A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.12001.11014","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1034.6","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K4000 (0x000011FA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 520 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA RTX 2000 Ada Generation Laptop GPU (0x000028B8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 590 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BC4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"Radeon Pro 555 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"amd-unknown"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 (0x000024C7) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 with Max-Q Design (0x00001F12) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5057","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.5074","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6600 (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 570 Series (0x000067DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9565","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTS 450 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4050 Laptop GPU (0x000028E1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 560 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 510 (0x00001902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) R5 Graphics Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K1200 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P2000 (0x00001C30) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 with Max-Q Design (0x00001C60) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000M (0x000013B0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M2000 (0x00001430) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P3200 with Max-Q Design (0x00001BBB) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 (0x0000591E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004628) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 (0x00005902) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 5500 Direct3D9Ex vs_3_0 ps_3_0, aticfx64.dll","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, Radeon RX 560 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4600 (0x00000416) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 970 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 760M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7639","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Plus Graphics (0x00008A51) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX590 GME (0x00006FDF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) 780M (0x000015BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 970 (0x000013C2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13040.5001","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 6000 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1660 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A16) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3070 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 Ti (0x00002486) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4400 Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4414","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 (0x0000191B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1338","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 240 Series (0x00006617) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1371","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4550","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000468B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3050 Laptop GPU (0x000025A5) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Imagination Technologies","glRender":"PowerVR B-Series BXM-8-256","gpuVendor":"","gpuArch":""},{"glVendor":"Intel","glRender":"Intel(R) Iris(TM) Graphics 6100 Direct3D11 vs_5_0 ps_5_0, D3D11-20.19.15.4531","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1630 (0x00001F83) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd64.dll-9.17.10.4229","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7168","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x0000A7A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 Ti (0x00001B82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9664","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.14.4294","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"AMD","glRender":"AMD Radeon R5 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4400 Direct3D9Ex vs_3_0 ps_3_0, igdumdim64.dll-10.18.14.5074","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 510 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family (0x00000A1E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Mobile Intel(R) 4 Series Express Chipset Family Direct3D9Ex vs_3_0 ps_3_0, igdumdx32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M4000 (0x000013F1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R3 Graphics (0x00009850) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4973","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5638","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11-9.18.13.4475","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce 605 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 3 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.1020.1","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics P630 (0x0000591D) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 730 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.1999","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 710 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7381","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 440 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1660 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 650 Ti BOOST (0x000011C2) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 3GB (0x00001C02) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) HD 8330E (0x00009833) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11044.4003","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD Radeon R7 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 615 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7639","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3060 (0x00002487) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce 210 Direct3D11 vs_4_1 ps_4_1, D3D11-9.18.13.4196","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.11030.22001","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6600 XT (0x000073FF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.9316","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7111","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.11026.19003","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2112","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 660M (0x00000FD4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) RX Vega 11 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 770 (0x00004690) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6800 XT (0x000073BF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4060 Laptop GPU (0x000028A0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 730 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.5671","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 720 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-10.18.13.5582","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8854","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11-26.21.14.3630","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 965M (0x00001427) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1060 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(R) Xe Graphics (0x00009A40) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro K2200 (0x000013BA) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"Radeon (TM) RX 480 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"amd-unknown"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Ti (0x00001C82) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6700 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1650 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1660 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1650 (0x00001F99) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 950 Direct3D11 vs_5_0 ps_5_0, D3D11-21.21.13.6936","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.13014.8","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) R9 370 series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 5500 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"Radeon RX 560 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Family Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4070 Ti (0x00002782) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD Radeon (TM) R9 370 Series Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) Iris(TM) Plus Graphics 650 (0x00005927) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009A78) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"AMD","glRender":"AMD, Radeon(TM) RX 460 Graphics (0x000067EF) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"NVIDIA","glRender":"NVIDIA Quadro P620 Direct3D11 vs_5_0 ps_5_0, D3D11-27.21.14.6589","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon RX 6750 XT Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 960 Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll-24.21.13.9764","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 350 Series (0x0000683F) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7986","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00004C8B) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.101.2111","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 970M (0x00001618) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (0x00001187) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 760 (192-bit) (0x0000118E) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Graphics (0x00001506) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 750 Ti Direct3D9Ex vs_3_0 ps_3_0, nvd3dumx.dll","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro P1000 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 (0x0000220A) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-27.20.100.8681","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 770 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1660 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics 600 (0x00003185) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 745 (0x00001382) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4821","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1340","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1660 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 620 (0x00005916) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon Pro WX 3100 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x00009BA4) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1050 Direct3D11 vs_5_0 ps_5_0, D3D11-23.21.13.8800","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel(R) UHD Graphics 620 Direct3D11 vs_5_0 ps_5_0, D3D11-23.20.16.4958","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 980 (0x000013C0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.4425","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"AMD","glRender":"AMD Radeon RX 5500 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 530 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics (0x0000A7A8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-26.20.100.7463","gpuVendor":"intel","gpuArch":"gen-8"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 4060 Laptop GPU (0x000028E0) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon HD 7800 Series (0x00006819) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 8 Graphics Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"Radeon RX550/550 Series Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.12027.7000","gpuVendor":"amd","gpuArch":"amd-unknown"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2060 SUPER Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.2698","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics 610 Direct3D11 vs_5_0 ps_5_0, D3D11-21.20.16.4528","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon(TM) Vega 3 Graphics (0x000015D8) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R9 200 Series (0x000067B1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon (TM) R9 380 Series (0x00006939) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 2070 Super with Max-Q Design (0x00001E91) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"Intel","glRender":"Intel(R) HD Graphics Direct3D9Ex vs_3_0 ps_3_0, igdumdim32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 1070 (0x00001BA1) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 630 (0x00001284) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"ANGLE (Samsung Xclipse 530) on Vulkan 1.3.231","gpuVendor":"","gpuArch":""},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce RTX 3080 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7212","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA","glRender":"NVIDIA GeForce GTX 1080 Direct3D11 vs_5_0 ps_5_0, D3D11-31.0.15.1694","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-10.18.10.5161","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel","glRender":"Intel, Intel(R) UHD Graphics Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.101.1122","gpuVendor":"intel","gpuArch":"gen-6"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 1030 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"Intel","glRender":"Intel, Intel(R) HD Graphics 4000 Direct3D9Ex vs_3_0 ps_3_0, igdumd32.dll","gpuVendor":"intel","gpuArch":"gen-7"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GT 740 Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA GeForce GTX 750 Ti Direct3D11 vs_5_0 ps_5_0, D3D11-30.0.14.7141","gpuVendor":"nvidia","gpuArch":"maxwell"},{"glVendor":"AMD","glRender":"AMD, AMD Radeon R7 Graphics (0x00009874) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"NVIDIA","glRender":"NVIDIA, NVIDIA Quadro M1200 (0x000013B6) Direct3D11 vs_5_0 ps_5_0, D3D11","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"Intel Open Source Technology Center","glRender":"Mesa Intel(R) UHD Graphics 620 (KBL GT2)","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Open Source Technology Center","glRender":"Mesa Intel(R) UHD Graphics 630 (CFL GT2)","gpuVendor":"intel","gpuArch":"gen-9"},{"glVendor":"Intel Open Source Technology Center","glRender":"Mesa Intel(R) Iris Plus Graphics (ICL GT2)","gpuVendor":"intel","gpuArch":"gen-11"},{"glVendor":"Intel Open Source Technology Center","glRender":"Mesa Intel(R) Xe Graphics (TGL GT2)","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"Intel Open Source Technology Center","glRender":"Mesa Intel(R) Arc(tm) A370M Graphics (DG2)","gpuVendor":"intel","gpuArch":"gen-12"},{"glVendor":"X.Org","glRender":"AMD Radeon RX 580 (polaris10, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"gcn-4"},{"glVendor":"X.Org","glRender":"AMD Radeon RX 5700 XT (navi10, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"rdna-1"},{"glVendor":"X.Org","glRender":"AMD Radeon RX 6700 XT (navi22, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"rdna-2"},{"glVendor":"X.Org","glRender":"AMD Radeon RX 7900 XTX (gfx1100, LLVM 16.0.6, DRM 3.57, 6.5.0-28-generic)","gpuVendor":"amd","gpuArch":"rdna-3"},{"glVendor":"X.Org","glRender":"AMD Radeon(TM) Vega 8 Graphics (raven, LLVM 15.0.7, DRM 3.54, 6.1.0-21-amd64)","gpuVendor":"amd","gpuArch":"gcn-5"},{"glVendor":"nouveau","glRender":"NV167","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce GTX 1060/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"pascal"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 2070/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"turing"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 3080/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"ampere"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 4090/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"NVIDIA Corporation","glRender":"NVIDIA GeForce RTX 4070 Ti/PCIe/SSE2","gpuVendor":"nvidia","gpuArch":"lovelace"},{"glVendor":"VMware, Inc.","glRender":"SVGA3D; build: RELEASE; LLVM;","gpuVendor":"vmware","gpuArch":"common-1"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 506","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 610","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 613","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 619","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 620","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 642L","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 644","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 650","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 660","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 710","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 720","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 725","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 730","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 732","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 735","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 740","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 750","gpuVendor":"qualcomm","gpuArch":"adreno-7xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 830","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 840","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 850","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 615","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"ARM","glRender":"Mali-G52 MC2","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G57 MC2","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G57 MC4","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G68","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G68 MC4","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G77 MC7","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G77 MC9","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G78","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G610","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G610 MC3","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G610 MC4","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G610 MC6","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G615 MC6","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G710","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G710 MC10","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G715","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G715-Immortalis MC10","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Immortalis-G720 MC12","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"Samsung Xclipse 530","gpuVendor":"","gpuArch":""},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"Samsung Xclipse 920","gpuVendor":"","gpuArch":""},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"Samsung Xclipse 940","gpuVendor":"","gpuArch":""},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"Samsung Xclipse 950","gpuVendor":"","gpuArch":""},{"glVendor":"Google Inc.","glRender":"Mali-G710 MP7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"Google Inc.","glRender":"Mali-G715 MC7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 302","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 304","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 306","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 308","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 320","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 330","gpuVendor":"qualcomm","gpuArch":"adreno-3xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 405","gpuVendor":"qualcomm","gpuArch":"adreno-4xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 420","gpuVendor":"qualcomm","gpuArch":"adreno-4xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 430","gpuVendor":"qualcomm","gpuArch":"adreno-4xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 504","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 505","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 508","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 509","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 510","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 512","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 530","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 540","gpuVendor":"qualcomm","gpuArch":"adreno-5xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 612","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 616","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 618","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 630","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 640","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 642","gpuVendor":"qualcomm","gpuArch":"adreno-6xx"},{"glVendor":"ARM","glRender":"Mali-T720","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-T760","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-T820","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-T830","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-T860","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-T880","gpuVendor":"arm","gpuArch":"midgard"},{"glVendor":"ARM","glRender":"Mali-G31","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G51","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G52","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G57","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G71","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G71 MC2","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G72","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G72 MP3","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G76","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G76 MC4","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G76 MC2","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G77","gpuVendor":"arm","gpuArch":"bifrost"},{"glVendor":"ARM","glRender":"Mali-G78 MP14","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G78 MP20","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G610 MC8","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G710 MP5","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G710 MP7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G710 MP8","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G715 MC4","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G715 MC7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G715-Immortalis MC7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G720 MP2","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G720 MP4","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G720 MP7","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G720 MC2","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Immortalis-G715","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Immortalis-G720","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Immortalis-G925","gpuVendor":"arm","gpuArch":"gen-5"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 810","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 825","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"Adreno (TM) 829","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"ANGLE (Qualcomm, Adreno (TM) 810, OpenGL ES 3.2)","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"ANGLE (Qualcomm, Adreno (TM) 825, OpenGL ES 3.2)","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"Qualcomm","glRender":"ANGLE (Qualcomm, Adreno (TM) 829, OpenGL ES 3.2)","gpuVendor":"qualcomm","gpuArch":"adreno-8xx"},{"glVendor":"ARM","glRender":"Mali-G1-Ultra MC12","gpuVendor":"arm","gpuArch":"gen-5"},{"glVendor":"ARM","glRender":"ANGLE (ARM, Mali-G1-Ultra MC12, OpenGL ES 3.2)","gpuVendor":"arm","gpuArch":"gen-5"},{"glVendor":"ARM","glRender":"Mali-G925-Immortalis MC12","gpuVendor":"arm","gpuArch":"gen-5"},{"glVendor":"ARM","glRender":"ANGLE (ARM, Mali-G925-Immortalis MC12, OpenGL ES 3.2)","gpuVendor":"arm","gpuArch":"gen-5"},{"glVendor":"ARM","glRender":"ANGLE (ARM, Mali-G720-Immortalis MC12, OpenGL ES 3.2)","gpuVendor":"arm","gpuArch":"valhall"},{"glVendor":"ARM","glRender":"Mali-G2-Ultra-NX MC16","gpuVendor":"arm","gpuArch":"gen-6"},{"glVendor":"Samsung Electronics Co., Ltd.","glRender":"Samsung Xclipse 960","gpuVendor":"samsung","gpuArch":"rdna-4"},{"glVendor":"Imagination Technologies","glRender":"PowerVR D-Series DXT-48-1536","gpuVendor":"imagination","gpuArch":"d-series"},{"glVendor":"Imagination Technologies","glRender":"PowerVR D-Series DXT-48-1536 MC16","gpuVendor":"imagination","gpuArch":"d-series"},{"glVendor":"Imagination Technologies","glRender":"PowerVR C-Series CXTP-48-1536 MC1","gpuVendor":"imagination","gpuArch":"c-series"}]');
const ALL_GPUS = gpuData;
const IOS_GPU_DEVICE = {
  glVendor: "Apple Inc.",
  glRender: "Apple GPU",
  gpuVendor: "Apple",
  gpuArch: "turing"
};
const normalizeOs = (os) => {
  const key = (os || "").toLowerCase();
  if (key === "mac os" || key === "macintosh") return "macos";
  return key;
};
const NON_LINUX_VENDORS = [
  "Apple",
  "Apple Inc.",
  "Intel Inc.",
  "ARM",
  "Qualcomm",
  "Imagination Technologies",
  "Samsung Electronics Co., Ltd.",
  "Google Inc.",
  "NULL"
];
const MAC_VENDORS = ["Apple", "Intel Inc.", "AMD"];
const MACOS_SILICON_WEIGHT = 0.85;
const isAppleSilicon = (gpu) => /Apple M\d/.test(gpu.glRender);
const ANDROID_VENDORS = [
  "ARM",
  "Qualcomm",
  "Imagination Technologies",
  "Samsung Electronics Co., Ltd.",
  "Google Inc."
];
const getGpuPoolForOS = (os) => {
  const key = normalizeOs(os);
  let pool;
  switch (key) {
    case "windows":
      pool = ALL_GPUS.filter(
        (g) => g.glRender.includes("Direct3D11") || g.glRender.includes("Direct3D9")
      );
      break;
    case "macos":
      pool = ALL_GPUS.filter(
        (g) => !g.glRender.includes("Direct3D") && MAC_VENDORS.includes(g.glVendor)
      );
      break;
    case "linux":
      pool = ALL_GPUS.filter(
        (g) => !g.glRender.includes("Direct3D") && !NON_LINUX_VENDORS.includes(g.glVendor)
      );
      break;
    case "android":
      pool = ALL_GPUS.filter((g) => ANDROID_VENDORS.includes(g.glVendor));
      break;
    case "ios":
      pool = [IOS_GPU_DEVICE];
      break;
    default:
      pool = ALL_GPUS;
      break;
  }
  return pool.length > 0 ? pool : ALL_GPUS;
};
const tierOf = (gpu) => {
  const r = gpu.glRender;
  if (r.includes("Xclipse")) {
    return /Xclipse (53|92)0/.test(r) ? "xclipse-recent" : "xclipse-current";
  }
  if (r.includes("PowerVR")) {
    return /PowerVR [DC]-Series/.test(r) ? "tensor-current" : "powervr-legacy";
  }
  if (r.includes("Adreno") || gpu.glVendor === "Qualcomm") {
    const n = Number(/Adreno\s*\(?TM\)?\s*(\d{3})/.exec(r)?.[1] ?? NaN);
    const arch = gpu.gpuArch;
    if (arch === "adreno-8xx" || n >= 800) return "adreno-current";
    if (n >= 740 && n < 800) return "adreno-recent";
    if (arch === "adreno-7xx" || n >= 700 && n < 740) return "adreno-prev";
    if (arch === "adreno-6xx" || arch === "adreno-5xx" || n >= 500 && n < 700) return "adreno-mid";
    return "adreno-legacy";
  }
  if (/Immortalis-G720|Mali-G720|Immortalis-G925|Mali-G925|Mali-G1-Ultra|Mali-G2-Ultra/.test(r)) {
    return "arm-current";
  }
  if (/Immortalis-G715|Mali-G715|Mali-G710/.test(r)) return "arm-recent";
  if (/Mali-G7[78]|Mali-G6|Mali-G5[27]|Mali-G68/.test(r)) return "arm-mid";
  return "arm-legacy";
};
const tiersWithin = (pool, tiers) => {
  const want = new Set(tiers);
  return pool.filter((g) => want.has(tierOf(g)));
};
const TIERS_FLAGSHIP_NEW = [
  "adreno-current",
  "adreno-recent",
  "arm-current",
  "xclipse-current",
  "tensor-current"
];
const TIERS_FLAGSHIP_OLD = [
  "adreno-prev",
  "adreno-recent",
  "arm-recent",
  "xclipse-recent"
];
const TIERS_MID = ["adreno-mid", "arm-mid"];
const TIERS_DEFAULT = ["adreno-mid", "arm-mid", "arm-legacy"];
const ANDROID_DEVICE_RULES = [
  // ---- 三星 ----
  // 注：机型库里三星存在**两套命名**并存 —— `Samsung SM-S928B`（代号）与
  // `Samsung Galaxy S24 Ultra`（产品名），两套都要覆盖，否则后者会落到中端档。
  { re: /^Samsung Galaxy S(?:2[4-9]|[3-9]\d)/i, tiers: TIERS_FLAGSHIP_NEW },
  // Galaxy S24 / S25 / S26
  { re: /^Samsung Galaxy S\d/i, tiers: TIERS_FLAGSHIP_OLD },
  // Galaxy S9 – S23
  { re: /^Samsung Galaxy Z (?:Fold|Flip)[5-7]/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Samsung Galaxy (?:Z|Note)\d/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^Samsung Galaxy [AMFJC]\d/i, tiers: TIERS_MID },
  { re: /^Samsung SM-S9[2-4]/i, tiers: TIERS_FLAGSHIP_NEW },
  // S24 / S25 / S26
  { re: /^Samsung SM-S9[01]/i, tiers: TIERS_FLAGSHIP_OLD },
  // S22 / S23
  { re: /^Samsung SM-S9/i, tiers: TIERS_FLAGSHIP_NEW },
  // 其余 SM-S9xx（S23 FE 等）
  { re: /^Samsung SM-F[789]/i, tiers: TIERS_FLAGSHIP_NEW },
  // Fold/Flip 3-7
  { re: /^Samsung SM-F[67]/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^Samsung SM-N9/i, tiers: TIERS_FLAGSHIP_OLD },
  // Note 20
  { re: /^Samsung SM-[AMG]/i, tiers: TIERS_MID },
  // Galaxy A / M / G
  { re: /^Samsung SM-S[1-8]/i, tiers: TIERS_MID },
  // A 系中端改型
  { re: /^Samsung /i, tiers: TIERS_MID },
  // 日版 / 运营商版等其它命名（SC-xx / SCGxx / X52X）
  // ---- Google Pixel ----
  { re: /^Google Pixel 1[01]/i, tiers: ["tensor-current"] },
  // Tensor G5 / G6
  { re: /^Google Pixel/i, tiers: ["arm-recent"] },
  // Tensor G1-G4：Mali-G78 / G710 / G715
  // ---- 小米系 ----
  { re: /^Xiaomi (1[4-9]|17)\b/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Xiaomi MIX (?:Fold|Flip) [3-9]/i, tiers: TIERS_FLAGSHIP_NEW },
  // MIX Fold 3/4、MIX Flip 1/2
  { re: /^Xiaomi (1[0-3])\b/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^Redmi K(?:[78]0|90)/i, tiers: TIERS_FLAGSHIP_NEW },
  // K70 / K80 / K90 系列
  { re: /^Redmi K[56]0/i, tiers: TIERS_FLAGSHIP_OLD },
  // K50 / K60
  { re: /^Redmi (Turbo|K[34]0)/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^POCO F[678]/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^POCO F[45]/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^(Xiaomi|Redmi|POCO)/i, tiers: TIERS_MID },
  // ---- vivo / iQOO ----
  { re: /^vivo X(?:[123]00|Fold[35])/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^vivo X/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^iQOO (?:1[2-9]|Neo(?:[89]|1[01])|Z[89]|Z10)/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^iQOO/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^vivo /i, tiers: TIERS_MID },
  // ---- OPPO / OnePlus / realme ----
  { re: /^OPPO Find (?:X[789]|N[35])/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^OPPO Find/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^(OnePlus|ONEPLUS) (?:1[2-5]|Ace)/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^(OnePlus|ONEPLUS) \d/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^realme GT(?:[5-7]|\s*[5-7])/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^realme GT/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^(OPPO|OnePlus|ONEPLUS|realme)/i, tiers: TIERS_MID },
  // ---- 其他旗舰线 ----
  { re: /^Honor Magic(?:[6-8]|V[2-5])/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Honor Magic/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^Honor /i, tiers: TIERS_MID },
  { re: /^Motorola [Ee]dge/i, tiers: TIERS_FLAGSHIP_OLD },
  { re: /^ASUS (ROG|ZS|AI)/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Blackshark/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Lenovo (Legion|TB)/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^(nubia|RedMagic|Meizu)/i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Sony /i, tiers: TIERS_FLAGSHIP_NEW },
  { re: /^Nokia [GX]\d/i, tiers: TIERS_MID },
  { re: /^LGE /i, tiers: TIERS_MID }
];
const getGpuCandidatesForDevice = (os, deviceName) => {
  const pool = getGpuPoolForOS(os);
  const name = deviceName || "";
  if (normalizeOs(os) !== "android" || !name) return pool;
  const rule = ANDROID_DEVICE_RULES.find((r) => r.re.test(name));
  const narrowed = tiersWithin(pool, rule ? rule.tiers : TIERS_DEFAULT);
  return narrowed.length >= 2 ? narrowed : pool;
};
const pickMacosGpu = (pool, rand) => {
  const silicon = pool.filter(isAppleSilicon);
  const legacy = pool.filter((g) => !isAppleSilicon(g));
  if (silicon.length === 0 || legacy.length === 0) {
    const only = silicon.length > 0 ? silicon : legacy.length > 0 ? legacy : pool;
    return only[Math.floor(rand() * only.length)];
  }
  const group = rand() < MACOS_SILICON_WEIGHT ? silicon : legacy;
  return group[Math.floor(rand() * group.length)];
};
const getGpuForDevice = (os, deviceName, rand = Math.random) => {
  if (normalizeOs(os) === "macos") return pickMacosGpu(getGpuPoolForOS(os), rand);
  const pool = getGpuCandidatesForDevice(os, deviceName);
  return pool[Math.floor(rand() * pool.length)];
};
class GPUFp {
  glVendor;
  glRender;
  gpuVendor;
  gpuArch;
  constructor(glVendor, glRender, gpuVendor, gpuArch) {
    this.glVendor = glVendor;
    this.glRender = glRender;
    this.gpuVendor = gpuVendor;
    this.gpuArch = gpuArch;
  }
}
const deviceAndroid_iOS_v2Data = /* @__PURE__ */ JSON.parse('[{"name":"iPhone 17 Pro Max","resolution":"450x976","ua_model":null,"ua_resolution":"1350*2928","platform":"iPhone","os":4,"id":0},{"name":"iPhone 17 Pro","resolution":"412x894","ua_model":null,"ua_resolution":"1236*2682","platform":"iPhone","os":4,"id":100},{"name":"iPhone 17 Plus","resolution":"440x956","ua_model":null,"ua_resolution":"1320*2868","platform":"iPhone","os":4,"id":101},{"name":"iPhone 17","resolution":"402x874","ua_model":null,"ua_resolution":"1206*2622","platform":"iPhone","os":4,"id":102},{"name":"iPhone 16 Pro Max","resolution":"440x956","ua_model":null,"ua_resolution":"1320*2868","platform":"iPhone","os":4,"id":1},{"name":"iPhone 16 Pro","resolution":"402x874","ua_model":null,"ua_resolution":"1206*2622","platform":"iPhone","os":4,"id":2},{"name":"iPhone 16 Plus","resolution":"430x932","ua_model":null,"ua_resolution":"1290*2796","platform":"iPhone","os":4,"id":3},{"name":"iPhone 16","resolution":"393x852","ua_model":null,"ua_resolution":"1179*2556","platform":"iPhone","os":4,"id":4},{"name":"iPhone 16e","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":5},{"name":"iPhone 15 Pro Max","resolution":"430x932","ua_model":null,"ua_resolution":"1290*2796","platform":"iPhone","os":4,"id":6},{"name":"iPhone 15 Pro","resolution":"393x852","ua_model":null,"ua_resolution":"1179*2556","platform":"iPhone","os":4,"id":7},{"name":"iPhone 15","resolution":"393x852","ua_model":null,"ua_resolution":"1179*2556","platform":"iPhone","os":4,"id":8},{"name":"iPhone 14 Pro Max","resolution":"430x932","ua_model":null,"ua_resolution":"1290*2796","platform":"iPhone","os":4,"id":9},{"name":"iPhone 14 Pro","resolution":"393x852","ua_model":null,"ua_resolution":"1179*2556","platform":"iPhone","os":4,"id":10},{"name":"iPhone 14","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":11},{"name":"iPhone SE 2","resolution":"375x667","ua_model":null,"ua_resolution":"1334*750","platform":"iPhone","os":4,"id":12},{"name":"iPhone 13 Pro","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":13},{"name":"iPhone 13","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":14},{"name":"iPhone 13 mini","resolution":"360x780","ua_model":null,"ua_resolution":"1080*2340","platform":"iPhone","os":4,"id":15},{"name":"iPhone 12 Pro Max","resolution":"428x926","ua_model":null,"ua_resolution":"1284*2778","platform":"iPhone","os":4,"id":16},{"name":"iPhone 12 Pro","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":17},{"name":"iPhone 12","resolution":"390x844","ua_model":null,"ua_resolution":"1170*2532","platform":"iPhone","os":4,"id":18},{"name":"iPhone 12 mini","resolution":"360x780","ua_model":null,"ua_resolution":"1080*2340","platform":"iPhone","os":4,"id":19},{"name":"iPhone 11 Pro","resolution":"375x812","ua_model":null,"ua_resolution":"1125*2436","platform":"iPhone","os":4,"id":20},{"name":"iPhone XS","resolution":"375x812","ua_model":null,"ua_resolution":"1125*2436","platform":"iPhone","os":4,"id":21},{"name":"iPhone X","resolution":"375x812","ua_model":null,"ua_resolution":"1125*2436","platform":"iPhone","os":4,"id":22},{"name":"iPhone 8 Plus","resolution":"414x736","ua_model":null,"ua_resolution":"1242*2208","platform":"iPhone","os":4,"id":23},{"name":"iPhone 8","resolution":"375x667","ua_model":null,"ua_resolution":"750*1334","platform":"iPhone","os":4,"id":24},{"name":"iPhone 7 Plus","resolution":"414x736","ua_model":null,"ua_resolution":"1242*2208","platform":"iPhone","os":4,"id":25},{"name":"iPhone 7","resolution":"375x667","ua_model":null,"ua_resolution":"750*1334","platform":"iPhone","os":4,"id":26},{"name":"iPhone 6 Plus","resolution":"414x736","ua_model":null,"ua_resolution":"1242*2208","platform":"iPhone","os":4,"id":27},{"name":"iPhone 6","resolution":"375x667","ua_model":null,"ua_resolution":"1334*750","platform":"iPhone","os":4,"id":28},{"name":"8849 TANK2","resolution":"360x783","ua_model":"TANK2","ua_resolution":"1080*2350","platform":"Linux armv8l","os":3,"id":29},{"name":"Alcatel 4065F","resolution":"360x704","ua_model":"4065F","ua_resolution":"720*1408","platform":"Linux armv8l","os":3,"id":30},{"name":"Alcatel 5002A","resolution":"360x672","ua_model":"5002A","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":31},{"name":"Alcatel 5002L","resolution":"360x672","ua_model":"5002L","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":32},{"name":"Alcatel 5007A","resolution":"360x684","ua_model":"5007A","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":33},{"name":"Alcatel 5029E","resolution":"360x684","ua_model":"5029E","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":34},{"name":"Alcatel 5029F","resolution":"360x684","ua_model":"5029F","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":35},{"name":"Alcatel 5030A","resolution":"360x684","ua_model":"5030A","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":36},{"name":"Alcatel 5033E","resolution":"320x592","ua_model":"5033E","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":37},{"name":"Alcatel 8092","resolution":"800x1232","ua_model":"8092","ua_resolution":"800*1232","platform":"Linux armv8l","os":3,"id":38},{"name":"Alcatel 9032T","resolution":"533x805","ua_model":"9032T","ua_resolution":"800*1208","platform":"Linux armv8l","os":3,"id":39},{"name":"Alcatel 9032W","resolution":"533x805","ua_model":"9032W","ua_resolution":"800*1208","platform":"Linux armv8l","os":3,"id":40},{"name":"Alcatel 9032Z","resolution":"533x805","ua_model":"9032Z","ua_resolution":"800*1208","platform":"Linux armv8l","os":3,"id":41},{"name":"ASUS I005DA","resolution":"360x592","ua_model":"ASUS_I005DA","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":42},{"name":"ASUS X00PD","resolution":"320x596","ua_model":"ASUS_X00PD","ua_resolution":"720*1341","platform":"Linux armv8l","os":3,"id":43},{"name":"ASUS X00TD","resolution":"360x592","ua_model":"ASUS_X00TD","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":44},{"name":"ASUS X01AD","resolution":"423x813","ua_model":"ASUS_X01AD","ua_resolution":"720*1383","platform":"Linux armv8l","os":3,"id":45},{"name":"ASUS X01BDA","resolution":"360x688","ua_model":"ASUS_X01BDA","ua_resolution":"1080*2066","platform":"Linux armv8l","os":3,"id":46},{"name":"ASUS Z01RD","resolution":"411x774","ua_model":"ASUS_Z01RD","ua_resolution":"1080*2033","platform":"Linux armv8l","os":3,"id":47},{"name":"Benco AE9010","resolution":"360x728","ua_model":"AE9010","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":48},{"name":"Benco AE9120","resolution":"360x776","ua_model":"AE9120","ua_resolution":"720*1552","platform":"Linux armv8l","os":3,"id":49},{"name":"Benco AE9950","resolution":"360x704","ua_model":"AE9950","ua_resolution":"720*1408","platform":"Linux armv8l","os":3,"id":50},{"name":"Benco AF9020","resolution":"360x681","ua_model":"AF9020","ua_resolution":"720*1362","platform":"Linux armv8l","os":3,"id":51},{"name":"Benco AH9910","resolution":"320x569","ua_model":"AH9910","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":52},{"name":"Blackshark SHARK KSR-H0","resolution":"360x592","ua_model":"SHARK KSR-H0","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":53},{"name":"Blackshark SHARK PRS-H0","resolution":"360x592","ua_model":"SHARK PRS-H0","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":54},{"name":"Blackview A55 Pro","resolution":"360x776","ua_model":"A55 Pro","ua_resolution":"720*1552","platform":"Linux armv8l","os":3,"id":55},{"name":"Blackview A80Plus","resolution":"360x707","ua_model":"A80Plus","ua_resolution":"720*1414","platform":"Linux armv8l","os":3,"id":56},{"name":"Blackview A95","resolution":"360x759","ua_model":"A95","ua_resolution":"720*1519","platform":"Linux armv8l","os":3,"id":57},{"name":"Blackview BV4900Pro","resolution":"320x592","ua_model":"BV4900Pro","ua_resolution":"720*1332","platform":"Linux armv8l","os":3,"id":58},{"name":"Blackview BV6300Pro","resolution":"423x831","ua_model":"BV6300Pro","ua_resolution":"720*1413","platform":"Linux armv8l","os":3,"id":59},{"name":"Blackview Tab 13","resolution":"800x1279","ua_model":"Tab 13","ua_resolution":"1200*1919","platform":"Linux armv8l","os":3,"id":60},{"name":"BLU B140DL","resolution":"360x592","ua_model":"B140DL","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":61},{"name":"BLU BOLD N2","resolution":"360x689","ua_model":"BOLD N2","ua_resolution":"1080*2068","platform":"Linux armv8l","os":3,"id":62},{"name":"BLU C5L 2020","resolution":"376x669","ua_model":"C5L 2020","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":63},{"name":"BLU C5 MAX","resolution":"320x592","ua_model":"C5 MAX","ua_resolution":"720*1332","platform":"Linux armv8l","os":3,"id":64},{"name":"BLU F91 5G","resolution":"360x736","ua_model":"F91 5G","ua_resolution":"1080*2210","platform":"Linux armv8l","os":3,"id":65},{"name":"BLU G33","resolution":"360x592","ua_model":"G33","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":66},{"name":"BLU G50","resolution":"360x592","ua_model":"G50","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":67},{"name":"BLU G50 Mega","resolution":"360x724","ua_model":"G50 Mega","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":68},{"name":"BLU G50 Mega 2022","resolution":"360x728","ua_model":"G50 Mega 2022","ua_resolution":"720*1457","platform":"Linux armv8l","os":3,"id":69},{"name":"BLU G50 Plus","resolution":"360x684","ua_model":"G50 Plus","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":70},{"name":"BLU G60","resolution":"360x706","ua_model":"G60","ua_resolution":"720*1412","platform":"Linux armv8l","os":3,"id":71},{"name":"BLU G70","resolution":"360x692","ua_model":"G70","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":72},{"name":"BLU G80","resolution":"360x726","ua_model":"G80","ua_resolution":"720*1453","platform":"Linux armv8l","os":3,"id":73},{"name":"BLU J9L","resolution":"320x592","ua_model":"J9L","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":74},{"name":"BLU M10L Pro","resolution":"581x882","ua_model":"M10L Pro","ua_resolution":"800*1214","platform":"Linux armv8l","os":3,"id":75},{"name":"BLU M8L","resolution":"360x592","ua_model":"M8L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":76},{"name":"BLU M8L 2022","resolution":"533x805","ua_model":"M8L 2022","ua_resolution":"800*1208","platform":"Linux armv8l","os":3,"id":77},{"name":"BLU M8L Plus","resolution":"400x592","ua_model":"M8L Plus","ua_resolution":"800*1184","platform":"Linux armv8l","os":3,"id":78},{"name":"CAT S22 FLIP","resolution":"320x426","ua_model":"S22 FLIP","ua_resolution":"480*640","platform":"Linux armv8l","os":3,"id":79},{"name":"CAT S62","resolution":"360x592","ua_model":"S62","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":80},{"name":"Coolpad 2041","resolution":"360x756","ua_model":"Coolpad_2041","ua_resolution":"720*1512","platform":"Linux armv8l","os":3,"id":81},{"name":"Coolpad cp3705A","resolution":"360x592","ua_model":"cp3705A","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":82},{"name":"Cricket EC1002","resolution":"411x858","ua_model":"EC1002","ua_resolution":"720*1502","platform":"Linux armv8l","os":3,"id":83},{"name":"Cricket EC211001","resolution":"360x592","ua_model":"EC211001","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":84},{"name":"Cricket EC211002","resolution":"411x839","ua_model":"EC211002","ua_resolution":"720*1469","platform":"Linux armv8l","os":3,"id":85},{"name":"Cricket U705AC","resolution":"360x592","ua_model":"U705AC","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":86},{"name":"Cubot KINGKONG 9","resolution":"387x783","ua_model":"KINGKONG 9","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":87},{"name":"Cubot NOTE 20 PRO","resolution":"360x731","ua_model":"NOTE 20 PRO","ua_resolution":"720*1462","platform":"Linux armv8l","os":3,"id":88},{"name":"DIALN G65","resolution":"360x714","ua_model":"G65","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":89},{"name":"DIALN X62","resolution":"360x712","ua_model":"X62","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":90},{"name":"DIALN X65","resolution":"360x720","ua_model":"X65","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":91},{"name":"Digicel DL4","resolution":"360x672","ua_model":"DL4","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":92},{"name":"DOOGEE X96Pro","resolution":"360x709","ua_model":"X96Pro","ua_resolution":"720*1418","platform":"Linux armv8l","os":3,"id":93},{"name":"Evertek M10","resolution":"320x592","ua_model":"M10","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":94},{"name":"GIONEE GIONEE P15","resolution":"360x723","ua_model":"GIONEE P15","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":95},{"name":"Google Pixel 2","resolution":"390x702","ua_model":"K","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":96},{"name":"Google Pixel 2 XL","resolution":"428x856","ua_model":"K","ua_resolution":"1440x2880","platform":"Linux armv8l","os":3,"id":97},{"name":"Google Pixel 3","resolution":"392x737","ua_model":"K","ua_resolution":"1080*2028","platform":"Linux armv8l","os":3,"id":98},{"name":"Google Pixel 3a","resolution":"392x759","ua_model":"K","ua_resolution":"1080*2088","platform":"Linux armv8l","os":3,"id":99},{"name":"Google Pixel 4","resolution":"393x830","ua_model":"K","ua_resolution":"1080*2280","platform":"Linux armv8l","os":3,"id":100},{"name":"Google Pixel 4a","resolution":"540x1170","ua_model":"K","ua_resolution":"1080x2340","platform":"Linux armv8l","os":3,"id":101},{"name":"Google Pixel 4a (5G)","resolution":"375x718","ua_model":"K","ua_resolution":"1080*2066","platform":"Linux armv8l","os":3,"id":102},{"name":"Google Pixel 4 XL","resolution":"480x1013","ua_model":"K","ua_resolution":"1440x3040","platform":"Linux armv8l","os":3,"id":103},{"name":"Google Pixel 5","resolution":"400x870","ua_model":"K","ua_resolution":"1080x2340","platform":"Linux armv8l","os":3,"id":104},{"name":"Google Pixel 5a","resolution":"376x835","ua_model":"K","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":105},{"name":"Google Pixel 6","resolution":"412x915","ua_model":"K","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":106},{"name":"Google Pixel 6a","resolution":"376x835","ua_model":"K","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":107},{"name":"Google Pixel 6 Pro","resolution":"376x835","ua_model":"K","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":108},{"name":"Google Pixel 7","resolution":"412x915","ua_model":"K","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":109},{"name":"Google Pixel 7a","resolution":"412x915","ua_model":"K","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":110},{"name":"Google Pixel 7 Pro","resolution":"412x892","ua_model":"K","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":111},{"name":"Hisense E50","resolution":"360x712","ua_model":"Hisense E50","ua_resolution":"720*1425","platform":"Linux armv8l","os":3,"id":112},{"name":"Hisense E50 128G","resolution":"360x712","ua_model":"Hisense E50 128G","ua_resolution":"720*1425","platform":"Linux armv8l","os":3,"id":113},{"name":"Hisense E50 Lite 64GB","resolution":"360x722","ua_model":"Hisense E50 Lite 64GB","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":114},{"name":"Hisense E50s 128GB","resolution":"360x722","ua_model":"Hisense E50s 128GB","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":115},{"name":"Hisense E60 Lite","resolution":"360x759","ua_model":"Hisense E60 Lite","ua_resolution":"720*1518","platform":"Linux armv8l","os":3,"id":116},{"name":"Hisense V40i","resolution":"360x728","ua_model":"Hisense V40i","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":117},{"name":"Hisense V40s","resolution":"360x722","ua_model":"Hisense V40s","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":118},{"name":"HTC U20 5G","resolution":"360x592","ua_model":"HTC U20 5G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":119},{"name":"Hyundai E603","resolution":"376x705","ua_model":"E603","ua_resolution":"480*899","platform":"Linux armv8l","os":3,"id":120},{"name":"Hyundai L622","resolution":"320x603","ua_model":"L622","ua_resolution":"720*1358","platform":"Linux armv8l","os":3,"id":121},{"name":"Infinix PR652B","resolution":"360x716","ua_model":"Infinix PR652B","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":122},{"name":"Infinix X612B","resolution":"360x706","ua_model":"Infinix X612B","ua_resolution":"720*1412","platform":"Linux armv8l","os":3,"id":123},{"name":"Infinix X625C","resolution":"360x670","ua_model":"Infinix X625C","ua_resolution":"720*1340","platform":"Linux armv8l","os":3,"id":124},{"name":"Infinix X626B","resolution":"360x592","ua_model":"Infinix X626B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":125},{"name":"Infinix X650","resolution":"360x752","ua_model":"Infinix X650","ua_resolution":"720*1504","platform":"Linux armv8l","os":3,"id":126},{"name":"Infinix X650C","resolution":"360x720","ua_model":"Infinix X650C","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":127},{"name":"Infinix X650D","resolution":"360x720","ua_model":"Infinix X650D","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":128},{"name":"Infinix X6511B","resolution":"360x722","ua_model":"Infinix X6511B","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":129},{"name":"Infinix X6512","resolution":"360x722","ua_model":"Infinix X6512","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":130},{"name":"Infinix X6515","resolution":"360x730","ua_model":"Infinix X6515","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":131},{"name":"Infinix X6516","resolution":"360x722","ua_model":"Infinix X6516","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":132},{"name":"Infinix X6517","resolution":"360x722","ua_model":"Infinix X6517","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":133},{"name":"Infinix X6525","resolution":"360x569","ua_model":"Infinix X6525","ua_resolution":"720*1139","platform":"Linux armv8l","os":3,"id":134},{"name":"Infinix X6526","resolution":"360x726","ua_model":"Infinix X6526","ua_resolution":"720*1452","platform":"Linux armv8l","os":3,"id":135},{"name":"Infinix X6528","resolution":"360x718","ua_model":"Infinix X6528","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":136},{"name":"Infinix X6528B","resolution":"360x718","ua_model":"Infinix X6528B","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":137},{"name":"Infinix X652A","resolution":"360x714","ua_model":"Infinix X652A","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":138},{"name":"Infinix X653C","resolution":"360x720","ua_model":"Infinix X653C","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":139},{"name":"Infinix X655C","resolution":"360x712","ua_model":"Infinix X655C","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":140},{"name":"Infinix X655D","resolution":"360x744","ua_model":"Infinix X655D","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":141},{"name":"Infinix X656","resolution":"360x744","ua_model":"Infinix X656","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":142},{"name":"Infinix X657","resolution":"360x720","ua_model":"Infinix X657","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":143},{"name":"Infinix X657B","resolution":"360x716","ua_model":"Infinix X657B","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":144},{"name":"Infinix X657C","resolution":"360x716","ua_model":"Infinix X657C","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":145},{"name":"Infinix X659B","resolution":"360x716","ua_model":"Infinix X659B","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":146},{"name":"Infinix X660B","resolution":"360x780","ua_model":"Infinix X660B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":147},{"name":"Infinix X660C","resolution":"360x732","ua_model":"Infinix X660C","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":148},{"name":"Infinix X662","resolution":"600x1277","ua_model":"Infinix X662","ua_resolution":"1080*2300","platform":"Linux armv8l","os":3,"id":149},{"name":"Infinix X662B","resolution":"360x718","ua_model":"Infinix X662B","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":150},{"name":"Infinix X663","resolution":"360x592","ua_model":"Infinix X663","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":151},{"name":"Infinix X663B","resolution":"360x764","ua_model":"Infinix X663B","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":152},{"name":"Infinix X663C","resolution":"360x763","ua_model":"Infinix X663C","ua_resolution":"1080*2291","platform":"Linux armv8l","os":3,"id":153},{"name":"Infinix X665","resolution":"360x592","ua_model":"Infinix X665","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":154},{"name":"Infinix X665B","resolution":"360x722","ua_model":"Infinix X665B","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":155},{"name":"Infinix X665E","resolution":"360x722","ua_model":"Infinix X665E","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":156},{"name":"Infinix X668","resolution":"360x722","ua_model":"Infinix X668","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":157},{"name":"Infinix X669","resolution":"360x722","ua_model":"Infinix X669","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":158},{"name":"Infinix X669C","resolution":"360x730","ua_model":"Infinix X669C","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":159},{"name":"Infinix X669D","resolution":"360x722","ua_model":"Infinix X669D","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":160},{"name":"Infinix X670","resolution":"360x592","ua_model":"Infinix X670","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":161},{"name":"Infinix X671","resolution":"360x763","ua_model":"Infinix X671","ua_resolution":"1080*2291","platform":"Linux armv8l","os":3,"id":162},{"name":"Infinix X6710","resolution":"360x724","ua_model":"Infinix X6710","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":163},{"name":"Infinix X6711","resolution":"360x744","ua_model":"Infinix X6711","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":164},{"name":"Infinix X671B","resolution":"360x724","ua_model":"Infinix X671B","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":165},{"name":"Infinix X672","resolution":"360x724","ua_model":"Infinix X672","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":166},{"name":"Infinix X6731","resolution":"360x724","ua_model":"Infinix X6731","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":167},{"name":"Infinix X6731B","resolution":"360x724","ua_model":"Infinix X6731B","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":168},{"name":"Infinix X6739","resolution":"360x724","ua_model":"Infinix X6739","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":169},{"name":"Infinix X675","resolution":"430x867","ua_model":"Infinix X675","ua_resolution":"1080*2175","platform":"Linux armv8l","os":3,"id":170},{"name":"Infinix X676B","resolution":"360x763","ua_model":"Infinix X676B","ua_resolution":"1080*2291","platform":"Linux armv8l","os":3,"id":171},{"name":"Infinix X676C","resolution":"360x716","ua_model":"Infinix X676C","ua_resolution":"1080*2148","platform":"Linux armv8l","os":3,"id":172},{"name":"Infinix X677","resolution":"360x724","ua_model":"Infinix X677","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":173},{"name":"Infinix X678B","resolution":"360x724","ua_model":"Infinix X678B","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":174},{"name":"Infinix X680","resolution":"360x772","ua_model":"Infinix X680","ua_resolution":"720*1544","platform":"Linux armv8l","os":3,"id":175},{"name":"Infinix X680B","resolution":"360x740","ua_model":"Infinix X680B","ua_resolution":"720*1480","platform":"Linux armv8l","os":3,"id":176},{"name":"Infinix X6810","resolution":"360x784","ua_model":"Infinix X6810","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":177},{"name":"Infinix X6811","resolution":"360x764","ua_model":"Infinix X6811","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":178},{"name":"Infinix X6811B","resolution":"360x764","ua_model":"Infinix X6811B","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":179},{"name":"Infinix X6812","resolution":"360x736","ua_model":"Infinix X6812","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":180},{"name":"Infinix X6812B","resolution":"360x736","ua_model":"Infinix X6812B","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":181},{"name":"Infinix X6815C","resolution":"360x784","ua_model":"Infinix X6815C","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":182},{"name":"Infinix X6815D","resolution":"360x784","ua_model":"Infinix X6815D","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":183},{"name":"Infinix X6816","resolution":"360x736","ua_model":"Infinix X6816","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":184},{"name":"Infinix X6816C","resolution":"423x922","ua_model":"Infinix X6816C","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":185},{"name":"Infinix X6816D","resolution":"360x736","ua_model":"Infinix X6816D","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":186},{"name":"Infinix X6817","resolution":"360x736","ua_model":"Infinix X6817","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":187},{"name":"Infinix X6817B","resolution":"360x784","ua_model":"Infinix X6817B","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":188},{"name":"Infinix X6819","resolution":"360x736","ua_model":"Infinix X6819","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":189},{"name":"Infinix X6820","resolution":"360x764","ua_model":"Infinix X6820","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":190},{"name":"Infinix X6821","resolution":"360x724","ua_model":"Infinix X6821","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":191},{"name":"Infinix X6823","resolution":"360x736","ua_model":"Infinix X6823","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":192},{"name":"Infinix X6823C","resolution":"360x736","ua_model":"Infinix X6823C","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":193},{"name":"Infinix X6825","resolution":"360x736","ua_model":"Infinix X6825","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":194},{"name":"Infinix X6826","resolution":"390x807","ua_model":"Infinix X6826","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":195},{"name":"Infinix X6826C","resolution":"449x929","ua_model":"Infinix X6826C","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":196},{"name":"Infinix X6827","resolution":"360x744","ua_model":"Infinix X6827","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":197},{"name":"Infinix X682B","resolution":"360x732","ua_model":"Infinix X682B","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":198},{"name":"Infinix X682C","resolution":"360x732","ua_model":"Infinix X682C","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":199},{"name":"Infinix X683","resolution":"360x732","ua_model":"Infinix X683","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":200},{"name":"Infinix X6831","resolution":"360x592","ua_model":"Infinix X6831","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":201},{"name":"Infinix X6832","resolution":"360x744","ua_model":"Infinix X6832","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":202},{"name":"Infinix X6833B","resolution":"360x522","ua_model":"Infinix X6833B","ua_resolution":"1080*1566","platform":"Linux armv8l","os":3,"id":203},{"name":"Infinix X6835","resolution":"360x744","ua_model":"Infinix X6835","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":204},{"name":"Infinix X6835B","resolution":"360x744","ua_model":"Infinix X6835B","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":205},{"name":"Infinix X6836","resolution":"360x744","ua_model":"Infinix X6836","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":206},{"name":"Infinix X6837","resolution":"340x700","ua_model":"Infinix X6837","ua_resolution":"1080*2225","platform":"Linux armv8l","os":3,"id":207},{"name":"Infinix X6853","resolution":"320x649","ua_model":"Infinix X6853","ua_resolution":"1080*2193","platform":"Linux armv8l","os":3,"id":208},{"name":"Infinix X687","resolution":"360x732","ua_model":"Infinix X687","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":209},{"name":"Infinix X688B","resolution":"360x736","ua_model":"Infinix X688B","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":210},{"name":"Infinix X689","resolution":"360x784","ua_model":"Infinix X689","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":211},{"name":"Infinix X689B","resolution":"360x736","ua_model":"Infinix X689B","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":212},{"name":"Infinix X689C","resolution":"360x784","ua_model":"Infinix X689C","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":213},{"name":"Infinix X689D","resolution":"360x736","ua_model":"Infinix X689D","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":214},{"name":"Infinix X689F","resolution":"360x784","ua_model":"Infinix X689F","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":215},{"name":"Infinix X690","resolution":"360x592","ua_model":"Infinix X690","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":216},{"name":"Infinix X690B","resolution":"360x732","ua_model":"Infinix X690B","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":217},{"name":"Infinix X692","resolution":"360x732","ua_model":"Infinix X692","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":218},{"name":"Infinix X693","resolution":"360x736","ua_model":"Infinix X693","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":219},{"name":"Infinix X695","resolution":"360x736","ua_model":"Infinix X695","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":220},{"name":"Infinix X697","resolution":"360x784","ua_model":"Infinix X697","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":221},{"name":"iQOO I2011","resolution":"392x809","ua_model":"I2011","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":222},{"name":"iQOO I2012","resolution":"360x592","ua_model":"I2012","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":223},{"name":"iQOO I2018","resolution":"399x813","ua_model":"I2018","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":224},{"name":"iQOO I2019","resolution":"392x818","ua_model":"I2019","ua_resolution":"1080*2252","platform":"Linux armv8l","os":3,"id":225},{"name":"iQOO I2126","resolution":"392x842","ua_model":"I2126","ua_resolution":"1080*2316","platform":"Linux armv8l","os":3,"id":226},{"name":"iQOO I2127","resolution":"392x851","ua_model":"I2127","ua_resolution":"1080*2342","platform":"Linux armv8l","os":3,"id":227},{"name":"iQOO I2202","resolution":"392x818","ua_model":"I2202","ua_resolution":"1080*2252","platform":"Linux armv8l","os":3,"id":228},{"name":"iQOO I2203","resolution":"392x845","ua_model":"I2203","ua_resolution":"1080*2324","platform":"Linux armv8l","os":3,"id":229},{"name":"iQOO I2208","resolution":"392x809","ua_model":"I2208","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":230},{"name":"iQOO I2214","resolution":"392x841","ua_model":"I2214","ua_resolution":"1080*2313","platform":"Linux armv8l","os":3,"id":231},{"name":"iQOO I2217","resolution":"436x910","ua_model":"I2217","ua_resolution":"1080*2254","platform":"Linux armv8l","os":3,"id":232},{"name":"iQOO I2301","resolution":"392x817","ua_model":"I2301","ua_resolution":"1080*2247","platform":"Linux armv8l","os":3,"id":233},{"name":"iQOO I2304","resolution":"420x869","ua_model":"I2304","ua_resolution":"1260*2608","platform":"Linux armv8l","os":3,"id":234},{"name":"itel A512W","resolution":"360x641","ua_model":"itel A512W","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":235},{"name":"itel A551L","resolution":"360x592","ua_model":"itel A551L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":236},{"name":"itel A571L","resolution":"360x730","ua_model":"itel A571L","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":237},{"name":"itel A571W","resolution":"360x682","ua_model":"itel A571W","ua_resolution":"720*1364","platform":"Linux armv8l","os":3,"id":238},{"name":"itel A631L","resolution":"360x592","ua_model":"itel A631L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":239},{"name":"itel A631W","resolution":"360x677","ua_model":"itel A631W","ua_resolution":"480*902","platform":"Linux armv8l","os":3,"id":240},{"name":"itel A661L","resolution":"360x735","ua_model":"itel A661L","ua_resolution":"720*1471","platform":"Linux armv8l","os":3,"id":241},{"name":"itel A662LM","resolution":"360x722","ua_model":"itel A662LM","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":242},{"name":"itel A663L","resolution":"360x722","ua_model":"itel A663L","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":243},{"name":"itel L5002","resolution":"360x592","ua_model":"itel L5002","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":244},{"name":"itel L5002P","resolution":"360x592","ua_model":"itel L5002P","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":245},{"name":"itel L5006C","resolution":"320x569","ua_model":"itel L5006C","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":246},{"name":"itel L5006S","resolution":"320x569","ua_model":"itel L5006S","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":247},{"name":"itel L6002P","resolution":"360x700","ua_model":"itel L6002P","ua_resolution":"720*1400","platform":"Linux armv8l","os":3,"id":248},{"name":"itel L6005","resolution":"360x700","ua_model":"itel L6005","ua_resolution":"720*1400","platform":"Linux armv8l","os":3,"id":249},{"name":"itel L6501","resolution":"360x720","ua_model":"itel L6501","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":250},{"name":"itel L6502","resolution":"360x722","ua_model":"itel L6502","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":251},{"name":"itel L6503","resolution":"360x760","ua_model":"itel L6503","ua_resolution":"720*1520","platform":"Linux armv8l","os":3,"id":252},{"name":"itel P651L","resolution":"360x764","ua_model":"itel P651L","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":253},{"name":"itel P651W","resolution":"360x592","ua_model":"itel P651W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":254},{"name":"itel P661W","resolution":"360x592","ua_model":"itel P661W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":255},{"name":"itel P662L","resolution":"360x722","ua_model":"itel P662L","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":256},{"name":"itel P681L","resolution":"360x790","ua_model":"itel P681L","ua_resolution":"720*1580","platform":"Linux armv8l","os":3,"id":257},{"name":"itel P682LP","resolution":"360x742","ua_model":"itel P682LP","ua_resolution":"720*1484","platform":"Linux armv8l","os":3,"id":258},{"name":"itel S661L","resolution":"360x592","ua_model":"itel S661L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":259},{"name":"itel S665L","resolution":"500x1004","ua_model":"itel S665L","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":260},{"name":"Jio LS1542QWN","resolution":"320x624","ua_model":"LS1542QWN","ua_resolution":"720*1404","platform":"Linux armv8l","os":3,"id":261},{"name":"KDDI SCV41","resolution":"360x592","ua_model":"SCV41","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":262},{"name":"KDDI SOV37","resolution":"360x672","ua_model":"SOV37","ua_resolution":"1080*2016","platform":"Linux armv8l","os":3,"id":263},{"name":"KDDI SOV39","resolution":"484x920","ua_model":"SOV39","ua_resolution":"1440*2737","platform":"Linux armv8l","os":3,"id":264},{"name":"Kyocera E6910","resolution":"360x592","ua_model":"E6910","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":265},{"name":"Kyocera KYV46","resolution":"360x592","ua_model":"KYV46","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":266},{"name":"LAVA Blaze","resolution":"423x894","ua_model":"LAVA Blaze","ua_resolution":"720*1520","platform":"Linux armv8l","os":3,"id":267},{"name":"LAVA LMX06","resolution":"411x866","ua_model":"LAVA LMX06","ua_resolution":"720*1516","platform":"Linux armv8l","os":3,"id":268},{"name":"LAVA LN9910","resolution":"376x669","ua_model":"LN9910","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":269},{"name":"LAVA LXX503","resolution":"360x728","ua_model":"LAVA LXX503","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":270},{"name":"LAVA LXX504","resolution":"360x746","ua_model":"LAVA LXX504","ua_resolution":"1080*2239","platform":"Linux armv8l","os":3,"id":271},{"name":"LAVA LZG403","resolution":"423x866","ua_model":"LAVA LZG403","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":272},{"name":"LAVA LZG403 225","resolution":"360x761","ua_model":"LAVA LZG403 225","ua_resolution":"720*1523","platform":"Linux armv8l","os":3,"id":273},{"name":"LAVA LZG403 25","resolution":"360x729","ua_model":"LAVA LZG403 25","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":274},{"name":"LAVA LZG404","resolution":"376x756","ua_model":"LAVA LZG404","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":275},{"name":"LAVA LZX404","resolution":"423x888","ua_model":"LAVA LZX404","ua_resolution":"720*1511","platform":"Linux armv8l","os":3,"id":276},{"name":"LAVA LZX407","resolution":"360x752","ua_model":"LAVA LZX407","ua_resolution":"720*1504","platform":"Linux armv8l","os":3,"id":277},{"name":"LAVA LZX408","resolution":"360x728","ua_model":"LAVA LZX408","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":278},{"name":"LAVA LZX409","resolution":"411x858","ua_model":"LAVA LZX409","ua_resolution":"720*1502","platform":"Linux armv8l","os":3,"id":279},{"name":"Lenovo K12 Note","resolution":"360x592","ua_model":"Lenovo K12 Note","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":280},{"name":"Lenovo K13","resolution":"411x841","ua_model":"Lenovo K13","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":281},{"name":"Lenovo K8 Note","resolution":"360x640","ua_model":"Lenovo K8 Note","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":282},{"name":"Lenovo L19041","resolution":"360x592","ua_model":"Lenovo L19041","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":283},{"name":"Lenovo L19111","resolution":"360x704","ua_model":"Lenovo L19111","ua_resolution":"720*1408","platform":"Linux armv8l","os":3,"id":284},{"name":"Lenovo TB328XU","resolution":"800x1264","ua_model":"TB328XU","ua_resolution":"1200*1896","platform":"Linux armv8l","os":3,"id":285},{"name":"Lenovo TB-8505F","resolution":"533x837","ua_model":"Lenovo TB-8505F","ua_resolution":"800*1256","platform":"Linux armv8l","os":3,"id":286},{"name":"Lenovo TB-8505X","resolution":"533x837","ua_model":"Lenovo TB-8505X","ua_resolution":"800*1256","platform":"Linux armv8l","os":3,"id":287},{"name":"Lenovo TB-J606F","resolution":"800x1317","ua_model":"Lenovo TB-J606F","ua_resolution":"1200*1976","platform":"Linux armv8l","os":3,"id":288},{"name":"Lenovo TB-X306F","resolution":"800x1232","ua_model":"Lenovo TB-X306F","ua_resolution":"800*1232","platform":"Linux armv8l","os":3,"id":289},{"name":"Lenovo TB-X306X","resolution":"800x1232","ua_model":"Lenovo TB-X306X","ua_resolution":"800*1232","platform":"Linux armv8l","os":3,"id":290},{"name":"Lenovo TB-X505X","resolution":"800x1264","ua_model":"Lenovo TB-X505X","ua_resolution":"800*1264","platform":"Linux armv8l","os":3,"id":291},{"name":"Lenovo TB-X606F","resolution":"800x1232","ua_model":"Lenovo TB-X606F","ua_resolution":"1200*1848","platform":"Linux armv8l","os":3,"id":292},{"name":"LGE LG-H930","resolution":"360x592","ua_model":"LG-H930","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":293},{"name":"LGE LGL355DL","resolution":"411x786","ua_model":"LGL355DL","ua_resolution":"720*1377","platform":"Linux armv8l","os":3,"id":294},{"name":"LGE LGL455DL","resolution":"411x812","ua_model":"LGL455DL","ua_resolution":"720*1422","platform":"Linux armv8l","os":3,"id":295},{"name":"LGE LGL555DL","resolution":"360x705","ua_model":"LGL555DL","ua_resolution":"720*1410","platform":"Linux armv8l","os":3,"id":296},{"name":"LGE LGL722DL","resolution":"411x774","ua_model":"LGL722DL","ua_resolution":"1080*2034","platform":"Linux armv8l","os":3,"id":297},{"name":"LGE LGM-V300K","resolution":"360x678","ua_model":"LGM-V300K","ua_resolution":"1440*2712","platform":"Linux armv8l","os":3,"id":298},{"name":"LGE LGM-V300L","resolution":"360x592","ua_model":"LGM-V300L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":299},{"name":"LGE LM-F100","resolution":"360x592","ua_model":"LM-F100","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":300},{"name":"LGE LM-G710","resolution":"360x592","ua_model":"LM-G710","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":301},{"name":"LGE LM-G710N","resolution":"411x816","ua_model":"LM-G710N","ua_resolution":"720*1429","platform":"Linux armv8l","os":3,"id":302},{"name":"LGE LM-G820","resolution":"411x816","ua_model":"LM-G820","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":303},{"name":"LGE LM-G850","resolution":"411x814","ua_model":"LM-G850","ua_resolution":"1080*2137","platform":"Linux armv8l","os":3,"id":304},{"name":"LGE LM-G900","resolution":"360x592","ua_model":"LM-G900","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":305},{"name":"LGE LM-G900N","resolution":"411x892","ua_model":"LM-G900N","ua_resolution":"1080*2342","platform":"Linux armv8l","os":3,"id":306},{"name":"LGE LM-K200","resolution":"360x686","ua_model":"LM-K200","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":307},{"name":"LGE LM-K300","resolution":"411x786","ua_model":"LM-K300","ua_resolution":"720*1377","platform":"Linux armv8l","os":3,"id":308},{"name":"LGE LM-K410","resolution":"360x718","ua_model":"LM-K410","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":309},{"name":"LGE LM-K420","resolution":"320x665","ua_model":"LM-K420","ua_resolution":"720*1497","platform":"Linux armv8l","os":3,"id":310},{"name":"LGE LM-K500","resolution":"360x705","ua_model":"LM-K500","ua_resolution":"720*1410","platform":"Linux armv8l","os":3,"id":311},{"name":"LGE LM-K510","resolution":"320x642","ua_model":"LM-K510","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":312},{"name":"LGE LM-K520","resolution":"411x829","ua_model":"LM-K520","ua_resolution":"720*1452","platform":"Linux armv8l","os":3,"id":313},{"name":"LGE LM-K525","resolution":"411x829","ua_model":"LM-K525","ua_resolution":"720*1452","platform":"Linux armv8l","os":3,"id":314},{"name":"LGE LM-K920","resolution":"360x592","ua_model":"LM-K920","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":315},{"name":"LGE LM-Q520N","resolution":"411x877","ua_model":"LM-Q520N","ua_resolution":"720*1536","platform":"Linux armv8l","os":3,"id":316},{"name":"LGE LM-Q620","resolution":"360x592","ua_model":"LM-Q620","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":317},{"name":"LGE LM-Q720","resolution":"360x592","ua_model":"LM-Q720","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":318},{"name":"LGE LM-Q730","resolution":"360x592","ua_model":"LM-Q730","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":319},{"name":"LGE LM-Q920N","resolution":"411x859","ua_model":"LM-Q920N","ua_resolution":"1080*2256","platform":"Linux armv8l","os":3,"id":320},{"name":"LGE LM-V500N","resolution":"411x817","ua_model":"LM-V500N","ua_resolution":"1080*2147","platform":"Linux armv8l","os":3,"id":321},{"name":"LGE LM-V600","resolution":"360x592","ua_model":"LM-V600","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":322},{"name":"LGE LM-X120","resolution":"320x592","ua_model":"LM-X120","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":323},{"name":"LGE LM-X210","resolution":"360x598","ua_model":"LM-X210","ua_resolution":"720*1196","platform":"Linux armv8l","os":3,"id":324},{"name":"LGE LM-X410(FG)","resolution":"411x689","ua_model":"LM-X410(FG","ua_resolution":"720*1206","platform":"Linux armv8l","os":3,"id":325},{"name":"LGE LM-X420","resolution":"320x592","ua_model":"LM-X420","ua_resolution":"720*1332","platform":"Linux armv8l","os":3,"id":326},{"name":"LGE LM-X430","resolution":"360x705","ua_model":"LM-X430","ua_resolution":"720*1410","platform":"Linux armv8l","os":3,"id":327},{"name":"LGE LM-X520","resolution":"411x789","ua_model":"LM-X520","ua_resolution":"720*1382","platform":"Linux armv8l","os":3,"id":328},{"name":"LGE LM-X525","resolution":"411x789","ua_model":"LM-X525","ua_resolution":"720*1382","platform":"Linux armv8l","os":3,"id":329},{"name":"LGE LM-X540","resolution":"360x705","ua_model":"LM-X540","ua_resolution":"720*1410","platform":"Linux armv8l","os":3,"id":330},{"name":"LGE VS996","resolution":"360x592","ua_model":"VS996","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":331},{"name":"LT C3600","resolution":"360x342","ua_model":"C3600","ua_resolution":"720*685","platform":"Linux armv8l","os":3,"id":332},{"name":"LT C3700","resolution":"360x735","ua_model":"C3700","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":333},{"name":"LT C3800","resolution":"360x747","ua_model":"C3800","ua_resolution":"1080*2241","platform":"Linux armv8l","os":3,"id":334},{"name":"LT LT-NOTE 10S","resolution":"360x705","ua_model":"LT-NOTE 10S","ua_resolution":"1080*2115","platform":"Linux armv8l","os":3,"id":335},{"name":"LT LT-NOTE 30","resolution":"360x719","ua_model":"LT-NOTE 30","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":336},{"name":"LT LT P10I","resolution":"360x679","ua_model":"LT P10I","ua_resolution":"720*1358","platform":"Linux armv8l","os":3,"id":337},{"name":"LT LT P9","resolution":"360x672","ua_model":"LT P9","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":338},{"name":"Maxwest Nitro 55A","resolution":"320x584","ua_model":"Nitro 55A","ua_resolution":"480*876","platform":"Linux armv8l","os":3,"id":339},{"name":"Micromax IN_2b","resolution":"484x1027","ua_model":"IN_2b","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":340},{"name":"Micromax IN_Note1","resolution":"360x752","ua_model":"IN_Note1","ua_resolution":"1080*2256","platform":"Linux armv8l","os":3,"id":341},{"name":"Mi M2012K11AI","resolution":"392x843","ua_model":"M2012K11AI","ua_resolution":"1080*2320","platform":"Linux armv8l","os":3,"id":342},{"name":"Motorola edge 20","resolution":"360x592","ua_model":"motorola edge 20","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":343},{"name":"Motorola edge (2022)","resolution":"432x918","ua_model":"motorola edge (2022","ua_resolution":"1080*2295","platform":"Linux armv8l","os":3,"id":344},{"name":"Motorola edge 20 fusion","resolution":"432x896","ua_model":"motorola edge 20 fusion","ua_resolution":"1080*2240","platform":"Linux armv8l","os":3,"id":345},{"name":"Motorola edge 20 lite","resolution":"360x592","ua_model":"motorola edge 20 lite","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":346},{"name":"Motorola edge 20 pro","resolution":"387x780","ua_model":"motorola edge 20 pro","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":347},{"name":"Motorola edge 30","resolution":"387x775","ua_model":"motorola edge 30","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":348},{"name":"Motorola edge 30 neo","resolution":"411x828","ua_model":"motorola edge 30 neo","ua_resolution":"1080*2174","platform":"Linux armv8l","os":3,"id":349},{"name":"Motorola edge 30 pro","resolution":"432x876","ua_model":"motorola edge 30 pro","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":350},{"name":"Motorola edge 40","resolution":"432x869","ua_model":"motorola edge 40","ua_resolution":"1080*2174","platform":"Linux armv8l","os":3,"id":351},{"name":"Motorola edge 40 neo","resolution":"320x632","ua_model":"motorola edge 40 neo","ua_resolution":"1080*2133","platform":"Linux armv8l","os":3,"id":352},{"name":"Motorola edge 5G UW (2021)","resolution":"360x592","ua_model":"motorola edge 5G UW (2021","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":353},{"name":"Motorola edge plus","resolution":"360x592","ua_model":"motorola edge plus","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":354},{"name":"Motorola edge plus 5G UW (2022)","resolution":"360x592","ua_model":"motorola edge plus 5G UW (2022","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":355},{"name":"Motorola G53","resolution":"484x791","ua_model":"G53","ua_resolution":"720*1178","platform":"Linux armv8l","os":3,"id":356},{"name":"Motorola moto e","resolution":"411x788","ua_model":"moto e","ua_resolution":"720*1380","platform":"Linux armv8l","os":3,"id":357},{"name":"Motorola moto e13","resolution":"329x661","ua_model":"moto e13","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":358},{"name":"Motorola moto e20","resolution":"320x643","ua_model":"moto e20","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":359},{"name":"Motorola moto e22","resolution":"320x654","ua_model":"moto e22","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":360},{"name":"Motorola moto e22i","resolution":"484x989","ua_model":"moto e22i","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":361},{"name":"Motorola moto e30","resolution":"376x749","ua_model":"moto e30","ua_resolution":"720*1433","platform":"Linux armv8l","os":3,"id":362},{"name":"Motorola moto e32","resolution":"346x686","ua_model":"moto e32","ua_resolution":"720*1425","platform":"Linux armv8l","os":3,"id":363},{"name":"Motorola moto e32(s)","resolution":"457x914","ua_model":"moto e32(s","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":364},{"name":"Motorola moto e40","resolution":"320x629","ua_model":"moto e40","ua_resolution":"720*1417","platform":"Linux armv8l","os":3,"id":365},{"name":"Motorola moto e5","resolution":"360x672","ua_model":"moto e5","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":366},{"name":"Motorola moto e5 play","resolution":"320x592","ua_model":"moto e5 play","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":367},{"name":"Motorola moto e5 plus","resolution":"360x672","ua_model":"moto e5 plus","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":368},{"name":"Motorola moto e(6i)","resolution":"376x740","ua_model":"moto e(6i","ua_resolution":"720*1416","platform":"Linux armv8l","os":3,"id":369},{"name":"Motorola moto e6 play","resolution":"320x592","ua_model":"moto e6 play","ua_resolution":"720*1332","platform":"Linux armv8l","os":3,"id":370},{"name":"Motorola moto e(6) plus","resolution":"320x619","ua_model":"moto e(6","ua_resolution":"720*1394","platform":"Linux armv8l","os":3,"id":371},{"name":"Motorola moto e(6s)","resolution":"484x962","ua_model":"moto e(6s","ua_resolution":"720*1431","platform":"Linux armv8l","os":3,"id":372},{"name":"Motorola moto e6s","resolution":"346x678","ua_model":"moto e6s","ua_resolution":"720*1408","platform":"Linux armv8l","os":3,"id":373},{"name":"Motorola moto e(7)","resolution":"320x643","ua_model":"moto e(7","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":374},{"name":"Motorola moto e(7i) power","resolution":"346x701","ua_model":"moto e(7i","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":375},{"name":"Motorola moto e(7) plus","resolution":"346x702","ua_model":"moto e(7","ua_resolution":"720*1457","platform":"Linux armv8l","os":3,"id":376},{"name":"Motorola moto e(7) power","resolution":"376x765","ua_model":"moto e(7","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":377},{"name":"Motorola moto e (XT2052DL)","resolution":"320x602","ua_model":"moto e (XT2052DL","ua_resolution":"720*1356","platform":"Linux armv8l","os":3,"id":378},{"name":"Motorola moto g04","resolution":"320x633","ua_model":"moto g04","ua_resolution":"720*1425","platform":"Linux armv8l","os":3,"id":379},{"name":"Motorola moto g(10)","resolution":"411x841","ua_model":"moto g(10","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":380},{"name":"Motorola moto g(10) power","resolution":"376x766","ua_model":"moto g(10","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":381},{"name":"Motorola moto g13","resolution":"320x632","ua_model":"moto g13","ua_resolution":"720*1422","platform":"Linux armv8l","os":3,"id":382},{"name":"Motorola moto g14","resolution":"320x630","ua_model":"moto g14","ua_resolution":"1080*2128","platform":"Linux armv8l","os":3,"id":383},{"name":"Motorola moto g(20)","resolution":"320x640","ua_model":"moto g(20","ua_resolution":"720*1442","platform":"Linux armv8l","os":3,"id":384},{"name":"Motorola moto g200 5G","resolution":"432x890","ua_model":"moto g200 5G","ua_resolution":"1080*2225","platform":"Linux armv8l","os":3,"id":385},{"name":"Motorola moto g22","resolution":"411x822","ua_model":"moto g22","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":386},{"name":"Motorola moto g23","resolution":"320x632","ua_model":"moto g23","ua_resolution":"720*1422","platform":"Linux armv8l","os":3,"id":387},{"name":"Motorola moto g24","resolution":"320x634","ua_model":"moto g24","ua_resolution":"720*1427","platform":"Linux armv8l","os":3,"id":388},{"name":"Motorola moto g24 power","resolution":"411x829","ua_model":"moto g24 power","ua_resolution":"720*1451","platform":"Linux armv8l","os":3,"id":389},{"name":"Motorola moto g(30)","resolution":"484x990","ua_model":"moto g(30","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":390},{"name":"Motorola moto g31","resolution":"360x592","ua_model":"moto g31","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":391},{"name":"Motorola moto g31(w)","resolution":"411x828","ua_model":"moto g31(w","ua_resolution":"1080*2174","platform":"Linux armv8l","os":3,"id":392},{"name":"Motorola moto g32","resolution":"320x632","ua_model":"moto g32","ua_resolution":"1080*2133","platform":"Linux armv8l","os":3,"id":393},{"name":"Motorola moto g34 5G","resolution":"320x628","ua_model":"moto g34 5G","ua_resolution":"720*1415","platform":"Linux armv8l","os":3,"id":394},{"name":"Motorola moto g(40) fusion","resolution":"387x793","ua_model":"moto g(40","ua_resolution":"1080*2211","platform":"Linux armv8l","os":3,"id":395},{"name":"Motorola moto g41","resolution":"360x592","ua_model":"moto g41","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":396},{"name":"Motorola moto g42","resolution":"345x688","ua_model":"moto g42","ua_resolution":"1080*2150","platform":"Linux armv8l","os":3,"id":397},{"name":"Motorola Moto G (5)","resolution":"360x592","ua_model":"Moto G (5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":398},{"name":"Motorola moto g(50)","resolution":"360x592","ua_model":"moto g(50","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":399},{"name":"Motorola moto g(50) 5G","resolution":"346x696","ua_model":"moto g(50","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":400},{"name":"Motorola moto g51 5G","resolution":"360x592","ua_model":"moto g51 5G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":401},{"name":"Motorola moto g52","resolution":"360x592","ua_model":"moto g52","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":402},{"name":"Motorola moto g53 5G","resolution":"484x791","ua_model":"moto g53 5G","ua_resolution":"720*1178","platform":"Linux armv8l","os":3,"id":403},{"name":"Motorola moto g54 5G","resolution":"320x628","ua_model":"moto g54 5G","ua_resolution":"1080*2121","platform":"Linux armv8l","os":3,"id":404},{"name":"Motorola moto g 5G","resolution":"432x893","ua_model":"moto g 5G","ua_resolution":"1080*2234","platform":"Linux armv8l","os":3,"id":405},{"name":"Motorola moto g 5G (2022)","resolution":"411x822","ua_model":"moto g 5G (2022","ua_resolution":"720*1439","platform":"Linux armv8l","os":3,"id":406},{"name":"Motorola moto g 5G - 2023","resolution":"376x748","ua_model":"moto g 5G - 2023","ua_resolution":"720*1431","platform":"Linux armv8l","os":3,"id":407},{"name":"Motorola moto g 5G plus","resolution":"411x892","ua_model":"moto g 5G plus","ua_resolution":"1080*2342","platform":"Linux armv8l","os":3,"id":408},{"name":"Motorola Moto G (5) Plus","resolution":"360x592","ua_model":"Moto G (5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":409},{"name":"Motorola moto g(6)","resolution":"320x592","ua_model":"moto g(6","ua_resolution":"1080*1998","platform":"Linux armv8l","os":3,"id":410},{"name":"Motorola moto g(60)","resolution":"360x592","ua_model":"moto g(60","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":411},{"name":"Motorola moto g(60)s","resolution":"360x592","ua_model":"moto g(60","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":412},{"name":"Motorola moto g62 5G","resolution":"320x629","ua_model":"moto g62 5G","ua_resolution":"1080*2123","platform":"Linux armv8l","os":3,"id":413},{"name":"Motorola moto g(6) plus","resolution":"360x592","ua_model":"moto g(6","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":414},{"name":"Motorola moto g(7)","resolution":"360x592","ua_model":"moto g(7","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":415},{"name":"Motorola moto g71 5G","resolution":"360x592","ua_model":"moto g71 5G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":416},{"name":"Motorola moto g72","resolution":"360x592","ua_model":"moto g72","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":417},{"name":"Motorola moto g73 5G","resolution":"432x865","ua_model":"moto g73 5G","ua_resolution":"1080*2163","platform":"Linux armv8l","os":3,"id":418},{"name":"Motorola moto g(7) optimo (XT1952DL)","resolution":"360x672","ua_model":"moto g(7","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":419},{"name":"Motorola moto g(7) play","resolution":"360x672","ua_model":"moto g(7","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":420},{"name":"Motorola moto g(7) plus","resolution":"360x592","ua_model":"moto g(7","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":421},{"name":"Motorola moto g(7) supra","resolution":"360x685","ua_model":"moto g(7","ua_resolution":"720*1371","platform":"Linux armv8l","os":3,"id":422},{"name":"Motorola moto g(8)","resolution":"411x804","ua_model":"moto g(8","ua_resolution":"720*1408","platform":"Linux armv8l","os":3,"id":423},{"name":"Motorola moto g82 5G","resolution":"351x699","ua_model":"moto g82 5G","ua_resolution":"1080*2152","platform":"Linux armv8l","os":3,"id":424},{"name":"Motorola moto g84 5G","resolution":"351x697","ua_model":"moto g84 5G","ua_resolution":"1080*2146","platform":"Linux armv8l","os":3,"id":425},{"name":"Motorola moto g(8) play","resolution":"376x717","ua_model":"moto g(8","ua_resolution":"720*1373","platform":"Linux armv8l","os":3,"id":426},{"name":"Motorola moto g(8) plus","resolution":"360x592","ua_model":"moto g(8","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":427},{"name":"Motorola moto g(8) power","resolution":"345x650","ua_model":"moto g(8","ua_resolution":"1080*2034","platform":"Linux armv8l","os":3,"id":428},{"name":"Motorola moto g(8) power lite","resolution":"320x643","ua_model":"moto g(8","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":429},{"name":"Motorola moto g(9)","resolution":"411x865","ua_model":"moto g(9","ua_resolution":"720*1515","platform":"Linux armv8l","os":3,"id":430},{"name":"Motorola moto g(9) play","resolution":"376x766","ua_model":"moto g(9","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":431},{"name":"Motorola moto g(9) plus","resolution":"360x592","ua_model":"moto g(9","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":432},{"name":"Motorola moto g(9) power","resolution":"411x848","ua_model":"moto g(9","ua_resolution":"720*1484","platform":"Linux armv8l","os":3,"id":433},{"name":"Motorola moto g go","resolution":"411x835","ua_model":"moto g go","ua_resolution":"720*1462","platform":"Linux armv8l","os":3,"id":434},{"name":"Motorola moto g play (2021)","resolution":"320x644","ua_model":"moto g play (2021","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":435},{"name":"Motorola moto g play - 2023","resolution":"411x822","ua_model":"moto g play - 2023","ua_resolution":"720*1439","platform":"Linux armv8l","os":3,"id":436},{"name":"Motorola moto g power","resolution":"345x650","ua_model":"moto g power","ua_resolution":"1080*2034","platform":"Linux armv8l","os":3,"id":437},{"name":"Motorola moto g power (2021)","resolution":"320x632","ua_model":"moto g power (2021","ua_resolution":"720*1422","platform":"Linux armv8l","os":3,"id":438},{"name":"Motorola moto g power (2022)","resolution":"320x628","ua_model":"moto g power (2022","ua_resolution":"720*1415","platform":"Linux armv8l","os":3,"id":439},{"name":"Motorola moto g power 5G - 2023","resolution":"432x865","ua_model":"moto g power 5G - 2023","ua_resolution":"1080*2163","platform":"Linux armv8l","os":3,"id":440},{"name":"Motorola Moto G Pure","resolution":"346x696","ua_model":"moto g pure","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":441},{"name":"Motorola moto g stylus","resolution":"360x592","ua_model":"moto g stylus","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":442},{"name":"Motorola moto g stylus (2021)","resolution":"360x592","ua_model":"moto g stylus (2021","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":443},{"name":"Motorola moto g stylus (2022)","resolution":"360x592","ua_model":"moto g stylus (2022","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":444},{"name":"Motorola moto g stylus (2023)","resolution":"411x820","ua_model":"moto g stylus (2023","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":445},{"name":"Motorola moto g stylus 5G","resolution":"360x592","ua_model":"moto g stylus 5G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":446},{"name":"Motorola moto g stylus 5G (2022)","resolution":"360x592","ua_model":"moto g stylus 5G (2022","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":447},{"name":"Motorola moto g stylus 5G - 2023","resolution":"432x868","ua_model":"moto g stylus 5G - 2023","ua_resolution":"1080*2170","platform":"Linux armv8l","os":3,"id":448},{"name":"Motorola moto g stylus (XT2115DL)","resolution":"432x897","ua_model":"moto g stylus (XT2115DL","ua_resolution":"1080*2244","platform":"Linux armv8l","os":3,"id":449},{"name":"Motorola moto z3","resolution":"360x672","ua_model":"moto z3","ua_resolution":"1080*2016","platform":"Linux armv8l","os":3,"id":450},{"name":"Motorola Moto Z3 Play","resolution":"360x592","ua_model":"Moto Z3 Play","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":451},{"name":"Motorola one","resolution":"320x600","ua_model":"motorola one","ua_resolution":"720*1350","platform":"Linux armv8l","os":3,"id":452},{"name":"Motorola one 5G","resolution":"411x868","ua_model":"motorola one 5G","ua_resolution":"1080*2279","platform":"Linux armv8l","os":3,"id":453},{"name":"Motorola one 5G ace","resolution":"360x592","ua_model":"motorola one 5G ace","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":454},{"name":"Motorola one 5G UW","resolution":"360x592","ua_model":"motorola one 5G UW","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":455},{"name":"Motorola one action","resolution":"360x592","ua_model":"motorola one action","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":456},{"name":"Motorola one fusion","resolution":"320x644","ua_model":"motorola one fusion","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":457},{"name":"Motorola one hyper","resolution":"360x592","ua_model":"motorola one hyper","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":458},{"name":"Motorola one macro","resolution":"411x789","ua_model":"motorola one macro","ua_resolution":"720*1381","platform":"Linux armv8l","os":3,"id":459},{"name":"Motorola one power","resolution":"360x696","ua_model":"motorola one power","ua_resolution":"1080*2088","platform":"Linux armv8l","os":3,"id":460},{"name":"Motorola one vision","resolution":"360x736","ua_model":"motorola one vision","ua_resolution":"1080*2209","platform":"Linux armv8l","os":3,"id":461},{"name":"Motorola one zoom","resolution":"411x814","ua_model":"motorola one zoom","ua_resolution":"1080*2137","platform":"Linux armv8l","os":3,"id":462},{"name":"Motorola razr 40","resolution":"411x916","ua_model":"motorola razr 40","ua_resolution":"1080*2406","platform":"Linux armv8l","os":3,"id":463},{"name":"Motorola REVVLRY","resolution":"423x798","ua_model":"REVVLRY","ua_resolution":"1080*2037","platform":"Linux armv8l","os":3,"id":464},{"name":"Nokia G10","resolution":"484x1022","ua_model":"Nokia G10","ua_resolution":"720*1521","platform":"Linux armv8l","os":3,"id":465},{"name":"Nokia G100","resolution":"411x841","ua_model":"Nokia G100","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":466},{"name":"Nokia G20","resolution":"411x865","ua_model":"Nokia G20","ua_resolution":"720*1515","platform":"Linux armv8l","os":3,"id":467},{"name":"Nokia G21","resolution":"360x592","ua_model":"Nokia G21","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":468},{"name":"Nokia G310 5G","resolution":"411x848","ua_model":"Nokia G310 5G","ua_resolution":"720*1485","platform":"Linux armv8l","os":3,"id":469},{"name":"Nokia G400 5G","resolution":"432x889","ua_model":"Nokia G400 5G","ua_resolution":"1080*2224","platform":"Linux armv8l","os":3,"id":470},{"name":"Nokia G50","resolution":"360x592","ua_model":"Nokia G50","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":471},{"name":"Nokia N152DL","resolution":"360x592","ua_model":"N152DL","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":472},{"name":"Nokia X100","resolution":"360x592","ua_model":"Nokia X100","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":473},{"name":"Nothing A063","resolution":"360x592","ua_model":"A063","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":474},{"name":"nubia NX659J","resolution":"360x740","ua_model":"NX659J","ua_resolution":"1080*2220","platform":"Linux armv8l","os":3,"id":475},{"name":"nubia NX729J","resolution":"372x786","ua_model":"NX729J","ua_resolution":"1116*2360","platform":"Linux armv8l","os":3,"id":476},{"name":"ONEPLUS A3000","resolution":"360x592","ua_model":"ONEPLUS A3000","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":477},{"name":"ONEPLUS A5000","resolution":"411x731","ua_model":"ONEPLUS A5000","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":478},{"name":"ONEPLUS A5010","resolution":"411x774","ua_model":"ONEPLUS A5010","ua_resolution":"1080*2034","platform":"Linux armv8l","os":3,"id":479},{"name":"ONEPLUS A6000","resolution":"360x592","ua_model":"ONEPLUS A6000","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":480},{"name":"ONEPLUS A6010","resolution":"320x621","ua_model":"ONEPLUS A6010","ua_resolution":"1080*2098","platform":"Linux armv8l","os":3,"id":481},{"name":"ONEPLUS A6013","resolution":"360x592","ua_model":"ONEPLUS A6013","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":482},{"name":"ONEPLUS AC2001","resolution":"360x592","ua_model":"AC2001","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":483},{"name":"ONEPLUS AC2003","resolution":"384x769","ua_model":"AC2003","ua_resolution":"1080*2163","platform":"Linux armv8l","os":3,"id":484},{"name":"ONEPLUS BE2011","resolution":"320x631","ua_model":"BE2011","ua_resolution":"720*1421","platform":"Linux armv8l","os":3,"id":485},{"name":"ONEPLUS BE2012","resolution":"411x825","ua_model":"BE2012","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":486},{"name":"ONEPLUS BE2013","resolution":"384x799","ua_model":"BE2013","ua_resolution":"720*1499","platform":"Linux armv8l","os":3,"id":487},{"name":"ONEPLUS BE2015","resolution":"384x767","ua_model":"BE2015","ua_resolution":"720*1439","platform":"Linux armv8l","os":3,"id":488},{"name":"ONEPLUS BE2028","resolution":"360x592","ua_model":"BE2028","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":489},{"name":"ONEPLUS BE2029","resolution":"360x592","ua_model":"BE2029","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":490},{"name":"ONEPLUS CPH2381","resolution":"360x592","ua_model":"CPH2381","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":491},{"name":"ONEPLUS CPH2389","resolution":"423x910","ua_model":"CPH2389","ua_resolution":"720*1548","platform":"Linux armv8l","os":3,"id":492},{"name":"ONEPLUS CPH2401","resolution":"360x592","ua_model":"CPH2401","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":493},{"name":"ONEPLUS CPH2409","resolution":"360x592","ua_model":"CPH2409","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":494},{"name":"ONEPLUS CPH2411","resolution":"360x728","ua_model":"CPH2411","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":495},{"name":"ONEPLUS CPH2413","resolution":"360x724","ua_model":"CPH2413","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":496},{"name":"ONEPLUS CPH2423","resolution":"360x728","ua_model":"CPH2423","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":497},{"name":"ONEPLUS CPH2447","resolution":"360x720","ua_model":"CPH2447","ua_resolution":"1080*2160","platform":"Linux armv8l","os":3,"id":498},{"name":"ONEPLUS CPH2451","resolution":"360x772","ua_model":"CPH2451","ua_resolution":"1080*2316","platform":"Linux armv8l","os":3,"id":499},{"name":"ONEPLUS CPH2465","resolution":"360x592","ua_model":"CPH2465","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":500},{"name":"ONEPLUS CPH2467","resolution":"320x635","ua_model":"CPH2467","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":501},{"name":"ONEPLUS CPH2469","resolution":"320x644","ua_model":"CPH2469","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":502},{"name":"ONEPLUS CPH2487","resolution":"320x642","ua_model":"CPH2487","ua_resolution":"1240*2491","platform":"Linux armv8l","os":3,"id":503},{"name":"ONEPLUS CPH2491","resolution":"354x716","ua_model":"CPH2491","ua_resolution":"1240*2508","platform":"Linux armv8l","os":3,"id":504},{"name":"ONEPLUS CPH2515","resolution":"360x764","ua_model":"CPH2515","ua_resolution":"1080*2293","platform":"Linux armv8l","os":3,"id":505},{"name":"ONEPLUS CPH2569","resolution":"320x638","ua_model":"CPH2569","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":506},{"name":"ONEPLUS CPH2585","resolution":"360x708","ua_model":"CPH2585","ua_resolution":"1080*2124","platform":"Linux armv8l","os":3,"id":507},{"name":"ONEPLUS CPH2613","resolution":"423x860","ua_model":"CPH2613","ua_resolution":"1080*2193","platform":"Linux armv8l","os":3,"id":508},{"name":"ONEPLUS DE2117","resolution":"360x747","ua_model":"DE2117","ua_resolution":"1080*2242","platform":"Linux armv8l","os":3,"id":509},{"name":"ONEPLUS DE2118","resolution":"360x592","ua_model":"DE2118","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":510},{"name":"ONEPLUS DN2101","resolution":"360x592","ua_model":"DN2101","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":511},{"name":"ONEPLUS DN2103","resolution":"360x592","ua_model":"DN2103","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":512},{"name":"ONEPLUS EB2101","resolution":"360x592","ua_model":"EB2101","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":513},{"name":"ONEPLUS EB2103","resolution":"360x592","ua_model":"EB2103","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":514},{"name":"ONEPLUS GM1901","resolution":"360x592","ua_model":"GM1901","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":515},{"name":"ONEPLUS GM1910","resolution":"360x764","ua_model":"GM1910","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":516},{"name":"ONEPLUS GM1911","resolution":"360x592","ua_model":"GM1911","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":517},{"name":"ONEPLUS GM1913","resolution":"360x764","ua_model":"GM1913","ua_resolution":"1440*3056","platform":"Linux armv8l","os":3,"id":518},{"name":"ONEPLUS GM1917","resolution":"360x592","ua_model":"GM1917","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":519},{"name":"ONEPLUS GN2200","resolution":"360x592","ua_model":"GN2200","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":520},{"name":"ONEPLUS HD1900","resolution":"360x592","ua_model":"HD1900","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":521},{"name":"ONEPLUS HD1901","resolution":"360x592","ua_model":"HD1901","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":522},{"name":"ONEPLUS HD1907","resolution":"360x592","ua_model":"HD1907","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":523},{"name":"ONEPLUS HD1911","resolution":"360x592","ua_model":"HD1911","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":524},{"name":"ONEPLUS HD1925","resolution":"320x649","ua_model":"HD1925","ua_resolution":"1440*2922","platform":"Linux armv8l","os":3,"id":525},{"name":"ONEPLUS IN2011","resolution":"360x592","ua_model":"IN2011","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":526},{"name":"ONEPLUS IN2015","resolution":"360x720","ua_model":"IN2015","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":527},{"name":"ONEPLUS IN2017","resolution":"360x720","ua_model":"IN2017","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":528},{"name":"ONEPLUS IN2021","resolution":"360x592","ua_model":"IN2021","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":529},{"name":"ONEPLUS IN2023","resolution":"360x592","ua_model":"IN2023","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":530},{"name":"ONEPLUS IV2201","resolution":"360x592","ua_model":"IV2201","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":531},{"name":"ONEPLUS KB2001","resolution":"360x592","ua_model":"KB2001","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":532},{"name":"ONEPLUS KB2003","resolution":"360x592","ua_model":"KB2003","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":533},{"name":"ONEPLUS KB2005","resolution":"360x592","ua_model":"KB2005","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":534},{"name":"ONEPLUS KB2007","resolution":"360x592","ua_model":"KB2007","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":535},{"name":"ONEPLUS LE2101","resolution":"360x592","ua_model":"LE2101","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":536},{"name":"ONEPLUS LE2111","resolution":"360x592","ua_model":"LE2111","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":537},{"name":"ONEPLUS LE2115","resolution":"360x592","ua_model":"LE2115","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":538},{"name":"ONEPLUS LE2117","resolution":"360x592","ua_model":"LE2117","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":539},{"name":"ONEPLUS LE2121","resolution":"360x592","ua_model":"LE2121","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":540},{"name":"ONEPLUS LE2123","resolution":"360x728","ua_model":"LE2123","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":541},{"name":"ONEPLUS LE2125","resolution":"360x756","ua_model":"LE2125","ua_resolution":"1080*2268","platform":"Linux armv8l","os":3,"id":542},{"name":"ONEPLUS MT2111","resolution":"360x592","ua_model":"MT2111","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":543},{"name":"ONEPLUS NE2211","resolution":"360x592","ua_model":"NE2211","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":544},{"name":"ONEPLUS NE2213","resolution":"360x592","ua_model":"NE2213","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":545},{"name":"ONEPLUS NE2215","resolution":"360x592","ua_model":"NE2215","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":546},{"name":"ONEPLUS NE2217","resolution":"360x592","ua_model":"NE2217","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":547},{"name":"ONEPLUS OnePlus8Pro","resolution":"434x676","ua_model":"OnePlus8Pro","ua_resolution":"288*448","platform":"Linux armv8l","os":3,"id":548},{"name":"ONN 100011885","resolution":"600x913","ua_model":"100011885","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":549},{"name":"ONN 100071481","resolution":"600x976","ua_model":"100071481","ua_resolution":"600*976","platform":"Linux armv8l","os":3,"id":550},{"name":"OPPO CPH1803","resolution":"360x712","ua_model":"CPH1803","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":551},{"name":"OPPO CPH1805","resolution":"360x712","ua_model":"CPH1805","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":552},{"name":"OPPO CPH1809","resolution":"360x712","ua_model":"CPH1809","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":553},{"name":"OPPO CPH1819","resolution":"360x592","ua_model":"CPH1819","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":554},{"name":"OPPO CPH1821","resolution":"360x689","ua_model":"CPH1821","ua_resolution":"1080*2068","platform":"Linux armv8l","os":3,"id":555},{"name":"OPPO CPH1823","resolution":"360x592","ua_model":"CPH1823","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":556},{"name":"OPPO CPH1825","resolution":"360x732","ua_model":"CPH1825","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":557},{"name":"OPPO CPH1835","resolution":"360x592","ua_model":"CPH1835","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":558},{"name":"OPPO CPH1859","resolution":"360x592","ua_model":"CPH1859","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":559},{"name":"OPPO CPH1881","resolution":"360x753","ua_model":"CPH1881","ua_resolution":"1080*2260","platform":"Linux armv8l","os":3,"id":560},{"name":"OPPO CPH1893","resolution":"360x710","ua_model":"CPH1893","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":561},{"name":"OPPO CPH1907","resolution":"360x756","ua_model":"CPH1907","ua_resolution":"1080*2268","platform":"Linux armv8l","os":3,"id":562},{"name":"OPPO CPH1909","resolution":"360x712","ua_model":"CPH1909","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":563},{"name":"OPPO CPH1911","resolution":"360x592","ua_model":"CPH1911","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":564},{"name":"OPPO CPH1917","resolution":"360x736","ua_model":"CPH1917","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":565},{"name":"OPPO CPH1919","resolution":"360x780","ua_model":"CPH1919","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":566},{"name":"OPPO CPH1931","resolution":"320x642","ua_model":"CPH1931","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":567},{"name":"OPPO CPH1933","resolution":"320x642","ua_model":"CPH1933","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":568},{"name":"OPPO CPH1937","resolution":"320x642","ua_model":"CPH1937","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":569},{"name":"OPPO CPH1938","resolution":"360x710","ua_model":"CPH1938","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":570},{"name":"OPPO CPH1941","resolution":"360x728","ua_model":"CPH1941","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":571},{"name":"OPPO CPH1943","resolution":"360x728","ua_model":"CPH1943","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":572},{"name":"OPPO CPH1945","resolution":"320x649","ua_model":"CPH1945","ua_resolution":"1080*2191","platform":"Linux armv8l","os":3,"id":573},{"name":"OPPO CPH1951","resolution":"360x736","ua_model":"CPH1951","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":574},{"name":"OPPO CPH1955","resolution":"360x780","ua_model":"CPH1955","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":575},{"name":"OPPO CPH1969","resolution":"360x592","ua_model":"CPH1969","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":576},{"name":"OPPO CPH1979","resolution":"360x710","ua_model":"CPH1979","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":577},{"name":"OPPO CPH1989","resolution":"360x592","ua_model":"CPH1989","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":578},{"name":"OPPO CPH2001","resolution":"360x592","ua_model":"CPH2001","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":579},{"name":"OPPO CPH2015","resolution":"320x642","ua_model":"CPH2015","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":580},{"name":"OPPO CPH2021","resolution":"423x914","ua_model":"CPH2021","ua_resolution":"1080*2331","platform":"Linux armv8l","os":3,"id":581},{"name":"OPPO CPH2025","resolution":"320x632","ua_model":"CPH2025","ua_resolution":"1440*2846","platform":"Linux armv8l","os":3,"id":582},{"name":"OPPO CPH2035","resolution":"360x719","ua_model":"CPH2035","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":583},{"name":"OPPO CPH2043","resolution":"360x732","ua_model":"CPH2043","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":584},{"name":"OPPO CPH2059","resolution":"360x592","ua_model":"CPH2059","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":585},{"name":"OPPO CPH2061","resolution":"320x634","ua_model":"CPH2061","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":586},{"name":"OPPO CPH2067","resolution":"360x719","ua_model":"CPH2067","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":587},{"name":"OPPO CPH2069","resolution":"423x854","ua_model":"CPH2069","ua_resolution":"1080*2178","platform":"Linux armv8l","os":3,"id":588},{"name":"OPPO CPH2077","resolution":"360x688","ua_model":"CPH2077","ua_resolution":"720*1376","platform":"Linux armv8l","os":3,"id":589},{"name":"OPPO CPH2083","resolution":"320x606","ua_model":"CPH2083","ua_resolution":"720*1365","platform":"Linux armv8l","os":3,"id":590},{"name":"OPPO CPH2089","resolution":"320x635","ua_model":"CPH2089","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":591},{"name":"OPPO CPH2095","resolution":"360x592","ua_model":"CPH2095","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":592},{"name":"OPPO CPH2099","resolution":"360x592","ua_model":"CPH2099","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":593},{"name":"OPPO CPH2109","resolution":"320x635","ua_model":"CPH2109","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":594},{"name":"OPPO CPH2113","resolution":"360x592","ua_model":"CPH2113","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":595},{"name":"OPPO CPH2119","resolution":"360x592","ua_model":"CPH2119","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":596},{"name":"OPPO CPH2121","resolution":"360x719","ua_model":"CPH2121","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":597},{"name":"OPPO CPH2123","resolution":"360x719","ua_model":"CPH2123","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":598},{"name":"OPPO CPH2127","resolution":"320x635","ua_model":"CPH2127","ua_resolution":"720*1429","platform":"Linux armv8l","os":3,"id":599},{"name":"OPPO CPH2131","resolution":"360x748","ua_model":"CPH2131","ua_resolution":"720*1496","platform":"Linux armv8l","os":3,"id":600},{"name":"OPPO CPH2135","resolution":"360x720","ua_model":"CPH2135","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":601},{"name":"OPPO CPH2137","resolution":"360x720","ua_model":"CPH2137","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":602},{"name":"OPPO CPH2139","resolution":"320x635","ua_model":"CPH2139","ua_resolution":"720*1429","platform":"Linux armv8l","os":3,"id":603},{"name":"OPPO CPH2145","resolution":"360x717","ua_model":"CPH2145","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":604},{"name":"OPPO CPH2159","resolution":"360x592","ua_model":"CPH2159","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":605},{"name":"OPPO CPH2161","resolution":"360x719","ua_model":"CPH2161","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":606},{"name":"OPPO CPH2179","resolution":"320x642","ua_model":"CPH2179","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":607},{"name":"OPPO CPH2185","resolution":"320x642","ua_model":"CPH2185","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":608},{"name":"OPPO CPH2195","resolution":"360x719","ua_model":"CPH2195","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":609},{"name":"OPPO CPH2197","resolution":"360x592","ua_model":"CPH2197","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":610},{"name":"OPPO CPH2201","resolution":"360x720","ua_model":"CPH2201","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":611},{"name":"OPPO CPH2203","resolution":"360x592","ua_model":"CPH2203","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":612},{"name":"OPPO CPH2205","resolution":"320x634","ua_model":"CPH2205","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":613},{"name":"OPPO CPH2207","resolution":"360x748","ua_model":"CPH2207","ua_resolution":"1080*2245","platform":"Linux armv8l","os":3,"id":614},{"name":"OPPO CPH2209","resolution":"360x719","ua_model":"CPH2209","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":615},{"name":"OPPO CPH2211","resolution":"360x592","ua_model":"CPH2211","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":616},{"name":"OPPO CPH2213","resolution":"360x592","ua_model":"CPH2213","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":617},{"name":"OPPO CPH2217","resolution":"320x634","ua_model":"CPH2217","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":618},{"name":"OPPO CPH2219","resolution":"360x592","ua_model":"CPH2219","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":619},{"name":"OPPO CPH2223","resolution":"360x592","ua_model":"CPH2223","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":620},{"name":"OPPO CPH2235","resolution":"360x592","ua_model":"CPH2235","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":621},{"name":"OPPO CPH2237","resolution":"360x592","ua_model":"CPH2237","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":622},{"name":"OPPO CPH2239","resolution":"360x355","ua_model":"CPH2239","ua_resolution":"720*710","platform":"Linux armv8l","os":3,"id":623},{"name":"OPPO CPH2247","resolution":"360x720","ua_model":"CPH2247","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":624},{"name":"OPPO CPH2249","resolution":"360x720","ua_model":"CPH2249","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":625},{"name":"OPPO CPH2251","resolution":"360x592","ua_model":"CPH2251","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":626},{"name":"OPPO CPH2263","resolution":"360x719","ua_model":"CPH2263","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":627},{"name":"OPPO CPH2269","resolution":"320x642","ua_model":"CPH2269","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":628},{"name":"OPPO CPH2271","resolution":"320x642","ua_model":"CPH2271","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":629},{"name":"OPPO CPH2273","resolution":"360x728","ua_model":"CPH2273","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":630},{"name":"OPPO CPH2285","resolution":"360x592","ua_model":"CPH2285","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":631},{"name":"OPPO CPH2293","resolution":"360x592","ua_model":"CPH2293","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":632},{"name":"OPPO CPH2321","resolution":"360x724","ua_model":"CPH2321","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":633},{"name":"OPPO CPH2325","resolution":"320x635","ua_model":"CPH2325","ua_resolution":"720*1429","platform":"Linux armv8l","os":3,"id":634},{"name":"OPPO CPH2333","resolution":"360x592","ua_model":"CPH2333","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":635},{"name":"OPPO CPH2337","resolution":"360x730","ua_model":"CPH2337","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":636},{"name":"OPPO CPH2339","resolution":"360x730","ua_model":"CPH2339","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":637},{"name":"OPPO CPH2341","resolution":"360x716","ua_model":"CPH2341","ua_resolution":"1080*2150","platform":"Linux armv8l","os":3,"id":638},{"name":"OPPO CPH2343","resolution":"360x592","ua_model":"CPH2343","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":639},{"name":"OPPO CPH2349","resolution":"320x642","ua_model":"CPH2349","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":640},{"name":"OPPO CPH2357","resolution":"360x768","ua_model":"CPH2357","ua_resolution":"1080*2305","platform":"Linux armv8l","os":3,"id":641},{"name":"OPPO CPH2359","resolution":"360x592","ua_model":"CPH2359","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":642},{"name":"OPPO CPH2363","resolution":"360x592","ua_model":"CPH2363","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":643},{"name":"OPPO CPH2365","resolution":"360x592","ua_model":"CPH2365","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":644},{"name":"OPPO CPH2371","resolution":"360x592","ua_model":"CPH2371","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":645},{"name":"OPPO CPH2373","resolution":"360x592","ua_model":"CPH2373","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":646},{"name":"OPPO CPH2375","resolution":"320x636","ua_model":"CPH2375","ua_resolution":"720*1431","platform":"Linux armv8l","os":3,"id":647},{"name":"OPPO CPH2385","resolution":"320x629","ua_model":"CPH2385","ua_resolution":"720*1417","platform":"Linux armv8l","os":3,"id":648},{"name":"OPPO CPH2387","resolution":"320x644","ua_model":"CPH2387","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":649},{"name":"OPPO CPH2407","resolution":"360x730","ua_model":"CPH2407","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":650},{"name":"OPPO CPH2421","resolution":"320x642","ua_model":"CPH2421","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":651},{"name":"OPPO CPH2455","resolution":"320x634","ua_model":"CPH2455","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":652},{"name":"OPPO CPH2457","resolution":"360x719","ua_model":"CPH2457","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":653},{"name":"OPPO CPH2461","resolution":"360x592","ua_model":"CPH2461","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":654},{"name":"OPPO CPH2471","resolution":"320x644","ua_model":"CPH2471","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":655},{"name":"OPPO CPH2473","resolution":"320x644","ua_model":"CPH2473","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":656},{"name":"OPPO CPH2477","resolution":"320x644","ua_model":"CPH2477","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":657},{"name":"OPPO CPH2481","resolution":"320x635","ua_model":"CPH2481","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":658},{"name":"OPPO CPH2483","resolution":"320x644","ua_model":"CPH2483","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":659},{"name":"OPPO CPH2495","resolution":"320x644","ua_model":"CPH2495","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":660},{"name":"OPPO CPH2505","resolution":"320x638","ua_model":"CPH2505","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":661},{"name":"OPPO CPH2519","resolution":"360x808","ua_model":"CPH2519","ua_resolution":"1080*2424","platform":"Linux armv8l","os":3,"id":662},{"name":"OPPO CPH2521","resolution":"416x894","ua_model":"CPH2521","ua_resolution":"1240*2662","platform":"Linux armv8l","os":3,"id":663},{"name":"OPPO CPH2525","resolution":"360x724","ua_model":"CPH2525","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":664},{"name":"OPPO CPH2527","resolution":"320x635","ua_model":"CPH2527","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":665},{"name":"OPPO CPH2529","resolution":"320x635","ua_model":"CPH2529","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":666},{"name":"OPPO CPH2531","resolution":"320x638","ua_model":"CPH2531","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":667},{"name":"OPPO CPH2553","resolution":"320x635","ua_model":"CPH2553","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":668},{"name":"OPPO CPH2557","resolution":"320x635","ua_model":"CPH2557","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":669},{"name":"OPPO CPH2565","resolution":"320x635","ua_model":"CPH2565","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":670},{"name":"OPPO CPH2577","resolution":"320x635","ua_model":"CPH2577","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":671},{"name":"OPPO CPH2579","resolution":"320x644","ua_model":"CPH2579","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":672},{"name":"OPPO CPH2591","resolution":"320x644","ua_model":"CPH2591","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":673},{"name":"OPPO CPH2599","resolution":"320x638","ua_model":"CPH2599","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":674},{"name":"OPPO CPH2603","resolution":"320x638","ua_model":"CPH2603","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":675},{"name":"OPPO CPH2607","resolution":"360x719","ua_model":"CPH2607","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":676},{"name":"OPPO CPH2617","resolution":"320x644","ua_model":"CPH2617","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":677},{"name":"OPPO Infinix X6525B","resolution":"360x592","ua_model":"Infinix X6525B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":678},{"name":"OPPO K10","resolution":"360x592","ua_model":"K10","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":679},{"name":"OPPO OPG02","resolution":"360x719","ua_model":"OPG02","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":680},{"name":"OPPO PADM00","resolution":"360x712","ua_model":"PADM00","ua_resolution":"1080*2136","platform":"Linux armv8l","os":3,"id":681},{"name":"OPPO PBBM30","resolution":"360x712","ua_model":"PBBM30","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":682},{"name":"OPPO PDBM00","resolution":"360x728","ua_model":"PDBM00","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":683},{"name":"OPPO PDVM00","resolution":"360x764","ua_model":"PDVM00","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":684},{"name":"OPPO PFUM10","resolution":"360x716","ua_model":"PFUM10","ua_resolution":"1080*2150","platform":"Linux armv8l","os":3,"id":685},{"name":"OPPO PHQ110","resolution":"360x724","ua_model":"PHQ110","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":686},{"name":"OPPO RMX1801","resolution":"360x710","ua_model":"RMX1801","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":687},{"name":"OPPO RMX1805","resolution":"320x604","ua_model":"RMX1805","ua_resolution":"720*1359","platform":"Linux armv8l","os":3,"id":688},{"name":"OPPO RMX1807","resolution":"360x754","ua_model":"RMX1807","ua_resolution":"1080*2264","platform":"Linux armv8l","os":3,"id":689},{"name":"OPPO RMX1811","resolution":"360x685","ua_model":"RMX1811","ua_resolution":"720*1371","platform":"Linux armv8l","os":3,"id":690},{"name":"Orbic R678L5","resolution":"360x719","ua_model":"R678L5","ua_resolution":"720*1438","platform":"Linux armv8l","os":3,"id":691},{"name":"OUKITEL C21","resolution":"360x689","ua_model":"C21","ua_resolution":"1080*2067","platform":"Linux armv8l","os":3,"id":692},{"name":"OUKITEL WP19","resolution":"320x654","ua_model":"WP19","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":693},{"name":"OUKITEL WP5 Pro","resolution":"360x592","ua_model":"WP5 Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":694},{"name":"OUKITEL WP7","resolution":"360x698","ua_model":"WP7","ua_resolution":"1080*2096","platform":"Linux armv8l","os":3,"id":695},{"name":"POCO 21061110AG","resolution":"360x592","ua_model":"21061110AG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":696},{"name":"POCO 21091116AG","resolution":"374x752","ua_model":"21091116AG","ua_resolution":"1080*2168","platform":"Linux armv8l","os":3,"id":697},{"name":"POCO 2201116PG","resolution":"360x592","ua_model":"2201116PG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":698},{"name":"POCO 2201116PI","resolution":"392x840","ua_model":"2201116PI","ua_resolution":"1080*2310","platform":"Linux armv8l","os":3,"id":699},{"name":"POCO 2201117PG","resolution":"374x753","ua_model":"2201117PG","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":700},{"name":"POCO 2201117PI","resolution":"392x791","ua_model":"2201117PI","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":701},{"name":"POCO 22021211RG","resolution":"392x796","ua_model":"22021211RG","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":702},{"name":"POCO 220333QPG","resolution":"360x752","ua_model":"220333QPG","ua_resolution":"720*1505","platform":"Linux armv8l","os":3,"id":703},{"name":"POCO 22041216G","resolution":"392x842","ua_model":"22041216G","ua_resolution":"1080*2316","platform":"Linux armv8l","os":3,"id":704},{"name":"POCO 2207117BPG","resolution":"374x753","ua_model":"2207117BPG","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":705},{"name":"POCO 22071219CG","resolution":"392x832","ua_model":"22071219CG","ua_resolution":"1080*2288","platform":"Linux armv8l","os":3,"id":706},{"name":"POCO 22071219CI","resolution":"392x832","ua_model":"22071219CI","ua_resolution":"1080*2288","platform":"Linux armv8l","os":3,"id":707},{"name":"POCO 22101320G","resolution":"392x791","ua_model":"22101320G","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":708},{"name":"POCO 22111317PG","resolution":"392x838","ua_model":"22111317PG","ua_resolution":"1080*2306","platform":"Linux armv8l","os":3,"id":709},{"name":"POCO 22127PC95I","resolution":"360x753","ua_model":"22127PC95I","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":710},{"name":"POCO 23049PCD8G","resolution":"392x791","ua_model":"23049PCD8G","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":711},{"name":"POCO 23049PCD8I","resolution":"392x822","ua_model":"23049PCD8I","ua_resolution":"1080*2262","platform":"Linux armv8l","os":3,"id":712},{"name":"POCO 23076PC4BI","resolution":"392x809","ua_model":"23076PC4BI","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":713},{"name":"POCO 2310FPCA4G","resolution":"360x719","ua_model":"2310FPCA4G","ua_resolution":"720*1438","platform":"Linux armv8l","os":3,"id":714},{"name":"POCO 2311DRK48G","resolution":"406x822","ua_model":"2311DRK48G","ua_resolution":"1220*2468","platform":"Linux armv8l","os":3,"id":715},{"name":"POCO 2311DRK48I","resolution":"406x854","ua_model":"2311DRK48I","ua_resolution":"1220*2562","platform":"Linux armv8l","os":3,"id":716},{"name":"POCO 23122PCD1G","resolution":"406x822","ua_model":"23122PCD1G","ua_resolution":"1220*2466","platform":"Linux armv8l","os":3,"id":717},{"name":"POCO 23122PCD1I","resolution":"508x1070","ua_model":"23122PCD1I","ua_resolution":"1220*2570","platform":"Linux armv8l","os":3,"id":718},{"name":"POCO 2312FPCA6G","resolution":"392x791","ua_model":"2312FPCA6G","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":719},{"name":"POCO M2004J19PI","resolution":"449x896","ua_model":"M2004J19PI","ua_resolution":"1080*2151","platform":"Linux armv8l","os":3,"id":720},{"name":"POCO M2006C3MI","resolution":"360x724","ua_model":"M2006C3MI","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":721},{"name":"POCO M2007J20CG","resolution":"360x592","ua_model":"M2007J20CG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":722},{"name":"POCO M2007J20CI","resolution":"392x792","ua_model":"M2007J20CI","ua_resolution":"1080*2179","platform":"Linux armv8l","os":3,"id":723},{"name":"POCO M2010J19CG","resolution":"374x739","ua_model":"M2010J19CG","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":724},{"name":"POCO M2012K11AG","resolution":"360x592","ua_model":"M2012K11AG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":725},{"name":"POCO M2102J20SG","resolution":"360x592","ua_model":"M2102J20SG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":726},{"name":"POCO M2102J20SI","resolution":"451x948","ua_model":"M2102J20SI","ua_resolution":"1080*2271","platform":"Linux armv8l","os":3,"id":727},{"name":"POCO M2103K19PG","resolution":"360x592","ua_model":"M2103K19PG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":728},{"name":"POCO M2103K19PI","resolution":"392x819","ua_model":"M2103K19PI","ua_resolution":"1080*2253","platform":"Linux armv8l","os":3,"id":729},{"name":"POCO POCO M2 Pro","resolution":"399x804","ua_model":"POCO M2 Pro","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":730},{"name":"RAVOZ RAVOZ Z3 Pro","resolution":"360x737","ua_model":"RAVOZ Z3 Pro","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":731},{"name":"RAVOZ RAVOZ Z6 Lite","resolution":"360x718","ua_model":"RAVOZ Z6 Lite","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":732},{"name":"realme RMP2102","resolution":"685x1094","ua_model":"RMP2102","ua_resolution":"1200*1916","platform":"Linux armv8l","os":3,"id":733},{"name":"realme RMP2103","resolution":"800x1285","ua_model":"RMP2103","ua_resolution":"1200*1928","platform":"Linux armv8l","os":3,"id":734},{"name":"realme RMP2105","resolution":"600x968","ua_model":"RMP2105","ua_resolution":"800*1289","platform":"Linux armv8l","os":3,"id":735},{"name":"realme RMX1821","resolution":"320x607","ua_model":"RMX1821","ua_resolution":"720*1367","platform":"Linux armv8l","os":3,"id":736},{"name":"realme RMX1825","resolution":"320x607","ua_model":"RMX1825","ua_resolution":"720*1367","platform":"Linux armv8l","os":3,"id":737},{"name":"realme RMX1827","resolution":"360x689","ua_model":"RMX1827","ua_resolution":"720*1378","platform":"Linux armv8l","os":3,"id":738},{"name":"realme RMX1831","resolution":"360x754","ua_model":"RMX1831","ua_resolution":"1080*2264","platform":"Linux armv8l","os":3,"id":739},{"name":"realme RMX1833","resolution":"360x754","ua_model":"RMX1833","ua_resolution":"1080*2264","platform":"Linux armv8l","os":3,"id":740},{"name":"realme RMX1851","resolution":"360x592","ua_model":"RMX1851","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":741},{"name":"realme RMX1901","resolution":"360x780","ua_model":"RMX1901","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":742},{"name":"realme RMX1911","resolution":"320x642","ua_model":"RMX1911","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":743},{"name":"realme RMX1919","resolution":"320x642","ua_model":"RMX1919","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":744},{"name":"realme RMX1921","resolution":"360x710","ua_model":"RMX1921","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":745},{"name":"realme RMX1925","resolution":"320x642","ua_model":"RMX1925","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":746},{"name":"realme RMX1931","resolution":"423x870","ua_model":"RMX1931","ua_resolution":"1080*2220","platform":"Linux armv8l","os":3,"id":747},{"name":"realme RMX1945","resolution":"360x706","ua_model":"RMX1945","ua_resolution":"720*1412","platform":"Linux armv8l","os":3,"id":748},{"name":"realme RMX1971","resolution":"360x592","ua_model":"RMX1971","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":749},{"name":"realme RMX1992","resolution":"360x710","ua_model":"RMX1992","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":750},{"name":"realme RMX2001","resolution":"360x592","ua_model":"RMX2001","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":751},{"name":"realme RMX2002","resolution":"360x717","ua_model":"RMX2002","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":752},{"name":"realme RMX2020","resolution":"320x642","ua_model":"RMX2020","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":753},{"name":"realme RMX2027","resolution":"320x642","ua_model":"RMX2027","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":754},{"name":"realme RMX2030","resolution":"320x642","ua_model":"RMX2030","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":755},{"name":"realme RMX2040","resolution":"360x724","ua_model":"RMX2040","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":756},{"name":"realme RMX2050","resolution":"360x728","ua_model":"RMX2050","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":757},{"name":"realme RMX2061","resolution":"360x592","ua_model":"RMX2061","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":758},{"name":"realme RMX2063","resolution":"399x804","ua_model":"RMX2063","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":759},{"name":"realme RMX2081","resolution":"500x1046","ua_model":"RMX2081","ua_resolution":"1080*2257","platform":"Linux armv8l","os":3,"id":760},{"name":"realme RMX2085","resolution":"360x764","ua_model":"RMX2085","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":761},{"name":"realme RMX2101","resolution":"320x635","ua_model":"RMX2101","ua_resolution":"720*1430","platform":"Linux armv8l","os":3,"id":762},{"name":"realme RMX2103","resolution":"320x635","ua_model":"RMX2103","ua_resolution":"720*1430","platform":"Linux armv8l","os":3,"id":763},{"name":"realme RMX2111","resolution":"360x719","ua_model":"RMX2111","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":764},{"name":"realme RMX2117","resolution":"360x719","ua_model":"RMX2117","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":765},{"name":"realme RMX2121","resolution":"360x764","ua_model":"RMX2121","ua_resolution":"1080*2293","platform":"Linux armv8l","os":3,"id":766},{"name":"realme RMX2151","resolution":"360x592","ua_model":"RMX2151","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":767},{"name":"realme RMX2155","resolution":"360x720","ua_model":"RMX2155","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":768},{"name":"realme RMX2156","resolution":"360x592","ua_model":"RMX2156","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":769},{"name":"realme RMX2161","resolution":"360x717","ua_model":"RMX2161","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":770},{"name":"realme RMX2163","resolution":"360x720","ua_model":"RMX2163","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":771},{"name":"realme RMX2170","resolution":"360x592","ua_model":"RMX2170","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":772},{"name":"realme RMX2180","resolution":"320x642","ua_model":"RMX2180","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":773},{"name":"realme RMX2189","resolution":"320x642","ua_model":"RMX2189","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":774},{"name":"realme RMX2193","resolution":"320x638","ua_model":"RMX2193","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":775},{"name":"realme RMX2202","resolution":"360x720","ua_model":"RMX2202","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":776},{"name":"realme RMX3031","resolution":"360x592","ua_model":"RMX3031","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":777},{"name":"realme RMX3061","resolution":"360x724","ua_model":"RMX3061","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":778},{"name":"realme RMX3063","resolution":"320x638","ua_model":"RMX3063","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":779},{"name":"realme RMX3081","resolution":"360x592","ua_model":"RMX3081","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":780},{"name":"realme RMX3085","resolution":"360x592","ua_model":"RMX3085","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":781},{"name":"realme RMX3092","resolution":"360x719","ua_model":"RMX3092","ua_resolution":"1080*2158","platform":"Linux armv8l","os":3,"id":782},{"name":"realme RMX3151","resolution":"360x592","ua_model":"RMX3151","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":783},{"name":"realme RMX3171","resolution":"320x638","ua_model":"RMX3171","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":784},{"name":"realme RMX3191","resolution":"320x638","ua_model":"RMX3191","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":785},{"name":"realme RMX3193","resolution":"360x724","ua_model":"RMX3193","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":786},{"name":"realme RMX3195","resolution":"320x638","ua_model":"RMX3195","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":787},{"name":"realme RMX3197","resolution":"360x724","ua_model":"RMX3197","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":788},{"name":"realme RMX3201","resolution":"320x638","ua_model":"RMX3201","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":789},{"name":"realme RMX3231","resolution":"484x940","ua_model":"RMX3231","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":790},{"name":"realme RMX3235","resolution":"360x724","ua_model":"RMX3235","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":791},{"name":"realme RMX3241","resolution":"360x592","ua_model":"RMX3241","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":792},{"name":"realme RMX3242","resolution":"320x631","ua_model":"RMX3242","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":793},{"name":"realme RMX3261","resolution":"320x638","ua_model":"RMX3261","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":794},{"name":"realme RMX3263","resolution":"320x638","ua_model":"RMX3263","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":795},{"name":"realme RMX3265","resolution":"400x837","ua_model":"RMX3265","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":796},{"name":"realme RMX3268","resolution":"360x724","ua_model":"RMX3268","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":797},{"name":"realme RMX3269","resolution":"320x638","ua_model":"RMX3269","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":798},{"name":"realme RMX3286","resolution":"360x592","ua_model":"RMX3286","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":799},{"name":"realme RMX3301","resolution":"360x728","ua_model":"RMX3301","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":800},{"name":"realme RMX3312","resolution":"423x882","ua_model":"RMX3312","ua_resolution":"1080*2251","platform":"Linux armv8l","os":3,"id":801},{"name":"realme RMX3360","resolution":"360x592","ua_model":"RMX3360","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":802},{"name":"realme RMX3363","resolution":"360x592","ua_model":"RMX3363","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":803},{"name":"realme RMX3370","resolution":"360x592","ua_model":"RMX3370","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":804},{"name":"realme RMX3371","resolution":"423x854","ua_model":"RMX3371","ua_resolution":"1080*2180","platform":"Linux armv8l","os":3,"id":805},{"name":"realme RMX3381","resolution":"320x631","ua_model":"RMX3381","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":806},{"name":"realme RMX3388","resolution":"320x631","ua_model":"RMX3388","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":807},{"name":"realme RMX3392","resolution":"360x717","ua_model":"RMX3392","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":808},{"name":"realme RMX3393","resolution":"360x717","ua_model":"RMX3393","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":809},{"name":"realme RMX3395","resolution":"423x852","ua_model":"RMX3395","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":810},{"name":"realme RMX3430","resolution":"320x638","ua_model":"RMX3430","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":811},{"name":"realme RMX3461","resolution":"320x637","ua_model":"RMX3461","ua_resolution":"1080*2153","platform":"Linux armv8l","os":3,"id":812},{"name":"realme RMX3471","resolution":"360x723","ua_model":"RMX3471","ua_resolution":"1080*2170","platform":"Linux armv8l","os":3,"id":813},{"name":"realme RMX3472","resolution":"360x751","ua_model":"RMX3472","ua_resolution":"1080*2254","platform":"Linux armv8l","os":3,"id":814},{"name":"realme RMX3491","resolution":"360x592","ua_model":"RMX3491","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":815},{"name":"realme RMX3501","resolution":"320x634","ua_model":"RMX3501","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":816},{"name":"realme RMX3506","resolution":"320x638","ua_model":"RMX3506","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":817},{"name":"realme RMX3511","resolution":"360x592","ua_model":"RMX3511","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":818},{"name":"realme RMX3516","resolution":"360x592","ua_model":"RMX3516","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":819},{"name":"realme RMX3521","resolution":"360x592","ua_model":"RMX3521","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":820},{"name":"realme RMX3561","resolution":"320x670","ua_model":"RMX3561","ua_resolution":"1080*2262","platform":"Linux armv8l","os":3,"id":821},{"name":"realme RMX3571","resolution":"360x770","ua_model":"RMX3571","ua_resolution":"1080*2312","platform":"Linux armv8l","os":3,"id":822},{"name":"realme RMX3581","resolution":"320x638","ua_model":"RMX3581","ua_resolution":"720*1437","platform":"Linux armv8l","os":3,"id":823},{"name":"realme RMX3612","resolution":"360x592","ua_model":"RMX3612","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":824},{"name":"realme RMX3623","resolution":"360x724","ua_model":"RMX3623","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":825},{"name":"realme RMX3624","resolution":"320x634","ua_model":"RMX3624","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":826},{"name":"realme RMX3627","resolution":"449x904","ua_model":"RMX3627","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":827},{"name":"realme RMX3630","resolution":"320x635","ua_model":"RMX3630","ua_resolution":"1080*2144","platform":"Linux armv8l","os":3,"id":828},{"name":"realme RMX3660","resolution":"320x634","ua_model":"RMX3660","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":829},{"name":"realme RMX3661","resolution":"423x881","ua_model":"RMX3661","ua_resolution":"1080*2249","platform":"Linux armv8l","os":3,"id":830},{"name":"realme RMX3686","resolution":"360x728","ua_model":"RMX3686","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":831},{"name":"realme RMX3687","resolution":"360x728","ua_model":"RMX3687","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":832},{"name":"realme RMX3690","resolution":"360x724","ua_model":"RMX3690","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":833},{"name":"realme RMX3710","resolution":"360x592","ua_model":"RMX3710","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":834},{"name":"realme RMX3741","resolution":"320x642","ua_model":"RMX3741","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":835},{"name":"realme RMX3750","resolution":"360x720","ua_model":"RMX3750","ua_resolution":"1080*2161","platform":"Linux armv8l","os":3,"id":836},{"name":"realme RMX3760","resolution":"320x634","ua_model":"RMX3760","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":837},{"name":"realme RMX3761","resolution":"320x634","ua_model":"RMX3761","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":838},{"name":"realme RMX3762","resolution":"320x634","ua_model":"RMX3762","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":839},{"name":"realme RMX3771","resolution":"360x728","ua_model":"RMX3771","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":840},{"name":"realme RMX3780","resolution":"320x634","ua_model":"RMX3780","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":841},{"name":"realme RMX3785","resolution":"320x634","ua_model":"RMX3785","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":842},{"name":"realme RMX3830","resolution":"320x634","ua_model":"RMX3830","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":843},{"name":"Redmi 21061119AG","resolution":"360x720","ua_model":"21061119AG","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":844},{"name":"Redmi 21091116AI","resolution":"392x790","ua_model":"21091116AI","ua_resolution":"1080*2174","platform":"Linux armv8l","os":3,"id":845},{"name":"Redmi 21091116C","resolution":"392x827","ua_model":"21091116C","ua_resolution":"1080*2276","platform":"Linux armv8l","os":3,"id":846},{"name":"Redmi 21091116UG","resolution":"392x796","ua_model":"21091116UG","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":847},{"name":"Redmi 21121119SC","resolution":"392x819","ua_model":"21121119SC","ua_resolution":"1080*2253","platform":"Linux armv8l","os":3,"id":848},{"name":"Redmi 21121119SG","resolution":"392x788","ua_model":"21121119SG","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":849},{"name":"Redmi 22011119UY","resolution":"392x788","ua_model":"22011119UY","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":850},{"name":"Redmi 2201116SG","resolution":"360x592","ua_model":"2201116SG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":851},{"name":"Redmi 2201116SI","resolution":"392x824","ua_model":"2201116SI","ua_resolution":"1080*2266","platform":"Linux armv8l","os":3,"id":852},{"name":"Redmi 2201116TG","resolution":"392x791","ua_model":"2201116TG","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":853},{"name":"Redmi 2201116TI","resolution":"392x792","ua_model":"2201116TI","ua_resolution":"1080*2180","platform":"Linux armv8l","os":3,"id":854},{"name":"Redmi 2201117SG","resolution":"374x753","ua_model":"2201117SG","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":855},{"name":"Redmi 2201117SI","resolution":"392x822","ua_model":"2201117SI","ua_resolution":"1080*2263","platform":"Linux armv8l","os":3,"id":856},{"name":"Redmi 2201117SL","resolution":"392x822","ua_model":"2201117SL","ua_resolution":"1080*2263","platform":"Linux armv8l","os":3,"id":857},{"name":"Redmi 2201117SY","resolution":"392x791","ua_model":"2201117SY","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":858},{"name":"Redmi 2201117TG","resolution":"360x592","ua_model":"2201117TG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":859},{"name":"Redmi 2201117TI","resolution":"392x791","ua_model":"2201117TI","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":860},{"name":"Redmi 2201117TL","resolution":"392x791","ua_model":"2201117TL","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":861},{"name":"Redmi 2201117TY","resolution":"392x822","ua_model":"2201117TY","ua_resolution":"1080*2263","platform":"Linux armv8l","os":3,"id":862},{"name":"Redmi 220233L2G","resolution":"360x724","ua_model":"220233L2G","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":863},{"name":"Redmi 220233L2I","resolution":"360x724","ua_model":"220233L2I","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":864},{"name":"Redmi 22031116BG","resolution":"392x789","ua_model":"22031116BG","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":865},{"name":"Redmi 220333QAG","resolution":"360x752","ua_model":"220333QAG","ua_resolution":"720*1505","platform":"Linux armv8l","os":3,"id":866},{"name":"Redmi 220333QBI","resolution":"360x753","ua_model":"220333QBI","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":867},{"name":"Redmi 220333QL","resolution":"350x731","ua_model":"220333QL","ua_resolution":"720*1504","platform":"Linux armv8l","os":3,"id":868},{"name":"Redmi 220333QNY","resolution":"360x784","ua_model":"220333QNY","ua_resolution":"720*1569","platform":"Linux armv8l","os":3,"id":869},{"name":"Redmi 22041219G","resolution":"392x832","ua_model":"22041219G","ua_resolution":"1080*2288","platform":"Linux armv8l","os":3,"id":870},{"name":"Redmi 22071219AI","resolution":"392x832","ua_model":"22071219AI","ua_resolution":"1080*2288","platform":"Linux armv8l","os":3,"id":871},{"name":"Redmi 220733SFG","resolution":"360x759","ua_model":"220733SFG","ua_resolution":"720*1518","platform":"Linux armv8l","os":3,"id":872},{"name":"Redmi 220733SL","resolution":"423x892","ua_model":"220733SL","ua_resolution":"720*1518","platform":"Linux armv8l","os":3,"id":873},{"name":"Redmi 22081283G","resolution":"685x1126","ua_model":"22081283G","ua_resolution":"1200*1972","platform":"Linux armv8l","os":3,"id":874},{"name":"Redmi 2209116AG","resolution":"374x753","ua_model":"2209116AG","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":875},{"name":"Redmi 22101316G","resolution":"392x791","ua_model":"22101316G","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":876},{"name":"Redmi 22101316I","resolution":"392x791","ua_model":"22101316I","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":877},{"name":"Redmi 22101316UG","resolution":"392x791","ua_model":"22101316UG","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":878},{"name":"Redmi 22111317G","resolution":"392x838","ua_model":"22111317G","ua_resolution":"1080*2306","platform":"Linux armv8l","os":3,"id":879},{"name":"Redmi 22111317I","resolution":"490x1000","ua_model":"22111317I","ua_resolution":"1080*2202","platform":"Linux armv8l","os":3,"id":880},{"name":"Redmi 22120RN86G","resolution":"360x753","ua_model":"22120RN86G","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":881},{"name":"Redmi 22120RN86I","resolution":"360x753","ua_model":"22120RN86I","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":882},{"name":"Redmi 2212ARNC4L","resolution":"360x753","ua_model":"2212ARNC4L","ua_resolution":"720*1507","platform":"Linux armv8l","os":3,"id":883},{"name":"Redmi 23021RAA2Y","resolution":"392x791","ua_model":"23021RAA2Y","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":884},{"name":"Redmi 23021RAAEG","resolution":"360x592","ua_model":"23021RAAEG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":885},{"name":"Redmi 23026RN54G","resolution":"360x730","ua_model":"23026RN54G","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":886},{"name":"Redmi 23027RAD4I","resolution":"392x822","ua_model":"23027RAD4I","ua_resolution":"1080*2262","platform":"Linux armv8l","os":3,"id":887},{"name":"Redmi 23028RA60L","resolution":"392x791","ua_model":"23028RA60L","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":888},{"name":"Redmi 23028RN4DG","resolution":"360x730","ua_model":"23028RN4DG","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":889},{"name":"Redmi 23028RNCAG","resolution":"320x643","ua_model":"23028RNCAG","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":890},{"name":"Redmi 2303CRA44A","resolution":"392x791","ua_model":"2303CRA44A","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":891},{"name":"Redmi 2303ERA42L","resolution":"374x753","ua_model":"2303ERA42L","ua_resolution":"1080*2171","platform":"Linux armv8l","os":3,"id":892},{"name":"Redmi 23053RN02I","resolution":"392x798","ua_model":"23053RN02I","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":893},{"name":"Redmi 23053RN02L","resolution":"374x770","ua_model":"23053RN02L","ua_resolution":"1080*2220","platform":"Linux armv8l","os":3,"id":894},{"name":"Redmi 23053RN02Y","resolution":"392x809","ua_model":"23053RN02Y","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":895},{"name":"Redmi 23073RPBFG","resolution":"685x1081","ua_model":"23073RPBFG","ua_resolution":"1200*1892","platform":"Linux armv8l","os":3,"id":896},{"name":"Redmi 23076RA4BC","resolution":"392x809","ua_model":"23076RA4BC","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":897},{"name":"Redmi 23076RN4BI","resolution":"392x798","ua_model":"23076RN4BI","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":898},{"name":"Redmi 23076RN8DY","resolution":"392x856","ua_model":"23076RN8DY","ua_resolution":"1080*2356","platform":"Linux armv8l","os":3,"id":899},{"name":"Redmi 23077RABDC","resolution":"392x840","ua_model":"23077RABDC","ua_resolution":"1080*2312","platform":"Linux armv8l","os":3,"id":900},{"name":"Redmi 23090RA98G","resolution":"406x822","ua_model":"23090RA98G","ua_resolution":"1220*2466","platform":"Linux armv8l","os":3,"id":901},{"name":"Redmi 23090RA98I","resolution":"406x869","ua_model":"23090RA98I","ua_resolution":"1220*2608","platform":"Linux armv8l","os":3,"id":902},{"name":"Redmi 23100RN82L","resolution":"360x719","ua_model":"23100RN82L","ua_resolution":"720*1438","platform":"Linux armv8l","os":3,"id":903},{"name":"Redmi 23106RN0DA","resolution":"320x633","ua_model":"23106RN0DA","ua_resolution":"720*1426","platform":"Linux armv8l","os":3,"id":904},{"name":"Redmi 23108RN04Y","resolution":"360x719","ua_model":"23108RN04Y","ua_resolution":"720*1438","platform":"Linux armv8l","os":3,"id":905},{"name":"Redmi 23117RA68G","resolution":"392x780","ua_model":"23117RA68G","ua_resolution":"1080*2146","platform":"Linux armv8l","os":3,"id":906},{"name":"Redmi 2311DRN14I","resolution":"360x719","ua_model":"2311DRN14I","ua_resolution":"720*1438","platform":"Linux armv8l","os":3,"id":907},{"name":"Redmi 23124RA7EO","resolution":"392x822","ua_model":"23124RA7EO","ua_resolution":"1080*2262","platform":"Linux armv8l","os":3,"id":908},{"name":"Redmi 23129RA5FL","resolution":"392x791","ua_model":"23129RA5FL","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":909},{"name":"Redmi 23129RAA4G","resolution":"392x791","ua_model":"23129RAA4G","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":910},{"name":"Redmi 23129RN51X","resolution":"320x655","ua_model":"23129RN51X","ua_resolution":"720*1474","platform":"Linux armv8l","os":3,"id":911},{"name":"Redmi 2312CRNCCL","resolution":"423x882","ua_model":"2312CRNCCL","ua_resolution":"720*1500","platform":"Linux armv8l","os":3,"id":912},{"name":"Redmi 2312DRA50C","resolution":"406x853","ua_model":"2312DRA50C","ua_resolution":"1220*2560","platform":"Linux armv8l","os":3,"id":913},{"name":"Redmi 2312DRA50G","resolution":"406x822","ua_model":"2312DRA50G","ua_resolution":"1220*2466","platform":"Linux armv8l","os":3,"id":914},{"name":"Redmi 2312DRA50I","resolution":"406x869","ua_model":"2312DRA50I","ua_resolution":"1220*2608","platform":"Linux armv8l","os":3,"id":915},{"name":"Redmi 2312DRAABG","resolution":"392x822","ua_model":"2312DRAABG","ua_resolution":"1080*2262","platform":"Linux armv8l","os":3,"id":916},{"name":"Redmi 2312DRAABI","resolution":"392x791","ua_model":"2312DRAABI","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":917},{"name":"Redmi 5","resolution":"360x672","ua_model":"Redmi 5","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":918},{"name":"Redmi 5A","resolution":"360x640","ua_model":"Redmi 5A","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":919},{"name":"Redmi 6","resolution":"342x637","ua_model":"Redmi 6","ua_resolution":"720*1339","platform":"Linux armv8l","os":3,"id":920},{"name":"Redmi 6A","resolution":"320x592","ua_model":"Redmi 6A","ua_resolution":"720*1332","platform":"Linux armv8l","os":3,"id":921},{"name":"Redmi 6 Pro","resolution":"392x738","ua_model":"Redmi 6 Pro","ua_resolution":"1080*2031","platform":"Linux armv8l","os":3,"id":922},{"name":"Redmi 7","resolution":"360x760","ua_model":"Redmi 7","ua_resolution":"720*1520","platform":"Linux armv8l","os":3,"id":923},{"name":"Redmi 7A","resolution":"360x672","ua_model":"Redmi 7A","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":924},{"name":"Redmi 8","resolution":"360x760","ua_model":"Redmi 8","ua_resolution":"720*1520","platform":"Linux armv8l","os":3,"id":925},{"name":"Redmi 8A","resolution":"342x649","ua_model":"Redmi 8A","ua_resolution":"720*1364","platform":"Linux armv8l","os":3,"id":926},{"name":"Redmi Go","resolution":"320x568","ua_model":"Redmi Go","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":927},{"name":"Redmi K20","resolution":"392x803","ua_model":"Redmi K20","ua_resolution":"1080*2210","platform":"Linux armv8l","os":3,"id":928},{"name":"Redmi K20 Pro","resolution":"360x592","ua_model":"Redmi K20 Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":929},{"name":"Redmi M2003J15SC","resolution":"360x592","ua_model":"M2003J15SC","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":930},{"name":"Redmi M2004J19C","resolution":"360x592","ua_model":"M2004J19C","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":931},{"name":"Redmi M2006C3LG","resolution":"342x687","ua_model":"M2006C3LG","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":932},{"name":"Redmi M2006C3LI","resolution":"360x724","ua_model":"M2006C3LI","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":933},{"name":"Redmi M2006C3LII","resolution":"360x724","ua_model":"M2006C3LII","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":934},{"name":"Redmi M2006C3MG","resolution":"342x687","ua_model":"M2006C3MG","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":935},{"name":"Redmi M2006C3MII","resolution":"360x724","ua_model":"M2006C3MII","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":936},{"name":"Redmi M2006C3MNG","resolution":"360x724","ua_model":"M2006C3MNG","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":937},{"name":"Redmi M2010J19SG","resolution":"360x592","ua_model":"M2010J19SG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":938},{"name":"Redmi M2010J19SI","resolution":"490x969","ua_model":"M2010J19SI","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":939},{"name":"Redmi M2010J19SY","resolution":"392x775","ua_model":"M2010J19SY","ua_resolution":"1080*2132","platform":"Linux armv8l","os":3,"id":940},{"name":"Redmi M2012K10C","resolution":"392x794","ua_model":"M2012K10C","ua_resolution":"1080*2186","platform":"Linux armv8l","os":3,"id":941},{"name":"Redmi M2101K6G","resolution":"360x592","ua_model":"M2101K6G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":942},{"name":"Redmi M2101K6I","resolution":"392x791","ua_model":"M2101K6I","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":943},{"name":"Redmi M2101K6P","resolution":"392x791","ua_model":"M2101K6P","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":944},{"name":"Redmi M2101K7AG","resolution":"392x791","ua_model":"M2101K7AG","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":945},{"name":"Redmi M2101K7BG","resolution":"392x791","ua_model":"M2101K7BG","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":946},{"name":"Redmi M2101K7BI","resolution":"392x780","ua_model":"M2101K7BI","ua_resolution":"1080*2147","platform":"Linux armv8l","os":3,"id":947},{"name":"Redmi M2101K7BL","resolution":"360x592","ua_model":"M2101K7BL","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":948},{"name":"Redmi M2101K7BNY","resolution":"360x592","ua_model":"M2101K7BNY","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":949},{"name":"Redmi M2103K19C","resolution":"392x788","ua_model":"M2103K19C","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":950},{"name":"Redmi M2103K19G","resolution":"360x592","ua_model":"M2103K19G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":951},{"name":"Redmi M2103K19I","resolution":"392x788","ua_model":"M2103K19I","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":952},{"name":"Redmi Note 10 Lite","resolution":"392x819","ua_model":"Redmi Note 10 Lite","ua_resolution":"1080*2254","platform":"Linux armv8l","os":3,"id":953},{"name":"Redmi Note 4","resolution":"360x640","ua_model":"Redmi Note 4","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":954},{"name":"Redmi Note 5","resolution":"360x592","ua_model":"Redmi Note 5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":955},{"name":"Redmi Note 5 Pro","resolution":"360x592","ua_model":"Redmi Note 5 Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":956},{"name":"Redmi Note 7","resolution":"360x592","ua_model":"Redmi Note 7","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":957},{"name":"Redmi Note 7 Pro","resolution":"360x592","ua_model":"Redmi Note 7 Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":958},{"name":"Redmi Note 7S","resolution":"392x764","ua_model":"Redmi Note 7S","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":959},{"name":"Redmi Note 8","resolution":"360x592","ua_model":"Redmi Note 8","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":960},{"name":"Redmi Note 8 Pro","resolution":"392x776","ua_model":"Redmi Note 8 Pro","ua_resolution":"1080*2134","platform":"Linux armv8l","os":3,"id":961},{"name":"Redmi Note 8T","resolution":"360x592","ua_model":"Redmi Note 8T","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":962},{"name":"Redmi Note 9 Pro","resolution":"392x777","ua_model":"Redmi Note 9 Pro","ua_resolution":"1080*2138","platform":"Linux armv8l","os":3,"id":963},{"name":"Redmi S2","resolution":"360x672","ua_model":"Redmi S2","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":964},{"name":"Redmi XIG02","resolution":"392x788","ua_model":"XIG02","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":965},{"name":"Redmi Y2","resolution":"360x672","ua_model":"Redmi Y2","ua_resolution":"720*1344","platform":"Linux armv8l","os":3,"id":966},{"name":"Redmi Y3","resolution":"360x684","ua_model":"Redmi Y3","ua_resolution":"720*1368","platform":"Linux armv8l","os":3,"id":967},{"name":"Safaricom NEON_RAY_PRO","resolution":"360x592","ua_model":"NEON_RAY_PRO","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":968},{"name":"Samsung Galaxy Note8","resolution":"412x846","ua_model":"SM-N950U","ua_resolution":"1440*2960","platform":"Linux armv8l","os":3,"id":969},{"name":"Samsung Galaxy S20","resolution":"360x800","ua_model":"SM-G980F","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":970},{"name":"Samsung Galaxy S20 +","resolution":"384x854","ua_model":"SM-G985F","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":971},{"name":"Samsung Galaxy S20 Ultra","resolution":"412x915","ua_model":"SM-G988U","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":972},{"name":"Samsung Galaxy S21","resolution":"360x800","ua_model":"SM-G991B","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":973},{"name":"Samsung Galaxy S21 +","resolution":"384x854","ua_model":"SM-G996U","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":974},{"name":"Samsung Galaxy S21 Ultra","resolution":"412x915","ua_model":"SM-G998B","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":975},{"name":"Samsung Galaxy S22","resolution":"360x780","ua_model":"SM-S901B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":976},{"name":"Samsung Galaxy S22 +","resolution":"384x832","ua_model":"SM-S906B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":977},{"name":"Samsung Galaxy S22 Ultra","resolution":"384x824","ua_model":"SM-S908B","ua_resolution":"1440*3088","platform":"Linux armv8l","os":3,"id":978},{"name":"Samsung Galaxy S9+","resolution":"360x740","ua_model":"SM-G965U","ua_resolution":"1440*2960","platform":"Linux armv8l","os":3,"id":979},{"name":"Samsung SAMSUNG-SM-G935A","resolution":"360x640","ua_model":"SAMSUNG-SM-G935A","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":980},{"name":"Samsung SC-01K","resolution":"411x830","ua_model":"SC-01K","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":981},{"name":"Samsung SC-02K","resolution":"360x692","ua_model":"SC-02K","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":982},{"name":"Samsung SC-02L","resolution":"360x692","ua_model":"SC-02L","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":983},{"name":"Samsung SC-03L","resolution":"360x592","ua_model":"SC-03L","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":984},{"name":"Samsung SC-42A","resolution":"320x652","ua_model":"SC-42A","ua_resolution":"720*1467","platform":"Linux armv8l","os":3,"id":985},{"name":"Samsung SC-51A","resolution":"384x777","ua_model":"SC-51A","ua_resolution":"720*1458","platform":"Linux armv8l","os":3,"id":986},{"name":"Samsung SC-51B","resolution":"360x725","ua_model":"SC-51B","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":987},{"name":"Samsung SCG06","resolution":"411x808","ua_model":"SCG06","ua_resolution":"1080*2123","platform":"Linux armv8l","os":3,"id":988},{"name":"Samsung SM-A013G","resolution":"360x692","ua_model":"SM-A013G","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":989},{"name":"Samsung SM-A013M","resolution":"360x692","ua_model":"SM-A013M","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":990},{"name":"Samsung SM-A015F","resolution":"360x682","ua_model":"SM-A015F","ua_resolution":"720*1365","platform":"Linux armv8l","os":3,"id":991},{"name":"Samsung SM-A015G","resolution":"360x682","ua_model":"SM-A015G","ua_resolution":"720*1365","platform":"Linux armv8l","os":3,"id":992},{"name":"Samsung SM-A015M","resolution":"320x601","ua_model":"SM-A015M","ua_resolution":"720*1353","platform":"Linux armv8l","os":3,"id":993},{"name":"Samsung SM-A015T1","resolution":"360x682","ua_model":"SM-A015T1","ua_resolution":"720*1365","platform":"Linux armv8l","os":3,"id":994},{"name":"Samsung SM-A022F","resolution":"320x643","ua_model":"SM-A022F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":995},{"name":"Samsung SM-A022G","resolution":"384x781","ua_model":"SM-A022G","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":996},{"name":"Samsung SM-A022M","resolution":"320x643","ua_model":"SM-A022M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":997},{"name":"Samsung SM-A025A","resolution":"411x840","ua_model":"SM-A025A","ua_resolution":"720*1471","platform":"Linux armv8l","os":3,"id":998},{"name":"Samsung SM-A025F","resolution":"320x643","ua_model":"SM-A025F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":999},{"name":"Samsung SM-A025G","resolution":"411x840","ua_model":"SM-A025G","ua_resolution":"720*1471","platform":"Linux armv8l","os":3,"id":1000},{"name":"Samsung SM-A025M","resolution":"344x697","ua_model":"SM-A025M","ua_resolution":"720*1455","platform":"Linux armv8l","os":3,"id":1001},{"name":"Samsung SM-A025U","resolution":"320x643","ua_model":"SM-A025U","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1002},{"name":"Samsung SM-A025V","resolution":"411x840","ua_model":"SM-A025V","ua_resolution":"720*1471","platform":"Linux armv8l","os":3,"id":1003},{"name":"Samsung SM-A032F","resolution":"320x643","ua_model":"SM-A032F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1004},{"name":"Samsung SM-A032M","resolution":"320x643","ua_model":"SM-A032M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1005},{"name":"Samsung SM-A035F","resolution":"320x643","ua_model":"SM-A035F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1006},{"name":"Samsung SM-A035G","resolution":"384x781","ua_model":"SM-A035G","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1007},{"name":"Samsung SM-A035M","resolution":"320x643","ua_model":"SM-A035M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1008},{"name":"Samsung SM-A037F","resolution":"320x643","ua_model":"SM-A037F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1009},{"name":"Samsung SM-A037G","resolution":"384x814","ua_model":"SM-A037G","ua_resolution":"720*1527","platform":"Linux armv8l","os":3,"id":1010},{"name":"Samsung SM-A037M","resolution":"320x643","ua_model":"SM-A037M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1011},{"name":"Samsung SM-A037U","resolution":"320x643","ua_model":"SM-A037U","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1012},{"name":"Samsung SM-A037U1","resolution":"384x781","ua_model":"SM-A037U1","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1013},{"name":"Samsung SM-A037W","resolution":"360x592","ua_model":"SM-A037W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1014},{"name":"Samsung SM-A042F","resolution":"320x643","ua_model":"SM-A042F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1015},{"name":"Samsung SM-A042M","resolution":"320x643","ua_model":"SM-A042M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1016},{"name":"Samsung SM-A045F","resolution":"320x643","ua_model":"SM-A045F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1017},{"name":"Samsung SM-A045M","resolution":"411x797","ua_model":"SM-A045M","ua_resolution":"720*1396","platform":"Linux armv8l","os":3,"id":1018},{"name":"Samsung SM-A047F","resolution":"320x643","ua_model":"SM-A047F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1019},{"name":"Samsung SM-A047M","resolution":"320x643","ua_model":"SM-A047M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1020},{"name":"Samsung SM-A055F","resolution":"320x636","ua_model":"SM-A055F","ua_resolution":"720*1433","platform":"Linux armv8l","os":3,"id":1021},{"name":"Samsung SM-A055M","resolution":"320x636","ua_model":"SM-A055M","ua_resolution":"720*1433","platform":"Linux armv8l","os":3,"id":1022},{"name":"Samsung SM-A057F","resolution":"320x641","ua_model":"SM-A057F","ua_resolution":"1080*2165","platform":"Linux armv8l","os":3,"id":1023},{"name":"Samsung SM-A057M","resolution":"320x641","ua_model":"SM-A057M","ua_resolution":"1080*2165","platform":"Linux armv8l","os":3,"id":1024},{"name":"Samsung SM-A102U","resolution":"320x617","ua_model":"SM-A102U","ua_resolution":"720*1390","platform":"Linux armv8l","os":3,"id":1025},{"name":"Samsung SM-A102U1","resolution":"360x703","ua_model":"SM-A102U1","ua_resolution":"720*1406","platform":"Linux armv8l","os":3,"id":1026},{"name":"Samsung SM-A102W","resolution":"360x734","ua_model":"SM-A102W","ua_resolution":"720*1468","platform":"Linux armv8l","os":3,"id":1027},{"name":"Samsung SM-A105F","resolution":"320x603","ua_model":"SM-A105F","ua_resolution":"720*1358","platform":"Linux armv8l","os":3,"id":1028},{"name":"Samsung SM-A105FN","resolution":"411x789","ua_model":"SM-A105FN","ua_resolution":"720*1382","platform":"Linux armv8l","os":3,"id":1029},{"name":"Samsung SM-A105G","resolution":"320x603","ua_model":"SM-A105G","ua_resolution":"720*1358","platform":"Linux armv8l","os":3,"id":1030},{"name":"Samsung SM-A105M","resolution":"320x603","ua_model":"SM-A105M","ua_resolution":"720*1358","platform":"Linux armv8l","os":3,"id":1031},{"name":"Samsung SM-A107F","resolution":"320x603","ua_model":"SM-A107F","ua_resolution":"720*1357","platform":"Linux armv8l","os":3,"id":1032},{"name":"Samsung SM-A107M","resolution":"320x603","ua_model":"SM-A107M","ua_resolution":"720*1357","platform":"Linux armv8l","os":3,"id":1033},{"name":"Samsung SM-A115A","resolution":"384x749","ua_model":"SM-A115A","ua_resolution":"720*1405","platform":"Linux armv8l","os":3,"id":1034},{"name":"Samsung SM-A115AZ","resolution":"360x699","ua_model":"SM-A115AZ","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1035},{"name":"Samsung SM-A115F","resolution":"320x616","ua_model":"SM-A115F","ua_resolution":"720*1387","platform":"Linux armv8l","os":3,"id":1036},{"name":"Samsung SM-A115M","resolution":"320x616","ua_model":"SM-A115M","ua_resolution":"720*1387","platform":"Linux armv8l","os":3,"id":1037},{"name":"Samsung SM-A115U","resolution":"411x806","ua_model":"SM-A115U","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1038},{"name":"Samsung SM-A115U1","resolution":"411x806","ua_model":"SM-A115U1","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1039},{"name":"Samsung SM-A125F","resolution":"320x643","ua_model":"SM-A125F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1040},{"name":"Samsung SM-A125M","resolution":"320x643","ua_model":"SM-A125M","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1041},{"name":"Samsung SM-A125N","resolution":"360x592","ua_model":"SM-A125N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1042},{"name":"Samsung SM-A125U","resolution":"320x643","ua_model":"SM-A125U","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1043},{"name":"Samsung SM-A125U1","resolution":"360x592","ua_model":"SM-A125U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1044},{"name":"Samsung SM-A127F","resolution":"320x644","ua_model":"SM-A127F","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":1045},{"name":"Samsung SM-A127M","resolution":"320x644","ua_model":"SM-A127M","ua_resolution":"720*1449","platform":"Linux armv8l","os":3,"id":1046},{"name":"Samsung SM-A135F","resolution":"360x592","ua_model":"SM-A135F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1047},{"name":"Samsung SM-A135M","resolution":"338x687","ua_model":"SM-A135M","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":1048},{"name":"Samsung SM-A135N","resolution":"384x785","ua_model":"SM-A135N","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1049},{"name":"Samsung SM-A135U","resolution":"364x742","ua_model":"SM-A135U","ua_resolution":"1080*2201","platform":"Linux armv8l","os":3,"id":1050},{"name":"Samsung SM-A136B","resolution":"384x781","ua_model":"SM-A136B","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1051},{"name":"Samsung SM-A136S","resolution":"384x781","ua_model":"SM-A136S","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1052},{"name":"Samsung SM-A136U","resolution":"320x643","ua_model":"SM-A136U","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1053},{"name":"Samsung SM-A136U1","resolution":"360x729","ua_model":"SM-A136U1","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":1054},{"name":"Samsung SM-A137F","resolution":"320x646","ua_model":"SM-A137F","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":1055},{"name":"Samsung SM-A145F","resolution":"320x646","ua_model":"SM-A145F","ua_resolution":"1080*2182","platform":"Linux armv8l","os":3,"id":1056},{"name":"Samsung SM-A145M","resolution":"360x592","ua_model":"SM-A145M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1057},{"name":"Samsung SM-A145MB","resolution":"360x733","ua_model":"SM-A145MB","ua_resolution":"1080*2200","platform":"Linux armv8l","os":3,"id":1058},{"name":"Samsung SM-A145P","resolution":"320x646","ua_model":"SM-A145P","ua_resolution":"1080*2182","platform":"Linux armv8l","os":3,"id":1059},{"name":"Samsung SM-A145R","resolution":"320x646","ua_model":"SM-A145R","ua_resolution":"1080*2182","platform":"Linux armv8l","os":3,"id":1060},{"name":"Samsung SM-A146B","resolution":"320x646","ua_model":"SM-A146B","ua_resolution":"1080*2182","platform":"Linux armv8l","os":3,"id":1061},{"name":"Samsung SM-A146M","resolution":"320x646","ua_model":"SM-A146M","ua_resolution":"1080*2182","platform":"Linux armv8l","os":3,"id":1062},{"name":"Samsung SM-A146P","resolution":"338x687","ua_model":"SM-A146P","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":1063},{"name":"Samsung SM-A146U","resolution":"360x640","ua_model":"SM-A146U","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1064},{"name":"Samsung SM-A146U1","resolution":"384x785","ua_model":"SM-A146U1","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1065},{"name":"Samsung SM-A155F","resolution":"411x774","ua_model":"SM-A155F","ua_resolution":"1080*2034","platform":"Linux armv8l","os":3,"id":1066},{"name":"Samsung SM-A155M","resolution":"320x621","ua_model":"SM-A155M","ua_resolution":"1080*2098","platform":"Linux armv8l","os":3,"id":1067},{"name":"Samsung SM-A156B","resolution":"320x621","ua_model":"SM-A156B","ua_resolution":"1080*2098","platform":"Linux armv8l","os":3,"id":1068},{"name":"Samsung SM-A156E","resolution":"320x621","ua_model":"SM-A156E","ua_resolution":"1080*2098","platform":"Linux armv8l","os":3,"id":1069},{"name":"Samsung SM-A156M","resolution":"338x663","ua_model":"SM-A156M","ua_resolution":"1080*2114","platform":"Linux armv8l","os":3,"id":1070},{"name":"Samsung SM-A156U","resolution":"384x755","ua_model":"SM-A156U","ua_resolution":"1080*2125","platform":"Linux armv8l","os":3,"id":1071},{"name":"Samsung SM-A202F","resolution":"320x619","ua_model":"SM-A202F","ua_resolution":"720*1394","platform":"Linux armv8l","os":3,"id":1072},{"name":"Samsung SM-A205F","resolution":"320x621","ua_model":"SM-A205F","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1073},{"name":"Samsung SM-A205FN","resolution":"384x755","ua_model":"SM-A205FN","ua_resolution":"720*1417","platform":"Linux armv8l","os":3,"id":1074},{"name":"Samsung SM-A205G","resolution":"320x621","ua_model":"SM-A205G","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1075},{"name":"Samsung SM-A205GN","resolution":"411x813","ua_model":"SM-A205GN","ua_resolution":"720*1423","platform":"Linux armv8l","os":3,"id":1076},{"name":"Samsung SM-A205U","resolution":"320x621","ua_model":"SM-A205U","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1077},{"name":"Samsung SM-A205YN","resolution":"411x813","ua_model":"SM-A205YN","ua_resolution":"720*1423","platform":"Linux armv8l","os":3,"id":1078},{"name":"Samsung SM-A207F","resolution":"320x621","ua_model":"SM-A207F","ua_resolution":"720*1398","platform":"Linux armv8l","os":3,"id":1079},{"name":"Samsung SM-A207M","resolution":"349x445","ua_model":"SM-A207M","ua_resolution":"612*780","platform":"Linux armv8l","os":3,"id":1080},{"name":"Samsung SM-A215U","resolution":"320x630","ua_model":"SM-A215U","ua_resolution":"720*1419","platform":"Linux armv8l","os":3,"id":1081},{"name":"Samsung SM-A215W","resolution":"360x592","ua_model":"SM-A215W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1082},{"name":"Samsung SM-A217F","resolution":"320x632","ua_model":"SM-A217F","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":1083},{"name":"Samsung SM-A217M","resolution":"320x632","ua_model":"SM-A217M","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":1084},{"name":"Samsung SM-A217N","resolution":"411x827","ua_model":"SM-A217N","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":1085},{"name":"Samsung SM-A225F","resolution":"320x637","ua_model":"SM-A225F","ua_resolution":"720*1434","platform":"Linux armv8l","os":3,"id":1086},{"name":"Samsung SM-A225M","resolution":"338x677","ua_model":"SM-A225M","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1087},{"name":"Samsung SM-A226B","resolution":"360x592","ua_model":"SM-A226B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1088},{"name":"Samsung SM-A226BR","resolution":"360x592","ua_model":"SM-A226BR","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1089},{"name":"Samsung SM-A226L","resolution":"411x844","ua_model":"SM-A226L","ua_resolution":"1080*2217","platform":"Linux armv8l","os":3,"id":1090},{"name":"Samsung SM-A235F","resolution":"360x592","ua_model":"SM-A235F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1091},{"name":"Samsung SM-A235M","resolution":"360x592","ua_model":"SM-A235M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1092},{"name":"Samsung SM-A235N","resolution":"384x784","ua_model":"SM-A235N","ua_resolution":"1080*2207","platform":"Linux armv8l","os":3,"id":1093},{"name":"Samsung SM-A236E","resolution":"320x646","ua_model":"SM-A236E","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":1094},{"name":"Samsung SM-A236U","resolution":"360x592","ua_model":"SM-A236U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1095},{"name":"Samsung SM-A236U1","resolution":"360x592","ua_model":"SM-A236U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1096},{"name":"Samsung SM-A245F","resolution":"320x622","ua_model":"SM-A245F","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":1097},{"name":"Samsung SM-A245M","resolution":"320x622","ua_model":"SM-A245M","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":1098},{"name":"Samsung SM-A256E","resolution":"320x622","ua_model":"SM-A256E","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":1099},{"name":"Samsung SM-A260F","resolution":"360x592","ua_model":"SM-A260F","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1100},{"name":"Samsung SM-A260G","resolution":"360x592","ua_model":"SM-A260G","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1101},{"name":"Samsung SM-A3050","resolution":"411x813","ua_model":"SM-A3050","ua_resolution":"720*1423","platform":"Linux armv8l","os":3,"id":1102},{"name":"Samsung SM-A305F","resolution":"320x620","ua_model":"SM-A305F","ua_resolution":"1080*2095","platform":"Linux armv8l","os":3,"id":1103},{"name":"Samsung SM-A305FN","resolution":"411x844","ua_model":"SM-A305FN","ua_resolution":"1080*2218","platform":"Linux armv8l","os":3,"id":1104},{"name":"Samsung SM-A305G","resolution":"360x592","ua_model":"SM-A305G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1105},{"name":"Samsung SM-A307FN","resolution":"320x621","ua_model":"SM-A307FN","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1106},{"name":"Samsung SM-A307G","resolution":"320x621","ua_model":"SM-A307G","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1107},{"name":"Samsung SM-A307GN","resolution":"411x813","ua_model":"SM-A307GN","ua_resolution":"720*1423","platform":"Linux armv8l","os":3,"id":1108},{"name":"Samsung SM-A307GT","resolution":"384x755","ua_model":"SM-A307GT","ua_resolution":"720*1417","platform":"Linux armv8l","os":3,"id":1109},{"name":"Samsung SM-A310F","resolution":"360x640","ua_model":"SM-A310F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1110},{"name":"Samsung SM-A315F","resolution":"360x592","ua_model":"SM-A315F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1111},{"name":"Samsung SM-A315G","resolution":"360x592","ua_model":"SM-A315G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1112},{"name":"Samsung SM-A315N","resolution":"360x725","ua_model":"SM-A315N","ua_resolution":"1080*2177","platform":"Linux armv8l","os":3,"id":1113},{"name":"Samsung SM-A325F","resolution":"360x592","ua_model":"SM-A325F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1114},{"name":"Samsung SM-A325M","resolution":"360x592","ua_model":"SM-A325M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1115},{"name":"Samsung SM-A325N","resolution":"411x835","ua_model":"SM-A325N","ua_resolution":"1080*2194","platform":"Linux armv8l","os":3,"id":1116},{"name":"Samsung SM-A326B","resolution":"360x725","ua_model":"SM-A326B","ua_resolution":"720*1451","platform":"Linux armv8l","os":3,"id":1117},{"name":"Samsung SM-A326K","resolution":"384x810","ua_model":"SM-A326K","ua_resolution":"720*1519","platform":"Linux armv8l","os":3,"id":1118},{"name":"Samsung SM-A326U","resolution":"320x639","ua_model":"SM-A326U","ua_resolution":"720*1439","platform":"Linux armv8l","os":3,"id":1119},{"name":"Samsung SM-A326U1","resolution":"384x777","ua_model":"SM-A326U1","ua_resolution":"720*1457","platform":"Linux armv8l","os":3,"id":1120},{"name":"Samsung SM-A336B","resolution":"360x725","ua_model":"SM-A336B","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":1121},{"name":"Samsung SM-A336E","resolution":"360x592","ua_model":"SM-A336E","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1122},{"name":"Samsung SM-A336M","resolution":"360x592","ua_model":"SM-A336M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1123},{"name":"Samsung SM-A346B","resolution":"360x740","ua_model":"SM-A346B","ua_resolution":"1080*2220","platform":"Linux armv8l","os":3,"id":1124},{"name":"Samsung SM-A346E","resolution":"320x623","ua_model":"SM-A346E","ua_resolution":"1080*2103","platform":"Linux armv8l","os":3,"id":1125},{"name":"Samsung SM-A346M","resolution":"320x623","ua_model":"SM-A346M","ua_resolution":"1080*2103","platform":"Linux armv8l","os":3,"id":1126},{"name":"Samsung SM-A356B","resolution":"320x618","ua_model":"SM-A356B","ua_resolution":"1080*2089","platform":"Linux armv8l","os":3,"id":1127},{"name":"Samsung SM-A356E","resolution":"320x618","ua_model":"SM-A356E","ua_resolution":"1080*2089","platform":"Linux armv8l","os":3,"id":1128},{"name":"Samsung SM-A405FN","resolution":"338x659","ua_model":"SM-A405FN","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":1129},{"name":"Samsung SM-A426N","resolution":"384x777","ua_model":"SM-A426N","ua_resolution":"720*1458","platform":"Linux armv8l","os":3,"id":1130},{"name":"Samsung SM-A426U","resolution":"320x640","ua_model":"SM-A426U","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1131},{"name":"Samsung SM-A505F","resolution":"360x592","ua_model":"SM-A505F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1132},{"name":"Samsung SM-A505FN","resolution":"360x592","ua_model":"SM-A505FN","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1133},{"name":"Samsung SM-A505G","resolution":"360x592","ua_model":"SM-A505G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1134},{"name":"Samsung SM-A505GN","resolution":"411x811","ua_model":"SM-A505GN","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1135},{"name":"Samsung SM-A505GT","resolution":"411x811","ua_model":"SM-A505GT","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1136},{"name":"Samsung SM-A505N","resolution":"411x811","ua_model":"SM-A505N","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1137},{"name":"Samsung SM-A505U","resolution":"411x811","ua_model":"SM-A505U","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1138},{"name":"Samsung SM-A505U1","resolution":"411x811","ua_model":"SM-A505U1","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1139},{"name":"Samsung SM-A505YN","resolution":"384x754","ua_model":"SM-A505YN","ua_resolution":"1080*2122","platform":"Linux armv8l","os":3,"id":1140},{"name":"Samsung SM-A5070","resolution":"411x811","ua_model":"SM-A5070","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1141},{"name":"Samsung SM-A507FN","resolution":"360x592","ua_model":"SM-A507FN","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1142},{"name":"Samsung SM-A515F","resolution":"360x592","ua_model":"SM-A515F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1143},{"name":"Samsung SM-A515U","resolution":"320x637","ua_model":"SM-A515U","ua_resolution":"1080*2150","platform":"Linux armv8l","os":3,"id":1144},{"name":"Samsung SM-A515U1","resolution":"360x722","ua_model":"SM-A515U1","ua_resolution":"1080*2168","platform":"Linux armv8l","os":3,"id":1145},{"name":"Samsung SM-A516N","resolution":"460x971","ua_model":"SM-A516N","ua_resolution":"1080*2277","platform":"Linux armv8l","os":3,"id":1146},{"name":"Samsung SM-A516U","resolution":"360x592","ua_model":"SM-A516U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1147},{"name":"Samsung SM-A516V","resolution":"360x592","ua_model":"SM-A516V","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1148},{"name":"Samsung SM-A520F","resolution":"360x640","ua_model":"SM-A520F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1149},{"name":"Samsung SM-A525F","resolution":"360x592","ua_model":"SM-A525F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1150},{"name":"Samsung SM-A525M","resolution":"360x592","ua_model":"SM-A525M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1151},{"name":"Samsung SM-A526B","resolution":"360x592","ua_model":"SM-A526B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1152},{"name":"Samsung SM-A526U","resolution":"360x592","ua_model":"SM-A526U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1153},{"name":"Samsung SM-A526U1","resolution":"360x592","ua_model":"SM-A526U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1154},{"name":"Samsung SM-A528B","resolution":"360x592","ua_model":"SM-A528B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1155},{"name":"Samsung SM-A528N","resolution":"384x807","ua_model":"SM-A528N","ua_resolution":"1080*2270","platform":"Linux armv8l","os":3,"id":1156},{"name":"Samsung SM-A530F","resolution":"360x592","ua_model":"SM-A530F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1157},{"name":"Samsung SM-A530N","resolution":"360x692","ua_model":"SM-A530N","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":1158},{"name":"Samsung SM-A536B","resolution":"320x637","ua_model":"SM-A536B","ua_resolution":"1080*2150","platform":"Linux armv8l","os":3,"id":1159},{"name":"Samsung SM-A536E","resolution":"360x592","ua_model":"SM-A536E","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1160},{"name":"Samsung SM-A536U","resolution":"360x592","ua_model":"SM-A536U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1161},{"name":"Samsung SM-A536U1","resolution":"360x592","ua_model":"SM-A536U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1162},{"name":"Samsung SM-A536V","resolution":"360x592","ua_model":"SM-A536V","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1163},{"name":"Samsung SM-A546E","resolution":"338x554","ua_model":"SM-A546E","ua_resolution":"1080*1767","platform":"Linux armv8l","os":3,"id":1164},{"name":"Samsung SM-A546U1","resolution":"384x755","ua_model":"SM-A546U1","ua_resolution":"1080*2125","platform":"Linux armv8l","os":3,"id":1165},{"name":"Samsung SM-A556E","resolution":"338x658","ua_model":"SM-A556E","ua_resolution":"1080*2098","platform":"Linux armv8l","os":3,"id":1166},{"name":"Samsung SM-A600F","resolution":"360x692","ua_model":"SM-A600F","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1167},{"name":"Samsung SM-A600FN","resolution":"320x609","ua_model":"SM-A600FN","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1168},{"name":"Samsung SM-A600G","resolution":"320x609","ua_model":"SM-A600G","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1169},{"name":"Samsung SM-A600N","resolution":"360x692","ua_model":"SM-A600N","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1170},{"name":"Samsung SM-A6050","resolution":"411x797","ua_model":"SM-A6050","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1171},{"name":"Samsung SM-A605F","resolution":"320x609","ua_model":"SM-A605F","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1172},{"name":"Samsung SM-A605FN","resolution":"411x797","ua_model":"SM-A605FN","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1173},{"name":"Samsung SM-A605G","resolution":"320x609","ua_model":"SM-A605G","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1174},{"name":"Samsung SM-A605GN","resolution":"320x609","ua_model":"SM-A605GN","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1175},{"name":"Samsung SM-A605K","resolution":"411x797","ua_model":"SM-A605K","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1176},{"name":"Samsung SM-A6060","resolution":"411x801","ua_model":"SM-A6060","ua_resolution":"1080*2103","platform":"Linux armv8l","os":3,"id":1177},{"name":"Samsung SM-A7050","resolution":"411x837","ua_model":"SM-A7050","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1178},{"name":"Samsung SM-A705F","resolution":"411x837","ua_model":"SM-A705F","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1179},{"name":"Samsung SM-A705FN","resolution":"360x592","ua_model":"SM-A705FN","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1180},{"name":"Samsung SM-A705GM","resolution":"411x837","ua_model":"SM-A705GM","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1181},{"name":"Samsung SM-A705MN","resolution":"360x592","ua_model":"SM-A705MN","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1182},{"name":"Samsung SM-A707F","resolution":"411x837","ua_model":"SM-A707F","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1183},{"name":"Samsung SM-A715F","resolution":"360x592","ua_model":"SM-A715F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1184},{"name":"Samsung SM-A715W","resolution":"360x592","ua_model":"SM-A715W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1185},{"name":"Samsung SM-A716S","resolution":"411x831","ua_model":"SM-A716S","ua_resolution":"1080*2183","platform":"Linux armv8l","os":3,"id":1186},{"name":"Samsung SM-A716U","resolution":"360x592","ua_model":"SM-A716U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1187},{"name":"Samsung SM-A716U1","resolution":"360x592","ua_model":"SM-A716U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1188},{"name":"Samsung SM-A716V","resolution":"360x592","ua_model":"SM-A716V","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1189},{"name":"Samsung SM-A720F","resolution":"411x731","ua_model":"SM-A720F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1190},{"name":"Samsung SM-A725F","resolution":"360x592","ua_model":"SM-A725F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1191},{"name":"Samsung SM-A725M","resolution":"360x592","ua_model":"SM-A725M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1192},{"name":"Samsung SM-A730F","resolution":"360x592","ua_model":"SM-A730F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1193},{"name":"Samsung SM-A736B","resolution":"360x592","ua_model":"SM-A736B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1194},{"name":"Samsung SM-A750F","resolution":"320x609","ua_model":"SM-A750F","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1195},{"name":"Samsung SM-A750FN","resolution":"320x609","ua_model":"SM-A750FN","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1196},{"name":"Samsung SM-A750G","resolution":"320x609","ua_model":"SM-A750G","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1197},{"name":"Samsung SM-A750GN","resolution":"320x609","ua_model":"SM-A750GN","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1198},{"name":"Samsung SM-A750N","resolution":"411x797","ua_model":"SM-A750N","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1199},{"name":"Samsung SM-A805F","resolution":"360x592","ua_model":"SM-A805F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1200},{"name":"Samsung SM-A805N","resolution":"411x866","ua_model":"SM-A805N","ua_resolution":"1080*2274","platform":"Linux armv8l","os":3,"id":1201},{"name":"Samsung SM-A810S","resolution":"320x568","ua_model":"SM-A810S","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1202},{"name":"Samsung SM-A908N","resolution":"360x592","ua_model":"SM-A908N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1203},{"name":"Samsung SM-A9200","resolution":"360x692","ua_model":"SM-A9200","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":1204},{"name":"Samsung SM-A920F","resolution":"320x609","ua_model":"SM-A920F","ua_resolution":"1080*2058","platform":"Linux armv8l","os":3,"id":1205},{"name":"Samsung SM-A920N","resolution":"411x797","ua_model":"SM-A920N","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1206},{"name":"Samsung SM-C7000","resolution":"360x640","ua_model":"SM-C7000","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1207},{"name":"Samsung SM-C7100","resolution":"411x731","ua_model":"SM-C7100","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1208},{"name":"Samsung SM-C710F","resolution":"411x731","ua_model":"SM-C710F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1209},{"name":"Samsung SM-C9000","resolution":"320x568","ua_model":"SM-C9000","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1210},{"name":"Samsung SM-C900F","resolution":"411x731","ua_model":"SM-C900F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1211},{"name":"Samsung SM-E025F","resolution":"411x888","ua_model":"SM-E025F","ua_resolution":"720*1555","platform":"Linux armv8l","os":3,"id":1212},{"name":"Samsung SM-E045F","resolution":"320x643","ua_model":"SM-E045F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1213},{"name":"Samsung SM-E135F","resolution":"320x643","ua_model":"SM-E135F","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":1214},{"name":"Samsung SM-E146B","resolution":"360x733","ua_model":"SM-E146B","ua_resolution":"1080*2199","platform":"Linux armv8l","os":3,"id":1215},{"name":"Samsung SM-E156B","resolution":"360x705","ua_model":"SM-E156B","ua_resolution":"1080*2116","platform":"Linux armv8l","os":3,"id":1216},{"name":"Samsung SM-E225F","resolution":"360x723","ua_model":"SM-E225F","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":1217},{"name":"Samsung SM-E236B","resolution":"360x592","ua_model":"SM-E236B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1218},{"name":"Samsung SM-E346B","resolution":"360x706","ua_model":"SM-E346B","ua_resolution":"1080*2119","platform":"Linux armv8l","os":3,"id":1219},{"name":"Samsung SM-E426B","resolution":"384x785","ua_model":"SM-E426B","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1220},{"name":"Samsung SM-E546B","resolution":"360x721","ua_model":"SM-E546B","ua_resolution":"1080*2164","platform":"Linux armv8l","os":3,"id":1221},{"name":"Samsung SM-E625F","resolution":"320x635","ua_model":"SM-E625F","ua_resolution":"1080*2146","platform":"Linux armv8l","os":3,"id":1222},{"name":"Samsung SM-F127G","resolution":"320x643","ua_model":"SM-F127G","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1223},{"name":"Samsung SM-F415F","resolution":"411x811","ua_model":"SM-F415F","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1224},{"name":"Samsung SM-F700F","resolution":"360x800","ua_model":"SM-F700F","ua_resolution":"1080*2401","platform":"Linux armv8l","os":3,"id":1225},{"name":"Samsung SM-F711B","resolution":"360x592","ua_model":"SM-F711B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1226},{"name":"Samsung SM-F711N","resolution":"360x800","ua_model":"SM-F711N","ua_resolution":"1080*2402","platform":"Linux armv8l","os":3,"id":1227},{"name":"Samsung SM-F711U","resolution":"360x592","ua_model":"SM-F711U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1228},{"name":"Samsung SM-F711U1","resolution":"360x592","ua_model":"SM-F711U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1229},{"name":"Samsung SM-F711W","resolution":"360x833","ua_model":"SM-F711W","ua_resolution":"1080*2501","platform":"Linux armv8l","os":3,"id":1230},{"name":"Samsung SM-F721B","resolution":"360x592","ua_model":"SM-F721B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1231},{"name":"Samsung SM-F721U","resolution":"360x592","ua_model":"SM-F721U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1232},{"name":"Samsung SM-F907N","resolution":"360x592","ua_model":"SM-F907N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1233},{"name":"Samsung SM-F916B","resolution":"320x807","ua_model":"SM-F916B","ua_resolution":"960*2422","platform":"Linux armv8l","os":3,"id":1234},{"name":"Samsung SM-F916U","resolution":"360x592","ua_model":"SM-F916U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1235},{"name":"Samsung SM-F916U1","resolution":"589x658","ua_model":"SM-F916U1","ua_resolution":"1768*1976","platform":"Linux armv8l","os":3,"id":1236},{"name":"Samsung SM-F926B","resolution":"320x792","ua_model":"SM-F926B","ua_resolution":"840*2081","platform":"Linux armv8l","os":3,"id":1237},{"name":"Samsung SM-F926U","resolution":"360x592","ua_model":"SM-F926U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1238},{"name":"Samsung SM-F926U1","resolution":"360x592","ua_model":"SM-F926U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1239},{"name":"Samsung SM-F936B","resolution":"360x592","ua_model":"SM-F936B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1240},{"name":"Samsung SM-F936U","resolution":"360x592","ua_model":"SM-F936U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1241},{"name":"Samsung SM-F936U1","resolution":"690x780","ua_model":"SM-F936U1","ua_resolution":"1812*2050","platform":"Linux armv8l","os":3,"id":1242},{"name":"Samsung SM-F946B","resolution":"690x780","ua_model":"SM-F946B","ua_resolution":"1812*2050","platform":"Linux armv8l","os":3,"id":1243},{"name":"Samsung SM-G525F","resolution":"338x648","ua_model":"SM-G525F","ua_resolution":"720*1378","platform":"Linux armv8l","os":3,"id":1244},{"name":"Samsung SM-G570F","resolution":"360x640","ua_model":"SM-G570F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1245},{"name":"Samsung SM-G570M","resolution":"360x640","ua_model":"SM-G570M","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1246},{"name":"Samsung SM-G611M","resolution":"411x731","ua_model":"SM-G611M","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1247},{"name":"Samsung SM-G615F","resolution":"320x568","ua_model":"SM-G615F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1248},{"name":"Samsung SM-G615FU","resolution":"411x731","ua_model":"SM-G615FU","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1249},{"name":"Samsung SM-G715U1","resolution":"411x801","ua_model":"SM-G715U1","ua_resolution":"1080*2104","platform":"Linux armv8l","os":3,"id":1250},{"name":"Samsung SM-G770F","resolution":"360x592","ua_model":"SM-G770F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1251},{"name":"Samsung SM-G780F","resolution":"360x592","ua_model":"SM-G780F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1252},{"name":"Samsung SM-G780G","resolution":"360x592","ua_model":"SM-G780G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1253},{"name":"Samsung SM-G781B","resolution":"360x592","ua_model":"SM-G781B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1254},{"name":"Samsung SM-G781N","resolution":"360x722","ua_model":"SM-G781N","ua_resolution":"1080*2168","platform":"Linux armv8l","os":3,"id":1255},{"name":"Samsung SM-G781U","resolution":"360x592","ua_model":"SM-G781U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1256},{"name":"Samsung SM-G781U1","resolution":"360x592","ua_model":"SM-G781U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1257},{"name":"Samsung SM-G781V","resolution":"360x592","ua_model":"SM-G781V","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1258},{"name":"Samsung SM-G781W","resolution":"360x592","ua_model":"SM-G781W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1259},{"name":"Samsung SM-G885F","resolution":"411x797","ua_model":"SM-G885F","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1260},{"name":"Samsung SM-G8870","resolution":"411x792","ua_model":"SM-G8870","ua_resolution":"1080*2079","platform":"Linux armv8l","os":3,"id":1261},{"name":"Samsung SM-G887N","resolution":"411x792","ua_model":"SM-G887N","ua_resolution":"1080*2079","platform":"Linux armv8l","os":3,"id":1262},{"name":"Samsung SM-G892A","resolution":"360x592","ua_model":"SM-G892A","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1263},{"name":"Samsung SM-G930F","resolution":"360x640","ua_model":"SM-G930F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1264},{"name":"Samsung SM-G930S","resolution":"360x640","ua_model":"SM-G930S","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1265},{"name":"Samsung SM-G930T","resolution":"360x640","ua_model":"SM-G930T","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1266},{"name":"Samsung SM-G935F","resolution":"360x640","ua_model":"SM-G935F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1267},{"name":"Samsung SM-G9500","resolution":"360x592","ua_model":"SM-G9500","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1268},{"name":"Samsung SM-G950F","resolution":"360x692","ua_model":"SM-G950F","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1269},{"name":"Samsung SM-G950N","resolution":"360x725","ua_model":"SM-G950N","ua_resolution":"1080*2175","platform":"Linux armv8l","os":3,"id":1270},{"name":"Samsung SM-G950U","resolution":"360x592","ua_model":"SM-G950U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1271},{"name":"Samsung SM-G950U1","resolution":"360x592","ua_model":"SM-G950U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1272},{"name":"Samsung SM-G955F","resolution":"360x692","ua_model":"SM-G955F","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":1273},{"name":"Samsung SM-G955U","resolution":"411x830","ua_model":"SM-G955U","ua_resolution":"720*1454","platform":"Linux armv8l","os":3,"id":1274},{"name":"Samsung SM-G955U1","resolution":"360x592","ua_model":"SM-G955U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1275},{"name":"Samsung SM-G955W","resolution":"411x830","ua_model":"SM-G955W","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":1276},{"name":"Samsung SM-G9600","resolution":"338x648","ua_model":"SM-G9600","ua_resolution":"1080*2067","platform":"Linux armv8l","os":3,"id":1277},{"name":"Samsung SM-G960F","resolution":"360x707","ua_model":"SM-G960F","ua_resolution":"1080*2122","platform":"Linux armv8l","os":3,"id":1278},{"name":"Samsung SM-G960N","resolution":"360x592","ua_model":"SM-G960N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1279},{"name":"Samsung SM-G960U","resolution":"360x592","ua_model":"SM-G960U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1280},{"name":"Samsung SM-G960U1","resolution":"360x592","ua_model":"SM-G960U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1281},{"name":"Samsung SM-G960W","resolution":"360x692","ua_model":"SM-G960W","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":1282},{"name":"Samsung SM-G9650","resolution":"360x592","ua_model":"SM-G9650","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1283},{"name":"Samsung SM-G965F","resolution":"320x609","ua_model":"SM-G965F","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1284},{"name":"Samsung SM-G965U","resolution":"411x797","ua_model":"SM-G965U","ua_resolution":"1440*2960","platform":"Linux armv8l","os":3,"id":1285},{"name":"Samsung SM-G965U1","resolution":"360x592","ua_model":"SM-G965U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1286},{"name":"Samsung SM-G965W","resolution":"384x774","ua_model":"SM-G965W","ua_resolution":"1440*2904","platform":"Linux armv8l","os":3,"id":1287},{"name":"Samsung SM-G970F","resolution":"360x592","ua_model":"SM-G970F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1288},{"name":"Samsung SM-G970U","resolution":"360x592","ua_model":"SM-G970U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1289},{"name":"Samsung SM-G970U1","resolution":"360x592","ua_model":"SM-G970U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1290},{"name":"Samsung SM-G973F","resolution":"360x592","ua_model":"SM-G973F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1291},{"name":"Samsung SM-G973N","resolution":"411x777","ua_model":"SM-G973N","ua_resolution":"1080*2042","platform":"Linux armv8l","os":3,"id":1292},{"name":"Samsung SM-G973U","resolution":"360x592","ua_model":"SM-G973U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1293},{"name":"Samsung SM-G973U1","resolution":"360x592","ua_model":"SM-G973U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1294},{"name":"Samsung SM-G9750","resolution":"360x592","ua_model":"SM-G9750","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1295},{"name":"Samsung SM-G975F","resolution":"384x724","ua_model":"SM-G975F","ua_resolution":"720*1359","platform":"Linux armv8l","os":3,"id":1296},{"name":"Samsung SM-G975U","resolution":"360x592","ua_model":"SM-G975U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1297},{"name":"Samsung SM-G975U1","resolution":"360x592","ua_model":"SM-G975U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1298},{"name":"Samsung SM-G975W","resolution":"360x592","ua_model":"SM-G975W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1299},{"name":"Samsung SM-G977B","resolution":"384x725","ua_model":"SM-G977B","ua_resolution":"1080*2041","platform":"Linux armv8l","os":3,"id":1300},{"name":"Samsung SM-G977N","resolution":"360x592","ua_model":"SM-G977N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1301},{"name":"Samsung SM-G980F","resolution":"360x592","ua_model":"SM-G980F","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1302},{"name":"Samsung SM-G981B","resolution":"360x592","ua_model":"SM-G981B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1303},{"name":"Samsung SM-G981N","resolution":"360x592","ua_model":"SM-G981N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1304},{"name":"Samsung SM-G981U","resolution":"360x592","ua_model":"SM-G981U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1305},{"name":"Samsung SM-G981U1","resolution":"360x592","ua_model":"SM-G981U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1306},{"name":"Samsung SM-G985F","resolution":"320x641","ua_model":"SM-G985F","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1307},{"name":"Samsung SM-G9860","resolution":"384x779","ua_model":"SM-G9860","ua_resolution":"1440*2923","platform":"Linux armv8l","os":3,"id":1308},{"name":"Samsung SM-G986B","resolution":"360x592","ua_model":"SM-G986B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1309},{"name":"Samsung SM-G986N","resolution":"384x779","ua_model":"SM-G986N","ua_resolution":"1080*2192","platform":"Linux armv8l","os":3,"id":1310},{"name":"Samsung SM-G986U","resolution":"360x592","ua_model":"SM-G986U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1311},{"name":"Samsung SM-G986U1","resolution":"360x592","ua_model":"SM-G986U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1312},{"name":"Samsung SM-G986W","resolution":"360x592","ua_model":"SM-G986W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1313},{"name":"Samsung SM-G9880","resolution":"360x722","ua_model":"SM-G9880","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1314},{"name":"Samsung SM-G988B","resolution":"360x592","ua_model":"SM-G988B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1315},{"name":"Samsung SM-G988N","resolution":"338x681","ua_model":"SM-G988N","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":1316},{"name":"Samsung SM-G988U","resolution":"360x592","ua_model":"SM-G988U","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1317},{"name":"Samsung SM-G988U1","resolution":"360x592","ua_model":"SM-G988U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1318},{"name":"Samsung SM-G990B","resolution":"360x592","ua_model":"SM-G990B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1319},{"name":"Samsung SM-G990B2","resolution":"360x699","ua_model":"SM-G990B2","ua_resolution":"1080*2097","platform":"Linux armv8l","os":3,"id":1320},{"name":"Samsung SM-G990E","resolution":"360x592","ua_model":"SM-G990E","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1321},{"name":"Samsung SM-G990U","resolution":"360x592","ua_model":"SM-G990U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1322},{"name":"Samsung SM-G990U1","resolution":"360x699","ua_model":"SM-G990U1","ua_resolution":"1080*2097","platform":"Linux armv8l","os":3,"id":1323},{"name":"Samsung SM-G990U2","resolution":"360x699","ua_model":"SM-G990U2","ua_resolution":"1080*2097","platform":"Linux armv8l","os":3,"id":1324},{"name":"Samsung SM-G991B","resolution":"360x592","ua_model":"SM-G991B","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1325},{"name":"Samsung SM-G991N","resolution":"360x725","ua_model":"SM-G991N","ua_resolution":"1080*2176","platform":"Linux armv8l","os":3,"id":1326},{"name":"Samsung SM-G991U","resolution":"360x592","ua_model":"SM-G991U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1327},{"name":"Samsung SM-G991U1","resolution":"360x592","ua_model":"SM-G991U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1328},{"name":"Samsung SM-G991W","resolution":"338x679","ua_model":"SM-G991W","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":1329},{"name":"Samsung SM-G996B","resolution":"360x592","ua_model":"SM-G996B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1330},{"name":"Samsung SM-G996U","resolution":"360x592","ua_model":"SM-G996U","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1331},{"name":"Samsung SM-G9980","resolution":"360x592","ua_model":"SM-G9980","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1332},{"name":"Samsung SM-G998B","resolution":"360x592","ua_model":"SM-G998B","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1333},{"name":"Samsung SM-G998N","resolution":"384x778","ua_model":"SM-G998N","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":1334},{"name":"Samsung SM-G998U","resolution":"360x592","ua_model":"SM-G998U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1335},{"name":"Samsung SM-G998U1","resolution":"360x592","ua_model":"SM-G998U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1336},{"name":"Samsung SM-G998W","resolution":"360x592","ua_model":"SM-G998W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1337},{"name":"Samsung SM-J260A","resolution":"320x554","ua_model":"SM-J260A","ua_resolution":"540*935","platform":"Linux armv8l","os":3,"id":1338},{"name":"Samsung SM-J260G","resolution":"360x592","ua_model":"SM-J260G","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1339},{"name":"Samsung SM-J260GU","resolution":"360x592","ua_model":"SM-J260GU","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1340},{"name":"Samsung SM-J260M","resolution":"375x619","ua_model":"SM-J260M","ua_resolution":"540*891","platform":"Linux armv8l","os":3,"id":1341},{"name":"Samsung SM-J260MU","resolution":"360x592","ua_model":"SM-J260MU","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1342},{"name":"Samsung SM-J260T1","resolution":"360x592","ua_model":"SM-J260T1","ua_resolution":"540*888","platform":"Linux armv8l","os":3,"id":1343},{"name":"Samsung SM-J3300","resolution":"360x640","ua_model":"SM-J3300","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1344},{"name":"Samsung SM-J330F","resolution":"360x640","ua_model":"SM-J330F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1345},{"name":"Samsung SM-J330G","resolution":"360x640","ua_model":"SM-J330G","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1346},{"name":"Samsung SM-J337A","resolution":"360x640","ua_model":"SM-J337A","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1347},{"name":"Samsung SM-J400F","resolution":"411x731","ua_model":"SM-J400F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1348},{"name":"Samsung SM-J400M","resolution":"360x640","ua_model":"SM-J400M","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1349},{"name":"Samsung SM-J410F","resolution":"360x692","ua_model":"SM-J410F","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1350},{"name":"Samsung SM-J410G","resolution":"360x692","ua_model":"SM-J410G","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1351},{"name":"Samsung SM-J415FN","resolution":"411x797","ua_model":"SM-J415FN","ua_resolution":"720*1396","platform":"Linux armv8l","os":3,"id":1352},{"name":"Samsung SM-J415G","resolution":"360x692","ua_model":"SM-J415G","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1353},{"name":"Samsung SM-J510FN","resolution":"360x640","ua_model":"SM-J510FN","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1354},{"name":"Samsung SM-J530F","resolution":"411x731","ua_model":"SM-J530F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1355},{"name":"Samsung SM-J530FM","resolution":"360x640","ua_model":"SM-J530FM","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1356},{"name":"Samsung SM-J530S","resolution":"360x640","ua_model":"SM-J530S","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1357},{"name":"Samsung SM-J600F","resolution":"320x609","ua_model":"SM-J600F","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1358},{"name":"Samsung SM-J600FN","resolution":"360x692","ua_model":"SM-J600FN","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1359},{"name":"Samsung SM-J600G","resolution":"320x609","ua_model":"SM-J600G","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1360},{"name":"Samsung SM-J600GF","resolution":"360x692","ua_model":"SM-J600GF","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1361},{"name":"Samsung SM-J610F","resolution":"320x609","ua_model":"SM-J610F","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1362},{"name":"Samsung SM-J610FN","resolution":"411x797","ua_model":"SM-J610FN","ua_resolution":"720*1396","platform":"Linux armv8l","os":3,"id":1363},{"name":"Samsung SM-J610G","resolution":"360x692","ua_model":"SM-J610G","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1364},{"name":"Samsung SM-J701F","resolution":"411x731","ua_model":"SM-J701F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1365},{"name":"Samsung SM-J701M","resolution":"411x731","ua_model":"SM-J701M","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1366},{"name":"Samsung SM-J710F","resolution":"360x640","ua_model":"SM-J710F","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1367},{"name":"Samsung SM-J710MN","resolution":"360x640","ua_model":"SM-J710MN","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1368},{"name":"Samsung SM-J720F","resolution":"360x592","ua_model":"SM-J720F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1369},{"name":"Samsung SM-J727T","resolution":"360x640","ua_model":"SM-J727T","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1370},{"name":"Samsung SM-J727T1","resolution":"360x640","ua_model":"SM-J727T1","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1371},{"name":"Samsung SM-J730F","resolution":"411x731","ua_model":"SM-J730F","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1372},{"name":"Samsung SM-J730FM","resolution":"320x568","ua_model":"SM-J730FM","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1373},{"name":"Samsung SM-J730G","resolution":"411x731","ua_model":"SM-J730G","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1374},{"name":"Samsung SM-J730GM","resolution":"411x731","ua_model":"SM-J730GM","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1375},{"name":"Samsung SM-J737A","resolution":"411x731","ua_model":"SM-J737A","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1376},{"name":"Samsung SM-J737P","resolution":"360x640","ua_model":"SM-J737P","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1377},{"name":"Samsung SM-J737S","resolution":"411x731","ua_model":"SM-J737S","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1378},{"name":"Samsung SM-J737T","resolution":"411x731","ua_model":"SM-J737T","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1379},{"name":"Samsung SM-J737T1","resolution":"411x731","ua_model":"SM-J737T1","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1380},{"name":"Samsung SM-J737U","resolution":"411x731","ua_model":"SM-J737U","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1381},{"name":"Samsung SM-J810F","resolution":"320x609","ua_model":"SM-J810F","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1382},{"name":"Samsung SM-J810G","resolution":"360x692","ua_model":"SM-J810G","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1383},{"name":"Samsung SM-J810GF","resolution":"320x609","ua_model":"SM-J810GF","ua_resolution":"720*1372","platform":"Linux armv8l","os":3,"id":1384},{"name":"Samsung SM-J810M","resolution":"411x797","ua_model":"SM-J810M","ua_resolution":"720*1396","platform":"Linux armv8l","os":3,"id":1385},{"name":"Samsung SM-M013F","resolution":"360x692","ua_model":"SM-M013F","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1386},{"name":"Samsung SM-M015G","resolution":"320x601","ua_model":"SM-M015G","ua_resolution":"720*1353","platform":"Linux armv8l","os":3,"id":1387},{"name":"Samsung SM-M017F","resolution":"360x684","ua_model":"SM-M017F","ua_resolution":"720*1369","platform":"Linux armv8l","os":3,"id":1388},{"name":"Samsung SM-M022F","resolution":"384x781","ua_model":"SM-M022F","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1389},{"name":"Samsung SM-M022G","resolution":"338x683","ua_model":"SM-M022G","ua_resolution":"720*1453","platform":"Linux armv8l","os":3,"id":1390},{"name":"Samsung SM-M022M","resolution":"384x781","ua_model":"SM-M022M","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1391},{"name":"Samsung SM-M045F","resolution":"338x683","ua_model":"SM-M045F","ua_resolution":"720*1453","platform":"Linux armv8l","os":3,"id":1392},{"name":"Samsung SM-M105F","resolution":"360x685","ua_model":"SM-M105F","ua_resolution":"720*1370","platform":"Linux armv8l","os":3,"id":1393},{"name":"Samsung SM-M105G","resolution":"360x685","ua_model":"SM-M105G","ua_resolution":"720*1370","platform":"Linux armv8l","os":3,"id":1394},{"name":"Samsung SM-M107F","resolution":"338x661","ua_model":"SM-M107F","ua_resolution":"720*1405","platform":"Linux armv8l","os":3,"id":1395},{"name":"Samsung SM-M115F","resolution":"320x616","ua_model":"SM-M115F","ua_resolution":"720*1387","platform":"Linux armv8l","os":3,"id":1396},{"name":"Samsung SM-M115M","resolution":"411x806","ua_model":"SM-M115M","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1397},{"name":"Samsung SM-M127F","resolution":"320x643","ua_model":"SM-M127F","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1398},{"name":"Samsung SM-M127G","resolution":"320x643","ua_model":"SM-M127G","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1399},{"name":"Samsung SM-M135F","resolution":"320x645","ua_model":"SM-M135F","ua_resolution":"1080*2180","platform":"Linux armv8l","os":3,"id":1400},{"name":"Samsung SM-M135FU","resolution":"360x592","ua_model":"SM-M135FU","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1401},{"name":"Samsung SM-M135M","resolution":"384x784","ua_model":"SM-M135M","ua_resolution":"1080*2207","platform":"Linux armv8l","os":3,"id":1402},{"name":"Samsung SM-M136B","resolution":"320x643","ua_model":"SM-M136B","ua_resolution":"720*1447","platform":"Linux armv8l","os":3,"id":1403},{"name":"Samsung SM-M145F","resolution":"384x779","ua_model":"SM-M145F","ua_resolution":"1080*2192","platform":"Linux armv8l","os":3,"id":1404},{"name":"Samsung SM-M146B","resolution":"320x646","ua_model":"SM-M146B","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":1405},{"name":"Samsung SM-M205F","resolution":"360x592","ua_model":"SM-M205F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1406},{"name":"Samsung SM-M205G","resolution":"411x811","ua_model":"SM-M205G","ua_resolution":"1080*2129","platform":"Linux armv8l","os":3,"id":1407},{"name":"Samsung SM-M205M","resolution":"411x811","ua_model":"SM-M205M","ua_resolution":"1080*2129","platform":"Linux armv8l","os":3,"id":1408},{"name":"Samsung SM-M215F","resolution":"360x592","ua_model":"SM-M215F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1409},{"name":"Samsung SM-M215G","resolution":"411x811","ua_model":"SM-M215G","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1410},{"name":"Samsung SM-M225FV","resolution":"360x723","ua_model":"SM-M225FV","ua_resolution":"720*1446","platform":"Linux armv8l","os":3,"id":1411},{"name":"Samsung SM-M236B","resolution":"360x592","ua_model":"SM-M236B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1412},{"name":"Samsung SM-M236L","resolution":"384x783","ua_model":"SM-M236L","ua_resolution":"1080*2203","platform":"Linux armv8l","os":3,"id":1413},{"name":"Samsung SM-M305F","resolution":"360x704","ua_model":"SM-M305F","ua_resolution":"1080*2113","platform":"Linux armv8l","os":3,"id":1414},{"name":"Samsung SM-M305M","resolution":"360x592","ua_model":"SM-M305M","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1415},{"name":"Samsung SM-M307F","resolution":"360x592","ua_model":"SM-M307F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1416},{"name":"Samsung SM-M307FN","resolution":"411x811","ua_model":"SM-M307FN","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1417},{"name":"Samsung SM-M315F","resolution":"360x592","ua_model":"SM-M315F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1418},{"name":"Samsung SM-M317F","resolution":"360x592","ua_model":"SM-M317F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1419},{"name":"Samsung SM-M325F","resolution":"320x640","ua_model":"SM-M325F","ua_resolution":"1080*2160","platform":"Linux armv8l","os":3,"id":1420},{"name":"Samsung SM-M325FV","resolution":"320x640","ua_model":"SM-M325FV","ua_resolution":"1080*2160","platform":"Linux armv8l","os":3,"id":1421},{"name":"Samsung SM-M326B","resolution":"338x680","ua_model":"SM-M326B","ua_resolution":"720*1445","platform":"Linux armv8l","os":3,"id":1422},{"name":"Samsung SM-M336B","resolution":"360x732","ua_model":"SM-M336B","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1423},{"name":"Samsung SM-M336BU","resolution":"320x645","ua_model":"SM-M336BU","ua_resolution":"1080*2180","platform":"Linux armv8l","os":3,"id":1424},{"name":"Samsung SM-M336K","resolution":"384x784","ua_model":"SM-M336K","ua_resolution":"1080*2207","platform":"Linux armv8l","os":3,"id":1425},{"name":"Samsung SM-M346B","resolution":"320x622","ua_model":"SM-M346B","ua_resolution":"1080*2101","platform":"Linux armv8l","os":3,"id":1426},{"name":"Samsung SM-M515F","resolution":"360x592","ua_model":"SM-M515F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1427},{"name":"Samsung SM-M526B","resolution":"360x592","ua_model":"SM-M526B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1428},{"name":"Samsung SM-M526BR","resolution":"360x722","ua_model":"SM-M526BR","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1429},{"name":"Samsung SM-M536B","resolution":"384x773","ua_model":"SM-M536B","ua_resolution":"1080*2175","platform":"Linux armv8l","os":3,"id":1430},{"name":"Samsung SM-M625F","resolution":"320x635","ua_model":"SM-M625F","ua_resolution":"1080*2146","platform":"Linux armv8l","os":3,"id":1431},{"name":"Samsung SM-N770F","resolution":"360x592","ua_model":"SM-N770F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1432},{"name":"Samsung SM-N920C","resolution":"411x731","ua_model":"SM-N920C","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1433},{"name":"Samsung SM-N935K","resolution":"360x592","ua_model":"SM-N935K","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1434},{"name":"Samsung SM-N9500","resolution":"360x692","ua_model":"SM-N9500","ua_resolution":"1080*2076","platform":"Linux armv8l","os":3,"id":1435},{"name":"Samsung SM-N950F","resolution":"360x692","ua_model":"SM-N950F","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1436},{"name":"Samsung SM-N950N","resolution":"360x592","ua_model":"SM-N950N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1437},{"name":"Samsung SM-N950U","resolution":"360x692","ua_model":"SM-N950U","ua_resolution":"1440*2960","platform":"Linux armv8l","os":3,"id":1438},{"name":"Samsung SM-N950U1","resolution":"360x592","ua_model":"SM-N950U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1439},{"name":"Samsung SM-N950W","resolution":"360x592","ua_model":"SM-N950W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1440},{"name":"Samsung SM-N9600","resolution":"360x592","ua_model":"SM-N9600","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1441},{"name":"Samsung SM-N960F","resolution":"338x648","ua_model":"SM-N960F","ua_resolution":"720*1378","platform":"Linux armv8l","os":3,"id":1442},{"name":"Samsung SM-N960N","resolution":"411x797","ua_model":"SM-N960N","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1443},{"name":"Samsung SM-N960U","resolution":"360x692","ua_model":"SM-N960U","ua_resolution":"720*1384","platform":"Linux armv8l","os":3,"id":1444},{"name":"Samsung SM-N960U1","resolution":"411x797","ua_model":"SM-N960U1","ua_resolution":"1080*2094","platform":"Linux armv8l","os":3,"id":1445},{"name":"Samsung SM-N9700","resolution":"411x786","ua_model":"SM-N9700","ua_resolution":"1080*2064","platform":"Linux armv8l","os":3,"id":1446},{"name":"Samsung SM-N970F","resolution":"360x592","ua_model":"SM-N970F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1447},{"name":"Samsung SM-N970U","resolution":"360x592","ua_model":"SM-N970U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1448},{"name":"Samsung SM-N970U1","resolution":"360x592","ua_model":"SM-N970U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1449},{"name":"Samsung SM-N971N","resolution":"360x592","ua_model":"SM-N971N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1450},{"name":"Samsung SM-N9750","resolution":"360x592","ua_model":"SM-N9750","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1451},{"name":"Samsung SM-N975F","resolution":"360x683","ua_model":"SM-N975F","ua_resolution":"720*1367","platform":"Linux armv8l","os":3,"id":1452},{"name":"Samsung SM-N975U","resolution":"338x640","ua_model":"SM-N975U","ua_resolution":"720*1361","platform":"Linux armv8l","os":3,"id":1453},{"name":"Samsung SM-N975U1","resolution":"360x592","ua_model":"SM-N975U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1454},{"name":"Samsung SM-N975W","resolution":"360x592","ua_model":"SM-N975W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1455},{"name":"Samsung SM-N976B","resolution":"411x788","ua_model":"SM-N976B","ua_resolution":"1080*2069","platform":"Linux armv8l","os":3,"id":1456},{"name":"Samsung SM-N976N","resolution":"360x592","ua_model":"SM-N976N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1457},{"name":"Samsung SM-N976Q","resolution":"360x592","ua_model":"SM-N976Q","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1458},{"name":"Samsung SM-N976U","resolution":"360x592","ua_model":"SM-N976U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1459},{"name":"Samsung SM-N976V","resolution":"411x788","ua_model":"SM-N976V","ua_resolution":"1080*2069","platform":"Linux armv8l","os":3,"id":1460},{"name":"Samsung SM-N980F","resolution":"360x592","ua_model":"SM-N980F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1461},{"name":"Samsung SM-N981B","resolution":"360x592","ua_model":"SM-N981B","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1462},{"name":"Samsung SM-N981N","resolution":"384x772","ua_model":"SM-N981N","ua_resolution":"1080*2173","platform":"Linux armv8l","os":3,"id":1463},{"name":"Samsung SM-N981U","resolution":"360x592","ua_model":"SM-N981U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1464},{"name":"Samsung SM-N981U1","resolution":"360x721","ua_model":"SM-N981U1","ua_resolution":"1080*2164","platform":"Linux armv8l","os":3,"id":1465},{"name":"Samsung SM-N985F","resolution":"360x592","ua_model":"SM-N985F","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1466},{"name":"Samsung SM-N9860","resolution":"411x808","ua_model":"SM-N9860","ua_resolution":"1080*2123","platform":"Linux armv8l","os":3,"id":1467},{"name":"Samsung SM-N986B","resolution":"360x701","ua_model":"SM-N986B","ua_resolution":"720*1403","platform":"Linux armv8l","os":3,"id":1468},{"name":"Samsung SM-N986N","resolution":"411x841","ua_model":"SM-N986N","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1469},{"name":"Samsung SM-N986U","resolution":"360x592","ua_model":"SM-N986U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1470},{"name":"Samsung SM-N986U1","resolution":"360x592","ua_model":"SM-N986U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1471},{"name":"Samsung SM-P200","resolution":"600x912","ua_model":"SM-P200","ua_resolution":"1200*1824","platform":"Linux armv8l","os":3,"id":1472},{"name":"Samsung SM-P585","resolution":"800x1280","ua_model":"SM-P585","ua_resolution":"1200*1920","platform":"Linux armv8l","os":3,"id":1473},{"name":"Samsung SM-P610","resolution":"360x592","ua_model":"SM-P610","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1474},{"name":"Samsung SM-P613","resolution":"800x1285","ua_model":"SM-P613","ua_resolution":"1200*1928","platform":"Linux armv8l","os":3,"id":1475},{"name":"Samsung SM-P615","resolution":"800x1285","ua_model":"SM-P615","ua_resolution":"1200*1928","platform":"Linux armv8l","os":3,"id":1476},{"name":"Samsung SM-S111DL","resolution":"360x682","ua_model":"SM-S111DL","ua_resolution":"720*1365","platform":"Linux armv8l","os":3,"id":1477},{"name":"Samsung SM-S124DL","resolution":"411x840","ua_model":"SM-S124DL","ua_resolution":"720*1471","platform":"Linux armv8l","os":3,"id":1478},{"name":"Samsung SM-S127DL","resolution":"384x781","ua_model":"SM-S127DL","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1479},{"name":"Samsung SM-S134DL","resolution":"384x781","ua_model":"SM-S134DL","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1480},{"name":"Samsung SM-S136DL","resolution":"360x592","ua_model":"SM-S136DL","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1481},{"name":"Samsung SM-S146VL","resolution":"384x785","ua_model":"SM-S146VL","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1482},{"name":"Samsung SM-S205DL","resolution":"320x621","ua_model":"SM-S205DL","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1483},{"name":"Samsung SM-S326DL","resolution":"384x781","ua_model":"SM-S326DL","ua_resolution":"720*1465","platform":"Linux armv8l","os":3,"id":1484},{"name":"Samsung SM-S367VL","resolution":"360x640","ua_model":"SM-S367VL","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1485},{"name":"Samsung SM-S506DL","resolution":"411x811","ua_model":"SM-S506DL","ua_resolution":"1080*2131","platform":"Linux armv8l","os":3,"id":1486},{"name":"Samsung SM-S515DL","resolution":"411x832","ua_model":"SM-S515DL","ua_resolution":"1080*2186","platform":"Linux armv8l","os":3,"id":1487},{"name":"Samsung SM-S536DL","resolution":"360x592","ua_model":"SM-S536DL","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1488},{"name":"Samsung SM-S711B","resolution":"384x755","ua_model":"SM-S711B","ua_resolution":"1080*2125","platform":"Linux armv8l","os":3,"id":1489},{"name":"Samsung SM-S757BL","resolution":"338x602","ua_model":"SM-S757BL","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1490},{"name":"Samsung SM-S767VL","resolution":"411x731","ua_model":"SM-S767VL","ua_resolution":"720*1280","platform":"Linux armv8l","os":3,"id":1491},{"name":"Samsung SM-S901B","resolution":"320x621","ua_model":"SM-S901B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":1492},{"name":"Samsung SM-S901E","resolution":"360x592","ua_model":"SM-S901E","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1493},{"name":"Samsung SM-S901N","resolution":"338x660","ua_model":"SM-S901N","ua_resolution":"1080*2106","platform":"Linux armv8l","os":3,"id":1494},{"name":"Samsung SM-S901U","resolution":"360x592","ua_model":"SM-S901U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1495},{"name":"Samsung SM-S901U1","resolution":"360x592","ua_model":"SM-S901U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1496},{"name":"Samsung SM-S901W","resolution":"360x592","ua_model":"SM-S901W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1497},{"name":"Samsung SM-S906B","resolution":"360x592","ua_model":"SM-S906B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":1498},{"name":"Samsung SM-S906E","resolution":"360x592","ua_model":"SM-S906E","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1499},{"name":"Samsung SM-S906N","resolution":"384x790","ua_model":"SM-S906N","ua_resolution":"1080*2224","platform":"Linux armv8l","os":3,"id":1500},{"name":"Samsung SM-S906U","resolution":"360x592","ua_model":"SM-S906U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1501},{"name":"Samsung SM-S906U1","resolution":"360x592","ua_model":"SM-S906U1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1502},{"name":"Samsung SM-S908B","resolution":"360x592","ua_model":"SM-S908B","ua_resolution":"1440*3088","platform":"Linux armv8l","os":3,"id":1503},{"name":"Samsung SM-S908E","resolution":"384x748","ua_model":"SM-S908E","ua_resolution":"720*1404","platform":"Linux armv8l","os":3,"id":1504},{"name":"Samsung SM-S908N","resolution":"360x592","ua_model":"SM-S908N","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1505},{"name":"Samsung SM-S908U","resolution":"360x592","ua_model":"SM-S908U","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1506},{"name":"Samsung SM-S908U1","resolution":"338x655","ua_model":"SM-S908U1","ua_resolution":"720*1392","platform":"Linux armv8l","os":3,"id":1507},{"name":"Samsung SM-S908W","resolution":"360x592","ua_model":"SM-S908W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1508},{"name":"Samsung SM-S911B","resolution":"360x705","ua_model":"SM-S911B","ua_resolution":"1080*2115","platform":"Linux armv8l","os":3,"id":1509},{"name":"Samsung SM-S911W","resolution":"360x705","ua_model":"SM-S911W","ua_resolution":"1080*2115","platform":"Linux armv8l","os":3,"id":1510},{"name":"Samsung SM-S916B","resolution":"360x707","ua_model":"SM-S916B","ua_resolution":"1080*2122","platform":"Linux armv8l","os":3,"id":1511},{"name":"Samsung SM-S9180","resolution":"384x748","ua_model":"SM-S9180","ua_resolution":"1080*2106","platform":"Linux armv8l","os":3,"id":1512},{"name":"Samsung SM-S918B","resolution":"338x655","ua_model":"SM-S918B","ua_resolution":"720*1392","platform":"Linux armv8l","os":3,"id":1513},{"name":"Samsung SM-S918U1","resolution":"384x748","ua_model":"SM-S918U1","ua_resolution":"1080*2106","platform":"Linux armv8l","os":3,"id":1514},{"name":"Samsung SM-S918W","resolution":"360x699","ua_model":"SM-S918W","ua_resolution":"1440*2796","platform":"Linux armv8l","os":3,"id":1515},{"name":"Samsung SM-S921B","resolution":"360x703","ua_model":"SM-S921B","ua_resolution":"1080*2109","platform":"Linux armv8l","os":3,"id":1516},{"name":"Samsung SM-S926B","resolution":"384x756","ua_model":"SM-S926B","ua_resolution":"1080*2127","platform":"Linux armv8l","os":3,"id":1517},{"name":"Samsung SM-S928B","resolution":"338x662","ua_model":"SM-S928B","ua_resolution":"1080*2111","platform":"Linux armv8l","os":3,"id":1518},{"name":"Samsung SM-T225","resolution":"457x717","ua_model":"SM-T225","ua_resolution":"800*1256","platform":"Linux armv8l","os":3,"id":1519},{"name":"Samsung SM-T225N","resolution":"600x958","ua_model":"SM-T225N","ua_resolution":"800*1276","platform":"Linux armv8l","os":3,"id":1520},{"name":"Samsung SM-T227U","resolution":"457x717","ua_model":"SM-T227U","ua_resolution":"800*1256","platform":"Linux armv8l","os":3,"id":1521},{"name":"Samsung SM-T290","resolution":"600x913","ua_model":"SM-T290","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":1522},{"name":"Samsung SM-T295","resolution":"600x913","ua_model":"SM-T295","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":1523},{"name":"Samsung SM-T297","resolution":"600x913","ua_model":"SM-T297","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":1524},{"name":"Samsung SM-T307U","resolution":"564x855","ua_model":"SM-T307U","ua_resolution":"1200*1818","platform":"Linux armv8l","os":3,"id":1525},{"name":"Samsung SM-T387AA","resolution":"600x913","ua_model":"SM-T387AA","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":1526},{"name":"Samsung SM-T387W","resolution":"600x913","ua_model":"SM-T387W","ua_resolution":"800*1216","platform":"Linux armv8l","os":3,"id":1527},{"name":"Samsung SM-T395","resolution":"600x961","ua_model":"SM-T395","ua_resolution":"800*1280","platform":"Linux armv8l","os":3,"id":1528},{"name":"Samsung SM-T500","resolution":"360x592","ua_model":"SM-T500","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1529},{"name":"Samsung SM-T505","resolution":"360x592","ua_model":"SM-T505","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1530},{"name":"Samsung SM-T505N","resolution":"800x1285","ua_model":"SM-T505N","ua_resolution":"1200*1928","platform":"Linux armv8l","os":3,"id":1531},{"name":"Samsung SM-T507","resolution":"800x1318","ua_model":"SM-T507","ua_resolution":"1200*1977","platform":"Linux armv8l","os":3,"id":1532},{"name":"Samsung SM-T510","resolution":"800x1232","ua_model":"SM-T510","ua_resolution":"1200*1848","platform":"Linux armv8l","os":3,"id":1533},{"name":"Samsung SM-T515","resolution":"685x1049","ua_model":"SM-T515","ua_resolution":"1200*1836","platform":"Linux armv8l","os":3,"id":1534},{"name":"Samsung SM-T580","resolution":"800x1280","ua_model":"SM-T580","ua_resolution":"1200*1920","platform":"Linux armv8l","os":3,"id":1535},{"name":"Samsung SM-T585","resolution":"800x1280","ua_model":"SM-T585","ua_resolution":"1200*1920","platform":"Linux armv8l","os":3,"id":1536},{"name":"Samsung SM-T595","resolution":"800x1232","ua_model":"SM-T595","ua_resolution":"1200*1848","platform":"Linux armv8l","os":3,"id":1537},{"name":"Samsung SM-T837A","resolution":"711x1089","ua_model":"SM-T837A","ua_resolution":"1600*2452","platform":"Linux armv8l","os":3,"id":1538},{"name":"Samsung SM-X110","resolution":"600x958","ua_model":"SM-X110","ua_resolution":"800*1276","platform":"Linux armv8l","os":3,"id":1539},{"name":"Samsung SM-X115","resolution":"600x958","ua_model":"SM-X115","ua_resolution":"800*1276","platform":"Linux armv8l","os":3,"id":1540},{"name":"Samsung SM-X200","resolution":"771x1139","ua_model":"SM-X200","ua_resolution":"1200*1773","platform":"Linux armv8l","os":3,"id":1541},{"name":"Samsung SM-X205","resolution":"685x1049","ua_model":"SM-X205","ua_resolution":"1200*1836","platform":"Linux armv8l","os":3,"id":1542},{"name":"Samsung SM-X216B","resolution":"533x805","ua_model":"SM-X216B","ua_resolution":"1200*1812","platform":"Linux armv8l","os":3,"id":1543},{"name":"Samsung SM-X800","resolution":"360x592","ua_model":"SM-X800","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1544},{"name":"Samsung X52X","resolution":"411x841","ua_model":"X52X","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1545},{"name":"SG 706SH","resolution":"720x1392","ua_model":"706SH","ua_resolution":"1440*2784","platform":"Linux armv8l","os":3,"id":1546},{"name":"SkyDevices Elite B65","resolution":"360x734","ua_model":"Elite B65","ua_resolution":"540*1101","platform":"Linux armv8l","os":3,"id":1547},{"name":"SkyDevices SKY B63","resolution":"320x600","ua_model":"SKY B63","ua_resolution":"720*1351","platform":"Linux armv8l","os":3,"id":1548},{"name":"SKY SKY PAD10Max","resolution":"640x976","ua_model":"SKY PAD10Max","ua_resolution":"800*1220","platform":"Linux armv8l","os":3,"id":1549},{"name":"Sony 702SO","resolution":"360x672","ua_model":"702SO","ua_resolution":"1080*2016","platform":"Linux armv8l","os":3,"id":1550},{"name":"Sony 801SO","resolution":"411x774","ua_model":"801SO","ua_resolution":"1440*2712","platform":"Linux armv8l","os":3,"id":1551},{"name":"Sony 901SO","resolution":"375x828","ua_model":"901SO","ua_resolution":"1080*2382","platform":"Linux armv8l","os":3,"id":1552},{"name":"Sony H8416","resolution":"411x774","ua_model":"H8416","ua_resolution":"1440*2712","platform":"Linux armv8l","os":3,"id":1553},{"name":"Sony SOG04","resolution":"411x912","ua_model":"SOG04","ua_resolution":"1080*2394","platform":"Linux armv8l","os":3,"id":1554},{"name":"Sony XQ-BC62","resolution":"360x592","ua_model":"XQ-BC62","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1555},{"name":"Sony XQ-BT52","resolution":"411x912","ua_model":"XQ-BT52","ua_resolution":"1080*2394","platform":"Linux armv8l","os":3,"id":1556},{"name":"SSmooth Smooth 5.0","resolution":"320x569","ua_model":"Smooth 5.0","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":1557},{"name":"Sylvania SLTDVD1024","resolution":"772x404","ua_model":"SLTDVD1024","ua_resolution":"1024*536","platform":"Linux armv8l","os":3,"id":1558},{"name":"Symphony Atom ii","resolution":"360x757","ua_model":"Symphony Atom ii","ua_resolution":"720*1514","platform":"Linux armv8l","os":3,"id":1559},{"name":"Symphony Z16","resolution":"411x869","ua_model":"Z16","ua_resolution":"720*1522","platform":"Linux armv8l","os":3,"id":1560},{"name":"Symphony Z18","resolution":"360x762","ua_model":"Symphony Z18","ua_resolution":"720*1524","platform":"Linux armv8l","os":3,"id":1561},{"name":"Symphony Z25","resolution":"360x706","ua_model":"Z25","ua_resolution":"720*1412","platform":"Linux armv8l","os":3,"id":1562},{"name":"Symphony Z28","resolution":"411x837","ua_model":"Z28","ua_resolution":"720*1466","platform":"Linux armv8l","os":3,"id":1563},{"name":"Symphony Z30 pro","resolution":"411x869","ua_model":"Z30 pro","ua_resolution":"720*1522","platform":"Linux armv8l","os":3,"id":1564},{"name":"Symphony Z33","resolution":"346x732","ua_model":"Z33","ua_resolution":"720*1519","platform":"Linux armv8l","os":3,"id":1565},{"name":"Symphony Z35","resolution":"360x592","ua_model":"Z35","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1566},{"name":"Tecno AC8","resolution":"348x740","ua_model":"TECNO AC8","ua_resolution":"1044*2220","platform":"Linux armv8l","os":3,"id":1567},{"name":"Tecno AD8","resolution":"360x764","ua_model":"TECNO AD8","ua_resolution":"1080*2292","platform":"Linux armv8l","os":3,"id":1568},{"name":"Tecno BB4k","resolution":"360x720","ua_model":"TECNO BB4k","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1569},{"name":"Tecno BC1s","resolution":"399x819","ua_model":"TECNO BC1s","ua_resolution":"540*1106","platform":"Linux armv8l","os":3,"id":1570},{"name":"Tecno BC2","resolution":"320x592","ua_model":"TECNO BC2","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":1571},{"name":"Tecno BD3","resolution":"360x726","ua_model":"TECNO BD3","ua_resolution":"720*1452","platform":"Linux armv8l","os":3,"id":1572},{"name":"Tecno BD4","resolution":"360x770","ua_model":"TECNO BD4","ua_resolution":"720*1540","platform":"Linux armv8l","os":3,"id":1573},{"name":"Tecno BD4a","resolution":"397x795","ua_model":"TECNO BD4a","ua_resolution":"720*1441","platform":"Linux armv8l","os":3,"id":1574},{"name":"Tecno BD4i","resolution":"360x764","ua_model":"TECNO BD4i","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":1575},{"name":"Tecno BD4j","resolution":"360x592","ua_model":"TECNO BD4j","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1576},{"name":"Tecno BE8","resolution":"360x722","ua_model":"TECNO BE8","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1577},{"name":"Tecno BF7","resolution":"360x730","ua_model":"TECNO BF7","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":1578},{"name":"Tecno BF7h","resolution":"360x769","ua_model":"TECNO BF7h","ua_resolution":"720*1539","platform":"Linux armv8l","os":3,"id":1579},{"name":"Tecno BF7n","resolution":"360x730","ua_model":"TECNO BF7n","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":1580},{"name":"Tecno CC7","resolution":"360x720","ua_model":"TECNO CC7","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1581},{"name":"Tecno CD6","resolution":"360x744","ua_model":"TECNO CD6","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":1582},{"name":"Tecno CD6j","resolution":"360x592","ua_model":"TECNO CD6j","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1583},{"name":"Tecno CD7","resolution":"360x592","ua_model":"TECNO CD7","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1584},{"name":"Tecno CD8j","resolution":"360x732","ua_model":"TECNO CD8j","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":1585},{"name":"Tecno CE7j","resolution":"360x734","ua_model":"TECNO CE7j","ua_resolution":"720*1468","platform":"Linux armv8l","os":3,"id":1586},{"name":"Tecno CE8","resolution":"360x732","ua_model":"TECNO CE8","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":1587},{"name":"Tecno CE9h","resolution":"360x732","ua_model":"TECNO CE9h","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":1588},{"name":"Tecno CG6","resolution":"360x761","ua_model":"TECNO CG6","ua_resolution":"720*1522","platform":"Linux armv8l","os":3,"id":1589},{"name":"Tecno CG6j","resolution":"360x714","ua_model":"TECNO CG6j","ua_resolution":"720*1428","platform":"Linux armv8l","os":3,"id":1590},{"name":"Tecno CG7","resolution":"360x784","ua_model":"TECNO CG7","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1591},{"name":"Tecno CG8","resolution":"360x736","ua_model":"TECNO CG8","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1592},{"name":"Tecno CG8h","resolution":"360x784","ua_model":"TECNO CG8h","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1593},{"name":"Tecno CH6","resolution":"360x784","ua_model":"TECNO CH6","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1594},{"name":"Tecno CH6h","resolution":"360x736","ua_model":"TECNO CH6h","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1595},{"name":"Tecno CH6i","resolution":"360x592","ua_model":"TECNO CH6i","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1596},{"name":"Tecno CH6n","resolution":"360x736","ua_model":"TECNO CH6n","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1597},{"name":"Tecno CH7n","resolution":"360x592","ua_model":"TECNO CH7n","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1598},{"name":"Tecno CI6","resolution":"360x592","ua_model":"TECNO CI6","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1599},{"name":"Tecno CI6n","resolution":"360x744","ua_model":"TECNO CI6n","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":1600},{"name":"Tecno CI7n","resolution":"360x784","ua_model":"TECNO CI7n","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1601},{"name":"Tecno CI8","resolution":"360x783","ua_model":"TECNO CI8","ua_resolution":"1080*2351","platform":"Linux armv8l","os":3,"id":1602},{"name":"Tecno CI8n","resolution":"360x784","ua_model":"TECNO CI8n","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1603},{"name":"Tecno CK6","resolution":"360x592","ua_model":"TECNO CK6","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1604},{"name":"Tecno CK6n","resolution":"360x724","ua_model":"TECNO CK6n","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":1605},{"name":"Tecno CK7n","resolution":"360x724","ua_model":"TECNO CK7n","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":1606},{"name":"Tecno CK8n","resolution":"360x724","ua_model":"TECNO CK8n","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":1607},{"name":"Tecno KC2","resolution":"360x592","ua_model":"TECNO KC2","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1608},{"name":"Tecno KC8","resolution":"360x592","ua_model":"TECNO KC8","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1609},{"name":"Tecno KD6a","resolution":"423x911","ua_model":"TECNO KD6a","ua_resolution":"720*1549","platform":"Linux armv8l","os":3,"id":1610},{"name":"Tecno KD7","resolution":"360x712","ua_model":"TECNO KD7","ua_resolution":"720*1424","platform":"Linux armv8l","os":3,"id":1611},{"name":"Tecno KD7h","resolution":"360x592","ua_model":"TECNO KD7h","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1612},{"name":"Tecno KE5","resolution":"360x716","ua_model":"TECNO KE5","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1613},{"name":"Tecno KE5j","resolution":"360x720","ua_model":"TECNO KE5j","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1614},{"name":"Tecno KE5k","resolution":"360x720","ua_model":"TECNO KE5k","ua_resolution":"720*1440","platform":"Linux armv8l","os":3,"id":1615},{"name":"Tecno KE6j","resolution":"360x772","ua_model":"TECNO KE6j","ua_resolution":"720*1544","platform":"Linux armv8l","os":3,"id":1616},{"name":"Tecno KE7","resolution":"360x732","ua_model":"TECNO KE7","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":1617},{"name":"Tecno KF6","resolution":"360x764","ua_model":"TECNO KF6","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":1618},{"name":"Tecno KF6i","resolution":"360x716","ua_model":"TECNO KF6i","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1619},{"name":"Tecno KF6k","resolution":"360x716","ua_model":"TECNO KF6k","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1620},{"name":"Tecno KF6p","resolution":"360x716","ua_model":"TECNO KF6p","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1621},{"name":"Tecno KF7j","resolution":"360x784","ua_model":"TECNO KF7j","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":1622},{"name":"Tecno KF8","resolution":"360x762","ua_model":"TECNO KF8","ua_resolution":"720*1524","platform":"Linux armv8l","os":3,"id":1623},{"name":"Tecno KG5","resolution":"360x716","ua_model":"TECNO KG5","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1624},{"name":"Tecno KG5h","resolution":"360x764","ua_model":"TECNO KG5h","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":1625},{"name":"Tecno KG5j","resolution":"360x722","ua_model":"TECNO KG5j","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1626},{"name":"Tecno KG5k","resolution":"360x728","ua_model":"TECNO KG5k","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":1627},{"name":"Tecno KG5m","resolution":"360x716","ua_model":"TECNO KG5m","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1628},{"name":"Tecno KG5n","resolution":"360x776","ua_model":"TECNO KG5n","ua_resolution":"720*1552","platform":"Linux armv8l","os":3,"id":1629},{"name":"Tecno KG5p","resolution":"360x722","ua_model":"TECNO KG5p","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1630},{"name":"Tecno KG6","resolution":"551x1169","ua_model":"TECNO KG6","ua_resolution":"720*1528","platform":"Linux armv8l","os":3,"id":1631},{"name":"Tecno KG6k","resolution":"360x722","ua_model":"TECNO KG6k","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1632},{"name":"Tecno KG7","resolution":"360x766","ua_model":"TECNO KG7","ua_resolution":"1080*2300","platform":"Linux armv8l","os":3,"id":1633},{"name":"Tecno KG7h","resolution":"360x766","ua_model":"TECNO KG7h","ua_resolution":"1080*2300","platform":"Linux armv8l","os":3,"id":1634},{"name":"Tecno KG8","resolution":"360x784","ua_model":"TECNO KG8","ua_resolution":"1080*2352","platform":"Linux armv8l","os":3,"id":1635},{"name":"Tecno KH7n","resolution":"360x718","ua_model":"TECNO KH7n","ua_resolution":"1080*2156","platform":"Linux armv8l","os":3,"id":1636},{"name":"Tecno KI5k","resolution":"360x722","ua_model":"TECNO KI5k","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1637},{"name":"Tecno KI5m","resolution":"360x722","ua_model":"TECNO KI5m","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1638},{"name":"Tecno KI5q","resolution":"360x730","ua_model":"TECNO KI5q","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":1639},{"name":"Tecno KI7","resolution":"360x592","ua_model":"TECNO KI7","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1640},{"name":"Tecno KI8","resolution":"360x730","ua_model":"TECNO KI8","ua_resolution":"720*1460","platform":"Linux armv8l","os":3,"id":1641},{"name":"Tecno L6502S","resolution":"360x722","ua_model":"TECNO L6502S","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1642},{"name":"Tecno LC7","resolution":"360x768","ua_model":"TECNO LC7","ua_resolution":"720*1536","platform":"Linux armv8l","os":3,"id":1643},{"name":"Tecno LD7","resolution":"360x732","ua_model":"TECNO LD7","ua_resolution":"720*1464","platform":"Linux armv8l","os":3,"id":1644},{"name":"Tecno LE6","resolution":"360x736","ua_model":"TECNO LE6","ua_resolution":"720*1472","platform":"Linux armv8l","os":3,"id":1645},{"name":"Tecno LE6h","resolution":"345x759","ua_model":"TECNO LE6h","ua_resolution":"720*1580","platform":"Linux armv8l","os":3,"id":1646},{"name":"Tecno LE7","resolution":"360x736","ua_model":"TECNO LE7","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1647},{"name":"Tecno LE7n","resolution":"360x736","ua_model":"TECNO LE7n","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1648},{"name":"Tecno LF7","resolution":"360x736","ua_model":"TECNO LF7","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1649},{"name":"Tecno LF7n","resolution":"360x783","ua_model":"TECNO LF7n","ua_resolution":"1080*2351","platform":"Linux armv8l","os":3,"id":1650},{"name":"Tecno LG6n","resolution":"360x744","ua_model":"TECNO LG6n","ua_resolution":"720*1488","platform":"Linux armv8l","os":3,"id":1651},{"name":"Tecno LG7n","resolution":"360x783","ua_model":"TECNO LG7n","ua_resolution":"720*1567","platform":"Linux armv8l","os":3,"id":1652},{"name":"Tecno LG8n","resolution":"360x763","ua_model":"TECNO LG8n","ua_resolution":"1080*2291","platform":"Linux armv8l","os":3,"id":1653},{"name":"Tecno LH6n","resolution":"360x784","ua_model":"TECNO LH6n","ua_resolution":"720*1568","platform":"Linux armv8l","os":3,"id":1654},{"name":"Tecno LH7n","resolution":"360x744","ua_model":"TECNO LH7n","ua_resolution":"1080*2232","platform":"Linux armv8l","os":3,"id":1655},{"name":"Tecno PR651","resolution":"360x722","ua_model":"TECNO PR651","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1656},{"name":"Tecno PR651E","resolution":"360x722","ua_model":"TECNO PR651E","ua_resolution":"720*1444","platform":"Linux armv8l","os":3,"id":1657},{"name":"Tecno PR651H","resolution":"360x716","ua_model":"TECNO PR651H","ua_resolution":"720*1432","platform":"Linux armv8l","os":3,"id":1658},{"name":"T-Mobile 5007W","resolution":"360x592","ua_model":"5007W","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1659},{"name":"T-Mobile 5007Z","resolution":"411x795","ua_model":"5007Z","ua_resolution":"720*1392","platform":"Linux armv8l","os":3,"id":1660},{"name":"T-Mobile 5062Z","resolution":"320x643","ua_model":"5062Z","ua_resolution":"720*1448","platform":"Linux armv8l","os":3,"id":1661},{"name":"T-Mobile T790Z","resolution":"360x592","ua_model":"T790Z","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1662},{"name":"T-Mobile TMAF025G","resolution":"320x668","ua_model":"TMAF025G","ua_resolution":"720*1503","platform":"Linux armv8l","os":3,"id":1663},{"name":"T-Mobile TMAF035G","resolution":"320x657","ua_model":"TMAF035G","ua_resolution":"720*1479","platform":"Linux armv8l","os":3,"id":1664},{"name":"T-Mobile TMRV065G","resolution":"411x865","ua_model":"TMRV065G","ua_resolution":"720*1515","platform":"Linux armv8l","os":3,"id":1665},{"name":"T-Mobile TMRVL4G","resolution":"411x841","ua_model":"TMRVL4G","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1666},{"name":"Ulefone Note 11P","resolution":"360x592","ua_model":"Note 11P","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1667},{"name":"Ulefone Note 16 Pro","resolution":"360x728","ua_model":"Note 16 Pro","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":1668},{"name":"UMIDIGI A11","resolution":"360x728","ua_model":"A11","ua_resolution":"720*1456","platform":"Linux armv8l","os":3,"id":1669},{"name":"UMIDIGI A7S","resolution":"423x864","ua_model":"A7S","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":1670},{"name":"UMIDIGI A9 Pro","resolution":"360x592","ua_model":"A9 Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1671},{"name":"UMIDIGI BISON","resolution":"360x704","ua_model":"BISON","ua_resolution":"1080*2112","platform":"Linux armv8l","os":3,"id":1672},{"name":"UMIDIGI BISON Pro","resolution":"360x740","ua_model":"BISON Pro","ua_resolution":"1080*2220","platform":"Linux armv8l","os":3,"id":1673},{"name":"UMIDIGI MP01","resolution":"360x592","ua_model":"MP01","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1674},{"name":"UMIDIGI Power 5","resolution":"360x592","ua_model":"Power 5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1675},{"name":"UMIDIGI RP04","resolution":"360x724","ua_model":"RP04","ua_resolution":"1080*2172","platform":"Linux armv8l","os":3,"id":1676},{"name":"UMIDIGI S5 Pro","resolution":"360x732","ua_model":"S5 Pro","ua_resolution":"1080*2196","platform":"Linux armv8l","os":3,"id":1677},{"name":"VGOTEL NEW 7","resolution":"320x592","ua_model":"NEW 7","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":1678},{"name":"vivo 1716","resolution":"360x678","ua_model":"vivo 1716","ua_resolution":"720*1356","platform":"Linux armv8l","os":3,"id":1679},{"name":"vivo 1718","resolution":"360x678","ua_model":"vivo 1718","ua_resolution":"720*1356","platform":"Linux armv8l","os":3,"id":1680},{"name":"vivo 1723","resolution":"360x733","ua_model":"vivo 1723","ua_resolution":"1080*2201","platform":"Linux armv8l","os":3,"id":1681},{"name":"vivo 1724","resolution":"360x678","ua_model":"vivo 1724","ua_resolution":"720*1356","platform":"Linux armv8l","os":3,"id":1682},{"name":"vivo 1726","resolution":"360x718","ua_model":"vivo 1726","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1683},{"name":"vivo 1727","resolution":"360x592","ua_model":"vivo 1727","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1684},{"name":"vivo 1802","resolution":"360x718","ua_model":"vivo 1802","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1685},{"name":"vivo 1803","resolution":"360x718","ua_model":"vivo 1803","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1686},{"name":"vivo 1804","resolution":"360x713","ua_model":"vivo 1804","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":1687},{"name":"vivo 1806","resolution":"360x693","ua_model":"vivo 1806","ua_resolution":"1080*2081","platform":"Linux armv8l","os":3,"id":1688},{"name":"vivo 1808","resolution":"360x718","ua_model":"vivo 1808","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1689},{"name":"vivo 1812","resolution":"360x718","ua_model":"vivo 1812","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1690},{"name":"vivo 1816","resolution":"360x718","ua_model":"vivo 1816","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1691},{"name":"vivo 1818","resolution":"360x738","ua_model":"vivo 1818","ua_resolution":"1080*2214","platform":"Linux armv8l","os":3,"id":1692},{"name":"vivo 1819","resolution":"360x738","ua_model":"vivo 1819","ua_resolution":"1080*2214","platform":"Linux armv8l","os":3,"id":1693},{"name":"vivo 1823","resolution":"360x718","ua_model":"vivo 1823","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1694},{"name":"vivo 1851","resolution":"360x691","ua_model":"vivo 1851","ua_resolution":"1080*2075","platform":"Linux armv8l","os":3,"id":1695},{"name":"vivo 1901","resolution":"360x703","ua_model":"vivo 1901","ua_resolution":"720*1406","platform":"Linux armv8l","os":3,"id":1696},{"name":"vivo 1902","resolution":"360x703","ua_model":"vivo 1902","ua_resolution":"720*1407","platform":"Linux armv8l","os":3,"id":1697},{"name":"vivo 1902_19","resolution":"360x745","ua_model":"vivo 1902_19","ua_resolution":"720*1491","platform":"Linux armv8l","os":3,"id":1698},{"name":"vivo 1904","resolution":"320x620","ua_model":"vivo 1904","ua_resolution":"720*1395","platform":"Linux armv8l","os":3,"id":1699},{"name":"vivo 1906","resolution":"323x627","ua_model":"vivo 1906","ua_resolution":"720*1397","platform":"Linux armv8l","os":3,"id":1700},{"name":"vivo 1907","resolution":"360x592","ua_model":"vivo 1907","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1701},{"name":"vivo 1907_19","resolution":"360x713","ua_model":"vivo 1907_19","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":1702},{"name":"vivo 1908","resolution":"360x718","ua_model":"vivo 1908","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1703},{"name":"vivo 1909","resolution":"360x732","ua_model":"vivo 1909","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1704},{"name":"vivo 1910","resolution":"360x732","ua_model":"vivo 1910","ua_resolution":"1080*2198","platform":"Linux armv8l","os":3,"id":1705},{"name":"vivo 1915","resolution":"360x592","ua_model":"vivo 1915","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1706},{"name":"vivo 1916","resolution":"360x592","ua_model":"vivo 1916","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1707},{"name":"vivo 1917","resolution":"449x902","ua_model":"vivo 1917","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1708},{"name":"vivo 1918","resolution":"360x706","ua_model":"vivo 1918","ua_resolution":"1080*2118","platform":"Linux armv8l","os":3,"id":1709},{"name":"vivo 1919","resolution":"360x728","ua_model":"vivo 1919","ua_resolution":"1080*2184","platform":"Linux armv8l","os":3,"id":1710},{"name":"vivo 1920","resolution":"360x592","ua_model":"vivo 1920","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1711},{"name":"vivo 1920_20","resolution":"360x713","ua_model":"vivo 1920_20","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":1712},{"name":"vivo 1921","resolution":"360x752","ua_model":"vivo 1921","ua_resolution":"1080*2256","platform":"Linux armv8l","os":3,"id":1713},{"name":"vivo 1929","resolution":"360x689","ua_model":"vivo 1929","ua_resolution":"720*1379","platform":"Linux armv8l","os":3,"id":1714},{"name":"vivo 1933","resolution":"399x799","ua_model":"vivo 1933","ua_resolution":"1080*2163","platform":"Linux armv8l","os":3,"id":1715},{"name":"vivo 1935","resolution":"360x592","ua_model":"vivo 1935","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1716},{"name":"vivo 1938","resolution":"360x705","ua_model":"vivo 1938","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1717},{"name":"vivo 1940","resolution":"360x592","ua_model":"vivo 1940","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1718},{"name":"vivo 1951","resolution":"360x706","ua_model":"vivo 1951","ua_resolution":"1080*2118","platform":"Linux armv8l","os":3,"id":1719},{"name":"vivo 2004","resolution":"360x759","ua_model":"vivo 2004","ua_resolution":"1080*2278","platform":"Linux armv8l","os":3,"id":1720},{"name":"vivo 2005","resolution":"360x717","ua_model":"vivo 2005","ua_resolution":"1080*2152","platform":"Linux armv8l","os":3,"id":1721},{"name":"vivo 2007","resolution":"360x703","ua_model":"vivo 2007","ua_resolution":"720*1406","platform":"Linux armv8l","os":3,"id":1722},{"name":"vivo 2015","resolution":"360x689","ua_model":"vivo 2015","ua_resolution":"720*1379","platform":"Linux armv8l","os":3,"id":1723},{"name":"vivo 2015_21","resolution":"360x689","ua_model":"vivo 2015_21","ua_resolution":"720*1379","platform":"Linux armv8l","os":3,"id":1724},{"name":"vivo 2018","resolution":"436x912","ua_model":"vivo 2018","ua_resolution":"1080*2259","platform":"Linux armv8l","os":3,"id":1725},{"name":"vivo 2019","resolution":"360x706","ua_model":"vivo 2019","ua_resolution":"720*1412","platform":"Linux armv8l","os":3,"id":1726},{"name":"vivo Pixel3","resolution":"384x786","ua_model":"K","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1727},{"name":"vivo V15","resolution":"360x738","ua_model":"vivo V15","ua_resolution":"1080*2214","platform":"Linux armv8l","os":3,"id":1728},{"name":"vivo V1818CT","resolution":"360x718","ua_model":"V1818CT","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1729},{"name":"vivo V1831A","resolution":"360x738","ua_model":"V1831A","ua_resolution":"1080*2214","platform":"Linux armv8l","os":3,"id":1730},{"name":"vivo V1901A","resolution":"360x745","ua_model":"V1901A","ua_resolution":"720*1491","platform":"Linux armv8l","os":3,"id":1731},{"name":"vivo V1928A","resolution":"360x703","ua_model":"V1928A","ua_resolution":"720*1407","platform":"Linux armv8l","os":3,"id":1732},{"name":"vivo V2022","resolution":"360x592","ua_model":"V2022","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1733},{"name":"vivo V2023","resolution":"392x802","ua_model":"V2023","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1734},{"name":"vivo V2024","resolution":"360x713","ua_model":"V2024","ua_resolution":"1080*2141","platform":"Linux armv8l","os":3,"id":1735},{"name":"vivo V2025","resolution":"360x592","ua_model":"V2025","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1736},{"name":"vivo V2026","resolution":"320x648","ua_model":"V2026","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":1737},{"name":"vivo V2026_21","resolution":"384x786","ua_model":"V2026_21","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1738},{"name":"vivo V2027","resolution":"360x735","ua_model":"V2027","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":1739},{"name":"vivo V2028","resolution":"384x786","ua_model":"V2028","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1740},{"name":"vivo V2029","resolution":"360x735","ua_model":"V2029","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":1741},{"name":"vivo V2030","resolution":"360x592","ua_model":"V2030","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1742},{"name":"vivo V2031","resolution":"360x592","ua_model":"V2031","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1743},{"name":"vivo V2031_21","resolution":"392x809","ua_model":"V2031_21","ua_resolution":"1080*2225","platform":"Linux armv8l","os":3,"id":1744},{"name":"vivo V2033","resolution":"384x786","ua_model":"V2033","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1745},{"name":"vivo V2035","resolution":"360x592","ua_model":"V2035","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1746},{"name":"vivo V2036","resolution":"360x592","ua_model":"V2036","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1747},{"name":"vivo V2037","resolution":"320x648","ua_model":"V2037","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":1748},{"name":"vivo V2038","resolution":"384x786","ua_model":"V2038","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1749},{"name":"vivo V2039","resolution":"384x786","ua_model":"V2039","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1750},{"name":"vivo V2040","resolution":"360x592","ua_model":"V2040","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1751},{"name":"vivo V2041","resolution":"360x592","ua_model":"V2041","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1752},{"name":"vivo V2043","resolution":"320x648","ua_model":"V2043","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":1753},{"name":"vivo V2043_21","resolution":"360x735","ua_model":"V2043_21","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":1754},{"name":"vivo V2045","resolution":"360x592","ua_model":"V2045","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1755},{"name":"vivo V2046","resolution":"392x788","ua_model":"V2046","ua_resolution":"1080*2167","platform":"Linux armv8l","os":3,"id":1756},{"name":"vivo V2050","resolution":"360x592","ua_model":"V2050","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1757},{"name":"vivo V2052","resolution":"384x828","ua_model":"V2052","ua_resolution":"720*1554","platform":"Linux armv8l","os":3,"id":1758},{"name":"vivo V2054","resolution":"384x812","ua_model":"V2054","ua_resolution":"720*1524","platform":"Linux armv8l","os":3,"id":1759},{"name":"vivo V2055","resolution":"360x592","ua_model":"V2055","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1760},{"name":"vivo V2057","resolution":"327x667","ua_model":"V2057","ua_resolution":"1080*2202","platform":"Linux armv8l","os":3,"id":1761},{"name":"vivo V2058","resolution":"360x592","ua_model":"V2058","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1762},{"name":"vivo V2059","resolution":"360x592","ua_model":"V2059","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1763},{"name":"vivo V2060","resolution":"357x732","ua_model":"V2060","ua_resolution":"1080*2215","platform":"Linux armv8l","os":3,"id":1764},{"name":"vivo V2061","resolution":"392x802","ua_model":"V2061","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1765},{"name":"vivo V2065","resolution":"384x786","ua_model":"V2065","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1766},{"name":"vivo V2066","resolution":"392x818","ua_model":"V2066","ua_resolution":"1080*2250","platform":"Linux armv8l","os":3,"id":1767},{"name":"vivo V2068","resolution":"384x786","ua_model":"V2068","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1768},{"name":"vivo V2069","resolution":"384x786","ua_model":"V2069","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1769},{"name":"vivo V2070","resolution":"384x828","ua_model":"V2070","ua_resolution":"720*1554","platform":"Linux armv8l","os":3,"id":1770},{"name":"vivo V2101","resolution":"384x828","ua_model":"V2101","ua_resolution":"720*1554","platform":"Linux armv8l","os":3,"id":1771},{"name":"vivo V2102","resolution":"384x786","ua_model":"V2102","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1772},{"name":"vivo V2105","resolution":"360x592","ua_model":"V2105","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1773},{"name":"vivo V2108","resolution":"392x802","ua_model":"V2108","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1774},{"name":"vivo V2109","resolution":"384x786","ua_model":"V2109","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1775},{"name":"vivo V2110","resolution":"320x648","ua_model":"V2110","ua_resolution":"720*1459","platform":"Linux armv8l","os":3,"id":1776},{"name":"vivo V2111","resolution":"384x773","ua_model":"V2111","ua_resolution":"720*1450","platform":"Linux armv8l","os":3,"id":1777},{"name":"vivo V2115","resolution":"392x802","ua_model":"V2115","ua_resolution":"1080*2208","platform":"Linux armv8l","os":3,"id":1778},{"name":"vivo V2116","resolution":"360x592","ua_model":"V2116","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1779},{"name":"vivo V2117","resolution":"327x662","ua_model":"V2117","ua_resolution":"1080*2185","platform":"Linux armv8l","os":3,"id":1780},{"name":"vivo V2118","resolution":"384x786","ua_model":"V2118","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1781},{"name":"vivo V2120","resolution":"360x735","ua_model":"V2120","ua_resolution":"720*1470","platform":"Linux armv8l","os":3,"id":1782},{"name":"vivo V2124","resolution":"360x592","ua_model":"V2124","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1783},{"name":"vivo V2125","resolution":"384x786","ua_model":"V2125","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1784},{"name":"vivo V2126","resolution":"360x592","ua_model":"V2126","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1785},{"name":"vivo V2127","resolution":"392x809","ua_model":"V2127","ua_resolution":"1080*2226","platform":"Linux armv8l","os":3,"id":1786},{"name":"vivo V2129","resolution":"384x786","ua_model":"V2129","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1787},{"name":"vivo V2130","resolution":"360x592","ua_model":"V2130","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1788},{"name":"vivo V2131","resolution":"349x711","ua_model":"V2131","ua_resolution":"720*1467","platform":"Linux armv8l","os":3,"id":1789},{"name":"vivo V2132","resolution":"360x592","ua_model":"V2132","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1790},{"name":"vivo V2134","resolution":"384x786","ua_model":"V2134","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1791},{"name":"vivo V2135","resolution":"290x577","ua_model":"V2135","ua_resolution":"720*1430","platform":"Linux armv8l","os":3,"id":1792},{"name":"vivo V2139","resolution":"384x786","ua_model":"V2139","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1793},{"name":"vivo V2140","resolution":"426x874","ua_model":"V2140","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1794},{"name":"vivo V2141","resolution":"360x592","ua_model":"V2141","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1795},{"name":"vivo V2142","resolution":"360x592","ua_model":"V2142","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1796},{"name":"vivo V2143","resolution":"360x592","ua_model":"V2143","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1797},{"name":"vivo V2144","resolution":"360x592","ua_model":"V2144","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1798},{"name":"vivo V2145","resolution":"392x817","ua_model":"V2145","ua_resolution":"1080*2247","platform":"Linux armv8l","os":3,"id":1799},{"name":"vivo V2146","resolution":"290x595","ua_model":"V2146","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1800},{"name":"vivo V2147","resolution":"384x786","ua_model":"V2147","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1801},{"name":"vivo V2149","resolution":"384x786","ua_model":"V2149","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1802},{"name":"vivo V2151","resolution":"392x800","ua_model":"V2151","ua_resolution":"1080*2200","platform":"Linux armv8l","os":3,"id":1803},{"name":"vivo V2152","resolution":"349x711","ua_model":"V2152","ua_resolution":"720*1467","platform":"Linux armv8l","os":3,"id":1804},{"name":"vivo V2153","resolution":"357x726","ua_model":"V2153","ua_resolution":"1080*2197","platform":"Linux armv8l","os":3,"id":1805},{"name":"vivo V2158","resolution":"360x592","ua_model":"V2158","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1806},{"name":"vivo V2166","resolution":"384x812","ua_model":"V2166","ua_resolution":"720*1524","platform":"Linux armv8l","os":3,"id":1807},{"name":"vivo V2168","resolution":"357x726","ua_model":"V2168","ua_resolution":"1080*2197","platform":"Linux armv8l","os":3,"id":1808},{"name":"vivo V2201","resolution":"357x723","ua_model":"V2201","ua_resolution":"1080*2189","platform":"Linux armv8l","os":3,"id":1809},{"name":"vivo V2202","resolution":"360x592","ua_model":"V2202","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1810},{"name":"vivo V2203","resolution":"384x786","ua_model":"V2203","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1811},{"name":"vivo V2204","resolution":"426x874","ua_model":"V2204","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1812},{"name":"vivo V2205","resolution":"360x592","ua_model":"V2205","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1813},{"name":"vivo V2206","resolution":"320x654","ua_model":"V2206","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1814},{"name":"vivo V2207","resolution":"320x654","ua_model":"V2207","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1815},{"name":"vivo V2214","resolution":"426x874","ua_model":"V2214","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1816},{"name":"vivo V2217","resolution":"426x875","ua_model":"V2217","ua_resolution":"720*1477","platform":"Linux armv8l","os":3,"id":1817},{"name":"vivo V2219","resolution":"411x856","ua_model":"V2219","ua_resolution":"1080*2248","platform":"Linux armv8l","os":3,"id":1818},{"name":"vivo V2221","resolution":"426x874","ua_model":"V2221","ua_resolution":"720*1475","platform":"Linux armv8l","os":3,"id":1819},{"name":"vivo V2222","resolution":"327x660","ua_model":"V2222","ua_resolution":"1080*2181","platform":"Linux armv8l","os":3,"id":1820},{"name":"vivo V2225","resolution":"327x667","ua_model":"V2225","ua_resolution":"1080*2203","platform":"Linux armv8l","os":3,"id":1821},{"name":"vivo V2228","resolution":"392x800","ua_model":"V2228","ua_resolution":"1080*2200","platform":"Linux armv8l","os":3,"id":1822},{"name":"vivo V2230","resolution":"392x798","ua_model":"V2230","ua_resolution":"1080*2197","platform":"Linux armv8l","os":3,"id":1823},{"name":"vivo V2231","resolution":"327x658","ua_model":"V2231","ua_resolution":"1080*2174","platform":"Linux armv8l","os":3,"id":1824},{"name":"vivo V2234","resolution":"384x787","ua_model":"V2234","ua_resolution":"720*1477","platform":"Linux armv8l","os":3,"id":1825},{"name":"vivo V2236","resolution":"384x787","ua_model":"V2236","ua_resolution":"720*1477","platform":"Linux armv8l","os":3,"id":1826},{"name":"vivo V2237","resolution":"392x800","ua_model":"V2237","ua_resolution":"1080*2202","platform":"Linux armv8l","os":3,"id":1827},{"name":"vivo V2238","resolution":"349x718","ua_model":"V2238","ua_resolution":"720*1481","platform":"Linux armv8l","os":3,"id":1828},{"name":"vivo V2239","resolution":"392x801","ua_model":"V2239","ua_resolution":"1080*2204","platform":"Linux armv8l","os":3,"id":1829},{"name":"vivo V2240","resolution":"357x724","ua_model":"V2240","ua_resolution":"1080*2193","platform":"Linux armv8l","os":3,"id":1830},{"name":"vivo V2246","resolution":"357x722","ua_model":"V2246","ua_resolution":"1080*2186","platform":"Linux armv8l","os":3,"id":1831},{"name":"vivo V2247","resolution":"384x812","ua_model":"V2247","ua_resolution":"720*1524","platform":"Linux armv8l","os":3,"id":1832},{"name":"vivo V2249","resolution":"360x592","ua_model":"V2249","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1833},{"name":"vivo V2250","resolution":"360x592","ua_model":"V2250","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1834},{"name":"vivo V2252","resolution":"320x649","ua_model":"V2252","ua_resolution":"720*1461","platform":"Linux armv8l","os":3,"id":1835},{"name":"vivo V2253","resolution":"327x667","ua_model":"V2253","ua_resolution":"1080*2203","platform":"Linux armv8l","os":3,"id":1836},{"name":"vivo V2254","resolution":"320x649","ua_model":"V2254","ua_resolution":"720*1461","platform":"Linux armv8l","os":3,"id":1837},{"name":"vivo V2303","resolution":"357x722","ua_model":"V2303","ua_resolution":"1080*2186","platform":"Linux armv8l","os":3,"id":1838},{"name":"vivo V2310","resolution":"320x654","ua_model":"V2310","ua_resolution":"720*1473","platform":"Linux armv8l","os":3,"id":1839},{"name":"vivo V2311","resolution":"392x802","ua_model":"V2311","ua_resolution":"1080*2206","platform":"Linux armv8l","os":3,"id":1840},{"name":"vivo V2312","resolution":"327x667","ua_model":"V2312","ua_resolution":"1080*2203","platform":"Linux armv8l","os":3,"id":1841},{"name":"vivo Y11","resolution":"360x702","ua_model":"vivo Y11","ua_resolution":"720*1404","platform":"Linux armv8l","os":3,"id":1842},{"name":"vivo Y17","resolution":"360x703","ua_model":"VIVO Y17","ua_resolution":"720*1407","platform":"Linux armv8l","os":3,"id":1843},{"name":"vivo Y19","resolution":"360x752","ua_model":"vivo Y19","ua_resolution":"1080*2256","platform":"Linux armv8l","os":3,"id":1844},{"name":"vivo Y83","resolution":"360x718","ua_model":"vivo Y83","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1845},{"name":"vivo Y85","resolution":"360x691","ua_model":"vivo Y85","ua_resolution":"1080*2075","platform":"Linux armv8l","os":3,"id":1846},{"name":"vivo Y85A","resolution":"360x718","ua_model":"vivo Y85A","ua_resolution":"1080*2154","platform":"Linux armv8l","os":3,"id":1847},{"name":"vivo Y93","resolution":"360x718","ua_model":"vivo Y93","ua_resolution":"720*1436","platform":"Linux armv8l","os":3,"id":1848},{"name":"vivo Y95","resolution":"360x592","ua_model":"vivo Y95","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1849},{"name":"Vortex T10M_Pro","resolution":"640x1024","ua_model":"T10M_Pro","ua_resolution":"800*1280","platform":"Linux armv8l","os":3,"id":1850},{"name":"Vsmart Joy 3","resolution":"360x730","ua_model":"Joy 3","ua_resolution":"720*1461","platform":"Linux armv8l","os":3,"id":1851},{"name":"Vsmart Star 5","resolution":"360x729","ua_model":"Star 5","ua_resolution":"720*1458","platform":"Linux armv8l","os":3,"id":1852},{"name":"Walton Primo N5","resolution":"360x592","ua_model":"Primo N5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1853},{"name":"Walton Primo NF5","resolution":"360x740","ua_model":"Primo NF5","ua_resolution":"720*1480","platform":"Linux armv8l","os":3,"id":1854},{"name":"Walton Primo R8","resolution":"360x592","ua_model":"Primo R8","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1855},{"name":"Walton Primo RX8 Mini","resolution":"360x745","ua_model":"Primo RX8 Mini","ua_resolution":"1080*2236","platform":"Linux armv8l","os":3,"id":1856},{"name":"Whoop TAB-10US","resolution":"581x882","ua_model":"TAB-10US","ua_resolution":"800*1214","platform":"Linux armv8l","os":3,"id":1857},{"name":"Whoop TAB-8US2","resolution":"581x882","ua_model":"TAB-8US2","ua_resolution":"800*1214","platform":"Linux armv8l","os":3,"id":1858},{"name":"WIKO T10","resolution":"376x762","ua_model":"WIKO T10","ua_resolution":"720*1458","platform":"Linux armv8l","os":3,"id":1859},{"name":"WIKO U316AT","resolution":"349x650","ua_model":"Wiko U316AT","ua_resolution":"480*894","platform":"Linux armv8l","os":3,"id":1860},{"name":"WIKO U614AS","resolution":"384x756","ua_model":"Wiko U614AS","ua_resolution":"720*1418","platform":"Linux armv8l","os":3,"id":1861},{"name":"WIKO W-K630-TRU","resolution":"320x678","ua_model":"W-K630-TRU","ua_resolution":"720*1526","platform":"Linux armv8l","os":3,"id":1862},{"name":"WIKO W-V730-EEA","resolution":"484x994","ua_model":"W-V730-EEA","ua_resolution":"720*1479","platform":"Linux armv8l","os":3,"id":1863},{"name":"WIKO W-V770","resolution":"411x837","ua_model":"W-V770","ua_resolution":"720*1466","platform":"Linux armv8l","os":3,"id":1864},{"name":"Xiaomi 10","resolution":"393x851","ua_model":"Mi 10","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":1865},{"name":"Xiaomi 2107113SG","resolution":"360x592","ua_model":"2107113SG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1866},{"name":"Xiaomi 2107113SI","resolution":"392x794","ua_model":"2107113SI","ua_resolution":"1080*2186","platform":"Linux armv8l","os":3,"id":1867},{"name":"Xiaomi 21081111RG","resolution":"360x592","ua_model":"21081111RG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1868},{"name":"Xiaomi 21091116I","resolution":"392x796","ua_model":"21091116I","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":1869},{"name":"Xiaomi 21091116UI","resolution":"360x592","ua_model":"21091116UI","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1870},{"name":"Xiaomi 2109119DG","resolution":"360x592","ua_model":"2109119DG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1871},{"name":"Xiaomi 2109119DI","resolution":"392x787","ua_model":"2109119DI","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1872},{"name":"Xiaomi 2203129G","resolution":"360x592","ua_model":"2203129G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1873},{"name":"Xiaomi 22071212AG","resolution":"406x827","ua_model":"22071212AG","ua_resolution":"1220*2482","platform":"Linux armv8l","os":3,"id":1874},{"name":"Xiaomi 22081212G","resolution":"406x827","ua_model":"22081212G","ua_resolution":"1220*2482","platform":"Linux armv8l","os":3,"id":1875},{"name":"Xiaomi 22081212UG","resolution":"360x592","ua_model":"22081212UG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1876},{"name":"Xiaomi 2210129SG","resolution":"392x787","ua_model":"2210129SG","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1877},{"name":"Xiaomi 2306EPN60G","resolution":"406x827","ua_model":"2306EPN60G","ua_resolution":"1220*2482","platform":"Linux armv8l","os":3,"id":1878},{"name":"Xiaomi 23078PND5G","resolution":"406x822","ua_model":"23078PND5G","ua_resolution":"1220*2466","platform":"Linux armv8l","os":3,"id":1879},{"name":"Xiaomi 9","resolution":"393x851","ua_model":"MI 9","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":1880},{"name":"Xiaomi coral","resolution":"360x592","ua_model":"coral","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1881},{"name":"Xiaomi M2007J17G","resolution":"360x592","ua_model":"M2007J17G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1882},{"name":"Xiaomi M2007J17I","resolution":"399x797","ua_model":"M2007J17I","ua_resolution":"1080*2152","platform":"Linux armv8l","os":3,"id":1883},{"name":"Xiaomi M2007J3SG","resolution":"360x592","ua_model":"M2007J3SG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1884},{"name":"Xiaomi M2007J3SP","resolution":"392x792","ua_model":"M2007J3SP","ua_resolution":"1080*2180","platform":"Linux armv8l","os":3,"id":1885},{"name":"Xiaomi M2007J3SY","resolution":"360x592","ua_model":"M2007J3SY","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1886},{"name":"Xiaomi M2011K2G","resolution":"360x592","ua_model":"M2011K2G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1887},{"name":"Xiaomi M2012K11G","resolution":"392x796","ua_model":"M2012K11G","ua_resolution":"1080*2190","platform":"Linux armv8l","os":3,"id":1888},{"name":"Xiaomi M2101K9AG","resolution":"360x592","ua_model":"M2101K9AG","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1889},{"name":"Xiaomi M2101K9AI","resolution":"392x818","ua_model":"M2101K9AI","ua_resolution":"1080*2252","platform":"Linux armv8l","os":3,"id":1890},{"name":"Xiaomi M2101K9G","resolution":"360x592","ua_model":"M2101K9G","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1891},{"name":"Xiaomi M2101K9R","resolution":"392x787","ua_model":"M2101K9R","ua_resolution":"1080*2166","platform":"Linux armv8l","os":3,"id":1892},{"name":"Xiaomi M2102K1G","resolution":"411x859","ua_model":"M2102K1G","ua_resolution":"1440*3007","platform":"Linux armv8l","os":3,"id":1893},{"name":"Xiaomi Mi 10 Pro","resolution":"360x726","ua_model":"Mi 10 Pro","ua_resolution":"1080*2179","platform":"Linux armv8l","os":3,"id":1894},{"name":"Xiaomi MI 5","resolution":"360x592","ua_model":"MI 5","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1895},{"name":"Xiaomi MI 6","resolution":"360x640","ua_model":"MI 6","ua_resolution":"1080*1920","platform":"Linux armv8l","os":3,"id":1896},{"name":"Xiaomi MI 8","resolution":"360x592","ua_model":"MI 8","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1897},{"name":"Xiaomi MI 8 Lite","resolution":"360x592","ua_model":"MI 8 Lite","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1898},{"name":"Xiaomi Mi 9 Lite","resolution":"360x592","ua_model":"Mi 9 Lite","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1899},{"name":"Xiaomi Mi 9T","resolution":"360x592","ua_model":"Mi 9T","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1900},{"name":"Xiaomi Mi 9T Pro","resolution":"360x592","ua_model":"Mi 9T Pro","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1901},{"name":"Xiaomi Mi A1","resolution":"360x592","ua_model":"Mi A1","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1902},{"name":"Xiaomi Mi A2","resolution":"320x592","ua_model":"Mi A2","ua_resolution":"1080*1998","platform":"Linux armv8l","os":3,"id":1903},{"name":"Xiaomi Mi A2 Lite","resolution":"320x600","ua_model":"Mi A2 Lite","ua_resolution":"1080*2025","platform":"Linux armv8l","os":3,"id":1904},{"name":"Xiaomi Mi A3","resolution":"320x621","ua_model":"Mi A3","ua_resolution":"720*1399","platform":"Linux armv8l","os":3,"id":1905},{"name":"Xiaomi MI CC 9e","resolution":"360x705","ua_model":"MI CC 9e","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1906},{"name":"Xiaomi MI MAX 3","resolution":"392x738","ua_model":"MI MAX 3","ua_resolution":"1080*2030","platform":"Linux armv8l","os":3,"id":1907},{"name":"Xiaomi Mi MIX 2","resolution":"392x738","ua_model":"Mi MIX 2","ua_resolution":"1080*2030","platform":"Linux armv8l","os":3,"id":1908},{"name":"Xiaomi Mi MIX 2S","resolution":"392x738","ua_model":"Mi MIX 2S","ua_resolution":"1080*2030","platform":"Linux armv8l","os":3,"id":1909},{"name":"Xiaomi Mi Note 10","resolution":"374x742","ua_model":"Mi Note 10","ua_resolution":"1080*2138","platform":"Linux armv8l","os":3,"id":1910},{"name":"Xiaomi Mi Note 10 Lite","resolution":"360x592","ua_model":"Mi Note 10 Lite","ua_resolution":"1080*1776","platform":"Linux armv8l","os":3,"id":1911},{"name":"Xiaomi POCO F1","resolution":"392x737","ua_model":"POCO F1","ua_resolution":"1080*2027","platform":"Linux armv8l","os":3,"id":1912},{"name":"Xiaomi POCOPHONE F1","resolution":"392x737","ua_model":"POCOPHONE F1","ua_resolution":"1080*2027","platform":"Linux armv8l","os":3,"id":1913},{"name":"Xiaomi redroid12_arm64","resolution":"360x705","ua_model":"redroid12_arm64","ua_resolution":"720*1411","platform":"Linux armv8l","os":3,"id":1914},{"name":"ZUUM AKUS Z1","resolution":"320x592","ua_model":"AKUS Z1","ua_resolution":"480*888","platform":"Linux armv8l","os":3,"id":1915},{"name":"ZUUM MAGNO C1","resolution":"320x569","ua_model":"MAGNO C1","ua_resolution":"480*854","platform":"Linux armv8l","os":3,"id":1916},{"name":"Samsung Galaxy S25 Edge","resolution":"460x1008","ua_model":"SM-S937B","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":1917},{"name":"Samsung Galaxy S25 Ultra","resolution":"480x1040","ua_model":"SM-S938B","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":1918},{"name":"Samsung Galaxy S25+","resolution":"460x1000","ua_model":"SM-S936B","ua_resolution":"1440*3088","platform":"Linux armv8l","os":3,"id":1919},{"name":"Samsung Galaxy S25","resolution":"420x912","ua_model":"SM-S931B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1920},{"name":"Samsung Galaxy Z Fold7","resolution":"460x1008","ua_model":"SM-F966B","ua_resolution":"1380*3024","platform":"Linux armv8l","os":3,"id":1921},{"name":"Samsung Galaxy Z Flip7","resolution":"420x912","ua_model":"SM-F766B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1922},{"name":"Samsung Galaxy A57","resolution":"420x912","ua_model":"SM-A576B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1923},{"name":"Samsung Galaxy A37","resolution":"410x874","ua_model":"SM-A376B","ua_resolution":"1236*2652","platform":"Linux armv8l","os":3,"id":1924},{"name":"Samsung Galaxy A17","resolution":"400x854","ua_model":"SM-A176B","ua_resolution":"1200*2562","platform":"Linux armv8l","os":3,"id":1925},{"name":"Samsung Galaxy S24 Ultra","resolution":"480x1040","ua_model":"SM-S928B","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":1926},{"name":"Samsung Galaxy S24+","resolution":"460x1000","ua_model":"SM-S926B","ua_resolution":"1440*3088","platform":"Linux armv8l","os":3,"id":1927},{"name":"Samsung Galaxy S24","resolution":"420x912","ua_model":"SM-S921B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1928},{"name":"Samsung Galaxy Z Fold6","resolution":"460x1008","ua_model":"SM-F956B","ua_resolution":"1380*3024","platform":"Linux armv8l","os":3,"id":1929},{"name":"Samsung Galaxy Z Flip6","resolution":"420x912","ua_model":"SM-F746B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1930},{"name":"Samsung Galaxy A56","resolution":"420x912","ua_model":"SM-A566B","ua_resolution":"1260*2748","platform":"Linux armv8l","os":3,"id":1931},{"name":"Samsung Galaxy A36","resolution":"410x874","ua_model":"SM-A366B","ua_resolution":"1236*2652","platform":"Linux armv8l","os":3,"id":1932},{"name":"Samsung Galaxy A16","resolution":"400x854","ua_model":"SM-A166B","ua_resolution":"1200*2562","platform":"Linux armv8l","os":3,"id":1933},{"name":"Xiaomi 17","resolution":"444x966","ua_model":"25113PN0EC","ua_resolution":"1220*2656","platform":"Linux armv8l","os":3,"id":1934},{"name":"Xiaomi 17 Pro","resolution":"444x966","ua_model":"25098PN5AC","ua_resolution":"1220*2656","platform":"Linux armv8l","os":3,"id":1935},{"name":"Xiaomi 17 Pro Max","resolution":"436x948","ua_model":"2509FPN0BC","ua_resolution":"1200*2608","platform":"Linux armv8l","os":3,"id":1936},{"name":"Xiaomi MIX Fold 1","resolution":"393x916","ua_model":"M2011J18C","ua_resolution":"1080*2520","platform":"Linux armv8l","os":3,"id":1937},{"name":"Xiaomi MIX Flip 2","resolution":"408x971","ua_model":"2505APX7BC","ua_resolution":"1224*2912","platform":"Linux armv8l","os":3,"id":1938},{"name":"Xiaomi 15 Pro","resolution":"480x1067","ua_model":"2410DPN6CC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1939},{"name":"Xiaomi 15","resolution":"436x971","ua_model":"24129PN74C","ua_resolution":"1200*2670","platform":"Linux armv8l","os":3,"id":1940},{"name":"Xiaomi 14 Ultra","resolution":"480x1067","ua_model":"24031PN0DC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1941},{"name":"Xiaomi 14 Pro","resolution":"480x1067","ua_model":"23116PN5BC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1942},{"name":"Xiaomi 14","resolution":"436x971","ua_model":"23127PN0CC","ua_resolution":"1200*2670","platform":"Linux armv8l","os":3,"id":1943},{"name":"Redmi K90 Pro Max","resolution":"436x948","ua_model":"25102RKBEC","ua_resolution":"1200*2608","platform":"Linux armv8l","os":3,"id":1944},{"name":"Redmi K90","resolution":"420x913","ua_model":"2510DRK44C","ua_resolution":"1156*2510","platform":"Linux armv8l","os":3,"id":1945},{"name":"Redmi Note 15 Pro+","resolution":"444x986","ua_model":"2510ERA8BC","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1946},{"name":"Redmi Note 15 Pro","resolution":"444x986","ua_model":"25080RABDC","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1947},{"name":"Redmi K80 Pro","resolution":"480x1067","ua_model":"24122RKC7C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1948},{"name":"Redmi K80","resolution":"480x1067","ua_model":"24117RK2CC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1949},{"name":"Redmi Note 14 Pro+","resolution":"444x986","ua_model":"24115RA8EC","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1950},{"name":"Redmi Note 14 Pro","resolution":"444x986","ua_model":"24090RA29C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1951},{"name":"OPPO Find X9 Pro","resolution":"460x1011","ua_model":"PLG110","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1952},{"name":"OPPO Find X9","resolution":"457x1004","ua_model":"PLJ110","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":1953},{"name":"OPPO Reno13 Pro","resolution":"457x1004","ua_model":"PKK110","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":1954},{"name":"OPPO Reno13","resolution":"457x1004","ua_model":"PKM110","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":1955},{"name":"OPPO Find X8 Ultra","resolution":"480x1056","ua_model":"PKJ110","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1956},{"name":"OPPO Find X8 Pro","resolution":"480x1056","ua_model":"PKC110","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1957},{"name":"OPPO Find X8","resolution":"457x1004","ua_model":"PKB110","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":1958},{"name":"vivo X300 Pro","resolution":"420x933","ua_model":"V2502A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1959},{"name":"vivo X300","resolution":"442x960","ua_model":"V2509A","ua_resolution":"1216*2640","platform":"Linux armv8l","os":3,"id":1960},{"name":"vivo S20 Pro","resolution":"420x933","ua_model":"V2430A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1961},{"name":"vivo S20","resolution":"420x933","ua_model":"V2429A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1962},{"name":"vivo X200 Pro","resolution":"420x933","ua_model":"V2405A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1963},{"name":"vivo X200","resolution":"420x933","ua_model":"V2415A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1964},{"name":"OnePlus 13T","resolution":"442x960","ua_model":"PKX110","ua_resolution":"1216*2640","platform":"Linux armv8l","os":3,"id":1965},{"name":"OnePlus Ace 5 Pro","resolution":"460x1011","ua_model":"PKR110","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1966},{"name":"OnePlus Nord 5","resolution":"463x1008","ua_model":"CPH2707","ua_resolution":"1272*2772","platform":"Linux armv8l","os":3,"id":1967},{"name":"OnePlus 13","resolution":"480x1056","ua_model":"PJZ110","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1968},{"name":"OnePlus 12","resolution":"480x1056","ua_model":"PJD110","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1969},{"name":"realme GT 7 Pro","resolution":"460x1011","ua_model":"RMX5011","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1970},{"name":"realme GT 6","resolution":"460x1011","ua_model":"RMX3851","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1971},{"name":"realme GT 6T","resolution":"460x1011","ua_model":"RMX3853","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1972},{"name":"realme GT 5 Pro","resolution":"460x1011","ua_model":"RMX3888","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":1973},{"name":"realme GT 5","resolution":"451x1008","ua_model":"RMX3820","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":1974},{"name":"POCO F7 Pro","resolution":"480x1067","ua_model":"24117RK2CG","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1975},{"name":"POCO F7","resolution":"465x1008","ua_model":"25053PC47G","ua_resolution":"1280*2772","platform":"Linux armv8l","os":3,"id":1976},{"name":"POCO X7 Pro","resolution":"444x986","ua_model":"2412DPC0AG","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1977},{"name":"POCO X7","resolution":"444x986","ua_model":"24095PCADG","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":1978},{"name":"iQOO 15","resolution":"480x1056","ua_model":"V2505A","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1979},{"name":"iQOO 15 Ultra","resolution":"480x1056","ua_model":"V2546A","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1980},{"name":"iQOO Neo10 Pro","resolution":"420x933","ua_model":"V2426A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":1981},{"name":"iQOO 13","resolution":"480x1056","ua_model":"V2408A","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":1982},{"name":"iQOO 12","resolution":"480x1067","ua_model":"V2307A","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1983},{"name":"Google Pixel 10 Pro","resolution":"488x1088","ua_model":"GC848","ua_resolution":"1280*2856","platform":"Linux armv8l","os":3,"id":1984},{"name":"Google Pixel 10","resolution":"411x923","ua_model":"GC548","ua_resolution":"1080*2424","platform":"Linux armv8l","os":3,"id":1985},{"name":"Google Pixel 10a","resolution":"411x923","ua_model":"GA448","ua_resolution":"1080*2424","platform":"Linux armv8l","os":3,"id":1986},{"name":"Google Pixel 9 Pro","resolution":"488x1088","ua_model":"GC6VR","ua_resolution":"1280*2856","platform":"Linux armv8l","os":3,"id":1987},{"name":"Google Pixel 9","resolution":"411x923","ua_model":"GC448","ua_resolution":"1080*2424","platform":"Linux armv8l","os":3,"id":1988},{"name":"Xiaomi 11","resolution":"480x1067","ua_model":"M2011K2C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1989},{"name":"Xiaomi 11 Pro","resolution":"480x1067","ua_model":"M2102K1AC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1990},{"name":"Xiaomi 11 Ultra","resolution":"480x1067","ua_model":"M2102K1C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1991},{"name":"Xiaomi 12","resolution":"393x873","ua_model":"2201123C","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1992},{"name":"Xiaomi 12 Pro","resolution":"480x1067","ua_model":"2201122C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1993},{"name":"Xiaomi 12X","resolution":"393x873","ua_model":"2112123AC","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1994},{"name":"Xiaomi 12S","resolution":"393x873","ua_model":"2206123SC","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1995},{"name":"Xiaomi 12S Pro","resolution":"480x1067","ua_model":"2206122SC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1996},{"name":"Xiaomi 12S Ultra","resolution":"480x1067","ua_model":"2203121C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1997},{"name":"Xiaomi 13","resolution":"393x873","ua_model":"2211133C","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":1998},{"name":"Xiaomi 13 Pro","resolution":"480x1067","ua_model":"2210132C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":1999},{"name":"Xiaomi 13 Ultra","resolution":"480x1067","ua_model":"2304FPN6DC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2000},{"name":"Xiaomi 14 Civi","resolution":"412x917","ua_model":"24053PY09I","ua_resolution":"1236*2750","platform":"Linux armv8l","os":3,"id":2001},{"name":"Xiaomi 15 Ultra","resolution":"480x1067","ua_model":"25019PNF3C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2002},{"name":"Xiaomi MIX 4","resolution":"393x873","ua_model":"2106118C","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2003},{"name":"Xiaomi MIX Fold 2","resolution":"393x916","ua_model":"22061218C","ua_resolution":"1080*2520","platform":"Linux armv8l","os":3,"id":2004},{"name":"Xiaomi MIX Fold 3","resolution":"393x916","ua_model":"2308CPXD0C","ua_resolution":"1080*2520","platform":"Linux armv8l","os":3,"id":2005},{"name":"Xiaomi MIX Fold 4","resolution":"393x916","ua_model":"24072PX77C","ua_resolution":"1080*2520","platform":"Linux armv8l","os":3,"id":2006},{"name":"Xiaomi MIX Flip","resolution":"408x971","ua_model":"2405CPX3DC","ua_resolution":"1224*2912","platform":"Linux armv8l","os":3,"id":2007},{"name":"Redmi K40","resolution":"393x873","ua_model":"M2012K11AC","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2008},{"name":"Redmi K40 Pro","resolution":"393x873","ua_model":"M2012K11C","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2009},{"name":"Redmi K40S","resolution":"393x873","ua_model":"22021211RC","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2010},{"name":"Redmi K50","resolution":"480x1067","ua_model":"22041211AC","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2011},{"name":"Redmi K50 Pro","resolution":"480x1067","ua_model":"22011211C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2012},{"name":"Redmi K50 至尊版","resolution":"444x986","ua_model":"22081212C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2013},{"name":"Redmi K60","resolution":"480x1067","ua_model":"23013RK75C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2014},{"name":"Redmi K60 Pro","resolution":"480x1067","ua_model":"22127RK46C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2015},{"name":"Redmi K60E","resolution":"444x986","ua_model":"22122RK93C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2016},{"name":"Redmi K60 至尊版","resolution":"444x986","ua_model":"23078RKD5C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2017},{"name":"Redmi K70","resolution":"444x986","ua_model":"23113RKC6C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2018},{"name":"Redmi K70 Pro","resolution":"480x1067","ua_model":"23117RK66C","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2019},{"name":"Redmi K70E","resolution":"444x986","ua_model":"2311DRK48C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2020},{"name":"Redmi K70 至尊版","resolution":"444x986","ua_model":"2407FRK8EC","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2021},{"name":"Redmi K80 至尊版","resolution":"465x1008","ua_model":"25060RK16C","ua_resolution":"1280*2772","platform":"Linux armv8l","os":3,"id":2022},{"name":"Redmi Note 13 Pro","resolution":"444x986","ua_model":"2312DRA50C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2023},{"name":"Redmi Note 14 5G","resolution":"444x986","ua_model":"24094RAD4C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2024},{"name":"Redmi Note 15","resolution":"444x986","ua_model":"25098RA98C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2025},{"name":"Redmi Turbo 3","resolution":"444x986","ua_model":"24069RA21C","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2026},{"name":"Redmi Turbo 4","resolution":"444x986","ua_model":"24129RT7CC","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2027},{"name":"Redmi Turbo 4 Pro","resolution":"465x1008","ua_model":"25053RT47C","ua_resolution":"1280*2772","platform":"Linux armv8l","os":3,"id":2028},{"name":"POCO F5","resolution":"393x873","ua_model":"23049PCD8G","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2029},{"name":"POCO F5 Pro","resolution":"480x1067","ua_model":"23013PC75G","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2030},{"name":"POCO F6","resolution":"444x986","ua_model":"24069PC21G","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2031},{"name":"POCO F6 Pro","resolution":"480x1067","ua_model":"23113RKC6G","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2032},{"name":"POCO F8 Pro","resolution":"420x913","ua_model":"2510DPC44G","ua_resolution":"1156*2510","platform":"Linux armv8l","os":3,"id":2033},{"name":"POCO F8 Ultra","resolution":"436x948","ua_model":"25102PCBEG","ua_resolution":"1200*2608","platform":"Linux armv8l","os":3,"id":2034},{"name":"POCO X6 5G","resolution":"444x986","ua_model":"23122PCD1G","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2035},{"name":"POCO X6 Pro 5G","resolution":"444x986","ua_model":"2311DRK48G","ua_resolution":"1220*2712","platform":"Linux armv8l","os":3,"id":2036},{"name":"vivo X80","resolution":"393x873","ua_model":"V2183A","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2037},{"name":"vivo X80 Pro","resolution":"480x1067","ua_model":"V2185A","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2038},{"name":"vivo X90","resolution":"420x933","ua_model":"V2241A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2039},{"name":"vivo X90 Pro","resolution":"420x933","ua_model":"V2242A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2040},{"name":"vivo X90 Pro+","resolution":"480x1067","ua_model":"V2227A","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2041},{"name":"vivo X100","resolution":"420x933","ua_model":"V2309A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2042},{"name":"vivo X100 Pro","resolution":"420x933","ua_model":"V2324A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2043},{"name":"vivo X100 Ultra","resolution":"480x1067","ua_model":"V2366GA","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2044},{"name":"vivo X200 Pro mini","resolution":"442x960","ua_model":"V2419A","ua_resolution":"1216*2640","platform":"Linux armv8l","os":3,"id":2045},{"name":"vivo X200 Ultra","resolution":"480x1056","ua_model":"V2454A","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":2046},{"name":"vivo S18","resolution":"420x933","ua_model":"V2323A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2047},{"name":"vivo S19","resolution":"420x933","ua_model":"V2364A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2048},{"name":"vivo X Fold3","resolution":"391x916","ua_model":"V2303A","ua_resolution":"1172*2748","platform":"Linux armv8l","os":3,"id":2049},{"name":"vivo X Fold5","resolution":"391x916","ua_model":"V2436A","ua_resolution":"1172*2748","platform":"Linux armv8l","os":3,"id":2050},{"name":"iQOO 10","resolution":"393x873","ua_model":"V2217A","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2051},{"name":"iQOO 11","resolution":"480x1067","ua_model":"V2243A","ua_resolution":"1440*3200","platform":"Linux armv8l","os":3,"id":2052},{"name":"iQOO Neo8","resolution":"420x933","ua_model":"V2301A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2053},{"name":"iQOO Neo9","resolution":"420x933","ua_model":"V2338A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2054},{"name":"iQOO Neo10","resolution":"420x933","ua_model":"V2425A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2055},{"name":"iQOO Neo11","resolution":"420x933","ua_model":"V2520A","ua_resolution":"1260*2800","platform":"Linux armv8l","os":3,"id":2056},{"name":"OPPO Find X3","resolution":"480x1072","ua_model":"PEDM00","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2057},{"name":"OPPO Find X3 Pro","resolution":"480x1072","ua_model":"PEEM00","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2058},{"name":"OPPO Find X5","resolution":"393x873","ua_model":"PFFM10","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2059},{"name":"OPPO Find X5 Pro","resolution":"480x1072","ua_model":"PFEM10","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2060},{"name":"OPPO Find X6","resolution":"451x1008","ua_model":"PGFM10","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":2061},{"name":"OPPO Find X6 Pro","resolution":"480x1056","ua_model":"PGEM10","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":2062},{"name":"OPPO Find X7","resolution":"460x1011","ua_model":"PHZ110","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":2063},{"name":"OPPO Find X7 Ultra","resolution":"480x1056","ua_model":"PHY110","ua_resolution":"1440*3168","platform":"Linux armv8l","os":3,"id":2064},{"name":"OPPO Find X8s","resolution":"442x960","ua_model":"PKT110","ua_resolution":"1216*2640","platform":"Linux armv8l","os":3,"id":2065},{"name":"OPPO Find N3","resolution":"319x709","ua_model":"PHN110","ua_resolution":"1116*2480","platform":"Linux armv8l","os":3,"id":2066},{"name":"OPPO Find N5","resolution":"326x747","ua_model":"PKH110","ua_resolution":"1140*2616","platform":"Linux armv8l","os":3,"id":2067},{"name":"OPPO Reno10","resolution":"393x877","ua_model":"PHW110","ua_resolution":"1080*2412","platform":"Linux armv8l","os":3,"id":2068},{"name":"OPPO Reno11","resolution":"393x877","ua_model":"PJH110","ua_resolution":"1080*2412","platform":"Linux armv8l","os":3,"id":2069},{"name":"OPPO Reno12","resolution":"393x877","ua_model":"PJV110","ua_resolution":"1080*2412","platform":"Linux armv8l","os":3,"id":2070},{"name":"OPPO Reno14","resolution":"457x1004","ua_model":"PLA110","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":2071},{"name":"OnePlus 10 Pro","resolution":"480x1072","ua_model":"NE2210","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2072},{"name":"OnePlus 11","resolution":"480x1072","ua_model":"PHB110","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2073},{"name":"OnePlus 15","resolution":"463x1008","ua_model":"PLK110","ua_resolution":"1272*2772","platform":"Linux armv8l","os":3,"id":2074},{"name":"OnePlus Ace 2","resolution":"451x1008","ua_model":"PHK110","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":2075},{"name":"OnePlus Ace 3","resolution":"451x1008","ua_model":"PJE110","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":2076},{"name":"OnePlus Ace 3 Pro","resolution":"460x1011","ua_model":"PJX110","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":2077},{"name":"OnePlus Ace 5","resolution":"460x1011","ua_model":"PKG110","ua_resolution":"1264*2780","platform":"Linux armv8l","os":3,"id":2078},{"name":"OnePlus Nord 4","resolution":"451x1008","ua_model":"CPH2661","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":2079},{"name":"realme GT 2 Pro","resolution":"480x1072","ua_model":"RMX3301","ua_resolution":"1440*3216","platform":"Linux armv8l","os":3,"id":2080},{"name":"realme GT 3","resolution":"451x1008","ua_model":"RMX3709","ua_resolution":"1240*2772","platform":"Linux armv8l","os":3,"id":2081},{"name":"Honor Magic4 Pro","resolution":"375x814","ua_model":"LGE-AN10","ua_resolution":"1312*2848","platform":"Linux armv8l","os":3,"id":2082},{"name":"Honor Magic5 Pro","resolution":"375x814","ua_model":"PGT-AN10","ua_resolution":"1312*2848","platform":"Linux armv8l","os":3,"id":2083},{"name":"Honor Magic6 Pro","resolution":"366x800","ua_model":"BVL-AN16","ua_resolution":"1280*2800","platform":"Linux armv8l","os":3,"id":2084},{"name":"Honor Magic7 Pro","resolution":"366x800","ua_model":"PTP-AN10","ua_resolution":"1280*2800","platform":"Linux armv8l","os":3,"id":2085},{"name":"Honor Magic8","resolution":"359x789","ua_model":"BKQ-AN00","ua_resolution":"1256*2760","platform":"Linux armv8l","os":3,"id":2086},{"name":"Honor Magic8 Pro","resolution":"359x802","ua_model":"BKQ-AN10","ua_resolution":"1256*2808","platform":"Linux armv8l","os":3,"id":2087},{"name":"Honor Magic V3","resolution":"304x679","ua_model":"FCP-AN10","ua_resolution":"1064*2376","platform":"Linux armv8l","os":3,"id":2088},{"name":"Honor 100","resolution":"350x771","ua_model":"MAA-AN00","ua_resolution":"1224*2700","platform":"Linux armv8l","os":3,"id":2089},{"name":"Honor 200 Pro","resolution":"350x771","ua_model":"ELP-AN00","ua_resolution":"1224*2700","platform":"Linux armv8l","os":3,"id":2090},{"name":"Honor 300 Ultra","resolution":"350x771","ua_model":"AMP-AN10","ua_resolution":"1224*2700","platform":"Linux armv8l","os":3,"id":2091},{"name":"Samsung Galaxy S23","resolution":"360x780","ua_model":"SM-S911B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2100},{"name":"Samsung Galaxy S23+","resolution":"360x780","ua_model":"SM-S916B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2101},{"name":"Samsung Galaxy S23 Ultra","resolution":"384x824","ua_model":"SM-S918B","ua_resolution":"1440*3088","platform":"Linux armv8l","os":3,"id":2102},{"name":"Samsung Galaxy S26","resolution":"360x780","ua_model":"SM-S942B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2103},{"name":"Samsung Galaxy S26+","resolution":"411x891","ua_model":"SM-S947B","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":2104},{"name":"Samsung Galaxy S26 Ultra","resolution":"411x891","ua_model":"SM-S948B","ua_resolution":"1440*3120","platform":"Linux armv8l","os":3,"id":2105},{"name":"Samsung Galaxy Z Fold5","resolution":"604x725","ua_model":"SM-F946B","ua_resolution":"1812*2176","platform":"Linux armv8l","os":3,"id":2106},{"name":"Samsung Galaxy Z Flip5","resolution":"360x880","ua_model":"SM-F731B","ua_resolution":"1080*2640","platform":"Linux armv8l","os":3,"id":2107},{"name":"Samsung Galaxy A54","resolution":"360x780","ua_model":"SM-A546B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2108},{"name":"Samsung Galaxy A55","resolution":"360x780","ua_model":"SM-A556B","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2109},{"name":"Google Pixel 8","resolution":"411x914","ua_model":"GKWS6","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2110},{"name":"Google Pixel 8 Pro","resolution":"384x855","ua_model":"GC3VE","ua_resolution":"1344*2992","platform":"Linux armv8l","os":3,"id":2111},{"name":"Google Pixel 8a","resolution":"411x914","ua_model":"G6GPR","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2112},{"name":"Google Pixel 9a","resolution":"411x923","ua_model":"GTF7P","ua_resolution":"1080*2424","platform":"Linux armv8l","os":3,"id":2113},{"name":"Asus ROG Phone 7","resolution":"360x816","ua_model":"ASUS_AI2205_C","ua_resolution":"1080*2448","platform":"Linux armv8l","os":3,"id":2114},{"name":"Asus ROG Phone 8 Pro","resolution":"360x800","ua_model":"ASUS_AI2401_D","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2115},{"name":"Asus ROG Phone 9","resolution":"360x800","ua_model":"ASUSAI2501A","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2116},{"name":"Asus Zenfone 10","resolution":"360x800","ua_model":"ASUS_AI2302","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2117},{"name":"nubia Z60 Ultra","resolution":"319x709","ua_model":"NX721J","ua_resolution":"1116*2480","platform":"Linux armv8l","os":3,"id":2118},{"name":"nubia Z70 Ultra","resolution":"347x768","ua_model":"NX733J","ua_resolution":"1216*2688","platform":"Linux armv8l","os":3,"id":2119},{"name":"RedMagic 9 Pro","resolution":"319x709","ua_model":"NX769J","ua_resolution":"1116*2480","platform":"Linux armv8l","os":3,"id":2120},{"name":"RedMagic 10 Pro","resolution":"347x768","ua_model":"NX789J","ua_resolution":"1216*2688","platform":"Linux armv8l","os":3,"id":2121},{"name":"Meizu 20","resolution":"360x800","ua_model":"M381Q","ua_resolution":"1080*2400","platform":"Linux armv8l","os":3,"id":2122},{"name":"Meizu 21","resolution":"360x780","ua_model":"M461Q","ua_resolution":"1080*2340","platform":"Linux armv8l","os":3,"id":2123}]');
const gpuDatas = gpuData;
const cipherTls = [
  { label: "TLS_AES_128_GCM_SHA256", value: "0x1301" },
  { label: "TLS_AES_256_GCM_SHA384", value: "0x1302" },
  { label: "TLS_AES_128_CCM_8_SHA256", value: "0x1305" },
  { label: "TLS_AES_128_CCM_SHA256", value: "0x1304" },
  { label: "TLS_RSA_WITH_AES_128_CBC_SHA", value: "0x002f" },
  { label: "TLS_DHE_RSA_WITH_AES_128_CBC_SHA", value: "0x0033" },
  { label: "TLS_RSA_WITH_AES_256_CBC_SHA", value: "0x0035" },
  { label: "TLS_DHE_RSA_WITH_AES_256_CBC_SHA", value: "0x0039" },
  { label: "TLS_RSA_WITH_AES_128_CBC_SHA256", value: "0x003C" },
  { label: "TLS_RSA_WITH_AES_256_CBC_SHA256", value: "0x003D" },
  { label: "TLS_DHE_RSA_WITH_AES_128_CBC_SHA256", value: "0x0067" },
  { label: "TLS_DHE_RSA_WITH_AES_256_CBC_SHA256", value: "0x006B" },
  { label: "TLS_RSA_WITH_AES_128_GCM_SHA256", value: "0x009C" },
  { label: "TLS_RSA_WITH_AES_256_GCM_SHA384", value: "0x009D" },
  { label: "TLS_DHE_RSA_WITH_AES_128_GCM_SHA256", value: "0x009E" },
  { label: "TLS_DHE_RSA_WITH_AES_256_GCM_SHA384", value: "0x009F" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA", value: "0xc009" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA", value: "0xc00a" },
  { label: "TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA", value: "0xc013" },
  { label: "TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA", value: "0xc014" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256", value: "0xC023" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384", value: "0xC024" },
  { label: "TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256", value: "0xC027" },
  { label: "TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384", value: "0xC028" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256", value: "0xC02B" },
  { label: "TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384", value: "0xC02C" },
  { label: "TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256", value: "0xC02F" },
  { label: "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384", value: "0xC030" },
  { label: "TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256", value: "0xCCA8" },
  { label: "TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256", value: "0xCCA9" }
];
const glDeviceCandidates = gpuDatas.map(
  (gpu) => new GPUFp(gpu.glVendor, gpu.glRender, gpu.gpuVendor, gpu.gpuArch)
);
const deviceAndroid_iOS_v2 = deviceAndroid_iOS_v2Data;
const IOS_CREATE_GPU_DEVICE = {
  glVendor: "Apple Inc.",
  glRender: "Apple GPU",
  gpuVendor: "Apple",
  gpuArch: "turing"
};
const WINDOWS_DEVICE_PREFIXES = ["DESKTOP", "LAPTOP", "WORKSTATION", "PC"];
const MACOS_DEVICE_PREFIXES = ["MacBook-Pro", "MacBook-Air", "iMac", "Mac-mini", "Mac-Studio"];
const LINUX_DEVICE_PREFIXES = ["ubuntu", "debian", "fedora", "archlinux", "linux"];
const createRandomSeed = () => Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
const randomFrom = (items, rand) => {
  return items[Math.floor(rand() * items.length)];
};
const randomToken = (rand, length, chars) => {
  let token = "";
  for (let i = 0; i < length; i++) {
    token += chars[Math.floor(rand() * chars.length)];
  }
  return token;
};
const seedRandom = (seed) => {
  let x = Math.sin(seed) * 1e4;
  return () => {
    x = Math.sin(x) * 1e4;
    return x - Math.floor(x);
  };
};
const randint = (rand, a, b) => {
  return Math.floor(rand() * (b - a + 1)) + a;
};
const uniqSorted = (ns) => [...new Set(ns)].sort((a, b) => a - b);
const randomFonts = (customSeed, os) => {
  const pool = filterFontsForOS(fonts, os);
  const randomFontsList = [];
  const seed = customSeed ?? Math.floor(Math.random() * 1e4);
  const rand = seedRandom(seed);
  for (let i = seed % 23; i < 50; i++) {
    const rd = randint(rand, 0, pool.length - 1);
    randomFontsList.push(pool[rd]);
  }
  return randomFontsList.join(",");
};
const generateDesktopDeviceName = (seed) => {
  const rand = seedRandom(createRandomSeed());
  const prefix = randomFrom(WINDOWS_DEVICE_PREFIXES, rand);
  return `${prefix}-${randomToken(rand, 7, "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789")}`;
};
const generateRandomDeviceNameForOS = (os, mobileDevice, seed) => {
  if (mobileDevice?.name) return mobileDevice.name;
  if (os === "Android" || os === "iOS") {
    return getRandomMobileDeviceForOS(os)?.name ?? generateDesktopDeviceName();
  }
  const rand = seedRandom(createRandomSeed());
  switch (os) {
    case "macOS":
      return `${randomFrom(MACOS_DEVICE_PREFIXES, rand)}-${randomToken(
        rand,
        4,
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
      )}`;
    case "Linux":
      return `${randomFrom(LINUX_DEVICE_PREFIXES, rand)}-${randomToken(
        rand,
        6,
        "abcdefghijklmnopqrstuvwxyz0123456789"
      )}`;
    case "Windows":
    default:
      return generateDesktopDeviceName();
  }
};
const generateRandomMacAddress = () => {
  const hexDigits = "0123456789ABCDEF";
  const octets = [];
  const firstByte = ["02", "06", "0A", "0E"][Math.floor(Math.random() * 4)];
  octets.push(firstByte);
  for (let i = 0; i < 5; i++) {
    const octet = hexDigits[Math.floor(Math.random() * 16)] + hexDigits[Math.floor(Math.random() * 16)];
    octets.push(octet);
  }
  return octets.join(":");
};
const getRandomDeviceByOS = (os, deviceName) => {
  if (os === "iOS") return IOS_CREATE_GPU_DEVICE;
  return getGpuForDevice(os, deviceName);
};
const getCreateDeviceByOS = (os, deviceName) => {
  if (os === "iOS") return IOS_CREATE_GPU_DEVICE;
  return getRandomDeviceByOS(os, deviceName);
};
const getReasonableHardwareProfile = (os, customSeed, deviceName) => {
  const rand = Math.random;
  return getHardwareProfileForDevice(os, deviceName, rand);
};
const getCpuOptionsForOS = (os) => uniqSorted(getHardwareProfilesForOS(os).map((p) => p.cpu));
const getRamOptionsForOS = (os) => uniqSorted(getHardwareProfilesForOS(os).map((p) => p.ram));
const getGPUInfo = (glRender, glVendor) => {
  const exactMatch = glDeviceCandidates.find(
    (device) => device.glVendor === glVendor && device.glRender === glRender
  );
  if (exactMatch) {
    return {
      gpuVendor: exactMatch.gpuVendor,
      gpuArch: exactMatch.gpuArch
    };
  }
  const partialMatch = glDeviceCandidates.find(
    (device) => device.glVendor === glVendor && glRender.includes(device.glRender.split(" Direct3D11")[0])
  );
  if (partialMatch) {
    return {
      gpuVendor: partialMatch.gpuVendor,
      gpuArch: partialMatch.gpuArch
    };
  }
  return null;
};
const generateRandomUserAgent = (kernel, os, platformVersion, mobileDevice) => {
  return generateRandomUA(kernel, os, platformVersion, mobileDevice);
};
const isMobileOS = (os) => {
  return os === "Android" || os === "iOS";
};
const getMobileDevicesForOS = (os, platformVersion) => {
  if (!isMobileOS(os)) return [];
  const osCode = os === "iOS" ? 4 : 3;
  const devices = deviceAndroid_iOS_v2.filter((device) => device.os === osCode);
  return platformVersion ? filterCompatibleMobileDevices(devices, os, platformVersion) : devices;
};
const getRandomMobileDeviceForOS = (os, platformVersion) => {
  const devices = getMobileDevicesForOS(os, platformVersion);
  if (!devices.length) return void 0;
  return devices[Math.floor(Math.random() * devices.length)];
};
const findMobileDeviceByUAModel = (os, model) => {
  const target = (model || "").trim().toLowerCase();
  if (!target || !isMobileOS(os)) return void 0;
  const pool = getMobileDevicesForOS(os);
  return pool.find((device) => (device.ua_model || "").toLowerCase() === target) ?? pool.find((device) => device.name.toLowerCase() === target);
};
const getDesktopResolutionsForOS = (os) => {
  switch ((os || "").toLowerCase()) {
    case "macos":
    case "mac os":
    case "macintosh":
      return macosResolutions;
    case "windows":
      return windowsResolutions;
    case "linux":
      return windowsResolutions;
    default:
      return resolutions;
  }
};
const getResolutionOptionsForOS = (os) => {
  if (!isMobileOS(os)) return getDesktopResolutionsForOS(os);
  return [
    ...new Set(
      getMobileDevicesForOS(os).map((device) => device.resolution).filter(Boolean)
    )
  ];
};
const getRandomResolutionForOS = (os, mobileDevice) => {
  const pool = getDesktopResolutionsForOS(os);
  if (isMobileOS(os)) {
    if (mobileDevice?.resolution) return mobileDevice.resolution;
    return getRandomMobileDeviceForOS(os)?.resolution ?? pool[Math.floor(Math.random() * pool.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
};
const isPresetResolutionForOS = (os, resolution) => {
  if (!resolution) return false;
  return getResolutionOptionsForOS(os).includes(resolution);
};
const buildProxyConfig = (options) => {
  const effectiveProtocol = options.proxyInputType === "api" ? options.apiProxyProtocol || options.proxyType || "direct" : options.proxyType || "direct";
  const host = options.primaryHost || options.fallbackHost || "";
  const port = Number(options.primaryPort ?? options.fallbackPort ?? 0) || 0;
  const username = options.primaryUsername || options.fallbackUsername || "";
  const password = options.primaryPassword || options.fallbackPassword || "";
  const timezone = options.primaryTimezone || options.fallbackTimezone || "";
  const base = {
    protocol: effectiveProtocol,
    host,
    port,
    username,
    password,
    timezone
  };
  if (options.ipChecker) {
    base.ipChecker = options.ipChecker;
  }
  if (options.proxyInputType === "api") {
    base.provider = options.apiProxyProvider || void 0;
    base.fetchStrategy = options.fetchStrategy || void 0;
    base.fetchUrl = options.apiProxyUrl || void 0;
    base.avoidUsedIp = Boolean(options.avoidUsedIp);
  }
  return base;
};
async function fetchAndParseApiProxy(url, apiProtocol) {
  if (!url) return null;
  const res = await window.api.proxyApiTest(url);
  if (!res || res.success === false) return null;
  const text = String(res.data ?? "");
  const firstLine = text.split(/\r?\n/).map((line) => line.trim()).find((line) => line.length > 0) || "";
  if (!firstLine) return null;
  let clean = firstLine;
  clean = clean.replace(/^\s*[^:]+:\/\//, "");
  clean = clean.replace(/^\s*\w+\s+/, "");
  const parts = trimProxyParts(clean);
  let host = "";
  let port = 0;
  let username = "";
  let password = "";
  let preview = "";
  if (parts.length === 2) {
    const [h, p] = parts;
    const portNum = Number(p) || 0;
    if (h && portNum > 0 && portNum <= 65535) {
      host = h;
      port = portNum;
      preview = `${h}:${p}`;
    }
  } else if (parts.length === 4) {
    const port2 = Number(parts[1]) || 0;
    const port4 = Number(parts[3]) || 0;
    let h, p, u, pwd;
    if (port2 > 0 && port2 <= 65535 && port4 === 0) {
      [h, p, u, pwd] = parts;
    } else if (port4 > 0 && port4 <= 65535 && port2 === 0) {
      [u, pwd, h, p] = parts;
    } else {
      return null;
    }
    const portNum = Number(p) || 0;
    if (h && portNum > 0 && portNum <= 65535) {
      host = h;
      port = portNum;
      username = u || "";
      password = pwd || "";
      preview = username || password ? `${h}:${p}:${u}:${pwd}` : `${h}:${p}`;
    }
  }
  if (!preview) return null;
  return { host, port, username, password, preview, protocol: apiProtocol };
}
async function extractApiProxyForSubmit(options) {
  const { form, getCurrentProxyType, onSuccess, showWarning, t } = options;
  const url = form.getFieldValue("apiProxyUrl");
  if (!url) {
    showWarning(t("create.batch.apiUrlEmpty", { defaultValue: "请输入提取链接" }));
    return false;
  }
  try {
    const apiProtocol = form.getFieldValue("apiProxyProtocol");
    const result = await fetchAndParseApiProxy(url, apiProtocol);
    if (!result) {
      showWarning(
        t("create.batch.apiTestFetchFailed", { defaultValue: "提取失败，请检查链接是否正确" })
      );
      return false;
    }
    const updated = {
      proxyType: result.protocol || getCurrentProxyType(),
      proxyHost: result.host,
      proxyPort: result.port,
      proxyUsername: result.username,
      proxyPassword: result.password
    };
    form.setFieldsValue(updated);
    onSuccess(result.preview);
    return true;
  } catch {
    showWarning(t("create.batch.apiTestFetchError", { defaultValue: "提取失败，请稍后重试" }));
    return false;
  }
}
export {
  generateRandomUserAgent as $,
  AltArrowDownActiveIcon as A,
  randomFonts as B,
  COLUMN_SWITCH_STYLES as C,
  DRAGGABLE_BUTTON_CONTENT_STYLES as D,
  EDIT_ENV_MODAL_STYLES as E,
  FONT_STYLES as F,
  EDIT_PAGE_STYLES as G,
  LINUX_VERSION_OPTIONS as H,
  IOS_CREATE_GPU_DEVICE as I,
  IOS_VERSION_OPTIONS as J,
  ANDROID_VERSION_OPTIONS as K,
  LIST_STYLES as L,
  MACOS_VERSION_OPTIONS as M,
  deviceAndroid_iOS_v2 as N,
  FORM_FIELD_STYLES as O,
  PROXY_FORM_STYLES as P,
  CREATE_PAGE_STYLES as Q,
  cipherTls as R,
  glDeviceCandidates as S,
  TRANSFER_ENV_MODAL_STYLES as T,
  Upload as U,
  buildProxyConfig as V,
  WINDOWS_VERSION_OPTIONS as W,
  extractApiProxyForSubmit as X,
  kernelToUA as Y,
  isPresetResolutionForOS as Z,
  getRandomDeviceByOS as _,
  API_MODAL_STYLES as a,
  generateRandomMacAddress as a0,
  getCpuOptionsForOS as a1,
  getRamOptionsForOS as a2,
  getGPUInfo as a3,
  BATCH_CREATE_STYLES as a4,
  BATCH_CREATE_FOOTER_STYLES as a5,
  BATCH_IMPORT_STYLES as a6,
  resolvePlatformVersionFromLabel as a7,
  getDefaultPlatformVersion as a8,
  parseMobileUA as a9,
  findMobileDeviceByUAModel as aa,
  CLEAR_CACHE_MODAL_STYLES as b,
  DEL_ENV_MODAL_STYLES as c,
  EDIT_START_PAGE_MODAL_STYLES as d,
  EDIT_UA_MODAL_STYLES as e,
  EXPORT_ENV_MODAL_STYLES as f,
  getResolutionOptionsForOS as g,
  PROXY_MODAL_STYLES as h,
  isHeaderStringFormat as i,
  handlePasteCookie as j,
  getOSDisplayLabel as k,
  languages as l,
  LIST_TOOLBAR_STYLES as m,
  LIST_TABLE_STYLES as n,
  iconIOS as o,
  iconLinux as p,
  TABLE_STYLES as q,
  generateRandomUA as r,
  getCreateDeviceByOS as s,
  timezones as t,
  getReasonableHardwareProfile as u,
  generateRandomDeviceNameForOS as v,
  getRandomResolutionForOS as w,
  getRandomMobileDeviceForOS as x,
  filterFontsForOS as y,
  fonts as z
};
