import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { d as useNavigate, a3 as useSearchParams, b as useTranslation } from "./index-DIDChr1b.js";
import { S as Spin } from "./index-BvCFar_K.js";
const WechatCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showSuccess, showError } = useSimpleMessage();
  const { t } = useTranslation(["user"]);
  reactExports.useEffect(() => {
    const handleWechatCallback = async () => {
      try {
        const token = searchParams.get("token");
        const wechatToken = searchParams.get("wechat_token");
        const accessToken = token || wechatToken;
        if (accessToken) {
          await window.api?.save("token", accessToken);
          const userInfoStr = searchParams.get("user");
          if (userInfoStr) {
            try {
              const userInfo = JSON.parse(decodeURIComponent(userInfoStr));
              await window.api?.save("userInfo", JSON.stringify(userInfo));
            } catch (e) {
              console.warn("Failed to parse user info:", e);
            }
          }
          try {
            await window.api?.invoke("log-referrer", accessToken);
          } catch (err) {
            console.warn("来源追踪上报失败:", err);
          }
          showSuccess(t("user:login.loginSuccess") || "登录成功");
          navigate("/envs/list");
          return;
        }
        const code = searchParams.get("code");
        const state = searchParams.get("state");
        if (!code) {
          showError(t("user:login.loginFailed") || "登录失败：未获取到授权码");
          navigate("/user/login");
          return;
        }
        console.log("Processing WeChat code:", { code, state });
        const response = await fetch(
          `https://beta.tgebrowser.com/api/auth/wechat/callback?code=${code}&state=${state || ""}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            }
          }
        );
        const data = await response.json();
        if (data.success && data.data?.token) {
          await window.api?.save("token", data.data.token);
          if (data.data.user) {
            await window.api?.save("userInfo", JSON.stringify(data.data.user));
          }
          try {
            await window.api?.invoke("log-referrer", data.data.token);
          } catch (err) {
            console.warn("来源追踪上报失败:", err);
          }
          showSuccess(t("user:login.loginSuccess") || "登录成功");
          navigate("/envs/list");
        } else {
          showError(data.message || t("user:login.loginFailed") || "登录失败");
          navigate("/user/login");
        }
      } catch (error) {
        console.error("微信登录回调处理失败:", error);
        showError(t("user:login.loginFailed") || "登录失败");
        navigate("/user/login");
      }
    };
    handleWechatCallback();
  }, [searchParams, navigate, showSuccess, showError, t]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: 16
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "1rem", color: "var(--app-text-muted)" }, children: "正在处理微信登录..." })
      ]
    }
  );
};
export {
  WechatCallback as default
};
