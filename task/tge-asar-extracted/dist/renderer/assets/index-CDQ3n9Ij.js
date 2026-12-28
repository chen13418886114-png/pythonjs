import { R as React, r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { E as EmptyFolderIcon } from "./Emptyfolder-BW2SB0wi.js";
import { r as refreshSvg } from "./Refresh-BdB0rbOl.js";
import { Q as QuestionCircleIcon } from "./QuestionCircleIcon-CesI218p.js";
import { C as ConfigContext, c as classNames, as as cloneElement, I as genStyleHooks, am as merge, ag as unit, ao as resetComponent, u as useComponentConfig, aV as useSize, aW as mergeProps, _ as _toConsumableArray, s as request, b as useTranslation, a as useInitialState, B as Button, M as Modal } from "./index-DIDChr1b.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { R as RefIcon } from "./SearchOutlined-DNuumYGQ.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { c as useBreakpoint, r as responsiveArray, T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { D as DefaultRenderEmpty } from "./index-DEVh_icG.js";
import { C as Col, R as Row } from "./row-D2UU9KGC.js";
import { P as Pagination } from "./Pagination-BqK6OjNI.js";
import { A as Avatar } from "./index-CefheRKT.js";
import { T as Tag } from "./index-CMrmgu8O.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./CheckOutlined-D3cZG7v0.js";
const ListContext = /* @__PURE__ */ React.createContext({});
ListContext.Consumer;
var __rest$1 = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
const Meta = (_a) => {
  var {
    prefixCls: customizePrefixCls,
    className,
    avatar,
    title,
    description
  } = _a, others = __rest$1(_a, ["prefixCls", "className", "avatar", "title", "description"]);
  const {
    getPrefixCls
  } = reactExports.useContext(ConfigContext);
  const prefixCls = getPrefixCls("list", customizePrefixCls);
  const classString = classNames(`${prefixCls}-item-meta`, className);
  const content = /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-item-meta-content`
  }, title && /* @__PURE__ */ React.createElement("h4", {
    className: `${prefixCls}-item-meta-title`
  }, title), description && /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-item-meta-description`
  }, description));
  return /* @__PURE__ */ React.createElement("div", Object.assign({}, others, {
    className: classString
  }), avatar && /* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-item-meta-avatar`
  }, avatar), (title || description) && content);
};
const InternalItem = /* @__PURE__ */ React.forwardRef((props, ref) => {
  const {
    prefixCls: customizePrefixCls,
    children,
    actions,
    extra,
    styles: styles2,
    className,
    classNames: customizeClassNames,
    colStyle
  } = props, others = __rest$1(props, ["prefixCls", "children", "actions", "extra", "styles", "className", "classNames", "colStyle"]);
  const {
    grid,
    itemLayout
  } = reactExports.useContext(ListContext);
  const {
    getPrefixCls,
    list
  } = reactExports.useContext(ConfigContext);
  const moduleClass = (moduleName) => {
    var _a, _b;
    return classNames((_b = (_a = list === null || list === void 0 ? void 0 : list.item) === null || _a === void 0 ? void 0 : _a.classNames) === null || _b === void 0 ? void 0 : _b[moduleName], customizeClassNames === null || customizeClassNames === void 0 ? void 0 : customizeClassNames[moduleName]);
  };
  const moduleStyle = (moduleName) => {
    var _a, _b;
    return Object.assign(Object.assign({}, (_b = (_a = list === null || list === void 0 ? void 0 : list.item) === null || _a === void 0 ? void 0 : _a.styles) === null || _b === void 0 ? void 0 : _b[moduleName]), styles2 === null || styles2 === void 0 ? void 0 : styles2[moduleName]);
  };
  const isItemContainsTextNodeAndNotSingular = () => {
    let result = false;
    reactExports.Children.forEach(children, (element) => {
      if (typeof element === "string") {
        result = true;
      }
    });
    return result && reactExports.Children.count(children) > 1;
  };
  const isFlexMode = () => {
    if (itemLayout === "vertical") {
      return !!extra;
    }
    return !isItemContainsTextNodeAndNotSingular();
  };
  const prefixCls = getPrefixCls("list", customizePrefixCls);
  const actionsContent = actions && actions.length > 0 && /* @__PURE__ */ React.createElement("ul", {
    className: classNames(`${prefixCls}-item-action`, moduleClass("actions")),
    key: "actions",
    style: moduleStyle("actions")
  }, actions.map((action, i) => (
    // eslint-disable-next-line react/no-array-index-key
    /* @__PURE__ */ React.createElement("li", {
      key: `${prefixCls}-item-action-${i}`
    }, action, i !== actions.length - 1 && /* @__PURE__ */ React.createElement("em", {
      className: `${prefixCls}-item-action-split`
    }))
  )));
  const Element = grid ? "div" : "li";
  const itemChildren = /* @__PURE__ */ React.createElement(Element, Object.assign({}, others, !grid ? {
    ref
  } : {}, {
    className: classNames(`${prefixCls}-item`, {
      [`${prefixCls}-item-no-flex`]: !isFlexMode()
    }, className)
  }), itemLayout === "vertical" && extra ? [/* @__PURE__ */ React.createElement("div", {
    className: `${prefixCls}-item-main`,
    key: "content"
  }, children, actionsContent), /* @__PURE__ */ React.createElement("div", {
    className: classNames(`${prefixCls}-item-extra`, moduleClass("extra")),
    key: "extra",
    style: moduleStyle("extra")
  }, extra)] : [children, actionsContent, cloneElement(extra, {
    key: "extra"
  })]);
  return grid ? /* @__PURE__ */ React.createElement(Col, {
    ref,
    flex: 1,
    style: colStyle
  }, itemChildren) : itemChildren;
});
const Item = InternalItem;
Item.Meta = Meta;
const genBorderedStyle = (token) => {
  const {
    listBorderedCls,
    componentCls,
    paddingLG,
    margin,
    itemPaddingSM,
    itemPaddingLG,
    marginLG,
    borderRadiusLG
  } = token;
  const innerCornerBorderRadius = unit(token.calc(borderRadiusLG).sub(token.lineWidth).equal());
  return {
    [listBorderedCls]: {
      border: `${unit(token.lineWidth)} ${token.lineType} ${token.colorBorder}`,
      borderRadius: borderRadiusLG,
      [`${componentCls}-header`]: {
        borderRadius: `${innerCornerBorderRadius} ${innerCornerBorderRadius} 0 0`
      },
      [`${componentCls}-footer`]: {
        borderRadius: `0 0 ${innerCornerBorderRadius} ${innerCornerBorderRadius}`
      },
      [`${componentCls}-header,${componentCls}-footer,${componentCls}-item`]: {
        paddingInline: paddingLG
      },
      [`${componentCls}-pagination`]: {
        margin: `${unit(margin)} ${unit(marginLG)}`
      }
    },
    [`${listBorderedCls}${componentCls}-sm`]: {
      [`${componentCls}-item,${componentCls}-header,${componentCls}-footer`]: {
        padding: itemPaddingSM
      }
    },
    [`${listBorderedCls}${componentCls}-lg`]: {
      [`${componentCls}-item,${componentCls}-header,${componentCls}-footer`]: {
        padding: itemPaddingLG
      }
    }
  };
};
const genResponsiveStyle = (token) => {
  const {
    componentCls,
    screenSM,
    screenMD,
    marginLG,
    marginSM,
    margin
  } = token;
  return {
    [`@media screen and (max-width:${screenMD}px)`]: {
      [componentCls]: {
        [`${componentCls}-item`]: {
          [`${componentCls}-item-action`]: {
            marginInlineStart: marginLG
          }
        }
      },
      [`${componentCls}-vertical`]: {
        [`${componentCls}-item`]: {
          [`${componentCls}-item-extra`]: {
            marginInlineStart: marginLG
          }
        }
      }
    },
    [`@media screen and (max-width: ${screenSM}px)`]: {
      [componentCls]: {
        [`${componentCls}-item`]: {
          flexWrap: "wrap",
          [`${componentCls}-action`]: {
            marginInlineStart: marginSM
          }
        }
      },
      [`${componentCls}-vertical`]: {
        [`${componentCls}-item`]: {
          flexWrap: "wrap-reverse",
          [`${componentCls}-item-main`]: {
            minWidth: token.contentWidth
          },
          [`${componentCls}-item-extra`]: {
            margin: `auto auto ${unit(margin)}`
          }
        }
      }
    }
  };
};
const genBaseStyle = (token) => {
  const {
    componentCls,
    antCls,
    controlHeight,
    minHeight,
    paddingSM,
    marginLG,
    padding,
    itemPadding,
    colorPrimary,
    itemPaddingSM,
    itemPaddingLG,
    paddingXS,
    margin,
    colorText,
    colorTextDescription,
    motionDurationSlow,
    lineWidth,
    headerBg,
    footerBg,
    emptyTextPadding,
    metaMarginBottom,
    avatarMarginRight,
    titleMarginBottom,
    descriptionFontSize
  } = token;
  return {
    [componentCls]: Object.assign(Object.assign({}, resetComponent(token)), {
      position: "relative",
      // fix https://github.com/ant-design/ant-design/issues/46177
      ["--rc-virtual-list-scrollbar-bg"]: token.colorSplit,
      "*": {
        outline: "none"
      },
      [`${componentCls}-header`]: {
        background: headerBg
      },
      [`${componentCls}-footer`]: {
        background: footerBg
      },
      [`${componentCls}-header, ${componentCls}-footer`]: {
        paddingBlock: paddingSM
      },
      [`${componentCls}-pagination`]: {
        marginBlockStart: marginLG,
        // https://github.com/ant-design/ant-design/issues/20037
        [`${antCls}-pagination-options`]: {
          textAlign: "start"
        }
      },
      [`${componentCls}-spin`]: {
        minHeight,
        textAlign: "center"
      },
      [`${componentCls}-items`]: {
        margin: 0,
        padding: 0,
        listStyle: "none"
      },
      [`${componentCls}-item`]: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: itemPadding,
        color: colorText,
        [`${componentCls}-item-meta`]: {
          display: "flex",
          flex: 1,
          alignItems: "flex-start",
          maxWidth: "100%",
          [`${componentCls}-item-meta-avatar`]: {
            marginInlineEnd: avatarMarginRight
          },
          [`${componentCls}-item-meta-content`]: {
            flex: "1 0",
            width: 0,
            color: colorText
          },
          [`${componentCls}-item-meta-title`]: {
            margin: `0 0 ${unit(token.marginXXS)} 0`,
            color: colorText,
            fontSize: token.fontSize,
            lineHeight: token.lineHeight,
            "> a": {
              color: colorText,
              transition: `all ${motionDurationSlow}`,
              "&:hover": {
                color: colorPrimary
              }
            }
          },
          [`${componentCls}-item-meta-description`]: {
            color: colorTextDescription,
            fontSize: descriptionFontSize,
            lineHeight: token.lineHeight
          }
        },
        [`${componentCls}-item-action`]: {
          flex: "0 0 auto",
          marginInlineStart: token.marginXXL,
          padding: 0,
          fontSize: 0,
          listStyle: "none",
          "& > li": {
            position: "relative",
            display: "inline-block",
            padding: `0 ${unit(paddingXS)}`,
            color: colorTextDescription,
            fontSize: token.fontSize,
            lineHeight: token.lineHeight,
            textAlign: "center",
            "&:first-child": {
              paddingInlineStart: 0
            }
          },
          [`${componentCls}-item-action-split`]: {
            position: "absolute",
            insetBlockStart: "50%",
            insetInlineEnd: 0,
            width: lineWidth,
            height: token.calc(token.fontHeight).sub(token.calc(token.marginXXS).mul(2)).equal(),
            transform: "translateY(-50%)",
            backgroundColor: token.colorSplit
          }
        }
      },
      [`${componentCls}-empty`]: {
        padding: `${unit(padding)} 0`,
        color: colorTextDescription,
        fontSize: token.fontSizeSM,
        textAlign: "center"
      },
      [`${componentCls}-empty-text`]: {
        padding: emptyTextPadding,
        color: token.colorTextDisabled,
        fontSize: token.fontSize,
        textAlign: "center"
      },
      // ============================ without flex ============================
      [`${componentCls}-item-no-flex`]: {
        display: "block"
      }
    }),
    [`${componentCls}-grid ${antCls}-col > ${componentCls}-item`]: {
      display: "block",
      maxWidth: "100%",
      marginBlockEnd: margin,
      paddingBlock: 0,
      borderBlockEnd: "none"
    },
    [`${componentCls}-vertical ${componentCls}-item`]: {
      alignItems: "initial",
      [`${componentCls}-item-main`]: {
        display: "block",
        flex: 1
      },
      [`${componentCls}-item-extra`]: {
        marginInlineStart: marginLG
      },
      [`${componentCls}-item-meta`]: {
        marginBlockEnd: metaMarginBottom,
        [`${componentCls}-item-meta-title`]: {
          marginBlockStart: 0,
          marginBlockEnd: titleMarginBottom,
          color: colorText,
          fontSize: token.fontSizeLG,
          lineHeight: token.lineHeightLG
        }
      },
      [`${componentCls}-item-action`]: {
        marginBlockStart: padding,
        marginInlineStart: "auto",
        "> li": {
          padding: `0 ${unit(padding)}`,
          "&:first-child": {
            paddingInlineStart: 0
          }
        }
      }
    },
    [`${componentCls}-split ${componentCls}-item`]: {
      borderBlockEnd: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`,
      "&:last-child": {
        borderBlockEnd: "none"
      }
    },
    [`${componentCls}-split ${componentCls}-header`]: {
      borderBlockEnd: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`
    },
    [`${componentCls}-split${componentCls}-empty ${componentCls}-footer`]: {
      borderTop: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`
    },
    [`${componentCls}-loading ${componentCls}-spin-nested-loading`]: {
      minHeight: controlHeight
    },
    [`${componentCls}-split${componentCls}-something-after-last-item ${antCls}-spin-container > ${componentCls}-items > ${componentCls}-item:last-child`]: {
      borderBlockEnd: `${unit(token.lineWidth)} ${token.lineType} ${token.colorSplit}`
    },
    [`${componentCls}-lg ${componentCls}-item`]: {
      padding: itemPaddingLG
    },
    [`${componentCls}-sm ${componentCls}-item`]: {
      padding: itemPaddingSM
    },
    // Horizontal
    [`${componentCls}:not(${componentCls}-vertical)`]: {
      [`${componentCls}-item-no-flex`]: {
        [`${componentCls}-item-action`]: {
          float: "right"
        }
      }
    }
  };
};
const prepareComponentToken = (token) => ({
  contentWidth: 220,
  itemPadding: `${unit(token.paddingContentVertical)} 0`,
  itemPaddingSM: `${unit(token.paddingContentVerticalSM)} ${unit(token.paddingContentHorizontal)}`,
  itemPaddingLG: `${unit(token.paddingContentVerticalLG)} ${unit(token.paddingContentHorizontalLG)}`,
  headerBg: "transparent",
  footerBg: "transparent",
  emptyTextPadding: token.padding,
  metaMarginBottom: token.padding,
  avatarMarginRight: token.padding,
  titleMarginBottom: token.paddingSM,
  descriptionFontSize: token.fontSize
});
const useStyle = genStyleHooks("List", (token) => {
  const listToken = merge(token, {
    listBorderedCls: `${token.componentCls}-bordered`,
    minHeight: token.controlHeightLG
  });
  return [genBaseStyle(listToken), genBorderedStyle(listToken), genResponsiveStyle(listToken)];
}, prepareComponentToken);
var __rest = function(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
function InternalList(props, ref) {
  const {
    pagination = false,
    prefixCls: customizePrefixCls,
    bordered = false,
    split = true,
    className,
    rootClassName,
    style,
    children,
    itemLayout,
    loadMore,
    grid,
    dataSource = [],
    size: customizeSize,
    header,
    footer,
    loading = false,
    rowKey,
    renderItem,
    locale
  } = props, rest = __rest(props, ["pagination", "prefixCls", "bordered", "split", "className", "rootClassName", "style", "children", "itemLayout", "loadMore", "grid", "dataSource", "size", "header", "footer", "loading", "rowKey", "renderItem", "locale"]);
  const paginationObj = pagination && typeof pagination === "object" ? pagination : {};
  const [paginationCurrent, setPaginationCurrent] = reactExports.useState(paginationObj.defaultCurrent || 1);
  const [paginationSize, setPaginationSize] = reactExports.useState(paginationObj.defaultPageSize || 10);
  const {
    getPrefixCls,
    direction,
    className: contextClassName,
    style: contextStyle
  } = useComponentConfig("list");
  const {
    renderEmpty
  } = reactExports.useContext(ConfigContext);
  const defaultPaginationProps = {
    current: 1,
    total: 0,
    position: "bottom"
  };
  const triggerPaginationEvent = (eventName) => (page, pageSize) => {
    var _a;
    setPaginationCurrent(page);
    setPaginationSize(pageSize);
    if (pagination) {
      (_a = pagination === null || pagination === void 0 ? void 0 : pagination[eventName]) === null || _a === void 0 ? void 0 : _a.call(pagination, page, pageSize);
    }
  };
  const onPaginationChange = triggerPaginationEvent("onChange");
  const onPaginationShowSizeChange = triggerPaginationEvent("onShowSizeChange");
  const renderInternalItem = (item, index) => {
    if (!renderItem) {
      return null;
    }
    let key;
    if (typeof rowKey === "function") {
      key = rowKey(item);
    } else if (rowKey) {
      key = item[rowKey];
    } else {
      key = item.key;
    }
    if (!key) {
      key = `list-item-${index}`;
    }
    return /* @__PURE__ */ reactExports.createElement(reactExports.Fragment, {
      key
    }, renderItem(item, index));
  };
  const isSomethingAfterLastItem = !!(loadMore || pagination || footer);
  const prefixCls = getPrefixCls("list", customizePrefixCls);
  const [wrapCSSVar, hashId, cssVarCls] = useStyle(prefixCls);
  let loadingProp = loading;
  if (typeof loadingProp === "boolean") {
    loadingProp = {
      spinning: loadingProp
    };
  }
  const isLoading = !!(loadingProp === null || loadingProp === void 0 ? void 0 : loadingProp.spinning);
  const mergedSize = useSize(customizeSize);
  let sizeCls = "";
  switch (mergedSize) {
    case "large":
      sizeCls = "lg";
      break;
    case "small":
      sizeCls = "sm";
      break;
  }
  const classString = classNames(prefixCls, {
    [`${prefixCls}-vertical`]: itemLayout === "vertical",
    [`${prefixCls}-${sizeCls}`]: sizeCls,
    [`${prefixCls}-split`]: split,
    [`${prefixCls}-bordered`]: bordered,
    [`${prefixCls}-loading`]: isLoading,
    [`${prefixCls}-grid`]: !!grid,
    [`${prefixCls}-something-after-last-item`]: isSomethingAfterLastItem,
    [`${prefixCls}-rtl`]: direction === "rtl"
  }, contextClassName, className, rootClassName, hashId, cssVarCls);
  const paginationProps = mergeProps(defaultPaginationProps, {
    total: dataSource.length,
    current: paginationCurrent,
    pageSize: paginationSize
  }, pagination || {});
  const largestPage = Math.ceil(paginationProps.total / paginationProps.pageSize);
  paginationProps.current = Math.min(paginationProps.current, largestPage);
  const paginationContent = pagination && /* @__PURE__ */ reactExports.createElement("div", {
    className: classNames(`${prefixCls}-pagination`)
  }, /* @__PURE__ */ reactExports.createElement(Pagination, Object.assign({
    align: "end"
  }, paginationProps, {
    onChange: onPaginationChange,
    onShowSizeChange: onPaginationShowSizeChange
  })));
  let splitDataSource = _toConsumableArray(dataSource);
  if (pagination) {
    if (dataSource.length > (paginationProps.current - 1) * paginationProps.pageSize) {
      splitDataSource = _toConsumableArray(dataSource).splice((paginationProps.current - 1) * paginationProps.pageSize, paginationProps.pageSize);
    }
  }
  const needResponsive = Object.keys(grid || {}).some((key) => ["xs", "sm", "md", "lg", "xl", "xxl"].includes(key));
  const screens = useBreakpoint(needResponsive);
  const currentBreakpoint = reactExports.useMemo(() => {
    for (let i = 0; i < responsiveArray.length; i += 1) {
      const breakpoint = responsiveArray[i];
      if (screens[breakpoint]) {
        return breakpoint;
      }
    }
    return void 0;
  }, [screens]);
  const colStyle = reactExports.useMemo(() => {
    if (!grid) {
      return void 0;
    }
    const columnCount = currentBreakpoint && grid[currentBreakpoint] ? grid[currentBreakpoint] : grid.column;
    if (columnCount) {
      return {
        width: `${100 / columnCount}%`,
        maxWidth: `${100 / columnCount}%`
      };
    }
  }, [JSON.stringify(grid), currentBreakpoint]);
  let childrenContent = isLoading && /* @__PURE__ */ reactExports.createElement("div", {
    style: {
      minHeight: 53
    }
  });
  if (splitDataSource.length > 0) {
    const items = splitDataSource.map(renderInternalItem);
    childrenContent = grid ? /* @__PURE__ */ reactExports.createElement(Row, {
      gutter: grid.gutter
    }, reactExports.Children.map(items, (child) => /* @__PURE__ */ reactExports.createElement("div", {
      key: child === null || child === void 0 ? void 0 : child.key,
      style: colStyle
    }, child))) : /* @__PURE__ */ reactExports.createElement("ul", {
      className: `${prefixCls}-items`
    }, items);
  } else if (!children && !isLoading) {
    childrenContent = /* @__PURE__ */ reactExports.createElement("div", {
      className: `${prefixCls}-empty-text`
    }, (locale === null || locale === void 0 ? void 0 : locale.emptyText) || (renderEmpty === null || renderEmpty === void 0 ? void 0 : renderEmpty("List")) || /* @__PURE__ */ reactExports.createElement(DefaultRenderEmpty, {
      componentName: "List"
    }));
  }
  const paginationPosition = paginationProps.position;
  const contextValue = reactExports.useMemo(() => ({
    grid,
    itemLayout
  }), [JSON.stringify(grid), itemLayout]);
  return wrapCSSVar(/* @__PURE__ */ reactExports.createElement(ListContext.Provider, {
    value: contextValue
  }, /* @__PURE__ */ reactExports.createElement("div", Object.assign({
    ref,
    style: Object.assign(Object.assign({}, contextStyle), style),
    className: classString
  }, rest), (paginationPosition === "top" || paginationPosition === "both") && paginationContent, header && /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-header`
  }, header), /* @__PURE__ */ reactExports.createElement(Spin, Object.assign({}, loadingProp), childrenContent, children), footer && /* @__PURE__ */ reactExports.createElement("div", {
    className: `${prefixCls}-footer`
  }, footer), loadMore || (paginationPosition === "bottom" || paginationPosition === "both") && paginationContent)));
}
const ListWithForwardRef = /* @__PURE__ */ reactExports.forwardRef(InternalList);
const List = ListWithForwardRef;
List.Item = Item;
async function generateInviteCode(data) {
  return request("/api/invite-relations/generate-code", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
async function getInviteStats() {
  return request("/api/invite-relations/stats", {
    method: "GET"
  });
}
async function getMyInviteCode() {
  return request("/api/invite-relations/my-code", {
    method: "GET"
  });
}
async function getMyInvites(params) {
  const finalParams = {
    ...params,
    withCommissions: params?.withCommissions ?? true
    // 默认包含佣金信息
  };
  return request("/api/invite-relations/my-invites", {
    method: "GET",
    params: finalParams
  });
}
const pageContainer = "_pageContainer_19vbj_2";
const pageHeader = "_pageHeader_19vbj_14";
const heading = "_heading_19vbj_28";
const mainLayout = "_mainLayout_19vbj_36";
const inviteRecordCard = "_inviteRecordCard_19vbj_47";
const progressCard = "_progressCard_19vbj_59";
const myInviteCard = "_myInviteCard_19vbj_71";
const emptyContainer = "_emptyContainer_19vbj_83";
const customTabs = "_customTabs_19vbj_122";
const styles = {
  pageContainer,
  pageHeader,
  heading,
  mainLayout,
  inviteRecordCard,
  progressCard,
  myInviteCard,
  emptyContainer,
  customTabs
};
const FONT_STYLES = {
  // 页面标题
  pageTitle: {
    fontFamily: "PingFang SC",
    lineHeight: "2rem"
    // 32px
  },
  // 卡片标题
  cardTitle: {
    fontFamily: "PingFang SC",
    lineHeight: "1.4rem"
    // 22.4px
  },
  // 进度标题
  progressTitle: {
    fontFamily: "PingFang SC",
    lineHeight: "1.5rem"
    // 24px
  },
  // 进度副标题
  progressSubtitle: {
    fontFamily: "PingFang SC",
    lineHeight: "1.375rem"
    // 22px
  },
  // 进度描述
  progressDescription: {
    fontFamily: "PingFang SC",
    lineHeight: "1rem"
    // 16px
  },
  // 统计数字
  statsNumber: {
    fontFamily: "DINPro",
    lineHeight: "3.22rem"
    // 51.52px
  },
  // 统计标签
  statsLabel: {
    fontFamily: "PingFang SC"
  }
};
const INPUT_STYLES = {
  // 搜索输入框
  search: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.625rem"
    // 26px
  },
  // 邀请链接输入框
  inviteLink: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    color: "var(--Basic_light-10)",
    border: "1px solid #C5CEE0"
  }
};
const BUTTON_STYLES = {
  // 刷新按钮
  refresh: {
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    color: "var(--Basic_light-6)"
  },
  // 复制按钮
  copy: {
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    color: "var(--Basic_light-6)"
  },
  // 渐变按钮（重新生成、提现）
  gradient: {
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    // 0 4px 8px 0
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    color: "white"
  },
  // 小渐变按钮
  gradientSmall: {
    background: "linear-gradient(225deg, #7D41FF 0%, #5E51FF 100%)",
    boxShadow: "0 0.25rem 0.5rem 0 rgba(0, 0, 0, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
    // 0 4px 8px 0
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.5rem",
    // 24px
    color: "white"
  }
};
const TAG_STYLES = {
  // 状态标签基础样式
  base: {
    border: "none",
    borderRadius: "0.25rem",
    // 4px
    padding: "0.125rem 0.5rem"
    // 2px 8px
  }
};
const LIST_STYLES = {
  // 列表项
  listItem: {
    padding: "0.75rem 0",
    // 12px 0
    borderBottom: "1px solid #E4E9F2"
  },
  // 列表项内容
  listItemContent: {
    width: "100%"
  },
  // 头像
  avatar: {
    backgroundColor: "#5050FA",
    color: "#fff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 600
  }
};
const RefreshWhiteIcon = "data:image/svg+xml,%3csvg%20width='20'%20height='21'%20viewBox='0%200%2020%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.06647%209.91441H2.31647H3.06647ZM3.06647%2011.3033L2.53823%2011.8357C2.83064%2012.1258%203.3023%2012.1258%203.59471%2011.8357L3.06647%2011.3033ZM4.99455%2010.4468C5.2886%2010.1551%205.29046%209.68021%204.99872%209.38617C4.70698%209.09213%204.23211%209.09027%203.93807%209.38201L4.46631%209.91442L4.99455%2010.4468ZM2.19487%209.38201C1.90083%209.09027%201.42596%209.09213%201.13422%209.38617C0.842476%209.68021%200.844342%2010.1551%201.13838%2010.4468L1.66663%209.91442L2.19487%209.38201ZM15.4064%206.69609C15.6234%207.04896%2016.0853%207.15915%2016.4381%206.94222C16.791%206.72529%2016.9012%206.26338%2016.6843%205.91051L16.0454%206.3033L15.4064%206.69609ZM14.1431%203.37007C13.7903%203.15297%2013.3283%203.26294%2013.1112%203.6157C12.8941%203.96846%2013.0041%204.43043%2013.3569%204.64753L13.75%204.0088L14.1431%203.37007ZM10.3799%203.72765C10.7936%203.74792%2011.1455%203.42897%2011.1657%203.01525C11.186%202.60153%2010.867%202.24972%2010.4533%202.22945L10.4166%202.97855L10.3799%203.72765ZM10.0657%202.96997V2.21997C5.79148%202.21997%202.31647%205.65935%202.31647%209.91441H3.06647H3.81647C3.81647%206.49886%206.60877%203.71997%2010.0657%203.71997V2.96997ZM3.06647%209.91441H2.31647L2.31647%2011.3033H3.06647H3.81647L3.81647%209.91441L3.06647%209.91441ZM3.06647%2011.3033L3.59471%2011.8357L4.99455%2010.4468L4.46631%209.91442L3.93807%209.38201L2.53823%2010.7709L3.06647%2011.3033ZM3.06647%2011.3033L3.59471%2010.7709L2.19487%209.38201L1.66663%209.91442L1.13838%2010.4468L2.53823%2011.8357L3.06647%2011.3033ZM16.0454%206.3033L16.6843%205.91051C16.0496%204.87814%2015.1773%204.00658%2014.1431%203.37007L13.75%204.0088L13.3569%204.64753C14.1918%205.16136%2014.8953%205.86474%2015.4064%206.69609L16.0454%206.3033ZM10.4166%202.97855L10.4533%202.22945C10.3249%202.22315%2010.1956%202.21997%2010.0657%202.21997V2.96997V3.71997C10.1711%203.71997%2010.2759%203.72255%2010.3799%203.72765L10.4166%202.97855Z'%20fill='white'/%3e%3cpath%20d='M9.90232%2017.9701V18.7201V17.9701ZM16.9283%2011.0256H17.6783H16.9283ZM16.9283%209.63672L17.4555%209.1033C17.1633%208.81452%2016.6932%208.81452%2016.4011%209.1033L16.9283%209.63672ZM14.9959%2010.4922C14.7013%2010.7834%2014.6985%2011.2582%2014.9897%2011.5528C15.2809%2011.8474%2015.7557%2011.8502%2016.0503%2011.559L15.5231%2011.0256L14.9959%2010.4922ZM17.8063%2011.559C18.1009%2011.8502%2018.5757%2011.8474%2018.8669%2011.5528C19.1581%2011.2582%2019.1553%2010.7834%2018.8607%2010.4922L18.3335%2011.0256L17.8063%2011.559ZM4.53803%2014.2428C4.32049%2013.8903%203.8584%2013.7809%203.5059%2013.9985C3.15341%2014.216%203.044%2014.6781%203.26153%2015.0306L3.89978%2014.6367L4.53803%2014.2428ZM9.61664%2017.2138C9.20283%2017.1955%208.85257%2017.5162%208.83431%2017.93C8.81605%2018.3438%209.1367%2018.694%209.55051%2018.7123L9.58358%2017.963L9.61664%2017.2138ZM5.86316%2017.6017C6.21795%2017.8155%206.67886%2017.7012%206.89264%2017.3464C7.10642%2016.9917%206.99211%2016.5307%206.63733%2016.317L6.25024%2016.9594L5.86316%2017.6017ZM9.90232%2017.9701V18.7201C14.1886%2018.7201%2017.6783%2015.2834%2017.6783%2011.0256H16.9283H16.1783C16.1783%2014.4385%2013.3767%2017.2201%209.90232%2017.2201V17.9701ZM16.9283%2011.0256H17.6783V9.63672H16.9283H16.1783V11.0256H16.9283ZM16.9283%209.63672L16.4011%209.1033L14.9959%2010.4922L15.5231%2011.0256L16.0503%2011.559L17.4555%2010.1701L16.9283%209.63672ZM16.9283%209.63672L16.4011%2010.1701L17.8063%2011.559L18.3335%2011.0256L18.8607%2010.4922L17.4555%209.1033L16.9283%209.63672ZM9.58358%2017.963L9.55051%2018.7123C9.66718%2018.7175%209.78447%2018.7201%209.90232%2018.7201V17.9701V17.2201C9.80653%2017.2201%209.71129%2017.2179%209.61664%2017.2138L9.58358%2017.963ZM3.89978%2014.6367L3.26153%2015.0306C3.90913%2016.08%204.80299%2016.9629%205.86316%2017.6017L6.25024%2016.9594L6.63733%2016.317C5.78065%2015.8008%205.05945%2015.0878%204.53803%2014.2428L3.89978%2014.6367Z'%20fill='white'/%3e%3c/svg%3e";
const CopyIcon = "data:image/svg+xml,%3csvg%20width='20'%20height='21'%20viewBox='0%200%2020%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M17.4986%208.80339C17.4885%206.99086%2017.4081%206.00927%2016.7678%205.36895C16.0355%204.63672%2014.857%204.63672%2012.5%204.63672H10C7.64298%204.63672%206.46447%204.63672%205.73223%205.36895C5%206.10119%205%207.2797%205%209.63672V13.8034C5%2016.1604%205%2017.3389%205.73223%2018.0712C6.46447%2018.8034%207.64298%2018.8034%2010%2018.8034H12.5C14.857%2018.8034%2016.0355%2018.8034%2016.7678%2018.0712C17.5%2017.3389%2017.5%2016.1604%2017.5%2013.8034V12.9701M2.5%208.80339V13.8034C2.5%2015.1841%203.61929%2016.3034%205%2016.3034M15%204.63672C15%203.25601%2013.8807%202.13672%2012.5%202.13672H9.16667C6.02397%202.13672%204.45262%202.13672%203.47631%203.11303C2.93199%203.65735%202.69115%204.38662%202.58458%205.47005'%20stroke='%232E3A59'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3c/svg%3e";
const PromotionPage = () => {
  const { t } = useTranslation();
  const message = useAntdMessage();
  const currentUser = useInitialState((state) => state.currentUser);
  const [activeTab, setActiveTab] = reactExports.useState("invited");
  const [loading, setLoading] = reactExports.useState(true);
  const [statsData, setStatsData] = reactExports.useState(null);
  const [inviteLink, setInviteLink] = reactExports.useState("");
  const [generating, setGenerating] = reactExports.useState(false);
  const [codeLoading, setCodeLoading] = reactExports.useState(false);
  const [listLoading, setListLoading] = reactExports.useState(false);
  const [searchText, setSearchText] = reactExports.useState("");
  const [invitedUsers, setInvitedUsers] = reactExports.useState([]);
  const [total, setTotal] = reactExports.useState(0);
  const [currentPage, setCurrentPage] = reactExports.useState(1);
  const pageSize = 10;
  const fetchInviteStats = reactExports.useCallback(async () => {
    try {
      setLoading(true);
      const response = await getInviteStats();
      const stats = response.data;
      setStatsData({
        ...stats
      });
    } catch (error) {
      console.error("获取邀请统计失败:", error);
      message.error(t("promotion:messages.fetchStatsFailed"));
    } finally {
      setLoading(false);
    }
  }, []);
  const initializeInviteCode = reactExports.useCallback(async () => {
    if (!currentUser?.id) return;
    setCodeLoading(true);
    try {
      const currentCode = await getMyInviteCode();
      if (currentCode?.success) {
        setInviteLink(currentCode.data.url);
      } else {
        setInviteLink("");
      }
    } catch (error) {
      console.error("初始化邀请码失败:", error);
      const fallbackCode = `${currentUser?.id}_TEMP${Date.now().toString(36).toUpperCase()}`;
      setInviteLink(`${window.location.origin}/?code=${fallbackCode}`);
    } finally {
      setCodeLoading(false);
    }
  }, [currentUser?.id]);
  const fetchInvitedUsers = reactExports.useCallback(async (page = 1, search = "") => {
    try {
      setListLoading(true);
      const response = await getMyInvites({
        current: page,
        pageSize,
        search,
        withCommissions: true
      });
      if (response?.success && response.data) {
        const paginatedResponse = response;
        setInvitedUsers(paginatedResponse.data);
        setTotal(paginatedResponse.total || 0);
        setCurrentPage(page);
      } else {
        setInvitedUsers([]);
        setTotal(0);
      }
    } catch (error) {
      console.error("获取邀请用户列表失败:", error);
      setInvitedUsers([]);
      setTotal(0);
    } finally {
      setListLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    fetchInviteStats();
    initializeInviteCode();
  }, [fetchInviteStats, initializeInviteCode]);
  reactExports.useEffect(() => {
    fetchInvitedUsers(1, searchText);
  }, [fetchInvitedUsers, searchText]);
  const handleCopy = () => {
    if (!inviteLink) {
      message.warning(t("promotion:messages.copyWarning"));
      return;
    }
    navigator.clipboard.writeText(inviteLink);
    message.success(t("promotion:messages.copySuccess"));
  };
  const handleRegenerate = async () => {
    if (!currentUser?.id) return;
    Modal.confirm({
      title: t("promotion:myInvite.confirmTitle"),
      content: t("promotion:myInvite.confirmContent"),
      okText: t("promotion:myInvite.confirmOk"),
      cancelText: t("promotion:myInvite.confirmCancel"),
      onOk: async () => {
        try {
          setGenerating(true);
          const response = await generateInviteCode();
          if (response?.success && response.data) {
            setInviteLink(response.data.url);
            message.success(t("promotion:messages.generateSuccess"));
            await fetchInviteStats();
          }
        } catch (error) {
          console.error("生成邀请码失败:", error);
          message.error(t("promotion:messages.generateFailed"));
        } finally {
          setGenerating(false);
        }
      }
    });
  };
  const handleRefresh = () => {
    fetchInviteStats();
    message.success(t("promotion:messages.refreshSuccess"));
  };
  const getUserStatus = (user) => {
    if (user.totalCommissionAmount && user.totalCommissionAmount > 0) return "active";
    if (user.inviteRelation.inviteeId) return "registered";
    return "inactive";
  };
  const getStatusTag = (user) => {
    const status = getUserStatus(user);
    const config = {
      registered: {
        color: "#52C41A",
        backgroundColor: "#F6FFED",
        text: t("promotion:status.registered")
      },
      active: { color: "#FA8C16", backgroundColor: "#FFF7E6", text: t("promotion:status.active") },
      inactive: {
        color: "var(--app-text-muted)",
        backgroundColor: "var(--Basic_light-2)",
        text: t("promotion:status.inactive")
      }
    };
    const { color, backgroundColor, text } = config[status];
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { style: { ...TAG_STYLES.base, color, backgroundColor }, children: text });
  };
  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchInvitedUsers(page, searchText);
  };
  const getCommissionRate = (paidUsers) => {
    if (paidUsers >= 20) return 45;
    if (paidUsers >= 10) return 40;
    if (paidUsers >= 5) return 35;
    if (paidUsers >= 3) return 30;
    if (paidUsers >= 1) return 25;
    return 20;
  };
  const getNextMilestone = (paidUsers) => {
    if (paidUsers < 1) return 1;
    if (paidUsers < 3) return 3;
    if (paidUsers < 5) return 5;
    if (paidUsers < 10) return 10;
    if (paidUsers < 20) return 20;
    return 20;
  };
  const currentPaidUsers = statsData?.paidUsers || 0;
  const nextMilestone = getNextMilestone(currentPaidUsers);
  const currentCommissionRate = statsData?.commissionRate || getCommissionRate(currentPaidUsers);
  const isKol = statsData?.isKol || false;
  const inviteProgress = {
    current: currentPaidUsers,
    target: nextMilestone
  };
  const progressPercent = Math.min(
    Math.round(inviteProgress.current / inviteProgress.target * 100),
    100
  );
  const getBonusText = () => {
    if (isKol) {
      if (currentCommissionRate >= 45) {
        return t("promotion:progress.currentRate", { rate: currentCommissionRate });
      } else if (currentCommissionRate >= 40) {
        return t("promotion:progress.currentRate", { rate: currentCommissionRate });
      }
    }
    if (currentPaidUsers >= 20) {
      return t("promotion:progress.currentRate", { rate: currentCommissionRate });
    } else {
      const nextMilestone2 = getNextMilestone(currentPaidUsers);
      const nextRate = getCommissionRate(nextMilestone2);
      const remaining = nextMilestone2 - currentPaidUsers;
      return t("promotion:progress.nextMilestone", {
        currentRate: currentCommissionRate,
        remaining,
        nextRate
      });
    }
  };
  const filteredUsers = invitedUsers.filter((user) => {
    const status = getUserStatus(user);
    if (activeTab === "invited") return true;
    if (activeTab === "active") return status === "active" || status === "registered";
    if (activeTab === "inactive") return status === "inactive";
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.pageContainer, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.pageHeader, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.heading, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-[26px] font-semibold text-basic-light-10",
          style: FONT_STYLES.pageTitle,
          children: t("promotion:title")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tooltip,
        {
          title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("promotion:rewardNotice.rule1") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("promotion:rewardNotice.rule2") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("promotion:rewardNotice.rule3") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("promotion:rewardNotice.rule4") })
          ] }),
          placement: "bottomLeft",
          overlayStyle: { maxWidth: "25rem" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: QuestionCircleIcon,
                alt: t("promotion:rewardNotice.title"),
                className: "w-4 h-4"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-basic-light-7", children: t("promotion:rewardNotice.title") })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.mainLayout, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.inviteRecordCard, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-black", style: FONT_STYLES.cardTitle, children: t("promotion:inviteRecord.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: t("promotion:inviteRecord.search"),
              prefix: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, { className: "text-basic-light-5" }),
              value: searchText,
              onChange: (e) => setSearchText(e.target.value),
              className: "h-[38px] rounded-8",
              style: INPUT_STYLES.search
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto", children: listLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }) }) : !invitedUsers || invitedUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.emptyContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: EmptyFolderIcon,
              alt: t("promotion:emptyData"),
              className: "w-[183.2px] h-[176.8px]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-basic-light-5 text-center", children: t("promotion:emptyData") })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          List,
          {
            dataSource: invitedUsers,
            renderItem: (user) => /* @__PURE__ */ jsxRuntimeExports.jsx(List.Item, { style: LIST_STYLES.listItem, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LIST_STYLES.listItemContent, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { style: LIST_STYLES.avatar, children: (user.inviteRelation.inviteeName || t("promotion:inviteRecord.unknownUser")).charAt(0).toUpperCase() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-basic-light-10", children: user.inviteRelation.inviteeName || t("promotion:inviteRecord.unknownUser") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-basic-light-5", children: user.inviteRelation.inviteeEmail || t("promotion:inviteRecord.noEmail") })
                  ] })
                ] }),
                getStatusTag(user)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-basic-light-5", children: new Date(user.inviteRelation.createTime).toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-primary", children: [
                  "+",
                  user.totalCommissionAmount ?? 0,
                  " CNY"
                ] })
              ] })
            ] }) })
          }
        ) }),
        !listLoading && invitedUsers && invitedUsers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Pagination,
          {
            current: currentPage,
            total,
            pageSize,
            onChange: handlePageChange,
            showSizeChanger: false,
            size: "small",
            showTotal: (total2, range) => t("promotion:pagination", { start: range[0], end: range[1], total: total2 })
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.progressCard, children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-base font-semibold text-basic-light-6",
                  style: FONT_STYLES.progressTitle,
                  children: t("promotion:progress.title")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "112", height: "8", viewBox: "0 0 112 8", fill: "none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "112", height: "8", rx: "4", fill: "#C5CEE0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "rect",
                    {
                      width: `${progressPercent * 1.12}`,
                      height: "8",
                      rx: "4",
                      fill: "#5050FA"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "text-sm font-semibold text-basic-light-6",
                    style: FONT_STYLES.progressSubtitle,
                    children: [
                      inviteProgress.current,
                      "/",
                      inviteProgress.target
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-basic-light-8", style: FONT_STYLES.progressDescription, children: getBonusText() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleRefresh,
              className: "h-[42px] px-4 rounded-10 bg-basic-light-0 border-0",
              style: BUTTON_STYLES.refresh,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: refreshSvg, alt: t("promotion:progress.refreshData") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("promotion:progress.refreshData") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.totalInvites")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[35px] font-bold text-primary",
                style: FONT_STYLES.statsNumber,
                children: statsData?.totalInvites ?? 0
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.paidUsers")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[35px] font-bold text-primary",
                style: FONT_STYLES.statsNumber,
                children: statsData?.paidUsers ?? 0
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.paidRate")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "text-[35px] font-bold text-primary",
                style: FONT_STYLES.statsNumber,
                children: [
                  statsData?.paidRate !== void 0 ? Math.round(statsData.paidRate) : statsData?.totalInvites ? Math.round((statsData?.paidUsers ?? 0) / statsData.totalInvites * 100) : 0,
                  "%"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.withdrawable")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[35px] font-bold text-primary flex-shrink-0",
                  style: FONT_STYLES.statsNumber,
                  children: statsData?.withdrawableAmount?.toFixed(2) ?? "0.00"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  className: "h-8 px-3 rounded-6 border-0 flex-shrink-0 min-w-[60px]",
                  style: BUTTON_STYLES.gradientSmall,
                  children: t("promotion:stats.withdrawable")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.totalCommission")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[35px] font-bold text-primary",
                style: FONT_STYLES.statsNumber,
                children: statsData?.totalCommission?.toFixed(2) ?? "0.00"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-basic-light-0 rounded-10 p-5 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-base font-semibold text-black",
                style: FONT_STYLES.statsLabel,
                children: t("promotion:stats.totalWithdrawn")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[35px] font-bold text-primary",
                style: FONT_STYLES.statsNumber,
                children: statsData?.totalWithdrawn?.toFixed(2) ?? "0.00"
              }
            )
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.myInviteCard, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "text-base font-semibold text-basic-light-6",
            style: FONT_STYLES.statsLabel,
            children: [
              t("promotion:myInvite.title"),
              currentCommissionRate >= 45 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-500", children: [
                "  ",
                t("promotion:myInvite.discount")
              ] }) : currentCommissionRate >= 40 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-500", children: [
                "  ",
                t("promotion:myInvite.discount10")
              ] }) : ""
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: codeLoading ? t("promotion:myInvite.loading") : inviteLink,
              readOnly: true,
              placeholder: codeLoading ? t("promotion:myInvite.loadingPlaceholder") : inviteLink ? "" : t("promotion:myInvite.placeholder"),
              className: "flex-1 h-[42px] rounded-8 bg-white",
              style: INPUT_STYLES.inviteLink
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleCopy,
                disabled: !inviteLink || codeLoading,
                className: "h-[42px] px-4 rounded-10 bg-basic-light-0 border-0",
                style: BUTTON_STYLES.copy,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CopyIcon, alt: t("promotion:myInvite.copy") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("promotion:myInvite.copy") })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleRegenerate,
                loading: generating,
                className: "h-[42px] px-4 rounded-8 border-0",
                style: BUTTON_STYLES.gradient,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: RefreshWhiteIcon, alt: t("promotion:myInvite.regenerate") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("promotion:myInvite.regenerate") })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tabs,
          {
            activeKey: activeTab,
            onChange: setActiveTab,
            items: [
              {
                key: "invited",
                label: t("promotion:tabs.invited", { count: statsData?.totalInvites || 0 })
              },
              {
                key: "active",
                label: t("promotion:tabs.active", { count: statsData?.activeInvites || 0 })
              },
              {
                key: "inactive",
                label: t("promotion:tabs.inactive", {
                  count: (statsData?.totalInvites || 0) - (statsData?.activeInvites || 0)
                })
              }
            ],
            className: styles.customTabs
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto", children: listLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }) }) : filteredUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.emptyContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: EmptyFolderIcon,
              alt: t("promotion:emptyData"),
              className: "w-[183.2px] h-[176.8px]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-basic-light-5 text-center", children: t("promotion:emptyData") })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          List,
          {
            dataSource: filteredUsers,
            renderItem: (user) => /* @__PURE__ */ jsxRuntimeExports.jsx(List.Item, { style: LIST_STYLES.listItem, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LIST_STYLES.listItemContent, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { style: LIST_STYLES.avatar, children: (user.inviteRelation.inviteeName || t("promotion:inviteRecord.unknownUser")).charAt(0).toUpperCase() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-basic-light-10", children: user.inviteRelation.inviteeName || t("promotion:inviteRecord.unknownUser") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-basic-light-5", children: user.inviteRelation.inviteeEmail || t("promotion:inviteRecord.noEmail") })
                  ] })
                ] }),
                getStatusTag(user)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-basic-light-5", children: new Date(user.inviteRelation.createTime).toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-primary", children: [
                  "+",
                  user.totalCommissionAmount ?? 0,
                  " CNY"
                ] })
              ] })
            ] }) })
          }
        ) })
      ] })
    ] })
  ] });
};
export {
  PromotionPage as default
};
