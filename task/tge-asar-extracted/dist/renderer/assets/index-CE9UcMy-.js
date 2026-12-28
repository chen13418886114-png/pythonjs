const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./jszip.min-CAWkhWi6.js","./react-dnd-vendor-BCI56p8z.js"])))=>i.map(i=>d[i]);
import { s as request, ay as uploadRequest, b as useTranslation, M as Modal, B as Button, y as useAccess, E as isPrivateDeployment, ax as __vitePreload } from "./index-DIDChr1b.js";
import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as usePagination } from "./PaginationContext-Ggv79tNz.js";
import { A as ArrowIcon } from "./ArrowIcon-D97iBPgF.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useUnifiedErrorHandler } from "./useUnifiedErrorHandler-CyiCmBYl.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { g as getGroupsData } from "./api-D2gDtqO_.js";
import { c as chromeIcon } from "./chrome-yCp0vCwM.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { A as AddCircle } from "./AddCircle-Cx1l0Ztp.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { D as Divider } from "./index-B915llSv.js";
import { S as Segmented } from "./index-DQe4xLgO.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { S as Select } from "./index-DEVh_icG.js";
import { F as Form } from "./index-DX5guFs9.js";
import { e as exclamationCircle } from "./exclamation-circle-LQB1o5pt.js";
import { M as Menu } from "./index-WcdP_fil.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./useForm-CHF_kg3K.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./row-D2UU9KGC.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./Breadcrumb-CeHzzQqZ.js";
async function addExtension(data) {
  return request(`/api/extensions`, {
    method: "POST",
    data
  });
}
async function updateExtension(id, data) {
  return request(`/api/extensions/${id}`, {
    method: "PUT",
    data
  });
}
async function addExtensionFromUpload(data) {
  return uploadRequest("/api/extensions/uploadExtension", data);
}
async function getExtensions(params) {
  return request("/api/extensions/list", {
    method: "GET",
    params
  });
}
async function installExtension(id) {
  return request(`/api/extensions/install/${id}`, {
    method: "POST"
  });
}
async function unInstallExtension(id) {
  return request(`/api/extensions/uninstall/${id}`, {
    method: "POST"
  });
}
async function deleteExtension(id) {
  return request(`/api/extensions/${id}`, {
    method: "DELETE"
  });
}
async function assignExtension(id, assignToAll, groupIds) {
  return request(`/api/extensions/${id}/assign`, {
    method: "PUT",
    data: {
      assignToAll,
      groupIds
    }
  });
}
async function settingExtension(id, fixedType, enableType) {
  return request(`/api/extensions/${id}/setting`, {
    method: "PUT",
    data: {
      fixedType: fixedType || 0,
      enableType: enableType || 0
    }
  });
}
async function getRecommendExtensions(category) {
  return request("/api/extensions/recommend/list", {
    method: "GET",
    params: category ? { category } : void 0
  });
}
async function getPresignedUploadUrl(params) {
  return request("/api/extensions/presigned-upload-url", {
    method: "POST",
    data: params
  });
}
async function confirmUpload(data) {
  return request("/api/extensions/confirm-upload", {
    method: "POST",
    data
  });
}
const buttonContainer = "_buttonContainer_hg4yc_1";
const radioText = "_radioText_hg4yc_16";
const extensionCard = "_extensionCard_hg4yc_25";
const iconUploadArea = "_iconUploadArea_hg4yc_56";
const styles = {
  buttonContainer,
  radioText,
  extensionCard,
  iconUploadArea
};
const SIZES = {
  // 按钮尺寸
  buttonHeight: "2.25rem",
  // 4px
  gap6: "0.375rem",
  // 6px
  gap8: "0.5rem",
  // 8px
  gap10: "0.625rem"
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
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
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
const TAB_STYLES = {
  // 激活状态
  active: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 默认状态
  inactive: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const EMPTY_STATE_STYLES = {
  // 容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2.25rem",
    // 36px
    textAlign: "center",
    padding: "0 1.25rem"
    // 0 20px
  },
  // 内容区
  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2.25rem"
    // 36px
  },
  // 文本区
  textArea: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem"
    // 16px
  },
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.625rem",
    // 26px
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 描述
  description: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 添加按钮
  addButton: {
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    height: "3rem",
    // 48px
    color: "var(--White, #FFF)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const EXTENSION_LIST_STYLES = {
  // 卡片容器
  cardContainer: {
    display: "flex",
    padding: "1.25rem 0",
    // 20px 0
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1.5rem"
    // 24px
  },
  // 卡片头部
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem"
    // 24px
  },
  // 图标容器
  iconContainer: {
    display: "flex",
    padding: "0.375rem",
    // 6px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  }
};
const MODAL_STYLES = {
  // 删除确认 Modal 标题容器
  deleteModalTitleContainer: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem"
    // 8px
  },
  // Modal 标题内容区
  titleContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    flex: "1 0 0"
  },
  // Modal 标题文本
  titleText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // Modal 描述文本
  descriptionText: {
    color: "var(--Basic_light-9, #151A30)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    marginBottom: "1.875rem"
    // 30px
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: "2.5rem"
    // 40px
  },
  // 更新 Modal 内容容器
  updateModalContent: {
    display: "flex",
    flexDirection: "column",
    padding: "1.5rem 2rem",
    // 24px 32px
    gap: "1.25rem"
    // 20px
  },
  // 版本信息行
  versionRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  // 版本标签
  versionLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500
  },
  // 版本值
  versionValue: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400
  },
  // 更新提示框（有更新）
  updateAvailableBox: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem 1rem",
    // 12px 16px
    borderRadius: "0.375rem",
    // 6px
    background: "var(--Success-1, #E7F9F0)",
    gap: "0.5rem"
    // 8px
  },
  // 更新提示框（已是最新）
  alreadyLatestBox: {
    display: "flex",
    alignItems: "center",
    padding: "0.75rem 1rem",
    // 12px 16px
    borderRadius: "0.375rem",
    // 6px
    background: "var(--Basic_light-1, #F7F9FC)",
    gap: "0.5rem"
    // 8px
  },
  // 添加扩展 Modal 内容
  addModalContent: {
    display: "flex",
    padding: "2.25rem 4.25rem",
    // 36px 68px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  }
};
const FORM_STYLES = {
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.9375rem"
    // 31px
  },
  // 表单标签
  formLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    width: "7.5rem",
    // 120px
    flexShrink: 0
  },
  // 表单标签（带顶部内边距）
  formLabelWithPadding: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    width: "7.5rem",
    // 120px
    paddingTop: "0.5rem",
    // 8px
    flexShrink: 0
  },
  // 提示框容器
  tipBox: {
    display: "flex",
    padding: "0.75rem",
    // 12px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid var(--Basic_light-3, #E4E9F2)",
    background: "var(--Basic_light-1, #F7F9FC)",
    maxWidth: "33.9375rem"
    // 543px
  },
  // 提示标题
  tipTitle: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 提示内容
  tipContent: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 链接文本
  linkText: {
    color: "var(--Primary-6, #36F)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    textDecorationLine: "underline",
    cursor: "pointer",
    transition: "color 0.3s ease, transform 0.2s ease"
  },
  // Segmented 样式
  segmented: {
    border: "1px solid #d9d9d9",
    borderRadius: "0.375rem",
    // 6px
    display: "inline-flex",
    padding: "0.25rem"
    // 4px
  }
};
const CARD_DETAIL_STYLES = {
  // 卡片底部区域
  cardFooterArea: {
    marginTop: "-2.25rem",
    // -36px
    display: "flex",
    padding: "1rem",
    // 16px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    borderTop: "1px solid var(--Basic_light-3)",
    background: "var(--app-card-glass)",
    backdropFilter: "blur(0.625rem)",
    // 10px
    borderBottomLeftRadius: "0.75rem",
    // 12px
    borderBottomRightRadius: "0.75rem"
    // 12px
  },
  // 卡片内容行
  cardContentRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.1875rem"
    // 19px
  },
  // 图标和信息容器
  iconInfoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 扩展图标
  extensionIcon: {
    width: "4rem",
    // 64px
    height: "4rem",
    // 64px
    borderRadius: "0.25rem",
    // 4px
    objectFit: "cover"
  },
  // 信息容器
  infoContainer: {
    display: "flex",
    width: "11.3125rem",
    // 181px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    minWidth: 0
  },
  // 名称行
  nameRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.125rem",
    // 2px
    width: "100%",
    minWidth: 0
  },
  // 扩展名称文本
  extensionNameText: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    width: "100%",
    display: "block"
  },
  // 详情行
  detailRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.5rem"
    // 8px
  },
  // 详情标签
  detailLabel: {
    width: "3.25rem",
    // 52px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1rem"
    // 16px
  },
  // 详情值（链接）
  detailValueLink: {
    color: "#5050FA",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1rem",
    // 16px
    textDecorationLine: "underline",
    cursor: "pointer"
  },
  // 详情值（普通）
  detailValue: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1rem"
    // 16px
  },
  // 操作按钮容器
  actionButtonContainer: {
    display: "flex",
    width: "1.5rem",
    // 24px
    height: "1.5rem",
    // 24px
    padding: "0.0625rem 0.4375rem",
    // 1px 7px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 描述文本
  descriptionText: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    minHeight: "2.75rem"
    // 44px
  },
  // 状态开关容器
  statusSwitchContainer: {
    position: "absolute",
    top: "0.125rem",
    // 2px
    right: "-0.017rem",
    // -0.279px
    padding: "0.5rem",
    // 8px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-0)"
  },
  // 状态开关内容
  statusSwitchContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  },
  // 图标占位
  iconPlaceholder: {
    height: "3.153rem",
    // 50.447px
    borderRadius: "0.5rem"
    // 8px
  }
};
const BROWSER_LABEL_STYLES = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  },
  icon: {
    width: "1rem",
    // 16px
    height: "1rem"
    // 16px
  },
  text: {
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500
  }
};
const UPLOAD_AREA_STYLES = {
  // 上传容器
  container: {
    display: "flex",
    width: "39rem",
    // 624px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem"
    // 20px
  },
  // 上传行
  uploadRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "2rem"
    // 32px
  },
  // 标签容器
  labelContainer: {
    display: "flex",
    width: "7.5rem",
    // 120px
    paddingTop: "0.5rem",
    // 8px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flexShrink: 0
  },
  // 标签文本
  labelText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 文件预览容器
  filePreviewContainer: {
    position: "relative",
    width: "6.4375rem",
    // 103px
    height: "5.5rem"
    // 88px
  },
  // 文件预览框
  filePreviewBox: {
    display: "flex",
    padding: "1rem 1.5rem",
    // 16px 24px
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    borderRadius: "0.625rem",
    // 10px
    border: "1px dashed #5050FA",
    background: "var(--Basic_light-0)",
    width: "100%",
    height: "100%"
  },
  // 悬浮遮罩
  hoverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.50)",
    borderRadius: "0.625rem",
    // 10px
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    zIndex: 1,
    color: "#fff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: "bold",
    cursor: "pointer"
  },
  // 上传按钮容器
  uploadButtonsContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    flexWrap: "wrap"
  },
  // 上传按钮
  uploadButton: {
    display: "flex",
    padding: "0.75rem 1rem",
    // 12px 16px
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    borderRadius: "0.75rem",
    // 12px
    border: "1px dashed #5050FA",
    background: "#EDEDFF",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minHeight: "5.5rem",
    // 88px
    flex: "0 1 auto"
  },
  // 上传图标
  uploadIcon: {
    width: "2.5rem",
    // 40px
    height: "2.5rem",
    // 40px
    flexShrink: 0
  },
  // 上传按钮文本
  uploadButtonText: {
    color: "var(--Basic_light-10)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    wordBreak: "keep-all"
  },
  // 分隔文本
  orText: {
    color: "var(--app-text-muted)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    padding: "0 0.25rem",
    // 0 4px
    flexShrink: 0
  },
  // 提示文本
  hintText: {
    color: "var(--app-text-muted)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1rem"
    // 16px
  }
};
const ICON_UPLOAD_STYLES = {
  // 图标上传行
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: "2rem"
    // 32px
  },
  // 标签容器
  labelContainer: {
    display: "flex",
    width: "7.5rem",
    // 120px
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    flexShrink: 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 图标预览
  iconPreview: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",
    borderRadius: "0.25rem"
    // 4px
  },
  // 悬浮遮罩
  hoverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    color: "#fff",
    fontSize: "0.75rem",
    // 12px
    fontWeight: "bold",
    borderRadius: "0.375rem",
    // 6px
    zIndex: 10
  },
  // 上传提示文本
  uploadHintText: {
    color: "var(--Basic_light-6)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    lineHeight: "1rem"
    // 16px
  }
};
const EXTENSION_INPUT_STYLES = {
  // 名称行
  nameRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.9375rem"
    // 31px
  },
  // 名称输入框
  nameInput: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: "2.375rem",
    // 38px
    width: "24.5rem"
    // 392px
  },
  // ID 输入框（只读）
  idInput: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)",
    height: "2.375rem",
    // 38px
    width: "24.5rem"
    // 392px
  },
  // 简介行
  descriptionRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.9375rem"
    // 31px
  },
  // 简介标签容器
  descriptionLabelContainer: {
    display: "flex",
    paddingTop: "0.5rem",
    // 8px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    width: "7.5rem",
    // 120px
    flexShrink: 0
  },
  // 简介输入容器
  descriptionInputContainer: {
    display: "flex",
    width: "24.5rem",
    // 392px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  },
  // 简介文本域
  descriptionTextArea: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    width: "100%",
    height: "4.75rem"
    // 76px
  },
  // 复制按钮
  copyButton: {
    fontSize: "0.75rem",
    // 12px
    padding: "0 0.25rem"
    // 0 4px
  }
};
const CONFIGURE_MODAL_STYLES = {
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "2.25rem 5.5rem",
    // 36px 88px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start"
  },
  // 标签
  label: {
    minWidth: "8.75rem",
    // 140px
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap",
    flexShrink: 0
  },
  // 选项容器
  optionsContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.875rem"
    // 14px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选择器容器
  selectContainer: {
    marginLeft: "1.25rem"
    // 20px
  },
  // 选择器
  select: {
    width: "12.5rem",
    // 200px
    marginLeft: "7.5rem"
    // 120px
  },
  // 已选提示
  selectedHint: {
    marginTop: "0.5rem",
    // 8px
    color: "var(--app-text-muted)",
    marginLeft: "7.5rem"
    // 120px
  }
};
const SETTINGS_MODAL_STYLES = {
  // 表单标签
  formLabel: {
    minWidth: "4rem",
    // 64px
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap"
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    // 8px
    marginTop: "0.3125rem"
    // 5px
  }
};
const RECOMMEND_STYLES = {
  // 主容器
  container: {
    display: "flex",
    gap: "1.5rem",
    // 24px
    padding: "0 1.5rem 1.5rem",
    // 0 24px 24px
    height: "100%",
    overflow: "hidden"
  },
  // 左侧分类导航
  categoryNav: {
    display: "flex",
    flexDirection: "column",
    width: "4.875rem",
    // 78px
    flexShrink: 0
  },
  // 分类按钮
  categoryButton: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    padding: "0.375rem 0",
    // 6px 0
    border: "none",
    borderRadius: "0.5rem",
    // 8px
    cursor: "pointer",
    transition: "all 0.2s ease"
  },
  // 分类指示条
  categoryIndicator: {
    width: "0.125rem",
    // 2px
    height: "1.5rem",
    // 24px
    borderRadius: "0.125rem"
    // 2px
  },
  // 分类文本（激活）
  categoryTextActive: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5em",
    color: "#5050FA",
    textAlign: "center"
  },
  // 分类文本（默认）
  categoryTextInactive: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5em",
    color: "var(--app-text-muted)",
    textAlign: "center"
  },
  // 右侧内容区域
  contentArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1.125rem",
    // 18px
    overflow: "auto"
  },
  // 内容标题
  contentTitle: {
    color: "var(--app-text-primary)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5em"
  },
  // 卡片网格
  cardGrid: {
    display: "flex",
    gap: "1.5rem",
    // 24px
    flexWrap: "wrap"
  },
  // 加载容器
  loadingContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    padding: "2.5rem"
    // 40px
  },
  // 空状态
  emptyState: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    padding: "2.5rem",
    // 40px
    textAlign: "center",
    width: "100%"
  }
};
const RECOMMEND_CARD_STYLES = {
  // 卡片容器
  card: {
    display: "flex",
    flexDirection: "column",
    borderRadius: "0.75rem",
    // 12px
    border: "1px solid var(--Basic_light-3, #E4E9F2)",
    background: "var(--BG-bg-light, #FFF)",
    boxShadow: "0 0.25rem 0.5rem 0 rgba(16, 17, 19, 0.06), 0 0.625rem 1rem -0.1875rem rgba(16, 17, 19, 0.06)",
    overflow: "hidden",
    width: "21.25rem",
    // 340px
    flexShrink: 0
  },
  // 内容区域
  content: {
    position: "relative",
    padding: "1rem",
    // 16px
    background: "var(--app-card-glass)",
    backdropFilter: "blur(1.25rem)",
    // 20px
    borderTop: "1px solid var(--Basic_light-3)",
    height: "12.5rem"
    // 200px
  },
  // 头部容器
  header: {
    position: "absolute",
    top: "1rem",
    // 16px
    left: "1rem",
    // 16px
    right: "1rem",
    // 16px
    display: "flex",
    gap: "1.25rem",
    // 20px
    alignItems: "center"
  },
  // 图标容器
  iconContainer: {
    width: "4rem",
    // 64px
    height: "4rem",
    // 64px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    flexShrink: 0
  },
  // 图标图片
  iconImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },
  // 名称容器
  nameContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    // 4px
    flex: 1,
    minWidth: 0,
    overflow: "hidden"
  },
  // 名称文本
  nameText: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%"
  },
  // 安装范围容器
  installScopeContainer: {
    display: "flex",
    gap: "0.5rem",
    // 8px
    alignItems: "center"
  },
  // 安装范围标签
  installScopeLabel: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1.33em"
  },
  // 安装范围值
  installScopeValue: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.33em"
  },
  // 描述容器
  descriptionContainer: {
    position: "absolute",
    top: "6rem",
    // 96px
    left: "1rem",
    // 16px
    right: "1rem",
    // 16px
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.57em",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    height: "2.75rem",
    // 44px
    cursor: "default"
  },
  // 提供方容器
  providerContainer: {
    position: "absolute",
    left: "1rem",
    // 16px
    bottom: "1rem",
    // 16px
    display: "flex",
    gap: "0.5rem",
    // 8px
    alignItems: "center"
  },
  // 提供方标签
  providerLabel: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 400,
    lineHeight: "1.33em"
  },
  // 提供方链接
  providerLink: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "1.33em",
    textDecoration: "underline",
    cursor: "pointer"
  },
  // 下载按钮（默认）
  downloadButton: {
    position: "absolute",
    right: "1rem",
    // 16px
    bottom: "1rem",
    // 16px
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0.375rem 0.75rem",
    // 6px 12px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #C5C5C5",
    background: "var(--BG-bg-light, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    cursor: "pointer",
    transition: "all 0.2s ease"
  },
  // 下载按钮（已下载/下载中）
  downloadButtonDisabled: {
    position: "absolute",
    right: "1rem",
    // 16px
    bottom: "1rem",
    // 16px
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    padding: "0.375rem 0.75rem",
    // 6px 12px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-2, #EDF1F7)",
    boxShadow: "none",
    cursor: "default",
    transition: "all 0.2s ease"
  },
  // 下载按钮图标
  downloadButtonIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  },
  // 下载按钮文本（默认）
  downloadButtonText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5em"
  },
  // 下载按钮文本（禁用）
  downloadButtonTextDisabled: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5em"
  }
};
const chromeUnAcitveIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14.418%206.18048C15.2341%208.72062%2014.2598%2011.5648%2011.9414%2013.0496L11.7031%2013.1951L11.7021%2013.1961C10.9334%2013.6428%2010.105%2013.8938%209.27344%2013.9725L11.6963%2010.244L11.6973%2010.2449C12.4694%209.05855%2012.6078%207.55328%2011.9961%206.30548L14.418%206.18048ZM5.26172%209.4754C5.89901%2010.7283%207.13295%2011.6011%208.52344%2011.6932L7.41699%2013.8582C4.7221%2013.2771%202.70312%2010.876%202.70312%207.99982L2.70703%207.78107C2.73489%206.9926%202.91746%206.21941%203.24316%205.50568L5.26172%209.4754ZM8.70312%206.30939C9.63787%206.30939%2010.3935%207.06509%2010.3936%207.99982C10.3936%208.93461%209.63792%209.69025%208.70312%209.69025C7.76833%209.69024%207.0127%208.93461%207.0127%207.99982C7.01278%207.06377%207.76815%206.30939%208.70312%206.30939ZM8.68164%201.99982H8.68359C9.70542%201.99269%2010.7491%202.25367%2011.7002%202.80353V2.80255C12.4712%203.25072%2013.1051%203.84192%2013.5889%204.5213L9.15039%204.2879H9.15137C7.74488%204.20559%206.36805%204.8396%205.5957%205.99005L4.26953%203.9549C5.33689%202.78111%206.81512%202.10174%208.35059%202.01056L8.68164%201.99982Z'%20fill='%238F9BB3'%20stroke='%238F9BB3'/%3e%3c/svg%3e";
const noExtensionIcon = "" + new URL("NoExtension-D4tbuF2a.svg", import.meta.url).href;
const vectorEditIcon = "data:image/svg+xml,%3csvg%20width='4'%20height='15'%20viewBox='0%200%204%2015'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Vector'%20d='M2.00002%203.61442C1.6464%203.61442%201.30726%203.47394%201.05721%203.2239C0.807163%202.97385%200.666687%202.63471%200.666687%202.28109C0.666687%201.92747%200.807163%201.58833%201.05721%201.33828C1.30726%201.08823%201.6464%200.947754%202.00002%200.947754C2.35364%200.947754%202.69278%201.08823%202.94283%201.33828C3.19288%201.58833%203.33335%201.92747%203.33335%202.28109C3.33335%202.63471%203.19288%202.97385%202.94283%203.2239C2.69278%203.47394%202.35364%203.61442%202.00002%203.61442ZM2.00002%208.94775C1.82492%208.94775%201.65154%208.91327%201.48978%208.84626C1.32801%208.77925%201.18102%208.68104%201.05721%208.55723C0.9334%208.43342%200.835188%208.28643%200.768181%208.12466C0.701175%207.9629%200.666687%207.78952%200.666687%207.61442C0.666687%207.43932%200.701175%207.26594%200.768181%207.10418C0.835188%206.94241%200.9334%206.79542%201.05721%206.67161C1.18102%206.5478%201.32801%206.44959%201.48978%206.38258C1.65154%206.31558%201.82492%206.28109%202.00002%206.28109C2.35364%206.28109%202.69278%206.42156%202.94283%206.67161C3.19288%206.92166%203.33335%207.2608%203.33335%207.61442C3.33335%207.96804%203.19288%208.30718%202.94283%208.55723C2.69278%208.80728%202.35364%208.94775%202.00002%208.94775ZM2.00002%2014.2811C1.6464%2014.2811%201.30726%2014.1406%201.05721%2013.8906C0.807163%2013.6405%200.666687%2013.3014%200.666687%2012.9478C0.666687%2012.5941%200.807163%2012.255%201.05721%2012.0049C1.30726%2011.7549%201.6464%2011.6144%202.00002%2011.6144C2.35364%2011.6144%202.69278%2011.7549%202.94283%2012.0049C3.19288%2012.255%203.33335%2012.5941%203.33335%2012.9478C3.33335%2013.3014%203.19288%2013.6405%202.94283%2013.8906C2.69278%2014.1406%202.35364%2014.2811%202.00002%2014.2811Z'%20fill='%232E2F30'/%3e%3c/svg%3e";
const rectangleIcon = "" + new URL("Rectangle-Dd-Ga1b_.png", import.meta.url).href;
const CloudDownloadIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12%2022L11.4697%2022.5303C11.7626%2022.8232%2012.2374%2022.8232%2012.5303%2022.5303L12%2022ZM12.75%2016C12.75%2015.5858%2012.4142%2015.25%2012%2015.25C11.5858%2015.25%2011.25%2015.5858%2011.25%2016H12.75ZM14.5303%2020.5303C14.8232%2020.2374%2014.8232%2019.7626%2014.5303%2019.4697C14.2374%2019.1768%2013.7626%2019.1768%2013.4697%2019.4697L14.5303%2020.5303ZM10.5303%2019.4697C10.2374%2019.1768%209.76256%2019.1768%209.46967%2019.4697C9.17678%2019.7626%209.17678%2020.2374%209.46967%2020.5303L10.5303%2019.4697ZM6.28571%2019.75C6.69993%2019.75%207.03571%2019.4142%207.03571%2019C7.03571%2018.5858%206.69993%2018.25%206.28571%2018.25V19.75ZM14.1336%207.31916C13.7426%207.45575%2013.5363%207.88348%2013.6729%208.27453C13.8095%208.66557%2014.2372%208.87185%2014.6283%208.73526L14.1336%207.31916ZM8.25288%2011.8681C8.59835%2012.0967%209.06366%2012.0019%209.29219%2011.6564C9.52072%2011.3109%209.42592%2010.8456%209.08045%2010.6171L8.25288%2011.8681ZM18.1551%208.01498L17.9124%208.72463L18.1551%208.01498ZM17.3432%2018.1388C16.9381%2018.2254%2016.68%2018.624%2016.7666%2019.0291C16.8532%2019.4341%2017.2518%2019.6923%2017.6568%2019.6057L17.3432%2018.1388ZM12.75%2022V16H11.25V22H12.75ZM12.5303%2022.5303L14.5303%2020.5303L13.4697%2019.4697L11.4697%2021.4697L12.5303%2022.5303ZM12.5303%2021.4697L10.5303%2019.4697L9.46967%2020.5303L11.4697%2022.5303L12.5303%2021.4697ZM7.5119%208.64706C7.5119%205.95083%209.7261%203.75%2012.4762%203.75V2.25C8.91446%202.25%206.0119%205.10572%206.0119%208.64706H7.5119ZM6.28571%2018.25C4.3246%2018.25%202.75%2016.6812%202.75%2014.7647H1.25C1.25%2017.5264%203.51296%2019.75%206.28571%2019.75V18.25ZM2.75%2014.7647C2.75%2012.8482%204.3246%2011.2794%206.28571%2011.2794V9.77941C3.51296%209.77941%201.25%2012.0031%201.25%2014.7647H2.75ZM14.6283%208.73526C15.1455%208.55458%2015.7031%208.45588%2016.2857%208.45588V6.95588C15.5326%206.95588%2014.8079%207.08364%2014.1336%207.31916L14.6283%208.73526ZM6.28571%2011.2794C6.52165%2011.2794%206.75147%2011.3021%206.9733%2011.3451L7.25902%209.8726C6.94352%209.81138%206.61802%209.77941%206.28571%209.77941V11.2794ZM7.81843%2010.3456C7.62038%209.81732%207.5119%209.24549%207.5119%208.64706H6.0119C6.0119%209.42825%206.15375%2010.1783%206.41389%2010.8722L7.81843%2010.3456ZM6.97329%2011.3451C7.43917%2011.4355%207.87207%2011.6162%208.25288%2011.8681L9.08045%2010.6171C8.53849%2010.2586%207.922%2010.0012%207.25902%209.8726L6.97329%2011.3451ZM12.4762%203.75C15.0369%203.75%2017.1349%205.65974%2017.4098%208.09897L18.9004%207.93098C18.5393%204.72767%2015.7948%202.25%2012.4762%202.25V3.75ZM16.2857%208.45588C16.8568%208.45588%2017.4038%208.55072%2017.9124%208.72463L18.3978%207.30532C17.7348%207.07864%2017.0239%206.95588%2016.2857%206.95588V8.45588ZM17.9124%208.72463C19.8607%209.39087%2021.25%2011.2162%2021.25%2013.3529H22.75C22.75%2010.546%2020.9252%208.1696%2018.3978%207.30532L17.9124%208.72463ZM21.25%2013.3529C21.25%2015.693%2019.5829%2017.6598%2017.3432%2018.1388L17.6568%2019.6057C20.5623%2018.9843%2022.75%2016.4269%2022.75%2013.3529H21.25Z'%20fill='%23101113'/%3e%3c/svg%3e";
const CloudCheckIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.28571%2019.75C6.69993%2019.75%207.03571%2019.4142%207.03571%2019C7.03571%2018.5858%206.69993%2018.25%206.28571%2018.25V19.75ZM14.1336%207.31916C13.7426%207.45575%2013.5363%207.88348%2013.6729%208.27453C13.8095%208.66557%2014.2372%208.87185%2014.6283%208.73526L14.1336%207.31916ZM8.25288%2011.8681C8.59835%2012.0967%209.06366%2012.0019%209.29219%2011.6564C9.52072%2011.3109%209.42592%2010.8456%209.08045%2010.6171L8.25288%2011.8681ZM18.1551%208.01498L17.9124%208.72463L18.1551%208.01498ZM17.3432%2018.1388C16.9381%2018.2254%2016.68%2018.624%2016.7666%2019.0291C16.8532%2019.4341%2017.2518%2019.6923%2017.6568%2019.6057L17.3432%2018.1388ZM10.5431%2019.2828C10.2574%2018.9828%209.78271%2018.9712%209.48276%2019.2569C9.18281%2019.5426%209.17123%2020.0173%209.4569%2020.3172L10.5431%2019.2828ZM11.1429%2021L10.5998%2021.5172C10.7413%2021.6659%2010.9376%2021.75%2011.1429%2021.75C11.3481%2021.75%2011.5444%2021.6659%2011.686%2021.5172L11.1429%2021ZM14.5431%2018.5172C14.8288%2018.2173%2014.8172%2017.7426%2014.5172%2017.4569C14.2173%2017.1712%2013.7426%2017.1828%2013.4569%2017.4828L14.5431%2018.5172ZM7.5119%208.64706C7.5119%205.95083%209.7261%203.75%2012.4762%203.75V2.25C8.91446%202.25%206.0119%205.10572%206.0119%208.64706H7.5119ZM6.28571%2018.25C4.3246%2018.25%202.75%2016.6812%202.75%2014.7647H1.25C1.25%2017.5264%203.51296%2019.75%206.28571%2019.75V18.25ZM2.75%2014.7647C2.75%2012.8482%204.3246%2011.2794%206.28571%2011.2794V9.77941C3.51296%209.77941%201.25%2012.0031%201.25%2014.7647H2.75ZM14.6283%208.73526C15.1455%208.55458%2015.7031%208.45588%2016.2857%208.45588V6.95588C15.5326%206.95588%2014.8079%207.08364%2014.1336%207.31916L14.6283%208.73526ZM6.28571%2011.2794C6.52165%2011.2794%206.75147%2011.3021%206.9733%2011.3451L7.25902%209.8726C6.94352%209.81138%206.61802%209.77941%206.28571%209.77941V11.2794ZM7.81843%2010.3456C7.62038%209.81732%207.5119%209.24549%207.5119%208.64706H6.0119C6.0119%209.42825%206.15375%2010.1783%206.41389%2010.8722L7.81843%2010.3456ZM6.97329%2011.3451C7.43917%2011.4355%207.87207%2011.6162%208.25288%2011.8681L9.08045%2010.6171C8.53849%2010.2586%207.922%2010.0012%207.25902%209.8726L6.97329%2011.3451ZM12.4762%203.75C15.0369%203.75%2017.1349%205.65974%2017.4098%208.09897L18.9004%207.93098C18.5393%204.72767%2015.7948%202.25%2012.4762%202.25V3.75ZM16.2857%208.45588C16.8568%208.45588%2017.4038%208.55072%2017.9124%208.72463L18.3978%207.30532C17.7348%207.07864%2017.0239%206.95588%2016.2857%206.95588V8.45588ZM17.9124%208.72463C19.8607%209.39087%2021.25%2011.2162%2021.25%2013.3529H22.75C22.75%2010.546%2020.9252%208.1696%2018.3978%207.30532L17.9124%208.72463ZM21.25%2013.3529C21.25%2015.693%2019.5829%2017.6598%2017.3432%2018.1388L17.6568%2019.6057C20.5623%2018.9843%2022.75%2016.4269%2022.75%2013.3529H21.25ZM9.4569%2020.3172L10.5998%2021.5172L11.686%2020.4828L10.5431%2019.2828L9.4569%2020.3172ZM11.686%2021.5172L14.5431%2018.5172L13.4569%2017.4828L10.5998%2020.4828L11.686%2021.5172Z'%20fill='%23101113'/%3e%3c/svg%3e";
const categoryMapping = {
  hotExtensions: "hot",
  commonTools: "tools",
  ecommerce: "ecommerce",
  socialMedia: "social",
  marketing: "marketing",
  dataCollection: "scraping",
  crypto: "crypto"
};
const categories = [
  "hotExtensions",
  "commonTools",
  "ecommerce",
  "socialMedia",
  "marketing",
  "dataCollection",
  "crypto"
];
const openExternalSafe = (rawUrl) => {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "http:" && url.protocol !== "https:") return;
    window.api?.openExternal?.(url.toString());
  } catch {
    return;
  }
};
const ExtensionCard = ({ extension, onDownload, isDownloading = false, downloadProgress = 0 }) => {
  const { t } = useTranslation(["extension"]);
  const isDisabled = extension.installed || isDownloading;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_CARD_STYLES.card, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_CARD_STYLES.content, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_CARD_STYLES.header, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_CARD_STYLES.iconContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: extension.icon,
          alt: extension.name,
          style: RECOMMEND_CARD_STYLES.iconImage,
          onError: (e) => {
            e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect fill="%23E4E9F2" width="64" height="64"/></svg>';
          }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_CARD_STYLES.nameContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: extension.name, placement: "topLeft", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_CARD_STYLES.nameText, children: extension.name }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_CARD_STYLES.installScopeContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: RECOMMEND_CARD_STYLES.installScopeLabel, children: t("extension:recommend.installScope") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: RECOMMEND_CARD_STYLES.installScopeValue, children: t("extension:recommend.allEnvironments") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: extension.description, placement: "topLeft", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_CARD_STYLES.descriptionContainer, children: extension.description }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_CARD_STYLES.providerContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: RECOMMEND_CARD_STYLES.providerLabel, children: t("extension:recommend.provider") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          onClick: () => openExternalSafe(extension.storeUrl),
          style: RECOMMEND_CARD_STYLES.providerLink,
          children: "Chrome Web Store"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: () => !extension.installed && !isDownloading && onDownload(extension.uniqueId, extension.storeUrl),
        disabled: isDisabled,
        style: isDisabled ? RECOMMEND_CARD_STYLES.downloadButtonDisabled : RECOMMEND_CARD_STYLES.downloadButton,
        children: [
          isDownloading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "small" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: extension.installed ? CloudCheckIcon : CloudDownloadIcon,
              alt: "",
              style: RECOMMEND_CARD_STYLES.downloadButtonIcon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: isDisabled ? RECOMMEND_CARD_STYLES.downloadButtonTextDisabled : RECOMMEND_CARD_STYLES.downloadButtonText,
              children: isDownloading ? `${t("extension:recommend.downloading")} ${downloadProgress}%` : extension.installed ? t("extension:recommend.downloaded") : t("extension:recommend.download")
            }
          )
        ]
      }
    )
  ] }) });
};
const ExtensionRecommend = () => {
  const { t } = useTranslation(["extension"]);
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const [extensions, setExtensions] = reactExports.useState([]);
  const [activeCategory, setActiveCategory] = reactExports.useState("hotExtensions");
  const [loading, setLoading] = reactExports.useState(false);
  const [downloadingIds, setDownloadingIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [downloadProgress, setDownloadProgress] = reactExports.useState(/* @__PURE__ */ new Map());
  reactExports.useEffect(() => {
    const handleProgress = (data) => {
      const { id, progress, total, status } = data;
      if (!id) return;
      if (!downloadingIds.has(id)) return;
      if (status === 2) {
        showSuccess(t("extension:messages.addSuccess"));
        setExtensions(
          (prev) => prev.map((ext) => ext.uniqueId === id ? { ...ext, installed: true } : ext)
        );
        setDownloadingIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
        setDownloadProgress((prev) => {
          const newMap = new Map(prev);
          newMap.delete(id);
          return newMap;
        });
      } else if (status === 3) {
        showError(t("extension:messages.addFailed"));
        setDownloadingIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(id);
          return newSet;
        });
        setDownloadProgress((prev) => {
          const newMap = new Map(prev);
          newMap.delete(id);
          return newMap;
        });
      } else if (status === 1 && total && total > 0) {
        const percent = Math.round(progress / total * 100);
        setDownloadProgress((prev) => {
          const newMap = new Map(prev);
          newMap.set(id, percent);
          return newMap;
        });
      }
    };
    window.api.extensionProgress(handleProgress);
    return () => {
    };
  }, [downloadingIds, showSuccess, showError, t]);
  reactExports.useEffect(() => {
    const checkGoogleAccess = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5e3);
        await fetch("https://chrome.google.com/favicon.ico", {
          mode: "no-cors",
          signal: controller.signal
        });
        clearTimeout(timeoutId);
      } catch {
        showWarning(t("extension:messages.chromeStoreNetworkWarning"));
      }
    };
    checkGoogleAccess();
  }, []);
  const fetchExtensions = reactExports.useCallback(async (category) => {
    setLoading(true);
    try {
      const backendCategory = categoryMapping[category];
      const res = await getRecommendExtensions(backendCategory);
      if (res.success && res.data) {
        setExtensions(res.data);
      } else {
        setExtensions([]);
      }
    } catch (error) {
      console.error("Failed to fetch recommend extensions:", error);
      setExtensions([]);
    } finally {
      setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    fetchExtensions(activeCategory);
  }, [activeCategory, fetchExtensions]);
  const filteredExtensions = reactExports.useMemo(() => {
    return extensions;
  }, [extensions]);
  const handleDownload = reactExports.useCallback(
    async (uniqueId, storeUrl) => {
      if (!storeUrl || !uniqueId) {
        showError(t("extension:messages.invalidExtensionUrl"));
        return;
      }
      if (downloadingIds.has(uniqueId)) {
        return;
      }
      setDownloadingIds((prev) => new Set(prev).add(uniqueId));
      try {
        const resGoogle = await window.api.getExtensionGoogle(uniqueId);
        if (!resGoogle.fileUrl) {
          showError(t("extension:messages.invalidGoogleExtension"));
          setDownloadingIds((prev) => {
            const newSet = new Set(prev);
            newSet.delete(uniqueId);
            return newSet;
          });
          return;
        }
        const res = await addExtension({
          storeUrl,
          uniqueId,
          name: resGoogle.name || "",
          description: resGoogle.description,
          icon: resGoogle.icon,
          fileUrl: resGoogle.fileUrl,
          source: "chrome_store",
          version: resGoogle.version
        });
        window.api.extensionInstall(res.data).catch((error) => {
          console.error("安装失败:", error);
          showError(t("extension:messages.addFailed"));
          setDownloadingIds((prev) => {
            const newSet = new Set(prev);
            newSet.delete(uniqueId);
            return newSet;
          });
        });
      } catch (error) {
        console.error("添加失败:", error);
        showError(t("extension:messages.addFailed"));
        setDownloadingIds((prev) => {
          const newSet = new Set(prev);
          newSet.delete(uniqueId);
          return newSet;
        });
      }
    },
    [downloadingIds, showError, showSuccess, t]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_STYLES.categoryNav, children: categories.map((category) => {
      const isActive = activeCategory === category;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: () => setActiveCategory(category),
          style: RECOMMEND_STYLES.categoryButton,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  ...RECOMMEND_STYLES.categoryIndicator,
                  background: isActive ? "#6A6AFF" : "transparent"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: isActive ? RECOMMEND_STYLES.categoryTextActive : RECOMMEND_STYLES.categoryTextInactive,
                children: t(`extension:recommend.${category}`)
              }
            )
          ]
        },
        category
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RECOMMEND_STYLES.contentArea, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_STYLES.contentTitle, children: t(`extension:recommend.${activeCategory}`) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_STYLES.cardGrid, children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_STYLES.loadingContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, {}) }) : filteredExtensions.length > 0 ? filteredExtensions.map((ext) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ExtensionCard,
        {
          extension: ext,
          onDownload: handleDownload,
          isDownloading: downloadingIds.has(ext.uniqueId),
          downloadProgress: downloadProgress.get(ext.uniqueId) || 0
        },
        ext.uniqueId
      )) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RECOMMEND_STYLES.emptyState, children: t("extension:recommend.noExtensions") }) })
    ] })
  ] });
};
const rectangleIcon1 = "" + new URL("7e200222d54b2c3ec915800aa42a73e9d2083529-DHKeetDF.png", import.meta.url).href;
const uploadPackedIcon = "" + new URL("UploadPacked-QliVewRo.svg", import.meta.url).href;
const uploadPackIcon = "" + new URL("UploadPack-BmAKjVo3.svg", import.meta.url).href;
const restartWhiteIcon = "data:image/svg+xml,%3csvg%20width='12'%20height='13'%20viewBox='0%200%2012%2013'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.1721%200.338856C10.359%200.416247%2010.4808%200.598565%2010.4808%200.800796V3.62922C10.4808%203.90537%2010.2569%204.12922%209.98079%204.12922H7.15236C6.95013%204.12922%206.76781%204.0074%206.69042%203.82056C6.61303%203.63373%206.65581%203.41867%206.7988%203.27567L7.86747%202.207C6.11194%201.47274%204.01103%201.8206%202.58264%203.24898C0.695109%205.13652%200.695109%208.19682%202.58264%2010.0844C4.47018%2011.9719%207.53047%2011.9719%209.41801%2010.0844C10.5155%208.98688%2010.9752%207.49341%2010.796%206.06246C10.7617%205.78846%2010.956%205.53853%2011.23%205.50422C11.504%205.46991%2011.7539%205.66422%2011.7882%205.93823C12.0041%207.66226%2011.4501%209.4665%2010.1251%2010.7915C7.84706%2013.0695%204.15359%2013.0695%201.87554%2010.7915C-0.402523%208.5134%20-0.402522%204.81994%201.87554%202.54188C3.70112%200.716294%206.43465%200.354133%208.62095%201.45352L9.62723%200.447242C9.77023%200.304243%209.98529%200.261466%2010.1721%200.338856Z'%20fill='white'/%3e%3c/svg%3e";
const trashBinIcon = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.41092%205.1678C3.68645%205.14943%203.9247%205.3579%203.94307%205.63343L4.24969%2010.2328C4.3096%2011.1314%204.35228%2011.7566%204.446%2012.227C4.5369%2012.6833%204.66379%2012.9249%204.84606%2013.0954C5.02834%2013.2659%205.27777%2013.3765%205.73911%2013.4368C6.21471%2013.499%206.84138%2013.5%207.74194%2013.5H8.25752C9.15808%2013.5%209.78475%2013.499%2010.2604%2013.4368C10.7217%2013.3765%2010.9711%2013.2659%2011.1534%2013.0954C11.3357%2012.9249%2011.4626%2012.6833%2011.5535%2012.227C11.6472%2011.7566%2011.6899%2011.1314%2011.7498%2010.2328L12.0564%205.63343C12.0748%205.3579%2012.313%205.14943%2012.5885%205.1678C12.8641%205.18617%2013.0725%205.42442%2013.0542%205.69995L12.7452%2010.3345C12.6882%2011.1896%2012.6422%2011.8804%2012.5342%2012.4224C12.4219%2012.986%2012.231%2013.4567%2011.8366%2013.8256C11.4422%2014.1946%2010.9598%2014.3538%2010.3901%2014.4284C9.84203%2014.5001%209.14973%2014.5%208.29268%2014.5H7.70679C6.84973%2014.5%206.15743%2014.5001%205.60941%2014.4284C5.03964%2014.3538%204.55727%2014.1946%204.16288%2013.8256C3.76848%2013.4567%203.57753%2012.986%203.46527%2012.4224C3.35729%2011.8804%203.31125%2011.1896%203.25425%2010.3344L2.94528%205.69995C2.92691%205.42442%203.13538%205.18617%203.41092%205.1678Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.90324%201.50003L6.87258%201.50001C6.72832%201.49992%206.60264%201.49984%206.48396%201.51879C6.01509%201.59366%205.60936%201.8861%205.39006%202.30723C5.33456%202.41382%205.29489%202.53309%205.24935%202.66998L5.23967%202.69905L5.17495%202.89323C5.16229%202.93121%205.15876%202.94168%205.15569%202.95016C5.03894%203.2729%204.73626%203.49106%204.39316%203.49976C4.38414%203.49999%204.37309%203.50003%204.33306%203.50003H2.33301C2.05687%203.50003%201.83301%203.72388%201.83301%204.00003C1.83301%204.27617%202.05687%204.50003%202.33301%204.50003L4.33877%204.50003L4.34993%204.50003H11.6495L11.6607%204.50003L13.6664%204.50003C13.9425%204.50003%2014.1664%204.27617%2014.1664%204.00003C14.1664%203.72388%2013.9425%203.50003%2013.6664%203.50003H11.6664C11.6264%203.50003%2011.6153%203.49999%2011.6063%203.49976C11.2632%203.49106%2010.9605%203.27289%2010.8438%202.95014C10.8407%202.94172%2010.8371%202.93102%2010.8245%202.89323L10.7598%202.69905L10.7501%202.66996C10.7046%202.53307%2010.6649%202.41382%2010.6094%202.30723C10.3901%201.8861%209.98437%201.59366%209.5155%201.51879C9.39682%201.49984%209.27114%201.49992%209.12688%201.50001L9.09622%201.50003H6.90324ZM6.09606%203.29032C6.06988%203.36269%206.03945%203.43268%206.00511%203.50003H9.99435C9.96001%203.43268%209.92959%203.3627%209.90341%203.29033L9.8776%203.21477L9.8111%203.01528C9.75032%202.83294%209.73633%202.79575%209.72245%202.76909C9.64935%202.62872%209.5141%202.53124%209.35781%202.50628C9.32813%202.50154%209.28843%202.50003%209.09622%202.50003H6.90324C6.71103%202.50003%206.67133%202.50154%206.64165%202.50628C6.48536%202.53124%206.35011%202.62872%206.27701%202.76909C6.26313%202.79575%206.24914%202.83294%206.18836%203.01528L6.12182%203.21489C6.1118%203.24495%206.10401%203.26834%206.09606%203.29032Z'%20fill='white'/%3e%3c/svg%3e";
const imageIcon = "data:image/svg+xml,%3csvg%20width='47'%20height='37'%20viewBox='0%200%2047%2037'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.74069%205.97699L12.0075%205.09918V27.359L10.8294%2027.607C7.54068%2028.2994%204.32467%2026.1557%203.69843%2022.8537L1.83216%2013.0134C1.20495%209.70627%203.42045%206.53036%206.74069%205.97699Z'%20stroke='%235050FA'%20stroke-width='2'/%3e%3cpath%20d='M40.6656%205.97699L35.3987%205.09918V27.359L36.5768%2027.607C39.8656%2028.2994%2043.0816%2026.1557%2043.7078%2022.8537L45.5741%2013.0134C46.2013%209.70627%2043.9858%206.53036%2040.6656%205.97699Z'%20stroke='%235050FA'%20stroke-width='2'/%3e%3cg%20filter='url(%23filter0_dd_3388_542)'%3e%3crect%20x='12.2529'%20y='1.57178'%20width='22.9008'%20height='27.4282'%20rx='5'%20stroke='%235050FA'%20stroke-width='2'%20shape-rendering='crispEdges'/%3e%3c/g%3e%3cpath%20d='M25.8037%2022.2546C26.5544%2023.1185%2027.8597%2023.1685%2028.6748%2022.408L28.8311%2022.2449L31.7656%2018.824L35.1533%2022.4695V23.9998C35.1533%2026.7612%2032.9147%2028.9998%2030.1533%2028.9998H17.2529C14.4915%2028.9998%2012.2529%2026.7612%2012.2529%2023.9998V23.9148L20.0586%2015.6433L25.8037%2022.2546Z'%20fill='%23EFF6FF'%20stroke='%235050FA'%20stroke-width='2'/%3e%3ccircle%20cx='26.7212'%20cy='10.004'%20r='2.39556'%20fill='%23EFF6FF'%20stroke='%235050FA'%20stroke-width='2'/%3e%3cdefs%3e%3cfilter%20id='filter0_dd_3388_542'%20x='8.25293'%20y='0.571777'%20width='30.9009'%20height='36.4282'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='2'/%3e%3cfeGaussianBlur%20stdDeviation='1'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.06%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_3388_542'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dy='4'/%3e%3cfeGaussianBlur%20stdDeviation='1.5'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.07%200'/%3e%3cfeBlend%20mode='normal'%20in2='effect1_dropShadow_3388_542'%20result='effect2_dropShadow_3388_542'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect2_dropShadow_3388_542'%20result='shape'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e";
const AddExtensionModal = ({
  open,
  sourceType,
  extension,
  fileName,
  iconPreview,
  hovered,
  iconHovered,
  addLoading,
  fileInputRef,
  folderInputRef,
  iconInputRef,
  onCancel,
  handleChromeExtensionAdd,
  handleUploadExtensionAdd,
  setSourceType,
  handleUrlChange,
  handleFileChange,
  handleFolderChange,
  handleIconFiles,
  handleFileDelete,
  handleIconDelete,
  setExtension,
  setHovered,
  setIconHovered,
  setIconDragOver,
  renderBrowserLabel,
  showSuccess
}) => {
  const { t } = useTranslation(["extension", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("extension:modalTitles.addExtension"),
      open,
      onCancel,
      width: "55.75rem",
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, className: styles.buttonContainer, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: sourceType === "chrome" ? handleChromeExtensionAdd : handleUploadExtensionAdd,
            loading: addLoading,
            style: MODAL_STYLES.confirmButton,
            children: t("common:actions.confirm")
          },
          "confirm"
        )
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.addModalContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_STYLES.formRow, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabel, children: t("extension:form.source") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Segmented,
              {
                options: [
                  { label: renderBrowserLabel(t("extension:form.chromeStore")), value: "chrome" },
                  { label: t("extension:form.package"), value: "pack" }
                ],
                onChange: (value) => setSourceType(value),
                value: sourceType,
                style: FORM_STYLES.segmented
              }
            )
          ] }),
          sourceType === "chrome" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_STYLES.formRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabelWithPadding, children: t("extension:form.extensionUrl") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t("extension:form.extensionUrlPlaceholder"),
                  value: extension.storeUrl,
                  onChange: handleUrlChange,
                  style: { height: "2.375rem", width: "24.5rem" }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  display: "flex",
                  paddingLeft: "9.4375rem",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: SIZES.gap10
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_STYLES.tipBox, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.tipTitle, children: t("extension:form.tip") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_STYLES.tipContent, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "red" }, children: t("extension:form.tipContent1") }),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    t("extension:form.tipContent2"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    t("extension:form.tipContent3"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: FORM_STYLES.linkText,
                        onClick: () => {
                          window.api.openExternal("https://chromewebstore.google.com");
                        },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.color = "#1a73e8";
                          e.currentTarget.style.transform = "scale(1.05)";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.color = "var(--Primary-6, #36F)";
                          e.currentTarget.style.transform = "scale(1)";
                        },
                        children: t("extension:form.chromeStore")
                      }
                    ),
                    t("extension:form.tipContent4")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        width: "100%",
                        maxWidth: "32.4375rem",
                        height: "auto",
                        aspectRatio: "622.554 / 109.428"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: rectangleIcon1,
                          alt: "Chrome Store example",
                          style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: "0.25rem"
                          }
                        }
                      )
                    }
                  )
                ] })
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.container, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.uploadRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.labelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.labelText, children: t("extension:form.packageFile") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.contentContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: "0.625rem", alignItems: "center" }, children: fileName ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: UPLOAD_AREA_STYLES.filePreviewContainer,
                    onMouseEnter: () => setHovered(true),
                    onMouseLeave: () => setHovered(false),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.filePreviewBox, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: uploadPackedIcon,
                            alt: "upload icon",
                            style: UPLOAD_AREA_STYLES.uploadIcon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            ref: fileInputRef,
                            type: "file",
                            style: { display: "none" },
                            accept: ".zip,.rar",
                            onChange: handleFileChange
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            ref: folderInputRef,
                            type: "file",
                            webkitdirectory: "true",
                            style: { display: "none" },
                            onChange: handleFolderChange
                          }
                        )
                      ] }),
                      hovered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.hoverOverlay, children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: restartWhiteIcon,
                            alt: "refresh icon",
                            onClick: () => fileInputRef.current?.click()
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: trashBinIcon, alt: "delete icon", onClick: handleFileDelete })
                      ] })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UPLOAD_AREA_STYLES.uploadButtonsContainer, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => fileInputRef.current?.click(),
                      style: UPLOAD_AREA_STYLES.uploadButton,
                      onMouseEnter: (e) => {
                        e.currentTarget.style.borderColor = "#3D3BF5";
                        e.currentTarget.style.background = "#E0E0FF";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.borderColor = "#5050FA";
                        e.currentTarget.style.background = "#EDEDFF";
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: uploadPackIcon,
                            alt: "upload icon",
                            style: UPLOAD_AREA_STYLES.uploadIcon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.uploadButtonText, children: t("extension:form.clickUploadPackage") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            ref: fileInputRef,
                            type: "file",
                            style: { display: "none" },
                            accept: ".zip,.rar",
                            onChange: handleFileChange
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.orText, children: t("extension:form.or") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      onClick: () => folderInputRef.current?.click(),
                      style: UPLOAD_AREA_STYLES.uploadButton,
                      onMouseEnter: (e) => {
                        e.currentTarget.style.borderColor = "#3D3BF5";
                        e.currentTarget.style.background = "#E0E0FF";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.borderColor = "#5050FA";
                        e.currentTarget.style.background = "#EDEDFF";
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: uploadPackIcon,
                            alt: "upload icon",
                            style: UPLOAD_AREA_STYLES.uploadIcon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.uploadButtonText, children: t("extension:form.uploadFolder") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            ref: folderInputRef,
                            type: "file",
                            webkitdirectory: "true",
                            style: { display: "none" },
                            onChange: handleFolderChange
                          }
                        )
                      ]
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.hintText, children: t("extension:form.packageHint") })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ICON_UPLOAD_STYLES.row, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ICON_UPLOAD_STYLES.labelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabel, children: t("extension:form.icon") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ICON_UPLOAD_STYLES.contentContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    onClick: !iconPreview ? () => iconInputRef.current?.click() : void 0,
                    onDrop: (e) => {
                      e.preventDefault();
                      setIconDragOver(false);
                      handleIconFiles(e.dataTransfer.files);
                    },
                    onDragOver: (e) => {
                      e.preventDefault();
                      setIconDragOver(true);
                    },
                    onDragLeave: (e) => {
                      e.preventDefault();
                      setIconDragOver(false);
                    },
                    onMouseEnter: () => setIconHovered(true),
                    onMouseLeave: () => setIconHovered(false),
                    className: styles.iconUploadArea,
                    children: [
                      iconPreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: iconPreview,
                            alt: "icon preview",
                            style: ICON_UPLOAD_STYLES.iconPreview
                          }
                        ),
                        iconHovered && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ICON_UPLOAD_STYLES.hoverOverlay, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: restartWhiteIcon,
                              alt: "refresh icon",
                              onClick: () => iconInputRef.current?.click()
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: trashBinIcon, alt: "delete icon", onClick: handleIconDelete })
                        ] })
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: imageIcon, alt: "" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ICON_UPLOAD_STYLES.uploadHintText, children: [
                          t("extension:form.clickUploadIcon"),
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                          t("extension:form.dragIconHere")
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "file",
                          accept: "image/*",
                          ref: iconInputRef,
                          style: { display: "none" },
                          onChange: (e) => handleIconFiles(e.target.files)
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UPLOAD_AREA_STYLES.hintText, children: t("extension:form.iconHint") })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EXTENSION_INPUT_STYLES.nameRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabelWithPadding, children: t("extension:form.extensionName") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t("extension:form.extensionNamePlaceholder"),
                  style: EXTENSION_INPUT_STYLES.nameInput,
                  value: extension.name,
                  onChange: (e) => setExtension((prev) => ({ ...prev, name: e.target.value }))
                }
              )
            ] }),
            extension.uniqueId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_STYLES.formRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabelWithPadding, children: t("extension:form.extensionId") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t("extension:form.extensionIdPlaceholder"),
                  style: EXTENSION_INPUT_STYLES.idInput,
                  value: extension.uniqueId,
                  readOnly: true,
                  suffix: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "text",
                      size: "small",
                      onClick: () => {
                        navigator.clipboard.writeText(extension.uniqueId);
                        showSuccess(t("extension:messages.extensionIdCopied"));
                      },
                      style: EXTENSION_INPUT_STYLES.copyButton,
                      children: t("extension:form.copy")
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EXTENSION_INPUT_STYLES.descriptionRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EXTENSION_INPUT_STYLES.descriptionLabelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FORM_STYLES.formLabel, children: t("extension:form.description") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EXTENSION_INPUT_STYLES.descriptionInputContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input.TextArea,
                {
                  placeholder: t("extension:form.descriptionPlaceholder"),
                  style: EXTENSION_INPUT_STYLES.descriptionTextArea,
                  value: extension.description,
                  onChange: (e) => setExtension((prev) => ({ ...prev, description: e.target.value }))
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const UpdateExtensionModal = ({
  open,
  currentExtension,
  updateVersionInfo,
  checkingUpdate,
  updateLoading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["extension", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: t("extension:updateModal.title", { name: currentExtension?.name || "" }),
      open,
      onCancel,
      width: "31.25rem",
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, className: styles.buttonContainer, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            loading: updateLoading,
            disabled: !updateVersionInfo?.hasUpdate,
            style: {
              ...MODAL_STYLES.confirmButton,
              background: updateVersionInfo?.hasUpdate ? "var(--Global-Colors-Navy-400, #5050FA)" : "var(--Basic_light-3, #D9D9D9)"
            },
            children: t("extension:updateModal.confirmUpdate")
          },
          "confirm"
        )
      ],
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: checkingUpdate, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.updateModalContent, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.versionRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MODAL_STYLES.versionLabel, children: t("extension:updateModal.currentVersion") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MODAL_STYLES.versionValue, children: updateVersionInfo?.currentVersion || "-" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.versionRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MODAL_STYLES.versionLabel, children: t("extension:updateModal.latestVersion") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                ...MODAL_STYLES.versionValue,
                color: updateVersionInfo?.hasUpdate ? "var(--Global-Colors-Navy-400, #5050FA)" : "var(--Basic_light-5, #8F9BB3)",
                fontWeight: updateVersionInfo?.hasUpdate ? 600 : 400
              },
              children: updateVersionInfo?.latestVersion || "-"
            }
          )
        ] }),
        updateVersionInfo?.hasUpdate ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.updateAvailableBox, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "16",
              height: "16",
              viewBox: "0 0 16 16",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z",
                    fill: "#00D68F"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M10.97 6.03L7.47 9.53L5.97 8.03",
                    stroke: "white",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                ...MODAL_STYLES.versionValue,
                color: "var(--Success-6, #00D68F)"
              },
              children: t("extension:updateModal.newVersionAvailable")
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.alreadyLatestBox, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "16",
              height: "16",
              viewBox: "0 0 16 16",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1Z",
                    fill: "#8F9BB3"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M10.97 6.03L7.47 9.53L5.97 8.03",
                    stroke: "white",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MODAL_STYLES.versionValue, children: t("extension:updateModal.alreadyLatest") })
        ] })
      ] }) })
    }
  );
};
const ConfigureScopeModal = ({
  open,
  currentExtension,
  groups,
  selectedGroups,
  configureLoading,
  onCancel,
  onConfirm,
  onExtensionChange,
  onSelectedGroupsChange
}) => {
  const { t } = useTranslation(["extension", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("extension:modalTitles.configScope", { name: currentExtension?.name || "" }),
      open,
      onCancel,
      width: "36.4375rem",
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, className: styles.buttonContainer, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            loading: configureLoading,
            style: MODAL_STYLES.confirmButton,
            children: t("common:actions.confirm")
          },
          "submit"
        )
      ],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONFIGURE_MODAL_STYLES.contentContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONFIGURE_MODAL_STYLES.formRow, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONFIGURE_MODAL_STYLES.label, children: t("extension:form.installScope") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONFIGURE_MODAL_STYLES.optionsContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Radio.Group,
              {
                onChange: (e) => {
                  if (currentExtension) {
                    onExtensionChange({
                      ...currentExtension,
                      assignToAll: e.target.value === 1
                    });
                  }
                },
                value: currentExtension?.assignToAll ? 1 : 2,
                style: CONFIGURE_MODAL_STYLES.radioGroup,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, children: t("extension:radioOptions.allEnvironments") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, children: t("extension:radioOptions.byGroup") })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONFIGURE_MODAL_STYLES.selectContainer, children: !currentExtension?.assignToAll && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Select,
              {
                mode: "multiple",
                showSearch: true,
                style: CONFIGURE_MODAL_STYLES.select,
                placeholder: t("extension:form.selectGroup"),
                options: groups,
                value: selectedGroups,
                onChange: onSelectedGroupsChange,
                filterOption: (input, option) => {
                  const label = option?.label?.toString().toLowerCase() || "";
                  return label.includes(input.toLowerCase());
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONFIGURE_MODAL_STYLES.selectedHint, children: t("extension:form.selectedGroups", { count: selectedGroups.length }) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const SettingsModal = ({
  open,
  currentExtension,
  form,
  confirmLoading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["extension", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("extension:modalTitles.settings", { name: currentExtension?.name || "" }),
      open,
      onCancel,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, className: styles.buttonContainer, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            loading: confirmLoading,
            className: styles.buttonContainer,
            style: MODAL_STYLES.confirmButton,
            children: t("common:actions.confirm")
          },
          "submit"
        )
      ],
      width: "36.4375rem",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Form,
          {
            layout: "horizontal",
            form,
            labelCol: { style: { width: "7.5rem" } },
            wrapperCol: { style: { flex: 1 } },
            colon: false,
            initialValues: {
              fixedType: currentExtension?.fixedType ?? 0,
              enableType: currentExtension?.enableType ?? 0
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form.Item,
                {
                  label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETTINGS_MODAL_STYLES.formLabel, children: t("extension:form.fixedType") }),
                  name: "fixedType",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Radio.Group, { style: SETTINGS_MODAL_STYLES.radioGroup, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 0, className: styles.radioText, children: t("extension:fixedType.noControl") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, className: styles.radioText, children: t("extension:fixedType.pinToToolbar") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, className: styles.radioText, children: t("extension:fixedType.notPinToToolbar") })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form.Item,
                {
                  label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETTINGS_MODAL_STYLES.formLabel, children: t("extension:form.enableType") }),
                  name: "enableType",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Radio.Group, { style: SETTINGS_MODAL_STYLES.radioGroup, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 0, className: styles.radioText, children: t("extension:enableType.noControl") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 1, className: styles.radioText, children: t("extension:enableType.autoEnable") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: 2, className: styles.radioText, children: t("extension:enableType.autoDisable") })
                  ] })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const DeleteConfirmModal = ({
  open,
  confirmLoading,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["extension", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.deleteModalTitleContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: exclamationCircle, style: { width: "1.25rem", height: "1.25rem" }, alt: "" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.titleContent, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.titleText, children: t("extension:messages.deleteConfirm") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.descriptionText, children: t("extension:messages.deleteWarning") })
        ] })
      ] }),
      open,
      onCancel,
      width: 444,
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, className: styles.buttonContainer, children: t("common:actions.cancel") }, "cancel"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            loading: confirmLoading,
            style: MODAL_STYLES.confirmButton,
            children: t("common:actions.confirm")
          },
          "confirm"
        )
      ]
    }
  );
};
const loadJSZip = async () => {
  if (loadJSZip.cached) {
    return loadJSZip.cached;
  }
  const loadPromise = (async () => {
    const zipModule = await __vitePreload(() => import("./jszip.min-CAWkhWi6.js").then((n) => n.j), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url);
    return zipModule.default;
  })();
  loadJSZip.cached = loadPromise;
  return loadPromise;
};
const bytesToBase64 = (bytes) => {
  let binary = "";
  const chunkSize = 32768;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
};
const base64ToBytes = (value) => {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};
const extractLocalizedValue = (value) => {
  if (!value) return "";
  if (typeof value === "string") {
    if (value.startsWith("__MSG_") && value.endsWith("__")) {
      return value.slice(6, -2);
    }
    return value;
  }
  if (typeof value === "object") {
    if (value.zh_CN) return value.zh_CN;
    if (value.zh) return value.zh;
    if (value["zh-CN"]) return value["zh-CN"];
    if (value.en) return value.en;
    if (value.en_US) return value.en_US;
    if (value["en-US"]) return value["en-US"];
    if (value.message && typeof value.message === "string") {
      return value.message;
    }
    const firstValue = Object.values(value).find((v) => typeof v === "string");
    if (firstValue) return firstValue;
  }
  return "";
};
const getLocalizedMessage = async (zip, messageKey, defaultLocale = "en") => {
  const locales = ["zh_CN", "zh", "en", "en_US", defaultLocale];
  for (const locale of locales) {
    const messagePath = `_locales/${locale}/messages.json`;
    const messageFile = zip.file(messagePath);
    if (messageFile) {
      try {
        const content = await messageFile.async("string");
        const messages = JSON.parse(content);
        if (messages[messageKey] && messages[messageKey].message) {
          return messages[messageKey].message;
        }
      } catch (error) {
        console.warn(`Failed to parse ${messagePath}:`, error);
      }
    }
  }
  return messageKey;
};
const extractIconFromManifest = async (zip, manifest, setLogoFile, setIconPreview) => {
  try {
    let iconPath = null;
    if (manifest.icons) {
      if (manifest.icons["128"]) {
        iconPath = manifest.icons["128"];
      } else if (manifest.icons["48"]) {
        iconPath = manifest.icons["48"];
      } else if (manifest.icons["16"]) {
        iconPath = manifest.icons["16"];
      }
    }
    if (!iconPath) {
      if (manifest.action?.default_icon) {
        const defaultIcon = manifest.action.default_icon;
        iconPath = typeof defaultIcon === "string" ? defaultIcon : defaultIcon["128"] || defaultIcon["48"] || defaultIcon["16"];
      } else if (manifest.browser_action?.default_icon) {
        const defaultIcon = manifest.browser_action.default_icon;
        iconPath = typeof defaultIcon === "string" ? defaultIcon : defaultIcon["128"] || defaultIcon["48"] || defaultIcon["16"];
      }
    }
    if (!iconPath) {
      console.warn("No icon found in manifest");
      return;
    }
    const iconFile = zip.file(iconPath);
    if (!iconFile) {
      console.warn(`Icon file not found: ${iconPath}`);
      return;
    }
    const iconBlob = await iconFile.async("blob");
    const extension = iconPath.split(".").pop()?.toLowerCase() || "png";
    const mimeType = extension === "svg" ? "image/svg+xml" : `image/${extension}`;
    const fileName = iconPath.split("/").pop() || "icon.png";
    const file = new File([iconBlob], fileName, { type: mimeType });
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setIconPreview(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  } catch (error) {
    console.error("Failed to extract icon from manifest:", error);
  }
};
const generateRSAKeyPair = () => {
  const timestamp = Date.now();
  const random1 = Math.random() * 4294967295 >>> 0;
  const random2 = Math.random() * 4294967295 >>> 0;
  const derHeader = [
    48,
    130,
    1,
    34,
    // SEQUENCE (290 bytes)
    48,
    13,
    // SEQUENCE (13 bytes) - AlgorithmIdentifier
    6,
    9,
    42,
    134,
    72,
    134,
    247,
    13,
    1,
    1,
    1,
    // RSA OID
    5,
    0,
    // NULL
    3,
    130,
    1,
    15,
    // BIT STRING (271 bytes)
    0,
    // Unused bits
    48,
    130,
    1,
    10,
    // SEQUENCE (266 bytes) - RSA Public Key
    2,
    130,
    1,
    1,
    // INTEGER (257 bytes) - Modulus
    0
    // Leading zero for positive number
  ];
  const modulus = Array(256).fill(0).map((_, i) => {
    const seed = timestamp + random1 + random2 + i;
    return seed * 31 + i * 17 & 255;
  });
  modulus[0] |= 128;
  const exponent = [
    2,
    3,
    // INTEGER (3 bytes)
    1,
    0,
    1
    // 65537
  ];
  const derBytes = new Uint8Array([...derHeader, ...modulus, ...exponent]);
  return bytesToBase64(derBytes);
};
const rotr = (n, b) => n >>> b | n << 32 - b;
const getK = (i) => {
  const k = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  return k[i] || 0;
};
const computeFallbackHash = (data) => {
  const h = new Uint32Array([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]);
  const chunks = Math.ceil(data.length / 64);
  for (let chunk = 0; chunk < chunks; chunk++) {
    const w = new Uint32Array(64);
    for (let i = 0; i < 16; i++) {
      const offset = chunk * 64 + i * 4;
      w[i] = ((data[offset] || 0) << 24 | (data[offset + 1] || 0) << 16 | (data[offset + 2] || 0) << 8 | (data[offset + 3] || 0)) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d, e, f, g, h_val] = h;
    for (let i = 0; i < 64; i++) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const temp1 = h_val + s1 + ch + getK(i) + w[i] >>> 0;
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const temp2 = s0 + maj >>> 0;
      h_val = g;
      g = f;
      f = e;
      e = d + temp1 >>> 0;
      d = c;
      c = b;
      b = a;
      a = temp1 + temp2 >>> 0;
    }
    h[0] = h[0] + a >>> 0;
    h[1] = h[1] + b >>> 0;
    h[2] = h[2] + c >>> 0;
    h[3] = h[3] + d >>> 0;
    h[4] = h[4] + e >>> 0;
    h[5] = h[5] + f >>> 0;
    h[6] = h[6] + g >>> 0;
    h[7] = h[7] + h_val >>> 0;
  }
  const result = new Uint8Array(32);
  for (let i = 0; i < 8; i++) {
    result[i * 4] = h[i] >>> 24 & 255;
    result[i * 4 + 1] = h[i] >>> 16 & 255;
    result[i * 4 + 2] = h[i] >>> 8 & 255;
    result[i * 4 + 3] = h[i] & 255;
  }
  return result.buffer;
};
const calculateExtensionId = async (publicKeyBase64) => {
  try {
    const cleanBase64 = publicKeyBase64.replace(/\s+/g, "");
    const publicKeyBuffer = base64ToBytes(cleanBase64);
    const digestInput = new Uint8Array(publicKeyBuffer.length);
    digestInput.set(publicKeyBuffer);
    let hashBuffer;
    if (typeof crypto !== "undefined" && crypto.subtle) {
      hashBuffer = await crypto.subtle.digest("SHA-256", digestInput);
    } else {
      hashBuffer = computeFallbackHash(digestInput);
    }
    const hash16 = new Uint8Array(hashBuffer).slice(0, 16);
    const mpdecimal = Array.from(hash16).map((byte) => {
      const high = byte >>> 4 & 15;
      const low = byte & 15;
      return String.fromCharCode(97 + high) + String.fromCharCode(97 + low);
    }).join("");
    return mpdecimal;
  } catch (error) {
    return Array(32).fill(0).map(() => String.fromCharCode(97 + Math.floor(Math.random() * 16))).join("");
  }
};
const EXTENSION_CARD_WIDTH_PX = 365;
const EXTENSION_GRID_GAP_PX = 24;
const EXTENSION_ROW_OVERSCAN = 2;
const DEFAULT_EXTENSION_ROW_HEIGHT = 240;
const ExtensionPage = () => {
  const { t } = useTranslation(["extension", "common"]);
  const { handleExtensionError } = useUnifiedErrorHandler();
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const { setPagination } = usePagination();
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const access = useAccess();
  const [tableData, setTableData] = reactExports.useState([]);
  const [activeGroup, setActiveGroup] = reactExports.useState("default");
  const [loading, setLoading] = reactExports.useState(true);
  const [addLoading, setAddLoading] = reactExports.useState(false);
  const [configureLoading, setConfigureLoading] = reactExports.useState(false);
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [updateLoading, setUpdateLoading] = reactExports.useState(false);
  const [checkingUpdate, setCheckingUpdate] = reactExports.useState(false);
  const [currentExtension, setCurrentExtension] = reactExports.useState(null);
  const [searchKeyword, setSearchKeyword] = reactExports.useState("");
  const [updateVersionInfo, setUpdateVersionInfo] = reactExports.useState(null);
  const [isDelOpen, setIsDelOpen] = reactExports.useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = reactExports.useState(false);
  const [isConfigureModalOpen, setIsConfigureModalOpen] = reactExports.useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = reactExports.useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = reactExports.useState(false);
  const [sourceType, setSourceType] = reactExports.useState("chrome");
  const [groups, setGroups] = reactExports.useState([]);
  const [selectedGroups, setSelectedGroups] = reactExports.useState([]);
  const [form] = Form.useForm();
  const [extension, setExtension] = reactExports.useState({
    storeUrl: "",
    uniqueId: "",
    name: "",
    description: ""
  });
  const [zipFile, setZipFile] = reactExports.useState(null);
  const [logoFile, setLogoFile] = reactExports.useState(null);
  const [fileName, setFileName] = reactExports.useState("");
  const [, setIconFileName] = reactExports.useState("");
  const [iconPreview, setIconPreview] = reactExports.useState("");
  const [hovered, setHovered] = reactExports.useState(false);
  const [iconHovered, setIconHovered] = reactExports.useState(false);
  const [, setIconDragOver] = reactExports.useState(false);
  const [listViewportWidth, setListViewportWidth] = reactExports.useState(0);
  const [scrollTop, setScrollTop] = reactExports.useState(0);
  const [measuredRowHeight, setMeasuredRowHeight] = reactExports.useState(DEFAULT_EXTENSION_ROW_HEIGHT);
  const fileInputRef = reactExports.useRef(null);
  const folderInputRef = reactExports.useRef(null);
  const iconInputRef = reactExports.useRef(null);
  const listViewportRef = reactExports.useRef(null);
  const fetchExtensions = reactExports.useCallback(async () => {
    const EXTENSION_FETCH_LIMIT = 1e3;
    const params = {
      current: 1,
      pageSize: EXTENSION_FETCH_LIMIT,
      ...searchKeyword && { keyword: searchKeyword }
    };
    setLoading(true);
    try {
      const res = await getExtensions(params);
      const CHUNK_SIZE = 5;
      const DELAY_MS = 10;
      const extensions = res?.data ?? [];
      const extensionsWithInstallStatus = [];
      for (let i = 0; i < extensions.length; i += CHUNK_SIZE) {
        const chunk = extensions.slice(i, i + CHUNK_SIZE);
        const chunkResults = await Promise.all(
          chunk.map(async (extension2) => {
            try {
              const installInfo = await window.api.getExtensionInfo(extension2.uniqueId);
              return {
                ...extension2,
                installed: installInfo.installed || false,
                isActive: installInfo.installed && extension2.isActive
              };
            } catch (error) {
              console.warn(`Failed to get extension info for ${extension2.uniqueId}:`, error);
              return {
                ...extension2,
                installed: false,
                isActive: false
              };
            }
          })
        );
        extensionsWithInstallStatus.push(...chunkResults);
        if (i + CHUNK_SIZE < extensions.length) {
          await new Promise((resolve) => {
            setTimeout(() => resolve(), DELAY_MS);
          });
        }
      }
      setTableData(extensionsWithInstallStatus);
      setPagination((prev) => ({
        ...prev,
        total: res?.data?.length || 0
      }));
    } catch (error) {
      console.error("Error fetching extensions:", error);
      handleExtensionError("load", t("extension:messages.fetchExtensionsFailed"));
    } finally {
      setLoading(false);
    }
  }, [searchKeyword, setPagination, t]);
  const fetchGroups = reactExports.useCallback(async () => {
    try {
      const res = await getGroupsData();
      if (res?.data) {
        const transformedGroups = res.data.map((group) => ({
          value: group.id,
          label: group.name,
          ...group
        }));
        setGroups(transformedGroups);
      }
    } catch (error) {
      console.error("Error fetching groups:", error);
      showError(t("extension:messages.fetchGroupsFailed"));
    }
  }, [t]);
  const handleProgressUpdate = reactExports.useCallback((data) => {
    setTableData(
      (prev) => prev.map((item) => {
        if (item.uniqueId === data.id) {
          const progress = data.total ? Math.round(data.progress / data.total * 100) : 0;
          return {
            ...item,
            progress,
            status: data.status,
            isActive: progress === 100 || data.status === 2
            // ✅ 进度为100时设置 install 为 true
          };
        }
        return item;
      })
    );
  }, []);
  reactExports.useEffect(() => {
    fetchExtensions();
    fetchGroups();
  }, [fetchExtensions, fetchGroups]);
  reactExports.useEffect(() => {
    window.api.extensionProgress(handleProgressUpdate);
    return () => {
    };
  }, [handleProgressUpdate]);
  reactExports.useEffect(() => {
    if (isSettingsModalOpen && currentExtension) {
      form.setFieldsValue({
        fixedType: currentExtension.fixedType ?? 0,
        enableType: currentExtension.enableType ?? 0
      });
    }
  }, [isSettingsModalOpen, currentExtension, form]);
  const handleSwitchChange = reactExports.useCallback(
    async (checked, item) => {
      setTableData(
        (prev) => prev.map((p) => {
          if (p.id !== item.id) {
            return p;
          }
          const updated = { ...p, isActive: checked };
          if (checked && !item.installed) {
            updated.status = 0;
          }
          return updated;
        })
      );
      try {
        let resInstall = null;
        if (checked) {
          await installExtension(item.id);
          resInstall = await window.api.extensionInstall(item);
        } else {
          await unInstallExtension(item.id);
        }
        if (resInstall) {
          setTableData(
            (prev) => prev.map((p) => p.id === item.id ? { ...p, installed: resInstall.installed } : p)
          );
        }
      } catch (error) {
        console.error("操作失败:", error);
        setTableData(
          (prev) => prev.map((p) => p.id === item.id ? { ...p, isActive: !checked } : p)
        );
        showError(
          t("extension:messages.enableFailed", {
            action: checked ? t("common:actions.enable") : t("common:actions.disable")
          })
        );
      }
    },
    [t]
  );
  const handleUrlChange = reactExports.useCallback(
    (e) => {
      const url = e.target.value;
      setExtension((prev) => ({ ...prev, storeUrl: url }));
      const regex = /\/detail\/[^/]+\/([a-z]+)(?:\/|\?|$)/;
      const match = url.match(regex);
      if (match?.[1]) {
        setExtension((prev) => ({ ...prev, uniqueId: match[1] }));
      } else if (url) {
        showWarning(t("extension:messages.invalidUrl"));
      }
    },
    [t]
  );
  const handleFolderChange = reactExports.useCallback(
    async (e) => {
      const files = e.target.files;
      if (!files || files.length === 0) {
        return;
      }
      try {
        const JSZip = await loadJSZip();
        const zip = new JSZip();
        let rootFolderName = "";
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const fullPath = file.webkitRelativePath || file.name;
          if (i === 0 && fullPath.includes("/")) {
            rootFolderName = fullPath.split("/")[0];
          }
          let relativePath = fullPath;
          if (rootFolderName && fullPath.startsWith(rootFolderName + "/")) {
            relativePath = fullPath.substring(rootFolderName.length + 1);
          }
          const fileName2 = relativePath.split("/").pop() || "";
          if (fileName2.startsWith("._") || relativePath.includes("__MACOSX")) {
            continue;
          }
          const arrayBuffer = await file.arrayBuffer();
          zip.file(relativePath, arrayBuffer);
        }
        const zipBlob = await zip.generateAsync({ type: "blob" });
        const zipFile2 = new File([zipBlob], "extension.zip", { type: "application/zip" });
        setFileName(zipFile2.name);
        let manifestPath = null;
        zip.forEach((relativePath, fileEntry) => {
          if (fileEntry.dir) return;
          const fileName2 = relativePath.split("/").pop() || "";
          if (fileName2 === "manifest.json") {
            manifestPath = relativePath;
          }
        });
        if (!manifestPath) {
          showWarning(t("extension:messages.manifestNotFound"));
          return;
        }
        const manifestFile = zip.file(manifestPath);
        if (!manifestFile) {
          showError(t("extension:messages.manifestReadError"));
          return;
        }
        const manifestContent = await manifestFile.async("string");
        const manifest = JSON.parse(manifestContent);
        let needUpdateManifest = false;
        let generatedKey = "";
        let extensionId = "";
        if (!manifest.key) {
          generatedKey = generateRSAKeyPair();
          manifest.key = generatedKey;
          needUpdateManifest = true;
          showSuccess(t("extension:messages.generatedKey"));
        } else {
          generatedKey = manifest.key;
          showSuccess(t("extension:messages.useExistingKey"));
        }
        extensionId = await calculateExtensionId(generatedKey);
        if (needUpdateManifest) {
          const updatedManifestContent = JSON.stringify(manifest, null, 2);
          zip.file(manifestPath, updatedManifestContent);
          const updatedBlob = await zip.generateAsync({ type: "blob" });
          const updatedFile = new File([updatedBlob], zipFile2.name, { type: "application/zip" });
          setZipFile(updatedFile);
          showSuccess(t("extension:messages.updatedManifest", { id: extensionId.substring(0, 8) }));
        } else {
          setZipFile(zipFile2);
          showSuccess(
            t("extension:messages.useExistingKeyWithId", { id: extensionId.substring(0, 8) })
          );
        }
        let extensionName = extractLocalizedValue(manifest.name);
        let extensionDesc = extractLocalizedValue(manifest.description);
        if (extensionName && !extensionName.includes(" ")) {
          const localizedName = await getLocalizedMessage(
            zip,
            extensionName,
            manifest.default_locale
          );
          if (localizedName !== extensionName) {
            extensionName = localizedName;
          }
        }
        if (extensionDesc && !extensionDesc.includes(" ")) {
          const localizedDesc = await getLocalizedMessage(
            zip,
            extensionDesc,
            manifest.default_locale
          );
          if (localizedDesc !== extensionDesc) {
            extensionDesc = localizedDesc;
          }
        }
        await extractIconFromManifest(zip, manifest, setLogoFile, setIconPreview);
        setExtension((prev) => ({
          ...prev,
          name: extensionName,
          description: extensionDesc,
          uniqueId: extensionId
        }));
      } catch (err) {
        console.error("[Extension Import] 文件夹导入失败:", err);
        showError(t("extension:messages.parseZipError"));
      }
    },
    [showWarning, showError, showSuccess, t]
  );
  const handleFileChange = reactExports.useCallback(
    async (e) => {
      const file = e.target.files?.[0];
      if (!file) {
        return;
      }
      setFileName(file.name);
      try {
        const JSZip = await loadJSZip();
        const arrayBuffer = await file.arrayBuffer();
        let zip = await JSZip.loadAsync(arrayBuffer);
        const allFiles = [];
        zip.forEach((relativePath, fileEntry) => {
          allFiles.push(`${relativePath} (dir=${fileEntry.dir})`);
        });
        console.log(`[Extension Import] ZIP包含 ${allFiles.length} 个条目:`, allFiles);
        let manifestPath = null;
        zip.forEach((relativePath, fileEntry) => {
          if (fileEntry.dir) return;
          const normalized = relativePath.replace(/\\/g, "/");
          const fileName2 = normalized.split("/").pop() || "";
          if (fileName2 === "manifest.json") {
            manifestPath = normalized;
          }
        });
        if (!manifestPath) {
          console.error("[Extension Import] manifest.json未找到，ZIP文件列表:", allFiles);
          showWarning(t("extension:messages.manifestNotFound"));
          return;
        }
        console.log("[Extension Import] 找到manifest.json:", manifestPath);
        let currentManifestPath = manifestPath;
        const hasNestedFolder = currentManifestPath.includes("/");
        let rootDir = "";
        if (hasNestedFolder) {
          const pathParts = currentManifestPath.split("/");
          rootDir = pathParts.slice(0, -1).join("/") + "/";
          const newZip = new JSZip();
          const fileEntries = [];
          zip.forEach((relativePath, fileEntry) => {
            if (fileEntry.dir) {
              return;
            }
            if (relativePath.startsWith(rootDir)) {
              const newPath = relativePath.substring(rootDir.length);
              if (newPath && !newPath.startsWith("/")) {
                fileEntries.push({ path: newPath, entry: fileEntry });
              }
            }
          });
          const promises = fileEntries.map(async ({ path, entry }) => {
            const fileData = await entry.async("arraybuffer");
            newZip.file(path, fileData);
          });
          await Promise.all(promises);
          zip = newZip;
          currentManifestPath = "manifest.json";
        }
        const manifestFile = zip.file(currentManifestPath);
        if (!manifestFile) {
          const currentFiles = [];
          zip.forEach((relativePath, fe) => {
            currentFiles.push(`${relativePath} (dir=${fe.dir})`);
          });
          console.error(
            `[Extension Import] 无法获取manifest文件, 尝试路径: "${currentManifestPath}", 当前ZIP条目:`,
            currentFiles
          );
          showError(t("extension:messages.manifestReadError"));
          return;
        }
        const manifestContent = await manifestFile.async("string");
        const manifest = JSON.parse(manifestContent);
        let needUpdateManifest = false;
        let generatedKey = "";
        let extensionId = "";
        if (!manifest.key) {
          try {
            const crxInfo = await window.api.extractCrxPublicKey(file);
            if (crxInfo?.publicKey) {
              generatedKey = crxInfo.publicKey;
              manifest.key = generatedKey;
              needUpdateManifest = true;
              showSuccess(t("extension:messages.extractedCrxKey"));
            } else {
              throw new Error("No CRX key found");
            }
          } catch {
            generatedKey = generateRSAKeyPair();
            manifest.key = generatedKey;
            needUpdateManifest = true;
            showSuccess(t("extension:messages.generatedKey"));
          }
        } else {
          generatedKey = manifest.key;
          showSuccess(t("extension:messages.useExistingKey"));
        }
        extensionId = await calculateExtensionId(generatedKey);
        if (needUpdateManifest || hasNestedFolder) {
          const updatedManifestContent = JSON.stringify(manifest, null, 2);
          zip.file(currentManifestPath, updatedManifestContent);
          const updatedArrayBuffer = await zip.generateAsync({ type: "arraybuffer" });
          const updatedFile = new File([updatedArrayBuffer], file.name, { type: file.type });
          setZipFile(updatedFile);
          showSuccess(t("extension:messages.updatedManifest", { id: extensionId.substring(0, 8) }));
        } else {
          setZipFile(file);
          showSuccess(
            t("extension:messages.useExistingKeyWithId", { id: extensionId.substring(0, 8) })
          );
        }
        let extensionName = extractLocalizedValue(manifest.name);
        let extensionDesc = extractLocalizedValue(manifest.description);
        if (extensionName && !extensionName.includes(" ")) {
          const localizedName = await getLocalizedMessage(
            zip,
            extensionName,
            manifest.default_locale
          );
          if (localizedName !== extensionName) {
            extensionName = localizedName;
          }
        }
        if (extensionDesc && !extensionDesc.includes(" ")) {
          const localizedDesc = await getLocalizedMessage(
            zip,
            extensionDesc,
            manifest.default_locale
          );
          if (localizedDesc !== extensionDesc) {
            extensionDesc = localizedDesc;
          }
        }
        await extractIconFromManifest(zip, manifest, setLogoFile, setIconPreview);
        setExtension((prev) => ({
          ...prev,
          name: extensionName,
          description: extensionDesc,
          uniqueId: extensionId
        }));
      } catch (err) {
        console.error("[Extension Import] ZIP文件导入失败:", err);
        showError(t("extension:messages.parseZipError"));
      }
    },
    [showWarning, showError, showSuccess, t]
  );
  const handleIconFiles = reactExports.useCallback((files) => {
    const file = files?.[0];
    if (!file) {
      return;
    }
    if (file.size > 1024 * 1024) {
      showError(t("extension:messages.iconTooLarge"));
      return;
    }
    setIconFileName(file.name);
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setIconPreview(e.target?.result);
    reader.readAsDataURL(file);
  }, []);
  const handleConfigClick = reactExports.useCallback((extension2) => {
    setCurrentExtension(extension2);
    setSelectedGroups(extension2.groups?.map((group) => group.id) || []);
    setIsConfigureModalOpen(true);
  }, []);
  const handleConfigure = reactExports.useCallback(async () => {
    if (!currentExtension) {
      return;
    }
    setConfigureLoading(true);
    try {
      await assignExtension(
        String(currentExtension.id),
        currentExtension.assignToAll,
        currentExtension.assignToAll ? [] : selectedGroups.map((g) => String(g))
      );
      showSuccess(t("extension:messages.assignSuccess"));
      await fetchExtensions();
      setIsConfigureModalOpen(false);
    } catch (error) {
      console.error("分配失败:", error);
      showError(t("extension:messages.assignFailed"));
    } finally {
      setConfigureLoading(false);
      setSelectedGroups([]);
    }
  }, [currentExtension, selectedGroups, fetchExtensions]);
  const handleSettingsSave = reactExports.useCallback(async () => {
    if (!currentExtension) {
      return;
    }
    try {
      const values = await form.validateFields();
      setConfirmLoading(true);
      await settingExtension(currentExtension.id, values.fixedType, values.enableType);
      showSuccess(t("extension:messages.settingsSaved"));
      await fetchExtensions();
      setIsSettingsModalOpen(false);
      setCurrentExtension(null);
    } catch (error) {
      console.error("设置保存失败:", error);
      showError(t("extension:messages.settingsSaveFailed"));
    } finally {
      setConfirmLoading(false);
    }
  }, [currentExtension, form, fetchExtensions]);
  const handleDelete = reactExports.useCallback(async () => {
    if (!currentExtension) {
      return;
    }
    setConfirmLoading(true);
    try {
      await deleteExtension(currentExtension.id);
      await window.api.extensionDel(currentExtension);
      showSuccess(t("extension:messages.deleteSuccess"));
      await fetchExtensions();
      setIsDelOpen(false);
      setCurrentExtension(null);
    } catch (error) {
      console.error("删除失败:", error);
      showError(t("extension:messages.deleteFailed"));
    } finally {
      setConfirmLoading(false);
    }
  }, [currentExtension, fetchExtensions]);
  const resetFormData = reactExports.useCallback(() => {
    setExtension({
      storeUrl: "",
      uniqueId: "",
      name: "",
      description: ""
    });
    setIsAddModalOpen(false);
    setFileName("");
    setIconFileName("");
    setZipFile(null);
    setLogoFile(null);
    setIconPreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (folderInputRef.current) {
      folderInputRef.current.value = "";
    }
    if (iconInputRef.current) {
      iconInputRef.current.value = "";
    }
  }, []);
  const handleChromeExtensionAdd = reactExports.useCallback(async () => {
    if (!extension.storeUrl || !extension.uniqueId) {
      showError(t("extension:messages.invalidExtensionUrl"));
      return;
    }
    setAddLoading(true);
    const resGoogle = await window.api.getExtensionGoogle(extension.uniqueId);
    try {
      if (!resGoogle.fileUrl) {
        showError(t("extension:messages.invalidGoogleExtension"));
        return;
      }
      const res = await addExtension({
        storeUrl: extension.storeUrl,
        uniqueId: extension.uniqueId,
        name: resGoogle.name || "",
        description: resGoogle.description,
        icon: resGoogle.icon,
        fileUrl: resGoogle.fileUrl,
        source: "chrome_store",
        version: resGoogle.version
      });
      showSuccess(t("extension:messages.addSuccess"));
      setAddLoading(false);
      resetFormData();
      await fetchExtensions();
      setTableData((prev) => prev.map((p) => p.id === res.data.id ? { ...p, status: 0 } : p));
      await window.api.extensionInstall(res.data);
    } catch (error) {
      console.error("添加失败:", error);
      showError(t("extension:messages.addFailed"));
    } finally {
      resetFormData();
      setAddLoading(false);
    }
  }, [extension, fetchExtensions, resetFormData]);
  const handleUploadExtensionAdd = reactExports.useCallback(async () => {
    if (!zipFile || !extension.name) {
      showError(t("extension:messages.uploadPackageRequired"));
      return;
    }
    if (!extension.uniqueId) {
      showError(t("extension:messages.extensionIdGenerateFailed"));
      return;
    }
    setAddLoading(true);
    try {
      const isPrivateDeploy = await isPrivateDeployment();
      if (isPrivateDeploy) {
        console.log("📤 使用私有化上传方式");
        const formData = new FormData();
        formData.append("extensionZip", zipFile);
        if (logoFile) {
          formData.append("logo", logoFile);
        }
        formData.append("name", extension.name);
        formData.append("description", extension.description || "");
        formData.append("uniqueId", extension.uniqueId);
        formData.append("version", extension.version || "1.0.0");
        const result = await addExtensionFromUpload(formData);
        console.log("📦 私有化上传结果:", result);
        if (result.success || result.data?.success) {
          showSuccess(t("extension:messages.addSuccess"));
          await fetchExtensions();
          const extensionData = result.data?.data || result.data;
          if (extensionData) {
            console.log("📦 准备安装插件，数据:", {
              name: extensionData.name,
              fileUrl: extensionData.fileUrl,
              uniqueId: extensionData.uniqueId
            });
            await window.api.extensionInstall(extensionData);
            await fetchExtensions();
          }
        } else {
          throw new Error(result.message || result.data?.message || "Upload failed");
        }
      } else {
        console.log("📤 使用云端预签名 URL 上传方式");
        let logoFileKey = "";
        let logoAccessUrl = "";
        let extensionFileKey = "";
        let extensionAccessUrl = "";
        const uploadFile = async (file, uploadUrl, headers, method) => {
          const hasMainProcessUpload = typeof window.api?.uploadToPresignedUrl === "function";
          if (hasMainProcessUpload) {
            try {
              const result = await window.api.uploadToPresignedUrl(uploadUrl, file, headers, method);
              if (!result.success) {
                throw new Error(result.error || "Upload failed");
              }
              console.log("✅ 使用主进程上传成功");
              return;
            } catch (error) {
              console.warn("⚠️ 主进程上传失败，降级到渲染进程上传:", error);
            }
          }
          console.log("📤 使用渲染进程上传");
          const response = await fetch(uploadUrl, {
            method,
            headers,
            body: file
          });
          if (!response.ok) {
            throw new Error(`Upload failed with status ${response.status}`);
          }
          console.log("✅ 渲染进程上传成功");
        };
        if (logoFile) {
          const logoPresignedRes = await getPresignedUploadUrl({
            fileName: logoFile.name,
            fileSize: logoFile.size,
            contentType: logoFile.type,
            fileType: "logo"
          });
          if (!logoPresignedRes.data) {
            throw new Error("Failed to get logo presigned URL");
          }
          await uploadFile(
            logoFile,
            logoPresignedRes.data.uploadUrl,
            logoPresignedRes.data.headers,
            logoPresignedRes.data.method
          );
          logoFileKey = logoPresignedRes.data.fileKey;
          logoAccessUrl = logoPresignedRes.data.accessUrl;
        }
        const extensionPresignedRes = await getPresignedUploadUrl({
          fileName: zipFile.name,
          fileSize: zipFile.size,
          contentType: zipFile.type,
          fileType: "extension"
        });
        if (!extensionPresignedRes.data) {
          throw new Error("Failed to get extension presigned URL");
        }
        await uploadFile(
          zipFile,
          extensionPresignedRes.data.uploadUrl,
          extensionPresignedRes.data.headers,
          extensionPresignedRes.data.method
        );
        extensionFileKey = extensionPresignedRes.data.fileKey;
        extensionAccessUrl = extensionPresignedRes.data.accessUrl;
        const confirmRes = await confirmUpload({
          name: extension.name,
          description: extension.description,
          uniqueId: extension.uniqueId,
          version: extension.version || "1.0.0",
          extensionFileKey,
          extensionAccessUrl,
          ...logoFileKey && { logoFileKey },
          ...logoAccessUrl && { logoAccessUrl }
        });
        showSuccess(t("extension:messages.addSuccess"));
        await fetchExtensions();
        if (confirmRes.data) {
          await window.api.extensionInstall(confirmRes.data);
          await fetchExtensions();
        }
      }
    } catch (error) {
      console.error("Upload error:", error);
      showError(t("extension:messages.addFailed"));
    } finally {
      resetFormData();
      setAddLoading(false);
    }
  }, [zipFile, logoFile, extension, fetchExtensions, resetFormData, showError, showSuccess, t]);
  const handleCheckUpdate = reactExports.useCallback(
    async (item) => {
      if (item.source !== "chrome_store") {
        showWarning(t("extension:messages.updateCheckOnly"));
        return;
      }
      if (!item.uniqueId) {
        showWarning(t("extension:messages.updateCheckNoId"));
        return;
      }
      setIsUpdateModalOpen(true);
      setCheckingUpdate(true);
      setUpdateVersionInfo(null);
      try {
        const resGoogle = await window.api.getExtensionGoogle(item.uniqueId);
        if (!resGoogle?.version) {
          showWarning(t("extension:messages.updateCheckNoVersion"));
          setCheckingUpdate(false);
          setIsUpdateModalOpen(false);
          return;
        }
        const currentVersion = item.version || "0.0.0";
        const latestVersion = resGoogle.version || "0.0.0";
        const hasUpdate = compareVersion(latestVersion, currentVersion) > 0;
        setUpdateVersionInfo({
          currentVersion,
          latestVersion,
          hasUpdate,
          fileUrl: resGoogle.fileUrl
        });
      } catch (error) {
        console.error("检查更新失败:", error);
        showError(t("extension:messages.updateCheckFailed"));
        setIsUpdateModalOpen(false);
      } finally {
        setCheckingUpdate(false);
      }
    },
    [showWarning, showError]
  );
  const compareVersion = (v1, v2) => {
    const parts1 = v1.split(".").map(Number);
    const parts2 = v2.split(".").map(Number);
    const maxLen = Math.max(parts1.length, parts2.length);
    for (let i = 0; i < maxLen; i++) {
      const num1 = parts1[i] || 0;
      const num2 = parts2[i] || 0;
      if (num1 > num2) return 1;
      if (num1 < num2) return -1;
    }
    return 0;
  };
  const handleConfirmUpdate = reactExports.useCallback(async () => {
    if (!currentExtension || !updateVersionInfo?.fileUrl) {
      showError(t("extension:messages.updateIncomplete"));
      return;
    }
    setUpdateLoading(true);
    try {
      const updateData = {
        name: currentExtension.name,
        description: currentExtension.description,
        icon: currentExtension.icon,
        storeUrl: currentExtension.storeUrl,
        source: currentExtension.source || "chrome_store",
        uniqueId: currentExtension.uniqueId,
        fileUrl: updateVersionInfo.fileUrl,
        version: updateVersionInfo.latestVersion
      };
      await updateExtension(currentExtension.id, updateData);
      window.api.extensionInstall({
        id: currentExtension.id,
        name: currentExtension.name,
        fileUrl: updateVersionInfo.fileUrl,
        uniqueId: currentExtension.uniqueId,
        forceUpdate: true
        // 强制更新，删除旧版本重新下载
      }).catch((error) => {
        console.error("后台安装失败:", error);
      });
      showSuccess(t("extension:messages.updateStarted"));
      setIsUpdateModalOpen(false);
      setUpdateVersionInfo(null);
      await fetchExtensions();
    } catch (error) {
      console.error("更新失败:", error);
      handleExtensionError("load", t("extension:messages.updateFailed"));
    } finally {
      setUpdateLoading(false);
    }
  }, [
    currentExtension,
    updateVersionInfo,
    showError,
    showSuccess,
    handleExtensionError,
    fetchExtensions
  ]);
  const handleMenuClick = reactExports.useCallback(
    (key, item) => {
      setCurrentExtension(item);
      switch (key) {
        case "config":
          handleConfigClick(item);
          break;
        case "delete":
          setIsDelOpen(true);
          break;
        case "settings":
          setIsSettingsModalOpen(true);
          break;
        case "update":
          handleCheckUpdate(item);
          break;
      }
    },
    [handleConfigClick, handleCheckUpdate]
  );
  const getMenu = reactExports.useCallback(
    (item) => {
      const menuItems = [
        {
          label: t("extension:menu.configScope"),
          key: "config"
        },
        {
          label: t("extension:menu.settings"),
          key: "settings"
        },
        // 只有 chrome_store 来源的扩展才显示更新选项
        ...item.source === "chrome_store" ? [
          {
            label: t("extension:menu.update"),
            key: "update"
          }
        ] : [],
        {
          label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--Danger-6, #FF3D71)" }, children: t("extension:menu.delete") }),
          key: "delete"
        }
      ];
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Menu,
        {
          className: "custom-dropdown-menu",
          onClick: ({ key }) => handleMenuClick(key, item),
          items: menuItems
        }
      );
    },
    [handleMenuClick, t]
  );
  const renderBrowserLabel = reactExports.useCallback(
    (name) => {
      const pathIcon = sourceType === "chrome" ? chromeIcon : chromeUnAcitveIcon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: BROWSER_LABEL_STYLES.container, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: pathIcon, style: BROWSER_LABEL_STYLES.icon, alt: "" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: BROWSER_LABEL_STYLES.text, children: name })
      ] });
    },
    [sourceType]
  );
  const handleFileDelete = reactExports.useCallback(() => {
    setFileName("");
    setZipFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (folderInputRef.current) {
      folderInputRef.current.value = "";
    }
  }, []);
  const handleIconDelete = reactExports.useCallback(() => {
    setIconFileName("");
    setIconPreview("");
    setLogoFile(null);
    if (iconInputRef.current) {
      iconInputRef.current.value = "";
    }
  }, []);
  const renderStatus = reactExports.useCallback(
    (item) => {
      if (item.status === 0) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "./icon/loading.svg", alt: "", className: "spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "blue" }, children: t("extension:status.downloading") })
        ] });
      }
      if (item.status === 1) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          item.progress ?? 0,
          "%"
        ] });
      }
      if (item.status === 2) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "green" }, children: t("extension:status.installed") });
      }
      if (item.status === 3) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "red" }, children: t("extension:status.downloadFailed") });
      }
      if (item.installed) {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "green" }, children: t("extension:status.installed") });
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "red" }, children: t("extension:status.notInstalled") });
    },
    [t]
  );
  const renderExtensionCard = reactExports.useCallback(
    (item, key, measureRef) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: measureRef,
        style: {
          ...EXTENSION_LIST_STYLES.cardContainer,
          width: `${EXTENSION_CARD_WIDTH_PX}px`,
          flex: `0 0 ${EXTENSION_CARD_WIDTH_PX}px`
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EXTENSION_LIST_STYLES.cardHeader, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.extensionCard, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                ...EXTENSION_LIST_STYLES.iconContainer,
                gap: SIZES.gap10
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.iconPlaceholder })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.cardFooterArea, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.cardContentRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.iconInfoContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.icon || rectangleIcon,
                    style: CARD_DETAIL_STYLES.extensionIcon,
                    alt: t("extension:addExtension"),
                    onError: (e) => {
                      const target = e.currentTarget;
                      target.onerror = null;
                      target.src = rectangleIcon;
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.infoContainer, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.nameRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { title: item.name, style: CARD_DETAIL_STYLES.extensionNameText, children: item.name }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.detailRow, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.detailLabel, children: t("extension:columns.provider") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: CARD_DETAIL_STYLES.detailValueLink,
                        onClick: () => {
                          window.api.openExternal("https://chromewebstore.google.com");
                        },
                        children: item.source === "local" ? t("extension:provider.package") : t("extension:provider.chromeStore")
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.detailRow, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.detailLabel, children: t("extension:columns.installScope") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.detailValue, children: item.assignToAll ? t("extension:columns.allEnvironments") : (item.groups ?? []).length > 0 ? (item.groups ?? []).map((g) => g.name).join(" - ") : "-" })
                  ] })
                ] })
              ] }),
              access.canAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.actionButtonContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { overlay: getMenu(item), trigger: ["click"], placement: "bottomLeft", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: vectorEditIcon,
                  alt: t("extension:form.edit"),
                  style: { cursor: "pointer", width: 16, height: 16 },
                  onClick: (e) => e.preventDefault()
                }
              ) }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { title: item.description, style: CARD_DETAIL_STYLES.descriptionText, children: item.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CARD_DETAIL_STYLES.statusSwitchContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CARD_DETAIL_STYLES.statusSwitchContent, children: [
            renderStatus(item),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: item.isActive,
                onChange: (checked) => handleSwitchChange(checked, item)
              }
            )
          ] }) })
        ] }) })
      },
      key
    ),
    [access.canAdmin, getMenu, handleSwitchChange, renderStatus, t]
  );
  const columnCount = reactExports.useMemo(() => {
    if (listViewportWidth <= 0) {
      return 1;
    }
    return Math.max(
      1,
      Math.floor(
        (listViewportWidth + EXTENSION_GRID_GAP_PX) / (EXTENSION_CARD_WIDTH_PX + EXTENSION_GRID_GAP_PX)
      )
    );
  }, [listViewportWidth]);
  const rows = reactExports.useMemo(() => {
    const groupedRows = [];
    for (let i = 0; i < tableData.length; i += columnCount) {
      groupedRows.push(tableData.slice(i, i + columnCount));
    }
    return groupedRows;
  }, [columnCount, tableData]);
  const useVirtualizedRows = rows.length > 6;
  const viewportHeight = Math.max(windowHeight - 390, 0);
  const startRowIndex = useVirtualizedRows ? Math.max(0, Math.floor(scrollTop / measuredRowHeight) - EXTENSION_ROW_OVERSCAN) : 0;
  const endRowIndex = useVirtualizedRows ? Math.min(
    rows.length,
    Math.ceil((scrollTop + viewportHeight) / measuredRowHeight) + EXTENSION_ROW_OVERSCAN
  ) : rows.length;
  const visibleRows = rows.slice(startRowIndex, endRowIndex);
  const topSpacerHeight = useVirtualizedRows ? startRowIndex * measuredRowHeight : 0;
  const bottomSpacerHeight = useVirtualizedRows ? Math.max(0, (rows.length - endRowIndex) * measuredRowHeight) : 0;
  const measureCardRef = reactExports.useCallback((node) => {
    if (!node) {
      return;
    }
    const nextHeight = node.getBoundingClientRect().height + EXTENSION_GRID_GAP_PX;
    if (Number.isFinite(nextHeight) && nextHeight > 0) {
      setMeasuredRowHeight((prev) => Math.abs(prev - nextHeight) > 1 ? nextHeight : prev);
    }
  }, []);
  reactExports.useEffect(() => {
    const viewport = listViewportRef.current;
    if (!viewport) {
      return;
    }
    const updateWidth = () => {
      setListViewportWidth(viewport.clientWidth);
    };
    updateWidth();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateWidth);
      return () => window.removeEventListener("resize", updateWidth);
    }
    const observer = new ResizeObserver(() => updateWidth());
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [activeGroup, tableData.length]);
  reactExports.useEffect(() => {
    setScrollTop(0);
    listViewportRef.current?.scrollTo({ top: 0 });
  }, [activeGroup, searchKeyword, tableData.length]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageContainer,
    {
      header: { style: { height: 60 } },
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.pageTitle, children: t("extension:title") }),
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: SIZES.gap6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon, alt: t("common:actions.search") }),
            placeholder: t("common:actions.search"),
            allowClear: true,
            style: INPUT_STYLES.search,
            value: searchKeyword,
            onChange: (e) => setSearchKeyword(e.target.value),
            onPressEnter: fetchExtensions
          }
        ),
        access.canAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "OperatePurpleButton",
            onClick: () => setIsAddModalOpen(true),
            style: { ...BUTTON_STYLES.primary, height: SIZES.buttonHeight },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowIcon, {}),
              t("extension:addExtension")
            ]
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tabs,
          {
            activeKey: activeGroup,
            onChange: (key) => {
              setActiveGroup(key);
              if (key === "default") {
                fetchExtensions();
              }
            },
            items: [
              {
                key: "default",
                label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: activeGroup === "default" ? TAB_STYLES.active : TAB_STYLES.inactive, children: t("extension:browserExtension") })
              },
              ...access.canAdmin ? [
                {
                  key: "recommend",
                  label: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: activeGroup === "recommend" ? TAB_STYLES.active : TAB_STYLES.inactive,
                      children: t("extension:extensionRecommend")
                    }
                  )
                }
              ] : []
            ]
          }
        ),
        activeGroup === "recommend" && access.canAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsx(ExtensionRecommend, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "relative",
              height: windowHeight - 390,
              display: "flex",
              flexDirection: "column"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                ref: listViewportRef,
                style: { flex: 1, overflowY: "auto" },
                className: "custom-scrollbar",
                onScroll: (event) => {
                  if (useVirtualizedRows) {
                    setScrollTop(event.currentTarget.scrollTop);
                  }
                },
                children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" })
                  }
                ) : tableData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      ...EMPTY_STATE_STYLES.container,
                      height: "100%",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          ...EMPTY_STATE_STYLES.content,
                          width: 463 / 1920 * windowWidth
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: noExtensionIcon,
                              alt: "",
                              style: {
                                width: 239 / 1920 * windowWidth,
                                height: 228 / 1080 * windowHeight
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EMPTY_STATE_STYLES.textArea, children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                style: {
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  gap: SIZES.gap8
                                },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EMPTY_STATE_STYLES.title, children: t("extension:empty.title") }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EMPTY_STATE_STYLES.description, children: t("extension:empty.description") })
                                ]
                              }
                            ),
                            access.canAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Button,
                              {
                                icon: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AddCircle, alt: t("extension:addExtension") }),
                                onClick: () => setIsAddModalOpen(true),
                                style: EMPTY_STATE_STYLES.addButton,
                                children: t("extension:addExtension")
                              }
                            )
                          ] })
                        ]
                      }
                    )
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { width: "100%" }, children: [
                  topSpacerHeight > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: topSpacerHeight } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: `${EXTENSION_GRID_GAP_PX}px`
                      },
                      children: visibleRows.map((row, rowOffset) => {
                        const rowIndex = startRowIndex + rowOffset;
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              display: "flex",
                              gap: `${EXTENSION_GRID_GAP_PX}px`,
                              alignItems: "flex-start",
                              width: "100%"
                            },
                            children: row.map(
                              (item, itemIndex) => renderExtensionCard(
                                item,
                                `${item.id}-${rowIndex}-${itemIndex}`,
                                rowOffset === 0 && itemIndex === 0 ? measureCardRef : void 0
                              )
                            )
                          },
                          `extension-row-${rowIndex}`
                        );
                      })
                    }
                  ),
                  bottomSpacerHeight > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: bottomSpacerHeight } })
                ] })
              }
            )
          }
        ),
        isDelOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteConfirmModal,
          {
            open: isDelOpen,
            confirmLoading,
            onCancel: () => {
              setIsDelOpen(false);
              setCurrentExtension(null);
            },
            onConfirm: handleDelete
          }
        ),
        isUpdateModalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          UpdateExtensionModal,
          {
            open: isUpdateModalOpen,
            currentExtension,
            updateVersionInfo,
            checkingUpdate,
            updateLoading,
            onCancel: () => {
              setIsUpdateModalOpen(false);
              setUpdateVersionInfo(null);
            },
            onConfirm: handleConfirmUpdate
          }
        ),
        isAddModalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddExtensionModal,
          {
            open: isAddModalOpen,
            sourceType,
            extension,
            fileName,
            iconPreview,
            hovered,
            iconHovered,
            iconDragOver: false,
            addLoading,
            fileInputRef,
            folderInputRef,
            iconInputRef,
            onCancel: resetFormData,
            handleChromeExtensionAdd,
            handleUploadExtensionAdd,
            setSourceType,
            handleUrlChange,
            handleFileChange,
            handleFolderChange,
            handleIconFiles,
            handleFileDelete,
            handleIconDelete,
            setExtension,
            setHovered,
            setIconHovered,
            setIconDragOver,
            renderBrowserLabel,
            showSuccess
          }
        ),
        isConfigureModalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfigureScopeModal,
          {
            open: isConfigureModalOpen,
            currentExtension,
            groups,
            selectedGroups,
            configureLoading,
            onCancel: () => setIsConfigureModalOpen(false),
            onConfirm: handleConfigure,
            onExtensionChange: setCurrentExtension,
            onSelectedGroupsChange: setSelectedGroups
          }
        ),
        isSettingsModalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SettingsModal,
          {
            open: isSettingsModalOpen,
            currentExtension,
            confirmLoading,
            form,
            onCancel: () => {
              setIsSettingsModalOpen(false);
              setCurrentExtension(null);
            },
            onConfirm: handleSettingsSave
          }
        )
      ]
    }
  );
};
export {
  ExtensionPage as default
};
