import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useSyncSettings } from "./useSyncSettings-Bb2_-DHm.js";
import { C as CloseIcon } from "./syncclose-4Tdfw-NG.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { S as Segmented } from "./index-DQe4xLgO.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as TypedInputNumber } from "./index-txMNv08l.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./isMobile-Cj7BSldQ.js";
const SyncQuestionCircleIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='17'%20viewBox='0%200%2017%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14.8884%208.50016C14.8884%2012.1821%2011.9036%2015.1668%208.22172%2015.1668C4.53982%2015.1668%201.55505%2012.1821%201.55505%208.50016C1.55505%204.81826%204.53982%201.8335%208.22172%201.8335C11.9036%201.8335%2014.8884%204.81826%2014.8884%208.50016ZM8.22172%205.66683C7.80751%205.66683%207.47172%206.00262%207.47172%206.41683C7.47172%206.69297%207.24786%206.91683%206.97172%206.91683C6.69558%206.91683%206.47172%206.69297%206.47172%206.41683C6.47172%205.45033%207.25522%204.66683%208.22172%204.66683C9.18822%204.66683%209.97172%205.45033%209.97172%206.41683C9.97172%206.89072%209.7827%207.32148%209.47703%207.63614C9.41552%207.69946%209.35684%207.75808%209.30087%207.814C9.15698%207.95777%209.03092%208.08372%208.92032%208.22583C8.7743%208.41345%208.72172%208.55134%208.72172%208.66683V9.16683C8.72172%209.44297%208.49786%209.66683%208.22172%209.66683C7.94558%209.66683%207.72172%209.44297%207.72172%209.16683V8.66683C7.72172%208.23004%207.92506%207.87645%208.13117%207.61163C8.28367%207.41569%208.47535%207.22439%208.63091%207.06914C8.67783%207.02231%208.72147%206.97875%208.75975%206.93934C8.89144%206.80379%208.97172%206.62019%208.97172%206.41683C8.97172%206.00262%208.63593%205.66683%208.22172%205.66683ZM8.22172%2011.8335C8.58991%2011.8335%208.88839%2011.535%208.88839%2011.1668C8.88839%2010.7986%208.58991%2010.5002%208.22172%2010.5002C7.85353%2010.5002%207.55505%2010.7986%207.55505%2011.1668C7.55505%2011.535%207.85353%2011.8335%208.22172%2011.8335Z'%20fill='%23101113'/%3e%3c/svg%3e";
const InputPage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const { settings } = useSyncSettings();
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const [inputMode, setInputMode] = reactExports.useState(t("sync:inputMode.different"));
  const [syncStatus, setSyncStatus] = reactExports.useState({
    connected: false,
    connectionCount: 0,
    connections: []
  });
  const [overwriteContent, setOverwriteContent] = reactExports.useState(true);
  const [inputDelay, setInputDelay] = reactExports.useState(true);
  const [delayTime, setDelayTime] = reactExports.useState(500);
  const [isInputting, setIsInputting] = reactExports.useState(false);
  const [randomRange, setRandomRange] = reactExports.useState({ min: "0.001", max: "0.003" });
  const [hasLoadedSettings, setHasLoadedSettings] = reactExports.useState(false);
  const getShortcutKey = () => {
    switch (inputMode) {
      case t("sync:inputMode.different"):
        return settings.shortcuts.inputDifferentText;
      case t("sync:inputMode.same"):
        return settings.shortcuts.inputSameText;
      case t("sync:inputMode.random"):
        return settings.shortcuts.inputRandomNumber;
      default:
        return settings.shortcuts.inputDifferentText;
    }
  };
  const shortcutKey = getShortcutKey();
  const [environments, setEnvironments] = reactExports.useState([]);
  const [sameText, setSameText] = reactExports.useState("");
  const saveSameTextToCache = (text) => {
    localStorage.setItem("batchInputSameText", text || "");
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("batchInputSameText", text || "");
    }
  };
  const saveDifferentTextsToCache = (texts) => {
    localStorage.setItem("batchInputDifferentTexts", JSON.stringify(texts || []));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("batchInputDifferentTexts", texts || []);
    }
  };
  const saveRandomRangeToCache = (range) => {
    localStorage.setItem("batchInputRandomRange", JSON.stringify(range));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("batchInputRandomRange", range);
    }
  };
  const saveInputSettingsToCache = (settings2) => {
    localStorage.setItem("batchInputSettings", JSON.stringify(settings2));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("batchInputSettings", settings2);
    }
  };
  const loadSameTextFromCache = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("batchInputSameText");
        if (result.success && result.data && "text" in result.data && typeof result.data.text === "string") {
          setSameText(result.data.text);
          localStorage.setItem("batchInputSameText", result.data.text);
          return;
        }
      } catch (error) {
        console.error(t("sync:input.loadSameTextFailed"), error);
      }
    }
    const cachedText = localStorage.getItem("batchInputSameText");
    if (cachedText) {
      setSameText(cachedText);
    }
  };
  const loadDifferentTextsFromCache = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("batchInputDifferentTexts");
        if (result.success && result.data && "texts" in result.data && Array.isArray(result.data.texts)) {
          const texts = result.data.texts;
          setEnvironments(
            (prev) => prev.map((env, index) => ({
              ...env,
              text: texts[index] || ""
            }))
          );
          localStorage.setItem("batchInputDifferentTexts", JSON.stringify(texts));
          return;
        }
      } catch (error) {
        console.error(t("sync:input.loadDifferentTextFailed"), error);
      }
    }
    const cachedTexts = localStorage.getItem("batchInputDifferentTexts");
    if (cachedTexts) {
      try {
        const parsedTexts = JSON.parse(cachedTexts);
        if (Array.isArray(parsedTexts)) {
          setEnvironments(
            (prev) => prev.map((env, index) => ({
              ...env,
              text: parsedTexts[index] || ""
            }))
          );
        }
      } catch (error) {
        console.error(t("sync:input.loadDifferentTextFailed"), error);
      }
    }
  };
  const loadRandomRangeFromCache = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("batchInputRandomRange");
        if (result.success && result.data && "min" in result.data && "max" in result.data) {
          const data = result.data;
          setRandomRange({ min: data.min || "", max: data.max || "" });
          localStorage.setItem("batchInputRandomRange", JSON.stringify(result.data));
          return;
        }
      } catch (error) {
        console.error(t("sync:input.loadRandomRangeFailed"), error);
      }
    }
    const cachedRange = localStorage.getItem("batchInputRandomRange");
    if (cachedRange) {
      try {
        const parsedRange = JSON.parse(cachedRange);
        if (parsedRange.min && parsedRange.max) {
          setRandomRange(parsedRange);
        }
      } catch (error) {
        console.error(t("sync:input.loadRandomRangeFailed"), error);
      }
    }
  };
  const loadInputSettingsFromCache = async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("batchInputSettings");
        if (result.success && result.data) {
          const settings2 = result.data;
          if (typeof settings2.overwriteContent === "boolean") {
            setOverwriteContent(settings2.overwriteContent);
          }
          if (typeof settings2.inputDelay === "boolean") {
            setInputDelay(settings2.inputDelay);
          }
          if (typeof settings2.delayTime === "number" && settings2.delayTime > 0) {
            setDelayTime(settings2.delayTime);
          }
          localStorage.setItem("batchInputSettings", JSON.stringify(settings2));
          setHasLoadedSettings(true);
          return;
        }
      } catch (error) {
        console.error(t("sync:input.loadInputSettingsFailed"), error);
      }
    }
    const cachedSettings = localStorage.getItem("batchInputSettings");
    if (cachedSettings) {
      try {
        const parsedSettings = JSON.parse(cachedSettings);
        if (typeof parsedSettings.overwriteContent === "boolean") {
          setOverwriteContent(parsedSettings.overwriteContent);
        }
        if (typeof parsedSettings.inputDelay === "boolean") {
          setInputDelay(parsedSettings.inputDelay);
        }
        if (typeof parsedSettings.delayTime === "number" && parsedSettings.delayTime > 0) {
          setDelayTime(parsedSettings.delayTime);
        }
      } catch (error) {
        console.error(t("sync:input.loadInputSettingsFailed"), error);
      }
    }
    setHasLoadedSettings(true);
  };
  const fetchSyncStatus = async () => {
    try {
      const status = await window.api?.getSyncStatus();
      if (status) {
        setSyncStatus({
          connected: status.connected,
          connectionCount: status.connectionCount,
          connections: []
        });
        const envs = status.connections.map((conn, index) => ({
          id: index,
          name: conn.name || `Env-${index + 1}`,
          text: "",
          isMaster: conn.isMaster || false
        }));
        setEnvironments(envs);
        setTimeout(async () => {
          await loadDifferentTextsFromCache();
        }, 100);
      }
    } catch (error) {
      console.error(t("sync:input.getSyncStatusFailed"), error);
    }
  };
  const updateEnvironmentText = (id, text) => {
    setEnvironments((prev) => {
      const newEnvs = prev.map((env) => env.id === id ? { ...env, text } : env);
      const texts = newEnvs.map((env) => env.text);
      saveDifferentTextsToCache(texts);
      return newEnvs;
    });
  };
  const handlePaste = (id, event) => {
    const pastedText = event.clipboardData.getData("text");
    if (pastedText) {
      const lines = pastedText.split(/\r?\n/).filter((line) => line.trim() !== "");
      const isFirstInput = environments.findIndex((env) => env.id === id) === 0;
      if (lines.length > 1 && isFirstInput) {
        event.preventDefault();
        lines.forEach((line, lineIndex) => {
          if (lineIndex < environments.length) {
            const targetEnv = environments[lineIndex];
            updateEnvironmentText(targetEnv.id, line.trim());
          }
        });
        const assignedCount = Math.min(lines.length, environments.length);
        showSuccess(t("sync:input.autoDistributeSuccess", { count: assignedCount }));
        if (lines.length > environments.length) {
          showWarning(
            t("sync:input.excessLinesWarning", { count: lines.length - environments.length })
          );
        }
      } else {
        setTimeout(() => {
          updateEnvironmentText(id, pastedText.trim());
        }, 10);
      }
    }
  };
  const clearEnvironmentText = (id) => {
    updateEnvironmentText(id, "");
  };
  const handleBatchInput = reactExports.useCallback(async () => {
    if (!syncStatus.connected) {
      showError(t("sync:input.noSyncConnection"));
      return;
    }
    setIsInputting(true);
    try {
      const options = {
        overwrite: overwriteContent,
        delay: 0,
        // 窗口间延迟设为0，因为我们要同时处理所有窗口
        charDelay: inputDelay ? delayTime : 0,
        // 逐字输入延迟
        typeByChar: inputDelay && delayTime > 0
        // 是否启用逐字输入
      };
      let result;
      if (inputMode === t("sync:inputMode.same")) {
        if (!sameText.trim()) {
          showWarning(t("sync:input.pleaseInputText"));
          return;
        }
        result = await window.api?.batchInputSame(sameText, options);
      } else if (inputMode === t("sync:inputMode.different")) {
        const texts = environments.map((env) => env.text);
        const hasText = texts.some((text) => text.trim());
        if (!hasText) {
          showWarning(t("sync:input.pleaseInputAtLeastOne"));
          return;
        }
        result = await window.api?.batchInputDifferent(texts, options);
      } else if (inputMode === t("sync:inputMode.random")) {
        const min = parseFloat(randomRange.min);
        const max = parseFloat(randomRange.max);
        if (isNaN(min) || isNaN(max) || min >= max) {
          showWarning(t("sync:input.pleaseInputValidRange"));
          return;
        }
        result = await window.api?.batchInputRandom(min, max, 10, options);
      }
      if (result?.success) {
        showSuccess(result.message);
      } else {
        showError(result?.message || t("sync:input.inputFailed"));
      }
    } catch (error) {
      console.error(t("sync:input.inputError"), error);
      showError(t("sync:input.inputError"));
    } finally {
      setIsInputting(false);
    }
  }, [
    syncStatus,
    inputMode,
    sameText,
    environments,
    overwriteContent,
    inputDelay,
    delayTime,
    randomRange,
    saveSameTextToCache
  ]);
  reactExports.useEffect(() => {
    if (hasLoadedSettings) {
      const settings2 = {
        overwriteContent,
        inputDelay,
        delayTime
      };
      saveInputSettingsToCache(settings2);
    }
  }, [overwriteContent, inputDelay, delayTime, hasLoadedSettings]);
  reactExports.useEffect(() => {
    const initializePage = async () => {
      await fetchSyncStatus();
      await loadSameTextFromCache();
      await loadRandomRangeFromCache();
      await loadInputSettingsFromCache();
    };
    initializePage();
    if (window.api?.onBatchInputOptions) {
      window.api.onBatchInputOptions((options) => {
        if (options.mode) {
          setInputMode(options.mode);
        }
        if (options.text) {
          setSameText(options.text);
        }
        if (options.autoExecute) {
          setTimeout(() => {
            handleBatchInput();
          }, 500);
        }
      });
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full bg-white flex flex-col justify-start items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch flex flex-col justify-start items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch px-5 py-4 bg-white border-b border-black/10 inline-flex justify-start items-center gap-4 draggable", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-start items-center gap-1 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-gray-900 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:input.title") }),
          syncStatus.connected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-green-600 ml-2", children: t("sync:input.connectedWindows", { count: syncStatus.connectionCount }) }),
          !syncStatus.connected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-red-500 ml-2", children: t("sync:input.notConnected") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-5 h-5 relative overflow-hidden cursor-pointer nodrag",
            onClick: async () => {
              try {
                await window.api?.closeBatchInput();
              } catch (error) {
                console.error("closeBatchInput error:", error);
              }
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: CloseIcon })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch p-2.5 flex flex-col justify-start items-start gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Segmented,
          {
            value: inputMode,
            onChange: setInputMode,
            options: [
              t("sync:inputMode.different"),
              t("sync:inputMode.same"),
              t("sync:inputMode.random")
            ],
            block: true,
            style: {
              height: "2.5rem",
              backgroundColor: "#FFF",
              borderRadius: "0.5rem",
              padding: "0.25rem",
              width: "100%",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "inset 0 1px 2px rgba(0,0,0,0.02), 0 1px 2px rgba(0,0,0,0.04)",
              outline: "1px solid rgba(203, 213, 225, 0.5)",
              outlineOffset: "-1px"
            }
          }
        ),
        inputMode === t("sync:inputMode.different") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "self-stretch h-56 px-2.5 pt-5 pb-2.5 rounded-2xl flex flex-col justify-start items-start gap-2.5",
            style: {
              backgroundColor: "#f8fafc"
              // slate-50 等价的颜色值
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-start gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 px-2.5 pb-2.5 border-b border-black/10 inline-flex justify-start items-center gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:input.environmentName") }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-2.5 pb-2.5 border-b border-black/10 inline-flex justify-start items-center gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-start items-center gap-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 justify-start text-slate-700 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:input.text") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-500 bg-blue-50 px-2 py-1 rounded border border-blue-200", children: t("sync:input.pasteMultilineHint") })
                ] }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto self-stretch", children: environments.map((env) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "self-stretch flex justify-start items-start gap-2.5 mb-2.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 px-2.5 py-2 bg-white rounded-md border-b flex justify-start items-center gap-6 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-800 text-base font-semibold font-['PingFang_SC'] leading-normal", children: env.name }),
                      env.isMaster && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs bg-blue-100 text-blue-600 px-1 rounded", children: t("sync:input.masterBadge") })
                    ] }) }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-2.5 py-2 bg-white rounded-md border border-slate-200 hover:border-blue-300 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-200 transition-all flex justify-start items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-start items-center gap-2 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "text",
                          value: env.text,
                          onChange: (e) => updateEnvironmentText(env.id, e.target.value),
                          onPaste: (e) => handlePaste(env.id, e),
                          placeholder: env.id === environments[0]?.id ? t("sync:input.pasteToDistribute") : t("sync:input.inputForEnv", { name: env.name }),
                          className: "flex-1 bg-transparent border-none outline-none text-slate-800 text-base font-medium font-['PingFang_SC'] leading-normal placeholder-slate-400"
                        }
                      ),
                      env.text && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => clearEnvironmentText(env.id),
                          className: "w-4 h-4 text-slate-400 hover:text-red-500 transition-colors flex-shrink-0",
                          title: t("sync:input.clearInput"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 16 16", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z" }) })
                        }
                      )
                    ] }) })
                  ]
                },
                env.id
              )) })
            ]
          }
        ),
        inputMode === t("sync:inputMode.same") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "self-stretch h-56 p-2.5 rounded-2xl flex flex-col justify-start items-start gap-2.5",
            style: {
              backgroundColor: "#f8fafc"
              // slate-50 等价的颜色值
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col justify-start items-start gap-2.5 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                value: sameText,
                onChange: (e) => {
                  const newText = e.target.value;
                  setSameText(newText);
                  saveSameTextToCache(newText);
                },
                placeholder: t("sync:input.samePlaceholder"),
                className: "flex-1 w-full bg-white rounded-xl border border-black/5 p-4 text-slate-800 text-base font-normal font-['PingFang_SC'] leading-normal placeholder-slate-400 resize-none outline-none focus:border-blue-300 focus:ring-1 focus:ring-blue-200",
                rows: 8
              }
            ) })
          }
        ),
        inputMode === t("sync:inputMode.random") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "self-stretch h-56 p-2.5 rounded-2xl inline-flex flex-col justify-start items-start gap-2.5",
            style: {
              backgroundColor: "#f8fafc"
              // slate-50 等价的颜色值
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-center gap-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-2.5 py-2 bg-white rounded-md border-b flex justify-start items-center gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-start items-center gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    step: "0.0000000001",
                    value: randomRange.min,
                    onChange: (e) => {
                      const newRange = { ...randomRange, min: e.target.value };
                      setRandomRange(newRange);
                      saveRandomRangeToCache(newRange);
                    },
                    className: "bg-transparent border-none outline-none text-slate-800 text-base font-semibold font-['PingFang_SC'] leading-normal w-full",
                    placeholder: "0.001"
                  }
                ) }) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex flex-col justify-start items-start gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-base font-normal font-['PingFang_SC'] leading-normal", children: "-" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-2.5 py-2 bg-white rounded-md border-b flex justify-start items-center gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-start items-center gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    step: "0.0000000001",
                    value: randomRange.max,
                    onChange: (e) => {
                      const newRange = { ...randomRange, max: e.target.value };
                      setRandomRange(newRange);
                      saveRandomRangeToCache(newRange);
                    },
                    className: "bg-transparent border-none outline-none text-slate-800 text-base font-semibold font-['PingFang_SC'] leading-normal w-full",
                    placeholder: "0.003"
                  }
                ) }) }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-xs font-normal font-['PingFang_SC'] leading-normal", children: t("sync:input.decimalSupport") })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              checked: overwriteContent,
              onChange: (e) => setOverwriteContent(e.target.checked)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:input.overwriteContent") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Checkbox, { checked: inputDelay, onChange: (e) => setInputDelay(e.target.checked) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:input.inputDelay") }),
          inputDelay && // <input
          //   type="number"
          //   value={delayTime}
          //   onChange={(e) => setDelayTime(parseInt(e.target.value) || 0)}
          //   className="w-16 h-6 px-2 text-xs border rounded"
          //   min="0"
          //   max="2000"
          //   step="50"
          // />
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TypedInputNumber,
            {
              value: delayTime,
              onChange: (value) => setDelayTime(value || 0),
              min: 0,
              max: 2e3,
              step: 50
            }
          ),
          inputDelay && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-gray-500", children: "ms" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-style": "Bold", className: "w-4 h-4 relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: SyncQuestionCircleIcon,
              className: "cursor-pointer",
              title: t("sync:input.typewriterMode")
            }
          ) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch px-5 py-2.5 border-t border-black/10 flex flex-col justify-center items-end gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-items": "2", className: "self-stretch inline-flex justify-end items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-1.5 bg-white rounded-md shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-center items-center gap-1.5 cursor-pointer",
          onClick: async () => {
            try {
              await window.api?.closeBatchInput();
            } catch (error) {
              console.error("Cancel closeBatchInput error:", error);
            }
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("common:cancel") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `px-4 py-1.5 rounded-md outline outline-1 outline-offset-[-1px] flex justify-center items-center gap-1.5 overflow-hidden cursor-pointer ${isInputting || !syncStatus.connected ? "bg-gray-300 outline-gray-300 cursor-not-allowed" : "bg-Global-Colors-Navy-400 outline-Global-Colors-Navy-400"}`,
          onClick: isInputting || !syncStatus.connected ? void 0 : handleBatchInput,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `text-center justify-start text-base font-normal font-['PingFang_SC'] leading-normal ${isInputting || !syncStatus.connected ? "text-gray-500" : "text-white"}`,
              children: isInputting ? t("sync:input.inputing") : t("sync:input.inputButton") + `(${shortcutKey})`
            }
          )
        }
      )
    ] }) })
  ] });
};
export {
  InputPage as default
};
