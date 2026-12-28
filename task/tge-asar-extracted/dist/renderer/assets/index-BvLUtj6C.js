import { j as jsxRuntimeExports, R as React, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { c as createColumnHelper, u as useReactTable, f as flexRender, C as CaretUp, a as CaretDown, b as getFilteredRowModel, d as getSortedRowModel, g as getCoreRowModel } from "./caret-up-BpmLRk_N.js";
import { A as ArrowIcon } from "./ArrowIcon-D97iBPgF.js";
import { M as MapIcon } from "./MapIcon--tfHgPP1.js";
import { S as SelectIcon } from "./SelectIcon-CDvIpOq-.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { w as getRecyclebins, x as batchPermanentDelete, y as batchRestore } from "./api-B2oM9QwQ.js";
import { b as useTranslation, M as Modal, B as Button, A as useLocation, a as useInitialState, z as usePlanAccess } from "./index-DIDChr1b.js";
import { u as usePagination } from "./PaginationContext-Ggv79tNz.js";
import { a as useUpgradePrompt, u as useDailyLimitPrompt } from "./UpgradePrompt-Di8_Ito6.js";
import { u as uploadEnvCountForPrivateDeployment } from "./envCount-Dv7K76jz.js";
import { a as PLATFORM_ICONS } from "./index-D4NgGG9r.js";
import { f as funnelIcon } from "./funnel--IaWWmPi.js";
import { c as checkCircleOkIcon } from "./check-circle-ok-CuXNZqTc.js";
import { c as checkCircleCloseIcon } from "./check-circle-close-K8VDBJ63.js";
import { E as EmptyRecyclebinSvg } from "./EmptyRecyclebin-CGx1nBhr.js";
import { r as refreshIcon } from "./RefreshSquare-ByJ7CxIP.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { d as dayjs } from "./index-BIHa3Eo2.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { S as Select } from "./index-DEVh_icG.js";
import { D as DatePicker } from "./index-BSZRsrCi.js";
import { M as Menu } from "./index-WcdP_fil.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { P as Popover } from "./zh_CN-Byg1xr3R.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./exclamation-circle-LQB1o5pt.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-L4f5pIW2.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./BaseInput-CVRyrD1B.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./Breadcrumb-CeHzzQqZ.js";
const tableTitle = "_tableTitle_fduf9_1";
const proxyStatusText = "_proxyStatusText_fduf9_10";
const styles = {
  tableTitle,
  proxyStatusText
};
const PermanentDeleteModal = ({
  open,
  loading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["recyclebin", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            alignSelf: "stretch",
            color: "var(--Basic_light-10, #101426)",
            fontFamily: '"PingFang SC"',
            fontSize: "1.125rem",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "1.5rem"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "./icon/Mark.svg", alt: "" }),
            t("recyclebin:modal.deleteTitle")
          ]
        }
      ),
      open,
      onCancel,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            style: {
              borderRadius: "0.375rem",
              color: "var(--Basic_light-10, #101426)",
              textAlign: "center",
              fontFamily: '"PingFang SC"',
              fontSize: "1rem",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "1.5rem",
              height: "2.5rem"
            },
            onClick: onCancel,
            children: t("recyclebin:modal.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            style: {
              borderRadius: "0.375rem",
              border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
              background: "var(--Global-Colors-Navy-400, #5050FA)",
              color: "var(--Fixed-F, #FFF)",
              textAlign: "center",
              fontFamily: '"PingFang SC"',
              fontSize: "1rem",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "1.5rem",
              height: "2.5rem"
            },
            loading,
            onClick: onConfirm,
            children: t("recyclebin:modal.confirm")
          },
          "confirm"
        )
      ],
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            alignSelf: "stretch",
            color: "var(--Basic_light-9, #151A30)",
            fontFamily: '"PingFang SC"',
            fontSize: "1rem",
            fontStyle: "normal",
            fontWeight: 400,
            lineHeight: "1.5rem"
          },
          children: t("recyclebin:modal.deleteContent")
        }
      )
    }
  );
};
const SIZES = {
  // 按钮尺寸
  buttonHeight: "2.25rem",
  // 36px
  // 表格
  tableRowHeight: "3.5rem",
  // 8px
  radiusXl: "0.625rem",
  // 10px
  // 间距
  gap4: "0.25rem",
  // 4px
  gap8: "0.5rem"
};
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
  // 副标题
  subtitle: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 正文加粗
  bodyTextBold: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const BUTTON_STYLES = {
  // 次要按钮（默认）
  secondary: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    color: "var(--Basic_light-10, #101426)",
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
  }
};
const TABLE_STYLES = {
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
    willChange: "transform"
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
    transition: "background-color 0.15s ease-in-out"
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
const LAYOUT_STYLES = {
  // 标题容器
  titleContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem"
    // 12px
  },
  // 筛选容器
  filterContainer: {
    display: "flex",
    padding: "0 0.625rem",
    // 0 10px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 筛选标题容器
  filterTitleContainer: {
    display: "flex",
    padding: "0.25rem 0.5rem",
    // 4px 8px
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 筛选标题文本
  filterTitleText: {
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
  }
};
const FORM_STYLES = {
  // Select 组件
  select: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    width: "100%",
    height: "2.5rem"
    // 40px
  }
};
const SELECTION_STYLES = {
  // 选中提示文本
  selectionText: {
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
  // 选中数量高亮
  selectionCount: {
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
const PRIMARY_BUTTON_STYLES = {
  // 紫色主按钮
  primary: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--White, #FFF)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    textAlign: "center",
    fontFamily: "PingFang SC",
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
const TABLE_CONTAINER_STYLES = {
  // 表格外层容器
  wrapper: {
    borderRadius: "0.625rem",
    // 10px
    outline: "1px solid #f1f5f9",
    position: "relative",
    overflow: "hidden"
  },
  // 滚动容器
  scrollContainer: {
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
  // 表格
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "none",
    minWidth: "58.75rem",
    // 940px
    transform: "translateZ(0)",
    contain: "layout style paint"
  },
  // 表头
  thead: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "var(--Basic_light-1)"
  },
  // 表头单元格
  th: {
    position: "relative",
    height: "3.3125rem",
    // 53px
    borderBottom: "1px solid var(--app-border)",
    borderRight: "none",
    background: "var(--Basic_light-1)",
    textAlign: "left",
    fontWeight: 600,
    fontSize: "1rem",
    // 16px
    fontFamily: "PingFang SC",
    color: "var(--Basic_light-10)"
  }
};
const getTableContainerHeight = (selectedCount) => {
  const baseOffset = 220;
  const selectionOffset = selectedCount > 0 ? 95 : 70;
  return `calc(100vh - ${(baseOffset + selectionOffset) / 16}rem)`;
};
const { RangePicker } = DatePicker;
const RecycleBinspage = () => {
  const { t } = useTranslation(["recyclebin", "common"]);
  const location = useLocation();
  const { pagination, setPagination } = usePagination();
  const { page: currentPage, pageSize } = pagination;
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const refresh = useInitialState((state) => state.refresh);
  const currentUser = useInitialState((state) => state.currentUser);
  const { showPrompt } = useUpgradePrompt();
  const { showEnvLimitPrompt } = useDailyLimitPrompt();
  const planAccess = usePlanAccess();
  const [tableData, setTableData] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [selectedRows, setSelectedRows] = reactExports.useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = reactExports.useState([]);
  const [isDelOpen, setIsDelOpen] = reactExports.useState(false);
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [visibleSelect, setVisibleSelect] = reactExports.useState(false);
  const bodyRef = reactExports.useRef(null);
  const [currentFirstVisibleIndex, setCurrentFirstVisibleIndex] = reactExports.useState(0);
  const [containerHeight, setContainerHeight] = reactExports.useState(600);
  const [isScrolling, setIsScrolling] = reactExports.useState(false);
  const scrollTopRef = reactExports.useRef(0);
  const scrollTimeoutRef = reactExports.useRef(null);
  const prevScrollTopRef = reactExports.useRef(0);
  const currentFirstVisibleIndexRef = reactExports.useRef(0);
  const isScrollingRef = reactExports.useRef(false);
  const rowHeight = 66;
  const baseBufferSize = 25;
  const extraBufferSize = 15;
  const [sorting, setSorting] = reactExports.useState(() => {
    const saved = localStorage.getItem("recyclebin-table-sorting");
    return saved ? JSON.parse(saved) : [];
  });
  const [columnResizeMode] = reactExports.useState("onChange");
  const [rowSelection, setRowSelection] = reactExports.useState({});
  const [columnSizing, setColumnSizing] = reactExports.useState(() => {
    const saved = localStorage.getItem("recyclebin-table-column-sizing");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("解析列宽数据失败:", e);
        return {};
      }
    }
    return {};
  });
  reactExports.useEffect(() => {
    if (Object.keys(columnSizing).length > 0) {
      localStorage.setItem("recyclebin-table-column-sizing", JSON.stringify(columnSizing));
    }
  }, [columnSizing]);
  const columnHelper = createColumnHelper();
  const handleSortingChange = (updaterOrValue) => {
    setSorting((old) => {
      const newSorting = typeof updaterOrValue === "function" ? updaterOrValue(old) : updaterOrValue;
      localStorage.setItem("recyclebin-table-sorting", JSON.stringify(newSorting));
      return newSorting;
    });
  };
  const [filterValues, setFilterValues] = reactExports.useState({
    bindStatus: void 0,
    proxyInfo: void 0,
    dateRange: null
  });
  const [searchKeyword, setSearchKeyword] = reactExports.useState("");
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
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: isAllSelected,
          indeterminate: isIndeterminate && !isAllSelected,
          onChange: table2.getToggleAllRowsSelectedHandler(),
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
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: isSelected,
          onChange: row.getToggleSelectedHandler(),
          style: { cursor: "pointer" }
        }
      );
    },
    (prevProps, nextProps) => {
      return prevProps.row.getIsSelected() === nextProps.row.getIsSelected();
    }
  );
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
      // 序号列
      columnHelper.accessor((_row, index2) => index2 + 1, {
        id: "userIndex",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.index") }),
        size: columnSizing["userIndex"] || 115,
        minSize: 50,
        enableSorting: true,
        enableResizing: true
      }),
      // 环境名称列
      columnHelper.accessor("browserName", {
        id: "browserName",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("common:table.name") }),
        size: columnSizing["browserName"] || 80,
        minSize: 80,
        enableSorting: true,
        enableResizing: true
      }),
      // 账号信息列
      columnHelper.accessor("account", {
        id: "account",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.accountInfo") }),
        size: columnSizing["account"] || 150,
        minSize: 70,
        enableSorting: false,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          let accountInfo = record?.accountInfo;
          if (typeof accountInfo === "string") {
            try {
              const parsed = JSON.parse(accountInfo);
              accountInfo = Array.isArray(parsed) ? parsed : [];
            } catch {
              accountInfo = [];
            }
          } else if (!Array.isArray(accountInfo)) {
            accountInfo = [];
          }
          const platformLabelMap = {
            x: "twitter",
            "login.live": "Outlook",
            discord: "discord",
            tiktok: "tiktok",
            youtube: "youtube",
            linkedin: "linkedin",
            facebook: "facebook",
            stripe: "stripe",
            instagram: "instagram",
            reddit: "reddit",
            quora: "quora",
            tumblr: "tumblr",
            whatsapp: "whatsapp",
            line: "line",
            zalo: "zalo",
            telegram: "telegram",
            netflix: "netflix",
            steam: "steam",
            shopify: "shopify",
            amazon: "amazon",
            alibaba: "alibaba",
            shopee: "shopee",
            gmail: "gmail",
            hotmail: "hotmail",
            yahoo: "yahoo",
            rambler: "rambler",
            paypal: "paypal",
            alipay: "alipay",
            temu: "temu",
            chatgpt: "chatgpt",
            midjourney: "midjourney",
            pinduoduo: t("envs:accountInfo.platformPinduoduo"),
            taobao: t("envs:accountInfo.platformTaobao"),
            "douyin-shop": t("envs:accountInfo.platformDouyinShop"),
            jd: t("envs:accountInfo.platformJd"),
            csdn: t("envs:accountInfo.platformCsdn"),
            toutiao: t("envs:accountInfo.platformToutiao"),
            weibo: t("envs:accountInfo.platformWeibo"),
            github: t("envs:accountInfo.platformGithub")
          };
          const firstAccount = Array.isArray(accountInfo) && accountInfo.length > 0 ? accountInfo[0] : null;
          const platformValue = firstAccount?.platform || "";
          const platform = platformValue ? platformLabelMap[platformValue] || platformValue : "";
          const account = firstAccount?.account || "";
          const hasAccount = firstAccount && (firstAccount.platform || firstAccount.account);
          const tooltipContent = Array.isArray(accountInfo) && accountInfo.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: accountInfo.map((item, idx) => {
            const pValue = item?.platform || "";
            const pLabel = pValue ? platformLabelMap[pValue] || pValue : "";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
              pValue && PLATFORM_ICONS[pValue] && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: PLATFORM_ICONS[pValue],
                  alt: "",
                  style: { width: 14, height: 14, borderRadius: 2 }
                }
              ),
              pLabel && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginRight: 8 }, children: pLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item?.account || "" })
            ] }, idx);
          }) }) : null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: tooltipContent, placement: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: styles.proxyCell,
              style: {
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "0.125rem",
                width: "100%",
                alignItems: "flex-start",
                overflow: "hidden",
                position: "relative"
              },
              children: hasAccount ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.125rem",
                    overflow: "hidden",
                    minWidth: 0,
                    flexShrink: 1,
                    flexGrow: 0,
                    maxWidth: "fit-content"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          fontSize: "0.75rem",
                          color: "var(--app-text-muted)",
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap"
                        },
                        children: [
                          platformValue && PLATFORM_ICONS[platformValue] && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: PLATFORM_ICONS[platformValue],
                              alt: "",
                              style: { width: 16, height: 16, borderRadius: 2, flexShrink: 0 }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                              },
                              children: platform
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "100%"
                        },
                        children: account
                      }
                    )
                  ]
                }
              ) : null
            }
          ) });
        }
      }),
      // 代理信息列
      columnHelper.accessor("proxy", {
        id: "proxy",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.proxyInfo") }),
        size: columnSizing["proxy"] || 180,
        minSize: 70,
        enableSorting: false,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          const { proxy } = record;
          const { status = 0, lastIp, timezone, region } = proxy || {};
          const address = proxy?.address;
          const isDirect = !address || address === ":0::" || address.includes("direct");
          const renderStatus = () => {
            const baseStyle = {
              display: "flex",
              alignItems: "center",
              gap: SIZES.gap8,
              height: "1.375rem",
              padding: "0.5625rem 0",
              flexShrink: 0
            };
            switch (status) {
              case 1:
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: baseStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("recyclebin:status.waiting"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: funnelIcon, alt: t("recyclebin:status.waiting") }) }) });
              case 2:
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: SIZES.gap8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.proxyStatusText, children: t("recyclebin:status.normal") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        t("recyclebin:status.exitIP"),
                        ": ",
                        lastIp || "-"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        t("recyclebin:status.attribution"),
                        ": ",
                        timezone || "-"
                      ] }),
                      region && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        t("recyclebin:status.region"),
                        ": ",
                        region
                      ] })
                    ] }),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: checkCircleOkIcon, alt: t("recyclebin:status.normal") })
                  }
                ) });
              case 3:
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: baseStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("recyclebin:status.failed"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: checkCircleCloseIcon, alt: t("recyclebin:status.failed") }) }) });
              case 4:
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: baseStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("recyclebin:status.checking"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: checkCircleCloseIcon,
                    alt: t("recyclebin:status.checking"),
                    className: "spin"
                  }
                ) }) });
              default:
                return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "-" });
            }
          };
          const renderAddress = () => {
            if (isDirect) {
              return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("recyclebin:status.direct") });
            }
            const displayText = address.length > 16 ? `${address.slice(0, 16)}...` : address;
            return address.length > 15 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: address, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: displayText }) }) : address;
          };
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "row",
                gap: SIZES.gap8,
                alignItems: "center"
              },
              children: [
                !isDirect && renderStatus(),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: renderAddress() })
              ]
            }
          );
        }
      }),
      // 备注列
      columnHelper.accessor("remark", {
        id: "remark",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.remark") }),
        size: columnSizing["remark"] || 100,
        minSize: 50,
        enableSorting: false,
        enableResizing: true
      }),
      // 分组列
      columnHelper.accessor("group", {
        id: "group",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.group") }),
        size: columnSizing["group"] || 120,
        minSize: 40,
        enableSorting: false,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          const name = record?.group?.name;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start"
              },
              children: name || t("recyclebin:columns.ungrouped")
            }
          );
        }
      }),
      // 删除时间列
      columnHelper.accessor("deleteTime", {
        id: "deleteTime",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("recyclebin:columns.deleteInfo") }),
        size: columnSizing["deleteTime"] || 180,
        minSize: 70,
        enableSorting: false,
        enableResizing: true,
        cell: ({ row }) => {
          const deleteTime = row.original?.deleteTime;
          if (!deleteTime) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "-" });
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start"
              },
              children: dayjs(deleteTime).format("YYYY-MM-DD HH:mm:ss")
            }
          );
        }
      })
    ],
    [columnHelper, columnSizing, styles.tableTitle, styles.proxyStatusText]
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
    onSortingChange: handleSortingChange,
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
    columnResizeMode,
    enableSortingRemoval: true,
    enableMultiSort: false,
    debugTable: false,
    debugHeaders: false,
    debugColumns: false
  });
  const virtualizedRows = reactExports.useMemo(() => {
    const rows = table.getRowModel().rows;
    const rowsLength = rows.length;
    if (rowsLength <= 100) {
      return { virtualRows: rows, totalHeight: rowsLength * rowHeight, useVirtualization: false };
    }
    const visibleCount = Math.max(Math.ceil(containerHeight / rowHeight), 20);
    const buffer = isScrolling ? baseBufferSize + extraBufferSize : baseBufferSize;
    const startIndex = Math.max(0, currentFirstVisibleIndex - buffer);
    const endIndex = Math.min(rowsLength, currentFirstVisibleIndex + visibleCount + buffer);
    return {
      virtualRows: rows.slice(startIndex, endIndex),
      totalHeight: rowsLength * rowHeight,
      useVirtualization: true,
      startIndex,
      endIndex
    };
  }, [table.getRowModel().rows, currentFirstVisibleIndex, containerHeight, isScrolling]);
  reactExports.useEffect(() => {
    const selectedModel = table.getSelectedRowModel();
    const newSelectedRows = selectedModel.rows.map((row) => row.original);
    const newSelectedKeys = selectedModel.rows.map((row) => row.id);
    setSelectedRows(newSelectedRows);
    setSelectedRowKeys(newSelectedKeys);
  }, [rowSelection, table]);
  const fetchTableData = async () => {
    if (pagination.path !== location.pathname) return;
    setLoading(true);
    try {
      let sortField = "id";
      let sortOrder = "DESC";
      if (sorting.length > 0) {
        const sortInfo = sorting[0];
        sortField = sortInfo.id === "userIndex" ? "id" : sortInfo.id;
        sortOrder = sortInfo.desc ? "DESC" : "ASC";
      }
      const { bindStatus, dateRange } = filterValues;
      const queryParams = {
        sortField,
        sortOrder,
        current: currentPage,
        pageSize,
        keyword: searchKeyword !== "" ? searchKeyword : void 0
      };
      if (typeof bindStatus !== "undefined") {
        queryParams.bindStatus = bindStatus;
      }
      if (dateRange && dateRange.length === 2) {
        queryParams.startTime = dateRange[0].startOf("day").toISOString();
        queryParams.endTime = dateRange[1].endOf("day").toISOString();
      }
      const result = await getRecyclebins(queryParams);
      const dataArray = Array.isArray(result.data) ? result.data : [];
      setTableData(dataArray);
      setPagination((prev) => ({
        ...prev,
        total: result?.total || result?.data?.length || 0,
        show: true
      }));
    } catch (error) {
      console.error("获取回收站数据失败:", error);
      showError("获取回收站数据失败");
    } finally {
      setLoading(false);
    }
  };
  const refreshTable = () => {
    fetchTableData();
  };
  reactExports.useEffect(() => {
    const isReadyForThisRoute = pagination.path === location.pathname && (pagination.ready === void 0 || pagination.ready);
    if (!isReadyForThisRoute) return;
    fetchTableData();
  }, [
    currentPage,
    pageSize,
    sorting,
    searchKeyword,
    filterValues,
    pagination.path,
    pagination.ready,
    pagination.routeChangeToken,
    location.pathname
  ]);
  reactExports.useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      show: true
    }));
  }, [setPagination]);
  const baseCellStyles = TABLE_STYLES;
  const TableRow = React.memo(
    ({ row, rowIndex, totalRows }) => {
      const isSelected = row.getIsSelected();
      const cells = row.getVisibleCells();
      const lastCellIndex = cells.length - 1;
      const [isHovered, setIsHovered] = reactExports.useState(false);
      const getBackgroundColor = () => {
        if (isSelected) return "var(--Global-Colors-Navy-25, #EDEDFF)";
        if (isHovered) return "var(--app-hover-bg)";
        return "var(--Basic_light-0)";
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            onMouseEnter: () => setIsHovered(true),
            onMouseLeave: () => setIsHovered(false),
            style: {
              backgroundColor: isHovered && !isSelected ? "var(--app-hover-bg)" : "transparent",
              transition: "background-color 0.15s ease"
            },
            children: cells.map((cell, index2) => {
              const isFirstCell = index2 === 0;
              const isLastCell = index2 === lastCellIndex;
              const isUserIndexCell = cell.column.id === "userIndex";
              const isSelectCell = cell.column.id === "select";
              const cellStyle = {
                ...isSelected ? baseCellStyles.cellSelected : baseCellStyles.cellNormal,
                // select列、序号列使用原本的 padding，其他列使用调整后的 padding
                padding: isSelectCell || isUserIndexCell ? "0 0.75rem" : "0 0.5rem 0 0.375rem",
                width: cell.column.getSize(),
                borderTopLeftRadius: isFirstCell ? SIZES.radiusXl : "0",
                borderBottomLeftRadius: isFirstCell ? SIZES.radiusXl : "0",
                borderTopRightRadius: isLastCell ? SIZES.radiusXl : "0",
                borderBottomRightRadius: isLastCell ? SIZES.radiusXl : "0",
                height: SIZES.tableRowHeight,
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
  const syncEnvCountIfNeeded = reactExports.useCallback(async () => {
    const teamId = currentUser?.currentTeamId;
    if (!teamId) return;
    await uploadEnvCountForPrivateDeployment(String(teamId));
  }, [currentUser?.currentTeamId]);
  const batchPermanentDeleteEnvs = async () => {
    if (selectedRows.length === 0) {
      return;
    }
    setConfirmLoading(true);
    try {
      const ids = selectedRows.map((item) => String(item.id));
      await batchPermanentDelete(ids);
      showSuccess(t("common:messages.deleteSuccess"));
      setSelectedRows([]);
      setSelectedRowKeys([]);
      setRowSelection({});
      refreshTable();
      await syncEnvCountIfNeeded();
    } catch {
    } finally {
      setIsDelOpen(false);
      setConfirmLoading(false);
      refresh().catch((err) => console.warn("refresh after delete failed", err));
    }
  };
  const canRestoreEnvs = reactExports.useCallback(
    (count) => {
      const limit = currentUser?.subscriptionInfo?.env?.limit ?? 0;
      const used = currentUser?.subscriptionInfo?.env?.used ?? 0;
      if (limit > 0 && used + count > limit) {
        showEnvLimitPrompt(used, limit);
        return false;
      }
      return true;
    },
    [
      currentUser?.subscriptionInfo?.env?.limit,
      currentUser?.subscriptionInfo?.env?.used,
      showEnvLimitPrompt
    ]
  );
  const restoreEnvs = async (ids) => {
    try {
      if (!ids || ids.length === 0) return;
      if (!canRestoreEnvs(ids.length)) {
        return;
      }
      await batchRestore(ids);
      showSuccess(t("recyclebin:messages.restoreSuccess"));
      setSelectedRows([]);
      setSelectedRowKeys([]);
      setRowSelection({});
      refreshTable();
      await syncEnvCountIfNeeded();
    } catch {
    } finally {
      refresh().catch((err) => console.warn("refresh after restore failed", err));
    }
  };
  const selectContent = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { minWidth: "21.625rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.filterContainer, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Select,
      {
        showSearch: true,
        placeholder: t("recyclebin:filter.bindStatusPlaceholder"),
        optionFilterProp: "label",
        value: filterValues.bindStatus,
        options: [
          {
            value: 1,
            label: t("recyclebin:filter.bound")
          },
          {
            value: 0,
            label: t("recyclebin:filter.notBound")
          }
        ],
        onChange: (value) => setFilterValues((prev) => ({ ...prev, bindStatus: value })),
        style: FORM_STYLES.select
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RangePicker,
      {
        showTime: { format: "HH:mm" },
        format: "YYYY-MM-DD HH:mm",
        placeholder: [t("recyclebin:filter.startTime"), t("recyclebin:filter.endTime")],
        value: filterValues.dateRange,
        onChange: (dates) => setFilterValues((prev) => ({
          ...prev,
          dateRange: dates
        })),
        style: FORM_STYLES.select
      }
    )
  ] }) });
  const handleMenuClick = async ({ key }) => {
    if (!planAccess.canRestoreEnv) {
      showPrompt(t("upgrade-plan:features.restoreEnv", { defaultValue: "恢复窗口" }));
      return;
    }
    if (key === "1") {
      if (selectedRows.length === 0) {
        showWarning(t("recyclebin:messages.pleaseSelectEnv"));
        return;
      }
      const ids = selectedRows.map((item) => String(item.id));
      await restoreEnvs(ids);
    } else if (key === "2") {
      const ids = (tableData || []).map((item) => String(item.id));
      if (ids.length === 0) {
        showWarning(t("recyclebin:messages.pleaseSelectEnv"));
        return;
      }
      await restoreEnvs(ids);
    }
  };
  const menu = /* @__PURE__ */ jsxRuntimeExports.jsxs(Menu, { className: "custom-dropdown-menu", onClick: handleMenuClick, style: { width: "8.0625rem" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Menu.Item, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("recyclebin:menu.restoreSelected") }) }, "1"),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Menu.Item, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("recyclebin:menu.restoreAll") }) }, "2")
  ] });
  const handleRestoreClick = (e) => {
    if (!planAccess.canRestoreEnv) {
      e.preventDefault();
      e.stopPropagation();
      showPrompt(t("upgrade-plan:features.restoreEnv", { defaultValue: "恢复窗口" }));
      return;
    }
  };
  const scrollRequestRef = reactExports.useRef(0);
  const handleScroll = reactExports.useCallback((e) => {
    const newScrollTop = e.currentTarget.scrollTop;
    if (scrollRequestRef.current) {
      cancelAnimationFrame(scrollRequestRef.current);
    }
    scrollRequestRef.current = requestAnimationFrame(() => {
      scrollTopRef.current = newScrollTop;
      const newFirstVisibleIndex = Math.floor(newScrollTop / rowHeight);
      if (newFirstVisibleIndex !== currentFirstVisibleIndexRef.current) {
        currentFirstVisibleIndexRef.current = newFirstVisibleIndex;
        setCurrentFirstVisibleIndex(newFirstVisibleIndex);
      }
      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        setIsScrolling(true);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = false;
        setIsScrolling(false);
      }, 150);
      prevScrollTopRef.current = newScrollTop;
    });
  }, []);
  reactExports.useEffect(() => {
    const updateHeight = () => {
      if (bodyRef.current) {
        const actualHeight = bodyRef.current.clientHeight;
        if (actualHeight > 100) {
          setContainerHeight(actualHeight);
          return;
        }
      }
      const baseOffset = 340;
      const selectionOffset = selectedRowKeys.length > 0 ? 95 : 70;
      const availableHeight = window.innerHeight - baseOffset - selectionOffset;
      const calculatedHeight = Math.max(800, availableHeight);
      setContainerHeight(calculatedHeight);
    };
    const timer = setTimeout(updateHeight, 200);
    window.addEventListener("resize", updateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateHeight);
    };
  }, [selectedRowKeys.length, tableData.length]);
  reactExports.useEffect(() => {
    return () => {
      if (scrollRequestRef.current) {
        cancelAnimationFrame(scrollRequestRef.current);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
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
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.titleContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.pageTitle, children: t("recyclebin:title") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.subtitle, children: t("recyclebin:subtitle") })
      ] }),
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
            placeholder: t("recyclebin:toolbar.search"),
            allowClear: true,
            style: { width: "16.875rem", height: SIZES.buttonHeight },
            value: searchKeyword,
            onChange: (e) => {
              setSearchKeyword(e.target.value);
            },
            onPressEnter: () => refreshTable()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Popover,
          {
            content: selectContent,
            title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.filterTitleContainer, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.filterTitleText, children: t("recyclebin:toolbar.filter") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: refreshIcon,
                  alt: "",
                  style: { cursor: "pointer" },
                  onClick: () => {
                    setFilterValues({
                      bindStatus: void 0,
                      proxyInfo: void 0,
                      dateRange: [dayjs(), dayjs()]
                      // 当前时间范围
                    });
                  }
                }
              )
            ] }),
            placement: "bottomRight",
            trigger: "click",
            open: visibleSelect,
            onOpenChange: (open) => setVisibleSelect(open),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                style: BUTTON_STYLES.secondary,
                className: `OperateButton`,
                onClick: (e) => {
                  e.currentTarget.blur();
                  setVisibleSelect(true);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectIcon, { active: false, className: "default-icon" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectIcon, { active: true, className: "hover-icon" }),
                  t("recyclebin:toolbar.filter")
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            disabled: selectedRows.length === 0,
            onClick: async (e) => {
              e.currentTarget.blur();
              if (selectedRows.length > 0) {
                setIsDelOpen(true);
              }
            },
            style: {
              ...BUTTON_STYLES.secondary,
              opacity: selectedRows.length === 0 ? 0.5 : 1,
              cursor: selectedRows.length === 0 ? "not-allowed" : "pointer",
              pointerEvents: selectedRows.length === 0 ? "none" : "auto"
            },
            className: `OperateButton`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapIcon, { active: false, className: "default-icon" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapIcon, { active: true, className: "hover-icon" }),
              t("recyclebin:toolbar.permanentDelete")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { overlay: menu, placement: "bottom", arrow: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "OperatePurpleButton",
            style: PRIMARY_BUTTON_STYLES.primary,
            onClick: handleRestoreClick,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowIcon, {}),
              t("recyclebin:toolbar.restore")
            ]
          }
        ) })
      ] }),
      children: [
        selectedRowKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SELECTION_STYLES.selectionText, children: [
          t("recyclebin:toolbar.selected"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SELECTION_STYLES.selectionCount, children: selectedRowKeys.length }),
          " ",
          t("recyclebin:toolbar.items")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              ...TABLE_CONTAINER_STYLES.wrapper,
              height: getTableContainerHeight(selectedRowKeys.length)
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                ref: bodyRef,
                style: TABLE_CONTAINER_STYLES.scrollContainer,
                className: "custom-scrollbar",
                onScroll: handleScroll,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "table",
                    {
                      style: {
                        ...TABLE_CONTAINER_STYLES.table,
                        tableLayout: loading ? void 0 : "fixed"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: TABLE_CONTAINER_STYLES.thead, children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headerGroup.headers.map((header, index2) => {
                          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "th",
                            {
                              style: {
                                ...TABLE_CONTAINER_STYLES.th,
                                width: header.getSize(),
                                padding: header.id === "select" ? "0 0.75rem" : void 0,
                                cursor: header.column.getCanSort() ? "pointer" : "default",
                                borderTopLeftRadius: index2 === 0 ? SIZES.radiusXl : 0,
                                borderTopRightRadius: index2 === headerGroup.headers.length - 1 ? SIZES.radiusXl : 0,
                                verticalAlign: "middle"
                              },
                              onClick: header.column.getToggleSortingHandler(),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "div",
                                  {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      gap: SIZES.gap4,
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
                                          children: flexRender(header.column.columnDef.header, header.getContext())
                                        }
                                      ),
                                      header.column.getCanSort() && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flexShrink: 0, display: "flex", alignItems: "center" }, children: {
                                        asc: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretDown,
                                            style: { width: "0.6875rem", height: "0.6875rem" }
                                          }
                                        ),
                                        desc: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretUp,
                                            style: { width: "0.6875rem", height: "0.6875rem" }
                                          }
                                        )
                                      }[header.column.getIsSorted()] ?? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretDown,
                                            style: {
                                              width: "0.6875rem",
                                              height: "0.6875rem",
                                              display: "block"
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretUp,
                                            style: {
                                              width: "0.6875rem",
                                              height: "0.6875rem",
                                              display: "block",
                                              marginTop: "-0.125rem"
                                            }
                                          }
                                        )
                                      ] }) })
                                    ]
                                  }
                                ),
                                index2 < headerGroup.headers.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    style: {
                                      position: "absolute",
                                      right: 0,
                                      top: "50%",
                                      transform: "translateY(-50%)",
                                      width: "1px",
                                      height: "1.375rem",
                                      background: "var(--Basic_light-3)"
                                    }
                                  }
                                ),
                                header.column.getCanResize() && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    onMouseDown: header.getResizeHandler(),
                                    onTouchStart: header.getResizeHandler(),
                                    onClick: (e) => {
                                      e.stopPropagation();
                                    },
                                    style: {
                                      position: "absolute",
                                      right: "-4px",
                                      top: 0,
                                      height: "100%",
                                      width: "10px",
                                      cursor: "col-resize",
                                      userSelect: "none",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center"
                                    },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "div",
                                      {
                                        style: {
                                          width: "2px",
                                          height: "100%",
                                          background: header.column.getIsResizing() ? "#5050FA" : "transparent",
                                          transition: "background 0.2s"
                                        }
                                      }
                                    )
                                  }
                                )
                              ]
                            },
                            header.id
                          );
                        }) }, headerGroup.id)) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            colSpan: columns.length,
                            style: {
                              textAlign: "center",
                              padding: "2.5rem 0",
                              color: "var(--app-text-muted)",
                              fontSize: "0.875rem"
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading })
                          }
                        ) }) : (() => {
                          if (!virtualizedRows.useVirtualization) {
                            return table.getRowModel().rows.map((row, index2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              TableRow,
                              {
                                row,
                                rowIndex: index2,
                                totalRows: table.getRowModel().rows.length
                              },
                              row.id
                            ));
                          }
                          const startIndex = virtualizedRows.startIndex ?? 0;
                          const endIndex = virtualizedRows.endIndex ?? 0;
                          return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                            startIndex > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { height: startIndex * rowHeight }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, style: { padding: 0, border: "none" } }) }),
                            virtualizedRows.virtualRows.map((row, index2) => {
                              const actualRowIndex = startIndex + index2;
                              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                                TableRow,
                                {
                                  row,
                                  rowIndex: actualRowIndex,
                                  totalRows: table.getRowModel().rows.length
                                },
                                row.id
                              );
                            }),
                            endIndex < table.getRowModel().rows.length && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "tr",
                              {
                                style: {
                                  height: (table.getRowModel().rows.length - endIndex) * rowHeight
                                },
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, style: { padding: 0, border: "none" } })
                              }
                            )
                          ] });
                        })() })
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
                                  alt: "暂无内容",
                                  style: {
                                    width: 229 / 1980 * windowWidth,
                                    height: 221 / 1080 * windowHeight,
                                    objectFit: "contain"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: FONT_STYLES.bodyTextBold, children: t("recyclebin:emptyState.noData") })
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
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PermanentDeleteModal,
          {
            open: isDelOpen,
            loading: confirmLoading,
            onCancel: () => {
              setIsDelOpen(false);
            },
            onConfirm: batchPermanentDeleteEnvs
          }
        )
      ]
    }
  );
};
const index = React.memo(RecycleBinspage);
export {
  index as default
};
