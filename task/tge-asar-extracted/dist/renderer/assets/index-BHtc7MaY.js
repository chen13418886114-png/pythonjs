import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation, bx as favicon } from "./index-DIDChr1b.js";
const bg = "" + new URL("loading-bg_dark-DpHo_mkr.png", import.meta.url).href;
const STYLES = {
  container: {
    height: "100vh",
    width: "100%",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center center",
    backgroundSize: "cover",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflowX: "hidden",
    position: "relative"
  },
  contentArea: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    gap: "1.5rem"
    // 24px
  },
  iconContainer: {
    width: "7.5rem",
    // 120px
    height: "7.5rem",
    // 120px
    flexShrink: 0,
    borderRadius: "1.25rem",
    // 20px
    marginBottom: "1.5rem",
    // 24px
    boxShadow: "0 6.975rem 1.95rem 0 rgba(0, 0, 0, 0.00), 0 4.4625rem 1.8rem 0 rgba(0, 0, 0, 0.01), 0 2.5125rem 1.5rem 0 rgba(0, 0, 0, 0.05), 0 1.125rem 1.125rem 0 rgba(0, 0, 0, 0.09), 0 0.2625rem 0.6rem 0 rgba(0, 0, 0, 0.10), 0 0 0 0 rgba(0, 0, 0, 0.10)"
  },
  iconImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block"
  },
  loadingText: {
    color: "var(--app-text-secondary)",
    fontFamily: "PingFang SC",
    fontSize: "0.75rem",
    // 12px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "130%"
  },
  progressContainer: {
    position: "absolute",
    bottom: "1.5rem",
    // 24px
    width: "26.6175rem",
    // 425.88px
    height: "1.625rem"
    // 26px
  },
  progressBackground: {
    width: "100%",
    height: "0.625rem",
    // 10px
    borderRadius: "999px",
    background: "#FFF",
    overflow: "hidden",
    display: "flex",
    alignItems: "center"
  },
  progressFill: {
    height: "0.375rem",
    // 6px
    marginLeft: "0.125rem",
    // 2px
    borderRadius: "999px",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    transition: "width 0.3s ease-in-out"
  },
  progressText: {
    position: "absolute",
    top: "-1.5625rem",
    // -25px
    right: 0,
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "Roboto",
    fontSize: "0.75rem",
    // 12px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.625rem"
    // 26px
  }
};
const StartLoadingPage = () => {
  const { t } = useTranslation();
  const [progress, setProgress] = reactExports.useState(0);
  const [isUpdatingUI, setIsUpdatingUI] = reactExports.useState(false);
  reactExports.useEffect(() => {
    console.log("StartLoadingPage mounted");
    window.api.splashProgress((p) => {
      console.log("接收到进度:", p);
      setProgress(p);
    });
    window.api.splashHotUpdateStatus((isUpdating) => {
      console.log("热更新状态:", isUpdating);
      setIsUpdatingUI(isUpdating);
    });
    console.log("🚀 当前页面: /start-loading");
    return () => {
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...STYLES.container, backgroundImage: `url(${bg})` }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.contentArea, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.iconContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: favicon, style: STYLES.iconImage, alt: "logo" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "loader", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inner one" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inner two" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inner three" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.loadingText, children: t("common:loading") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: STYLES.progressContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.progressBackground, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...STYLES.progressFill, width: `${progress}%` } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: STYLES.progressText, children: isUpdatingUI ? `UI 更新中 ${Math.round(progress)}%` : `${Math.round(progress)}%` })
    ] })
  ] });
};
export {
  StartLoadingPage as default
};
