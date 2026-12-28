import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { d as useNavigate, b as useTranslation, B as Button, c7 as Link, cd as resetPassword, ce as phoneResetPassword, aY as sendEmailCode, cc as sendPhoneCode } from "./index-DIDChr1b.js";
import { A as AltArrowDown } from "./AltArrowDown-vW4SeGUX.js";
import { c as LinesSettings, d as ContractUs, C as CountryCN, b as CountryRU, a as CountryUS, L as Logo } from "./LinesSettings-BsJLtgBr.js";
import "./purify.es-CkA_R0qX.js";
import "./debounce-BPaOR2sX.js";
/* empty css                   */
import { C as CaptchaA } from "./Captch-Cs_KZsGW.js";
import { L as LoginForm, a as Letter, A as Alert } from "./Letter-Ba3Vnyyz.js";
import { K as KeySvg } from "./Key-BbYxp2sC.js";
import { V as Vector, E as EyeClosed } from "./EyeClosed-BwFxeH-z.js";
import { G as Global } from "./Global-0g7mM1ox.js";
import { F as Form } from "./index-DX5guFs9.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { W as WrappedProFormText } from "./index-DZF8Sx1x.js";
import { R as Row, C as Col } from "./row-D2UU9KGC.js";
import { I as Input } from "./index-DlUmoXKA.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./useAntdMessage-BZr4QI7b.js";
import "./api-CntWKTuy.js";
import "./index-BIHa3Eo2.js";
import "./index-WcdP_fil.js";
import "./index-BvCFar_K.js";
import "./useForm-CHF_kg3K.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./index-DEVh_icG.js";
import "./index-L4f5pIW2.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./iconUtil-CqK1_UaM.js";
import "./index-NktsPs4f.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-B915llSv.js";
import "./index-DQe4xLgO.js";
import "./index-txMNv08l.js";
import "./BaseInput-CVRyrD1B.js";
import "./index-jWjBL2Ac.js";
import "./index-BSZRsrCi.js";
import "./progress-D1Q7e0aZ.js";
import "./index-D8Y4joI4.js";
import "./index-D40Y-73q.js";
import "./index-CefheRKT.js";
const logoContainer = "_logoContainer_14fgu_8";
const logoTitle = "_logoTitle_14fgu_19";
const loginHeader = "_loginHeader_14fgu_27";
const registerSubHeader = "_registerSubHeader_14fgu_34";
const inputTag = "_inputTag_14fgu_51";
const verificationCodeButton = "_verificationCodeButton_14fgu_64";
const loginButton = "_loginButton_14fgu_86";
const inputWrapper = "_inputWrapper_14fgu_96";
const iconWrapper = "_iconWrapper_14fgu_103";
const globalIcon = "_globalIcon_14fgu_111";
const styles = {
  logoContainer,
  logoTitle,
  loginHeader,
  registerSubHeader,
  inputTag,
  verificationCodeButton,
  loginButton,
  inputWrapper,
  iconWrapper,
  globalIcon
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
  const { t, i18n } = useTranslation();
  const [userRegisterState, setUserRegisterState] = reactExports.useState({});
  const { height: windowHeight } = useWindowSize();
  const { showSuccess, showError } = useSimpleMessage();
  const [countdown, setCountdown] = reactExports.useState(0);
  const [showPasswordTag, setShowPasswordTag] = reactExports.useState(false);
  const [showAccountTag, setShowAccountTag] = reactExports.useState(false);
  const [showCodeTag, setShowCodeTag] = reactExports.useState(false);
  const [showComfirmPasswordTag, setShowComfirmPasswordTag] = reactExports.useState(false);
  const [showEmailTip, setShowEmailTip] = reactExports.useState(false);
  const [inputType, setInputType] = reactExports.useState("unknown");
  const currentLang = i18n.language || "zh-CN";
  const [form] = Form.useForm();
  reactExports.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1e3);
    }
    return () => clearTimeout(timer);
  }, [countdown]);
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
      const account = form.getFieldValue("account");
      const type = detectInputType(account);
      if (type === "unknown") {
        showError(t("user:form.invalidAccountFormat"));
        return;
      }
      const resetParams = {
        code: values.code,
        oldPassword: values.oldPassword,
        newPassword: values.newPassword
      };
      let msg;
      if (type === "email") {
        msg = await resetPassword({ ...resetParams, email: account });
      } else {
        msg = await phoneResetPassword({ ...resetParams, username: account });
      }
      if (msg.success) {
        showSuccess(t("user:forgotPassword.resetSuccess"));
        navigate("/user/login");
        return;
      }
      setUserRegisterState(msg);
    } catch {
    }
  };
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
      const response = await sendEmailCode({ email: account, type: "resetPassword" });
      if (response?.success) {
        showSuccess(t("user:verification.codeSentTo"));
        setCountdown(60);
        setShowEmailTip(true);
      } else {
        showError(response?.message || t("user:verification.codeSendFailed"));
      }
    } catch (error) {
      console.error("邮箱验证码发送错误:", error);
      showError(t("user:verification.networkError"));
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
        type: "resetPassword",
        captchaVerifyParam
      });
      if (response?.success) {
        showSuccess(t("user:verification.codeSentTo"));
        setCountdown(60);
        return true;
      } else {
        showError(response?.message || t("user:verification.codeSendFailed"));
        return false;
      }
    } catch (error) {
      console.error("手机验证码发送错误:", error);
      showError(t("user:verification.networkError"));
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.logoContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Logo, style: { width: "2.625rem", height: "2.625rem" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.logoTitle, children: "TgeBrowser" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: "1", padding: "9.5rem 0 5.75rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          LoginForm,
          {
            contentStyle: {
              minWidth: "30.375rem",
              maxWidth: "75vw",
              minHeight: "31.875rem"
            },
            logo: null,
            title: "",
            subTitle: "",
            form,
            initialValues: { autoLogin: true },
            onFinish: async (values) => {
              await handleSubmit(values);
            },
            submitter: false,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.loginHeader, children: t("user:forgotPassword.title") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.registerSubHeader, children: t("user:forgotPassword.subtitle") })
              ] }),
              userRegisterState.success === false && /* @__PURE__ */ jsxRuntimeExports.jsx(RegisterMessage, { content: t("user:forgotPassword.emailOrPasswordError") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/user/login",
                  style: {
                    color: "#3801FF",
                    cursor: "pointer",
                    fontFamily: "PingFang SC",
                    fontWeight: 300,
                    fontSize: "1rem",
                    lineHeight: "120%",
                    letterSpacing: "0%"
                  },
                  children: t("user:forgotPassword.backToLogin")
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
                    className: styles.inputWrapper,
                    style: { marginTop: "1rem" },
                    prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: KeySvg, className: styles.inputIcon }),
                    suffix: showAccountTag && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.inputTag, children: inputType === "email" ? t("user:form.email") : inputType === "phone" ? t("user:form.phone") : t("user:form.account") }),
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
                            marginBottom: "0.625rem"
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
                        prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "letter", src: Letter, className: styles.inputIcon }),
                        suffix: showCodeTag && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.inputTag, children: t("user:form.verificationCode") }),
                        onFocus: () => setShowCodeTag(true),
                        onBlur: (e) => !e.target.value && setShowCodeTag(false),
                        spellCheck: false,
                        className: styles.inputWrapper
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "primary",
                        disabled: countdown > 0,
                        onClick: handleSendCode,
                        className: styles.verificationCodeButton,
                        children: countdown > 0 ? t("user:form.resendAfter", { count: countdown }) : t("user:form.getCode")
                      }
                    ) })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                WrappedProFormText.Password,
                {
                  name: "oldPassword",
                  fieldProps: {
                    className: styles.inputWrapper,
                    prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: KeySvg, className: styles.inputIcon }),
                    onFocus: () => setShowPasswordTag(true),
                    onBlur: (e) => !e.target.value && setShowPasswordTag(false),
                    spellCheck: false,
                    iconRender: (visible) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.iconWrapper, children: [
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
                    ] })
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
                  name: "newPassword",
                  fieldProps: {
                    className: styles.inputWrapper,
                    prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: KeySvg, className: styles.inputIcon }),
                    onFocus: () => setShowComfirmPasswordTag(true),
                    onBlur: (e) => !e.target.value && setShowComfirmPasswordTag(false),
                    spellCheck: false,
                    iconRender: (visible) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: styles.iconWrapper, children: [
                      showComfirmPasswordTag && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: styles.inputTag, children: t("user:form.confirmPassword") }),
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
                    ] })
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
                        if (!value || getFieldValue("oldPassword") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error(t("user:form.passwordMismatch")));
                      }
                    })
                  ],
                  validateTrigger: "onBlur"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "primary",
                  htmlType: "submit",
                  className: styles.loginButton,
                  style: {
                    position: "relative",
                    width: "12.5rem",
                    textAlign: "center",
                    minWidth: "30.25rem",
                    overflow: "hidden",
                    borderRadius: "0.625rem"
                  },
                  children: [
                    t("user:forgotPassword.resetButton"),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "logo", src: Global, className: styles.globalIcon })
                  ]
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CaptchaA, { onVerifySuccess: handleCaptchaSuccess })
      ]
    }
  );
};
export {
  Register as default
};
