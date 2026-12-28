import { r as reactExports, b as _objectSpread2, c as _defineProperty, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { I as genStyleHooks, ao as resetComponent, ag as unit, u as useComponentConfig, c as classNames, af as pickAttrs, ap as CSSMotion, aJ as composeRef, cf as replaceElement, R as RefIcon, by as RefIcon$1, cg as RefIcon$2, bz as RefIcon$3, ch as RefIcon$4, ci as _possibleConstructorReturn, cj as _getPrototypeOf, ck as _isNativeReflectConstruct, aa as _inherits, ae as _createClass, ac as _classCallCheck, a6 as _objectWithoutProperties, bt as ConfigProvider } from "./index-DIDChr1b.js";
import { u as useStyle$2, e as useIntl } from "./index-BIHa3Eo2.js";
import { P as ProForm } from "./EyeClosed-BwFxeH-z.js";
const genAlertTypeStyle = (bgColor, borderColor, iconColor, token, alertCls) => ({
  background: bgColor,
  border: `${unit(token.lineWidth)} ${token.lineType} ${borderColor}`,
  [`${alertCls}-icon`]: {
    color: iconColor
  }
});
const genBaseStyle = (token) => {
  const {
    componentCls,
    motionDurationSlow: duration,
    marginXS,
    marginSM,
    fontSize,
    fontSizeLG,
    lineHeight,
    borderRadiusLG: borderRadius,
    motionEaseInOutCirc,
    withDescriptionIconSize,
    colorText,
    colorTextHeading,
    withDescriptionPadding,
    defaultPadding
  } = token;
  return {
    [componentCls]: Object.assign(Object.assign({}, resetComponent(token)), {
      position: "relative",
      display: "flex",
      alignItems: "center",
      padding: defaultPadding,
      wordWrap: "break-word",
      borderRadius,
      [`&${componentCls}-rtl`]: {
        direction: "rtl"
      },
      [`${componentCls}-content`]: {
        flex: 1,
        minWidth: 0
      },
      [`${componentCls}-icon`]: {
        marginInlineEnd: marginXS,
        lineHeight: 0
      },
      "&-description": {
        display: "none",
        fontSize,
        lineHeight
      },
      "&-message": {
        color: colorTextHeading
      },
      [`&${componentCls}-motion-leave`]: {
        overflow: "hidden",
        opacity: 1,
        transition: `max-height ${duration} ${motionEaseInOutCirc}, opacity ${duration} ${motionEaseInOutCirc},
        padding-top ${duration} ${motionEaseInOutCirc}, padding-bottom ${duration} ${motionEaseInOutCirc},
        margin-bottom ${duration} ${motionEaseInOutCirc}`
      },
      [`&${componentCls}-motion-leave-active`]: {
        maxHeight: 0,
        marginBottom: "0 !important",
        paddingTop: 0,
        paddingBottom: 0,
        opacity: 0
      }
    }),
    [`${componentCls}-with-description`]: {
      alignItems: "flex-start",
      padding: withDescriptionPadding,
      [`${componentCls}-icon`]: {
        marginInlineEnd: marginSM,
        fontSize: withDescriptionIconSize,
        lineHeight: 0
      },
      [`${componentCls}-message`]: {
        display: "block",
        marginBottom: marginXS,
        color: colorTextHeading,
        fontSize: fontSizeLG
      },
      [`${componentCls}-description`]: {
        display: "block",
        color: colorText
      }
    },
    [`${componentCls}-banner`]: {
      marginBottom: 0,
      border: "0 !important",
      borderRadius: 0
    }
  };
};
const genTypeStyle = (token) => {
  const {
    componentCls,
    colorSuccess,
    colorSuccessBorder,
    colorSuccessBg,
    colorWarning,
    colorWarningBorder,
    colorWarningBg,
    colorError,
    colorErrorBorder,
    colorErrorBg,
    colorInfo,
    colorInfoBorder,
    colorInfoBg
  } = token;
  return {
    [componentCls]: {
      "&-success": genAlertTypeStyle(colorSuccessBg, colorSuccessBorder, colorSuccess, token, componentCls),
      "&-info": genAlertTypeStyle(colorInfoBg, colorInfoBorder, colorInfo, token, componentCls),
      "&-warning": genAlertTypeStyle(colorWarningBg, colorWarningBorder, colorWarning, token, componentCls),
      "&-error": Object.assign(Object.assign({}, genAlertTypeStyle(colorErrorBg, colorErrorBorder, colorError, token, componentCls)), {
        [`${componentCls}-description > pre`]: {
          margin: 0,
          padding: 0
        }
      })
    }
  };
};
const genActionStyle = (token) => {
  const {
    componentCls,
    iconCls,
    motionDurationMid,
    marginXS,
    fontSizeIcon,
    colorIcon,
    colorIconHover
  } = token;
  return {
    [componentCls]: {
      "&-action": {
        marginInlineStart: marginXS
      },
      [`${componentCls}-close-icon`]: {
        marginInlineStart: marginXS,
        padding: 0,
        overflow: "hidden",
        fontSize: fontSizeIcon,
        lineHeight: unit(fontSizeIcon),
        backgroundColor: "transparent",
        border: "none",
        outline: "none",
        cursor: "pointer",
        [`${iconCls}-close`]: {
          color: colorIcon,
          transition: `color ${motionDurationMid}`,
          "&:hover": {
            color: colorIconHover
          }
        }
      },
      "&-close-text": {
        color: colorIcon,
        transition: `color ${motionDurationMid}`,
        "&:hover": {
          color: colorIconHover
        }
      }
    }
  };
};
const prepareComponentToken = (token) => {
  const paddingHorizontal = 12;
  return {
    withDescriptionIconSize: token.fontSizeHeading3,
    defaultPadding: `${token.paddingContentVerticalSM}px ${paddingHorizontal}px`,
    withDescriptionPadding: `${token.paddingMD}px ${token.paddingContentHorizontalLG}px`
  };
};
const useStyle$1 = genStyleHooks("Alert", (token) => [genBaseStyle(token), genTypeStyle(token), genActionStyle(token)], prepareComponentToken);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const iconMapFilled = {
  success: RefIcon$3,
  info: RefIcon$2,
  error: RefIcon$1,
  warning: RefIcon
};
const IconNode = (props) => {
  const {
    icon,
    prefixCls,
    type
  } = props;
  const iconType = iconMapFilled[type] || null;
  if (icon) {
    return replaceElement(icon, /* @__PURE__ */ reactExports.createElement("span", {
      className: `${prefixCls}-icon`
    }, icon), () => ({
      className: classNames(`${prefixCls}-icon`, icon.props.className)
    }));
  }
  return /* @__PURE__ */ reactExports.createElement(iconType, {
    className: `${prefixCls}-icon`
  });
};
const CloseIconNode = (props) => {
  const {
    isClosable,
    prefixCls,
    closeIcon,
    handleClose,
    ariaProps
  } = props;
  const mergedCloseIcon = closeIcon === true || closeIcon === void 0 ? /* @__PURE__ */ reactExports.createElement(RefIcon$4, null) : closeIcon;
  return isClosable ? /* @__PURE__ */ reactExports.createElement("button", Object.assign({
    type: "button",
    onClick: handleClose,
    className: `${prefixCls}-close-icon`,
    tabIndex: 0
  }, ariaProps), mergedCloseIcon) : null;
};
const Alert$1 = /* @__PURE__ */ reactExports.forwardRef((props, ref) => {
  const {
    description,
    prefixCls: customizePrefixCls,
    message,
    banner,
    className,
    rootClassName,
    style,
    onMouseEnter,
    onMouseLeave,
    onClick,
    afterClose,
    showIcon,
    closable,
    closeText,
    closeIcon,
    action,
    id
  } = props, otherProps = __rest(props, ["description", "prefixCls", "message", "banner", "className", "rootClassName", "style", "onMouseEnter", "onMouseLeave", "onClick", "afterClose", "showIcon", "closable", "closeText", "closeIcon", "action", "id"]);
  const [closed, setClosed] = reactExports.useState(false);
  const internalRef = reactExports.useRef(null);
  reactExports.useImperativeHandle(ref, () => ({
    nativeElement: internalRef.current
  }));
  const {
    getPrefixCls,
    direction,
    closable: contextClosable,
    closeIcon: contextCloseIcon,
    className: contextClassName,
    style: contextStyle
  } = useComponentConfig("alert");
  const prefixCls = getPrefixCls("alert", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle$1(prefixCls);
  const handleClose = (e) => {
    var _a;
    setClosed(true);
    (_a = props.onClose) === null || _a === void 0 ? void 0 : _a.call(props, e);
  };
  const type = reactExports.useMemo(() => {
    if (props.type !== void 0) {
      return props.type;
    }
    return banner ? "warning" : "info";
  }, [props.type, banner]);
  const isClosable = reactExports.useMemo(() => {
    if (typeof closable === "object" && closable.closeIcon) return true;
    if (closeText) {
      return true;
    }
    if (typeof closable === "boolean") {
      return closable;
    }
    if (closeIcon !== false && closeIcon !== null && closeIcon !== void 0) {
      return true;
    }
    return !!contextClosable;
  }, [closeText, closeIcon, closable, contextClosable]);
  const isShowIcon = banner && showIcon === void 0 ? true : showIcon;
  const alertCls = classNames(prefixCls, `${prefixCls}-${type}`, {
    [`${prefixCls}-with-description`]: !!description,
    [`${prefixCls}-no-icon`]: !isShowIcon,
    [`${prefixCls}-banner`]: !!banner,
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, contextClassName, className, rootClassName, cssVarCls, hashId);
  const restProps = pickAttrs(otherProps, {
    aria: true,
    data: true
  });
  const mergedCloseIcon = reactExports.useMemo(() => {
    if (typeof closable === "object" && closable.closeIcon) {
      return closable.closeIcon;
    }
    if (closeText) {
      return closeText;
    }
    if (closeIcon !== void 0) {
      return closeIcon;
    }
    if (typeof contextClosable === "object" && contextClosable.closeIcon) {
      return contextClosable.closeIcon;
    }
    return contextCloseIcon;
  }, [closeIcon, closable, closeText, contextCloseIcon]);
  const mergedAriaProps = reactExports.useMemo(() => {
    const merged = closable !== null && closable !== void 0 ? closable : contextClosable;
    if (typeof merged === "object") {
      const {
        closeIcon: _
      } = merged, ariaProps = __rest(merged, ["closeIcon"]);
      return ariaProps;
    }
    return {};
  }, [closable, contextClosable]);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement(CSSMotion, {
    visible: !closed,
    motionName: `${prefixCls}-motion`,
    motionAppear: false,
    motionEnter: false,
    onLeaveStart: (node) => ({
      maxHeight: node.offsetHeight
    }),
    onLeaveEnd: afterClose
  }, ({
    className: motionClassName,
    style: motionStyle
  }, setRef) => /* @__PURE__ */ reactExports.createElement("div", Object.assign({
    id,
    ref: composeRef(internalRef, setRef),
    "data-show": !closed,
    className: classNames(alertCls, motionClassName),
    style: Object.assign(Object.assign(Object.assign({}, contextStyle), style), motionStyle),
    onMouseEnter,
    onMouseLeave,
    onClick,
    role: "alert"
  }, restProps), isShowIcon ? /* @__PURE__ */ reactExports.createElement(IconNode, {
    description,
    icon: props.icon,
    prefixCls,
    type
  }) : null, /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-content`
  }, message ? /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-message`
  }, message) : null, description ? /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-description`
  }, description) : null), action ? /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-action`
  }, action) : null, /* @__PURE__ */ reactExports.createElement(CloseIconNode, {
    isClosable,
    prefixCls,
    closeIcon: mergedCloseIcon,
    handleClose,
    ariaProps: mergedAriaProps
  }))));
});
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
let ErrorBoundary = /* @__PURE__ */ (function(_React$Component) {
  function ErrorBoundary2() {
    var _this;
    _classCallCheck(this, ErrorBoundary2);
    _this = _callSuper(this, ErrorBoundary2, arguments);
    _this.state = {
      error: void 0,
      info: {
        componentStack: ""
      }
    };
    return _this;
  }
  _inherits(ErrorBoundary2, _React$Component);
  return _createClass(ErrorBoundary2, [{
    key: "componentDidCatch",
    value: function componentDidCatch(error, info) {
      this.setState({
        error,
        info
      });
    }
  }, {
    key: "render",
    value: function render() {
      const {
        message,
        description,
        id,
        children
      } = this.props;
      const {
        error,
        info
      } = this.state;
      const componentStack = (info === null || info === void 0 ? void 0 : info.componentStack) || null;
      const errorMessage = typeof message === "undefined" ? (error || "").toString() : message;
      const errorDescription = typeof description === "undefined" ? componentStack : description;
      if (error) {
        return /* @__PURE__ */ reactExports.createElement(Alert$1, {
          id,
          type: "error",
          message: errorMessage,
          description: /* @__PURE__ */ reactExports.createElement("pre", {
            style: {
              fontSize: "0.9em",
              overflowX: "auto"
            }
          }, errorDescription)
        });
      }
      return children;
    }
  }]);
})(reactExports.Component);
const Alert = Alert$1;
Alert.ErrorBoundary = ErrorBoundary;
var genLoginFormStyle = function genLoginFormStyle2(token) {
  return _defineProperty(_defineProperty({}, token.componentCls, {
    "&-container": {
      display: "flex",
      flex: "1",
      flexDirection: "column",
      height: "100%",
      paddingInline: 32,
      paddingBlock: 24,
      overflow: "auto",
      background: "inherit"
    },
    "&-top": {
      textAlign: "center"
    },
    "&-header": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "44px",
      lineHeight: "44px",
      a: {
        textDecoration: "none"
      }
    },
    "&-title": {
      position: "relative",
      insetBlockStart: "2px",
      color: "@heading-color",
      fontWeight: "600",
      fontSize: "33px"
    },
    "&-logo": {
      width: "44px",
      height: "44px",
      marginInlineEnd: "16px",
      verticalAlign: "top",
      img: {
        width: "100%"
      }
    },
    "&-desc": {
      marginBlockStart: "12px",
      marginBlockEnd: "40px",
      color: token.colorTextSecondary,
      fontSize: token.fontSize
    },
    "&-main": {
      minWidth: "328px",
      maxWidth: "580px",
      margin: "0 auto",
      "&-other": {
        marginBlockStart: "24px",
        lineHeight: "22px",
        textAlign: "start"
      }
    }
  }), "@media (min-width: @screen-md-min)", _defineProperty({}, "".concat(token.componentCls, "-container"), {
    paddingInline: 0,
    paddingBlockStart: 32,
    paddingBlockEnd: 24,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center 110px",
    backgroundSize: "100%"
  }));
};
function useStyle(prefixCls) {
  return useStyle$2("LoginForm", function(token) {
    var loginFormToken = _objectSpread2(_objectSpread2({}, token), {}, {
      componentCls: ".".concat(prefixCls)
    });
    return [genLoginFormStyle(loginFormToken)];
  });
}
var _excluded = ["logo", "message", "contentStyle", "title", "subTitle", "actions", "children", "containerStyle", "otherStyle"];
function LoginForm(props) {
  var _proFormProps$submitt;
  var logo = props.logo, message = props.message, contentStyle = props.contentStyle, title = props.title, subTitle = props.subTitle, actions = props.actions, children = props.children, containerStyle = props.containerStyle, otherStyle = props.otherStyle, proFormProps = _objectWithoutProperties(props, _excluded);
  var intl = useIntl();
  var submitter = proFormProps.submitter === false ? false : _objectSpread2(_objectSpread2({
    searchConfig: {
      submitText: intl.getMessage("loginForm.submitText", "登录")
    }
  }, proFormProps.submitter), {}, {
    submitButtonProps: _objectSpread2({
      size: "large",
      style: {
        width: "100%"
      }
    }, (_proFormProps$submitt = proFormProps.submitter) === null || _proFormProps$submitt === void 0 ? void 0 : _proFormProps$submitt.submitButtonProps),
    render: function render(_, dom) {
      var _proFormProps$submitt2;
      var loginButton = dom.pop();
      if (typeof (proFormProps === null || proFormProps === void 0 || (_proFormProps$submitt2 = proFormProps.submitter) === null || _proFormProps$submitt2 === void 0 ? void 0 : _proFormProps$submitt2.render) === "function") {
        var _proFormProps$submitt3, _proFormProps$submitt4;
        return proFormProps === null || proFormProps === void 0 || (_proFormProps$submitt3 = proFormProps.submitter) === null || _proFormProps$submitt3 === void 0 || (_proFormProps$submitt4 = _proFormProps$submitt3.render) === null || _proFormProps$submitt4 === void 0 ? void 0 : _proFormProps$submitt4.call(_proFormProps$submitt3, _, dom);
      }
      return loginButton;
    }
  });
  var context = reactExports.useContext(ConfigProvider.ConfigContext);
  var baseClassName = context.getPrefixCls("pro-form-login");
  var _useStyle = useStyle(baseClassName), wrapSSR = _useStyle.wrapSSR, hashId = _useStyle.hashId;
  var getCls = function getCls2(className) {
    return "".concat(baseClassName, "-").concat(className, " ").concat(hashId);
  };
  var logoDom = reactExports.useMemo(function() {
    if (!logo) return null;
    if (typeof logo === "string") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
        src: logo
      });
    }
    return logo;
  }, [logo]);
  return wrapSSR(/* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
    className: classNames(getCls("container"), hashId),
    style: containerStyle,
    children: [/* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: "".concat(getCls("top"), " ").concat(hashId).trim(),
      children: [title || logoDom ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
        className: "".concat(getCls("header")),
        children: [logoDom ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
          className: getCls("logo"),
          children: logoDom
        }) : null, title ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
          className: getCls("title"),
          children: title
        }) : null]
      }) : null, subTitle ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: getCls("desc"),
        children: subTitle
      }) : null]
    }), /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      className: getCls("main"),
      style: _objectSpread2({
        width: 328
      }, contentStyle),
      children: [/* @__PURE__ */ jsxRuntimeExports.jsxs(ProForm, _objectSpread2(_objectSpread2({
        isKeyPressSubmit: true
      }, proFormProps), {}, {
        submitter,
        children: [message, children]
      })), actions ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
        className: getCls("main-other"),
        style: otherStyle,
        children: actions
      }) : null]
    })]
  }));
}
const Letter = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Messages%20Conversation%20/%20Letter'%3e%3cpath%20id='Vector'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.94358%203.25H14.0564C15.8942%203.24998%2017.3498%203.24997%2018.489%203.40314C19.6614%203.56076%2020.6104%203.89288%2021.3588%204.64124C22.1071%205.38961%2022.4392%206.33856%2022.5969%207.51098C22.75%208.65019%2022.75%2010.1058%2022.75%2011.9436V12.0564C22.75%2013.8942%2022.75%2015.3498%2022.5969%2016.489C22.4392%2017.6614%2022.1071%2018.6104%2021.3588%2019.3588C20.6104%2020.1071%2019.6614%2020.4392%2018.489%2020.5969C17.3498%2020.75%2015.8942%2020.75%2014.0564%2020.75H9.94359C8.10583%2020.75%206.65019%2020.75%205.51098%2020.5969C4.33856%2020.4392%203.38961%2020.1071%202.64124%2019.3588C1.89288%2018.6104%201.56076%2017.6614%201.40314%2016.489C1.24997%2015.3498%201.24998%2013.8942%201.25%2012.0564V11.9436C1.24998%2010.1058%201.24997%208.65019%201.40314%207.51098C1.56076%206.33856%201.89288%205.38961%202.64124%204.64124C3.38961%203.89288%204.33856%203.56076%205.51098%203.40314C6.65019%203.24997%208.10582%203.24998%209.94358%203.25ZM5.71085%204.88976C4.70476%205.02502%204.12511%205.27869%203.7019%205.7019C3.27869%206.12511%203.02502%206.70476%202.88976%207.71085C2.75159%208.73851%202.75%2010.0932%202.75%2012C2.75%2013.9068%202.75159%2015.2615%202.88976%2016.2892C3.02502%2017.2952%203.27869%2017.8749%203.7019%2018.2981C4.12511%2018.7213%204.70476%2018.975%205.71085%2019.1102C6.73851%2019.2484%208.09318%2019.25%2010%2019.25H14C15.9068%2019.25%2017.2615%2019.2484%2018.2892%2019.1102C19.2952%2018.975%2019.8749%2018.7213%2020.2981%2018.2981C20.7213%2017.8749%2020.975%2017.2952%2021.1102%2016.2892C21.2484%2015.2615%2021.25%2013.9068%2021.25%2012C21.25%2010.0932%2021.2484%208.73851%2021.1102%207.71085C20.975%206.70476%2020.7213%206.12511%2020.2981%205.7019C19.8749%205.27869%2019.2952%205.02502%2018.2892%204.88976C17.2615%204.75159%2015.9068%204.75%2014%204.75H10C8.09318%204.75%206.73851%204.75159%205.71085%204.88976ZM5.42383%207.51986C5.68901%207.20165%206.16193%207.15866%206.48014%207.42383L8.63903%209.22291C9.57199%2010.0004%2010.2197%2010.5384%2010.7666%2010.8901C11.2959%2011.2306%2011.6549%2011.3449%2012%2011.3449C12.3451%2011.3449%2012.7041%2011.2306%2013.2334%2010.8901C13.7803%2010.5384%2014.428%2010.0004%2015.361%209.22291L17.5199%207.42383C17.8381%207.15866%2018.311%207.20165%2018.5762%207.51986C18.8413%207.83807%2018.7983%208.31099%2018.4801%208.57617L16.2836%2010.4066C15.3973%2011.1452%2014.6789%2011.7439%2014.0448%2012.1517C13.3843%2012.5765%2012.7411%2012.8449%2012%2012.8449C11.2589%2012.8449%2010.6157%2012.5765%209.95518%2012.1517C9.32112%2011.7439%208.60272%2011.1452%207.71636%2010.4066L5.51986%208.57617C5.20165%208.31099%205.15866%207.83807%205.42383%207.51986Z'%20fill='black'%20fill-opacity='0.8'/%3e%3c/g%3e%3c/svg%3e";
export {
  Alert as A,
  LoginForm as L,
  Letter as a
};
