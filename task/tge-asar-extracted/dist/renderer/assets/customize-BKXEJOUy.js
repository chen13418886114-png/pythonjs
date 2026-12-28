import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { C as CloseIcon } from "./syncclose-4Tdfw-NG.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { S as Switch } from "./index-D40Y-73q.js";
const CustomizePage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  const [windowSpacing, setWindowSpacing] = reactExports.useState({ horizontal: 10, vertical: 10 });
  const [windowsPerRow, setWindowsPerRow] = reactExports.useState(3);
  const [autoArrange, setAutoArrange] = reactExports.useState(true);
  const [isApplying, setIsApplying] = reactExports.useState(false);
  const CACHE_KEY = "customizeWindowConfig";
  const applyConfigToState = (config) => {
    if (config.windowSpacing) {
      setWindowSpacing(config.windowSpacing);
    }
    if (config.windowsPerRow !== void 0) {
      setWindowsPerRow(config.windowsPerRow);
    }
    if (config.autoArrange !== void 0) {
      setAutoArrange(config.autoArrange);
    }
  };
  const saveConfigToCache = (config) => {
    localStorage.setItem(CACHE_KEY, JSON.stringify(config));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile(CACHE_KEY, config);
    }
  };
  const loadConfigFromCache = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile(CACHE_KEY);
        if (result.success && result.data) {
          applyConfigToState(result.data);
          localStorage.setItem(CACHE_KEY, JSON.stringify(result.data));
          return;
        }
      } catch (error) {
        console.error(t("sync:customize.loadConfigFailed"), error);
      }
    }
    const cachedConfig = localStorage.getItem(CACHE_KEY);
    if (cachedConfig) {
      try {
        const config = JSON.parse(cachedConfig);
        applyConfigToState(config);
      } catch (error) {
        console.error(t("sync:customize.parseConfigFailed"), error);
      }
    }
  };
  const getCurrentConfig = () => ({
    windowSpacing,
    windowsPerRow,
    autoArrange
  });
  const applyWindowArrangement = async () => {
    if (isApplying) {
      return;
    }
    setIsApplying(true);
    try {
      const config = getCurrentConfig();
      saveConfigToCache(config);
      if (window.api?.applyWindowArrangement) {
        const result = await window.api.applyWindowArrangement(config);
        if (result?.success) {
          showSuccess(t("sync:customize.applySuccess"));
        } else {
          showError(result?.message || t("sync:customize.applyFailed"));
        }
      } else {
        showError(t("sync:customize.featureUnavailable"));
      }
    } catch (error) {
      console.error(t("sync:customize.applyFailed"), error);
      showError(t("sync:customize.applyFailed"));
    } finally {
      setIsApplying(false);
    }
  };
  reactExports.useEffect(() => {
    const initializePage = async () => {
      await loadConfigFromCache();
    };
    initializePage();
  }, []);
  reactExports.useEffect(() => {
    const config = getCurrentConfig();
    saveConfigToCache(config);
  }, [windowSpacing, windowsPerRow, autoArrange]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full bg-white flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-none px-5 py-4 bg-white border-b border-black/10 inline-flex justify-start items-center gap-4 draggable", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-gray-900 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:customize.title") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-5 h-5 relative overflow-hidden cursor-pointer nodrag",
          onClick: () => {
            window.api?.closeCustomize();
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CloseIcon })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto min-h-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 flex flex-col justify-start items-start gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col justify-start items-start gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full flex flex-col justify-start items-center gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full inline-flex justify-start items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: autoArrange,
            onChange: setAutoArrange,
            style: {
              transform: "scale(0.75)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:customize.autoArrange") })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full flex flex-col justify-start items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:customize.arrangementMode") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full p-2.5 bg-slate-50 rounded-lg flex flex-col justify-center items-start gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:customize.windowSpacing") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 justify-start text-slate-700 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:customize.horizontal") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: windowSpacing.horizontal,
                  onChange: (e) => setWindowSpacing((prev) => ({
                    ...prev,
                    horizontal: parseInt(e.target.value) || 0
                  })),
                  className: "w-24 h-8 px-3 py-1 bg-white rounded-md border border-blue-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none text-gray-900 text-sm font-normal font-['Roboto'] leading-snug"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 justify-start text-slate-700 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:customize.vertical") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: windowSpacing.vertical,
                  onChange: (e) => setWindowSpacing((prev) => ({
                    ...prev,
                    vertical: parseInt(e.target.value) || 0
                  })),
                  className: "w-24 h-8 px-3 py-1 bg-white rounded-md border border-blue-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none text-gray-900 text-sm font-normal font-['Roboto'] leading-snug"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:customize.windowsPerRow") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 opacity-0 justify-start text-slate-700 text-xs font-normal font-['PingFang_SC'] leading-none", children: "q" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  value: windowsPerRow,
                  min: "1",
                  max: "10",
                  onChange: (e) => setWindowsPerRow(parseInt(e.target.value) || 1),
                  className: "w-24 h-8 px-3 py-1 bg-white rounded-md border border-blue-600 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none text-gray-900 text-sm font-normal font-['Roboto'] leading-snug"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:customize.perRow") })
          ] })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 z-10 px-5 py-2.5 bg-white border-t border-black/10 flex flex-col justify-center items-end gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-items": "2", className: "w-full inline-flex justify-end items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-1.5 bg-white rounded-md shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-center items-center gap-1.5 cursor-pointer",
          onClick: () => {
            window.api?.closeCustomize();
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:customize.cancel") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `px-4 py-1.5 rounded-md outline outline-1 outline-offset-[-1px] flex justify-center items-center gap-1.5 overflow-hidden cursor-pointer ${isApplying ? "bg-gray-300 outline-gray-300 cursor-not-allowed" : "bg-Global-Colors-Navy-400 outline-Global-Colors-Navy-400"}`,
          onClick: isApplying ? void 0 : applyWindowArrangement,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `text-center justify-start text-base font-normal font-['PingFang_SC'] leading-normal ${isApplying ? "text-gray-500" : "text-white"}`,
              children: isApplying ? t("sync:customize.applying") : t("sync:customize.confirm")
            }
          )
        }
      )
    ] }) })
  ] });
};
export {
  CustomizePage as default
};
