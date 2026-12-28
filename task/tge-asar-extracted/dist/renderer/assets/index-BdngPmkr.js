import { j as jsxRuntimeExports, R as React, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { c as createColumnHelper, u as useReactTable, f as flexRender, C as CaretUp, a as CaretDown, b as getFilteredRowModel, d as getSortedRowModel, g as getCoreRowModel } from "./caret-up-BpmLRk_N.js";
import { d as getGroups, e as batchDeleteGroup, c as createGroup, f as deleteGroup, u as updateGroup } from "./api-D2gDtqO_.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as usePagination } from "./PaginationContext-Ggv79tNz.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { B as BanDanger } from "./Ban-Danger-C2CIGMlQ.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { A as AddBookmark } from "./AddBookmark-vL0I_mbl.js";
import { A as AddCircle } from "./AddCircle-Cx1l0Ztp.js";
import { M as Mark } from "./Mark-UVKz8-68.js";
import { b as useTranslation, M as Modal, B as Button, A as useLocation } from "./index-DIDChr1b.js";
import { D as Divider } from "./index-B915llSv.js";
import { F as Form } from "./index-DX5guFs9.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./useForm-CHF_kg3K.js";
import "./row-D2UU9KGC.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./index-WcdP_fil.js";
import "./Breadcrumb-CeHzzQqZ.js";
const tableTitle = "_tableTitle_763zw_1";
const styles = {
  tableTitle
};
const FileActive = "data:image/svg+xml,%3csvg%20width='15'%20height='15'%20viewBox='0%200%2015%2015'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon-Wrapper'%3e%3cg%20id='Vector'%3e%3cpath%20d='M13.4766%207.0446H11.1141C10.4724%207.0446%209.90659%207.0446%209.45159%206.98626C8.95575%206.9221%208.46575%206.7646%208.05742%206.3621C7.65492%205.9596%207.50325%205.46376%207.43325%204.96793C7.36909%204.51293%207.36909%203.9471%207.37492%203.30543V1.6546C7.37492%201.60793%207.38658%201.56126%207.39242%201.5146C7.15325%201.50293%206.87325%201.50293%206.51742%201.50293C4.30659%201.50293%203.19825%201.50293%202.51575%202.18543C1.83325%202.86793%201.83325%203.97043%201.83325%206.1696V8.50293C1.83325%2010.7021%201.83325%2011.8046%202.51575%2012.4871C3.19825%2013.1696%204.30075%2013.1696%206.49992%2013.1696H8.83325C11.0324%2013.1696%2012.1349%2013.1696%2012.8174%2012.4871C13.4999%2011.8046%2013.4999%2010.7021%2013.4999%208.50293V8.24626C13.4999%207.73876%2013.4999%207.35376%2013.4766%207.0446ZM7.37492%2011.2738H4.16659C3.92742%2011.2738%203.72909%2011.0754%203.72909%2010.8363C3.72909%2010.5971%203.92742%2010.3988%204.16659%2010.3988H7.37492C7.61409%2010.3988%207.81242%2010.5971%207.81242%2010.8363C7.81242%2011.0754%207.61409%2011.2738%207.37492%2011.2738ZM8.83325%209.2321H4.16659C3.92742%209.2321%203.72909%209.03376%203.72909%208.7946C3.72909%208.55543%203.92742%208.3571%204.16659%208.3571H8.83325C9.07242%208.3571%209.27075%208.55543%209.27075%208.7946C9.27075%209.03376%209.07242%209.2321%208.83325%209.2321Z'%20fill='white'/%3e%3cpath%20d='M11.1666%206.1696H13.2549C13.0449%205.76126%2012.6658%205.4171%2011.9541%204.78126L9.64409%202.7046C8.98492%202.1096%208.65825%201.81793%208.25575%201.66043V3.25293C8.25575%204.6296%208.25575%205.31793%208.67575%205.74376C9.10158%206.1696%209.78992%206.1696%2011.1666%206.1696Z'%20fill='white'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const BatchDeleteGroupModal = ({
  open,
  loading,
  selectedCount,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["groups", "common"]);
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Mark, alt: "" }),
            t("groups:deleteGroup")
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
            children: t("common:actions.cancel")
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
            onClick: onConfirm,
            loading,
            children: t("common:actions.confirm")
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
          children: selectedCount === 0 ? t("groups:messages.batchDeleteConfirmEmpty") : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            t("groups:messages.batchDeleteConfirm", { count: selectedCount }).split(
              selectedCount.toString()
            )[0],
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  color: "#F00",
                  fontFamily: '"PingFang SC"',
                  fontSize: "1rem",
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                },
                children: selectedCount
              }
            ),
            t("groups:messages.batchDeleteConfirm", { count: selectedCount }).split(
              selectedCount.toString()
            )[1]
          ] })
        }
      )
    }
  );
};
const CreateGroupModal = ({ open, form, onCancel, onConfirm }) => {
  const { t } = useTranslation(["groups", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("groups:createGroup"),
      open,
      onOk: onConfirm,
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
            children: t("common:actions.cancel")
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
            onClick: onConfirm,
            children: t("common:actions.confirm")
          },
          "confirm"
        )
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Divider,
          {
            style: {
              margin: "0.3125rem 0 0 0"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              padding: "1.25rem 4rem",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.625rem",
              alignSelf: "stretch"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Form,
              {
                form,
                layout: "horizontal",
                colon: false,
                labelCol: { style: { width: 100, paddingRight: 30 } },
                wrapperCol: { style: { flex: 1 } },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Form.Item,
                  {
                    name: "name",
                    label: t("groups:form.name"),
                    rules: [{ transform: (v) => v?.trim() }],
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: t("groups:form.namePlaceholder"),
                        onBlur: (e) => {
                          const trimmed = e.target.value.trim();
                          if (trimmed !== e.target.value) {
                            form.setFieldsValue({ name: trimmed });
                          }
                        }
                      }
                    )
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Divider,
          {
            style: {
              margin: "0.3125rem 0 0 0"
            }
          }
        )
      ]
    }
  );
};
const DeleteGroupModal = ({
  open,
  loading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["groups", "common"]);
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Mark, alt: "" }),
            t("groups:deleteGroup")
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
            children: t("common:actions.cancel")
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
            children: t("common:actions.confirm")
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
          children: t("groups:messages.deleteConfirm")
        }
      )
    }
  );
};
const UpdateGroupModal = ({
  open,
  form,
  loading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["groups", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("groups:updateGroup"),
      open,
      onOk: onConfirm,
      onCancel,
      confirmLoading: loading,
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
            children: t("common:actions.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            loading,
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
            onClick: onConfirm,
            children: t("common:actions.confirm")
          },
          "confirm"
        )
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Divider,
          {
            style: {
              margin: "0.3125rem 0 0 0"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              padding: "1.25rem 4rem",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.625rem",
              alignSelf: "stretch"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Form,
              {
                form,
                layout: "horizontal",
                colon: false,
                labelCol: { style: { width: 100, paddingRight: 30 } },
                wrapperCol: { style: { flex: 1 } },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Form.Item,
                  {
                    name: "name",
                    label: t("groups:form.name"),
                    rules: [{ transform: (v) => v?.trim() }],
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: t("groups:form.namePlaceholder"),
                        onBlur: (e) => {
                          const trimmed = e.target.value.trim();
                          if (trimmed !== e.target.value) {
                            form.setFieldsValue({ name: trimmed });
                          }
                        }
                      }
                    )
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Divider,
          {
            style: {
              margin: "0.3125rem 0 0 0"
            }
          }
        )
      ]
    }
  );
};
const SIZES = {
  // 53px
  tableRowHeight: "3.5rem",
  // 4px
  radiusMd: "0.375rem",
  // 6px
  radiusLg: "0.625rem"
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
  }
};
const BUTTON_STYLES = {
  // 主按钮（紫色）
  primary: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    height: "2.25rem",
    // 36px
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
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
    width: "7.875rem"
    // 126px
  },
  // 危险操作按钮
  danger: {
    borderRadius: "0.25rem",
    // 4px
    border: "1px solid var(--Danger-6, #ED003F)",
    background: "var(--Danger-2, #FFE5E7)",
    color: "var(--Danger-6, #ED003F)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const TABLE_STYLES = {
  // 表格容器
  container: {
    borderRadius: "0.625rem",
    // 10px
    outline: "1px solid #f1f5f9",
    position: "relative"
  },
  // 普通单元格
  cellNormal: {
    padding: "0 0 0 1px",
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)",
    borderRight: "none",
    verticalAlign: "middle"
  },
  // 选中单元格
  cellSelected: {
    padding: "0 0 0 1px",
    borderBottom: "1px solid var(--Basic_light-2, #EDF1F7)",
    borderRight: "none",
    verticalAlign: "middle",
    backgroundColor: "var(--Global-Colors-Navy-25, #EDEDFF)"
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
  // 选中状态显示
  selectionInfo: {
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
  selectionCount: {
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
const pxToRem = (px) => `${px / 16}rem`;
const getTableContainerHeight = (hasSelection) => {
  const baseOffset = hasSelection ? 315 : 290;
  return `calc(100vh - ${pxToRem(baseOffset)})`;
};
const Groupspage = () => {
  const { t } = useTranslation(["groups", "common"]);
  const location = useLocation();
  const { pagination, setPagination } = usePagination();
  const { page: currentPage, pageSize } = pagination;
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const [form] = Form.useForm();
  const [tableData, setTableData] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = reactExports.useState([]);
  const [isAddOpen, setIsAddOpen] = reactExports.useState(false);
  const [isDelOpen, setIsDelOpen] = reactExports.useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = reactExports.useState(false);
  const [currentGroup, setCurrentGroup] = reactExports.useState(null);
  const [searchKeyword, setSearchKeyword] = reactExports.useState("");
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [delOpen, setDelOpen] = reactExports.useState(false);
  const { showSuccess, showError, showPredefinedSuccess } = useSimpleMessage();
  const bodyRef = reactExports.useRef(null);
  const [sorting, setSorting] = reactExports.useState([]);
  const [columnResizeMode] = reactExports.useState("onChange");
  const [rowSelection, setRowSelection] = reactExports.useState({});
  const [selectedRows, setSelectedRows] = reactExports.useState([]);
  const [columnSizing, setColumnSizing] = reactExports.useState(() => {
    const saved = localStorage.getItem("groups-table-column-sizing");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(t("groups:messages.parseColumnSizingError"), e);
        return {};
      }
    }
    return {};
  });
  reactExports.useEffect(() => {
    if (Object.keys(columnSizing).length > 0) {
      localStorage.setItem("groups-table-column-sizing", JSON.stringify(columnSizing));
    }
  }, [columnSizing]);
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
  const columnHelper = createColumnHelper();
  const columns = reactExports.useMemo(
    () => [
      // 选择列
      columnHelper.display({
        id: "select",
        header: ({ table: table2 }) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectAllCheckbox, { table: table2 }),
        cell: ({ row }) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowSelectCheckbox, { row }),
        size: columnSizing["select"] || 50,
        minSize: 40,
        maxSize: 80,
        enableResizing: false
      }),
      // 序号列
      columnHelper.accessor((_row, index2) => index2 + 1, {
        id: "index",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("common:table.index") }),
        size: columnSizing["index"] || 80,
        minSize: 40,
        enableSorting: true,
        enableResizing: true
      }),
      // ID列
      columnHelper.accessor("id", {
        id: "id",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: "ID" }),
        size: columnSizing["id"] || 100,
        minSize: 40,
        enableSorting: true,
        enableResizing: true
      }),
      // 分组名称列
      columnHelper.accessor("name", {
        id: "name",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("groups:columns.name") }),
        size: columnSizing["name"] || 200,
        minSize: 50,
        enableSorting: true,
        enableResizing: true
      }),
      // 环境数量列
      columnHelper.accessor("envCount", {
        id: "envCount",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("groups:columns.count") }),
        size: columnSizing["envCount"] || 120,
        minSize: 50,
        enableSorting: false,
        enableResizing: true
      }),
      // 操作列
      columnHelper.display({
        id: "option",
        header: () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.tableTitle, children: t("groups:columns.actions") }),
        size: columnSizing["option"] || 180,
        minSize: 120,
        enableResizing: true,
        cell: ({ row }) => {
          const record = row.original;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: SIZES.radiusLg }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => {
                  setCurrentGroup(record);
                  form.setFieldsValue({ name: record.name });
                  setIsUpdateOpen(true);
                },
                style: BUTTON_STYLES.primary,
                children: t("common:actions.edit")
              },
              "edit"
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => {
                  setCurrentGroup(record);
                  setIsDelOpen(true);
                },
                style: BUTTON_STYLES.danger,
                children: t("common:actions.delete")
              },
              "delete"
            )
          ] });
        }
      })
    ],
    [columnHelper, columnSizing, styles.tableTitle]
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
  const fetchTableData = async () => {
    setLoading(true);
    try {
      let sortField = "id";
      let sortOrder = "ASC";
      if (sorting.length > 0) {
        const sortInfo = sorting[0];
        sortField = sortInfo.id === "index" ? "id" : sortInfo.id;
        sortOrder = sortInfo.desc ? "DESC" : "ASC";
      }
      const queryParams = {
        sortField,
        sortOrder,
        current: currentPage,
        pageSize,
        keyword: searchKeyword !== "" ? searchKeyword : void 0
      };
      const result = await getGroups(queryParams);
      const dataArray = Array.isArray(result?.data) ? result?.data : [];
      setTableData(dataArray);
      setPagination((prev) => ({
        ...prev,
        total: result?.total || result?.data?.length || 0,
        show: true
      }));
    } catch (error) {
      console.error(t("groups:messages.fetchFailed"), error);
      showError(t("common:messages.error"));
    } finally {
      setLoading(false);
    }
  };
  const refreshTable = () => {
    fetchTableData();
    table.resetRowSelection();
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
              const isIndexCell = cell.column.id === "index";
              const isSelectCell = cell.column.id === "select";
              const cellStyle = {
                ...isSelected ? TABLE_STYLES.cellSelected : TABLE_STYLES.cellNormal,
                // select列、序号列使用原本的 padding，其他列使用调整后的 padding
                padding: isSelectCell || isIndexCell ? "0 0.75rem" : "0 0.5rem 0 0.375rem",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                transform: "translateZ(0)",
                willChange: "transform",
                width: cell.column.getSize(),
                borderTopLeftRadius: isFirstCell ? SIZES.radiusLg : "0",
                borderBottomLeftRadius: isFirstCell ? SIZES.radiusLg : "0",
                borderTopRightRadius: isLastCell ? SIZES.radiusLg : "0",
                borderBottomRightRadius: isLastCell ? SIZES.radiusLg : "0",
                height: SIZES.tableRowHeight,
                backgroundColor: getBackgroundColor(),
                transition: "background-color 0.15s ease"
              };
              return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: cellStyle, children: flexRender(cell.column.columnDef.cell, cell.getContext()) }, cell.id);
            })
          },
          row.id
        ),
        rowIndex < totalRows - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: TABLE_STYLES.spacerRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: cells.length, style: TABLE_STYLES.spacerCell }) }, `spacer-${row.id}`)
      ] });
    },
    (prevProps, nextProps) => {
      return prevProps.row.id === nextProps.row.id && prevProps.rowIndex === nextProps.rowIndex && prevProps.totalRows === nextProps.totalRows && prevProps.row.getIsSelected() === nextProps.row.getIsSelected();
    }
  );
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await createGroup(values);
      showSuccess(t("groups:messages.createSuccess"));
      setIsAddOpen(false);
      form.resetFields();
      refreshTable();
    } catch (error) {
      console.error(t("groups:messages.createFailed"), error);
    }
  };
  const handleUpdate = async () => {
    setConfirmLoading(true);
    try {
      const values = await form.validateFields();
      await updateGroup(currentGroup.id, values);
      showSuccess(t("groups:messages.updateSuccess"));
      setIsUpdateOpen(false);
      form.resetFields();
      setCurrentGroup(null);
      refreshTable();
    } catch (error) {
      console.error(t("groups:messages.updateFailed"), error);
    } finally {
      setConfirmLoading(false);
    }
  };
  const handleDel = async () => {
    setConfirmLoading(true);
    try {
      await deleteGroup(currentGroup.id);
      showSuccess(t("groups:messages.deleteSuccess"));
      const remainingItems = tableData.length - 1;
      const totalPages = Math.ceil((pagination.total - 1) / pageSize);
      if (remainingItems === 0 && currentPage > 1 && currentPage > totalPages) {
        setPagination((prev) => ({
          ...prev,
          page: Math.max(1, currentPage - 1)
        }));
      } else {
        refreshTable();
      }
    } catch (e) {
      console.error(t("groups:messages.deleteFailed"), e);
    } finally {
      setConfirmLoading(false);
      setIsDelOpen(false);
      setCurrentGroup(null);
    }
  };
  const handleCancel = () => {
    setIsAddOpen(false);
    form.resetFields();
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
  const toolBarButtons = [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "text",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: BanDanger }),
        style: {
          ...BUTTON_STYLES.delete,
          height: "2.5rem",
          // 40px
          opacity: selectedRows.length === 0 ? 0.4 : 1,
          transition: "opacity 0.2s"
          // 平滑过渡
        },
        className: "ToolBarRedButton",
        disabled: selectedRows.length === 0,
        onClick: () => {
          setDelOpen(true);
        },
        children: t("common:actions.batchDelete")
      },
      "delete"
    )
  ];
  const handleBatchDel = async () => {
    setConfirmLoading(true);
    if (selectedRows.length > 0) {
      try {
        const deletedCount = selectedRows.length;
        await batchDeleteGroup(selectedRows.map((row) => String(row.id)));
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
        showPredefinedSuccess("GROUP_DELETED");
      } catch {
      } finally {
        setConfirmLoading(false);
        setDelOpen(false);
        setSelectedRows([]);
        setSelectedRowKeys([]);
      }
    }
    setConfirmLoading(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageContainer,
    {
      header: {
        style: {
          height: "3.75rem"
          // 60px
        }
      },
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.pageTitle, children: t("groups:title") }),
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
            placeholder: t("common:actions.search"),
            allowClear: true,
            style: { width: "16.875rem", height: "2.25rem" },
            value: searchKeyword,
            onChange: (e) => {
              setSearchKeyword(e.target.value);
            },
            onPressEnter: () => refreshTable()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            className: "OperatePurpleButton",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FileActive }),
            onClick: (e) => {
              e.currentTarget.blur();
              setIsAddOpen(true);
            },
            style: BUTTON_STYLES.primary,
            children: t("groups:createGroup")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              marginBottom: SIZES.radiusLg,
              display: "flex",
              alignItems: "center",
              gap: SIZES.radiusMd
            },
            children: toolBarButtons
          }
        ),
        selectedRowKeys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LAYOUT_STYLES.selectionInfo, children: [
          t("common:selected"),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LAYOUT_STYLES.selectionCount, children: selectedRowKeys.length }),
          " ",
          t("common:items")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              ...TABLE_STYLES.container,
              height: getTableContainerHeight(selectedRowKeys.length > 0),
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
                  // 硬件加速和滚动优化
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
                        // 940px
                        // 硬件加速优化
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
                                    position: "relative",
                                    width: header.getSize(),
                                    height: "3.3125rem",
                                    // 53px
                                    padding: header.id === "select" ? "0 0.75rem" : void 0,
                                    borderBottom: "1px solid var(--app-border)",
                                    borderRight: "none",
                                    background: "var(--Basic_light-1)",
                                    textAlign: "left",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    // 16px
                                    fontFamily: "PingFang SC",
                                    color: "var(--app-text-primary)",
                                    cursor: header.column.getCanSort() ? "pointer" : "default",
                                    borderTopLeftRadius: index2 === 0 ? "0.625rem" : 0,
                                    borderTopRightRadius: index2 === headerGroup.headers.length - 1 ? "0.625rem" : 0,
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
                                          // justifyContent: 'space-between',
                                          gap: "0.25rem",
                                          // 4px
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
                                          // 22px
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
                              );
                            }) }, headerGroup.id))
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "td",
                          {
                            colSpan: columns.length,
                            style: {
                              textAlign: "center",
                              padding: "2.5rem 0",
                              // 40px 0
                              color: "var(--app-text-muted)",
                              fontSize: "0.875rem"
                              // 14px
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading })
                          }
                        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: table.getRowModel().rows.map((row, index2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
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
                          height: "0.0625rem",
                          // 1px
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
                          // 16px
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
                              // 18px
                              marginTop: 60 / 1080 * windowHeight
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: AddBookmark,
                                  alt: t("groups:empty.noContent"),
                                  style: {
                                    width: 239 / 1980 * windowWidth,
                                    height: 191 / 1080 * windowHeight,
                                    objectFit: "contain"
                                  }
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Button,
                                {
                                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AddCircle, alt: t("groups:empty.addExtension") }),
                                  onClick: () => {
                                    setIsAddOpen(true);
                                  },
                                  style: {
                                    borderRadius: "0.5rem",
                                    // 8px
                                    background: "var(--Global-Colors-Navy-400, #5050FA)",
                                    height: "3rem",
                                    // 48px
                                    color: "var(--White, #FFF)",
                                    textAlign: "center",
                                    fontFamily: "PingFang SC",
                                    fontSize: "1rem",
                                    // 16px
                                    fontStyle: "normal",
                                    fontWeight: 600,
                                    lineHeight: "1.5rem"
                                    // 24px
                                  },
                                  children: t("groups:createGroup")
                                }
                              )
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
          BatchDeleteGroupModal,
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
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreateGroupModal, { open: isAddOpen, form, onCancel: handleCancel, onConfirm: handleOk }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteGroupModal,
          {
            open: isDelOpen,
            loading: confirmLoading,
            onCancel: () => {
              setIsDelOpen(false);
              setCurrentGroup(null);
            },
            onConfirm: handleDel
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          UpdateGroupModal,
          {
            open: isUpdateOpen,
            form,
            loading: confirmLoading,
            onCancel: () => {
              setIsUpdateOpen(false);
              form.resetFields();
              setCurrentGroup(null);
            },
            onConfirm: handleUpdate
          }
        )
      ]
    }
  );
};
const index = React.memo(Groupspage);
export {
  index as default
};
