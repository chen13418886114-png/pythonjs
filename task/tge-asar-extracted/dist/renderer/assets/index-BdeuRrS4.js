import { r as reactExports, b as _objectSpread2, c as _defineProperty, g as getDefaultExportFromCjs, j as jsxRuntimeExports, R as React } from "./react-dnd-vendor-BCI56p8z.js";
import { c as createColumnHelper, u as useReactTable, g as getCoreRowModel, f as flexRender, C as CaretUp, a as CaretDown, b as getFilteredRowModel, d as getSortedRowModel } from "./caret-up-BpmLRk_N.js";
import { a6 as _objectWithoutProperties, az as useComposeRef, T as _extends, c as classNames, af as pickAttrs, a7 as warningOnce, aA as _slicedToArray, ap as CSSMotion, aB as KeyCode, aC as useLayoutEffect, aD as Portal, u as useComponentConfig, aE as useClosable, aF as pickClosable, aG as Skeleton, I as genStyleHooks, am as merge, ag as unit, aH as genFocusStyle, aI as usePanelRef, aJ as composeRef, aK as useZIndex, aL as ContextIsolator, aM as zIndexContext, aN as getTransitionName, C as ConfigContext, S as Icon, aO as gold, aP as operationUnit, as as cloneElement, aQ as useEvent, at as RefIcon$3, t as toArray, _ as _toConsumableArray, J as useLocale, o as omit, Q as useMergedState, s as request, b as useTranslation, M as Modal, B as Button, aR as getAllPermissionKeys, aS as RefIcon$6, aT as PERMISSION_GROUPS, A as useLocation, a as useInitialState, y as useAccess, aU as hasPermission, E as isPrivateDeployment } from "./index-DIDChr1b.js";
import { u as usePagination } from "./PaginationContext-Ggv79tNz.js";
import { R as RulerCrossPenIcon, S as StopIcon } from "./StopIcon-C85JHXHg.js";
import { S as SelectIcon } from "./SelectIcon-CDvIpOq-.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { g as getGroupsData } from "./api-D2gDtqO_.js";
import { g as getTeams, c as createMemberAccountByAdmin, i as inviteMembers, u as updateMemberAccount, a as updateMembers, e as enableMembers, d as disbleMembers, b as deleteMembers } from "./api-CntWKTuy.js";
import { B as BanDanger } from "./Ban-Danger-C2CIGMlQ.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { E as EmptyRecyclebinSvg } from "./EmptyRecyclebin-CGx1nBhr.js";
import { M as Mark } from "./Mark-UVKz8-68.js";
import { r as refreshSvg } from "./Refresh-BdB0rbOl.js";
import { D as Divider } from "./index-B915llSv.js";
import { F as Form } from "./index-DX5guFs9.js";
import { c as RefIcon$4, W as WrappedProFormText } from "./index-DZF8Sx1x.js";
import { S as Segmented } from "./index-DQe4xLgO.js";
import { W as WrappedProFormSelect } from "./index-DMaS-y4G.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { S as Select } from "./index-DEVh_icG.js";
import { R as RefIcon$5 } from "./index-L4f5pIW2.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { R as RefResizeObserver } from "./index-cQfWzaKD.js";
import { i as isStyleSupport } from "./styleChecker-B1JFvjHa.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { T as TextArea, I as Input } from "./index-DlUmoXKA.js";
import { R as RefIcon$2 } from "./CheckOutlined-D3cZG7v0.js";
import { d as dayjs } from "./index-BIHa3Eo2.js";
import { T as Tag } from "./index-CMrmgu8O.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { a as useUpgradePrompt } from "./UpgradePrompt-Di8_Ito6.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { M as Menu } from "./index-WcdP_fil.js";
import { T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./useForm-CHF_kg3K.js";
import "./row-D2UU9KGC.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./iconUtil-CqK1_UaM.js";
import "./debounce-BPaOR2sX.js";
import "./index-txMNv08l.js";
import "./BaseInput-CVRyrD1B.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-jWjBL2Ac.js";
import "./index-BSZRsrCi.js";
import "./progress-D1Q7e0aZ.js";
import "./index-CefheRKT.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./exclamation-circle-LQB1o5pt.js";
import "./objectSpread2-6CgTJEm6.js";
import "./Breadcrumb-CeHzzQqZ.js";
var DrawerContext = /* @__PURE__ */ reactExports.createContext(null);
var RefContext = /* @__PURE__ */ reactExports.createContext({});
var _excluded = ["prefixCls", "className", "containerRef"];
var DrawerPanel$1 = function DrawerPanel2(props) {
  var prefixCls = props.prefixCls, className = props.className, containerRef = props.containerRef, restProps = _objectWithoutProperties(props, _excluded);
  var _React$useContext = reactExports.useContext(RefContext), panelRef = _React$useContext.panel;
  var mergedRef = useComposeRef(panelRef, containerRef);
  return /* @__PURE__ */ reactExports.createElement("div", _extends({
    className: classNames("".concat(prefixCls, "-content"), className),
    role: "dialog",
    ref: mergedRef
  }, pickAttrs(props, {
    aria: true
  }), {
    "aria-modal": "true"
  }, restProps));
};
function parseWidthHeight(value) {
  if (typeof value === "string" && String(Number(value)) === value) {
    warningOnce(false, "Invalid value type of `width` or `height` which should be number type instead.");
    return Number(value);
  }
  return value;
}
var sentinelStyle = {
  width: 0,
  height: 0,
  overflow: "hidden",
  outline: "none",
  position: "absolute"
};
function DrawerPopup(props, ref) {
  var _ref, _pushConfig$distance, _pushConfig;
  var prefixCls = props.prefixCls, open = props.open, placement = props.placement, inline = props.inline, push = props.push, forceRender = props.forceRender, autoFocus = props.autoFocus, keyboard = props.keyboard, drawerClassNames = props.classNames, rootClassName = props.rootClassName, rootStyle = props.rootStyle, zIndex = props.zIndex, className = props.className, id = props.id, style = props.style, motion = props.motion, width = props.width, height = props.height, children = props.children, mask = props.mask, maskClosable = props.maskClosable, maskMotion = props.maskMotion, maskClassName = props.maskClassName, maskStyle = props.maskStyle, afterOpenChange = props.afterOpenChange, onClose = props.onClose, onMouseEnter = props.onMouseEnter, onMouseOver = props.onMouseOver, onMouseLeave = props.onMouseLeave, onClick = props.onClick, onKeyDown = props.onKeyDown, onKeyUp = props.onKeyUp, styles = props.styles, drawerRender = props.drawerRender;
  var panelRef = reactExports.useRef();
  var sentinelStartRef = reactExports.useRef();
  var sentinelEndRef = reactExports.useRef();
  reactExports.useImperativeHandle(ref, function() {
    return panelRef.current;
  });
  var onPanelKeyDown = function onPanelKeyDown2(event) {
    var keyCode = event.keyCode, shiftKey = event.shiftKey;
    switch (keyCode) {
      // Tab active
      case KeyCode.TAB: {
        if (keyCode === KeyCode.TAB) {
          if (!shiftKey && document.activeElement === sentinelEndRef.current) {
            var _sentinelStartRef$cur;
            (_sentinelStartRef$cur = sentinelStartRef.current) === null || _sentinelStartRef$cur === void 0 || _sentinelStartRef$cur.focus({
              preventScroll: true
            });
          } else if (shiftKey && document.activeElement === sentinelStartRef.current) {
            var _sentinelEndRef$curre;
            (_sentinelEndRef$curre = sentinelEndRef.current) === null || _sentinelEndRef$curre === void 0 || _sentinelEndRef$curre.focus({
              preventScroll: true
            });
          }
        }
        break;
      }
      // Close
      case KeyCode.ESC: {
        if (onClose && keyboard) {
          event.stopPropagation();
          onClose(event);
        }
        break;
      }
    }
  };
  reactExports.useEffect(function() {
    if (open && autoFocus) {
      var _panelRef$current;
      (_panelRef$current = panelRef.current) === null || _panelRef$current === void 0 || _panelRef$current.focus({
        preventScroll: true
      });
    }
  }, [open]);
  var _React$useState = reactExports.useState(false), _React$useState2 = _slicedToArray(_React$useState, 2), pushed = _React$useState2[0], setPushed = _React$useState2[1];
  var parentContext = reactExports.useContext(DrawerContext);
  var pushConfig;
  if (typeof push === "boolean") {
    pushConfig = push ? {} : {
      distance: 0
    };
  } else {
    pushConfig = push || {};
  }
  var pushDistance = (_ref = (_pushConfig$distance = (_pushConfig = pushConfig) === null || _pushConfig === void 0 ? void 0 : _pushConfig.distance) !== null && _pushConfig$distance !== void 0 ? _pushConfig$distance : parentContext === null || parentContext === void 0 ? void 0 : parentContext.pushDistance) !== null && _ref !== void 0 ? _ref : 180;
  var mergedContext = reactExports.useMemo(function() {
    return {
      pushDistance,
      push: function push2() {
        setPushed(true);
      },
      pull: function pull() {
        setPushed(false);
      }
    };
  }, [pushDistance]);
  reactExports.useEffect(function() {
    if (open) {
      var _parentContext$push;
      parentContext === null || parentContext === void 0 || (_parentContext$push = parentContext.push) === null || _parentContext$push === void 0 || _parentContext$push.call(parentContext);
    } else {
      var _parentContext$pull;
      parentContext === null || parentContext === void 0 || (_parentContext$pull = parentContext.pull) === null || _parentContext$pull === void 0 || _parentContext$pull.call(parentContext);
    }
  }, [open]);
  reactExports.useEffect(function() {
    return function() {
      var _parentContext$pull2;
      parentContext === null || parentContext === void 0 || (_parentContext$pull2 = parentContext.pull) === null || _parentContext$pull2 === void 0 || _parentContext$pull2.call(parentContext);
    };
  }, []);
  var maskNode = /* @__PURE__ */ reactExports.createElement(CSSMotion, _extends({
    key: "mask"
  }, maskMotion, {
    visible: mask && open
  }), function(_ref2, maskRef) {
    var motionMaskClassName = _ref2.className, motionMaskStyle = _ref2.style;
    return /* @__PURE__ */ reactExports.createElement("div", {
      className: classNames("".concat(prefixCls, "-mask"), motionMaskClassName, drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.mask, maskClassName),
      style: _objectSpread2(_objectSpread2(_objectSpread2({}, motionMaskStyle), maskStyle), styles === null || styles === void 0 ? void 0 : styles.mask),
      onClick: maskClosable && open ? onClose : void 0,
      ref: maskRef
    });
  });
  var motionProps = typeof motion === "function" ? motion(placement) : motion;
  var wrapperStyle = {};
  if (pushed && pushDistance) {
    switch (placement) {
      case "top":
        wrapperStyle.transform = "translateY(".concat(pushDistance, "px)");
        break;
      case "bottom":
        wrapperStyle.transform = "translateY(".concat(-pushDistance, "px)");
        break;
      case "left":
        wrapperStyle.transform = "translateX(".concat(pushDistance, "px)");
        break;
      default:
        wrapperStyle.transform = "translateX(".concat(-pushDistance, "px)");
        break;
    }
  }
  if (placement === "left" || placement === "right") {
    wrapperStyle.width = parseWidthHeight(width);
  } else {
    wrapperStyle.height = parseWidthHeight(height);
  }
  var eventHandlers = {
    onMouseEnter,
    onMouseOver,
    onMouseLeave,
    onClick,
    onKeyDown,
    onKeyUp
  };
  var panelNode = /* @__PURE__ */ reactExports.createElement(CSSMotion, _extends({
    key: "panel"
  }, motionProps, {
    visible: open,
    forceRender,
    onVisibleChanged: function onVisibleChanged(nextVisible) {
      afterOpenChange === null || afterOpenChange === void 0 || afterOpenChange(nextVisible);
    },
    removeOnLeave: false,
    leavedClassName: "".concat(prefixCls, "-content-wrapper-hidden")
  }), function(_ref3, motionRef) {
    var motionClassName = _ref3.className, motionStyle = _ref3.style;
    var content = /* @__PURE__ */ reactExports.createElement(DrawerPanel$1, _extends({
      id,
      containerRef: motionRef,
      prefixCls,
      className: classNames(className, drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.content),
      style: _objectSpread2(_objectSpread2({}, style), styles === null || styles === void 0 ? void 0 : styles.content)
    }, pickAttrs(props, {
      aria: true
    }), eventHandlers), children);
    return /* @__PURE__ */ reactExports.createElement("div", _extends({
      className: classNames("".concat(prefixCls, "-content-wrapper"), drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.wrapper, motionClassName),
      style: _objectSpread2(_objectSpread2(_objectSpread2({}, wrapperStyle), motionStyle), styles === null || styles === void 0 ? void 0 : styles.wrapper)
    }, pickAttrs(props, {
      data: true
    })), drawerRender ? drawerRender(content) : content);
  });
  var containerStyle = _objectSpread2({}, rootStyle);
  if (zIndex) {
    containerStyle.zIndex = zIndex;
  }
  return /* @__PURE__ */ reactExports.createElement(DrawerContext.Provider, {
    value: mergedContext
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(prefixCls, "".concat(prefixCls, "-").concat(placement), rootClassName, _defineProperty(_defineProperty({}, "".concat(prefixCls, "-open"), open), "".concat(prefixCls, "-inline"), inline)),
    style: containerStyle,
    tabIndex: -1,
    ref: panelRef,
    onKeyDown: onPanelKeyDown
  }, maskNode, /* @__PURE__ */ reactExports.createElement("div", {
    tabIndex: 0,
    ref: sentinelStartRef,
    style: sentinelStyle,
    "aria-hidden": "true",
    "data-sentinel": "start"
  }), panelNode, /* @__PURE__ */ reactExports.createElement("div", {
    tabIndex: 0,
    ref: sentinelEndRef,
    style: sentinelStyle,
    "aria-hidden": "true",
    "data-sentinel": "end"
  })));
}
var RefDrawerPopup = /* @__PURE__ */ reactExports.forwardRef(DrawerPopup);
var Drawer$1 = function Drawer2(props) {
  var _props$open = props.open, open = _props$open === void 0 ? false : _props$open, _props$prefixCls = props.prefixCls, prefixCls = _props$prefixCls === void 0 ? "rc-drawer" : _props$prefixCls, _props$placement = props.placement, placement = _props$placement === void 0 ? "right" : _props$placement, _props$autoFocus = props.autoFocus, autoFocus = _props$autoFocus === void 0 ? true : _props$autoFocus, _props$keyboard = props.keyboard, keyboard = _props$keyboard === void 0 ? true : _props$keyboard, _props$width = props.width, width = _props$width === void 0 ? 378 : _props$width, _props$mask = props.mask, mask = _props$mask === void 0 ? true : _props$mask, _props$maskClosable = props.maskClosable, maskClosable = _props$maskClosable === void 0 ? true : _props$maskClosable, getContainer = props.getContainer, forceRender = props.forceRender, afterOpenChange = props.afterOpenChange, destroyOnClose = props.destroyOnClose, onMouseEnter = props.onMouseEnter, onMouseOver = props.onMouseOver, onMouseLeave = props.onMouseLeave, onClick = props.onClick, onKeyDown = props.onKeyDown, onKeyUp = props.onKeyUp, panelRef = props.panelRef;
  var _React$useState = reactExports.useState(false), _React$useState2 = _slicedToArray(_React$useState, 2), animatedVisible = _React$useState2[0], setAnimatedVisible = _React$useState2[1];
  var _React$useState3 = reactExports.useState(false), _React$useState4 = _slicedToArray(_React$useState3, 2), mounted = _React$useState4[0], setMounted = _React$useState4[1];
  useLayoutEffect(function() {
    setMounted(true);
  }, []);
  var mergedOpen = mounted ? open : false;
  var popupRef = reactExports.useRef();
  var lastActiveRef = reactExports.useRef();
  useLayoutEffect(function() {
    if (mergedOpen) {
      lastActiveRef.current = document.activeElement;
    }
  }, [mergedOpen]);
  var internalAfterOpenChange = function internalAfterOpenChange2(nextVisible) {
    var _popupRef$current;
    setAnimatedVisible(nextVisible);
    afterOpenChange === null || afterOpenChange === void 0 || afterOpenChange(nextVisible);
    if (!nextVisible && lastActiveRef.current && !((_popupRef$current = popupRef.current) !== null && _popupRef$current !== void 0 && _popupRef$current.contains(lastActiveRef.current))) {
      var _lastActiveRef$curren;
      (_lastActiveRef$curren = lastActiveRef.current) === null || _lastActiveRef$curren === void 0 || _lastActiveRef$curren.focus({
        preventScroll: true
      });
    }
  };
  var refContext = reactExports.useMemo(function() {
    return {
      panel: panelRef
    };
  }, [panelRef]);
  if (!forceRender && !animatedVisible && !mergedOpen && destroyOnClose) {
    return null;
  }
  var eventHandlers = {
    onMouseEnter,
    onMouseOver,
    onMouseLeave,
    onClick,
    onKeyDown,
    onKeyUp
  };
  var drawerPopupProps = _objectSpread2(_objectSpread2({}, props), {}, {
    open: mergedOpen,
    prefixCls,
    placement,
    autoFocus,
    keyboard,
    width,
    mask,
    maskClosable,
    inline: getContainer === false,
    afterOpenChange: internalAfterOpenChange,
    ref: popupRef
  }, eventHandlers);
  return /* @__PURE__ */ reactExports.createElement(RefContext.Provider, {
    value: refContext
  }, /* @__PURE__ */ reactExports.createElement(Portal, {
    open: mergedOpen || forceRender || animatedVisible,
    autoDestroy: false,
    getContainer,
    autoLock: mask && (mergedOpen || animatedVisible)
  }, /* @__PURE__ */ reactExports.createElement(RefDrawerPopup, drawerPopupProps)));
};
const DrawerPanel = (props) => {
  var _a, _b;
  const {
    prefixCls,
    title,
    footer,
    extra,
    loading,
    onClose,
    headerStyle,
    bodyStyle,
    footerStyle,
    children,
    classNames: drawerClassNames,
    styles: drawerStyles
  } = props;
  const drawerContext = useComponentConfig("drawer");
  const customCloseIconRender = reactExports.useCallback((icon) => /* @__PURE__ */ reactExports.createElement("button", {
    type: "button",
    onClick: onClose,
    className: `${prefixCls}-close`
  }, icon), [onClose]);
  const [mergedClosable, mergedCloseIcon] = useClosable(pickClosable(props), pickClosable(drawerContext), {
    closable: true,
    closeIconRender: customCloseIconRender
  });
  const headerNode = reactExports.useMemo(() => {
    var _a2, _b2;
    if (!title && !mergedClosable) {
      return null;
    }
    return /* @__PURE__ */ reactExports.createElement("div", {
      style: Object.assign(Object.assign(Object.assign({}, (_a2 = drawerContext.styles) === null || _a2 === void 0 ? void 0 : _a2.header), headerStyle), drawerStyles === null || drawerStyles === void 0 ? void 0 : drawerStyles.header),
      className: classNames(`${prefixCls}-header`, {
        [`${prefixCls}-header-close-only`]: mergedClosable && !title && !extra
      }, (_b2 = drawerContext.classNames) === null || _b2 === void 0 ? void 0 : _b2.header, drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.header)
    }, /* @__PURE__ */ reactExports.createElement("div", {
      className: `${prefixCls}-header-title`
    }, mergedCloseIcon, title && /* @__PURE__ */ reactExports.createElement("div", {
      className: `${prefixCls}-title`
    }, title)), extra && /* @__PURE__ */ reactExports.createElement("div", {
      className: `${prefixCls}-extra`
    }, extra));
  }, [mergedClosable, mergedCloseIcon, extra, headerStyle, prefixCls, title]);
  const footerNode = reactExports.useMemo(() => {
    var _a2, _b2;
    if (!footer) {
      return null;
    }
    const footerClassName = `${prefixCls}-footer`;
    return /* @__PURE__ */ reactExports.createElement("div", {
      className: classNames(footerClassName, (_a2 = drawerContext.classNames) === null || _a2 === void 0 ? void 0 : _a2.footer, drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.footer),
      style: Object.assign(Object.assign(Object.assign({}, (_b2 = drawerContext.styles) === null || _b2 === void 0 ? void 0 : _b2.footer), footerStyle), drawerStyles === null || drawerStyles === void 0 ? void 0 : drawerStyles.footer)
    }, footer);
  }, [footer, footerStyle, prefixCls]);
  return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, headerNode, /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-body`, drawerClassNames === null || drawerClassNames === void 0 ? void 0 : drawerClassNames.body, (_a = drawerContext.classNames) === null || _a === void 0 ? void 0 : _a.body),
    style: Object.assign(Object.assign(Object.assign({}, (_b = drawerContext.styles) === null || _b === void 0 ? void 0 : _b.body), bodyStyle), drawerStyles === null || drawerStyles === void 0 ? void 0 : drawerStyles.body)
  }, loading ? /* @__PURE__ */ reactExports.createElement(Skeleton, {
    active: true,
    title: false,
    paragraph: {
      rows: 5
    },
    className: `${prefixCls}-body-skeleton`
  }) : children), footerNode);
};
const getMoveTranslate = (direction) => {
  const value = "100%";
  return {
    left: `translateX(-${value})`,
    right: `translateX(${value})`,
    top: `translateY(-${value})`,
    bottom: `translateY(${value})`
  }[direction];
};
const getEnterLeaveStyle = (startStyle, endStyle) => ({
  "&-enter, &-appear": Object.assign(Object.assign({}, startStyle), {
    "&-active": endStyle
  }),
  "&-leave": Object.assign(Object.assign({}, endStyle), {
    "&-active": startStyle
  })
});
const getFadeStyle = (from, duration) => Object.assign({
  "&-enter, &-appear, &-leave": {
    "&-start": {
      transition: "none"
    },
    "&-active": {
      transition: `all ${duration}`
    }
  }
}, getEnterLeaveStyle({
  opacity: from
}, {
  opacity: 1
}));
const getPanelMotionStyles = (direction, duration) => [getFadeStyle(0.7, duration), getEnterLeaveStyle({
  transform: getMoveTranslate(direction)
}, {
  transform: "none"
})];
const genMotionStyle = (token) => {
  const {
    componentCls,
    motionDurationSlow
  } = token;
  return {
    [componentCls]: {
      // ======================== Mask ========================
      [`${componentCls}-mask-motion`]: getFadeStyle(0, motionDurationSlow),
      // ======================= Panel ========================
      [`${componentCls}-panel-motion`]: ["left", "right", "top", "bottom"].reduce((obj, direction) => Object.assign(Object.assign({}, obj), {
        [`&-${direction}`]: getPanelMotionStyles(direction, motionDurationSlow)
      }), {})
    }
  };
};
const genDrawerStyle = (token) => {
  const {
    borderRadiusSM,
    componentCls,
    zIndexPopup,
    colorBgMask,
    colorBgElevated,
    motionDurationSlow,
    motionDurationMid,
    paddingXS,
    padding,
    paddingLG,
    fontSizeLG,
    lineHeightLG,
    lineWidth,
    lineType,
    colorSplit,
    marginXS,
    colorIcon,
    colorIconHover,
    colorBgTextHover,
    colorBgTextActive,
    colorText,
    fontWeightStrong,
    footerPaddingBlock,
    footerPaddingInline,
    calc
  } = token;
  const wrapperCls = `${componentCls}-content-wrapper`;
  return {
    [componentCls]: {
      position: "fixed",
      inset: 0,
      zIndex: zIndexPopup,
      pointerEvents: "none",
      color: colorText,
      "&-pure": {
        position: "relative",
        background: colorBgElevated,
        display: "flex",
        flexDirection: "column",
        [`&${componentCls}-left`]: {
          boxShadow: token.boxShadowDrawerLeft
        },
        [`&${componentCls}-right`]: {
          boxShadow: token.boxShadowDrawerRight
        },
        [`&${componentCls}-top`]: {
          boxShadow: token.boxShadowDrawerUp
        },
        [`&${componentCls}-bottom`]: {
          boxShadow: token.boxShadowDrawerDown
        }
      },
      "&-inline": {
        position: "absolute"
      },
      // ====================== Mask ======================
      [`${componentCls}-mask`]: {
        position: "absolute",
        inset: 0,
        zIndex: zIndexPopup,
        background: colorBgMask,
        pointerEvents: "auto"
      },
      // ==================== Content =====================
      [wrapperCls]: {
        position: "absolute",
        zIndex: zIndexPopup,
        maxWidth: "100vw",
        transition: `all ${motionDurationSlow}`,
        "&-hidden": {
          display: "none"
        }
      },
      // Placement
      [`&-left > ${wrapperCls}`]: {
        top: 0,
        bottom: 0,
        left: {
          _skip_check_: true,
          value: 0
        },
        boxShadow: token.boxShadowDrawerLeft
      },
      [`&-right > ${wrapperCls}`]: {
        top: 0,
        right: {
          _skip_check_: true,
          value: 0
        },
        bottom: 0,
        boxShadow: token.boxShadowDrawerRight
      },
      [`&-top > ${wrapperCls}`]: {
        top: 0,
        insetInline: 0,
        boxShadow: token.boxShadowDrawerUp
      },
      [`&-bottom > ${wrapperCls}`]: {
        bottom: 0,
        insetInline: 0,
        boxShadow: token.boxShadowDrawerDown
      },
      [`${componentCls}-content`]: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        overflow: "auto",
        background: colorBgElevated,
        pointerEvents: "auto"
      },
      // Header
      [`${componentCls}-header`]: {
        display: "flex",
        flex: 0,
        alignItems: "center",
        padding: `${unit(padding)} ${unit(paddingLG)}`,
        fontSize: fontSizeLG,
        lineHeight: lineHeightLG,
        borderBottom: `${unit(lineWidth)} ${lineType} ${colorSplit}`,
        "&-title": {
          display: "flex",
          flex: 1,
          alignItems: "center",
          minWidth: 0,
          minHeight: 0
        }
      },
      [`${componentCls}-extra`]: {
        flex: "none"
      },
      [`${componentCls}-close`]: Object.assign({
        display: "inline-flex",
        width: calc(fontSizeLG).add(paddingXS).equal(),
        height: calc(fontSizeLG).add(paddingXS).equal(),
        borderRadius: borderRadiusSM,
        justifyContent: "center",
        alignItems: "center",
        marginInlineEnd: marginXS,
        color: colorIcon,
        fontWeight: fontWeightStrong,
        fontSize: fontSizeLG,
        fontStyle: "normal",
        lineHeight: 1,
        textAlign: "center",
        textTransform: "none",
        textDecoration: "none",
        background: "transparent",
        border: 0,
        cursor: "pointer",
        transition: `all ${motionDurationMid}`,
        textRendering: "auto",
        "&:hover": {
          color: colorIconHover,
          backgroundColor: colorBgTextHover,
          textDecoration: "none"
        },
        "&:active": {
          backgroundColor: colorBgTextActive
        }
      }, genFocusStyle(token)),
      [`${componentCls}-title`]: {
        flex: 1,
        margin: 0,
        fontWeight: token.fontWeightStrong,
        fontSize: fontSizeLG,
        lineHeight: lineHeightLG
      },
      // Body
      [`${componentCls}-body`]: {
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        padding: paddingLG,
        overflow: "auto",
        [`${componentCls}-body-skeleton`]: {
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center"
        }
      },
      // Footer
      [`${componentCls}-footer`]: {
        flexShrink: 0,
        padding: `${unit(footerPaddingBlock)} ${unit(footerPaddingInline)}`,
        borderTop: `${unit(lineWidth)} ${lineType} ${colorSplit}`
      },
      // ====================== RTL =======================
      "&-rtl": {
        direction: "rtl"
      }
    }
  };
};
const prepareComponentToken$1 = (token) => ({
  zIndexPopup: token.zIndexPopupBase,
  footerPaddingBlock: token.paddingXS,
  footerPaddingInline: token.padding
});
const useStyle$1 = genStyleHooks("Drawer", (token) => {
  const drawerToken = merge(token, {});
  return [genDrawerStyle(drawerToken), genMotionStyle(drawerToken)];
}, prepareComponentToken$1);
var __rest$5 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const defaultPushState = {
  distance: 180
};
const Drawer = (props) => {
  const {
    rootClassName,
    width,
    height,
    size = "default",
    mask = true,
    push = defaultPushState,
    open,
    afterOpenChange,
    onClose,
    prefixCls: customizePrefixCls,
    getContainer: customizeGetContainer,
    panelRef = null,
    style,
    className,
    // Deprecated
    visible,
    afterVisibleChange,
    maskStyle,
    drawerStyle,
    contentWrapperStyle,
    destroyOnClose,
    destroyOnHidden
  } = props, rest = __rest$5(props, ["rootClassName", "width", "height", "size", "mask", "push", "open", "afterOpenChange", "onClose", "prefixCls", "getContainer", "panelRef", "style", "className", "visible", "afterVisibleChange", "maskStyle", "drawerStyle", "contentWrapperStyle", "destroyOnClose", "destroyOnHidden"]);
  const {
    getPopupContainer,
    getPrefixCls,
    direction,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles
  } = useComponentConfig("drawer");
  const prefixCls = getPrefixCls("drawer", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle$1(prefixCls);
  const getContainer = (
    // 有可能为 false，所以不能直接判断
    customizeGetContainer === void 0 && getPopupContainer ? () => getPopupContainer(document.body) : customizeGetContainer
  );
  const drawerClassName = classNames({
    "no-mask": !mask,
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, rootClassName, hashId, cssVarCls);
  const mergedWidth = reactExports.useMemo(() => width !== null && width !== void 0 ? width : size === "large" ? 736 : 378, [width, size]);
  const mergedHeight = reactExports.useMemo(() => height !== null && height !== void 0 ? height : size === "large" ? 736 : 378, [height, size]);
  const maskMotion = {
    motionName: getTransitionName(prefixCls, "mask-motion"),
    motionAppear: true,
    motionEnter: true,
    motionLeave: true,
    motionDeadline: 500
  };
  const panelMotion = (motionPlacement) => ({
    motionName: getTransitionName(prefixCls, `panel-motion-${motionPlacement}`),
    motionAppear: true,
    motionEnter: true,
    motionLeave: true,
    motionDeadline: 500
  });
  const innerPanelRef = usePanelRef();
  const mergedPanelRef = composeRef(panelRef, innerPanelRef);
  const [zIndex, contextZIndex] = useZIndex("Drawer", rest.zIndex);
  const {
    classNames: propClassNames = {},
    styles: propStyles = {}
  } = rest;
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement(ContextIsolator, {
    form: true,
    space: true
  }, /* @__PURE__ */ reactExports.createElement(zIndexContext.Provider, {
    value: contextZIndex
  }, /* @__PURE__ */ reactExports.createElement(Drawer$1, Object.assign({
    prefixCls,
    onClose,
    maskMotion,
    motion: panelMotion
  }, rest, {
    classNames: {
      mask: classNames(propClassNames.mask, contextClassNames.mask),
      content: classNames(propClassNames.content, contextClassNames.content),
      wrapper: classNames(propClassNames.wrapper, contextClassNames.wrapper)
    },
    styles: {
      mask: Object.assign(Object.assign(Object.assign({}, propStyles.mask), maskStyle), contextStyles.mask),
      content: Object.assign(Object.assign(Object.assign({}, propStyles.content), drawerStyle), contextStyles.content),
      wrapper: Object.assign(Object.assign(Object.assign({}, propStyles.wrapper), contentWrapperStyle), contextStyles.wrapper)
    },
    open: open !== null && open !== void 0 ? open : visible,
    mask,
    push,
    width: mergedWidth,
    height: mergedHeight,
    style: Object.assign(Object.assign({}, contextStyle), style),
    className: classNames(contextClassName, className),
    rootClassName: drawerClassName,
    getContainer,
    afterOpenChange: afterOpenChange !== null && afterOpenChange !== void 0 ? afterOpenChange : afterVisibleChange,
    panelRef: mergedPanelRef,
    zIndex,
    // TODO: In the future, destroyOnClose in rc-drawer needs to be upgrade to destroyOnHidden
    destroyOnClose: destroyOnHidden !== null && destroyOnHidden !== void 0 ? destroyOnHidden : destroyOnClose
  }), /* @__PURE__ */ reactExports.createElement(DrawerPanel, Object.assign({
    prefixCls
  }, rest, {
    onClose
  }))))));
};
const PurePanel = (props) => {
  const {
    prefixCls: customizePrefixCls,
    style,
    className,
    placement = "right"
  } = props, restProps = __rest$5(props, ["prefixCls", "style", "className", "placement"]);
  const {
    getPrefixCls
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("drawer", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle$1(prefixCls);
  const cls = classNames(prefixCls, `${prefixCls}-pure`, `${prefixCls}-${placement}`, hashId, cssVarCls, className);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("div", {
    className: cls,
    style
  }, /* @__PURE__ */ reactExports.createElement(DrawerPanel, Object.assign({
    prefixCls
  }, restProps))));
};
Drawer._InternalPanelDoNotUseOrYouWillBeFired = PurePanel;
const toList$1 = (candidate, skipEmpty = false) => {
  if (skipEmpty && (candidate === void 0 || candidate === null)) {
    return [];
  }
  return Array.isArray(candidate) ? candidate : [candidate];
};
var EditOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zm67.4-174.4L687.8 215l73.3 73.3-362.7 362.6-88.9 15.7 15.6-89zM880 836H144c-17.7 0-32 14.3-32 32v36c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-36c0-17.7-14.3-32-32-32z" } }] }, "name": "edit", "theme": "outlined" };
var EditOutlined = function EditOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: EditOutlined$1
  }));
};
var RefIcon$1 = /* @__PURE__ */ reactExports.forwardRef(EditOutlined);
var EnterOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M864 170h-60c-4.4 0-8 3.6-8 8v518H310v-73c0-6.7-7.8-10.5-13-6.3l-141.9 112a8 8 0 000 12.6l141.9 112c5.3 4.2 13 .4 13-6.3v-75h498c35.3 0 64-28.7 64-64V178c0-4.4-3.6-8-8-8z" } }] }, "name": "enter", "theme": "outlined" };
var EnterOutlined = function EnterOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon, _extends({}, props, {
    ref,
    icon: EnterOutlined$1
  }));
};
var RefIcon = /* @__PURE__ */ reactExports.forwardRef(EnterOutlined);
const getTitleStyle = (fontSize, lineHeight, color, token) => {
  const {
    titleMarginBottom,
    fontWeightStrong
  } = token;
  return {
    marginBottom: titleMarginBottom,
    color,
    fontWeight: fontWeightStrong,
    fontSize,
    lineHeight
  };
};
const getTitleStyles = (token) => {
  const headings = [1, 2, 3, 4, 5];
  const styles = {};
  headings.forEach((headingLevel) => {
    styles[`
      h${headingLevel}&,
      div&-h${headingLevel},
      div&-h${headingLevel} > textarea,
      h${headingLevel}
    `] = getTitleStyle(token[`fontSizeHeading${headingLevel}`], token[`lineHeightHeading${headingLevel}`], token.colorTextHeading, token);
  });
  return styles;
};
const getLinkStyles = (token) => {
  const {
    componentCls
  } = token;
  return {
    "a&, a": Object.assign(Object.assign({}, operationUnit(token)), {
      userSelect: "text",
      [`&[disabled], &${componentCls}-disabled`]: {
        color: token.colorTextDisabled,
        cursor: "not-allowed",
        "&:active, &:hover": {
          color: token.colorTextDisabled
        },
        "&:active": {
          pointerEvents: "none"
        }
      }
    })
  };
};
const getResetStyles = (token) => ({
  code: {
    margin: "0 0.2em",
    paddingInline: "0.4em",
    paddingBlock: "0.2em 0.1em",
    fontSize: "85%",
    fontFamily: token.fontFamilyCode,
    background: "rgba(150, 150, 150, 0.1)",
    border: "1px solid rgba(100, 100, 100, 0.2)",
    borderRadius: 3
  },
  kbd: {
    margin: "0 0.2em",
    paddingInline: "0.4em",
    paddingBlock: "0.15em 0.1em",
    fontSize: "90%",
    fontFamily: token.fontFamilyCode,
    background: "rgba(150, 150, 150, 0.06)",
    border: "1px solid rgba(100, 100, 100, 0.2)",
    borderBottomWidth: 2,
    borderRadius: 3
  },
  mark: {
    padding: 0,
    // FIXME hardcode in v4
    backgroundColor: gold[2]
  },
  "u, ins": {
    textDecoration: "underline",
    textDecorationSkipInk: "auto"
  },
  "s, del": {
    textDecoration: "line-through"
  },
  strong: {
    fontWeight: token.fontWeightStrong
  },
  // list
  "ul, ol": {
    marginInline: 0,
    marginBlock: "0 1em",
    padding: 0,
    li: {
      marginInline: "20px 0",
      marginBlock: 0,
      paddingInline: "4px 0",
      paddingBlock: 0
    }
  },
  ul: {
    listStyleType: "circle",
    ul: {
      listStyleType: "disc"
    }
  },
  ol: {
    listStyleType: "decimal"
  },
  // pre & block
  "pre, blockquote": {
    margin: "1em 0"
  },
  pre: {
    padding: "0.4em 0.6em",
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    background: "rgba(150, 150, 150, 0.1)",
    border: "1px solid rgba(100, 100, 100, 0.2)",
    borderRadius: 3,
    fontFamily: token.fontFamilyCode,
    // Compatible for marked
    code: {
      display: "inline",
      margin: 0,
      padding: 0,
      fontSize: "inherit",
      fontFamily: "inherit",
      background: "transparent",
      border: 0
    }
  },
  blockquote: {
    paddingInline: "0.6em 0",
    paddingBlock: 0,
    borderInlineStart: "4px solid rgba(100, 100, 100, 0.2)",
    opacity: 0.85
  }
});
const getEditableStyles = (token) => {
  const {
    componentCls,
    paddingSM
  } = token;
  const inputShift = paddingSM;
  return {
    "&-edit-content": {
      position: "relative",
      "div&": {
        insetInlineStart: token.calc(token.paddingSM).mul(-1).equal(),
        insetBlockStart: token.calc(inputShift).div(-2).add(1).equal(),
        marginBottom: token.calc(inputShift).div(2).sub(2).equal()
      },
      [`${componentCls}-edit-content-confirm`]: {
        position: "absolute",
        insetInlineEnd: token.calc(token.marginXS).add(2).equal(),
        insetBlockEnd: token.marginXS,
        color: token.colorIcon,
        // default style
        fontWeight: "normal",
        fontSize: token.fontSize,
        fontStyle: "normal",
        pointerEvents: "none"
      },
      textarea: {
        margin: "0!important",
        // Fix Editable Textarea flash in Firefox
        MozTransition: "none",
        height: "1em"
      }
    }
  };
};
const getCopyableStyles = (token) => ({
  [`${token.componentCls}-copy-success`]: {
    [`
    &,
    &:hover,
    &:focus`]: {
      color: token.colorSuccess
    }
  },
  [`${token.componentCls}-copy-icon-only`]: {
    marginInlineStart: 0
  }
});
const getEllipsisStyles = () => ({
  [`
  a&-ellipsis,
  span&-ellipsis
  `]: {
    display: "inline-block",
    maxWidth: "100%"
  },
  "&-ellipsis-single-line": {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    // https://blog.csdn.net/iefreer/article/details/50421025
    "a&, span&": {
      verticalAlign: "bottom"
    },
    "> code": {
      paddingBlock: 0,
      maxWidth: "calc(100% - 1.2em)",
      display: "inline-block",
      overflow: "hidden",
      textOverflow: "ellipsis",
      verticalAlign: "bottom",
      // https://github.com/ant-design/ant-design/issues/45953
      boxSizing: "content-box"
    }
  },
  "&-ellipsis-multiple-line": {
    display: "-webkit-box",
    overflow: "hidden",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical"
  }
});
const genTypographyStyle = (token) => {
  const {
    componentCls,
    titleMarginTop
  } = token;
  return {
    [componentCls]: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({
      color: token.colorText,
      wordBreak: "break-word",
      lineHeight: token.lineHeight,
      [`&${componentCls}-secondary`]: {
        color: token.colorTextDescription
      },
      [`&${componentCls}-success`]: {
        color: token.colorSuccessText
      },
      [`&${componentCls}-warning`]: {
        color: token.colorWarningText
      },
      [`&${componentCls}-danger`]: {
        color: token.colorErrorText,
        "a&:active, a&:focus": {
          color: token.colorErrorTextActive
        },
        "a&:hover": {
          color: token.colorErrorTextHover
        }
      },
      [`&${componentCls}-disabled`]: {
        color: token.colorTextDisabled,
        cursor: "not-allowed",
        userSelect: "none"
      },
      [`
        div&,
        p
      `]: {
        marginBottom: "1em"
      }
    }, getTitleStyles(token)), {
      [`
      & + h1${componentCls},
      & + h2${componentCls},
      & + h3${componentCls},
      & + h4${componentCls},
      & + h5${componentCls}
      `]: {
        marginTop: titleMarginTop
      },
      [`
      div,
      ul,
      li,
      p,
      h1,
      h2,
      h3,
      h4,
      h5`]: {
        [`
        + h1,
        + h2,
        + h3,
        + h4,
        + h5
        `]: {
          marginTop: titleMarginTop
        }
      }
    }), getResetStyles(token)), getLinkStyles(token)), {
      // Operation
      [`
        ${componentCls}-expand,
        ${componentCls}-collapse,
        ${componentCls}-edit,
        ${componentCls}-copy
      `]: Object.assign(Object.assign({}, operationUnit(token)), {
        marginInlineStart: token.marginXXS
      })
    }), getEditableStyles(token)), getCopyableStyles(token)), getEllipsisStyles()), {
      "&-rtl": {
        direction: "rtl"
      }
    })
  };
};
const prepareComponentToken = () => ({
  titleMarginTop: "1.2em",
  titleMarginBottom: "0.5em"
});
const useStyle = genStyleHooks("Typography", genTypographyStyle, prepareComponentToken);
const Editable = (props) => {
  const {
    prefixCls,
    "aria-label": ariaLabel,
    className,
    style,
    direction,
    maxLength,
    autoSize = true,
    value,
    onSave,
    onCancel,
    onEnd,
    component,
    enterIcon = /* @__PURE__ */ reactExports.createElement(RefIcon, null)
  } = props;
  const ref = reactExports.useRef(null);
  const inComposition = reactExports.useRef(false);
  const lastKeyCode = reactExports.useRef(null);
  const [current, setCurrent] = reactExports.useState(value);
  reactExports.useEffect(() => {
    setCurrent(value);
  }, [value]);
  reactExports.useEffect(() => {
    var _a;
    if ((_a = ref.current) === null || _a === void 0 ? void 0 : _a.resizableTextArea) {
      const {
        textArea
      } = ref.current.resizableTextArea;
      textArea.focus();
      const {
        length
      } = textArea.value;
      textArea.setSelectionRange(length, length);
    }
  }, []);
  const onChange = ({
    target
  }) => {
    setCurrent(target.value.replace(/[\n\r]/g, ""));
  };
  const onCompositionStart = () => {
    inComposition.current = true;
  };
  const onCompositionEnd = () => {
    inComposition.current = false;
  };
  const onKeyDown = ({
    keyCode
  }) => {
    if (inComposition.current) return;
    lastKeyCode.current = keyCode;
  };
  const confirmChange = () => {
    onSave(current.trim());
  };
  const onKeyUp = ({
    keyCode,
    ctrlKey,
    altKey,
    metaKey,
    shiftKey
  }) => {
    if (lastKeyCode.current !== keyCode || inComposition.current || ctrlKey || altKey || metaKey || shiftKey) {
      return;
    }
    if (keyCode === KeyCode.ENTER) {
      confirmChange();
      onEnd === null || onEnd === void 0 ? void 0 : onEnd();
    } else if (keyCode === KeyCode.ESC) {
      onCancel();
    }
  };
  const onBlur = () => {
    confirmChange();
  };
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  const textAreaClassName = classNames(prefixCls, `${prefixCls}-edit-content`, {
    [`${prefixCls}-rtl`]: direction === "rtl",
    [`${prefixCls}-${component}`]: !!component
  }, className, hashId, cssVarCls);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("div", {
    className: textAreaClassName,
    style
  }, /* @__PURE__ */ reactExports.createElement(TextArea, {
    ref,
    maxLength,
    value: current,
    onChange,
    onKeyDown,
    onKeyUp,
    onCompositionStart,
    onCompositionEnd,
    onBlur,
    "aria-label": ariaLabel,
    rows: 1,
    autoSize
  }), enterIcon !== null ? cloneElement(enterIcon, {
    className: `${prefixCls}-edit-content-confirm`
  }) : null));
};
var toggleSelection;
var hasRequiredToggleSelection;
function requireToggleSelection() {
  if (hasRequiredToggleSelection) return toggleSelection;
  hasRequiredToggleSelection = 1;
  toggleSelection = function() {
    var selection = document.getSelection();
    if (!selection.rangeCount) {
      return function() {
      };
    }
    var active = document.activeElement;
    var ranges = [];
    for (var i = 0; i < selection.rangeCount; i++) {
      ranges.push(selection.getRangeAt(i));
    }
    switch (active.tagName.toUpperCase()) {
      // .toUpperCase handles XHTML
      case "INPUT":
      case "TEXTAREA":
        active.blur();
        break;
      default:
        active = null;
        break;
    }
    selection.removeAllRanges();
    return function() {
      selection.type === "Caret" && selection.removeAllRanges();
      if (!selection.rangeCount) {
        ranges.forEach(function(range) {
          selection.addRange(range);
        });
      }
      active && active.focus();
    };
  };
  return toggleSelection;
}
var copyToClipboard;
var hasRequiredCopyToClipboard;
function requireCopyToClipboard() {
  if (hasRequiredCopyToClipboard) return copyToClipboard;
  hasRequiredCopyToClipboard = 1;
  var deselectCurrent = requireToggleSelection();
  var clipboardToIE11Formatting = {
    "text/plain": "Text",
    "text/html": "Url",
    "default": "Text"
  };
  var defaultMessage = "Copy to clipboard: #{key}, Enter";
  function format(message) {
    var copyKey = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
    return message.replace(/#{\s*key\s*}/g, copyKey);
  }
  function copy2(text, options) {
    var debug, message, reselectPrevious, range, selection, mark, success = false;
    if (!options) {
      options = {};
    }
    debug = options.debug || false;
    try {
      reselectPrevious = deselectCurrent();
      range = document.createRange();
      selection = document.getSelection();
      mark = document.createElement("span");
      mark.textContent = text;
      mark.ariaHidden = "true";
      mark.style.all = "unset";
      mark.style.position = "fixed";
      mark.style.top = 0;
      mark.style.clip = "rect(0, 0, 0, 0)";
      mark.style.whiteSpace = "pre";
      mark.style.webkitUserSelect = "text";
      mark.style.MozUserSelect = "text";
      mark.style.msUserSelect = "text";
      mark.style.userSelect = "text";
      mark.addEventListener("copy", function(e) {
        e.stopPropagation();
        if (options.format) {
          e.preventDefault();
          if (typeof e.clipboardData === "undefined") {
            debug && console.warn("unable to use e.clipboardData");
            debug && console.warn("trying IE specific stuff");
            window.clipboardData.clearData();
            var format2 = clipboardToIE11Formatting[options.format] || clipboardToIE11Formatting["default"];
            window.clipboardData.setData(format2, text);
          } else {
            e.clipboardData.clearData();
            e.clipboardData.setData(options.format, text);
          }
        }
        if (options.onCopy) {
          e.preventDefault();
          options.onCopy(e.clipboardData);
        }
      });
      document.body.appendChild(mark);
      range.selectNodeContents(mark);
      selection.addRange(range);
      var successful = document.execCommand("copy");
      if (!successful) {
        throw new Error("copy command was unsuccessful");
      }
      success = true;
    } catch (err) {
      debug && console.error("unable to copy using execCommand: ", err);
      debug && console.warn("trying IE specific stuff");
      try {
        window.clipboardData.setData(options.format || "text", text);
        options.onCopy && options.onCopy(window.clipboardData);
        success = true;
      } catch (err2) {
        debug && console.error("unable to copy using clipboardData: ", err2);
        debug && console.error("falling back to prompt");
        message = format("message" in options ? options.message : defaultMessage);
        window.prompt(message, text);
      }
    } finally {
      if (selection) {
        if (typeof selection.removeRange == "function") {
          selection.removeRange(range);
        } else {
          selection.removeAllRanges();
        }
      }
      if (mark) {
        document.body.removeChild(mark);
      }
      reselectPrevious();
    }
    return success;
  }
  copyToClipboard = copy2;
  return copyToClipboard;
}
var copyToClipboardExports = requireCopyToClipboard();
const copy = /* @__PURE__ */ getDefaultExportFromCjs(copyToClipboardExports);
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
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
const useCopyClick = ({
  copyConfig,
  children
}) => {
  const [copied, setCopied] = reactExports.useState(false);
  const [copyLoading, setCopyLoading] = reactExports.useState(false);
  const copyIdRef = reactExports.useRef(null);
  const cleanCopyId = () => {
    if (copyIdRef.current) {
      clearTimeout(copyIdRef.current);
    }
  };
  const copyOptions = {};
  if (copyConfig.format) {
    copyOptions.format = copyConfig.format;
  }
  reactExports.useEffect(() => cleanCopyId, []);
  const onClick = useEvent((e) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    e === null || e === void 0 ? void 0 : e.preventDefault();
    e === null || e === void 0 ? void 0 : e.stopPropagation();
    setCopyLoading(true);
    try {
      const text = typeof copyConfig.text === "function" ? yield copyConfig.text() : copyConfig.text;
      copy(text || toList$1(children, true).join("") || "", copyOptions);
      setCopyLoading(false);
      setCopied(true);
      cleanCopyId();
      copyIdRef.current = setTimeout(() => {
        setCopied(false);
      }, 3e3);
      (_a = copyConfig.onCopy) === null || _a === void 0 ? void 0 : _a.call(copyConfig, e);
    } catch (error) {
      setCopyLoading(false);
      throw error;
    }
  }));
  return {
    copied,
    copyLoading,
    onClick
  };
};
function useMergedConfig(propConfig, templateConfig) {
  return reactExports.useMemo(() => {
    const support = !!propConfig;
    return [support, Object.assign(Object.assign({}, templateConfig), support && typeof propConfig === "object" ? propConfig : null)];
  }, [propConfig]);
}
const usePrevious = (value) => {
  const ref = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    ref.current = value;
  });
  return ref.current;
};
const useTooltipProps = (tooltip, editConfigText, children) => reactExports.useMemo(() => {
  if (tooltip === true) {
    return {
      title: editConfigText !== null && editConfigText !== void 0 ? editConfigText : children
    };
  }
  if (/* @__PURE__ */ reactExports.isValidElement(tooltip)) {
    return {
      title: tooltip
    };
  }
  if (typeof tooltip === "object") {
    return Object.assign({
      title: editConfigText !== null && editConfigText !== void 0 ? editConfigText : children
    }, tooltip);
  }
  return {
    title: tooltip
  };
}, [tooltip, editConfigText, children]);
var __rest$4 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Typography$1 = /* @__PURE__ */ reactExports.forwardRef((props, ref) => {
  const {
    prefixCls: customizePrefixCls,
    component: Component = "article",
    className,
    rootClassName,
    setContentRef,
    children,
    direction: typographyDirection,
    style
  } = props, restProps = __rest$4(props, ["prefixCls", "component", "className", "rootClassName", "setContentRef", "children", "direction", "style"]);
  const {
    getPrefixCls,
    direction: contextDirection,
    className: contextClassName,
    style: contextStyle
  } = useComponentConfig("typography");
  const direction = typographyDirection !== null && typographyDirection !== void 0 ? typographyDirection : contextDirection;
  const mergedRef = setContentRef ? composeRef(ref, setContentRef) : ref;
  const prefixCls = getPrefixCls("typography", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  const componentClassName = classNames(prefixCls, contextClassName, {
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, className, rootClassName, hashId, cssVarCls);
  const mergedStyle = Object.assign(Object.assign({}, contextStyle), style);
  return wrapCSSVar(
    // @ts-expect-error: Expression produces a union type that is too complex to represent.
    /* @__PURE__ */ reactExports.createElement(Component, Object.assign({
      className: componentClassName,
      style: mergedStyle,
      ref: mergedRef
    }, restProps), children)
  );
});
function toList(val) {
  if (val === false) {
    return [false, false];
  }
  return Array.isArray(val) ? val : [val];
}
function getNode(dom, defaultNode, needDom) {
  if (dom === true || dom === void 0) {
    return defaultNode;
  }
  return dom || needDom && defaultNode;
}
function isEleEllipsis(ele) {
  const childDiv = document.createElement("em");
  ele.appendChild(childDiv);
  const rect = ele.getBoundingClientRect();
  const childRect = childDiv.getBoundingClientRect();
  ele.removeChild(childDiv);
  return (
    // Horizontal out of range
    rect.left > childRect.left || childRect.right > rect.right || // Vertical out of range
    rect.top > childRect.top || childRect.bottom > rect.bottom
  );
}
const isValidText = (val) => ["string", "number"].includes(typeof val);
const CopyBtn = ({
  prefixCls,
  copied,
  locale,
  iconOnly,
  tooltips,
  icon,
  tabIndex,
  onCopy,
  loading: btnLoading
}) => {
  const tooltipNodes = toList(tooltips);
  const iconNodes = toList(icon);
  const {
    copied: copiedText,
    copy: copyText
  } = locale !== null && locale !== void 0 ? locale : {};
  const systemStr = copied ? copiedText : copyText;
  const copyTitle = getNode(tooltipNodes[copied ? 1 : 0], systemStr);
  const ariaLabel = typeof copyTitle === "string" ? copyTitle : systemStr;
  return /* @__PURE__ */ reactExports.createElement(Tooltip, {
    title: copyTitle
  }, /* @__PURE__ */ reactExports.createElement("button", {
    type: "button",
    className: classNames(`${prefixCls}-copy`, {
      [`${prefixCls}-copy-success`]: copied,
      [`${prefixCls}-copy-icon-only`]: iconOnly
    }),
    onClick: onCopy,
    "aria-label": ariaLabel,
    tabIndex
  }, copied ? getNode(iconNodes[1], /* @__PURE__ */ reactExports.createElement(RefIcon$2, null), true) : getNode(iconNodes[0], btnLoading ? /* @__PURE__ */ reactExports.createElement(RefIcon$3, null) : /* @__PURE__ */ reactExports.createElement(RefIcon$4, null), true)));
};
const MeasureText = /* @__PURE__ */ reactExports.forwardRef(({
  style,
  children
}, ref) => {
  const spanRef = reactExports.useRef(null);
  reactExports.useImperativeHandle(ref, () => ({
    isExceed: () => {
      const span = spanRef.current;
      return span.scrollHeight > span.clientHeight;
    },
    getHeight: () => spanRef.current.clientHeight
  }));
  return /* @__PURE__ */ reactExports.createElement("span", {
    "aria-hidden": true,
    ref: spanRef,
    style: Object.assign({
      position: "fixed",
      display: "block",
      left: 0,
      top: 0,
      pointerEvents: "none",
      backgroundColor: "rgba(255, 0, 0, 0.65)"
    }, style)
  }, children);
});
const getNodesLen = (nodeList) => nodeList.reduce((totalLen, node) => totalLen + (isValidText(node) ? String(node).length : 1), 0);
function sliceNodes(nodeList, len) {
  let currLen = 0;
  const currentNodeList = [];
  for (let i = 0; i < nodeList.length; i += 1) {
    if (currLen === len) {
      return currentNodeList;
    }
    const node = nodeList[i];
    const canCut = isValidText(node);
    const nodeLen = canCut ? String(node).length : 1;
    const nextLen = currLen + nodeLen;
    if (nextLen > len) {
      const restLen = len - currLen;
      currentNodeList.push(String(node).slice(0, restLen));
      return currentNodeList;
    }
    currentNodeList.push(node);
    currLen = nextLen;
  }
  return nodeList;
}
const STATUS_MEASURE_NONE = 0;
const STATUS_MEASURE_PREPARE = 1;
const STATUS_MEASURE_START = 2;
const STATUS_MEASURE_NEED_ELLIPSIS = 3;
const STATUS_MEASURE_NO_NEED_ELLIPSIS = 4;
const lineClipStyle = {
  display: "-webkit-box",
  overflow: "hidden",
  WebkitBoxOrient: "vertical"
};
function EllipsisMeasure(props) {
  const {
    enableMeasure,
    width,
    text,
    children,
    rows,
    expanded,
    miscDeps,
    onEllipsis
  } = props;
  const nodeList = reactExports.useMemo(() => toArray(text), [text]);
  const nodeLen = reactExports.useMemo(() => getNodesLen(nodeList), [text]);
  const fullContent = reactExports.useMemo(() => children(nodeList, false), [text]);
  const [ellipsisCutIndex, setEllipsisCutIndex] = reactExports.useState(null);
  const cutMidRef = reactExports.useRef(null);
  const measureWhiteSpaceRef = reactExports.useRef(null);
  const needEllipsisRef = reactExports.useRef(null);
  const descRowsEllipsisRef = reactExports.useRef(null);
  const symbolRowEllipsisRef = reactExports.useRef(null);
  const [canEllipsis, setCanEllipsis] = reactExports.useState(false);
  const [needEllipsis, setNeedEllipsis] = reactExports.useState(STATUS_MEASURE_NONE);
  const [ellipsisHeight, setEllipsisHeight] = reactExports.useState(0);
  const [parentWhiteSpace, setParentWhiteSpace] = reactExports.useState(null);
  useLayoutEffect(() => {
    if (enableMeasure && width && nodeLen) {
      setNeedEllipsis(STATUS_MEASURE_PREPARE);
    } else {
      setNeedEllipsis(STATUS_MEASURE_NONE);
    }
  }, [width, text, rows, enableMeasure, nodeList]);
  useLayoutEffect(() => {
    var _a, _b, _c, _d;
    if (needEllipsis === STATUS_MEASURE_PREPARE) {
      setNeedEllipsis(STATUS_MEASURE_START);
      const nextWhiteSpace = measureWhiteSpaceRef.current && getComputedStyle(measureWhiteSpaceRef.current).whiteSpace;
      setParentWhiteSpace(nextWhiteSpace);
    } else if (needEllipsis === STATUS_MEASURE_START) {
      const isOverflow = !!((_a = needEllipsisRef.current) === null || _a === void 0 ? void 0 : _a.isExceed());
      setNeedEllipsis(isOverflow ? STATUS_MEASURE_NEED_ELLIPSIS : STATUS_MEASURE_NO_NEED_ELLIPSIS);
      setEllipsisCutIndex(isOverflow ? [0, nodeLen] : null);
      setCanEllipsis(isOverflow);
      const baseRowsEllipsisHeight = ((_b = needEllipsisRef.current) === null || _b === void 0 ? void 0 : _b.getHeight()) || 0;
      const descRowsEllipsisHeight = rows === 1 ? 0 : ((_c = descRowsEllipsisRef.current) === null || _c === void 0 ? void 0 : _c.getHeight()) || 0;
      const symbolRowEllipsisHeight = ((_d = symbolRowEllipsisRef.current) === null || _d === void 0 ? void 0 : _d.getHeight()) || 0;
      const maxRowsHeight = Math.max(
        baseRowsEllipsisHeight,
        // height of rows with ellipsis
        descRowsEllipsisHeight + symbolRowEllipsisHeight
      );
      setEllipsisHeight(maxRowsHeight + 1);
      onEllipsis(isOverflow);
    }
  }, [needEllipsis]);
  const cutMidIndex = ellipsisCutIndex ? Math.ceil((ellipsisCutIndex[0] + ellipsisCutIndex[1]) / 2) : 0;
  useLayoutEffect(() => {
    var _a;
    const [minIndex, maxIndex] = ellipsisCutIndex || [0, 0];
    if (minIndex !== maxIndex) {
      const midHeight = ((_a = cutMidRef.current) === null || _a === void 0 ? void 0 : _a.getHeight()) || 0;
      const isOverflow = midHeight > ellipsisHeight;
      let targetMidIndex = cutMidIndex;
      if (maxIndex - minIndex === 1) {
        targetMidIndex = isOverflow ? minIndex : maxIndex;
      }
      setEllipsisCutIndex(isOverflow ? [minIndex, targetMidIndex] : [targetMidIndex, maxIndex]);
    }
  }, [ellipsisCutIndex, cutMidIndex]);
  const finalContent = reactExports.useMemo(() => {
    if (!enableMeasure) {
      return children(nodeList, false);
    }
    if (needEllipsis !== STATUS_MEASURE_NEED_ELLIPSIS || !ellipsisCutIndex || ellipsisCutIndex[0] !== ellipsisCutIndex[1]) {
      const content = children(nodeList, false);
      if ([STATUS_MEASURE_NO_NEED_ELLIPSIS, STATUS_MEASURE_NONE].includes(needEllipsis)) {
        return content;
      }
      return /* @__PURE__ */ reactExports.createElement("span", {
        style: Object.assign(Object.assign({}, lineClipStyle), {
          WebkitLineClamp: rows
        })
      }, content);
    }
    return children(expanded ? nodeList : sliceNodes(nodeList, ellipsisCutIndex[0]), canEllipsis);
  }, [expanded, needEllipsis, ellipsisCutIndex, nodeList].concat(_toConsumableArray(miscDeps)));
  const measureStyle = {
    width,
    margin: 0,
    padding: 0,
    whiteSpace: parentWhiteSpace === "nowrap" ? "normal" : "inherit"
  };
  return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, finalContent, needEllipsis === STATUS_MEASURE_START && /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, /* @__PURE__ */ reactExports.createElement(MeasureText, {
    style: Object.assign(Object.assign(Object.assign({}, measureStyle), lineClipStyle), {
      WebkitLineClamp: rows
    }),
    ref: needEllipsisRef
  }, fullContent), /* @__PURE__ */ reactExports.createElement(MeasureText, {
    style: Object.assign(Object.assign(Object.assign({}, measureStyle), lineClipStyle), {
      WebkitLineClamp: rows - 1
    }),
    ref: descRowsEllipsisRef
  }, fullContent), /* @__PURE__ */ reactExports.createElement(MeasureText, {
    style: Object.assign(Object.assign(Object.assign({}, measureStyle), lineClipStyle), {
      WebkitLineClamp: 1
    }),
    ref: symbolRowEllipsisRef
  }, children([], true))), needEllipsis === STATUS_MEASURE_NEED_ELLIPSIS && ellipsisCutIndex && ellipsisCutIndex[0] !== ellipsisCutIndex[1] && /* @__PURE__ */ reactExports.createElement(MeasureText, {
    style: Object.assign(Object.assign({}, measureStyle), {
      top: 400
    }),
    ref: cutMidRef
  }, children(sliceNodes(nodeList, cutMidIndex), true)), needEllipsis === STATUS_MEASURE_PREPARE && /* @__PURE__ */ reactExports.createElement("span", {
    style: {
      whiteSpace: "inherit"
    },
    ref: measureWhiteSpaceRef
  }));
}
const EllipsisTooltip = ({
  enableEllipsis,
  isEllipsis,
  children,
  tooltipProps
}) => {
  if (!(tooltipProps === null || tooltipProps === void 0 ? void 0 : tooltipProps.title) || !enableEllipsis) {
    return children;
  }
  return /* @__PURE__ */ reactExports.createElement(Tooltip, Object.assign({
    open: isEllipsis ? void 0 : false
  }, tooltipProps), children);
};
var __rest$3 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
function wrapperDecorations({
  mark,
  code,
  underline,
  delete: del,
  strong,
  keyboard,
  italic
}, content) {
  let currentContent = content;
  function wrap(tag, needed) {
    if (!needed) {
      return;
    }
    currentContent = /* @__PURE__ */ reactExports.createElement(tag, {}, currentContent);
  }
  wrap("strong", strong);
  wrap("u", underline);
  wrap("del", del);
  wrap("code", code);
  wrap("mark", mark);
  wrap("kbd", keyboard);
  wrap("i", italic);
  return currentContent;
}
const ELLIPSIS_STR = "...";
const DECORATION_PROPS = ["delete", "mark", "code", "underline", "strong", "keyboard", "italic"];
const Base = /* @__PURE__ */ reactExports.forwardRef((props, ref) => {
  var _a;
  const {
    prefixCls: customizePrefixCls,
    className,
    style,
    type,
    disabled,
    children,
    ellipsis,
    editable,
    copyable,
    component,
    title
  } = props, restProps = __rest$3(props, ["prefixCls", "className", "style", "type", "disabled", "children", "ellipsis", "editable", "copyable", "component", "title"]);
  const {
    getPrefixCls,
    direction
  } = reactExports.useContext(ConfigContext);
  const [textLocale] = useLocale("Text");
  const typographyRef = reactExports.useRef(null);
  const editIconRef = reactExports.useRef(null);
  const prefixCls = getPrefixCls("typography", customizePrefixCls);
  const textProps = omit(restProps, DECORATION_PROPS);
  const [enableEdit, editConfig] = useMergedConfig(editable);
  const [editing, setEditing] = useMergedState(false, {
    value: editConfig.editing
  });
  const {
    triggerType = ["icon"]
  } = editConfig;
  const triggerEdit = (edit) => {
    var _a2;
    if (edit) {
      (_a2 = editConfig.onStart) === null || _a2 === void 0 ? void 0 : _a2.call(editConfig);
    }
    setEditing(edit);
  };
  const prevEditing = usePrevious(editing);
  useLayoutEffect(() => {
    var _a2;
    if (!editing && prevEditing) {
      (_a2 = editIconRef.current) === null || _a2 === void 0 ? void 0 : _a2.focus();
    }
  }, [editing]);
  const onEditClick = (e) => {
    e === null || e === void 0 ? void 0 : e.preventDefault();
    triggerEdit(true);
  };
  const onEditChange = (value) => {
    var _a2;
    (_a2 = editConfig.onChange) === null || _a2 === void 0 ? void 0 : _a2.call(editConfig, value);
    triggerEdit(false);
  };
  const onEditCancel = () => {
    var _a2;
    (_a2 = editConfig.onCancel) === null || _a2 === void 0 ? void 0 : _a2.call(editConfig);
    triggerEdit(false);
  };
  const [enableCopy, copyConfig] = useMergedConfig(copyable);
  const {
    copied,
    copyLoading,
    onClick: onCopyClick
  } = useCopyClick({
    copyConfig,
    children
  });
  const [isLineClampSupport, setIsLineClampSupport] = reactExports.useState(false);
  const [isTextOverflowSupport, setIsTextOverflowSupport] = reactExports.useState(false);
  const [isJsEllipsis, setIsJsEllipsis] = reactExports.useState(false);
  const [isNativeEllipsis, setIsNativeEllipsis] = reactExports.useState(false);
  const [isNativeVisible, setIsNativeVisible] = reactExports.useState(true);
  const [enableEllipsis, ellipsisConfig] = useMergedConfig(ellipsis, {
    expandable: false,
    symbol: (isExpanded) => isExpanded ? textLocale === null || textLocale === void 0 ? void 0 : textLocale.collapse : textLocale === null || textLocale === void 0 ? void 0 : textLocale.expand
  });
  const [expanded, setExpanded] = useMergedState(ellipsisConfig.defaultExpanded || false, {
    value: ellipsisConfig.expanded
  });
  const mergedEnableEllipsis = enableEllipsis && (!expanded || ellipsisConfig.expandable === "collapsible");
  const {
    rows = 1
  } = ellipsisConfig;
  const needMeasureEllipsis = reactExports.useMemo(() => (
    // Disable ellipsis
    mergedEnableEllipsis && // Provide suffix
    (ellipsisConfig.suffix !== void 0 || ellipsisConfig.onEllipsis || // Can't use css ellipsis since we need to provide the place for button
    ellipsisConfig.expandable || enableEdit || enableCopy)
  ), [mergedEnableEllipsis, ellipsisConfig, enableEdit, enableCopy]);
  useLayoutEffect(() => {
    if (enableEllipsis && !needMeasureEllipsis) {
      setIsLineClampSupport(isStyleSupport("webkitLineClamp"));
      setIsTextOverflowSupport(isStyleSupport("textOverflow"));
    }
  }, [needMeasureEllipsis, enableEllipsis]);
  const [cssEllipsis, setCssEllipsis] = reactExports.useState(mergedEnableEllipsis);
  const canUseCssEllipsis = reactExports.useMemo(() => {
    if (needMeasureEllipsis) {
      return false;
    }
    if (rows === 1) {
      return isTextOverflowSupport;
    }
    return isLineClampSupport;
  }, [needMeasureEllipsis, isTextOverflowSupport, isLineClampSupport]);
  useLayoutEffect(() => {
    setCssEllipsis(canUseCssEllipsis && mergedEnableEllipsis);
  }, [canUseCssEllipsis, mergedEnableEllipsis]);
  const isMergedEllipsis = mergedEnableEllipsis && (cssEllipsis ? isNativeEllipsis : isJsEllipsis);
  const cssTextOverflow = mergedEnableEllipsis && rows === 1 && cssEllipsis;
  const cssLineClamp = mergedEnableEllipsis && rows > 1 && cssEllipsis;
  const onExpandClick = (e, info) => {
    var _a2;
    setExpanded(info.expanded);
    (_a2 = ellipsisConfig.onExpand) === null || _a2 === void 0 ? void 0 : _a2.call(ellipsisConfig, e, info);
  };
  const [ellipsisWidth, setEllipsisWidth] = reactExports.useState(0);
  const onResize = ({
    offsetWidth
  }) => {
    setEllipsisWidth(offsetWidth);
  };
  const onJsEllipsis = (jsEllipsis) => {
    var _a2;
    setIsJsEllipsis(jsEllipsis);
    if (isJsEllipsis !== jsEllipsis) {
      (_a2 = ellipsisConfig.onEllipsis) === null || _a2 === void 0 ? void 0 : _a2.call(ellipsisConfig, jsEllipsis);
    }
  };
  reactExports.useEffect(() => {
    const textEle = typographyRef.current;
    if (enableEllipsis && cssEllipsis && textEle) {
      const currentEllipsis = isEleEllipsis(textEle);
      if (isNativeEllipsis !== currentEllipsis) {
        setIsNativeEllipsis(currentEllipsis);
      }
    }
  }, [enableEllipsis, cssEllipsis, children, cssLineClamp, isNativeVisible, ellipsisWidth]);
  reactExports.useEffect(() => {
    const textEle = typographyRef.current;
    if (typeof IntersectionObserver === "undefined" || !textEle || !cssEllipsis || !mergedEnableEllipsis) {
      return;
    }
    const observer = new IntersectionObserver(() => {
      setIsNativeVisible(!!textEle.offsetParent);
    });
    observer.observe(textEle);
    return () => {
      observer.disconnect();
    };
  }, [cssEllipsis, mergedEnableEllipsis]);
  const tooltipProps = useTooltipProps(ellipsisConfig.tooltip, editConfig.text, children);
  const topAriaLabel = reactExports.useMemo(() => {
    if (!enableEllipsis || cssEllipsis) {
      return void 0;
    }
    return [editConfig.text, children, title, tooltipProps.title].find(isValidText);
  }, [enableEllipsis, cssEllipsis, title, tooltipProps.title, isMergedEllipsis]);
  if (editing) {
    return /* @__PURE__ */ reactExports.createElement(Editable, {
      value: (_a = editConfig.text) !== null && _a !== void 0 ? _a : typeof children === "string" ? children : "",
      onSave: onEditChange,
      onCancel: onEditCancel,
      onEnd: editConfig.onEnd,
      prefixCls,
      className,
      style,
      direction,
      component,
      maxLength: editConfig.maxLength,
      autoSize: editConfig.autoSize,
      enterIcon: editConfig.enterIcon
    });
  }
  const renderExpand = () => {
    const {
      expandable,
      symbol
    } = ellipsisConfig;
    return expandable ? /* @__PURE__ */ reactExports.createElement("button", {
      type: "button",
      key: "expand",
      className: `${prefixCls}-${expanded ? "collapse" : "expand"}`,
      onClick: (e) => onExpandClick(e, {
        expanded: !expanded
      }),
      "aria-label": expanded ? textLocale.collapse : textLocale === null || textLocale === void 0 ? void 0 : textLocale.expand
    }, typeof symbol === "function" ? symbol(expanded) : symbol) : null;
  };
  const renderEdit = () => {
    if (!enableEdit) {
      return;
    }
    const {
      icon,
      tooltip,
      tabIndex
    } = editConfig;
    const editTitle = toArray(tooltip)[0] || (textLocale === null || textLocale === void 0 ? void 0 : textLocale.edit);
    const ariaLabel = typeof editTitle === "string" ? editTitle : "";
    return triggerType.includes("icon") ? /* @__PURE__ */ reactExports.createElement(Tooltip, {
      key: "edit",
      title: tooltip === false ? "" : editTitle
    }, /* @__PURE__ */ reactExports.createElement("button", {
      type: "button",
      ref: editIconRef,
      className: `${prefixCls}-edit`,
      onClick: onEditClick,
      "aria-label": ariaLabel,
      tabIndex
    }, icon || /* @__PURE__ */ reactExports.createElement(RefIcon$1, {
      role: "button"
    }))) : null;
  };
  const renderCopy = () => {
    if (!enableCopy) {
      return null;
    }
    return /* @__PURE__ */ reactExports.createElement(CopyBtn, Object.assign({
      key: "copy"
    }, copyConfig, {
      prefixCls,
      copied,
      locale: textLocale,
      onCopy: onCopyClick,
      loading: copyLoading,
      iconOnly: children === null || children === void 0
    }));
  };
  const renderOperations = (canEllipsis) => [canEllipsis && renderExpand(), renderEdit(), renderCopy()];
  const renderEllipsis = (canEllipsis) => [canEllipsis && !expanded && /* @__PURE__ */ reactExports.createElement("span", {
    "aria-hidden": true,
    key: "ellipsis"
  }, ELLIPSIS_STR), ellipsisConfig.suffix, renderOperations(canEllipsis)];
  return /* @__PURE__ */ reactExports.createElement(RefResizeObserver, {
    onResize,
    disabled: !mergedEnableEllipsis
  }, (resizeRef) => /* @__PURE__ */ reactExports.createElement(EllipsisTooltip, {
    tooltipProps,
    enableEllipsis: mergedEnableEllipsis,
    isEllipsis: isMergedEllipsis
  }, /* @__PURE__ */ reactExports.createElement(Typography$1, Object.assign({
    className: classNames({
      [`${prefixCls}-${type}`]: type,
      [`${prefixCls}-disabled`]: disabled,
      [`${prefixCls}-ellipsis`]: enableEllipsis,
      [`${prefixCls}-ellipsis-single-line`]: cssTextOverflow,
      [`${prefixCls}-ellipsis-multiple-line`]: cssLineClamp
    }, className),
    prefixCls: customizePrefixCls,
    style: Object.assign(Object.assign({}, style), {
      WebkitLineClamp: cssLineClamp ? rows : void 0
    }),
    component,
    ref: composeRef(resizeRef, typographyRef, ref),
    direction,
    onClick: triggerType.includes("text") ? onEditClick : void 0,
    "aria-label": topAriaLabel === null || topAriaLabel === void 0 ? void 0 : topAriaLabel.toString(),
    title
  }, textProps), /* @__PURE__ */ reactExports.createElement(EllipsisMeasure, {
    enableMeasure: mergedEnableEllipsis && !cssEllipsis,
    text: children,
    rows,
    width: ellipsisWidth,
    onEllipsis: onJsEllipsis,
    expanded,
    miscDeps: [copied, expanded, copyLoading, enableEdit, enableCopy, textLocale].concat(_toConsumableArray(DECORATION_PROPS.map((key) => props[key])))
  }, (node, canEllipsis) => wrapperDecorations(props, /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, node.length > 0 && canEllipsis && !expanded && topAriaLabel ? /* @__PURE__ */ reactExports.createElement("span", {
    key: "show-content",
    "aria-hidden": true
  }, node) : node, renderEllipsis(canEllipsis)))))));
});
var __rest$2 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Link = /* @__PURE__ */ reactExports.forwardRef((_a, ref) => {
  var {
    ellipsis,
    rel
  } = _a, restProps = __rest$2(_a, ["ellipsis", "rel"]);
  const mergedProps = Object.assign(Object.assign({}, restProps), {
    rel: rel === void 0 && restProps.target === "_blank" ? "noopener noreferrer" : rel
  });
  delete mergedProps.navigate;
  return /* @__PURE__ */ reactExports.createElement(Base, Object.assign({}, mergedProps, {
    ref,
    ellipsis: !!ellipsis,
    component: "a"
  }));
});
const Paragraph = /* @__PURE__ */ reactExports.forwardRef((props, ref) => /* @__PURE__ */ reactExports.createElement(Base, Object.assign({
  ref
}, props, {
  component: "div"
})));
var __rest$1 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Text = (_a, ref) => {
  var {
    ellipsis
  } = _a, restProps = __rest$1(_a, ["ellipsis"]);
  const mergedEllipsis = reactExports.useMemo(() => {
    if (ellipsis && typeof ellipsis === "object") {
      return omit(ellipsis, ["expandable", "rows"]);
    }
    return ellipsis;
  }, [ellipsis]);
  return /* @__PURE__ */ reactExports.createElement(Base, Object.assign({
    ref
  }, restProps, {
    ellipsis: mergedEllipsis,
    component: "span"
  }));
};
const Text$1 = /* @__PURE__ */ reactExports.forwardRef(Text);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const TITLE_ELE_LIST = [1, 2, 3, 4, 5];
const Title = /* @__PURE__ */ reactExports.forwardRef((props, ref) => {
  const {
    level = 1
  } = props, restProps = __rest(props, ["level"]);
  const component = TITLE_ELE_LIST.includes(level) ? `h${level}` : `h1`;
  return /* @__PURE__ */ reactExports.createElement(Base, Object.assign({
    ref
  }, restProps, {
    component
  }));
});
const Typography = Typography$1;
Typography.Text = Text$1;
Typography.Link = Link;
Typography.Title = Title;
Typography.Paragraph = Paragraph;
const ArrowRestartActiveSvg = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.2577%203.50828C18.538%203.62437%2018.7207%203.89785%2018.7207%204.20119V8.44383C18.7207%208.85805%2018.3849%209.19383%2017.9707%209.19383H13.728C13.4247%209.19383%2013.1512%209.0111%2013.0351%208.73085C12.9191%208.45059%2012.9832%208.128%2013.1977%207.9135L14.8007%206.3105C12.1674%205.20912%209.01606%205.7309%206.87348%207.87348C4.04217%2010.7048%204.04217%2015.2952%206.87348%2018.1265C9.70478%2020.9578%2014.2952%2020.9578%2017.1265%2018.1265C18.7727%2016.4803%2019.4622%2014.2401%2019.1935%2012.0937C19.142%2011.6827%2019.4335%2011.3078%2019.8445%2011.2563C20.2555%2011.2049%2020.6304%2011.4963%2020.6819%2011.9073C21.0057%2014.4934%2020.1746%2017.1997%2018.1872%2019.1872C14.7701%2022.6043%209.2299%2022.6043%205.81282%2019.1872C2.39573%2015.7701%202.39573%2010.2299%205.81282%206.81282C8.55119%204.07444%2012.6515%203.5312%2015.9309%205.18028L17.4404%203.67086C17.6549%203.45637%2017.9774%203.3922%2018.2577%203.50828Z'%20fill='%235050FA'/%3e%3c/svg%3e";
const ArrowRestartSvg = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.2577%203.50828C18.538%203.62437%2018.7207%203.89785%2018.7207%204.20119V8.44383C18.7207%208.85805%2018.3849%209.19383%2017.9707%209.19383H13.728C13.4247%209.19383%2013.1512%209.0111%2013.0351%208.73085C12.9191%208.45059%2012.9832%208.128%2013.1977%207.9135L14.8007%206.3105C12.1674%205.20912%209.01606%205.7309%206.87348%207.87348C4.04217%2010.7048%204.04217%2015.2952%206.87348%2018.1265C9.70478%2020.9578%2014.2952%2020.9578%2017.1265%2018.1265C18.7727%2016.4803%2019.4622%2014.2401%2019.1935%2012.0937C19.142%2011.6827%2019.4335%2011.3078%2019.8445%2011.2563C20.2555%2011.2049%2020.6304%2011.4963%2020.6819%2011.9073C21.0057%2014.4934%2020.1746%2017.1997%2018.1872%2019.1872C14.7701%2022.6043%209.2299%2022.6043%205.81282%2019.1872C2.39573%2015.7701%202.39573%2010.2299%205.81282%206.81282C8.55119%204.07444%2012.6515%203.5312%2015.9309%205.18028L17.4404%203.67086C17.6549%203.45637%2017.9774%203.3922%2018.2577%203.50828Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const ArrowRestartIcon = ({
  active = false,
  className,
  style,
  size = 24,
  color,
  onClick
}) => {
  const iconStyle = {
    width: size,
    height: size,
    color,
    cursor: onClick ? "pointer" : "default",
    ...style
  };
  if (active) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ArrowRestartActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ArrowRestartSvg, className, style: iconStyle, onClick });
};
async function getOperationLogs(params) {
  return request("/api/logs/operation/list", {
    method: "GET",
    params
  });
}
const PlusIconSvg = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12.25%206.4165H7.58345V1.7498C7.58345%201.42787%207.32208%201.1665%207.00005%201.1665C6.67812%201.1665%206.41675%201.42787%206.41675%201.7498V6.4165H1.75005C1.42812%206.4165%201.16675%206.67787%201.16675%206.9998C1.16675%207.32184%201.42812%207.58321%201.75005%207.58321H6.41675V12.2498C6.41675%2012.5718%206.67812%2012.8332%207.00005%2012.8332C7.32208%2012.8332%207.58345%2012.5718%207.58345%2012.2498V7.58321H12.25C12.5721%207.58321%2012.8334%207.32184%2012.8334%206.9998C12.8334%206.67787%2012.5721%206.4165%2012.25%206.4165Z'%20fill='white'/%3e%3c/svg%3e";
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
  // 模态框标题
  modalTitle: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 小号文本 14px
  smallText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单标签
  labelText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "normal",
    wordBreak: "break-word"
  }
};
const BUTTON_STYLES = {
  // 次要按钮（默认）
  secondary: {
    borderRadius: "0.375rem",
    // 6px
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
  confirm: {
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
    // 24px',
  },
  // 带高度的次要按钮
  secondaryWithHeight: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: "2.5rem"
    // 40px
  },
  // 带高度的确认按钮
  confirmWithHeight: {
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
    lineHeight: "1.5rem",
    // 24px
    height: "2.5rem"
    // 40px
  }
};
const MODAL_STYLES = {
  // 分隔线
  divider: {
    margin: "0.3125rem 0"
    // 5px 0
  },
  // 确认内容
  confirmContent: {
    alignSelf: "stretch",
    color: "var(--Basic_light-9, #151A30)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const FORM_STYLES = {
  // 无选项提示
  noOptions: {
    padding: "0.5rem 0.75rem",
    // 8px 12px
    color: "var(--app-text-muted)",
    textAlign: "center"
  }
};
const LAYOUT_STYLES = {
  // 确认模态框容器
  confirmContainer: {
    display: "flex",
    width: "27.75rem",
    // 444px
    padding: "0.25rem",
    // 4px
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-end",
    flexShrink: 0
  },
  // 确认内容行
  confirmRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 图标容器
  iconContainer: {
    display: "flex",
    paddingTop: "0.0625rem",
    // 1px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    flex: "1 0 0"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    alignSelf: "stretch"
  }
};
const TABLE_STYLES = {
  // 表格列头文本
  columnHeader: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 操作按钮
  actionButton: {
    borderRadius: "0.25rem",
    // 4px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-25, #EDEDFF)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: "1.625rem",
    // 26px
    minWidth: "auto",
    padding: "0 0.5rem"
    // 0 8px
  },
  // 普通单元格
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
    willChange: "transform",
    boxSizing: "border-box"
  },
  // 选中单元格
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
    transition: "background-color 0.15s ease-in-out",
    boxSizing: "border-box"
  },
  // 间隔行
  spacerRow: {
    height: "0.625rem",
    // 10px
    contain: "layout style paint"
  },
  // 间隔单元格
  spacerCell: {
    padding: 0,
    border: "none",
    height: "0.625rem",
    // 10px
    contain: "layout style paint"
  }
};
const TABLE_SIZES = {
  rowHeight: "3.5rem",
  // 56px
  radiusXl: "0.625rem"
  // 10px
};
const TOOLBAR_BUTTON_STYLES = {
  // 基础工具栏按钮
  base: {
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    borderRadius: "0.625rem",
    // 10px
    minWidth: "7.875rem",
    // 126px
    height: "2.5rem",
    // 40px
    padding: "0 0.75rem",
    // 0 12px
    background: "rgba(237, 237, 255, 0.50)"
  },
  // 危险按钮（删除）
  danger: {
    color: "var(--Danger-6, #ED003F)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    borderRadius: "0.625rem",
    // 10px
    background: "var(--Danger-2, #FFE5E7)",
    minWidth: "7.875rem",
    // 126px
    height: "2.5rem",
    // 40px
    padding: "0 0.75rem",
    // 0 12px
    transition: "opacity 0.2s"
  },
  // 刷新按钮
  refresh: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    padding: 0
  },
  // 筛选按钮
  filter: {
    borderRadius: "0.375rem",
    // 6px
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: "2.25rem"
    // 36px
  },
  // 主要按钮（邀请成员）
  primary: {
    display: "inline-flex",
    padding: "0.375rem 0.75rem",
    // 6px 12px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.25rem",
    // 4px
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
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: "2.25rem",
    // 36px
    transition: "opacity 0.2s"
  }
};
const INPUT_STYLES = {
  // 搜索输入框
  search: {
    width: "16.875rem",
    // 270px
    height: "2.25rem"
    // 36px
  }
};
const getLabelWidth = (language) => {
  return language?.startsWith("ru") ? 160 : 140;
};
const TABLE_HEADER_STYLES = {
  // 表头单元格
  headerCell: {
    position: "relative",
    height: "3.3125rem",
    // 53px
    borderBottom: "1px solid #e2e8f0",
    borderRight: "none",
    background: "var(--Basic_light-1)",
    textAlign: "left",
    fontWeight: 600,
    fontSize: "1rem",
    // 16px
    fontFamily: "PingFang SC",
    color: "var(--app-text-primary)",
    verticalAlign: "middle"
  },
  // 列分割线
  columnDivider: {
    position: "absolute",
    right: 0,
    top: "50%",
    transform: "translateY(-50%)",
    width: "1px",
    height: "1.375rem",
    // 22px
    background: "var(--Basic_light-3)"
  },
  // 列调整手柄
  resizeHandle: {
    position: "absolute",
    right: 0,
    top: 0,
    height: "100%",
    width: "2px",
    cursor: "col-resize",
    userSelect: "none"
  },
  // 排序图标
  sortIcon: {
    width: "0.6875rem",
    // 11px
    height: "0.6875rem"
    // 11px
  }
};
const SELECTION_HINT_STYLES = {
  // 选中提示容器
  container: {
    alignSelf: "stretch",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选中数量
  count: {
    alignSelf: "stretch",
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
const EMPTY_STATE_STYLES = {
  // 空状态文本
  text: {
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 加载状态单元格
  loadingCell: {
    textAlign: "center",
    padding: "2.5rem 0",
    // 40px 0
    color: "var(--app-text-muted)",
    fontSize: "0.875rem"
    // 14px
  }
};
const TOOLBAR_LAYOUT_STYLES = {
  // 工具栏右侧容器
  rightContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    flex: "1 0 0"
  }
};
const MemberActionModal = ({
  open,
  loading,
  actionType,
  selectedCount,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["team", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: "",
      open,
      onCancel,
      width: 444,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.secondaryWithHeight, onClick: onCancel, children: t("team:buttons.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            style: BUTTON_STYLES.confirmWithHeight,
            loading,
            onClick: onConfirm,
            children: t("team:buttons.confirm")
          },
          "confirm"
        )
      ],
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.confirmContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.confirmRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.iconContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Mark, alt: "" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.contentContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { alignSelf: "stretch", ...FONT_STYLES.modalTitle }, children: actionType }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.confirmContent, children: actionType === t("team:actions.enable") ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("team:confirm.enableMessage", { count: selectedCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t("team:confirm.enableNote")
          ] }) : actionType === t("team:actions.disable") ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("team:confirm.disableMessage", { count: selectedCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t("team:confirm.disableNote")
          ] }) : actionType === t("team:actions.remove") ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("team:confirm.deleteMessage", { count: selectedCount }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            t("team:confirm.deleteNote")
          ] }) : null }) })
        ] })
      ] }) })
    }
  );
};
const InviteMemberModal = ({
  open,
  loading = false,
  assignToAll,
  selectedGroups,
  groups,
  selected,
  selectRef,
  roleOptions,
  showPermissions = false,
  permissions = {},
  onPermissionsChange,
  onCancel,
  onConfirm,
  onAssignToAllChange,
  onSelectedGroupsChange,
  onSelectedChange,
  form
}) => {
  const { t, i18n } = useTranslation(["team", "common"]);
  const [inviteMode, setInviteMode] = React.useState("email");
  React.useEffect(() => {
    if (!open) {
      form.resetFields();
      setInviteMode("email");
      setPermissionsExpanded(false);
    }
  }, [open, form]);
  const LABEL_WIDTH = getLabelWidth(i18n.language || "");
  const labelTextStyle = FONT_STYLES.labelText;
  const [permissionsExpanded, setPermissionsExpanded] = React.useState(false);
  const allPermissionKeys = React.useMemo(() => getAllPermissionKeys(), []);
  const allSelected = allPermissionKeys.every((key) => permissions[key]);
  const handleToggleAll = (checked) => {
    const next = {};
    allPermissionKeys.forEach((key) => {
      next[key] = checked;
    });
    onPermissionsChange?.(next);
  };
  const handleToggleGroup = (groupKeys, checked) => {
    const next = { ...permissions };
    groupKeys.forEach((key) => {
      next[key] = checked;
    });
    onPermissionsChange?.(next);
  };
  const handleTogglePerm = (key, checked) => {
    onPermissionsChange?.({ ...permissions, [key]: checked });
  };
  const generateRandomUsername = () => {
    return `tge_${Math.random().toString(36).slice(2, 10)}`;
  };
  const handleCancel = () => {
    form.resetFields();
    setInviteMode("email");
    onCancel();
  };
  const handleConfirm = async () => {
    try {
      await form.validateFields();
      if (!assignToAll && (!selectedGroups || selectedGroups.length === 0)) {
        form.setFields([
          {
            name: "groups",
            errors: [t("team:form.selectGroupRequired", { defaultValue: "请选择至少一个分组" })]
          }
        ]);
        return;
      }
      onConfirm();
    } catch (error) {
      console.log("Form validation failed:", error);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("team:modal.inviteMember"),
      open,
      onCancel: handleCancel,
      confirmLoading: loading,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.secondary, onClick: handleCancel, children: t("team:buttons.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            style: BUTTON_STYLES.confirm,
            loading,
            onClick: handleConfirm,
            children: t("team:buttons.confirm")
          },
          "confirm"
        )
      ],
      width: "43rem",
      height: "35.375rem",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              padding: "1.125rem 5.5rem",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: "0.625rem",
              alignSelf: "stretch"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form,
                {
                  form,
                  layout: "horizontal",
                  labelAlign: "left",
                  colon: false,
                  requiredMark: false,
                  labelCol: { style: { width: LABEL_WIDTH, flexShrink: 0, paddingTop: "0.25rem" } },
                  wrapperCol: { style: { flex: 1, minWidth: 0 } },
                  initialValues: { role: selected, mode: "email" },
                  onValuesChange: (changedValues) => {
                    if (changedValues.role !== void 0) {
                      onSelectedChange(changedValues.role);
                    }
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        minWidth: "26.5rem",
                        maxWidth: "100%",
                        flexDirection: "column",
                        alignItems: "flex-start"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              color: "var(--Basic_light-5, #8F9BB3)",
                              fontFamily: "PingFang SC",
                              fontSize: "0.875rem",
                              fontStyle: "normal",
                              fontWeight: 600,
                              lineHeight: "1.375rem",
                              marginBottom: "1.25rem"
                            },
                            children: t("team:form.memberLoginTip")
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(WrappedProFormText, { name: "id", hidden: true }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "mode", hidden: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.inviteMode") }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Segmented,
                          {
                            value: inviteMode,
                            onChange: (val) => {
                              const mode = val;
                              setInviteMode(mode);
                              if (mode === "account") {
                                const currentUsername = form.getFieldValue("username");
                                if (!currentUsername) {
                                  form.setFieldsValue({ mode, username: generateRandomUsername() });
                                } else {
                                  form.setFieldsValue({ mode });
                                }
                              } else {
                                form.setFieldsValue({ mode });
                              }
                            },
                            style: {
                              border: "1px solid #d9d9d9",
                              borderRadius: "0.5rem",
                              display: "inline-flex",
                              padding: "0.25rem",
                              background: "#fff",
                              color: "var(--Foreground-primary, #000)",
                              fontFamily: "PingFang SC",
                              fontSize: "0.875rem",
                              fontStyle: "normal",
                              fontWeight: 500,
                              lineHeight: "1.375rem"
                            },
                            options: [
                              { label: t("team:form.inviteByEmail"), value: "email" },
                              { label: t("team:form.inviteByAccount"), value: "account" }
                            ]
                          }
                        ) }),
                        inviteMode === "email" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            WrappedProFormText,
                            {
                              colon: false,
                              name: "email",
                              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.loginEmail") }),
                              placeholder: t("team:form.enterEmail"),
                              fieldProps: {
                                style: {
                                  minWidth: "17.5rem",
                                  maxWidth: "21.0625rem",
                                  width: "100%",
                                  height: "2.5rem"
                                },
                                onBlur: (e) => {
                                  const trimmed = e.target.value.trim();
                                  if (trimmed !== e.target.value) {
                                    form.setFieldsValue({ email: trimmed });
                                  }
                                }
                              },
                              rules: [
                                { required: true, message: t("team:form.enterEmail") },
                                {
                                  type: "email",
                                  message: t("team:form.invalidEmail", { defaultValue: "请输入有效的邮箱地址" })
                                },
                                { transform: (v) => v?.trim() }
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: LABEL_WIDTH,
                                color: "var(--app-text-muted)",
                                fontSize: "0.75rem",
                                marginTop: "-1rem",
                                marginBottom: "0.125rem"
                              },
                              children: t("team:form.emailInviteTip")
                            }
                          )
                        ] }),
                        inviteMode === "account" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            WrappedProFormText,
                            {
                              colon: false,
                              name: "username",
                              required: false,
                              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: labelTextStyle, children: [
                                t("team:form.username"),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ED003F", marginLeft: "0.25rem" }, children: "*" })
                              ] }),
                              placeholder: t("team:form.enterUsername"),
                              extra: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FAAD14", fontSize: "0.75rem" }, children: t("team:form.usernameHelp") }),
                              fieldProps: {
                                style: {
                                  minWidth: "17.5rem",
                                  maxWidth: "21.0625rem",
                                  width: "100%",
                                  height: "2.5rem"
                                },
                                onBlur: (e) => {
                                  const trimmed = e.target.value.trim();
                                  if (trimmed !== e.target.value) {
                                    form.setFieldsValue({ username: trimmed });
                                  }
                                },
                                suffix: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "img",
                                  {
                                    src: refreshSvg,
                                    alt: "refresh username",
                                    onClick: () => {
                                      const next = generateRandomUsername();
                                      form.setFieldsValue({ username: next });
                                    },
                                    style: { width: "1rem", height: "1rem", cursor: "pointer" }
                                  }
                                )
                              },
                              rules: [
                                { required: true, message: t("team:form.enterUsername") },
                                { transform: (v) => v?.trim() },
                                {
                                  validator: (_, value) => {
                                    if (!value) return Promise.resolve();
                                    const trimmed = value.trim();
                                    if (trimmed.includes("@")) {
                                      return Promise.reject(new Error(t("team:form.usernameInvalidEmail")));
                                    }
                                    if (/^1[3-9]\d{9}$/.test(trimmed)) {
                                      return Promise.reject(new Error(t("team:form.usernameInvalidPhone")));
                                    }
                                    return Promise.resolve();
                                  }
                                }
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            WrappedProFormText.Password,
                            {
                              colon: false,
                              name: "password",
                              required: false,
                              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: labelTextStyle, children: [
                                t("team:form.password"),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ED003F", marginLeft: "0.25rem" }, children: "*" })
                              ] }),
                              placeholder: t("team:form.enterPassword"),
                              fieldProps: {
                                style: {
                                  minWidth: "17.5rem",
                                  maxWidth: "21.0625rem",
                                  width: "100%",
                                  height: "2.5rem"
                                }
                              },
                              rules: [{ required: true, message: t("team:form.enterPassword") }]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormSelect,
                          {
                            name: "role",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.memberRole") }),
                            placeholder: t("team:form.selectRole"),
                            fieldProps: {
                              ref: selectRef,
                              open: void 0,
                              dropdownRender: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: roleOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  onClick: () => {
                                    form.setFieldsValue({ role: option.value });
                                    onSelectedChange(option.value);
                                    setTimeout(() => {
                                      selectRef.current?.blur();
                                    }, 0);
                                  },
                                  style: {
                                    padding: "0.5rem 0.75rem",
                                    cursor: "pointer",
                                    borderBottom: "1px solid #f0f0f0",
                                    backgroundColor: selected === option.value ? "#f0f0f0" : "transparent"
                                  },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          fontSize: "0.875rem",
                                          fontWeight: 500,
                                          color: "var(--Basic_light-10)"
                                        },
                                        children: option.label
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.8125rem", color: "var(--app-text-muted)" }, children: option.description })
                                  ]
                                },
                                option.value
                              )) }),
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                borderRadius: "0.5rem",
                                border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                background: "var(--Basic_light-0, #FFF)",
                                boxShadow: "0px 2px 0px 0px rgba(0, 0, 0, 0.02)",
                                height: 40
                              }
                            },
                            options: roleOptions.map((item) => ({
                              label: item.label,
                              value: item.value
                            }))
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormText,
                          {
                            colon: false,
                            name: "remark",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.remark") }),
                            placeholder: t("team:form.enterRemark"),
                            fieldProps: {
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                height: "2.5rem"
                              },
                              onBlur: (e) => {
                                const trimmed = e.target.value.trim();
                                if (trimmed !== e.target.value) {
                                  form.setFieldsValue({ remark: trimmed });
                                }
                              }
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.assignmentScope") }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Radio.Group,
                          {
                            onChange: (e) => onAssignToAllChange(e.target.value === 1),
                            value: assignToAll ? 1 : 2,
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.5rem",
                              marginTop: "0.3125rem"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, children: t("team:form.allEnvironments") }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, children: t("team:form.byGroup") })
                            ]
                          }
                        ) }),
                        !assignToAll && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Form.Item,
                            {
                              name: "groups",
                              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("team:form.groupSelection") }),
                              validateStatus: !assignToAll && selectedGroups.length === 0 ? "error" : void 0,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Select,
                                {
                                  mode: "multiple",
                                  maxTagCount: "responsive",
                                  placeholder: t("team:form.selectGroup"),
                                  options: groups,
                                  value: selectedGroups,
                                  onChange: onSelectedGroupsChange,
                                  showSearch: true,
                                  dropdownMatchSelectWidth: false,
                                  filterOption: (input, option) => {
                                    console.log("🔍 Select filterOption:", { input, label: option?.label });
                                    return String(option?.label || "").toLowerCase().includes(input.toLowerCase());
                                  },
                                  style: {
                                    minWidth: "17.5rem",
                                    maxWidth: "21.0625rem",
                                    width: "100%",
                                    borderRadius: "0.5rem",
                                    border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                    background: "var(--Basic_light-0, #FFF)"
                                  }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: LABEL_WIDTH,
                                marginTop: "-0.5rem",
                                marginBottom: "1rem",
                                color: "var(--app-text-muted)"
                              },
                              children: t("team:display.groupsSelected", {
                                count: selectedGroups?.length || 0
                              })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                }
              ),
              showPermissions && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 5.5rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setPermissionsExpanded(!permissionsExpanded),
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      cursor: "pointer",
                      marginBottom: permissionsExpanded ? "1rem" : 0,
                      userSelect: "none"
                    },
                    children: [
                      permissionsExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RefIcon$5,
                        {
                          style: { fontSize: "0.75rem", color: "var(--Basic_light-5, #8F9BB3)" }
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RefIcon$6,
                        {
                          style: { fontSize: "0.75rem", color: "var(--Basic_light-5, #8F9BB3)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            color: "var(--Basic_light-5, #8F9BB3)",
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            lineHeight: "1.375rem"
                          },
                          children: t("team:permissionSettings")
                        }
                      )
                    ]
                  }
                ),
                permissionsExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", marginBottom: "0.75rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Switch,
                      {
                        checked: allSelected,
                        onChange: handleToggleAll,
                        style: { marginRight: "0.5rem" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Typography.Text, { style: FONT_STYLES.labelText, children: t("team:selectAll") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.5rem 0" } }),
                  PERMISSION_GROUPS.map((group) => {
                    const groupKeys = group.permissions.map((p) => p.key);
                    const groupAllSelected = groupKeys.every((key) => permissions[key]);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "1rem" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: { display: "flex", alignItems: "center", marginBottom: "0.5rem" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Switch,
                              {
                                checked: groupAllSelected,
                                onChange: (checked) => handleToggleGroup(groupKeys, checked),
                                size: "small",
                                style: { marginRight: "0.5rem" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Typography.Text, { style: FONT_STYLES.labelText, children: t(group.labelKey) })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.5rem",
                            paddingLeft: "2.25rem"
                          },
                          children: group.permissions.map((perm) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                padding: "0.25rem 0.75rem",
                                borderRadius: "0.375rem",
                                border: permissions[perm.key] ? "1px solid var(--Global-Colors-Navy-400, #5050FA)" : "1px solid var(--Basic_light-3, #E4E9F2)",
                                background: permissions[perm.key] ? "var(--Global-Colors-Navy-50, #F0F0FE)" : "transparent",
                                cursor: "pointer",
                                transition: "all 0.2s"
                              },
                              onClick: () => handleTogglePerm(perm.key, !permissions[perm.key]),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Switch,
                                  {
                                    checked: permissions[perm.key],
                                    size: "small",
                                    style: { marginRight: "0.375rem" },
                                    onClick: (_, e) => e.stopPropagation(),
                                    onChange: (checked) => handleTogglePerm(perm.key, checked)
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Typography.Text,
                                  {
                                    style: {
                                      ...FONT_STYLES.smallText,
                                      color: permissions[perm.key] ? "var(--Global-Colors-Navy-400, #5050FA)" : "var(--Basic_light-6, #2E3A59)"
                                    },
                                    children: t(perm.labelKey)
                                  }
                                )
                              ]
                            },
                            perm.key
                          ))
                        }
                      )
                    ] }, group.key);
                  })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider })
      ]
    }
  );
};
const EditMemberModal = ({
  open,
  loading = false,
  assignToAll,
  selectedGroups,
  groups,
  selected,
  selectRef,
  roleOptions,
  currentUserRole,
  isAdminCreated = false,
  showPermissions = false,
  permissions = {},
  onPermissionsChange,
  onCancel,
  onConfirm,
  onAssignToAllChange,
  onSelectedGroupsChange,
  onSelectedChange,
  form
}) => {
  const { t, i18n } = useTranslation("team");
  const isAdminCreatedAccount = isAdminCreated;
  React.useEffect(() => {
    if (open) {
      console.log("EditMemberModal opened:", {
        isAdminCreated,
        isAdminCreatedAccount,
        formValues: form.getFieldsValue()
      });
    } else {
      setPermissionsExpanded(false);
    }
  }, [open, isAdminCreated, isAdminCreatedAccount, form]);
  const availableRoleOptions = React.useMemo(() => {
    const currentMemberRole = form.getFieldValue("role");
    if (currentUserRole === "super_admin") {
      return roleOptions;
    }
    if (currentUserRole === "admin") {
      if (currentMemberRole === "admin") {
        return [];
      }
      return roleOptions.filter((option) => option.value === "member");
    }
    return [];
  }, [currentUserRole, roleOptions, form, open]);
  const handleConfirm = async () => {
    try {
      await form.validateFields();
      if (!assignToAll && (!selectedGroups || selectedGroups.length === 0)) {
        form.setFields([
          {
            name: "groups",
            errors: [t("form.selectGroupRequired", { defaultValue: "请选择至少一个分组" })]
          }
        ]);
        return;
      }
      onConfirm();
    } catch (error) {
      console.log("Form validation failed:", error);
    }
  };
  const [permissionsExpanded, setPermissionsExpanded] = React.useState(false);
  const allPermissionKeys = React.useMemo(() => getAllPermissionKeys(), []);
  const allSelected = allPermissionKeys.every((key) => permissions[key]);
  const handleToggleAll = (checked) => {
    const next = {};
    allPermissionKeys.forEach((key) => {
      next[key] = checked;
    });
    onPermissionsChange?.(next);
  };
  const handleToggleGroup = (groupKeys, checked) => {
    const next = { ...permissions };
    groupKeys.forEach((key) => {
      next[key] = checked;
    });
    onPermissionsChange?.(next);
  };
  const handleTogglePerm = (key, checked) => {
    onPermissionsChange?.({ ...permissions, [key]: checked });
  };
  const LABEL_WIDTH = getLabelWidth(i18n.language || "");
  const labelTextStyle = FONT_STYLES.labelText;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("modal.accountSettings"),
      open,
      onCancel,
      confirmLoading: loading,
      width: 688,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.secondary, onClick: onCancel, children: t("buttons.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            style: BUTTON_STYLES.confirm,
            loading,
            onClick: handleConfirm,
            children: t("buttons.confirm")
          },
          "confirm"
        )
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              padding: "1.125rem 5.5rem",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              gap: "0.625rem",
              alignSelf: "stretch"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form,
                {
                  form,
                  layout: "horizontal",
                  labelAlign: "left",
                  colon: false,
                  labelCol: { style: { width: LABEL_WIDTH, flexShrink: 0, paddingTop: "0.25rem" } },
                  wrapperCol: { style: { flex: 1, minWidth: 0 } },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        minWidth: "26.5rem",
                        maxWidth: "100%",
                        flexDirection: "column",
                        alignItems: "flex-start"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              color: "var(--Basic_light-5, #8F9BB3)",
                              fontFamily: "PingFang SC",
                              fontSize: "0.875rem",
                              fontStyle: "normal",
                              fontWeight: 600,
                              lineHeight: "1.375rem",
                              marginBottom: "1.25rem"
                            },
                            children: t("form.memberLoginTip")
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(WrappedProFormText, { name: "id", hidden: true }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormText,
                          {
                            colon: false,
                            name: "username",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.memberName") }),
                            disabled: true,
                            fieldProps: {
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                height: "2.5rem",
                                color: "var(--Global-Colors-Navy-400, #5050FA)",
                                fontWeight: 500
                              }
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormText,
                          {
                            colon: false,
                            name: "email",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.loginEmail") }),
                            placeholder: isAdminCreatedAccount ? t("form.noEmail", { defaultValue: "无邮箱（管理员创建）" }) : t("form.enterEmail"),
                            disabled: true,
                            fieldProps: {
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                height: "2.5rem"
                              }
                            }
                          }
                        ),
                        isAdminCreatedAccount && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormText.Password,
                          {
                            colon: false,
                            name: "newPassword",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.newPassword", { defaultValue: "新密码" }) }),
                            placeholder: t("form.enterNewPassword", {
                              defaultValue: "留空则不修改密码"
                            }),
                            fieldProps: {
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                height: "2.5rem"
                              }
                            },
                            rules: [
                              {
                                min: 6,
                                message: t("form.passwordMinLength", {
                                  defaultValue: "密码至少6个字符"
                                })
                              }
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormSelect,
                          {
                            colon: false,
                            required: false,
                            name: "role",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: labelTextStyle, children: [
                              t("form.memberRole"),
                              " ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ED003F", marginLeft: 4 }, children: "*" })
                            ] }),
                            fieldProps: {
                              ref: selectRef,
                              open: void 0,
                              disabled: availableRoleOptions.length === 0,
                              dropdownRender: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: availableRoleOptions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.noOptions, children: t("form.noRoleOptions", { defaultValue: "无可选角色" }) }) : availableRoleOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  onClick: () => {
                                    form.setFieldsValue({ role: option.value });
                                    onSelectedChange(option.value);
                                    setTimeout(() => {
                                      selectRef.current?.blur();
                                    }, 0);
                                  },
                                  style: {
                                    padding: "0.5rem 0.75rem",
                                    cursor: "pointer",
                                    borderBottom: "1px solid #f0f0f0",
                                    backgroundColor: selected === option.value ? "#f0f0f0" : "transparent"
                                  },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          fontSize: "0.875rem",
                                          fontWeight: 500,
                                          color: "var(--Basic_light-10)"
                                        },
                                        children: option.label
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.8125rem", color: "var(--app-text-muted)" }, children: option.description })
                                  ]
                                },
                                option.value
                              )) }),
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                borderRadius: "0.5rem",
                                border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                background: availableRoleOptions.length === 0 ? "#f5f5f5" : "var(--Basic_light-0, #FFF)",
                                boxShadow: "0px 2px 0px 0px rgba(0, 0, 0, 0.02)",
                                height: "2.5rem"
                              }
                            },
                            options: availableRoleOptions,
                            placeholder: t("form.selectRole"),
                            rules: [{ required: true, message: t("form.selectRole") }]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          WrappedProFormText,
                          {
                            colon: false,
                            name: "remark",
                            label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.remark") }),
                            placeholder: t("form.enterRemark"),
                            rules: [{ transform: (v) => v?.trim() }],
                            fieldProps: {
                              style: {
                                minWidth: "17.5rem",
                                maxWidth: "21.0625rem",
                                width: "100%",
                                height: "2.5rem"
                              },
                              onBlur: (e) => {
                                const trimmed = e.target.value.trim();
                                if (trimmed !== e.target.value) {
                                  form.setFieldsValue({ remark: trimmed });
                                }
                              }
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.assignmentScope") }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Radio.Group,
                          {
                            onChange: (e) => onAssignToAllChange(e.target.value === 1),
                            value: assignToAll ? 1 : 2,
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: "0.5rem",
                              marginTop: "0.3125rem"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, children: t("form.allEnvironments") }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, children: t("form.byGroup") })
                            ]
                          }
                        ) }),
                        !assignToAll && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Form.Item,
                            {
                              name: "groups",
                              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelTextStyle, children: t("form.groupSelection") }),
                              validateStatus: !assignToAll && selectedGroups.length === 0 ? "error" : void 0,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Select,
                                {
                                  mode: "multiple",
                                  placeholder: t("form.selectGroup"),
                                  options: groups,
                                  value: selectedGroups,
                                  onChange: onSelectedGroupsChange,
                                  showSearch: true,
                                  dropdownMatchSelectWidth: false,
                                  filterOption: (input, option) => {
                                    console.log("🔍 [EditMemberModal] Select filterOption:", {
                                      input,
                                      label: option?.label
                                    });
                                    return String(option?.label || "").toLowerCase().includes(input.toLowerCase());
                                  },
                                  maxTagCount: "responsive",
                                  style: {
                                    minWidth: "17.5rem",
                                    maxWidth: "21.0625rem",
                                    width: "100%",
                                    borderRadius: "0.5rem",
                                    border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                    background: "var(--Basic_light-0, #FFF)"
                                  }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: LABEL_WIDTH,
                                marginTop: -8,
                                marginBottom: 16,
                                color: "var(--app-text-muted)"
                              },
                              children: t("display.groupsSelected", { count: selectedGroups?.length || 0 })
                            }
                          )
                        ] })
                      ]
                    }
                  )
                }
              ),
              showPermissions && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 5.5rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setPermissionsExpanded(!permissionsExpanded),
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      cursor: "pointer",
                      marginBottom: permissionsExpanded ? "1rem" : 0,
                      userSelect: "none"
                    },
                    children: [
                      permissionsExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RefIcon$5,
                        {
                          style: { fontSize: "0.75rem", color: "var(--Basic_light-5, #8F9BB3)" }
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RefIcon$6,
                        {
                          style: { fontSize: "0.75rem", color: "var(--Basic_light-5, #8F9BB3)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            color: "var(--Basic_light-5, #8F9BB3)",
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            lineHeight: "1.375rem"
                          },
                          children: t("team:permissionSettings")
                        }
                      )
                    ]
                  }
                ),
                permissionsExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", marginBottom: "0.75rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Switch,
                      {
                        checked: allSelected,
                        onChange: handleToggleAll,
                        style: { marginRight: "0.5rem" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Typography.Text, { style: FONT_STYLES.labelText, children: t("team:selectAll") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.5rem 0" } }),
                  PERMISSION_GROUPS.map((group) => {
                    const groupKeys = group.permissions.map((p) => p.key);
                    const groupAllSelected = groupKeys.every((key) => permissions[key]);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "1rem" }, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: { display: "flex", alignItems: "center", marginBottom: "0.5rem" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Switch,
                              {
                                checked: groupAllSelected,
                                onChange: (checked) => handleToggleGroup(groupKeys, checked),
                                size: "small",
                                style: { marginRight: "0.5rem" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Typography.Text, { style: FONT_STYLES.labelText, children: t(group.labelKey) })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.5rem",
                            paddingLeft: "2.25rem"
                          },
                          children: group.permissions.filter((p) => p.key !== "env:edit" && p.key !== "env:open").map((perm) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                padding: "0.25rem 0.75rem",
                                borderRadius: "0.375rem",
                                border: permissions[perm.key] ? "1px solid var(--Global-Colors-Navy-400, #5050FA)" : "1px solid var(--Basic_light-3, #E4E9F2)",
                                background: permissions[perm.key] ? "var(--Global-Colors-Navy-50, #F0F0FE)" : "transparent",
                                cursor: "pointer",
                                transition: "all 0.2s"
                              },
                              onClick: () => handleTogglePerm(perm.key, !permissions[perm.key]),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Switch,
                                  {
                                    checked: permissions[perm.key],
                                    size: "small",
                                    style: { marginRight: "0.375rem" },
                                    onClick: (_, e) => e.stopPropagation(),
                                    onChange: (checked) => handleTogglePerm(perm.key, checked)
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Typography.Text,
                                  {
                                    style: {
                                      ...FONT_STYLES.smallText,
                                      color: permissions[perm.key] ? "var(--Global-Colors-Navy-400, #5050FA)" : "var(--Basic_light-6, #2E3A59)"
                                    },
                                    children: t(perm.labelKey)
                                  }
                                )
                              ]
                            },
                            perm.key
                          ))
                        }
                      )
                    ] }, group.key);
                  })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider })
      ]
    }
  );
};
const statusColorMap = {
  success: "#52C41A",
  fail: "#FF4D4F",
  error: "#FF4D4F",
  warning: "#FAAD14"
};
const ActionTypeTag = ({ method }) => {
  const colorMap = {
    GET: "#36F",
    POST: "#52C41A",
    PUT: "#FAAD14",
    DELETE: "#FF4D4F",
    PATCH: "#722ED1"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { color: colorMap[method] || "#999", style: { fontSize: "0.75rem", lineHeight: "1.25rem" }, children: method });
};
async function decompressParams(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
  }
  try {
    const binary = atob(raw);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    const text = await new Response(stream).text();
    return JSON.parse(text);
  } catch {
    return null;
  }
}
const PARAMS_CONTAINER_STYLE = {
  display: "flex",
  flexDirection: "column",
  gap: 6
};
const PARAMS_LABEL_STYLE = { fontWeight: 500 };
const PARAMS_VALUE_STYLE = { fontSize: 12, color: "#666" };
function renderParamsAsIds(params, t) {
  if (!params || typeof params !== "object") return null;
  const getLabel = (key) => {
    const i18nKey = `common:logParams.${key}`;
    const translated = t(i18nKey, "");
    if (translated) return translated;
    return key;
  };
  const entries = Object.entries(params).filter(([k]) => k !== "requestId");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PARAMS_CONTAINER_STYLE, children: entries.map(([key, value]) => {
    if (value == null || value === "") return null;
    const label = getLabel(key);
    let displayValue;
    if (Array.isArray(value)) {
      displayValue = value.length > 5 ? `${value.slice(0, 5).join(", ")} ... ${t("common:andMore", "共")}${value.length}${t("common:countUnit", "个")}` : value.join(", ");
    } else if (typeof value === "object") {
      displayValue = JSON.stringify(value);
    } else {
      displayValue = String(value);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: PARAMS_LABEL_STYLE, children: [
        label,
        ":"
      ] }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: PARAMS_VALUE_STYLE, children: displayValue })
    ] }, key);
  }) });
}
const OperationLogs = ({ active = true }) => {
  const { t } = useTranslation(["team", "common"]);
  const getActionLabel = reactExports.useCallback(
    (action) => {
      if (!action) return "-";
      const translated = t(`logAction.${action}`, "");
      if (translated) return translated;
      return action.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    },
    [t]
  );
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const { pagination, setPagination, setCurrentPage } = usePagination();
  const { page: currentPage, pageSize } = pagination;
  const [loading, setLoading] = reactExports.useState(false);
  const [data, setData] = reactExports.useState([]);
  const [searchKeyword, setSearchKeyword] = reactExports.useState("");
  const [moduleFilter, setModuleFilter] = reactExports.useState(void 0);
  const [statusFilter, setStatusFilter] = reactExports.useState(void 0);
  const [detailLog, setDetailLog] = reactExports.useState(null);
  const [decompressedParams, setDecompressedParams] = reactExports.useState(null);
  const bodyRef = reactExports.useRef(null);
  const searchRef = reactExports.useRef(searchKeyword);
  const moduleRef = reactExports.useRef(moduleFilter);
  const statusRef = reactExports.useRef(statusFilter);
  searchRef.current = searchKeyword;
  moduleRef.current = moduleFilter;
  statusRef.current = statusFilter;
  const [columnSizing, setColumnSizing] = reactExports.useState(() => {
    const saved = localStorage.getItem("oplog-table-column-sizing");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return {};
      }
    }
    return {};
  });
  reactExports.useEffect(() => {
    if (Object.keys(columnSizing).length > 0) {
      localStorage.setItem("oplog-table-column-sizing", JSON.stringify(columnSizing));
    }
  }, [columnSizing]);
  reactExports.useEffect(() => {
    if (detailLog?.params) {
      decompressParams(detailLog.params).then(setDecompressedParams);
    } else {
      setDecompressedParams(null);
    }
  }, [detailLog]);
  const fetchData = reactExports.useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        current: currentPage,
        pageSize,
        includeParams: true
      };
      if (searchRef.current) params.keyword = searchRef.current;
      if (moduleRef.current) params.module = moduleRef.current;
      if (statusRef.current) params.status = statusRef.current;
      const res = await getOperationLogs(params);
      if (res.success && res.data) {
        setData(Array.isArray(res.data) ? res.data : res.data.data || []);
        const newTotal = res.total || res.data?.total || 0;
        setPagination((prev) => ({ ...prev, total: newTotal, show: true }));
      }
    } catch {
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, setPagination]);
  reactExports.useEffect(() => {
    if (active) {
      setPagination((prev) => ({ ...prev, show: true }));
    }
  }, [active, setPagination]);
  reactExports.useEffect(() => {
    if (active) {
      fetchData();
    }
  }, [currentPage, pageSize, searchKeyword, moduleFilter, statusFilter, active, fetchData]);
  const columnHelper = createColumnHelper();
  const columns = reactExports.useMemo(
    () => [
      columnHelper.accessor("operatorName", {
        id: "operatorName",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:operator", "操作人") }),
        size: columnSizing["operatorName"] || 120,
        cell: ({ row }) => {
          const record = row.original;
          return record.operatorName || record.email || "-";
        },
        minSize: 80,
        enableResizing: true
      }),
      columnHelper.accessor("action", {
        id: "action",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:action", "操作") }),
        size: columnSizing["action"] || 180,
        cell: ({ row }) => {
          const val = row.original.action;
          const label = getActionLabel(val);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: val !== label ? `${label}（${val}）` : label, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "block",
                whiteSpace: "nowrap"
              },
              children: label
            }
          ) });
        },
        minSize: 100,
        enableResizing: true
      }),
      columnHelper.accessor("module", {
        id: "module",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:module", "模块") }),
        size: columnSizing["module"] || 100,
        cell: ({ row }) => row.original.module || "-",
        minSize: 70,
        enableResizing: true
      }),
      columnHelper.accessor("method", {
        id: "method",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:method", "方法") }),
        size: columnSizing["method"] || 90,
        cell: ({ row }) => row.original.method ? /* @__PURE__ */ jsxRuntimeExports.jsx(ActionTypeTag, { method: row.original.method }) : "-",
        minSize: 70,
        enableResizing: true
      }),
      columnHelper.accessor("status", {
        id: "status",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:columns.status", "状态") }),
        size: columnSizing["status"] || 100,
        cell: ({ row }) => {
          const val = row.original.status;
          return val ? /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { color: statusColorMap[val] || "#999", children: val }) : "-";
        },
        minSize: 70,
        enableResizing: true
      }),
      columnHelper.accessor("ip", {
        id: "ip",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: "IP" }),
        size: columnSizing["ip"] || 130,
        cell: ({ row }) => row.original.ip || "-",
        minSize: 80,
        enableResizing: true
      }),
      columnHelper.accessor("createdAt", {
        id: "createdAt",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("common:time", "时间") }),
        size: columnSizing["createdAt"] || 180,
        cell: ({ row }) => row.original.createdAt ? dayjs(row.original.createdAt).format("YYYY-MM-DD HH:mm:ss") : "-",
        minSize: 120,
        enableResizing: true
      })
    ],
    [columnHelper, columnSizing, t, getActionLabel]
  );
  const table = useReactTable({
    data,
    columns,
    state: {
      columnSizing,
      pagination: {
        pageIndex: currentPage - 1,
        pageSize
      }
    },
    manualPagination: true,
    pageCount: Math.ceil((pagination.total || 0) / pageSize),
    onColumnSizingChange: setColumnSizing,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: "onChange",
    enableSortingRemoval: true,
    debugTable: false
  });
  const baseCellStyles = TABLE_STYLES;
  const dataVersionRef = reactExports.useRef(0);
  reactExports.useEffect(() => {
    dataVersionRef.current += 1;
  }, [data]);
  const TableRow = React.memo(
    ({
      row,
      rowIndex,
      totalRows,
      dataVersion: _dataVersion
    }) => {
      const cells = row.getVisibleCells();
      const lastCellIndex = cells.length - 1;
      const [isHovered, setIsHovered] = reactExports.useState(false);
      const getBackgroundColor = () => {
        if (isHovered) return "#f1f5f9";
        return "#fff";
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            onMouseEnter: () => setIsHovered(true),
            onMouseLeave: () => setIsHovered(false),
            onClick: () => setDetailLog(row.original),
            style: {
              backgroundColor: isHovered ? "#f1f5f9" : "transparent",
              transition: "background-color 0.15s ease",
              cursor: "pointer"
            },
            children: cells.map((cell, index2) => {
              const isFirstCell = index2 === 0;
              const isLastCell = index2 === lastCellIndex;
              const cellStyle = {
                ...baseCellStyles.cellNormal,
                padding: "0 0.5rem 0 0.375rem",
                width: cell.column.getSize(),
                borderTopLeftRadius: isFirstCell ? TABLE_SIZES.radiusXl : "0",
                borderBottomLeftRadius: isFirstCell ? TABLE_SIZES.radiusXl : "0",
                borderTopRightRadius: isLastCell ? TABLE_SIZES.radiusXl : "0",
                borderBottomRightRadius: isLastCell ? TABLE_SIZES.radiusXl : "0",
                height: TABLE_SIZES.rowHeight,
                backgroundColor: getBackgroundColor(),
                transition: "background-color 0.15s ease"
              };
              return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cellStyle, children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id);
            })
          },
          row.id
        ),
        rowIndex < totalRows - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: baseCellStyles.spacerRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: cells.length, style: baseCellStyles.spacerCell }) }, `spacer-${row.id}`)
      ] });
    },
    (prevProps, nextProps) => {
      return prevProps.row.id === nextProps.row.id && prevProps.rowIndex === nextProps.rowIndex && prevProps.totalRows === nextProps.totalRows && prevProps.dataVersion === nextProps.dataVersion;
    }
  );
  TableRow.displayName = "OperationLogTableRow";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          marginBottom: "0.625rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          flexWrap: "wrap"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
              placeholder: t("common:searchLogs", "搜索操作、路径..."),
              allowClear: true,
              style: { width: 240, height: "2.25rem" },
              value: searchKeyword,
              onChange: (e) => setSearchKeyword(e.target.value),
              onPressEnter: () => setCurrentPage(1)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Select,
            {
              value: moduleFilter,
              onChange: (v) => {
                setModuleFilter(v || void 0);
                setCurrentPage(1);
              },
              style: { width: 140 },
              allowClear: true,
              placeholder: t("common:filterByModule", "模块筛选"),
              options: [
                { label: t("common:logModule.envManagement"), value: "环境管理" },
                { label: t("common:logModule.proxyManagement"), value: "代理管理" },
                { label: t("common:logModule.extensionManagement"), value: "扩展管理" },
                { label: t("common:logModule.bookmarkManagement"), value: "书签管理" },
                { label: t("common:logModule.teamManagement"), value: "团队管理" },
                { label: t("common:logModule.memberManagement"), value: "成员与权限" },
                { label: t("common:logModule.userManagement"), value: "用户管理" },
                { label: t("common:logModule.groupManagement"), value: "分组管理" },
                { label: t("common:logModule.authManagement"), value: "认证管理" },
                { label: t("common:logModule.other"), value: "其他" }
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Select,
            {
              value: statusFilter,
              onChange: (v) => {
                setStatusFilter(v || void 0);
                setCurrentPage(1);
              },
              style: { width: 130 },
              allowClear: true,
              placeholder: t("common:filterByStatus", "状态筛选"),
              options: [
                { label: t("common:statusSuccess", "成功"), value: "success" },
                { label: t("common:statusFail", "失败"), value: "fail" },
                { label: t("common:statusWarning", "警告"), value: "warning" }
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "text",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRestartIcon, {}),
              onClick: () => fetchData(),
              style: { width: "2.25rem", height: "2.25rem" },
              className: "OperateButton"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          borderRadius: "0.625rem",
          outline: "1px solid #f1f5f9",
          height: `calc(100vh - ${310}px)`,
          position: "relative",
          overflow: "hidden"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: bodyRef,
            style: {
              width: "100%",
              height: "100%",
              overflowX: "auto",
              overflowY: "auto",
              transform: "translateZ(0)",
              willChange: "scroll-position",
              contain: "layout style paint",
              scrollBehavior: "auto",
              overscrollBehavior: "contain",
              WebkitOverflowScrolling: "touch"
            },
            className: "custom-scrollbar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "table",
                {
                  style: {
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "none",
                    tableLayout: loading ? void 0 : "fixed",
                    minWidth: "58.75rem",
                    transform: "translateZ(0)",
                    contain: "layout style paint"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "thead",
                      {
                        style: {
                          position: "sticky",
                          top: 0,
                          zIndex: 10,
                          backgroundColor: "var(--Basic_light-1)"
                        },
                        children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headerGroup.headers.map((header, index2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "th",
                          {
                            style: {
                              ...TABLE_HEADER_STYLES.headerCell,
                              width: header.getSize(),
                              borderTopLeftRadius: index2 === 0 ? 10 : 0,
                              borderTopRightRadius: index2 === headerGroup.headers.length - 1 ? 10 : 0
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.25rem",
                                    width: "100%"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        flexShrink: 1,
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis"
                                      },
                                      children: flexRender(header.column.columnDef.header, header.getContext())
                                    }
                                  )
                                }
                              ),
                              index2 < headerGroup.headers.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_HEADER_STYLES.columnDivider }),
                              header.column.getCanResize() && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  onMouseDown: header.getResizeHandler(),
                                  onTouchStart: header.getResizeHandler(),
                                  onClick: (e) => e.stopPropagation(),
                                  style: {
                                    ...TABLE_HEADER_STYLES.resizeHandle,
                                    background: header.column.getIsResizing() ? "#5050FA" : "transparent",
                                    width: "10px",
                                    right: "-4px"
                                  }
                                }
                              )
                            ]
                          },
                          header.id
                        )) }, headerGroup.id))
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, style: EMPTY_STATE_STYLES.loadingCell, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: table.getRowModel().rows.map((row, index2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      TableRow,
                      {
                        row,
                        rowIndex: index2,
                        totalRows: table.getRowModel().rows.length,
                        dataVersion: dataVersionRef.current
                      },
                      row.id
                    )) }) })
                  ]
                }
              ),
              table.getRowModel().rows.length === 0 && !loading && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "1rem",
                    zIndex: 10,
                    background: "transparent"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "1.125rem"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: EmptyRecyclebinSvg,
                            alt: t("common:noData", "暂无数据"),
                            style: {
                              width: 229 / 1980 * windowWidth,
                              height: 221 / 1080 * windowHeight,
                              objectFit: "contain"
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: EMPTY_STATE_STYLES.text, children: t("common:noData", "暂无数据") })
                      ]
                    }
                  )
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Drawer,
      {
        title: t("common:logDetail", "日志详情"),
        open: !!detailLog,
        onClose: () => setDetailLog(null),
        width: 560,
        children: detailLog && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailItem, { label: "ID", value: detailLog.id }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:operator", "操作人"),
              value: detailLog.operatorName || detailLog.email || "-"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:action", "操作"),
              value: getActionLabel(detailLog.action)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailItem, { label: t("common:module", "模块"), value: detailLog.module || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:method", "方法"),
              value: detailLog.method ? /* @__PURE__ */ jsxRuntimeExports.jsx(ActionTypeTag, { method: detailLog.method }) : "-"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailItem, { label: t("common:path", "路径"), value: detailLog.path || "-", breakAll: true }),
          decompressedParams && Object.keys(decompressedParams).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:params", "操作对象"),
              value: renderParamsAsIds(decompressedParams, t)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:columns.status", "状态"),
              value: detailLog.status ? /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { color: statusColorMap[detailLog.status], children: detailLog.status }) : "-"
            }
          ),
          detailLog.errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:errorMsg", "错误信息"),
              value: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "pre",
                {
                  style: {
                    fontSize: 12,
                    color: "#FF4D4F",
                    background: "#fff2f0",
                    padding: 8,
                    borderRadius: 4,
                    maxHeight: 200,
                    overflow: "auto",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-all",
                    margin: 0
                  },
                  children: detailLog.errorMsg
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailItem, { label: "IP", value: detailLog.ip || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailItem, { label: t("common:location", "位置"), value: detailLog.location || "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DetailItem,
            {
              label: t("common:time", "时间"),
              value: detailLog.createdAt ? dayjs(detailLog.createdAt).format("YYYY-MM-DD HH:mm:ss") : "-"
            }
          )
        ] })
      }
    )
  ] });
};
const DetailItem = ({
  label,
  value,
  breakAll
}) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 16 }, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 600, marginBottom: 4 }, children: label }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: breakAll ? { wordBreak: "break-all" } : void 0, children: value })
] });
const OperationLogs$1 = React.memo(OperationLogs);
const Teamspage = () => {
  const { t } = useTranslation(["team", "common"]);
  const location = useLocation();
  const currentUser = useInitialState((state) => state.currentUser);
  const refresh = useInitialState((state) => state.refresh);
  const { showPrompt } = useUpgradePrompt();
  const { pagination, setPagination, setCurrentPage } = usePagination();
  const { page: currentPage, pageSize } = pagination;
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const { showSuccess, showError } = useSimpleMessage();
  const access = useAccess();
  const [tableData, setTableData] = reactExports.useState([]);
  const [selectedRows, setSelectedRows] = reactExports.useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const bodyRef = reactExports.useRef(null);
  const [sorting, setSorting] = reactExports.useState([]);
  const [columnResizeMode] = reactExports.useState("onChange");
  const [rowSelection, setRowSelection] = reactExports.useState({});
  const [columnSizing, setColumnSizing] = reactExports.useState(() => {
    const saved = localStorage.getItem("team-table-column-sizing");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(t("team:errors.parseColumnSizingFailed"), e);
        return {};
      }
    }
    return {};
  });
  reactExports.useEffect(() => {
    if (Object.keys(columnSizing).length > 0) {
      localStorage.setItem("team-table-column-sizing", JSON.stringify(columnSizing));
    }
  }, [columnSizing]);
  const [inviteOpen, setInviteOpen] = reactExports.useState(false);
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const [editingMemberId, setEditingMemberId] = reactExports.useState(null);
  const [editingMemberIsAdminCreated, setEditingMemberIsAdminCreated] = reactExports.useState(false);
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [assignToAll, setAssignToAll] = reactExports.useState(true);
  const [selectedGroups, setSelectedGroups] = reactExports.useState([]);
  const [groups, setGroups] = reactExports.useState([]);
  const [_allGroups, setAllGroups] = reactExports.useState([]);
  const [enableOpen, setEnableOpen] = reactExports.useState(false);
  const [actionType, setActionType] = reactExports.useState(t("team:actions.enable"));
  const [isPrivate, setIsPrivate] = reactExports.useState(false);
  const [editingPermissions, setEditingPermissions] = reactExports.useState({});
  const [invitePermissions, setInvitePermissions] = reactExports.useState({});
  const roleOptions = reactExports.useMemo(() => {
    const currentRole = currentUser?.teamInfo?.role || "member";
    if (currentRole === "super_admin") {
      return [
        {
          label: t("team:roles.admin"),
          value: "admin",
          description: t("team:roleDesc.admin")
        },
        {
          label: t("team:roles.member"),
          value: "member",
          description: t("team:roleDesc.member")
        }
      ];
    }
    if (currentRole === "admin") {
      return [
        {
          label: t("team:roles.member"),
          value: "member",
          description: t("team:roleDesc.member")
        }
      ];
    }
    return [];
  }, [t, currentUser]);
  const [selected, setSelected] = reactExports.useState();
  const selectRef = reactExports.useRef(null);
  const [selectedStatus, setSelectedStatus] = reactExports.useState("all");
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [searchKeyword, setSearchKeyword] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState();
  const optimizedRowSelectionChange = reactExports.useCallback(
    (updater) => {
      if (typeof updater === "function") {
        setRowSelection((old) => {
          const newSelection = updater(old);
          const newKeys = Object.keys(newSelection);
          const newRows = tableData.filter((_, index2) => newSelection[index2]);
          setSelectedRowKeys(newKeys);
          setSelectedRows(newRows);
          return newSelection;
        });
      } else {
        setRowSelection(updater);
        const newKeys = Object.keys(updater);
        const newRows = tableData.filter((_, index2) => updater[index2]);
        setSelectedRowKeys(newKeys);
        setSelectedRows(newRows);
      }
    },
    [tableData]
  );
  const SelectAllCheckbox = React.memo(
    function SelectAllCheckboxComponent({ table: table2 }) {
      const isAllSelected = table2.getIsAllRowsSelected();
      const isIndeterminate = table2.getIsSomeRowsSelected();
      const roleLevelMap = {
        super_admin: 3,
        admin: 2,
        member: 1
      };
      const currentRole = currentUser?.teamInfo?.role || "member";
      const currentEmail = currentUser?.email;
      const currentLevel = roleLevelMap[currentRole];
      const handleChange = () => {
        const rows = table2.getRowModel().rows;
        if (isAllSelected || isIndeterminate) {
          table2.setRowSelection({});
        } else {
          const allowedRowIds = rows.filter((row) => {
            const record = row.original;
            const recordLevel = roleLevelMap[record.role || "member"];
            const isSelf = record.email === currentEmail;
            const isHigherOrEqual = recordLevel >= currentLevel;
            return !isSelf && !isHigherOrEqual;
          }).map((row) => row.id);
          const newSelection = allowedRowIds.reduce((acc, id) => {
            acc[id] = true;
            return acc;
          }, {});
          table2.setRowSelection(newSelection);
        }
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: isAllSelected,
          indeterminate: isIndeterminate && !isAllSelected,
          onChange: handleChange,
          style: { cursor: "pointer" }
        }
      );
    },
    (prevProps, nextProps) => {
      const prevAllSelected = prevProps.table.getIsAllRowsSelected();
      const nextAllSelected = nextProps.table.getIsAllRowsSelected();
      const prevSomeSelected = prevProps.table.getIsSomeRowsSelected();
      const nextSomeSelected = nextProps.table.getIsSomeRowsSelected();
      return prevAllSelected === nextAllSelected && prevSomeSelected === nextSomeSelected;
    }
  );
  const RowSelectCheckbox = React.memo(
    function RowSelectCheckboxComponent({ row }) {
      const isSelected = row.getIsSelected();
      const record = row.original;
      const roleLevelMap = {
        super_admin: 3,
        admin: 2,
        member: 1
      };
      const currentLevel = roleLevelMap[currentUser?.teamInfo?.role || "member"];
      const recordLevel = roleLevelMap[record.role || "member"];
      const disabled = record.email === currentUser?.email || // 不能操作自己
      recordLevel >= currentLevel;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: isSelected,
          disabled,
          onChange: row.getToggleSelectedHandler(),
          style: { cursor: disabled ? "not-allowed" : "pointer" }
        }
      );
    },
    (prevProps, nextProps) => {
      return prevProps.row.getIsSelected() === nextProps.row.getIsSelected();
    }
  );
  const columnHelper = createColumnHelper();
  const columns = reactExports.useMemo(
    () => [
      // 选择列
      columnHelper.display({
        id: "select",
        header: ({ table: table2 }) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectAllCheckbox, { table: table2 }),
        cell: ({ row }) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSelectCheckbox, { row }),
        size: columnSizing["select"] || 50,
        minSize: 50,
        maxSize: 80,
        enableResizing: false
      }),
      // 登录邮箱列
      columnHelper.accessor("email", {
        id: "email",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.email") }),
        size: columnSizing["email"] || 150,
        cell: ({ row }) => {
          const record = row.original;
          return record.email || "";
        },
        minSize: 80,
        enableSorting: true,
        enableResizing: true
      }),
      // 操作列
      columnHelper.display({
        id: "option",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.actions") }),
        size: columnSizing["option"] || 150,
        minSize: 120,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          const roleLevelMap = {
            super_admin: 3,
            admin: 2,
            member: 1
          };
          const currentRole = currentUser?.teamInfo?.role || "member";
          const currentLevel = roleLevelMap[currentRole];
          const recordLevel = roleLevelMap[record.role || "member"];
          const disabled = !access.permissions.memberEdit || // 没有编辑权限
          record.email === currentUser?.email || // 不能操作自己
          recordLevel >= currentLevel;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: "0.375rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              disabled,
              onClick: () => {
                console.log("Opening edit modal for record:", record);
                console.log("Record ID:", record.id, "Type:", typeof record.id);
                console.log("Is admin created:", record.isAdminCreated);
                setEditingMemberId(record.id);
                setEditingMemberIsAdminCreated(record.isAdminCreated || false);
                const groups2 = isPrivate ? record.privateGroups : record.accessibleGroups;
                editForm.setFieldsValue({
                  id: record.userId,
                  username: record.username,
                  email: record.email,
                  role: record.role,
                  newPassword: void 0,
                  // 清空密码字段
                  remark: record.remark || "",
                  // 设置备注字段
                  groups: groups2 ? groups2.map((id) => String(id)) : []
                });
                console.log("Form values after set:", editForm.getFieldsValue());
                console.log("Setting isAdminCreated to:", record.isAdminCreated || false);
                setAssignToAll(groups2 === null);
                setSelectedGroups(groups2 ? groups2.map((id) => String(id)) : []);
                setSelected(record.role);
                const allKeys = getAllPermissionKeys();
                const memberPerms = record.permissions;
                const initialPerms = {};
                allKeys.forEach((key) => {
                  initialPerms[key] = hasPermission(record.role || "member", memberPerms, key);
                });
                setEditingPermissions(initialPerms);
                setEditOpen(true);
              },
              style: TABLE_STYLES.actionButton,
              children: t("team:accountSettings", { defaultValue: "账号设置" })
            }
          ) });
        }
      }),
      // 昵称列
      columnHelper.accessor("username", {
        id: "username",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.name") }),
        size: columnSizing["username"] || 120,
        cell: ({ row }) => {
          const record = row.original;
          const username = record.username || "";
          const handleCopy = async () => {
            if (!record.username) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              try {
                await navigator.clipboard.writeText(record.username);
                showSuccess(t("team:messages.copySuccess"));
              } catch (e) {
                showError(t("team:messages.copyFailed"));
              }
            } else {
              try {
                const textarea = document.createElement("textarea");
                textarea.value = record.username;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.focus();
                textarea.select();
                const ok = document.execCommand("copy");
                document.body.removeChild(textarea);
                if (ok) {
                  showSuccess(t("team:messages.copySuccess"));
                } else {
                  showError(t("team:messages.copyFailed"));
                }
              } catch (e) {
                showError(t("team:messages.copyFailed"));
              }
            }
          };
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                color: record.username ? "var(--Global-Colors-Navy-400, #5050FA)" : "var(--Basic_light-10, #101426)",
                cursor: record.username ? "pointer" : "default"
              },
              onClick: record.username ? handleCopy : void 0,
              children: username
            }
          );
        },
        minSize: 70,
        enableSorting: true,
        enableResizing: true
      }),
      // 备注列
      columnHelper.accessor("remark", {
        id: "remark",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.remark") }),
        size: columnSizing["remark"] || 150,
        cell: ({ row }) => {
          const record = row.original;
          const remark = record.remark || "";
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                color: "var(--Basic_light-10, #101426)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                display: "block"
              },
              title: remark,
              children: remark
            }
          );
        },
        minSize: 80,
        enableSorting: true,
        enableResizing: true
      }),
      // 角色列
      columnHelper.accessor("role", {
        id: "role",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.role") }),
        size: columnSizing["role"] || 120,
        minSize: 50,
        enableSorting: true,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          const roleMap = {
            super_admin: t("team:roles.owner"),
            admin: t("team:roles.admin"),
            member: t("team:roles.member")
          };
          return roleMap[record.role] || record.role;
        }
      }),
      // 已授权环境列
      columnHelper.accessor("env", {
        id: "env",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.environments") }),
        size: columnSizing["env"] || 180,
        minSize: 70,
        enableSorting: false,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          const hasGroups = record.privateGroups || record.accessibleGroups;
          return hasGroups ? t("team:display.group") : t("team:display.allEnvironments");
        }
      }),
      // 状态列
      columnHelper.accessor("status", {
        id: "status",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_STYLES.columnHeader, children: t("team:columns.status") }),
        size: columnSizing["status"] || 180,
        minSize: 70,
        enableSorting: true,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  width: "0.5rem",
                  height: "0.5rem",
                  borderRadius: "50%",
                  backgroundColor: record.status === 2 ? "red" : record.status === 0 ? "gray" : "#52C41A"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: record.status === 0 ? t("team:status.inactive") : record.status === 1 ? t("team:status.enabled") : t("team:status.disabled") })
          ] });
        }
      })
    ],
    [columnHelper, columnSizing, currentUser]
  );
  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      sorting,
      rowSelection,
      columnSizing,
      pagination: {
        pageIndex: currentPage - 1,
        pageSize
      }
    },
    enableRowSelection: true,
    manualPagination: true,
    pageCount: Math.ceil((pagination.total || 0) / pageSize),
    onRowSelectionChange: optimizedRowSelectionChange,
    onSortingChange: setSorting,
    onColumnSizingChange: setColumnSizing,
    onPaginationChange: (updater) => {
      if (typeof updater === "function") {
        const newPagination = updater({
          pageIndex: currentPage - 1,
          pageSize
        });
        setPagination((prev) => ({
          ...prev,
          page: newPagination.pageIndex + 1,
          pageSize: newPagination.pageSize
        }));
        setRowSelection({});
        setSelectedRows([]);
        setSelectedRowKeys([]);
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    // 注意：不使用 getPaginationRowModel，因为 manualPagination: true 表示服务端分页
    // 同时启用两者会导致客户端二次切片数据，造成数据丢失
    columnResizeMode,
    enableSortingRemoval: true,
    enableMultiSort: false,
    debugTable: false,
    debugHeaders: false,
    debugColumns: false
  });
  reactExports.useEffect(() => {
    const selectedModel = table.getSelectedRowModel();
    const newSelectedRows = selectedModel.rows.map((row) => row.original);
    const newSelectedKeys = selectedModel.rows.map((row) => row.id);
    setSelectedRows(newSelectedRows);
    setSelectedRowKeys(newSelectedKeys);
  }, [rowSelection, table]);
  const fetchTableData = reactExports.useCallback(async () => {
    if (pagination.path !== location.pathname || !(pagination.ready === void 0 || pagination.ready))
      return;
    setLoading(true);
    try {
      let sortField = "id";
      let sortOrder = "ASC";
      if (sorting.length > 0) {
        const sortInfo = sorting[0];
        sortField = sortInfo.id;
        sortOrder = sortInfo.desc ? "DESC" : "ASC";
      }
      const queryParams = {
        sortField,
        sortOrder,
        current: currentPage,
        pageSize,
        keyword: searchKeyword !== "" ? searchKeyword : void 0
      };
      if (selectedStatus !== "all") {
        const statusMap = {
          enabled: 1,
          disabled: 2,
          inactive: 0
        };
        queryParams.status = statusMap[selectedStatus];
      }
      const result = await getTeams(queryParams);
      const dataArray = Array.isArray(result?.data) ? result?.data : [];
      setTableData(dataArray);
      setPagination((prev) => ({
        ...prev,
        total: result?.total || result?.data?.length || 0,
        show: true
      }));
    } catch (error) {
      console.error(t("team:messages.fetchFailed"), error);
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    pageSize,
    sorting,
    searchKeyword,
    selectedStatus,
    pagination.path,
    pagination.ready,
    pagination.routeChangeToken,
    location.pathname
  ]);
  const refreshTable = reactExports.useCallback(() => {
    fetchTableData();
  }, [fetchTableData]);
  reactExports.useEffect(() => {
    if (!activeTab || activeTab === "members") {
      fetchTableData();
    }
  }, [fetchTableData, activeTab]);
  reactExports.useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      show: true
    }));
  }, [setPagination]);
  reactExports.useEffect(() => {
    const checkDeployment = async () => {
      const privateDeployment = await isPrivateDeployment();
      setIsPrivate(privateDeployment);
    };
    checkDeployment();
  }, []);
  reactExports.useEffect(() => {
    const fetchGroups = async () => {
      const res = await getGroupsData();
      if (res && res.data) {
        const transformedGroups = res.data.map((group) => ({
          value: String(group.id),
          label: group.name,
          ...group
        }));
        setGroups(transformedGroups);
        setAllGroups(transformedGroups);
      }
    };
    fetchGroups();
  }, []);
  const baseCellStyles = TABLE_STYLES;
  const TableRow = React.memo(
    ({ row, rowIndex, totalRows }) => {
      const isSelected = row.getIsSelected();
      const cells = row.getVisibleCells();
      const lastCellIndex = cells.length - 1;
      const [isHovered, setIsHovered] = reactExports.useState(false);
      const getBackgroundColor = () => {
        if (isSelected) return "var(--Global-Colors-Navy-25, #EDEDFF)";
        if (isHovered) return "#f1f5f9";
        return "#fff";
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            onMouseEnter: () => setIsHovered(true),
            onMouseLeave: () => setIsHovered(false),
            style: {
              backgroundColor: isHovered && !isSelected ? "#f1f5f9" : "transparent",
              transition: "background-color 0.15s ease"
            },
            children: cells.map((cell, index2) => {
              const isFirstCell = index2 === 0;
              const isLastCell = index2 === lastCellIndex;
              const isSelectCell = cell.column.id === "select";
              const cellStyle = {
                ...isSelected ? baseCellStyles.cellSelected : baseCellStyles.cellNormal,
                // select列使用原本的 padding
                padding: isSelectCell ? "0 0.75rem" : "0 0.5rem 0 0.375rem",
                width: cell.column.getSize(),
                borderTopLeftRadius: isFirstCell ? TABLE_SIZES.radiusXl : "0",
                borderBottomLeftRadius: isFirstCell ? TABLE_SIZES.radiusXl : "0",
                borderTopRightRadius: isLastCell ? TABLE_SIZES.radiusXl : "0",
                borderBottomRightRadius: isLastCell ? TABLE_SIZES.radiusXl : "0",
                height: TABLE_SIZES.rowHeight,
                backgroundColor: getBackgroundColor(),
                transition: "background-color 0.15s ease"
              };
              return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cellStyle, children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id);
            })
          },
          row.id
        ),
        rowIndex < totalRows - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: baseCellStyles.spacerRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: cells.length, style: baseCellStyles.spacerCell }) }, `spacer-${row.id}`)
      ] });
    },
    (prevProps, nextProps) => {
      return prevProps.row.id === nextProps.row.id && prevProps.rowIndex === nextProps.rowIndex && prevProps.totalRows === nextProps.totalRows && prevProps.row.getIsSelected() === nextProps.row.getIsSelected();
    }
  );
  const statusOptions = [
    { label: t("team:status.all"), value: "all" },
    { label: t("team:status.enabled"), value: "enabled" },
    { label: t("team:status.disabled"), value: "disabled" },
    { label: t("team:status.inactive"), value: "inactive" }
  ];
  const handleMenuClick = (key) => {
    setSelectedStatus(key);
  };
  const menu = /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "custom-dropdown-menu", children: statusOptions.map((option) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Menu.Item,
    {
      onClick: () => handleMenuClick(option.value),
      style: { display: "flex", alignItems: "center" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Checkbox, { checked: selectedStatus === option.value, style: { pointerEvents: "none" }, children: option.label })
    },
    option.value
  )) });
  const toolBarButtons = [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "text",
        disabled: selectedRows.length === 0 || !access.permissions.memberEnableDisable,
        style: {
          ...TOOLBAR_BUTTON_STYLES.base,
          opacity: selectedRows.length === 0 || !access.permissions.memberEnableDisable ? 0.4 : 1
        },
        className: `ToolBarButton`,
        onClick: () => {
          setEnableOpen(true);
          setActionType(t("team:actions.enable"));
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RulerCrossPenIcon, { active: false, className: "default-icon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RulerCrossPenIcon, { active: true, className: "hover-icon" }),
          t("team:actions.enable")
        ]
      },
      "open"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "text",
        disabled: selectedRows.length === 0 || !access.permissions.memberEnableDisable,
        style: {
          ...TOOLBAR_BUTTON_STYLES.base,
          opacity: selectedRows.length === 0 || !access.permissions.memberEnableDisable ? 0.4 : 1
        },
        className: `ToolBarButton`,
        onClick: () => {
          setEnableOpen(true);
          setActionType(t("team:actions.disable"));
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StopIcon, { active: false, className: "default-icon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StopIcon, { active: true, className: "hover-icon" }),
          t("team:actions.disable")
        ]
      },
      "close"
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "text",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: BanDanger }),
        style: {
          ...TOOLBAR_BUTTON_STYLES.danger,
          opacity: selectedRows.length === 0 || !access.permissions.memberRemove ? 0.4 : 1
        },
        className: "ToolBarRedButton",
        disabled: selectedRows.length === 0 || !access.permissions.memberRemove,
        onClick: () => {
          setEnableOpen(true);
          setActionType(t("team:actions.remove"));
        },
        children: t("team:actions.remove")
      },
      "delete"
    )
  ];
  const handleInvite = async () => {
    try {
      const values = await form.validateFields();
      const mode = values.mode === "account" ? "account" : "email";
      const currentRole = currentUser?.teamInfo?.role || "member";
      const targetRole = values.role;
      if (currentRole === "admin" && targetRole === "admin") {
        showError(
          t("team:messages.noPermissionToInviteAdmin", { defaultValue: "您没有权限邀请管理员" })
        );
        return;
      }
      if (!access.permissions.memberInvite) {
        showError(t("team:messages.noPermissionToInvite", { defaultValue: "您没有权限邀请成员" }));
        return;
      }
      setConfirmLoading(true);
      const groupsData = assignToAll ? null : selectedGroups;
      const showPerms = currentRole === "super_admin" && targetRole !== "super_admin";
      const permissionsPayload = showPerms ? getAllPermissionKeys().filter((key) => invitePermissions[key]) : void 0;
      if (mode === "account") {
        const payload = {
          username: values.username,
          password: values.password,
          role: values.role,
          remark: values.remark || ""
        };
        if (isPrivate) {
          payload.privateGroups = groupsData;
        } else {
          payload.accessibleGroups = groupsData;
        }
        if (permissionsPayload !== void 0) {
          payload.permissions = permissionsPayload;
        }
        await createMemberAccountByAdmin(payload);
        showSuccess(t("team:messages.createSuccess", { defaultValue: "创建成员成功" }));
      } else {
        const payload = {
          email: values.email,
          role: values.role,
          remark: values.remark || ""
        };
        if (isPrivate) {
          payload.privateGroups = groupsData;
        } else {
          payload.accessibleGroups = groupsData;
        }
        if (permissionsPayload !== void 0) {
          payload.permissions = permissionsPayload;
        }
        await inviteMembers(payload);
        showSuccess(t("team:messages.inviteSuccess"));
      }
      refreshTable();
      refresh().catch((err) => console.warn("refresh after invite/create failed", err));
      setInviteOpen(false);
      setSelected("");
      setAssignToAll(true);
      setSelectedGroups([]);
      form.resetFields();
    } catch (error) {
      console.error("Invite/Create member error:", error);
      const mode = form.getFieldValue("mode");
      if (mode === "account") {
        showError(
          error?.message || t("team:messages.createFailed", { defaultValue: "创建成员失败" })
        );
      } else {
        showError(error?.message || t("team:messages.inviteFailed"));
      }
    } finally {
      setConfirmLoading(false);
    }
  };
  const handleEdit = async () => {
    try {
      const values = await editForm.validateFields();
      const { id, role, newPassword } = values;
      console.log("Form values:", values);
      console.log("Editing member ID:", editingMemberId);
      console.log("Is admin created:", editingMemberIsAdminCreated);
      if (!editingMemberId) {
        console.error("Member ID is missing");
        showError(t("team:messages.memberIdMissing"));
        return;
      }
      const currentRole = currentUser?.teamInfo?.role || "member";
      const targetRole = role;
      if (currentRole === "admin" && targetRole === "admin") {
        showError(
          t("team:messages.noPermissionToSetAdmin", { defaultValue: "您没有权限设置管理员角色" })
        );
        return;
      }
      if (!access.permissions.memberEdit) {
        showError(t("team:messages.noPermissionToEdit", { defaultValue: "您没有权限编辑成员" }));
        return;
      }
      const groupsData = assignToAll ? null : selectedGroups;
      console.log("Editing member:", {
        id,
        role,
        groups: groupsData,
        hasNewPassword: !!newPassword,
        isPrivate
      });
      setConfirmLoading(true);
      const showPerms = currentRole === "super_admin" && targetRole !== "super_admin";
      const permissionsPayload = showPerms ? getAllPermissionKeys().filter((key) => editingPermissions[key]) : void 0;
      if (editingMemberIsAdminCreated) {
        const updateData = {
          role,
          remark: values.remark || ""
        };
        if (isPrivate) {
          updateData.privateGroups = groupsData;
        } else {
          updateData.accessibleGroups = groupsData;
        }
        if (newPassword && newPassword.trim() !== "") {
          updateData.newPassword = newPassword;
        }
        if (permissionsPayload !== void 0) {
          updateData.permissions = permissionsPayload;
        }
        await updateMemberAccount(id, updateData);
      } else {
        const updateData = {
          role,
          remark: values.remark || ""
        };
        if (isPrivate) {
          updateData.privateGroups = groupsData;
        } else {
          updateData.accessibleGroups = groupsData;
        }
        if (permissionsPayload !== void 0) {
          updateData.permissions = permissionsPayload;
        }
        await updateMembers(id, updateData);
      }
      showSuccess(t("team:messages.updateSuccess"));
      refreshTable();
      setEditOpen(false);
      setEditingMemberId(null);
      setEditingMemberIsAdminCreated(false);
      setAssignToAll(true);
      setSelectedGroups([]);
      setSelected("");
      editForm?.resetFields();
    } catch (error) {
      console.log(error);
    } finally {
      setConfirmLoading(false);
    }
  };
  const handleOperate = async (option) => {
    setConfirmLoading(true);
    if (option === t("team:actions.enable")) {
      try {
        const ids = selectedRows.map((item) => String(item.id));
        await enableMembers(ids);
        showSuccess(t("team:messages.enableSuccess"));
        refreshTable();
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setRowSelection({});
      } catch {
      } finally {
        setConfirmLoading(false);
      }
    } else if (option === t("team:actions.disable")) {
      try {
        const ids = selectedRows.map((item) => String(item.id));
        console.log(ids);
        await disbleMembers(ids);
        showSuccess(t("team:messages.disableSuccess"));
        refreshTable();
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setRowSelection({});
      } catch {
      } finally {
        setConfirmLoading(false);
      }
    } else {
      try {
        const ids = selectedRows.map((item) => String(item.id));
        await deleteMembers(ids, "remove");
        showSuccess(t("team:messages.deleteSuccess"));
        refreshTable();
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setRowSelection({});
      } catch {
      } finally {
        setConfirmLoading(false);
        refresh().catch((err) => console.warn("refresh after delete members failed", err));
      }
    }
    setEnableOpen(false);
  };
  const scrollRequestRef = reactExports.useRef(0);
  const handleScroll = reactExports.useCallback(() => {
    if (scrollRequestRef.current) {
      cancelAnimationFrame(scrollRequestRef.current);
    }
    scrollRequestRef.current = requestAnimationFrame(() => {
    });
  }, []);
  reactExports.useEffect(() => {
    return () => {
      if (scrollRequestRef.current) {
        cancelAnimationFrame(scrollRequestRef.current);
      }
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageContainer,
    {
      header: {
        style: {
          height: 60
        }
      },
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.pageTitle, children: t("team:title") }),
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TOOLBAR_LAYOUT_STYLES.rightContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "text",
            style: {
              ...TOOLBAR_BUTTON_STYLES.refresh,
              width: "2.25rem",
              height: "2.25rem"
            },
            className: `OperateButton`,
            onClick: (e) => {
              e.currentTarget.blur();
              refreshTable();
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRestartIcon, { active: false, className: "default-icon" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRestartIcon, { active: true, className: "hover-icon" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
            placeholder: t("team:buttons.search"),
            allowClear: true,
            style: INPUT_STYLES.search,
            value: searchKeyword,
            onChange: (e) => {
              console.log(e.target.value);
              setSearchKeyword(e.target.value);
            },
            onPressEnter: () => refreshTable()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { overlay: menu, trigger: ["click"], placement: "bottomRight", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            style: TOOLBAR_BUTTON_STYLES.filter,
            className: `OperateButton`,
            onClick: (e) => {
              e.currentTarget.blur();
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectIcon, { active: false, className: "default-icon" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectIcon, { active: true, className: "hover-icon" }),
              t("team:buttons.filter")
            ]
          }
        ) }),
        access.permissions.memberInvite && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "text",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: PlusIconSvg }),
            onClick: (e) => {
              e.currentTarget.blur();
              const subscriptionInfo = currentUser?.subscriptionInfo;
              const limit = subscriptionInfo?.teams?.limit ?? 0;
              const used = subscriptionInfo?.teams?.used ?? 0;
              if (used >= limit) {
                showPrompt(
                  t("team:inviteMember"),
                  t("team:messages.quotaExceeded", {
                    defaultValue: "团队成员数量已达上限，升级套餐可继续邀请。"
                  })
                );
                return;
              }
              setInviteOpen(true);
            },
            className: "OperatePurpleButton",
            style: TOOLBAR_BUTTON_STYLES.primary,
            children: t("team:inviteMember")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tabs,
          {
            activeKey: activeTab || "members",
            onChange: (key) => {
              setActiveTab(key);
              setCurrentPage(1);
            },
            items: [
              {
                key: "members",
                label: t("team:tabs.members", "成员管理"),
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        marginBottom: "0.625rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.375rem"
                      },
                      children: toolBarButtons
                    }
                  ),
                  selectedRowKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SELECTION_HINT_STYLES.container, children: [
                    t("team:display.selected"),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SELECTION_HINT_STYLES.count, children: selectedRowKeys.length }),
                    " ",
                    t("team:display.items")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        borderRadius: "0.625rem",
                        outline: "1px solid #f1f5f9",
                        height: `calc(100vh - ${220 + (selectedRowKeys.length > 0 ? 145 : 120)}px)`,
                        position: "relative",
                        overflow: "hidden"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          ref: bodyRef,
                          style: {
                            width: "100%",
                            height: "100%",
                            overflowX: "auto",
                            overflowY: "auto",
                            transform: "translateZ(0)",
                            willChange: "scroll-position",
                            contain: "layout style paint",
                            scrollBehavior: "auto",
                            overscrollBehavior: "contain",
                            WebkitOverflowScrolling: "touch"
                          },
                          className: "custom-scrollbar",
                          onScroll: handleScroll,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "table",
                              {
                                style: {
                                  width: "100%",
                                  borderCollapse: "collapse",
                                  border: "none",
                                  tableLayout: loading ? void 0 : "fixed",
                                  minWidth: "58.75rem",
                                  transform: "translateZ(0)",
                                  contain: "layout style paint"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "thead",
                                    {
                                      style: {
                                        position: "sticky",
                                        top: 0,
                                        zIndex: 10,
                                        backgroundColor: "var(--Basic_light-1)"
                                      },
                                      children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headerGroup.headers.map((header, index2) => {
                                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "th",
                                          {
                                            style: {
                                              ...TABLE_HEADER_STYLES.headerCell,
                                              width: header.getSize(),
                                              padding: header.id === "select" ? "0 0.75rem" : void 0,
                                              cursor: header.column.getCanSort() ? "pointer" : "default",
                                              borderTopLeftRadius: index2 === 0 ? 10 : 0,
                                              borderTopRightRadius: index2 === headerGroup.headers.length - 1 ? 10 : 0
                                            },
                                            onClick: header.column.getToggleSortingHandler(),
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                                "div",
                                                {
                                                  style: {
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "0.25rem",
                                                    width: "100%"
                                                  },
                                                  children: [
                                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                      "div",
                                                      {
                                                        style: {
                                                          flexShrink: 1,
                                                          whiteSpace: "nowrap",
                                                          overflow: "hidden",
                                                          textOverflow: "ellipsis"
                                                        },
                                                        children: flexRender(
                                                          header.column.columnDef.header,
                                                          header.getContext()
                                                        )
                                                      }
                                                    ),
                                                    header.column.getCanSort() && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                      "span",
                                                      {
                                                        style: {
                                                          flexShrink: 0,
                                                          display: "flex",
                                                          alignItems: "center"
                                                        },
                                                        children: {
                                                          asc: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                            "img",
                                                            {
                                                              src: CaretDown,
                                                              style: TABLE_HEADER_STYLES.sortIcon
                                                            }
                                                          ),
                                                          desc: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                            "img",
                                                            {
                                                              src: CaretUp,
                                                              style: TABLE_HEADER_STYLES.sortIcon
                                                            }
                                                          )
                                                        }[header.column.getIsSorted()] ?? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                                          "div",
                                                          {
                                                            style: {
                                                              display: "flex",
                                                              flexDirection: "column"
                                                            },
                                                            children: [
                                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                                "img",
                                                                {
                                                                  src: CaretDown,
                                                                  style: {
                                                                    ...TABLE_HEADER_STYLES.sortIcon,
                                                                    display: "block"
                                                                  }
                                                                }
                                                              ),
                                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                                "img",
                                                                {
                                                                  src: CaretUp,
                                                                  style: {
                                                                    ...TABLE_HEADER_STYLES.sortIcon,
                                                                    display: "block",
                                                                    marginTop: "-0.125rem"
                                                                  }
                                                                }
                                                              )
                                                            ]
                                                          }
                                                        )
                                                      }
                                                    )
                                                  ]
                                                }
                                              ),
                                              index2 < headerGroup.headers.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TABLE_HEADER_STYLES.columnDivider }),
                                              header.column.getCanResize() && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "div",
                                                {
                                                  onMouseDown: header.getResizeHandler(),
                                                  onTouchStart: header.getResizeHandler(),
                                                  onClick: (e) => {
                                                    e.stopPropagation();
                                                  },
                                                  style: {
                                                    ...TABLE_HEADER_STYLES.resizeHandle,
                                                    background: header.column.getIsResizing() ? "#5050FA" : "transparent",
                                                    width: "10px",
                                                    right: "-4px"
                                                  }
                                                }
                                              )
                                            ]
                                          },
                                          header.id
                                        );
                                      }) }, headerGroup.id))
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, style: EMPTY_STATE_STYLES.loadingCell, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: table.getRowModel().rows.map((row, index2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    TableRow,
                                    {
                                      row,
                                      rowIndex: index2,
                                      totalRows: table.getRowModel().rows.length
                                    },
                                    row.id
                                  )) }) })
                                ]
                              }
                            ),
                            table.getRowModel().rows.length === 0 && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    width: table.getTotalSize(),
                                    height: 1,
                                    visibility: "hidden"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "1rem",
                                    pointerEvents: "auto",
                                    zIndex: 10,
                                    background: "transparent"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flex: 1,
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        backgroundColor: "white",
                                        height: "100%",
                                        minWidth: 940 / 1980 * windowWidth,
                                        gap: "1.125rem",
                                        marginTop: 60 / 1080 * windowHeight
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: EmptyRecyclebinSvg,
                                            alt: t("team:emptyState.noData"),
                                            style: {
                                              width: 229 / 1980 * windowWidth,
                                              height: 221 / 1080 * windowHeight,
                                              objectFit: "contain"
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: EMPTY_STATE_STYLES.text, children: t("team:emptyState.noData") })
                                      ]
                                    }
                                  )
                                }
                              )
                            ] })
                          ]
                        }
                      )
                    }
                  )
                ] })
              },
              {
                key: "operationLogs",
                label: t("team:tabs.operationLogs", "操作日志"),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(OperationLogs$1, { active: activeTab === "operationLogs" })
              }
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InviteMemberModal,
          {
            open: inviteOpen,
            loading: confirmLoading,
            assignToAll,
            selectedGroups,
            groups,
            selected: selected || (roleOptions.length > 0 ? roleOptions[0].value : void 0),
            selectRef,
            roleOptions,
            showPermissions: (() => {
              const currentRole = currentUser?.teamInfo?.role || "member";
              const targetRole = selected || (roleOptions.length > 0 ? roleOptions[0].value : "member");
              return currentRole === "super_admin" && targetRole !== "super_admin";
            })(),
            permissions: invitePermissions,
            onPermissionsChange: setInvitePermissions,
            onCancel: () => {
              setInviteOpen(false);
              setSelected("");
              setAssignToAll(true);
              setSelectedGroups([]);
              setInvitePermissions({});
              form.resetFields();
            },
            onConfirm: handleInvite,
            onAssignToAllChange: setAssignToAll,
            onSelectedGroupsChange: setSelectedGroups,
            onSelectedChange: setSelected,
            form
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EditMemberModal,
          {
            open: editOpen,
            loading: confirmLoading,
            assignToAll,
            selectedGroups,
            groups,
            selected,
            selectRef,
            roleOptions,
            currentUserRole: currentUser?.teamInfo?.role || "member",
            isAdminCreated: editingMemberIsAdminCreated,
            showPermissions: currentUser?.teamInfo?.role === "super_admin",
            permissions: editingPermissions,
            onPermissionsChange: setEditingPermissions,
            onCancel: () => {
              setEditOpen(false);
              setEditingMemberId(null);
              setEditingMemberIsAdminCreated(false);
              setAssignToAll(true);
              setSelectedGroups([]);
              setSelected("");
              setEditingPermissions({});
              editForm?.resetFields();
            },
            onConfirm: handleEdit,
            onAssignToAllChange: setAssignToAll,
            onSelectedGroupsChange: setSelectedGroups,
            onSelectedChange: setSelected,
            form: editForm
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MemberActionModal,
          {
            open: enableOpen,
            loading: confirmLoading,
            actionType,
            selectedCount: selectedRows.length,
            onCancel: () => setEnableOpen(false),
            onConfirm: () => handleOperate(actionType)
          }
        )
      ]
    }
  );
};
const index = React.memo(Teamspage);
export {
  index as default
};
