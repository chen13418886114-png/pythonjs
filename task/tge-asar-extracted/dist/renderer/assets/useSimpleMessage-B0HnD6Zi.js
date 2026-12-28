import { a1 as MessageManager } from "./index-DIDChr1b.js";
import { r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
var ErrorCode = /* @__PURE__ */ ((ErrorCode2) => {
  ErrorCode2["NETWORK_ERROR"] = "NETWORK_ERROR";
  ErrorCode2["CONNECTION_TIMEOUT"] = "CONNECTION_TIMEOUT";
  ErrorCode2["TIMEOUT_ERROR"] = "TIMEOUT_ERROR";
  ErrorCode2["CONNECTION_ERROR"] = "CONNECTION_ERROR";
  ErrorCode2["CONNECTION_REFUSED"] = "CONNECTION_REFUSED";
  ErrorCode2["SERVER_ERROR"] = "SERVER_ERROR";
  ErrorCode2["AUTH_FAILED"] = "AUTH_FAILED";
  ErrorCode2["AUTHORIZATION_ERROR"] = "AUTHORIZATION_ERROR";
  ErrorCode2["PERMISSION_DENIED"] = "PERMISSION_DENIED";
  ErrorCode2["TOKEN_EXPIRED"] = "TOKEN_EXPIRED";
  ErrorCode2["VALIDATION_ERROR"] = "VALIDATION_ERROR";
  ErrorCode2["OPERATION_FAILED"] = "OPERATION_FAILED";
  ErrorCode2["RESOURCE_NOT_FOUND"] = "RESOURCE_NOT_FOUND";
  ErrorCode2["QUOTA_EXCEEDED"] = "QUOTA_EXCEEDED";
  ErrorCode2["ENV_CREATE_FAILED"] = "ENV_CREATE_FAILED";
  ErrorCode2["ENV_DELETE_FAILED"] = "ENV_DELETE_FAILED";
  ErrorCode2["ENV_UPDATE_FAILED"] = "ENV_UPDATE_FAILED";
  ErrorCode2["ENV_START_FAILED"] = "ENV_START_FAILED";
  ErrorCode2["PROXY_CONNECTION_FAILED"] = "PROXY_CONNECTION_FAILED";
  ErrorCode2["PROXY_AUTH_FAILED"] = "PROXY_AUTH_FAILED";
  ErrorCode2["PROXY_CONFIG_INVALID"] = "PROXY_CONFIG_INVALID";
  ErrorCode2["EXTENSION_INSTALL_FAILED"] = "EXTENSION_INSTALL_FAILED";
  ErrorCode2["EXTENSION_LOAD_FAILED"] = "EXTENSION_LOAD_FAILED";
  ErrorCode2["UNKNOWN_ERROR"] = "UNKNOWN_ERROR";
  return ErrorCode2;
})(ErrorCode || {});
const ERROR_MESSAGES = {
  [
    "NETWORK_ERROR"
    /* NETWORK_ERROR */
  ]: "网络连接异常，请检查网络设置",
  [
    "CONNECTION_TIMEOUT"
    /* CONNECTION_TIMEOUT */
  ]: "连接超时，请稍后重试",
  [
    "TIMEOUT_ERROR"
    /* TIMEOUT_ERROR */
  ]: "请求超时，请稍后重试",
  [
    "CONNECTION_ERROR"
    /* CONNECTION_ERROR */
  ]: "连接失败，请检查网络设置",
  [
    "CONNECTION_REFUSED"
    /* CONNECTION_REFUSED */
  ]: "连接被拒绝，请检查服务器状态",
  [
    "SERVER_ERROR"
    /* SERVER_ERROR */
  ]: "服务器异常，请稍后重试",
  [
    "AUTH_FAILED"
    /* AUTH_FAILED */
  ]: "身份验证失败，请重新登录",
  [
    "AUTHORIZATION_ERROR"
    /* AUTHORIZATION_ERROR */
  ]: "权限验证失败，请重新登录",
  [
    "PERMISSION_DENIED"
    /* PERMISSION_DENIED */
  ]: "权限不足，无法执行此操作",
  [
    "TOKEN_EXPIRED"
    /* TOKEN_EXPIRED */
  ]: "登录已过期，请重新登录",
  [
    "VALIDATION_ERROR"
    /* VALIDATION_ERROR */
  ]: "请求参数错误，请检查输入",
  [
    "OPERATION_FAILED"
    /* OPERATION_FAILED */
  ]: "操作失败，请重试",
  [
    "RESOURCE_NOT_FOUND"
    /* RESOURCE_NOT_FOUND */
  ]: "请求的资源不存在",
  [
    "QUOTA_EXCEEDED"
    /* QUOTA_EXCEEDED */
  ]: "超过使用限额，请升级套餐",
  [
    "ENV_CREATE_FAILED"
    /* ENV_CREATE_FAILED */
  ]: "环境创建失败",
  [
    "ENV_DELETE_FAILED"
    /* ENV_DELETE_FAILED */
  ]: "环境删除失败",
  [
    "ENV_UPDATE_FAILED"
    /* ENV_UPDATE_FAILED */
  ]: "环境更新失败",
  [
    "ENV_START_FAILED"
    /* ENV_START_FAILED */
  ]: "环境启动失败",
  [
    "PROXY_CONNECTION_FAILED"
    /* PROXY_CONNECTION_FAILED */
  ]: "代理连接失败，请检查代理设置",
  [
    "PROXY_AUTH_FAILED"
    /* PROXY_AUTH_FAILED */
  ]: "代理认证失败，请检查用户名密码",
  [
    "PROXY_CONFIG_INVALID"
    /* PROXY_CONFIG_INVALID */
  ]: "代理配置无效",
  [
    "EXTENSION_INSTALL_FAILED"
    /* EXTENSION_INSTALL_FAILED */
  ]: "扩展安装失败",
  [
    "EXTENSION_LOAD_FAILED"
    /* EXTENSION_LOAD_FAILED */
  ]: "扩展加载失败",
  [
    "UNKNOWN_ERROR"
    /* UNKNOWN_ERROR */
  ]: "发生未知错误，请联系技术支持"
};
const SUCCESS_MESSAGES = {
  ENV_CREATED: "环境创建成功",
  ENV_DELETED: "环境删除成功",
  ENV_UPDATED: "环境更新成功",
  ENV_STARTED: "环境启动成功",
  PROXY_ADDED: "代理添加成功",
  PROXY_UPDATED: "代理更新成功",
  PROXY_DELETED: "代理删除成功",
  GROUP_DELETED: "分组删除成功",
  BOOKMARK_DELETED: "书签删除成功",
  EXTENSION_INSTALLED: "扩展安装成功",
  EXTENSION_ENABLED: "扩展启用成功",
  EXTENSION_DISABLED: "扩展禁用成功",
  SETTINGS_SAVED: "设置保存成功",
  EXPORT_SUCCESS: "导出成功",
  IMPORT_SUCCESS: "导入成功"
};
const getErrorMessage = (code, customMessage) => {
  return customMessage || ERROR_MESSAGES[code] || ERROR_MESSAGES[
    "UNKNOWN_ERROR"
    /* UNKNOWN_ERROR */
  ];
};
class BusinessErrorHandler {
  static getMessageManager() {
    return MessageManager.getInstance();
  }
  static showError(code, customMessage) {
    const messageManager = this.getMessageManager();
    const message = getErrorMessage(code, customMessage);
    messageManager.show({
      type: "message",
      level: "error",
      content: message,
      key: code
    });
  }
  static showSuccess(message, key) {
    this.getMessageManager().show({
      type: "message",
      level: "success",
      content: message,
      key: key || `success-${Date.now()}`
    });
  }
  static showWarning(code, customMessage) {
    const message = getErrorMessage(code, customMessage);
    this.getMessageManager().show({
      type: "message",
      level: "warning",
      content: message,
      key: code
    });
  }
  static showInfo(message, key) {
    this.getMessageManager().show({
      type: "message",
      level: "info",
      content: message,
      key: key || `info-${Date.now()}`
    });
  }
  static showNotification(code, customMessage, level = "error") {
    const message = getErrorMessage(code, customMessage);
    this.getMessageManager().show({
      type: "notification",
      level,
      content: message,
      key: code
    });
  }
  static showModal(code, customMessage, level = "warning") {
    const message = getErrorMessage(code, customMessage);
    this.getMessageManager().show({
      type: "modal",
      level,
      content: message,
      key: code
    });
  }
  static showPredefinedSuccess(key) {
    const message = SUCCESS_MESSAGES[key];
    this.showSuccess(message, key);
  }
  static clearMessage(key) {
    this.getMessageManager().clear(key);
  }
  static clearAllMessages() {
    this.getMessageManager().clear();
  }
}
const useSimpleMessage = () => {
  const showError = reactExports.useCallback((message) => {
    BusinessErrorHandler.showError(ErrorCode.OPERATION_FAILED, message);
  }, []);
  const showSuccess = reactExports.useCallback((message) => {
    BusinessErrorHandler.showSuccess(message);
  }, []);
  const showWarning = reactExports.useCallback((message) => {
    BusinessErrorHandler.showWarning(ErrorCode.VALIDATION_ERROR, message);
  }, []);
  const showInfo = reactExports.useCallback((message) => {
    BusinessErrorHandler.showInfo(message);
  }, []);
  const showPredefinedSuccess = reactExports.useCallback((key) => {
    BusinessErrorHandler.showPredefinedSuccess(key);
  }, []);
  return {
    showError,
    showSuccess,
    showWarning,
    showInfo,
    showPredefinedSuccess
  };
};
export {
  BusinessErrorHandler as B,
  ErrorCode as E,
  useSimpleMessage as u
};
