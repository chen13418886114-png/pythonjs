import { B as BusinessErrorHandler, E as ErrorCode } from "./useSimpleMessage-B0HnD6Zi.js";
import { r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
const useUnifiedErrorHandler = () => {
  const handleError = reactExports.useCallback((error, fallbackMessage) => {
    if (error?.response?.status === 403 || error?.status === 403) {
      console.log("🚫 403错误交给NetworkErrorTracker统一处理，跳过业务错误处理");
      return;
    }
    if (error?.code === "NETWORK_ERROR" || error?.message?.includes("Network Error")) {
      BusinessErrorHandler.showError(ErrorCode.NETWORK_ERROR);
      return;
    }
    if (error?.code === "TIMEOUT" || error?.message?.includes("timeout")) {
      BusinessErrorHandler.showError(ErrorCode.CONNECTION_TIMEOUT);
      return;
    }
    if (error?.response) {
      const status = error.response.status;
      const serverMessage = error.response.data?.message;
      switch (status) {
        case 400:
          BusinessErrorHandler.showError(ErrorCode.VALIDATION_ERROR, serverMessage);
          break;
        case 401:
          BusinessErrorHandler.showError(ErrorCode.AUTH_FAILED, serverMessage);
          break;
        case 404:
          BusinessErrorHandler.showError(ErrorCode.RESOURCE_NOT_FOUND, serverMessage);
          break;
        case 429:
          BusinessErrorHandler.showError(ErrorCode.QUOTA_EXCEEDED, serverMessage);
          break;
        case 500:
        case 502:
        case 503:
        case 504:
          BusinessErrorHandler.showError(ErrorCode.SERVER_ERROR, serverMessage);
          break;
        default:
          BusinessErrorHandler.showError(
            ErrorCode.OPERATION_FAILED,
            serverMessage || fallbackMessage || `请求失败 (${status})`
          );
      }
      return;
    }
    const errorMessage = error?.message || fallbackMessage || "操作失败";
    BusinessErrorHandler.showError(ErrorCode.OPERATION_FAILED, errorMessage);
  }, []);
  const handleSuccess = reactExports.useCallback((message) => {
    BusinessErrorHandler.showSuccess(message);
  }, []);
  const handleWarning = reactExports.useCallback((code, customMessage) => {
    BusinessErrorHandler.showWarning(code, customMessage);
  }, []);
  const handleInfo = reactExports.useCallback((message) => {
    BusinessErrorHandler.showInfo(message);
  }, []);
  const handleEnvError = reactExports.useCallback(
    (action, customMessage) => {
      const errorCodeMap = {
        create: ErrorCode.ENV_CREATE_FAILED,
        delete: ErrorCode.ENV_DELETE_FAILED,
        update: ErrorCode.ENV_UPDATE_FAILED,
        start: ErrorCode.ENV_START_FAILED
      };
      BusinessErrorHandler.showError(errorCodeMap[action], customMessage);
    },
    []
  );
  const handleProxyError = reactExports.useCallback(
    (type, customMessage) => {
      const errorCodeMap = {
        connection: ErrorCode.PROXY_CONNECTION_FAILED,
        auth: ErrorCode.PROXY_AUTH_FAILED,
        config: ErrorCode.PROXY_CONFIG_INVALID
      };
      BusinessErrorHandler.showError(errorCodeMap[type], customMessage);
    },
    []
  );
  const handleExtensionError = reactExports.useCallback((type, customMessage) => {
    const errorCodeMap = {
      install: ErrorCode.EXTENSION_INSTALL_FAILED,
      load: ErrorCode.EXTENSION_LOAD_FAILED
    };
    BusinessErrorHandler.showError(errorCodeMap[type], customMessage);
  }, []);
  return {
    handleError,
    handleSuccess,
    handleWarning,
    handleInfo,
    handleEnvError,
    handleProxyError,
    handleExtensionError
  };
};
export {
  useUnifiedErrorHandler as u
};
