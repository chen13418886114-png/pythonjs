import { R as React, r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { R as RulerCrossPenOpen } from "./RulerCrossPenOpen-C_lvXNIY.js";
import { t as toArray, c as classNames, I as genStyleHooks, am as merge, ao as resetComponent, ag as unit, ai as textEllipsis, u as useComponentConfig, aV as useSize, S as Icon$1, T as _extends, C as ConfigContext, R as RefIcon$3, by as RefIcon$4, bz as RefIcon$5, b as useTranslation, M as Modal, B as Button, bA as getRechargeStatus, bB as getPaymentStatus, a as useInitialState, y as useAccess, bC as usePricing, av as getBalance, bD as getOrderPreview, bE as createPayment, bF as validateCoupon, bG as getUpgradePreview, bH as updateSubscription, bI as addAdditionalEmployees, bJ as getCurrentSubscription, bK as createRecharge, bL as validateRedeemCode, bM as redeemCode, s as request, bN as requestDeduplicator, A as useLocation, aG as Skeleton, aw as staticMethods, bO as getOrdersList, bP as getBalanceList, bQ as getRechargeList, a3 as useSearchParams, d as useNavigate } from "./index-DIDChr1b.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { W as WalletPayActiveSvg, A as AlipayActiveSvg, c as WxPayActiveSvg, a as WalletSolidIcon, b as AlipayIcon, d as WechatIcon } from "./wxpay-Active-CtbR1R-l.js";
import { Q as QuestionCircleIcon } from "./QuestionCircleIcon-CesI218p.js";
import { Q as QRCode } from "./index-C9rME_Xj.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as TypedInputNumber } from "./index-txMNv08l.js";
import { b as Space } from "./index-WcdP_fil.js";
import { m as matchScreen, c as useBreakpoint, P as Popover, T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { E as EmptyFolderIcon } from "./Emptyfolder-BW2SB0wi.js";
import { P as Progress } from "./progress-D1Q7e0aZ.js";
import { F as ForwardTable } from "./Table-DzL_HjBR.js";
import { S as Select } from "./index-DEVh_icG.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./ReloadOutlined-Dfg0yij7.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./styleChecker-B1JFvjHa.js";
import "./iconUtil-CqK1_UaM.js";
import "./index-BfQmI6p5.js";
import "./index-D8Y4joI4.js";
import "./useForm-CHF_kg3K.js";
import "./Pagination-BqK6OjNI.js";
const DEFAULT_COLUMN_MAP = {
  xxl: 3,
  xl: 3,
  lg: 3,
  md: 3,
  sm: 2,
  xs: 1
};
const DescriptionsContext = /* @__PURE__ */ React.createContext({});
var __rest$2 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const transChildren2Items = (childNodes) => toArray(childNodes).map((node) => Object.assign(Object.assign({}, node === null || node === void 0 ? void 0 : node.props), {
  key: node.key
}));
function useItems(screens, items, children) {
  const mergedItems = reactExports.useMemo(() => (
    // Take `items` first or convert `children` into items
    items || transChildren2Items(children)
  ), [items, children]);
  const responsiveItems = reactExports.useMemo(() => mergedItems.map((_a) => {
    var {
      span
    } = _a, restItem = __rest$2(_a, ["span"]);
    if (span === "filled") {
      return Object.assign(Object.assign({}, restItem), {
        filled: true
      });
    }
    return Object.assign(Object.assign({}, restItem), {
      span: typeof span === "number" ? span : matchScreen(screens, span)
    });
  }), [mergedItems, screens]);
  return responsiveItems;
}
var __rest$1 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
function getCalcRows(rowItems, mergedColumn) {
  let rows = [];
  let tmpRow = [];
  let exceed = false;
  let count = 0;
  rowItems.filter((n) => n).forEach((rowItem) => {
    const {
      filled
    } = rowItem, restItem = __rest$1(rowItem, ["filled"]);
    if (filled) {
      tmpRow.push(restItem);
      rows.push(tmpRow);
      tmpRow = [];
      count = 0;
      return;
    }
    const restSpan = mergedColumn - count;
    count += rowItem.span || 1;
    if (count >= mergedColumn) {
      if (count > mergedColumn) {
        exceed = true;
        tmpRow.push(Object.assign(Object.assign({}, restItem), {
          span: restSpan
        }));
      } else {
        tmpRow.push(restItem);
      }
      rows.push(tmpRow);
      tmpRow = [];
      count = 0;
    } else {
      tmpRow.push(restItem);
    }
  });
  if (tmpRow.length > 0) {
    rows.push(tmpRow);
  }
  rows = rows.map((rows2) => {
    const count2 = rows2.reduce((acc, item) => acc + (item.span || 1), 0);
    if (count2 < mergedColumn) {
      const last = rows2[rows2.length - 1];
      last.span = mergedColumn - (count2 - (last.span || 1));
      return rows2;
    }
    return rows2;
  });
  return [rows, exceed];
}
const useRow = (mergedColumn, items) => {
  const [rows, exceed] = reactExports.useMemo(() => getCalcRows(items, mergedColumn), [items, mergedColumn]);
  return rows;
};
const DescriptionsItem = ({
  children
}) => children;
function notEmpty(val) {
  return val !== void 0 && val !== null;
}
const Cell = (props) => {
  const {
    itemPrefixCls,
    component,
    span,
    className,
    style,
    labelStyle,
    contentStyle,
    bordered,
    label,
    content,
    colon,
    type,
    styles
  } = props;
  const Component = component;
  const descContext = reactExports.useContext(DescriptionsContext);
  const {
    classNames: descriptionsClassNames
  } = descContext;
  if (bordered) {
    return /* @__PURE__ */ reactExports.createElement(Component, {
      className: classNames({
        [`${itemPrefixCls}-item-label`]: type === "label",
        [`${itemPrefixCls}-item-content`]: type === "content",
        [`${descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.label}`]: type === "label",
        [`${descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.content}`]: type === "content"
      }, className),
      style,
      colSpan: span
    }, notEmpty(label) && /* @__PURE__ */ reactExports.createElement("span", {
      style: Object.assign(Object.assign({}, labelStyle), styles === null || styles === void 0 ? void 0 : styles.label)
    }, label), notEmpty(content) && /* @__PURE__ */ reactExports.createElement("span", {
      style: Object.assign(Object.assign({}, labelStyle), styles === null || styles === void 0 ? void 0 : styles.content)
    }, content));
  }
  return /* @__PURE__ */ reactExports.createElement(Component, {
    className: classNames(`${itemPrefixCls}-item`, className),
    style,
    colSpan: span
  }, /* @__PURE__ */ reactExports.createElement("div", {
    className: `${itemPrefixCls}-item-container`
  }, (label || label === 0) && /* @__PURE__ */ reactExports.createElement("span", {
    className: classNames(`${itemPrefixCls}-item-label`, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.label, {
      [`${itemPrefixCls}-item-no-colon`]: !colon
    }),
    style: Object.assign(Object.assign({}, labelStyle), styles === null || styles === void 0 ? void 0 : styles.label)
  }, label), (content || content === 0) && /* @__PURE__ */ reactExports.createElement("span", {
    className: classNames(`${itemPrefixCls}-item-content`, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.content),
    style: Object.assign(Object.assign({}, contentStyle), styles === null || styles === void 0 ? void 0 : styles.content)
  }, content)));
};
function renderCells(items, {
  colon,
  prefixCls,
  bordered
}, {
  component,
  type,
  showLabel,
  showContent,
  labelStyle: rootLabelStyle,
  contentStyle: rootContentStyle,
  styles: rootStyles
}) {
  return items.map(({
    label,
    children,
    prefixCls: itemPrefixCls = prefixCls,
    className,
    style,
    labelStyle,
    contentStyle,
    span = 1,
    key,
    styles
  }, index) => {
    if (typeof component === "string") {
      return /* @__PURE__ */ reactExports.createElement(Cell, {
        key: `${type}-${key || index}`,
        className,
        style,
        styles: {
          label: Object.assign(Object.assign(Object.assign(Object.assign({}, rootLabelStyle), rootStyles === null || rootStyles === void 0 ? void 0 : rootStyles.label), labelStyle), styles === null || styles === void 0 ? void 0 : styles.label),
          content: Object.assign(Object.assign(Object.assign(Object.assign({}, rootContentStyle), rootStyles === null || rootStyles === void 0 ? void 0 : rootStyles.content), contentStyle), styles === null || styles === void 0 ? void 0 : styles.content)
        },
        span,
        colon,
        component,
        itemPrefixCls,
        bordered,
        label: showLabel ? label : null,
        content: showContent ? children : null,
        type
      });
    }
    return [/* @__PURE__ */ reactExports.createElement(Cell, {
      key: `label-${key || index}`,
      className,
      style: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, rootLabelStyle), rootStyles === null || rootStyles === void 0 ? void 0 : rootStyles.label), style), labelStyle), styles === null || styles === void 0 ? void 0 : styles.label),
      span: 1,
      colon,
      component: component[0],
      itemPrefixCls,
      bordered,
      label,
      type: "label"
    }), /* @__PURE__ */ reactExports.createElement(Cell, {
      key: `content-${key || index}`,
      className,
      style: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, rootContentStyle), rootStyles === null || rootStyles === void 0 ? void 0 : rootStyles.content), style), contentStyle), styles === null || styles === void 0 ? void 0 : styles.content),
      span: span * 2 - 1,
      component: component[1],
      itemPrefixCls,
      bordered,
      content: children,
      type: "content"
    })];
  });
}
const Row = (props) => {
  const descContext = reactExports.useContext(DescriptionsContext);
  const {
    prefixCls,
    vertical,
    row,
    index,
    bordered
  } = props;
  if (vertical) {
    return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, null, /* @__PURE__ */ reactExports.createElement("tr", {
      key: `label-${index}`,
      className: `${prefixCls}-row`
    }, renderCells(row, props, Object.assign({
      component: "th",
      type: "label",
      showLabel: true
    }, descContext))), /* @__PURE__ */ reactExports.createElement("tr", {
      key: `content-${index}`,
      className: `${prefixCls}-row`
    }, renderCells(row, props, Object.assign({
      component: "td",
      type: "content",
      showContent: true
    }, descContext))));
  }
  return /* @__PURE__ */ reactExports.createElement("tr", {
    key: index,
    className: `${prefixCls}-row`
  }, renderCells(row, props, Object.assign({
    component: bordered ? ["th", "td"] : "td",
    type: "item",
    showLabel: true,
    showContent: true
  }, descContext)));
};
const genBorderedStyle = (token) => {
  const {
    componentCls,
    labelBg
  } = token;
  return {
    [`&${componentCls}-bordered`]: {
      [`> ${componentCls}-view`]: {
        border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
        "> table": {
          tableLayout: "auto"
        },
        [`${componentCls}-row`]: {
          borderBottom: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
          "&:first-child": {
            "> th:first-child, > td:first-child": {
              borderStartStartRadius: token.borderRadiusLG
            }
          },
          "&:last-child": {
            borderBottom: "none",
            "> th:first-child, > td:first-child": {
              borderEndStartRadius: token.borderRadiusLG
            }
          },
          [`> ${componentCls}-item-label, > ${componentCls}-item-content`]: {
            padding: `${unit(token.padding)} ${unit(token.paddingLG)}`,
            borderInlineEnd: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
            "&:last-child": {
              borderInlineEnd: "none"
            }
          },
          [`> ${componentCls}-item-label`]: {
            color: token.colorTextSecondary,
            backgroundColor: labelBg,
            "&::after": {
              display: "none"
            }
          }
        }
      },
      [`&${componentCls}-middle`]: {
        [`${componentCls}-row`]: {
          [`> ${componentCls}-item-label, > ${componentCls}-item-content`]: {
            padding: `${unit(token.paddingSM)} ${unit(token.paddingLG)}`
          }
        }
      },
      [`&${componentCls}-small`]: {
        [`${componentCls}-row`]: {
          [`> ${componentCls}-item-label, > ${componentCls}-item-content`]: {
            padding: `${unit(token.paddingXS)} ${unit(token.padding)}`
          }
        }
      }
    }
  };
};
const genDescriptionStyles = (token) => {
  const {
    componentCls,
    extraColor,
    itemPaddingBottom,
    itemPaddingEnd,
    colonMarginRight,
    colonMarginLeft,
    titleMarginBottom
  } = token;
  return {
    [componentCls]: Object.assign(Object.assign(Object.assign({}, resetComponent(token)), genBorderedStyle(token)), {
      "&-rtl": {
        direction: "rtl"
      },
      [`${componentCls}-header`]: {
        display: "flex",
        alignItems: "center",
        marginBottom: titleMarginBottom
      },
      [`${componentCls}-title`]: Object.assign(Object.assign({}, textEllipsis), {
        flex: "auto",
        color: token.titleColor,
        fontWeight: token.fontWeightStrong,
        fontSize: token.fontSizeLG,
        lineHeight: token.lineHeightLG
      }),
      [`${componentCls}-extra`]: {
        marginInlineStart: "auto",
        color: extraColor,
        fontSize: token.fontSize
      },
      [`${componentCls}-view`]: {
        width: "100%",
        borderRadius: token.borderRadiusLG,
        table: {
          width: "100%",
          tableLayout: "fixed",
          borderCollapse: "collapse"
        }
      },
      [`${componentCls}-row`]: {
        "> th, > td": {
          paddingBottom: itemPaddingBottom,
          paddingInlineEnd: itemPaddingEnd
        },
        "> th:last-child, > td:last-child": {
          paddingInlineEnd: 0
        },
        "&:last-child": {
          borderBottom: "none",
          "> th, > td": {
            paddingBottom: 0
          }
        }
      },
      [`${componentCls}-item-label`]: {
        color: token.labelColor,
        fontWeight: "normal",
        fontSize: token.fontSize,
        lineHeight: token.lineHeight,
        textAlign: "start",
        "&::after": {
          content: '":"',
          position: "relative",
          top: -0.5,
          // magic for position
          marginInline: `${unit(colonMarginLeft)} ${unit(colonMarginRight)}`
        },
        [`&${componentCls}-item-no-colon::after`]: {
          content: '""'
        }
      },
      [`${componentCls}-item-no-label`]: {
        "&::after": {
          margin: 0,
          content: '""'
        }
      },
      [`${componentCls}-item-content`]: {
        display: "table-cell",
        flex: 1,
        color: token.contentColor,
        fontSize: token.fontSize,
        lineHeight: token.lineHeight,
        wordBreak: "break-word",
        overflowWrap: "break-word"
      },
      [`${componentCls}-item`]: {
        paddingBottom: 0,
        verticalAlign: "top",
        "&-container": {
          display: "flex",
          [`${componentCls}-item-label`]: {
            display: "inline-flex",
            alignItems: "baseline"
          },
          [`${componentCls}-item-content`]: {
            display: "inline-flex",
            alignItems: "baseline",
            minWidth: "1em"
          }
        }
      },
      "&-middle": {
        [`${componentCls}-row`]: {
          "> th, > td": {
            paddingBottom: token.paddingSM
          }
        }
      },
      "&-small": {
        [`${componentCls}-row`]: {
          "> th, > td": {
            paddingBottom: token.paddingXS
          }
        }
      }
    })
  };
};
const prepareComponentToken$1 = (token) => ({
  labelBg: token.colorFillAlter,
  labelColor: token.colorTextTertiary,
  titleColor: token.colorText,
  titleMarginBottom: token.fontSizeSM * token.lineHeightSM,
  itemPaddingBottom: token.padding,
  itemPaddingEnd: token.padding,
  colonMarginRight: token.marginXS,
  colonMarginLeft: token.marginXXS / 2,
  contentColor: token.colorText,
  extraColor: token.colorText
});
const useStyle$1 = genStyleHooks("Descriptions", (token) => {
  const descriptionToken = merge(token, {});
  return genDescriptionStyles(descriptionToken);
}, prepareComponentToken$1);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Descriptions = (props) => {
  const {
    prefixCls: customizePrefixCls,
    title,
    extra,
    column,
    colon = true,
    bordered,
    layout,
    children,
    className,
    rootClassName,
    style,
    size: customizeSize,
    labelStyle,
    contentStyle,
    styles,
    items,
    classNames: descriptionsClassNames
  } = props, restProps = __rest(props, ["prefixCls", "title", "extra", "column", "colon", "bordered", "layout", "children", "className", "rootClassName", "style", "size", "labelStyle", "contentStyle", "styles", "items", "classNames"]);
  const {
    getPrefixCls,
    direction,
    className: contextClassName,
    style: contextStyle,
    classNames: contextClassNames,
    styles: contextStyles
  } = useComponentConfig("descriptions");
  const prefixCls = getPrefixCls("descriptions", customizePrefixCls);
  const screens = useBreakpoint();
  const mergedColumn = reactExports.useMemo(() => {
    var _a;
    if (typeof column === "number") {
      return column;
    }
    return (_a = matchScreen(screens, Object.assign(Object.assign({}, DEFAULT_COLUMN_MAP), column))) !== null && _a !== void 0 ? _a : 3;
  }, [screens, column]);
  const mergedItems = useItems(screens, items, children);
  const mergedSize = useSize(customizeSize);
  const rows = useRow(mergedColumn, mergedItems);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle$1(prefixCls);
  const contextValue = reactExports.useMemo(() => ({
    labelStyle,
    contentStyle,
    styles: {
      content: Object.assign(Object.assign({}, contextStyles.content), styles === null || styles === void 0 ? void 0 : styles.content),
      label: Object.assign(Object.assign({}, contextStyles.label), styles === null || styles === void 0 ? void 0 : styles.label)
    },
    classNames: {
      label: classNames(contextClassNames.label, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.label),
      content: classNames(contextClassNames.content, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.content)
    }
  }), [labelStyle, contentStyle, styles, descriptionsClassNames, contextClassNames, contextStyles]);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement(DescriptionsContext.Provider, {
    value: contextValue
  }, /* @__PURE__ */ reactExports.createElement("div", Object.assign({
    className: classNames(prefixCls, contextClassName, contextClassNames.root, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.root, {
      [`${prefixCls}-${mergedSize}`]: mergedSize && mergedSize !== "default",
      [`${prefixCls}-bordered`]: !!bordered,
      [`${prefixCls}-rtl`]: direction === "rtl"
    }, className, rootClassName, hashId, cssVarCls),
    style: Object.assign(Object.assign(Object.assign(Object.assign({}, contextStyle), contextStyles.root), styles === null || styles === void 0 ? void 0 : styles.root), style)
  }, restProps), (title || extra) && /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-header`, contextClassNames.header, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.header),
    style: Object.assign(Object.assign({}, contextStyles.header), styles === null || styles === void 0 ? void 0 : styles.header)
  }, title && /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-title`, contextClassNames.title, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.title),
    style: Object.assign(Object.assign({}, contextStyles.title), styles === null || styles === void 0 ? void 0 : styles.title)
  }, title), extra && /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-extra`, contextClassNames.extra, descriptionsClassNames === null || descriptionsClassNames === void 0 ? void 0 : descriptionsClassNames.extra),
    style: Object.assign(Object.assign({}, contextStyles.extra), styles === null || styles === void 0 ? void 0 : styles.extra)
  }, extra)), /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-view`
  }, /* @__PURE__ */ reactExports.createElement("table", null, /* @__PURE__ */ reactExports.createElement("tbody", null, rows.map((row, index) => /* @__PURE__ */ reactExports.createElement(Row, {
    key: index,
    index,
    colon,
    prefixCls,
    vertical: layout === "vertical",
    bordered,
    row
  }))))))));
};
Descriptions.Item = DescriptionsItem;
var WarningFilled$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M955.7 856l-416-720c-6.2-10.7-16.9-16-27.7-16s-21.6 5.3-27.7 16l-416 720C56 877.4 71.4 904 96 904h832c24.6 0 40-26.6 27.7-48zM480 416c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v184c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V416zm32 352a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" } }] }, "name": "warning", "theme": "filled" };
var WarningFilled = function WarningFilled2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon$1, _extends({}, props, {
    ref,
    icon: WarningFilled$1
  }));
};
var RefIcon$2 = /* @__PURE__ */ reactExports.forwardRef(WarningFilled);
const NoFound = () => /* @__PURE__ */ reactExports.createElement("svg", {
  width: "252",
  height: "294"
}, /* @__PURE__ */ reactExports.createElement("title", null, "No Found"), /* @__PURE__ */ reactExports.createElement("g", {
  fill: "none",
  fillRule: "evenodd"
}, /* @__PURE__ */ reactExports.createElement("circle", {
  cx: "126.75",
  cy: "128.1",
  r: "126",
  fill: "#E4EBF7"
}), /* @__PURE__ */ reactExports.createElement("circle", {
  cx: "31.55",
  cy: "130.8",
  r: "8.3",
  fill: "#FFF"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m37 134.3 10.5 6m.9 6.2-12.7 10.8",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M39.9 159.4a5.7 5.7 0 1 1-11.3-1.2 5.7 5.7 0 0 1 11.3 1.2m17.7-16.2a5.7 5.7 0 1 1-11.4-1.1 5.7 5.7 0 0 1 11.4 1.1M99 27h29.8a4.6 4.6 0 1 0 0-9.2H99a4.6 4.6 0 1 0 0 9.2m11.4 18.3h29.8a4.6 4.6 0 0 0 0-9.2h-29.8a4.6 4.6 0 1 0 0 9.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M112.8 26.9h15.8a4.6 4.6 0 1 0 0 9.1h-15.8a4.6 4.6 0 0 0 0-9.1m71.7 108.8a10 10 0 1 1-19.8-2 10 10 0 0 1 19.8 2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m179.3 141.8 12.6 7.1m1.1 7.6-15.2 13",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M184.7 170a6.8 6.8 0 1 1-13.6-1.3 6.8 6.8 0 0 1 13.6 1.4m18.6-16.8a6.9 6.9 0 1 1-13.7-1.4 6.9 6.9 0 0 1 13.7 1.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "M152 192.3a2.2 2.2 0 1 1-4.5 0 2.2 2.2 0 0 1 4.4 0zm73.3-76.2a2.2 2.2 0 1 1-4.5 0 2.2 2.2 0 0 1 4.5 0zm-9 35a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.5 0zM177 107.6a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zm18.4-15.4a2.2 2.2 0 1 1-4.5 0 2.2 2.2 0 0 1 4.5 0zm6.8 88.5a2.2 2.2 0 1 1-4.5 0 2.2 2.2 0 0 1 4.5 0z",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m214.4 153.3-2 20.2-10.8 6m-28-4.7-6.3 9.8H156l-4.5 6.5m23.5-66v-15.7m46 7.8-13 8-15.2-8V94.4",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M166.6 66h-4a4.8 4.8 0 0 1-4.7-4.8 4.8 4.8 0 0 1 4.7-4.7h4a4.8 4.8 0 0 1 4.7 4.7 4.8 4.8 0 0 1-4.7 4.7"
}), /* @__PURE__ */ reactExports.createElement("circle", {
  cx: "204.3",
  cy: "30",
  r: "29.5",
  fill: "#1677ff"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M206 38.4c.5.5.7 1.1.7 2s-.2 1.4-.7 1.9a3 3 0 0 1-2 .7c-.8 0-1.5-.3-2-.8s-.8-1.1-.8-1.9.3-1.4.8-2c.5-.4 1.2-.7 2-.7.7 0 1.4.3 2 .8m4.2-19.5c1.5 1.3 2.2 3 2.2 5.2a7.2 7.2 0 0 1-1.5 4.5l-3 2.7a5 5 0 0 0-1.3 1.7 5.2 5.2 0 0 0-.6 2.4v.5h-4v-.5c0-1.4.1-2.5.6-3.5s1.9-2.5 4.2-4.5l.4-.5a4 4 0 0 0 1-2.6c0-1.2-.4-2-1-2.8-.7-.6-1.6-1-2.9-1-1.5 0-2.6.5-3.3 1.5-.4.5-.6 1-.8 1.9a2 2 0 0 1-2 1.6 2 2 0 0 1-2-2.4c.4-1.6 1-2.8 2.1-3.8a8.5 8.5 0 0 1 6.3-2.3c2.3 0 4.2.6 5.6 2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFB594",
  d: "M52 76.1s21.8 5.4 27.3 16c5.6 10.7-6.3 9.2-15.7 5C52.8 92 39 85 52 76"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m90.5 67.5-.5 2.9c-.7.5-4.7-2.7-4.7-2.7l-1.7.8-1.3-5.7s6.8-4.6 9-5c2.4-.5 9.8 1 10.6 2.3 0 0 1.3.4-2.2.6-3.6.3-5 .5-6.8 3.2l-2.4 3.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M128 111.4a36.7 36.7 0 0 0-8.9-15.5c-3.5-3-9.3-2.2-11.3-4.2-1.3-1.2-3.2-1.2-3.2-1.2L87.7 87c-2.3-.4-2.1-.7-6-1.4-1.6-1.9-3-1.1-3-1.1l-7-1.4c-1-1.5-2.5-1-2.5-1l-2.4-.9C65 91.2 59 95 59 95c1.8 1.1 15.7 8.3 15.7 8.3l5.1 37.1s-3.3 5.7 1.4 9.1c0 0 19.9-3.7 34.9-.3 0 0 3-2.6 1-8.8.5-3 1.4-8.3 1.7-11.6.4.7 2 1.9 3.1 3.4 0 0 9.4-7.3 11-14a17 17 0 0 1-2.2-2.4c-.5-.8-.3-2-.7-2.8-.7-1-1.8-1.3-2-1.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M101 290s4.4 2 7.4 1c2.9-1 4.6.7 7.1 1.2 2.6.5 6.9 1.1 11.7-1.3 0-5.5-6.9-4-12-6.7-2.5-1.4-3.7-4.7-3.5-8.8h-9.5s-1.2 10.6-1 14.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M101 289.8s2.5 1.3 6.8.7c3-.5 3.7.5 7.4 1 3.8.6 10.8 0 11.9-.9.4 1.1-.4 2-.4 2s-1.5.7-4.8.9c-2 .1-5.8.3-7.6-.5-1.8-1.4-5.2-1.9-5.7-.2-4 1-7.4-.3-7.4-.3l-.1-2.7z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M108.3 276h3.1s0 6.7 4.6 8.6c-4.7.6-8.6-2.3-7.7-8.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M57.5 272.4s-2 7.4-4.4 12.3c-1.8 3.7-4.3 7.5 5.4 7.5 6.7 0 9-.5 7.4-6.6-1.5-6.1.3-13.2.3-13.2h-8.7z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M51.5 289.8s2 1.2 6.6 1.2c6 0 8.3-1.7 8.3-1.7s.6 1.1-.7 2.2c-1 .8-3.6 1.6-7.4 1.5-4.1 0-5.8-.5-6.7-1.1-.8-.6-.7-1.6-.1-2.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M58.4 274.3s0 1.5-.3 3c-.3 1.4-1 3-1.1 4 0 1.2 4.5 1.7 5.1.1.6-1.5 1.3-6.4 2-7.2.6-.9-5-2.2-5.7.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#7BB2F9",
  d: "m99.7 278.5 13.3.1s1.3-54.5 1.9-64.4c.5-9.9 3.8-43.4 1-63.1l-12.6-.7-22.8.8-1.2 10c0 .5-.7.8-.7 1.4-.1.5.4 1.3.3 2-2.4 14-6.4 33-8.8 46.6 0 .7-1.2 1-1.4 2.7 0 .3.2 1.5 0 1.8-6.8 18.7-10.9 47.8-14.2 61.9h14.6s2.2-8.6 4-17c2.9-12.9 23.2-85 23.2-85l3-.5 1 46.3s-.2 1.2.4 2c.5.8-.6 1.1-.4 2.3l.4 1.8-1 11.8c-.4 4.8 0 39.2 0 39.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M76 221.6c1.2.1 4.1-2 7-5m23.4 8.5s2.7-1 6-3.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M107.3 222.1s2.7-1.1 6-3.9",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M74.7 224.8s2.7-.6 6.5-3.4m4.8-69.8c-.2 3.1.3 8.6-4.3 9.2m22-11s0 14-1.4 15.1a15 15 0 0 1-3 2m.5-16.5s0 13-1.2 24.4m-5 1.1s7.3-1.7 9.5-1.7M74.3 206a212 212 0 0 1-1 4.5s-1.4 1.9-1 3.8c.5 2-1 2-5 15.4A353 353 0 0 0 61 257l-.2 1.2m14.9-60.5a321 321 0 0 1-.9 4.8m7.8-50.4-1.2 10.5s-1.1.1-.5 2.2c.1 1.4-2.7 15.8-5.2 30.5m-19.6 79h13.3",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M116.2 148.2s-17-3-35.9.2c.2 2.5 0 4.2 0 4.2s14.7-2.8 35.7-.3c.3-2.4.2-4 .2-4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M106.3 151.2v-5a.8.8 0 0 0-.8-.8h-7.8a.8.8 0 0 0-.8.8v5a.8.8 0 0 0 .8.8h7.8a.8.8 0 0 0 .8-.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M105.2 150.2v-3a.6.6 0 0 0-.6-.7 94.3 94.3 0 0 0-5.9 0 .7.7 0 0 0-.6.6v3.1a.6.6 0 0 0 .6.7 121.1 121.1 0 0 1 5.8 0c.4 0 .7-.3.7-.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M100.3 275.4h12.3m-11.2-4.9.1 6.5m0-12.5a915.8 915.8 0 0 0 0 4.4m-.5-94 .9 44.7s.7 1.6-.2 2.7c-1 1.1 2.4.7.9 2.2-1.6 1.6.9 1.2 0 3.4-.6 1.5-1 21.1-1.1 35.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M46.9 83.4s-.5 6 7.2 5.6c11.2-.7 9.2-9.4 31.5-21.7-.7-2.7-2.4-4.7-2.4-4.7s-11 3-22.6 8c-6.8 3-13.4 6.4-13.7 12.8m57.6 7.7.9-5.4-8.9-11.4-5 5.3-1.8 7.9a.3.3 0 0 0 .1.3c1 .8 6.5 5 14.4 3.5a.3.3 0 0 0 .3-.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M94 79.4s-4.6-2.9-2.5-6.9c1.6-3 4.5 1.2 4.5 1.2s.5-3.7 3.1-3.7c.6-1 1.6-4.1 1.6-4.1l13.5 3c0 5.3-2.3 19.5-7.8 20-8.9.6-12.5-9.5-12.5-9.5"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#520038",
  d: "M113.9 73.4c2.6-2 3.4-9.7 3.4-9.7s-2.4-.5-6.6-2c-4.7-2.1-12.8-4.8-17.5 1-9.6 3.2-2 19.8-2 19.8l2.7-3s-4-3.3-2-6.3c2-3.5 3.8 1 3.8 1s.7-2.3 3.6-3.3c.4-.7 1-2.6 1.4-3.8a1 1 0 0 1 1.3-.7l11.4 2.6c.5.2.8.7.8 1.2l-.3 3.2z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#552950",
  d: "M105 76c-.1.7-.6 1.1-1 1-.6 0-.9-.6-.8-1.2.1-.6.6-1 1-1 .6 0 .9.7.8 1.3m7.1 1.6c0 .6-.5 1-1 1-.5-.1-.8-.7-.7-1.3 0-.6.5-1 1-1 .5.1.8.7.7 1.3"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "m110.1 74.8-.9 1.7-.3 4.3h-2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#5C2552",
  d: "M110.8 74.5s1.8-.7 2.6.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M92.4 74.3s.5-1.1 1.1-.7c.6.4 1.3 1.4.6 2-.8.5.1 1.6.1 1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#5C2552",
  d: "M103.3 73s1.8 1 4.1.9",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M103.7 81.8s2.2 1.2 4.4 1.2m-3.5 1.3s1 .4 1.6.3m-11.5-3.4s2.3 7.4 10.4 7.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M81.5 89.4s.4 5.6-5 12.8M69 82.7s-.7 9.2-8.2 14.2m68.6 26s-5.3 7.4-9.4 10.7m-.7-26.3s.5 4.4-2.1 32",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F2D7AD",
  d: "M150 151.2h-49.8a1 1 0 0 1-1-1v-31.7c0-.5.4-1 1-1H150c.6 0 1 .5 1 1v31.7a1 1 0 0 1-1 1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F4D19D",
  d: "M150.3 151.2h-19.9v-33.7h20.8v32.8a1 1 0 0 1-1 1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F2D7AD",
  d: "M123.6 127.9H92.9a.5.5 0 0 1-.4-.8l6.4-9.1c.2-.3.5-.5.8-.5h31.1l-7.2 10.4z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CC9B6E",
  d: "M123.7 128.4H99.2v-.5h24.2l7.2-10.2.4.3z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F4D19D",
  d: "M158.3 127.9h-18.7a2 2 0 0 1-1.6-.8l-7.2-9.6h20c.5 0 1 .3 1.2.6l6.7 9a.5.5 0 0 1-.4.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CC9B6E",
  d: "M157.8 128.5h-19.3l-7.9-10.5.4-.3 7.7 10.3h19.1zm-27.2 22.2v-8.2h.4v8.2zm-.1-10.9v-21.4h.4l.1 21.4zm-18.6 1.1-.5-.1 1.5-5.2.5.2zm-3.5.2-2.6-3 2.6-3.4.4.3-2.4 3.1 2.4 2.6zm8.2 0-.4-.4 2.4-2.6-2.4-3 .4-.4 2.7 3.4z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m154.3 131.9-3.1-2v3.5l-1 .1a85 85 0 0 1-4.8.3c-1.9 0-2.7 2.2 2.2 2.6l-2.6-.6s-2.2 1.3.5 2.3c0 0-1.6 1.2.6 2.6-.6 3.5 5.2 4 7 3.6a6.1 6.1 0 0 0 4.6-5.2 8 8 0 0 0-3.4-7.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M153.7 133.6s-6.5.4-8.4.3c-1.8 0-1.9 2.2 2.4 2.3 3.7.2 5.4 0 5.4 0",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M145.2 135.9c-1.9 1.3.5 2.3.5 2.3s3.5 1 6.8.6m-.6 2.9s-6.3.1-6.7-2.1c-.3-1.4.4-1.4.4-1.4m.5 2.7s-1 3.1 5.5 3.5m-.4-14.5v3.5M52.8 89.3a18 18 0 0 0 13.6-7.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#5BA02E",
  d: "M168.6 248.3a6.6 6.6 0 0 1-6.7-6.6v-66.5a6.6 6.6 0 1 1 13.3 0v66.5a6.6 6.6 0 0 1-6.6 6.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#92C110",
  d: "M176.5 247.7a6.6 6.6 0 0 1-6.6-6.7v-33.2a6.6 6.6 0 1 1 13.3 0V241a6.6 6.6 0 0 1-6.7 6.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F2D7AD",
  d: "M186.4 293.6H159a3.2 3.2 0 0 1-3.2-3.2v-46.1a3.2 3.2 0 0 1 3.2-3.2h27.5a3.2 3.2 0 0 1 3.2 3.2v46.1a3.2 3.2 0 0 1-3.2 3.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M89 89.5s7.8 5.4 16.6 2.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
})));
const ServerError = () => /* @__PURE__ */ reactExports.createElement("svg", {
  width: "254",
  height: "294"
}, /* @__PURE__ */ reactExports.createElement("title", null, "Server Error"), /* @__PURE__ */ reactExports.createElement("g", {
  fill: "none",
  fillRule: "evenodd"
}, /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#E4EBF7",
  d: "M0 128.1v-2C0 56.5 56.3.2 125.7.2h2.1C197.2.3 253.5 56.6 253.5 126v2.1c0 69.5-56.3 125.7-125.7 125.7h-2.1A125.7 125.7 0 0 1 0 128.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M40 132.1a8.3 8.3 0 1 1-16.6-1.7 8.3 8.3 0 0 1 16.6 1.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m37.2 135.6 10.5 6m1 6.3-12.8 10.8",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M40.1 160.8a5.7 5.7 0 1 1-11.3-1.1 5.7 5.7 0 0 1 11.3 1.1M58 144.6a5.7 5.7 0 1 1-11.4-1.2 5.7 5.7 0 0 1 11.4 1.2M99.7 27.4h30a4.6 4.6 0 1 0 0-9.2h-30a4.6 4.6 0 0 0 0 9.2M111 46h30a4.6 4.6 0 1 0 0-9.3h-30a4.6 4.6 0 1 0 0 9.3m2.5-18.6h16a4.6 4.6 0 1 0 0 9.3h-16a4.6 4.6 0 0 0 0-9.3m36.7 42.7h-4a4.8 4.8 0 0 1-4.8-4.8 4.8 4.8 0 0 1 4.8-4.8h4a4.8 4.8 0 0 1 4.7 4.8 4.8 4.8 0 0 1-4.7 4.8"
}), /* @__PURE__ */ reactExports.createElement("circle", {
  cx: "201.35",
  cy: "30.2",
  r: "29.7",
  fill: "#FF603B"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "m203.6 19.4-.7 15a1.5 1.5 0 0 1-3 0l-.7-15a2.2 2.2 0 1 1 4.4 0m-.3 19.4c.5.5.8 1.1.8 1.9s-.3 1.4-.8 1.9a3 3 0 0 1-2 .7 2.5 2.5 0 0 1-1.8-.7c-.6-.6-.8-1.2-.8-2 0-.7.2-1.3.8-1.8.5-.5 1.1-.7 1.8-.7.8 0 1.5.2 2 .7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFB594",
  d: "M119.3 133.3c4.4-.6 3.6-1.2 4-4.8.8-5.2-3-17-8.2-25.1-1-10.7-12.6-11.3-12.6-11.3s4.3 5 4.2 16.2c1.4 5.3.8 14.5.8 14.5s5.3 11.4 11.8 10.5"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M101 91.6s1.4-.6 3.2.6c8 1.4 10.3 6.7 11.3 11.4 1.8 1.2 1.8 2.3 1.8 3.5l1.5 3s-7.2 1.7-11 6.7c-1.3-6.4-6.9-25.2-6.9-25.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFB594",
  d: "m94 90.5 1-5.8-9.2-11.9-5.2 5.6-2.6 9.9s8.4 5 16 2.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M83 78.2s-4.6-2.9-2.5-6.9c1.6-3 4.5 1.2 4.5 1.2s.5-3.7 3.2-3.7c.5-1 1.5-4.2 1.5-4.2l13.6 3.2c0 5.2-2.3 19.5-7.9 20-8.9.6-12.5-9.6-12.5-9.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#520038",
  d: "M103 72.2c2.6-2 3.5-9.7 3.5-9.7s-2.5-.5-6.7-2c-4.7-2.2-12.9-4.9-17.6.9-9.5 4.4-2 20-2 20l2.7-3.1s-4-3.3-2.1-6.3c2.2-3.5 4 1 4 1s.6-2.3 3.5-3.3c.4-.7 1-2.7 1.5-3.8A1 1 0 0 1 91 65l11.5 2.7c.5.1.8.6.8 1.2l-.3 3.2z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#552950",
  d: "M101.2 76.5c0 .6-.6 1-1 1-.5-.1-.9-.7-.8-1.3.1-.6.6-1 1.1-1 .5.1.8.7.7 1.3m-7-1.4c0 .6-.5 1-1 1-.5-.1-.8-.7-.7-1.3 0-.6.6-1 1-1 .5.1.9.7.8 1.3"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "m99.2 73.6-.9 1.7-.3 4.3h-2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#5C2552",
  d: "M100 73.3s1.7-.7 2.4.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M81.4 73s.4-1 1-.6c.7.4 1.4 1.4.6 2s.2 1.6.2 1.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#5C2552",
  d: "M92.3 71.7s1.9 1.1 4.2 1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M92.7 80.6s2.3 1.2 4.4 1.2m-3.4 1.4s1 .4 1.5.3M83.7 80s1.8 6.6 9.2 8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M95.5 91.7s-1 2.8-8.2 2c-7.3-.6-10.3-5-10.3-5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M78.1 87.5s6.6 5 16.5 2.5c0 0 9.6 1 11.5 5.3 5.4 11.8.6 36.8 0 40 3.5 4-.4 8.4-.4 8.4-15.7-3.5-35.8-.6-35.8-.6-4.9-3.5-1.3-9-1.3-9l-6.2-23.8c-2.5-15.2.8-19.8 3.5-20.7 3-1 8-1.3 8-1.3.6 0 1.1 0 1.4-.2 2.4-1.3 2.8-.6 2.8-.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M65.8 89.8s-6.8.5-7.6 8.2c-.4 8.8 3 11 3 11s6.1 22 16.9 22.9c8.4-2.2 4.7-6.7 4.6-11.4-.2-11.3-7-17-7-17s-4.3-13.7-9.9-13.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M71.7 124.2s.9 11.3 9.8 6.5c4.8-2.5 7.6-13.8 9.8-22.6A201 201 0 0 0 94 96l-5-1.7s-2.4 5.6-7.7 12.3c-4.4 5.5-9.2 11.1-9.5 17.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M108.5 105.2s1.7 2.7-2.4 30.5c2.4 2.2 1 6-.2 7.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M123.3 131.5s-.5 2.8-11.8 2c-15.2-1-25.3-3.2-25.3-3.2l.9-5.8s.7.2 9.7-.1c11.9-.4 18.7-6 25-1 4 3.2 1.5 8.1 1.5 8.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M70.2 91s-5.6-4.8-11 2.7c-3.3 7.2.5 15.2 2.6 19.5-.3 3.8 2.4 4.3 2.4 4.3s0 1 1.5 2.7c4-7 6.7-9.1 13.7-12.5-.3-.7-1.9-3.3-1.8-3.8.2-1.7-1.3-2.6-1.3-2.6s-.3-.2-1.2-2.8c-.8-2.3-2-5.1-4.9-7.5"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M90.2 288s4.9 2.3 8.3 1.2c3.2-1 5.2.7 8 1.3a20 20 0 0 0 13.3-1.4c-.2-6.2-7.8-4.5-13.6-7.6-2.9-1.6-4.2-5.3-4-10H91.5s-1.5 12-1.3 16.5"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M90.2 287.8s2.8 1.5 7.6.8c3.5-.5 3.3.6 7.5 1.3 4.2.6 13-.2 14.3-1.2.5 1.3-.4 2.4-.4 2.4s-1.7.6-5.4.9c-2.3.1-8.1.3-10.2-.6-2-1.6-4.9-1.5-6-.3-4.5 1.1-7.2-.3-7.2-.3l-.2-3z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M98.4 272.3h3.5s0 7.5 5.2 9.6c-5.3.7-9.7-2.6-8.7-9.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M44.4 272s-2.2 7.8-4.7 13c-1.9 3.8-4.4 7.8 5.8 7.8 7 0 9.3-.5 7.7-7-1.6-6.3.3-13.8.3-13.8h-9z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M38 290.3s2.3 1.2 7 1.2c6.4 0 8.7-1.7 8.7-1.7s.6 1.1-.7 2.2c-1 1-3.8 1.7-7.7 1.7-4.4 0-6.1-.6-7-1.3-1-.5-.8-1.6-.2-2.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M45.3 274s0 1.6-.3 3.1-1.1 3.3-1.2 4.4c0 1.2 4.8 1.6 5.4 0 .7-1.6 1.4-6.8 2-7.6.7-.9-5.1-2.2-5.9.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#7BB2F9",
  d: "M89.5 277.6h13.9s1.3-56.6 1.9-66.8c.6-10.3 4-45.1 1-65.6l-13-.7-23.7.8-1.3 10.4c0 .5-.7.9-.8 1.4 0 .6.5 1.4.4 2L59.6 206c-.1.7-1.3 1-1.5 2.8 0 .3.2 1.6.1 1.8-7.1 19.5-12.2 52.6-15.6 67.2h15.1L62 259c3-13.3 24-88.3 24-88.3l3.2-1-.2 48.6s-.2 1.3.4 2.1c.5.8-.6 1.2-.4 2.4l.4 1.8-1 12.4c-.4 4.9 1.2 40.7 1.2 40.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M64.6 218.9c1.2 0 4.2-2.1 7.2-5.1m24.2 8.7s3-1.1 6.4-4",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M97 219.4s2.9-1.2 6.3-4",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M63.2 222.1s2.7-.6 6.7-3.5m5-72.4c-.3 3.2.3 8.8-4.5 9.4m22.8-11.3s.1 14.6-1.4 15.7c-2.3 1.7-3 2-3 2m.4-17s.3 13-1 25m-4.7.7s6.8-1 9.1-1M46 270l-.9 4.6m1.8-11.3-.8 4.1m16.6-64.9c-.3 1.6 0 2-.4 3.4 0 0-2.8 2-2.3 4s-.3 3.4-4.5 17.2c-1.8 5.8-4.3 19-6.2 28.3l-1.1 5.8m16-67-1 4.9m8.1-52.3-1.2 10.9s-1.2.1-.5 2.3c0 1.4-2.8 16.4-5.4 31.6m-20 82.1h13.9",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M106.2 142.1c-3-.5-18.8-2.7-36.2.2a.6.6 0 0 0-.6.7v3a.6.6 0 0 0 .8.6c3.3-.5 17-2.4 35.6-.3.4 0 .7-.2.7-.5.2-1.4.2-2.5.2-3a.6.6 0 0 0-.5-.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M96.4 145.3v-5.1a.8.8 0 0 0-.8-.9 114.1 114.1 0 0 0-8.1 0 .8.8 0 0 0-.9.8v5.1c0 .5.4.9.9.9h8a.8.8 0 0 0 .9-.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M95.2 144.3v-3.2a.7.7 0 0 0-.6-.7h-6.1a.7.7 0 0 0-.6.7v3.2c0 .4.3.7.6.7h6c.4 0 .7-.3.7-.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M90.1 273.5h12.8m-11.7-3.7v6.3m-.3-12.6v4.5m-.5-97.6 1 46.4s.7 1.6-.3 2.8c-.9 1.1 2.6.7 1 2.3-1.7 1.6.9 1.2 0 3.5-.6 1.6-1 22-1.2 36.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M73.7 98.7 76 103s2 .8 1.8 2.7l.8 2.2m-14.3 8.7c.2-1 2.2-7.1 12.6-10.5m.7-16s7.7 6 16.5 2.7",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M92 87s5.5-.9 7.5-4.6c1.3-.3.8 2.2-.3 3.7l-1 1.5s.2.3.2.9c0 .6-.2.6-.3 1v1l-.4 1c-.1.2 0 .6-.2.9-.2.4-1.6 1.8-2.6 2.8-3.8 3.6-5 1.7-6-.4-1-1.8-.7-5.1-.9-6.9-.3-2.9-2.6-3-2-4.4.4-.7 3 .7 3.4 1.8.7 2 2.9 1.8 2.6 1.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M99.8 82.4c-.5.1-.3.3-1 1.3-.6 1-4.8 2.9-6.4 3.2-2.5.5-2.2-1.6-4.2-2.9-1.7-1-3.6-.6-1.4 1.4 1 1 1 1.1 1.4 3.2.3 1.5-.7 3.7.7 5.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E59788",
  d: "M79.5 108.7c-2 2.9-4.2 6.1-5.5 8.7",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M87.7 124.8s-2-2-5.1-2.8c-3-.7-3.6-.1-5.5.1-2 .3-4-.9-3.7.7.3 1.7 5 1 5.2 2.1.2 1.1-6.3 2.8-8.3 2.2-.8.8.5 1.9 2 2.2.3 1.5 2.3 1.5 2.3 1.5s.7 1 2.6 1.1c2.5 1.3 9-.7 11-1.5 2-.9-.5-5.6-.5-5.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E59788",
  d: "M73.4 122.8s.7 1.2 3.2 1.4c2.3.3 2.6.6 2.6.6s-2.6 3-9.1 2.3m2.3 2.2s3.8 0 5-.7m-2.4 2.2s2 0 3.3-.6m-1 1.7s1.7 0 2.8-.5m-6.8-9s-.6-1.1 1.3-.5c1.7.5 2.8 0 5.1.1 1.4.1 3-.2 4 .2 1.6.8 3.6 2.2 3.6 2.2s10.6 1.2 19-1.1M79 108s-8.4 2.8-13.2 12.1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M109.3 112.5s3.4-3.6 7.6-4.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E59788",
  d: "M107.4 123s9.7-2.7 11.4-.9",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#BFCDDD",
  d: "m194.6 83.7 4-4M187.2 91l3.7-3.6m.9-3-4.5-4.7m11.2 11.5-4.2-4.3m-65 76.3 3.7-3.7M122.3 170l3.5-3.5m.8-2.9-4.3-4.2M133 170l-4-4",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A3B4C6",
  d: "M190.2 211.8h-1.6a4 4 0 0 1-4-4v-32.1a4 4 0 0 1 4-4h1.6a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A3B4C6",
  d: "M237.8 213a4.8 4.8 0 0 1-4.8 4.8h-86.6a4.8 4.8 0 0 1 0-9.6H233a4.8 4.8 0 0 1 4.8 4.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A3B4C6",
  d: "M154.1 190.1h70.5v-84.6h-70.5z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#BFCDDD",
  d: "M225 190.1h-71.2a3.2 3.2 0 0 1-3.2-3.2v-19a3.2 3.2 0 0 1 3.2-3.2h71.1a3.2 3.2 0 0 1 3.2 3.2v19a3.2 3.2 0 0 1-3.2 3.2m0-59.3h-71.1a3.2 3.2 0 0 1-3.2-3.2v-19a3.2 3.2 0 0 1 3.2-3.2h71.1a3.2 3.2 0 0 1 3.2 3.3v19a3.2 3.2 0 0 1-3.2 3.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M159.6 120.5a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.4 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.4 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m48.1 0h-22.4a.8.8 0 0 1-.8-.8v-3.2c0-.4.3-.8.8-.8h22.4c.5 0 .8.4.8.8v3.2c0 .5-.3.8-.8.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#BFCDDD",
  d: "M225 160.5h-71.2a3.2 3.2 0 0 1-3.2-3.2v-19a3.2 3.2 0 0 1 3.2-3.2h71.1a3.2 3.2 0 0 1 3.2 3.2v19a3.2 3.2 0 0 1-3.2 3.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#7C90A5",
  d: "M173.5 130.8h49.3m-57.8 0h6m-15 0h6.7m11.1 29.8h49.3m-57.7 0h6m-15.8 0h6.7",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M159.6 151a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.4 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.4 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m48.1 0h-22.4a.8.8 0 0 1-.8-.8V147c0-.4.3-.8.8-.8h22.4c.5 0 .8.4.8.8v3.2c0 .5-.3.8-.8.8m-63 29a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.5 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m7.4 0a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8m48.1 0h-22.4a.8.8 0 0 1-.8-.8V176c0-.5.3-.8.8-.8h22.4c.5 0 .8.3.8.8v3.2c0 .4-.3.8-.8.8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#BFCDDD",
  d: "M203 221.1h-27.3a2.4 2.4 0 0 1-2.4-2.4v-11.4a2.4 2.4 0 0 1 2.4-2.5H203a2.4 2.4 0 0 1 2.4 2.5v11.4a2.4 2.4 0 0 1-2.4 2.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#A3B4C6",
  d: "M177.3 207.2v11.5m23.8-11.5v11.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#5BA02E",
  d: "M162.9 267.9a9.4 9.4 0 0 1-9.4-9.4v-14.8a9.4 9.4 0 0 1 18.8 0v14.8a9.4 9.4 0 0 1-9.4 9.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#92C110",
  d: "M171.2 267.8a9.4 9.4 0 0 1-9.4-9.4V255a9.4 9.4 0 0 1 18.8 0v3.4a9.4 9.4 0 0 1-9.4 9.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F2D7AD",
  d: "M181.3 293.7h-27.7a3.2 3.2 0 0 1-3.2-3.2v-20.7a3.2 3.2 0 0 1 3.2-3.2h27.7a3.2 3.2 0 0 1 3.2 3.2v20.7a3.2 3.2 0 0 1-3.2 3.2"
})));
const genBaseStyle = (token) => {
  const {
    componentCls,
    lineHeightHeading3,
    iconCls,
    padding,
    paddingXL,
    paddingXS,
    paddingLG,
    marginXS,
    lineHeight
  } = token;
  return {
    // Result
    [componentCls]: {
      padding: `${unit(token.calc(paddingLG).mul(2).equal())} ${unit(paddingXL)}`,
      // RTL
      "&-rtl": {
        direction: "rtl"
      }
    },
    // Exception Status image
    [`${componentCls} ${componentCls}-image`]: {
      width: token.imageWidth,
      height: token.imageHeight,
      margin: "auto"
    },
    [`${componentCls} ${componentCls}-icon`]: {
      marginBottom: paddingLG,
      textAlign: "center",
      [`& > ${iconCls}`]: {
        fontSize: token.iconFontSize
      }
    },
    [`${componentCls} ${componentCls}-title`]: {
      color: token.colorTextHeading,
      fontSize: token.titleFontSize,
      lineHeight: lineHeightHeading3,
      marginBlock: marginXS,
      textAlign: "center"
    },
    [`${componentCls} ${componentCls}-subtitle`]: {
      color: token.colorTextDescription,
      fontSize: token.subtitleFontSize,
      lineHeight,
      textAlign: "center"
    },
    [`${componentCls} ${componentCls}-content`]: {
      marginTop: paddingLG,
      padding: `${unit(paddingLG)} ${unit(token.calc(padding).mul(2.5).equal())}`,
      backgroundColor: token.colorFillAlter
    },
    [`${componentCls} ${componentCls}-extra`]: {
      margin: token.extraMargin,
      textAlign: "center",
      "& > *": {
        marginInlineEnd: paddingXS,
        "&:last-child": {
          marginInlineEnd: 0
        }
      }
    }
  };
};
const genStatusIconStyle = (token) => {
  const {
    componentCls,
    iconCls
  } = token;
  return {
    [`${componentCls}-success ${componentCls}-icon > ${iconCls}`]: {
      color: token.resultSuccessIconColor
    },
    [`${componentCls}-error ${componentCls}-icon > ${iconCls}`]: {
      color: token.resultErrorIconColor
    },
    [`${componentCls}-info ${componentCls}-icon > ${iconCls}`]: {
      color: token.resultInfoIconColor
    },
    [`${componentCls}-warning ${componentCls}-icon > ${iconCls}`]: {
      color: token.resultWarningIconColor
    }
  };
};
const genResultStyle = (token) => [genBaseStyle(token), genStatusIconStyle(token)];
const getStyle = (token) => genResultStyle(token);
const prepareComponentToken = (token) => ({
  titleFontSize: token.fontSizeHeading3,
  subtitleFontSize: token.fontSize,
  iconFontSize: token.fontSizeHeading3 * 3,
  extraMargin: `${token.paddingLG}px 0 0 0`
});
const useStyle = genStyleHooks("Result", (token) => {
  const resultInfoIconColor = token.colorInfo;
  const resultErrorIconColor = token.colorError;
  const resultSuccessIconColor = token.colorSuccess;
  const resultWarningIconColor = token.colorWarning;
  const resultToken = merge(token, {
    resultInfoIconColor,
    resultErrorIconColor,
    resultSuccessIconColor,
    resultWarningIconColor,
    imageWidth: 250,
    imageHeight: 295
  });
  return [getStyle(resultToken)];
}, prepareComponentToken);
const Unauthorized = () => /* @__PURE__ */ reactExports.createElement("svg", {
  width: "251",
  height: "294"
}, /* @__PURE__ */ reactExports.createElement("title", null, "Unauthorized"), /* @__PURE__ */ reactExports.createElement("g", {
  fill: "none",
  fillRule: "evenodd"
}, /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#E4EBF7",
  d: "M0 129v-2C0 58.3 55.6 2.7 124.2 2.7h2c68.6 0 124.2 55.6 124.2 124.1v2.1c0 68.6-55.6 124.2-124.1 124.2h-2.1A124.2 124.2 0 0 1 0 129"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M41.4 133a8.2 8.2 0 1 1-16.4-1.7 8.2 8.2 0 0 1 16.4 1.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m38.7 136.4 10.4 5.9m.9 6.2-12.6 10.7",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M41.5 161.3a5.6 5.6 0 1 1-11.2-1.2 5.6 5.6 0 0 1 11.2 1.2m17.7-16a5.7 5.7 0 1 1-11.3-1.2 5.7 5.7 0 0 1 11.3 1.2m41.2-115.8H130a4.6 4.6 0 1 0 0-9.1h-29.6a4.6 4.6 0 0 0 0 9.1m11.3 18.3h29.7a4.6 4.6 0 1 0 0-9.2h-29.7a4.6 4.6 0 1 0 0 9.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M114 29.5h15.8a4.6 4.6 0 1 0 0 9.1H114a4.6 4.6 0 0 0 0-9.1m71.3 108.2a10 10 0 1 1-19.8-2 10 10 0 0 1 19.8 2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m180.2 143.8 12.5 7.1m1.1 7.5-15.1 13",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M185.6 172a6.8 6.8 0 1 1-13.6-1.4 6.8 6.8 0 0 1 13.5 1.3m18.6-16.6a6.8 6.8 0 1 1-13.6-1.4 6.8 6.8 0 0 1 13.6 1.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "M153 194a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zm73-75.8a2.2 2.2 0 1 1-4.5 0 2.2 2.2 0 0 1 4.4 0zm-9 34.9a2.2 2.2 0 1 1-4.3 0 2.2 2.2 0 0 1 4.4 0zm-39.2-43.3a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zm18.3-15.3a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0zm6.7 88a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0z",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#FFF",
  d: "m215.1 155.3-1.9 20-10.8 6m-27.8-4.7-6.3 9.8H157l-4.5 6.4m23.4-65.5v-15.7m45.6 7.8-12.8 7.9-15.2-7.9V96.7",
  strokeWidth: "2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A26EF4",
  d: "M180.7 29.3a29.3 29.3 0 1 1 58.6 0 29.3 29.3 0 0 1-58.6 0"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "m221.4 41.7-21.5-.1a1.7 1.7 0 0 1-1.7-1.8V27.6a1.7 1.7 0 0 1 1.8-1.7h21.5c1 0 1.8.9 1.8 1.8l-.1 12.3a1.7 1.7 0 0 1-1.7 1.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M215.1 29.2c0 2.6-2 4.6-4.5 4.6a4.6 4.6 0 0 1-4.5-4.7v-6.9c0-2.6 2-4.6 4.6-4.6 2.5 0 4.5 2 4.4 4.7v6.9zm-4.5-14a6.9 6.9 0 0 0-7 6.8v7.3a6.9 6.9 0 0 0 13.8.1V22a6.9 6.9 0 0 0-6.8-6.9zm-43 53.2h-4a4.7 4.7 0 0 1-4.7-4.8 4.7 4.7 0 0 1 4.7-4.7h4a4.7 4.7 0 0 1 4.7 4.8 4.7 4.7 0 0 1-4.7 4.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#5BA02E",
  d: "M168.2 248.8a6.6 6.6 0 0 1-6.6-6.6v-66a6.6 6.6 0 0 1 13.2 0v66a6.6 6.6 0 0 1-6.6 6.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#92C110",
  d: "M176.1 248.2a6.6 6.6 0 0 1-6.6-6.6v-33a6.6 6.6 0 1 1 13.3 0v33a6.6 6.6 0 0 1-6.7 6.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#F2D7AD",
  d: "M186 293.9h-27.4a3.2 3.2 0 0 1-3.2-3.2v-45.9a3.2 3.2 0 0 1 3.2-3.1H186a3.2 3.2 0 0 1 3.2 3.1v46a3.2 3.2 0 0 1-3.2 3"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M82 147.7s6.3-1 17.5-1.3c11.8-.4 17.6 1 17.6 1s3.7-3.8 1-8.3c1.3-12.1 6-32.9.3-48.3-1.1-1.4-3.7-1.5-7.5-.6-1.4.3-7.2-.2-8-.1l-15.3-.4-8-.5c-1.6-.1-4.3-1.7-5.5-.3-.4.4-2.4 5.6-2 16l8.7 35.7s-3.2 3.6 1.2 7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m75.8 73.3-1-6.4 12-6.5s7.4-.1 8 1.2c.8 1.3-5.5 1-5.5 1s-1.9 1.4-2.6 2.5c-1.7 2.4-1 6.5-8.4 6-1.7.3-2.5 2.2-2.5 2.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFB594",
  d: "M52.4 77.7S66.7 87 77.4 92c1 .5-2 16.2-11.9 11.8-7.4-3.3-20.1-8.4-21.5-14.5-.7-3.2 2.6-7.6 8.4-11.7M142 80s-6.7 3-13.9 6.9c-3.9 2.1-10.1 4.7-12.3 8-6.2 9.3 3.5 11.2 13 7.5 6.6-2.7 29-12.1 13.2-22.4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m76.2 66.4 3 3.8S76.4 73 73 76c-7 6.2-12.8 14.3-16 16.4-4 2.7-9.7 3.3-12.2 0-3.5-5.1.5-14.7 31.5-26"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M64.7 85.1s-2.4 8.4-9 14.5c.7.5 18.6 10.5 22.2 10 5.2-.6 6.4-19 1.2-20.5-.8-.2-6-1.3-8.9-2.2-.9-.2-1.6-1.7-3.5-1l-2-.8zm63.7.7s5.3 2 7.3 13.8c-.6.2-17.6 12.3-21.8 7.8-6.6-7-.8-17.4 4.2-18.6 4.7-1.2 5-1.4 10.3-3"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M78.2 94.7s.9 7.4-5 13",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M87.4 94.7s3.1 2.6 10.3 2.6c7.1 0 9-3.5 9-3.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".9"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m117.2 68.6-6.8-6.1s-5.4-4.4-9.2-1c-3.9 3.5 4.4 2.2 5.6 4.2 1.2 2.1.9 1.2-2 .5-5.7-1.4-2.1.9 3 5.3 2 1.9 7 1 7 1l2.4-3.9z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFB594",
  d: "m105.3 91.3-.3-11H89l-.5 10.5c0 .4.2.8.6 1 2 1.3 9.3 5 15.8.4.2-.2.4-.5.4-.9"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#5C2552",
  d: "M107.6 74.2c.8-1.1 1-9 1-11.9a1 1 0 0 0-1-1l-4.6-.4c-7.7-1-17 .6-18.3 6.3-5.4 5.9-.4 13.3-.4 13.3s2 3.5 4.3 6.8c.8 1 .4-3.8 3-6a47.9 47.9 0 0 1 16-7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "M88.4 83.2s2.7 6.2 11.6 6.5c7.8.3 9-7 7.5-17.5l-1-5.5c-6-2.9-15.4.6-15.4.6s-.6 2-.2 5.5c-2.3 2-1.8 5.6-1.8 5.6s-1-2-2-2.3c-.9-.3-2 0-2.3 2-1 4.6 3.6 5.1 3.6 5.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "m100.8 77.1 1.7-1-1-4.3.7-1.4",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#552950",
  d: "M105.5 74c0 .8-.4 1.4-1 1.4-.4 0-.8-.7-.8-1.4s.5-1.2 1-1.2.9.6.8 1.3m-8 .2c0 .8-.4 1.3-.9 1.3s-.9-.6-.9-1.3c0-.7.5-1.3 1-1.3s1 .6.9 1.3"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M91.1 86.8s5.3 5 12.7 2.3",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#DB836E",
  d: "M99.8 81.9s-3.6.2-1.5-2.8c1.6-1.5 5-.4 5-.4s1 3.9-3.5 3.2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#5C2552",
  d: "M102.9 70.6s2.5.8 3.4.7m-12.4.7s2.5-1.2 4.8-1.1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.5"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M86.3 77.4s1 .9 1.5 2c-.4.6-1 1.2-.3 1.9m11.8 2.4s2 .2 2.5-.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "m87.8 115.8 15.7-3m-3.3 3 10-2m-43.7-27s-1.6 8.8-6.7 14M128.3 88s3 4 4 11.7",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M64 84.8s-6 10-13.5 10",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFC6A0",
  d: "m112.4 66-.2 5.2 12 9.2c4.5 3.6 8.9 7.5 11 8.7 4.8 2.8 8.9 3.3 11 1.8 4.1-2.9 4.4-9.9-8.1-15.3-4.3-1.8-16.1-6.3-25.7-9.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#DB836E",
  d: "M130.5 85.5s4.6 5.7 11.7 6.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: ".8"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#E4EBF7",
  d: "M121.7 105.7s-.4 8.6-1.3 13.6",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M115.8 161.5s-3.6-1.5-2.7-7.1",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M101.5 290.2s4.3 2.1 7.4 1c2.9-.9 4.6.7 7.2 1.3 2.5.5 6.9 1 11.7-1.3 0-5.6-7-4-12-6.8-2.6-1.4-3.8-4.7-3.6-8.8h-9.5s-1.4 10.6-1.2 14.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M101.5 290s2.4 1.4 6.8.7c3-.4 3.7.5 7.5 1 3.7.6 10.8 0 11.9-.8.4 1-.4 2-.4 2s-1.5.7-4.8.9c-2 .1-5.8.3-7.7-.5-1.8-1.4-5.2-2-5.7-.3-4 1-7.4-.3-7.4-.3l-.2-2.6z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M108.8 276.2h3.1s0 6.7 4.6 8.6c-4.7.6-8.6-2.3-7.7-8.6"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#CBD1D1",
  d: "M57.6 272.5s-2 7.5-4.5 12.4c-1.8 3.7-4.2 7.6 5.5 7.6 6.7 0 9-.5 7.5-6.7-1.5-6.1.3-13.3.3-13.3h-8.8z"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#2B0849",
  d: "M51.5 290s2.2 1.2 6.7 1.2c6.1 0 8.3-1.6 8.3-1.6s.6 1-.6 2.1c-1 .9-3.6 1.6-7.4 1.6-4.2 0-6-.6-6.8-1.2-.9-.5-.7-1.6-.2-2"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#A4AABA",
  d: "M58.5 274.4s0 1.6-.3 3-1 3.1-1.1 4.2c0 1.1 4.5 1.5 5.2 0 .6-1.6 1.3-6.5 1.9-7.3.6-.8-5-2.1-5.7.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#7BB2F9",
  d: "m100.9 277 13.3.1s1.3-54.2 1.8-64c.6-9.9 3.8-43.2 1-62.8l-12.4-.7-22.8.8-1.2 10c0 .4-.6.8-.7 1.3 0 .6.4 1.3.3 2-2.3 14-6.3 32.9-8.7 46.4-.1.6-1.2 1-1.4 2.6 0 .3.2 1.6 0 1.8-6.8 18.7-10.8 47.6-14.1 61.6h14.5s2.2-8.6 4-17a3984 3984 0 0 1 23-84.5l3-.5 1 46.1s-.2 1.2.4 2c.5.8-.6 1.1-.4 2.3l.4 1.7-1 11.9c-.4 4.6 0 39 0 39"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M77.4 220.4c1.2.1 4-2 7-4.9m23.1 8.4s2.8-1 6.1-3.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M108.5 221s2.7-1.2 6-4",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M76.1 223.6s2.6-.6 6.5-3.4m4.7-69.4c-.2 3.1.3 8.5-4.3 9m21.8-10.7s.1 14-1.3 15c-2.2 1.6-3 1.9-3 1.9m.5-16.4s0 12.8-1.2 24.3m-4.9 1s7.2-1.6 9.4-1.6m-28.6 31.5-1 4.5s-1.5 1.8-1 3.7c.4 2-1 2-5 15.3-1.7 5.6-4.4 18.5-6.3 27.5l-4 18.4M77 196.7a313.3 313.3 0 0 1-.8 4.8m7.7-50-1.2 10.3s-1 .2-.5 2.3c.1 1.3-2.6 15.6-5.1 30.2M57.6 273h13.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M117.4 147.4s-17-3-35.7.2v4.2s14.6-2.9 35.5-.4l.2-4"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#FFF",
  d: "M107.5 150.4v-5a.8.8 0 0 0-.8-.7H99a.8.8 0 0 0-.7.8v4.8c0 .5.3.9.8.8a140.8 140.8 0 0 1 7.7 0 .8.8 0 0 0 .8-.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  fill: "#192064",
  d: "M106.4 149.4v-3a.6.6 0 0 0-.6-.7 94.1 94.1 0 0 0-5.8 0 .6.6 0 0 0-.7.7v3c0 .4.3.7.7.7h5.7c.4 0 .7-.3.7-.7"
}), /* @__PURE__ */ reactExports.createElement("path", {
  stroke: "#648BD8",
  d: "M101.5 274h12.3m-11.1-5v6.5m0-12.4v4.3m-.5-93.4.9 44.4s.7 1.6-.2 2.7c-1 1.1 2.4.7.9 2.2-1.6 1.6.9 1.1 0 3.4-.6 1.5-1 21-1.1 35",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: "1.1"
})));
const IconMap = {
  success: RefIcon$5,
  error: RefIcon$4,
  info: RefIcon$3,
  warning: RefIcon$2
};
const ExceptionMap = {
  "404": NoFound,
  "500": ServerError,
  "403": Unauthorized
};
const ExceptionStatus = Object.keys(ExceptionMap);
const Icon = ({
  prefixCls,
  icon,
  status
}) => {
  const className = classNames(`${prefixCls}-icon`);
  if (ExceptionStatus.includes(`${status}`)) {
    const SVGComponent = ExceptionMap[status];
    return /* @__PURE__ */ reactExports.createElement("div", {
      className: `${className} ${prefixCls}-image`
    }, /* @__PURE__ */ reactExports.createElement(SVGComponent, null));
  }
  const iconNode = /* @__PURE__ */ reactExports.createElement(IconMap[status]);
  if (icon === null || icon === false) {
    return null;
  }
  return /* @__PURE__ */ reactExports.createElement("div", {
    className
  }, icon || iconNode);
};
const Extra = ({
  prefixCls,
  extra
}) => {
  if (!extra) {
    return null;
  }
  return /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-extra`
  }, extra);
};
const Result = ({
  prefixCls: customizePrefixCls,
  className: customizeClassName,
  rootClassName,
  subTitle,
  title,
  style,
  children,
  status = "info",
  icon,
  extra
}) => {
  const {
    getPrefixCls,
    direction,
    result
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("result", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  const className = classNames(prefixCls, `${prefixCls}-${status}`, customizeClassName, result === null || result === void 0 ? void 0 : result.className, rootClassName, {
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, hashId, cssVarCls);
  const mergedStyle = Object.assign(Object.assign({}, result === null || result === void 0 ? void 0 : result.style), style);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement("div", {
    className,
    style: mergedStyle
  }, /* @__PURE__ */ reactExports.createElement(Icon, {
    prefixCls,
    status,
    icon
  }), /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-title`
  }, title), subTitle && /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-subtitle`
  }, subTitle), /* @__PURE__ */ reactExports.createElement(Extra, {
    prefixCls,
    extra
  }), children && /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-content`
  }, children)));
};
Result.PRESENTED_IMAGE_403 = ExceptionMap["403"];
Result.PRESENTED_IMAGE_404 = ExceptionMap["404"];
Result.PRESENTED_IMAGE_500 = ExceptionMap["500"];
var CheckCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M699 353h-46.9c-10.2 0-19.9 4.9-25.9 13.3L469 584.3l-71.2-98.8c-6-8.3-15.6-13.3-25.9-13.3H325c-6.5 0-10.3 7.4-6.5 12.7l124.6 172.8a31.8 31.8 0 0051.7 0l210.6-292c3.9-5.3.1-12.7-6.4-12.7z" } }, { "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }] }, "name": "check-circle", "theme": "outlined" };
var CheckCircleOutlined = function CheckCircleOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon$1, _extends({}, props, {
    ref,
    icon: CheckCircleOutlined$1
  }));
};
var RefIcon$1 = /* @__PURE__ */ reactExports.forwardRef(CheckCircleOutlined);
var GiftOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M880 310H732.4c13.6-21.4 21.6-46.8 21.6-74 0-76.1-61.9-138-138-138-41.4 0-78.7 18.4-104 47.4-25.3-29-62.6-47.4-104-47.4-76.1 0-138 61.9-138 138 0 27.2 7.9 52.6 21.6 74H144c-17.7 0-32 14.3-32 32v200c0 4.4 3.6 8 8 8h40v344c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V550h40c4.4 0 8-3.6 8-8V342c0-17.7-14.3-32-32-32zm-334-74c0-38.6 31.4-70 70-70s70 31.4 70 70-31.4 70-70 70h-70v-70zm-138-70c38.6 0 70 31.4 70 70v70h-70c-38.6 0-70-31.4-70-70s31.4-70 70-70zM180 482V378h298v104H180zm48 68h250v308H228V550zm568 308H546V550h250v308zm48-376H546V378h298v104z" } }] }, "name": "gift", "theme": "outlined" };
var GiftOutlined = function GiftOutlined2(props, ref) {
  return /* @__PURE__ */ reactExports.createElement(Icon$1, _extends({}, props, {
    ref,
    icon: GiftOutlined$1
  }));
};
var RefIcon = /* @__PURE__ */ reactExports.forwardRef(GiftOutlined);
const WxPaySvg = "data:image/svg+xml,%3csvg%20width='25'%20height='25'%20viewBox='0%200%2025%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.2954%2014.5242C9.08409%2015.1663%208.90465%2014.1637%208.90465%2014.1637L7.38716%2010.7955C6.80306%209.1949%207.89246%2010.0734%207.89246%2010.0734C7.89246%2010.0734%208.82691%2010.7459%209.53667%2011.1559C10.2454%2011.5659%2011.0542%2011.2763%2011.0542%2011.2763L20.9759%206.9208C19.1453%204.75372%2016.122%203.3374%2012.6984%203.3374C7.11082%203.3374%202.58179%207.10716%202.58179%2011.7581C2.58179%2014.4332%204.08117%2016.8138%206.41704%2018.3568L5.9964%2020.6602C5.9964%2020.6602%205.79087%2021.3327%206.50223%2021.0207C6.98729%2020.8077%208.22365%2020.0463%208.95949%2019.5825C10.1165%2019.9659%2011.3768%2020.1788%2012.6984%2020.1788C18.2854%2020.1788%2022.815%2016.4091%2022.815%2011.7581C22.815%2010.411%2022.4332%209.13846%2021.757%208.00967C18.5958%209.8184%2011.2426%2014.0226%2010.2954%2014.5242Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const AlipaySvg = "data:image/svg+xml,%3csvg%20width='25'%20height='25'%20viewBox='0%200%2025%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M22.3683%2015.7908V6.26818C22.3683%204.21539%2020.7025%202.54956%2018.6485%202.54956H6.7445C4.69181%202.54956%203.02588%204.21539%203.02588%206.26818V18.1722C3.02588%2020.2249%204.69049%2021.8907%206.7445%2021.8907H18.6485C20.4775%2021.8907%2021.9996%2020.5682%2022.3102%2018.8287C21.3238%2018.4018%2017.0491%2016.5558%2014.8222%2015.4931C13.1275%2017.546%2011.3527%2018.7779%208.67742%2018.7779C6.00214%2018.7779%204.21654%2017.1301%204.43052%2015.1136C4.57195%2013.7899%205.47986%2011.626%209.42324%2011.997C11.5014%2012.1917%2012.4528%2012.5799%2014.1477%2013.1395C14.5865%2012.3358%2014.9502%2011.4507%2015.2271%2010.509H7.71162V9.76427H11.4301V8.42719H6.89437V7.6076H11.4301V5.67824C11.4301%205.67824%2011.4712%205.37594%2011.805%205.37594H13.6642V7.6076H18.4996V8.42719H13.6642V9.76427H17.6089C17.2462%2011.2403%2016.6961%2012.5967%2016.0071%2013.7814C17.1531%2014.196%2022.3683%2015.7908%2022.3683%2015.7908ZM8.38133%2017.5012C5.55495%2017.5012%205.10766%2015.717%205.25754%2014.971C5.40619%2014.2287%206.22466%2013.2605%207.79627%2013.2605C9.60232%2013.2605%2011.2198%2013.7222%2013.1613%2014.6674C11.7977%2016.4435%2010.1222%2017.5012%208.38133%2017.5012Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const WalletPaySvg = "data:image/svg+xml,%3csvg%20width='25'%20height='25'%20viewBox='0%200%2025%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.69678%206.72021C2.69678%205.3395%203.81607%204.22021%205.19678%204.22021H19.6968C20.2491%204.22021%2020.6968%204.66793%2020.6968%205.22021C20.6968%205.7725%2020.2491%206.22021%2019.6968%206.22021H5.19678C4.92064%206.22021%204.69678%206.44407%204.69678%206.72021C4.69678%206.99636%204.92063%207.22021%205.19678%207.22021L19.6968%207.22021C21.2695%207.22021%2022.5595%208.43037%2022.6865%209.97029C22.6979%2010.1079%2022.5848%2010.2202%2022.4468%2010.2202H19.1968C17.2638%2010.2202%2015.6968%2011.7872%2015.6968%2013.7202C15.6968%2015.6532%2017.2638%2017.2202%2019.1968%2017.2202H22.4468C22.5848%2017.2202%2022.6979%2017.3325%2022.6865%2017.4701C22.5595%2019.0101%2021.2695%2020.2202%2019.6968%2020.2202H5.69678C4.03992%2020.2202%202.69678%2018.8771%202.69678%2017.2202V6.72021Z'%20fill='%232E3A59'/%3e%3cpath%20d='M22.1968%2012.2202C22.4729%2012.2202%2022.6968%2012.4441%2022.6968%2012.7202V14.7202C22.6968%2014.9964%2022.4729%2015.2202%2022.1968%2015.2202H19.1968C18.3684%2015.2202%2017.6968%2014.5486%2017.6968%2013.7202C17.6968%2012.8918%2018.3684%2012.2202%2019.1968%2012.2202H22.1968Z'%20fill='%235050FA'/%3e%3c/svg%3e";
const PaymentQRModal = ({
  visible,
  onCancel,
  onSuccess,
  qrCodeValue,
  orderNumber,
  paymentMethod,
  amount,
  // currency,
  cnyAmount,
  title,
  description,
  isRecharge = false
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const [loading, setLoading] = reactExports.useState(false);
  const [paymentChecked, setPaymentChecked] = reactExports.useState(false);
  const [countdown, setCountdown] = reactExports.useState(30 * 60);
  reactExports.useEffect(() => {
    if (orderNumber) {
      setPaymentChecked(false);
    }
  }, [orderNumber]);
  reactExports.useEffect(() => {
    if (!visible) {
      setCountdown(30 * 60);
      setPaymentChecked(false);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          message.warning(t("upgrade-plan:messages.paymentTimeout"));
          onCancel();
          return 0;
        }
        return prev - 1;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, [visible, onCancel]);
  reactExports.useEffect(() => {
    let intervalId = null;
    const shouldStartPolling = visible && !paymentChecked && orderNumber && orderNumber.trim() !== "";
    console.log("支付轮询状态检查:", {
      visible,
      paymentChecked,
      orderNumber,
      shouldStartPolling,
      isRecharge
    });
    if (shouldStartPolling) {
      console.log("开始支付状态轮询，订单号:", orderNumber);
      const checkStatus = async () => {
        try {
          console.log("检查支付状态，订单号:", orderNumber);
          const res = isRecharge ? await getRechargeStatus(orderNumber) : await getPaymentStatus(orderNumber);
          console.log("支付状态响应:", res);
          if (res.success && res.data.status === "paid") {
            console.log("支付成功，停止轮询");
            message.success(t("upgrade-plan:messages.paymentSuccess"));
            setPaymentChecked(true);
            if (intervalId) {
              clearInterval(intervalId);
            }
            onSuccess();
          }
        } catch (error) {
          console.error("检测支付状态失败:", error);
        }
      };
      checkStatus();
      intervalId = setInterval(checkStatus, 3e3);
    }
    return () => {
      if (intervalId) {
        console.log("清理支付状态轮询定时器");
        clearInterval(intervalId);
      }
    };
  }, [visible, paymentChecked, orderNumber, onSuccess, isRecharge]);
  const checkPaymentStatus = async () => {
    if (!orderNumber) {
      message.warning(t("upgrade-plan:messages.paymentInfoIncomplete"));
      return;
    }
    setLoading(true);
    try {
      const res = isRecharge ? await getRechargeStatus(orderNumber) : await getPaymentStatus(orderNumber);
      if (res.success && res.data.status === "paid") {
        message.success(t("upgrade-plan:messages.paymentSuccess"));
        setPaymentChecked(true);
        onSuccess();
      } else {
        message.info(res.message || t("upgrade-plan:messages.paymentPending"));
      }
    } catch (error) {
      console.error(t("upgrade-plan:messages.paymentStatusCheckFailed"), error);
      message.error(t("upgrade-plan:messages.paymentStatusCheckFailed"));
    } finally {
      setLoading(false);
    }
  };
  const formatCountdown = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  const handleCancel = () => {
    setPaymentChecked(false);
    setCountdown(30 * 60);
    onCancel();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: title || t("upgrade-plan:paymentQR.scanToPay", {
        method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
      }) }) }),
      open: visible,
      onCancel: handleCancel,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: checkPaymentStatus,
            className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
            loading,
            style: { fontFamily: "PingFang SC", fontSize: "1rem", lineHeight: "1.5rem" },
            children: t("upgrade-plan:paymentQR.alreadyPaid")
          },
          "check"
        )
      ],
      className: "payment-qr-modal",
      width: 500,
      destroyOnHidden: true,
      styles: {
        header: {
          padding: "1rem 1.25rem",
          borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
          marginBottom: 0
        },
        body: {
          padding: "2.25rem 3rem"
        },
        footer: {
          padding: "1.25rem",
          borderTop: "1px solid rgba(0, 0, 0, 0.1)",
          marginTop: 0
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `text-2xl font-bold ${countdown < 60 ? "text-red-500" : "text-primary"}`,
              style: { fontFamily: "DINPro", lineHeight: "1.9375rem" },
              children: formatCountdown(countdown)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-xs text-basic-light-5 mt-1",
              style: { fontFamily: "PingFang SC", lineHeight: "1rem" },
              children: countdown < 60 ? t("upgrade-plan:paymentQR.paymentTimeout") : t("upgrade-plan:paymentQR.remainingPaymentTime")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-lg font-medium text-basic-light-10 mb-2",
              style: { fontFamily: "PingFang SC", lineHeight: "1.5rem" },
              children: description || t("upgrade-plan:paymentQR.scanToPayHint", {
                method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-sm text-basic-light-6",
              style: { fontFamily: "PingFang SC", lineHeight: "1.375rem" },
              children: [
                t("upgrade-plan:paymentQR.paymentAmount"),
                ":",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold", style: { fontFamily: "DINPro" }, children: [
                  "¥",
                  (cnyAmount ?? amount).toFixed(2)
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 p-4 bg-basic-light-1 rounded-8 shadow-sm", children: qrCodeValue ? /* @__PURE__ */ jsxRuntimeExports.jsx(QRCode, { value: qrCodeValue, size: 200 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-[200px] w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-sm text-basic-light-5 flex items-center",
            style: { fontFamily: "PingFang SC", lineHeight: "1.375rem" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 16 16",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  className: "mr-1 flex-shrink-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 10.5V8",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 5.5H8.00667",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  ]
                }
              ),
              t("upgrade-plan:messages.paymentAutoDetectHint")
            ]
          }
        )
      ] })
    }
  );
};
const MODAL_STYLES = {
  // Modal header
  header: {
    padding: "0.75rem 1rem",
    // 12px 16px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal body
  body: {
    padding: "1.25rem 3rem"
    // 20px 48px
  },
  // Modal footer
  footer: {
    padding: "1rem",
    // 16px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  }
};
const FONT_STYLES = {
  // 标签文本
  label: {
    fontFamily: "PingFang SC",
    lineHeight: "1.125rem"
    // 18px
  }
};
const BUTTON_STYLES = {
  // 主按钮
  primary: {
    height: "1.875rem",
    // 30px
    padding: "0 0.75rem",
    // 0 12px
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1.125rem"
    // 18px
  },
  // 取消按钮
  cancel: {
    height: "1.875rem",
    // 30px
    padding: "0 0.75rem",
    // 0 12px
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1.125rem"
    // 18px
  }
};
const CYCLE_STYLES = {
  // 周期文本
  cycleLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 原价文本
  originalPrice: {
    fontFamily: "DINPro",
    lineHeight: "0.75rem",
    // 12px
    textTransform: "uppercase"
  },
  // 折扣价文本
  discountedPrice: {
    fontFamily: "DINPro",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 折扣标签
  discountBadge: {
    borderRadius: "0 0 0 0.3125rem"
    // 5px
  },
  // 折扣文本
  discountText: {
    fontFamily: "PingFang SC",
    lineHeight: "0.75rem",
    // 12px
    textTransform: "uppercase"
  }
};
const PAYMENT_METHOD_STYLES = {
  // 支付方式名称
  name: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 钱包余额文本
  walletBalance: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 选中勾选图标容器
  checkIcon: {
    borderRadius: "0 0 0 0.25rem"
    // 4px
  }
};
const PRICE_DETAIL_STYLES = {
  // 最终价格
  finalPrice: {
    fontFamily: "DINPro"
  },
  // 提示文本
  note: {
    fontFamily: "PingFang SC"
  },
  // 自动续费文本
  autoRenew: {
    fontFamily: "PingFang SC"
  }
};
const RENEWAL_MODAL_STYLES = {
  // Modal header
  header: {
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal body
  body: {
    padding: "2.25rem 5.5rem"
    // 36px 88px
  },
  // Modal footer
  footer: {
    padding: "1.25rem",
    // 20px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  },
  // 取消按钮
  cancelButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 区块标签
  sectionLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.5rem"
    // 24px
  },
  // 周期卡片文本
  cycleCardText: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    whiteSpace: "nowrap"
  },
  // 周期卡片价格
  cycleCardPrice: {
    fontFamily: "DINPro",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 折扣标签
  discountBadge: {
    borderRadius: "0 0 0 0.3125rem"
    // 0 0 0 5px
  },
  // 折扣文本
  discountText: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 支付方式名称
  paymentMethodName: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 钱包余额
  walletBalance: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 选中勾选图标容器
  checkIconContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "0.75rem",
    // 12px
    height: "0.75rem",
    // 12px
    background: "#5050FA",
    borderRadius: "0 0 0 0.25rem"
    // 0 0 0 4px (左下角圆角)
  },
  // 优惠码输入框
  couponInput: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem",
    // 22px
    color: "var(--app-text-muted)"
  },
  // 续费明细标签
  detailLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.25rem"
    // 20px
  },
  // 总金额
  totalAmount: {
    fontFamily: "DINPro",
    lineHeight: "1.9375rem"
    // 31px
  }
};
const CHANGE_TEAM_MODAL_STYLES = {
  // Modal header
  header: {
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal body
  body: {
    padding: "2.25rem 5.5rem"
    // 36px 88px
  },
  // Modal footer
  footer: {
    padding: "1.25rem",
    // 20px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  },
  // 取消按钮
  cancelButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 区块标签
  sectionLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.5rem"
    // 24px
  },
  // 员工数量标签
  employeeLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.375rem"
    // 22px
  },
  // 价格标签
  priceLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.25rem"
    // 20px
  },
  // 价格值
  priceValue: {
    fontFamily: "DINPro",
    lineHeight: "1.3125rem"
    // 21px
  },
  // 支付方式名称
  paymentMethodName: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 钱包余额
  walletBalance: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 选中勾选图标容器
  checkIconContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "0.75rem",
    // 12px
    height: "0.75rem",
    // 12px
    background: "#5050FA",
    borderRadius: "0 0 0 0.25rem"
    // 0 0 0 4px (左下角圆角)
  },
  // 优惠码输入框
  couponInput: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem",
    // 22px
    color: "var(--app-text-muted)"
  },
  // 变更明细标签
  detailLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.25rem"
    // 20px
  },
  // 总金额
  totalAmount: {
    fontFamily: "DINPro",
    lineHeight: "1.9375rem"
    // 31px
  }
};
const RECHARGE_MODAL_STYLES = {
  // Modal header
  header: {
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal body
  body: {
    padding: "2.25rem 5.5rem"
    // 36px 88px
  },
  // Modal footer
  footer: {
    padding: "1.25rem",
    // 20px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  },
  // 取消按钮
  cancelButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 确认按钮
  confirmButton: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 区块标签
  sectionLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.5rem"
    // 24px
  },
  // 金额文本
  amountText: {
    fontFamily: "DINPro",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 货币文本
  currencyText: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 选中勾选图标容器
  checkIconContainer: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "0.75rem",
    // 12px
    height: "0.75rem",
    // 12px
    background: "#5050FA",
    borderRadius: "0 0 0 0.25rem"
    // 0 0 0 4px (左下角圆角)
  },
  // 自定义金额输入框
  customAmountInput: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.375rem"
    // 22px
  },
  // 支付方式名称
  paymentMethodName: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem",
    // 16px
    textTransform: "uppercase"
  },
  // 安全提示文本
  securityHintText: {
    fontFamily: "PingFang SC",
    lineHeight: "1.225rem"
    // 19.6px
  }
};
const CHANGE_PLAN_MODAL_STYLES = {
  // Modal header
  header: {
    padding: "0.75rem 1rem",
    // 12px 16px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal body
  body: {
    padding: "1.25rem 3rem"
    // 20px 48px
  },
  // Modal footer
  footer: {
    padding: "1rem",
    // 16px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  },
  // 取消按钮
  cancelButton: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1.125rem"
    // 18px
  },
  // 确认按钮
  confirmButton: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1.125rem"
    // 18px
  },
  // 区块标签
  sectionLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1.125rem"
    // 18px
  },
  // 支付方式名称
  paymentMethodName: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 钱包余额
  walletBalance: {
    fontFamily: "PingFang SC",
    lineHeight: "0.875rem",
    // 14px
    textTransform: "uppercase"
  },
  // 优惠码输入框
  couponInput: {
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1.125rem",
    // 18px
    color: "var(--app-text-muted)"
  },
  // 变更明细标签
  detailLabel: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem"
    // 16px
  },
  // 应付金额
  amountToPay: {
    fontFamily: "DINPro",
    lineHeight: "1.5rem"
    // 24px
  },
  // 提示文本
  tipText: {
    fontFamily: "PingFang SC"
  },
  // 自动续费文本
  autoRenewText: {
    fontFamily: "PingFang SC"
  }
};
const getPayMethods$3 = (t) => [
  { name: t("upgrade-plan:modal.wallet"), icon: WalletPaySvg, activeIcon: WalletPayActiveSvg },
  { name: t("upgrade-plan:modal.alipay"), icon: AlipaySvg, activeIcon: AlipayActiveSvg },
  { name: t("upgrade-plan:modal.wechat"), icon: WxPaySvg, activeIcon: WxPayActiveSvg }
];
const cycles$1 = [1, 3, 6, 12];
const RenewalModal = ({
  visible,
  onCancel,
  currentSubscription,
  onRenewalSuccess
}) => {
  const { t, i18n } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const refresh = useInitialState((state) => state.refresh);
  const access = useAccess();
  const { plans, getDiscount, calculatePlanPrice, currencySymbol } = usePricing();
  const [selectedPay, setSelectedPay] = reactExports.useState(null);
  const [selectedCycle, setSelectedCycle] = reactExports.useState(1);
  const [coupon, setCoupon] = reactExports.useState("");
  const [couponInfo, setCouponInfo] = reactExports.useState(null);
  const [couponValidating, setCouponValidating] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [orderNumber, setOrderNumber] = reactExports.useState("");
  const [orderCurrency, setOrderCurrency] = reactExports.useState("");
  const [orderAmount, setOrderAmount] = reactExports.useState(0);
  const [cnyAmount, setCnyAmount] = reactExports.useState(null);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("alipay");
  const [walletBalance, setWalletBalance] = reactExports.useState(0);
  const [paymentStep, setPaymentStep] = reactExports.useState("method");
  const [isQrModalVisible, setIsQrModalVisible] = reactExports.useState(false);
  const [previewData, setPreviewData] = reactExports.useState(null);
  const [previewLoading, setPreviewLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const fetchBalance = async () => {
      try {
        const balanceRes = await getBalance();
        if (balanceRes.success) {
          const balance = parseFloat(balanceRes.data.balance) || 0;
          setWalletBalance(balance);
          setSelectedPay(
            (prev) => prev === null ? balance > 0 ? t("upgrade-plan:modal.wallet") : t("upgrade-plan:modal.alipay") : prev
          );
        }
      } catch (error) {
        console.error(t("upgrade-plan:messages.fetchBalanceFailed"), error);
        setSelectedPay((prev) => prev === null ? t("upgrade-plan:modal.alipay") : prev);
      }
    };
    fetchBalance();
  }, []);
  reactExports.useEffect(() => {
    setCouponInfo(null);
    setCoupon("");
  }, [selectedCycle]);
  reactExports.useEffect(() => {
    const fetchPreview = async () => {
      if (!currentSubscription?.plan || !selectedCycle) {
        setPreviewData(null);
        return;
      }
      setPreviewLoading(true);
      try {
        const res = await getOrderPreview({
          planId: currentSubscription.plan,
          cycle: selectedCycle,
          currency: "CNY"
        });
        if (res.success && res.data) {
          setPreviewData(res.data);
        }
      } catch (error) {
        console.error("获取预览数据失败:", error);
      } finally {
        setPreviewLoading(false);
      }
    };
    if (visible && currentSubscription?.plan) {
      fetchPreview();
    }
  }, [visible, currentSubscription?.plan, selectedCycle]);
  const handlePaymentSuccess = async () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
    await refresh();
    onRenewalSuccess();
  };
  const handlePaymentCancel = () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
  };
  const handleValidateCoupon = async () => {
    if (!coupon.trim()) {
      message.warning(t("upgrade-plan:modal.couponEmpty"));
      return;
    }
    if (!currentSubscription) {
      message.warning(t("upgrade-plan:messages.currentSubscriptionIncomplete"));
      return;
    }
    setCouponValidating(true);
    try {
      const res = await validateCoupon({
        code: coupon.trim(),
        planId: currentSubscription.plan,
        cycle: selectedCycle
      });
      if (res.success && res.data) {
        setCouponInfo(res.data);
        message.success(t("upgrade-plan:modal.couponValidateSuccess"));
      } else {
        message.error(res.message || t("upgrade-plan:modal.couponValidateFailed"));
      }
    } catch {
      message.error(t("upgrade-plan:modal.couponValidateFailed"));
    } finally {
      setCouponValidating(false);
    }
  };
  const handleCancelCoupon = () => {
    setCouponInfo(null);
    setCoupon("");
  };
  const handleRenew = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      if (!currentSubscription) {
        message.warning(t("upgrade-plan:messages.currentSubscriptionIncomplete"));
        return;
      }
      if (!selectedCycle) {
        message.warning(t("upgrade-plan:renewal.cycle"));
        return;
      }
      if (!selectedPay) {
        message.warning(t("upgrade-plan:messages.selectPaymentMethod"));
        return;
      }
      if (!access.permissions.billingPay) {
        message.warning(t("upgrade-plan:messages.onlySuperAdminCanPay"));
        return;
      }
      setLoading(true);
      try {
        let paymentMethodType = "alipay";
        if (selectedPay === t("upgrade-plan:modal.wallet")) {
          paymentMethodType = "wallet";
        } else if (selectedPay === t("upgrade-plan:modal.wechat")) {
          paymentMethodType = "wechat";
        } else if (selectedPay === t("upgrade-plan:modal.alipay")) {
          paymentMethodType = "alipay";
        }
        setPaymentMethod(paymentMethodType);
        const planId2 = currentSubscription?.plan || "A";
        const amountToPay = couponInfo ? couponInfo.finalAmount : previewData?.finalPrice ?? calculatePlanPrice(planId2, selectedCycle);
        if (paymentMethodType === "wallet" && amountToPay > walletBalance) {
          message.error(
            t("upgrade-plan:messages.walletBalanceInsufficient", {
              balance: walletBalance.toFixed(2),
              required: amountToPay.toFixed(2)
            })
          );
          setLoading(false);
          return;
        }
        if (paymentMethodType === "wallet") {
          const confirmed = await new Promise((resolve) => {
            Modal.confirm({
              title: t("common:messages.notice", { defaultValue: "提示" }),
              content: `将从钱包扣除 ${currencySymbol}${amountToPay.toFixed(2)}，确认继续支付？`,
              centered: true,
              okText: t("common:actions.confirm", {
                defaultValue: t("upgrade-plan:modal.confirm")
              }),
              cancelText: t("common:actions.cancel", {
                defaultValue: t("upgrade-plan:modal.cancel")
              }),
              onOk: () => resolve(true),
              onCancel: () => resolve(false)
            });
          });
          if (!confirmed) {
            setLoading(false);
            return;
          }
          setPaymentStep("wallet");
          try {
            const createOrderData = {
              planId: currentSubscription.plan || "default",
              // Use current plan ID for renewal
              cycle: selectedCycle,
              paymentMethod: paymentMethodType,
              couponCode: couponInfo?.code || void 0
            };
            const res = await createPayment(createOrderData);
            if (res.success) {
              message.success(t("upgrade-plan:messages.renewalSuccess"));
              await refresh();
              onRenewalSuccess();
            } else {
              message.error(res.message || t("upgrade-plan:messages.renewalFailed"));
            }
          } catch (error) {
            console.error(t("upgrade-plan:messages.renewalFailed"), error);
            message.error(t("upgrade-plan:messages.renewalFailed"));
          } finally {
            setLoading(false);
            setPaymentStep("method");
            setQrCodeValue("");
            setOrderNumber("");
            onCancel();
          }
        } else {
          try {
            const createOrderData = {
              planId: currentSubscription.plan || "default",
              // Use current plan ID for renewal
              cycle: selectedCycle,
              paymentMethod: paymentMethodType,
              couponCode: couponInfo?.code || void 0
            };
            const res = await createPayment(createOrderData);
            if (res.success && res.data) {
              setQrCodeValue(res.data.qrCode || "");
              setOrderNumber(res.data.orderNumber || "");
              setOrderCurrency(res.data.currency || "");
              setOrderAmount(res.data.amount ?? 0);
              setCnyAmount(res.data.cnyAmount ?? null);
              setIsQrModalVisible(true);
              message.success(t("upgrade-plan:messages.renewalRequestCreated"));
            } else {
              message.error(t("upgrade-plan:messages.createRenewalOrderFailed"));
            }
          } catch (error) {
            console.error(t("upgrade-plan:messages.createRenewalOrderFailed"), error);
            message.error(t("upgrade-plan:messages.createRenewalOrderFailed"));
          } finally {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error(t("upgrade-plan:messages.createRenewalOrderFailed"), error);
        message.error(t("upgrade-plan:messages.createRenewalOrderFailed"));
        setLoading(false);
      }
    } finally {
      payActionLockRef.current = false;
    }
  };
  const planId = currentSubscription?.plan || "A";
  const currentPlan = plans.find((p) => p.id === planId);
  const price = currentPlan ? currentPlan.price : 10;
  const discountedPrice = calculatePlanPrice(planId, selectedCycle);
  const displayFinalPrice = previewData?.finalPrice ?? discountedPrice;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: [
        paymentStep === "method" && t("upgrade-plan:renewal.title"),
        paymentStep === "qr" && `${paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")}${t("upgrade-plan:renewal.title").replace("选择续费方式", "续费支付")}`,
        paymentStep === "wallet" && t("upgrade-plan:renewal.walletRenewalProcessing")
      ] }) }),
      open: visible,
      onOk: handleRenew,
      onCancel,
      okText: t("upgrade-plan:renewal.confirmRenewal"),
      cancelText: t("upgrade-plan:modal.cancel"),
      className: "renewal-modal",
      width: 715,
      destroyOnHidden: true,
      okButtonProps: {
        className: "bg-primary hover:bg-primary-hover rounded-6 px-4 h-[38px] transition-colors duration-300",
        disabled: !selectedCycle || !selectedPay || loading
      },
      cancelButtonProps: {
        className: "border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 px-4 h-[38px] transition-colors duration-300"
      },
      confirmLoading: loading,
      styles: {
        header: RENEWAL_MODAL_STYLES.header,
        body: RENEWAL_MODAL_STYLES.body,
        footer: RENEWAL_MODAL_STYLES.footer
      },
      footer: paymentStep === "method" ? [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onCancel,
            className: "h-[38px] px-4 border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)]",
            style: RENEWAL_MODAL_STYLES.cancelButton,
            children: t("upgrade-plan:modal.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: handleRenew,
            className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
            disabled: !selectedCycle || !selectedPay || loading,
            loading,
            style: RENEWAL_MODAL_STYLES.confirmButton,
            children: t("upgrade-plan:renewal.confirmRenewal")
          },
          "ok"
        )
      ] : null,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
          paymentStep === "method" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-basic-light-7", style: RENEWAL_MODAL_STYLES.sectionLabel, children: t("upgrade-plan:renewal.cycle") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: cycles$1.map((cycle) => {
                const discount = getDiscount(cycle);
                const originalPrice = price * cycle;
                const discountedPrice2 = Math.round(originalPrice * discount);
                const isSelected = selectedCycle === cycle;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setSelectedCycle(cycle),
                    className: `relative flex-1 flex flex-col gap-2 p-3 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `text-sm font-semibold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: {
                            ...RENEWAL_MODAL_STYLES.cycleCardText,
                            textTransform: i18n.language && i18n.language.startsWith("en") ? "none" : "uppercase"
                          },
                          children: t("upgrade-plan:modal.months", { count: cycle })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "text-xs font-medium text-basic-light-4 line-through h-4",
                            style: {
                              ...RENEWAL_MODAL_STYLES.cycleCardPrice,
                              visibility: discount < 1 ? "visible" : "hidden"
                            },
                            children: [
                              currencySymbol,
                              " ",
                              originalPrice
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: `text-sm font-bold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                            style: RENEWAL_MODAL_STYLES.cycleCardPrice,
                            children: [
                              currencySymbol,
                              " ",
                              discountedPrice2
                            ]
                          }
                        )
                      ] }),
                      discount < 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute -top-px -right-px bg-[#EDEDFF] rounded-bl-[5px] px-1 py-px",
                          style: RENEWAL_MODAL_STYLES.discountBadge,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-[11px] font-semibold text-primary",
                              style: RENEWAL_MODAL_STYLES.discountText,
                              children: t("upgrade-plan:renewal.discountBadge", {
                                discount: discount * 10,
                                percentage: Math.round((1 - discount) * 100)
                              })
                            }
                          )
                        }
                      )
                    ]
                  },
                  cycle
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-basic-light-7", style: RENEWAL_MODAL_STYLES.sectionLabel, children: t("upgrade-plan:renewal.paymentMethod") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: getPayMethods$3(t).map((m) => {
                const isSelected = selectedPay === m.name;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setSelectedPay(m.name),
                    className: `relative flex-1 flex flex-col gap-2 px-6 py-3 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: isSelected ? m.activeIcon : m.icon,
                          alt: m.name,
                          className: "w-full h-full object-contain"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `text-sm ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: RENEWAL_MODAL_STYLES.paymentMethodName,
                          children: m.name
                        }
                      ),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-0 right-0 w-4 h-4 bg-primary flex items-center justify-center p-0.5",
                          style: RENEWAL_MODAL_STYLES.checkIconContainer,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  },
                  m.name
                );
              }) }),
              selectedPay === t("upgrade-plan:modal.wallet") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-primary", style: RENEWAL_MODAL_STYLES.walletBalance, children: [
                t("upgrade-plan:basicInfo.accountBalance").replace("账户", ""),
                ": ",
                currencySymbol,
                " ",
                walletBalance.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-sm font-semibold text-basic-light-7 flex items-center gap-1",
                  style: RENEWAL_MODAL_STYLES.sectionLabel,
                  children: [
                    t("upgrade-plan:renewal.coupon"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("upgrade-plan:modal.couponTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuestionCircleIcon, alt: "", className: "w-3.5 h-3.5 cursor-pointer" }) })
                  ]
                }
              ),
              couponInfo ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-2.5 bg-[#F0FFF4] border border-[#52C41A] rounded-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM5.6 10.5L2.1 7L3.08 6.02L5.6 8.53L10.92 3.21L11.9 4.2L5.6 10.5Z",
                        fill: "#52C41A"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#52C41A]", children: couponInfo.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-basic-light-6", children: [
                    t("upgrade-plan:modal.couponApplied"),
                    " ",
                    currencySymbol,
                    couponInfo.discount.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "link",
                    size: "small",
                    onClick: handleCancelCoupon,
                    className: "text-xs text-basic-light-5 hover:text-primary p-0",
                    children: t("upgrade-plan:modal.cancelUseCoupon")
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: t("upgrade-plan:modal.enterCoupon"),
                    value: coupon,
                    onChange: (e) => setCoupon(e.target.value),
                    className: "flex-1 h-[38px] rounded-8 border-basic-light-4",
                    disabled: couponValidating,
                    styles: {
                      input: RENEWAL_MODAL_STYLES.couponInput
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "primary",
                    className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
                    style: RENEWAL_MODAL_STYLES.confirmButton,
                    onClick: handleValidateCoupon,
                    loading: couponValidating,
                    children: couponValidating ? t("upgrade-plan:modal.couponValidating") : t("upgrade-plan:modal.useCoupon")
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-basic-light-7", style: RENEWAL_MODAL_STYLES.sectionLabel, children: t("upgrade-plan:renewal.renewalDetails") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
                couponInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[#52C41A]", style: RENEWAL_MODAL_STYLES.detailLabel, children: t("upgrade-plan:modal.couponDiscount") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-[#52C41A]", style: RENEWAL_MODAL_STYLES.detailLabel, children: [
                    "-",
                    currencySymbol,
                    " ",
                    couponInfo.discount.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-basic-light-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-black", style: RENEWAL_MODAL_STYLES.detailLabel, children: couponInfo ? t("upgrade-plan:modal.finalAmount") : t("upgrade-plan:renewal.totalAmount") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-primary", style: RENEWAL_MODAL_STYLES.totalAmount, children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    currencySymbol,
                    couponInfo ? (displayFinalPrice - couponInfo.discount).toFixed(2) : displayFinalPrice
                  ] }) })
                ] })
              ] })
            ] })
          ] }),
          paymentStep === "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-medium text-gray-800 mb-2", children: t("upgrade-plan:renewal.walletRenewalProcessing") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-600", children: t("upgrade-plan:renewal.walletRenewalProcessingHint") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-600 mt-2", children: [
                t("upgrade-plan:paymentQR.paymentAmount"),
                ": ",
                currencySymbol,
                discountedPrice.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaymentQRModal,
          {
            visible: isQrModalVisible,
            onCancel: handlePaymentCancel,
            onSuccess: handlePaymentSuccess,
            qrCodeValue,
            orderNumber,
            paymentMethod: paymentMethod === "wallet" ? "alipay" : paymentMethod,
            amount: orderAmount,
            currency: orderCurrency,
            cnyAmount,
            title: paymentMethod === "alipay" ? t("upgrade-plan:renewal.alipayRenewalPayment") : t("upgrade-plan:renewal.wechatRenewalPayment"),
            description: paymentMethod === "alipay" ? t("upgrade-plan:renewal.alipayRenewalPaymentHint") : t("upgrade-plan:renewal.wechatRenewalPaymentHint")
          }
        )
      ]
    }
  );
};
const PLAN_TIER_ORDER = ["personal", "team", "enterprise"];
const PLAN_TIER_META = {
  personal: {
    key: "personal",
    accent: "#333333",
    tint: "#ffffff",
    ring: "rgba(0, 0, 0, 0.08)"
  },
  team: {
    key: "team",
    accent: "#6D5EF9",
    tint: "#F4F1FF",
    ring: "rgba(109, 94, 249, 0.16)"
  },
  enterprise: {
    key: "enterprise",
    accent: "#D46B08",
    tint: "#FFF5E8",
    ring: "rgba(212, 107, 8, 0.16)"
  }
};
PLAN_TIER_ORDER.reduce(
  (acc, key, index) => ({ ...acc, [key]: index }),
  {}
);
function getPlanTierKey(browsers) {
  if (browsers <= 200) return "personal";
  if (browsers <= 5e3) return "team";
  return "enterprise";
}
function groupPlansByTier(plans) {
  const grouped = {
    personal: [],
    team: [],
    enterprise: []
  };
  const sortedPlans = [...plans].sort((left, right) => {
    if (left.browsers !== right.browsers) {
      return left.browsers - right.browsers;
    }
    return left.price - right.price;
  });
  sortedPlans.forEach((plan) => {
    grouped[getPlanTierKey(plan.browsers)].push(plan);
  });
  return grouped;
}
function formatPlanNumber(value, locale) {
  return new Intl.NumberFormat(locale).format(value);
}
function getPlanTierTexts(t) {
  return {
    personal: {
      title: t("upgrade-plan:tiers.personal.title", { defaultValue: "Plus 个人版" }),
      range: t("upgrade-plan:tiers.personal.range", { defaultValue: "≤ 200 环境 · 基础云端部署" }),
      description: t("upgrade-plan:tiers.personal.description", {
        defaultValue: "适合个人工作室、小规模矩阵和轻量业务起步"
      }),
      features: [
        {
          text: t("upgrade-plan:tiers.personal.feature1", {
            defaultValue: "适合个人/工作室快速起步"
          })
        },
        {
          text: t("upgrade-plan:tiers.personal.feature2", {
            defaultValue: "低门槛环境配额，成本可控"
          })
        },
        {
          text: t("upgrade-plan:tiers.personal.feature3", {
            defaultValue: "核心指纹与代理能力开箱即用"
          })
        },
        { text: t("upgrade-plan:tiers.personal.feature4", { defaultValue: "在线文字咨询答疑" }) }
      ]
    },
    team: {
      title: t("upgrade-plan:tiers.team.title", { defaultValue: "Max 团队版" }),
      range: t("upgrade-plan:tiers.team.range", {
        defaultValue: "500 – 5,000 环境 · 高并发+本地私有化"
      }),
      description: t("upgrade-plan:tiers.team.description", {
        defaultValue: "适合多人协作、中大型团队和稳定扩容"
      }),
      features: [
        {
          text: t("upgrade-plan:tiers.team.feature1", { defaultValue: "多人协作与权限分工更高效" })
        },
        { text: t("upgrade-plan:tiers.team.feature2", { defaultValue: "中大型环境规模稳定扩容" }) },
        {
          text: t("upgrade-plan:tiers.team.feature3", {
            defaultValue: "轻量私有化部署，数据本地隔离"
          })
        },
        {
          text: t("upgrade-plan:tiers.team.feature4", {
            defaultValue: "远程技术协助，快速解决使用问题"
          })
        }
      ]
    },
    enterprise: {
      title: t("upgrade-plan:tiers.enterprise.title", { defaultValue: "Ultra 企业版" }),
      range: t("upgrade-plan:tiers.enterprise.range", {
        defaultValue: "10,001 – 300,000 环境 · 全私有化+客户指定服务器部署"
      }),
      description: t("upgrade-plan:tiers.enterprise.description", {
        defaultValue: "适合大型团队运营、企业级部署和高配额扩展、指纹能力产品二开"
      }),
      features: [
        {
          text: t("upgrade-plan:tiers.enterprise.feature1", {
            defaultValue: "超大规模环境与组织管理能力"
          })
        },
        {
          text: t("upgrade-plan:tiers.enterprise.feature2", {
            defaultValue: "跨团队协作和统一运营策略"
          })
        },
        {
          text: t("upgrade-plan:tiers.enterprise.feature3", {
            defaultValue: "全私有化部署 + 客户指定服务器部署"
          })
        },
        {
          text: t("upgrade-plan:tiers.enterprise.feature4", {
            defaultValue: "支持指纹功能二次开发，可对接自有产品定制集成"
          })
        },
        {
          text: t("upgrade-plan:tiers.enterprise.feature5", {
            defaultValue: "全局接口无限并发，支持集群化作业"
          })
        },
        {
          text: t("upgrade-plan:tiers.enterprise.feature6", {
            defaultValue: "企业级深度定制 + 专属远程运维服务"
          })
        }
      ]
    }
  };
}
const PlanTierPicker = ({
  plans,
  selectedPlan,
  currencySymbol,
  onSelectPlan,
  onTierStepChange
}) => {
  const { t, i18n } = useTranslation(["upgrade-plan"]);
  const tierTexts = reactExports.useMemo(() => getPlanTierTexts(t), [t]);
  const groupedPlans = reactExports.useMemo(() => groupPlansByTier(plans), [plans]);
  const availableTiers = reactExports.useMemo(
    () => PLAN_TIER_ORDER.filter((tier) => groupedPlans[tier].length > 0),
    [groupedPlans]
  );
  const [activeTier, setActiveTier] = reactExports.useState(null);
  reactExports.useEffect(() => {
    onTierStepChange?.(activeTier === null);
  }, [activeTier, onTierStepChange]);
  const locale = i18n.language || "zh-CN";
  const handleTierSelect = (tierKey) => {
    setActiveTier(tierKey);
    const nextPlan = groupedPlans[tierKey][0];
    if (nextPlan) {
      onSelectPlan(nextPlan.id);
    }
  };
  const handleBack = () => {
    setActiveTier(null);
  };
  if (activeTier === null || !groupedPlans[activeTier]?.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch", children: availableTiers.map((tierKey) => {
      const meta2 = PLAN_TIER_META[tierKey];
      const texts2 = tierTexts[tierKey];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          onClick: () => handleTierSelect(tierKey),
          className: "relative h-full flex flex-col p-5 rounded-12 cursor-pointer transition-all duration-200 border-[1.5px] border-transparent hover:border-primary/30",
          style: {
            background: `linear-gradient(135deg, ${meta2.tint} 0%, #fff 100%)`,
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
            minHeight: "280px"
          },
          children: [
            tierKey === "team" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -top-px -right-px text-[10px] px-1.5 py-0.5 rounded-bl-[5px] rounded-tr-12 z-10",
                style: {
                  background: meta2.accent,
                  color: "#fff",
                  fontFamily: "PingFang SC"
                },
                children: t("upgrade-plan:tiers.bestValue", { defaultValue: "超值之选" })
              }
            ),
            tierKey === "enterprise" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -top-px -right-px text-[10px] px-1.5 py-0.5 rounded-bl-[5px] rounded-tr-12 z-10",
                style: {
                  background: meta2.accent,
                  color: "#fff",
                  fontFamily: "PingFang SC"
                },
                children: t("upgrade-plan:tiers.unlimited", { defaultValue: "无限畅用" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-base font-semibold",
                style: {
                  fontFamily: "PingFang SC",
                  color: meta2.accent,
                  lineHeight: "1.5rem",
                  height: "3rem"
                },
                children: texts2.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-xs",
                style: {
                  fontFamily: "PingFang SC",
                  color: meta2.accent,
                  opacity: 0.8,
                  lineHeight: "1.25rem",
                  height: "2.5rem",
                  marginTop: "0.75rem",
                  overflow: "hidden"
                },
                children: texts2.range
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  handleTierSelect(tierKey);
                },
                className: "w-full text-xs px-6 py-1.5 rounded-6 border transition-all duration-200 hover:opacity-80",
                style: {
                  fontFamily: "PingFang SC",
                  color: meta2.accent,
                  borderColor: meta2.accent,
                  background: "transparent"
                },
                children: t("upgrade-plan:tiers.enterPlanSelection", {
                  defaultValue: "进入套餐环境数量选择"
                })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-xs text-basic-light-5",
                style: {
                  fontFamily: "PingFang SC",
                  lineHeight: "1.25rem",
                  height: "2.5rem",
                  marginTop: "0.5rem",
                  overflow: "hidden"
                },
                children: texts2.description
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5 mt-4", children: texts2.features.map((feature, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-xs flex items-start gap-2 text-basic-light-7",
                style: { fontFamily: "PingFang SC", lineHeight: "1.25rem" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "svg",
                    {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 14 14",
                      fill: "none",
                      className: "shrink-0 mt-px",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M2 7L5.5 10L12 3.5",
                          stroke: meta2.accent,
                          strokeWidth: "1.5",
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: feature.text })
                ]
              },
              idx
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 left-4 right-4 h-[2px] rounded-b",
                style: { background: meta2.accent, opacity: 0.3 }
              }
            )
          ]
        },
        tierKey
      );
    }) });
  }
  const activePlans = groupedPlans[activeTier];
  const meta = PLAN_TIER_META[activeTier];
  const texts = tierTexts[activeTier];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: handleBack,
          className: "flex items-center gap-1 text-xs text-basic-light-6 hover:text-primary transition-colors cursor-pointer",
          style: { fontFamily: "PingFang SC" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                d: "M8.75 11.375L4.375 7L8.75 2.625",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ) }),
            t("upgrade-plan:tiers.back", { defaultValue: "返回" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-px bg-basic-light-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs font-semibold",
            style: { fontFamily: "PingFang SC", color: meta.accent },
            children: texts.title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-basic-light-5", style: { fontFamily: "PingFang SC" }, children: texts.range })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-8 border border-basic-light-3 p-3", style: { background: "#FCFCFF" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-basic-light-8", children: t("upgrade-plan:tiers.pickPlan", { defaultValue: "可选方案" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-[11px] text-basic-light-5", children: [
            texts.title,
            " · ",
            texts.range
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-full px-2 py-1 text-[11px] bg-[#EDEDFF] text-primary", children: t("upgrade-plan:modal.selectPlan") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2", children: activePlans.map((plan) => {
        const isSelected = selectedPlan === plan.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            onClick: () => onSelectPlan(plan.id),
            className: `relative flex-1 flex flex-col gap-1.5 p-2 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `text-xs font-bold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                    style: { fontFamily: "DINPro" },
                    children: [
                      currencySymbol,
                      plan.price
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] leading-3 text-basic-light-5", children: t("upgrade-plan:modal.perMonth") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] text-basic-light-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("upgrade-plan:modal.browsers") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-semibold ${isSelected ? "text-primary" : "text-basic-light-8"}`,
                      children: formatPlanNumber(plan.browsers, locale)
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] text-basic-light-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("upgrade-plan:modal.employees") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-semibold ${isSelected ? "text-primary" : "text-basic-light-8"}`,
                      children: formatPlanNumber(plan.employees, locale)
                    }
                  )
                ] })
              ] }),
              isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-4 h-4 bg-primary rounded-bl-[4px] flex items-center justify-center p-0.5 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                  stroke: "white",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ) }) })
            ]
          },
          plan.id
        );
      }) })
    ] })
  ] });
};
const getPayMethods$2 = (t) => [
  { name: t("upgrade-plan:modal.wallet"), icon: WalletPaySvg, activeIcon: WalletPayActiveSvg },
  { name: t("upgrade-plan:modal.alipay"), icon: AlipaySvg, activeIcon: AlipayActiveSvg },
  { name: t("upgrade-plan:modal.wechat"), icon: WxPaySvg, activeIcon: WxPayActiveSvg }
];
const ChangePlanModal = ({
  visible,
  onCancel,
  currentSubscription,
  onPlanChangeSuccess,
  initialPlanId = null
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const refresh = useInitialState((state) => state.refresh);
  const access = useAccess();
  const { basePlans: plans, currencySymbol, envLimits } = usePricing();
  const [selectedPlan, setSelectedPlan] = reactExports.useState(null);
  const [selectedPay, setSelectedPay] = reactExports.useState(null);
  const [coupon, setCoupon] = reactExports.useState("");
  const [couponInfo, setCouponInfo] = reactExports.useState(null);
  const [couponValidating, setCouponValidating] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [orderNumber, setOrderNumber] = reactExports.useState("");
  const [orderCurrency, setOrderCurrency] = reactExports.useState("");
  const [orderAmount, setOrderAmount] = reactExports.useState(0);
  const [cnyAmount, setCnyAmount] = reactExports.useState(null);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("alipay");
  const [walletBalance, setWalletBalance] = reactExports.useState(0);
  const [paymentStep, setPaymentStep] = reactExports.useState("method");
  const [isQrModalVisible, setIsQrModalVisible] = reactExports.useState(false);
  const [autoRenew, setAutoRenew] = reactExports.useState(false);
  const [isTierSelection, setIsTierSelection] = reactExports.useState(true);
  const [previewData, setPreviewData] = reactExports.useState(null);
  const [previewLoading, setPreviewLoading] = reactExports.useState(false);
  const [calculatedPrice, setCalculatedPrice] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const fetchPreview = async () => {
      if (!selectedPlan || !currentSubscription) {
        setPreviewData(null);
        return;
      }
      if (selectedPlan === currentSubscription.plan) {
        setPreviewData(null);
        return;
      }
      setPreviewLoading(true);
      try {
        const res = await getUpgradePreview({
          planId: selectedPlan,
          cycle: 0,
          // 仅升级不续费
          currency: "CNY"
        });
        if (res.success && res.data) {
          setPreviewData(res.data);
          setCalculatedPrice(res.data.totalAmount);
        }
      } catch (error) {
        console.error("获取升级预览数据失败:", error);
      } finally {
        setPreviewLoading(false);
      }
    };
    if (visible && selectedPlan && currentSubscription) {
      fetchPreview();
    }
  }, [visible, selectedPlan, currentSubscription]);
  reactExports.useEffect(() => {
    if (!selectedPlan || !currentSubscription) {
      setCalculatedPrice(0);
      return;
    }
    const newPlan = plans.find((p) => p.id === selectedPlan);
    const oldPlan = plans.find((p) => p.id === currentSubscription.plan);
    if (!newPlan || !oldPlan) {
      setCalculatedPrice(0);
      return;
    }
    const now = /* @__PURE__ */ new Date();
    const expiresAt = new Date(currentSubscription.expiresAt);
    const remainingMs = expiresAt.getTime() - now.getTime();
    const remainingDays = Math.max(0, Math.ceil(remainingMs / (1e3 * 60 * 60 * 24)));
    const priceDiff = newPlan.price - oldPlan.price;
    const upgradeDiff = Math.max(0, priceDiff / 31 * remainingDays);
    setCalculatedPrice(parseFloat(upgradeDiff.toFixed(2)));
  }, [selectedPlan, currentSubscription]);
  reactExports.useEffect(() => {
    const fetchBalance = async () => {
      try {
        const balanceRes = await getBalance();
        if (balanceRes.success) {
          const balance = parseFloat(balanceRes.data.balance) || 0;
          setWalletBalance(balance);
          setSelectedPay(
            (prev) => prev === null ? balance > 0 ? t("upgrade-plan:modal.wallet") : t("upgrade-plan:modal.alipay") : prev
          );
        }
      } catch (error) {
        console.error(t("upgrade-plan:messages.fetchBalanceFailed"), error);
        setSelectedPay((prev) => prev === null ? t("upgrade-plan:modal.alipay") : prev);
      }
    };
    fetchBalance();
  }, []);
  reactExports.useEffect(() => {
    setCouponInfo(null);
    setCoupon("");
  }, [selectedPlan]);
  const handleValidateCoupon = async () => {
    if (!coupon.trim()) {
      message.warning(t("upgrade-plan:modal.couponEmpty"));
      return;
    }
    if (!selectedPlan) {
      message.warning(t("upgrade-plan:messages.selectPlanFirst"));
      return;
    }
    setCouponValidating(true);
    try {
      const res = await validateCoupon({
        code: coupon.trim(),
        planId: selectedPlan,
        cycle: 0
      });
      if (res.success && res.data) {
        setCouponInfo(res.data);
        message.success(t("upgrade-plan:modal.couponValidateSuccess"));
      } else {
        message.error(res.message || t("upgrade-plan:modal.couponValidateFailed"));
      }
    } catch {
      message.error(t("upgrade-plan:modal.couponValidateFailed"));
    } finally {
      setCouponValidating(false);
    }
  };
  const handleCancelCoupon = () => {
    setCouponInfo(null);
    setCoupon("");
  };
  reactExports.useEffect(() => {
    if (!visible || selectedPlan !== null) {
      return;
    }
    if (initialPlanId && plans.some((plan) => plan.id === initialPlanId)) {
      setSelectedPlan(initialPlanId);
      return;
    }
    if (currentSubscription) {
      setSelectedPlan(currentSubscription.plan);
    }
  }, [visible, initialPlanId, plans, currentSubscription]);
  const handlePaymentSuccess = async () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
    await refresh();
    onPlanChangeSuccess();
  };
  const handlePaymentCancel = () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
  };
  const handleCancel = () => {
    setSelectedPlan(null);
    setSelectedPay(null);
    setCoupon("");
    setCouponInfo(null);
    setLoading(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
    setIsQrModalVisible(false);
    setCalculatedPrice(0);
    onCancel();
  };
  const handleChangePlan = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      if (!currentSubscription) {
        message.warning(t("upgrade-plan:messages.subscriptionInfoIncomplete"));
        return;
      }
      if (!selectedPlan) {
        message.warning(t("upgrade-plan:messages.selectPlanFirst"));
        return;
      }
      if (!selectedPay) {
        message.warning(t("upgrade-plan:messages.selectPaymentMethod"));
        return;
      }
      if (!access.permissions.billingPay) {
        message.warning(t("upgrade-plan:messages.onlySuperAdminCanPay"));
        return;
      }
      const newPlan = plans.find((p) => p.id === selectedPlan);
      const currentOldPlan = plans.find((p) => p.id === currentSubscription.plan);
      if (newPlan && currentOldPlan) {
        if (newPlan.price === currentOldPlan.price) {
          message.error(t("upgrade-plan:messages.cannotChangeSamePlan"));
          return;
        }
        if (newPlan.price < currentOldPlan.price) {
          message.error(t("upgrade-plan:messages.cannotDowngradePlan"));
          return;
        }
      }
      setLoading(true);
      let paymentMethodType = "alipay";
      if (selectedPay === t("upgrade-plan:modal.wallet")) {
        paymentMethodType = "wallet";
      } else if (selectedPay === t("upgrade-plan:modal.wechat")) {
        paymentMethodType = "wechat";
      } else if (selectedPay === t("upgrade-plan:modal.alipay")) {
        paymentMethodType = "alipay";
      }
      setPaymentMethod(paymentMethodType);
      const plan = plans.find((p) => p.id === selectedPlan);
      if (!plan) {
        message.error(t("upgrade-plan:messages.planNotFound"));
        setLoading(false);
        return;
      }
      const amountToPay = couponInfo ? couponInfo.finalAmount : previewData?.totalAmount ?? calculatedPrice;
      if (paymentMethodType === "wallet" && amountToPay > walletBalance) {
        message.error(
          t("upgrade-plan:messages.walletBalanceInsufficient", {
            balance: walletBalance.toFixed(2),
            required: amountToPay.toFixed(2)
          })
        );
        setLoading(false);
        return;
      }
      if (paymentMethodType === "wallet") {
        const confirmed = await new Promise((resolve) => {
          Modal.confirm({
            title: t("common:messages.notice", { defaultValue: "提示" }),
            content: `将从钱包扣除 ${currencySymbol}${amountToPay.toFixed(2)}，确认继续支付？`,
            centered: true,
            okText: t("common:actions.confirm", { defaultValue: t("upgrade-plan:modal.confirm") }),
            cancelText: t("common:actions.cancel", {
              defaultValue: t("upgrade-plan:modal.cancel")
            }),
            onOk: () => resolve(true),
            onCancel: () => resolve(false)
          });
        });
        if (!confirmed) {
          setLoading(false);
          return;
        }
        try {
          const upgradeData = {
            planId: selectedPlan,
            paymentMethod: paymentMethodType,
            cycle: 0,
            autoRenewal: autoRenew,
            autoRenewalPaymentMethod: autoRenew ? paymentMethodType : void 0,
            couponCode: couponInfo?.code || void 0
          };
          const res = await updateSubscription(upgradeData);
          if (res.success) {
            message.success(t("upgrade-plan:messages.planChangeSuccess"));
            await refresh();
            onPlanChangeSuccess();
          } else {
            message.error(res.message || t("upgrade-plan:messages.createPlanChangeOrderFailed"));
          }
        } catch (error) {
          console.error(t("upgrade-plan:messages.createPlanChangeOrderFailed"), error);
          message.error(t("upgrade-plan:messages.createPlanChangeOrderFailed"));
        } finally {
          setLoading(false);
          setPaymentStep("method");
          setQrCodeValue("");
          setOrderNumber("");
          handleCancel();
        }
      } else {
        try {
          const upgradeData = {
            planId: selectedPlan,
            paymentMethod: paymentMethodType,
            cycle: 0,
            autoRenewal: autoRenew,
            autoRenewalPaymentMethod: autoRenew ? paymentMethodType : void 0,
            couponCode: couponInfo?.code || void 0
          };
          const res = await updateSubscription(upgradeData);
          if (res.success && res.data) {
            setQrCodeValue(res.data.qrCode || "");
            setOrderNumber(res.data.orderNumber || "");
            setOrderCurrency(res.data.currency || "");
            setOrderAmount(res.data.amount ?? 0);
            setCnyAmount(res.data.cnyAmount ?? null);
            setIsQrModalVisible(true);
            message.success(t("upgrade-plan:messages.planChangeRequestCreated"));
          } else {
            message.error(t("upgrade-plan:messages.createPlanChangeOrderFailed"));
          }
        } catch (error) {
          console.error(t("upgrade-plan:messages.createPlanChangeOrderFailed"), error);
          message.error(t("upgrade-plan:messages.createPlanChangeOrderFailed"));
        } finally {
          setLoading(false);
        }
      }
    } catch (error) {
      console.error(t("upgrade-plan:messages.processPlanChangeRequestFailed"), error);
      message.error(t("upgrade-plan:messages.processPlanChangeRequestFailed"));
      setLoading(false);
    } finally {
      payActionLockRef.current = false;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: [
        paymentStep === "method" && (isTierSelection ? t("upgrade-plan:tiers.selectTier", { defaultValue: "选择套餐类型" }) : t("upgrade-plan:changePlan.title")),
        paymentStep === "qr" && `${paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")}${t("upgrade-plan:changePlan.title").replace("选择变更支付方式", "套餐变更支付")}`,
        paymentStep === "wallet" && t("upgrade-plan:changePlan.walletChangeProcessing")
      ] }) }),
      open: visible,
      onOk: handleChangePlan,
      onCancel: handleCancel,
      okText: t("upgrade-plan:tiers.viewDetails", { defaultValue: "查看详情" }),
      cancelText: t("upgrade-plan:modal.cancel"),
      className: "change-plan-modal",
      width: 960,
      destroyOnHidden: true,
      okButtonProps: {
        className: "bg-primary hover:bg-primary-hover rounded-6 px-3 h-[30px] transition-colors duration-300",
        disabled: !selectedPlan || !selectedPay || loading
      },
      cancelButtonProps: {
        className: "border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 px-3 h-[30px] transition-colors duration-300"
      },
      confirmLoading: loading,
      styles: {
        header: CHANGE_PLAN_MODAL_STYLES.header,
        body: CHANGE_PLAN_MODAL_STYLES.body,
        footer: CHANGE_PLAN_MODAL_STYLES.footer
      },
      footer: paymentStep === "method" && !isTierSelection ? [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleCancel,
            className: "h-[30px] px-3 border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)]",
            style: CHANGE_PLAN_MODAL_STYLES.cancelButton,
            children: t("upgrade-plan:modal.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: handleChangePlan,
            className: "h-[30px] px-3 bg-primary hover:bg-primary-hover border-primary rounded-6",
            disabled: !selectedPlan || !selectedPay || loading,
            loading,
            style: CHANGE_PLAN_MODAL_STYLES.confirmButton,
            children: t("upgrade-plan:changePlan.confirmChange")
          },
          "ok"
        )
      ] : null,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          paymentStep === "method" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              !isTierSelection && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-xs font-semibold text-basic-light-7",
                  style: CHANGE_PLAN_MODAL_STYLES.sectionLabel,
                  children: t("upgrade-plan:changePlan.newPlan")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PlanTierPicker,
                {
                  plans,
                  selectedPlan,
                  currencySymbol,
                  onSelectPlan: setSelectedPlan,
                  onTierStepChange: setIsTierSelection
                }
              )
            ] }),
            !isTierSelection && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-xs font-semibold text-basic-light-7",
                    style: CHANGE_PLAN_MODAL_STYLES.sectionLabel,
                    children: t("upgrade-plan:modal.paymentMethod")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: getPayMethods$2(t).map((m) => {
                  const isSelected = selectedPay === m.name;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => setSelectedPay(m.name),
                      className: `relative flex-1 flex flex-col gap-1.5 px-4 py-2 rounded-8 cursor-pointer transition-all duration-200 overflow-visible ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: isSelected ? m.activeIcon : m.icon,
                            alt: m.name,
                            className: "w-full h-full object-contain"
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `text-xs ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                            style: CHANGE_PLAN_MODAL_STYLES.paymentMethodName,
                            children: m.name
                          }
                        ),
                        isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-4 h-4 bg-primary rounded-bl-[4px] flex items-center justify-center p-0.5 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                            stroke: "white",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ) }) })
                      ]
                    },
                    m.name
                  );
                }) }),
                selectedPay === t("upgrade-plan:modal.wallet") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-primary", style: CHANGE_PLAN_MODAL_STYLES.walletBalance, children: [
                  t("upgrade-plan:basicInfo.accountBalance").replace("账户", ""),
                  ":",
                  " ",
                  currencySymbol,
                  walletBalance.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "text-xs font-semibold text-basic-light-7 flex items-center gap-1",
                    style: CHANGE_PLAN_MODAL_STYLES.sectionLabel,
                    children: [
                      t("upgrade-plan:modal.coupon"),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("upgrade-plan:modal.couponTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuestionCircleIcon, alt: "", className: "w-3.5 h-3.5 cursor-pointer" }) })
                    ]
                  }
                ),
                couponInfo ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-2.5 bg-[#F0FFF4] border border-[#52C41A] rounded-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM5.6 10.5L2.1 7L3.08 6.02L5.6 8.53L10.92 3.21L11.9 4.2L5.6 10.5Z",
                          fill: "#52C41A"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#52C41A]", children: couponInfo.name })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-basic-light-6", children: [
                      t("upgrade-plan:modal.couponApplied"),
                      " ",
                      currencySymbol,
                      couponInfo.discount.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "link",
                      size: "small",
                      onClick: handleCancelCoupon,
                      className: "text-xs text-basic-light-5 hover:text-primary p-0",
                      children: t("upgrade-plan:modal.cancelUseCoupon")
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: t("upgrade-plan:modal.enterCoupon"),
                      value: coupon,
                      onChange: (e) => setCoupon(e.target.value),
                      className: "flex-1 h-[30px] rounded-8 border-basic-light-4",
                      disabled: couponValidating,
                      styles: {
                        input: CHANGE_PLAN_MODAL_STYLES.couponInput
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "primary",
                      className: "h-[30px] px-3 bg-primary hover:bg-primary-hover border-primary rounded-6",
                      style: CHANGE_PLAN_MODAL_STYLES.confirmButton,
                      onClick: handleValidateCoupon,
                      loading: couponValidating,
                      children: couponValidating ? t("upgrade-plan:modal.couponValidating") : t("upgrade-plan:modal.useCoupon")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-xs font-semibold text-basic-light-7",
                    style: CHANGE_PLAN_MODAL_STYLES.sectionLabel,
                    children: t("upgrade-plan:changePlan.detail")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-black", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changePlan.oldPlan") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#18191C]", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : currentSubscription?.plan && (() => {
                      const oldPlan = plans.find((p) => p.id === currentSubscription.plan);
                      return oldPlan ? t("upgrade-plan:modal.pricePerMonth", { price: oldPlan.total }) : t("upgrade-plan:changePlan.unknown");
                    })() })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-black", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changePlan.newPlan") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#18191C]", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : selectedPlan ? (() => {
                      const newPlan = plans.find((p) => p.id === selectedPlan);
                      return newPlan ? t("upgrade-plan:modal.pricePerMonth", { price: newPlan.total }) : t("upgrade-plan:changePlan.unknown");
                    })() : t("upgrade-plan:changePlan.notSelected") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-black", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changePlan.remainingDays") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#18191C]", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : previewData ? t("upgrade-plan:changePlan.days", { days: previewData.remainingDays }) : currentSubscription?.expiresAt ? (() => {
                      const expirationDate = new Date(currentSubscription.expiresAt);
                      const currentDate = /* @__PURE__ */ new Date();
                      const timeDiff = expirationDate.getTime() - currentDate.getTime();
                      const remainingDays = Math.max(
                        0,
                        Math.ceil(timeDiff / (1e3 * 3600 * 24))
                      );
                      return t("upgrade-plan:changePlan.days", { days: remainingDays });
                    })() : t("upgrade-plan:changePlan.unknown") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-basic-light-3" }),
                  couponInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#52C41A]", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: t("upgrade-plan:modal.couponDiscount") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[#52C41A]", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: [
                      "-",
                      currencySymbol,
                      " ",
                      couponInfo.discount.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-black", style: CHANGE_PLAN_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changePlan.amountToPay") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Tooltip,
                        {
                          title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem" }, children: t("upgrade-plan:changePlan.priceFormula") }),
                          placement: "top",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "svg",
                            {
                              width: "16",
                              height: "16",
                              viewBox: "0 0 16 16",
                              fill: "none",
                              style: { cursor: "help" },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6.67", stroke: "#222B45", strokeWidth: "1.5" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "path",
                                  {
                                    d: "M8 5.33V8.67",
                                    stroke: "#222B45",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "11.33", r: "0.67", fill: "#222B45" })
                              ]
                            }
                          )
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Checkbox,
                          {
                            checked: autoRenew,
                            onChange: (e) => setAutoRenew(e.target.checked),
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "text-[10px] text-basic-light-6",
                                style: CHANGE_PLAN_MODAL_STYLES.autoRenewText,
                                children: t("upgrade-plan:modal.autoRenew")
                              }
                            )
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Tooltip,
                          {
                            title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem" }, children: t("upgrade-plan:modal.autoRenewHint") }),
                            placement: "top",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "svg",
                              {
                                width: "12",
                                height: "12",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                style: { cursor: "help", marginLeft: "0.125rem" },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6.67", stroke: "#8F9BB3", strokeWidth: "1.5" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "path",
                                    {
                                      d: "M8 5.33V8.67",
                                      stroke: "#8F9BB3",
                                      strokeWidth: "1.5",
                                      strokeLinecap: "round"
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "11.33", r: "0.67", fill: "#8F9BB3" })
                                ]
                              }
                            )
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold text-primary", style: CHANGE_PLAN_MODAL_STYLES.amountToPay, children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        currencySymbol,
                        " ",
                        couponInfo ? couponInfo.finalAmount.toFixed(2) : (previewData?.totalAmount ?? calculatedPrice).toFixed(2)
                      ] }) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-[11px] text-basic-light-5 leading-4 whitespace-pre-line",
                      style: CHANGE_PLAN_MODAL_STYLES.tipText,
                      children: (() => {
                        const plan = plans.find((p) => p.id === selectedPlan);
                        const threshold = envLimits?.threshold ?? 200;
                        const lowMult = envLimits?.lowMultiplier ?? 100;
                        const highMult = envLimits?.highMultiplier ?? 1e3;
                        const multiplier = plan && (plan.browsers === 0 || plan.browsers <= threshold) ? lowMult : highMult;
                        const result = plan ? plan.browsers * multiplier : 0;
                        return t("upgrade-plan:modal.dailyOpenLimitNote", { multiplier, result });
                      })()
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          paymentStep === "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-gray-800 mb-2", children: t("upgrade-plan:changePlan.walletChangeProcessing") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-gray-600", children: t("upgrade-plan:changePlan.walletChangeProcessingHint") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-gray-600 mt-2", children: [
                t("upgrade-plan:modal.paymentAmount"),
                ": ",
                currencySymbol,
                calculatedPrice.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaymentQRModal,
          {
            visible: isQrModalVisible,
            onCancel: handlePaymentCancel,
            onSuccess: handlePaymentSuccess,
            qrCodeValue,
            orderNumber,
            paymentMethod: paymentMethod === "wallet" ? "alipay" : paymentMethod,
            amount: orderAmount,
            currency: orderCurrency,
            cnyAmount,
            title: t("upgrade-plan:changePlan.paymentTitle", {
              method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
            }),
            description: t("upgrade-plan:changePlan.paymentHint", {
              method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
            })
          }
        )
      ]
    }
  );
};
const getPayMethods$1 = (t) => [
  { name: t("upgrade-plan:modal.wallet"), icon: WalletPaySvg, activeIcon: WalletPayActiveSvg },
  { name: t("upgrade-plan:modal.alipay"), icon: AlipaySvg, activeIcon: AlipayActiveSvg },
  { name: t("upgrade-plan:modal.wechat"), icon: WxPaySvg, activeIcon: WxPayActiveSvg }
];
const ChangeTeamModal = ({
  visible,
  onCancel,
  currentSubscription,
  onTeamChangeSuccess
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const refresh = useInitialState((state) => state.refresh);
  const access = useAccess();
  const { plans: allPlans, currencySymbol, employeePricePerMonth } = usePricing();
  const plans = reactExports.useMemo(() => allPlans.filter((p) => p.id && p.id.startsWith("T")), [allPlans]);
  const [selectedPlan, setSelectedPlan] = reactExports.useState(null);
  const [employeeCount, setEmployeeCount] = reactExports.useState(1);
  const [selectedPay, setSelectedPay] = reactExports.useState(null);
  const findBestMatchingPlan = (count) => {
    const matchingPlan = plans.find((plan) => plan.employees >= count && plan.browsers === 0);
    return matchingPlan;
  };
  reactExports.useEffect(() => {
    const matchingPlan = findBestMatchingPlan(employeeCount);
    if (matchingPlan) {
      setSelectedPlan(matchingPlan.id);
    }
  }, [employeeCount]);
  reactExports.useEffect(() => {
    if (visible) {
      const matchingPlan = findBestMatchingPlan(employeeCount);
      if (matchingPlan) {
        setSelectedPlan(matchingPlan.id);
      }
    }
  }, [visible, employeeCount]);
  const [coupon, setCoupon] = reactExports.useState("");
  const [couponInfo, setCouponInfo] = reactExports.useState(null);
  const [couponValidating, setCouponValidating] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [orderNumber, setOrderNumber] = reactExports.useState("");
  const [orderCurrency, setOrderCurrency] = reactExports.useState("");
  const [orderAmount, setOrderAmount] = reactExports.useState(0);
  const [cnyAmount, setCnyAmount] = reactExports.useState(null);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("alipay");
  const [walletBalance, setWalletBalance] = reactExports.useState(0);
  const [paymentStep, setPaymentStep] = reactExports.useState("method");
  const [isQrModalVisible, setIsQrModalVisible] = reactExports.useState(false);
  const [calculatedPrice, setCalculatedPrice] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!selectedPlan || !currentSubscription) {
      setCalculatedPrice(0);
      return;
    }
    const newPlan = plans.find((p) => p.id === selectedPlan);
    if (!newPlan) {
      setCalculatedPrice(0);
      return;
    }
    const now = /* @__PURE__ */ new Date();
    const expiresAt = new Date(currentSubscription.expiresAt);
    const remainingMs = expiresAt.getTime() - now.getTime();
    const remainingDays = Math.max(0, Math.ceil(remainingMs / (1e3 * 60 * 60 * 24)));
    const dailyPricePerEmployee = employeePricePerMonth / 31;
    const proratedPrice = dailyPricePerEmployee * newPlan.employees * remainingDays;
    setCalculatedPrice(Math.round(proratedPrice * 100) / 100);
  }, [selectedPlan, currentSubscription, plans, employeePricePerMonth]);
  reactExports.useEffect(() => {
    const fetchBalance = async () => {
      try {
        const balanceRes = await getBalance();
        if (balanceRes.success) {
          const balance = parseFloat(balanceRes.data.balance) || 0;
          setWalletBalance(balance);
          setSelectedPay(
            (prev) => prev === null ? balance > 0 ? t("upgrade-plan:modal.wallet") : t("upgrade-plan:modal.alipay") : prev
          );
        }
      } catch (error) {
        console.error("获取钱包余额失败:", error);
        setSelectedPay((prev) => prev === null ? t("upgrade-plan:modal.alipay") : prev);
      }
    };
    fetchBalance();
  }, []);
  reactExports.useEffect(() => {
    setCouponInfo(null);
    setCoupon("");
  }, [employeeCount]);
  const handleValidateCoupon = async () => {
    if (!coupon.trim()) {
      message.warning(t("upgrade-plan:modal.couponEmpty"));
      return;
    }
    if (!selectedPlan) {
      message.warning(t("upgrade-plan:messages.selectPlanFirst"));
      return;
    }
    setCouponValidating(true);
    try {
      const res = await validateCoupon({
        code: coupon.trim(),
        planId: selectedPlan,
        cycle: 0
      });
      if (res.success && res.data) {
        setCouponInfo(res.data);
        message.success(t("upgrade-plan:modal.couponValidateSuccess"));
      } else {
        message.error(res.message || t("upgrade-plan:modal.couponValidateFailed"));
      }
    } catch {
      message.error(t("upgrade-plan:modal.couponValidateFailed"));
    } finally {
      setCouponValidating(false);
    }
  };
  const handleCancelCoupon = () => {
    setCouponInfo(null);
    setCoupon("");
  };
  const handlePaymentSuccess = async () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
    await refresh();
    onTeamChangeSuccess();
  };
  const handlePaymentCancel = () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
  };
  const handleCancel = () => {
    setEmployeeCount(1);
    setSelectedPlan(null);
    setSelectedPay(null);
    setCoupon("");
    setCouponInfo(null);
    setLoading(false);
    setQrCodeValue("");
    setOrderNumber("");
    setPaymentStep("method");
    setIsQrModalVisible(false);
    setCalculatedPrice(0);
    onCancel();
  };
  const handleChangePlan = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      if (!currentSubscription) {
        message.warning(t("upgrade-plan:messages.subscriptionInfoIncomplete"));
        return;
      }
      if (!selectedPlan) {
        message.warning(t("upgrade-plan:messages.selectPlanFirst"));
        return;
      }
      if (!selectedPay) {
        message.warning(t("upgrade-plan:messages.selectPaymentMethod"));
        return;
      }
      if (!access.permissions.billingPay) {
        message.warning(t("upgrade-plan:messages.onlySuperAdminCanPay"));
        return;
      }
      setLoading(true);
      try {
        let paymentMethodType = "alipay";
        if (selectedPay === t("upgrade-plan:modal.wallet")) {
          paymentMethodType = "wallet";
        } else if (selectedPay === t("upgrade-plan:modal.wechat")) {
          paymentMethodType = "wechat";
        } else if (selectedPay === t("upgrade-plan:modal.alipay")) {
          paymentMethodType = "alipay";
        }
        setPaymentMethod(paymentMethodType);
        const plan = plans.find((p) => p.id === selectedPlan);
        if (!plan) {
          message.error(t("upgrade-plan:messages.planNotFound"));
          setLoading(false);
          return;
        }
        const expiresAt = currentSubscription?.expiresAt;
        let remainingDays = 31;
        if (expiresAt) {
          const expirationDate = new Date(expiresAt);
          const currentDate = /* @__PURE__ */ new Date();
          const timeDiff = expirationDate.getTime() - currentDate.getTime();
          remainingDays = Math.max(0, Math.ceil(timeDiff / (1e3 * 3600 * 24)));
        }
        const dailyNew = plan.price / 31;
        const proratedPrice = dailyNew * remainingDays;
        const calculatedPrice2 = parseFloat(proratedPrice.toFixed(2));
        const amountToPay = couponInfo ? couponInfo.finalAmount : calculatedPrice2;
        if (paymentMethodType === "wallet" && amountToPay > walletBalance) {
          message.error(
            t("upgrade-plan:messages.walletBalanceInsufficient", {
              balance: walletBalance.toFixed(2),
              required: amountToPay.toFixed(2)
            })
          );
          setLoading(false);
          return;
        }
        if (paymentMethodType === "wallet") {
          const confirmed = await new Promise((resolve) => {
            Modal.confirm({
              title: t("common:messages.notice", { defaultValue: "提示" }),
              content: `将从钱包扣除 ${currencySymbol}${amountToPay.toFixed(2)}，确认继续支付？`,
              centered: true,
              okText: t("common:actions.confirm", {
                defaultValue: t("upgrade-plan:modal.confirm")
              }),
              cancelText: t("common:actions.cancel", {
                defaultValue: t("upgrade-plan:modal.cancel")
              }),
              onOk: () => resolve(true),
              onCancel: () => resolve(false)
            });
          });
          if (!confirmed) {
            setLoading(false);
            return;
          }
          try {
            const res = await addAdditionalEmployees({
              additionalEmployees: employeeCount,
              paymentMethod: paymentMethodType,
              couponCode: couponInfo?.code || void 0
            });
            if (res.success) {
              message.success(t("upgrade-plan:messages.employeeIncreaseSuccess"));
              await refresh();
              onTeamChangeSuccess();
            } else {
              message.error(res.message || t("upgrade-plan:messages.employeeIncreaseFailed"));
            }
          } catch (error) {
            console.error("员工数量增加失败:", error);
            message.error(t("upgrade-plan:messages.employeeIncreaseFailed"));
          } finally {
            setLoading(false);
            setPaymentStep("method");
            setQrCodeValue("");
            setOrderNumber("");
            handleCancel();
          }
        } else {
          try {
            const res = await addAdditionalEmployees({
              additionalEmployees: employeeCount,
              paymentMethod: paymentMethodType,
              couponCode: couponInfo?.code || void 0
            });
            if (res.success && res.data) {
              setQrCodeValue(res.data.qrCode || "");
              setOrderNumber(res.data.orderNumber || "");
              setOrderCurrency(res.data.currency || "");
              setOrderAmount(res.data.amount ?? 0);
              setCnyAmount(res.data.cnyAmount ?? null);
              setIsQrModalVisible(true);
              message.success(t("upgrade-plan:messages.employeeIncreaseRequestCreated"));
            } else {
              message.error(t("upgrade-plan:messages.createEmployeeIncreaseOrderFailed"));
            }
          } catch (error) {
            console.error("创建员工增加订单失败:", error);
            message.error(t("upgrade-plan:messages.createEmployeeIncreaseOrderFailed"));
          } finally {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error("处理套餐变更请求失败:", error);
        message.error(t("upgrade-plan:messages.processPlanChangeRequestFailed"));
        setLoading(false);
      }
    } finally {
      payActionLockRef.current = false;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: [
        paymentStep === "method" && t("upgrade-plan:changeEmployee.title"),
        paymentStep === "qr" && t("upgrade-plan:changeEmployee.paymentTitle", {
          method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
        }),
        paymentStep === "wallet" && t("upgrade-plan:changeEmployee.walletPayment")
      ] }) }),
      open: visible,
      onOk: handleChangePlan,
      onCancel: handleCancel,
      okText: t("upgrade-plan:changeEmployee.confirmChange"),
      cancelText: t("upgrade-plan:modal.cancel"),
      className: "change-team-modal",
      width: 715,
      destroyOnHidden: true,
      okButtonProps: {
        className: "bg-primary hover:bg-primary-hover rounded-6 px-4 h-[38px] transition-colors duration-300",
        disabled: !selectedPlan || !selectedPay || loading
      },
      cancelButtonProps: {
        className: "border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 px-4 h-[38px] transition-colors duration-300"
      },
      confirmLoading: loading,
      styles: {
        header: CHANGE_TEAM_MODAL_STYLES.header,
        body: CHANGE_TEAM_MODAL_STYLES.body,
        footer: CHANGE_TEAM_MODAL_STYLES.footer
      },
      footer: paymentStep === "method" ? [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleCancel,
            className: "h-[38px] px-4 border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)]",
            style: CHANGE_TEAM_MODAL_STYLES.cancelButton,
            children: t("upgrade-plan:modal.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: handleChangePlan,
            className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
            disabled: !selectedPlan || !selectedPay || loading,
            loading,
            style: CHANGE_TEAM_MODAL_STYLES.confirmButton,
            children: t("upgrade-plan:changeEmployee.confirmChange")
          },
          "ok"
        )
      ] : null,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
          paymentStep === "method" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-sm font-semibold text-basic-light-7",
                  style: CHANGE_TEAM_MODAL_STYLES.sectionLabel,
                  children: t("upgrade-plan:changeEmployee.cycle")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-9", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-sm text-basic-light-5",
                    style: CHANGE_TEAM_MODAL_STYLES.employeeLabel,
                    children: t("upgrade-plan:changeEmployee.employeeCount")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TypedInputNumber,
                    {
                      min: 1,
                      max: 5e3,
                      value: employeeCount,
                      onChange: (value) => setEmployeeCount(value || 1),
                      className: "w-[90px] h-8",
                      controls: {
                        upIcon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "▲" }),
                        downIcon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "▼" })
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm text-basic-light-5",
                      style: CHANGE_TEAM_MODAL_STYLES.employeeLabel,
                      children: t("upgrade-plan:changeEmployee.person")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm text-black w-[70px]",
                      style: CHANGE_TEAM_MODAL_STYLES.priceLabel,
                      children: t("upgrade-plan:changeEmployee.planPrice")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-base font-bold text-[#18191C]",
                      style: CHANGE_TEAM_MODAL_STYLES.priceValue,
                      children: t("upgrade-plan:modal.pricePerMonth", {
                        price: `${currencySymbol}${employeePricePerMonth}`
                      })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-black", style: CHANGE_TEAM_MODAL_STYLES.priceLabel, children: t("upgrade-plan:changeEmployee.amountToPay") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-base font-bold text-primary",
                      style: CHANGE_TEAM_MODAL_STYLES.priceValue,
                      children: [
                        currencySymbol,
                        " ",
                        calculatedPrice.toFixed(2)
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-sm font-semibold text-basic-light-7",
                  style: CHANGE_TEAM_MODAL_STYLES.sectionLabel,
                  children: t("upgrade-plan:modal.paymentMethod")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: getPayMethods$1(t).map((m) => {
                const isSelected = selectedPay === m.name;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setSelectedPay(m.name),
                    className: `relative flex-1 flex flex-col gap-2 px-6 py-3 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: isSelected ? m.activeIcon : m.icon,
                          alt: m.name,
                          className: "w-full h-full object-contain"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `text-sm ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: CHANGE_TEAM_MODAL_STYLES.paymentMethodName,
                          children: m.name
                        }
                      ),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-0 right-0 w-4 h-4 bg-primary flex items-center justify-center p-0.5",
                          style: CHANGE_TEAM_MODAL_STYLES.checkIconContainer,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  },
                  m.name
                );
              }) }),
              selectedPay === t("upgrade-plan:modal.wallet") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-sm text-primary",
                  style: CHANGE_TEAM_MODAL_STYLES.walletBalance,
                  children: [
                    t("upgrade-plan:basicInfo.accountBalance").replace("账户", ""),
                    ": ",
                    currencySymbol,
                    walletBalance.toFixed(2)
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-sm font-semibold text-basic-light-7 flex items-center gap-1",
                  style: CHANGE_TEAM_MODAL_STYLES.sectionLabel,
                  children: [
                    t("upgrade-plan:modal.coupon"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("upgrade-plan:modal.couponTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuestionCircleIcon, alt: "", className: "w-3.5 h-3.5 cursor-pointer" }) })
                  ]
                }
              ),
              couponInfo ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-2.5 bg-[#F0FFF4] border border-[#52C41A] rounded-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM5.6 10.5L2.1 7L3.08 6.02L5.6 8.53L10.92 3.21L11.9 4.2L5.6 10.5Z",
                        fill: "#52C41A"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-[#52C41A]", children: couponInfo.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-basic-light-6", children: [
                    t("upgrade-plan:modal.couponApplied"),
                    " ",
                    currencySymbol,
                    couponInfo.discount.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "link",
                    size: "small",
                    onClick: handleCancelCoupon,
                    className: "text-xs text-basic-light-5 hover:text-primary p-0",
                    children: t("upgrade-plan:modal.cancelUseCoupon")
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: t("upgrade-plan:modal.enterCoupon"),
                    value: coupon,
                    onChange: (e) => setCoupon(e.target.value),
                    className: "flex-1 h-[38px] rounded-8 border-basic-light-4",
                    disabled: couponValidating,
                    styles: {
                      input: CHANGE_TEAM_MODAL_STYLES.couponInput
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "primary",
                    className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
                    style: CHANGE_TEAM_MODAL_STYLES.confirmButton,
                    onClick: handleValidateCoupon,
                    loading: couponValidating,
                    children: couponValidating ? t("upgrade-plan:modal.couponValidating") : t("upgrade-plan:modal.useCoupon")
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-sm font-semibold text-basic-light-7",
                  style: CHANGE_TEAM_MODAL_STYLES.sectionLabel,
                  children: t("upgrade-plan:changeEmployee.detail")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-black", style: CHANGE_TEAM_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changeEmployee.discount") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm font-semibold text-primary",
                      style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                      children: t("upgrade-plan:changeEmployee.noDiscount")
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-black", style: CHANGE_TEAM_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changeEmployee.remainingDays") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm text-[#18191C]",
                      style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                      children: currentSubscription?.expiresAt ? (() => {
                        const expirationDate = new Date(currentSubscription.expiresAt);
                        const currentDate = /* @__PURE__ */ new Date();
                        const timeDiff = expirationDate.getTime() - currentDate.getTime();
                        const remainingDays = Math.max(
                          0,
                          Math.ceil(timeDiff / (1e3 * 3600 * 24))
                        );
                        return t("upgrade-plan:changePlan.days", { days: remainingDays });
                      })() : t("upgrade-plan:changePlan.unknown")
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-basic-light-3" }),
                couponInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm text-black",
                        style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                        children: t("upgrade-plan:modal.originalAmount")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-sm text-[#18191C]",
                        style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                        children: [
                          currencySymbol,
                          " ",
                          calculatedPrice.toFixed(2)
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm text-[#52C41A]",
                        style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                        children: t("upgrade-plan:modal.couponDiscount")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-sm text-[#52C41A]",
                        style: CHANGE_TEAM_MODAL_STYLES.detailLabel,
                        children: [
                          "-",
                          currencySymbol,
                          " ",
                          couponInfo.discount.toFixed(2)
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-black", style: CHANGE_TEAM_MODAL_STYLES.detailLabel, children: t("upgrade-plan:changeEmployee.totalAmount") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-2xl font-bold text-primary",
                      style: CHANGE_TEAM_MODAL_STYLES.totalAmount,
                      children: [
                        currencySymbol,
                        couponInfo ? couponInfo.finalAmount.toFixed(2) : calculatedPrice.toFixed(2)
                      ]
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          paymentStep === "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-lg font-medium text-gray-800 mb-2", children: t("upgrade-plan:changeEmployee.processing") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-gray-600", children: t("upgrade-plan:changeEmployee.processingHint") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-gray-600 mt-2", children: [
                t("upgrade-plan:paymentQR.paymentAmount"),
                ": ",
                currencySymbol,
                calculatedPrice.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaymentQRModal,
          {
            visible: isQrModalVisible,
            onCancel: handlePaymentCancel,
            onSuccess: handlePaymentSuccess,
            qrCodeValue,
            orderNumber,
            paymentMethod: paymentMethod === "wallet" ? "alipay" : paymentMethod,
            amount: orderAmount,
            currency: orderCurrency,
            cnyAmount,
            title: t("upgrade-plan:changeEmployee.paymentTitle", {
              method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
            }),
            description: t("upgrade-plan:changeEmployee.paymentHint", {
              method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
            })
          }
        )
      ]
    }
  );
};
const getPayMethods = (t) => [
  { name: t("upgrade-plan:modal.wallet"), icon: WalletPaySvg, activeIcon: WalletPayActiveSvg },
  { name: t("upgrade-plan:modal.alipay"), icon: AlipaySvg, activeIcon: AlipayActiveSvg },
  { name: t("upgrade-plan:modal.wechat"), icon: WxPaySvg, activeIcon: WxPayActiveSvg }
];
const cycles = [1, 3, 6, 12];
const UpgradeModal = ({
  visible,
  onCancel,
  currentSubscription,
  onUpgradeSuccess,
  initialPlanId = null
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const refresh = useInitialState((state) => state.refresh);
  const access = useAccess();
  const { basePlans, getDiscount, calculatePlanPrice, plans, currencySymbol, envLimits } = usePricing();
  const [selectedPlan, setSelectedPlan] = reactExports.useState(null);
  const [selectedPay, setSelectedPay] = reactExports.useState(null);
  const [selectedCycle, setSelectedCycle] = reactExports.useState(1);
  const [coupon, setCoupon] = reactExports.useState("");
  const [couponInfo, setCouponInfo] = reactExports.useState(null);
  const [couponValidating, setCouponValidating] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [isPaymentModalVisible, setIsPaymentModalVisible] = reactExports.useState(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [paymentChecked, setPaymentChecked] = reactExports.useState(false);
  const [orderNumber, setOrderNumber] = reactExports.useState("");
  const [orderCnyAmount, setOrderCnyAmount] = reactExports.useState(null);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("alipay");
  const [walletBalance, setWalletBalance] = reactExports.useState(0);
  const [paymentStep, setPaymentStep] = reactExports.useState("method");
  const [autoRenew, setAutoRenew] = reactExports.useState(false);
  const [localCurrentSubscription, setLocalCurrentSubscription] = reactExports.useState(
    null
  );
  const [isTierSelection, setIsTierSelection] = reactExports.useState(true);
  const [previewData, setPreviewData] = reactExports.useState(null);
  const [previewLoading, setPreviewLoading] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (currentSubscription) {
      setLocalCurrentSubscription(currentSubscription);
    }
  }, [currentSubscription]);
  reactExports.useEffect(() => {
    if (!visible || basePlans.length === 0) {
      return;
    }
    if (initialPlanId && basePlans.some((plan2) => plan2.id === initialPlanId)) {
      setSelectedPlan(initialPlanId);
      return;
    }
    setSelectedPlan(
      (prev) => prev && basePlans.some((plan2) => plan2.id === prev) ? prev : basePlans[0].id
    );
  }, [visible, initialPlanId, basePlans]);
  const plan = basePlans.find((p) => p.id === selectedPlan);
  const basePrice = plan ? (plan.price || 0) * selectedCycle : 0;
  const discountedPrice = plan ? calculatePlanPrice(plan.id, selectedCycle) : basePrice;
  const displayFinalPrice = previewData?.finalPrice ?? discountedPrice;
  const price = couponInfo ? couponInfo.finalAmount : displayFinalPrice;
  reactExports.useEffect(() => {
    setCouponInfo(null);
    setCoupon("");
  }, [selectedPlan, selectedCycle]);
  reactExports.useEffect(() => {
    const fetchPreview = async () => {
      if (!selectedPlan || !selectedCycle) {
        setPreviewData(null);
        return;
      }
      setPreviewLoading(true);
      try {
        const res = await getOrderPreview({
          planId: selectedPlan,
          cycle: selectedCycle,
          currency: "CNY"
        });
        if (res.success && res.data) {
          setPreviewData(res.data);
        }
      } catch (error) {
        console.error("获取预览数据失败:", error);
      } finally {
        setPreviewLoading(false);
      }
    };
    if (visible && selectedPlan && selectedCycle) {
      fetchPreview();
    }
  }, [visible, selectedPlan, selectedCycle]);
  const handleValidateCoupon = async () => {
    if (!coupon.trim()) {
      message.warning(t("upgrade-plan:modal.couponEmpty"));
      return;
    }
    if (!selectedPlan) {
      message.warning(t("upgrade-plan:messages.selectPlanFirst"));
      return;
    }
    setCouponValidating(true);
    try {
      const res = await validateCoupon({
        code: coupon.trim(),
        planId: selectedPlan,
        cycle: selectedCycle
      });
      if (res.success && res.data) {
        setCouponInfo(res.data);
        message.success(t("upgrade-plan:modal.couponValidateSuccess"));
      } else {
        message.error(res.message || t("upgrade-plan:modal.couponValidateFailed"));
      }
    } catch (error) {
      message.error(t("upgrade-plan:modal.couponValidateFailed"));
    } finally {
      setCouponValidating(false);
    }
  };
  const handleCancelCoupon = () => {
    setCouponInfo(null);
    setCoupon("");
  };
  reactExports.useEffect(() => {
    const fetchBalance = async () => {
      try {
        const balanceRes = await getBalance();
        if (balanceRes.success) {
          const balance = parseFloat(balanceRes.data.balance) || 0;
          setWalletBalance(balance);
          setSelectedPay(
            (prev) => prev === null ? balance > 0 ? t("upgrade-plan:modal.wallet") : t("upgrade-plan:modal.alipay") : prev
          );
        }
      } catch {
        setSelectedPay((prev) => prev === null ? t("upgrade-plan:modal.alipay") : prev);
      }
    };
    fetchBalance();
  }, []);
  reactExports.useEffect(() => {
    if (orderNumber && orderNumber.trim() !== "") {
      setPaymentChecked(false);
    }
  }, [orderNumber]);
  reactExports.useEffect(() => {
    let intervalId = null;
    const shouldStartPolling = isPaymentModalVisible && paymentStep === "qr" && !paymentChecked && orderNumber && orderNumber.trim() !== "";
    if (shouldStartPolling) {
      const checkStatus = async () => {
        try {
          const res = await getPaymentStatus(orderNumber);
          if (res.success && res.data.status === "paid") {
            message.success(t("upgrade-plan:messages.paymentSuccess"));
            setIsPaymentModalVisible(false);
            setPaymentStep("method");
            setPaymentChecked(true);
            setOrderNumber("");
            if (intervalId) {
              clearInterval(intervalId);
            }
            await refresh();
            const subscriptionRes = await getCurrentSubscription();
            if (subscriptionRes.success) {
              const subscription = subscriptionRes.data.subscription || null;
              setLocalCurrentSubscription(subscription);
            }
          }
        } catch (error) {
        }
      };
      checkStatus();
      intervalId = setInterval(checkStatus, 3e3);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [
    isPaymentModalVisible,
    paymentStep,
    paymentChecked,
    orderNumber,
    refresh,
    localCurrentSubscription
  ]);
  const handleSubscribe = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      if (!selectedPlan) {
        message.warning(t("upgrade-plan:messages.selectPlanFirst"));
        return;
      }
      if (!selectedPay) {
        message.warning(t("upgrade-plan:messages.selectPaymentMethod"));
        return;
      }
      if (!access.permissions.billingPay) {
        message.warning(t("upgrade-plan:messages.onlySuperAdminCanPay"));
        return;
      }
      const selectedPlanData = plans.find((p) => p.id === selectedPlan);
      if (!selectedPlanData) {
        message.warning(t("upgrade-plan:messages.invalidPlanInfo"));
        return;
      }
      let paymentMethodType = "alipay";
      if (selectedPay === t("upgrade-plan:modal.wallet")) {
        paymentMethodType = "wallet";
      } else if (selectedPay === t("upgrade-plan:modal.wechat")) {
        paymentMethodType = "wechat";
      } else if (selectedPay === t("upgrade-plan:modal.alipay")) {
        paymentMethodType = "alipay";
      }
      setPaymentMethod(paymentMethodType);
      if (paymentMethodType === "wallet" && price > walletBalance) {
        message.error(
          t("upgrade-plan:messages.walletBalanceInsufficient", {
            balance: walletBalance.toFixed(2),
            required: price.toFixed(2)
          })
        );
        return;
      }
      if (paymentMethodType === "wallet") {
        const confirmed = await new Promise((resolve) => {
          Modal.confirm({
            title: t("common:messages.notice", { defaultValue: "提示" }),
            content: `将从钱包扣除 ${currencySymbol}${price.toFixed(2)}，确认继续支付？`,
            centered: true,
            okText: t("common:actions.confirm", { defaultValue: t("upgrade-plan:modal.confirm") }),
            cancelText: t("common:actions.cancel", {
              defaultValue: t("upgrade-plan:modal.cancel")
            }),
            onOk: () => resolve(true),
            onCancel: () => resolve(false)
          });
        });
        if (!confirmed) return;
        setLoading(true);
        setPaymentStep("wallet");
        setIsPaymentModalVisible(true);
        try {
          const createOrderData = {
            planId: selectedPlanData.id,
            cycle: selectedCycle,
            paymentMethod: paymentMethodType,
            autoRenewal: autoRenew,
            autoRenewalPaymentMethod: autoRenew ? paymentMethodType : void 0,
            couponCode: couponInfo?.code || void 0
          };
          const res = await createPayment(createOrderData);
          if (res.success) {
            message.success(t("messages.subscriptionSuccess"));
            await refresh();
            const subscriptionRes = await getCurrentSubscription();
            if (subscriptionRes.success) {
              const subscription = subscriptionRes.data.subscription || null;
              setLocalCurrentSubscription(subscription);
            }
            try {
              const balanceRes = await getBalance();
              if (balanceRes.success) {
                setWalletBalance(parseFloat(balanceRes.data.balance) || 0);
              }
            } catch (error) {
            }
            onUpgradeSuccess();
          } else {
            message.error(res.message || t("upgrade-plan:messages.subscriptionFailed"));
          }
        } catch (error) {
          message.error(t("upgrade-plan:messages.createSubscriptionOrderFailed"));
        } finally {
          setLoading(false);
          setIsPaymentModalVisible(false);
        }
      } else {
        setLoading(true);
        setPaymentStep("qr");
        setIsPaymentModalVisible(true);
        try {
          let res;
          if (localCurrentSubscription && localCurrentSubscription.plan !== "free") {
            const upgradeData = {
              planId: selectedPlanData.id,
              cycle: selectedCycle,
              paymentMethod: paymentMethodType,
              autoRenewal: autoRenew,
              autoRenewalPaymentMethod: autoRenew ? paymentMethodType : void 0,
              couponCode: couponInfo?.code || void 0
            };
            res = await updateSubscription(upgradeData);
          } else {
            const createOrderData = {
              planId: selectedPlanData.id,
              cycle: selectedCycle,
              paymentMethod: paymentMethodType,
              autoRenewal: autoRenew,
              autoRenewalPaymentMethod: autoRenew ? paymentMethodType : void 0,
              couponCode: couponInfo?.code || void 0
            };
            res = await createPayment(createOrderData);
          }
          if (res.success && res.data) {
            setQrCodeValue(res.data.qrCode || "");
            setOrderNumber(res.data.orderNumber || "");
            setOrderCnyAmount(res.data.cnyAmount ?? res.data.amount ?? null);
            setPaymentChecked(false);
            message.success(t("messages.subscriptionRequestCreated"));
          } else {
            message.error(res.message || t("messages.createSubscriptionOrderFailed"));
          }
        } catch (error) {
          message.error(t("messages.createSubscriptionOrderFailed"));
        } finally {
          setLoading(false);
        }
      }
    } finally {
      payActionLockRef.current = false;
    }
  };
  const handleCancel = () => {
    onCancel();
    setSelectedPlan(null);
    setSelectedPay(null);
    setSelectedCycle(1);
    setCoupon("");
    setCouponInfo(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-basic-light-10 leading-5", children: isTierSelection ? t("upgrade-plan:tiers.selectTier", { defaultValue: "选择套餐类型" }) : t("upgrade-plan:changeTeam.title") }) }),
      open: visible,
      onCancel: handleCancel,
      footer: null,
      width: 960,
      className: "renewal-modal",
      destroyOnHidden: true,
      styles: {
        header: MODAL_STYLES.header,
        body: MODAL_STYLES.body,
        footer: MODAL_STYLES.footer
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
          !isTierSelection && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-basic-light-7", style: FONT_STYLES.label, children: t("upgrade-plan:modal.selectPlan") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlanTierPicker,
            {
              plans: basePlans,
              selectedPlan,
              currencySymbol,
              onSelectPlan: setSelectedPlan,
              onTierStepChange: setIsTierSelection
            }
          )
        ] }),
        !isTierSelection && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-basic-light-7", style: FONT_STYLES.label, children: t("upgrade-plan:modal.selectCycle") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: cycles.map((cycle) => {
              const discount = getDiscount(cycle);
              const originalPrice = (plan?.price || 0) * cycle;
              const discountedPrice2 = Math.round(originalPrice * discount);
              const isSelected = selectedCycle === cycle;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  onClick: () => setSelectedCycle(cycle),
                  className: `relative flex-1 flex flex-col gap-1.5 p-2 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `text-xs font-semibold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                        style: CYCLE_STYLES.cycleLabel,
                        children: t("upgrade-plan:modal.months", { count: cycle })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "text-[10px] font-medium text-basic-light-4 line-through h-3",
                          style: {
                            ...CYCLE_STYLES.originalPrice,
                            visibility: discount < 1 ? "visible" : "hidden"
                          },
                          children: [
                            currencySymbol,
                            " ",
                            originalPrice
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: `text-xs font-bold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: CYCLE_STYLES.discountedPrice,
                          children: [
                            currencySymbol,
                            " ",
                            discountedPrice2
                          ]
                        }
                      )
                    ] }),
                    discount < 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute -top-px -right-px bg-[#EDEDFF] rounded-bl-[5px] px-1 py-px",
                        style: CYCLE_STYLES.discountBadge,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: "text-[10px] font-semibold text-primary",
                            style: CYCLE_STYLES.discountText,
                            children: [
                              discount * 10,
                              "折"
                            ]
                          }
                        )
                      }
                    )
                  ]
                },
                cycle
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-xs font-semibold text-basic-light-7",
                style: { fontFamily: "PingFang SC", lineHeight: "1.125rem" },
                children: t("upgrade-plan:modal.paymentMethod")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: getPayMethods(t).map((m) => {
                const isSelected = selectedPay === m.name;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setSelectedPay(m.name),
                    className: `relative flex-1 flex flex-col gap-1.5 px-4 py-2 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: isSelected ? m.activeIcon : m.icon,
                          alt: m.name,
                          className: "w-full h-full object-contain"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `text-xs ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: PAYMENT_METHOD_STYLES.name,
                          children: m.name
                        }
                      ),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-0 right-0 w-4 h-4 bg-primary flex items-center justify-center p-0.5",
                          style: PAYMENT_METHOD_STYLES.checkIcon,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  },
                  m.name
                );
              }) }),
              selectedPay === t("upgrade-plan:modal.wallet") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-primary", style: PAYMENT_METHOD_STYLES.walletBalance, children: [
                t("upgrade-plan:basicInfo.accountBalance").replace("账户", ""),
                ":",
                " ",
                currencySymbol,
                walletBalance.toFixed(2)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-xs font-semibold text-basic-light-7 flex items-center gap-1",
                style: FONT_STYLES.label,
                children: [
                  t("upgrade-plan:modal.coupon"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("upgrade-plan:modal.couponTooltip"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuestionCircleIcon, alt: "", className: "w-3.5 h-3.5 cursor-pointer" }) })
                ]
              }
            ),
            couponInfo ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-2.5 bg-[#F0FFF4] border border-[#52C41A] rounded-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M7 0C3.13 0 0 3.13 0 7C0 10.87 3.13 14 7 14C10.87 14 14 10.87 14 7C14 3.13 10.87 0 7 0ZM5.6 10.5L2.1 7L3.08 6.02L5.6 8.53L10.92 3.21L11.9 4.2L5.6 10.5Z",
                      fill: "#52C41A"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-[#52C41A]", children: couponInfo.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-basic-light-6", children: [
                  t("upgrade-plan:modal.couponApplied"),
                  " ",
                  currencySymbol,
                  couponInfo.discount.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "link",
                  size: "small",
                  onClick: handleCancelCoupon,
                  className: "text-xs text-basic-light-5 hover:text-primary p-0",
                  children: t("upgrade-plan:modal.cancelUseCoupon")
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t("upgrade-plan:modal.enterCoupon"),
                  value: coupon,
                  onChange: (e) => setCoupon(e.target.value),
                  className: "flex-1 h-[30px] rounded-8 border-basic-light-4",
                  disabled: couponValidating,
                  styles: {
                    input: {
                      fontFamily: "PingFang SC",
                      fontSize: "0.75rem",
                      lineHeight: "1.125rem",
                      color: "var(--app-text-muted)"
                    }
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "primary",
                  className: "h-[30px] px-3 bg-primary hover:bg-primary-hover border-primary rounded-6",
                  style: BUTTON_STYLES.primary,
                  onClick: handleValidateCoupon,
                  loading: couponValidating,
                  children: couponValidating ? t("upgrade-plan:modal.couponValidating") : t("upgrade-plan:modal.useCoupon")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-basic-light-3" }),
            couponInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-basic-light-6", children: t("upgrade-plan:modal.couponDiscount") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[#52C41A] font-medium", children: [
                "-",
                currencySymbol,
                couponInfo.discount.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-basic-light-6 leading-4", children: t("upgrade-plan:modal.amountToPay") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem" }, children: t("upgrade-plan:modal.priceFormula") }),
                    placement: "top",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 16 16",
                        fill: "none",
                        style: { cursor: "help" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6.67", stroke: "#222B45", strokeWidth: "1.5" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M8 5.33V8.67",
                              stroke: "#222B45",
                              strokeWidth: "1.5",
                              strokeLinecap: "round"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "11.33", r: "0.67", fill: "#222B45" })
                        ]
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Checkbox, { checked: autoRenew, onChange: (e) => setAutoRenew(e.target.checked), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[10px] text-basic-light-6",
                      style: PRICE_DETAIL_STYLES.autoRenew,
                      children: t("upgrade-plan:modal.autoRenew")
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem" }, children: t("upgrade-plan:modal.autoRenewHint") }),
                      placement: "top",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "12",
                          height: "12",
                          viewBox: "0 0 16 16",
                          fill: "none",
                          style: { cursor: "help", marginLeft: "0.125rem" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "8", r: "6.67", stroke: "#8F9BB3", strokeWidth: "1.5" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M8 5.33V8.67",
                                stroke: "#8F9BB3",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8", cy: "11.33", r: "0.67", fill: "#8F9BB3" })
                          ]
                        }
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-lg font-bold text-primary leading-[24px]",
                    style: PRICE_DETAIL_STYLES.finalPrice,
                    children: previewLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : `${currencySymbol} ${price.toFixed(2)}`
                  }
                ) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "text-[11px] text-basic-light-5 leading-4 whitespace-pre-line",
                style: PRICE_DETAIL_STYLES.note,
                children: [
                  (() => {
                    const threshold = envLimits?.threshold ?? 200;
                    const lowMult = envLimits?.lowMultiplier ?? 100;
                    const highMult = envLimits?.highMultiplier ?? 1e3;
                    const multiplier = plan && (plan.browsers === 0 || plan.browsers <= threshold) ? lowMult : highMult;
                    const result = plan ? plan.browsers * multiplier : 0;
                    return t("upgrade-plan:modal.dailyOpenLimitNote", { multiplier, result });
                  })(),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  price >= 2e3 ? t("upgrade-plan:modal.deploymentNotice.premium") : t("upgrade-plan:modal.deploymentNotice.default")
                ]
              }
            )
          ] })
        ] }),
        !isTierSelection && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleCancel,
              className: "h-[30px] px-3 border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6",
              style: BUTTON_STYLES.cancel,
              children: t("upgrade-plan:modal.cancel")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "primary",
              onClick: handleSubscribe,
              className: "h-[30px] px-3 bg-primary hover:bg-primary-hover border-primary rounded-6",
              style: BUTTON_STYLES.primary,
              disabled: localCurrentSubscription?.plan !== "free" && !selectedPlan,
              loading,
              children: t("upgrade-plan:modal.confirmSubscribe")
            }
          )
        ] }),
        paymentMethod !== "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaymentQRModal,
          {
            visible: isPaymentModalVisible && paymentStep === "qr",
            onCancel: () => {
              setIsPaymentModalVisible(false);
              setPaymentStep("method");
            },
            onSuccess: async () => {
              setIsPaymentModalVisible(false);
              setPaymentStep("method");
              setOrderNumber("");
              await refresh();
              const subscriptionRes = await getCurrentSubscription();
              if (subscriptionRes.success) {
                setLocalCurrentSubscription(subscriptionRes.data.subscription || null);
              }
              onUpgradeSuccess();
            },
            qrCodeValue,
            orderNumber,
            paymentMethod: paymentMethod === "alipay" ? "alipay" : "wechat",
            amount: price,
            cnyAmount: orderCnyAmount
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            title: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: "16px",
                  borderBottom: "1px solid #eee"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "var(--app-text-primary)"
                    },
                    children: [
                      t("upgrade-plan:modal.wallet"),
                      localCurrentSubscription && localCurrentSubscription.plan !== "free" ? t("upgrade-plan:modal.actions.upgrade") : t("upgrade-plan:modal.actions.subscribe"),
                      t("upgrade-plan:modal.paymentMethod").replace("支付方式", "支付")
                    ]
                  }
                )
              }
            ),
            open: isPaymentModalVisible && paymentStep === "wallet",
            onCancel: () => {
              setIsPaymentModalVisible(false);
              setPaymentStep("method");
            },
            footer: null,
            style: { borderRadius: "0.5rem" },
            width: 400,
            destroyOnHidden: true,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  padding: "1.5rem 0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "center" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        fontSize: "1.125rem",
                        fontWeight: "500",
                        color: "var(--app-text-primary)",
                        marginBottom: "0.5rem"
                      },
                      children: [
                        t("upgrade-plan:modal.wallet"),
                        localCurrentSubscription && localCurrentSubscription.plan !== "free" ? t("upgrade-plan:modal.actions.upgrade") : t("upgrade-plan:modal.actions.subscribe"),
                        t("upgrade-plan:modal.processing")
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        fontSize: "0.875rem",
                        color: "var(--app-text-muted)",
                        marginBottom: "1rem"
                      },
                      children: t("upgrade-plan:modal.walletProcessing", {
                        action: localCurrentSubscription && localCurrentSubscription.plan !== "free" ? t("upgrade-plan:modal.actions.upgrade") : t("upgrade-plan:modal.actions.subscribe")
                      })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        fontSize: "0.875rem",
                        color: "var(--app-text-muted)",
                        marginBottom: "1rem"
                      },
                      children: t("upgrade-plan:modal.paymentAmount", {
                        amount: (orderCnyAmount ?? price).toFixed(2)
                      })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) })
                ] })
              }
            )
          }
        )
      ] })
    }
  );
};
const ShieldUserSvg = "" + new URL("ShieldUser-DLQ2HBX4.svg", import.meta.url).href;
const RechargeModal = ({ visible, onCancel, onSuccess }) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const access = useAccess();
  const { currencySymbol, currency } = usePricing();
  const [loading, setLoading] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("alipay");
  const [customAmount, setCustomAmount] = reactExports.useState(void 0);
  const [selectedAmount, setSelectedAmount] = reactExports.useState(void 0);
  const [isQrModalVisible, setIsQrModalVisible] = reactExports.useState(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [orderNumber, setOrderNumber] = reactExports.useState("");
  const [orderCurrency, setOrderCurrency] = reactExports.useState("");
  const [orderAmount, setOrderAmount] = reactExports.useState(0);
  const [cnyAmount, setCnyAmount] = reactExports.useState(null);
  const predefinedAmounts = [100, 500, 1e3];
  const handleOk = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      const amount = customAmount || selectedAmount;
      if (!amount) {
        message.warning(t("upgrade-plan:messages.selectAmountFirst"));
        return;
      }
      if (!access.permissions.billingPay) {
        message.warning(t("upgrade-plan:messages.onlySuperAdminCanPay"));
        return;
      }
      setLoading(true);
      try {
        const paymentRequest = {
          amount,
          currency: "USD",
          paymentMethod
        };
        const res = await createRecharge(paymentRequest);
        if (res.success && res.data) {
          setQrCodeValue(res.data.qrCode || "");
          setOrderNumber(res.data.orderNumber || "");
          setOrderCurrency(res.data.currency || "");
          setOrderAmount(res.data.amount ?? 0);
          setCnyAmount(res.data.cnyAmount ?? null);
          setIsQrModalVisible(true);
          message.success(t("upgrade-plan:messages.rechargeRequestCreated"));
        } else {
          message.error(res.message || t("upgrade-plan:messages.createRechargeRequestFailed"));
        }
      } catch (error) {
        console.error(t("upgrade-plan:messages.createRechargeRequestFailed"), error);
        message.error(t("upgrade-plan:messages.createRechargeRequestFailed"));
      } finally {
        setLoading(false);
      }
    } finally {
      payActionLockRef.current = false;
    }
  };
  const handlePaymentSuccess = () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    onSuccess();
  };
  const handlePaymentCancel = () => {
    setIsQrModalVisible(false);
    setQrCodeValue("");
    setOrderNumber("");
    onCancel();
  };
  const handleCancel = () => {
    onCancel();
    setCustomAmount(void 0);
    setSelectedAmount(void 0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: t("upgrade-plan:recharge.title") }) }),
        open: visible,
        onOk: handleOk,
        onCancel: handleCancel,
        okText: t("upgrade-plan:recharge.confirmRecharge"),
        cancelText: t("upgrade-plan:modal.cancel"),
        className: "recharge-modal",
        width: 715,
        destroyOnHidden: true,
        okButtonProps: {
          className: "bg-primary hover:bg-primary-hover rounded-6 px-4 h-[38px] transition-colors duration-300",
          disabled: !selectedAmount && !customAmount || loading,
          style: RECHARGE_MODAL_STYLES.confirmButton
        },
        cancelButtonProps: {
          className: "border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 px-4 h-[38px] transition-colors duration-300",
          style: RECHARGE_MODAL_STYLES.cancelButton
        },
        confirmLoading: loading,
        styles: {
          header: RECHARGE_MODAL_STYLES.header,
          body: RECHARGE_MODAL_STYLES.body,
          footer: RECHARGE_MODAL_STYLES.footer
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-sm font-semibold text-basic-light-7",
                style: RECHARGE_MODAL_STYLES.sectionLabel,
                children: t("upgrade-plan:recharge.amount")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: predefinedAmounts.map((amt) => {
              const isSelected = selectedAmount === amt;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: () => {
                    setSelectedAmount(amt);
                    setCustomAmount(void 0);
                  },
                  className: `relative flex-1 flex flex-col justify-between p-4 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)] h-[65px]" : "bg-basic-light-1 border-[1.5px] border-transparent h-[65px]"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: `text-xl font-bold ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: RECHARGE_MODAL_STYLES.amountText,
                          children: [
                            currencySymbol,
                            " ",
                            amt
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs text-basic-light-5",
                          style: RECHARGE_MODAL_STYLES.currencyText,
                          children: currency
                        }
                      )
                    ] }),
                    isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute top-0 right-0 w-4 h-4 bg-primary flex items-center justify-center p-0.5",
                        style: RECHARGE_MODAL_STYLES.checkIconContainer,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "path",
                          {
                            d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                            stroke: "white",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                          }
                        ) })
                      }
                    )
                  ]
                },
                amt
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-sm font-semibold text-basic-light-7",
                style: RECHARGE_MODAL_STYLES.sectionLabel,
                children: t("upgrade-plan:recharge.customAmount")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TypedInputNumber,
              {
                min: 1,
                max: 1e6,
                value: customAmount,
                onChange: (value) => {
                  setCustomAmount(value ?? void 0);
                  setSelectedAmount(void 0);
                },
                className: "w-full h-[38px] rounded-8",
                placeholder: t("upgrade-plan:recharge.customAmountPlaceholder", {
                  defaultValue: "请输入充值金额"
                }),
                size: "large",
                disabled: loading,
                style: RECHARGE_MODAL_STYLES.customAmountInput
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-sm font-semibold text-basic-light-7",
                style: RECHARGE_MODAL_STYLES.sectionLabel,
                children: t("upgrade-plan:recharge.paymentMethod")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2.5", children: [
                {
                  key: "alipay",
                  name: t("upgrade-plan:modal.alipay"),
                  icon: AlipaySvg,
                  activeIcon: AlipayActiveSvg
                },
                {
                  key: "wechat",
                  name: t("upgrade-plan:modal.wechat"),
                  icon: WxPaySvg,
                  activeIcon: WxPayActiveSvg
                }
              ].map((m) => {
                const isSelected = paymentMethod === m.key;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: () => setPaymentMethod(m.key),
                    className: `relative flex-1 flex flex-col gap-2 px-6 py-3 rounded-8 cursor-pointer transition-all duration-200 ${isSelected ? "bg-[#EDEDFF] border-[1.5px] border-primary shadow-[0px_0px_0px_2px_rgba(111,143,114,0.2)]" : "bg-basic-light-1 border-[1.5px] border-transparent"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: isSelected ? m.activeIcon : m.icon,
                          alt: m.name,
                          className: "w-full h-full object-contain"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `text-sm ${isSelected ? "text-primary" : "text-basic-light-6"}`,
                          style: RECHARGE_MODAL_STYLES.paymentMethodName,
                          children: m.name
                        }
                      ),
                      isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-0 right-0 w-4 h-4 bg-primary flex items-center justify-center p-0.5",
                          style: RECHARGE_MODAL_STYLES.checkIconContainer,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  },
                  m.key
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 px-3 py-2 rounded-8 bg-basic-light-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-basic-light-7", children: t("upgrade-plan:paymentQR.paymentAmount") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-basic-light-10", children: [
                  currencySymbol,
                  " ",
                  (customAmount ?? selectedAmount ?? 0).toFixed(2),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-basic-light-5", children: currency })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ShieldUserSvg, alt: "ShieldUser", className: "w-5 h-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-1 text-sm text-basic-light-6",
                style: RECHARGE_MODAL_STYLES.securityHintText,
                children: t("upgrade-plan:recharge.securityHint")
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaymentQRModal,
      {
        visible: isQrModalVisible,
        onCancel: handlePaymentCancel,
        onSuccess: handlePaymentSuccess,
        qrCodeValue,
        orderNumber,
        paymentMethod,
        amount: orderAmount || (customAmount ?? selectedAmount ?? 0),
        currency: orderCurrency || currency,
        cnyAmount,
        title: t("upgrade-plan:recharge.paymentTitle"),
        description: t("upgrade-plan:recharge.paymentHint", {
          method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
        }),
        isRecharge: true
      }
    )
  ] });
};
const formatExpiresAt = (value) => {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
const RedeemCodeModal = ({
  visible,
  onCancel,
  onSuccess
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const [code, setCode] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [redeemLoading, setRedeemLoading] = reactExports.useState(false);
  const [step, setStep] = reactExports.useState("input");
  const [redeemInfo, setRedeemInfo] = reactExports.useState(null);
  const handleValidate = async () => {
    if (!code.trim()) {
      message.warning(t("upgrade-plan:redeemCode.inputRequired"));
      return;
    }
    setLoading(true);
    try {
      const res = await validateRedeemCode(code.trim());
      if (res.success && res.data) {
        setRedeemInfo({
          code: res.data.code,
          planId: res.data.planId,
          planName: res.data.planName,
          cycleMonths: res.data.cycle,
          expiresAt: res.data.expiresAt
        });
        setStep("confirm");
      } else {
        message.error(res.message || t("upgrade-plan:redeemCode.invalid"));
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      message.error(errorMessage || t("upgrade-plan:redeemCode.validateFailed"));
    } finally {
      setLoading(false);
    }
  };
  const handleRedeem = async () => {
    setRedeemLoading(true);
    try {
      const res = await redeemCode(code.trim());
      if (res.success) {
        setRedeemInfo((prev) => ({ ...prev, expiresAt: res.data?.expiresAt }));
        setStep("success");
        message.success(t("upgrade-plan:redeemCode.success"));
        onSuccess();
      } else {
        message.error(res.message || t("upgrade-plan:redeemCode.redeemFailed"));
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      message.error(errorMessage || t("upgrade-plan:redeemCode.redeemFailed"));
    } finally {
      setRedeemLoading(false);
    }
  };
  const handleClose = () => {
    setCode("");
    setStep("input");
    setRedeemInfo(null);
    setLoading(false);
    setRedeemLoading(false);
    onCancel();
  };
  const renderContent = () => {
    switch (step) {
      case "input":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "20px 0" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 16, color: "#666" }, children: t("upgrade-plan:redeemCode.inputPlaceholder") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              size: "large",
              placeholder: t("upgrade-plan:redeemCode.inputPlaceholder"),
              value: code,
              onChange: (e) => setCode(e.target.value.toUpperCase()),
              onPressEnter: handleValidate,
              maxLength: 32,
              style: { textTransform: "uppercase" }
            }
          )
        ] });
      case "confirm":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "20px 0" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 16, color: "#666" }, children: t("upgrade-plan:redeemCode.planInfo") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                background: "#f6f8fa",
                borderRadius: 8,
                padding: 16,
                marginBottom: 16
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Descriptions, { column: 1, size: "small", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Descriptions.Item, { label: t("upgrade-plan:redeemCode.plan"), children: [
                  redeemInfo?.planId,
                  " - ",
                  redeemInfo?.planName
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Descriptions.Item, { label: t("upgrade-plan:redeemCode.cycle"), children: t("upgrade-plan:redeemCode.months", {
                  count: redeemInfo?.cycleMonths || 0
                }) }),
                redeemInfo?.expiresAt && /* @__PURE__ */ jsxRuntimeExports.jsx(Descriptions.Item, { label: t("upgrade-plan:redeemCode.expiresAt"), children: formatExpiresAt(redeemInfo.expiresAt) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "#999", fontSize: 12 }, children: t("upgrade-plan:redeemCode.confirmHint") })
        ] });
      case "success":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Result,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon$1, { style: { color: "#52c41a" } }),
            title: t("upgrade-plan:redeemCode.success"),
            subTitle: t("upgrade-plan:redeemCode.successDetail", {
              expiresAt: formatExpiresAt(redeemInfo?.expiresAt) || "—"
            })
          }
        );
      default:
        return null;
    }
  };
  const renderFooter = () => {
    switch (step) {
      case "input":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", loading, onClick: handleValidate, children: t("upgrade-plan:redeemCode.validate") }, "validate");
      case "confirm":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setStep("input"), children: t("upgrade-plan:redeemCode.cancel") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", loading: redeemLoading, onClick: handleRedeem, children: t("upgrade-plan:redeemCode.confirm") })
        ] }, "confirm");
      case "success":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: handleClose, children: t("common:actions.close") }, "close");
      default:
        return null;
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("upgrade-plan:redeemCode.title") })
      ] }),
      open: visible,
      onCancel: handleClose,
      footer: renderFooter(),
      width: 480,
      destroyOnHidden: true,
      children: renderContent()
    }
  );
};
async function getFlashSaleConfig() {
  return request("/api/flash-sale/config", {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });
}
async function getFlashSaleStatus() {
  return requestDeduplicator.deduplicate(
    "/api/flash-sale/status",
    () => request("/api/flash-sale/status", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
  );
}
async function getFlashSaleEligibility() {
  return request("/api/flash-sale/eligibility", {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });
}
async function createFlashSaleOrder(data) {
  const key = "-----BEGIN RSA PUBLIC KEY-----\nMIIBCgKCAQEAp8DCftKiCaA/A5dxcBVxCbdEHUmhNUNR44BLzdljMOmanfjHkPML\npvHL6y7GYGxx8T5DMVnuzyTNd0+pQCO3iliM6PskwpL2Fe/63Z8XkLy/DwmxYiGB\nFwDQ5fDmj9Hq3mkavkVm93gl+MvPeVOG4wLGh7iVVkrZnFJndahkpd4iwM5OKd8V\nl55U0gFLBGkDcGZJ8zO1mabJbeLGdm33u5fR77GjkYCFR7EGjGlcNR8udiWXCLYE\nRGajHcxeSx/psWss3Dpp1VWFvNbWRpbcoY4Pl9WB+WZDNEFxnPk+xcHBFJ3I5HYjamykAoNNK3/Ire5iRgxvN4QLBR3FXkPHNQIDAQAB\n-----END RSA PUBLIC KEY-----";
  const payload = await window.api.encryptData(data, key);
  return request("/api/flash-sale/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: { payload }
  });
}
async function getFlashSaleOrder(orderId) {
  return request(`/api/flash-sale/order/${orderId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });
}
const FlashSalePaymentQRModal = ({
  visible,
  onCancel,
  onSuccess,
  qrCodeValue,
  orderId,
  paymentMethod,
  amount
}) => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const message = useAntdMessage();
  const { currencySymbol } = usePricing();
  const [loading, setLoading] = reactExports.useState(false);
  const [paymentChecked, setPaymentChecked] = reactExports.useState(false);
  const [countdown, setCountdown] = reactExports.useState(15 * 60);
  reactExports.useEffect(() => {
    if (orderId) {
      setPaymentChecked(false);
    }
  }, [orderId]);
  reactExports.useEffect(() => {
    if (!visible) {
      setCountdown(15 * 60);
      setPaymentChecked(false);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          message.warning(t("upgrade-plan:messages.paymentTimeout"));
          onCancel();
          return 0;
        }
        return prev - 1;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, [visible, onCancel, t]);
  reactExports.useEffect(() => {
    let intervalId = null;
    const shouldStartPolling = visible && !paymentChecked && orderId && orderId.trim() !== "";
    if (shouldStartPolling) {
      const checkStatus = async () => {
        try {
          const res = await getFlashSaleOrder(orderId);
          if (res.success && res.data && res.data.status === "paid") {
            setPaymentChecked(true);
            if (intervalId) {
              clearInterval(intervalId);
            }
            onSuccess();
          }
        } catch (error) {
          console.error("检测支付状态失败:", error);
        }
      };
      checkStatus();
      intervalId = setInterval(checkStatus, 3e3);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [visible, paymentChecked, orderId, onSuccess]);
  const checkPaymentStatus = async () => {
    if (!orderId) {
      message.warning(t("upgrade-plan:messages.paymentInfoIncomplete"));
      return;
    }
    setLoading(true);
    try {
      const res = await getFlashSaleOrder(orderId);
      if (res.success && res.data && res.data.status === "paid") {
        message.success(t("upgrade-plan:messages.paymentSuccess"));
        setPaymentChecked(true);
        onSuccess();
      } else {
        message.info(t("upgrade-plan:messages.paymentNotComplete"));
      }
    } catch (error) {
      console.error("检测支付状态失败:", error);
      message.error(t("upgrade-plan:messages.checkPaymentStatusFailed"));
    } finally {
      setLoading(false);
    }
  };
  const formatCountdown = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  const handleCancel = () => {
    setPaymentChecked(false);
    setCountdown(15 * 60);
    onCancel();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: t("upgrade-plan:paymentQR.scanToPay", {
        method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
      }) }) }),
      open: visible,
      onCancel: handleCancel,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: checkPaymentStatus,
            className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
            loading,
            style: { fontFamily: "PingFang SC", fontSize: "1rem", lineHeight: "1.5rem" },
            children: t("upgrade-plan:paymentQR.alreadyPaid")
          },
          "check"
        )
      ],
      className: "flash-sale-payment-qr-modal",
      width: 500,
      destroyOnHidden: true,
      styles: {
        header: {
          padding: "1rem 1.25rem",
          borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
          marginBottom: 0
        },
        body: {
          padding: "2.25rem 3rem"
        },
        footer: {
          padding: "1.25rem",
          borderTop: "1px solid rgba(0, 0, 0, 0.1)",
          marginTop: 0
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `text-2xl font-bold ${countdown < 60 ? "text-red-500" : "text-primary"}`,
              style: { fontFamily: "DINPro", lineHeight: "1.9375rem" },
              children: formatCountdown(countdown)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-xs text-basic-light-5 mt-1",
              style: { fontFamily: "PingFang SC", lineHeight: "1rem" },
              children: countdown < 60 ? t("upgrade-plan:paymentQR.paymentTimeout") : t("upgrade-plan:paymentQR.remainingPaymentTime")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-lg font-medium text-basic-light-10 mb-2",
              style: { fontFamily: "PingFang SC", lineHeight: "1.5rem" },
              children: t("upgrade-plan:paymentQR.scanToPayHint", {
                method: paymentMethod === "alipay" ? t("upgrade-plan:modal.alipay") : t("upgrade-plan:modal.wechat")
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-sm text-basic-light-6",
              style: { fontFamily: "PingFang SC", lineHeight: "1.375rem" },
              children: [
                t("upgrade-plan:paymentQR.paymentAmount"),
                ":",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold", style: { fontFamily: "DINPro" }, children: [
                  currencySymbol,
                  amount.toFixed(2)
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 p-4 bg-basic-light-1 rounded-8 shadow-sm", children: qrCodeValue ? /* @__PURE__ */ jsxRuntimeExports.jsx(QRCode, { value: qrCodeValue, size: 200 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-[200px] w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-sm text-basic-light-5 flex items-center",
            style: { fontFamily: "PingFang SC", lineHeight: "1.375rem" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 16 16",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  className: "mr-1 flex-shrink-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 10.5V8",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        d: "M8 5.5H8.00667",
                        stroke: "#9CA3AF",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  ]
                }
              ),
              t("upgrade-plan:messages.paymentAutoDetectHint")
            ]
          }
        )
      ] })
    }
  );
};
const CloseIcon = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.45609%202.22266L9.99995%208.76651L16.5438%202.22266L17.7777%203.45658L11.2339%2010.0004L17.7777%2016.5443L16.5438%2017.7782L9.99995%2011.2344L3.45609%2017.7782L2.22217%2016.5443L8.76602%2010.0004L2.22217%203.45658L3.45609%202.22266Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const WaveBg = "data:image/svg+xml,%3csvg%20width='681'%20height='633'%20viewBox='0%200%20681%20633'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20opacity='0.5'%3e%3cmask%20id='mask0_5749_14710'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='-1'%20y='0'%20width='682'%20height='633'%3e%3crect%20x='-0.000244207'%20y='299.677'%20width='555.638'%20height='395.12'%20transform='rotate(-32.6386%20-0.000244207%20299.677)'%20fill='url(%23paint0_linear_5749_14710)'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_5749_14710)'%3e%3cg%20filter='url(%23filter0_i_5749_14710)'%3e%3cpath%20d='M535.968%20225.836C476.364%20235.143%20446.2%20211.087%20385.303%20244.147C324.406%20277.206%20204.834%20243.177%20149.024%20259.721C93.2134%20276.264%2057.3351%20322.747%2042.0379%20365.315L188.963%20594.714L656.859%20295.037L603.167%20211.206C603.167%20211.206%20595.573%20216.528%20535.968%20225.836Z'%20fill='url(%23paint1_linear_5749_14710)'%20fill-opacity='0.3'/%3e%3c/g%3e%3cpath%20d='M518.656%20225.009C461.137%20251.89%20412.222%20217.754%20335.98%20270.527C259.739%20323.299%20198.044%20305.719%20139.195%20343.41C80.3462%20381.101%2080.3294%20425.101%2080.3294%20425.101L191.043%20597.962L658.94%20298.286L579.234%20173.838C579.234%20173.838%20576.175%20198.128%20518.656%20225.009Z'%20fill='url(%23paint2_linear_5749_14710)'%20fill-opacity='0.8'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_i_5749_14710'%20x='42.0378'%20y='211.206'%20width='614.822'%20height='383.507'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='BackgroundImageFix'%20result='shape'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='0.385754'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='arithmetic'%20k2='-1'%20k3='1'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%201%200%200%200%200%201%200%200%200%200%201%200%200%200%200.25%200'/%3e%3cfeBlend%20mode='normal'%20in2='shape'%20result='effect1_innerShadow_5749_14710'/%3e%3c/filter%3e%3clinearGradient%20id='paint0_linear_5749_14710'%20x1='555.638'%20y1='510.357'%20x2='-0.00021286'%20y2='509.585'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9D9D9'%20stop-opacity='0'/%3e%3cstop%20offset='0.31107'%20stop-color='%23D9D9D9'/%3e%3cstop%20offset='0.720793'%20stop-color='%23D9D9D9'/%3e%3cstop%20offset='1'%20stop-color='%23D9D9D9'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint1_linear_5749_14710'%20x1='264.76'%20y1='187.842'%20x2='377.734'%20y2='364.234'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9D9D9'/%3e%3cstop%20offset='1'%20stop-color='%23D9D9D9'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='paint2_linear_5749_14710'%20x1='306.492'%20y1='236.26'%20x2='397.208'%20y2='377.898'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23D9D9D9'/%3e%3cstop%20offset='1'%20stop-color='%23D9D9D9'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e";
const GlobalIcon = "" + new URL("global-icon-CaAXfXV0.svg", import.meta.url).href;
const LimitedTimeOfferModal = ({
  visible,
  onCancel,
  onPurchaseSuccess
}) => {
  const { t, i18n } = useTranslation(["upgrade-plan", "proxy"]);
  const message = useAntdMessage();
  const refresh = useInitialState((state) => state.refresh);
  const { currencySymbol } = usePricing();
  const [selectedCycles, setSelectedCycles] = reactExports.useState({});
  const openExternalSafe = reactExports.useCallback((rawUrl) => {
    try {
      const url = new URL(rawUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      window.api?.openExternal?.(url.toString());
    } catch {
      return;
    }
  }, []);
  const [paymentMethod, setPaymentMethod] = reactExports.useState("wallet");
  const [selectedPlanId, setSelectedPlanId] = reactExports.useState("");
  const [walletBalance, setWalletBalance] = reactExports.useState(0);
  const [agreeRules, setAgreeRules] = reactExports.useState(true);
  const [config, setConfig] = reactExports.useState(null);
  const [status, setStatus] = reactExports.useState(null);
  const [purchasedPlans, setPurchasedPlans] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const payActionLockRef = reactExports.useRef(false);
  const [qrModalVisible, setQrModalVisible] = reactExports.useState(false);
  const [qrCodeValue, setQrCodeValue] = reactExports.useState("");
  const [currentOrderId, setCurrentOrderId] = reactExports.useState("");
  const [currentAmount, setCurrentAmount] = reactExports.useState(0);
  const getLocalizedText = reactExports.useCallback(
    (zh, en, ru) => {
      const lang = i18n.language;
      if (lang === "en" && en) return en;
      if (lang === "ru" && ru) return ru;
      return zh;
    },
    [i18n.language]
  );
  reactExports.useEffect(() => {
    if (!visible) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [configRes, statusRes, eligibilityRes, balanceRes] = await Promise.all([
          getFlashSaleConfig(),
          getFlashSaleStatus(),
          getFlashSaleEligibility(),
          getBalance()
        ]);
        if (configRes.success && configRes.data) {
          setConfig(configRes.data);
          if (configRes.data.plans.length > 0) {
            setSelectedPlanId(configRes.data.plans[0].id);
          }
        }
        if (statusRes.success && statusRes.data) {
          setStatus(statusRes.data);
        }
        if (eligibilityRes.success && eligibilityRes.data) {
          setPurchasedPlans(eligibilityRes.data.purchasedPlans || []);
        }
        if (balanceRes.success && balanceRes.data) {
          const balance = parseFloat(balanceRes.data.balance) || 0;
          setWalletBalance(balance);
          setPaymentMethod(balance > 0 ? "wallet" : "alipay");
        } else {
          setPaymentMethod("alipay");
        }
      } catch (error) {
        console.error("加载限时套餐配置失败:", error);
        message.error(
          t("upgrade-plan:limitedOffer.loadError", { defaultValue: "加载失败，请重试" })
        );
        setPaymentMethod("alipay");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [visible, t]);
  reactExports.useEffect(() => {
    if (!visible) return;
    const timer = setInterval(async () => {
      try {
        const res = await getFlashSaleStatus();
        if (res.success && res.data) {
          setStatus(res.data);
        }
      } catch (error) {
        console.error("获取抢购状态失败:", error);
      }
    }, 1e3);
    return () => clearInterval(timer);
  }, [visible]);
  const isInFlashSale = status?.isActive ?? false;
  const handleCycleChange = (planId, value) => {
    setSelectedCycles((prev) => ({ ...prev, [planId]: value }));
  };
  const isPlanPurchased = (planId) => {
    return purchasedPlans.includes(planId);
  };
  const handlePurchase = async () => {
    if (payActionLockRef.current) return;
    payActionLockRef.current = true;
    try {
      if (!isInFlashSale) {
        message.warning(
          t("upgrade-plan:limitedOffer.soldOut", { defaultValue: "本场次套餐已售罄" })
        );
        return;
      }
      if (!agreeRules) {
        message.warning(
          t("upgrade-plan:limitedOffer.pleaseAgreeRules", { defaultValue: "请先同意活动规则" })
        );
        return;
      }
      if (isPlanPurchased(selectedPlanId)) {
        message.warning(
          t("upgrade-plan:limitedOffer.alreadyPurchased", { defaultValue: "您已购买过该套餐" })
        );
        return;
      }
      const selectedPlan = config?.plans.find((p) => p.id === selectedPlanId);
      if (!selectedPlan) return;
      const months = selectedCycles[selectedPlanId] || selectedPlan.cycles[0]?.months || 12;
      const currentCycle = selectedPlan.cycles.find((c) => c.months === months);
      const totalPrice = currentCycle?.totalPrice || 0;
      if (paymentMethod === "wallet") {
        const confirmed = await new Promise((resolve) => {
          Modal.confirm({
            title: "提示",
            content: `将从钱包扣除 ${currencySymbol}${totalPrice.toFixed(2)}，确认继续支付？`,
            centered: true,
            okText: t("upgrade-plan:modal.confirm", { defaultValue: "确认" }),
            cancelText: t("upgrade-plan:modal.cancel", { defaultValue: "取消" }),
            onOk: () => resolve(true),
            onCancel: () => resolve(false)
          });
        });
        if (!confirmed) return;
      }
      setSubmitting(true);
      try {
        const res = await createFlashSaleOrder({
          planId: selectedPlanId,
          months,
          paymentMethod
        });
        if (res.success && res.data) {
          if (res.data.status === "paid") {
            message.success(
              t("upgrade-plan:limitedOffer.purchaseSuccess", { defaultValue: "购买成功" })
            );
            const eligibilityRes = await getFlashSaleEligibility();
            if (eligibilityRes.success && eligibilityRes.data) {
              setPurchasedPlans(eligibilityRes.data.purchasedPlans || []);
            }
            window.dispatchEvent(new CustomEvent("flash-sale-purchase-success"));
            await refresh();
            onPurchaseSuccess?.();
            onCancel();
          } else if (res.data.qrCode) {
            setQrCodeValue(res.data.qrCode);
            setCurrentOrderId(res.data.orderId);
            setCurrentAmount(totalPrice);
            setQrModalVisible(true);
          } else if (res.data.paymentUrl) {
            openExternalSafe(res.data.paymentUrl);
            setCurrentOrderId(res.data.orderId);
            setCurrentAmount(totalPrice);
            setQrModalVisible(true);
          }
        } else {
          message.error(
            res.message || t("upgrade-plan:limitedOffer.purchaseFailed", { defaultValue: "购买失败" })
          );
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : t("upgrade-plan:limitedOffer.purchaseFailed", { defaultValue: "购买失败" });
        message.error(errorMessage);
      } finally {
        setSubmitting(false);
      }
    } finally {
      payActionLockRef.current = false;
    }
  };
  const handlePaymentSuccess = async () => {
    message.success(t("upgrade-plan:limitedOffer.purchaseSuccess", { defaultValue: "购买成功" }));
    setQrModalVisible(false);
    const eligibilityRes = await getFlashSaleEligibility();
    if (eligibilityRes.success && eligibilityRes.data) {
      setPurchasedPlans(eligibilityRes.data.purchasedPlans || []);
    }
    window.dispatchEvent(new CustomEvent("flash-sale-purchase-success"));
    await refresh();
    onPurchaseSuccess?.();
    onCancel();
  };
  const handlePaymentCancel = () => {
    setQrModalVisible(false);
    setQrCodeValue("");
    setCurrentOrderId("");
    setCurrentAmount(0);
  };
  const getTotalPrice = () => {
    const selectedPlan = config?.plans.find((p) => p.id === selectedPlanId);
    if (!selectedPlan) return 0;
    const months = selectedCycles[selectedPlanId] || selectedPlan.cycles[0]?.months || 12;
    const currentCycle = selectedPlan.cycles.find((c) => c.months === months);
    return currentCycle?.totalPrice || 0;
  };
  const getRulesUrl = () => {
    if (!config) return "https://www.tgebrowser.com";
    return getLocalizedText(config.rulesUrl, config.rulesUrlEn, config.rulesUrlRu);
  };
  if (!visible) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: null,
        open: visible,
        onCancel,
        footer: null,
        width: "65.125rem",
        closeIcon: null,
        destroyOnHidden: true,
        centered: true,
        className: "limited-time-offer-modal",
        styles: {
          content: {
            padding: 0,
            borderRadius: "1rem",
            overflow: "hidden",
            boxShadow: "0 0.25rem 0.75rem 0 rgba(0, 0, 0, 0.06), 0 0 0.0625rem 0 rgba(0, 0, 0, 0.25)",
            border: "0.0625rem solid rgba(228, 233, 242, 0.5)"
          },
          body: { padding: 0 }
        },
        children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", style: { height: "30rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }) }) : !config?.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center", style: { height: "30rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--app-text-muted)" }, children: t("upgrade-plan:limitedOffer.notAvailable", { defaultValue: "活动暂未开放" }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between",
              style: {
                padding: "1rem 1.25rem",
                borderBottom: "0.0625rem solid rgba(0, 0, 0, 0.1)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    style: {
                      fontFamily: "PingFang SC",
                      fontWeight: 600,
                      fontSize: "1rem",
                      lineHeight: "1.5em",
                      color: "#5050FA",
                      margin: 0
                    },
                    children: getLocalizedText(config.title, config.titleEn, config.titleRu)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: CloseIcon,
                    alt: "close",
                    className: "cursor-pointer",
                    style: { width: "1.25rem", height: "1.25rem" },
                    onClick: onCancel
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0 1.25rem 0.75rem 2.25rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "PingFang SC",
                fontWeight: 600,
                fontSize: "0.875rem",
                lineHeight: "1.5em",
                color: "#5050FA",
                margin: 0
              },
              children: getLocalizedText(config.description, config.descriptionEn, config.descriptionRu)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "1rem 2.25rem 2.25rem 2.25rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "1rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", style: { gap: "0.625rem" }, children: config.plans.filter((plan) => plan.enabled).map((plan) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              PlanCard,
              {
                plan,
                selectedCycle: selectedCycles[plan.id] || plan.cycles[0]?.months || 12,
                onCycleChange: (value) => handleCycleChange(plan.id, value),
                isSelected: selectedPlanId === plan.id,
                onSelect: () => setSelectedPlanId(plan.id),
                isPurchased: isPlanPurchased(plan.id),
                getLocalizedText,
                currencySymbol
              },
              plan.id
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "0.625rem", marginTop: "0.5rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    fontFamily: "PingFang SC",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--Basic_light-7)"
                  },
                  children: t("proxy:buyStaticModal.paymentMethod", { defaultValue: "支付方式" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", style: { gap: "0.625rem", width: "100%" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setPaymentMethod("wallet"),
                    className: "flex-1 flex flex-col items-center cursor-pointer relative",
                    style: {
                      gap: "0.25rem",
                      padding: "0.75rem 1.5rem",
                      borderRadius: "0.5rem",
                      background: paymentMethod === "wallet" ? "#EDEDFF" : "#F7F9FC",
                      border: paymentMethod === "wallet" ? "0.09375rem solid #5050FA" : "0.09375rem solid transparent",
                      minHeight: "5.625rem"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: WalletSolidIcon,
                          alt: "",
                          style: { width: "1.5rem", height: "1.5rem" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            color: paymentMethod === "wallet" ? "#5050FA" : "#2E3A59"
                          },
                          children: t("proxy:buyStaticModal.wallet", { defaultValue: "钱包" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          style: { fontFamily: "PingFang SC", fontSize: "0.75rem", color: "#5050FA" },
                          children: [
                            t("upgrade-plan:modal.balance", { defaultValue: "余额" }),
                            ":",
                            " ",
                            currencySymbol,
                            walletBalance.toFixed(2)
                          ]
                        }
                      ),
                      paymentMethod === "wallet" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex items-center justify-center",
                          style: {
                            position: "absolute",
                            top: 0,
                            right: 0,
                            width: "1rem",
                            height: "1rem",
                            background: "#5050FA",
                            borderRadius: "0 0.5rem 0 0.25rem"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setPaymentMethod("alipay"),
                    className: "flex-1 flex flex-col items-center justify-center cursor-pointer relative",
                    style: {
                      gap: "0.25rem",
                      padding: "0.75rem 1.5rem",
                      borderRadius: "0.5rem",
                      background: paymentMethod === "alipay" ? "#EDEDFF" : "#F7F9FC",
                      border: paymentMethod === "alipay" ? "0.09375rem solid #5050FA" : "0.09375rem solid transparent",
                      minHeight: "5.625rem"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AlipayIcon, alt: "", style: { width: "1.5rem", height: "1.5rem" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            color: paymentMethod === "alipay" ? "#5050FA" : "#2E3A59"
                          },
                          children: t("proxy:buyStaticModal.alipay", { defaultValue: "支付宝" })
                        }
                      ),
                      paymentMethod === "alipay" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex items-center justify-center",
                          style: {
                            position: "absolute",
                            top: 0,
                            right: 0,
                            width: "1rem",
                            height: "1rem",
                            background: "#5050FA",
                            borderRadius: "0 0.5rem 0 0.25rem"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setPaymentMethod("wechat"),
                    className: "flex-1 flex flex-col items-center justify-center cursor-pointer relative",
                    style: {
                      gap: "0.25rem",
                      padding: "0.75rem 1.5rem",
                      borderRadius: "0.5rem",
                      background: paymentMethod === "wechat" ? "#EDEDFF" : "#F7F9FC",
                      border: paymentMethod === "wechat" ? "0.09375rem solid #5050FA" : "0.09375rem solid transparent",
                      minHeight: "5.625rem"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WechatIcon, alt: "", style: { width: "1.5rem", height: "1.5rem" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            color: paymentMethod === "wechat" ? "#5050FA" : "#2E3A59"
                          },
                          children: t("proxy:buyStaticModal.wechat", { defaultValue: "微信" })
                        }
                      ),
                      paymentMethod === "wechat" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "flex items-center justify-center",
                          style: {
                            position: "absolute",
                            top: 0,
                            right: 0,
                            width: "1rem",
                            height: "1rem",
                            background: "#5050FA",
                            borderRadius: "0 0.5rem 0 0.25rem"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                              stroke: "white",
                              strokeWidth: "1.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          ) })
                        }
                      )
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", style: { marginTop: "0.5rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Checkbox,
                {
                  checked: agreeRules,
                  onChange: (e) => setAgreeRules(e.target.checked),
                  style: { marginRight: "0.5rem" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  style: {
                    fontFamily: "PingFang SC",
                    fontSize: "0.875rem",
                    color: "var(--app-text-secondary)"
                  },
                  children: [
                    t("upgrade-plan:limitedOffer.agreeRules", { defaultValue: "我已阅读并同意" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: { color: "#5050FA", cursor: "pointer" },
                        onClick: () => openExternalSafe(getRulesUrl()),
                        children: t("upgrade-plan:limitedOffer.activityRules", {
                          defaultValue: "TgeBrowser活动规则"
                        })
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", style: { marginTop: "1rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline", style: { gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      fontFamily: "PingFang SC",
                      fontWeight: 500,
                      fontSize: "0.875rem",
                      color: "var(--app-text-secondary)"
                    },
                    children: t("upgrade-plan:limitedOffer.totalPrice", { defaultValue: "总价：" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    style: {
                      fontFamily: "Roboto",
                      fontWeight: 900,
                      fontSize: "1.5rem",
                      color: "#5050FA"
                    },
                    children: [
                      currencySymbol,
                      getTotalPrice()
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  onClick: handlePurchase,
                  disabled: submitting,
                  className: "relative flex items-center justify-center border-none cursor-pointer",
                  style: {
                    padding: "0.75rem 3rem",
                    borderRadius: "0.5rem",
                    background: isInFlashSale ? "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)" : "#C5CEE0",
                    boxShadow: isInFlashSale ? "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 0.0625rem 0 0 rgba(255, 255, 255, 0.05)" : "none",
                    overflow: "hidden",
                    opacity: submitting ? 0.7 : 1
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontWeight: 500,
                          fontSize: "1rem",
                          lineHeight: "1.5em",
                          color: "#FFFFFF"
                        },
                        children: submitting ? t("upgrade-plan:limitedOffer.processing", { defaultValue: "处理中..." }) : t("upgrade-plan:limitedOffer.payNow", { defaultValue: "立即支付" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: GlobalIcon,
                        alt: "",
                        className: "absolute pointer-events-none",
                        style: {
                          right: "-1.25rem",
                          top: "-1.25rem",
                          width: "3.1875rem",
                          height: "3.1875rem",
                          opacity: 0.1
                        }
                      }
                    )
                  ]
                }
              )
            ] })
          ] }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FlashSalePaymentQRModal,
      {
        visible: qrModalVisible,
        onCancel: handlePaymentCancel,
        onSuccess: handlePaymentSuccess,
        qrCodeValue,
        orderId: currentOrderId,
        paymentMethod: paymentMethod === "wallet" ? "alipay" : paymentMethod,
        amount: currentAmount
      }
    )
  ] });
};
const PlanCard = ({
  plan,
  selectedCycle,
  onCycleChange,
  isSelected,
  onSelect,
  isPurchased,
  getLocalizedText,
  currencySymbol
}) => {
  const { t } = useTranslation(["upgrade-plan"]);
  const isUnlimited = plan.dailyOpenLimit === -1;
  const isEnvUnlimited = plan.environments === -1;
  const currentCycle = plan.cycles.find((c) => c.months === selectedCycle) || plan.cycles[0];
  const pricePerMonth = currentCycle?.pricePerMonth || 0;
  const getCycleLabel = (months) => {
    if (months === 12) return t("upgrade-plan:limitedOffer.oneYear", { defaultValue: "1年" });
    if (months === 24) return t("upgrade-plan:limitedOffer.twoYears", { defaultValue: "2年" });
    if (months === 36) return t("upgrade-plan:limitedOffer.threeYears", { defaultValue: "3年" });
    return `${months}${t("upgrade-plan:limitedOffer.months", { defaultValue: "个月" })}`;
  };
  const getTagText = (tag) => {
    if (tag === "newUserExclusive")
      return t("upgrade-plan:limitedOffer.newUserExclusive", { defaultValue: "新人专享" });
    if (tag === "limitOnce")
      return t("upgrade-plan:limitedOffer.limitOnce", { defaultValue: "限一次" });
    return tag;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex-1",
      style: {
        height: "20rem",
        background: "radial-gradient(circle at 92% 0%, rgba(94, 81, 255, 1) 0%, rgba(255, 255, 255, 1) 100%), #FFFFFF",
        border: isSelected ? "0.125rem solid #5050FA" : "0.125rem solid rgba(80, 80, 250, 0.2)",
        borderRadius: "0.75rem",
        overflow: "hidden",
        cursor: isPurchased ? "not-allowed" : "pointer",
        opacity: isPurchased ? 0.6 : 1
      },
      onClick: () => !isPurchased && onSelect(),
      children: [
        isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute flex items-center justify-center",
            style: {
              top: 0,
              right: 0,
              width: "1rem",
              height: "1rem",
              background: "#5050FA",
              borderRadius: "0 0.625rem 0 0.25rem",
              zIndex: 2
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "path",
              {
                d: "M0.8 3.79L3.21 6.4L7.19 1.79",
                stroke: "white",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: WaveBg,
            alt: "",
            className: "absolute pointer-events-none",
            style: {
              left: "-5.12rem",
              top: "-16.625rem",
              width: "42.55rem",
              height: "39.514rem",
              opacity: 0.5,
              zIndex: 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative flex flex-col h-full",
            style: {
              padding: "1rem",
              gap: "1.5rem",
              background: "rgba(247, 249, 252, 0.95)",
              borderRadius: "0.5rem",
              zIndex: 1
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h4",
                  {
                    style: {
                      fontFamily: "PingFang SC",
                      fontWeight: 600,
                      fontSize: "1.5rem",
                      lineHeight: "1.4em",
                      color: "var(--app-text-primary)",
                      margin: 0
                    },
                    children: getLocalizedText(plan.name, plan.nameEn, plan.nameRu)
                  }
                ),
                isPurchased && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "#FF4D4F" }, children: t("upgrade-plan:limitedOffer.alreadyPurchased", { defaultValue: "已购买" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "0.375rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--app-text-secondary)",
                        opacity: 0.5
                      },
                      children: t("upgrade-plan:limitedOffer.environmentCount", { defaultValue: "环境数量" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#5050FA"
                      },
                      children: isEnvUnlimited ? t("upgrade-plan:limitedOffer.unlimited", { defaultValue: "无限" }) : plan.environments
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--app-text-secondary)",
                        opacity: 0.5
                      },
                      children: t("upgrade-plan:limitedOffer.employeeCount", { defaultValue: "员工数量" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        color: "#5050FA"
                      },
                      children: plan.employeeCount
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", style: { padding: "0.125rem 0" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--app-text-secondary)",
                        opacity: 0.5
                      },
                      children: t("upgrade-plan:limitedOffer.dailyMaxOpen", { defaultValue: "每日最大打开次数" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: isUnlimited ? "PingFang SC" : "DIN",
                        fontWeight: isUnlimited ? 600 : 700,
                        fontSize: "0.875rem",
                        color: isUnlimited ? "#5050FA" : "#151A30"
                      },
                      children: isUnlimited ? t("upgrade-plan:limitedOffer.unlimited", { defaultValue: "无限" }) : plan.dailyOpenLimit
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", style: { padding: "0.125rem 0" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--app-text-secondary)",
                        opacity: 0.5
                      },
                      children: t("upgrade-plan:limitedOffer.packageTime", { defaultValue: "套餐时间" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Select,
                    {
                      value: selectedCycle,
                      onChange: onCycleChange,
                      size: "small",
                      disabled: isPurchased,
                      suffixIcon: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "9", height: "6", viewBox: "0 0 9 6", fill: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "path",
                        {
                          d: "M0.973257 0C1.03296 4.95065e-05 1.08885 0.029923 1.12397 0.0779221L4.45309 4.6661L7.78221 0.0779221C7.81728 0.0299959 7.87333 0.000141109 7.93293 0H8.81263C8.88852 0.000335661 8.93308 0.0877097 8.88747 0.149692L4.75555 5.84518C4.60673 6.05138 4.29958 6.0514 4.14961 5.84518L0.0176863 0.149692C-0.0268406 0.0875891 0.0184186 0 0.094583 0H0.973257Z",
                          fill: "#101426"
                        }
                      ) }),
                      style: { width: "3.875rem", height: "1.5rem" },
                      dropdownStyle: { minWidth: "5rem" },
                      options: plan.cycles.map((c) => ({
                        label: getCycleLabel(c.months),
                        value: c.months
                      })),
                      className: "limited-offer-select"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "0.625rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", style: { gap: "0.25rem" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex items-center justify-center",
                      style: {
                        padding: "0.125rem 0.25rem",
                        borderRadius: "0.125rem",
                        background: "linear-gradient(-90deg, rgba(23, 23, 255, 1) 14%, rgba(131, 49, 255, 1) 100%)",
                        boxShadow: "inset -0.0625rem -0.0625rem 0.3125rem 0 rgba(255, 255, 255, 0.4), inset 0.0625rem -0.0625rem 0.3125rem 0 rgba(255, 255, 255, 0.4)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: '"Alimama ShuHeiTi", sans-serif',
                            fontWeight: 700,
                            fontSize: "0.75rem",
                            color: "#FFFFFF"
                          },
                          children: getLocalizedText(plan.discountLabel, plan.discountLabelEn, plan.discountLabelRu)
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex items-center justify-center",
                      style: {
                        padding: "0.125rem 0.625rem",
                        borderRadius: "0.1875rem",
                        background: "#EDEDFF"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "PingFang SC",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            color: "#5050FA"
                          },
                          children: getLocalizedText(plan.discount, plan.discountEn, plan.discountRu)
                        }
                      )
                    }
                  ),
                  plan.tags.map((tag, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex items-center justify-center",
                      style: {
                        padding: "0.125rem 0.375rem",
                        borderRadius: "0.1875rem",
                        background: "var(--Basic_light-2)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "PingFang SC",
                            fontWeight: 400,
                            fontSize: "0.75rem",
                            color: "var(--app-text-secondary)"
                          },
                          children: getTagText(tag)
                        }
                      )
                    },
                    index
                  ))
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: t("upgrade-plan:limitedOffer.activityPrice", { defaultValue: "活动价" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline", style: { gap: "0.25rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontWeight: 500,
                          fontSize: "0.875rem",
                          background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: t("upgrade-plan:limitedOffer.approx", { defaultValue: "约" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "Roboto",
                          fontWeight: 900,
                          fontSize: "1.625rem",
                          background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: pricePerMonth
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontWeight: 500,
                          fontSize: "0.875rem",
                          background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text"
                        },
                        children: t("upgrade-plan:limitedOffer.perMonth", { defaultValue: "/月" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        fontFamily: "PingFang SC",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--app-text-secondary)",
                        opacity: 0.5
                      },
                      children: t("upgrade-plan:limitedOffer.regularPrice", { defaultValue: "日常价" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      style: {
                        fontFamily: "DIN",
                        fontWeight: 500,
                        fontSize: "0.875rem",
                        color: "var(--app-text-muted)",
                        textDecoration: "line-through"
                      },
                      children: [
                        currencySymbol,
                        plan.originalPrice
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
};
const CustomEmpty = () => {
  const { t } = useTranslation(["upgrade-plan"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2.5rem 1.25rem",
        // 40px 20px
        color: "var(--app-text-muted)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: EmptyFolderIcon,
            alt: "empty",
            style: {
              width: "4rem",
              // 64px
              height: "4rem",
              // 64px
              marginBottom: "1rem",
              // 16px
              opacity: 0.6
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.875rem" }, children: t("upgrade-plan:table.empty") })
      ]
    }
  );
};
const CostCenter = ({ activeTab: parentActiveTab }) => {
  const { t, i18n } = useTranslation(["upgrade-plan", "common"]);
  const location = useLocation();
  const currentUser = useInitialState((state) => state.currentUser);
  const { currencySymbol } = usePricing();
  const [loading, setLoading] = reactExports.useState(false);
  const [dataLoaded, setDataLoaded] = reactExports.useState(false);
  const [isModalUpgradeVisible, setIsModalUpgradeVisible] = reactExports.useState(false);
  const [isRechargeModalVisible, setIsRechargeModalVisible] = reactExports.useState(false);
  const [isRenewalModalVisible, setIsRenewalModalVisible] = reactExports.useState(false);
  const [isChangePlanModalVisible, setIsChangePlanModalVisible] = reactExports.useState(false);
  const [isChangeTeamModalVisible, setIsChangeTeamModalVisible] = reactExports.useState(false);
  const [isRedeemCodeModalVisible, setIsRedeemCodeModalVisible] = reactExports.useState(false);
  const [currentSubscription, setCurrentSubscription] = reactExports.useState(null);
  const [subscriptionData, setSubscriptionData] = reactExports.useState([]);
  const [rechargeData, setRechargeData] = reactExports.useState([]);
  const [balanceData, setBalanceData] = reactExports.useState([]);
  const [balance, setBalance] = reactExports.useState(0);
  const [activeTab, setActiveTab] = reactExports.useState("3");
  const tableContainerRef = reactExports.useRef(null);
  const topCardsRef = reactExports.useRef(null);
  const [cardScale, setCardScale] = reactExports.useState(1);
  const isFreeOrTrial = currentSubscription?.plan === "free" || currentSubscription?.plan === "developer" || currentSubscription?.trial === true;
  const upgradeGuideStorageKey = `upgradeGuideShown_${currentUser?.currentTeamId || "default"}`;
  const [upgradeGuideVisible, setUpgradeGuideVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isFreeOrTrial && dataLoaded && !localStorage.getItem(upgradeGuideStorageKey)) {
      const timer = setTimeout(() => setUpgradeGuideVisible(true), 500);
      return () => clearTimeout(timer);
    }
    return void 0;
  }, [isFreeOrTrial, dataLoaded, upgradeGuideStorageKey]);
  const closeUpgradeGuide = () => {
    setUpgradeGuideVisible(false);
    localStorage.setItem(upgradeGuideStorageKey, "true");
  };
  const [selectedRechargeKeys, setSelectedRechargeKeys] = reactExports.useState([]);
  const [selectedBalanceKeys, setSelectedBalanceKeys] = reactExports.useState([]);
  const [selectedSubscriptionKeys, setSelectedSubscriptionKeys] = reactExports.useState([]);
  const hasInitialLoadCompletedRef = reactExports.useRef(false);
  const skipInitialSubscriptionFetchRef = reactExports.useRef(true);
  reactExports.useLayoutEffect(() => {
    let rafId = null;
    const updateCardScale = () => {
      if (!topCardsRef.current) return;
      const parentWidth = topCardsRef.current.parentElement?.clientWidth || 0;
      const designWidth = 1109;
      const newScale = parentWidth < designWidth ? Math.max(parentWidth / designWidth, 0.5) : 1;
      setCardScale((prevScale) => {
        if (Math.abs(newScale - prevScale) > 0.01) {
          return newScale;
        }
        return prevScale;
      });
    };
    const handleResize = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(updateCardScale);
    };
    updateCardScale();
    window.addEventListener("resize", handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    if (topCardsRef.current?.parentElement) {
      resizeObserver.observe(topCardsRef.current.parentElement);
    }
    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);
  const [rechargePagination, setRechargePagination] = reactExports.useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [balancePagination, setBalancePagination] = reactExports.useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [subscriptionPagination, setSubscriptionPagination] = reactExports.useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const subscriptionColumns = [
    {
      title: t("upgrade-plan:table.columns.subscriptionPlanId"),
      dataIndex: "orderNumber",
      key: "orderNumber",
      render: (text) => {
        if (!text) return "-";
        if (text.length > 20) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { title: text, className: "cursor-help", children: [
            text.substring(0, 6),
            "...",
            text.substring(text.length - 6)
          ] });
        }
        return text;
      }
    },
    {
      title: t("upgrade-plan:table.columns.subscriptionType"),
      dataIndex: "source",
      render: (text) => {
        if (text === "custom") return t("upgrade-plan:table.subscriptionTypes.custom");
        if (text === "upgrade") return t("upgrade-plan:table.subscriptionTypes.upgrade");
        return "-";
      }
    },
    {
      title: t("upgrade-plan:table.columns.subscriptionStatus"),
      dataIndex: "status",
      render: (text) => {
        let statusText = text;
        let statusClass = "";
        switch (text) {
          case "paid":
            statusText = t("upgrade-plan:table.statuses.paid");
            statusClass = "bg-[#E5FFF3] text-[#00C87F]";
            break;
          case "pending":
            statusText = t("upgrade-plan:table.statuses.pending");
            statusClass = "bg-[#FFF9E6] text-[#FAAD14]";
            break;
          case "failed":
            statusText = t("upgrade-plan:table.statuses.failed");
            statusClass = "bg-[#FFEBE6] text-[#FF4D4F]";
            break;
          case "cancelled":
            statusText = t("upgrade-plan:table.statuses.cancelled");
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
            break;
          case "expired":
            statusText = t("upgrade-plan:table.statuses.expired");
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
            break;
          default:
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded text-xs font-normal ${statusClass}`, children: statusText });
      }
    },
    {
      title: t("upgrade-plan:table.columns.subscriptionAmount"),
      dataIndex: "totalAmount",
      key: "totalAmount"
    },
    {
      title: t("upgrade-plan:table.columns.paymentMethod"),
      dataIndex: "paymentMethod",
      key: "paymentMethod",
      render: (text) => {
        const paymentMethodMap = {
          alipay: t("upgrade-plan:table.paymentMethods.alipay"),
          wechat: t("upgrade-plan:table.paymentMethods.wechat"),
          wallet: t("upgrade-plan:table.paymentMethods.wallet"),
          credit_card: t("upgrade-plan:table.paymentMethods.credit_card"),
          paypal: t("upgrade-plan:table.paymentMethods.paypal")
        };
        return paymentMethodMap[text] || text;
      }
    },
    {
      title: t("upgrade-plan:table.columns.autoRenewal"),
      dataIndex: "autoRenewal",
      key: "autoRenewal",
      render: (autoRenewal) => {
        if (autoRenewal) {
          return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded text-xs font-normal bg-[#E5FFF3] text-[#00C87F]", children: t("upgrade-plan:table.autoRenewalStatuses.enabled") });
        } else {
          return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded text-xs font-normal bg-[#EDEDFF] text-[#8F9BB3]", children: t("upgrade-plan:table.autoRenewalStatuses.disabled") });
        }
      }
    },
    {
      title: t("upgrade-plan:table.columns.nextPaymentDate"),
      dataIndex: "expiresAt",
      key: "expiresAt",
      render: (text) => {
        if (!text) return "-";
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { whiteSpace: "nowrap" }, children: new Date(text).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        }) });
      }
    }
    // {
    //   title: '操作',
    //   dataIndex: 'action',
    //   key: 'action',
    //   render: () => <Button type="link">详情</Button>
    // }
  ];
  const rechargeRecordColumns = [
    {
      dataIndex: "orderNumber",
      title: t("upgrade-plan:table.columns.orderNumber"),
      render: (text) => {
        if (!text) return "-";
        if (text.length > 20) {
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { title: text, className: "cursor-help", children: [
            text.substring(0, 6),
            "...",
            text.substring(text.length - 6)
          ] });
        }
        return text;
      }
    },
    {
      dataIndex: "amount",
      title: t("upgrade-plan:table.columns.rechargeAmount"),
      render: (text) => {
        const amount = parseFloat(text);
        if (isNaN(amount)) return "N/A";
        return `${amount.toFixed(2)}`;
      }
    },
    {
      dataIndex: "paymentMethod",
      title: t("upgrade-plan:table.columns.paymentMethod"),
      render: (text) => {
        const paymentMethodMap = {
          alipay: t("upgrade-plan:table.paymentMethods.alipay"),
          wechat: t("upgrade-plan:table.paymentMethods.wechat"),
          wallet: t("upgrade-plan:table.paymentMethods.wallet"),
          credit_card: t("upgrade-plan:table.paymentMethods.credit_card"),
          paypal: t("upgrade-plan:table.paymentMethods.paypal")
        };
        return paymentMethodMap[text] || text;
      }
    },
    {
      dataIndex: "status",
      title: t("upgrade-plan:table.columns.status"),
      render: (text) => {
        let statusText = text;
        let statusClass = "";
        switch (text) {
          case "paid":
            statusText = t("upgrade-plan:table.statuses.paid");
            statusClass = "bg-[#E5FFF3] text-[#00C87F]";
            break;
          case "pending":
            statusText = t("upgrade-plan:table.statuses.pending");
            statusClass = "bg-[#FFF9E6] text-[#FAAD14]";
            break;
          case "failed":
            statusText = t("upgrade-plan:table.statuses.failed");
            statusClass = "bg-[#FFEBE6] text-[#FF4D4F]";
            break;
          case "cancelled":
            statusText = t("upgrade-plan:table.statuses.cancelled");
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
            break;
          case "expired":
            statusText = t("upgrade-plan:table.statuses.expired");
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
            break;
          default:
            statusClass = "bg-[#EDEDFF] text-[#8F9BB3]";
        }
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `px-2 py-0.5 rounded text-xs font-normal ${statusClass}`, children: statusText });
      }
    },
    {
      dataIndex: "createTime",
      title: t("upgrade-plan:table.columns.createTime"),
      render: (text) => {
        if (!text) return "-";
        return new Date(text).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        });
      }
    },
    {
      dataIndex: "paymentTime",
      title: t("upgrade-plan:table.columns.paymentTime"),
      render: (text) => {
        if (!text) return "-";
        return new Date(text).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        });
      }
    }
    // {
    //   title: '操作',
    //   key: 'action',
    //   render: () => <Button type="link">详情</Button>
    // }
  ];
  const balanceColumns = [
    {
      dataIndex: "type",
      title: t("upgrade-plan:table.columns.type"),
      render: (text) => {
        const typeMap = {
          recharge: t("upgrade-plan:table.transactionTypes.recharge"),
          order_payment: t("upgrade-plan:table.transactionTypes.order_payment"),
          upgrade_payment: t("upgrade-plan:table.transactionTypes.upgrade_payment"),
          refund: t("upgrade-plan:table.transactionTypes.refund"),
          commission: t("upgrade-plan:table.transactionTypes.commission"),
          commission_withdrawal: t("upgrade-plan:table.transactionTypes.commission_withdrawal"),
          other: t("upgrade-plan:table.transactionTypes.other")
        };
        return typeMap[text] || text;
      }
    },
    {
      dataIndex: "amount",
      title: t("upgrade-plan:table.columns.amount"),
      render: (text) => {
        const amount = parseFloat(text);
        if (isNaN(amount)) return "N/A";
        const sign = amount >= 0 ? "+" : "";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: amount >= 0 ? "#52c41a" : "#ff4d4f" }, children: [
          sign,
          amount.toFixed(2)
        ] });
      }
    },
    {
      dataIndex: "balance",
      title: t("upgrade-plan:table.columns.balance"),
      render: (text) => {
        const balance2 = parseFloat(text);
        if (isNaN(balance2)) return "N/A";
        return `${balance2.toFixed(2)}`;
      }
    },
    {
      dataIndex: "createTime",
      title: t("upgrade-plan:table.columns.time"),
      render: (text) => {
        if (!text) return "-";
        return new Date(text).toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      }
    }
    // {
    //   title: '操作',
    //   key: 'action',
    //   render: () => <Button type="link">详情</Button>
    // }
  ];
  const fetchBalance = async () => {
    try {
      const res = await getBalance();
      if (res.success && res.data) {
        setBalance(parseFloat(res.data.balance));
      }
    } catch (error) {
      console.error(t("upgrade-plan:messages.fetchBalanceFailed"), error);
      staticMethods.error(t("upgrade-plan:messages.fetchBalanceFailed"));
    }
  };
  const fetchSubscriptionData = async (page, pageSize, options) => {
    if (!options?.suppressLoading) {
      setLoading(true);
    }
    try {
      const subscriptionRes = await getCurrentSubscription();
      if (subscriptionRes.success) {
        console.log(subscriptionRes?.data?.subscription);
        setCurrentSubscription(subscriptionRes?.data?.subscription || null);
      }
      const ordersListRes = await getOrdersList(page, pageSize);
      if (ordersListRes.success) {
        setSubscriptionData(ordersListRes?.data || []);
      }
      console.log("ordersListRes", ordersListRes);
      setSubscriptionPagination({
        current: page,
        pageSize,
        total: ordersListRes?.total || 0
      });
    } catch (error) {
      console.error(t("upgrade-plan:messages.fetchSubscriptionDataFailed"), error);
      staticMethods.error(t("upgrade-plan:messages.fetchSubscriptionDataFailed"));
    } finally {
      if (!options?.suppressLoading) {
        setLoading(false);
      }
    }
  };
  const fetchRechargeData = async (page = 1, pageSize = 10, options) => {
    if (!options?.suppressLoading) {
      setLoading(true);
    }
    try {
      const rechargeListRes = await getRechargeList(page, pageSize);
      if (rechargeListRes.success) {
        setRechargeData(rechargeListRes?.data || []);
        setRechargePagination({
          current: page,
          pageSize,
          total: rechargeListRes?.total || 0
        });
      }
    } catch (error) {
      console.error(t("upgrade-plan:messages.fetchRechargeRecordFailed"), error);
      staticMethods.error(t("upgrade-plan:messages.fetchRechargeRecordFailed"));
    } finally {
      if (!options?.suppressLoading) {
        setLoading(false);
      }
    }
  };
  const fetchBalanceData = async (current, pageSize, options) => {
    if (!options?.suppressLoading) {
      setLoading(true);
    }
    try {
      const res = await getBalanceList(current, pageSize);
      if (res.success) {
        const listData = res.data?.list || res.data || [];
        const transformedData = listData.map(
          (item, index) => ({
            key: String(item.id || `balance-${current}-${index}`),
            type: item.type || "-",
            amount: item.amount?.toString() || "0",
            balance: item.balance?.toString() || "0",
            createTime: item.createTime || item.createdAt || "-"
          })
        );
        setBalanceData(transformedData);
        setBalancePagination({
          current: res.data?.current || current,
          pageSize: res.data?.pageSize || pageSize,
          total: res.data?.total || 0
        });
      } else {
        staticMethods.error(res.message || t("upgrade-plan:messages.fetchBalanceDetailFailed"));
      }
    } catch (error) {
      console.error(t("upgrade-plan:messages.fetchBalanceDetailFailed"), error);
      staticMethods.error(t("upgrade-plan:messages.fetchBalanceDetailFailed"));
    } finally {
      if (!options?.suppressLoading) {
        setLoading(false);
      }
    }
  };
  const loadInitialData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchSubscriptionData(1, 10, { suppressLoading: true }),
        fetchRechargeData(1, 10, { suppressLoading: true }),
        fetchBalanceData(1, 10, { suppressLoading: true }),
        fetchBalance()
      ]);
    } catch (error) {
      console.error(t("upgrade-plan:messages.fetchDataFailed"), error);
      staticMethods.error(t("upgrade-plan:messages.fetchDataFailed"));
    } finally {
      hasInitialLoadCompletedRef.current = true;
      setLoading(false);
      setDataLoaded(true);
    }
  };
  reactExports.useEffect(() => {
    if (!currentUser) return;
    loadInitialData();
  }, [currentUser]);
  const refreshSubscriptionState = async () => {
    const subscriptionRes = await getCurrentSubscription();
    if (subscriptionRes.success) {
      setCurrentSubscription(subscriptionRes.data?.subscription || null);
    }
  };
  const refreshCostCenterData = async () => {
    await Promise.all([fetchBalance(), refreshSubscriptionState()]);
  };
  reactExports.useEffect(() => {
    if (!currentUser || !hasInitialLoadCompletedRef.current) return;
    if (parentActiveTab === "costCenter") {
      refreshCostCenterData();
    }
  }, [parentActiveTab, currentUser]);
  reactExports.useEffect(() => {
    const handleVisibilityChange = () => {
      if (!currentUser || !hasInitialLoadCompletedRef.current) return;
      if (document.visibilityState === "visible" && parentActiveTab === "costCenter") {
        refreshCostCenterData();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [parentActiveTab, currentUser]);
  reactExports.useEffect(() => {
    if (!currentUser || !hasInitialLoadCompletedRef.current) return;
    if (parentActiveTab === "costCenter") {
      refreshCostCenterData();
    }
  }, [location, parentActiveTab, currentUser]);
  reactExports.useEffect(() => {
    if (!currentUser) return;
    switch (activeTab) {
      case "1":
        fetchRechargeData(rechargePagination.current, rechargePagination.pageSize);
        break;
      case "2":
        fetchBalanceData(balancePagination.current, balancePagination.pageSize);
        break;
      case "3":
        if (skipInitialSubscriptionFetchRef.current) {
          skipInitialSubscriptionFetchRef.current = false;
          break;
        }
        fetchSubscriptionData(subscriptionPagination.current, subscriptionPagination.pageSize);
        break;
    }
  }, [activeTab, currentUser]);
  const handleRechargePageChange = (page, pageSize) => {
    fetchRechargeData(page, pageSize || rechargePagination.pageSize);
  };
  const handleRechargePageSizeChange = (current, size) => {
    console.log(current, size);
    fetchRechargeData(1, size);
  };
  const handleBalancePageChange = (page, pageSize) => {
    fetchBalanceData(page, pageSize || balancePagination.pageSize);
  };
  const handleBalancePageSizeChange = (current, size) => {
    console.log(current, size);
    fetchBalanceData(1, size);
  };
  const handleSubscriptionPageChange = (page, pageSize) => {
    fetchSubscriptionData(page, pageSize || subscriptionPagination.pageSize);
  };
  const handleSubscriptionPageSizeChange = (current, size) => {
    fetchSubscriptionData(current, size);
  };
  const handleRechargeClick = () => {
    setIsRechargeModalVisible(true);
  };
  const handleRechargeSuccess = async () => {
    setIsRechargeModalVisible(false);
    await fetchBalance();
    fetchRechargeData(rechargePagination.current, rechargePagination.pageSize);
  };
  const handleUpgradeClick = () => {
    setIsModalUpgradeVisible(true);
  };
  const handleUpgradeCancel = () => {
    setIsModalUpgradeVisible(false);
  };
  const handleUpgradeSuccess = async () => {
    setIsModalUpgradeVisible(false);
    const subscriptionRes = await getCurrentSubscription();
    if (subscriptionRes.success) {
      setCurrentSubscription(subscriptionRes.data.subscription || null);
    }
    fetchBalance();
    fetchSubscriptionData(subscriptionPagination.current, subscriptionPagination.pageSize);
  };
  const handleRenewClick = () => {
    setIsRenewalModalVisible(true);
  };
  const handleRenewCancel = () => {
    setIsRenewalModalVisible(false);
  };
  const handleRenewalSuccess = async () => {
    setIsRenewalModalVisible(false);
    const subscriptionRes = await getCurrentSubscription();
    if (subscriptionRes.success) {
      setCurrentSubscription(subscriptionRes.data.subscription || null);
    }
    fetchBalance();
    fetchSubscriptionData(subscriptionPagination.current, subscriptionPagination.pageSize);
  };
  const handleChangePlanClick = () => {
    setIsChangePlanModalVisible(true);
  };
  const handleChangeTeamClick = () => {
    setIsChangeTeamModalVisible(true);
  };
  const handleChangePlanCancel = () => {
    setIsChangePlanModalVisible(false);
  };
  const handleChangeTeamCancel = () => {
    setIsChangeTeamModalVisible(false);
  };
  const handleChangePlanSuccess = async () => {
    setIsChangePlanModalVisible(false);
    const subscriptionRes = await getCurrentSubscription();
    if (subscriptionRes.success) {
      setCurrentSubscription(subscriptionRes.data.subscription || null);
    }
    fetchBalance();
    fetchSubscriptionData(subscriptionPagination.current, subscriptionPagination.pageSize);
  };
  const handleChangeTeamSuccess = async () => {
    setIsChangeTeamModalVisible(false);
    const subscriptionRes = await getCurrentSubscription();
    if (subscriptionRes.success) {
      setCurrentSubscription(subscriptionRes.data.subscription || null);
    }
    fetchBalance();
    fetchSubscriptionData(subscriptionPagination.current, subscriptionPagination.pageSize);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full bg-basic-light-1 flex flex-col overflow-hidden", children: [
    loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center z-50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col flex-grow-0 flex-shrink-0 overflow-hidden",
        style: {
          gap: "1.25rem",
          // 20px
          padding: "1.25rem",
          // 20px
          backgroundColor: "#F7F9FC",
          borderRadius: "0.75rem"
          // 12px
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              style: {
                fontFamily: "PingFang SC",
                fontWeight: 600,
                fontSize: "1rem",
                // 16px
                lineHeight: "1.5rem",
                // 24px
                color: "var(--app-text-secondary)"
              },
              children: t("upgrade-plan:basicInfo.title")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: topCardsRef,
              className: "flex flex-col xl:flex-row xl:items-stretch gap-5",
              style: {
                transform: `scale(${cardScale})`,
                transformOrigin: "top left",
                transition: "transform 0.2s ease-out, width 0.2s ease-out, opacity 0.3s ease-in-out",
                minHeight: cardScale < 1 ? `${200 * cardScale}px` : "auto",
                width: cardScale < 1 ? `${100 / cardScale}%` : "100%",
                opacity: dataLoaded ? 1 : 0.6
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "bg-white border-0 transition-all duration-300 hover:shadow-lg flex flex-col justify-between",
                    style: {
                      flex: "0 1 26.8125rem",
                      // 429px
                      minWidth: "11.875rem",
                      // 190px
                      maxWidth: "26.8125rem",
                      // 429px
                      borderRadius: "0.625rem",
                      // 10px
                      boxShadow: "0 0.125rem 0.5rem rgba(0, 0, 0, 0.1)",
                      // 0 2px 8px
                      padding: "1.25rem",
                      // 20px
                      gap: "1.5rem"
                      // 24px
                    },
                    children: !dataLoaded ? (
                      // 加载中显示骨架屏
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Skeleton.Input,
                            {
                              active: true,
                              style: { width: "12.5rem", height: "2rem", marginBottom: "0.5rem" }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Input, { active: true, style: { width: "9.375rem", height: "1rem" } })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Button, { active: true, style: { width: "5rem", height: "2rem" } }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Button, { active: true, style: { width: "5rem", height: "2rem" } })
                        ] })
                      ] })
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex flex-row flex-wrap items-baseline",
                          style: { gap: "0.5rem", rowGap: "0.25rem" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "h4",
                              {
                                className: "font-semibold",
                                style: {
                                  fontFamily: "PingFang SC",
                                  fontSize: (() => {
                                    if (currentSubscription?.planName) {
                                      const planName = currentSubscription.planName;
                                      const lang = i18n.language?.split("-")[0] || "en";
                                      const text = typeof planName === "string" ? planName : planName[lang] || planName.en || planName.zh || "";
                                      const len = text.length;
                                      if (lang === "en" || lang === "ru") {
                                        if (len > 14) return "1rem";
                                        if (len > 10) return "1.25rem";
                                        if (len > 6) return "1.375rem";
                                      } else {
                                        if (len > 12) return "1.25rem";
                                        if (len > 8) return "1.375rem";
                                      }
                                    }
                                    return "1.625rem";
                                  })(),
                                  lineHeight: "1.4",
                                  fontWeight: 600,
                                  color: "var(--app-text-primary)",
                                  wordBreak: "break-word",
                                  overflowWrap: "break-word",
                                  minWidth: 0,
                                  flex: "1 1 auto",
                                  maxWidth: "100%"
                                },
                                children: (() => {
                                  if (currentSubscription?.planName) {
                                    const planName = currentSubscription.planName;
                                    if (typeof planName === "string") return planName;
                                    const lang = i18n.language?.split("-")[0] || "en";
                                    return planName[lang] || planName.en || planName.zh || "";
                                  }
                                  const limit = (currentSubscription?.env?.limit ?? 0) - (currentSubscription?.nonBillable?.env ?? 0) || 0;
                                  if (limit >= 1e4) return t("upgrade-plan:basicInfo.plans.enterprise");
                                  if (limit >= 1e3) return t("upgrade-plan:basicInfo.plans.business");
                                  if (limit >= 100) return t("upgrade-plan:basicInfo.plans.professional");
                                  if (limit >= 10) return t("upgrade-plan:basicInfo.plans.basic");
                                  if (currentSubscription?.plan === "developer")
                                    return t("upgrade-plan:basicInfo.plans.developer");
                                  if (currentSubscription?.plan === "free")
                                    return t("upgrade-plan:basicInfo.plans.free");
                                  return t("upgrade-plan:basicInfo.plans.free");
                                })()
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: "font-normal flex-shrink-0",
                                style: {
                                  fontFamily: "PingFang SC",
                                  fontSize: "0.75rem",
                                  // 12px
                                  lineHeight: "1rem",
                                  // 16px
                                  fontWeight: 400,
                                  color: "var(--Basic_light-7)",
                                  whiteSpace: "nowrap",
                                  marginLeft: "auto"
                                },
                                children: [
                                  t("upgrade-plan:basicInfo.expiryTime"),
                                  "：",
                                  currentSubscription?.expiresAt ? (() => {
                                    const expiryDate = new Date(currentSubscription.expiresAt);
                                    const now = /* @__PURE__ */ new Date();
                                    const daysRemaining = Math.ceil(
                                      (expiryDate.getTime() - now.getTime()) / (1e3 * 60 * 60 * 24)
                                    );
                                    if (daysRemaining > 30) {
                                      return expiryDate.toLocaleDateString("zh-CN");
                                    } else if (daysRemaining > 0) {
                                      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-600", children: t("upgrade-plan:basicInfo.daysUntilExpiry", {
                                        days: daysRemaining
                                      }) });
                                    } else {
                                      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-red-600", children: t("upgrade-plan:basicInfo.expired") });
                                    }
                                  })() : t("upgrade-plan:basicInfo.permanent")
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap", style: { gap: "0.625rem" }, children: [
                        " ",
                        currentSubscription?.plan === "free" || currentSubscription?.plan === "developer" || currentSubscription?.trial === true ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Popover,
                          {
                            open: upgradeGuideVisible,
                            onOpenChange: (visible) => {
                              if (!visible) setUpgradeGuideVisible(false);
                            },
                            placement: "top",
                            title: t("upgrade-plan:basicInfo.upgradeGuideTitle"),
                            content: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: closeUpgradeGuide, children: t("upgrade-plan:basicInfo.upgradeGuideContent") }),
                            overlayStyle: { maxWidth: 280 },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                onClick: () => {
                                  closeUpgradeGuide();
                                  handleUpgradeClick();
                                },
                                className: "font-normal text-white transition-all duration-300 flex-shrink-0",
                                style: {
                                  padding: "0.25rem 1rem",
                                  // 4px 16px
                                  fontFamily: "PingFang SC",
                                  fontSize: "0.875rem",
                                  // 14px
                                  lineHeight: "1.5rem",
                                  // 24px
                                  fontWeight: 400,
                                  borderRadius: "0.375rem",
                                  // 6px
                                  background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
                                  boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)"
                                },
                                children: t("upgrade-plan:basicInfo.upgradeNow")
                              }
                            )
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              onClick: handleRenewClick,
                              className: "font-normal text-white transition-all duration-300 flex-shrink-0",
                              style: {
                                padding: "0.25rem 1rem",
                                // 4px 16px
                                fontFamily: "PingFang SC",
                                fontSize: "0.875rem",
                                // 14px
                                lineHeight: "1.5rem",
                                // 24px
                                fontWeight: 400,
                                borderRadius: "0.375rem",
                                // 6px
                                background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
                                boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)"
                              },
                              children: t("upgrade-plan:basicInfo.renew")
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              onClick: handleChangePlanClick,
                              className: "font-normal transition-all duration-300 hover:bg-opacity-80 flex-shrink-0",
                              style: {
                                padding: "0.25rem 1rem",
                                // 4px 16px
                                fontFamily: "PingFang SC",
                                fontSize: "0.875rem",
                                // 14px
                                lineHeight: "1.5rem",
                                // 24px
                                fontWeight: 400,
                                color: "var(--Basic_light-7)",
                                backgroundColor: "var(--Basic_light-2)",
                                borderRadius: "0.375rem"
                                // 6px
                              },
                              children: t("upgrade-plan:basicInfo.change")
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              onClick: handleChangeTeamClick,
                              className: "font-normal transition-all duration-300 hover:bg-opacity-80 flex-shrink-0",
                              style: {
                                padding: "0.25rem 1rem",
                                // 4px 16px
                                fontFamily: "PingFang SC",
                                fontSize: "0.875rem",
                                // 14px
                                lineHeight: "1.5rem",
                                // 24px
                                fontWeight: 400,
                                color: "var(--Basic_light-7)",
                                backgroundColor: "var(--Basic_light-2)",
                                borderRadius: "0.375rem"
                                // 6px
                              },
                              children: t("upgrade-plan:basicInfo.changeEmployee")
                            }
                          )
                        ] })
                      ] })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "bg-white border-0 transition-all duration-300 hover:shadow-lg flex flex-col justify-between",
                    style: {
                      flex: "0 1 15rem",
                      // 240px
                      minWidth: "12.5rem",
                      // 200px
                      maxWidth: "15rem",
                      // 240px
                      borderRadius: "0.625rem",
                      // 10px
                      boxShadow: "0 0.125rem 0.5rem rgba(0, 0, 0, 0.1)",
                      // 0 2px 8px
                      padding: "1.25rem",
                      // 20px
                      gap: "1.5rem"
                      // 24px
                    },
                    children: !dataLoaded ? (
                      // 加载中显示骨架屏
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Skeleton.Input,
                            {
                              active: true,
                              style: { width: "6.25rem", height: "1rem", marginBottom: "0.5rem" }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Input, { active: true, style: { width: "7.5rem", height: "2rem" } })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Button, { active: true, style: { width: "5rem", height: "2rem" } })
                      ] })
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", style: { gap: "0.375rem" }, children: [
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h4",
                          {
                            className: "font-semibold",
                            style: {
                              fontFamily: "PingFang SC",
                              fontSize: "0.875rem",
                              // 14px
                              lineHeight: "1rem",
                              // 16px
                              fontWeight: 600,
                              color: "var(--Basic_light-10)"
                            },
                            children: t("upgrade-plan:basicInfo.accountBalance")
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "font-bold",
                            style: {
                              fontFamily: "DINPro, sans-serif",
                              fontSize: balance >= 1e5 ? "1.375rem" : balance >= 1e4 ? "1.5rem" : "1.625rem",
                              // 22px, 24px, 26px
                              lineHeight: "2.093rem",
                              // 33.488px
                              fontWeight: 700,
                              color: "#5050FA",
                              transition: "font-size 0.2s ease",
                              wordBreak: "break-all"
                            },
                            title: `${currencySymbol}${balance.toFixed(2)}`,
                            children: [
                              currencySymbol,
                              balance.toFixed(2)
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap", style: { gap: "0.625rem" }, children: [
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            onClick: handleRechargeClick,
                            className: "font-normal text-white transition-all duration-300 flex-shrink-0",
                            style: {
                              padding: "0.25rem 1rem",
                              // 4px 16px
                              fontFamily: "PingFang SC",
                              fontSize: "0.875rem",
                              // 14px
                              lineHeight: "1.5rem",
                              // 24px
                              fontWeight: 400,
                              borderRadius: "0.375rem",
                              // 6px
                              background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
                              boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)"
                            },
                            children: t("upgrade-plan:basicInfo.recharge")
                          }
                        )
                      ] })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "bg-white border-0 transition-all duration-300 hover:shadow-lg flex flex-col justify-between flex-1",
                    style: {
                      borderRadius: "0.625rem",
                      // 10px
                      boxShadow: "0 0.125rem 0.5rem rgba(0, 0, 0, 0.1)",
                      // 0 2px 8px
                      padding: "1.25rem",
                      // 20px
                      gap: "0.625rem"
                      // 10px
                    },
                    children: !dataLoaded ? (
                      // 加载中显示骨架屏
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Skeleton.Input,
                          {
                            active: true,
                            style: { width: "7.5rem", height: "1rem", marginBottom: "0.625rem" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 items-end", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Avatar, { active: true, size: 85, shape: "circle" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Avatar, { active: true, size: 85, shape: "circle" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton.Avatar, { active: true, size: 85, shape: "circle" })
                        ] })
                      ] })
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h4",
                        {
                          className: "font-semibold",
                          style: {
                            fontFamily: "PingFang SC",
                            fontSize: "0.875rem",
                            // 14px
                            lineHeight: "1rem",
                            // 16px
                            fontWeight: 600,
                            color: "var(--Basic_light-10)"
                          },
                          children: t("upgrade-plan:basicInfo.resourceUsage")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-row items-end flex-shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex flex-col justify-end items-start flex-1",
                            style: { gap: "0.25rem" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "font-normal whitespace-nowrap",
                                  style: {
                                    fontFamily: "PingFang SC",
                                    fontSize: "0.75rem",
                                    // 12px
                                    lineHeight: "1rem",
                                    // 16px
                                    fontWeight: 400,
                                    color: "var(--app-text-muted)"
                                  },
                                  children: t("upgrade-plan:basicInfo.envCount")
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: "font-bold whitespace-nowrap",
                                  style: {
                                    fontFamily: "DINPro, sans-serif",
                                    fontSize: "1rem",
                                    // 16px
                                    lineHeight: "1.288rem",
                                    // 20.608px
                                    fontWeight: 700,
                                    color: "var(--Basic_light-7)"
                                  },
                                  children: [
                                    currentSubscription?.env?.used,
                                    "/",
                                    (currentSubscription?.env?.limit ?? 0) >= 999999999 ? "∞" : currentSubscription?.env?.limit
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { width: "5.434rem", height: "5.3125rem" }, children: [
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Progress,
                            {
                              type: "circle",
                              percent: currentSubscription?.env?.limit ? Math.round(
                                currentSubscription.env.used / currentSubscription.env.limit * 100
                              ) : 0,
                              width: 85.6,
                              strokeWidth: 16.64,
                              strokeColor: "#5050FA",
                              trailColor: "#C5CEE0",
                              format: (percent) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "span",
                                {
                                  className: "font-bold",
                                  style: {
                                    fontSize: "1.28rem",
                                    // 20.48px
                                    lineHeight: "1.625rem",
                                    // 26px
                                    fontWeight: 700,
                                    color: "#5050FA",
                                    fontFamily: "DINPro, sans-serif"
                                  },
                                  children: [
                                    percent,
                                    "%"
                                  ]
                                }
                              )
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              width: "1px",
                              height: "5.3125rem",
                              // 85px
                              backgroundColor: "var(--Basic_light-2)",
                              margin: "0 1.25rem"
                              // 0 20px
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex flex-col justify-end items-start flex-1",
                            style: { gap: "0.25rem" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "font-normal whitespace-nowrap",
                                  style: {
                                    fontFamily: "PingFang SC",
                                    fontSize: "0.75rem",
                                    // 12px
                                    lineHeight: "1rem",
                                    // 16px
                                    fontWeight: 400,
                                    color: "var(--app-text-muted)"
                                  },
                                  children: t("upgrade-plan:basicInfo.memberCount")
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: "font-bold whitespace-nowrap",
                                  style: {
                                    fontFamily: "DINPro, sans-serif",
                                    fontSize: "1rem",
                                    // 16px
                                    lineHeight: "1.288rem",
                                    // 20.608px
                                    fontWeight: 700,
                                    color: "var(--Basic_light-7)"
                                  },
                                  children: [
                                    currentSubscription?.teams?.used,
                                    "/",
                                    (currentSubscription?.teams?.limit ?? 0) >= 999999999 ? "∞" : currentSubscription?.teams?.limit
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { width: "5.434rem", height: "5.3125rem" }, children: [
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Progress,
                            {
                              type: "circle",
                              percent: currentSubscription?.teams?.limit ? Math.round(
                                currentSubscription.teams.used / currentSubscription.teams.limit * 100
                              ) : 0,
                              width: 85.6,
                              strokeWidth: 16.64,
                              strokeColor: "#5050FA",
                              trailColor: "#C5CEE0",
                              format: (percent) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "span",
                                {
                                  className: "font-bold",
                                  style: {
                                    fontSize: "1.28rem",
                                    // 20.48px
                                    lineHeight: "1.625rem",
                                    // 26px
                                    fontWeight: 700,
                                    color: "#5050FA",
                                    fontFamily: "DINPro, sans-serif"
                                  },
                                  children: [
                                    percent,
                                    "%"
                                  ]
                                }
                              )
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              width: "1px",
                              height: "5.3125rem",
                              // 85px
                              backgroundColor: "var(--Basic_light-2)",
                              margin: "0 1.25rem"
                              // 0 20px
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex flex-col justify-end items-start flex-1",
                            style: { gap: "0.25rem" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "font-normal whitespace-nowrap",
                                  style: {
                                    fontFamily: "PingFang SC",
                                    fontSize: "0.75rem",
                                    // 12px
                                    lineHeight: "1rem",
                                    // 16px
                                    fontWeight: 400,
                                    color: "var(--app-text-muted)"
                                  },
                                  children: t("upgrade-plan:basicInfo.startCount")
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: "font-bold whitespace-nowrap",
                                  style: {
                                    fontFamily: "DINPro, sans-serif",
                                    fontSize: "1rem",
                                    lineHeight: "1.288rem",
                                    fontWeight: 700,
                                    color: "var(--Basic_light-7)"
                                  },
                                  children: [
                                    currentSubscription?.dailyOpens?.used,
                                    "/",
                                    (currentSubscription?.dailyOpens?.limit ?? 0) >= 999999999 ? "∞" : currentSubscription?.dailyOpens?.limit
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", style: { width: "5.434rem", height: "5.3125rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Progress,
                          {
                            type: "circle",
                            percent: currentSubscription?.dailyOpens?.limit ? Math.round(
                              currentSubscription.dailyOpens.used / currentSubscription.dailyOpens.limit * 100
                            ) : 0,
                            width: 85.6,
                            strokeWidth: 16.64,
                            strokeColor: "#5050FA",
                            trailColor: "#C5CEE0",
                            format: (percent) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "span",
                              {
                                className: "font-bold",
                                style: {
                                  fontSize: "1.28rem",
                                  lineHeight: "1.625rem",
                                  fontWeight: 700,
                                  color: "#5050FA",
                                  fontFamily: "DINPro, sans-serif"
                                },
                                children: [
                                  percent,
                                  "%"
                                ]
                              }
                            )
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", style: { marginTop: "-0.25rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          onClick: () => setIsRedeemCodeModalVisible(true),
                          className: "font-normal transition-all duration-300 hover:opacity-80",
                          style: {
                            padding: 0,
                            fontFamily: "PingFang SC",
                            fontSize: "0.75rem",
                            // 12px
                            lineHeight: "1rem",
                            // 16px
                            fontWeight: 400,
                            color: "var(--Global-Colors-Navy-400, #5050FA)",
                            backgroundColor: "transparent",
                            border: "none",
                            cursor: "pointer"
                          },
                          children: t("upgrade-plan:redeemCode.button")
                        }
                      ) })
                    ] })
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5 flex-grow flex-shrink overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full flex flex-col",
        style: {
          backgroundColor: "#F7F9FC",
          borderRadius: "0.75rem"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "h-full flex flex-col",
            style: {
              backgroundColor: "#FFFFFF",
              borderRadius: "0.625rem"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex flex-col flex-shrink-0",
                  style: { borderBottom: "1px solid #E4E9F2" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tabs,
                    {
                      defaultActiveKey: "3",
                      className: "w-full upgrade-plan-tabs",
                      onChange: setActiveTab,
                      items: [
                        { label: t("upgrade-plan:table.rechargeRecord"), key: "1" },
                        { label: t("upgrade-plan:table.balanceDetail"), key: "2" },
                        { label: t("upgrade-plan:table.subscriptionPlan"), key: "3" }
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  ref: tableContainerRef,
                  className: "flex-grow min-h-0 flex flex-col",
                  style: { gap: "0.5rem" },
                  children: [
                    activeTab === "1" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ForwardTable,
                      {
                        rowKey: "id",
                        columns: rechargeRecordColumns,
                        dataSource: rechargeData,
                        rowSelection: {
                          selectedRowKeys: selectedRechargeKeys,
                          onChange: (selectedRowKeys) => setSelectedRechargeKeys(selectedRowKeys)
                        },
                        pagination: {
                          current: rechargePagination.current,
                          pageSize: rechargePagination.pageSize,
                          total: rechargePagination.total,
                          showQuickJumper: true,
                          showSizeChanger: true,
                          size: "default",
                          onChange: handleRechargePageChange,
                          onShowSizeChange: handleRechargePageSizeChange,
                          showTotal: (total) => t("upgrade-plan:table.total", { total })
                        },
                        locale: { emptyText: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomEmpty, {}) }
                      },
                      "recharge-table"
                    ),
                    activeTab === "2" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ForwardTable,
                      {
                        rowKey: "id",
                        columns: balanceColumns,
                        dataSource: balanceData,
                        rowSelection: {
                          selectedRowKeys: selectedBalanceKeys,
                          onChange: (selectedRowKeys) => setSelectedBalanceKeys(selectedRowKeys)
                        },
                        pagination: {
                          current: balancePagination.current,
                          pageSize: balancePagination.pageSize,
                          total: balancePagination.total,
                          showQuickJumper: true,
                          showSizeChanger: true,
                          size: "default",
                          onChange: handleBalancePageChange,
                          onShowSizeChange: handleBalancePageSizeChange,
                          showTotal: (total) => t("upgrade-plan:table.total", { total })
                        },
                        locale: { emptyText: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomEmpty, {}) }
                      },
                      "balance-table"
                    ),
                    activeTab === "3" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ForwardTable,
                      {
                        rowKey: "id",
                        columns: subscriptionColumns,
                        dataSource: subscriptionData,
                        rowSelection: {
                          selectedRowKeys: selectedSubscriptionKeys,
                          onChange: (selectedRowKeys) => setSelectedSubscriptionKeys(selectedRowKeys)
                        },
                        pagination: {
                          current: subscriptionPagination.current,
                          pageSize: subscriptionPagination.pageSize,
                          total: subscriptionPagination.total,
                          showQuickJumper: true,
                          showSizeChanger: true,
                          size: "default",
                          onChange: handleSubscriptionPageChange,
                          onShowSizeChange: handleSubscriptionPageSizeChange,
                          showTotal: (total) => t("upgrade-plan:table.total", { total })
                        },
                        locale: { emptyText: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomEmpty, {}) }
                      },
                      "subscription-table"
                    )
                  ]
                }
              )
            ]
          }
        )
      }
    ) }),
    isRechargeModalVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RechargeModal,
      {
        visible: isRechargeModalVisible,
        onCancel: () => setIsRechargeModalVisible(false),
        onSuccess: handleRechargeSuccess,
        balance
      }
    ),
    isModalUpgradeVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UpgradeModal,
      {
        visible: isModalUpgradeVisible,
        onCancel: handleUpgradeCancel,
        currentSubscription,
        onUpgradeSuccess: handleUpgradeSuccess
      }
    ),
    isRenewalModalVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RenewalModal,
      {
        visible: isRenewalModalVisible,
        onCancel: handleRenewCancel,
        currentSubscription,
        onRenewalSuccess: handleRenewalSuccess
      }
    ),
    isChangePlanModalVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChangePlanModal,
      {
        visible: isChangePlanModalVisible,
        onCancel: handleChangePlanCancel,
        currentSubscription,
        onPlanChangeSuccess: handleChangePlanSuccess
      }
    ),
    isChangeTeamModalVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChangeTeamModal,
      {
        visible: isChangeTeamModalVisible,
        onCancel: handleChangeTeamCancel,
        currentSubscription,
        onTeamChangeSuccess: handleChangeTeamSuccess
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RedeemCodeModal,
      {
        visible: isRedeemCodeModalVisible,
        onCancel: () => setIsRedeemCodeModalVisible(false),
        onSuccess: handleUpgradeSuccess
      }
    )
  ] });
};
const GiftBox = "" + new URL("gift-box-L6Hyt2zB.png", import.meta.url).href;
const LimitedTimeOffer = ({ onClick }) => {
  const { t } = useTranslation(["upgrade-plan"]);
  const [timeLeft, setTimeLeft] = reactExports.useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isActive, setIsActive] = reactExports.useState(false);
  const [isEligible, setIsEligible] = reactExports.useState(null);
  const checkEligibility = reactExports.useCallback(async () => {
    try {
      const res = await getFlashSaleEligibility();
      if (res.success && res.data) {
        const hasPurchased = res.data.purchasedPlans && res.data.purchasedPlans.length > 0;
        setIsEligible(!hasPurchased);
      }
    } catch (error) {
      console.error("检查购买资格失败:", error);
      setIsEligible(false);
    }
  }, []);
  reactExports.useEffect(() => {
    checkEligibility();
    const handlePurchaseSuccess = () => {
      checkEligibility();
    };
    window.addEventListener("flash-sale-purchase-success", handlePurchaseSuccess);
    return () => {
      window.removeEventListener("flash-sale-purchase-success", handlePurchaseSuccess);
    };
  }, [checkEligibility]);
  const serverTimeOffsetRef = reactExports.useRef(0);
  const statusDataRef = reactExports.useRef(null);
  const calculateTimeLeft = reactExports.useCallback((statusData, useLocalTime = false) => {
    const now = useLocalTime ? Date.now() + serverTimeOffsetRef.current : new Date(statusData.serverTime).getTime();
    if (statusData.isActive && statusData.currentSession) {
      const endTime = new Date(statusData.currentSession.endTime).getTime();
      const diff = Math.max(0, endTime - now);
      const hours = Math.floor(diff / (1e3 * 60 * 60));
      const minutes = Math.floor(diff % (1e3 * 60 * 60) / (1e3 * 60));
      const seconds = Math.floor(diff % (1e3 * 60) / 1e3);
      setTimeLeft({ hours, minutes, seconds });
      setIsActive(true);
    } else if (statusData.nextSession) {
      const startTime = new Date(statusData.nextSession.startTime).getTime();
      const diff = Math.max(0, startTime - now);
      const hours = Math.floor(diff / (1e3 * 60 * 60));
      const minutes = Math.floor(diff % (1e3 * 60 * 60) / (1e3 * 60));
      const seconds = Math.floor(diff % (1e3 * 60) / 1e3);
      setTimeLeft({ hours, minutes, seconds });
      setIsActive(false);
    }
  }, []);
  reactExports.useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await getFlashSaleStatus();
        if (res.success && res.data) {
          const serverTime = new Date(res.data.serverTime).getTime();
          serverTimeOffsetRef.current = serverTime - Date.now();
          statusDataRef.current = res.data;
          calculateTimeLeft(res.data);
        }
      } catch (error) {
        console.error("获取抢购状态失败:", error);
      }
    };
    fetchStatus();
    const syncTimer = setInterval(fetchStatus, 15e3);
    return () => clearInterval(syncTimer);
  }, [calculateTimeLeft]);
  reactExports.useEffect(() => {
    const timer = setInterval(() => {
      if (statusDataRef.current) {
        calculateTimeLeft(statusDataRef.current, true);
      }
    }, 1e3);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);
  const formatTime = (h, m, s) => {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };
  if (isEligible === false) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex items-center cursor-pointer select-none",
      style: { width: 172, height: 93 },
      onClick,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: GiftBox,
            alt: "gift",
            className: "absolute z-30",
            style: {
              width: 97,
              height: 97,
              left: -4,
              top: 0,
              objectFit: "cover"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute",
            style: {
              left: 50,
              top: 31,
              width: 131,
              height: 40,
              background: "#CECEFF",
              borderRadius: "0px 9999px 9999px 0px",
              boxShadow: "0px 7px 13px 0px rgba(80, 80, 250, 0.2)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute flex items-center justify-center",
            style: {
              left: 61,
              top: 35,
              width: 116,
              height: 33,
              background: isActive ? "linear-gradient(-90deg, rgba(255, 77, 79, 1) 14%, rgba(255, 120, 50, 1) 100%)" : "linear-gradient(-90deg, rgba(23, 23, 255, 1) 14%, rgba(131, 49, 255, 1) 100%)",
              borderRadius: "0px 99px 99px 0px",
              boxShadow: "inset -1.5px -1.5px 7.5px 0px rgba(255, 255, 255, 0.4), inset 1.5px -1.5px 7.5px 0px rgba(255, 255, 255, 0.4)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  fontFamily: '"Alimama ShuHeiTi", sans-serif',
                  fontWeight: 700,
                  fontSize: 18,
                  lineHeight: "24px",
                  letterSpacing: "0.06em",
                  color: "#FFFFFF",
                  textAlign: "center"
                },
                children: t("upgrade-plan:limitedOffer.flashSaleCountdown", { defaultValue: "抢购倒计时" })
              }
            )
          }
        ),
        !isActive && (timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute flex items-center justify-center",
            style: {
              left: 50,
              right: 0,
              top: 70,
              gap: 4
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    fontFamily: "Roboto, sans-serif",
                    fontWeight: 500,
                    fontSize: 10,
                    lineHeight: "2em",
                    background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    whiteSpace: "nowrap",
                    flexShrink: 0
                  },
                  children: t("upgrade-plan:limitedOffer.countdown", { defaultValue: "倒计时" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    fontFamily: "Roboto, sans-serif",
                    fontWeight: 500,
                    fontSize: 12,
                    lineHeight: "1.714em",
                    background: "linear-gradient(225deg, rgba(125, 65, 255, 1) 0%, rgba(94, 81, 255, 1) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    whiteSpace: "nowrap",
                    flexShrink: 0
                  },
                  children: formatTime(timeLeft.hours, timeLeft.minutes, timeLeft.seconds)
                }
              )
            ]
          }
        )
      ]
    }
  );
};
const UpgradePlanPage = () => {
  const { t } = useTranslation(["upgrade-plan", "common"]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [limitedOfferModalVisible, setLimitedOfferModalVisible] = reactExports.useState(false);
  const [showLimitedOffer, setShowLimitedOffer] = reactExports.useState(false);
  const activeTab = searchParams.get("activeTab") || "costCenter";
  reactExports.useEffect(() => {
    const fetchFlashSaleStatus = async () => {
      try {
        const response = await request("/api/flash-sale/config", {
          method: "GET"
        });
        if (response.success && response.data) {
          setShowLimitedOffer(!!response.data.enabled);
        }
      } catch (error) {
        console.error("获取限时抢购状态失败:", error);
      }
    };
    fetchFlashSaleStatus();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full bg-white rounded-20  overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-5 pb-3 border-basic-light-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[26px] font-semibold leading-8 text-basic-light-10 mb-0", children: t("upgrade-plan:title") }),
      showLimitedOffer && /* @__PURE__ */ jsxRuntimeExports.jsx(LimitedTimeOffer, { onClick: () => setLimitedOfferModalVisible(true) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 border-b border-basic-light-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        activeKey: activeTab,
        onChange: (key) => {
          const newUrl = key === "costCenter" ? "/upgrade-plan" : `/upgrade-plan?activeTab=${key}`;
          navigate(newUrl);
        },
        className: "upgrade-plan-main-tabs",
        items: [
          {
            key: "costCenter",
            label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: RulerCrossPenOpen, alt: "", className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("upgrade-plan:tabs.costCenter") })
            ] })
          }
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[calc(100%-140px)] overflow-auto", children: activeTab === "costCenter" && /* @__PURE__ */ jsxRuntimeExports.jsx(CostCenter, { activeTab }) }),
    limitedOfferModalVisible && /* @__PURE__ */ jsxRuntimeExports.jsx(
      LimitedTimeOfferModal,
      {
        visible: limitedOfferModalVisible,
        onCancel: () => setLimitedOfferModalVisible(false)
      }
    )
  ] });
};
export {
  UpgradePlanPage as default
};
