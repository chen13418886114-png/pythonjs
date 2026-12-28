import { R as React, r as reactExports, j as jsxRuntimeExports, b as _objectSpread2 } from "./react-dnd-vendor-BCI56p8z.js";
import { a6 as _objectWithoutProperties } from "./index-DIDChr1b.js";
import { F as FieldContext, b as ProFormField, r as runFunction } from "./index-DZF8Sx1x.js";
var _excluded = ["fieldProps", "children", "params", "proFieldProps", "mode", "valueEnum", "request", "showSearch", "options"], _excluded2 = ["fieldProps", "children", "params", "proFieldProps", "mode", "valueEnum", "request", "options"];
var ProFormSelectComponents = function ProFormSelectComponents2(_ref, ref) {
  var fieldProps = _ref.fieldProps, children = _ref.children, params = _ref.params, proFieldProps = _ref.proFieldProps, mode = _ref.mode, valueEnum = _ref.valueEnum, request = _ref.request, showSearch = _ref.showSearch, options = _ref.options, rest = _objectWithoutProperties(_ref, _excluded);
  var context = reactExports.useContext(FieldContext);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProFormField, _objectSpread2(_objectSpread2({
    valueEnum: runFunction(valueEnum),
    request,
    params,
    valueType: "select",
    filedConfig: {
      customLightMode: true
    },
    fieldProps: _objectSpread2({
      options,
      mode,
      showSearch,
      getPopupContainer: context.getPopupContainer
    }, fieldProps),
    ref,
    proFieldProps
  }, rest), {}, {
    children
  }));
};
var SearchSelect = /* @__PURE__ */ React.forwardRef(function(_ref2, ref) {
  var fieldProps = _ref2.fieldProps, children = _ref2.children, params = _ref2.params, proFieldProps = _ref2.proFieldProps, mode = _ref2.mode, valueEnum = _ref2.valueEnum, request = _ref2.request, options = _ref2.options, rest = _objectWithoutProperties(_ref2, _excluded2);
  var props = _objectSpread2({
    options,
    mode: mode || "multiple",
    labelInValue: true,
    showSearch: true,
    suffixIcon: null,
    autoClearSearchValue: true,
    optionLabelProp: "label"
  }, fieldProps);
  var context = reactExports.useContext(FieldContext);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProFormField, _objectSpread2(_objectSpread2({
    valueEnum: runFunction(valueEnum),
    request,
    params,
    valueType: "select",
    filedConfig: {
      customLightMode: true
    },
    fieldProps: _objectSpread2({
      getPopupContainer: context.getPopupContainer
    }, props),
    ref,
    proFieldProps
  }, rest), {}, {
    children
  }));
});
var ProFormSelect = /* @__PURE__ */ React.forwardRef(ProFormSelectComponents);
var ProFormSearchSelect = SearchSelect;
var WrappedProFormSelect = ProFormSelect;
WrappedProFormSelect.SearchSelect = ProFormSearchSelect;
WrappedProFormSelect.displayName = "ProFormComponent";
export {
  WrappedProFormSelect as W
};
