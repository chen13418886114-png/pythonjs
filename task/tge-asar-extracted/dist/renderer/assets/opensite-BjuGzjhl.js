import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { C as CloseIcon } from "./syncclose-4Tdfw-NG.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { S as Switch } from "./index-D40Y-73q.js";
const OpenSitePage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const { showSuccess, showError, showWarning, showInfo } = useSimpleMessage();
  const [urls, setUrls] = reactExports.useState("");
  const [openInCurrentTab, setOpenInCurrentTab] = reactExports.useState(true);
  const [isOpening, setIsOpening] = reactExports.useState(false);
  const [hasLoadedSettings, setHasLoadedSettings] = reactExports.useState(false);
  const saveOpenSiteSettings = (settings) => {
    const data = {
      openInCurrentTab: settings.openInCurrentTab,
      urls: settings.urls
    };
    localStorage.setItem("openSiteSettings", JSON.stringify(data));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("openSiteSettings", data);
    }
  };
  const loadOpenSiteSettings = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("openSiteSettings");
        if (result.success && result.data) {
          const data = result.data;
          if (typeof data.openInCurrentTab === "boolean") {
            setOpenInCurrentTab(data.openInCurrentTab);
          }
          if (typeof data.urls === "string") {
            setUrls(data.urls);
          }
          localStorage.setItem("openSiteSettings", JSON.stringify(data));
          setHasLoadedSettings(true);
          return;
        }
      } catch (error) {
        console.error(t("sync:opensite.loadSettingsFailed"), error);
      }
    }
    const cachedSettings = localStorage.getItem("openSiteSettings");
    if (cachedSettings) {
      try {
        const data = JSON.parse(cachedSettings);
        if (typeof data.openInCurrentTab === "boolean") {
          setOpenInCurrentTab(data.openInCurrentTab);
        }
        if (typeof data.urls === "string") {
          setUrls(data.urls);
        }
      } catch (error) {
        console.error(t("sync:opensite.loadCacheFailed"), error);
      }
    }
    setHasLoadedSettings(true);
  };
  reactExports.useEffect(() => {
    if (hasLoadedSettings) {
      saveOpenSiteSettings({ openInCurrentTab, urls });
    }
  }, [openInCurrentTab, urls, hasLoadedSettings]);
  reactExports.useEffect(() => {
    loadOpenSiteSettings();
  }, []);
  const handleBatchOpenUrls = async () => {
    if (!urls.trim()) {
      showWarning(t("sync:opensite.pleaseInputUrl"));
      return;
    }
    setIsOpening(true);
    try {
      const urlList = urls.trim().split("\n").map((url) => url.trim()).filter((url) => url.length > 0).map((url) => {
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          return `https://${url}`;
        }
        return url;
      });
      if (urlList.length === 0) {
        showWarning(t("sync:opensite.noValidUrl"));
        return;
      }
      showInfo(t("sync:opensite.preparingToOpen", { count: urlList.length }));
      if (window.api?.batchOpenUrls) {
        const result = await window.api.batchOpenUrls({
          urls: urlList,
          openInCurrentTab
        });
        if (result?.success) {
          const openMethod = openInCurrentTab ? t("sync:opensite.firstInCurrent") : t("sync:opensite.allInNew");
          showSuccess(t("sync:opensite.openSuccess", { method: openMethod, count: urlList.length }));
          saveOpenSiteSettings({ openInCurrentTab, urls });
          if (result.details) {
          }
        } else {
          showError(result?.message || t("sync:opensite.openFailed"));
        }
      } else {
        showError(t("sync:opensite.featureUnavailable"));
      }
    } catch (error) {
      console.error(t("sync:opensite.openError"), error);
      showError(t("sync:opensite.openError"));
    } finally {
      setIsOpening(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full bg-white flex flex-col justify-start items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch flex flex-col justify-start items-start flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch px-5 py-4 bg-white border-b border-black/10 inline-flex justify-start items-center gap-4 draggable", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-gray-900 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:opensite.title") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-5 h-5 relative overflow-hidden cursor-pointer nodrag",
            onClick: () => {
              window.api?.closeOpensite();
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CloseIcon })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch p-2.5 flex flex-col justify-start items-start gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch h-56 p-2.5 bg-slate-50 rounded-2xl flex flex-col justify-start items-start gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full p-2 rounded-md border border-gray-300 bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            value: urls,
            onChange: (e) => setUrls(e.target.value),
            placeholder: t("sync:opensite.placeholder"),
            className: "flex-1 w-full bg-transparent border-none outline-none  text-gray-900 text-sm font-normal font-['PingFang_SC'] leading-normal placeholder-slate-400 resize-none",
            rows: 8
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: openInCurrentTab,
              onChange: setOpenInCurrentTab,
              style: {
                transform: "scale(0.75)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:opensite.openInCurrentTab") })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch px-5 py-2.5 border-t border-black/10 flex flex-col justify-center items-end gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-items": "2", className: "self-stretch inline-flex justify-end items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-1.5 bg-white rounded-md shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-center items-center gap-1.5 cursor-pointer",
          onClick: () => {
            window.api?.closeOpensite();
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:opensite.cancel") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `px-4 py-1.5 rounded-md outline outline-1 outline-offset-[-1px] flex justify-center items-center gap-1.5 overflow-hidden cursor-pointer ${isOpening ? "bg-gray-300 outline-gray-300 cursor-not-allowed" : "bg-Global-Colors-Navy-400 outline-Global-Colors-Navy-400"}`,
          onClick: isOpening ? void 0 : handleBatchOpenUrls,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `text-center justify-start text-base font-normal font-['PingFang_SC'] leading-normal ${isOpening ? "text-gray-500" : "text-white"}`,
              children: isOpening ? t("sync:opensite.opening") : t("sync:opensite.openButton")
            }
          )
        }
      )
    ] }) })
  ] });
};
export {
  OpenSitePage as default
};
