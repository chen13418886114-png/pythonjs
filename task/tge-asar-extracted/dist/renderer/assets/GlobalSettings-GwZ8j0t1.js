import { r as reactExports, b as _objectSpread2, _ as _typeof, R as React, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useUnsavedChangesStore } from "./unsavedChanges-BS_4OrS3.js";
import { aA as _slicedToArray, aC as useLayoutEffect, aQ as useEvent, d7 as useId, aD as Portal, c as classNames, T as _extends, af as pickAttrs, _ as _toConsumableArray, a6 as _objectWithoutProperties, Q as useMergedState, J as useLocale, K as localeValues, ch as RefIcon, B as Button, I as genStyleHooks, am as merge, ao as resetComponent, ag as unit, aH as genFocusStyle, c1 as FastColor, dU as withPureRenderTheme, C as ConfigContext, aE as useClosable$1, as as cloneElement, c0 as useToken, aK as useZIndex, aM as zIndexContext, b as useTranslation, M as Modal, a as useInitialState, z as usePlanAccess, y as useAccess, cq as CLOUD2_CLOUD5_BASE_URL, cp as LEGACY_CLOUD2_CLOUD5_URLS, H as clearDeploymentConfigCache, dE as sendEmailCode, dV as verifyEndToEnd, dW as getLoginDevices, aw as staticMethods, h as getGlobalSettings, dX as setGlobalSettings } from "./index-DIDChr1b.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { d as ACCOUNT_SECURITY_STYLES, e as AUTHORIZED_METHOD_STYLES, B as BROWSER_START_PAGE_STYLES, f as CLEAR_CLOUD_DATA_STYLES, g as DATA_SYNC_SETTING_STYLES, h as END_TO_END_STYLES, i as UnionError, j as SETTING_ITEM_STYLES, k as END_TO_END_MODAL_STYLES, M as MODAL_STYLES, l as SECURITY_SETTING_STYLES, m as URL_MANAGEMENT_STYLES, n as CONTAINER_STYLES, o as SIDEBAR_STYLES } from "./index-1b_N8ZmM.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { B as clearSyncCacheAll } from "./api-B2oM9QwQ.js";
import { c as clearIcon } from "./Clear-Chj1u8V5.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { D as Divider } from "./index-B915llSv.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { e as exclamationCircle } from "./exclamation-circle-LQB1o5pt.js";
import { a as useUpgradePrompt } from "./UpgradePrompt-Di8_Ito6.js";
import { f as updateRouteConfig, j as getRouteConfig } from "./api-CntWKTuy.js";
import { a as Trigger, d as getArrowStyle, M as MAX_VERTICAL_CONTENT_RADIUS, e as getArrowOffsetToken, b as getArrowToken, f as getPlacements$1, T as Tooltip } from "./index-DFa6Peb6.js";
import { t as RawPurePanel } from "./zh_CN-Byg1xr3R.js";
import { K as KeySvg } from "./Key-BbYxp2sC.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { b as Space } from "./index-WcdP_fil.js";
import { g as getCheckerOptions } from "./api-BMdjgl0_.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { E as Empty, S as Select } from "./index-DEVh_icG.js";
import { T as Tag } from "./index-CMrmgu8O.js";
import { R as RefIcon$1 } from "./ExclamationCircleOutlined-DZvQbaUt.js";
import { R as RefIcon$2 } from "./SaveOutlined-BYkuQPyC.js";
import { R as Row, C as Col } from "./row-D2UU9KGC.js";
import { R as RefIcon$3 } from "./QuestionCircleOutlined-q5hGNpZe.js";
import { T as TypedInputNumber } from "./index-txMNv08l.js";
import { S as Segmented } from "./index-DQe4xLgO.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import "./Captch-Cs_KZsGW.js";
import "./Search-A-BFSVa_eq.js";
import "./index-PVvyzL73.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-cQfWzaKD.js";
import "./index-CefheRKT.js";
import "./Breadcrumb-CeHzzQqZ.js";
import "./index-L4f5pIW2.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./useForm-CHF_kg3K.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./isMobile-Cj7BSldQ.js";
import "./CheckOutlined-D3cZG7v0.js";
function isConfigObj(closable) {
  return closable !== null && _typeof(closable) === "object";
}
function getClosableConfig(closable, closeIcon, preset) {
  if (closable === false || closeIcon === false && (!isConfigObj(closable) || !closable.closeIcon)) {
    return null;
  }
  var mergedCloseIcon = typeof closeIcon !== "boolean" ? closeIcon : void 0;
  if (isConfigObj(closable)) {
    var _closable$closeIcon;
    return _objectSpread2(_objectSpread2({}, closable), {}, {
      closeIcon: (_closable$closeIcon = closable.closeIcon) !== null && _closable$closeIcon !== void 0 ? _closable$closeIcon : mergedCloseIcon
    });
  }
  return preset || closable || closeIcon ? {
    closeIcon: mergedCloseIcon
  } : "empty";
}
function useClosable(stepClosable, stepCloseIcon, closable, closeIcon) {
  return reactExports.useMemo(function() {
    var stepClosableConfig = getClosableConfig(stepClosable, stepCloseIcon, false);
    var rootClosableConfig = getClosableConfig(closable, closeIcon, true);
    if (stepClosableConfig !== "empty") {
      return stepClosableConfig;
    }
    return rootClosableConfig;
  }, [closable, closeIcon, stepClosable, stepCloseIcon]);
}
function isInViewPort(element) {
  var viewWidth = window.innerWidth || document.documentElement.clientWidth;
  var viewHeight = window.innerHeight || document.documentElement.clientHeight;
  var _element$getBoundingC = element.getBoundingClientRect(), top = _element$getBoundingC.top, right = _element$getBoundingC.right, bottom = _element$getBoundingC.bottom, left = _element$getBoundingC.left;
  return top >= 0 && left >= 0 && right <= viewWidth && bottom <= viewHeight;
}
function getPlacement(targetElement, placement, stepPlacement) {
  var _ref;
  return (_ref = stepPlacement !== null && stepPlacement !== void 0 ? stepPlacement : placement) !== null && _ref !== void 0 ? _ref : targetElement === null ? "center" : "bottom";
}
function isValidNumber(val) {
  return typeof val === "number" && !Number.isNaN(val);
}
function useTarget(target, open, gap, scrollIntoViewOptions) {
  var _useState = reactExports.useState(void 0), _useState2 = _slicedToArray(_useState, 2), targetElement = _useState2[0], setTargetElement = _useState2[1];
  useLayoutEffect(function() {
    var nextElement = typeof target === "function" ? target() : target;
    setTargetElement(nextElement || null);
  });
  var _useState3 = reactExports.useState(null), _useState4 = _slicedToArray(_useState3, 2), posInfo = _useState4[0], setPosInfo = _useState4[1];
  var updatePos = useEvent(function() {
    if (targetElement) {
      if (!isInViewPort(targetElement) && open) {
        targetElement.scrollIntoView(scrollIntoViewOptions);
      }
      var _targetElement$getBou = targetElement.getBoundingClientRect(), left = _targetElement$getBou.left, top = _targetElement$getBou.top, width = _targetElement$getBou.width, height = _targetElement$getBou.height;
      var nextPosInfo = {
        left,
        top,
        width,
        height,
        radius: 0
      };
      setPosInfo(function(origin) {
        if (JSON.stringify(origin) !== JSON.stringify(nextPosInfo)) {
          return nextPosInfo;
        }
        return origin;
      });
    } else {
      setPosInfo(null);
    }
  });
  var getGapOffset = function getGapOffset2(index) {
    var _ref;
    return (_ref = Array.isArray(gap === null || gap === void 0 ? void 0 : gap.offset) ? gap === null || gap === void 0 ? void 0 : gap.offset[index] : gap === null || gap === void 0 ? void 0 : gap.offset) !== null && _ref !== void 0 ? _ref : 6;
  };
  useLayoutEffect(function() {
    updatePos();
    window.addEventListener("resize", updatePos);
    return function() {
      window.removeEventListener("resize", updatePos);
    };
  }, [targetElement, open, updatePos]);
  var mergedPosInfo = reactExports.useMemo(function() {
    if (!posInfo) {
      return posInfo;
    }
    var gapOffsetX = getGapOffset(0);
    var gapOffsetY = getGapOffset(1);
    var gapRadius = isValidNumber(gap === null || gap === void 0 ? void 0 : gap.radius) ? gap === null || gap === void 0 ? void 0 : gap.radius : 2;
    return {
      left: posInfo.left - gapOffsetX,
      top: posInfo.top - gapOffsetY,
      width: posInfo.width + gapOffsetX * 2,
      height: posInfo.height + gapOffsetY * 2,
      radius: gapRadius
    };
  }, [posInfo, gap]);
  return [mergedPosInfo, targetElement];
}
var COVER_PROPS = {
  fill: "transparent",
  pointerEvents: "auto"
};
var Mask = function Mask2(props) {
  var prefixCls = props.prefixCls, rootClassName = props.rootClassName, pos = props.pos, showMask = props.showMask, _props$style = props.style, style = _props$style === void 0 ? {} : _props$style, _props$fill = props.fill, fill = _props$fill === void 0 ? "rgba(0,0,0,0.5)" : _props$fill, open = props.open, animated = props.animated, zIndex = props.zIndex, disabledInteraction = props.disabledInteraction;
  var id = useId();
  var maskId = "".concat(prefixCls, "-mask-").concat(id);
  var mergedAnimated = _typeof(animated) === "object" ? animated === null || animated === void 0 ? void 0 : animated.placeholder : animated;
  var isSafari = typeof navigator !== "undefined" && /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  var maskRectSize = isSafari ? {
    width: "100%",
    height: "100%"
  } : {
    width: "100vw",
    height: "100vh"
  };
  return /* @__PURE__ */ React.createElement(Portal, {
    open,
    autoLock: true
  }, /* @__PURE__ */ React.createElement("div", {
    className: classNames("".concat(prefixCls, "-mask"), rootClassName),
    style: _objectSpread2({
      position: "fixed",
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      zIndex,
      pointerEvents: pos && !disabledInteraction ? "none" : "auto"
    }, style)
  }, showMask ? /* @__PURE__ */ React.createElement("svg", {
    style: {
      width: "100%",
      height: "100%"
    }
  }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("mask", {
    id: maskId
  }, /* @__PURE__ */ React.createElement("rect", _extends({
    x: "0",
    y: "0"
  }, maskRectSize, {
    fill: "white"
  })), pos && /* @__PURE__ */ React.createElement("rect", {
    x: pos.left,
    y: pos.top,
    rx: pos.radius,
    width: pos.width,
    height: pos.height,
    fill: "black",
    className: mergedAnimated ? "".concat(prefixCls, "-placeholder-animated") : ""
  }))), /* @__PURE__ */ React.createElement("rect", {
    x: "0",
    y: "0",
    width: "100%",
    height: "100%",
    fill,
    mask: "url(#".concat(maskId, ")")
  }), pos && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("rect", _extends({}, COVER_PROPS, {
    x: "0",
    y: "0",
    width: "100%",
    height: pos.top
  })), /* @__PURE__ */ React.createElement("rect", _extends({}, COVER_PROPS, {
    x: "0",
    y: "0",
    width: pos.left,
    height: "100%"
  })), /* @__PURE__ */ React.createElement("rect", _extends({}, COVER_PROPS, {
    x: "0",
    y: pos.top + pos.height,
    width: "100%",
    height: "calc(100vh - ".concat(pos.top + pos.height, "px)")
  })), /* @__PURE__ */ React.createElement("rect", _extends({}, COVER_PROPS, {
    x: pos.left + pos.width,
    y: "0",
    width: "calc(100vw - ".concat(pos.left + pos.width, "px)"),
    height: "100%"
  })))) : null));
};
var targetOffset = [0, 0];
var basePlacements = {
  left: {
    points: ["cr", "cl"],
    offset: [-8, 0]
  },
  right: {
    points: ["cl", "cr"],
    offset: [8, 0]
  },
  top: {
    points: ["bc", "tc"],
    offset: [0, -8]
  },
  bottom: {
    points: ["tc", "bc"],
    offset: [0, 8]
  },
  topLeft: {
    points: ["bl", "tl"],
    offset: [0, -8]
  },
  leftTop: {
    points: ["tr", "tl"],
    offset: [-8, 0]
  },
  topRight: {
    points: ["br", "tr"],
    offset: [0, -8]
  },
  rightTop: {
    points: ["tl", "tr"],
    offset: [8, 0]
  },
  bottomRight: {
    points: ["tr", "br"],
    offset: [0, 8]
  },
  rightBottom: {
    points: ["bl", "br"],
    offset: [8, 0]
  },
  bottomLeft: {
    points: ["tl", "bl"],
    offset: [0, 8]
  },
  leftBottom: {
    points: ["br", "bl"],
    offset: [-8, 0]
  }
};
function getPlacements() {
  var arrowPointAtCenter = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
  var placements = {};
  Object.keys(basePlacements).forEach(function(key) {
    placements[key] = _objectSpread2(_objectSpread2({}, basePlacements[key]), {}, {
      autoArrow: arrowPointAtCenter,
      targetOffset
    });
  });
  return placements;
}
getPlacements();
function DefaultPanel(props) {
  var _closable$closeIcon;
  var prefixCls = props.prefixCls, current = props.current, total = props.total, title = props.title, description = props.description, onClose = props.onClose, onPrev = props.onPrev, onNext = props.onNext, onFinish = props.onFinish, className = props.className, closable = props.closable;
  var ariaProps = pickAttrs(closable || {}, true);
  var closeIcon = (_closable$closeIcon = closable === null || closable === void 0 ? void 0 : closable.closeIcon) !== null && _closable$closeIcon !== void 0 ? _closable$closeIcon : /* @__PURE__ */ reactExports.createElement("span", {
    className: "".concat(prefixCls, "-close-x")
  }, "×");
  var mergedClosable = !!closable;
  return /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames("".concat(prefixCls, "-content"), className)
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-inner")
  }, mergedClosable && /* @__PURE__ */ reactExports.createElement("button", _extends({
    type: "button",
    onClick: onClose,
    "aria-label": "Close"
  }, ariaProps, {
    className: "".concat(prefixCls, "-close")
  }), closeIcon), /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-header")
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-title")
  }, title)), /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-description")
  }, description), /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-footer")
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-sliders")
  }, total > 1 ? _toConsumableArray(Array.from({
    length: total
  }).keys()).map(function(item, index) {
    return /* @__PURE__ */ reactExports.createElement("span", {
      key: item,
      className: index === current ? "active" : ""
    });
  }) : null), /* @__PURE__ */ reactExports.createElement("div", {
    className: "".concat(prefixCls, "-buttons")
  }, current !== 0 ? /* @__PURE__ */ reactExports.createElement("button", {
    className: "".concat(prefixCls, "-prev-btn"),
    onClick: onPrev
  }, "Prev") : null, current === total - 1 ? /* @__PURE__ */ reactExports.createElement("button", {
    className: "".concat(prefixCls, "-finish-btn"),
    onClick: onFinish
  }, "Finish") : /* @__PURE__ */ reactExports.createElement("button", {
    className: "".concat(prefixCls, "-next-btn"),
    onClick: onNext
  }, "Next")))));
}
var TourStep = function TourStep2(props) {
  var current = props.current, renderPanel = props.renderPanel;
  return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, typeof renderPanel === "function" ? renderPanel(props, current) : /* @__PURE__ */ reactExports.createElement(DefaultPanel, props));
};
var _excluded = ["prefixCls", "steps", "defaultCurrent", "current", "onChange", "onClose", "onFinish", "open", "mask", "arrow", "rootClassName", "placement", "renderPanel", "gap", "animated", "scrollIntoViewOptions", "zIndex", "closeIcon", "closable", "builtinPlacements", "disabledInteraction"];
var CENTER_PLACEHOLDER = {
  left: "50%",
  top: "50%",
  width: 1,
  height: 1
};
var defaultScrollIntoViewOptions = {
  block: "center",
  inline: "center"
};
var Tour$1 = function Tour(props) {
  var _props$prefixCls = props.prefixCls, prefixCls = _props$prefixCls === void 0 ? "rc-tour" : _props$prefixCls, _props$steps = props.steps, steps = _props$steps === void 0 ? [] : _props$steps, defaultCurrent = props.defaultCurrent, current = props.current, onChange = props.onChange, onClose = props.onClose, _onFinish = props.onFinish, open = props.open, _props$mask = props.mask, mask = _props$mask === void 0 ? true : _props$mask, _props$arrow = props.arrow, arrow = _props$arrow === void 0 ? true : _props$arrow, rootClassName = props.rootClassName, placement = props.placement, renderPanel = props.renderPanel, gap = props.gap, animated = props.animated, _props$scrollIntoView = props.scrollIntoViewOptions, scrollIntoViewOptions = _props$scrollIntoView === void 0 ? defaultScrollIntoViewOptions : _props$scrollIntoView, _props$zIndex = props.zIndex, zIndex = _props$zIndex === void 0 ? 1001 : _props$zIndex, closeIcon = props.closeIcon, closable = props.closable, builtinPlacements = props.builtinPlacements, disabledInteraction = props.disabledInteraction, restProps = _objectWithoutProperties(props, _excluded);
  var triggerRef = reactExports.useRef();
  var _useMergedState = useMergedState(0, {
    value: current,
    defaultValue: defaultCurrent
  }), _useMergedState2 = _slicedToArray(_useMergedState, 2), mergedCurrent = _useMergedState2[0], setMergedCurrent = _useMergedState2[1];
  var _useMergedState3 = useMergedState(void 0, {
    value: open,
    postState: function postState(origin) {
      return mergedCurrent < 0 || mergedCurrent >= steps.length ? false : origin !== null && origin !== void 0 ? origin : true;
    }
  }), _useMergedState4 = _slicedToArray(_useMergedState3, 2), mergedOpen = _useMergedState4[0], setMergedOpen = _useMergedState4[1];
  var _React$useState = reactExports.useState(mergedOpen), _React$useState2 = _slicedToArray(_React$useState, 2), hasOpened = _React$useState2[0], setHasOpened = _React$useState2[1];
  var openRef = reactExports.useRef(mergedOpen);
  useLayoutEffect(function() {
    if (mergedOpen) {
      if (!openRef.current) {
        setMergedCurrent(0);
      }
      setHasOpened(true);
    }
    openRef.current = mergedOpen;
  }, [mergedOpen]);
  var _ref = steps[mergedCurrent] || {}, target = _ref.target, stepPlacement = _ref.placement, stepStyle = _ref.style, stepArrow = _ref.arrow, stepClassName = _ref.className, stepMask = _ref.mask, _ref$scrollIntoViewOp = _ref.scrollIntoViewOptions, stepScrollIntoViewOptions = _ref$scrollIntoViewOp === void 0 ? defaultScrollIntoViewOptions : _ref$scrollIntoViewOp, stepCloseIcon = _ref.closeIcon, stepClosable = _ref.closable;
  var mergedClosable = useClosable(stepClosable, stepCloseIcon, closable, closeIcon);
  var mergedMask = mergedOpen && (stepMask !== null && stepMask !== void 0 ? stepMask : mask);
  var mergedScrollIntoViewOptions = stepScrollIntoViewOptions !== null && stepScrollIntoViewOptions !== void 0 ? stepScrollIntoViewOptions : scrollIntoViewOptions;
  var _useTarget = useTarget(target, open, gap, mergedScrollIntoViewOptions), _useTarget2 = _slicedToArray(_useTarget, 2), posInfo = _useTarget2[0], targetElement = _useTarget2[1];
  var mergedPlacement = getPlacement(targetElement, placement, stepPlacement);
  var mergedArrow = targetElement ? typeof stepArrow === "undefined" ? arrow : stepArrow : false;
  var arrowPointAtCenter = _typeof(mergedArrow) === "object" ? mergedArrow.pointAtCenter : false;
  useLayoutEffect(function() {
    var _triggerRef$current;
    (_triggerRef$current = triggerRef.current) === null || _triggerRef$current === void 0 ? void 0 : _triggerRef$current.forceAlign();
  }, [arrowPointAtCenter, mergedCurrent]);
  var onInternalChange = function onInternalChange2(nextCurrent) {
    setMergedCurrent(nextCurrent);
    onChange === null || onChange === void 0 ? void 0 : onChange(nextCurrent);
  };
  var mergedBuiltinPlacements = reactExports.useMemo(function() {
    if (builtinPlacements) {
      return typeof builtinPlacements === "function" ? builtinPlacements({
        arrowPointAtCenter
      }) : builtinPlacements;
    }
    return getPlacements(arrowPointAtCenter);
  }, [builtinPlacements, arrowPointAtCenter]);
  if (targetElement === void 0 || !hasOpened) {
    return null;
  }
  var handleClose = function handleClose2() {
    setMergedOpen(false);
    onClose === null || onClose === void 0 ? void 0 : onClose(mergedCurrent);
  };
  var getPopupElement = function getPopupElement2() {
    return /* @__PURE__ */ reactExports.createElement(TourStep, _extends({
      arrow: mergedArrow,
      key: "content",
      prefixCls,
      total: steps.length,
      renderPanel,
      onPrev: function onPrev() {
        onInternalChange(mergedCurrent - 1);
      },
      onNext: function onNext() {
        onInternalChange(mergedCurrent + 1);
      },
      onClose: handleClose,
      current: mergedCurrent,
      onFinish: function onFinish() {
        handleClose();
        _onFinish === null || _onFinish === void 0 ? void 0 : _onFinish();
      }
    }, steps[mergedCurrent], {
      closable: mergedClosable
    }));
  };
  var mergedShowMask = typeof mergedMask === "boolean" ? mergedMask : !!mergedMask;
  var mergedMaskStyle = typeof mergedMask === "boolean" ? void 0 : mergedMask;
  var getTriggerDOMNode = function getTriggerDOMNode2(node) {
    return node || targetElement || document.body;
  };
  return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, /* @__PURE__ */ reactExports.createElement(Mask, {
    zIndex,
    prefixCls,
    pos: posInfo,
    showMask: mergedShowMask,
    style: mergedMaskStyle === null || mergedMaskStyle === void 0 ? void 0 : mergedMaskStyle.style,
    fill: mergedMaskStyle === null || mergedMaskStyle === void 0 ? void 0 : mergedMaskStyle.color,
    open: mergedOpen,
    animated,
    rootClassName,
    disabledInteraction
  }), /* @__PURE__ */ reactExports.createElement(Trigger, _extends({}, restProps, {
    builtinPlacements: mergedBuiltinPlacements,
    ref: triggerRef,
    popupStyle: stepStyle,
    popupPlacement: mergedPlacement,
    popupVisible: mergedOpen,
    popupClassName: classNames(rootClassName, stepClassName),
    prefixCls,
    popup: getPopupElement,
    forceRender: false,
    destroyPopupOnHide: true,
    zIndex,
    getTriggerDOMNode,
    arrow: !!mergedArrow
  }), /* @__PURE__ */ reactExports.createElement(Portal, {
    open: mergedOpen,
    autoLock: true
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(rootClassName, "".concat(prefixCls, "-target-placeholder")),
    style: _objectSpread2(_objectSpread2({}, posInfo || CENTER_PLACEHOLDER), {}, {
      position: "fixed",
      pointerEvents: "none"
    })
  }))));
};
function isValidNode(node) {
  return node !== void 0 && node !== null;
}
const TourPanel = (props) => {
  var _a, _b;
  const {
    stepProps,
    current,
    type,
    indicatorsRender,
    actionsRender
  } = props;
  const {
    prefixCls,
    total = 1,
    title,
    onClose,
    onPrev,
    onNext,
    onFinish,
    cover,
    description,
    nextButtonProps,
    prevButtonProps,
    type: stepType,
    closable
  } = stepProps;
  const mergedType = stepType !== null && stepType !== void 0 ? stepType : type;
  const ariaProps = pickAttrs(closable !== null && closable !== void 0 ? closable : {}, true);
  const [contextLocaleGlobal] = useLocale("global", localeValues.global);
  const [contextLocaleTour] = useLocale("Tour", localeValues.Tour);
  const mergedCloseIcon = /* @__PURE__ */ React.createElement("button", Object.assign({
    type: "button",
    onClick: onClose,
    className: `${prefixCls}-close`,
    "aria-label": contextLocaleGlobal === null || contextLocaleGlobal === void 0 ? void 0 : contextLocaleGlobal.close
  }, ariaProps), (closable === null || closable === void 0 ? void 0 : closable.closeIcon) || /* @__PURE__ */ React.createElement(RefIcon, {
    className: `${prefixCls}-close-icon`
  }));
  const isLastStep = current === total - 1;
  const prevBtnClick = () => {
    var _a2;
    onPrev === null || onPrev === void 0 ? void 0 : onPrev();
    (_a2 = prevButtonProps === null || prevButtonProps === void 0 ? void 0 : prevButtonProps.onClick) === null || _a2 === void 0 ? void 0 : _a2.call(prevButtonProps);
  };
  const nextBtnClick = () => {
    var _a2;
    if (isLastStep) {
      onFinish === null || onFinish === void 0 ? void 0 : onFinish();
    } else {
      onNext === null || onNext === void 0 ? void 0 : onNext();
    }
    (_a2 = nextButtonProps === null || nextButtonProps === void 0 ? void 0 : nextButtonProps.onClick) === null || _a2 === void 0 ? void 0 : _a2.call(nextButtonProps);
  };
  const headerNode = isValidNode(title) ? /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-header`
  }, /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-title`
  }, title)) : null;
  const descriptionNode = isValidNode(description) ? /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-description`
  }, description) : null;
  const coverNode = isValidNode(cover) ? /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-cover`
  }, cover) : null;
  let mergedIndicatorNode;
  if (indicatorsRender) {
    mergedIndicatorNode = indicatorsRender(current, total);
  } else {
    mergedIndicatorNode = _toConsumableArray(Array.from({
      length: total
    }).keys()).map((stepItem, index) => /* @__PURE__ */ React.createElement("span", {
      key: stepItem,
      className: classNames(index === current && `${prefixCls}-indicator-active`, `${prefixCls}-indicator`)
    }));
  }
  const mainBtnType = mergedType === "primary" ? "default" : "primary";
  const secondaryBtnProps = {
    type: "default",
    ghost: mergedType === "primary"
  };
  const defaultActionsNode = /* @__PURE__ */ React.createElement(React.Fragment, null, current !== 0 ? /* @__PURE__ */ React.createElement(Button, Object.assign({
    size: "small"
  }, secondaryBtnProps, prevButtonProps, {
    onClick: prevBtnClick,
    className: classNames(`${prefixCls}-prev-btn`, prevButtonProps === null || prevButtonProps === void 0 ? void 0 : prevButtonProps.className)
  }), (_a = prevButtonProps === null || prevButtonProps === void 0 ? void 0 : prevButtonProps.children) !== null && _a !== void 0 ? _a : contextLocaleTour === null || contextLocaleTour === void 0 ? void 0 : contextLocaleTour.Previous) : null, /* @__PURE__ */ React.createElement(Button, Object.assign({
    size: "small",
    type: mainBtnType
  }, nextButtonProps, {
    onClick: nextBtnClick,
    className: classNames(`${prefixCls}-next-btn`, nextButtonProps === null || nextButtonProps === void 0 ? void 0 : nextButtonProps.className)
  }), (_b = nextButtonProps === null || nextButtonProps === void 0 ? void 0 : nextButtonProps.children) !== null && _b !== void 0 ? _b : isLastStep ? contextLocaleTour === null || contextLocaleTour === void 0 ? void 0 : contextLocaleTour.Finish : contextLocaleTour === null || contextLocaleTour === void 0 ? void 0 : contextLocaleTour.Next));
  return /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-content`
  }, /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-inner`
  }, closable && mergedCloseIcon, coverNode, headerNode, descriptionNode, /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-footer`
  }, total > 1 && /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-indicators`
  }, mergedIndicatorNode), /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-buttons`
  }, actionsRender ? actionsRender(defaultActionsNode, {
    current,
    total
  }) : defaultActionsNode))));
};
const genBaseStyle = (token) => {
  const {
    componentCls,
    padding,
    paddingXS,
    borderRadius,
    borderRadiusXS,
    colorPrimary,
    colorFill,
    indicatorHeight,
    indicatorWidth,
    boxShadowTertiary,
    zIndexPopup,
    colorBgElevated,
    fontWeightStrong,
    marginXS,
    colorTextLightSolid,
    tourBorderRadius,
    colorWhite,
    primaryNextBtnHoverBg,
    closeBtnSize,
    motionDurationSlow,
    antCls,
    primaryPrevBtnBg
  } = token;
  return [
    {
      [componentCls]: Object.assign(Object.assign({}, resetComponent(token)), {
        position: "absolute",
        zIndex: zIndexPopup,
        maxWidth: "fit-content",
        visibility: "visible",
        width: 520,
        "--antd-arrow-background-color": colorBgElevated,
        "&-pure": {
          maxWidth: "100%",
          position: "relative"
        },
        [`&${componentCls}-hidden`]: {
          display: "none"
        },
        // ============================= panel content ============================
        [`${componentCls}-content`]: {
          position: "relative"
        },
        [`${componentCls}-inner`]: {
          textAlign: "start",
          textDecoration: "none",
          borderRadius: tourBorderRadius,
          boxShadow: boxShadowTertiary,
          position: "relative",
          backgroundColor: colorBgElevated,
          border: "none",
          backgroundClip: "padding-box",
          [`${componentCls}-close`]: Object.assign({
            position: "absolute",
            top: padding,
            insetInlineEnd: padding,
            color: token.colorIcon,
            background: "none",
            border: "none",
            width: closeBtnSize,
            height: closeBtnSize,
            borderRadius: token.borderRadiusSM,
            transition: `background-color ${token.motionDurationMid}, color ${token.motionDurationMid}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            "&:hover": {
              color: token.colorIconHover,
              backgroundColor: token.colorBgTextHover
            },
            "&:active": {
              backgroundColor: token.colorBgTextActive
            }
          }, genFocusStyle(token)),
          [`${componentCls}-cover`]: {
            textAlign: "center",
            padding: `${unit(token.calc(padding).add(closeBtnSize).add(paddingXS).equal())} ${unit(padding)} 0`,
            img: {
              width: "100%"
            }
          },
          [`${componentCls}-header`]: {
            padding: `${unit(padding)} ${unit(padding)} ${unit(paddingXS)}`,
            width: `calc(100% - ${unit(closeBtnSize)})`,
            wordBreak: "break-word",
            [`${componentCls}-title`]: {
              fontWeight: fontWeightStrong
            }
          },
          [`${componentCls}-description`]: {
            padding: `0 ${unit(padding)}`,
            wordWrap: "break-word"
          },
          [`${componentCls}-footer`]: {
            padding: `${unit(paddingXS)} ${unit(padding)} ${unit(padding)}`,
            textAlign: "end",
            borderRadius: `0 0 ${unit(borderRadiusXS)} ${unit(borderRadiusXS)}`,
            display: "flex",
            [`${componentCls}-indicators`]: {
              display: "inline-block",
              [`${componentCls}-indicator`]: {
                width: indicatorWidth,
                height: indicatorHeight,
                display: "inline-block",
                borderRadius: "50%",
                background: colorFill,
                "&:not(:last-child)": {
                  marginInlineEnd: indicatorHeight
                },
                "&-active": {
                  background: colorPrimary
                }
              }
            },
            [`${componentCls}-buttons`]: {
              marginInlineStart: "auto",
              [`${antCls}-btn`]: {
                marginInlineStart: marginXS
              }
            }
          }
        },
        // =============================  primary type  ===========================
        // `$` for panel, `&$` for pure panel
        [`${componentCls}-primary, &${componentCls}-primary`]: {
          "--antd-arrow-background-color": colorPrimary,
          [`${componentCls}-inner`]: {
            color: colorTextLightSolid,
            textAlign: "start",
            textDecoration: "none",
            backgroundColor: colorPrimary,
            borderRadius,
            boxShadow: boxShadowTertiary,
            [`${componentCls}-close`]: {
              color: colorTextLightSolid
            },
            [`${componentCls}-indicators`]: {
              [`${componentCls}-indicator`]: {
                background: primaryPrevBtnBg,
                "&-active": {
                  background: colorTextLightSolid
                }
              }
            },
            [`${componentCls}-prev-btn`]: {
              color: colorTextLightSolid,
              borderColor: primaryPrevBtnBg,
              backgroundColor: colorPrimary,
              "&:hover": {
                backgroundColor: primaryPrevBtnBg,
                borderColor: "transparent"
              }
            },
            [`${componentCls}-next-btn`]: {
              color: colorPrimary,
              borderColor: "transparent",
              background: colorWhite,
              "&:hover": {
                background: primaryNextBtnHoverBg
              }
            }
          }
        }
      }),
      // ============================= mask ===========================
      [`${componentCls}-mask`]: {
        [`${componentCls}-placeholder-animated`]: {
          transition: `all ${motionDurationSlow}`
        }
      },
      // =========== Limit left and right placement radius ==============
      [["&-placement-left", "&-placement-leftTop", "&-placement-leftBottom", "&-placement-right", "&-placement-rightTop", "&-placement-rightBottom"].join(",")]: {
        [`${componentCls}-inner`]: {
          borderRadius: token.min(tourBorderRadius, MAX_VERTICAL_CONTENT_RADIUS)
        }
      }
    },
    // ============================= Arrow ===========================
    getArrowStyle(token, "var(--antd-arrow-background-color)")
  ];
};
const prepareComponentToken = (token) => Object.assign(Object.assign({
  zIndexPopup: token.zIndexPopupBase + 70,
  closeBtnSize: token.fontSize * token.lineHeight,
  primaryPrevBtnBg: new FastColor(token.colorTextLightSolid).setA(0.15).toRgbString(),
  primaryNextBtnHoverBg: new FastColor(token.colorBgTextHover).onBackground(token.colorWhite).toRgbString()
}, getArrowOffsetToken({
  contentRadius: token.borderRadiusLG,
  limitVerticalRadius: true
})), getArrowToken(token));
const useStyle = genStyleHooks("Tour", (token) => {
  const {
    borderRadiusLG
  } = token;
  const TourToken = merge(token, {
    indicatorWidth: 6,
    indicatorHeight: 6,
    tourBorderRadius: borderRadiusLG
  });
  return genBaseStyle(TourToken);
}, prepareComponentToken);
var __rest$1 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const PurePanel = (props) => {
  const {
    prefixCls: customizePrefixCls,
    current = 0,
    total = 6,
    className,
    style,
    type,
    closable,
    closeIcon
  } = props, restProps = __rest$1(props, ["prefixCls", "current", "total", "className", "style", "type", "closable", "closeIcon"]);
  const {
    getPrefixCls
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("tour", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  const [mergedClosable, mergedCloseIcon] = useClosable$1({
    closable,
    closeIcon
  }, null, {
    closable: true,
    closeIconRender: (icon) => {
      var _a;
      return /* @__PURE__ */ reactExports.isValidElement(icon) ? cloneElement(icon, {
        className: classNames((_a = icon.props) === null || _a === void 0 ? void 0 : _a.className, `${prefixCls}-close-icon`)
      }) : icon;
    }
  });
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement(RawPurePanel, {
    prefixCls,
    hashId,
    className: classNames(className, `${prefixCls}-pure`, type && `${prefixCls}-${type}`, cssVarCls),
    style
  }, /* @__PURE__ */ reactExports.createElement(TourPanel, {
    stepProps: Object.assign(Object.assign({}, restProps), {
      prefixCls,
      total,
      closable: mergedClosable ? {
        closeIcon: mergedCloseIcon
      } : void 0
    }),
    current,
    type
  })));
};
const PurePanel$1 = withPureRenderTheme(PurePanel);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Tour2 = (props) => {
  const {
    prefixCls: customizePrefixCls,
    type,
    rootClassName,
    indicatorsRender,
    actionsRender,
    steps,
    closeIcon
  } = props, restProps = __rest(props, ["prefixCls", "type", "rootClassName", "indicatorsRender", "actionsRender", "steps", "closeIcon"]);
  const {
    getPrefixCls,
    direction,
    tour
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("tour", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  const [, token] = useToken();
  const mergedSteps = React.useMemo(() => steps === null || steps === void 0 ? void 0 : steps.map((step) => {
    var _a;
    return Object.assign(Object.assign({}, step), {
      className: classNames(step.className, {
        [`${prefixCls}-primary`]: ((_a = step.type) !== null && _a !== void 0 ? _a : type) === "primary"
      })
    });
  }), [prefixCls, steps, type]);
  const builtinPlacements = (config) => {
    var _a;
    return getPlacements$1({
      arrowPointAtCenter: (_a = config === null || config === void 0 ? void 0 : config.arrowPointAtCenter) !== null && _a !== void 0 ? _a : true,
      autoAdjustOverflow: true,
      offset: token.marginXXS,
      arrowWidth: token.sizePopupArrow,
      borderRadius: token.borderRadius
    });
  };
  const customClassName = classNames({
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, hashId, cssVarCls, rootClassName);
  const mergedRenderPanel = (stepProps, stepCurrent) => /* @__PURE__ */ React.createElement(TourPanel, {
    type,
    stepProps,
    current: stepCurrent,
    indicatorsRender,
    actionsRender
  });
  const [zIndex, contextZIndex] = useZIndex("Tour", restProps.zIndex);
  return wrapCSSVar(/* @__PURE__ */ React.createElement(zIndexContext.Provider, {
    value: contextZIndex
  }, /* @__PURE__ */ React.createElement(Tour$1, Object.assign({}, restProps, {
    closeIcon: closeIcon !== null && closeIcon !== void 0 ? closeIcon : tour === null || tour === void 0 ? void 0 : tour.closeIcon,
    zIndex,
    rootClassName: customClassName,
    prefixCls,
    animated: true,
    renderPanel: mergedRenderPanel,
    builtinPlacements,
    steps: mergedSteps
  }))));
};
Tour2._InternalPanelDoNotUseOrYouWillBeFired = PurePanel$1;
const AccessControlSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          // 18px
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
          // 24px
        },
        children: t("settings:global.accessControlTitle")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          // 16px 20px
          borderRadius: "0.5rem",
          // 8px
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-7, #222B45)",
                  fontFamily: "PingFang SC",
                  fontSize: "1.125rem",
                  // 18px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.localAccess")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: "PingFang SC",
                  fontSize: "1rem",
                  // 16px
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.localAccessDesc")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: value, onChange }) })
        ]
      }
    )
  ] });
};
const AccountSecuritySetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const handleRadioChange = (e) => {
    onChange(e.target.value);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: ACCOUNT_SECURITY_STYLES.title, children: t("settings:global.accountSecurityTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ACCOUNT_SECURITY_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ACCOUNT_SECURITY_STYLES.titleRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SECURITY_STYLES.cardTitle, children: t("settings:global.twoFactorAuth") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SECURITY_STYLES.warningText, children: t("settings:global.twoFactorAuthDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio.Group,
          {
            style: ACCOUNT_SECURITY_STYLES.radioGroup,
            onChange: handleRadioChange,
            value: value ?? null,
            options: [
              {
                value: "low",
                label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelPrimary, children: t("settings:global.verificationLevelLow") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelSecondary, children: t("settings:global.verificationLevelLowDesc") })
                ] })
              },
              {
                value: "medium",
                label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelPrimary, children: t("settings:global.verificationLevelMedium") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelSecondary, children: t("settings:global.verificationLevelMediumDesc") })
                ] })
              },
              {
                value: "high",
                label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelPrimary, children: t("settings:global.verificationLevelHigh") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: ACCOUNT_SECURITY_STYLES.optionLabelSecondary, children: t("settings:global.verificationLevelHighDesc") })
                ] })
              }
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          checked: !!value,
          onChange: (checked) => {
            if (checked) {
              onChange("low");
            } else {
              onChange(null);
            }
          }
        }
      ) })
    ] })
  ] });
};
const AuthorizedMethodSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: AUTHORIZED_METHOD_STYLES.title, children: t("settings:global.authorizedMethodTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: AUTHORIZED_METHOD_STYLES.cardContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: AUTHORIZED_METHOD_STYLES.contentDescription, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: AUTHORIZED_METHOD_STYLES.warningText, children: t("settings:global.authorizedMethodWarning") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Radio.Group,
        {
          style: AUTHORIZED_METHOD_STYLES.radioGroup,
          onChange: (e) => onChange(e.target.value),
          value,
          options: [
            {
              value: "group",
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: AUTHORIZED_METHOD_STYLES.optionLabelPrimary, children: t("settings:global.groupAuthorization") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: AUTHORIZED_METHOD_STYLES.optionLabelSecondary, children: t("settings:global.groupAuthorizationDesc") })
              ] })
            },
            {
              value: "env",
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: AUTHORIZED_METHOD_STYLES.optionLabelPrimary, children: t("settings:global.environmentAuthorization") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: AUTHORIZED_METHOD_STYLES.optionLabelSecondary, children: t("settings:global.environmentAuthorizationDesc") })
              ] })
            }
          ]
        }
      )
    ] }) }) })
  ] });
};
const BrowserStartPageSetting = ({
  value,
  onChange,
  onSaveRef,
  onUnsavedChanges
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const [selected, setSelected] = reactExports.useState(() => {
    return value && value.length > 0 ? 2 : 1;
  });
  const [localUrls, setLocalUrls] = reactExports.useState(() => {
    return value && value.length > 0 ? value : [];
  });
  const isInitializedRef = React.useRef(false);
  const isValidUrl = reactExports.useCallback((url) => {
    if (!url.trim()) {
      return false;
    }
    try {
      const urlObj = new URL(url);
      return urlObj.protocol === "http:" || urlObj.protocol === "https:";
    } catch {
      return false;
    }
  }, []);
  const submitChanges = reactExports.useCallback(() => {
    if (selected === 1) {
      onChange([]);
      onUnsavedChanges?.(false);
    } else if (selected === 2) {
      const nonEmptyUrls = localUrls.filter((url) => url.trim());
      if (nonEmptyUrls.length === 0) {
        return;
      }
      const allValidUrls = nonEmptyUrls.every((url) => isValidUrl(url));
      if (allValidUrls) {
        onChange(nonEmptyUrls);
        onUnsavedChanges?.(false);
      }
    }
  }, [selected, localUrls, onChange, onUnsavedChanges, isValidUrl]);
  reactExports.useImperativeHandle(onSaveRef, () => submitChanges, [submitChanges]);
  const handleRadioChange = (e) => {
    const val = e.target.value;
    setSelected(val);
    if (val === 1) {
      setLocalUrls([]);
      onChange([]);
      onUnsavedChanges?.(false);
    } else if (val === 2) {
      const newUrls = localUrls.length === 0 ? [""] : localUrls;
      setLocalUrls(newUrls);
      onUnsavedChanges?.(true);
    }
  };
  const handleAdd = () => {
    setLocalUrls([...localUrls, ""]);
    onUnsavedChanges?.(true);
  };
  const handleRemove = (index) => {
    const newList = [...localUrls];
    newList.splice(index, 1);
    setLocalUrls(newList);
    onUnsavedChanges?.(true);
  };
  const handleUrlChange = (index, newValue) => {
    const newList = [...localUrls];
    newList[index] = newValue;
    setLocalUrls(newList);
    onUnsavedChanges?.(true);
  };
  reactExports.useEffect(() => {
    if (isInitializedRef.current) {
      if (value && value.length > 0) {
        setSelected(2);
        setLocalUrls(value);
        onUnsavedChanges?.(false);
      }
    } else {
      isInitializedRef.current = true;
      if (value && value.length > 0) {
        setSelected(2);
        setLocalUrls(value);
      } else {
        setSelected(1);
        setLocalUrls([]);
      }
      onUnsavedChanges?.(false);
    }
  }, [value, onUnsavedChanges]);
  reactExports.useEffect(() => {
    if (selected === 2 && localUrls.length === 0) {
      setLocalUrls([""]);
    }
  }, [selected, localUrls.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: BROWSER_START_PAGE_STYLES.title, children: t("settings:global.browserStartPageTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: BROWSER_START_PAGE_STYLES.description, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:global.browserStartPageDesc") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: BROWSER_START_PAGE_STYLES.cardContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: BROWSER_START_PAGE_STYLES.headerRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: BROWSER_START_PAGE_STYLES.headerTitle, children: t("settings:global.afterStart") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Radio.Group,
        {
          style: BROWSER_START_PAGE_STYLES.radioGroup,
          onChange: handleRadioChange,
          value: selected,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: BROWSER_START_PAGE_STYLES.optionLabel, children: t("settings:global.continueLastPage") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: BROWSER_START_PAGE_STYLES.optionLabel, children: t("settings:global.openSpecifiedPage") }) })
          ]
        }
      ),
      selected === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: BROWSER_START_PAGE_STYLES.urlListContainer, children: localUrls.map((_url, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: BROWSER_START_PAGE_STYLES.urlInputRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: t("settings:global.urlPlaceholder"),
            value: localUrls[idx],
            onChange: (e) => handleUrlChange(idx, e.target.value),
            style: BROWSER_START_PAGE_STYLES.urlInput
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleAdd,
            style: BROWSER_START_PAGE_STYLES.addRemoveButton,
            children: "+"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleRemove(idx),
            disabled: localUrls.length === 1,
            style: {
              ...BROWSER_START_PAGE_STYLES.addRemoveButton,
              cursor: localUrls.length === 1 ? "not-allowed" : "pointer",
              opacity: localUrls.length === 1 ? 0.5 : 1
            },
            children: "-"
          }
        )
      ] }, idx)) })
    ] }) })
  ] });
};
const ClearCloudDataSetting = () => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess } = useSimpleMessage();
  const [open, setOpen] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const handleConfirm = async () => {
    setLoading(true);
    try {
      await clearSyncCacheAll();
      showSuccess(t("settings:global.clearSuccess"));
    } catch {
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: CLEAR_CLOUD_DATA_STYLES.title, children: t("settings:global.clearCloudDataTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CLEAR_CLOUD_DATA_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CLEAR_CLOUD_DATA_STYLES.cardTitle, children: t("settings:global.clearAllCache") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CLEAR_CLOUD_DATA_STYLES.cardDescription, children: t("settings:global.clearAllCacheDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          style: CLEAR_CLOUD_DATA_STYLES.clearButton,
          onClick: () => setOpen(true),
          type: "text",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: clearIcon, style: CLEAR_CLOUD_DATA_STYLES.clearIcon }),
            t("settings:global.clearImmediately")
          ]
        }
      ) })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        title: t("settings:global.clearAllCacheModalTitle"),
        open,
        destroyOnHidden: true,
        onCancel: () => setOpen(false),
        width: 444,
        footer: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              style: CLEAR_CLOUD_DATA_STYLES.cancelButton,
              onClick: () => setOpen(false),
              children: t("common:buttons.cancel")
            },
            "cancel"
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              style: CLEAR_CLOUD_DATA_STYLES.confirmButton,
              onClick: handleConfirm,
              loading,
              children: t("common:buttons.confirm")
            },
            "confirm"
          )
        ],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: CLEAR_CLOUD_DATA_STYLES.divider }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:global.clearConfirm") })
        ]
      }
    )
  ] });
};
const DataSyncSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  if (!value) {
    return null;
  }
  const updateField = (field, newValue) => {
    onChange({
      ...value,
      [field]: newValue
    });
  };
  const updateCacheData = (field, newValue) => {
    onChange({
      ...value,
      cacheData: {
        ...value.cacheData,
        [field]: newValue
      }
    });
  };
  const isAnyCacheDataEnabled = Object.values(value.cacheData).some(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: DATA_SYNC_SETTING_STYLES.title, children: t("settings:global.dataSyncTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.card, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardTitle, children: t("settings:global.syncCookies") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardDescription, children: t("settings:global.syncCookiesDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: value.cookies,
            onChange: (checked) => updateField("cookies", checked)
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.card, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardTitle, children: t("settings:global.syncExtensions") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardDescription, children: t("settings:global.syncExtensionsDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: value.extensions,
            onChange: (checked) => updateField("extensions", checked)
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContainerWithMargin, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.card, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardTitle, children: t("settings:global.syncPasswords") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardDescription, children: t("settings:global.syncPasswordsDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: value.passwords,
            onChange: (checked) => updateField("passwords", checked)
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.card, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DATA_SYNC_SETTING_STYLES.cardTitle, children: t("settings:global.syncCacheData") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DATA_SYNC_SETTING_STYLES.cardDescription, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: value.cacheData.tabs,
                onChange: (e) => updateCacheData("tabs", e.target.checked),
                children: t("settings:global.tabs")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: value.cacheData.history,
                onChange: (e) => updateCacheData("history", e.target.checked),
                children: t("settings:global.history")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: value.cacheData.localStorage,
                onChange: (e) => updateCacheData("localStorage", e.target.checked),
                children: t("settings:global.localStorage")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: value.cacheData.indexedDB,
                onChange: (e) => updateCacheData("indexedDB", e.target.checked),
                children: t("settings:global.indexedDB")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: isAnyCacheDataEnabled,
            onChange: (checked) => {
              const newCacheData = checked ? {
                tabs: false,
                history: false,
                localStorage: true,
                indexedDB: false
              } : {
                tabs: false,
                history: false,
                localStorage: false,
                indexedDB: false
              };
              updateField("cacheData", newCacheData);
            }
          }
        ) })
      ] })
    ] })
  ] });
};
const DEFAULT_CLOUD_LINE = "cloud";
const DEFAULT_CLOUD_SERVERS = {
  cloud: {
    type: "cloud",
    serverUrl: "https://beta.tgebrowser.com"
  },
  cloud2: {
    type: "cloud2",
    serverUrl: CLOUD2_CLOUD5_BASE_URL
  },
  cloud3: {
    type: "cloud3",
    serverUrl: "https://api-cn.tgebrowser.com"
  },
  cloud4: {
    type: "cloud4",
    serverUrl: "https://beta.tgebrowser.com"
  },
  cloud5: {
    type: "cloud5",
    serverUrl: CLOUD2_CLOUD5_BASE_URL
  },
  cloud6: {
    type: "cloud6",
    serverUrl: "https://api-cn.tgebrowser.com"
  }
};
const DeployMethodSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common", "lines"]);
  const [open, setOpen] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [, setServerUrl] = reactExports.useState("");
  const [serverStatus, setServerStatus] = reactExports.useState(null);
  const { showSuccess, showError, showWarning, showInfo } = useSimpleMessage();
  const currentUser = useInitialState((state) => state.currentUser);
  const refresh = useInitialState((state) => state.refresh);
  const [restartLoading, setRestartLoading] = reactExports.useState(false);
  const [clearDataLoading, setClearDataLoading] = reactExports.useState(false);
  const [manageServiceModalOpen, setManageServiceModalOpen] = reactExports.useState(false);
  const { showPrompt } = useUpgradePrompt();
  const [isSyncing, setIsSyncing] = reactExports.useState(false);
  const planAccess = usePlanAccess();
  const access = useAccess();
  const statusPollingRef = reactExports.useRef(null);
  const [teamRouteConfig, setTeamRouteConfig] = reactExports.useState(null);
  const [routeConfigReady, setRouteConfigReady] = reactExports.useState(false);
  const [currentTeamId, setCurrentTeamId] = reactExports.useState(null);
  const activeCloudLine = value.key === "cloud6" ? "cloud6" : value.key === "cloud5" ? "cloud5" : value.key === "cloud4" ? "cloud4" : value.key === "cloud3" ? "cloud3" : value.key === "cloud2" ? "cloud2" : DEFAULT_CLOUD_LINE;
  const resolveCloudServerConfig = reactExports.useCallback(
    (lineKey) => {
      return value.server.find((s) => s.type === lineKey) ?? DEFAULT_CLOUD_SERVERS[lineKey];
    },
    [value.server]
  );
  const ensureCloudServersInSettings = reactExports.useCallback((deployMethod) => {
    if (!deployMethod) {
      return;
    }
    if (!Array.isArray(deployMethod.server)) {
      deployMethod.server = [];
    }
    ["cloud", "cloud2", "cloud3", "cloud4", "cloud5", "cloud6"].forEach(
      (lineKey) => {
        const server = deployMethod.server.find((item) => item.type === lineKey);
        if (!server) {
          deployMethod.server.push({ ...DEFAULT_CLOUD_SERVERS[lineKey] });
        } else if ((lineKey === "cloud2" || lineKey === "cloud5") && LEGACY_CLOUD2_CLOUD5_URLS.has(server.serverUrl.replace(/\/api$/, ""))) {
          server.serverUrl = CLOUD2_CLOUD5_BASE_URL;
        }
      }
    );
  }, []);
  const [tourOpen, setTourOpen] = reactExports.useState(false);
  const localDeployRef = reactExports.useRef(null);
  const syncDeployModeToTeam = reactExports.useCallback(
    async (deployMode, serverUrl) => {
      if (!currentTeamId) return;
      try {
        const effectiveMode = teamRouteConfig?.deployMode === "privatePublic" && deployMode !== "privatePublic" ? "privatePublic" : deployMode;
        const routeConfig = {
          deployMode: effectiveMode,
          serverUrl: serverUrl || teamRouteConfig?.serverUrl || void 0,
          enabled: effectiveMode !== "cloud",
          healthy: teamRouteConfig?.healthy ?? true,
          type: effectiveMode === "cloud" ? "public" : "private",
          address: serverUrl || teamRouteConfig?.address || ""
        };
        await updateRouteConfig(currentTeamId, routeConfig);
        setTeamRouteConfig(routeConfig);
        if (window.api) {
          if (effectiveMode === "cloud") {
            await window.api.save("teamRoute", null);
          } else {
            await window.api.save("teamRoute", routeConfig);
          }
        }
        clearDeploymentConfigCache();
      } catch (error) {
        console.warn("同步部署模式到团队线路配置失败:", error);
      }
    },
    [currentTeamId, teamRouteConfig]
  );
  const switchToCloudDeploy = reactExports.useCallback(async () => {
    if (teamRouteConfig?.deployMode === "privatePublic") {
      showError(t("settings:lines.contactAdminToSwitch", { defaultValue: "请联系管理员切换线路" }));
      return;
    }
    const targetLine = DEFAULT_CLOUD_LINE;
    if (window.api) {
      const teamId_ = await window.api.get("currentTeamId");
      const teamId = teamId_?.data;
      const res = await window.api.get(`globalSettings_${teamId}`);
      const globalSettings = res.data;
      if (globalSettings?.deployMethod) {
        ensureCloudServersInSettings(globalSettings.deployMethod);
        globalSettings.deployMethod.key = targetLine;
        await window.api.save(`globalSettings_${teamId}`, globalSettings);
      }
      await window.api.save("deploy_local", false);
      clearDeploymentConfigCache();
    }
    const selectedCloudServer = resolveCloudServerConfig(targetLine);
    await syncDeployModeToTeam("cloud");
    const maybePromise = onChange({
      key: targetLine,
      server: [selectedCloudServer]
    });
    if (maybePromise instanceof Promise) {
      await maybePromise;
    }
    showInfo(t("settings:global.switchedToCloudDeploy"));
    await refresh?.();
    window.dispatchEvent(new CustomEvent("deploy-method-changed"));
  }, [
    ensureCloudServersInSettings,
    onChange,
    resolveCloudServerConfig,
    showInfo,
    syncDeployModeToTeam,
    t,
    teamRouteConfig,
    showError,
    refresh
  ]);
  const testLatency = async (serverUrl) => {
    const overallStart = performance.now();
    try {
      const performSingleLatencyTest = async (serverUrl2) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          controller.abort();
        }, 3e3);
        const url = `${serverUrl2}/api/health`;
        try {
          const start = performance.now();
          const response = await fetch(url, {
            method: "GET",
            signal: controller.signal
            // 最简化的 fetch 配置
          });
          const end = performance.now();
          const latency2 = Math.round(end - start);
          clearTimeout(timeoutId);
          if (response.status < 500) {
            return latency2;
          } else {
            return 9999;
          }
        } catch (error) {
          clearTimeout(timeoutId);
          throw error;
        }
      };
      const latency = await performSingleLatencyTest(serverUrl);
      return latency;
    } catch (error) {
      const overallEnd = performance.now();
      console.warn(
        `❌ ${serverUrl} 延迟测试失败 (总耗时: ${Math.round(overallEnd - overallStart)}ms):`,
        error
      );
      return 9999;
    }
  };
  const checkServerStatus = reactExports.useCallback(async () => {
    try {
      const status = await window.api.getPrivateDeployStatus();
      setServerStatus(status);
      if (status.isRunning && (status.url || status.urls)) {
      }
    } catch (error) {
      console.error("检查私有化服务状态失败:", error);
    }
  }, []);
  const getEffectiveDeployMode = reactExports.useCallback(() => {
    if (teamRouteConfig?.deployMode && teamRouteConfig?.enabled) {
      switch (teamRouteConfig.deployMode) {
        case "privateLAN":
        case "privatePublic":
          return "local";
        case "cloud":
        default:
          return "cloud";
      }
    }
    return "cloud";
  }, [teamRouteConfig]);
  const radioValue = getEffectiveDeployMode();
  const startStatusPolling = reactExports.useCallback(() => {
    if (statusPollingRef.current) {
      clearInterval(statusPollingRef.current);
      statusPollingRef.current = null;
    }
    if (radioValue === "local") {
      statusPollingRef.current = setInterval(checkServerStatus, 3e3);
    }
  }, [radioValue, checkServerStatus]);
  const stopStatusPolling = reactExports.useCallback(() => {
    if (statusPollingRef.current) {
      clearInterval(statusPollingRef.current);
      statusPollingRef.current = null;
    }
  }, []);
  reactExports.useEffect(() => {
    checkServerStatus();
    startStatusPolling();
    return () => {
      stopStatusPolling();
    };
  }, [checkServerStatus, startStatusPolling]);
  reactExports.useEffect(() => {
    startStatusPolling();
  }, [radioValue]);
  reactExports.useEffect(() => {
    const fetchTeamRouteConfig = async () => {
      try {
        const teamIdRes = await window.api.get("currentTeamId");
        const teamId = teamIdRes?.data;
        if (teamId) {
          setCurrentTeamId(teamId);
          const res = await getRouteConfig();
          if (res?.data) {
            setTeamRouteConfig(res.data);
          }
        }
      } catch (error) {
        console.warn("获取团队线路配置失败:", error);
      } finally {
        setRouteConfigReady(true);
      }
    };
    fetchTeamRouteConfig();
  }, []);
  const handleChange = async (e) => {
    const targetMode = e.target.value;
    const currentMode = getEffectiveDeployMode();
    if (targetMode === currentMode) {
      return;
    }
    if (targetMode === "cloud" && teamRouteConfig?.deployMode === "privatePublic") {
      showError(t("settings:lines.contactAdminToSwitch", { defaultValue: "请联系管理员切换线路" }));
      return;
    }
    Modal.confirm({
      title: t("settings:lines.switchConfirm"),
      content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 16, wordBreak: "break-word", overflowWrap: "break-word" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { marginBottom: 8, color: "#d46b08", fontWeight: 500 }, children: [
          t("settings:lines.switchWarning"),
          " ",
          t("settings:global.stopServiceWarning2")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--app-text-muted)" }, children: t("settings:global.stopServiceWarning3") })
      ] }),
      okText: t("common:buttons.confirm"),
      cancelText: t("common:buttons.cancel"),
      centered: true,
      onOk: async () => {
        try {
          await window.api.closeAll();
        } catch (error) {
          console.error("关闭环境失败:", error);
        }
        if (targetMode === "local") {
          if (teamRouteConfig?.deployMode === "privatePublic") {
            showError(
              t("settings:lines.contactAdminToSwitch", { defaultValue: "请联系管理员切换线路" })
            );
            return;
          }
          if (!planAccess.canUsePrivateDeploy) {
            showPrompt(t("settings:global.activatePrivateService"));
            return;
          }
          const expiresAt = currentUser?.subscriptionInfo?.expiresAt;
          let hasActiveSubscription = false;
          if (expiresAt) {
            const date = new Date(expiresAt);
            if (!Number.isNaN(date.getTime()) && date.getTime() > Date.now()) {
              hasActiveSubscription = true;
            }
          }
          if (!hasActiveSubscription) {
            showPrompt(t("settings:global.activatePrivateService"));
            return;
          }
          if (!access.permissions.teamManageDeploy) {
            showError(t("settings:global.onlySuperAdminDeploy"));
            return;
          }
          setManageServiceModalOpen(true);
        } else {
          await switchToCloudDeploy();
        }
      }
    });
  };
  const handleDeploy = async () => {
    try {
      setLoading(true);
      const status = await window.api.getPrivateDeployStatus();
      setServerStatus(status);
      const result = await window.api.startPrivateDeploy();
      if (!result.success) {
        throw new Error(result.message || t("settings:global.startServiceFailed"));
      }
      const cloudServer = resolveCloudServerConfig(activeCloudLine);
      const newLocalServer = {
        type: "local",
        serverUrl: result.url
        // 优先使用局域网地址
      };
      if (result.url) {
        if (await testLatency(result.url) >= 9999) {
          showError(t("settings:global.serviceConnectFailed"));
          return;
        }
      }
      await syncDeployModeToTeam("privateLAN", result.url);
      const maybePromise = onChange({
        key: "local",
        server: [cloudServer, newLocalServer]
      });
      if (maybePromise instanceof Promise) {
        await maybePromise;
      }
      await window.api.save("deploy_local", true);
      clearDeploymentConfigCache();
      await refresh?.();
      if (result.urls) {
        setServerUrl(result.urls.network || "");
        const updatedStatus = await window.api.getPrivateDeployStatus();
        setServerStatus(updatedStatus);
        showSuccess(
          `${t("settings:global.privateDeploySuccess")}
${t("settings:global.lanAddress")}: ${result.urls.network}`
        );
      } else {
        setServerUrl(result.url || "");
        const updatedStatus = await window.api.getPrivateDeployStatus();
        setServerStatus(updatedStatus);
        showSuccess(
          `${t("settings:global.privateDeploySuccess")}${t("settings:global.serviceAddress")}: ${result.url}`
        );
      }
      showInfo(t("settings:global.refreshIn5SecondsForConfig"));
      setTimeout(async () => {
        setOpen(false);
        await refresh?.();
        window.dispatchEvent(new CustomEvent("deploy-method-changed"));
      }, 5e3);
    } catch (error) {
      showError(
        `${t("settings:global.deployFailed")}: ${error instanceof Error ? error.message : String(error)}`
      );
      try {
        await window.api.stopPrivateDeploy();
      } catch (cleanupError) {
        console.warn("清理失败的服务时出错:", cleanupError);
      }
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateConfig = async () => {
    if (!access.permissions.teamManageDeploy) {
      showError(t("settings:global.onlySuperAdminUpdate"));
      return;
    }
    try {
      setLoading(true);
      const status = await window.api.getPrivateDeployStatus();
      setServerStatus(status);
      if (status.isRunning) {
        await window.api.restartPrivateDeploy();
        const cloudServer = resolveCloudServerConfig(activeCloudLine);
        const localServer = {
          type: "local",
          serverUrl: status.url
        };
        if (status.url) {
          if (await testLatency(status.url) >= 9999) {
            showError(t("settings:global.serviceConnectFailed"));
            return;
          }
        }
        const updatedLocalServer = {
          ...localServer
        };
        await syncDeployModeToTeam("privateLAN", status.url);
        const maybePromise = onChange({
          key: "local",
          server: [cloudServer, updatedLocalServer]
        });
        if (maybePromise instanceof Promise) {
          await maybePromise;
        }
        showSuccess(t("settings:global.configUpdated"));
        clearDeploymentConfigCache();
        setTimeout(async () => {
          setOpen(false);
          await refresh?.();
          window.dispatchEvent(new CustomEvent("deploy-method-changed"));
        }, 5e3);
      } else {
        await handleDeploy();
      }
    } catch (error) {
      showError(
        `${t("settings:global.operationFailed")}: ${error instanceof Error ? error.message : String(error)}`
      );
    } finally {
      setLoading(false);
    }
  };
  const logRef = reactExports.useRef(null);
  const handleSyncClick = reactExports.useCallback(async () => {
    let url = teamRouteConfig?.serverUrl || teamRouteConfig?.address;
    if (!url) {
      const cached = await window.api.get("teamRoute");
      url = cached?.data?.serverUrl || cached?.data?.address;
    }
    if (!url) {
      showError(t("settings:global.noLocalDeployUrl"));
      return;
    }
    if (isSyncing) {
      showWarning(t("settings:global.syncInProgress"));
      return;
    }
    try {
      setIsSyncing(true);
      const res = await window.api?.get("accessToken");
      const token = res?.data;
      if (!token) {
        showError(t("settings:global.noAccessToken"));
        setIsSyncing(false);
        return;
      }
      const eventSource = new EventSource(
        `${url}/api/sync/pull/stream?userId=${currentUser?.id}&token=${token}`
      );
      if (logRef.current) {
        logRef.current.innerText = "";
        const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        });
        logRef.current.innerText = `[${timestamp}] 开始连接同步服务...
`;
      }
      eventSource.onopen = () => {
        if (logRef.current) {
          const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          });
          logRef.current.innerText += `[${timestamp}] 已连接到同步服务
`;
          logRef.current.scrollTop = logRef.current.scrollHeight;
        }
      };
      eventSource.onmessage = (e) => {
        if (logRef.current) {
          const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          });
          logRef.current.innerText += `[${timestamp}] ${e.data}
`;
          logRef.current.scrollTop = logRef.current.scrollHeight;
        }
      };
      eventSource.onerror = (error) => {
        console.error("EventSource error:", error);
        eventSource.close();
        setIsSyncing(false);
        if (logRef.current) {
          const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          });
          logRef.current.innerText += `[${timestamp}] 同步连接已关闭
`;
          logRef.current.scrollTop = logRef.current.scrollHeight;
        }
        if (logRef.current?.innerText.includes("✓ 所有数据同步完成")) {
          showSuccess(t("settings:global.syncCompleted"));
          refresh?.();
          window.dispatchEvent(new CustomEvent("deploy-method-changed"));
        } else if (logRef.current?.innerText.includes("✗ 同步失败")) {
          showError(t("settings:global.syncFailed"));
        }
      };
    } catch (error) {
      console.error("启动同步失败:", error);
      showError(t("settings:global.startSyncFailed"));
      setIsSyncing(false);
    }
  }, [value.server, currentUser?.id, showError, showWarning, showSuccess, isSyncing, refresh, t]);
  const statusInfo = reactExports.useMemo(() => {
    if (!serverStatus) {
      return { text: t("settings:global.unknownStatus"), color: "var(--app-text-muted)" };
    }
    if (serverStatus.isRestarting) {
      return { text: t("settings:global.restarting"), color: "#faad14" };
    }
    if (currentUser?.premiumExpired) {
      return { text: t("settings:global.expiredStatus"), color: "#ff4d4f" };
    }
    if (serverStatus.isRunning) {
      return { text: t("settings:global.running"), color: "#52c41a" };
    }
    return { text: t("settings:global.stopped"), color: "var(--app-text-muted)" };
  }, [serverStatus, currentUser?.premiumExpired, t]);
  reactExports.useEffect(() => {
    if (open || radioValue === "local") {
      const initializeModal = async () => {
        try {
          await checkServerStatus();
          const currentStatus = await window.api.getPrivateDeployStatus();
          const url = currentStatus.url;
          if (url) {
            setServerUrl(url);
          }
        } catch (error) {
          console.error("初始化模态框失败:", error);
        }
      };
      initializeModal();
    }
  }, [open]);
  reactExports.useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenDeployMethodTour");
    if (!hasSeenTour && radioValue !== "local") {
      const timer = setTimeout(() => {
        setTourOpen(true);
      }, 800);
      return () => clearTimeout(timer);
    }
    return void 0;
  }, [radioValue]);
  const tourSteps = [
    {
      title: t("settings:global.tryPrivateDeploy"),
      description: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: { lineHeight: "1.375rem", wordBreak: "break-word", overflowWrap: "break-word" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0.5rem 0" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: t("settings:global.privateDeployTourDesc1") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { style: { paddingLeft: "1.25rem", margin: "0.5rem 0" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("settings:global.privateDeployTourDesc2") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("settings:global.privateDeployTourDesc3") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("settings:global.privateDeployTourDesc4") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0.5rem 0", color: "var(--app-text-muted)", fontSize: "0.8125rem" }, children: t("settings:global.privateDeployTourDesc5") })
          ]
        }
      ),
      target: () => localDeployRef.current,
      placement: "top"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        
        /* 自定义滚动条样式 */
        .sync-log-container::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        .sync-log-container::-webkit-scrollbar-track {
          background: #2d2d2d;
          border-radius: 4px;
        }
        
        .sync-log-container::-webkit-scrollbar-thumb {
          background: #555;
          border-radius: 4px;
        }
        
        .sync-log-container::-webkit-scrollbar-thumb:hover {
          background: #666;
        }
        
        /* Firefox 滚动条样式 */
        .sync-log-container {
          scrollbar-width: thin;
          scrollbar-color: #555 #2d2d2d;
        }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          // 18px
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
          // 24px
        },
        children: t("settings:global.deployMethodTitle")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          // 16px 20px
          borderRadius: "0.5rem",
          // 8px
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                color: "var(--Basic_light-6, #2E3A59)",
                fontFamily: "PingFang SC",
                fontSize: "1rem",
                // 16px
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "1.5rem"
                // 24px
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      backgroundColor: "#fff7e6",
                      border: "1px solid #ffd591",
                      borderRadius: "0.375rem",
                      // 6px
                      padding: "0.75rem 1rem",
                      // 12px 16px
                      marginBottom: "1.25rem",
                      // 20px
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem"
                      // 8px
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          backgroundColor: "#fff7e6",
                          borderRadius: "0.375rem",
                          // 6px
                          marginBottom: "1.25rem"
                          // 20px
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                // 8px
                                marginBottom: "0.25rem"
                                // 4px
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "img",
                                  {
                                    src: exclamationCircle,
                                    alt: "",
                                    style: { width: "1.25rem", height: "1.25rem" }
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    style: {
                                      color: "#d46b08",
                                      fontSize: "0.875rem",
                                      // 14px
                                      fontWeight: 600
                                    },
                                    children: t("settings:global.importantNotice")
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                color: "var(--app-text-muted)",
                                fontSize: "0.8125rem",
                                // 13px
                                lineHeight: "1.125rem",
                                // 18px
                                wordBreak: "break-word",
                                overflowWrap: "break-word",
                                width: "100%"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "0.25rem" }, children: [
                                  "• ",
                                  t("settings:global.switchWarning1")
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                  "• ",
                                  t("settings:global.deployWarning1")
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                  "• ",
                                  t("settings:global.deployWarning2")
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                  "• ",
                                  t("settings:global.deployWarning3")
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                  "• ",
                                  t("settings:global.deployWarning4")
                                ] })
                              ]
                            }
                          )
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Radio.Group,
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem"
                    },
                    onChange: handleChange,
                    value: radioValue,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Radio,
                        {
                          value: "cloud",
                          style: {
                            display: "flex",
                            alignItems: "flex-start"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "100%",
                                minWidth: 0,
                                display: "flex",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "0.75rem"
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.25rem",
                                    minWidth: 0,
                                    flex: 1
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flexWrap: "wrap",
                                        alignItems: "center",
                                        gap: "0.5rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              color: "var(--Basic_light-10, #101426)",
                                              fontFamily: "PingFang SC",
                                              fontSize: "1rem",
                                              fontWeight: 600,
                                              lineHeight: "1.5rem",
                                              whiteSpace: "nowrap",
                                              flexShrink: 0
                                            },
                                            children: t("settings:global.cloudDeploy")
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              color: "var(--Basic_light-5, #8F9BB3)",
                                              fontFamily: "PingFang SC",
                                              fontSize: "1rem",
                                              fontWeight: 400,
                                              lineHeight: "1.5rem",
                                              wordBreak: "break-word",
                                              overflowWrap: "break-word"
                                            },
                                            children: t("settings:global.cloudDeployDesc")
                                          }
                                        )
                                      ]
                                    }
                                  )
                                }
                              )
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: localDeployRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Radio,
                        {
                          value: "local",
                          style: {
                            display: "flex",
                            alignItems: "flex-start"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "flex-start",
                                width: "100%",
                                minWidth: 0,
                                gap: "0.5rem"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    style: {
                                      color: "var(--Basic_light-10, #101426)",
                                      fontFamily: "PingFang SC",
                                      fontSize: "1rem",
                                      fontWeight: 600,
                                      lineHeight: "1.5rem",
                                      whiteSpace: "nowrap",
                                      flexShrink: 0
                                    },
                                    children: t("settings:global.localDeploy")
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    style: {
                                      flex: 1,
                                      minWidth: 0,
                                      wordBreak: "break-word",
                                      overflowWrap: "break-word"
                                    },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          color: "var(--Basic_light-5, #8F9BB3)",
                                          fontFamily: "PingFang SC",
                                          fontSize: "1rem",
                                          fontWeight: 400,
                                          lineHeight: "1.5rem"
                                        },
                                        children: t("settings:global.localDeployDesc")
                                      }
                                    )
                                  }
                                )
                              ]
                            }
                          )
                        }
                      ) })
                    ]
                  }
                )
              ]
            }
          ),
          routeConfigReady && radioValue === "local" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                position: "relative",
                pointerEvents: teamRouteConfig?.deployMode === "privatePublic" ? "none" : "auto"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      gap: "0.75rem",
                      marginTop: "1rem",
                      flexWrap: "wrap"
                    },
                    children: [
                      teamRouteConfig?.deployMode === "privatePublic" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: "rgba(255, 255, 255, 0.3)",
                            backdropFilter: "blur(8px)",
                            WebkitBackdropFilter: "blur(8px)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 1e3,
                            pointerEvents: "auto"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                background: "rgba(255, 255, 255, 0.9)",
                                padding: "1rem 1.5rem",
                                borderRadius: "0.5rem",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                                fontSize: "0.875rem",
                                fontWeight: 500,
                                color: "#666",
                                whiteSpace: "nowrap"
                              },
                              children: t("settings:lines.contactAdminToSwitch", {
                                defaultValue: "请联系管理员切换线路"
                              })
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          onClick: (e) => {
                            e.stopPropagation();
                            try {
                              setOpen(true);
                            } catch (error) {
                              console.error("打开配置面板失败:", error);
                              showError(t("settings:global.configPanelOpenFailed"));
                            }
                          },
                          children: t("settings:global.view")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          loading: isSyncing,
                          disabled: isSyncing,
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          onClick: handleSyncClick,
                          children: isSyncing ? t("settings:global.syncing") : t("settings:global.syncCloud")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          disabled: teamRouteConfig?.deployMode === "privatePublic",
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          onClick: () => {
                            if (!planAccess.canUsePrivateDeploy) {
                              showPrompt(t("settings:global.activatePrivateService"));
                              return;
                            }
                            setManageServiceModalOpen(true);
                          },
                          children: t("settings:global.manageService")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "primary",
                          danger: true,
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          loading: restartLoading,
                          disabled: !access.permissions.teamManageDeploy || teamRouteConfig?.deployMode === "privatePublic",
                          onClick: async () => {
                            if (!access.permissions.teamManageDeploy) {
                              showError(t("settings:global.onlySuperAdminRestart"));
                              return;
                            }
                            try {
                              setRestartLoading(true);
                              await window.api.restartPrivateDeploy();
                              showSuccess(t("settings:global.restartSuccess"));
                              await checkServerStatus();
                            } catch (error) {
                              console.error("重启服务失败:", error);
                              showError(t("settings:global.restartFailed"));
                            } finally {
                              setRestartLoading(false);
                              refresh().catch((err) => console.warn("refresh after restart failed", err));
                            }
                          },
                          children: t("settings:global.restartService")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          danger: true,
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          disabled: !serverStatus?.isRunning || !access.permissions.teamManageDeploy,
                          onClick: async () => {
                            if (!access.permissions.teamManageDeploy) {
                              showError(t("settings:global.stopServiceTitle"));
                              return;
                            }
                            Modal.confirm({
                              title: t("settings:global.stopServiceTitle"),
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: exclamationCircle,
                                  alt: "",
                                  style: { width: "1.375rem", height: "1.375rem" }
                                }
                              ),
                              content: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  style: {
                                    marginTop: "1rem",
                                    // 16px
                                    wordBreak: "break-word",
                                    overflowWrap: "break-word"
                                  },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { marginBottom: "0.5rem", color: "#d46b08", fontWeight: 500 }, children: [
                                      t("settings:global.stopServiceWarning1"),
                                      t("settings:global.stopServiceWarning2")
                                    ] }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--app-text-muted)" }, children: t("settings:global.stopServiceWarning3") })
                                  ]
                                }
                              ),
                              okText: t("settings:global.confirmStop"),
                              cancelText: t("common:actions.cancel"),
                              centered: true,
                              onOk: async () => {
                                try {
                                  if (teamRouteConfig?.deployMode === "privatePublic") {
                                    showError(
                                      t("settings:lines.contactAdminToSwitch", {
                                        defaultValue: "请联系管理员切换线路"
                                      })
                                    );
                                    setLoading(false);
                                    return;
                                  }
                                  setLoading(true);
                                  await window.api.closeAll();
                                  await window.api.stopPrivateDeploy();
                                  await window.api.save("deploy_local", false);
                                  clearDeploymentConfigCache();
                                  if (window.api) {
                                    const teamId_ = await window.api.get("currentTeamId");
                                    const teamId = teamId_.data;
                                    const res = await window.api.get(`globalSettings_${teamId}`);
                                    const globalSettings = res.data;
                                    if (globalSettings.deployMethod) {
                                      ensureCloudServersInSettings(globalSettings.deployMethod);
                                      globalSettings.deployMethod.key = DEFAULT_CLOUD_LINE;
                                      await window.api.save(`globalSettings_${teamId}`, globalSettings);
                                    }
                                  }
                                  const cloudServer = resolveCloudServerConfig(DEFAULT_CLOUD_LINE);
                                  await syncDeployModeToTeam("cloud");
                                  const maybePromise = onChange({
                                    key: DEFAULT_CLOUD_LINE,
                                    server: [cloudServer]
                                  });
                                  if (maybePromise instanceof Promise) {
                                    await maybePromise;
                                  }
                                  showSuccess(t("settings:global.stopSuccess"));
                                  showInfo(t("settings:global.refreshIn5Seconds"));
                                  setTimeout(async () => {
                                    await refresh?.();
                                    window.dispatchEvent(new CustomEvent("deploy-method-changed"));
                                  }, 5e3);
                                } catch (error) {
                                  showError(t("settings:global.stopFailed"));
                                  console.error("Failed to stop service:", error);
                                  setLoading(false);
                                }
                              }
                            });
                          },
                          children: t("settings:global.stopService")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          danger: true,
                          loading: clearDataLoading,
                          disabled: !access.permissions.teamManageDeploy || teamRouteConfig?.deployMode === "privatePublic",
                          style: {
                            borderRadius: "0.375rem",
                            // 6px
                            fontSize: "0.875rem",
                            // 14px
                            height: "2.25rem",
                            // 36px
                            minWidth: "5rem",
                            // 80px
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          onClick: () => {
                            if (!access.permissions.teamManageDeploy) {
                              showError(t("settings:global.onlySuperAdminRestart"));
                              return;
                            }
                            Modal.confirm({
                              title: t("settings:global.clearLocalDataTitle"),
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: exclamationCircle,
                                  alt: "",
                                  style: { width: "1.375rem", height: "1.375rem" }
                                }
                              ),
                              content: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    marginTop: "1rem",
                                    wordBreak: "break-word",
                                    overflowWrap: "break-word"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginBottom: "0.5rem", color: "#ff4d4f", fontWeight: 500 }, children: t("settings:global.clearLocalDataWarning") })
                                }
                              ),
                              okText: t("settings:global.clearLocalData"),
                              cancelText: t("common:actions.cancel"),
                              centered: true,
                              okButtonProps: { danger: true },
                              onOk: async () => {
                                try {
                                  setClearDataLoading(true);
                                  if (serverStatus?.isRunning) {
                                    await window.api.stopPrivateDeploy();
                                  }
                                  const result = await window.api.clearPrivateDeployData();
                                  if (!result.success) {
                                    throw new Error(
                                      result.message || t("settings:global.clearLocalDataFailed")
                                    );
                                  }
                                  showSuccess(t("settings:global.clearLocalDataSuccess"));
                                  await checkServerStatus();
                                  try {
                                    await window.api.startPrivateDeploy();
                                    showSuccess(t("settings:global.restartSuccess"));
                                  } catch (startError) {
                                    console.warn(
                                      "Failed to restart service after clearing data:",
                                      startError
                                    );
                                  }
                                  setTimeout(async () => {
                                    await refresh?.();
                                    window.dispatchEvent(new CustomEvent("deploy-method-changed"));
                                  }, 1e3);
                                } catch (error) {
                                  showError(
                                    `${t("settings:global.clearLocalDataFailed")}: ${error instanceof Error ? error.message : String(error)}`
                                  );
                                } finally {
                                  setClearDataLoading(false);
                                }
                              }
                            });
                          },
                          children: t("settings:global.clearLocalData")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          style: {
                            borderRadius: "0.375rem",
                            fontSize: "0.875rem",
                            height: "2.25rem",
                            minWidth: "5rem",
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          disabled: !access.permissions.teamManageDeploy,
                          onClick: async () => {
                            if (!access.permissions.teamManageDeploy) {
                              showError(t("settings:global.onlySuperAdminRestart"));
                              return;
                            }
                            try {
                              const result = await window.api.backupPrivateDeployData();
                              if (result.success) {
                                showSuccess(
                                  `${t("settings:global.backupDataSuccess")}${result.filePath ? `: ${result.filePath}` : ""}`
                                );
                              } else if (result.message !== "用户取消") {
                                showError(`${t("settings:global.backupDataFailed")}: ${result.message}`);
                              }
                            } catch (error) {
                              showError(
                                `${t("settings:global.backupDataFailed")}: ${error instanceof Error ? error.message : String(error)}`
                              );
                            }
                          },
                          children: t("settings:global.backupData")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "default",
                          danger: true,
                          style: {
                            borderRadius: "0.375rem",
                            fontSize: "0.875rem",
                            height: "2.25rem",
                            minWidth: "5rem",
                            flexShrink: 0,
                            whiteSpace: "nowrap"
                          },
                          disabled: !access.permissions.teamManageDeploy,
                          onClick: () => {
                            if (!access.permissions.teamManageDeploy) {
                              showError(t("settings:global.onlySuperAdminRestart"));
                              return;
                            }
                            Modal.confirm({
                              title: t("settings:global.restoreDataTitle"),
                              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: exclamationCircle,
                                  alt: "",
                                  style: { width: "1.375rem", height: "1.375rem" }
                                }
                              ),
                              content: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    marginTop: "1rem",
                                    wordBreak: "break-word",
                                    overflowWrap: "break-word"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginBottom: "0.5rem", color: "#ff4d4f", fontWeight: 500 }, children: t("settings:global.restoreDataWarning") })
                                }
                              ),
                              okText: t("settings:global.restoreData"),
                              cancelText: t("common:actions.cancel"),
                              centered: true,
                              okButtonProps: { danger: true },
                              onOk: async () => {
                                try {
                                  const result = await window.api.restorePrivateDeployData();
                                  if (result.success) {
                                    showSuccess(t("settings:global.restoreDataSuccess"));
                                    await window.api.save("deploy_local", false);
                                    clearDeploymentConfigCache();
                                    setTimeout(async () => {
                                      await refresh?.();
                                      window.dispatchEvent(new CustomEvent("deploy-method-changed"));
                                    }, 1e3);
                                  } else if (result.message !== "用户取消") {
                                    showError(
                                      `${t("settings:global.restoreDataFailed")}: ${result.message}`
                                    );
                                  }
                                } catch (error) {
                                  showError(
                                    `${t("settings:global.restoreDataFailed")}: ${error instanceof Error ? error.message : String(error)}`
                                  );
                                }
                              }
                            });
                          },
                          children: t("settings:global.restoreData")
                        }
                      )
                    ]
                  }
                ),
                serverStatus && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      marginTop: "1rem",
                      // 16px
                      padding: "1rem",
                      // 16px
                      border: `1px solid ${statusInfo.color}20`,
                      borderRadius: "0.5rem",
                      // 8px
                      backgroundColor: `${statusInfo.color}08`,
                      position: "relative"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: {
                            fontSize: "1rem",
                            // 16px
                            fontWeight: 600,
                            marginBottom: "0.75rem",
                            // 12px
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem"
                            // 8px
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                style: {
                                  width: "0.5rem",
                                  // 8px
                                  height: "0.5rem",
                                  // 8px
                                  borderRadius: "50%",
                                  backgroundColor: statusInfo.color,
                                  display: "inline-block"
                                }
                              }
                            ),
                            t("settings:global.privateServiceStatus")
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.5rem",
                            // 8px
                            wordBreak: "break-word",
                            overflowWrap: "break-word"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.5rem",
                                  flexWrap: "wrap"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap" }, children: [
                                    t("settings:global.serviceStatus"),
                                    ":",
                                    " "
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      style: {
                                        color: statusInfo.color,
                                        fontWeight: 600
                                      },
                                      children: statusInfo.text
                                    }
                                  ),
                                  routeConfigReady && radioValue === "local" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "span",
                                    {
                                      style: {
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "0.25rem",
                                        // 4px
                                        fontSize: "0.75rem",
                                        // 12px
                                        color: "#1890ff",
                                        backgroundColor: "#f0f9ff",
                                        padding: "0.125rem 0.375rem",
                                        // 2px 6px
                                        borderRadius: "0.25rem",
                                        // 4px
                                        border: "1px solid #91d5ff"
                                      },
                                      title: t("settings:global.autoRefresh"),
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              width: "0.375rem",
                                              // 6px
                                              height: "0.375rem",
                                              // 6px
                                              borderRadius: "50%",
                                              backgroundColor: "#1890ff",
                                              animation: "pulse 2s infinite"
                                            }
                                          }
                                        ),
                                        t("settings:global.realtime")
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            !currentUser?.premiumExpired ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: "0.25rem",
                                  alignItems: "center"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap" }, children: [
                                    t("settings:global.authorizationExpiryTime"),
                                    ":",
                                    " "
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      style: {
                                        color: (() => {
                                          const expiresAt = currentUser?.subscriptionInfo?.expiresAt;
                                          if (!expiresAt) return "var(--app-text-muted)";
                                          const date = new Date(expiresAt);
                                          if (isNaN(date.getTime())) return "var(--app-text-muted)";
                                          return date < /* @__PURE__ */ new Date() ? "#f5222d" : "#fa8c16";
                                        })(),
                                        fontWeight: 600,
                                        wordBreak: "break-word",
                                        overflowWrap: "break-word"
                                      },
                                      children: (() => {
                                        const expiresAt = currentUser?.subscriptionInfo?.expiresAt;
                                        if (!expiresAt) return "-";
                                        const date = new Date(expiresAt);
                                        if (isNaN(date.getTime())) return "-";
                                        const isExpired = date < /* @__PURE__ */ new Date();
                                        return `${date.toLocaleString()}${isExpired ? " (" + t("settings:global.expired") + ")" : ""}`;
                                      })()
                                    }
                                  )
                                ]
                              }
                            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: "0.25rem",
                                  alignItems: "center"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap" }, children: [
                                    t("settings:global.authorizationExpiryTimeTitle"),
                                    ":",
                                    " "
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#f5222d", fontWeight: 600 }, children: t("settings:global.expired") })
                                ]
                              }
                            ),
                            (serverStatus.url || serverStatus.urls) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    marginBottom: "0.25rem",
                                    // 4px
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "0.25rem",
                                    // 4px
                                    alignItems: "center"
                                  },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap" }, children: [
                                    t("settings:global.serviceAddress"),
                                    ":",
                                    " "
                                  ] })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  style: {
                                    marginTop: "0.25rem",
                                    // 4px
                                    wordBreak: "break-all",
                                    overflowWrap: "break-word"
                                  },
                                  children: [
                                    serverStatus.urls ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "0.125rem" }, children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "span",
                                          {
                                            style: {
                                              fontSize: "0.75rem",
                                              color: "var(--app-text-muted)",
                                              whiteSpace: "nowrap"
                                            },
                                            children: [
                                              t("settings:global.lanAccess"),
                                              ":",
                                              " "
                                            ]
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              color: "#1890ff",
                                              fontFamily: "monospace",
                                              wordBreak: "break-all"
                                            },
                                            children: serverStatus.urls.network
                                          }
                                        )
                                      ] }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "span",
                                          {
                                            style: {
                                              fontSize: "0.75rem",
                                              color: "var(--app-text-muted)",
                                              whiteSpace: "nowrap"
                                            },
                                            children: [
                                              t("settings:global.localAccessHost"),
                                              ":",
                                              " "
                                            ]
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              color: "#52c41a",
                                              fontFamily: "monospace",
                                              wordBreak: "break-all"
                                            },
                                            children: serverStatus.urls.local
                                          }
                                        )
                                      ] })
                                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "span",
                                      {
                                        style: {
                                          color: "#1890ff",
                                          fontFamily: "monospace",
                                          wordBreak: "break-all"
                                        },
                                        children: serverStatus.url
                                      }
                                    ),
                                    serverStatus.urls && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          marginTop: "0.5rem",
                                          // 8px
                                          padding: "0.375rem 0.5rem",
                                          // 6px 8px
                                          backgroundColor: "#f6ffed",
                                          border: "1px solid #b7eb8f",
                                          borderRadius: "0.25rem",
                                          // 4px
                                          fontSize: "0.75rem",
                                          // 12px
                                          wordBreak: "break-word",
                                          overflowWrap: "break-word"
                                        },
                                        children: t("settings:global.lanAccessTip")
                                      }
                                    )
                                  ]
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  flexWrap: "wrap",
                                  gap: "0.25rem",
                                  alignItems: "center"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap" }, children: [
                                    t("settings:global.installationStatus"),
                                    ":",
                                    " "
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      style: {
                                        color: serverStatus.isDownloaded ? "#52c41a" : "#f5222d",
                                        fontWeight: 600
                                      },
                                      children: serverStatus.isDownloaded ? t("settings:global.installed") : t("settings:global.notInstalled")
                                    }
                                  )
                                ]
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      marginTop: "1rem",
                      // 16px
                      border: "1px solid #d9d9d9",
                      borderRadius: "0.5rem",
                      // 8px
                      overflow: "hidden",
                      background: "#fff"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: {
                            padding: "0.5rem 0.75rem",
                            // 8px 12px
                            background: "var(--Basic_light-1)",
                            borderBottom: "1px solid #d9d9d9",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                style: {
                                  fontFamily: "PingFang SC",
                                  fontSize: "0.8125rem",
                                  // 13px
                                  fontWeight: 500,
                                  color: "var(--app-text-secondary)"
                                },
                                children: t("settings:global.syncLog")
                              }
                            ),
                            isSyncing && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.375rem",
                                  // 6px
                                  fontSize: "0.75rem",
                                  // 12px
                                  color: "#1890ff"
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      style: {
                                        width: "0.375rem",
                                        // 6px
                                        height: "0.375rem",
                                        // 6px
                                        borderRadius: "50%",
                                        background: "#1890ff",
                                        animation: "pulse 1.5s infinite"
                                      }
                                    }
                                  ),
                                  t("settings:global.syncingDots")
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "pre",
                        {
                          className: "sync-log-container",
                          style: {
                            margin: 0,
                            padding: "0.75rem",
                            // 12px
                            background: "#1e1e1e",
                            color: "#d4d4d4",
                            fontSize: "0.75rem",
                            // 12px
                            fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                            minHeight: "7.5rem",
                            // 120px
                            maxHeight: "18.75rem",
                            // 300px
                            overflowY: "auto",
                            whiteSpace: "pre-wrap",
                            lineHeight: 1.5
                          },
                          ref: logRef
                        }
                      )
                    ]
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: t("settings:local.localDeploy") }),
        open,
        onCancel: () => {
          setOpen(false);
        },
        width: "56.25rem",
        centered: true,
        destroyOnHidden: true,
        footer: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => {
                setOpen(false);
              },
              children: t("common:actions.cancel")
            },
            "cancel"
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "primary",
              style: {
                borderRadius: "0.375rem",
                // 6px
                height: 40
              },
              onClick: handleUpdateConfig,
              loading,
              disabled: !serverStatus?.isDownloaded || !access.permissions.teamManageDeploy,
              children: serverStatus?.isRunning ? t("settings:global.updateConfig") : t("settings:global.deployService")
            },
            "update"
          )
        ],
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.5rem 1.5rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "1.5rem", marginTop: "1.25rem" }, children: [
            serverStatus && !serverStatus.isDownloaded && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  padding: "1rem",
                  // 16px
                  backgroundColor: "#fff7e6",
                  border: "1px solid #ffd591",
                  borderRadius: "0.5rem",
                  // 8px
                  marginBottom: "1rem"
                  // 16px
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            fontSize: "0.875rem",
                            // 14px
                            fontWeight: 600,
                            color: "#d46b08",
                            marginBottom: "0.25rem"
                            // 4px
                          },
                          children: t("settings:global.serviceNotStarted")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem", color: "var(--app-text-muted)" }, children: t("settings:global.configureServiceFirst") })
                    ] })
                  }
                )
              }
            ),
            serverStatus?.isRunning && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  padding: "0.75rem 1rem",
                  // 12px 16px
                  backgroundColor: "#f6ffed",
                  border: "1px solid #b7eb8f",
                  borderRadius: "0.375rem",
                  // 6px
                  fontSize: "0.8125rem",
                  // 13px
                  color: "#389e0d",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  // 8px
                  marginBottom: "1rem"
                  // 16px
                },
                children: t("settings:global.serviceRunningAutoRestart")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "2rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--app-text-secondary)",
                  fontSize: "1rem",
                  // 16px
                  fontWeight: 600,
                  marginBottom: "1.25rem",
                  // 20px
                  paddingBottom: "0.5rem",
                  // 8px
                  borderBottom: "1px solid #f0f0f0"
                },
                children: t("settings:global.privateServiceConfig")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: "0.875rem",
                  // 14px
                  color: "var(--app-text-muted)",
                  lineHeight: "1.375rem",
                  // 22px
                  wordBreak: "break-word",
                  overflowWrap: "break-word"
                },
                children: t("settings:global.privateServiceLocalRun")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                height: "2.4375rem",
                // 39px
                alignItems: "center",
                gap: "1rem",
                // 16px
                alignSelf: "stretch"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      width: "3.5rem",
                      // 56px
                      alignItems: "flex-start",
                      gap: "0.625rem"
                      // 10px
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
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
                        children: t("settings:global.serviceDocs")
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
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
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "15",
                          height: "15",
                          viewBox: "0 0 15 15",
                          fill: "none",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M11.7885 4.94337L9.47921 2.86501C8.82129 2.27289 8.49233 1.97683 8.0887 1.82194L8.08332 3.41705C8.08332 4.79198 8.08332 5.47945 8.51046 5.90659C8.93759 6.33372 9.62506 6.33372 11 6.33372H13.0884C12.8769 5.92292 12.4982 5.58212 11.7885 4.94337Z",
                                fill: "#5050FA"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                fillRule: "evenodd",
                                clipRule: "evenodd",
                                d: "M6.33332 13.3337H8.66666C10.8665 13.3337 11.9665 13.3337 12.6499 12.6502C13.3333 11.9668 13.3333 10.8669 13.3333 8.66699V8.41202C13.3333 7.90288 13.3333 7.52038 13.3085 7.20872H11L10.9447 7.20872C10.3047 7.20877 9.7391 7.20882 9.28321 7.14753C8.78906 7.08109 8.29498 6.92854 7.89174 6.5253C7.4885 6.12206 7.33595 5.62799 7.26952 5.13383C7.20823 4.67795 7.20827 4.11237 7.20832 3.47239L7.21371 1.81899C7.21387 1.7709 7.21798 1.72334 7.22583 1.67671C6.98747 1.66699 6.70421 1.66699 6.3507 1.66699C4.13923 1.66699 3.03349 1.66699 2.35007 2.35041C1.66666 3.03383 1.66666 4.13377 1.66666 6.33366V8.66699C1.66666 10.8669 1.66666 11.9668 2.35007 12.6502C3.03349 13.3337 4.13344 13.3337 6.33332 13.3337ZM6.14208 11.2995L7.23583 10.1329C7.3936 9.96459 7.3936 9.70272 7.23583 9.53443L6.14208 8.36777C5.97682 8.19149 5.69996 8.18256 5.52368 8.34782C5.34741 8.51308 5.33848 8.78994 5.50373 8.96622L5.90681 9.39616L3.99999 9.39616C3.75836 9.39616 3.56249 9.59203 3.56249 9.83366C3.56249 10.0753 3.75837 10.2712 3.99999 10.2712H5.90681L5.50373 10.7011C5.33848 10.8774 5.34741 11.1542 5.52368 11.3195C5.69996 11.4848 5.97682 11.4758 6.14208 11.2995Z",
                                fill: "#5050FA"
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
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
                          onClick: () => {
                            window.api.openExternal("https://docs.tgebrowser.com");
                          },
                          onMouseEnter: (e) => {
                            e.currentTarget.style.color = "#5050FA";
                            e.currentTarget.style.transform = "scale(1.001)";
                          },
                          onMouseLeave: (e) => {
                            e.currentTarget.style.color = "var(--Global-Colors-Navy-400, #5050FA)";
                            e.currentTarget.style.transform = "scale(1)";
                          },
                          children: t("settings:global.viewDocs")
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                backgroundColor: "var(--Basic_light-1)",
                border: "1px solid #e9ecef",
                borderRadius: "0.5rem",
                // 8px
                padding: "1rem",
                // 16px
                marginTop: "1.5rem"
                // 24px
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.75rem",
                      // 12px
                      marginBottom: "0.75rem"
                      // 12px
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          fontSize: "0.9375rem",
                          // 15px
                          fontWeight: 600,
                          color: "var(--app-text-secondary)"
                        },
                        children: t("settings:global.deploymentGuide")
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      fontSize: "0.875rem",
                      // 14px
                      color: "var(--app-text-muted)",
                      lineHeight: "1.25rem",
                      // 20px
                      paddingLeft: "1.75rem",
                      // 28px
                      wordBreak: "break-word",
                      overflowWrap: "break-word"
                    },
                    children: [
                      t("settings:global.privateServiceSteps1"),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      t("settings:global.privateServiceSteps2"),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      t("settings:global.privateServiceSteps3"),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      t("settings:global.privateServiceSteps4")
                    ]
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    manageServiceModalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h3",
          {
            style: {
              fontSize: "1rem",
              // 16px
              fontWeight: 600,
              color: "var(--Basic_light-10)",
              fontFamily: "PingFang SC",
              lineHeight: "1.5rem"
              // 24px
            },
            children: t("settings:global.privateServiceManagement")
          }
        ),
        open: manageServiceModalOpen,
        destroyOnHidden: true,
        onCancel: () => setManageServiceModalOpen(false),
        footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: "0.75rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setManageServiceModalOpen(false), children: t("settings:global.closeModal") }),
          !serverStatus?.isRunning && access.permissions.teamManageDeploy && teamRouteConfig?.deployMode !== "privatePublic" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "primary",
              loading,
              style: { whiteSpace: "nowrap" },
              onClick: async () => {
                if (!access.permissions.teamManageDeploy) {
                  showError(t("settings:global.onlySuperAdminDeploy"));
                  return;
                }
                try {
                  setLoading(true);
                  await window.api.closeAll();
                  const result = await window.api.startPrivateDeploy();
                  if (!result.success) {
                    throw new Error(result.message || t("settings:global.startServiceFailed"));
                  }
                  if (window.api) {
                    const teamId_ = await window.api.get("currentTeamId");
                    const teamId = teamId_.data;
                    const res = await window.api.get(`globalSettings_${teamId}`);
                    const globalSettings = res.data;
                    if (globalSettings.deployMethod) {
                      globalSettings.deployMethod.key = "local";
                      await window.api.save(`globalSettings_${teamId}`, globalSettings);
                      clearDeploymentConfigCache();
                    }
                  }
                  const cloudServer = resolveCloudServerConfig(activeCloudLine);
                  const localServer = {
                    type: "local",
                    serverUrl: result.url
                  };
                  await syncDeployModeToTeam("privateLAN", result.url);
                  const maybePromise = onChange({
                    key: "local",
                    server: [cloudServer, localServer]
                  });
                  if (maybePromise instanceof Promise) {
                    await maybePromise;
                  }
                  await window.api.save("deploy_local", true);
                  clearDeploymentConfigCache();
                  await refresh?.();
                  setManageServiceModalOpen(false);
                  showSuccess(t("settings:global.serviceStarted"));
                  showInfo(t("settings:global.refreshIn5Seconds"));
                  setTimeout(async () => {
                    await refresh?.();
                    window.dispatchEvent(new CustomEvent("deploy-method-changed"));
                  }, 5e3);
                } catch (error) {
                  console.error("启动服务失败:", error);
                  showError(t("settings:global.startServiceFailedRetry"));
                } finally {
                  setLoading(false);
                }
              },
              children: t("settings:global.startServiceAndSwitch")
            }
          ),
          routeConfigReady && radioValue !== "local" && serverStatus?.isRunning && access.permissions.teamManageDeploy && teamRouteConfig?.deployMode !== "privatePublic" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "primary",
              style: { whiteSpace: "nowrap" },
              onClick: async () => {
                if (!access.permissions.teamManageDeploy) {
                  showError(t("settings:global.onlySuperAdminSwitch"));
                  return;
                }
                try {
                  await window.api.closeAll();
                  if (window.api) {
                    const teamId_ = await window.api.get("currentTeamId");
                    const teamId = teamId_.data;
                    const res = await window.api.get(`globalSettings_${teamId}`);
                    const globalSettings = res.data;
                    if (globalSettings.deployMethod) {
                      globalSettings.deployMethod.key = "local";
                      await window.api.save(`globalSettings_${teamId}`, globalSettings);
                      clearDeploymentConfigCache();
                    }
                  }
                  const cloudServer = resolveCloudServerConfig(activeCloudLine);
                  const localServer = {
                    type: "local",
                    serverUrl: serverStatus.url
                  };
                  await syncDeployModeToTeam("privateLAN", serverStatus.url);
                  const maybePromise = onChange({
                    key: "local",
                    server: [cloudServer, localServer]
                  });
                  if (maybePromise instanceof Promise) {
                    await maybePromise;
                  }
                  await window.api.save("deploy_local", true);
                  clearDeploymentConfigCache();
                  await refresh?.();
                  setManageServiceModalOpen(false);
                  showInfo(t("settings:global.switchedToLocalDeploy"));
                  setTimeout(async () => {
                    await refresh?.();
                    window.dispatchEvent(new CustomEvent("deploy-method-changed"));
                  }, 5e3);
                } catch (error) {
                  console.error("切换失败:", error);
                  showError(t("settings:global.switchFailedRetry"));
                }
              },
              children: t("settings:global.switchToLocalDeploy")
            }
          )
        ] }),
        centered: true,
        width: "37.5rem",
        styles: {
          header: {
            padding: "0.75rem 1rem",
            // 12px 16px
            borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
            marginBottom: 0
          },
          body: {
            padding: "1.25rem 1.5rem"
            // 20px 24px
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.375rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                fontSize: "0.75rem",
                // 12px
                fontWeight: 600,
                color: "var(--app-text-muted)",
                fontFamily: "PingFang SC",
                lineHeight: "1.125rem"
                // 18px
              },
              children: t("settings:global.serviceStatus")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                padding: "1rem",
                // 16px
                background: "var(--Basic_light-1)",
                borderRadius: "0.5rem",
                // 8px
                border: "1.5px solid transparent",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
                // 12px
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.625rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "0.75rem",
                            // 12px
                            color: "var(--app-text-primary)",
                            fontFamily: "PingFang SC",
                            lineHeight: "1rem"
                            // 16px
                          },
                          children: t("settings:global.currentStatus")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.375rem",
                            // 6px
                            padding: "0.125rem 0.625rem",
                            // 2px 10px
                            borderRadius: "0.75rem",
                            // 12px
                            background: `${statusInfo.color}15`,
                            border: `1px solid ${statusInfo.color}40`
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                style: {
                                  width: "0.375rem",
                                  // 6px
                                  height: "0.375rem",
                                  // 6px
                                  borderRadius: "50%",
                                  background: statusInfo.color
                                }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                style: {
                                  fontSize: "0.75rem",
                                  // 12px
                                  color: statusInfo.color,
                                  fontWeight: 600,
                                  fontFamily: "PingFang SC",
                                  lineHeight: "1rem"
                                  // 16px
                                },
                                children: statusInfo.text
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                ),
                serverStatus?.url && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                      // 8px
                      flexWrap: "wrap"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "0.75rem",
                            // 12px
                            color: "var(--app-text-primary)",
                            fontFamily: "PingFang SC",
                            lineHeight: "1rem",
                            // 16px
                            whiteSpace: "nowrap"
                          },
                          children: t("settings:global.serviceAddress")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "0.75rem",
                            // 12px
                            color: "var(--app-text-muted)",
                            fontFamily: "monospace",
                            lineHeight: "1rem",
                            // 16px
                            wordBreak: "break-all",
                            overflowWrap: "break-word",
                            textAlign: "right"
                          },
                          children: serverStatus.url
                        }
                      )
                    ]
                  }
                )
              ] })
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tour2,
      {
        open: tourOpen,
        onClose: () => {
          setTourOpen(false);
          localStorage.setItem("hasSeenDeployMethodTour", "true");
        },
        steps: tourSteps,
        indicatorsRender: (current, total) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#1890ff", fontSize: "0.875rem" }, children: [
          current + 1,
          " / ",
          total
        ] })
      }
    )
  ] });
};
const CopyActive = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon-Wrapper'%3e%3cpath%20id='Vector'%20d='M13.9988%206.66683C13.9908%205.21681%2013.9265%204.43154%2013.4142%203.91928C12.8284%203.3335%2011.8856%203.3335%2010%203.3335H8C6.11438%203.3335%205.17157%203.3335%204.58579%203.91928C4%204.50507%204%205.44788%204%207.3335V10.6668C4%2012.5524%204%2013.4953%204.58579%2014.081C5.17157%2014.6668%206.11438%2014.6668%208%2014.6668H10C11.8856%2014.6668%2012.8284%2014.6668%2013.4142%2014.081C14%2013.4953%2014%2012.5524%2014%2010.6668V10.0002M2%206.66683V10.6668C2%2011.7714%202.89543%2012.6668%204%2012.6668M12%203.3335C12%202.22893%2011.1046%201.3335%2010%201.3335H7.33333C4.81918%201.3335%203.5621%201.3335%202.78105%202.11454C2.34559%202.55%202.15292%203.13342%202.06766%204.00016'%20stroke='%235050FA'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const ContentUnavailable = "" + new URL("ContentUnavailable-2j-eK65M.svg", import.meta.url).href;
const EndToEndSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const currentUser = useInitialState((state) => state.currentUser);
  const [isOpen, setisOpen] = reactExports.useState(false);
  const [isOpenAuth, setisOpenAuth] = reactExports.useState(false);
  const [key, setKey] = reactExports.useState("");
  const [type, setType] = reactExports.useState("set");
  const [countdown, setCountdown] = reactExports.useState(0);
  const [code, setCode] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const { showSuccess, showWarning } = useSimpleMessage();
  const message = useAntdMessage();
  reactExports.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1e3);
    }
    return () => clearInterval(timer);
  }, [countdown]);
  function generateSecretKey() {
    const array = new Uint8Array(32);
    window.crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array));
  }
  const handleCreate = async () => {
    message.info(t("settings:endToEnd.cannotSaveKey"));
    const newKey = generateSecretKey();
    setKey(newKey);
    const cacheKeyName = `${currentUser?.currentTeamId?.toString()}_secretKey`;
    const encryptText = await window.api.testEncrypt(newKey);
    window.api.saveSecretKey(cacheKeyName, newKey);
    onChange({
      ...value,
      key: true,
      // 表示“密钥已设置”
      test: `${encryptText.iv}:${encryptText.data}`
    });
    setType("set");
  };
  const handleClose = () => {
    setisOpen(false);
    setKey("");
    onChange({
      ...value,
      key: true
      // 表示“密钥已设置”
    });
  };
  const handleCopy = async () => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(key);
      showSuccess(t("settings:endToEnd.copySuccess"));
    }
  };
  const handleGet = async () => {
    const cacheKeyName = `${currentUser?.currentTeamId?.toString()}_secretKey`;
    const res = await window.api.getSecretKey(cacheKeyName);
    setKey(typeof res === "string" ? res : "");
    setType("get");
  };
  const handleRadioChange = (e) => {
    onChange({
      ...value,
      verifyTime: e.target.value
    });
  };
  const checkKey = () => {
    setisOpenAuth(true);
  };
  const handleSendCode = async (email, type2) => {
    try {
      if (!email) {
        showWarning(t("settings:endToEnd.pleaseEnterEmailFirst"));
        return;
      }
      await sendEmailCode({
        email,
        type: type2
      });
      showSuccess(t("settings:endToEnd.verificationCodeSent"));
      setCountdown(60);
    } catch (error) {
    }
  };
  const handleVerify = async () => {
    setLoading(true);
    try {
      await verifyEndToEnd({
        code
      });
      showSuccess(t("settings:endToEnd.verifySuccess"));
      setLoading(false);
      setisOpenAuth(false);
      await handleGet();
      setisOpen(true);
    } catch (error) {
    } finally {
      setLoading(false);
      setisOpenAuth(false);
      setCountdown(0);
      setCode("");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: END_TO_END_STYLES.sectionTitle, children: t("settings:endToEnd.title") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_STYLES.sectionContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_STYLES.cardContentRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_STYLES.cardInfoColumn, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_STYLES.cardTitle, children: t("settings:endToEnd.keySetup") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_STYLES.cardDescription, children: t("settings:endToEnd.keySetupDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: value?.key ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            style: {
              ...END_TO_END_STYLES.actionButton,
              gap: "0.5rem",
              // 8px
              height: 42
            },
            onClick: () => {
              checkKey();
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: UnionError,
                  style: { width: "1.25rem", height: "1.25rem" }
                }
              ),
              t("settings:endToEnd.viewKey")
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            style: {
              ...END_TO_END_STYLES.actionButton,
              gap: "0.5rem",
              // 8px
              height: 42
            },
            onClick: () => {
              setisOpen(true);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: KeySvg,
                  style: { width: "1.25rem", height: "1.25rem" }
                }
              ),
              t("settings:endToEnd.generateKey")
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_STYLES.dividerRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_STYLES.infoColumn, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_STYLES.infoTitleRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_STYLES.cardTitle, children: t("settings:endToEnd.verifyFrequency") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Radio.Group,
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem"
                // 8px
              },
              onChange: handleRadioChange,
              value: value?.verifyTime ?? null,
              options: [
                {
                  value: 1,
                  label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SETTING_ITEM_STYLES.label, children: t("settings:endToEnd.verifyFrequency1") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...SETTING_ITEM_STYLES.value, marginLeft: "0.3125rem" }, children: t("settings:endToEnd.verifyFrequency1Desc") })
                  ] })
                },
                {
                  value: 2,
                  label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SETTING_ITEM_STYLES.label, children: t("settings:endToEnd.verifyFrequency2") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...SETTING_ITEM_STYLES.value, marginLeft: "0.3125rem" }, children: t("settings:endToEnd.verifyFrequency2Desc") })
                  ] })
                },
                {
                  value: 3,
                  label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SETTING_ITEM_STYLES.label, children: t("settings:endToEnd.verifyFrequency3") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...SETTING_ITEM_STYLES.value, marginLeft: "0.3125rem" }, children: t("settings:endToEnd.verifyFrequency3Desc") })
                  ] })
                }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              ...END_TO_END_STYLES.linkText,
              color: "var(--Global-Colors-Navy-400, #5050FA)"
            },
            onClick: () => {
              setisOpen(true);
              handleGet();
            },
            children: t("settings:endToEnd.manageTrustedDevices")
          }
        )
      ] })
    ] }) }),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        title: type === "set" ? t("settings:endToEnd.createKeyModalTitle") : t("settings:endToEnd.viewKeyModalTitle"),
        open: isOpen,
        destroyOnHidden: true,
        onCancel: () => {
          setisOpen(false);
        },
        width: 614,
        footer: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setisOpen(false), style: MODAL_STYLES.cancelButton, children: t("settings:endToEnd.cancel") }, "cancel"),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: key === "" ? handleCreate : handleClose,
              style: {
                ...MODAL_STYLES.cancelButton,
                border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                background: "var(--Global-Colors-Navy-400, #5050FA)",
                color: "var(--Fixed-F, #FFF)"
              },
              children: key === "" ? t("settings:endToEnd.createKey") : t("settings:endToEnd.iHaveSaved")
            },
            "create"
          )
        ],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0 0.3125rem 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.contentContainer, children: key === "" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.emptyStateContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ContentUnavailable, alt: "暂无内容" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.emptyStateTextContainer, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.emptyStateTitle, children: t("settings:endToEnd.uniqueEncryption") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: END_TO_END_MODAL_STYLES.emptyStateDescription, children: t("settings:endToEnd.uniqueEncryptionDesc") })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.keyDisplayContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.keyDisplayTitle, children: t("settings:endToEnd.saveKeyToAvoidLoss") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.keyBox, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.keyText, children: key }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { style: END_TO_END_MODAL_STYLES.copyButton, onClick: handleCopy, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CopyActive, alt: "" }),
                t("settings:endToEnd.copyKey")
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0 0.3125rem 0" } })
        ]
      }
    ),
    isOpenAuth && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        title: t("settings:endToEnd.identityVerification"),
        open: isOpenAuth,
        destroyOnHidden: true,
        onCancel: () => {
          setisOpenAuth(false);
        },
        width: 614,
        footer: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => setisOpenAuth(false),
              style: MODAL_STYLES.cancelButton,
              children: t("settings:endToEnd.cancel")
            },
            "cancel"
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleVerify,
              style: {
                ...MODAL_STYLES.cancelButton,
                border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                background: "var(--Global-Colors-Navy-400, #5050FA)",
                color: "var(--Fixed-F, #FFF)"
              },
              loading,
              children: t("settings:endToEnd.confirm")
            },
            "create"
          )
        ],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0 0.3125rem 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.authModalContent, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.authFormContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.authTitleContainer, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.authTitle, children: t("settings:endToEnd.enterEmailVerificationCode") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.authDescription, children: [
                t("settings:endToEnd.verificationCodeSentTo"),
                currentUser?.email
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.authInputRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.authLabelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: END_TO_END_MODAL_STYLES.authLabel, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--Danger-6, #ED003F)" }, children: "*" }),
                " ",
                t("settings:endToEnd.emailVerificationCodeRequired")
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: END_TO_END_MODAL_STYLES.authInputContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: END_TO_END_MODAL_STYLES.codeInputGroup, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    style: END_TO_END_MODAL_STYLES.codeInput,
                    value: code,
                    onChange: (e) => setCode(e.target.value),
                    placeholder: t("settings:endToEnd.enterVerificationCode")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    style: END_TO_END_MODAL_STYLES.sendCodeButton,
                    disabled: countdown > 0,
                    onClick: () => {
                      if (!currentUser?.email) {
                        showWarning(t("settings:endToEnd.pleaseLoginFirst"));
                        return;
                      }
                      handleSendCode(currentUser?.email, "verify");
                    },
                    children: countdown > 0 ? t("settings:endToEnd.retryAfter", { count: countdown }) : t("settings:endToEnd.sendVerificationCode")
                  }
                )
              ] }) })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0 0.3125rem 0" } })
        ]
      }
    )
  ] });
};
const ExtensionProtectionSetting = ({
  value,
  onChange
}) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          // 18px
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
          // 24px
        },
        children: t("settings:global.extensionProtectionTitle")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          // 16px 20px
          borderRadius: "0.5rem",
          // 8px
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-7, #222B45)",
                  fontFamily: "PingFang SC",
                  fontSize: "1.125rem",
                  // 18px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.localExtensionDataProtection")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: "PingFang SC",
                  fontSize: "1rem",
                  // 16px
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.extensionProtectionDesc")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: value, onChange }) })
        ]
      }
    )
  ] });
};
const IpCheckListSetting = ({ value = [], onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const selected = value[0] ?? "";
  const [ipOptions, setIpOptions] = reactExports.useState([]);
  reactExports.useEffect(() => {
    getCheckerOptions().then(setIpOptions);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          // 18px
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
          // 24px
        },
        children: t("settings:global.ipCheckListTitle")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          color: "var(--Basic_light-5, #8F9BB3)",
          fontFamily: '"PingFang SC"',
          fontSize: "0.875rem",
          // 14px
          fontStyle: "normal",
          fontWeight: "400",
          lineHeight: "1.625rem"
          // 26px
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:global.ipCheckListDesc1") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:global.ipCheckListDesc2") })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          // 16px 20px
          borderRadius: "0.5rem",
          // 8px
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Radio.Group,
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem"
              // 8px
            },
            value: selected,
            onChange: (e) => {
              onChange?.([e.target.value]);
            },
            children: ipOptions.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: item.value, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  color: "var(--Basic_light-10, #101426)",
                  fontFamily: "PingFang SC",
                  fontSize: "1rem",
                  // 16px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: item.label
              }
            ) }, item.value))
          }
        ) })
      }
    )
  ] });
};
const STYLES = {
  sectionTitle: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
  },
  cardContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    width: "100%"
  },
  deviceCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    borderRadius: "0.5rem",
    background: "var(--Basic_light-1, #F7F9FC)",
    width: "100%"
  },
  deviceInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "0.375rem",
    flex: 1,
    minWidth: 0
  },
  deviceNameRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
  },
  deviceName: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    fontWeight: 600,
    lineHeight: "1.5rem"
  },
  deviceDetails: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.8125rem",
    lineHeight: "1.25rem"
  },
  detailItem: {
    display: "block"
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.75rem"
  },
  emptyContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    color: "var(--Basic_light-5, #8F9BB3)"
  },
  currentTag: {
    background: "var(--Global-Colors-Navy-25, #EDEDFF)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    border: "none",
    borderRadius: "0.25rem",
    fontSize: "0.75rem",
    fontWeight: 500,
    padding: "0.125rem 0.5rem"
  },
  refreshButton: {
    borderRadius: "0.375rem",
    border: "1px solid #C5C5C5",
    background: "var(--Basic_light-0)",
    color: "var(--Basic_light-6, #2E3A59)",
    fontSize: "0.875rem",
    height: 32
  }
};
const getOsLabel = (osType, t) => {
  if (!osType) return t?.("settings:account.loginDevice.unknownOs") || "Unknown OS";
  const lower = osType.toLowerCase();
  if (lower.includes("win")) return "Windows";
  if (lower.includes("darwin") || lower.includes("mac")) return "macOS";
  if (lower.includes("linux")) return "Linux";
  if (lower.includes("android")) return "Android";
  if (lower.includes("ios")) return "iOS";
  return osType;
};
const formatRelativeTime = (dateStr, t) => {
  if (!dateStr) return t?.("settings:account.loginDevice.unknownTime") || "Unknown time";
  const date = new Date(dateStr);
  if (isNaN(date.getTime()))
    return t?.("settings:account.loginDevice.unknownTime") || "Unknown time";
  const now = /* @__PURE__ */ new Date();
  const diffMs = now.getTime() - date.getTime();
  if (diffMs < 0) return t?.("settings:account.loginDevice.justNow") || "Just now";
  const diffMin = Math.floor(diffMs / 6e4);
  const diffHour = Math.floor(diffMs / 36e5);
  const diffDay = Math.floor(diffMs / 864e5);
  if (diffMin < 1) return t?.("settings:account.loginDevice.justNow") || "Just now";
  if (diffMin < 60)
    return `${diffMin} ${t?.("settings:account.loginDevice.minutesAgo") || "min ago"}`;
  if (diffHour < 24)
    return `${diffHour} ${t?.("settings:account.loginDevice.hoursAgo") || "hours ago"}`;
  if (diffDay < 30) return `${diffDay} ${t?.("settings:account.loginDevice.daysAgo") || "days ago"}`;
  return date.toLocaleDateString();
};
const LoginDeviceHistory = () => {
  const { t } = useTranslation(["settings", "common"]);
  const tRef = reactExports.useRef(t);
  tRef.current = t;
  const [devices, setDevices] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [currentDeviceId, setCurrentDeviceId] = reactExports.useState("");
  const abortRef = reactExports.useRef(null);
  const fetchDevices = reactExports.useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    try {
      const { data: deviceId } = await window.api.get("deviceId");
      if (controller.signal.aborted) return;
      setCurrentDeviceId(String(deviceId || ""));
      const res = await getLoginDevices();
      if (controller.signal.aborted) return;
      if (res.success && res.data) {
        setDevices(res.data);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("Failed to fetch login devices:", error);
      staticMethods.error(
        tRef.current("settings:account.loginDevice.fetchFailed") || "Failed to fetch devices"
      );
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    fetchDevices();
    return () => abortRef.current?.abort();
  }, [fetchDevices]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.headerRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: STYLES.sectionTitle, children: t("settings:account.loginDevice.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: STYLES.refreshButton, onClick: fetchDevices, loading, children: t("settings:account.loginDevice.refresh") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.cardContainer, children: devices.length === 0 && !loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.emptyContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { description: t("settings:account.loginDevice.noDevices") }) }) : devices.map((device) => {
      const isCurrentDevice = String(device.deviceId) === String(currentDeviceId);
      return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.deviceCard, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.deviceInfo, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.deviceNameRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: STYLES.deviceName, children: device.remark || device.deviceName || t("settings:account.loginDevice.unknownDevice") }),
          isCurrentDevice && /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { style: STYLES.currentTag, children: t("settings:account.loginDevice.currentDevice") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.deviceDetails, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: STYLES.detailItem, children: getOsLabel(device.osType, t) }),
          device.clientVersion && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: STYLES.detailItem, children: [
            "v",
            device.clientVersion
          ] }),
          device.lastLoginIp && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: STYLES.detailItem, children: device.lastLoginIp })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.deviceDetails, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: STYLES.detailItem, children: [
          t("settings:account.loginDevice.lastLogin"),
          ":",
          " ",
          formatRelativeTime(device.lastLoginAt, t)
        ] }) })
      ] }) }, device.id);
    }) }) })
  ] });
};
const SecuritySetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SECURITY_SETTING_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: SECURITY_SETTING_STYLES.title, children: t("settings:global.securityTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SECURITY_SETTING_STYLES.outerContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SECURITY_SETTING_STYLES.innerContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SECURITY_SETTING_STYLES.cardContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SECURITY_SETTING_STYLES.cardContentRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SECURITY_SETTING_STYLES.cardTitle, children: t("settings:global.activeSessionLock") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SECURITY_SETTING_STYLES.cardDescription, children: t("settings:global.securityLockDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: value, onChange: (checked) => onChange(checked) }) })
    ] }) }) }) })
  ] });
};
const WebTranslationSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          // 18px
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
          // 24px
        },
        children: t("settings:global.webTranslationTitle")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          // 16px 20px
          borderRadius: "0.5rem",
          // 8px
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-7, #222B45)",
                  fontFamily: "PingFang SC",
                  fontSize: "1.125rem",
                  // 18px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.googleTranslationPrompt")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: "PingFang SC",
                  fontSize: "1rem",
                  // 16px
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:global.translationDesc")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: value, onChange }) })
        ]
      }
    )
  ] });
};
const { TextArea } = Input;
const normalizeUrl = (url) => {
  let cleanUrl = url.trim();
  if (cleanUrl.startsWith("http://") || cleanUrl.startsWith("https://")) {
    cleanUrl = cleanUrl.replace(/^https?:\/\//, "");
  }
  cleanUrl = cleanUrl.replace(/\/$/, "");
  return cleanUrl;
};
const parseWhitelistInput = (text) => {
  const items = text.split(/[\n,]/);
  const newUrls = [];
  const seenUrls = /* @__PURE__ */ new Set();
  items.forEach((item) => {
    const normalizedUrl = normalizeUrl(item);
    if (normalizedUrl && !seenUrls.has(normalizedUrl)) {
      seenUrls.add(normalizedUrl);
      newUrls.push(normalizedUrl);
    }
  });
  return newUrls;
};
const UrlManagementSetting = ({
  value,
  onChange,
  onUnsavedChanges
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const [textValue, setTextValue] = reactExports.useState("");
  const [localUrls, setLocalUrls] = reactExports.useState([]);
  const [localEnabled, setLocalEnabled] = reactExports.useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = reactExports.useState(false);
  const currentValue = {
    enabled: value?.localAccess?.enabled ?? false,
    urls: value?.localAccess?.urls ?? []
  };
  reactExports.useEffect(() => {
    setLocalEnabled(currentValue.enabled);
    setLocalUrls(currentValue.urls);
    setTextValue(currentValue.urls.join("\n"));
    setHasUnsavedChanges(false);
  }, [value?.localAccess?.enabled, value?.localAccess?.urls?.join(",")]);
  reactExports.useEffect(() => {
    onUnsavedChanges?.(hasUnsavedChanges);
  }, [hasUnsavedChanges, onUnsavedChanges]);
  reactExports.useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        const message = t("settings:global.unsavedChangesDesc");
        e.preventDefault();
        e.returnValue = message;
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges, t]);
  const handleEnabledChange = (enabled) => {
    setLocalEnabled(enabled);
    const isEnabledChanged = enabled !== currentValue.enabled;
    const isUrlsChanged = JSON.stringify(localUrls) !== JSON.stringify(currentValue.urls);
    setHasUnsavedChanges(isEnabledChanged || isUrlsChanged);
  };
  const handleTextChange = (e) => {
    const text = e.target.value;
    setTextValue(text);
    const newUrls = parseWhitelistInput(text);
    setLocalUrls(newUrls);
    const isEnabledChanged = localEnabled !== currentValue.enabled;
    const isUrlsChanged = JSON.stringify(newUrls) !== JSON.stringify(currentValue.urls);
    setHasUnsavedChanges(isEnabledChanged || isUrlsChanged);
  };
  const handleRemoveUrl = (urlToRemove) => {
    const newUrls = localUrls.filter((url) => url !== urlToRemove);
    setLocalUrls(newUrls);
    setTextValue(newUrls.join("\n"));
    const isEnabledChanged = localEnabled !== currentValue.enabled;
    const isUrlsChanged = JSON.stringify(newUrls) !== JSON.stringify(currentValue.urls);
    setHasUnsavedChanges(isEnabledChanged || isUrlsChanged);
  };
  const handleSave = () => {
    onChange?.({
      localAccess: {
        enabled: localEnabled,
        urls: localUrls
      }
    });
    setHasUnsavedChanges(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: URL_MANAGEMENT_STYLES.title, children: t("settings:global.urlManagementTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: URL_MANAGEMENT_STYLES.switchContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.switchTitle, children: t("settings:global.localAccessTitle") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.switchDescription, children: t("settings:global.localAccessDescWhitelist") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: localEnabled, onChange: handleEnabledChange }) })
    ] }),
    localEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: URL_MANAGEMENT_STYLES.configContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.configTitle, children: t("settings:global.urlWhitelistTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.configTip, children: t("settings:global.urlWhitelistTip") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TextArea,
        {
          placeholder: t("settings:global.urlTextAreaPlaceholder"),
          value: textValue,
          onChange: handleTextChange,
          autoSize: { minRows: 6, maxRows: 12 },
          style: URL_MANAGEMENT_STYLES.textArea
        }
      ),
      localUrls.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.urlListContainer, children: localUrls.map((url, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tag,
        {
          closable: true,
          closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, {}),
          onClose: () => handleRemoveUrl(url),
          style: URL_MANAGEMENT_STYLES.urlTag,
          children: url
        },
        index
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: URL_MANAGEMENT_STYLES.emptyState, children: t("settings:global.noUrlsAdded") })
    ] }),
    hasUnsavedChanges && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: URL_MANAGEMENT_STYLES.saveWarningContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon$1, { style: { color: "#FA8C16", fontSize: "1rem" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#8C5600", fontSize: "0.875rem" }, children: t("settings:global.unsavedChangesWarning") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon$2, {}), onClick: handleSave, children: t("settings:global.saveButton") })
    ] })
  ] });
};
const DefaultGroupFilterSetting = ({
  value,
  onChange
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const resolvedValue = reactExports.useMemo(
    () => ({
      includeAll: value?.includeAll ?? true
    }),
    [value]
  );
  const handleRadioChange = (e) => {
    const v = e.target?.value ?? "all";
    onChange({ includeAll: v === "all" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        width: "100%",
        paddingBottom: "1.5rem",
        flexDirection: "column",
        gap: "1rem"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              style: {
                color: "var(--Basic_light-6, #2E3A59)",
                fontFamily: "PingFang SC",
                fontSize: "1.125rem",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "1.5rem",
                marginBottom: "0.5rem"
              },
              children: t("settings:global.defaultGroupFilter.title", "Default group visibility")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                color: "var(--Basic_light-5, #8F9BB3)",
                fontFamily: "PingFang SC",
                fontSize: "0.875rem",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "1.375rem",
                margin: 0
              },
              children: t(
                "settings:global.defaultGroupFilter.desc",
                "Decide whether the default group includes environments that already belong to a custom group."
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              padding: "1rem 1.25rem",
              borderRadius: "0.75rem",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "0.75rem",
              background: "var(--Basic_light-1, #F7F9FC)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Radio.Group,
              {
                value: resolvedValue.includeAll ? "all" : "only",
                onChange: handleRadioChange,
                style: {
                  display: "inline-flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "0.5rem",
                  marginTop: "0.25rem"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: "all", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.25rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontSize: "1rem",
                          fontWeight: 600,
                          lineHeight: "1.5rem",
                          color: "var(--Basic_light-10, #101426)"
                        },
                        children: t("settings:global.defaultGroupFilter.includeAll", "Show grouped + ungrouped")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontSize: "0.8125rem",
                          fontWeight: 400,
                          lineHeight: "1.25rem",
                          color: "var(--Basic_light-5, #8F9BB3)"
                        },
                        children: t(
                          "settings:global.defaultGroupFilter.includeAllDesc",
                          "Keep using default group as a unified entry for every environment."
                        )
                      }
                    )
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: "only", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.25rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontSize: "1rem",
                          fontWeight: 600,
                          lineHeight: "1.5rem",
                          color: "var(--Basic_light-10, #101426)"
                        },
                        children: t("settings:global.defaultGroupFilter.onlyUngrouped", "Show ungrouped only")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontSize: "0.8125rem",
                          fontWeight: 400,
                          lineHeight: "1.25rem",
                          color: "var(--Basic_light-5, #8F9BB3)"
                        },
                        children: t(
                          "settings:global.defaultGroupFilter.onlyUngroupedDesc",
                          "Use the default group as a backlog that only lists ungrouped environments."
                        )
                      }
                    )
                  ] }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
};
const MultiOpenModeSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h3",
      {
        style: {
          color: "var(--Basic_light-6, #2E3A59)",
          fontFamily: "PingFang SC",
          fontSize: "1.125rem",
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
        },
        children: t("settings:global.multiOpenMode")
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 1.25rem",
          borderRadius: "0.5rem",
          background: "var(--Basic_light-1, #F7F9FC)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-7, #222B45)",
                  fontFamily: "PingFang SC",
                  fontSize: "1.125rem",
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                },
                children: t("settings:global.multiOpenMode")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: "PingFang SC",
                  fontSize: "1rem",
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "1.5rem"
                },
                children: t("settings:global.multiOpenModeDesc")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: value, onChange }) })
        ]
      }
    )
  ] });
};
const defaultValue = (value) => ({
  disableImages: value?.disableImages ?? false,
  randomFingerprint: value?.randomFingerprint ?? false,
  syncCookies: value?.syncCookies ?? true,
  syncTabs: value?.syncTabs ?? false,
  syncIndexedDb: value?.syncIndexedDb ?? false,
  syncLocalStorage: value?.syncLocalStorage ?? false,
  syncBookmark: value?.syncBookmark ?? false,
  syncPasswords: value?.syncPasswords ?? false,
  syncHistory: value?.syncHistory ?? false,
  syncExtensions: value?.syncExtensions ?? false,
  syncSessionStorage: value?.syncSessionStorage ?? false,
  clearCacheOnStart: value?.clearCacheOnStart ?? false,
  clearCachePreserveExtensionsOnStart: value?.clearCachePreserveExtensionsOnStart ?? false,
  clearCookiesOnStart: value?.clearCookiesOnStart ?? false,
  clearHistoryOnStart: value?.clearHistoryOnStart ?? false,
  blockLargeImages: value?.blockLargeImages ?? false,
  maxImageKB: typeof value?.maxImageKB === "number" && value.maxImageKB >= 0 ? value.maxImageKB : 300,
  disableMediaAutoplay: value?.disableMediaAutoplay ?? false,
  muteAllMedia: value?.muteAllMedia ?? false,
  disableGoogleTranslate: value?.disableGoogleTranslate ?? false,
  disableSavePasswordPrompt: value?.disableSavePasswordPrompt ?? false,
  disableNotifications: value?.disableNotifications ?? false,
  blockClipboardRead: value?.blockClipboardRead ?? false,
  stopOnNetworkIssue: value?.stopOnNetworkIssue ?? false,
  stopOnIPChange: value?.stopOnIPChange ?? false,
  stopOnCountryChange: value?.stopOnCountryChange ?? false,
  // 高级配置
  webrtc: value?.webrtc ?? "disable",
  timezone: value?.timezone ?? "ip",
  geolocation: value?.geolocation ?? "ip",
  language: value?.language ?? "ip",
  uiLanguage: value?.uiLanguage ?? "ip",
  canvas: value?.canvas ?? true,
  audioContext: value?.audioContext ?? true,
  speechVoices: value?.speechVoices ?? true,
  clientRects: value?.clientRects ?? true,
  doNotTrack: value?.doNotTrack ?? false,
  portScanProtection: value?.portScanProtection ?? false,
  bluetooth: value?.bluetooth ?? true,
  battery: value?.battery ?? true,
  hardwareAcceleration: value?.hardwareAcceleration ?? true,
  disableSandbox: value?.disableSandbox ?? false,
  disableTLS: value?.disableTLS ?? false,
  cpu: value?.cpu ?? { mode: "real" },
  ram: value?.ram ?? { mode: "real" },
  startupParams: value?.startupParams ?? ""
});
const EnvTemplateSetting = ({ value, onChange, onSaveRef }) => {
  const { t } = useTranslation(["settings", "envs"]);
  const [local, setLocal] = reactExports.useState(() => defaultValue(value));
  reactExports.useEffect(() => {
    if (onSaveRef) {
      onSaveRef.current = () => onChange(local);
    }
  }, [local, onChange, onSaveRef]);
  const update = (patch) => {
    setLocal((prev) => ({ ...prev, ...patch }));
  };
  const resolved = local;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        paddingBottom: "1.5rem"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              style: {
                color: "var(--Basic_light-6, #2E3A59)",
                fontFamily: "PingFang SC",
                fontSize: "1.125rem",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "1.5rem",
                marginBottom: "0.5rem"
              },
              children: t("settings:global.envTemplateTitle")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                color: "var(--Basic_light-5, #8F9BB3)",
                fontFamily: "PingFang SC",
                fontSize: "0.875rem",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "1.375rem",
                margin: 0
              },
              children: t("settings:global.envTemplateDesc")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              padding: "1rem 1.25rem",
              borderRadius: "0.75rem",
              background: "var(--Basic_light-1, #F7F9FC)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h4",
                {
                  style: {
                    color: "var(--Basic_light-6, #2E3A59)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    marginBottom: "0.75rem",
                    marginTop: 0
                  },
                  children: t("settings:global.envTemplatePreferencesTitle")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 12], children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableImagesLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableImages,
                          onChange: (checked) => update({ disableImages: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.randomFingerprintOnStartLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.randomFingerprint,
                          onChange: (checked) => update({ randomFingerprint: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        t("envs:create.batch.syncCookiesLabel"),
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("envs:create.batch.syncCookiesTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          RefIcon$3,
                          {
                            style: { color: "var(--app-text-muted)", cursor: "help" }
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.syncCookies,
                          onChange: (checked) => update({ syncCookies: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        t("envs:create.batch.syncPasswordsLabel"),
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("envs:create.batch.syncPasswordsTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          RefIcon$3,
                          {
                            style: { color: "var(--app-text-muted)", cursor: "help" }
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.syncPasswords,
                          onChange: (checked) => update({ syncPasswords: checked })
                        }
                      )
                    ]
                  }
                ) }),
                false,
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.clearCacheOnStartLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.clearCacheOnStart,
                          onChange: (checked) => update({ clearCacheOnStart: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.clearCachePreserveExtensionsOnStartLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.clearCachePreserveExtensionsOnStart,
                          onChange: (checked) => update({ clearCachePreserveExtensionsOnStart: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.clearCookiesOnStartLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.clearCookiesOnStart,
                          onChange: (checked) => update({ clearCookiesOnStart: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.clearHistoryOnStartLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.clearHistoryOnStart,
                          onChange: (checked) => update({ clearHistoryOnStart: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.blockLargeImagesLabel") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          TypedInputNumber,
                          {
                            min: 0,
                            value: resolved.maxImageKB,
                            style: { width: 100 },
                            onChange: (val) => update({ maxImageKB: typeof val === "number" && val >= 0 ? val : 0 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--app-text-muted)" }, children: "KB" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.blockLargeImages,
                          onChange: (checked) => update({ blockLargeImages: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableMediaAutoplayLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableMediaAutoplay,
                          onChange: (checked) => update({ disableMediaAutoplay: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.muteAllMediaLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.muteAllMedia,
                          onChange: (checked) => update({ muteAllMedia: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableGoogleTranslateLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableGoogleTranslate,
                          onChange: (checked) => update({ disableGoogleTranslate: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableSavePasswordPromptLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableSavePasswordPrompt,
                          onChange: (checked) => update({ disableSavePasswordPrompt: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableNotificationsLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableNotifications,
                          onChange: (checked) => update({ disableNotifications: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.blockClipboardReadLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.blockClipboardRead,
                          onChange: (checked) => update({ blockClipboardRead: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.stopOnNetworkIssueLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.stopOnNetworkIssue,
                          onChange: (checked) => update({ stopOnNetworkIssue: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.stopOnIPChangeLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.stopOnIPChange,
                          onChange: (checked) => update({ stopOnIPChange: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.stopOnCountryChangeLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.stopOnCountryChange,
                          onChange: (checked) => update({ stopOnCountryChange: checked })
                        }
                      )
                    ]
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              padding: "1rem 1.25rem",
              borderRadius: "0.75rem",
              background: "var(--Basic_light-1, #F7F9FC)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h4",
                {
                  style: {
                    color: "var(--Basic_light-6, #2E3A59)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    marginBottom: "0.75rem",
                    marginTop: 0
                  },
                  children: t("settings:global.envTemplateAdvancedTitle")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 12], children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.timezoneLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Segmented,
                        {
                          value: resolved.timezone,
                          options: [
                            { label: t("envs:create.fingerprint.basedOnIP"), value: "ip" },
                            { label: t("envs:create.fingerprint.custom"), value: "custom" }
                          ],
                          onChange: (val) => update({ timezone: val })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.geolocationLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Segmented,
                        {
                          value: resolved.geolocation,
                          options: [
                            { label: t("envs:create.fingerprint.basedOnIP"), value: "ip" },
                            { label: t("envs:create.fingerprint.custom"), value: "custom" },
                            { label: t("envs:create.fingerprint.prohibit"), value: "disable" }
                          ],
                          onChange: (val) => update({ geolocation: val })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.languageLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Segmented,
                        {
                          value: resolved.language,
                          options: [
                            { label: t("envs:create.fingerprint.basedOnIP"), value: "ip" },
                            { label: t("envs:create.fingerprint.custom"), value: "custom" }
                          ],
                          onChange: (val) => update({ language: val })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.uiLanguageLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Segmented,
                        {
                          value: resolved.uiLanguage,
                          options: [
                            { label: t("envs:create.fingerprint.basedOnIP"), value: "ip" },
                            { label: t("envs:create.fingerprint.custom"), value: "custom" }
                          ],
                          onChange: (val) => update({ uiLanguage: val })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.webrtcLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Segmented,
                        {
                          value: resolved.webrtc,
                          options: [
                            { label: t("envs:create.batch.realIP"), value: "real" },
                            { label: t("envs:create.batch.replaceIP"), value: "replace" },
                            { label: t("envs:create.fingerprint.disable"), value: "disable" }
                          ],
                          onChange: (val) => update({ webrtc: val })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.canvasLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.canvas,
                          onChange: (checked) => update({ canvas: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.audioContextLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.audioContext,
                          onChange: (checked) => update({ audioContext: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.speechVoicesLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.speechVoices,
                          onChange: (checked) => update({ speechVoices: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.clientRectsLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.clientRects,
                          onChange: (checked) => update({ clientRects: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.doNotTrackLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.doNotTrack,
                          onChange: (checked) => update({ doNotTrack: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.portScanProtectionLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.portScanProtection,
                          onChange: (checked) => update({ portScanProtection: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.bluetoothLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.bluetooth,
                          onChange: (checked) => update({ bluetooth: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.batteryLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.battery,
                          onChange: (checked) => update({ battery: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.hardwareAccelerationLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.hardwareAcceleration,
                          onChange: (checked) => update({ hardwareAcceleration: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableSandboxLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableSandbox,
                          onChange: (checked) => update({ disableSandbox: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.disableTLSLabel") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          checked: resolved.disableTLS,
                          onChange: (checked) => update({ disableTLS: checked })
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingRight: 16
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.cpuLabel") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Segmented,
                          {
                            value: resolved.cpu.mode,
                            options: [
                              { label: t("envs:create.batch.real"), value: "real" },
                              { label: t("envs:create.fingerprint.custom"), value: "custom" }
                            ],
                            onChange: (val) => update({
                              cpu: {
                                mode: val,
                                value: val === "custom" ? resolved.cpu.value ?? 4 : void 0
                              }
                            })
                          }
                        )
                      ]
                    }
                  ),
                  resolved.cpu.mode === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "flex-end",
                        paddingRight: 16,
                        marginTop: 8
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Select,
                        {
                          value: resolved.cpu.value,
                          style: { width: 120 },
                          placeholder: t("envs:create.batch.selectCPUCores"),
                          options: [1, 2, 4, 8, 10, 12, 16, 20, 24, 32].map((v) => ({
                            label: `${v}核`,
                            value: v
                          })),
                          onChange: (val) => update({ cpu: { mode: "custom", value: val } })
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingRight: 16
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.ramLabel") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Segmented,
                          {
                            value: resolved.ram.mode,
                            options: [
                              { label: t("envs:create.batch.real"), value: "real" },
                              { label: t("envs:create.fingerprint.custom"), value: "custom" }
                            ],
                            onChange: (val) => update({
                              ram: {
                                mode: val,
                                value: val === "custom" ? resolved.ram.value ?? 8 : void 0
                              }
                            })
                          }
                        )
                      ]
                    }
                  ),
                  resolved.ram.mode === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        display: "flex",
                        justifyContent: "flex-end",
                        paddingRight: 16,
                        marginTop: 8
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Select,
                        {
                          value: resolved.ram.value,
                          style: { width: 120 },
                          placeholder: t("envs:create.batch.selectRAM"),
                          options: [2, 4, 8, 16, 32, 64].map((v) => ({ label: `${v}GB`, value: v })),
                          onChange: (val) => update({ ram: { mode: "custom", value: val } })
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingRight: 16
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("envs:create.batch.startupParams") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          value: resolved.startupParams,
                          placeholder: t("envs:create.batch.startupParamsPlaceholder"),
                          style: { width: "16rem" },
                          onChange: (e) => update({ startupParams: e.target.value })
                        }
                      )
                    ]
                  }
                ) })
              ] })
            ]
          }
        )
      ]
    }
  );
};
const SettingsSidebar = ({
  items,
  activeKey,
  onChange
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", height: "100%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SIDEBAR_STYLES.container, children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      onClick: () => onChange(item.key),
      style: {
        ...SIDEBAR_STYLES.menuItem,
        ...activeKey === item.key ? SIDEBAR_STYLES.menuItemActive : SIDEBAR_STYLES.menuItemDefault
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            ...SIDEBAR_STYLES.menuItemText,
            color: activeKey === item.key ? "var(--White, #FFF)" : "var(--Basic_light-6, #2E3A59)"
          },
          children: item.title
        }
      )
    },
    item.key
  )) }) });
};
const GlobalSettings = () => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  const hasUnsavedChangesRef = reactExports.useRef(false);
  const settingsItems = [
    // { key: 'security', title: t('settings:global.security') },
    // { key: 'endtoend', title: t('settings:global.endtoend') },
    // { key: 'extensionProtection', title: t('settings:global.extensionProtection') },
    // { key: 'dataSync', title: t('settings:global.dataSync') },
    { key: "clearCloudData", title: t("settings:global.clearCloudData") },
    // { key: 'authorizedMethod', title: t('settings:global.authorizedMethod') },
    { key: "deployMethod", title: t("settings:global.deployMethod") },
    { key: "accountSecurity", title: t("settings:global.accountSecurity") },
    { key: "ipCheckList", title: t("settings:global.ipCheckList") },
    // { key: 'accessControl', title: t('settings:global.accessControl') },
    { key: "browserStartPage", title: t("settings:global.browserStartPage") },
    { key: "envTemplate", title: t("settings:global.envTemplate") },
    {
      key: "defaultGroupFilter",
      title: t("settings:global.defaultGroupFilter.title", "Default group display")
    },
    { key: "webTranslation", title: t("settings:global.webTranslation") },
    { key: "urlManagement", title: t("settings:global.urlManagement") },
    { key: "multiOpenMode", title: t("settings:global.multiOpenMode") },
    { key: "loginDeviceHistory", title: t("settings:global.loginDeviceHistory", "登录设备") }
  ];
  const { height: windowHeight } = useWindowSize();
  const envTemplateSaveRef = reactExports.useRef(null);
  const browserStartPageSaveRef = reactExports.useRef(null);
  const [settingsData, setSettingsData] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const [urlManagementHasUnsavedChanges, setUrlManagementHasUnsavedChanges] = reactExports.useState(false);
  const [browserStartPageHasUnsavedChanges, setBrowserStartPageHasUnsavedChanges] = reactExports.useState(false);
  const { setHasUnsavedChanges } = useUnsavedChangesStore();
  reactExports.useEffect(() => {
    hasUnsavedChangesRef.current = urlManagementHasUnsavedChanges || browserStartPageHasUnsavedChanges;
    setHasUnsavedChanges(urlManagementHasUnsavedChanges || browserStartPageHasUnsavedChanges);
  }, [urlManagementHasUnsavedChanges, browserStartPageHasUnsavedChanges, setHasUnsavedChanges]);
  const [activeTabKey, setActiveTabKey] = reactExports.useState(() => {
    try {
      return sessionStorage.getItem("global-settings-active-tab") || "clearCloudData";
    } catch {
      return "clearCloudData";
    }
  });
  const currentUser = useInitialState((state) => state.currentUser);
  const handleTabChange = (key) => {
    const currentHasUnsaved = activeTabKey === "urlManagement" && urlManagementHasUnsavedChanges || activeTabKey === "browserStartPage" && browserStartPageHasUnsavedChanges;
    if (currentHasUnsaved) {
      Modal.confirm({
        title: t("settings:global.unsavedChangesTitle"),
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon$1, {}),
        content: t("settings:global.unsavedChangesDesc"),
        okText: t("common:actions.confirm"),
        cancelText: t("common:actions.cancel"),
        onOk: () => {
          setActiveTabKey(key);
          try {
            sessionStorage.setItem("global-settings-active-tab", key);
          } catch (error) {
            console.error("Failed to save active tab to sessionStorage:", error);
          }
        },
        onCancel: () => {
          console.log("用户取消切换，保持在当前页面");
        }
      });
    } else {
      setActiveTabKey(key);
      try {
        sessionStorage.setItem("global-settings-active-tab", key);
      } catch (error) {
        console.error("Failed to save active tab to sessionStorage:", error);
      }
    }
  };
  const fetchSettings = async () => {
    const cacheKey = `globalSettings_${currentUser?.currentTeamId}`;
    const res = await getGlobalSettings();
    if (res.success) {
      const normalizedSettings = { ...res.data || {} };
      if (!normalizedSettings.defaultGroupFilter) {
        normalizedSettings.defaultGroupFilter = { includeAll: true };
      }
      if (normalizedSettings.browserStartPage === void 0 || normalizedSettings.browserStartPage === null) {
        normalizedSettings.browserStartPage = [];
      }
      setSettingsData(normalizedSettings);
      await window.api.save(cacheKey, normalizedSettings);
    }
    setLoading(false);
  };
  reactExports.useEffect(() => {
    fetchSettings();
  }, []);
  reactExports.useEffect(() => {
    const handleDeployMethodChanged = async () => {
      console.log("🔄 [GlobalSettings] 收到部署方式变更事件，从本地 store 刷新...");
      try {
        const cacheKey = `globalSettings_${currentUser?.currentTeamId}`;
        const localRes = await window.api.get(cacheKey);
        const localData = localRes?.data;
        if (localData) {
          setSettingsData((prev) => ({ ...prev, ...localData }));
        }
      } catch (error) {
        console.error("从本地 store 刷新设置失败:", error);
      }
    };
    window.addEventListener("deploy-method-changed", handleDeployMethodChanged);
    return () => {
      window.removeEventListener("deploy-method-changed", handleDeployMethodChanged);
    };
  }, [currentUser?.currentTeamId]);
  const handleUpdate = async (key, value) => {
    setLoading(true);
    const oldData = settingsData;
    const newData = { ...settingsData, [key]: value };
    setSettingsData(newData);
    if (key === "deployMethod") {
      try {
        const cacheKey = `globalSettings_${currentUser?.currentTeamId}`;
        await window.api.delete(cacheKey);
        await window.api.save(cacheKey, newData);
      } catch (error) {
        console.error("Failed to save deployMethod locally:", error);
        setSettingsData(oldData);
      } finally {
        setLoading(false);
      }
      return;
    }
    try {
      const res = await setGlobalSettings(key, value);
      if (!res.success) {
        throw new Error(t("settings:global.backendSaveFailed"));
      }
      const item = settingsItems.find((item2) => item2.key === key);
      const title = item ? item.title : key;
      showSuccess(t("settings:global.settingsSaved", { title }));
      const cacheKey = `globalSettings_${currentUser?.currentTeamId}`;
      await window.api.delete(cacheKey);
      await window.api.save(cacheKey, newData);
      await window.api.get(cacheKey);
    } catch (e) {
      setSettingsData(oldData);
      showError(t("settings:global.saveFailed", { key }));
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  const contentComponents = {
    security: settingsData.security !== void 0 && settingsData.security !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      SecuritySetting,
      {
        value: settingsData.security,
        onChange: (val) => handleUpdate("security", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    endtoend: settingsData.endtoend !== void 0 && settingsData.endtoend !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EndToEndSetting,
      {
        value: settingsData.endtoend,
        onChange: (val) => handleUpdate("endtoend", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    extensionProtection: settingsData.extensionProtection !== void 0 && settingsData.extensionProtection !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ExtensionProtectionSetting,
      {
        value: settingsData.extensionProtection,
        onChange: (val) => handleUpdate("extensionProtection", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    dataSync: settingsData.dataSync !== void 0 && settingsData.dataSync !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      DataSyncSetting,
      {
        value: settingsData.dataSync,
        onChange: (val) => handleUpdate("dataSync", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    clearCloudData: settingsData.clearCloudData !== void 0 && settingsData.clearCloudData !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ClearCloudDataSetting,
      {
        value: settingsData.clearCloudData,
        onChange: (val) => handleUpdate("clearCloudData", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    authorizedMethod: settingsData.authorizedMethod !== void 0 && settingsData.authorizedMethod !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      AuthorizedMethodSetting,
      {
        value: settingsData.authorizedMethod,
        onChange: (val) => handleUpdate("authorizedMethod", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    deployMethod: settingsData.deployMethod !== void 0 && settingsData.deployMethod !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeployMethodSetting,
      {
        value: settingsData.deployMethod,
        onChange: (val) => handleUpdate("deployMethod", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    accountSecurity: settingsData.accountSecurity !== void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccountSecuritySetting,
      {
        value: settingsData.accountSecurity,
        onChange: (val) => handleUpdate("accountSecurity", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    ipCheckList: settingsData.ipCheckList !== void 0 && settingsData.ipCheckList !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      IpCheckListSetting,
      {
        value: settingsData.ipCheckList,
        onChange: (val) => handleUpdate("ipCheckList", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    accessControl: settingsData.accessControl !== void 0 && settingsData.accessControl !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccessControlSetting,
      {
        value: settingsData.accessControl,
        onChange: (val) => handleUpdate("accessControl", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    browserStartPage: settingsData.browserStartPage !== void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      BrowserStartPageSetting,
      {
        value: settingsData.browserStartPage || [],
        onChange: (val) => handleUpdate("browserStartPage", val),
        onSaveRef: browserStartPageSaveRef,
        onUnsavedChanges: (hasChanges) => setBrowserStartPageHasUnsavedChanges(hasChanges)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    envTemplate: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EnvTemplateSetting,
      {
        value: settingsData.envTemplate,
        onChange: (val) => handleUpdate("envTemplate", val),
        onSaveRef: envTemplateSaveRef
      }
    ),
    defaultGroupFilter: settingsData.defaultGroupFilter !== void 0 && settingsData.defaultGroupFilter !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      DefaultGroupFilterSetting,
      {
        value: settingsData.defaultGroupFilter,
        onChange: (val) => handleUpdate("defaultGroupFilter", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      DefaultGroupFilterSetting,
      {
        value: { includeAll: true },
        onChange: (val) => handleUpdate("defaultGroupFilter", val)
      }
    ),
    webTranslation: settingsData.webTranslation !== void 0 && settingsData.webTranslation !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      WebTranslationSetting,
      {
        value: settingsData.webTranslation,
        onChange: (val) => handleUpdate("webTranslation", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    urlManagement: settingsData.urlManagement !== void 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      UrlManagementSetting,
      {
        value: settingsData.urlManagement,
        onChange: (val) => handleUpdate("urlManagement", val),
        onUnsavedChanges: (hasChanges) => setUrlManagementHasUnsavedChanges(hasChanges)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") }),
    multiOpenMode: settingsData.multiOpenMode !== void 0 && settingsData.multiOpenMode !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      MultiOpenModeSetting,
      {
        value: settingsData.multiOpenMode,
        onChange: (val) => handleUpdate("multiOpenMode", val)
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(MultiOpenModeSetting, { value: true, onChange: (val) => handleUpdate("multiOpenMode", val) }),
    loginDeviceHistory: /* @__PURE__ */ jsxRuntimeExports.jsx(LoginDeviceHistory, {})
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        ...CONTAINER_STYLES.main,
        height: windowHeight - 300
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SettingsSidebar,
          {
            items: settingsItems,
            activeKey: activeTabKey,
            onChange: handleTabChange
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              flex: 1,
              overflow: "hidden",
              height: windowHeight - 300,
              position: "relative",
              display: "flex",
              flexDirection: "column"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "custom-scrollbar",
                  style: { flex: 1, overflowY: "auto", minHeight: 0 },
                  children: contentComponents.hasOwnProperty(activeTabKey) ? contentComponents[activeTabKey] : /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { tip: t("settings:global.loading") })
                },
                activeTabKey
              ),
              activeTabKey === "envTemplate" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "flex-end",
                    padding: "0.75rem 1rem",
                    borderTop: "1px solid rgba(0,0,0,0.06)",
                    background: "var(--Basic_light-0, #FFF)",
                    flexShrink: 0
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => envTemplateSaveRef.current?.(), children: t("settings:global.envTemplateSave") })
                }
              ),
              activeTabKey === "browserStartPage" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "flex-end",
                    padding: "0.75rem 1rem",
                    borderTop: "1px solid rgba(0,0,0,0.06)",
                    background: "var(--Basic_light-0, #FFF)",
                    flexShrink: 0
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => browserStartPageSaveRef.current?.(), children: t("common:actions.save", "保存") })
                }
              )
            ]
          }
        )
      ]
    }
  ) });
};
export {
  GlobalSettings
};
