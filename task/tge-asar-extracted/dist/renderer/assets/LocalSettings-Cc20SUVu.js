import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { c as clearIcon } from "./Clear-Chj1u8V5.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { b as useTranslation, B as Button, M as Modal, dY as getRecentVersions, n as getLastVersions } from "./index-DIDChr1b.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as TypedInputNumber } from "./index-txMNv08l.js";
import { S as Select } from "./index-DEVh_icG.js";
import { P as Progress } from "./progress-D1Q7e0aZ.js";
import { D as Divider } from "./index-B915llSv.js";
import { p as CONSOLE_MESSAGE_STYLES, q as CUSTOM_ENV_LOGO_STYLES, L as LINE_SWITCH_STYLES, r as LOCAL_NETWORK_CHECK_STYLES, P as PASTE_SIMULATION_STYLES, s as SERVICE_AGREEMENT_STYLES, t as SYSTEM_ERROR_SETTING_STYLES, V as VERSION_SETTING_STYLES, n as CONTAINER_STYLES, o as SIDEBAR_STYLES } from "./index-1b_N8ZmM.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { a as Slider } from "./index-jWjBL2Ac.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { U as UserAgreement } from "./UserAgreement-CJFpdO3k.js";
import { P as PrivacyPolicy } from "./PrivacyPolicy-FClQwB-9.js";
import { p as purify } from "./purify.es-CkA_R0qX.js";
import { b as Space } from "./index-WcdP_fil.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { u as useLocalSettingsStore } from "./useLocalSettingsStore-BQFBuq7E.js";
import { S as Spin } from "./index-BvCFar_K.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./index-cQfWzaKD.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./isMobile-Cj7BSldQ.js";
import "./zh_CN-Byg1xr3R.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./Captch-Cs_KZsGW.js";
import "./Search-A-BFSVa_eq.js";
import "./index-PVvyzL73.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./Breadcrumb-CeHzzQqZ.js";
import "./useForm-CHF_kg3K.js";
const filesIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='20'%20viewBox='0%200%2021%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='files'%3e%3cpath%20id='Union'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.22092%202.98228C3.22092%202.88135%203.30274%202.79953%203.40367%202.79953H8.34157L10.3263%205.18124C10.4583%205.33957%2010.6537%205.43111%2010.8598%205.43111H18.316C18.4169%205.43111%2018.4987%205.51292%2018.4987%205.61386V17.0174C18.4987%2017.1183%2018.4169%2017.2001%2018.316%2017.2001H3.40367C3.30273%2017.2001%203.22092%2017.1183%203.22092%2017.0174V2.98228ZM3.40367%201.41064C2.53568%201.41064%201.83203%202.11429%201.83203%202.98228V17.0174C1.83203%2017.8854%202.53568%2018.589%203.40367%2018.589H18.316C19.184%2018.589%2019.8876%2017.8854%2019.8876%2017.0174V5.61386C19.8876%204.74586%2019.184%204.04222%2018.316%204.04222H11.1851L9.20031%201.66052C9.06837%201.50219%208.87292%201.41064%208.66683%201.41064H3.40367ZM10.8594%2015.0802C10.4759%2015.0802%2010.1649%2014.7692%2010.1649%2014.3857L10.1649%209.92358L8.71858%2011.3683C8.44723%2011.6394%208.00753%2011.6391%207.73648%2011.3678C7.46544%2011.0964%207.46568%2010.6567%207.73703%2010.3857L10.3316%207.794C10.459%207.64521%2010.6482%207.55092%2010.8594%207.55092C10.8652%207.55092%2010.8709%207.55099%2010.8767%207.55113C11.0495%207.55468%2011.2212%207.62234%2011.3531%207.7541L13.9817%2010.3798C14.2531%2010.6509%2014.2533%2011.0905%2013.9823%2011.3619C13.7112%2011.6332%2013.2715%2011.6335%2013.0002%2011.3624L11.5538%209.9177V14.3857C11.5538%2014.7692%2011.2429%2015.0802%2010.8594%2015.0802Z'%20fill='%23222B45'/%3e%3c/g%3e%3c/svg%3e";
const folderIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='20'%20viewBox='0%200%2021%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='file'%3e%3cpath%20id='Vector'%20d='M19.0795%2017.2461H3.17436C2.74957%2017.2461%202.40625%2016.9408%202.40625%2016.563V5.40963C2.40625%205.03187%202.74957%204.72656%203.17436%204.72656H19.0795C19.5043%204.72656%2019.8477%205.03187%2019.8477%205.40963V16.563C19.8477%2016.9391%2019.5024%2017.2461%2019.0795%2017.2461Z'%20fill='%23FFF1C2'/%3e%3cpath%20id='Vector_2'%20d='M11.1367%208.02734H2.40625V4.10879C2.40625%203.68354%202.74996%203.33984%203.17521%203.33984H9.15021C9.49006%203.33984%209.78908%203.56121%209.88617%203.88742L11.1367%208.02734Z'%20fill='%23FFA940'/%3e%3cpath%20id='Vector_3'%20d='M19.0796%2017.2461H3.17436C2.74957%2017.2461%202.40625%2016.9027%202.40625%2016.4779V6.54945C2.40625%206.12461%202.74957%205.78125%203.17436%205.78125H19.0796C19.5043%205.78125%2019.8477%206.12461%2019.8477%206.54945V16.4779C19.8477%2016.9008%2019.5024%2017.2461%2019.0796%2017.2461Z'%20fill='%23FFC94D'/%3e%3c/g%3e%3c/svg%3e";
const cacheFileIcon = "" + new URL("CacheFile-DLSp_R4k.png", import.meta.url).href;
const CacheManageSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  const message = useAntdMessage();
  const [isOpen, setisOpen] = reactExports.useState(false);
  const [clearOpen, setClearOpen] = reactExports.useState(false);
  const [, setPendingAutoClear] = reactExports.useState(false);
  const [folderSize, setFolderSize] = reactExports.useState(0);
  const [diskFreeMB, setDiskFreeMB] = reactExports.useState(0);
  const [diskTotalMB, setDiskTotalMB] = reactExports.useState(0);
  const [isNetworkPath, setIsNetworkPath] = reactExports.useState(false);
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [repairLoading, setRepairLoading] = reactExports.useState(false);
  const [cacheProgress, setCacheProgress] = reactExports.useState(null);
  const [autoClearValueInput, setAutoClearValueInput] = reactExports.useState(value?.autoClearValue || 0);
  const [autoClearUnitInput, setAutoClearUnitInput] = reactExports.useState(
    value?.autoClearUnit || "day"
  );
  const [diskFreeLimitInput, setDiskFreeLimitInput] = reactExports.useState(value?.diskFreeLimitGB || 0);
  reactExports.useEffect(() => {
    if (!value) return;
    setAutoClearValueInput(value.autoClearValue || 0);
    setAutoClearUnitInput(value.autoClearUnit || "day");
  }, [value?.autoClearValue, value?.autoClearUnit]);
  reactExports.useEffect(() => {
    if (!value) return;
    setDiskFreeLimitInput(value.diskFreeLimitGB || 0);
  }, [value?.diskFreeLimitGB]);
  reactExports.useEffect(() => {
    if (!value?.filePath) return;
    getFoladSize();
  }, [value?.filePath]);
  reactExports.useEffect(() => {
    const removeListener = window.api.onCacheOperationProgress((data) => {
      setCacheProgress(data);
      if (data.status === "done" || data.status === "error") {
        setTimeout(() => setCacheProgress(null), 2e3);
      }
    });
    return () => {
      removeListener();
    };
  }, []);
  if (!value) {
    return null;
  }
  const handleAutoClearChange = (e) => {
    if (e.target.checked) {
      setPendingAutoClear(true);
      setClearOpen(true);
    } else {
      onChange({ ...value, autoClear: false });
    }
  };
  const handleBlur = () => {
    let nextValue = autoClearValueInput;
    if (value.autoClear) {
      if (!nextValue || nextValue < 1) {
        nextValue = 1;
        setAutoClearValueInput(1);
      }
    }
    if (nextValue !== value.autoClearValue || autoClearUnitInput !== value.autoClearUnit) {
      onChange({
        ...value,
        autoClearValue: nextValue,
        autoClearUnit: autoClearUnitInput
      });
    }
  };
  const handlePressEnter = () => {
    handleBlur();
  };
  const handleDiskFreeLimitBlur = () => {
    let nextValue = diskFreeLimitInput;
    if (!nextValue || nextValue < 0) {
      nextValue = 0;
      setDiskFreeLimitInput(0);
    }
    const normalized = Math.round(nextValue * 10) / 10;
    const current = Math.round(value.diskFreeLimitGB * 10) / 10;
    if (normalized !== current) {
      onChange({ ...value, diskFreeLimitGB: normalized });
    }
  };
  const handleDiskFreeLimitPressEnter = () => {
    handleDiskFreeLimitBlur();
  };
  const handleSelectFolder = async () => {
    try {
      const result = await window.api.selectFolder();
      if (result.success && result.path) {
        const maybePromise = onChange({
          ...value,
          oldFilePath: value.filePath,
          filePath: result.path
        });
        if (maybePromise && typeof maybePromise.then === "function") {
          await maybePromise;
        }
        Modal.confirm({
          title: t("settings:local.cachePathChangeRepairTitle"),
          content: t("settings:local.cachePathChangeRepairDesc"),
          okText: t("settings:local.dataRepair"),
          cancelText: t("common:buttons.cancel"),
          onOk: handleRepairData
        });
      } else {
      }
    } catch (error) {
      console.error("选择文件夹出错:", error);
    }
  };
  const getFoladSize = async () => {
    const [sizeRes, diskRes] = await Promise.all([
      window.api.getFolderSize(value.filePath),
      window.api.getDiskSpace(value.filePath)
    ]);
    if (sizeRes.success) {
      setFolderSize(sizeRes.size);
    }
    if (diskRes.success) {
      setDiskFreeMB(diskRes.freeMB);
      setDiskTotalMB(diskRes.totalMB);
      setIsNetworkPath(!!diskRes.isNetworkPath);
    }
  };
  const deleteCachePathSize = async () => {
    setConfirmLoading(true);
    try {
      const res = await window.api.deleteCachePathSize(value.filePath);
      if (res.success) {
        const data = res.data;
        const deletedCount = data?.deleted?.length ?? 0;
        const skippedCount = data?.skipped?.length ?? 0;
        if (skippedCount > 0) {
          showSuccess(
            t("settings:local.deleteCacheSkipInUse", {
              deleted: deletedCount,
              skipped: skippedCount
            })
          );
        } else {
          showSuccess(t("settings:local.deleteCacheSuccess"));
        }
      } else {
        showError(res.message || t("settings:local.deleteCacheFailed"));
      }
    } catch {
      showError(t("settings:local.deleteCacheFailed"));
    } finally {
      setConfirmLoading(false);
      setisOpen(false);
    }
  };
  const handleRepairData = async () => {
    setRepairLoading(true);
    try {
      const res = await window.api.repairCacheData();
      if (res.success) {
        showSuccess(res.message || t("settings:local.dataRepairSuccess"));
        if (res.details && res.details.length > 0) {
          message.info(
            `修复详情: ${res.details.slice(0, 3).join("; ")}${res.details.length > 3 ? "..." : ""}`
          );
        }
      } else {
        showError(res.message || t("settings:local.dataRepairFailed"));
      }
    } catch (e) {
      console.error("数据修复出错:", e);
      showError(t("settings:local.dataRepairFailed"));
    } finally {
      setRepairLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "1.25rem",
        // 20px
        flex: "1 0 0"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.25rem"
              // 4px
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: '"PingFang SC"',
                  fontSize: "1.125rem",
                  // 18px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:local.cacheManageTitle")
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "1rem 1.25rem",
              // 16px 20px
              borderRadius: "0.5rem",
              // 8px
              background: "var(--Basic_light-1, #F7F9FC)",
              width: "100%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    color: "var(--Basic_light-7, #222B45)",
                    fontFamily: "PingFang SC",
                    fontSize: "1.125rem",
                    // 18px
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "1.5rem"
                    // 24px
                  },
                  children: t("settings:local.regularCleanup")
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "text",
                  style: {
                    borderRadius: "0.625rem",
                    // 10px
                    border: "1px solid #C5C5C5",
                    background: "var(--White, #FFF)",
                    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
                    // 0px 0px 0px 2px
                    color: "var(--Basic_light-6, #2E3A59)",
                    textAlign: "center",
                    fontFamily: '"PingFang SC"',
                    fontSize: "1rem",
                    // 16px
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 42
                  },
                  onClick: () => {
                    setisOpen(true);
                    getFoladSize();
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: clearIcon,
                        style: {
                          width: "1.25rem",
                          // 20px
                          height: "1.25rem"
                          // 20px
                        }
                      }
                    ),
                    t("settings:local.clearImmediately")
                  ]
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              height: "10.125rem",
              // 162px
              padding: "1rem 1.25rem",
              // 16px 20px
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "1.25rem",
              // 20px
              alignSelf: "stretch",
              justifyContent: "space-between",
              borderRadius: "0.5rem",
              // 8px
              background: "var(--Basic_light-1, #F7F9FC)",
              width: "100%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    color: "var(--Basic_light-7, #222B45)",
                    fontFamily: "PingFang SC",
                    fontSize: "1.125rem",
                    // 18px
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "1.5rem"
                    // 24px
                  },
                  children: t("settings:local.defaultCacheLocation")
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1.25rem",
                    // 20px
                    alignSelf: "stretch"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        style: {
                          borderRadius: "0.5rem",
                          // 8px
                          border: "1px solid var(--Basic_light-4, #C5CEE0)",
                          background: "#FFF",
                          color: "var(--Basic_light-5, #8F9BB3)",
                          fontFamily: '"PingFang SC"',
                          fontSize: "1rem",
                          // 16px
                          fontStyle: "normal",
                          fontWeight: 400,
                          lineHeight: "1.5rem",
                          // 24px
                          height: 42
                        },
                        value: value?.filePath
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "1rem"
                          // 16px
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              type: "text",
                              style: {
                                borderRadius: "0.625rem",
                                // 10px
                                border: "1px solid #C5C5C5",
                                background: "var(--White, #FFF)",
                                boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
                                // 0px 0px 0px 2px
                                color: "var(--Basic_light-6, #2E3A59)",
                                textAlign: "center",
                                fontFamily: '"PingFang SC"',
                                fontSize: "1rem",
                                // 16px
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "1.5rem",
                                // 24px
                                height: "2.625rem",
                                // 42px
                                minWidth: "8rem"
                                // 128px
                              },
                              onClick: handleSelectFolder,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "img",
                                  {
                                    src: filesIcon,
                                    style: {
                                      width: "1.25rem",
                                      // 20px
                                      height: "1.25rem"
                                      // 20px
                                    }
                                  }
                                ),
                                t("settings:local.changePath")
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              type: "text",
                              style: {
                                borderRadius: "0.625rem",
                                // 10px
                                border: "1px solid #C5C5C5",
                                background: "var(--White, #FFF)",
                                boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
                                // 0px 0px 0px 2px
                                color: "var(--Basic_light-6, #2E3A59)",
                                textAlign: "center",
                                fontFamily: '"PingFang SC"',
                                fontSize: "1rem",
                                // 16px
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "1.5rem",
                                // 24px
                                height: "2.625rem",
                                // 42px
                                width: "8rem"
                                // 128px
                              },
                              onClick: async () => {
                                await window.api.openFolder(value.filePath);
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "img",
                                  {
                                    src: folderIcon,
                                    style: {
                                      width: "1.25rem",
                                      // 20px
                                      height: "1.25rem"
                                      // 20px
                                    }
                                  }
                                ),
                                t("settings:local.openFile")
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6875rem"
                    // 11px
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem"
                          // 12px
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Checkbox, { checked: value?.autoClear, onChange: handleAutoClearChange, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              color: "var(--Basic_light-10, #101426)",
                              fontFamily: '"PingFang SC"',
                              fontSize: "1rem",
                              // 16px
                              fontStyle: "normal",
                              fontWeight: 500,
                              lineHeight: "1.5rem"
                              // 24px
                            },
                            children: t("settings:local.autoCleanup")
                          }
                        ) })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "0.6875rem"
                          // 11px
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            TypedInputNumber,
                            {
                              disabled: !value?.autoClear,
                              value: autoClearValueInput,
                              onChange: (val) => {
                                if (val !== null) {
                                  setAutoClearValueInput(val);
                                }
                              },
                              onBlur: handleBlur,
                              onPressEnter: handlePressEnter,
                              style: { width: "3.5625rem" },
                              min: 1
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Select,
                            {
                              disabled: !value?.autoClear,
                              value: autoClearUnitInput,
                              onChange: (val) => {
                                setAutoClearUnitInput(val);
                                if (value?.autoClear) {
                                  onChange({
                                    ...value,
                                    autoClearValue: value.autoClearValue,
                                    autoClearUnit: val
                                  });
                                }
                              },
                              style: { width: "5rem" },
                              options: [
                                { value: "hour", label: t("settings:local.hoursAgo") },
                                { value: "day", label: t("settings:local.daysAgo") }
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "1rem 1.25rem",
              // 16px 20px
              borderRadius: "0.5rem",
              // 8px
              background: "var(--Basic_light-1, #F7F9FC)",
              width: "100%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    color: "var(--Basic_light-7, #222B45)",
                    fontFamily: "PingFang SC",
                    fontSize: "1.125rem",
                    // 18px
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "1.5rem"
                    // 24px
                  },
                  children: [
                    t("settings:local.dataMigration"),
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          color: "var(--Global-Colors-Navy-400, #5050FA)",
                          fontFamily: '"PingFang SC"',
                          fontSize: "1.125rem",
                          // 18px
                          fontStyle: "normal",
                          fontWeight: 600,
                          lineHeight: "1.5rem",
                          // 24px
                          textDecorationLine: "underline",
                          textDecorationStyle: "solid",
                          textDecorationSkipInk: "none",
                          textDecorationThickness: "auto",
                          textUnderlineOffset: "auto",
                          textUnderlinePosition: "from-font",
                          cursor: "pointer"
                        },
                        children: t("settings:local.dataRepair")
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "text",
                  loading: repairLoading,
                  onClick: handleRepairData,
                  style: {
                    borderRadius: "0.625rem",
                    // 10px
                    border: "1px solid #C5C5C5",
                    background: "var(--White, #FFF)",
                    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
                    // 0px 0px 0px 2px
                    color: "var(--Basic_light-6, #2E3A59)",
                    textAlign: "center",
                    fontFamily: '"PingFang SC"',
                    fontSize: "1rem",
                    // 16px
                    fontStyle: "normal",
                    fontWeight: 600,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 42
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: clearIcon,
                        style: {
                          width: "1.25rem",
                          // 20px
                          height: "1.25rem"
                          // 20px
                        }
                      }
                    ),
                    repairLoading ? t("settings:local.repairing") : t("settings:local.dataRepair")
                  ]
                }
              ) })
            ]
          }
        ),
        cacheProgress && cacheProgress.total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              padding: "1rem 1.25rem",
              borderRadius: "0.5rem",
              background: "var(--Basic_light-1, #F7F9FC)",
              width: "100%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    color: "var(--Basic_light-7, #222B45)",
                    fontFamily: "PingFang SC",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    lineHeight: "1.375rem"
                  },
                  children: cacheProgress.type === "delete-progress" ? t("settings:local.deletingCache") : t("settings:local.migratingData")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Progress,
                {
                  percent: Math.round(cacheProgress.current / cacheProgress.total * 100),
                  status: cacheProgress.status === "error" ? "exception" : cacheProgress.status === "done" ? "success" : "active",
                  strokeColor: "var(--Global-Colors-Navy-400, #5050FA)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    color: "var(--Basic_light-5, #8F9BB3)",
                    fontFamily: '"PingFang SC"',
                    fontSize: "0.75rem",
                    lineHeight: "1.125rem"
                  },
                  children: cacheProgress.currentFolder ? `${cacheProgress.current} / ${cacheProgress.total} - ${cacheProgress.currentFolder}` : `${cacheProgress.current} / ${cacheProgress.total}`
                }
              )
            ]
          }
        ),
        (diskTotalMB > 0 || isNetworkPath) && (() => {
          const usedMB = diskTotalMB - diskFreeMB;
          const cachePercent = Math.min(folderSize / diskTotalMB * 100, 100);
          const usedPercent = Math.min(usedMB / diskTotalMB * 100, 100);
          const toGB = (mb) => (mb / 1024).toFixed(2) + "GB";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                padding: "1rem 1.25rem",
                borderRadius: "0.5rem",
                background: "var(--Basic_light-1, #F7F9FC)",
                width: "100%"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      color: "var(--Basic_light-7, #222B45)",
                      fontFamily: '"PingFang SC"',
                      fontSize: "1.125rem",
                      fontWeight: 600,
                      lineHeight: "1.5rem"
                    },
                    children: isNetworkPath ? t("settings:local.networkPathSpace") : t("settings:local.diskFreeSpace")
                  }
                ),
                isNetworkPath ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--Basic_light-5, #8F9BB3)",
                      fontSize: "0.875rem",
                      fontFamily: '"PingFang SC"'
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("settings:local.networkPathTip") })
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.75rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          position: "relative",
                          flex: 1,
                          height: "0.5rem",
                          borderRadius: "6.25rem",
                          overflow: "hidden",
                          background: "var(--Basic_light-3, #EDF1F7)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: 0,
                                top: 0,
                                height: "100%",
                                width: `${usedPercent}%`,
                                background: "var(--Global-Colors-Navy-400, #5050FA)",
                                opacity: 0.3,
                                borderRadius: "6.25rem"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: 0,
                                top: 0,
                                height: "100%",
                                width: `${cachePercent}%`,
                                background: "var(--Global-Colors-Navy-400, #5050FA)",
                                borderRadius: "6.25rem"
                              }
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          flexShrink: 0,
                          color: "var(--Basic_light-6, #2E3A59)",
                          fontFamily: '"PingFang SC"',
                          fontSize: "0.875rem",
                          fontWeight: 400,
                          lineHeight: "1.375rem"
                        },
                        children: [
                          toGB(usedMB),
                          " / ",
                          toGB(diskTotalMB)
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "0.625rem",
                                height: "0.625rem",
                                borderRadius: "0.125rem",
                                background: "var(--Global-Colors-Navy-400, #5050FA)",
                                flexShrink: 0
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "0.875rem",
                                color: "var(--Basic_light-6, #2E3A59)",
                                fontFamily: '"PingFang SC"'
                              },
                              children: t("settings:local.cacheSizeLabel", {
                                size: (folderSize / 1024).toFixed(2)
                              })
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "0.625rem",
                                height: "0.625rem",
                                borderRadius: "0.125rem",
                                background: "var(--Global-Colors-Navy-400, #5050FA)",
                                opacity: 0.3,
                                flexShrink: 0
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "0.875rem",
                                color: "var(--Basic_light-6, #2E3A59)",
                                fontFamily: '"PingFang SC"'
                              },
                              children: t("settings:local.usedSizeLabel", { size: toGB(usedMB) })
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "0.625rem",
                                height: "0.625rem",
                                borderRadius: "0.125rem",
                                background: "var(--Basic_light-3, #EDF1F7)",
                                border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                flexShrink: 0
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "0.875rem",
                                color: "var(--Basic_light-6, #2E3A59)",
                                fontFamily: '"PingFang SC"'
                              },
                              children: t("settings:local.freeSizeLabel", { size: toGB(diskFreeMB) })
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontSize: "0.875rem",
                          color: "var(--Basic_light-6, #2E3A59)",
                          fontFamily: '"PingFang SC"',
                          whiteSpace: "nowrap"
                        },
                        children: t("settings:local.diskFreeLimitLabel")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      TypedInputNumber,
                      {
                        value: diskFreeLimitInput,
                        onChange: (val) => {
                          if (val !== null) {
                            setDiskFreeLimitInput(val);
                          }
                        },
                        onBlur: handleDiskFreeLimitBlur,
                        onPressEnter: handleDiskFreeLimitPressEnter,
                        style: { width: "5rem" },
                        min: 0,
                        precision: 1
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontSize: "0.875rem",
                          color: "var(--Basic_light-6, #2E3A59)",
                          fontFamily: '"PingFang SC"'
                        },
                        children: "GB"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontSize: "0.75rem",
                          color: "var(--Basic_light-5, #8F9BB3)",
                          fontFamily: '"PingFang SC"'
                        },
                        children: t("settings:local.diskFreeLimitTip")
                      }
                    )
                  ] })
                ] })
              ]
            }
          );
        })(),
        isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Modal,
          {
            title: t("settings:local.clearCacheModalTitle"),
            open: isOpen,
            destroyOnHidden: true,
            onCancel: () => {
              setisOpen(false);
            },
            width: "38.375rem",
            footer: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => setisOpen(false),
                  style: {
                    borderRadius: "0.375rem",
                    // 6px
                    color: "var(--Basic_light-10, #101426)",
                    textAlign: "center",
                    fontFamily: "PingFang SC",
                    fontSize: "1rem",
                    // 16px
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 40
                  },
                  children: t("settings:local.iNeedThinkAgain")
                },
                "cancel"
              ),
              // 创建/保存按钮（动态文字）
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: {
                    borderRadius: "0.375rem",
                    // 6px
                    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                    background: "var(--Global-Colors-Navy-400, #5050FA)",
                    color: "var(--Fixed-F, #FFF)",
                    fontFamily: "PingFang SC",
                    fontSize: "1rem",
                    // 16px
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 40
                  },
                  onClick: deleteCachePathSize,
                  loading: confirmLoading,
                  children: t("settings:local.clearNow")
                },
                "create"
              )
            ],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Divider,
                {
                  style: {
                    margin: "5px 5px 0 0"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    padding: "2.25rem 4.25rem",
                    // 36px 68px
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "0.625rem",
                    // 10px
                    alignSelf: "stretch"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: cacheFileIcon, alt: "暂无内容" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "0.625rem",
                          // 10px
                          alignSelf: "stretch"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                color: "var(--Basic_light-6, #2E3A59)",
                                textAlign: "center",
                                fontFamily: "PingFang SC",
                                fontSize: "1.25rem",
                                // 20px
                                fontStyle: "normal",
                                fontWeight: 600,
                                lineHeight: "1.75rem"
                                // 28px
                              },
                              children: [
                                t("settings:local.yourFolderOccupies"),
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "span",
                                  {
                                    style: {
                                      color: "var(--Global-Colors-Navy-400, #5050FA)",
                                      fontFamily: '"PingFang SC"',
                                      fontSize: "1.25rem",
                                      // 20px
                                      fontStyle: "normal",
                                      fontWeight: 600,
                                      lineHeight: "1.75rem"
                                      // 28px
                                    },
                                    children: [
                                      folderSize,
                                      t("settings:local.MB")
                                    ]
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              style: {
                                alignSelf: "stretch",
                                color: "var(--Basic_light-6, #2E3A59)",
                                textAlign: "center",
                                fontFamily: "PingFang SC",
                                fontSize: "0.875rem",
                                // 14px
                                fontStyle: "normal",
                                fontWeight: 400,
                                lineHeight: "1.375rem"
                                // 22px
                              },
                              children: [
                                "*",
                                t("settings:local.clearCacheWarning")
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Divider,
                {
                  style: {
                    margin: "5px 5px 0 0"
                  }
                }
              )
            ]
          }
        ),
        clearOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Modal,
          {
            title: t("settings:local.autoCleanupModalTitle"),
            open: clearOpen,
            destroyOnHidden: true,
            onCancel: () => {
              setClearOpen(false);
              setPendingAutoClear(false);
            },
            width: "38.375rem",
            footer: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => {
                    setClearOpen(false);
                    setPendingAutoClear(false);
                  },
                  style: {
                    borderRadius: "0.375rem",
                    // 6px
                    color: "var(--Basic_light-10, #101426)",
                    textAlign: "center",
                    fontFamily: "PingFang SC",
                    fontSize: "1rem",
                    // 16px
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 40
                  },
                  children: t("common:buttons.cancel")
                },
                "cancel"
              ),
              // 创建/保存按钮（动态文字）
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: {
                    borderRadius: "0.375rem",
                    // 6px
                    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                    background: "var(--Global-Colors-Navy-400, #5050FA)",
                    color: "var(--Fixed-F, #FFF)",
                    fontFamily: "PingFang SC",
                    fontSize: "1rem",
                    // 16px
                    fontWeight: 400,
                    lineHeight: "1.5rem",
                    // 24px
                    height: 40
                  },
                  onClick: () => {
                    const currentValue = value.autoClearValue;
                    const currentUnit = value.autoClearUnit || "day";
                    const newValue = currentValue && currentValue > 0 ? currentValue : 1;
                    setAutoClearValueInput(newValue);
                    setAutoClearUnitInput(currentUnit);
                    onChange({
                      ...value,
                      autoClear: true,
                      autoClearValue: newValue,
                      autoClearUnit: currentUnit
                    });
                    setClearOpen(false);
                    setPendingAutoClear(false);
                  },
                  children: t("settings:local.confirm")
                },
                "create"
              )
            ],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Divider,
                {
                  style: {
                    margin: "5px 5px 0 0"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    display: "flex",
                    padding: "1.25rem",
                    // 20px
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.625rem",
                    // 10px
                    alignSelf: "stretch"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        height: "5.8125rem",
                        // 93px
                        padding: "0.625rem 0.75rem",
                        // 10px 12px
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: "0.375rem",
                        // 6px
                        alignSelf: "stretch",
                        borderRadius: "0.5rem",
                        // 8px
                        border: "1px solid var(--warning-5, #FFC94D)",
                        background: "var(--warning-1, #FFFAE8)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            style: {
                              display: "flex",
                              alignItems: "center",
                              gap: "0.625rem",
                              // 10px
                              alignSelf: "stretch"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "./icon/Yellow-Union.svg", alt: "" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  style: {
                                    flex: "1 0 0",
                                    color: "var(--Basic_light-10, #101426)",
                                    fontFamily: '"PingFang SC"',
                                    fontSize: "1rem",
                                    // 16px
                                    fontStyle: "normal",
                                    fontWeight: 600,
                                    lineHeight: "1.5rem"
                                    // 24px
                                  },
                                  children: t("settings:local.hint")
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              display: "flex",
                              paddingLeft: "2.25rem",
                              // 36px
                              alignItems: "flex-start",
                              gap: "0.625rem",
                              // 10px
                              alignSelf: "stretch"
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                style: {
                                  flex: "1 0 0",
                                  color: "var(--Basic_light-8, #192038)",
                                  fontFamily: '"PingFang SC"',
                                  fontSize: "0.875rem",
                                  // 14px
                                  fontStyle: "normal",
                                  fontWeight: 400,
                                  lineHeight: "1.375rem"
                                  // 22px
                                },
                                children: t("settings:local.dataSyncNotEnabled")
                              }
                            )
                          }
                        )
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Divider,
                {
                  style: {
                    margin: "5px 5px 0 0"
                  }
                }
              )
            ]
          }
        )
      ]
    }
  );
};
const copyIcon = "data:image/svg+xml,%3csvg%20width='19'%20height='19'%20viewBox='0%200%2019%2019'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Copy'%20clip-path='url(%23clip0_3024_106852)'%3e%3cpath%20id='Vector'%20d='M3.42969%203.07227H13.7158C14.0267%203.07233%2014.285%203.29195%2014.3447%203.58496L14.3584%203.71387V17.8574L14.3447%2017.9863C14.2851%2018.2794%2014.0267%2018.499%2013.7158%2018.499H6.91113C6.87312%2018.499%206.83559%2018.496%206.79883%2018.4893L6.69043%2018.459H6.60645V18.4219H6.60742L6.60645%2018.4209C6.57934%2018.4058%206.55317%2018.3894%206.52832%2018.3711L6.45801%2018.3105L2.97656%2014.8291C2.8562%2014.7087%202.78817%2014.5465%202.78809%2014.376V3.71387C2.78831%203.35888%203.07468%203.07242%203.42969%203.07227ZM4.2334%204.51758V13.3975H7.08594L7.16797%2013.4023C7.54629%2013.4406%207.84654%2013.7408%207.88477%2014.1191L7.88965%2014.2012V17.0537H12.9131V4.51758H4.2334ZM4.87402%2014.6826V14.6836L6.60352%2016.415H6.60449V14.6826H4.87402ZM5.35938%200.661133C5.35938%200.573048%205.43145%200.500977%205.51953%200.500977H16.2871C16.5981%200.500977%2016.8563%200.720565%2016.916%201.01367L16.9297%201.14258V15.7676L16.917%2015.8301C16.8926%2015.8875%2016.8355%2015.9276%2016.7695%2015.9277H15.6445C15.5564%2015.9277%2015.4844%2015.8557%2015.4844%2015.7676V1.94629H5.51953L5.45703%201.93359C5.39967%201.90927%205.35955%201.85206%205.35938%201.78613V0.661133Z'%20fill='%232E3A59'%20stroke='%232E3A59'%20stroke-width='0.00111607'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3024_106852'%3e%3crect%20width='18'%20height='18'%20fill='white'%20transform='translate(0.859375%200.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const ConsoleMessageSetting = ({ value }) => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  if (!value) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.titleText, children: t("settings:local.consoleMessageTitle") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.cardRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.card, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.cardContent, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.cardInner, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.cardTitle, children: t("settings:local.terminalId") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.valueContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.valueText, children: value.terminalIdentificationCode }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: copyIcon,
              style: CONSOLE_MESSAGE_STYLES.copyIcon,
              onClick: () => {
                navigator.clipboard.writeText(String(value.terminalIdentificationCode)).then(() => {
                  showSuccess(t("settings:local.copySuccess"));
                }).catch(() => {
                  showError(t("settings:local.copyFailed"));
                });
              }
            }
          )
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.card, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.cardContent, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.cardInner, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.cardTitle, children: t("settings:local.macAddress") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CONSOLE_MESSAGE_STYLES.valueContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CONSOLE_MESSAGE_STYLES.valueText, children: value.macAddress }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: copyIcon,
              style: CONSOLE_MESSAGE_STYLES.copyIcon,
              onClick: () => {
                navigator.clipboard.writeText(String(value.macAddress)).then(() => {
                  showSuccess(t("settings:local.copySuccess"));
                }).catch(() => {
                  showError(t("settings:local.copyFailed"));
                });
              }
            }
          )
        ] })
      ] }) }) })
    ] })
  ] });
};
const img = "" + new URL("Browser-20531418191-bCmLXuaG.png", import.meta.url).href;
const CustomEnvLogoSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  if (value === void 0 || value === null) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CUSTOM_ENV_LOGO_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.titleRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.titleText, children: t("settings:local.customEnvLogoTitle") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CUSTOM_ENV_LOGO_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.cardTitle, children: t("settings:local.iconSettings") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Radio.Group,
        {
          style: CUSTOM_ENV_LOGO_STYLES.radioGroup,
          onChange: (e) => onChange(e.target.value),
          value,
          options: [
            {
              value: 1,
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.optionLabel, children: t("settings:local.noText") })
            },
            {
              value: 2,
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.optionLabel, children: t("settings:local.showPrefix") })
            },
            {
              value: 3,
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.optionLabel, children: t("settings:local.showSuffix") })
            },
            {
              value: 4,
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CUSTOM_ENV_LOGO_STYLES.optionLabel, children: t("settings:local.showNumber") })
            }
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "", style: CUSTOM_ENV_LOGO_STYLES.previewImage }) })
  ] });
};
const DisplayScaleSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const [localValue, setLocalValue] = reactExports.useState(value || 1);
  const handleChange = (newValue) => {
    if (newValue !== null && newValue >= 0.5 && newValue <= 2) {
      setLocalValue(newValue);
    }
  };
  const handleApply = () => {
    if (window.electron.process.platform === "darwin") {
      window.api.setZoomFactor(localValue);
      onChange(localValue);
    } else {
      Modal.confirm({
        title: t("settings:local.displayScaleRestartTitle"),
        content: t("settings:local.displayScaleRestartContent"),
        okText: t("settings:local.restartNow"),
        cancelText: t("common:actions.cancel"),
        onOk: () => {
          onChange(localValue);
          window.api.restartApp?.();
        }
      });
    }
  };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      padding: "1rem 1.25rem",
      borderRadius: "0.5rem",
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
    }),
    []
  );
  const marks = {
    0.5: "50%",
    0.75: "75%",
    1: "100%",
    1.25: "125%",
    1.5: "150%",
    1.75: "175%",
    2: "200%"
  };
  const isChanged = localValue !== value;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.displayScaleLabel") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.displayScaleLabel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.displayScaleDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Slider,
          {
            style: { flex: 1 },
            min: 0.5,
            max: 2,
            step: 0.05,
            marks,
            value: localValue,
            onChange: handleChange,
            tooltip: { formatter: (val) => `${Math.round((val || 1) * 100)}%` }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TypedInputNumber,
          {
            min: 0.5,
            max: 2,
            step: 0.05,
            value: localValue,
            onChange: handleChange,
            style: { width: 80 },
            formatter: (val) => `${Math.round((val || 1) * 100)}%`,
            parser: (val) => parseFloat(val?.replace("%", "") || "100") / 100
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: "0.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => setLocalValue(1), disabled: localValue === 1, children: t("settings:local.resetDefault") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: handleApply, disabled: !isChanged, children: t("settings:local.applyAndRestart") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...descStyle, fontSize: "0.875rem", color: "var(--app-text-muted)" }, children: [
        t("settings:local.displayScaleNote"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem" }, children: t("settings:local.displayScaleMapping", {
          defaultValue: "推荐映射：系统100%→客户端100% | 系统150%→125% | 系统200%→150%"
        }) })
      ] })
    ] })
  ] });
};
const EnvLocalSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const v = value && typeof value === "object" ? value : { downloadBaseDir: "", uploadBaseDir: "", askBeforeDownload: true };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 1.25rem",
      // 16px 20px
      borderRadius: "0.5rem",
      // 8px
      background: "var(--Basic_light-1, #F7F9FC)"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      // 16px
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const chooseDownloadDir = async () => {
    try {
      const res = await window.api.selectFolder();
      if (res?.success && res?.path) {
        onChange({ ...v, downloadBaseDir: res.path });
      }
    } catch (e) {
    }
  };
  const chooseUploadDir = async () => {
    try {
      const res = await window.api.selectFolder();
      if (res?.success && res?.path) {
        onChange({ ...v, uploadBaseDir: res.path });
      }
    } catch (e) {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.envLocalTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.downloadBaseDirTitle") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.downloadBaseDirDesc") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "0.5rem", color: "var(--app-text-muted)" }, children: [
          " ",
          v.downloadBaseDir || t("settings:local.notSet")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: chooseDownloadDir, children: t("settings:local.chooseDir") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.uploadBaseDirTitle") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.uploadBaseDirDesc") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "0.5rem", color: "var(--app-text-muted)" }, children: [
          " ",
          v.uploadBaseDir || t("settings:local.notSet")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: chooseUploadDir, children: t("settings:local.chooseDir") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.askBeforeDownload") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.askBeforeDownloadDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          checked: !!v.askBeforeDownload,
          onChange: (checked) => onChange({ ...v, askBeforeDownload: !!checked })
        }
      )
    ] })
  ] });
};
const LineSwitchSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  if (value === void 0 || value === null) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.titleRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.titleText, children: t("settings:local.lineSwitchTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.descText, children: t("settings:local.lineSwitchDesc") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.cardTitle, children: t("settings:local.availableRoutes") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Radio.Group,
        {
          style: LINE_SWITCH_STYLES.radioGroup,
          onChange: (e) => onChange(e.target.value),
          value,
          options: [
            {
              value: 1,
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.optionLabelContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.optionLabelText, children: t("settings:local.smartMode") }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.optionLabelText, children: [
                  t("settings:local.currentFastestRoute"),
                  ": 线路CDN-1"
                ] })
              ] })
            },
            {
              value: 2,
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.optionLabelContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.optionLabelText, children: t("settings:local.localDirect") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.warningLatency, children: "1611ms" })
              ] })
            },
            {
              value: 3,
              label: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINE_SWITCH_STYLES.optionLabelContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.optionLabelText, children: t("settings:local.lineOne") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINE_SWITCH_STYLES.successLatency, children: "211ms" })
              ] })
            }
          ]
        }
      ) })
    ] })
  ] });
};
const wifiIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Wifi'%20clip-path='url(%23clip0_3041_3833)'%3e%3cpath%20id='Vector'%20d='M10.8604%2015.0127C11.239%2015.0127%2011.6023%2015.1629%2011.8701%2015.4307C12.1378%2015.6985%2012.2881%2016.0618%2012.2881%2016.4404C12.2881%2016.7243%2012.204%2016.9996%2012.0488%2017.2324C12.0228%2017.2715%2011.9948%2017.3092%2011.9648%2017.3457L11.8701%2017.4502L11.7656%2017.5449C11.5115%2017.7532%2011.1918%2017.8681%2010.8604%2017.8682C10.5289%2017.8682%2010.2092%2017.7532%209.95508%2017.5449L9.85059%2017.4502L9.75586%2017.3457C9.5475%2017.0916%209.43265%2016.7719%209.43262%2016.4404C9.43262%2016.0617%209.58279%2015.6985%209.85059%2015.4307C10.1184%2015.1629%2010.4816%2015.0127%2010.8604%2015.0127ZM11.2168%2011.1807C12.88%2011.2572%2014.3933%2011.9017%2015.5693%2012.9248L15.6123%2012.9805C15.6329%2013.0218%2015.6366%2013.0696%2015.623%2013.1133L15.5898%2013.1738L14.9004%2013.9961L14.7861%2014.1318L14.7295%2014.1758C14.6877%2014.1966%2014.6393%2014.2007%2014.5947%2014.1865L14.5322%2014.1523L14.3467%2013.9961C13.4624%2013.2853%2012.3544%2012.8412%2011.1436%2012.7852L10.8828%2012.7793L10.6221%2012.7852C9.41137%2012.8411%208.30323%2013.2848%207.41895%2013.9971L7.23242%2014.1543C7.17574%2014.2025%207.09774%2014.21%207.03516%2014.1787L6.97852%2014.1338L6.17578%2013.1768L6.14258%2013.1162L6.13379%2013.0488C6.13545%2013.0256%206.14234%2013.0029%206.15234%2012.9824L6.19336%2012.9277C7.44996%2011.8341%209.08831%2011.1729%2010.8828%2011.1729L11.2168%2011.1807ZM10.8828%207.15527C13.49%207.15533%2015.8913%208.02794%2017.8125%209.49609L18.1904%209.79785L18.2344%209.85254C18.2555%209.89386%2018.2597%209.94262%2018.2461%209.9873L18.2129%2010.0488L18.0068%2010.2949L17.4092%2011.0068L17.3545%2011.0508C17.2935%2011.0823%2017.2169%2011.0758%2017.1602%2011.0293L16.835%2010.7705C15.1841%209.51077%2013.1198%208.76079%2010.8828%208.76074C8.50955%208.76074%206.33103%209.60543%204.63184%2011.0068L4.60352%2011.0293L4.54199%2011.0625C4.49817%2011.076%204.45024%2011.0717%204.40918%2011.0508L4.35352%2011.0068L4.15527%2010.7705L3.55078%2010.0488C3.52061%2010.0125%203.5056%209.966%203.50977%209.91895L3.5293%209.85254L3.57227%209.79785L3.95117%209.49609C5.87425%208.028%208.27567%207.15527%2010.8828%207.15527ZM10.8379%203.1377C14.3806%203.1377%2017.6506%204.31057%2020.2783%206.28906L20.7949%206.69531C20.8533%206.74199%2020.8738%206.81709%2020.8535%206.88379L20.8193%206.94629L20.0156%207.9043C19.9689%207.96079%2019.8951%207.98141%2019.8291%207.96191L19.7666%207.92871L19.6748%207.85645L19.3027%207.56445C16.9442%205.7927%2014.0145%204.74316%2010.8379%204.74316C7.47394%204.74317%204.38639%205.92013%201.95996%207.88672L1.89941%207.91797C1.85591%207.93047%201.80827%207.9262%201.76758%207.90527L1.71289%207.86133L0.910156%206.9043L0.875977%206.84277L0.868164%206.77246L0.888672%206.70508C0.899955%206.68418%200.916057%206.66526%200.93457%206.65039L1.44922%206.24902C4.06885%204.2945%207.31811%203.1377%2010.8379%203.1377Z'%20fill='%232E3A59'%20stroke='%232E3A59'%20stroke-width='0.00111607'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3041_3833'%3e%3crect%20width='20'%20height='20'%20fill='white'%20transform='translate(0.859375%200.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const ResultRow = ({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", padding: "4px 0" }, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: label }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--Basic_light-10, #101426)", fontWeight: 500 }, children: value })
] });
const StatusBadge = ({ success, latency, successText, failText }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
  "span",
  {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.375rem",
      padding: "0.125rem 0.5rem",
      borderRadius: "0.75rem",
      fontSize: "0.75rem",
      fontWeight: 500,
      background: success ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)",
      color: success ? "#22c55e" : "#ef4444"
    },
    children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          style: {
            width: "0.375rem",
            height: "0.375rem",
            borderRadius: "50%",
            background: success ? "#22c55e" : "#ef4444"
          }
        }
      ),
      success ? successText : failText,
      success && latency != null && ` · ${latency}ms`
    ]
  }
);
const LocalNetworkCheckSetting = ({
  useSystemProxy,
  onUseSystemProxyChange
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const [loading, setLoading] = reactExports.useState(false);
  const [data, setData] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const [proxyLoading, setProxyLoading] = reactExports.useState(false);
  const [proxyData, setProxyData] = reactExports.useState(null);
  const [proxyError, setProxyError] = reactExports.useState(null);
  const handleCheck = () => {
    setLoading(true);
    setError(null);
    setData(null);
    window.api.localNetworkCheck().then((res) => {
      setLoading(false);
      if (res.success) {
        setData(res.data);
      } else {
        setError(res.message ?? null);
      }
    });
  };
  const handleProxyCheck = () => {
    if (typeof window.api.systemProxyNetworkCheck !== "function") {
      setProxyError(t("settings:local.noSystemProxy"));
      return;
    }
    setProxyLoading(true);
    setProxyError(null);
    setProxyData(null);
    window.api.systemProxyNetworkCheck().then((res) => {
      setProxyLoading(false);
      if (res.success) {
        setProxyData(res.data);
      } else {
        setProxyError(res.message ?? null);
      }
    });
  };
  const handleDiagnoseAll = () => {
    handleCheck();
    handleProxyCheck();
  };
  const diagnosing = loading || proxyLoading;
  const renderResultCard = (title, resultData, resultError, isLoading, onCheck) => {
    const hasResult = resultData || resultError;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardHeaderRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardTitle, children: title }),
          hasResult && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatusBadge,
            {
              success: !!resultData,
              latency: resultData?.latency,
              successText: t("settings:local.connected") || "Connected",
              failText: t("settings:local.failed") || "Failed"
            }
          )
        ] }),
        !hasResult && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "text",
            style: LOCAL_NETWORK_CHECK_STYLES.checkButton,
            onClick: onCheck,
            loading: isLoading,
            children: [
              !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: wifiIcon, style: LOCAL_NETWORK_CHECK_STYLES.checkButtonIcon }),
              isLoading ? t("settings:local.checking") : t("settings:local.checkNow")
            ]
          }
        )
      ] }),
      hasResult && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            padding: "0.75rem 1rem",
            borderRadius: "0.5rem",
            background: resultData ? "var(--White, #FFF)" : "rgba(239, 68, 68, 0.04)",
            border: resultData ? "1px solid var(--Basic_light-3, #E4E9F2)" : "1px solid rgba(239, 68, 68, 0.15)"
          },
          children: resultData ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResultRow, { label: t("settings:local.ip"), value: resultData.ip }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: t("settings:local.country"),
                value: `${resultData.country_long} (${resultData.country_short})`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResultRow, { label: t("settings:local.region"), value: resultData.region }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResultRow, { label: t("settings:local.city"), value: resultData.city }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: t("settings:local.longitudeLatitude"),
                value: `${resultData.longitude} / ${resultData.latitude}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResultRow, { label: t("settings:local.timezone"), value: resultData.timezone }),
            resultData.latency != null && /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: t("settings:local.latency"),
                value: `${resultData.latency}ms`
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { color: "#ef4444", fontSize: "0.875rem" }, children: [
            t("settings:local.checkFailed"),
            " ",
            resultError
          ] })
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LOCAL_NETWORK_CHECK_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LOCAL_NETWORK_CHECK_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LOCAL_NETWORK_CHECK_STYLES.titleText, children: t("settings:local.localNetworkCheckTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "primary",
              onClick: handleDiagnoseAll,
              loading: diagnosing,
              disabled: diagnosing,
              style: {
                borderRadius: "0.5rem",
                height: "2rem",
                fontSize: "0.875rem",
                fontWeight: 500
              },
              children: diagnosing ? t("settings:local.diagnosing") : t("settings:local.diagnoseAll")
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardHeaderRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LOCAL_NETWORK_CHECK_STYLES.cardTitle, children: t("settings:local.useSystemProxy") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: useSystemProxy, onChange: onUseSystemProxyChange })
      ] }),
      !useSystemProxy && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem", color: "#faad14", marginTop: "0.25rem" }, children: t("settings:local.useSystemProxyDesc") })
    ] }),
    renderResultCard(
      `${t("settings:local.checkLocalNetwork")}（${t("settings:local.directConnection")}）`,
      data,
      error,
      loading,
      handleCheck
    ),
    renderResultCard(
      `${t("settings:local.systemProxyNetworkCheckTitle")}（${t("settings:local.viaProxy")}）`,
      proxyData,
      proxyError,
      proxyLoading,
      handleProxyCheck
    )
  ] });
};
const questionIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Vector'%20d='M10.8594%200.500977C16.3814%200.500977%2020.8584%204.97799%2020.8584%2010.5C20.8584%2016.022%2016.3814%2020.499%2010.8594%2020.499C5.33736%2020.499%200.860352%2016.022%200.860352%2010.5C0.860352%204.97799%205.33736%200.500977%2010.8594%200.500977ZM10.4326%202.20703C6.23082%202.4199%202.85389%205.75796%202.57617%209.94238C2.56394%2010.1267%202.55566%2010.3126%202.55566%2010.5L2.56641%2010.9268C2.78149%2015.1723%206.18706%2018.5779%2010.4326%2018.793C10.574%2018.8001%2010.7163%2018.8037%2010.8594%2018.8037L11.2861%2018.793C15.5317%2018.5779%2018.9373%2015.1723%2019.1523%2010.9268L19.1631%2010.5C19.1631%2010.3126%2019.1548%2010.1267%2019.1426%209.94238C18.8649%205.75796%2015.4879%202.4199%2011.2861%202.20703L10.8594%202.19629L10.4326%202.20703ZM10.9473%2014.5225C11.1224%2014.5399%2011.2887%2014.6082%2011.4248%2014.7197L11.4902%2014.7793C11.6574%2014.9466%2011.751%2015.1736%2011.751%2015.4102C11.7509%2015.6467%2011.6575%2015.8737%2011.4902%2016.041L11.4248%2016.1006C11.2661%2016.2306%2011.0663%2016.3027%2010.8594%2016.3027L10.7705%2016.2979C10.5665%2016.2775%2010.3748%2016.1872%2010.2285%2016.041C10.0612%2015.8737%209.96683%2015.6468%209.9668%2015.4102C9.9668%2015.1735%2010.0612%2014.9466%2010.2285%2014.7793C10.3958%2014.612%2010.6228%2014.5176%2010.8594%2014.5176L10.9473%2014.5225ZM10.8594%205.23242C11.738%205.2325%2012.5696%205.51439%2013.2217%206.0332L13.3496%206.14062C14.0458%206.7498%2014.4298%207.56844%2014.4277%208.44531L14.418%208.68555C14.3264%209.79839%2013.6018%2010.7867%2012.502%2011.2998L12.2607%2011.4023C12.1089%2011.461%2011.9727%2011.5532%2011.8623%2011.6709L11.7617%2011.7969L11.6797%2011.9365C11.6091%2012.0814%2011.5712%2012.2408%2011.5703%2012.4033V12.9102C11.5702%2013.008%2011.4904%2013.0879%2011.3926%2013.0879H10.3213C10.2234%2013.0879%2010.1436%2013.008%2010.1436%2012.9102V12.4297C10.1436%2011.9787%2010.2595%2011.5329%2010.4844%2011.1445L10.5869%2010.9814L10.7002%2010.8311C10.937%2010.5385%2011.2351%2010.3043%2011.5762%2010.1436L11.75%2010.0693C12.5113%209.77686%2013.0029%209.13978%2013.0029%208.44531C13.0027%207.46083%2012.0401%206.65934%2010.8594%206.65918C9.75205%206.65918%208.83645%207.36404%208.72656%208.26367L8.71582%208.44531V8.61523L8.70117%208.68457C8.67406%208.74815%208.61123%208.79277%208.53809%208.79297H7.46582C7.3925%208.79283%207.32881%208.74835%207.30176%208.68457L7.28809%208.61523V8.44531L7.29297%208.28223C7.33466%207.5216%207.66632%206.81242%208.24121%206.25684L8.36816%206.14062C9.0377%205.5559%209.922%205.23242%2010.8594%205.23242Z'%20fill='%238F9BB3'%20stroke='%232E3A59'%20stroke-width='0.00111607'/%3e%3c/svg%3e";
function buildShortcut(e) {
  const modifiers = [];
  if (e.ctrlKey) modifiers.push("Ctrl");
  if (e.altKey) modifiers.push("Alt");
  if (e.shiftKey) modifiers.push("Shift");
  if (e.metaKey) modifiers.push("Meta");
  const ignored = /* @__PURE__ */ new Set(["Control", "Alt", "Shift", "Meta"]);
  if (ignored.has(e.key)) return null;
  const key = e.key.length === 1 ? e.key.toUpperCase() : e.key;
  if (modifiers.length === 0) return null;
  return [...modifiers, key].join("+");
}
const PasteSimulationSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const { showError } = useSimpleMessage();
  const [localShortcutDelay, setLocalShortcutDelay] = reactExports.useState([30, 120]);
  const [shortcutDisplay, setShortcutDisplay] = reactExports.useState("");
  const shortcutInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const d0 = Number(value?.shortcutDelayMin ?? 30);
    const d1 = Number(value?.shortcutDelayMax ?? 120);
    setLocalShortcutDelay([d0, d1]);
  }, [value?.shortcutDelayMin, value?.shortcutDelayMax]);
  reactExports.useEffect(() => {
    setShortcutDisplay(value?.shortcutKey ?? "Ctrl+Shift+Y");
  }, [value?.shortcutKey]);
  if (!value) return null;
  const handleSwitchChange = (checked) => {
    onChange({ ...value, enable: checked });
  };
  const handleShortcutKeyDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const shortcut = buildShortcut(e);
    if (shortcut) {
      setShortcutDisplay(shortcut);
      onChange({ ...value, shortcutKey: shortcut });
    }
  };
  const handleShortcutDelayInput = (index, val) => {
    const newDelay = [...localShortcutDelay];
    newDelay[index] = val ?? 0;
    setLocalShortcutDelay(newDelay);
  };
  const saveShortcutDelay = () => {
    const [min, max] = localShortcutDelay;
    if (min > max) {
      showError(t("settings:local.minCannotGreaterThanMax"));
      return;
    }
    onChange({ ...value, shortcutDelayMin: min, shortcutDelayMax: max });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.titleRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.titleText, children: t("settings:local.pasteSimulationTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Tooltip,
        {
          title: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.tooltipContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.tooltipTitle, children: [
              "—————————————— ",
              t("settings:local.warmTip"),
              " ——————————————"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.tooltipContent, children: [
              t("settings:local.pasteSimulationTip1"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              t("settings:local.pasteSimulationTip2"),
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              t("settings:local.pasteSimulationTip3")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.tooltipContent, children: [
              "—————————————— ",
              t("settings:local.howToUse"),
              " ——————————————",
              t("settings:local.pasteSimulationUsage")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.tooltipImage })
          ] }),
          overlayInnerStyle: {
            background: "rgba(0, 0, 0, 0.80)",
            width: 477,
            borderRadius: "0.375rem",
            padding: 0
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: questionIcon, alt: "", style: { cursor: "pointer" } })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.switchRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.switchLabelContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.switchLabel, children: t("settings:local.pasteSimulationLabel") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: !!value?.enable, onChange: handleSwitchChange }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.delayRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.delayLabel, children: t("settings:local.pasteSimulationShortcutKey") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            ref: shortcutInputRef,
            disabled: !value?.enable,
            value: shortcutDisplay,
            placeholder: t("settings:local.pasteSimulationShortcutKeyPlaceholder"),
            onKeyDown: handleShortcutKeyDown,
            onChange: () => {
            },
            style: { width: 160 }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PASTE_SIMULATION_STYLES.delayRow, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PASTE_SIMULATION_STYLES.delayLabel, children: t("settings:local.pasteSimulationShortcutDelay") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TypedInputNumber,
          {
            disabled: !value?.enable,
            min: 0,
            value: localShortcutDelay[0],
            onChange: (val) => handleShortcutDelayInput(0, val),
            onBlur: saveShortcutDelay,
            onPressEnter: saveShortcutDelay,
            style: { width: 57 }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:local.to") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TypedInputNumber,
          {
            disabled: !value?.enable,
            min: 0,
            value: localShortcutDelay[1],
            onChange: (val) => handleShortcutDelayInput(1, val),
            onBlur: saveShortcutDelay,
            onPressEnter: saveShortcutDelay,
            style: { width: 57 }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("settings:local.milliseconds") })
      ] })
    ] })
  ] });
};
const PreferenceSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  if (value === void 0 || value === null) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "1.25rem",
        // 20px
        flex: "1 0 0"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "0.25rem"
              // 4px
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  color: "var(--Basic_light-6, #2E3A59)",
                  fontFamily: '"PingFang SC"',
                  fontSize: "1.125rem",
                  // 18px
                  fontStyle: "normal",
                  fontWeight: 600,
                  lineHeight: "1.5rem"
                  // 24px
                },
                children: t("settings:local.preferenceTitle")
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "1rem 1.25rem",
              // 16px 20px
              borderRadius: "0.5rem",
              // 8px
              background: "var(--Basic_light-1, #F7F9FC)",
              width: "100%"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  width: "100%",
                  height: "3.75rem",
                  // 60px
                  padding: "1.25rem",
                  // 20px
                  alignItems: "center",
                  gap: "1.25rem"
                  // 20px
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        color: "var(--Basic_light-7, #222B45)",
                        fontFamily: "PingFang SC",
                        fontSize: "1.125rem",
                        // 18px
                        fontStyle: "normal",
                        fontWeight: 600,
                        lineHeight: "1.5rem"
                        // 24px
                      },
                      children: t("settings:local.webZoom")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Select,
                    {
                      placeholder: "100%",
                      value,
                      onChange: (val) => onChange(val),
                      options: [
                        {
                          label: "100%",
                          value: 100
                        },
                        {
                          label: "90%",
                          value: 90
                        },
                        {
                          label: "80%",
                          value: 80
                        },
                        {
                          label: "75%",
                          value: 75
                        }
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
};
const ServiceAgreementSetting = () => {
  const { t } = useTranslation(["settings", "common", "terms"]);
  const [showTermsModal, setShowTermsModal] = reactExports.useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SERVICE_AGREEMENT_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SERVICE_AGREEMENT_STYLES.titleRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SERVICE_AGREEMENT_STYLES.titleText, children: t("settings:local.serviceAgreementTitle") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SERVICE_AGREEMENT_STYLES.cardContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SERVICE_AGREEMENT_STYLES.cardContent, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SERVICE_AGREEMENT_STYLES.cardTitle, children: [
      "TgeBrowser",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: SERVICE_AGREEMENT_STYLES.linkText, onClick: () => setShowTermsModal(true), children: t("settings:local.userServiceAgreement") }),
      t("settings:local.and"),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          style: SERVICE_AGREEMENT_STYLES.linkText,
          onClick: () => setShowPrivacyModal(true),
          children: t("settings:local.privacyAgreement")
        }
      )
    ] }) }) }),
    showTermsModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: t("terms:userAgreement.title"),
        open: showTermsModal,
        onCancel: () => setShowTermsModal(false),
        destroyOnHidden: true,
        footer: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "right" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => setShowTermsModal(false), children: t("settings:local.close") }) }),
        width: 800,
        style: { top: 20 },
        styles: { body: { maxHeight: "calc(100vh - 12.5rem)", overflow: "auto" } },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserAgreement, {})
      }
    ),
    showPrivacyModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: t("terms:privacyPolicy.title"),
        open: showPrivacyModal,
        onCancel: () => setShowPrivacyModal(false),
        destroyOnHidden: true,
        footer: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "right" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: () => setShowPrivacyModal(false), children: t("settings:local.close") }) }),
        width: 800,
        style: { top: 20 },
        styles: { body: { maxHeight: "calc(100vh - 12.5rem)", overflow: "auto" } },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(PrivacyPolicy, {})
      }
    )
  ] });
};
const uploadIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Upload'%3e%3cpath%20id='Vector'%20d='M2.69043%2013.0527H4.0293C4.10267%2013.0527%204.16621%2013.0974%204.19336%2013.1611L4.20801%2013.2305V16.668H17.5127V13.2305C17.5127%2013.1326%2017.5925%2013.0527%2017.6904%2013.0527H19.0293C19.1027%2013.0527%2019.1662%2013.0974%2019.1934%2013.1611L19.208%2013.2305V17.6504L19.1934%2017.7939C19.127%2018.1194%2018.8395%2018.3632%2018.4941%2018.3633H3.22559C2.83113%2018.3631%202.51291%2018.0448%202.5127%2017.6504V13.2305C2.5127%2013.1326%202.59252%2013.0527%202.69043%2013.0527ZM10.8604%202.64941C10.8738%202.64945%2010.8873%202.65028%2010.9004%202.65332L10.9375%202.66699C10.9496%202.67288%2010.9613%202.6801%2010.9717%202.68848L11%202.71777L13.5%205.88281C13.591%205.99841%2013.5091%206.1696%2013.3604%206.16992H11.7051V13.7217C11.7049%2013.8195%2011.6252%2013.8994%2011.5273%2013.8994H10.1885C10.1152%2013.8994%2010.0517%2013.8546%2010.0244%2013.791L10.0098%2013.7217V6.16992H8.36035L8.30762%206.16211C8.20947%206.13277%208.15636%206.02263%208.19336%205.92676L8.21973%205.87988L10.7197%202.71777C10.7281%202.7071%2010.7376%202.69693%2010.748%202.68848L10.7822%202.66699C10.8065%202.65522%2010.8334%202.64941%2010.8604%202.64941Z'%20fill='%232E3A59'%20stroke='%232E3A59'%20stroke-width='0.00111607'/%3e%3c/g%3e%3c/svg%3e";
const greenUnionIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Union'%3e%3cpath%20d='M17.0089%207.74023H15.7526C15.4794%207.74023%2015.2196%207.87148%2015.0588%208.09648L10.8481%2013.9358L8.94099%2011.2893C8.78028%2011.067%208.52314%2010.9331%208.24724%2010.9331H6.99099C6.81688%2010.9331%206.7151%2011.1313%206.81688%2011.2733L10.1544%2015.9018C10.2332%2016.0119%2010.3372%2016.1016%2010.4576%2016.1634C10.578%2016.2253%2010.7114%2016.2575%2010.8468%2016.2575C10.9822%2016.2575%2011.1156%2016.2253%2011.236%2016.1634C11.3564%2016.1016%2011.4604%2016.0119%2011.5392%2015.9018L17.1803%208.08041C17.2847%207.93845%2017.183%207.74023%2017.0089%207.74023Z'%20fill='%2300E096'/%3e%3cpath%20d='M12%200C5.37321%200%200%205.37321%200%2012C0%2018.6268%205.37321%2024%2012%2024C18.6268%2024%2024%2018.6268%2024%2012C24%205.37321%2018.6268%200%2012%200ZM12%2021.9643C6.49821%2021.9643%202.03571%2017.5018%202.03571%2012C2.03571%206.49821%206.49821%202.03571%2012%202.03571C17.5018%202.03571%2021.9643%206.49821%2021.9643%2012C21.9643%2017.5018%2017.5018%2021.9643%2012%2021.9643Z'%20fill='%2300E096'/%3e%3c/g%3e%3c/svg%3e";
const SystemErrorSetting = () => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  const [uploadLogOpen, setUploadLogOpen] = reactExports.useState(false);
  const [uploading, setUploading] = reactExports.useState(false);
  const [uploadSuccess, setUploadSuccess] = reactExports.useState(false);
  const handleUploadLog = async () => {
    setUploading(true);
    setUploadSuccess(false);
    try {
      const result = await window.electron?.ipcRenderer?.invoke("upload-latest-log-file");
      if (result?.success) {
        setUploadSuccess(true);
        showSuccess(t("settings:local.logUploadSuccessShort"));
      } else {
        throw new Error(result?.error || "上传失败");
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error("上传日志文件失败:", msg);
      showError(`${t("settings:local.logUploadFailed")}${msg || t("settings:local.pleaseRetry")}`);
    } finally {
      setUploading(false);
      setUploadLogOpen(true);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SYSTEM_ERROR_SETTING_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.titleText, children: t("settings:local.systemErrorTitle") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SYSTEM_ERROR_SETTING_STYLES.contentCard, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.descText, children: t("settings:local.systemErrorDesc") }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "text",
          loading: uploading,
          disabled: uploading,
          style: SYSTEM_ERROR_SETTING_STYLES.uploadButton,
          onClick: handleUploadLog,
          children: [
            !uploading && /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: uploadIcon, style: SYSTEM_ERROR_SETTING_STYLES.uploadIcon }),
            uploading ? t("settings:local.uploading") : t("settings:local.reportLog")
          ]
        }
      ) })
    ] }),
    uploadLogOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Modal,
      {
        title: t("settings:local.reportLogModalTitle"),
        open: uploadLogOpen,
        destroyOnHidden: true,
        onCancel: () => {
          setUploadLogOpen(false);
        },
        width: 614,
        footer: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: () => {
                setUploadLogOpen(false);
              },
              style: SYSTEM_ERROR_SETTING_STYLES.cancelButton,
              children: t("common:buttons.cancel")
            },
            "cancel"
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              style: SYSTEM_ERROR_SETTING_STYLES.confirmButton,
              onClick: () => {
                setUploadLogOpen(false);
              },
              children: t("settings:local.contactCustomerService")
            },
            "create"
          )
        ],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0.3125rem 0 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.modalContent, children: uploadSuccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SYSTEM_ERROR_SETTING_STYLES.successContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertTitleRow, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: greenUnionIcon, alt: "" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertTitleText, children: t("settings:local.reportSuccess") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertContentRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertContentText, children: t("settings:local.logUploadSuccess") }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SYSTEM_ERROR_SETTING_STYLES.warningContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertTitleRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertTitleText, children: t("settings:local.prepareContactService") }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertContentRow, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SYSTEM_ERROR_SETTING_STYLES.alertContentText, children: t("settings:local.uploadLogFirst") }) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0.3125rem 0 0" } })
        ]
      }
    )
  ] });
};
const reloadIcon = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Reload'%20clip-path='url(%23clip0_3041_13597)'%3e%3cpath%20id='Vector'%20d='M17.1162%205.74902L17.1309%205.76758L17.1318%205.76855L15.7881%206.81738C15.7747%206.82772%2015.7628%206.83999%2015.7529%206.85352L15.7295%206.89648C15.718%206.92791%2015.7157%206.96238%2015.7227%206.99512C15.7296%207.02776%2015.7454%207.05804%2015.7686%207.08203L15.8086%207.1123C15.823%207.12051%2015.8383%207.1269%2015.8545%207.13086L19.7744%208.09082L19.8154%208.0957C19.8971%208.09589%2019.9699%208.03953%2019.9893%207.96094L19.9941%207.91992L20.0127%203.88184L20.0039%203.83008C19.9681%203.71706%2019.824%203.66427%2019.7227%203.74414L18.4639%204.72852L16.6191%206.1709L18.4639%204.72754H18.4629C16.7465%202.53382%2014.0773%201.12606%2011.0801%201.12598C6.06565%201.12598%201.97721%205.05335%201.7207%2010.0068L1.70801%2010.4893C1.70154%2015.6718%205.89972%2019.874%2011.0801%2019.874C15.0001%2019.8739%2018.3585%2017.4654%2019.7578%2014.0459L19.8877%2013.7119L19.8975%2013.6406C19.8947%2013.594%2019.874%2013.5497%2019.8398%2013.5186L19.7783%2013.4824L18.5127%2013.0479L18.4453%2013.0381L18.3789%2013.0547C18.3579%2013.0647%2018.3387%2013.0788%2018.3232%2013.0957L18.2881%2013.1543C18.2479%2013.2659%2018.2031%2013.3779%2018.1562%2013.4873L18.0039%2013.8252C17.683%2014.494%2017.2691%2015.1085%2016.7686%2015.6592L16.5107%2015.9287L16.2422%2016.1855C15.8767%2016.5179%2015.4808%2016.8144%2015.0596%2017.0703L14.7383%2017.2539C14.5216%2017.3717%2014.2991%2017.4795%2014.0713%2017.5762L13.7139%2017.7168C12.9945%2017.9795%2012.2425%2018.1319%2011.4717%2018.1699L11.084%2018.1787L10.6963%2018.1699C9.92439%2018.1319%209.17327%2017.9796%208.4541%2017.7168L8.09766%2017.5762L7.75879%2017.4238C7.09077%2017.1025%206.47343%2016.6851%205.92578%2016.1855L5.65723%2015.9287C4.95589%2015.2293%204.39745%2014.4%204.0127%2013.4873L3.87207%2013.1289C3.56557%2012.2885%203.40921%2011.4062%203.40918%2010.498C3.40918%209.5897%203.56545%208.70682%203.87207%207.86621L4.0127%207.50879C4.06653%207.3812%204.12427%207.25572%204.18457%207.13184C4.55681%206.36712%205.05022%205.67343%205.65723%205.06641L5.92773%204.80957C6.57003%204.22571%207.29875%203.75882%208.09766%203.41895L8.4541%203.27832C9.29352%202.97173%2010.1777%202.81644%2011.084%202.81641C12.122%202.81641%2013.127%203.01936%2014.0713%203.41895L14.4092%203.57129C15.1888%203.94616%2015.8995%204.45177%2016.5107%205.06641L16.832%205.4082C16.9302%205.51907%2017.0248%205.63288%2017.1162%205.74902ZM17.1162%205.74902C17.1212%205.75532%2017.1269%205.76127%2017.1318%205.76758L16.6221%205.11621L17.1162%205.74902Z'%20fill='%232E3A59'%20stroke='%232E3A59'%20stroke-width='0.00111607'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3041_13597'%3e%3crect%20width='20'%20height='20'%20fill='white'%20transform='translate(0.859375%200.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const VersionSetting = ({ value }) => {
  const { t } = useTranslation(["settings", "common"]);
  const [skippedVersion, setSkippedVersion] = reactExports.useState(null);
  const [recentVersions, setRecentVersions] = reactExports.useState([]);
  const [updateStatus, setUpdateStatus] = reactExports.useState("idle");
  const [downloadPercent, setDownloadPercent] = reactExports.useState(0);
  const [errorMessage, setErrorMessage] = reactExports.useState("");
  const statusTimeoutRef = reactExports.useRef(null);
  const getSkippedVersion = () => {
    try {
      return localStorage.getItem("skippedVersion");
    } catch (error) {
      console.error("Failed to read skipped version from localStorage:", error);
      return null;
    }
  };
  const clearSkippedVersion = () => {
    try {
      localStorage.removeItem("skippedVersion");
      setSkippedVersion(null);
      return true;
    } catch (error) {
      console.error("Failed to clear skipped version from localStorage:", error);
      return false;
    }
  };
  const clearStatusTimeout = () => {
    if (statusTimeoutRef.current) {
      clearTimeout(statusTimeoutRef.current);
      statusTimeoutRef.current = null;
    }
  };
  reactExports.useEffect(() => {
    const handleUpdateAvailable = () => {
      clearStatusTimeout();
      setUpdateStatus("available");
    };
    const handleDownloadProgress = (progressObj) => {
      const obj = progressObj;
      const percent = obj && typeof obj.percent === "number" ? Math.round(obj.percent) : 0;
      setDownloadPercent(percent);
      setUpdateStatus("downloading");
    };
    const handleUpdateDownloaded = () => {
      clearStatusTimeout();
      setUpdateStatus("downloaded");
      setDownloadPercent(100);
    };
    const handleUpdateNotAvailable = () => {
      clearStatusTimeout();
      setUpdateStatus("up-to-date");
      statusTimeoutRef.current = setTimeout(() => {
        setUpdateStatus("idle");
      }, 3e3);
    };
    const handleUpdateError = (error) => {
      clearStatusTimeout();
      setUpdateStatus("error");
      setErrorMessage(typeof error === "string" ? error : "");
    };
    const keys = {};
    keys.updateAvailable = window.api.updateAvailable(handleUpdateAvailable);
    keys.downloadProgress = window.api.downloadProgress(handleDownloadProgress);
    keys.updateDownloaded = window.api.updateDownloaded(handleUpdateDownloaded);
    keys.updateNotAvailable = window.api.updateNotAvailable(handleUpdateNotAvailable);
    keys.updateError = window.api.updateError(handleUpdateError);
    return () => {
      clearStatusTimeout();
      Object.entries(keys).forEach(([, key]) => {
        if (key && window.api.removeListenerByKey) {
          window.api.removeListenerByKey(key);
        }
      });
    };
  }, []);
  const handleCheckUpdate = async () => {
    setUpdateStatus("checking");
    setErrorMessage("");
    try {
      const response = await getLastVersions();
      const data = response.data;
      if (data?.version && value.v) {
        const currentParts = value.v.replace(/^v/, "").split(".").map(Number);
        const newParts = data.version.replace(/^v/, "").split(".").map(Number);
        let isNewer = false;
        for (let i = 0; i < Math.max(newParts.length, currentParts.length); i++) {
          const newPart = newParts[i] || 0;
          const currentPart = currentParts[i] || 0;
          if (newPart > currentPart) {
            isNewer = true;
            break;
          }
          if (newPart < currentPart) {
            break;
          }
        }
        if (isNewer) {
          window.api?.checkUpdate?.();
          statusTimeoutRef.current = setTimeout(() => {
            setUpdateStatus((prev) => {
              if (prev === "checking") return "idle";
              return prev;
            });
          }, 3e4);
        } else {
          setUpdateStatus("up-to-date");
          statusTimeoutRef.current = setTimeout(() => {
            setUpdateStatus("idle");
          }, 3e3);
        }
      }
    } catch (error) {
      console.error("Failed to check update:", error);
      setUpdateStatus("error");
      setErrorMessage(t("settings:local.updateFailed"));
    }
  };
  const handleUpdate = () => {
    if (skippedVersion) {
      clearSkippedVersion();
      handleCheckUpdate();
    }
  };
  const handleInstallNow = () => {
    window.api.installNow();
  };
  const handleRetry = () => {
    handleCheckUpdate();
  };
  const handleStartDownload = () => {
    setUpdateStatus("downloading");
    setDownloadPercent(0);
    window.api.downloadUpdate();
  };
  const sanitizeNotes = (notes) => {
    if (!notes) {
      return "";
    }
    return purify.sanitize(notes, {
      ALLOWED_TAGS: ["p", "br", "strong", "em", "u", "a"],
      ALLOWED_ATTR: ["href", "target"],
      ALLOW_DATA_ATTR: false,
      FORBID_TAGS: ["script", "object", "embed", "link"]
    });
  };
  reactExports.useEffect(() => {
    setSkippedVersion(getSkippedVersion());
    const fetchVersionData = async () => {
      try {
        const response = await getRecentVersions(10);
        if (Array.isArray(response.data)) {
          setRecentVersions(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch version data:", error);
      }
    };
    fetchVersionData();
  }, []);
  if (!value) {
    return null;
  }
  const getStatusText = () => {
    switch (updateStatus) {
      case "checking":
        return t("settings:local.checking");
      case "available":
        return t("settings:local.hasNewVersion");
      case "downloading":
        return t("settings:local.downloading", { percent: downloadPercent });
      case "downloaded":
        return t("settings:local.downloadComplete");
      case "error":
        return errorMessage || t("settings:local.updateFailed");
      case "up-to-date":
        return t("settings:local.latestVersion");
      default:
        return skippedVersion ? `${t("settings:local.skippedLatest")}v${skippedVersion}` : value.isNew ? t("settings:local.hasNewVersion") : t("settings:local.latestVersion");
    }
  };
  const renderActionButton = () => {
    switch (updateStatus) {
      case "checking":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "text", loading: true, disabled: true, style: VERSION_SETTING_STYLES.updateButton, children: t("settings:local.checking") });
      case "available":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: handleStartDownload,
            style: {
              ...VERSION_SETTING_STYLES.updateButton,
              background: "var(--app-primary-color, #3B82F6)",
              color: "#fff",
              border: "none"
            },
            children: t("settings:local.downloadUpdate", "下载更新")
          }
        );
      case "downloading":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", minWidth: "8rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Progress,
          {
            percent: downloadPercent,
            size: "small",
            style: { flex: 1, marginBottom: 0 },
            strokeColor: "var(--app-primary-color, #3B82F6)"
          }
        ) });
      case "downloaded":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            onClick: handleInstallNow,
            style: {
              ...VERSION_SETTING_STYLES.updateButton,
              background: "var(--app-primary-color, #3B82F6)",
              color: "#fff",
              border: "none"
            },
            children: t("settings:local.installNow")
          }
        );
      case "error":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "text", onClick: handleRetry, style: VERSION_SETTING_STYLES.updateButton, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: reloadIcon, style: VERSION_SETTING_STYLES.updateIcon }),
          t("settings:local.retry")
        ] });
      case "up-to-date":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "text", disabled: true, style: VERSION_SETTING_STYLES.updateButton, children: t("settings:local.latestVersion") });
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "text",
            onClick: skippedVersion ? handleUpdate : handleCheckUpdate,
            style: VERSION_SETTING_STYLES.updateButton,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: reloadIcon, style: VERSION_SETTING_STYLES.updateIcon }),
              skippedVersion ? t("settings:local.updateToLatest") : value.isNew ? t("settings:local.update") : t("settings:local.checkUpdate")
            ]
          }
        );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: VERSION_SETTING_STYLES.container, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: VERSION_SETTING_STYLES.titleContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: VERSION_SETTING_STYLES.titleText, children: t("settings:local.versionTitle") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: VERSION_SETTING_STYLES.cardContainer, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: VERSION_SETTING_STYLES.cardContent, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: VERSION_SETTING_STYLES.versionNumber, children: [
          t("settings:local.versionNumber"),
          " V",
          value.v
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              ...VERSION_SETTING_STYLES.versionStatus,
              color: updateStatus === "error" ? "var(--Danger-6, #FF3B30)" : updateStatus === "downloaded" ? "var(--app-primary-color, #3B82F6)" : VERSION_SETTING_STYLES.versionStatus?.color
            },
            children: getStatusText()
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: renderActionButton() })
    ] }),
    recentVersions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          padding: "1rem 1.25rem",
          borderRadius: "0.5rem",
          background: "var(--Basic_light-1, #F7F9FC)",
          width: "100%"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                color: "var(--Basic_light-7, #222B45)",
                fontFamily: "PingFang SC",
                fontSize: "1rem",
                fontWeight: 600,
                marginBottom: "0.75rem"
              },
              children: t("settings:local.versionLogTitle")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                maxHeight: "20rem",
                overflowY: "auto"
              },
              children: recentVersions.map((ver, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    padding: "0.75rem 0",
                    borderBottom: index < recentVersions.length - 1 ? "1px solid var(--Basic_light-3, #E4E9F2)" : "none"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          marginBottom: "0.5rem"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              style: {
                                color: "var(--Basic_light-7, #222B45)",
                                fontFamily: "PingFang SC",
                                fontSize: "0.875rem",
                                fontWeight: 600
                              },
                              children: [
                                "v",
                                ver.version
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                color: "var(--Basic_light-5, #8F9BB3)",
                                fontFamily: "PingFang SC",
                                fontSize: "0.75rem"
                              },
                              children: ver.time
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          color: "var(--Basic_light-6, #2E3A59)",
                          fontFamily: "PingFang SC",
                          fontSize: "0.8125rem",
                          lineHeight: "1.375rem"
                        },
                        children: ver.notes ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { dangerouslySetInnerHTML: { __html: sanitizeNotes(ver.notes) } }) : t("settings:local.noUpdateNotes")
                      }
                    )
                  ]
                },
                ver.id || index
              ))
            }
          )
        ]
      }
    )
  ] });
};
const AutoStartSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const update = (autoStart) => {
    onChange(!!autoStart);
  };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 1.25rem",
      // 16px 20px
      borderRadius: "0.5rem",
      // 8px
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      // 16px
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.autoStartLabel") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.autoStartLabel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.autoStartDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: !!value, onChange: update })
    ] })
  ] });
};
const MinimizeToTraySetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const update = (minimizeToTrayOnLaunch) => {
    onChange(!!minimizeToTrayOnLaunch);
  };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 1.25rem",
      // 16px 20px
      borderRadius: "0.5rem",
      // 8px
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      // 16px
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.minimizeToTrayLabel") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.minimizeToTrayLabel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.minimizeToTrayDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: !!value, onChange: update })
    ] })
  ] });
};
const BrowserOpenModeSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const safeValue = value || { mode: "position", x: 0, y: 0 };
  const [localMode, setLocalMode] = reactExports.useState(safeValue.mode);
  const [localX, setLocalX] = reactExports.useState(safeValue.x);
  const [localY, setLocalY] = reactExports.useState(safeValue.y);
  reactExports.useEffect(() => {
    const currentValue = value || { mode: "position", x: 0, y: 0 };
    setLocalMode(currentValue.mode);
    setLocalX(currentValue.x);
    setLocalY(currentValue.y);
  }, [value]);
  const hasChanges = localMode !== safeValue.mode || localX !== safeValue.x || localY !== safeValue.y;
  const handleSave = () => {
    onChange({ mode: localMode, x: localX, y: localY });
  };
  const handleModeChange = (e) => {
    const m = e?.target?.value;
    setLocalMode(m);
    if (m !== "position") {
      onChange({ mode: m, x: safeValue.x, y: safeValue.y });
    }
  };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 1.25rem",
      // 16px 20px
      borderRadius: "0.5rem",
      // 8px
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      // 16px
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.browserOpenTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: blockStyle, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.browserOpenTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.browserOpenDesc") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "0.75rem" }, children: [
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Radio.Group, { value: localMode, onChange: handleModeChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space, { direction: "vertical", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: "position", children: t("settings:local.modePosition") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: "minimized", children: t("settings:local.modeMinimized") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Radio, { value: "maximized", children: t("settings:local.modeMaximized") })
        ] }) }),
        localMode === "position" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              // 12px
              marginTop: "0.75rem",
              // 12px
              width: "100%"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: "1rem" }, children: t("settings:local.positionX") }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TypedInputNumber,
                {
                  value: localX,
                  onChange: (v) => setLocalX(Number(v ?? 0)),
                  style: { width: "6.25rem" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: "1rem" }, children: t("settings:local.positionY") }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TypedInputNumber,
                {
                  value: localY,
                  onChange: (v) => setLocalY(Number(v ?? 0)),
                  style: { width: "6.25rem" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--app-text-muted)" }, children: t("settings:local.positionDefaultTip") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: handleSave, disabled: !hasChanges, children: t("common:buttons.save") }) })
            ]
          }
        )
      ] })
    ] }) })
  ] });
};
const ShowGuideSetting = ({ value, onChange }) => {
  const { t } = useTranslation(["settings", "common"]);
  const update = (showGuide) => {
    onChange(!!showGuide);
  };
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 1.25rem",
      // 16px 20px
      borderRadius: "0.5rem",
      // 8px
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      // 18px
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      // 16px
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
      // 24px
    }),
    []
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.showGuideLabel") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.showGuideLabel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.showGuideDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: !!value, onChange: update })
    ] })
  ] });
};
const CustomDnsSetting = ({ value, onChange }) => {
  const servers = value?.servers ?? "";
  const { t } = useTranslation(["settings", "common"]);
  const headerStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
    }),
    []
  );
  const blockStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      flexDirection: "column",
      gap: "0.75rem",
      padding: "1rem 1.25rem",
      borderRadius: "0.5rem",
      background: "var(--Basic_light-1, #F7F9FC)",
      width: "100%"
    }),
    []
  );
  const rowStyle = reactExports.useMemo(
    () => ({
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }),
    []
  );
  const titleStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-7, #222B45)",
      fontFamily: "PingFang SC",
      fontSize: "1.125rem",
      fontStyle: "normal",
      fontWeight: 600,
      lineHeight: "1.5rem"
    }),
    []
  );
  const descStyle = reactExports.useMemo(
    () => ({
      color: "var(--Basic_light-6, #2E3A59)",
      fontFamily: "PingFang SC",
      fontSize: "1rem",
      fontStyle: "normal",
      fontWeight: 400,
      lineHeight: "1.5rem"
    }),
    []
  );
  const handleToggle = (checked) => {
    onChange({ enabled: checked, servers: value?.servers ?? "" });
  };
  const handleServersChange = (servers2) => {
    onChange({ enabled: value?.enabled ?? false, servers: servers2 });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: headerStyle, children: t("settings:local.customDnsLabel") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: blockStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: rowStyle, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: titleStyle, children: t("settings:local.customDnsLabel") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: descStyle, children: t("settings:local.customDnsDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { checked: !!value?.enabled, onChange: handleToggle })
      ] }),
      value?.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input.TextArea,
        {
          value: servers,
          onBlur: (e) => handleServersChange(e.target.value),
          placeholder: t("settings:local.customDnsPlaceholder"),
          autoSize: { minRows: 2, maxRows: 4 },
          style: { fontSize: "0.875rem" }
        }
      )
    ] })
  ] });
};
const SettingsSidebar = ({
  items,
  activeKey,
  onChange
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", height: "100%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      style: {
        ...SIDEBAR_STYLES.container,
        height: "100%",
        overflowY: "auto"
      },
      className: "custom-scrollbar",
      children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          onClick: () => onChange(item.key),
          style: {
            ...SIDEBAR_STYLES.menuItem,
            ...activeKey === item.key ? SIDEBAR_STYLES.menuItemActive : SIDEBAR_STYLES.menuItemDefault
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                ...SIDEBAR_STYLES.menuItemText,
                color: activeKey === item.key ? "var(--White, #FFF)" : "var(--Basic_light-6, #2E3A59)"
              },
              children: item.title
            }
          )
        },
        item.key
      ))
    }
  ) });
};
const LocalSettings = () => {
  const { t } = useTranslation(["settings", "common"]);
  const { showSuccess, showError } = useSimpleMessage();
  const [settingsData, setSettingsData] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(false);
  const { height: windowHeight } = useWindowSize();
  const [isWindows, setIsWindows] = reactExports.useState(false);
  const [isMac, setIsMac] = reactExports.useState(false);
  const [isLinux, setIsLinux] = reactExports.useState(false);
  const { setShowGuide } = useLocalSettingsStore();
  reactExports.useEffect(() => {
    const checkPlatform = async () => {
      try {
        const platform = await window.api.platform();
        setIsWindows(platform === "win32");
        setIsMac(platform === "darwin");
        setIsLinux(platform === "linux");
      } catch {
        setIsWindows(false);
        setIsLinux(false);
      }
    };
    checkPlatform();
  }, []);
  const settingsItems = [
    { key: "autoStart", title: t("settings:local.autoStartLabel") },
    { key: "minimizeToTrayOnLaunch", title: t("settings:local.minimizeToTrayLabel") },
    { key: "browserWindowOpen", title: t("settings:local.browserOpenTitle") },
    ...isWindows || isMac || isLinux ? [{ key: "displayScale", title: t("settings:local.displayScaleLabel") }] : [],
    { key: "envLocal", title: t("settings:local.envLocal") },
    { key: "cacheManage", title: t("settings:local.cacheManage") },
    { key: "pasteSimulation", title: t("settings:local.pasteSimulation") },
    ...[],
    { key: "customDns", title: t("settings:local.customDnsLabel") },
    { key: "showGuide", title: t("settings:local.showGuideLabel") },
    { key: "systemError", title: t("settings:local.systemError") },
    { key: "consoleMessage", title: t("settings:local.consoleMessage") },
    { key: "version", title: t("settings:local.version") },
    { key: "serviceAgreement", title: t("settings:local.serviceAgreement") },
    { key: "preference", title: t("settings:local.preference") },
    // { key: 'customEnvLogo', title: t('settings:local.customEnvLogo') },
    // { key: 'lineSwitch', title: t('settings:local.lineSwitch') },
    { key: "localNetworkCheck", title: t("settings:local.localNetworkCheck") }
  ];
  const normalizeTabKey = (key) => {
    const legacyKeyMap = {
      startupAutoStart: "autoStart",
      startupMinimizeToTray: "minimizeToTrayOnLaunch",
      startupBrowserOpen: "browserWindowOpen"
    };
    const fallbackKey = settingsItems[0]?.key ?? "autoStart";
    if (!key) return fallbackKey;
    const normalizedKey = legacyKeyMap[key] ?? key;
    return settingsItems.some((item) => item.key === normalizedKey) ? normalizedKey : fallbackKey;
  };
  const [activeTabKey, setActiveTabKey] = reactExports.useState(() => {
    try {
      const saved = localStorage.getItem("LocalSettings.activeTab");
      return normalizeTabKey(saved);
    } catch {
      return normalizeTabKey();
    }
  });
  const handleTabChange = (key) => {
    const normalizedKey = normalizeTabKey(key);
    setActiveTabKey(normalizedKey);
    try {
      localStorage.setItem("LocalSettings.activeTab", normalizedKey);
    } catch {
    }
  };
  reactExports.useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const res = await window.api.getSettings();
        if (res.success && res.data) {
          setSettingsData(res.data);
          if (typeof res.data.showGuide === "boolean") {
            setShowGuide(res.data.showGuide);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);
  const handleUpdate = async (key, value) => {
    try {
      setLoading(true);
      const newData = { ...settingsData, [key]: value };
      setSettingsData(newData);
      await window.api.setSetting({
        key,
        value
      });
      if (key === "showGuide") {
        setShowGuide(Boolean(value));
      }
      const item = settingsItems.find((item2) => item2.key === key);
      const title = item ? item.title : "";
      showSuccess(t("settings:local.settingsSaved", { title }));
    } catch {
      showError(t("settings:local.saveFailed", { key }));
    } finally {
      setLoading(false);
    }
  };
  const contentComponents = {
    autoStart: /* @__PURE__ */ jsxRuntimeExports.jsx(
      AutoStartSetting,
      {
        value: Boolean(settingsData.autoStart),
        onChange: (val) => handleUpdate("autoStart", val)
      }
    ),
    minimizeToTrayOnLaunch: /* @__PURE__ */ jsxRuntimeExports.jsx(
      MinimizeToTraySetting,
      {
        value: Boolean(settingsData.minimizeToTrayOnLaunch),
        onChange: (val) => handleUpdate("minimizeToTrayOnLaunch", val)
      }
    ),
    browserWindowOpen: /* @__PURE__ */ jsxRuntimeExports.jsx(
      BrowserOpenModeSetting,
      {
        value: settingsData.browserWindowOpen ?? { mode: "position", x: 0, y: 0 },
        onChange: (val) => handleUpdate("browserWindowOpen", val)
      }
    ),
    displayScale: /* @__PURE__ */ jsxRuntimeExports.jsx(
      DisplayScaleSetting,
      {
        value: settingsData.displayScale ?? 1,
        onChange: (val) => handleUpdate("displayScale", val)
      }
    ),
    envLocal: /* @__PURE__ */ jsxRuntimeExports.jsx(
      EnvLocalSetting,
      {
        value: settingsData.envLocal,
        onChange: (val) => handleUpdate("envLocal", val)
      }
    ),
    cacheManage: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CacheManageSetting,
      {
        value: settingsData.cacheManage,
        onChange: (val) => handleUpdate("cacheManage", val)
      }
    ),
    pasteSimulation: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PasteSimulationSetting,
      {
        value: settingsData.pasteSimulation,
        onChange: (val) => handleUpdate("pasteSimulation", val)
      }
    ),
    asyncProxyCheck: null,
    customDns: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CustomDnsSetting,
      {
        value: settingsData.customDns ?? {
          enabled: false,
          servers: ""
        },
        onChange: (val) => handleUpdate("customDns", val)
      }
    ),
    showGuide: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ShowGuideSetting,
      {
        value: Boolean(settingsData.showGuide),
        onChange: (val) => handleUpdate("showGuide", val)
      }
    ),
    systemError: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SystemErrorSetting,
      {
        value: settingsData.systemError,
        onChange: (val) => handleUpdate("systemError", val)
      }
    ),
    consoleMessage: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConsoleMessageSetting,
      {
        value: settingsData.consoleMessage,
        onChange: (val) => handleUpdate("consoleMessage", val)
      }
    ),
    version: /* @__PURE__ */ jsxRuntimeExports.jsx(
      VersionSetting,
      {
        value: settingsData.version,
        onChange: (val) => handleUpdate("version", val)
      }
    ),
    serviceAgreement: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ServiceAgreementSetting,
      {
        value: settingsData.serviceAgreement,
        onChange: (val) => handleUpdate("serviceAgreement", val)
      }
    ),
    preference: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PreferenceSetting,
      {
        value: settingsData.preference,
        onChange: (val) => handleUpdate("preference", val)
      }
    ),
    customEnvLogo: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CustomEnvLogoSetting,
      {
        value: settingsData.customEnvLogo,
        onChange: (val) => handleUpdate("customEnvLogo", val)
      }
    ),
    lineSwitch: /* @__PURE__ */ jsxRuntimeExports.jsx(
      LineSwitchSetting,
      {
        value: settingsData.lineSwitch,
        onChange: (val) => handleUpdate("lineSwitch", val)
      }
    ),
    localNetworkCheck: /* @__PURE__ */ jsxRuntimeExports.jsx(
      LocalNetworkCheckSetting,
      {
        value: settingsData.localNetworkCheck,
        onChange: (val) => handleUpdate("localNetworkCheck", val),
        useSystemProxy: settingsData.useSystemProxy !== false,
        onUseSystemProxyChange: (val) => handleUpdate("useSystemProxy", val)
      }
    )
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        ...CONTAINER_STYLES.main,
        height: windowHeight - 300
        // 减去其他顶部区域高度，保证容器有固定高度
      },
      className: "custom-scrollbar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SettingsSidebar,
          {
            items: settingsItems,
            activeKey: activeTabKey,
            onChange: handleTabChange
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              flex: 1,
              // 关键：自动填充剩余空间
              overflowY: "auto",
              height: "100%"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: contentComponents[activeTabKey] })
          }
        )
      ]
    }
  ) });
};
export {
  LocalSettings
};
