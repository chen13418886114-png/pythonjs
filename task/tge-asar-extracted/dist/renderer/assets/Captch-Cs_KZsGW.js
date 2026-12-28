import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
const CaptchaA = ({
  onVerifySuccess,
  onVerifyFail,
  buttonId = "captcha-button"
}) => {
  const { i18n } = useTranslation();
  let captchaInstance = null;
  const getCaptchaLanguage = () => {
    const lang = i18n.language;
    if (lang === "zh-CN") return "cn";
    if (lang === "zh-TW") return "tw";
    return "en";
  };
  const getInstance = (instance) => {
    captchaInstance = instance;
  };
  const success = async (captchaVerifyParam) => {
    console.log("验证码参数:", captchaVerifyParam);
    try {
      if (onVerifySuccess) {
        const result = await onVerifySuccess(captchaVerifyParam);
        console.log("业务验证结果:", result);
        if (!result && captchaInstance) {
          captchaInstance.reset();
        }
      }
    } catch (error) {
      console.error("验证码业务验证失败:", error);
      if (captchaInstance) {
        captchaInstance.reset();
      }
    }
  };
  const fail = (error) => {
    console.error("验证码验证失败:", error);
    if (onVerifyFail) {
      onVerifyFail(error);
    }
  };
  const initCaptcha = () => {
    if (!window.initAliyunCaptcha) {
      console.error("window.initAliyunCaptcha 未定义，请确保阿里云验证码脚本已加载");
      return;
    }
    window.initAliyunCaptcha({
      SceneId: "zl29bjnb",
      // 场景ID
      prefix: "189may",
      // 身份标
      mode: "popup",
      // 验证码模式
      element: `#captcha-element-${buttonId}`,
      // 渲染验证码的元素
      button: `#${buttonId}`,
      // 触发验证码弹窗的元素
      success,
      // v3 成功回调
      fail,
      // v3 失败回调
      getInstance,
      // 绑定验证码实例函数
      slideStyle: {
        width: 360,
        height: 40
      },
      language: getCaptchaLanguage()
    });
  };
  reactExports.useEffect(() => {
    initCaptcha();
    return () => {
      document.getElementById("aliyunCaptcha-mask")?.remove();
      document.getElementById("aliyunCaptcha-window-popup")?.remove();
    };
  }, [buttonId, i18n.language]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "captcha-a", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: `captcha-element-${buttonId}` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { id: buttonId, style: { display: "none" } })
  ] });
};
export {
  CaptchaA as C
};
