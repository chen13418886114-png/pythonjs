import { j as jsxRuntimeExports, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { c6 as instance, M as Modal, b as useTranslation, B as Button, d as useNavigate, c7 as Link, g as currentUser, a as useInitialState, c8 as login, c9 as sendAnomalousLoginCode } from "./index-DIDChr1b.js";
import { A as AltArrowDown } from "./AltArrowDown-vW4SeGUX.js";
import { c as LinesSettings, d as ContractUs, C as CountryCN, b as CountryRU, a as CountryUS, L as Logo } from "./LinesSettings-BsJLtgBr.js";
import { u as useSimpleMessage, B as BusinessErrorHandler, E as ErrorCode } from "./useSimpleMessage-B0HnD6Zi.js";
import "./purify.es-CkA_R0qX.js";
import "./debounce-BPaOR2sX.js";
/* empty css                   */
import { u as useUnifiedErrorHandler } from "./useUnifiedErrorHandler-CyiCmBYl.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { F as Form } from "./index-DX5guFs9.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { L as LoginForm, a as Letter, A as Alert } from "./Letter-Ba3Vnyyz.js";
import { K as KeySvg } from "./Key-BbYxp2sC.js";
import { V as Vector, E as EyeClosed } from "./EyeClosed-BwFxeH-z.js";
import { G as Global } from "./Global-0g7mM1ox.js";
import { G as GoogleLogomark, W as WeChatLogomark, a as GitHubLogomark, F as FacebookLogomark } from "./GitHubLogomark-ArDGqhLO.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { W as WrappedProFormText } from "./index-DZF8Sx1x.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { D as Divider } from "./index-B915llSv.js";
import { b as Space } from "./index-WcdP_fil.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./useAntdMessage-BZr4QI7b.js";
import "./api-CntWKTuy.js";
import "./useForm-CHF_kg3K.js";
import "./row-D2UU9KGC.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./index-BIHa3Eo2.js";
import "./index-BvCFar_K.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./index-DEVh_icG.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./iconUtil-CqK1_UaM.js";
import "./index-DQe4xLgO.js";
import "./index-txMNv08l.js";
import "./index-jWjBL2Ac.js";
import "./index-BSZRsrCi.js";
import "./progress-D1Q7e0aZ.js";
import "./index-D8Y4joI4.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-D40Y-73q.js";
import "./index-CefheRKT.js";
let isProcessingFailure = false;
let lastFailureTimestamp = 0;
const FAILURE_COOLDOWN_MS = 5e3;
const handlePrivateServiceFailure = async (data) => {
  const currentTime = Date.now();
  if (isProcessingFailure || currentTime - lastFailureTimestamp < FAILURE_COOLDOWN_MS) {
    console.log("私有化服务失败事件正在处理中或在冷却期内，跳过重复处理");
    return;
  }
  isProcessingFailure = true;
  lastFailureTimestamp = currentTime;
  try {
    const isCloudSwitchFailed = data.switchSuccess === false;
    const modalContent = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: data.message }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--app-text-muted)" }, children: instance.t("common:messages.privateServiceFailureReason", { reason: data.reason }) }),
      isCloudSwitchFailed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { marginTop: "0.5rem", fontSize: "0.75rem", color: "#ff6b35" }, children: [
        "⚠️ ",
        instance.t("common:messages.checkNetworkAndContactSupport")
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--app-text-muted)" }, children: instance.t("common:messages.retryPrivateServiceLater") })
    ] });
    Modal.warning({
      title: instance.t("common:messages.privateServiceStartupFailed"),
      content: modalContent,
      okText: instance.t("common:actions.confirm"),
      centered: true,
      width: 420
    });
  } catch (error) {
    console.error("处理私有化服务失败时出错:", error);
    Modal.warning({
      title: instance.t("common:messages.privateServiceStartupFailed"),
      content: data.message,
      okText: instance.t("common:actions.confirm"),
      centered: true
    });
  } finally {
    isProcessingFailure = false;
  }
};
const logoContainer = "_logoContainer_bz5up_9";
const logoTitle = "_logoTitle_bz5up_20";
const loginHeader = "_loginHeader_bz5up_28";
const loginSubHeader = "_loginSubHeader_bz5up_36";
const loginSubButton = "_loginSubButton_bz5up_45";
const registerText = "_registerText_bz5up_60";
const registerLink = "_registerLink_bz5up_67";
const rememberForgotContainer = "_rememberForgotContainer_bz5up_75";
const forgotPassword = "_forgotPassword_bz5up_84";
const inputIcon = "_inputIcon_bz5up_92";
const inputTag = "_inputTag_bz5up_101";
const submitButtonIcon = "_submitButtonIcon_bz5up_159";
const divider = "_divider_bz5up_169";
const socialLoginCard = "_socialLoginCard_bz5up_190";
const styles = {
  logoContainer,
  logoTitle,
  loginHeader,
  loginSubHeader,
  loginSubButton,
  registerText,
  registerLink,
  rememberForgotContainer,
  forgotPassword,
  inputIcon,
  inputTag,
  submitButtonIcon,
  divider,
  socialLoginCard
};
const FONT_STYLES = {
  // 按钮文本
  buttonText: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    lineHeight: "1.5rem"
    // 24px
  },
  // 标签文本
  labelText: {
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const EMAIL_VERIFICATION_MODAL_STYLES = {
  // Modal 头部
  header: {
    padding: "1rem 1.25rem",
    // 16px 20px
    borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
    marginBottom: 0
  },
  // Modal 主体
  body: {
    padding: "1.5rem 2.5rem"
    // 24px 40px
  },
  // Modal 底部
  footer: {
    padding: "1.25rem",
    // 20px
    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
    marginTop: 0
  }
};
const EmailVerificationModal = ({
  open,
  loading,
  anomalyReason,
  twoFactorMethods,
  selectedTwoFactorMethod,
  pendingLoginData,
  emailCodeForm,
  onCancel,
  onResendEmailCode,
  onSubmit,
  onMethodChange
}) => {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-basic-light-10 leading-6", children: t("user:verification.title") }) }),
      open,
      onCancel,
      width: 600,
      destroyOnHidden: true,
      centered: false,
      style: { top: 80 },
      styles: {
        header: EMAIL_VERIFICATION_MODAL_STYLES.header,
        body: EMAIL_VERIFICATION_MODAL_STYLES.body,
        footer: EMAIL_VERIFICATION_MODAL_STYLES.footer
      },
      footer: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onCancel,
            className: "h-[38px] px-4 border-basic-light-4 text-basic-light-10 hover:border-basic-light-5 rounded-6 shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)]",
            style: FONT_STYLES.buttonText,
            children: t("user:common.cancel")
          },
          "cancel"
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: () => emailCodeForm.submit(),
            className: "h-[38px] px-4 bg-primary hover:bg-primary-hover border-primary rounded-6",
            loading,
            style: FONT_STYLES.buttonText,
            children: t("user:verification.verifyAndLogin")
          },
          "ok"
        )
      ],
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
        anomalyReason && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 p-4 bg-[#fffbe6] border border-[#ffe58f] rounded-8 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-[#d46b08] mb-1 font-semibold", children: t("user:verification.securityTip") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-[#ad6800] leading-5", children: [
            anomalyReason,
            "，",
            t("user:verification.securityReason"),
            "。"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-[#ad6800] mt-2 leading-[18px]", children: t("user:verification.googleEmailTip") })
        ] }),
        twoFactorMethods.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-sm text-basic-light-7", style: { fontFamily: "PingFang SC" }, children: t("user:verification.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
            twoFactorMethods.includes("totp") && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1 cursor-pointer text-sm text-basic-light-7", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "radio",
                  value: "totp",
                  checked: selectedTwoFactorMethod === "totp",
                  onChange: () => onMethodChange("totp")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("user:verification.methodTotp") || "Authenticator App (TOTP)" })
            ] }),
            twoFactorMethods.includes("email") && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1 cursor-pointer text-sm text-basic-light-7", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "radio",
                  value: "email",
                  checked: selectedTwoFactorMethod === "email",
                  onChange: () => onMethodChange("email")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("user:verification.methodEmail") || "Email Code" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Form, { form: emailCodeForm, layout: "vertical", onFinish: onSubmit, style: { width: "100%" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              name: "emailCode",
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-sm font-semibold text-basic-light-7",
                    style: FONT_STYLES.labelText,
                    children: selectedTwoFactorMethod === "totp" ? t("user:verification.totpCode") : t("user:verification.emailCode")
                  }
                ),
                selectedTwoFactorMethod === "email" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "link",
                    size: "small",
                    onClick: onResendEmailCode,
                    className: "p-0 h-auto text-xs text-primary",
                    loading,
                    children: t("user:verification.resend")
                  }
                )
              ] }),
              rules: [
                {
                  required: true,
                  message: selectedTwoFactorMethod === "totp" ? t("user:form.enter6DigitCode") : t("user:form.enterEmailCode")
                },
                {
                  pattern: /^\d{6}$/,
                  message: t("user:form.codeFormat")
                }
              ],
              validateTrigger: "onBlur",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t("user:form.enter6DigitCode"),
                  className: "h-12 text-base rounded-8",
                  maxLength: 6,
                  autoFocus: true,
                  spellCheck: false,
                  onPressEnter: () => {
                    const values = emailCodeForm.getFieldsValue();
                    if (values.emailCode && values.emailCode.length === 6) {
                      onSubmit(values);
                    }
                  }
                }
              )
            }
          ),
          selectedTwoFactorMethod === "email" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-basic-light-5 -mt-2 mb-4", children: [
            t("user:verification.codeSentTo"),
            " ",
            pendingLoginData?.email && `(${pendingLoginData.email.replace(/(.{2}).*(@.*)/, "$1***$2")})`,
            t("user:verification.pleaseCheck")
          ] })
        ] })
      ] })
    }
  );
};
const LOGIN_ACCOUNT_HISTORY_KEY = "loginAccountHistory";
const LoginMessage = ({ content }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { style: { marginBottom: 24 }, message: content, type: "error", showIcon: true });
const Login = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const {
    handleError
    // handleSuccess
  } = useUnifiedErrorHandler();
  const { showSuccess, showError } = useSimpleMessage();
  const { height: windowHeight } = useWindowSize();
  const [userLoginState, setUserLoginState] = reactExports.useState({});
  const [showEmailTag, setShowEmailTag] = reactExports.useState(false);
  const [showPasswordTag, setShowPasswordTag] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [isRemember, setIsRemember] = reactExports.useState(false);
  const [form] = Form.useForm();
  const [inviteCode, setInviteCode] = reactExports.useState("");
  const currentLang = i18n.language || "zh-CN";
  const [accountHistory, setAccountHistory] = reactExports.useState([]);
  const [accountDropdownOpen, setAccountDropdownOpen] = reactExports.useState(false);
  const [showEmailVerificationModal, setShowEmailVerificationModal] = reactExports.useState(false);
  const [anomalyReason, setAnomalyReason] = reactExports.useState("");
  const [pendingLoginData, setPendingLoginData] = reactExports.useState(null);
  const [emailCodeForm] = Form.useForm();
  const [twoFactorMethods, setTwoFactorMethods] = reactExports.useState([]);
  const [selectedTwoFactorMethod, setSelectedTwoFactorMethod] = reactExports.useState("email");
  const getAccountHistoryFromStorage = () => {
    try {
      const historyStr = localStorage.getItem(LOGIN_ACCOUNT_HISTORY_KEY);
      if (historyStr) {
        const saved = JSON.parse(historyStr);
        if (Array.isArray(saved)) {
          return saved.filter((item) => typeof item === "string");
        }
      }
    } catch (e) {
      console.error("读取历史记录失败:", e);
    }
    return [];
  };
  const saveAccountToHistory = (account) => {
    const currentList = getAccountHistoryFromStorage();
    const newList = [account, ...currentList.filter((item) => item !== account)].slice(0, 10);
    try {
      localStorage.setItem(LOGIN_ACCOUNT_HISTORY_KEY, JSON.stringify(newList));
    } catch (e) {
      console.error("保存登录账号历史失败:", e);
    }
    setAccountHistory(newList);
  };
  const handleSelectHistoryAccount = async (account) => {
    setAccountDropdownOpen(false);
    setTimeout(async () => {
      form.setFieldsValue({
        email: account
      });
      setShowEmailTag(true);
      try {
        if (window.api?.getPassword) {
          const password = await window.api.getPassword(account);
          if (password) {
            form.setFieldsValue({
              password
            });
            setIsRemember(true);
          }
        }
      } catch (e) {
        console.error("加载历史账号密码失败:", e);
      }
    }, 0);
  };
  const handleDeleteAccountFromHistory = (account) => {
    const currentList = getAccountHistoryFromStorage();
    const newList = currentList.filter((item) => item !== account);
    try {
      localStorage.setItem(LOGIN_ACCOUNT_HISTORY_KEY, JSON.stringify(newList));
    } catch (e) {
      console.error("删除登录账号历史失败:", e);
    }
    setAccountHistory(newList);
    if (newList.length === 0) {
      setAccountDropdownOpen(false);
    }
  };
  const handleLoginSuccess = async (token, loginData, refreshToken) => {
    await window.api.save("accessToken", token);
    if (refreshToken) {
      await window.api.save("refreshToken", refreshToken);
    }
    window.dispatchEvent(
      new CustomEvent("token-updated", {
        detail: { accessToken: token, refreshToken }
      })
    );
    const account = loginData.email || loginData.username;
    if (isRemember && account) {
      await window.api.savePassword({
        account,
        password: loginData.password
      });
      localStorage.setItem("lastEmail", account);
    }
    if (account) {
      saveAccountToHistory(account);
    }
    try {
      await window.api.invoke("log-referrer", token);
    } catch (err) {
      console.warn("来源追踪上报失败:", err);
    }
    showSuccess(t("user:login.loginSuccess"));
    setTimeout(async () => {
      try {
        const res = await currentUser({ refresh: "true" });
        useInitialState.getState().setCurrentUser(res.data);
        setTimeout(() => {
          navigate("/envs/list", { replace: true });
          window.location.reload();
        }, 100);
      } catch (err) {
        console.error("登录后获取用户信息失败:", err);
        setTimeout(() => {
          navigate("/envs/list", { replace: true });
          window.location.reload();
        }, 100);
      }
    }, 1e3);
  };
  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      const { data } = await window.api.get("deviceId");
      const deviceId = typeof data === "string" ? data : null;
      const rawAccount = (values.email || values.username || "").trim();
      const isEmailAccount = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawAccount);
      const baseParams = {
        autoLogin: values.autoLogin,
        type: values.type,
        password: values.password,
        deviceId: values.deviceId
      };
      const loginParams = {
        ...baseParams,
        ...isEmailAccount ? { email: rawAccount } : { username: rawAccount }
      };
      const msg = await login(loginParams, { deviceId });
      if (msg.success && msg.data?.accessToken) {
        await handleLoginSuccess(
          msg.data.accessToken,
          loginParams,
          msg.data.refreshToken
          // 传递 refreshToken
        );
        return;
      }
      if (msg.success && msg.data?.requiresTwoFactor) {
        const methods = msg.data.twoFactorMethods || ["email"];
        setTwoFactorMethods(methods);
        setSelectedTwoFactorMethod(methods.includes("totp") ? "totp" : "email");
        setAnomalyReason(msg.data.anomalyReason || "");
        setPendingLoginData(loginParams);
        setShowEmailVerificationModal(true);
        return;
      }
      setUserLoginState(msg);
    } catch (error) {
      console.error("Login error:", error);
      if (error && typeof error === "object" && "response" in error && error.response !== null && typeof error.response === "object" && "data" in error.response) {
        const responseData = error.response.data;
        if (responseData.errorCode === "ACCOUNT_LOCKED") {
          showError(responseData.message || t("user:login.accountLocked"));
        } else if (responseData.message) {
          showError(responseData.message);
        } else {
          handleError(error);
        }
      } else {
        handleError(error);
      }
    } finally {
      setLoading(false);
    }
  };
  const handleEmailVerificationSubmit = async (values) => {
    if (!pendingLoginData) {
      return;
    }
    const code = values.emailCode;
    if (!code) {
      if (selectedTwoFactorMethod === "totp") {
        showError(t("user:form.enter6DigitCode"));
      } else {
        showError(t("user:form.enterEmailCode"));
      }
      return;
    }
    try {
      setLoading(true);
      const { data } = await window.api.get("deviceId");
      const deviceId = typeof data === "string" ? data : null;
      const loginParams = {
        ...pendingLoginData,
        ...selectedTwoFactorMethod === "totp" ? { twoFactorCode: code } : { emailCode: code }
      };
      const msg = await login(loginParams, { deviceId: deviceId || null });
      if (msg.success && msg.data?.accessToken) {
        setShowEmailVerificationModal(false);
        emailCodeForm.resetFields();
        await handleLoginSuccess(
          msg.data.accessToken,
          pendingLoginData,
          msg.data.refreshToken
          // 传递 refreshToken
        );
      } else {
        const errorMessage = msg.errorMessage || t("user:verification.codeError");
        showError(errorMessage);
        if (errorMessage.includes("尝试次数过多")) {
          emailCodeForm.setFieldsValue({
            emailCode: ""
          });
        }
      }
    } catch (error) {
      console.error("Email verification error:", error);
      let errorMessage = "验证失败";
      if (error && typeof error === "object" && "response" in error) {
        const axiosError = error;
        if (axiosError.response?.data?.message) {
          errorMessage = axiosError.response.data.message;
        }
      } else if (error && typeof error === "object" && "message" in error) {
        errorMessage = error.message;
      }
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const handleResendEmailCode = async () => {
    if (!pendingLoginData?.email) {
      return;
    }
    try {
      setLoading(true);
      await sendAnomalousLoginCode(pendingLoginData.email);
      showSuccess(t("user:verification.codeResent"));
    } catch (error) {
      console.error("Resend email code error:", error);
      showError(t("user:verification.codeSendFailed"));
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    const lastEmail = localStorage.getItem("lastEmail");
    if (lastEmail && window.api?.getPassword) {
      (async () => {
        try {
          const password = await window.api.getPassword(lastEmail);
          if (password) {
            setIsRemember(true);
            form.setFieldsValue({
              email: lastEmail,
              password
            });
          }
        } catch (e) {
          console.error("自动填充失败:", e);
        }
      })();
    }
  }, [form]);
  reactExports.useEffect(() => {
    try {
      const lastEmail = localStorage.getItem("lastEmail");
      const currentList = getAccountHistoryFromStorage();
      const list = [];
      if (lastEmail && typeof lastEmail === "string") {
        list.push(lastEmail);
      }
      currentList.forEach((item) => {
        if (!list.includes(item)) {
          list.push(item);
        }
      });
      if (list.length > 0) {
        setAccountHistory(list);
        localStorage.setItem(LOGIN_ACCOUNT_HISTORY_KEY, JSON.stringify(list));
      }
    } catch (e) {
      console.error("加载登录账号历史失败:", e);
    }
  }, []);
  reactExports.useEffect(() => {
    const getInviteCode = async () => {
      if (window.api?.invoke) {
        try {
          const code = await window.api.invoke("get-invite-code");
          if (typeof code === "string" && code) {
            setInviteCode(code);
          }
        } catch (error) {
          console.warn("获取邀请码失败:", error);
        }
      }
    };
    getInviteCode();
  }, []);
  reactExports.useEffect(() => {
    const handleAuthComplete = async (_, data) => {
      try {
        const token = data.token;
        if (!token) {
          BusinessErrorHandler.showError(ErrorCode.AUTH_FAILED, "未获取到 token，登录失败");
          return;
        }
        await window.api.save("accessToken", token);
        try {
          await window.api.invoke("log-referrer", token);
        } catch (err) {
          console.warn("来源追踪上报失败:", err);
        }
        showSuccess(t("user:login.loginSuccess"));
        setTimeout(async () => {
          try {
            const res = await currentUser({ refresh: "true" });
            useInitialState.getState().setCurrentUser(res.data);
            setTimeout(() => {
              navigate("/envs/list", { replace: true });
              window.location.reload();
            }, 100);
          } catch (err) {
            console.error("登录后获取用户信息失败:", err);
            setTimeout(() => {
              navigate("/envs/list", { replace: true });
              window.location.reload();
            }, 100);
          }
        }, 1e3);
      } catch (e) {
        console.error("authComplete error:", e);
      }
    };
    window.api.authComplete(handleAuthComplete);
    return () => {
      window.api.removeAuthComplete();
    };
  }, [navigate, showSuccess, t]);
  reactExports.useEffect(() => {
    if (!window.api) {
      return;
    }
    const handlePrivateServiceFailed = (data) => {
      handlePrivateServiceFailure(data);
    };
    window.api.onPrivateServiceFailed(handlePrivateServiceFailed);
    return () => {
      window.api.removePrivateServiceFailed();
    };
  }, []);
  reactExports.useEffect(() => {
    return () => {
      window.api?.closeWechatLogin?.();
    };
  }, []);
  const handleLanguageChange = async (lang) => {
    localStorage.setItem("i18nextLng", lang);
    await window.api?.save("language", lang);
    window.location.reload();
  };
  const items = [
    {
      key: "zh-CN",
      label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CountryCN, alt: "中文", style: { width: "1.25rem", height: "1.25rem" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "中文" })
      ] })
    },
    {
      key: "en",
      label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CountryUS, alt: "English", style: { width: "1.25rem", height: "1.25rem" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "English" })
      ] })
    },
    {
      key: "ru",
      label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CountryRU, alt: "Русский", style: { width: "1.25rem", height: "1.25rem" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Русский" })
      ] })
    }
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
  const handleOpen = (baseUrl) => {
    let url = baseUrl;
    if (inviteCode) {
      url += `?inviteCode=${encodeURIComponent(inviteCode)}`;
    }
    openExternalSafe(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        // height: '100vh',
        height: windowHeight,
        overflow: "hidden",
        // overflow: 'auto',
        backgroundSize: "100% 100%"
      },
      className: "custom-scrollbar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "absolute",
              right: "1.25rem",
              // 离右边的距离
              marginTop: "2.1875rem",
              marginRight: "1.875rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LinesSettings, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ContractUs, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Dropdown,
                {
                  menu: {
                    items,
                    style: {
                      width: "9.625rem"
                      // 设置下拉菜单的宽度
                    },
                    onClick: ({ key }) => handleLanguageChange(key)
                  },
                  placement: "bottomRight",
                  arrow: { pointAtCenter: true },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      style: {
                        width: "8rem",
                        borderRadius: "0.625rem",
                        height: "2.625rem"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: currentLang === "zh-CN" ? CountryCN : currentLang === "ru" ? CountryRU : CountryUS,
                            alt: "language"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: currentLang === "zh-CN" ? "中文" : currentLang === "ru" ? "Русский" : "English" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowDown, alt: "下拉箭头" })
                      ]
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.logoContainer, style: { position: "relative" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Logo, style: { width: "2.625rem", height: "2.625rem" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.logoTitle, children: "TgeBrowser" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              flex: "1",
              padding: "8.4375rem 0 5.75rem"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              LoginForm,
              {
                contentStyle: {
                  minWidth: "30.25rem",
                  maxWidth: "75vw",
                  minHeight: "32rem"
                },
                form,
                logo: null,
                title: "",
                subTitle: "",
                initialValues: { autoLogin: true },
                onFinish: handleSubmit,
                submitter: false,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.loginHeader, children: t("user:login.title") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.loginSubHeader, children: t("user:login.subtitle") })
                  ] }),
                  userLoginState.success === false && /* @__PURE__ */ jsxRuntimeExports.jsx(LoginMessage, { content: t("user:login.emailOrPasswordError") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.registerText, children: t("user:login.noAccount") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/register", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.registerLink, children: t("user:login.freeRegister") }) }),
                  accountHistory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Dropdown,
                    {
                      dropdownRender: (menu) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            maxHeight: "12.5rem",
                            overflowY: "auto",
                            backgroundColor: "#fff",
                            borderRadius: "8px",
                            boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.08)"
                          },
                          children: menu
                        }
                      ),
                      menu: {
                        items: accountHistory.map((item, index) => ({
                          key: item,
                          label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0.5rem 0.75rem",
                                borderBottom: index === accountHistory.length - 1 ? "none" : "1px solid rgba(0, 0, 0, 0.06)",
                                cursor: "pointer"
                              },
                              onClick: (e) => {
                                const target = e.target;
                                if (target.textContent === "×" || target.closest("[data-delete-btn]")) {
                                  return;
                                }
                                handleSelectHistoryAccount(item);
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    style: {
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                      maxWidth: "13.75rem",
                                      flex: 1
                                    },
                                    children: item
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    "data-delete-btn": "true",
                                    style: {
                                      cursor: "pointer",
                                      color: "rgba(0, 0, 0, 0.45)",
                                      marginLeft: "0.75rem",
                                      fontSize: "1.125rem",
                                      lineHeight: 1,
                                      padding: "0 0.25rem"
                                    },
                                    onClick: (e) => {
                                      e.stopPropagation();
                                      e.preventDefault();
                                      handleDeleteAccountFromHistory(item);
                                    },
                                    children: "×"
                                  }
                                )
                              ]
                            }
                          )
                        })),
                        onClick: ({ key, domEvent }) => {
                          const target = domEvent.target;
                          if (target.getAttribute("data-delete-btn") === "true" || target.closest("[data-delete-btn]")) {
                            return;
                          }
                          handleSelectHistoryAccount(String(key));
                        }
                      },
                      placement: "bottomRight",
                      trigger: ["click"],
                      open: accountDropdownOpen,
                      onOpenChange: (open) => {
                        if (!open) {
                          setTimeout(() => {
                            const activeElement = document.activeElement;
                            const isInputFocused = activeElement?.tagName === "INPUT" && activeElement.closest(".ant-dropdown-trigger");
                            if (!isInputFocused) {
                              setAccountDropdownOpen(false);
                            }
                          }, 0);
                        } else {
                          setAccountDropdownOpen(true);
                        }
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        WrappedProFormText,
                        {
                          name: "email",
                          fieldProps: {
                            style: {
                              height: "3.5rem",
                              fontSize: "1rem",
                              marginTop: "1rem",
                              borderRadius: "0.625rem"
                            },
                            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Letter, className: styles.inputIcon }),
                            suffix: showEmailTag && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.inputTag, children: t("user:form.email") }),
                            onFocus: () => {
                              setShowEmailTag(true);
                              setAccountDropdownOpen(true);
                            },
                            onBlur: (e) => {
                              if (!e.target.value) {
                                setShowEmailTag(false);
                              }
                              const trimmed = e.target.value.trim();
                              if (trimmed !== e.target.value) {
                                form.setFieldsValue({ email: trimmed });
                              }
                            },
                            onChange: (e) => {
                              const value = e.target.value;
                              form.setFieldsValue({ password: "" });
                              setIsRemember(false);
                              if (!value) {
                                setAccountDropdownOpen(false);
                                return;
                              }
                              const lower = value.toLowerCase();
                              const hasSimilar = accountHistory.some(
                                (item) => item.toLowerCase().includes(lower)
                              );
                              setAccountDropdownOpen(hasSimilar);
                            },
                            spellCheck: false
                          },
                          placeholder: t("user:form.enterEmail"),
                          rules: [
                            { transform: (v) => v?.trim() },
                            {
                              required: true,
                              message: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    marginBottom: 10
                                  },
                                  children: t("user:form.emailRequired")
                                }
                              )
                            }
                          ],
                          validateTrigger: "onBlur"
                        }
                      ) })
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    WrappedProFormText,
                    {
                      name: "email",
                      fieldProps: {
                        style: {
                          height: "3.5rem",
                          fontSize: "1rem",
                          marginTop: "1rem",
                          borderRadius: "0.625rem"
                        },
                        prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Letter, className: styles.inputIcon }),
                        suffix: showEmailTag && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.inputTag, children: t("user:form.email") }),
                        onFocus: () => setShowEmailTag(true),
                        onBlur: (e) => {
                          if (!e.target.value) setShowEmailTag(false);
                          const trimmed = e.target.value.trim();
                          if (trimmed !== e.target.value) {
                            form.setFieldsValue({ email: trimmed });
                          }
                        },
                        spellCheck: false
                      },
                      placeholder: t("user:form.enterEmail"),
                      rules: [
                        { transform: (v) => v?.trim() },
                        {
                          required: true,
                          message: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                marginBottom: "0.625rem"
                              },
                              children: t("user:form.emailRequired")
                            }
                          )
                        }
                      ],
                      validateTrigger: "onBlur"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    WrappedProFormText.Password,
                    {
                      name: "password",
                      fieldProps: {
                        style: {
                          height: "3.5rem",
                          fontSize: "1rem",
                          borderRadius: "0.625rem",
                          display: "flex",
                          alignItems: "center",
                          position: "relative"
                        },
                        prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: KeySvg, className: styles.inputIcon }),
                        onFocus: () => setShowPasswordTag(true),
                        onBlur: (e) => !e.target.value && setShowPasswordTag(false),
                        spellCheck: false,
                        iconRender: (visible) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            style: {
                              position: "relative",
                              width: "2.8125rem",
                              height: "3.5rem",
                              display: "flex",
                              alignItems: "center"
                            },
                            children: [
                              showPasswordTag && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  style: {
                                    position: "absolute",
                                    top: "-0.75rem",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    fontFamily: "PingFang SC",
                                    fontWeight: 300,
                                    fontSize: "1rem",
                                    backgroundColor: "white",
                                    borderRadius: "0.25rem",
                                    padding: "0 0.25rem",
                                    whiteSpace: "nowrap",
                                    zIndex: 1
                                  },
                                  children: t("user:form.password")
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  alt: "logo",
                                  src: visible ? Vector : EyeClosed,
                                  style: {
                                    width: "1.5rem",
                                    height: "1.5rem",
                                    marginLeft: "0.75rem",
                                    marginRight: "0.625rem"
                                  }
                                }
                              )
                            ]
                          }
                        )
                      },
                      placeholder: t("user:form.enterPassword"),
                      rules: [
                        {
                          required: true,
                          message: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                marginBottom: "0.625rem"
                              },
                              children: t("user:form.passwordRequired")
                            }
                          )
                        },
                        {
                          min: 6,
                          message: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                marginBottom: "0.625rem"
                              },
                              children: t("user:form.passwordLength")
                            }
                          )
                        }
                      ],
                      validateTrigger: "onBlur"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.rememberForgotContainer, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Checkbox,
                      {
                        className: "customCheckbox",
                        checked: isRemember,
                        onChange: (e) => {
                          setIsRemember(e.target.checked);
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginRight: "0.5rem" }, children: t("user:login.rememberPassword") })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/user/forget-password", className: styles.forgotPassword, children: t("user:login.forgotPassword") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: "0.625rem",
                        alignSelf: "stretch"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            type: "primary",
                            htmlType: "submit",
                            className: styles.loginSubButton,
                            loading,
                            children: [
                              t("user:login.loginButton"),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Global, className: styles.submitButtonIcon })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { plain: true, className: styles.divider, children: t("user:login.orUse") }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { style: { width: "100%" }, size: 12, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: styles.socialLoginCard,
                              size: "large",
                              style: {
                                width: "14.6875rem",
                                // ⭐ 固定宽度
                                height: "3.5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                paddingLeft: "1.875rem",
                                gap: "0.625rem"
                              },
                              onClick: () => handleOpen("https://server.tgebrowser.com/api/auth/google"),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: GoogleLogomark, alt: "" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.5 }, children: t("user:login.googleLogin") })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: styles.socialLoginCard,
                              size: "large",
                              style: {
                                width: "14.6875rem",
                                height: "3.5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                paddingLeft: "1.875rem",
                                gap: "0.625rem"
                              },
                              onClick: async () => {
                                try {
                                  await window.api?.openWechatLogin?.({
                                    action: "login",
                                    inviteCode: inviteCode || void 0
                                  });
                                } catch (error) {
                                  console.error("打开微信登录窗口失败:", error);
                                  showError("打开微信登录窗口失败");
                                }
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WeChatLogomark, alt: "" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.5 }, children: t("user:login.wechatLogin") })
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { style: { width: "100%", marginTop: "0.75rem" }, size: 12, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: styles.socialLoginCard,
                              size: "large",
                              style: {
                                width: "14.6875rem",
                                height: "3.5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                paddingLeft: "1.875rem",
                                gap: "0.625rem"
                              },
                              onClick: () => handleOpen("https://server.tgebrowser.com/api/auth/github"),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: GitHubLogomark, alt: "" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.5 }, children: t("user:login.githubLogin") })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: styles.socialLoginCard,
                              size: "large",
                              style: {
                                width: "14.6875rem",
                                height: "3.5rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                paddingLeft: "1.875rem",
                                gap: "0.625rem"
                              },
                              onClick: () => handleOpen("https://server.tgebrowser.com/api/auth/facebook"),
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FacebookLogomark, alt: "" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: 0.5 }, children: t("user:login.facebookLogin") })
                              ]
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmailVerificationModal,
          {
            open: showEmailVerificationModal,
            loading,
            anomalyReason,
            twoFactorMethods,
            selectedTwoFactorMethod,
            pendingLoginData,
            emailCodeForm,
            onCancel: () => {
              setShowEmailVerificationModal(false);
              setPendingLoginData(null);
              emailCodeForm.resetFields();
              setTwoFactorMethods([]);
              setSelectedTwoFactorMethod("email");
            },
            onResendEmailCode: handleResendEmailCode,
            onSubmit: handleEmailVerificationSubmit,
            onMethodChange: setSelectedTwoFactorMethod
          }
        )
      ]
    }
  );
};
export {
  Login as default
};
