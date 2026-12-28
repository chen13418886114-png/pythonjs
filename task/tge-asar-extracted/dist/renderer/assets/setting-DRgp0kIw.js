import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { u as useSyncSettings } from "./useSyncSettings-Bb2_-DHm.js";
import { C as CloseIcon } from "./syncclose-4Tdfw-NG.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as TypedInputNumber } from "./index-txMNv08l.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./index-cQfWzaKD.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./isMobile-Cj7BSldQ.js";
import "./useForm-CHF_kg3K.js";
const ShortcutInput = ({
  value,
  onChange,
  placeholder = "按下快捷键组合...",
  className = ""
}) => {
  const [isCapturing, setIsCapturing] = reactExports.useState(false);
  const [currentKeys, setCurrentKeys] = reactExports.useState([]);
  const inputRef = reactExports.useRef(null);
  const handleKeyDown = (e) => {
    if (!isCapturing) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const keys = [];
    if (e.ctrlKey) {
      keys.push("Ctrl");
    }
    if (e.altKey) {
      keys.push("Alt");
    }
    if (e.shiftKey) {
      keys.push("Shift");
    }
    if (e.metaKey) {
      keys.push("Meta");
    }
    const mainKey = e.key;
    if (mainKey && !["Control", "Alt", "Shift", "Meta"].includes(mainKey)) {
      const keyMap = {
        " ": "Space",
        ArrowUp: "Up",
        ArrowDown: "Down",
        ArrowLeft: "Left",
        ArrowRight: "Right",
        Enter: "Return",
        Escape: "Esc"
      };
      const normalizedKey = keyMap[mainKey] || mainKey.toUpperCase();
      keys.push(normalizedKey);
    }
    setCurrentKeys(keys);
  };
  const handleKeyUp = (e) => {
    if (!isCapturing) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (currentKeys.length >= 2) {
      const shortcut = currentKeys.join("+");
      onChange(shortcut);
      setIsCapturing(false);
      setCurrentKeys([]);
      inputRef.current?.blur();
    }
  };
  const handleFocus = () => {
    setIsCapturing(true);
    setCurrentKeys([]);
  };
  const handleBlur = () => {
    setIsCapturing(false);
    setCurrentKeys([]);
  };
  const displayValue = isCapturing ? currentKeys.length > 0 ? currentKeys.join("+") : "等待输入..." : value;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        ref: inputRef,
        value: displayValue,
        placeholder,
        readOnly: true,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onKeyDown: handleKeyDown,
        onKeyUp: handleKeyUp,
        className: `cursor-pointer ${className} ${isCapturing ? "border-blue-500 shadow-sm" : ""}`,
        style: {
          backgroundColor: isCapturing ? "#f0f8ff" : void 0
        }
      }
    ),
    isCapturing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 mt-1 px-2 py-1 bg-blue-50 border border-blue-200 rounded text-xs text-blue-600 whitespace-nowrap z-10", children: "按下快捷键组合（至少需要一个修饰键）" })
  ] });
};
const SyncSettingPage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const { settings, updateSettings, reregisterShortcuts, shortcutErrors, clearShortcutError } = useSyncSettings();
  const handleShortcutChange = (key, value) => {
    clearShortcutError(key);
    updateSettings({ shortcuts: { ...settings.shortcuts, [key]: value } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-[683px] bg-white rounded-2xl shadow-[0px_4px_12px_0px_rgba(0,0,0,0.06)] shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-slate-200/50 flex flex-col overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 bg-white border-b border-black/10 flex justify-start items-center gap-4 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex justify-start items-center gap-1 overflow-hidden draggable", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-gray-900 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:setting.title") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 relative overflow-hidden nodrag cursor-pointer nodrag", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: CloseIcon,
          alt: "",
          onClick: () => {
            window.api.closeSyncSetting();
          }
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "overflow-y-auto",
        style: { height: "34.375rem", maxHeight: "34.375rem", minHeight: "34.375rem" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-20 py-9", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[624px] flex flex-col justify-start items-start gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.syncSwitch") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 inline-flex flex-col justify-center items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.syncKeyboard") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: settings.syncKeyboard,
                    onChange: (checked) => {
                      updateSettings({ syncKeyboard: checked });
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.syncMouseEvents") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-items": "3",
                    "data-layout": "horizontal",
                    className: "flex justify-start items-center gap-4 overflow-hidden",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Checkbox,
                          {
                            checked: settings.syncMouseClick,
                            onChange: (e) => {
                              updateSettings({ syncMouseClick: e.target.checked });
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:setting.click") })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Checkbox,
                          {
                            checked: settings.syncMouseScroll,
                            onChange: (e) => {
                              updateSettings({ syncMouseScroll: e.target.checked });
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:setting.scroll") })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Checkbox,
                          {
                            checked: settings.syncMouseTrace,
                            onChange: (e) => {
                              updateSettings({ syncMouseTrace: e.target.checked });
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:setting.trace") })
                      ] })
                    ]
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 pt-1 flex justify-center items-center gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.simulationOperation") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex flex-col justify-center items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.textInputDelay") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-8 bg-white rounded-md shadow-[0px_0px_0px_2px_rgba(51,102,255,0.20)] outline outline-1 outline-offset-[-1px] outline-blue-600 flex justify-start items-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TypedInputNumber,
                  {
                    min: 1,
                    max: 10,
                    value: settings.textInputDelayMin,
                    onChange: (value) => {
                      updateSettings({ textInputDelayMin: value || 1 });
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:setting.to") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-8 bg-white rounded-md shadow-[0px_0px_0px_2px_rgba(51,102,255,0.20)] outline outline-1 outline-offset-[-1px] outline-blue-600 flex justify-start items-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TypedInputNumber,
                  {
                    min: 1,
                    max: 10,
                    value: settings.textInputDelayMax,
                    onChange: (value) => {
                      updateSettings({ textInputDelayMax: value || 3 });
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:setting.seconds") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.mouseInputDelay") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-8 bg-white rounded-md shadow-[0px_0px_0px_2px_rgba(51,102,255,0.20)] outline outline-1 outline-offset-[-1px] outline-blue-600 flex justify-start items-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TypedInputNumber,
                  {
                    min: 0.1,
                    max: 10,
                    value: settings.mouseInputDelayMin,
                    onChange: (value) => {
                      updateSettings({ mouseInputDelayMin: value || 1 });
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:setting.to") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-8 bg-white rounded-md shadow-[0px_0px_0px_2px_rgba(51,102,255,0.20)] outline outline-1 outline-offset-[-1px] outline-blue-600 flex justify-start items-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TypedInputNumber,
                  {
                    min: 0.1,
                    max: 10,
                    value: settings.mouseInputDelayMax,
                    onChange: (value) => {
                      updateSettings({ mouseInputDelayMax: value || 3 });
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-xs font-normal font-['PingFang_SC'] leading-none", children: t("sync:setting.seconds") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.inputMode") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch flex justify-start items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Radio.Group,
                  {
                    options: [
                      {
                        value: "1",
                        label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.serial") })
                      },
                      {
                        value: "3",
                        label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.parallel") })
                      }
                    ],
                    value: settings.inputMode,
                    onChange: (e) => {
                      updateSettings({ inputMode: e.target.value });
                    }
                  }
                ) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch inline-flex justify-start items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.windowSortOrder") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-start items-center gap-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Radio.Group,
              {
                options: [
                  {
                    value: "1",
                    label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.byStartupOrder") })
                  },
                  {
                    value: "2",
                    label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.byNumberDesc") })
                  },
                  {
                    value: "3",
                    label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.byNumberAsc") })
                  },
                  {
                    value: "4",
                    label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.random") })
                  }
                ],
                value: settings.windowSortOrder,
                onChange: (e) => {
                  updateSettings({ windowSortOrder: e.target.value });
                }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex justify-start items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 pt-2 flex justify-center items-center gap-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 justify-start text-slate-700 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.shortcuts") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex flex-col justify-center items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.startSync") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.startSync,
                      onChange: (value) => handleShortcutChange("startSync", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.startSync && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.startSync })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.stopSync") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.stopSync,
                      onChange: (value) => handleShortcutChange("stopSync", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.stopSync && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.stopSync })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.autoLayout") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.autoLayout,
                      onChange: (value) => handleShortcutChange("autoLayout", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.autoLayout && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.autoLayout })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.toggleClickDelay") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.toggleClickDelay,
                      onChange: (value) => handleShortcutChange("toggleClickDelay", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.toggleClickDelay && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.toggleClickDelay })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.interruptExecution") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.interruptExecution,
                      onChange: (value) => handleShortcutChange("interruptExecution", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.interruptExecution && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.interruptExecution })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.inputSameText") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.inputSameText,
                      onChange: (value) => handleShortcutChange("inputSameText", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.inputSameText && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.inputSameText })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.inputDifferentText") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.inputDifferentText,
                      onChange: (value) => handleShortcutChange("inputDifferentText", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.inputDifferentText && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.inputDifferentText })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-96 inline-flex justify-start items-center gap-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 justify-start text-slate-400 text-sm font-semibold font-['PingFang_SC'] leading-snug", children: t("sync:setting.inputRandomNumber") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShortcutInput,
                    {
                      value: settings.shortcuts.inputRandomNumber,
                      onChange: (value) => handleShortcutChange("inputRandomNumber", value),
                      className: "w-full"
                    }
                  ),
                  shortcutErrors.inputRandomNumber && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs text-red-500", children: shortcutErrors.inputRandomNumber })
                ] })
              ] })
            ] })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-2.5 border-t border-black/10 flex flex-col justify-center items-end gap-2.5 flex-shrink-0 bg-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-items": "2", className: "w-full flex justify-end items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "px-4 py-1.5 bg-white rounded-md shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] outline outline-1 outline-offset-[-1px] outline-slate-300 flex justify-center items-center gap-1.5",
          onClick: () => {
            window.api.closeSyncSetting();
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.cancel") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "px-4 py-1.5 bg-Global-Colors-Navy-400 rounded-md outline outline-1 outline-offset-[-1px] outline-Global-Colors-Navy-400 flex justify-center items-center gap-1.5 overflow-hidden",
          onClick: async () => {
            const result = await reregisterShortcuts();
            if (result?.success) {
              window.api.closeSyncSetting();
            }
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-white text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:setting.save") })
        }
      )
    ] }) })
  ] });
};
export {
  SyncSettingPage as default
};
