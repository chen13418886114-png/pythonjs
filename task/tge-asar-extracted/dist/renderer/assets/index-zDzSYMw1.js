import { R as React, j as jsxRuntimeExports, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation, M as Modal, B as Button, d as useNavigate, c7 as Link, g as currentUser, a as useInitialState, ca as register, cb as phoneRegister, aY as sendEmailCode, cc as sendPhoneCode } from "./index-DIDChr1b.js";
import { A as AltArrowDown } from "./AltArrowDown-vW4SeGUX.js";
import { c as LinesSettings, d as ContractUs, C as CountryCN, b as CountryRU, a as CountryUS, L as Logo } from "./LinesSettings-BsJLtgBr.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import "./purify.es-CkA_R0qX.js";
import "./debounce-BPaOR2sX.js";
/* empty css                   */
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { U as UserAgreement } from "./UserAgreement-CJFpdO3k.js";
import { P as PrivacyPolicy } from "./PrivacyPolicy-FClQwB-9.js";
import { L as LoginForm, a as Letter, A as Alert } from "./Letter-Ba3Vnyyz.js";
import { K as KeySvg } from "./Key-BbYxp2sC.js";
import { V as Vector, E as EyeClosed } from "./EyeClosed-BwFxeH-z.js";
import { G as Global } from "./Global-0g7mM1ox.js";
import { G as GoogleLogomark, W as WeChatLogomark, a as GitHubLogomark, F as FacebookLogomark } from "./GitHubLogomark-ArDGqhLO.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { C as CaptchaA } from "./Captch-Cs_KZsGW.js";
import { F as Form } from "./index-DX5guFs9.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { W as WrappedProFormText } from "./index-DZF8Sx1x.js";
import { R as Row, C as Col } from "./row-D2UU9KGC.js";
import { D as Divider } from "./index-B915llSv.js";
import { b as Space } from "./index-WcdP_fil.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./useAntdMessage-BZr4QI7b.js";
import "./api-CntWKTuy.js";
import "./index-BIHa3Eo2.js";
import "./index-BvCFar_K.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./useForm-CHF_kg3K.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./index-DEVh_icG.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./iconUtil-CqK1_UaM.js";
import "./index-NktsPs4f.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-DQe4xLgO.js";
import "./index-txMNv08l.js";
import "./index-jWjBL2Ac.js";
import "./index-BSZRsrCi.js";
import "./progress-D1Q7e0aZ.js";
import "./index-D8Y4joI4.js";
import "./index-D40Y-73q.js";
import "./index-CefheRKT.js";
const logoTitle = "_logoTitle_1i15d_36";
const registerHeader = "_registerHeader_1i15d_44";
const registerSubHeader = "_registerSubHeader_1i15d_51";
const registerButton = "_registerButton_1i15d_59";
const inputTag = "_inputTag_1i15d_70";
const inputIcon = "_inputIcon_1i15d_85";
const iconPrefix = "_iconPrefix_1i15d_94";
const termsContainer = "_termsContainer_1i15d_115";
const termsText = "_termsText_1i15d_123";
const divider = "_divider_1i15d_135";
const registerButtonIcon = "_registerButtonIcon_1i15d_158";
const styles = {
  logoTitle,
  registerHeader,
  registerSubHeader,
  registerButton,
  inputTag,
  inputIcon,
  iconPrefix,
  termsContainer,
  termsText,
  divider,
  registerButtonIcon
};
const AltArrowRight = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.09327%203.69198C7.35535%203.46734%207.74991%203.49769%207.97455%203.75977L12.9745%209.5931C13.1752%209.82716%2013.1752%2010.1725%2012.9745%2010.4066L7.97455%2016.2399C7.74991%2016.502%207.35535%2016.5324%207.09327%2016.3077C6.83119%2016.0831%206.80084%2015.6885%207.02548%2015.4264L11.6768%209.99985L7.02548%204.57326C6.80084%204.31118%206.83119%203.91662%207.09327%203.69198Z'%20fill='black'%20fill-opacity='0.5'/%3e%3c/svg%3e";
const CloseCircle = "data:image/svg+xml,%3csvg%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M16.5%209C16.5%2013.1421%2013.1421%2016.5%209%2016.5C4.85786%2016.5%201.5%2013.1421%201.5%209C1.5%204.85786%204.85786%201.5%209%201.5C13.1421%201.5%2016.5%204.85786%2016.5%209ZM6.72722%206.72724C6.94689%206.50757%207.30305%206.50757%207.52272%206.72724L8.99998%208.2045L10.4772%206.72725C10.6969%206.50758%2011.053%206.50758%2011.2727%206.72725C11.4924%206.94692%2011.4924%207.30308%2011.2727%207.52275L9.79547%208.99999L11.2727%2010.4772C11.4924%2010.6969%2011.4924%2011.053%2011.2727%2011.2727C11.053%2011.4924%2010.6969%2011.4924%2010.4772%2011.2727L8.99998%209.79549L7.52273%2011.2727C7.30306%2011.4924%206.94691%2011.4924%206.72724%2011.2727C6.50757%2011.0531%206.50757%2010.6969%206.72724%2010.4772L8.20448%208.99999L6.72722%207.52273C6.50755%207.30306%206.50755%206.94691%206.72722%206.72724Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const InviteCodeModal = ({
  open,
  inviteCode,
  onCancel,
  onConfirm
}) => {
  const { t } = useTranslation(["user"]);
  const [tempInviteCode, setTempInviteCode] = React.useState(inviteCode || "");
  React.useEffect(() => {
    setTempInviteCode(inviteCode || "");
  }, [inviteCode, open]);
  const handleConfirm = () => {
    onConfirm(tempInviteCode);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onCancel,
      footer: null,
      width: 400,
      closable: false,
      styles: {
        body: { padding: 0 }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            width: "100%",
            background: "white",
            overflow: "hidden",
            borderRadius: "1rem",
            outlineOffset: "-1px",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            display: "inline-flex"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  alignSelf: "stretch",
                  paddingLeft: "1.25rem",
                  paddingRight: "1.25rem",
                  paddingTop: "1rem",
                  paddingBottom: "1rem",
                  background: "white",
                  borderBottom: "1px rgba(0, 0, 0, 0.10) solid",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: "1rem",
                  display: "inline-flex"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        flex: "1 1 0",
                        overflow: "hidden",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        gap: "0.25rem",
                        display: "flex"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            justifyContent: "center",
                            display: "flex",
                            flexDirection: "column",
                            color: "var(--Basic_light-10)",
                            fontSize: "1rem",
                            fontFamily: "PingFang SC",
                            fontWeight: "600",
                            lineHeight: "1.5rem",
                            wordWrap: "break-word"
                          },
                          children: t("user:register.fillInviteCode")
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        width: "1.25rem",
                        height: "1.25rem",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      onClick: onCancel,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 16 16",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              d: "M12 4L4 12M4 4L12 12",
                              stroke: "#8F9BB3",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round"
                            }
                          )
                        }
                      )
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  alignSelf: "stretch",
                  padding: "1.25rem",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                  gap: "0.625rem",
                  display: "flex"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      alignSelf: "stretch",
                      paddingLeft: "1.25rem",
                      paddingRight: "1.25rem",
                      paddingTop: "0.625rem",
                      paddingBottom: "0.625rem",
                      flexDirection: "column",
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      display: "flex"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            justifyContent: "center",
                            display: "flex",
                            flexDirection: "column",
                            color: "black",
                            fontSize: "0.875rem",
                            fontFamily: "PingFang SC",
                            fontWeight: "400",
                            lineHeight: "1.375rem",
                            wordWrap: "break-word"
                          },
                          children: t("user:register.optionalField")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          value: tempInviteCode,
                          onChange: (e) => setTempInviteCode(e.target.value),
                          placeholder: t("user:register.enterInviteCode"),
                          style: {
                            height: "2.375rem",
                            background: "white",
                            borderRadius: "0.5rem",
                            border: "1px solid #C5CEE0",
                            fontSize: "0.875rem",
                            fontFamily: "PingFang SC",
                            color: "var(--Basic_light-10)"
                          }
                        }
                      )
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  alignSelf: "stretch",
                  paddingLeft: "1.25rem",
                  paddingRight: "1.25rem",
                  paddingTop: "0.625rem",
                  paddingBottom: "0.625rem",
                  borderTop: "1px rgba(0, 0, 0, 0.10) solid",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "flex-end",
                  gap: "0.625rem",
                  display: "flex"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      alignSelf: "stretch",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: "0.5rem",
                      display: "inline-flex"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          onClick: onCancel,
                          style: {
                            paddingLeft: "1rem",
                            paddingRight: "1rem",
                            paddingTop: "0.4375rem",
                            paddingBottom: "0.4375rem",
                            background: "white",
                            boxShadow: "0px 2px 0px rgba(0, 0, 0, 0.02)",
                            borderRadius: "0.375rem",
                            border: "1px solid #C5CEE0",
                            height: "2.5rem"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                textAlign: "center",
                                color: "var(--Basic_light-10)",
                                fontSize: "1rem",
                                fontFamily: "PingFang SC",
                                fontWeight: "400",
                                lineHeight: "1.5rem",
                                wordWrap: "break-word"
                              },
                              children: t("user:common.cancel")
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "primary",
                          onClick: handleConfirm,
                          style: {
                            paddingLeft: "1rem",
                            paddingRight: "1rem",
                            paddingTop: "0.4375rem",
                            paddingBottom: "0.4375rem",
                            background: "#5050FA",
                            borderRadius: "0.375rem",
                            border: "1px solid #5050FA",
                            height: "2.5rem"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                textAlign: "center",
                                color: "white",
                                fontSize: "1rem",
                                fontFamily: "PingFang SC",
                                fontWeight: "400",
                                lineHeight: "1.5rem",
                                wordWrap: "break-word"
                              },
                              children: t("user:common.confirm")
                            }
                          )
                        }
                      )
                    ]
                  }
                )
              }
            )
          ]
        }
      )
    }
  );
};
const RegisterMessage = ({ content }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Alert,
    {
      style: {
        marginBottom: 24
      },
      message: content,
      type: "error",
      showIcon: true
    }
  );
};
const Register = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(["user", "common", "terms"]);
  const [userRegisterState, setUserRegisterState] = reactExports.useState({});
  const { height: windowHeight } = useWindowSize();
  const { showSuccess, showError } = useSimpleMessage();
  const [countdown, setCountdown] = reactExports.useState(0);
  const [showPasswordTag, setShowPasswordTag] = reactExports.useState(false);
  const [showCodeTag, setShowCodeTag] = reactExports.useState(false);
  const [showComfirmPasswordTag, setShowComfirmPasswordTag] = reactExports.useState(false);
  const [inviteCode, setInviteCode] = reactExports.useState("");
  const [showTermsModal, setShowTermsModal] = reactExports.useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = reactExports.useState(false);
  const [showEmailTip, setShowEmailTip] = reactExports.useState(false);
  const [showAccountTag, setShowAccountTag] = reactExports.useState(false);
  const [inputType, setInputType] = reactExports.useState("unknown");
  const [showInviteModal, setShowInviteModal] = reactExports.useState(false);
  const currentLang = i18n.language || "zh-CN";
  reactExports.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1e3);
    }
    return () => clearTimeout(timer);
  }, [countdown]);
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
          showError(t("user:login.loginFailed"));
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
  }, [navigate, showSuccess, showError, t]);
  const detectInputType = (value) => {
    if (!value) return "unknown";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    if (emailRegex.test(value)) {
      return "email";
    } else if (phoneRegex.test(value)) {
      return "phone";
    }
    return "unknown";
  };
  const handleSubmit = async (values) => {
    try {
      if (values.password !== values.confirmPassword) {
        showError(t("user:register.passwordMismatch"));
        return;
      }
      const account = form.getFieldValue("account");
      const type = detectInputType(account);
      if (type === "unknown") {
        showError(t("user:form.invalidAccountFormat"));
        return;
      }
      const registerParams = {
        password: values.password,
        code: values.code
      };
      if (inviteCode) {
        registerParams.inviteCode = inviteCode;
      }
      let msg;
      if (type === "email") {
        registerParams.email = account;
        msg = await register(registerParams);
      } else {
        registerParams.username = account;
        msg = await phoneRegister(registerParams);
      }
      if (msg.success) {
        showSuccess(t("user:register.registerSuccess"));
        navigate("/user/login");
        return;
      }
      setUserRegisterState(msg);
    } catch (error) {
    }
  };
  const [form] = Form.useForm();
  const sendEmailVerificationCode = async () => {
    try {
      const account = form.getFieldValue("account");
      if (!account) {
        showError(t("user:form.enterAccount"));
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(account)) {
        showError(t("user:form.emailFormat"));
        return;
      }
      const response = await sendEmailCode({ email: account, type: "register" });
      if (response?.success) {
        showSuccess(t("user:verification.emailCodeSent"));
        setCountdown(60);
        setShowEmailTip(true);
      } else {
        showError(response?.message || t("user:verification.emailCodeSendFailed"));
      }
    } catch (error) {
      console.error("邮箱验证码发送错误:", error);
      showError(t("user:verification.emailCodeSendFailed"));
    }
  };
  const sendPhoneVerificationCode = async (captchaVerifyParam) => {
    try {
      const account = form.getFieldValue("account");
      if (!account) {
        showError(t("user:form.enterAccount"));
        return false;
      }
      const phoneRegex = /^[0-9]{10,15}$/;
      if (!phoneRegex.test(account)) {
        showError(t("user:form.phoneFormat"));
        return false;
      }
      const response = await sendPhoneCode({
        username: account,
        type: "phoneRegister",
        captchaVerifyParam
      });
      if (response?.success) {
        showSuccess(t("user:verification.phoneCodeSent"));
        setCountdown(60);
        return true;
      }
      return false;
    } catch (error) {
      console.error("手机验证码发送错误:", error);
      return false;
    }
  };
  const handleCaptchaSuccess = async (captchaVerifyParam) => {
    console.log("验证码参数:", captchaVerifyParam);
    return await sendPhoneVerificationCode(captchaVerifyParam);
  };
  const handleSendCode = async () => {
    const account = form.getFieldValue("account");
    if (!account) {
      showError(t("user:form.enterAccount"));
      return;
    }
    const type = detectInputType(account);
    if (type === "unknown") {
      showError(t("user:form.invalidAccountFormat"));
      return;
    }
    if (type === "email") {
      await sendEmailVerificationCode();
    } else {
      document.getElementById("captcha-button")?.click();
    }
  };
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
        height: `${windowHeight}px`,
        // overflow: 'hidden',
        overflow: "auto",
        backgroundSize: "100% 100%",
        position: "relative"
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "absolute",
              top: "3.3125rem",
              left: "3.3125rem",
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              width: "16.8125rem",
              height: "4.0625rem"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Logo, style: { width: "2.625rem", height: "2.625rem" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.logoTitle, children: "TgeBrowser" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: "1", padding: "8.875rem 0 5.75rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          LoginForm,
          {
            contentStyle: {
              minWidth: 486
            },
            logo: null,
            title: "",
            subTitle: "",
            form,
            initialValues: {
              autoLogin: true
            },
            onFinish: async (values) => {
              await handleSubmit(values);
            },
            submitter: false,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.registerHeader, children: t("user:register.title") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.registerSubHeader, children: t("user:register.subtitle") })
              ] }),
              userRegisterState.success === false && /* @__PURE__ */ jsxRuntimeExports.jsx(RegisterMessage, { content: userRegisterState.errorMessage }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    marginBottom: "0.625rem"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            color: "rgba(0, 0, 0, 0.65)",
                            fontSize: "1rem",
                            fontFamily: "PingFangSC-Light"
                          },
                          children: t("user:register.hasAccount")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/user/login",
                          style: {
                            color: "#3801FF",
                            cursor: "pointer"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontFamily: "PingFang SC",
                                fontWeight: 300,
                                fontSize: "1rem"
                              },
                              children: t("user:register.loginNow")
                            }
                          )
                        }
                      )
                    ] }),
                    inviteCode ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        style: {
                          color: "rgba(0, 0, 0, 0.65)",
                          fontSize: "1rem",
                          fontFamily: "PingFangSC-Light",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center"
                              },
                              onClick: () => setShowInviteModal(true),
                              children: inviteCode
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: CloseCircle,
                              alt: "clear",
                              style: { cursor: "pointer", width: "1rem", height: "1rem" },
                              onClick: () => setInviteCode("")
                            }
                          )
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        style: {
                          color: "rgba(0, 0, 0, 0.65)",
                          fontSize: 16,
                          fontFamily: "PingFangSC-Light",
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer"
                        },
                        onClick: () => setShowInviteModal(true),
                        children: [
                          t("user:register.fillInviteCode"),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowRight, alt: "" })
                        ]
                      }
                    )
                  ]
                }
              ),
              showEmailTip && inputType === "email" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    marginTop: "1rem",
                    marginBottom: "0.5rem",
                    fontSize: "0.75rem",
                    color: "#faad14",
                    lineHeight: "1.125rem"
                  },
                  children: t("user:verification.googleEmailTip")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                WrappedProFormText,
                {
                  name: "account",
                  fieldProps: {
                    style: { height: "3.5rem", fontSize: "1rem", borderRadius: "0.625rem" },
                    prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "letter", src: Letter, className: styles.iconPrefix }),
                    suffix: showAccountTag && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          fontFamily: "PingFang SC",
                          fontWeight: 300,
                          position: "absolute",
                          top: "-0.875rem",
                          right: "0.9375rem",
                          zIndex: 1,
                          backgroundColor: "white",
                          padding: "0 0.375rem",
                          fontSize: "1rem",
                          borderRadius: "0.25rem"
                        },
                        children: t("user:form.email")
                      }
                    ),
                    onChange: (e) => {
                      const value = e.target.value;
                      const type = detectInputType(value);
                      setInputType(type);
                    },
                    onFocus: () => setShowAccountTag(true),
                    onBlur: (e) => {
                      if (!e.target.value) setShowAccountTag(false);
                      const trimmed = e.target.value.trim();
                      if (trimmed !== e.target.value) {
                        form.setFieldValue("account", trimmed);
                      }
                    },
                    spellCheck: false
                  },
                  placeholder: t("user:form.enterEmailOrPhone"),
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
                          children: t("user:form.accountRequired")
                        }
                      )
                    },
                    {
                      validator: (_, value) => {
                        if (!value) return Promise.resolve();
                        const type = detectInputType(value);
                        if (type === "unknown") {
                          return Promise.reject(new Error(t("user:form.invalidAccountFormat")));
                        }
                        return Promise.resolve();
                      }
                    }
                  ],
                  validateTrigger: "onBlur"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form.Item,
                {
                  name: "code",
                  rules: [
                    { required: true, message: t("user:form.codeRequired") },
                    { min: 6, message: t("user:form.codeLength") }
                  ],
                  style: { marginBottom: 24 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: 8, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { flex: "auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: t("user:form.enterVerificationCode"),
                        prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "letter", src: Letter, className: styles.iconPrefix }),
                        suffix: showCodeTag && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              fontFamily: "PingFang SC",
                              fontWeight: 300,
                              position: "absolute",
                              // 绝对定位使标签浮动
                              top: -2,
                              right: "0.9375rem",
                              transform: "translateY(-50%)",
                              zIndex: 1,
                              backgroundColor: "white",
                              padding: "0 0.375rem",
                              fontSize: "1rem",
                              borderRadius: "0.25rem"
                            },
                            children: t("user:form.verificationCode")
                          }
                        ),
                        onFocus: () => setShowCodeTag(true),
                        onBlur: (e) => {
                          if (!e.target.value) {
                            setShowCodeTag(false);
                          }
                        },
                        spellCheck: false,
                        style: {
                          height: "3.5rem",
                          fontSize: "1rem",
                          borderRadius: "0.625rem",
                          position: "relative"
                          // 关键：为了让 suffix 定位参考 Input 自身
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "primary",
                        disabled: countdown > 0,
                        onClick: handleSendCode,
                        style: {
                          height: "3.5rem",
                          fontSize: "1rem",
                          padding: "0 1rem",
                          // 添加左右内边距以控制间距
                          position: "relative",
                          border: "1px solid #5050FA",
                          background: "#5050FA",
                          color: "#fff",
                          boxShadow: "none",
                          whiteSpace: "nowrap"
                          // 防止文字换行
                        },
                        children: countdown > 0 ? t("user:form.resendAfter", { count: countdown }) : t("user:form.getCode")
                      }
                    ) })
                  ] })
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
                          showPasswordTag && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.inputTag, children: t("user:form.password") }),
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                WrappedProFormText.Password,
                {
                  name: "confirmPassword",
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
                    onFocus: () => setShowComfirmPasswordTag(true),
                    onBlur: (e) => !e.target.value && setShowComfirmPasswordTag(false),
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
                          showComfirmPasswordTag && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.inputTag, children: t("user:form.password") }),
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
                  placeholder: t("user:form.enterConfirmPassword"),
                  rules: [
                    {
                      required: true,
                      message: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          style: {
                            marginBottom: "0.625rem"
                          },
                          children: t("user:form.confirmPasswordRequired")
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
                    },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("password") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error(t("user:form.passwordMismatch")));
                      }
                    })
                  ],
                  validateTrigger: "onBlur"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.termsContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.termsText, children: [
                t("user:register.agreeTerms"),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    onClick: () => setShowTermsModal(true),
                    style: {
                      cursor: "pointer",
                      color: "#5050FA",
                      textDecoration: "none",
                      transition: "color 0.3s"
                    },
                    onMouseEnter: (e) => e.currentTarget.style.color = "#3801FF",
                    onMouseLeave: (e) => e.currentTarget.style.color = "#5050FA",
                    children: t("user:register.userAgreement")
                  }
                ),
                t("user:register.and"),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    onClick: () => setShowPrivacyModal(true),
                    style: {
                      cursor: "pointer",
                      color: "#5050FA",
                      textDecoration: "none",
                      transition: "color 0.3s"
                    },
                    onMouseEnter: (e) => e.currentTarget.style.color = "#3801FF",
                    onMouseLeave: (e) => e.currentTarget.style.color = "#5050FA",
                    children: t("user:register.privacyPolicy")
                  }
                )
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "primary",
                  htmlType: "submit",
                  className: styles.registerButton,
                  style: {
                    position: "relative",
                    minWidth: "30.25rem",
                    borderRadius: "0.625rem"
                  },
                  children: [
                    t("user:register.registerButton"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "global", src: Global, className: styles.registerButtonIcon })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { plain: true, className: styles.divider, children: t("user:register.orUse") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { style: { width: "100%" }, size: 12, children: [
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
                      paddingLeft: "2.5rem",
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
                      paddingLeft: "2.5rem",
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
                      paddingLeft: "2.5rem",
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
                      paddingLeft: "2.5rem",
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
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CaptchaA, { onVerifySuccess: handleCaptchaSuccess }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            title: t("terms:userAgreement.title"),
            open: showTermsModal,
            onCancel: () => setShowTermsModal(false),
            footer: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "right" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => setShowTermsModal(false), children: t("user:register.close") }) }),
            width: 800,
            style: { top: "1.25rem" },
            styles: { body: { maxHeight: "calc(100vh - 12.5rem)", overflow: "auto" } },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAgreement, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            title: t("terms:privacyPolicy.title"),
            open: showPrivacyModal,
            onCancel: () => setShowPrivacyModal(false),
            footer: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "right" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => setShowPrivacyModal(false), children: t("user:register.close") }) }),
            width: 800,
            style: { top: "1.25rem" },
            styles: { body: { maxHeight: "calc(100vh - 12.5rem)", overflow: "auto" } },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(PrivacyPolicy, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InviteCodeModal,
          {
            open: showInviteModal,
            inviteCode,
            onCancel: () => setShowInviteModal(false),
            onConfirm: (code) => {
              setInviteCode(code);
              setShowInviteModal(false);
            }
          }
        )
      ]
    }
  );
};
export {
  Register as default
};
