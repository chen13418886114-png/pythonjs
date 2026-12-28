import { r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
const defaultSettings = {
  syncKeyboard: true,
  syncMouseClick: true,
  syncMouseScroll: true,
  syncMouseTrace: true,
  textInputDelayMin: 1,
  textInputDelayMax: 3,
  mouseInputDelayMin: 1,
  mouseInputDelayMax: 3,
  inputMode: "1",
  windowSortOrder: "1",
  shortcuts: {
    startSync: "CommandOrControl+Alt+S",
    stopSync: "CommandOrControl+Alt+T",
    autoLayout: "CommandOrControl+Alt+Z",
    toggleClickDelay: "CommandOrControl+Alt+E",
    interruptExecution: "CommandOrControl+Alt+X",
    inputSameText: "CommandOrControl+Alt+L",
    inputDifferentText: "CommandOrControl+Alt+D",
    inputRandomNumber: "CommandOrControl+Alt+R"
  }
};
let globalShortcutsRegistered = false;
let hookInstanceCount = 0;
let lastRegistrationTime = 0;
let currentShortcutsHash = "";
const getShortcutsHash = (shortcuts) => {
  return JSON.stringify(shortcuts);
};
const useSyncSettings = () => {
  const [settings, setSettings] = reactExports.useState(defaultSettings);
  const [hasLoadedSettings, setHasLoadedSettings] = reactExports.useState(false);
  const [isRegistered, setIsRegistered] = reactExports.useState(false);
  const [shortcutErrors, setShortcutErrors] = reactExports.useState({});
  const clearShortcutError = reactExports.useCallback((key) => {
    setShortcutErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  }, []);
  reactExports.useEffect(() => {
    hookInstanceCount++;
    return () => {
      hookInstanceCount--;
    };
  }, []);
  const saveSettingsToCache = reactExports.useCallback((newSettings) => {
    localStorage.setItem("syncSettings", JSON.stringify(newSettings));
    if (window.api?.saveCacheToFile) {
      window.api.saveCacheToFile("syncSettings", newSettings);
    }
  }, []);
  const loadSettingsFromCache = reactExports.useCallback(async () => {
    if (window.api?.loadCacheFromFile) {
      try {
        const result = await window.api.loadCacheFromFile("syncSettings");
        if (result.success && result.data) {
          setSettings(result.data);
          localStorage.setItem("syncSettings", JSON.stringify(result.data));
          setHasLoadedSettings(true);
          return;
        }
      } catch (error) {
        console.error("从文件加载同步设置缓存失败:", error);
      }
    }
    const cachedSettings = localStorage.getItem("syncSettings");
    if (cachedSettings) {
      try {
        const parsedSettings = JSON.parse(cachedSettings);
        setSettings({ ...defaultSettings, ...parsedSettings });
      } catch (error) {
        console.error("加载同步设置缓存失败:", error);
        setSettings(defaultSettings);
      }
    }
    setHasLoadedSettings(true);
  }, []);
  const updateSettings = reactExports.useCallback(
    (newSettings) => {
      setSettings((prev) => {
        const updated = { ...prev, ...newSettings };
        if (hasLoadedSettings) {
          saveSettingsToCache(updated);
        }
        return updated;
      });
    },
    [hasLoadedSettings, saveSettingsToCache]
  );
  const registerShortcuts = reactExports.useCallback(async () => {
    if (!window.api?.registerGlobalShortcuts) {
      return { success: false, errors: {} };
    }
    const shortcutsHash = getShortcutsHash(settings.shortcuts);
    const now = Date.now();
    const shortcutMappings = {};
    const actionForShortcut = {};
    if (settings.shortcuts.startSync && settings.shortcuts.startSync.trim()) {
      shortcutMappings[settings.shortcuts.startSync] = "startSync";
      actionForShortcut[settings.shortcuts.startSync] = "startSync";
    }
    if (settings.shortcuts.stopSync && settings.shortcuts.stopSync.trim()) {
      shortcutMappings[settings.shortcuts.stopSync] = "stopSync";
      actionForShortcut[settings.shortcuts.stopSync] = "stopSync";
    }
    if (settings.shortcuts.autoLayout && settings.shortcuts.autoLayout.trim()) {
      shortcutMappings[settings.shortcuts.autoLayout] = "autoLayout";
      actionForShortcut[settings.shortcuts.autoLayout] = "autoLayout";
    }
    if (settings.shortcuts.toggleClickDelay && settings.shortcuts.toggleClickDelay.trim()) {
      shortcutMappings[settings.shortcuts.toggleClickDelay] = "toggleClickDelay";
      actionForShortcut[settings.shortcuts.toggleClickDelay] = "toggleClickDelay";
    }
    if (settings.shortcuts.interruptExecution && settings.shortcuts.interruptExecution.trim()) {
      shortcutMappings[settings.shortcuts.interruptExecution] = "interruptExecution";
      actionForShortcut[settings.shortcuts.interruptExecution] = "interruptExecution";
    }
    if (settings.shortcuts.inputSameText && settings.shortcuts.inputSameText.trim()) {
      shortcutMappings[settings.shortcuts.inputSameText] = "inputSameText";
      actionForShortcut[settings.shortcuts.inputSameText] = "inputSameText";
    }
    if (settings.shortcuts.inputDifferentText && settings.shortcuts.inputDifferentText.trim()) {
      shortcutMappings[settings.shortcuts.inputDifferentText] = "inputDifferentText";
      actionForShortcut[settings.shortcuts.inputDifferentText] = "inputDifferentText";
    }
    if (settings.shortcuts.inputRandomNumber && settings.shortcuts.inputRandomNumber.trim()) {
      shortcutMappings[settings.shortcuts.inputRandomNumber] = "inputRandomNumber";
      actionForShortcut[settings.shortcuts.inputRandomNumber] = "inputRandomNumber";
    }
    if (globalShortcutsRegistered && currentShortcutsHash === shortcutsHash && now - lastRegistrationTime < 1e3) {
      return { success: true, errors: {} };
    }
    try {
      const result = await window.api.registerGlobalShortcuts(
        shortcutMappings
      );
      const errors = {};
      let hasSuccess = false;
      const resolveActionKey = (shortcut, entry) => {
        if (entry?.action && entry.action in settings.shortcuts) {
          return entry.action;
        }
        return actionForShortcut[shortcut];
      };
      if (result?.results && Object.keys(result.results).length > 0) {
        Object.entries(result.results).forEach(([shortcut, entry]) => {
          const actionKey = resolveActionKey(shortcut, entry);
          if (entry.success) {
            hasSuccess = true;
          } else if (actionKey) {
            errors[actionKey] = entry.error || entry.message || "注册失败，快捷键可能已被其他应用占用";
          }
        });
      } else if (result?.success === false) {
        Object.values(actionForShortcut).forEach((actionKey) => {
          errors[actionKey] = result?.message || "注册失败，快捷键可能已被其他应用占用";
        });
      } else if (Object.keys(actionForShortcut).length === 0) {
        hasSuccess = true;
      } else if (result?.success) {
        hasSuccess = true;
      }
      setShortcutErrors(errors);
      const attemptedAny = Object.keys(actionForShortcut).length > 0;
      const hasRegistered = attemptedAny ? hasSuccess : false;
      const registeredSuccessfully = attemptedAny ? hasSuccess : true;
      setIsRegistered(hasRegistered);
      globalShortcutsRegistered = hasRegistered;
      if (hasRegistered) {
        lastRegistrationTime = now;
        currentShortcutsHash = shortcutsHash;
        console.log("快捷键注册成功:", result?.message);
      } else {
        console.error("快捷键注册失败:", result?.message || result?.error);
      }
      return {
        success: registeredSuccessfully && Object.keys(errors).length === 0,
        errors,
        rawResult: result
      };
    } catch (error) {
      console.error("注册快捷键失败:", error);
      const errors = {};
      Object.values(actionForShortcut).forEach((actionKey) => {
        errors[actionKey] = "注册失败，请稍后再试";
      });
      setShortcutErrors(errors);
      setIsRegistered(false);
      globalShortcutsRegistered = false;
      return { success: false, errors };
    }
  }, [settings.shortcuts]);
  const unregisterShortcuts = reactExports.useCallback(async () => {
    if (!window.api?.unregisterGlobalShortcuts || !isRegistered || !globalShortcutsRegistered) {
      return;
    }
    try {
      await window.api.unregisterGlobalShortcuts();
      setIsRegistered(false);
      globalShortcutsRegistered = false;
    } catch (error) {
      console.error("取消注册快捷键失败:", error);
    }
  }, [isRegistered]);
  const reregisterShortcuts = reactExports.useCallback(async () => {
    if (isRegistered && globalShortcutsRegistered) {
      await unregisterShortcuts();
    }
    return await registerShortcuts();
  }, [isRegistered, unregisterShortcuts, registerShortcuts]);
  reactExports.useEffect(() => {
    loadSettingsFromCache();
  }, [loadSettingsFromCache]);
  reactExports.useEffect(() => {
    if (hasLoadedSettings) {
      console.log("设置已加载，快捷键由主进程管理");
    }
  }, [hasLoadedSettings, registerShortcuts]);
  reactExports.useEffect(() => {
    if (hasLoadedSettings) {
      console.log("快捷键设置已更新，需要调用 reregisterShortcuts 来应用");
    }
  }, [settings.shortcuts, hasLoadedSettings, registerShortcuts]);
  reactExports.useEffect(() => {
    return () => {
      if (hookInstanceCount === 1 && isRegistered && globalShortcutsRegistered) {
        unregisterShortcuts();
      }
    };
  }, [isRegistered, unregisterShortcuts]);
  return {
    settings,
    updateSettings,
    hasLoadedSettings,
    isRegistered,
    shortcutErrors,
    clearShortcutError,
    registerShortcuts,
    unregisterShortcuts,
    reregisterShortcuts
  };
};
export {
  useSyncSettings as u
};
