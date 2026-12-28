import { j as jsxRuntimeExports, r as reactExports, R as React } from "./react-dnd-vendor-BCI56p8z.js";
import { c as createColumnHelper, f as flexRender, u as useReactTable, C as CaretUp, a as CaretDown, b as getFilteredRowModel, d as getSortedRowModel, g as getCoreRowModel } from "./caret-up-BpmLRk_N.js";
import { F as FileTextIcon } from "./FileTextIcon-Db21Xcve.js";
import { s as request, b as useTranslation, M as Modal, B as Button, A as useLocation } from "./index-DIDChr1b.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as usePagination } from "./PaginationContext-Ggv79tNz.js";
import { g as getGroupsData } from "./api-D2gDtqO_.js";
import { M as Mark } from "./Mark-UVKz8-68.js";
import { D as Divider } from "./index-B915llSv.js";
import { F as Form } from "./index-DX5guFs9.js";
import { S as Select } from "./index-DEVh_icG.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { B as BanDanger } from "./Ban-Danger-C2CIGMlQ.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { A as AddBookmark } from "./AddBookmark-vL0I_mbl.js";
import { A as AddCircle } from "./AddCircle-Cx1l0Ztp.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./useForm-CHF_kg3K.js";
import "./row-D2UU9KGC.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-L4f5pIW2.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./BaseInput-CVRyrD1B.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./index-WcdP_fil.js";
import "./Breadcrumb-CeHzzQqZ.js";
async function getBookmarks(params) {
  return request("/api/bookmarks/list", {
    method: "GET",
    params
  });
}
async function batchCreateBookmark(data) {
  return request("/api/bookmarks/batch", {
    method: "POST",
    data
  });
}
async function updateBookmark(id, data) {
  return request(`/api/bookmarks/${id}`, {
    method: "PUT",
    data
  });
}
async function deleteBookmark(id) {
  return request(`/api/bookmarks/${id}`, {
    method: "DELETE"
  });
}
async function batchDeleteBookmark(ids) {
  return request(`/api/bookmarks/batch`, {
    method: "DELETE",
    data: {
      ids
    }
  });
}
const SIZES = {
  // 126px
  // 输入框
  inputWidth: "16.875rem",
  // 270px
  inputHeight: "2.25rem",
  // 10px
  tableCellPadding: "0.75rem",
  // 940px
  // 圆角
  radiusSm: "0.25rem",
  // 6px
  radiusLg: "0.625rem",
  // 6px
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
  // 正文 16px
  bodyText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const BUTTON_STYLES = {
  // 主按钮（紫色）
  primary: {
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
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: "2.25rem"
    // 36px
  },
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
    lineHeight: "1.5rem",
    // 24px
    height: "2.5rem"
    // 40px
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
    lineHeight: "1.5rem",
    // 24px
    height: "2.5rem"
    // 40px
  },
  // 删除按钮（红色）
  delete: {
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
    width: "7.875rem",
    // 126px
    height: "2.5rem"
    // 40px
  },
  // 编辑操作按钮
  editAction: {
    padding: "0.125rem 0.5rem",
    // 2px 8px
    background: "var(--Global-Colors-Navy-25, #EDEDFF)",
    borderRadius: "0.25rem",
    // 4px
    outline: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    outlineOffset: "-1px",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "0.1875rem",
    // 3px
    cursor: "pointer"
  },
  // 删除操作按钮
  deleteAction: {
    padding: "0.125rem 0.5rem",
    // 2px 8px
    background: "var(--app-danger-bg)",
    borderRadius: "0.25rem",
    // 4px
    outline: "1px solid #dc2626",
    outlineOffset: "-1px",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "0.1875rem",
    // 3px
    cursor: "pointer"
  }
};
const TABLE_STYLES = {
  // 表格容器
  container: {
    borderRadius: "0.625rem",
    // 10px
    outline: "1px solid #f1f5f9",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  },
  // 滚动容器
  scrollContainer: {
    transform: "translateZ(0)",
    willChange: "scroll-position",
    scrollBehavior: "auto",
    overscrollBehavior: "contain",
    WebkitOverflowScrolling: "touch",
    contain: "layout style paint",
    flex: 1,
    overflowX: "auto",
    overflowY: "auto",
    width: "100%",
    maxWidth: "100%"
  },
  // 表格
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "none",
    tableLayout: "fixed",
    minWidth: "58.75rem"
    // 940px
  },
  // 表头
  thead: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "var(--Basic_light-1)"
  },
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
  // 表格单元格
  cell: {
    padding: "0 0 0 1px",
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)",
    borderRight: "none",
    verticalAlign: "middle",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  // 普通行样式
  normalRow: {
    transform: "translateZ(0)",
    willChange: "transform",
    transition: "background-color 0.15s ease-in-out"
  },
  // 选中行样式
  selectedRow: {
    transform: "translateZ(0)",
    willChange: "transform",
    backgroundColor: "var(--Global-Colors-Navy-25, #EDEDFF)",
    transition: "background-color 0.15s ease-in-out"
  },
  // 间隔行
  spacerRow: {
    height: "0.625rem"
    // 10px
  },
  // 间隔单元格
  spacerCell: {
    padding: 0,
    border: "none",
    height: "0.625rem"
    // 10px
  },
  // 排序图标
  sortIcon: {
    width: "0.6875rem",
    // 11px
    height: "0.6875rem"
    // 11px
  }
};
const MODAL_STYLES = {
  // 模态框标题容器
  titleContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    alignSelf: "stretch"
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0 0 0"
    // 5px 0 0 0
  },
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "0.625rem 3.125rem 0.625rem 2.75rem",
    // 10px 50px 10px 44px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.9375rem",
    // 31px
    alignSelf: "stretch"
  },
  // 表单标签容器
  labelContainer: {
    display: "flex",
    paddingTop: "0.5rem",
    // 8px
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 表单内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    flex: "1 0 0"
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
  },
  // 高亮数字
  highlightNumber: {
    color: "#F00",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const LAYOUT_STYLES = {
  // 页面容器
  pageContainer: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    overflow: "hidden",
    minHeight: 0
  },
  // 工具栏
  toolbar: {
    marginBottom: "0.625rem",
    // 10px
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 操作列
  actionsColumn: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    overflow: "hidden"
  },
  // 额外操作区
  extraContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 选中状态显示
  selectionInfo: {
    alignSelf: "stretch",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    flexShrink: 0,
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 选中数量
  selectionCount: {
    alignSelf: "stretch",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 清除按钮
  clearButton: {
    alignSelf: "stretch",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const TAB_STYLES = {
  // 激活状态
  active: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 非激活状态
  inactive: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const ACTION_TEXT_STYLES = {
  // 编辑文本
  edit: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontSize: "1rem",
    // 16px
    fontFamily: "PingFang SC",
    fontWeight: 400,
    lineHeight: "normal"
  },
  // 删除文本
  delete: {
    color: "#dc2626",
    fontSize: "1rem",
    // 16px
    fontFamily: "PingFang SC",
    fontWeight: 400,
    lineHeight: "normal"
  }
};
const FORM_STYLES = {
  // 表单标签
  label: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // Select 组件
  select: {
    width: "21.375rem",
    // 342px
    minHeight: "2.5rem"
    // 40px
  },
  // TextArea 组件
  textArea: {
    resize: "vertical",
    width: "21.375rem"
    // 342px
  }
};
const pxToRem = (px) => `${px / 16}rem`;
const getTableContainerHeight = (hasSelection) => {
  const baseOffset = hasSelection ? 380 : 370;
  return `calc(100vh - ${pxToRem(baseOffset)})`;
};
const DeleteBookmarkModal = ({
  open,
  loading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["bookmarks", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onCancel,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: SIZES.gap8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, children: t("common:actions.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "text", style: BUTTON_STYLES.confirm, onClick: onConfirm, loading, children: t("common:actions.confirm") })
      ] }),
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...MODAL_STYLES.titleContainer, ...FONT_STYLES.modalTitle }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Mark, alt: "" }),
        t("bookmarks:deleteBookmark")
      ] }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.confirmContent, children: t("bookmarks:messages.deleteConfirm") })
    }
  );
};
const BatchDeleteBookmarkModal = ({
  open,
  loading,
  selectedCount,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["bookmarks", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...MODAL_STYLES.titleContainer, ...FONT_STYLES.modalTitle }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Mark, alt: "" }),
        t("bookmarks:deleteBookmark")
      ] }),
      open,
      onCancel,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.secondary, onClick: onCancel, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.confirm, onClick: onConfirm, loading, children: t("common:actions.confirm") }, "confirm")
      ],
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.confirmContent, children: selectedCount === 0 ? t("bookmarks:messages.batchDeleteConfirmEmpty") : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        t("bookmarks:messages.batchDeleteConfirm", { count: selectedCount }).split(
          selectedCount.toString()
        )[0],
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MODAL_STYLES.highlightNumber, children: selectedCount }),
        t("bookmarks:messages.batchDeleteConfirm", { count: selectedCount }).split(
          selectedCount.toString()
        )[1]
      ] }) })
    }
  );
};
const BookmarkFormModal = ({
  open,
  loading,
  form,
  editingBookmark,
  groups,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["bookmarks", "common"]);
  reactExports.useEffect(() => {
    if (open && editingBookmark) {
      const groupIds = editingBookmark.groups?.map((g) => g.id) || editingBookmark.groupIds || [];
      form.setFieldsValue({
        raw: `${editingBookmark.title}::${editingBookmark.url}`,
        groupId: groupIds
      });
    } else if (open && !editingBookmark) {
      form.resetFields();
      form.setFieldsValue({ groupId: [] });
    }
  }, [open, editingBookmark, form]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: editingBookmark ? t("bookmarks:editBookmark") : t("bookmarks:createBookmark"),
      open,
      onCancel,
      width: 589,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.secondary, onClick: onCancel, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: BUTTON_STYLES.confirm, loading, onClick: onConfirm, children: t("common:actions.confirm") }, "confirm")
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.formContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Form, { form, layout: "horizontal", preserve: false, colon: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.formRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.labelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.label, children: t("bookmarks:form.bookmark") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.contentContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "groupId", initialValue: [], children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Select,
              {
                mode: "multiple",
                showSearch: true,
                filterOption: (input, option) => {
                  const label = option?.name || "";
                  return label.toLowerCase().includes(input.toLowerCase());
                },
                options: groups,
                fieldNames: {
                  label: "name",
                  value: "id"
                },
                placeholder: t("bookmarks:form.allEnvironments"),
                style: FORM_STYLES.select,
                className: "bookmark-select-multiple"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Form.Item,
              {
                name: "raw",
                validateTrigger: "onBlur",
                rules: [
                  { required: true, message: t("bookmarks:form.required") },
                  {
                    validator: (_, value) => {
                      if (!value) {
                        return Promise.resolve();
                      }
                      const lines = value.split("\n").filter((line) => line.trim());
                      for (const line of lines) {
                        const parts = line.split("::");
                        if (parts.length !== 2) {
                          return Promise.reject(t("bookmarks:messages.formatErrorSimple"));
                        }
                        const [title, url] = parts.map((p) => p.trim());
                        if (title.length > 500) {
                          return Promise.reject(t("bookmarks:messages.titleTooLong"));
                        }
                        if (url.length > 2e3) {
                          return Promise.reject(t("bookmarks:messages.urlTooLong"));
                        }
                        const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([^\s]*)?$/i;
                        if (!urlPattern.test(url)) {
                          return Promise.reject(t("bookmarks:messages.urlFormatError", { url }));
                        }
                      }
                      return Promise.resolve();
                    }
                  }
                ],
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input.TextArea,
                  {
                    autoSize: { minRows: 4, maxRows: 8 },
                    style: FORM_STYLES.textArea,
                    placeholder: t("bookmarks:form.rawPlaceholder"),
                    maxLength: 25e3
                  }
                )
              }
            )
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: MODAL_STYLES.divider })
      ]
    }
  );
};
const Bookmarkspage = () => {
  const { t } = useTranslation(["bookmarks", "common"]);
  const location = useLocation();
  const { showSuccess, showError, showPredefinedSuccess } = useSimpleMessage();
  const { pagination, setPagination } = usePagination();
  const { page: currentPage, pageSize } = pagination;
  const [form] = Form.useForm();
  const [tableData, setTableData] = reactExports.useState([]);
  const [rowSelection, setRowSelection] = reactExports.useState({});
  const selectedRows = reactExports.useMemo(() => {
    if (!tableData) return [];
    return tableData.filter((_, index2) => !!rowSelection[String(index2)]);
  }, [rowSelection, tableData]);
  const selectedRowKeys = reactExports.useMemo(
    () => Object.keys(rowSelection).filter((k) => !!rowSelection[k]),
    [rowSelection]
  );
  const [isAddOpen, setIsAddOpen] = reactExports.useState(false);
  const [isDelOpen, setIsDelOpen] = reactExports.useState(false);
  const [currentBookmarks, setCurrentBookmarks] = reactExports.useState(null);
  const [activeGroup, setActiveGroup] = reactExports.useState("default");
  const [groups, setGroups] = reactExports.useState([]);
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [editingBookmark, setEditingBookmark] = reactExports.useState(null);
  const [sorting, setSorting] = reactExports.useState([]);
  const [columnResizeMode] = reactExports.useState("onChange");
  const [isScrolling, setIsScrolling] = reactExports.useState(false);
  const scrollTimeoutRef = reactExports.useRef(null);
  const scrollRequestRef = reactExports.useRef(0);
  const [columnSizing, setColumnSizing] = reactExports.useState(() => {
    const saved = localStorage.getItem("bookmarks-table-column-sizing");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(t("bookmarks:messages.parseColumnSizingError"), e);
        return {};
      }
    }
    return {};
  });
  reactExports.useEffect(() => {
    if (Object.keys(columnSizing).length > 0) {
      localStorage.setItem("bookmarks-table-column-sizing", JSON.stringify(columnSizing));
    }
  }, [columnSizing]);
  const [delOpen, setDelOpen] = reactExports.useState(false);
  const columnHelper = createColumnHelper();
  const SelectAllCheckbox = React.memo(
    function SelectAllCheckboxComponent({ table: table2 }) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: table2.getIsAllRowsSelected(),
          onChange: table2.getToggleAllRowsSelectedHandler(),
          style: { cursor: "pointer" }
        }
      );
    },
    (prevProps, nextProps) => {
      return prevProps.table.getIsAllRowsSelected() === nextProps.table.getIsAllRowsSelected();
    }
  );
  const RowSelectCheckbox = React.memo(
    function RowSelectCheckboxComponent({ row }) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Checkbox,
        {
          checked: row.getIsSelected(),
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
      columnHelper.display({
        id: "select",
        header: ({ table: table2 }) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectAllCheckbox, { table: table2 }),
        cell: ({ row }) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSelectCheckbox, { row }),
        size: columnSizing["select"] || 50,
        minSize: 50,
        maxSize: 80
      }),
      columnHelper.accessor((_row, index2) => index2 + 1, {
        id: "index",
        header: t("common:table.index", { defaultValue: "序号" }),
        size: columnSizing["index"] || 240,
        minSize: 80,
        enableSorting: true
      }),
      columnHelper.accessor("title", {
        header: t("bookmarks:columns.title"),
        size: columnSizing["title"] || 240,
        minSize: 120,
        enableSorting: true
      }),
      columnHelper.accessor("url", {
        header: t("bookmarks:columns.url"),
        size: columnSizing["url"] || 240,
        minSize: 150,
        enableSorting: true
      }),
      columnHelper.display({
        id: "actions",
        header: t("bookmarks:columns.actions"),
        size: columnSizing["actions"] || 140,
        minSize: 120,
        cell: ({ row }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.actionsColumn, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: BUTTON_STYLES.editAction,
              onClick: () => {
                setEditingBookmark(row.original);
                const groupIds = row.original.groups?.map((g) => g.id) || row.original.groupIds || [];
                form.setFieldsValue({
                  raw: `${row.original.title}::${row.original.url}`,
                  groupId: groupIds
                });
                setIsAddOpen(true);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACTION_TEXT_STYLES.edit, children: t("common:actions.edit") })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: BUTTON_STYLES.deleteAction,
              onClick: () => {
                setCurrentBookmarks(row.original);
                setIsDelOpen(true);
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACTION_TEXT_STYLES.delete, children: t("common:actions.delete") })
            }
          )
        ] })
      })
    ],
    [columnHelper, columnSizing]
  );
  const TableRow = React.memo(function TableRowComponent({
    row,
    rowIndex,
    totalRows
  }) {
    const isSelected = row.getIsSelected();
    const cellStyle = isSelected ? TABLE_STYLES.selectedRow : TABLE_STYLES.normalRow;
    const [isHovered, setIsHovered] = reactExports.useState(false);
    const getBackgroundColor = () => {
      if (isSelected) return "var(--Global-Colors-Navy-25, #EDEDFF)";
      if (isHovered) return "var(--app-hover-bg)";
      return "#fff";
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
          children: row.getVisibleCells().map((cell, index2) => {
            const isIndexCell = cell.column.id === "index";
            const isSelectCell = cell.column.id === "select";
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                style: {
                  ...cellStyle,
                  ...TABLE_STYLES.cell,
                  // select列、序号列使用原本的 padding，其他列使用调整后的 padding
                  padding: isSelectCell || isIndexCell ? "0.75rem" : "0 0.5rem 0 0.375rem",
                  width: cell.column.getSize(),
                  borderTopLeftRadius: index2 === 0 ? SIZES.radiusLg : "0",
                  borderBottomLeftRadius: index2 === 0 ? SIZES.radiusLg : "0",
                  borderTopRightRadius: index2 === row.getVisibleCells().length - 1 ? SIZES.radiusLg : "0",
                  borderBottomRightRadius: index2 === row.getVisibleCells().length - 1 ? SIZES.radiusLg : "0",
                  backgroundColor: getBackgroundColor(),
                  transition: "background-color 0.15s ease"
                },
                children: flexRender(cell.column.columnDef.cell, cell.getContext())
              },
              cell.id
            );
          })
        },
        row.id
      ),
      rowIndex < totalRows - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: TABLE_STYLES.spacerRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length, style: TABLE_STYLES.spacerCell }) }, `spacer-${row.id}`)
    ] });
  });
  const handleScroll = reactExports.useCallback(() => {
    if (scrollRequestRef.current) {
      cancelAnimationFrame(scrollRequestRef.current);
    }
    scrollRequestRef.current = requestAnimationFrame(() => {
      if (!isScrolling) {
        setIsScrolling(true);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    });
  }, [isScrolling]);
  const optimizedRowSelectionChange = reactExports.useCallback((updater) => {
    setRowSelection(updater);
  }, []);
  const table = reactExports.useMemo(
    () => useReactTable({
      data: tableData,
      columns,
      state: {
        sorting,
        rowSelection,
        columnSizing,
        pagination: {
          pageIndex: currentPage - 1,
          // React Table 用 0 为起始页
          pageSize
        }
      },
      enableRowSelection: true,
      manualPagination: true,
      onRowSelectionChange: optimizedRowSelectionChange,
      onSortingChange: setSorting,
      onColumnSizingChange: setColumnSizing,
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      columnResizeMode,
      // 性能优化：禁用不必要的功能
      enableSortingRemoval: true,
      enableMultiSort: false,
      // 额外的性能优化选项
      debugTable: false,
      debugHeaders: false,
      debugColumns: false
    }),
    [
      tableData,
      columns,
      sorting,
      rowSelection,
      columnSizing,
      currentPage,
      pageSize,
      columnResizeMode,
      optimizedRowSelectionChange,
      setSorting,
      setColumnSizing
    ]
  );
  const fetchData = async () => {
    if (pagination.path !== location.pathname) return;
    setLoading(true);
    try {
      const sortField = sorting.length > 0 ? sorting[0].id === "index" ? "id" : sorting[0].id : "id";
      const sortOrder = sorting.length > 0 ? sorting[0].desc ? "DESC" : "ASC" : "ASC";
      const result = await getBookmarks({
        sortField,
        sortOrder,
        current: currentPage,
        pageSize,
        groupId: activeGroup !== "default" ? String(activeGroup) : void 0
      });
      setTableData(result?.data || []);
      setPagination((prev) => ({
        ...prev,
        total: result?.total || result?.data?.length || 0
      }));
    } catch (error) {
      console.error(t("bookmarks:messages.fetchError"), error);
    } finally {
      setLoading(false);
    }
  };
  const refreshTable = () => {
    fetchData();
    table.resetRowSelection();
  };
  reactExports.useEffect(() => {
    const isReadyForThisRoute = pagination.path === location.pathname && (pagination.ready === void 0 || pagination.ready);
    if (!isReadyForThisRoute) return;
    fetchData();
  }, [
    currentPage,
    pageSize,
    sorting,
    activeGroup,
    pagination.path,
    pagination.ready,
    pagination.routeChangeToken,
    location.pathname
  ]);
  reactExports.useEffect(() => {
    const selectedCount = Object.keys(rowSelection).length;
    if (selectedCount > 100) {
      console.warn(
        `Performance warning: ${selectedCount} items selected. Consider using batch operations.`
      );
    }
  }, [rowSelection]);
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
  const handleOk = async () => {
    setConfirmLoading(true);
    try {
      const values = await form.validateFields();
      const { raw, groupId } = values;
      const lines = raw.split("\n").map((line) => line.trim()).filter((line) => line.length > 0);
      const bookmarksToCreate = [];
      for (const line of lines) {
        const parts = line.split("::");
        if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
          form.setFields([
            {
              name: "raw",
              errors: [t("bookmarks:messages.formatError")]
            }
          ]);
          setConfirmLoading(false);
          return;
        }
        const [title, url] = parts.map((p) => p.trim());
        if (title.length > 500) {
          form.setFields([
            {
              name: "raw",
              errors: [t("bookmarks:messages.titleTooLong")]
            }
          ]);
          setConfirmLoading(false);
          return;
        }
        if (url.length > 2e3) {
          form.setFields([
            {
              name: "raw",
              errors: [t("bookmarks:messages.urlTooLong")]
            }
          ]);
          setConfirmLoading(false);
          return;
        }
        const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([^\s]*)?$/i;
        if (!urlPattern.test(url)) {
          form.setFields([
            {
              name: "raw",
              errors: [t("bookmarks:messages.urlFormatError", { url })]
            }
          ]);
          setConfirmLoading(false);
          return;
        }
        bookmarksToCreate.push({ title, url, groupIds: groupId || [] });
      }
      if (editingBookmark) {
        await updateBookmark(String(editingBookmark.id), bookmarksToCreate[0]);
        showSuccess(t("bookmarks:messages.updateSuccess"));
      } else {
        await batchCreateBookmark(bookmarksToCreate);
        showSuccess(
          t("bookmarks:messages.batchCreateSuccess", {
            count: bookmarksToCreate.length,
            defaultValue: `成功创建${bookmarksToCreate.length}条书签`
          })
        );
      }
      fetchData();
    } catch (error) {
      console.error("处理书签失败:", error);
      showError(t("bookmarks:messages.processError", { defaultValue: "处理书签失败，请检查格式" }));
    } finally {
      setConfirmLoading(false);
      handleCancel();
    }
  };
  const handleDel = async () => {
    if (!currentBookmarks) {
      return;
    }
    setConfirmLoading(true);
    try {
      await deleteBookmark(String(currentBookmarks.id));
      showSuccess(t("bookmarks:messages.deleteSuccess"));
      const remainingItems = tableData.length - 1;
      const totalPages = Math.ceil((pagination.total - 1) / pageSize);
      if (remainingItems === 0 && currentPage > 1 && currentPage > totalPages) {
        setPagination((prev) => ({
          ...prev,
          page: Math.max(1, currentPage - 1)
        }));
      } else {
        fetchData();
      }
    } catch {
    } finally {
      setIsDelOpen(false);
      setConfirmLoading(false);
    }
  };
  const handleCancel = () => {
    setIsAddOpen(false);
    setEditingBookmark(null);
    form.resetFields();
  };
  reactExports.useEffect(() => {
    const fetchGroups = async () => {
      const res = await getGroupsData();
      if (res && res.data) {
        setGroups(res.data);
      }
    };
    fetchGroups();
  }, []);
  const toolBarButtons = [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "text",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: BanDanger }),
        style: {
          ...BUTTON_STYLES.delete,
          opacity: selectedRows.length === 0 ? 0.4 : 1,
          transition: "opacity 0.2s"
          // 平滑过渡
        },
        className: "ToolBarRedButton",
        disabled: selectedRows.length === 0,
        onClick: () => {
          setDelOpen(true);
        },
        children: t("bookmarks:batchDelete")
      },
      "delete"
    )
  ];
  const handleBatchDel = async () => {
    setConfirmLoading(true);
    if (selectedRows.length > 0) {
      try {
        const deletedCount = selectedRows.length;
        await batchDeleteBookmark(selectedRows.map((row) => String(row.id)));
        const remainingItems = tableData.length - deletedCount;
        const totalPages = Math.ceil((pagination.total - deletedCount) / pageSize);
        if (remainingItems <= 0 && currentPage > 1 && currentPage > totalPages) {
          setPagination((prev) => ({
            ...prev,
            page: Math.max(1, totalPages)
          }));
        } else {
          refreshTable();
        }
        showPredefinedSuccess("BOOKMARK_DELETED");
      } catch {
      } finally {
        setConfirmLoading(false);
        setDelOpen(false);
      }
    }
    setConfirmLoading(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageContainer,
    {
      header: {
        style: {
          height: 60
        }
      },
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.pageTitle, children: t("bookmarks:title") }),
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.extraContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
            placeholder: t("common:actions.search"),
            allowClear: true,
            style: { width: SIZES.inputWidth, height: SIZES.inputHeight }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "OperatePurpleButton",
            onClick: () => {
              setIsAddOpen(true);
            },
            style: { ...BUTTON_STYLES.primary, height: SIZES.inputHeight },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileTextIcon, { active: true }),
              t("bookmarks:createBookmark")
            ]
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.pageContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Tabs,
            {
              style: { flexShrink: 0 },
              activeKey: activeGroup,
              onChange: (key) => {
                setActiveGroup(key);
              },
              items: [
                {
                  key: "default",
                  label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: activeGroup === "default" ? TAB_STYLES.active : TAB_STYLES.inactive, children: t("common:all", { defaultValue: "全部环境" }) })
                },
                ...groups.map((group) => ({
                  key: String(group.id),
                  label: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: activeGroup === String(group.id) ? TAB_STYLES.active : TAB_STYLES.inactive,
                      children: group.name
                    }
                  )
                }))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LAYOUT_STYLES.toolbar, children: toolBarButtons }),
          selectedRowKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.selectionInfo, children: [
            t("common:selected", { defaultValue: "已选择" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LAYOUT_STYLES.selectionCount, children: selectedRowKeys.length }),
            " ",
            t("common:items", { defaultValue: "项" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "small",
                type: "link",
                style: LAYOUT_STYLES.clearButton,
                onClick: () => {
                  setRowSelection({});
                },
                children: t("common:actions.clear")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                ...TABLE_STYLES.container,
                height: getTableContainerHeight(selectedRowKeys.length > 0)
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: TABLE_STYLES.scrollContainer,
                  className: "custom-scrollbar",
                  onScroll: handleScroll,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "table",
                      {
                        style: {
                          ...TABLE_STYLES.table,
                          tableLayout: loading ? void 0 : "fixed"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { style: TABLE_STYLES.thead, children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: headerGroup.headers.map((header, index2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "th",
                            {
                              style: {
                                ...TABLE_STYLES.headerCell,
                                width: header.getSize(),
                                padding: header.id === "select" ? `0 ${SIZES.tableCellPadding}` : void 0,
                                cursor: header.column.getCanSort() ? "pointer" : "default",
                                borderTopLeftRadius: index2 === 0 ? SIZES.radiusLg : 0,
                                borderTopRightRadius: index2 === headerGroup.headers.length - 1 ? SIZES.radiusLg : 0
                              },
                              onClick: header.column.getToggleSortingHandler(),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "div",
                                  {
                                    style: {
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      gap: SIZES.radiusSm,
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
                                        asc: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CaretDown, style: TABLE_STYLES.sortIcon }),
                                        desc: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CaretUp, style: TABLE_STYLES.sortIcon })
                                      }[header.column.getIsSorted()] ?? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretDown,
                                            style: { ...TABLE_STYLES.sortIcon, display: "block" }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: CaretUp,
                                            style: {
                                              ...TABLE_STYLES.sortIcon,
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
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    onMouseDown: header.getResizeHandler(),
                                    onTouchStart: header.getResizeHandler(),
                                    onClick: (e) => {
                                      e.stopPropagation();
                                    },
                                    style: {
                                      position: "absolute",
                                      right: "-0.25rem",
                                      // -4px
                                      top: 0,
                                      height: "100%",
                                      width: "0.625rem",
                                      // 10px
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
                                          width: "0.125rem",
                                          // 2px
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
                          )) }, headerGroup.id)) }),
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
                          ) }) : table.getRowModel().rows.map((row, rowIndex) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            TableRow,
                            {
                              row,
                              rowIndex,
                              totalRows: table.getRowModel().rows.length
                            },
                            row.id
                          )) })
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
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "img",
                              {
                                src: AddBookmark,
                                alt: t("bookmarks:empty.title"),
                                style: { width: "10rem", height: "auto" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                style: {
                                  color: "var(--app-text-secondary)",
                                  textAlign: "center",
                                  ...FONT_STYLES.bodyText
                                },
                                children: t("bookmarks:syncDescription", {
                                  defaultValue: "在书签管理中添加的书签，会同步给拥有该环境权限的成员；在环境中添加的书签将不会同步。"
                                })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Button,
                              {
                                icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AddCircle }),
                                onClick: () => {
                                  setIsAddOpen(true);
                                },
                                style: {
                                  marginTop: "1.5rem",
                                  borderRadius: "0.5rem",
                                  background: "#5050FA",
                                  color: "#FFF",
                                  height: "3rem",
                                  fontSize: "1rem",
                                  fontWeight: 600
                                },
                                children: t("bookmarks:addBookmark")
                              }
                            )
                          ]
                        }
                      )
                    ] })
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteBookmarkModal,
          {
            open: isDelOpen,
            loading: confirmLoading,
            onCancel: () => setIsDelOpen(false),
            onConfirm: handleDel
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BatchDeleteBookmarkModal,
          {
            open: delOpen,
            loading: confirmLoading,
            selectedCount: selectedRows.length,
            onCancel: () => {
              setDelOpen(false);
            },
            onConfirm: handleBatchDel
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          BookmarkFormModal,
          {
            open: isAddOpen,
            loading: confirmLoading,
            form,
            editingBookmark,
            groups,
            onCancel: handleCancel,
            onConfirm: handleOk
          }
        )
      ]
    }
  );
};
const index = React.memo(Bookmarkspage);
export {
  index as default
};
