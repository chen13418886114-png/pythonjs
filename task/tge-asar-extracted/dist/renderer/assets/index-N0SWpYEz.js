import { j as jsxRuntimeExports, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { T as TextArea, I as Input } from "./index-DlUmoXKA.js";
import { u as useSimpleMessage, B as BusinessErrorHandler } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { u as useUnifiedErrorHandler } from "./useUnifiedErrorHandler-CyiCmBYl.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { k as updateEnv, g as getEnv } from "./api-B2oM9QwQ.js";
import { g as getGroupsData, c as createGroup } from "./api-D2gDtqO_.js";
import { u as updateProxy, g as getCheckerOptions, a as getProxyList, e as getProxy, b as getProxyGroups } from "./api-BMdjgl0_.js";
import { b as useTranslation, d as useNavigate, a2 as useParams, p as getCoreVersions, Z as Collapse, B as Button, M as Modal } from "./index-DIDChr1b.js";
import { A as AltArrowDownActiveIcon, r as generateRandomUA, p as iconLinux, o as iconIOS, k as getOSDisplayLabel, s as getCreateDeviceByOS, u as getReasonableHardwareProfile, v as generateRandomDeviceNameForOS, w as getRandomResolutionForOS, g as getResolutionOptionsForOS, x as getRandomMobileDeviceForOS, y as filterFontsForOS, z as fonts, I as IOS_CREATE_GPU_DEVICE, B as randomFonts, G as EDIT_PAGE_STYLES, H as LINUX_VERSION_OPTIONS, J as IOS_VERSION_OPTIONS, K as ANDROID_VERSION_OPTIONS, M as MACOS_VERSION_OPTIONS, W as WINDOWS_VERSION_OPTIONS, N as deviceAndroid_iOS_v2, O as FORM_FIELD_STYLES, F as FONT_STYLES, Q as CREATE_PAGE_STYLES, U as Upload, t as timezones, l as languages, R as cipherTls, S as glDeviceCandidates, V as buildProxyConfig, i as isHeaderStringFormat, j as handlePasteCookie, X as extractApiProxyForSubmit, Y as kernelToUA, Z as isPresetResolutionForOS } from "./utils-D-V-P5x3.js";
import { A as AltArrowDown } from "./AltArrowDown-vW4SeGUX.js";
import { c as chromeIcon } from "./chrome-yCp0vCwM.js";
import { F as FirefoxIcon, i as iconAndroid, a as iconMac, b as iconWin, P as ProFormTextArea, c as ForwardRefProFormDigit, d as arrowRightIcon } from "./ArrowRight-BFhWYeMp.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
import { c as checkCircleOkIcon } from "./check-circle-ok-CuXNZqTc.js";
import { e as exclamationCircle } from "./exclamation-circle-LQB1o5pt.js";
import { c as checkCircleErrorSvg } from "./check-circle-error-D85NRuT9.js";
import { b as buildProxyAddress, a as copyToClipboard, t as trimProxyParts, c as copy, d as checkCircleLoadingIcon } from "./clipboard-YrV0vYe7.js";
import { c as checkCircleCloseIcon } from "./check-circle-close-K8VDBJ63.js";
import { P as ProForm, V as Vector, E as EyeClosed } from "./EyeClosed-BwFxeH-z.js";
import { r as refreshSvg } from "./Refresh-BdB0rbOl.js";
import { P as PLATFORM_OPTIONS, a as PLATFORM_ICONS } from "./index-D4NgGG9r.js";
import { F as Form } from "./index-DX5guFs9.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { W as WrappedProFormText, P as ProFormList, a as ProFormDependency } from "./index-DZF8Sx1x.js";
import { S as Segmented } from "./index-DQe4xLgO.js";
import { S as Select } from "./index-DEVh_icG.js";
import { R as Row, C as Col } from "./row-D2UU9KGC.js";
import { W as WrappedProFormSelect } from "./index-DMaS-y4G.js";
import { S as Switch } from "./index-D40Y-73q.js";
import { b as Space } from "./index-WcdP_fil.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import { P as Pagination } from "./Pagination-BqK6OjNI.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { D as Divider } from "./index-B915llSv.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./index-cQfWzaKD.js";
import "./zh_CN-Byg1xr3R.js";
import "./isMobile-Cj7BSldQ.js";
import "./progress-D1Q7e0aZ.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./index-BIHa3Eo2.js";
import "./useForm-CHF_kg3K.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./iconUtil-CqK1_UaM.js";
import "./index-NktsPs4f.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./debounce-BPaOR2sX.js";
import "./index-txMNv08l.js";
import "./index-jWjBL2Ac.js";
import "./index-BSZRsrCi.js";
import "./index-CefheRKT.js";
import "./objectSpread2-6CgTJEm6.js";
import "./Breadcrumb-CeHzzQqZ.js";
const iconsMap = {
  Windows: iconWin,
  macOS: iconMac,
  iOS: iconIOS,
  Android: iconAndroid,
  Linux: iconLinux
};
const renderOSOption = (osName, iconName, versionItems, formData, setFormData, form, onVersionChange) => {
  const isActive = formData.os === osName;
  const dropdownMenu = {
    items: versionItems.map(({ key, label, version }) => ({
      key,
      label: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          style: {
            fontSize: 16,
            fontWeight: 500,
            width: 110,
            display: "inline-block"
          },
          children: label
        }
      ),
      onClick: () => {
        if (onVersionChange) {
          onVersionChange(osName, version);
          return;
        }
        const currentFormData = form.getFieldsValue(true);
        const chromeVersion = currentFormData.kernel;
        const newUA = generateRandomUA(chromeVersion, osName);
        const newData = {
          ...currentFormData,
          os: osName,
          platformVersion: version,
          userAgent: newUA
        };
        setFormData(newData);
        form.setFieldsValue(newData);
      }
    }))
  };
  return {
    label: /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { trigger: ["click"], placement: "bottom", menu: dropdownMenu, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          cursor: "pointer"
          // 让整个区域看起来是可点的
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                width: "1rem",
                height: "1rem",
                display: "flex",
                filter: isActive ? iconName === "Linux" ? "none" : "brightness(0) invert(1)" : "grayscale(1) opacity(0.8)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: iconsMap[iconName],
                  alt: String(osName),
                  style: { width: "100%", height: "100%" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.875rem", fontWeight: 500 }, children: formData.os === osName ? getOSDisplayLabel(formData.os, formData.platformVersion) : osName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                width: "1rem",
                height: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: AltArrowDownActiveIcon,
                  alt: "Down",
                  style: { width: "1rem", height: "1rem" }
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowDown, alt: "Down", style: { width: "1rem", height: "1rem" } })
            }
          )
        ]
      }
    ) }),
    value: osName
  };
};
const handleKernelChange = (value, _formData, setFormData, form) => {
  const currentFormData = form.getFieldsValue(true);
  const version = value;
  const os_fp = currentFormData.os;
  const newUA = generateRandomUA(version, os_fp);
  const newData = {
    ...currentFormData,
    kernel: value,
    userAgent: newUA
  };
  setFormData(newData);
  form.setFieldsValue(newData);
};
const renderBrowserLabel = (browserKey, formData, setFormData, form, versions) => {
  const isSelected = formData.browser === browserKey;
  const icons = {
    chrome: chromeIcon,
    firefox: FirefoxIcon
  };
  const names = {
    chrome: "Chrome",
    firefox: "Firefox"
  };
  const menuItems = versions.map((v) => ({
    key: v.label,
    label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        style: {
          fontSize: "1rem",
          fontWeight: 500,
          width: "6.875rem",
          display: "inline-block"
        },
        children: [
          "Chrome ",
          v.label
        ]
      }
    ),
    onClick: () => handleKernelChange(v.label, formData, setFormData, form)
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dropdown, { trigger: ["click"], placement: "bottom", menu: { items: menuItems }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        textAlign: "center",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        cursor: "pointer"
        // ⬅️ 整体可点
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: icons[browserKey],
            alt: names[browserKey],
            style: { width: "1rem", height: "1rem" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: "0.875rem", fontWeight: 500 }, children: [
          names[browserKey],
          " ",
          isSelected ? formData.kernel || "" : ""
        ] }),
        isSelected ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowDownActiveIcon, alt: "Down", style: { width: "1rem", height: "1rem" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowDown, alt: "Down", style: { width: "1rem", height: "1rem" } })
      ]
    }
  ) });
};
const segmentedContainer = "_segmentedContainer_1nl7d_1";
const inputContainer = "_inputContainer_1nl7d_15";
const styles = {
  segmentedContainer,
  inputContainer
};
const EditBrowser = () => {
  const { t, i18n } = useTranslation("envs");
  const navigate = useNavigate();
  const { handleError, handleProxyError, handleEnvError } = useUnifiedErrorHandler();
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const message = useAntdMessage();
  const { height: windowHeight, width: windowWidth } = useWindowSize();
  const isEn = i18n?.language?.toLowerCase().startsWith("en") === true;
  const isRu = i18n?.language?.toLowerCase().startsWith("ru") === true;
  const labelBaseWidth = isRu ? 240 : isEn ? 200 : 150;
  const labelWidth = labelBaseWidth / 1920 * windowWidth;
  const [loading, setLoading] = reactExports.useState(false);
  const [proxyLoading, setProxyLoading] = reactExports.useState(false);
  const [form] = Form.useForm();
  const [proxyResult, setProxyResult] = reactExports.useState(null);
  const [proxyList, setProxyList] = reactExports.useState([]);
  const [proxyPage, setProxyPage] = reactExports.useState(1);
  const [proxyTotal, setProxyTotal] = reactExports.useState(0);
  const [proxyPageSize, setProxyPageSize] = reactExports.useState(10);
  const [proxyGroupId, setProxyGroupId] = reactExports.useState(void 0);
  const [proxyGroups, setProxyGroups] = reactExports.useState([]);
  const [isLoadingProxyList, setIsLoadingProxyList] = reactExports.useState(false);
  const [batchChecking, setBatchChecking] = reactExports.useState(false);
  const [proxyDropdownOpen, setProxyDropdownOpen] = reactExports.useState(void 0);
  const [apiProxyLoading, setApiProxyLoading] = reactExports.useState(false);
  const [apiProxyPreview, setApiProxyPreview] = reactExports.useState(null);
  const [ipCheckerDefault, setIpCheckerDefault] = reactExports.useState("https://iprust.io/ip.json");
  const [checkerOptions, setCheckerOptions] = reactExports.useState([]);
  const [mergeCookieModalVisible, setMergeCookieModalVisible] = reactExports.useState(false);
  const [newCookieValue, setNewCookieValue] = reactExports.useState("");
  const [platformSelectModalVisible, setPlatformSelectModalVisible] = reactExports.useState(false);
  const [pendingHeaderString, setPendingHeaderString] = reactExports.useState("");
  const [selectedPlatform, setSelectedPlatform] = reactExports.useState("openai");
  const [customDomain, setCustomDomain] = reactExports.useState("");
  const [cookieInputSource, setCookieInputSource] = reactExports.useState("main");
  const proxyHostValue = Form.useWatch("proxyHost", form);
  const proxyPortValue = Form.useWatch("proxyPort", form);
  const proxyUsernameValue = Form.useWatch("proxyUsername", form);
  const proxyPasswordValue = Form.useWatch("proxyPassword", form);
  const proxyIdValue = Form.useWatch("proxyId", form);
  const proxyCopyPreview = reactExports.useMemo(() => {
    const preview = buildProxyAddress({
      host: proxyHostValue,
      port: proxyPortValue,
      username: proxyUsernameValue,
      password: proxyPasswordValue
    });
    if (preview) {
      return preview;
    }
    return t("create.batch.copyTooltipEmpty");
  }, [proxyHostValue, proxyPortValue, proxyUsernameValue, proxyPasswordValue, t]);
  const formatProxyLastChecked = (ts) => {
    if (!ts) {
      return t("modal.proxy.lastCheckedNever", {
        defaultValue: "未检测过"
      });
    }
    const d = typeof ts === "string" ? new Date(ts) : ts;
    if (Number.isNaN(d.getTime())) {
      return t("modal.proxy.lastCheckedNever", {
        defaultValue: "未检测过"
      });
    }
    const diffMs = Date.now() - d.getTime();
    if (diffMs < 60 * 1e3) {
      return t("modal.proxy.lastCheckedJustNow", {
        defaultValue: "刚刚"
      });
    }
    const diffMinutes = Math.floor(diffMs / (1e3 * 60));
    if (diffMinutes < 60) {
      return t("modal.proxy.lastCheckedMinutes", {
        count: diffMinutes,
        defaultValue: `${diffMinutes}分钟`
      });
    }
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
      return t("modal.proxy.lastCheckedHours", {
        count: diffHours,
        defaultValue: `${diffHours}小时`
      });
    }
    const diffDays = Math.floor(diffHours / 24);
    return t("modal.proxy.lastCheckedDays", {
      count: diffDays,
      defaultValue: `${diffDays}天`
    });
  };
  const truncateProxyText = (s, max = 12) => {
    if (!s) return "";
    return s.length > max ? `${s.slice(0, max)}…` : s;
  };
  const updateProxyItem = reactExports.useCallback(
    (id2, patch) => {
      setProxyList(
        (prev) => prev.map((p) => String(p.id) === String(id2) ? { ...p, ...patch } : p)
      );
    },
    []
  );
  const proxyOptions = reactExports.useMemo(() => {
    return proxyList.filter((p) => p.protocol && ["http", "socks5"].includes(p.protocol)).map((p) => {
      const status = p.status;
      const lastCheckedTime = p.lastCheckedTime;
      const isChecked = !!lastCheckedTime;
      const isOk = status === 1 || status === 2;
      const isChecking = status === 4;
      let iconSrc = checkCircleCloseIcon;
      if (isChecking) {
        iconSrc = checkCircleLoadingIcon;
      } else if (isOk) {
        iconSrc = checkCircleOkIcon;
      } else if (status === 3) {
        iconSrc = checkCircleErrorSvg;
      }
      return {
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: `${p.protocol}://${p.host}:${p.port}` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          color: "var(--app-text-muted)",
                          fontSize: "0.75rem"
                        },
                        children: `IPV4 | ${truncateProxyText(p.username, 36)} | ${t("modal.proxy.boundEnv", { defaultValue: "已绑环境" })}: ${p.envs?.length ?? 0}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        style: {
                          color: "var(--app-text-muted)",
                          fontSize: "0.75rem"
                        },
                        children: [
                          p.realIp ?? "-",
                          " | ",
                          formatProxyLastChecked(p.lastCheckedTime)
                        ]
                      }
                    )
                  ]
                }
              ),
              (isChecked || isChecking) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: iconSrc,
                  alt: "",
                  className: isChecking ? "spin" : void 0,
                  style: { width: "1rem", height: "1rem", flexShrink: 0, cursor: "pointer" },
                  onClick: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    void handleInlineCheck(p);
                  }
                }
              )
            ]
          }
        ),
        title: `${p.protocol}://${p.host}:${p.port}`,
        value: String(p.id ?? ""),
        item: p
      };
    });
  }, [proxyList]);
  const validProxyId = reactExports.useMemo(() => {
    if (proxyIdValue === void 0 || proxyIdValue === null) return void 0;
    const exists = proxyOptions.some((opt) => opt.value === proxyIdValue);
    return exists ? proxyIdValue : void 0;
  }, [proxyIdValue, proxyOptions]);
  const handleProxyCopy = reactExports.useCallback(async () => {
    const proxyAddress = buildProxyAddress({
      host: form.getFieldValue("proxyHost"),
      port: form.getFieldValue("proxyPort"),
      username: form.getFieldValue("proxyUsername"),
      password: form.getFieldValue("proxyPassword")
    });
    if (!proxyAddress) {
      showWarning(t("create.batch.copyEmptyWarning"));
      return;
    }
    try {
      await copyToClipboard(proxyAddress);
      showSuccess(t("create.batch.copySuccess"));
    } catch (error) {
      console.error("Copy proxy address failed:", error);
      showError(t("create.batch.copyFailed"));
    }
  }, [form, showError, showSuccess, showWarning, t]);
  const parseQRCode = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error(t("create.batch.parseFailed")));
            return;
          }
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          ctx.getImageData(0, 0, canvas.width, canvas.height);
          try {
            const mockSecret = "JBSWY3DPEHPK3PXP";
            resolve(mockSecret);
          } catch {
            reject(new Error(t("create.batch.qrCodeParseFailed")));
          }
        };
        img.onerror = () => reject(new Error(t("create.batch.parseFailed")));
        img.src = e.target?.result;
      };
      reader.onerror = () => reject(new Error(t("create.batch.parseFailed")));
      reader.readAsDataURL(file);
    });
  };
  const randomDevice = getCreateDeviceByOS("Windows");
  const seedRandom = (seed) => {
    let x = Math.sin(seed) * 1e4;
    return () => {
      x = Math.sin(x) * 1e4;
      return x - Math.floor(x);
    };
  };
  const randint = (rand, a, b) => {
    return Math.floor(rand() * (b - a + 1)) + a;
  };
  const randomFonts$1 = (os) => {
    const pool = filterFontsForOS(fonts, os);
    const randomFonts2 = [];
    const seed = Math.floor(Math.random() * 1e4);
    const rand = seedRandom(seed);
    for (let i = seed % 23; i < 50; i++) {
      const rd = randint(rand, 0, pool.length - 1);
      randomFonts2.push(pool[rd]);
    }
    return randomFonts2.join(",");
  };
  const generateRandomMacAddress = () => {
    const hexDigits = "0123456789ABCDEF";
    const octets = [];
    const firstByte = ["02", "06", "0A", "0E"][Math.floor(Math.random() * 4)];
    octets.push(firstByte);
    for (let i = 0; i < 5; i++) {
      const octet = hexDigits[Math.floor(Math.random() * 16)] + hexDigits[Math.floor(Math.random() * 16)];
      octets.push(octet);
    }
    return octets.join(":");
  };
  const defaultHardwareProfile = getReasonableHardwareProfile("Windows");
  const initialFormData = {
    browserName: "",
    os: "Windows",
    browser: "chrome",
    platformVersion: "15.0.0",
    kernel: "135",
    userAgent: generateRandomUA("135", "Windows"),
    isEncrypt: false,
    proxyType: "direct",
    proxyId: void 0,
    rawProxyInput: "",
    // 新增字段
    webrtc: "disable",
    timezone: { mode: "ip", value: "" },
    timezoneBaseIp: true,
    geolocation: { mode: "ip", value: { lat: "", lng: "" } },
    geolocationBaseIp: true,
    language: { mode: "ip", value: "" },
    languageBaseIp: true,
    uiLanguage: { mode: "ip", value: "" },
    uiLanguageBaseIp: true,
    resolution: {
      mode: "custom",
      value: getRandomResolutionForOS("Windows")
    },
    windowSize: { mode: "default", value: { width: 1e3, height: 1e3 } },
    fonts: { mode: "custom", value: randomFonts$1("Windows") },
    webgl: {
      mode: "custom",
      value: {
        glVendor: randomDevice.glVendor,
        glRender: randomDevice.glRender
      }
    },
    webgpu: {
      mode: "webgl",
      value: {
        gpuVendor: randomDevice.gpuVendor,
        gpuArch: randomDevice.gpuArch
      }
    },
    canvas: { mode: "random", value: true },
    audioContext: { mode: "random", value: true },
    speechVoices: { mode: "random", value: true },
    clientRects: { mode: "random", value: true },
    doNotTrack: { mode: "disable", value: false },
    cpu: { mode: "custom", value: defaultHardwareProfile.cpu },
    ram: { mode: "custom", value: defaultHardwareProfile.ram },
    deviceMedia: { mode: "random", value: true },
    deviceName: { mode: "custom", value: generateRandomDeviceNameForOS("Windows") },
    macAddress: { mode: "custom", value: generateRandomMacAddress() },
    portScanProtection: { mode: "disable", value: "" },
    hardwareAcceleration: { mode: "enable", value: true },
    battery: { mode: "privacy", value: true },
    bluetooth: { mode: "privacy", value: true },
    disableTLS: { mode: "disable", value: [] },
    disableSandbox: { mode: "disable", value: false },
    startupParams: "",
    IPChecker: "https://iprust.io/ip.json",
    proxyHost: "",
    proxyUsername: "",
    proxyPassword: "",
    proxyPort: 0,
    proxyTimezone: "",
    groupId: "",
    startPage: {
      mode: "none",
      value: []
    },
    otherConfig: {
      openConfigPage: true,
      checkPage: true,
      extensionTab: false
    },
    accountInfo: [
      {
        url: "",
        platform: "",
        account: "",
        password: "",
        twofa: "",
        security: true
      }
    ],
    seed: Math.floor(Math.random() * 1e4),
    proxy: "",
    remark: "",
    tags: [],
    cookie: "",
    disableImages: false,
    randomFingerprint: false,
    syncCookies: true,
    syncTabs: false,
    syncIndexedDb: false,
    syncLocalStorage: false,
    syncBookmark: false,
    syncPasswords: false,
    syncHistory: false,
    syncExtensions: false,
    syncSessionStorage: false,
    clearCacheOnStart: false,
    clearCachePreserveExtensionsOnStart: false,
    clearCookiesOnStart: false,
    clearHistoryOnStart: false,
    blockLargeImages: false,
    maxImageKB: 300,
    disableMediaAutoplay: false,
    muteAllMedia: false,
    disableGoogleTranslate: false,
    disableSavePasswordPrompt: false,
    disableNotifications: false,
    blockClipboardRead: false,
    stopOnNetworkIssue: false,
    stopOnIPChange: false,
    stopOnCountryChange: false
  };
  const { id } = useParams();
  const [proxyInputType, setProxyInputType] = reactExports.useState("new");
  const [formData, setFormData] = reactExports.useState(initialFormData);
  const commonLabelCol = { style: { width: 260, whiteSpace: "normal", wordBreak: "break-word" } };
  const resolutionOptions = reactExports.useMemo(
    () => getResolutionOptionsForOS(formData.os).map((res) => ({ label: res, value: res })),
    [formData.os]
  );
  const [groups, setGroups] = reactExports.useState([]);
  const getGlobalIpCheckerDefault = async () => {
    const fallback = "https://iprust.io/ip.json";
    let next = fallback;
    if (window.api && typeof window.api.get === "function") {
      try {
        const teamIdRes = await window.api.get("currentTeamId");
        const teamId = teamIdRes?.data;
        if (teamId !== void 0 && teamId !== null) {
          const cacheKey = `globalSettings_${teamId}`;
          const res = await window.api.get(cacheKey);
          const data = res.data;
          const list = Array.isArray(data?.ipCheckList) ? data.ipCheckList : void 0;
          if (Array.isArray(list) && typeof list[0] === "string" && list[0]) {
            next = list[0];
          }
        }
      } catch {
      }
    }
    setIpCheckerDefault(next);
    return next;
  };
  const isObjectRecord = (value2) => {
    return typeof value2 === "object" && value2 !== null && !Array.isArray(value2);
  };
  const parseObjectValue = (value2, fallback, label) => {
    try {
      if (!value2) return fallback;
      const parsed = typeof value2 === "string" ? JSON.parse(value2) : value2;
      return isObjectRecord(parsed) ? parsed : fallback;
    } catch (err) {
      console.error(`${label} 解析失败:`, err);
      return fallback;
    }
  };
  const parseAccountInfo = (value2) => {
    try {
      if (!value2) return [];
      const parsed = typeof value2 === "string" ? JSON.parse(value2) : value2;
      return (Array.isArray(parsed) ? parsed : []).map((item) => ({
        ...item,
        ...item.platform === "custom" ? { customUrl: item.url } : {}
      }));
    } catch (err) {
      console.error("accountInfo 解析失败:", err);
      return [];
    }
  };
  const convertApiDataToFormData = (apiData, defaultIpChecker) => {
    const fingerprint = parseObjectValue(
      apiData.fingerprint,
      {},
      "fingerprint"
    );
    const accountInfoJson = parseAccountInfo(apiData.accountInfo);
    const proxy = parseObjectValue(apiData.proxy, {}, "proxy");
    const startInfo = parseObjectValue(apiData.startInfo, {}, "startInfo");
    const otherConfig = startInfo.otherConfig ?? {};
    const timezoneBaseIp = fingerprint.timezoneBaseIp ?? true;
    const languageBaseIp = fingerprint.languageBaseIp ?? true;
    const uiLanguageBaseIp = fingerprint.uiLanguageBaseIp ?? true;
    const geolocationBaseIp = fingerprint.geolocationBaseIp ?? true;
    let geolocationMode = "ip";
    const lat = fingerprint.lat ?? fingerprint.geolocation?.lat;
    const lng = fingerprint.lng ?? fingerprint.geolocation?.lng;
    if (geolocationBaseIp) {
      geolocationMode = "ip";
    } else {
      const hasGeolocation = lat || lng;
      const isDisabled = lat === "disable" || lng === "disable";
      geolocationMode = isDisabled ? "disable" : hasGeolocation ? "custom" : "disable";
    }
    return {
      browserName: apiData.browserName ?? "",
      os: fingerprint.os ?? "",
      browser: fingerprint.browser ?? "chrome",
      platformVersion: fingerprint.platformVersion ?? "",
      kernel: fingerprint.kernel ?? "",
      userAgent: fingerprint.userAgent ?? (fingerprint.kernel ? kernelToUA[fingerprint.kernel] : "") ?? "",
      isEncrypt: fingerprint.isEncrypt ?? false,
      proxyId: apiData.proxyId ?? "",
      proxy: "",
      rawProxyInput: "",
      proxyType: proxy.protocol ?? "direct",
      proxyHost: proxy.host ?? "",
      proxyPort: proxy.port ?? 0,
      proxyUsername: proxy.username ?? "",
      proxyPassword: proxy.password ?? "",
      proxyTimezone: proxy.timezone ?? "",
      IPChecker: typeof proxy.ipChecker === "string" && proxy.ipChecker ? proxy.ipChecker : defaultIpChecker,
      webrtc: fingerprint.webrtc ?? "real",
      timezone: {
        mode: timezoneBaseIp ? "ip" : "custom",
        value: fingerprint.timezone ?? ""
      },
      timezoneBaseIp,
      geolocation: {
        mode: geolocationMode,
        value: {
          lat: lat ?? "",
          lng: lng ?? ""
        }
      },
      geolocationBaseIp,
      language: {
        mode: languageBaseIp ? "ip" : "custom",
        value: fingerprint.language ?? "en-US"
      },
      languageBaseIp,
      uiLanguage: {
        mode: uiLanguageBaseIp ? "ip" : "custom",
        value: fingerprint.uiLanguage ?? ""
      },
      uiLanguageBaseIp,
      resolution: (() => {
        if (!fingerprint.resolution) return { mode: "random", value: "" };
        if (isPresetResolutionForOS(fingerprint.os, fingerprint.resolution)) {
          return { mode: "custom", value: fingerprint.resolution };
        }
        const parts = fingerprint.resolution.split("x");
        return {
          mode: "custom",
          value: "__custom__",
          customWidth: parts[0] ? Number(parts[0]) : void 0,
          customHeight: parts[1] ? Number(parts[1]) : void 0
        };
      })(),
      windowSize: {
        mode: fingerprint.windowWidth && fingerprint.windowHeight ? "custom" : "default",
        value: {
          width: fingerprint.windowWidth ?? 1e3,
          height: fingerprint.windowHeight ?? 1e3
        }
      },
      fonts: {
        mode: fingerprint.fonts ? "custom" : "default",
        value: fingerprint.fonts ?? ""
      },
      webgl: {
        mode: fingerprint.glVendor || fingerprint.glRender || fingerprint.webgl ? "custom" : "real",
        value: {
          glVendor: fingerprint.glVendor ?? fingerprint.webgl?.glVendor ?? "",
          glRender: fingerprint.glRender ?? fingerprint.webgl?.glRender ?? ""
        }
      },
      webgpu: (() => {
        const gpuVendor = fingerprint.gpuVendor;
        const gpuArch = fingerprint.gpuArch;
        if (gpuVendor === "disable" || gpuArch === "disable") {
          return { mode: "disable", value: { gpuVendor: "", gpuArch: "" } };
        }
        if (gpuVendor === "real" || gpuArch === "real") {
          return { mode: "real", value: { gpuVendor: "", gpuArch: "" } };
        }
        const glVendor = fingerprint.glVendor ?? fingerprint.webgl?.glVendor ?? "";
        const glRender = fingerprint.glRender ?? fingerprint.webgl?.glRender ?? "";
        const gpuInfo = getGPUInfo(glRender, glVendor) || { gpuVendor: "", gpuArch: "" };
        return { mode: "webgl", value: { gpuVendor: gpuInfo.gpuVendor, gpuArch: gpuInfo.gpuArch } };
      })(),
      canvas: {
        mode: fingerprint.canvas ? "random" : "real",
        value: fingerprint.canvas ?? true
      },
      audioContext: {
        mode: fingerprint.audioContext ? "random" : "real",
        value: fingerprint.audioContext ?? true
      },
      speechVoices: {
        mode: fingerprint.speechVoices ? "random" : "real",
        value: fingerprint.speechVoices ?? true
      },
      clientRects: {
        mode: fingerprint.clientRects ? "random" : "real",
        value: fingerprint.clientRects ?? true
      },
      doNotTrack: {
        mode: fingerprint.doNotTrack ? "enable" : "disable",
        value: fingerprint.doNotTrack ?? false
      },
      cpu: {
        mode: fingerprint.cpu ? "custom" : "real",
        value: fingerprint.cpu ?? 8
      },
      ram: {
        mode: fingerprint.ram ? "custom" : "real",
        value: fingerprint.ram ?? 16
      },
      deviceMedia: {
        mode: fingerprint.deviceMedia !== void 0 && fingerprint.deviceMedia !== false ? "random" : "disable",
        value: Boolean(fingerprint.deviceMedia ?? true)
      },
      deviceName: {
        mode: fingerprint.deviceName ? "custom" : "real",
        value: fingerprint.deviceName ?? ""
      },
      macAddress: {
        mode: fingerprint.macAddress ? "custom" : "real",
        value: fingerprint.macAddress ?? ""
      },
      portScanProtection: {
        mode: fingerprint.portScanProtection ? "enable" : "disable",
        value: fingerprint.portScanProtection ?? ""
      },
      hardwareAcceleration: {
        mode: fingerprint.hardwareAcceleration ? "enable" : "disable",
        value: !!fingerprint.hardwareAcceleration
      },
      battery: {
        mode: fingerprint.battery ? "privacy" : "real",
        value: !!fingerprint.battery
      },
      bluetooth: {
        mode: fingerprint.bluetooth ? "privacy" : "real",
        value: !!fingerprint.bluetooth
      },
      disableTLS: {
        mode: Array.isArray(fingerprint.disableTLS) && fingerprint.disableTLS.length === 0 || !fingerprint.disableTLS ? "disable" : "enable",
        value: fingerprint.disableTLS ?? []
      },
      disableSandbox: {
        mode: fingerprint.disableSandbox ? "enable" : "disable",
        value: !!fingerprint.disableSandbox
      },
      startupParams: fingerprint.startupParams ?? "",
      groupId: apiData.groupId ?? void 0,
      remark: apiData.remark ?? "",
      tags: [],
      seed: fingerprint.seed ?? Math.floor(Math.random() * 1e4),
      cookie: apiData.cookie ?? "",
      startPage: {
        mode: startInfo.startPage?.mode === "custom" ? "custom" : startInfo.startPage?.mode === "last" ? "last" : "none",
        value: startInfo.startPage?.value ?? []
      },
      otherConfig: {
        openConfigPage: otherConfig.openConfigPage ?? false,
        checkPage: otherConfig.checkPage ?? false,
        extensionTab: otherConfig.extensionTab ?? false
      },
      accountInfo: accountInfoJson,
      disableImages: fingerprint.disableImages ?? false,
      randomFingerprint: fingerprint.randomFingerprint ?? false,
      syncCookies: fingerprint.syncCookies ?? false,
      syncTabs: fingerprint.syncTabs ?? false,
      syncIndexedDb: fingerprint.syncIndexedDb ?? false,
      syncLocalStorage: fingerprint.syncLocalStorage ?? false,
      syncBookmark: fingerprint.syncBookmark ?? false,
      syncPasswords: fingerprint.syncPasswords ?? false,
      syncHistory: fingerprint.syncHistory ?? false,
      syncExtensions: fingerprint.syncExtensions ?? false,
      syncSessionStorage: fingerprint.syncSessionStorage ?? false,
      clearCacheOnStart: fingerprint.clearCacheOnStart ?? false,
      clearCachePreserveExtensionsOnStart: fingerprint.clearCachePreserveExtensionsOnStart ?? false,
      clearCookiesOnStart: fingerprint.clearCookiesOnStart ?? false,
      clearHistoryOnStart: fingerprint.clearHistoryOnStart ?? false,
      blockLargeImages: fingerprint.blockLargeImages ?? false,
      maxImageKB: fingerprint.maxImageKB ?? 300,
      disableMediaAutoplay: fingerprint.disableMediaAutoplay ?? false,
      muteAllMedia: fingerprint.muteAllMedia ?? false,
      disableGoogleTranslate: fingerprint.disableGoogleTranslate ?? false,
      disableSavePasswordPrompt: fingerprint.disableSavePasswordPrompt ?? false,
      disableNotifications: fingerprint.disableNotifications ?? false,
      blockClipboardRead: fingerprint.blockClipboardRead ?? false,
      stopOnNetworkIssue: fingerprint.stopOnNetworkIssue ?? false,
      stopOnIPChange: fingerprint.stopOnIPChange ?? false,
      stopOnCountryChange: fingerprint.stopOnCountryChange ?? false,
      apiProxyProvider: proxy.provider ?? "",
      apiProxyProtocol: proxy.protocol ?? "",
      fetchStrategy: proxy.fetchStrategy ?? "",
      avoidUsedIp: Boolean(proxy.avoidUsedIp),
      apiProxyUrl: proxy.fetchUrl ?? "",
      _originFingerprint: fingerprint,
      // 移动设备回显 - 从 fingerprint.mobileDeviceName 中恢复
      mobileDevice: fingerprint.mobileDeviceName ? deviceAndroid_iOS_v2.find((d) => d.name === fingerprint.mobileDeviceName) : void 0
    };
  };
  const getGPUInfo = (glRender, glVendor) => {
    const exactMatch = glDeviceCandidates.find(
      (device) => device.glVendor === glVendor && device.glRender === glRender
    );
    if (exactMatch) {
      return {
        gpuVendor: exactMatch.gpuVendor,
        gpuArch: exactMatch.gpuArch
      };
    }
    const partialMatch = glDeviceCandidates.find(
      (device) => device.glVendor === glVendor && glRender.includes(device.glRender.split(" Direct3D11")[0])
    );
    if (partialMatch) {
      return {
        gpuVendor: partialMatch.gpuVendor,
        gpuArch: partialMatch.gpuArch
      };
    }
    return null;
  };
  const testProxy = reactExports.useCallback(async () => {
    const currentValues = form.getFieldsValue(true);
    if (!currentValues.proxyHost || !currentValues.proxyPort) {
      return null;
    }
    setProxyResult(null);
    setProxyLoading(true);
    const proxyData = {
      protocol: currentValues.proxyType,
      host: currentValues.proxyHost,
      port: currentValues.proxyPort,
      username: currentValues.proxyUsername,
      password: currentValues.proxyPassword,
      ipChecker: currentValues.IPChecker,
      fetchUrl: currentValues.apiProxyUrl,
      fetchStrategy: currentValues.fetchStrategy
    };
    if (window.api && typeof window.api.check === "function") {
      try {
        const result = await window.api.check(proxyData);
        if (result.success && result.data) {
          showSuccess(t("modal.proxyForm.testSuccess"));
          const newData = {
            ...currentValues,
            proxyTimezone: result.data.timezone || ""
          };
          setFormData(newData);
          form.setFieldsValue({ proxyTimezone: result.data.timezone || "" });
          setProxyResult({
            success: true,
            data: result.data
          });
        } else {
          handleProxyError("connection", `${t("modal.proxyForm.testFailed")}: ${result.message}`);
          setProxyResult({
            success: false,
            message: result.message
          });
        }
        return result;
      } catch (error) {
        showError(
          `Electron API${t("create.unknown")}: ${error instanceof Error ? error.message : String(error)}`
        );
        setProxyResult(null);
        return null;
      } finally {
        setProxyLoading(false);
      }
    } else {
      showWarning(t("modal.proxyForm.electronOnly"));
      return null;
    }
  }, [form, handleProxyError, showError, showSuccess, showWarning, t]);
  const handleTestProxyClick = async () => {
    const result = await testProxy();
    if (!result) return;
    const proxyId = form.getFieldValue("proxyId");
    if (!proxyId) return;
    const data = result.data || {};
    const country = data?.country || "";
    const countryCode = data?.countryCode || "";
    const location = data?.loc ? data.loc : data?.latitude && data?.longitude ? `${data.latitude},${data.longitude}` : "";
    const patch = {
      status: result.success ? 2 : 3,
      timezone: data?.timezone || "",
      realIp: data?.ip || "",
      lastIp: data?.ip || "",
      lastCountry: country,
      lastCountryCode: countryCode,
      lastLocation: location,
      lastCheckedTime: /* @__PURE__ */ new Date()
    };
    updateProxyItem(proxyId, patch);
    void updateProxy({
      id: String(proxyId),
      status: patch.status,
      lastIp: patch.lastIp,
      lastCountry: patch.lastCountry,
      lastCountryCode: patch.lastCountryCode,
      lastLocation: patch.lastLocation,
      timezone: patch.timezone,
      realIp: patch.realIp
    });
  };
  const handleInlineCheck = reactExports.useCallback(
    async (proxy) => {
      const id2 = proxy.id;
      if (!id2) return;
      const updated = {
        proxyId: String(proxy.id ?? ""),
        proxyHost: proxy.host ?? "",
        proxyPort: Number(proxy.port ?? 0),
        proxyUsername: proxy.username ?? "",
        proxyPassword: proxy.password ?? "",
        proxyType: proxy.protocol || "direct",
        proxyTimezone: proxy.timezone ?? "",
        IPChecker: typeof proxy.ipChecker === "string" && proxy.ipChecker ? proxy.ipChecker : ipCheckerDefault
      };
      setFormData((prev) => ({ ...prev, ...updated }));
      form.setFieldsValue(updated);
      updateProxyItem(id2, { status: 4 });
      const result = await testProxy();
      if (!result) {
        updateProxyItem(id2, { status: 3 });
        return;
      }
      const data = result.data || {};
      const country = data?.country || "";
      const countryCode = data?.countryCode || "";
      const location = data?.loc ? data.loc : data?.latitude && data?.longitude ? `${data.latitude},${data.longitude}` : "";
      const patch = {
        status: result.success ? 2 : 3,
        timezone: data?.timezone || "",
        realIp: data?.ip || "",
        lastIp: data?.ip || "",
        lastCountry: country,
        lastCountryCode: countryCode,
        lastLocation: location,
        lastCheckedTime: /* @__PURE__ */ new Date()
      };
      updateProxyItem(id2, patch);
      if (typeof id2 === "number") {
        void updateProxy({
          id: String(id2),
          status: patch.status,
          lastIp: patch.lastIp,
          lastCountry: patch.lastCountry,
          lastCountryCode: patch.lastCountryCode,
          lastLocation: patch.lastLocation,
          timezone: patch.timezone,
          realIp: patch.realIp
        });
      }
    },
    [form, ipCheckerDefault, setFormData, testProxy, updateProxyItem]
  );
  const handleInlineCheckAll = reactExports.useCallback(async () => {
    const list = proxyList.filter((p) => p.protocol && ["http", "socks5"].includes(p.protocol));
    if (!list.length) {
      showWarning(t("modal.proxyForm.testFailed"));
      return;
    }
    setBatchChecking(true);
    try {
      for (const p of list) {
        await handleInlineCheck(p);
      }
    } finally {
      setBatchChecking(false);
    }
  }, [handleInlineCheck, proxyList, showWarning, t]);
  const loadProxyList = async (page = 1, checkProxyId = true, pageSizeOverride, groupId) => {
    setIsLoadingProxyList(true);
    try {
      const size = pageSizeOverride ?? proxyPageSize;
      const params = {
        current: page,
        pageSize: size
      };
      const effectiveGroupId = groupId ?? proxyGroupId;
      if (effectiveGroupId) {
        params.groupId = effectiveGroupId;
      }
      const res = await getProxyList(params);
      const data = res.data && Array.isArray(res.data) ? res.data : Array.isArray(res.data?.list) ? res.data?.list : [];
      const nextPageSize = res.pageSize ?? size;
      const nextTotal = res.total ?? data.length;
      setProxyList(data);
      setProxyPage(page);
      setProxyPageSize(nextPageSize);
      setProxyTotal(nextTotal);
      if (checkProxyId && formData?.proxyId) {
        const proxyId = formData.proxyId;
        let selectedProxy = data.find((p) => String(p.id) === proxyId);
        if (!selectedProxy) {
          try {
            const { data: proxy } = await getProxy(proxyId);
            if (proxy) {
              setProxyList((prev) => {
                const alreadyExists = prev.some((p) => p.id === proxy.id);
                return alreadyExists ? prev : [...prev, proxy];
              });
              selectedProxy = proxy;
            }
          } catch (error) {
            console.error("Failed to load proxy:", error);
            const cleared = {
              proxyId: void 0,
              proxyHost: "",
              proxyPort: 0,
              proxyUsername: "",
              proxyPassword: "",
              proxyType: "direct",
              proxyTimezone: ""
            };
            setFormData((prev) => ({ ...prev, ...cleared }));
            form.setFieldsValue(cleared);
            return;
          }
        }
        if (selectedProxy) {
          if (selectedProxy?.protocol !== "direct") {
            const updated = {
              proxyId: String(selectedProxy.id ?? ""),
              proxyHost: selectedProxy.host ?? "",
              proxyPort: selectedProxy.port ?? 0,
              proxyUsername: selectedProxy.username ?? "",
              proxyPassword: selectedProxy.password ?? "",
              proxyType: selectedProxy.protocol ?? "",
              proxyTimezone: selectedProxy.timezone ?? "",
              IPChecker: typeof selectedProxy.ipChecker === "string" && selectedProxy.ipChecker ? selectedProxy.ipChecker : ipCheckerDefault
            };
            setFormData((prev) => ({ ...prev, ...updated }));
            form.setFieldsValue(updated);
          }
        } else {
          const cleared = {
            proxyId: void 0,
            proxyHost: "",
            proxyPort: 0,
            proxyUsername: "",
            proxyPassword: "",
            proxyType: "direct",
            proxyTimezone: ""
          };
          setFormData((prev) => ({ ...prev, ...cleared }));
          form.setFieldsValue(cleared);
        }
      }
    } finally {
      setIsLoadingProxyList(false);
    }
  };
  reactExports.useEffect(() => {
    getCheckerOptions().then(setCheckerOptions);
  }, []);
  const [versions, setVersions] = reactExports.useState([]);
  reactExports.useEffect(() => {
    getCoreVersions().then((res) => {
      if (res.success) {
        setVersions(res.data);
        if (res.data.length > 0 && !id) {
          const defaultKernel = res.data[0];
          const kernelValue = defaultKernel.label;
          const newUA = generateRandomUA(kernelValue, formData.os);
          const newData = {
            ...formData,
            kernel: kernelValue,
            userAgent: newUA
          };
          setFormData(newData);
          form.setFieldsValue(newData);
        }
      }
    });
  }, []);
  const handleRandomize = (field) => {
    const currentValues = form.getFieldsValue(true);
    const newData = { ...currentValues };
    switch (field) {
      case "userAgent": {
        const version = newData.kernel;
        const os_fp = currentValues.os;
        const newUA = generateRandomUA(
          version,
          os_fp,
          newData.platformVersion,
          newData.mobileDevice
        );
        newData.userAgent = newUA;
        break;
      }
      case "timezone":
        newData.timezone = {
          mode: "custom",
          value: timezones[Math.floor(Math.random() * timezones.length)]
        };
        break;
      case "language":
        newData.language = {
          mode: "custom",
          value: languages[Math.floor(Math.random() * languages.length)].value
        };
        break;
      case "uiLanguage":
        newData.uiLanguage = {
          mode: "custom",
          value: languages[Math.floor(Math.random() * languages.length)].value
        };
        break;
      case "resolution":
        newData.resolution = {
          mode: "custom",
          value: getRandomResolutionForOS(newData.os, newData.mobileDevice)
        };
        break;
      case "fonts": {
        newData.fonts = {
          mode: "custom",
          value: randomFonts$1(newData.os)
        };
        break;
      }
      case "webgl": {
        const currentOS = newData.os || "Windows";
        const randomDevice2 = getCreateDeviceByOS(currentOS);
        newData.webgl = {
          mode: "custom",
          value: {
            glVendor: randomDevice2.glVendor,
            glRender: randomDevice2.glRender
          }
        };
        const currentWebgpu = newData.webgpu || {
          mode: "real"
        };
        if (currentWebgpu.mode === "webgl") {
          newData.webgpu = {
            mode: "webgl",
            value: {
              gpuArch: randomDevice2.gpuArch,
              gpuVendor: randomDevice2.gpuVendor
            }
          };
        } else if (currentOS === "iOS") {
          newData.webgpu = {
            mode: "webgl",
            value: {
              gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch,
              gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor
            }
          };
        }
        break;
      }
      case "deviceName": {
        const os_fp = newData.os;
        if (os_fp === "Android" || os_fp === "iOS") {
          const randomDevice2 = getRandomMobileDeviceForOS(os_fp, newData.platformVersion);
          if (randomDevice2) {
            newData.mobileDevice = randomDevice2;
            newData.deviceName = {
              mode: "custom",
              value: randomDevice2.name
            };
            newData.resolution = {
              mode: "custom",
              value: randomDevice2.resolution
            };
            newData.userAgent = generateRandomUA(
              newData.kernel,
              os_fp,
              newData.platformVersion,
              randomDevice2
            );
            break;
          }
        }
        newData.deviceName = {
          mode: "custom",
          value: generateRandomDeviceNameForOS(newData.os, newData.mobileDevice)
        };
        break;
      }
      case "macAddress": {
        newData.macAddress = {
          mode: "custom",
          value: generateRandomMacAddress()
        };
        break;
      }
      case "geolocation":
        newData.geolocation = {
          mode: "custom",
          value: {
            lat: (Math.random() * 180 - 90).toFixed(4),
            lng: (Math.random() * 360 - 180).toFixed(4)
          }
        };
        break;
      case "mobileDevice": {
        const os_fp = newData.os;
        if (os_fp === "Android" || os_fp === "iOS") {
          const randomDevice2 = getRandomMobileDeviceForOS(os_fp, newData.platformVersion);
          if (randomDevice2) {
            newData.mobileDevice = randomDevice2;
            newData.resolution = {
              mode: "custom",
              value: randomDevice2.resolution
            };
            newData.userAgent = generateRandomUA(
              newData.kernel,
              os_fp,
              newData.platformVersion,
              randomDevice2
            );
            if (newData.deviceName?.mode === "custom") {
              newData.deviceName = {
                ...newData.deviceName,
                value: generateRandomDeviceNameForOS(os_fp, randomDevice2)
              };
            }
          }
        }
        break;
      }
    }
    setFormData(newData);
    form.setFieldsValue(newData);
  };
  const refreshFingerprint = reactExports.useCallback(() => {
    const currentValues = form.getFieldsValue(true);
    const newSeed = Math.floor(Math.random() * 1e4);
    const nextMobileDevice = currentValues.os === "Android" || currentValues.os === "iOS" ? currentValues.mobileDevice || getRandomMobileDeviceForOS(currentValues.os, currentValues.platformVersion) : void 0;
    const newRandomDevice = getCreateDeviceByOS(
      currentValues.os || "Windows",
      nextMobileDevice?.name
    );
    const fontPool = filterFontsForOS(fonts, currentValues.os);
    const newFontsArr = [];
    const rand = seedRandom(newSeed);
    for (let i = newSeed % 23; i < 50; i++) {
      const rd = randint(rand, 0, fontPool.length - 1);
      newFontsArr.push(fontPool[rd]);
    }
    const newDeviceName = generateRandomDeviceNameForOS(currentValues.os, nextMobileDevice);
    const newHardwareProfile = getReasonableHardwareProfile(
      currentValues.os,
      void 0,
      newDeviceName
    );
    const newData = {
      ...currentValues,
      seed: newSeed,
      mobileDevice: nextMobileDevice,
      userAgent: generateRandomUA(
        currentValues.kernel,
        currentValues.os,
        currentValues.platformVersion,
        nextMobileDevice
      ),
      resolution: {
        mode: "custom",
        value: getRandomResolutionForOS(currentValues.os, nextMobileDevice)
      },
      fonts: { mode: "custom", value: newFontsArr.join(",") },
      webgl: {
        mode: "custom",
        value: {
          glVendor: newRandomDevice.glVendor,
          glRender: newRandomDevice.glRender
        }
      },
      webgpu: currentValues.os === "iOS" ? {
        mode: "webgl",
        value: {
          gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor,
          gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch
        }
      } : currentValues.webgpu?.mode === "webgl" ? {
        mode: "webgl",
        value: {
          gpuVendor: newRandomDevice.gpuVendor,
          gpuArch: newRandomDevice.gpuArch
        }
      } : currentValues.webgpu || { mode: "real", value: { gpuVendor: "", gpuArch: "" } },
      cpu: { mode: "custom", value: newHardwareProfile.cpu },
      ram: { mode: "custom", value: newHardwareProfile.ram },
      deviceName: {
        mode: "custom",
        value: newDeviceName
      },
      macAddress: { mode: "custom", value: generateRandomMacAddress() }
    };
    setFormData(newData);
    form.setFieldsValue(newData);
  }, [form]);
  const handleRandomizeMacAddress = reactExports.useCallback(() => {
    const currentValues = form.getFieldsValue(true);
    const newMacAddress = generateRandomMacAddress();
    const newData = {
      ...currentValues,
      macAddress: { mode: "custom", value: newMacAddress }
    };
    setFormData(newData);
    form.setFieldsValue(newData);
  }, [form]);
  const handleVersionChange = reactExports.useCallback(
    (osName, version) => {
      const currentValues = form.getFieldsValue(true);
      const isMobile = osName === "Android" || osName === "iOS";
      let mobileDevice = currentValues.mobileDevice;
      if (isMobile) {
        if (currentValues.os === osName && currentValues.mobileDevice) {
          mobileDevice = currentValues.mobileDevice;
        } else {
          mobileDevice = getRandomMobileDeviceForOS(osName, version);
        }
      } else {
        mobileDevice = void 0;
      }
      const newUA = generateRandomUA(currentValues.kernel, osName, version, mobileDevice);
      let updatedWebGL = currentValues.webgl;
      let updatedWebGPU = currentValues.webgpu;
      if (currentValues.webgl?.mode === "custom") {
        const randomDevice2 = getCreateDeviceByOS(osName, mobileDevice?.name);
        updatedWebGL = {
          mode: "custom",
          value: {
            glVendor: randomDevice2.glVendor,
            glRender: randomDevice2.glRender
          }
        };
        if (currentValues.webgpu?.mode === "webgl") {
          const gpuInfo = getGPUInfo(randomDevice2.glRender, randomDevice2.glVendor);
          if (gpuInfo) {
            updatedWebGPU = {
              mode: "webgl",
              value: {
                gpuVendor: gpuInfo.gpuVendor,
                gpuArch: gpuInfo.gpuArch
              }
            };
          }
        }
      }
      if (osName === "iOS") {
        updatedWebGPU = {
          mode: "webgl",
          value: {
            gpuVendor: IOS_CREATE_GPU_DEVICE.gpuVendor,
            gpuArch: IOS_CREATE_GPU_DEVICE.gpuArch
          }
        };
      }
      const newData = {
        ...currentValues,
        os: osName,
        platformVersion: version,
        mobileDevice,
        ...currentValues.deviceName?.mode === "custom" ? {
          deviceName: {
            ...currentValues.deviceName,
            value: generateRandomDeviceNameForOS(osName, mobileDevice)
          }
        } : {},
        resolution: isMobile || currentValues.os !== osName ? {
          mode: "custom",
          value: getRandomResolutionForOS(osName, mobileDevice)
        } : currentValues.resolution,
        // 切换系统时按新 OS 重算字体，避免残留上一个平台的专有字体
        // 用模块级 buildRandomFonts（而非组件内同名局部函数），避免 useCallback 依赖抖动
        fonts: currentValues.os !== osName ? { mode: "custom", value: randomFonts(void 0, osName) } : currentValues.fonts,
        userAgent: newUA,
        webgl: updatedWebGL,
        webgpu: updatedWebGPU
      };
      setFormData(newData);
      form.setFieldsValue(newData);
    },
    [form]
  );
  const processFormData = (data) => {
    const safeData = {
      ...data,
      webgpu: data.webgpu || { mode: "real" },
      webgl: data.webgl || { mode: "real", value: { glVendor: "", glRender: "" } },
      timezone: data.timezone || { mode: "ip", value: "" },
      geolocation: data.geolocation || { mode: "ip", value: { lat: "", lng: "" } },
      language: data.language || { mode: "ip", value: "en-US" },
      uiLanguage: data.uiLanguage || { mode: "ip", value: "en-US" },
      resolution: data.resolution || { mode: "random", value: "" },
      fonts: data.fonts || { mode: "default", value: "" },
      canvas: data.canvas || { mode: "real" },
      audioContext: data.audioContext || { mode: "real" },
      speechVoices: data.speechVoices || { mode: "real" },
      clientRects: data.clientRects || { mode: "real" },
      doNotTrack: data.doNotTrack || { mode: "disable" },
      cpu: data.cpu || { mode: "real", value: 8 },
      ram: data.ram || { mode: "real", value: 4 },
      deviceMedia: data.deviceMedia || { mode: "disable" },
      deviceName: data.deviceName || { mode: "real", value: "" },
      macAddress: data.macAddress || { mode: "real", value: "" },
      hardwareAcceleration: data.hardwareAcceleration || { mode: "disable" },
      battery: data.battery || { mode: "real" },
      bluetooth: data.bluetooth || { mode: "real" },
      disableSandbox: data.disableSandbox || { mode: "disable" },
      disableTLS: data.disableTLS || { mode: "disable", value: [] },
      portScanProtection: data.portScanProtection || { mode: "disable", value: "" },
      startPage: data.startPage || { mode: "last", value: [] }
    };
    const result = {
      browserName: safeData.browserName,
      os: safeData.os,
      platformVersion: safeData.platformVersion,
      kernel: safeData.kernel,
      browser: safeData.browser,
      userAgent: safeData.userAgent,
      proxyType: safeData.proxyType,
      proxyId: safeData.proxyId ?? "",
      proxy: safeData.proxy,
      proxyHost: safeData.proxyHost,
      proxyUsername: safeData.proxyUsername,
      proxyPassword: safeData.proxyPassword,
      proxyPort: safeData.proxyPort,
      proxyTimezone: safeData.proxyTimezone,
      IPChecker: safeData.IPChecker,
      webrtc: safeData.webrtc,
      startupParams: safeData.startupParams,
      groupId: safeData.groupId,
      remark: safeData.remark,
      tags: safeData.tags,
      otherConfig: safeData.otherConfig,
      // accountInfo: safeData.accountInfo,
      seed: data.seed,
      cookie: data.cookie,
      disableImages: data.disableImages,
      randomFingerprint: data.randomFingerprint,
      syncCookies: data.syncCookies,
      syncTabs: data.syncTabs,
      syncIndexedDb: data.syncIndexedDb,
      syncLocalStorage: data.syncLocalStorage,
      syncBookmark: data.syncBookmark,
      syncPasswords: data.syncPasswords,
      syncHistory: data.syncHistory,
      syncExtensions: data.syncExtensions,
      syncSessionStorage: data.syncSessionStorage,
      clearCacheOnStart: data.clearCacheOnStart,
      clearCachePreserveExtensionsOnStart: data.clearCachePreserveExtensionsOnStart,
      clearCookiesOnStart: data.clearCookiesOnStart,
      clearHistoryOnStart: data.clearHistoryOnStart,
      blockLargeImages: data.blockLargeImages,
      maxImageKB: data.maxImageKB,
      disableMediaAutoplay: data.disableMediaAutoplay,
      muteAllMedia: data.muteAllMedia,
      disableGoogleTranslate: data.disableGoogleTranslate,
      disableSavePasswordPrompt: data.disableSavePasswordPrompt,
      disableNotifications: data.disableNotifications,
      blockClipboardRead: data.blockClipboardRead,
      stopOnNetworkIssue: data.stopOnNetworkIssue,
      stopOnIPChange: data.stopOnIPChange,
      stopOnCountryChange: data.stopOnCountryChange
    };
    if (data.mobileDevice?.name) {
      result.mobileDeviceName = data.mobileDevice.name;
    }
    result.apiProxyProvider = data.apiProxyProvider;
    result.apiProxyProtocol = data.apiProxyProtocol;
    result.fetchStrategy = data.fetchStrategy;
    result.avoidUsedIp = data.avoidUsedIp;
    result.apiProxyUrl = data.apiProxyUrl;
    const platformUrlMap = {
      x: "https://x.com/",
      "login.live": "https://login.live.com/",
      discord: "https://discord.com/",
      tiktok: "https://www.tiktok.com/",
      youtube: "https://www.youtube.com/",
      linkedin: "https://www.linkedin.com/",
      facebook: "https://www.facebook.com/",
      stripe: "https://dashboard.stripe.com/",
      instagram: "https://www.instagram.com/",
      reddit: "https://www.reddit.com/",
      quora: "https://www.quora.com/",
      tumblr: "https://www.tumblr.com/",
      whatsapp: "https://web.whatsapp.com/",
      line: "https://line.me/",
      zalo: "https://zalo.me/",
      telegram: "https://telegram.org/",
      netflix: "https://www.netflix.com/",
      steam: "https://steampowered.com/",
      shopify: "https://www.shopify.com/",
      amazon: "https://www.amazon.com/",
      alibaba: "https://www.alibaba.com/",
      shopee: "https://www.shopee.com/",
      google: "https://accounts.google.com/",
      hotmail: "https://hotmail.com/",
      yahoo: "https://mail.yahoo.com/",
      rambler: "https://mail.rambler.ru/",
      paypal: "https://www.paypal.com/",
      alipay: "https://www.alipay.com/",
      temu: "https://www.temu.com/",
      chatgpt: "https://chatgpt.com/",
      midjourney: "https://www.midjourney.com/",
      pinduoduo: "https://mms.pinduoduo.com/",
      taobao: "https://login.taobao.com/",
      "douyin-shop": "https://fxg.jinritemai.com/",
      jd: "https://passport.jd.com/",
      csdn: "https://passport.csdn.net/",
      toutiao: "https://mp.toutiao.com/",
      weibo: "https://passport.weibo.com/",
      github: "https://github.com/"
    };
    result.accountInfo = Array.isArray(safeData.accountInfo) ? safeData.accountInfo.filter(
      (item) => item && item.account && item.account.trim() !== "" && item.platform && item.platform.trim() !== ""
    ).map((item) => {
      const url = item.platform === "custom" ? item.customUrl || "" : platformUrlMap[item.platform] || "";
      return {
        url,
        platform: item.platform,
        account: item.account.trim(),
        password: item.password || "",
        twofa: item.twofa || "",
        security: item.security !== void 0 ? item.security : true
      };
    }) : [];
    if (safeData.startPage.mode === "custom") {
      result.startPage = {
        mode: "custom",
        value: safeData.startPage.value
      };
    } else if (safeData.startPage.mode === "none") {
      result.startPage = {
        mode: "none",
        value: []
      };
    } else {
      result.startPage = {
        mode: "last",
        value: []
      };
    }
    if (safeData.isEncrypt) {
      result.isEncrypt = safeData.isEncrypt;
    } else {
      result.isEncrypt = false;
    }
    if (safeData.timezone.mode === "custom") {
      result.timezone = safeData.timezone.value;
      result.timezoneBaseIp = false;
    } else if (safeData.timezone.mode === "ip") {
      result.timezone = "";
      result.timezoneBaseIp = true;
    }
    if (safeData.geolocation.mode === "custom") {
      result.lat = safeData.geolocation.value.lat;
      result.lng = safeData.geolocation.value.lng;
      result.geolocationBaseIp = false;
    } else if (safeData.geolocation.mode === "ip") {
      result.lat = "";
      result.lng = "";
      result.geolocationBaseIp = true;
    } else if (safeData.geolocation.mode === "disable") {
      result.lat = "disable";
      result.lng = "disable";
      result.geolocationBaseIp = false;
    }
    if (safeData.language.mode === "custom") {
      result.language = safeData.language.value;
      result.languageBaseIp = false;
    } else {
      result.language = "en-US";
      result.languageBaseIp = true;
    }
    if (safeData.uiLanguage.mode === "custom") {
      result.uiLanguage = safeData.uiLanguage.value;
      result.uiLanguageBaseIp = false;
    } else {
      result.uiLanguage = "en-US";
      result.uiLanguageBaseIp = true;
    }
    if (safeData.resolution.mode === "custom") {
      if (safeData.resolution.value === "__custom__") {
        const w = safeData.resolution.customWidth;
        const h = safeData.resolution.customHeight;
        if (w && h) result.resolution = `${w}x${h}`;
      } else {
        result.resolution = safeData.resolution.value;
      }
    } else if (safeData.resolution.mode === "random") {
      result.resolution = getRandomResolutionForOS(safeData.os, safeData.mobileDevice);
    }
    if (safeData.windowSize.mode === "custom") {
      result.windowWidth = safeData.windowSize.value.width;
      result.windowHeight = safeData.windowSize.value.height;
    }
    const fontPool = filterFontsForOS(fonts, safeData.os);
    if (safeData.fonts.mode === "custom") {
      const randomFonts2 = [];
      const seed = safeData.seed;
      const rand = seedRandom(seed);
      for (let i = seed % 23; i < 50; i++) {
        const rd = randint(rand, 0, fontPool.length - 1);
        randomFonts2.push(fontPool[rd]);
      }
      const isEmptyArray = Array.isArray(safeData.fonts.value) && safeData.fonts.value.length === 0;
      result.fonts = isEmptyArray ? randomFonts2.join(",") : Array.isArray(safeData.fonts.value) ? safeData.fonts.value.join(",") : safeData.fonts.value;
    } else {
      const randomFonts2 = [];
      const seed = safeData.seed;
      const rand = seedRandom(seed);
      for (let i = seed % 23; i < 50; i++) {
        const rd = randint(rand, 0, fontPool.length - 1);
        randomFonts2.push(fontPool[rd]);
      }
      result.fonts = randomFonts2.join(",");
    }
    if (safeData.webgl.mode === "custom") {
      result.glVendor = safeData.webgl.value.glVendor;
      result.glRender = safeData.webgl.value.glRender;
    } else {
      result.glVendor = "";
      result.glRender = "";
    }
    if (safeData.webgpu.mode === "webgl") {
      const gpuInfo = getGPUInfo(result.glRender, result.glVendor) || {
        gpuArch: "",
        gpuVendor: ""
      };
      result.gpuArch = gpuInfo.gpuArch;
      result.gpuVendor = gpuInfo.gpuVendor;
    } else if (safeData.webgpu.mode === "real") {
      result.gpuArch = "real";
      result.gpuVendor = "real";
    } else {
      result.gpuArch = "disable";
      result.gpuVendor = "disable";
    }
    if (safeData.os === "iOS") {
      result.glVendor = IOS_CREATE_GPU_DEVICE.glVendor;
      result.glRender = IOS_CREATE_GPU_DEVICE.glRender;
      result.gpuVendor = IOS_CREATE_GPU_DEVICE.gpuVendor;
      result.gpuArch = IOS_CREATE_GPU_DEVICE.gpuArch;
    }
    if (safeData.canvas.mode === "random") {
      result.canvas = true;
    } else {
      result.canvas = false;
    }
    if (safeData.audioContext.mode === "random") {
      result.audioContext = true;
    } else {
      result.audioContext = false;
    }
    if (safeData.speechVoices.mode === "random") {
      result.speechVoices = true;
    } else {
      result.speechVoices = false;
    }
    if (safeData.clientRects.mode === "random") {
      result.clientRects = true;
    } else {
      result.clientRects = false;
    }
    if (safeData.doNotTrack.mode === "enable") {
      result.doNotTrack = true;
    } else {
      result.doNotTrack = false;
    }
    if (safeData.cpu.mode === "custom") {
      result.cpu = safeData.cpu.value;
    } else {
      result.cpu = 8;
    }
    if (safeData.ram.mode === "custom") {
      result.ram = safeData.ram.value;
    } else {
      result.ram = 4;
    }
    if (safeData.deviceMedia.mode === "random") {
      result.deviceMedia = true;
    } else {
      result.deviceMedia = false;
    }
    if (safeData.deviceName.mode === "custom") {
      result.deviceName = safeData.deviceName.value;
    } else {
      result.deviceName = "";
    }
    if (safeData.macAddress.mode === "custom") {
      result.macAddress = safeData.macAddress.value;
    } else {
      result.macAddress = "";
    }
    if (safeData.hardwareAcceleration.mode === "enable") {
      result.hardwareAcceleration = true;
    } else {
      result.hardwareAcceleration = false;
    }
    if (safeData.battery.mode === "privacy") {
      result.battery = true;
    } else {
      result.battery = false;
    }
    if (safeData.bluetooth.mode === "privacy") {
      result.bluetooth = true;
    } else {
      result.bluetooth = false;
    }
    if (safeData.disableSandbox.mode === "enable") {
      result.disableSandbox = true;
    } else {
      result.disableSandbox = false;
    }
    if (safeData.disableTLS.mode === "enable") {
      result.disableTLS = safeData.disableTLS.value;
    } else {
      result.disableTLS = [];
    }
    if (safeData.portScanProtection.mode === "enable") {
      result.portScanProtection = safeData.portScanProtection.value;
    } else {
      result.portScanProtection = "";
    }
    return result;
  };
  const extractApiProxy = async () => {
    setApiProxyLoading(true);
    try {
      return await extractApiProxyForSubmit({
        form,
        getCurrentProxyType: () => form.getFieldValue("proxyType") || "",
        onSuccess: (preview) => {
          setFormData((prev) => ({
            ...prev,
            proxyType: form.getFieldValue("proxyType"),
            proxyHost: form.getFieldValue("proxyHost"),
            proxyPort: form.getFieldValue("proxyPort"),
            proxyUsername: form.getFieldValue("proxyUsername"),
            proxyPassword: form.getFieldValue("proxyPassword")
          }));
          setApiProxyPreview(preview);
        },
        showWarning,
        t
      });
    } catch {
      setApiProxyPreview(null);
      return false;
    } finally {
      setApiProxyLoading(false);
    }
  };
  const handleUpdate = async (values) => {
    const mergedData = { ...formData, ...values };
    setLoading(true);
    const processedData = processFormData(mergedData);
    try {
      const {
        browserName,
        proxyType,
        proxyId,
        proxyHost,
        proxyPort,
        proxyPassword,
        proxyUsername,
        proxyTimezone,
        IPChecker,
        groupId,
        remark,
        startPage,
        otherConfig,
        accountInfo,
        cookie,
        apiProxyProvider,
        apiProxyProtocol,
        fetchStrategy,
        avoidUsedIp,
        apiProxyUrl,
        ...restFingerprint
      } = processedData;
      const originFingerprint = mergedData._originFingerprint;
      const fingerprint = originFingerprint && typeof originFingerprint === "object" ? { ...originFingerprint, ...restFingerprint } : restFingerprint;
      if (fingerprint.seed === 0) {
        fingerprint.seed = Math.floor(Math.random() * 100);
      }
      const payload = {
        browserName,
        startInfo: {
          startPage,
          otherConfig
        },
        fingerprint,
        groupId,
        remark,
        accountInfo,
        cookie
      };
      if (proxyInputType === "api" && (!proxyHost || !proxyPort)) {
        const extracted = await extractApiProxy();
        if (!extracted) {
          setLoading(false);
          return;
        }
      }
      const shouldUseExistingProxy = proxyInputType === "existing" && proxyId !== void 0 && proxyId !== null && proxyId !== "";
      if (shouldUseExistingProxy) {
        payload.proxyId = proxyId;
      } else {
        const latestFormValues = form.getFieldsValue(true);
        const finalProxyType = latestFormValues.proxyType || proxyType || "direct";
        const finalProxyHost = latestFormValues.proxyHost || proxyHost || "";
        const finalProxyPort = Number(latestFormValues.proxyPort ?? proxyPort ?? 0) || 0;
        const finalProxyUsername = latestFormValues.proxyUsername || proxyUsername || "";
        const finalProxyPassword = latestFormValues.proxyPassword || proxyPassword || "";
        const finalProxyTimezone = latestFormValues.proxyTimezone || proxyTimezone || "";
        const finalIPChecker = latestFormValues.IPChecker || IPChecker;
        const finalApiProvider = latestFormValues.apiProxyProvider ?? apiProxyProvider;
        const finalApiProtocol = latestFormValues.apiProxyProtocol ?? apiProxyProtocol;
        const finalFetchStrategy = latestFormValues.fetchStrategy ?? fetchStrategy;
        const finalAvoidUsedIp = latestFormValues.avoidUsedIp ?? avoidUsedIp;
        const finalApiProxyUrl = latestFormValues.apiProxyUrl ?? apiProxyUrl;
        const proxyConfig = buildProxyConfig({
          proxyInputType,
          proxyType: finalProxyType,
          primaryHost: finalProxyHost,
          primaryPort: finalProxyPort,
          primaryUsername: finalProxyUsername,
          primaryPassword: finalProxyPassword,
          primaryTimezone: finalProxyTimezone,
          ipChecker: finalIPChecker,
          apiProxyProvider: finalApiProvider,
          apiProxyProtocol: finalApiProtocol,
          fetchStrategy: finalFetchStrategy,
          avoidUsedIp: finalAvoidUsedIp,
          apiProxyUrl: finalApiProxyUrl
        });
        payload.proxy = proxyConfig;
      }
      if (!id) {
        throw new Error("Environment ID is required");
      }
      await updateEnv(id, payload);
      BusinessErrorHandler.showPredefinedSuccess("ENV_UPDATED");
      history.back();
    } catch (error) {
      handleEnvError("update", t("list.messages.updateEnvFailed"));
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleFormChange = (changedValues) => {
    setFormData((prevData) => ({
      ...prevData,
      ...changedValues
    }));
  };
  const getOneEnv = async (id2) => {
    try {
      setLoading(true);
      const res = await getEnv(String(id2));
      if (res?.data) {
        const defaultIpChecker = await getGlobalIpCheckerDefault();
        const formData2 = convertApiDataToFormData(res.data, defaultIpChecker);
        const isApiProxy = Boolean(
          formData2.apiProxyUrl || formData2.apiProxyProvider || formData2.fetchStrategy
        );
        if (isApiProxy) {
          setProxyInputType("api");
        } else if (res.data?.proxyId && formData2.proxyType !== "direct") {
          setProxyInputType("existing");
        } else {
          setProxyInputType("new");
        }
        form.setFieldsValue(formData2);
        setFormData(formData2);
        setValue(formData2.groupId);
      }
    } catch (error) {
      handleError(error, t("list.errors.getEnvDataFailed"));
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    const fetchData = async () => {
      await getOneEnv(id);
    };
    fetchData();
  }, [id]);
  reactExports.useEffect(() => {
    if (formData?.proxyId) {
      loadProxyList(1, true).catch((error) => {
        console.error("Failed to load proxy list:", error);
      });
    } else if (proxyInputType === "existing") {
      loadProxyList(1, false).catch((error) => {
        console.error("Failed to load proxy list:", error);
      });
    }
  }, [formData?.proxyId, proxyInputType]);
  reactExports.useEffect(() => {
    if (proxyInputType === "existing" && !isLoadingProxyList) {
      const currentProxyId = form.getFieldValue("proxyId");
      if (currentProxyId !== void 0 && proxyOptions.length > 0) {
        const exists = proxyOptions.some((opt) => opt.value === currentProxyId);
        if (!exists) {
          form.setFieldValue("proxyId", void 0);
          setFormData((prev) => ({ ...prev, proxyId: void 0 }));
        }
      }
    }
  }, [proxyOptions, proxyInputType, form, isLoadingProxyList]);
  reactExports.useEffect(() => {
    if (proxyInputType === "existing" && !isLoadingProxyList) {
      const currentValue = form.getFieldValue("proxyId");
      if (currentValue !== validProxyId && validProxyId === void 0 && currentValue !== void 0) {
        form.setFieldValue("proxyId", void 0);
      }
    }
  }, [validProxyId, proxyInputType, isLoadingProxyList, form]);
  reactExports.useEffect(() => {
    const fetchProxyGroups = async () => {
      try {
        const res = await getProxyGroups();
        const data = (Array.isArray(res?.data) ? res.data : []).map((g) => ({
          label: g.name,
          value: String(g.id)
        })) ?? [];
        setProxyGroups(data);
      } catch {
      }
    };
    fetchProxyGroups();
  }, []);
  reactExports.useEffect(() => {
    if (proxyInputType === "existing") {
      setProxyList([]);
      setProxyPage(1);
      setProxyTotal(0);
      loadProxyList(1, false);
    }
  }, [proxyGroupId, proxyInputType]);
  reactExports.useEffect(() => {
    const fetchGroups = async () => {
      const res = await getGroupsData();
      if (res && res.data) {
        const transformedGroups = res.data.map((group) => ({
          ...group,
          value: group.id,
          label: group.name
        }));
        const groupsWithDefault = [
          { value: 0, label: t("list.defaultGroup") },
          // 新增的默认选项
          ...transformedGroups
          // 原始数据
        ];
        setGroups(groupsWithDefault);
      }
    };
    fetchGroups();
  }, [t]);
  const genExtra = (text) => {
    console.log(text);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        onClick: (event) => {
          event.stopPropagation();
        },
        style: {
          cursor: "pointer",
          color: "#1677ff"
        },
        children: t("create.batch.expand")
      }
    );
  };
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const capitalizeFirstLetter = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };
  const [value, setValue] = reactExports.useState(void 0);
  const [searchText, setSearchText] = reactExports.useState("");
  const handleAddGroup = async () => {
    const name = searchText.trim();
    if (!name) return;
    const existed = groups.find((g) => g.label === name);
    if (existed) {
      showWarning(t("create.batch.groupExists"));
      setValue(existed.value);
      return;
    }
    try {
      const res = await createGroup({ name });
      const newGroup = {
        id: res.data.id,
        // 后端返回的唯一 id
        name,
        // 分组名
        label: name,
        // 用于 Select 显示
        value: res.data.id
        // Select 的 value
      };
      setGroups((prev) => [...prev, newGroup]);
      form.setFieldsValue({ groupId: res.data.id });
      setValue(newGroup.value);
      showSuccess(t("create.batch.addGroup", { name }));
      setSearchText("");
    } catch (err) {
      console.error(err);
      showError(t("create.batch.addGroupFailed"));
    }
  };
  const getOptions = () => {
    const filtered = groups.filter((g) => g.label.toLowerCase().includes(searchText.toLowerCase()));
    const exist = groups.some((g) => g.label.toLowerCase() === searchText.toLowerCase());
    if (searchText && !exist) {
      return [
        ...filtered,
        {
          label: `➕ ${t("create.batch.addGroup", { name: searchText })}`,
          value: "__create__"
        }
      ];
    }
    return filtered;
  };
  const handleCookiePaste = (e) => {
    const pastedData = e.clipboardData.getData("text");
    if (isHeaderStringFormat(pastedData)) {
      setPendingHeaderString(pastedData);
      setCookieInputSource("main");
      setPlatformSelectModalVisible(true);
      e.preventDefault();
    } else {
      const converted = handlePasteCookie(pastedData);
      form.setFieldsValue({ cookie: converted });
      e.preventDefault();
    }
  };
  const handleMergeCookiePaste = (e) => {
    const pastedData = e.clipboardData.getData("text");
    if (isHeaderStringFormat(pastedData)) {
      setPendingHeaderString(pastedData);
      setCookieInputSource("merge");
      setPlatformSelectModalVisible(true);
      e.preventDefault();
    } else {
      const converted = handlePasteCookie(pastedData);
      setNewCookieValue(converted);
      e.preventDefault();
    }
  };
  const handlePlatformConfirm = () => {
    const converted = handlePasteCookie(pendingHeaderString, selectedPlatform, customDomain);
    if (cookieInputSource === "main") {
      form.setFieldsValue({ cookie: converted });
    } else if (cookieInputSource === "merge") {
      setNewCookieValue(converted);
    }
    setPlatformSelectModalVisible(false);
    setPendingHeaderString("");
    setSelectedPlatform("openai");
    setCustomDomain("");
  };
  const validateCookieFormat = (_, value2) => {
    if (!value2 || value2.trim() === "") {
      return Promise.resolve();
    }
    try {
      if (value2.trim().startsWith("[")) {
        const cookies = JSON.parse(value2);
        if (!Array.isArray(cookies)) {
          return Promise.reject(new Error(t("modal.updateForm.cookieFormatError")));
        }
        for (let i = 0; i < cookies.length; i++) {
          const c = cookies[i];
          const hasName = typeof c?.name === "string";
          const hasKey = typeof c?.key === "string" && c.key.trim() !== "";
          const hasValue = c?.value !== void 0 && c?.value !== null;
          const hasDomain = typeof c?.domain === "string" && c.domain.trim() !== "";
          if (!(hasName || hasKey) || !hasValue || !hasDomain) {
            const missing = [];
            if (!(hasName || hasKey)) missing.push("name");
            if (!hasValue) missing.push("value");
            if (!hasDomain) missing.push("domain");
            return Promise.reject(
              new Error(
                `${t("modal.updateForm.cookieFormatError")}: #${i + 1} 缺少 ${missing.join(", ")}`
              )
            );
          }
        }
        return Promise.resolve();
      }
      if (value2.includes("=")) {
        const parts = value2.split(";");
        for (const part of parts) {
          const trimmed = part.trim();
          if (trimmed && !trimmed.includes("=")) {
            return Promise.reject(new Error(t("modal.updateForm.cookieFormatError")));
          }
        }
        return Promise.resolve();
      }
      return Promise.reject(new Error(t("modal.updateForm.cookieFormatError")));
    } catch {
      return Promise.reject(new Error(t("modal.updateForm.cookieFormatError")));
    }
  };
  const parseCookieArray = (raw) => {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  };
  const handleMergeCookie = () => {
    try {
      const currentCookie = form.getFieldValue("cookie") || "";
      let currentCookies = [];
      let newCookies = [];
      if (currentCookie.trim()) {
        try {
          currentCookies = parseCookieArray(currentCookie);
        } catch {
          const converted2 = handlePasteCookie(currentCookie);
          if (converted2) {
            currentCookies = parseCookieArray(converted2);
          }
        }
      }
      const converted = handlePasteCookie(newCookieValue);
      if (converted) {
        newCookies = parseCookieArray(converted);
      }
      const cookieMap = /* @__PURE__ */ new Map();
      let duplicateCount = 0;
      currentCookies.forEach((cookie) => {
        const key = `${cookie.name || ""}|${cookie.domain || ""}`;
        cookieMap.set(key, cookie);
      });
      newCookies.forEach((cookie) => {
        const key = `${cookie.name || ""}|${cookie.domain || ""}`;
        if (cookieMap.has(key)) {
          duplicateCount++;
        }
        cookieMap.set(key, cookie);
      });
      const mergedCookies = Array.from(cookieMap.values());
      const totalBefore = currentCookies.length + newCookies.length;
      const totalAfter = mergedCookies.length;
      const deduplicatedCount = totalBefore - totalAfter;
      form.setFieldsValue({ cookie: JSON.stringify(mergedCookies) });
      setMergeCookieModalVisible(false);
      setNewCookieValue("");
      if (deduplicatedCount > 0) {
        message.success(
          t("modal.updateForm.mergeSuccessWithDedupe", {
            total: totalAfter,
            deduped: deduplicatedCount,
            overridden: duplicateCount
          })
        );
      } else {
        message.success(t("modal.updateForm.mergeSuccess", { count: totalAfter }));
      }
    } catch (err) {
      console.error("合并Cookie失败", err);
      message.error(t("modal.updateForm.mergeFailed"));
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageContainer,
      {
        header: {
          style: {
            height: 60
          }
        },
        title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.pageTitle, children: t("editEnv") }),
        loading,
        extra: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.collapseButton, onClick: () => setCollapsed(!collapsed), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: arrowRightIcon,
            alt: t("create.batch.collapse"),
            style: EDIT_PAGE_STYLES.collapseIcon
          }
        ) }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { height: windowHeight - 233, display: "flex", flexDirection: "column" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: { flex: 1, minWidth: "50rem", overflow: "auto", paddingRight: 8 },
              className: "custom-scrollbar",
              children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: "100%", minHeight: 400 } }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProForm,
                {
                  form,
                  onFinish: handleUpdate,
                  layout: "horizontal",
                  labelCol: { flex: `${labelWidth}px` },
                  wrapperCol: { flex: "auto" },
                  onValuesChange: handleFormChange,
                  submitter: false,
                  colon: false,
                  style: {
                    // height: '100%',
                    overflow: "auto",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                    // 让表单内容和底部按钮分开
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Collapse,
                    {
                      ghost: true,
                      defaultActiveKey: ["1", "2", "3", "4", "5", "6", "7"],
                      items: [
                        {
                          key: "1",
                          label: t("form.basicInfo"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(WrappedProFormText, { name: "seed", hidden: true }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  WrappedProFormText,
                                  {
                                    name: "browserName",
                                    labelAlign: "left",
                                    label: t("form.name"),
                                    placeholder: t("form.namePlaceholder"),
                                    rules: [{ transform: (v) => v?.trim() }],
                                    fieldProps: {
                                      style: EDIT_PAGE_STYLES.formInputWithHeight,
                                      onBlur: (e) => {
                                        const trimmed = e.target.value.trim();
                                        if (trimmed !== e.target.value) {
                                          form.setFieldsValue({ browserName: trimmed });
                                        }
                                      }
                                    }
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  ProForm.Item,
                                  {
                                    label: t("form.browser"),
                                    labelAlign: "left",
                                    name: "browser",
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          value: formData.browser,
                                          onChange: (val) => {
                                            setFormData((prev) => ({
                                              ...prev,
                                              browser: val
                                            }));
                                          },
                                          options: [
                                            {
                                              value: "chrome",
                                              label: renderBrowserLabel(
                                                "chrome",
                                                formData,
                                                setFormData,
                                                form,
                                                versions
                                              )
                                            }
                                            // {
                                            //   value: 'firefox',
                                            //   label: (
                                            //     <Tooltip title="暂未上线" placement="right">
                                            //       <span>
                                            //         {renderBrowserLabel(
                                            //           'firefox',
                                            //           formData,
                                            //           setFormData,
                                            //           form,
                                            //         )}
                                            //       </span>
                                            //     </Tooltip>
                                            //   ),
                                            //   disabled: true,
                                            // },
                                          ],
                                          className: styles.segmentedContainer
                                        }
                                      ),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "div",
                                        {
                                          style: {
                                            color: "var(--Basic_danger-1,rgb(248, 183, 3))",
                                            width: 410
                                          },
                                          children: t("edit.form.kernelWarning")
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(WrappedProFormText, { name: "kernel", hidden: true }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("form.os"),
                                    labelAlign: "left",
                                    name: "os",
                                    style: { minWidth: "36rem" },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        value: formData.os,
                                        onChange: (osName) => {
                                          const versionMap = {
                                            Windows: WINDOWS_VERSION_OPTIONS,
                                            macOS: MACOS_VERSION_OPTIONS,
                                            Android: ANDROID_VERSION_OPTIONS,
                                            iOS: IOS_VERSION_OPTIONS,
                                            Linux: LINUX_VERSION_OPTIONS
                                          };
                                          const defaultVersion = versionMap[osName]?.[0]?.version;
                                          const isMobile = osName === "Android" || osName === "iOS";
                                          let selectedMobileDevice = void 0;
                                          if (isMobile) {
                                            selectedMobileDevice = getRandomMobileDeviceForOS(
                                              osName,
                                              defaultVersion
                                            );
                                          }
                                          const newUA = generateRandomUA(
                                            formData.kernel,
                                            osName,
                                            defaultVersion,
                                            selectedMobileDevice
                                          );
                                          const osDevice = getCreateDeviceByOS(
                                            osName,
                                            selectedMobileDevice?.name
                                          );
                                          const osGpuInfo = getGPUInfo(osDevice.glRender, osDevice.glVendor);
                                          const newData = {
                                            ...formData,
                                            os: osName,
                                            platformVersion: defaultVersion,
                                            userAgent: newUA,
                                            mobileDevice: selectedMobileDevice,
                                            ...formData.deviceName?.mode === "custom" ? {
                                              deviceName: {
                                                ...formData.deviceName,
                                                value: generateRandomDeviceNameForOS(
                                                  osName,
                                                  selectedMobileDevice
                                                )
                                              }
                                            } : {},
                                            resolution: {
                                              mode: "custom",
                                              value: getRandomResolutionForOS(osName, selectedMobileDevice)
                                            },
                                            fonts: {
                                              mode: "custom",
                                              value: randomFonts$1(osName)
                                            },
                                            webgl: {
                                              mode: "custom",
                                              value: {
                                                glVendor: osDevice.glVendor,
                                                glRender: osDevice.glRender
                                              }
                                            },
                                            webgpu: formData.webgpu?.mode === "webgl" ? {
                                              mode: "webgl",
                                              value: {
                                                gpuVendor: osGpuInfo?.gpuVendor ?? "",
                                                gpuArch: osGpuInfo?.gpuArch ?? ""
                                              }
                                            } : formData.webgpu
                                          };
                                          setFormData(newData);
                                          form.setFieldsValue(newData);
                                        },
                                        options: [
                                          renderOSOption(
                                            "Windows",
                                            "Windows",
                                            WINDOWS_VERSION_OPTIONS,
                                            formData,
                                            setFormData,
                                            form,
                                            handleVersionChange
                                          ),
                                          renderOSOption(
                                            "macOS",
                                            "macOS",
                                            MACOS_VERSION_OPTIONS,
                                            formData,
                                            setFormData,
                                            form,
                                            handleVersionChange
                                          ),
                                          renderOSOption(
                                            "Android",
                                            "Android",
                                            ANDROID_VERSION_OPTIONS,
                                            formData,
                                            setFormData,
                                            form,
                                            handleVersionChange
                                          ),
                                          renderOSOption(
                                            "iOS",
                                            "iOS",
                                            IOS_VERSION_OPTIONS,
                                            formData,
                                            setFormData,
                                            form,
                                            handleVersionChange
                                          ),
                                          renderOSOption(
                                            "Linux",
                                            "Linux",
                                            LINUX_VERSION_OPTIONS,
                                            formData,
                                            setFormData,
                                            form,
                                            handleVersionChange
                                          )
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(WrappedProFormText, { name: "platformVersion", hidden: true }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Form.Item,
                                  {
                                    label: "UA",
                                    labelAlign: "left",
                                    tooltip: t("create.batch.uaTooltip"),
                                    style: {
                                      marginBottom: formData.os === "Android" || formData.os === "iOS" ? 16 : 45
                                    },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.uaContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", width: "100%" }, children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "userAgent", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        TextArea,
                                        {
                                          placeholder: t("create.batch.defaultOrCustom"),
                                          spellCheck: false,
                                          style: EDIT_PAGE_STYLES.uaTextarea
                                        }
                                      ) }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "span",
                                        {
                                          onClick: () => handleRandomize("userAgent"),
                                          style: EDIT_PAGE_STYLES.refreshLink,
                                          children: t("create.batch.refresh")
                                        }
                                      )
                                    ] }) })
                                  }
                                ),
                                (formData.os === "Android" || formData.os === "iOS") && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Form.Item,
                                  {
                                    label: t("create.batch.mobileDevice"),
                                    labelAlign: "left",
                                    tooltip: t("create.batch.mobileDeviceTooltip"),
                                    style: { marginBottom: 16 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "div",
                                      {
                                        style: { display: "flex", alignItems: "center", gap: "0.5rem" },
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            Select,
                                            {
                                              showSearch: true,
                                              placeholder: t("create.batch.selectMobileDevice"),
                                              style: { width: "25rem", height: 40 },
                                              value: formData.mobileDevice?.name,
                                              onChange: (value2) => {
                                                const selectedDevice = deviceAndroid_iOS_v2.find(
                                                  (d) => d.name === value2
                                                );
                                                if (selectedDevice) {
                                                  const newUA = generateRandomUA(
                                                    formData.kernel,
                                                    formData.os,
                                                    formData.platformVersion,
                                                    selectedDevice
                                                  );
                                                  const newData = {
                                                    ...formData,
                                                    mobileDevice: selectedDevice,
                                                    ...formData.deviceName?.mode === "custom" ? {
                                                      deviceName: {
                                                        ...formData.deviceName,
                                                        value: generateRandomDeviceNameForOS(
                                                          formData.os,
                                                          selectedDevice
                                                        )
                                                      }
                                                    } : {},
                                                    resolution: {
                                                      mode: "custom",
                                                      value: selectedDevice.resolution
                                                    },
                                                    userAgent: newUA
                                                  };
                                                  setFormData(newData);
                                                  form.setFieldsValue(newData);
                                                }
                                              },
                                              filterOption: (input, option) => (option?.label ?? "").toLowerCase().includes(input.toLowerCase()),
                                              options: deviceAndroid_iOS_v2.filter((d) => d.os === (formData.os === "iOS" ? 4 : 3)).map((d) => ({
                                                value: d.name,
                                                label: `${d.name} (${d.resolution})`
                                              }))
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            "img",
                                            {
                                              src: refreshSvg,
                                              onClick: () => handleRandomize("mobileDevice"),
                                              alt: t("create.batch.refresh"),
                                              style: {
                                                cursor: "pointer",
                                                width: 20,
                                                height: 20
                                              }
                                            }
                                          )
                                        ]
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(ProForm.Item, { label: t("form.groups"), name: "groupId", labelAlign: "left", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Select,
                                  {
                                    showSearch: true,
                                    placeholder: t("form.groupsPlaceholder"),
                                    style: EDIT_PAGE_STYLES.selectStyle,
                                    options: getOptions(),
                                    value,
                                    onSearch: (text) => setSearchText(text),
                                    onChange: (val) => {
                                      if (val === "__create__") {
                                        handleAddGroup();
                                      } else {
                                        setValue(val);
                                        form.setFieldsValue({ groupId: val });
                                      }
                                    },
                                    filterOption: false
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("form.remark"),
                                    labelAlign: "left",
                                    name: "remark",
                                    rules: [{ transform: (v) => v?.trim() }],
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Input,
                                      {
                                        placeholder: t("form.remarkPlaceholder"),
                                        className: styles.inputContainer,
                                        onBlur: (e) => {
                                          const trimmed = e.target.value.trim();
                                          if (trimmed !== e.target.value) {
                                            form.setFieldsValue({ remark: trimmed });
                                          }
                                        }
                                      }
                                    )
                                  }
                                )
                              ]
                            }
                          ),
                          extra: genExtra("1"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "2",
                          label: t("form.proxy"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 2], children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("form.proxyMode"), labelAlign: "left", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Segmented,
                                  {
                                    options: [
                                      { label: t("form.newProxy"), value: "new" },
                                      {
                                        label: t("create.batch.apiProxy", {
                                          defaultValue: "API 提取"
                                        }),
                                        value: "api"
                                      },
                                      { label: t("form.useExistingProxy"), value: "existing" }
                                    ],
                                    value: proxyInputType,
                                    onChange: (value2) => {
                                      const nextType = value2;
                                      if (proxyInputType === "api" && nextType !== "api") {
                                        const clearedApi = {
                                          apiProxyUrl: void 0,
                                          apiProxyProvider: void 0,
                                          apiProxyProtocol: void 0,
                                          fetchStrategy: void 0,
                                          avoidUsedIp: void 0
                                        };
                                        form.setFieldsValue(clearedApi);
                                        setFormData((prev) => ({
                                          ...prev,
                                          ...clearedApi
                                        }));
                                      } else if (!(proxyInputType === "api" && nextType !== "api")) {
                                        const updatedFields = {
                                          proxyType: "direct",
                                          proxyHost: "",
                                          proxyPort: 0,
                                          proxyUsername: "",
                                          proxyPassword: ""
                                        };
                                        form.setFieldsValue(updatedFields);
                                        setFormData((prev) => ({
                                          ...prev,
                                          ...updatedFields
                                        }));
                                      }
                                      if (nextType === "api") {
                                        const currentProvider = form.getFieldValue("apiProxyProvider");
                                        const currentProtocol = form.getFieldValue("apiProxyProtocol");
                                        const currentStrategy = form.getFieldValue("fetchStrategy");
                                        const apiDefaults = {};
                                        if (!currentProvider) {
                                          apiDefaults.apiProxyProvider = "common";
                                        }
                                        if (!currentProtocol) {
                                          apiDefaults.apiProxyProtocol = "http";
                                        }
                                        if (!currentStrategy) {
                                          apiDefaults.fetchStrategy = "on_env_open";
                                        }
                                        if (Object.keys(apiDefaults).length > 0) {
                                          form.setFieldsValue(apiDefaults);
                                          setFormData((prev) => ({
                                            ...prev,
                                            ...apiDefaults
                                          }));
                                        }
                                      }
                                      setProxyInputType(nextType);
                                      if (nextType === "existing") {
                                        const currentProxyId = form.getFieldValue("proxyId");
                                        if (currentProxyId !== void 0) {
                                          const exists = proxyList.some(
                                            (p) => String(p.id) === String(currentProxyId)
                                          );
                                          if (!exists) {
                                            form.setFieldValue("proxyId", void 0);
                                          }
                                        }
                                      }
                                    },
                                    className: styles.segmentedContainer
                                  }
                                ) }) }),
                                proxyInputType === "api" && /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 8], children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    WrappedProFormSelect,
                                    {
                                      name: "apiProxyProvider",
                                      labelAlign: "left",
                                      label: t("create.batch.apiProvider", {
                                        defaultValue: "服务商"
                                      }),
                                      placeholder: t("create.batch.apiProviderPlaceholder", {
                                        defaultValue: "请选择服务商"
                                      }),
                                      options: [
                                        {
                                          label: t("create.batch.apiProviderCommon", {
                                            defaultValue: "通用"
                                          }),
                                          value: "common"
                                        }
                                      ],
                                      style: { width: "25rem", height: 40 }
                                    }
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    WrappedProFormSelect,
                                    {
                                      name: "apiProxyProtocol",
                                      labelAlign: "left",
                                      label: t("create.batch.apiProtocol", {
                                        defaultValue: "代理协议"
                                      }),
                                      placeholder: t("create.batch.apiProtocolPlaceholder", {
                                        defaultValue: "请选择代理协议"
                                      }),
                                      options: [
                                        { label: "HTTP", value: "http" },
                                        { label: "SOCKS5", value: "socks5" }
                                      ],
                                      style: { width: "25rem", height: 40 }
                                    }
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    WrappedProFormSelect,
                                    {
                                      name: "fetchStrategy",
                                      labelAlign: "left",
                                      label: t("create.batch.apiFetchStrategy", {
                                        defaultValue: "提取方式"
                                      }),
                                      placeholder: t("create.batch.apiFetchStrategyPlaceholder", {
                                        defaultValue: "请选择提取方式"
                                      }),
                                      options: [
                                        {
                                          label: t("create.batch.apiFetchStrategyOnEnvOpen", {
                                            defaultValue: "每次打开浏览器窗口都提取新 IP"
                                          }),
                                          value: "on_env_open"
                                        },
                                        {
                                          label: t("create.batch.apiFetchStrategyOnIpInvalid", {
                                            defaultValue: "上次提取 IP 失效才提取新 IP"
                                          }),
                                          value: "on_ip_invalid"
                                        }
                                      ],
                                      style: { width: "25rem", height: 40 }
                                    }
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Form.Item,
                                    {
                                      label: t("create.batch.apiAvoidUsedIp", {
                                        defaultValue: "校验重复"
                                      }),
                                      labelAlign: "left",
                                      valuePropName: "checked",
                                      name: "avoidUsedIp",
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                    }
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    WrappedProFormText,
                                    {
                                      name: "apiProxyUrl",
                                      labelAlign: "left",
                                      label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                        "span",
                                        {
                                          style: {
                                            ...FONT_STYLES.formLabel
                                          },
                                          children: [
                                            t("create.batch.apiUrl", {
                                              defaultValue: "提取链接"
                                            }),
                                            " ",
                                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "red", marginLeft: 2 }, children: "*" })
                                          ]
                                        }
                                      ),
                                      placeholder: t("create.batch.apiUrlPlaceholder", {
                                        defaultValue: "请输入提取链接"
                                      }),
                                      rules: [
                                        {
                                          required: true,
                                          message: t("create.batch.apiUrlEmpty", {
                                            defaultValue: "请输入提取链接"
                                          })
                                        },
                                        { transform: (v) => v?.trim() }
                                      ],
                                      fieldProps: {
                                        style: FORM_FIELD_STYLES.input,
                                        onBlur: (e) => {
                                          const trimmed = e.target.value.trim();
                                          if (trimmed !== e.target.value) {
                                            form.setFieldsValue({ apiProxyUrl: trimmed });
                                          }
                                        }
                                      }
                                    }
                                  ) }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Col,
                                    {
                                      span: 24,
                                      style: {
                                        marginLeft: labelWidth,
                                        ...EDIT_PAGE_STYLES.buttonContainerGap10
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Button,
                                        {
                                          style: CREATE_PAGE_STYLES.primaryButton,
                                          loading: apiProxyLoading,
                                          onClick: async () => {
                                            const url = form.getFieldValue("apiProxyUrl");
                                            if (!url) {
                                              showWarning(
                                                t("create.batch.apiUrlEmpty", {
                                                  defaultValue: "请输入提取链接"
                                                })
                                              );
                                              return;
                                            }
                                            try {
                                              setApiProxyLoading(true);
                                              const res = await window.api.proxyApiTest(url);
                                              if (!res || res.success === false) {
                                                setApiProxyPreview(null);
                                                showWarning(
                                                  t("create.batch.apiTestFetchFailed", {
                                                    defaultValue: "提取失败，请检查链接是否正确"
                                                  })
                                                );
                                                return;
                                              }
                                              const text = String(res.data ?? "");
                                              const firstLine = text.split(/\r?\n/).map((line) => line.trim()).find((line) => line.length > 0) || "";
                                              if (!firstLine) {
                                                setApiProxyPreview(null);
                                                showWarning(
                                                  t("create.batch.apiTestFetchEmpty", {
                                                    defaultValue: "提取结果为空，请检查链接"
                                                  })
                                                );
                                                return;
                                              }
                                              let clean = firstLine;
                                              clean = clean.replace(/^\s*[^:]+:\/\//, "");
                                              clean = clean.replace(/^\s*\w+\s+/, "");
                                              const parts = trimProxyParts(clean);
                                              let result = "";
                                              let nextProxyType = form.getFieldValue("proxyType");
                                              let nextHost = "";
                                              let nextPort = 0;
                                              let nextUsername = "";
                                              let nextPassword = "";
                                              if (parts.length === 2) {
                                                const [host, port] = parts;
                                                if (host && port) {
                                                  result = `${host}:${port}`;
                                                  nextHost = host;
                                                  nextPort = Number(port) || 0;
                                                }
                                              } else if (parts.length === 4) {
                                                const isHostFirst = /^\d+$/.test(parts[1]);
                                                let host, port, username, password;
                                                if (isHostFirst) {
                                                  ;
                                                  [host, port, username, password] = parts;
                                                } else {
                                                  ;
                                                  [username, password, host, port] = parts;
                                                }
                                                if (host && port) {
                                                  result = username || password ? `${host}:${port}:${username}:${password}` : `${host}:${port}`;
                                                  nextHost = host;
                                                  nextPort = Number(port) || 0;
                                                  nextUsername = username || "";
                                                  nextPassword = password || "";
                                                }
                                              }
                                              const apiProtocol = form.getFieldValue(
                                                "apiProxyProtocol"
                                              );
                                              if (apiProtocol) {
                                                nextProxyType = apiProtocol;
                                              }
                                              if (result) {
                                                const updated = {
                                                  proxyType: nextProxyType || "direct",
                                                  proxyHost: nextHost,
                                                  proxyPort: nextPort,
                                                  proxyUsername: nextUsername,
                                                  proxyPassword: nextPassword
                                                };
                                                form.setFieldsValue(updated);
                                                setFormData((prev) => ({
                                                  ...prev,
                                                  ...updated
                                                }));
                                                setApiProxyPreview(result);
                                              } else {
                                                setApiProxyPreview(null);
                                                showWarning(
                                                  t("create.batch.apiTestInvalidFormat", {
                                                    defaultValue: "代理格式不正确，支持格式: host:port 或 host:port:username:password"
                                                  })
                                                );
                                              }
                                            } catch {
                                              setApiProxyPreview(null);
                                              showWarning(
                                                t("create.batch.apiTestFetchError", {
                                                  defaultValue: "提取失败，请稍后重试"
                                                })
                                              );
                                            } finally {
                                              setApiProxyLoading(false);
                                            }
                                          },
                                          children: t("create.batch.apiTestFetch", {
                                            defaultValue: "测试提取"
                                          })
                                        }
                                      )
                                    }
                                  ),
                                  apiProxyPreview && /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, style: { marginTop: 8 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        marginLeft: labelWidth,
                                        fontSize: 12,
                                        color: "var(--Basic_light-6, #2E3A59)"
                                      },
                                      children: apiProxyPreview
                                    }
                                  ) })
                                ] }) }),
                                proxyInputType === "new" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    WrappedProFormSelect,
                                    {
                                      name: "proxyType",
                                      label: t("form.proxyType"),
                                      labelAlign: "left",
                                      options: [
                                        { label: t("create.batch.direct"), value: "direct" },
                                        { label: "HTTP", value: "http" },
                                        { label: "SOCKS5", value: "socks5" }
                                      ],
                                      placeholder: t("create.batch.selectProxyType"),
                                      style: { width: "25rem", height: 40 },
                                      fieldProps: {
                                        value: formData.proxyType,
                                        onChange: (value2) => {
                                          setFormData((prev) => ({ ...prev, proxyType: value2 }));
                                          form.setFieldsValue({ proxyType: value2 });
                                        }
                                      }
                                    }
                                  ) }),
                                  formData?.proxyType && formData.proxyType !== "direct" && formData.proxyType !== "" && /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 8], children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormSelect,
                                      {
                                        name: "IPChecker",
                                        labelAlign: "left",
                                        label: t("create.batch.ipQueryChannel"),
                                        placeholder: t("create.batch.ipQueryChannel"),
                                        fieldProps: {
                                          style: FORM_FIELD_STYLES.input
                                        },
                                        options: checkerOptions
                                      }
                                    ) }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Form.Item,
                                      {
                                        label: t("create.batch.proxyServer"),
                                        labelAlign: "left",
                                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 8
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: { width: "25rem" }, children: [
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  Form.Item,
                                                  {
                                                    name: "proxyHost",
                                                    noStyle: true,
                                                    rules: [
                                                      {
                                                        required: formData.proxyType !== "direct",
                                                        message: t("create.batch.hostRequired")
                                                      }
                                                    ],
                                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                      Input,
                                                      {
                                                        style: { width: "70%" },
                                                        className: styles.inputContainer,
                                                        placeholder: t(
                                                          "create.batch.hostPlaceholder"
                                                        ),
                                                        allowClear: true,
                                                        onChange: (e) => {
                                                          const value2 = e.target.value;
                                                          const parts = trimProxyParts(value2);
                                                          if (parts.length >= 2) {
                                                            const updated = {
                                                              proxyHost: parts[0] ?? "",
                                                              proxyPort: Number(parts[1] ?? 0),
                                                              proxyUsername: parts[2] ?? "",
                                                              proxyPassword: parts[3] ?? ""
                                                            };
                                                            setFormData((prev) => ({
                                                              ...prev,
                                                              ...updated
                                                            }));
                                                            form.setFieldsValue(updated);
                                                          } else {
                                                            setFormData((prev) => ({
                                                              ...prev,
                                                              proxyHost: value2
                                                            }));
                                                            form.setFieldsValue({
                                                              proxyHost: value2
                                                            });
                                                          }
                                                        }
                                                      }
                                                    )
                                                  }
                                                ),
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  Form.Item,
                                                  {
                                                    name: "proxyPort",
                                                    noStyle: true,
                                                    rules: [
                                                      {
                                                        required: formData.proxyType !== "direct",
                                                        message: t("create.batch.portRequired")
                                                      }
                                                    ],
                                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                      Input,
                                                      {
                                                        style: { width: "30%" },
                                                        placeholder: t(
                                                          "create.batch.portPlaceholderInput"
                                                        ),
                                                        allowClear: true
                                                      }
                                                    )
                                                  }
                                                )
                                              ] }),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                Tooltip,
                                                {
                                                  title: t("create.batch.copyTooltip", {
                                                    value: proxyCopyPreview
                                                  }),
                                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "span",
                                                    {
                                                      style: EDIT_PAGE_STYLES.copyIconContainer,
                                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                        "img",
                                                        {
                                                          src: copy,
                                                          style: EDIT_PAGE_STYLES.copyIcon,
                                                          onClick: handleProxyCopy
                                                        }
                                                      )
                                                    }
                                                  )
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                Button,
                                                {
                                                  style: CREATE_PAGE_STYLES.primaryButton,
                                                  onClick: handleTestProxyClick,
                                                  loading: proxyLoading,
                                                  children: t("create.batch.checkProxy")
                                                }
                                              )
                                            ]
                                          }
                                        )
                                      }
                                    ) }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText,
                                      {
                                        name: "proxyUsername",
                                        labelAlign: "left",
                                        label: t("form.account"),
                                        placeholder: t(
                                          "create.batch.usernamePlaceholderInput"
                                        ),
                                        fieldProps: {
                                          style: FORM_FIELD_STYLES.input
                                        }
                                      }
                                    ) }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText,
                                      {
                                        name: "proxyPassword",
                                        labelAlign: "left",
                                        label: t("form.password"),
                                        placeholder: t(
                                          "create.batch.passwordPlaceholderInput"
                                        ),
                                        fieldProps: {
                                          style: FORM_FIELD_STYLES.input
                                        }
                                      }
                                    ) }),
                                    proxyResult !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, style: { marginLeft: labelWidth }, children: proxyResult.success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "div",
                                      {
                                        style: {
                                          display: "flex",
                                          flexDirection: "column",
                                          color: "#52c41a"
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
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  "img",
                                                  {
                                                    src: checkCircleOkIcon,
                                                    alt: "",
                                                    style: { width: "1rem", height: "1rem" }
                                                  }
                                                ),
                                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600 }, children: t("modal.proxyForm.testSuccess") }),
                                                proxyResult?.data?.ip && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                  t("modal.proxyForm.exitIP"),
                                                  "：",
                                                  proxyResult.data.ip
                                                ] })
                                              ]
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                            "div",
                                            {
                                              style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "0.5rem"
                                              },
                                              children: [
                                                proxyResult?.data?.timezone && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                  t("modal.proxyForm.timezone"),
                                                  "：",
                                                  proxyResult.data.timezone
                                                ] }),
                                                proxyResult?.data?.country && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                  t("modal.proxyForm.region"),
                                                  "：",
                                                  proxyResult.data.country
                                                ] })
                                              ]
                                            }
                                          )
                                        ]
                                      }
                                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "div",
                                      {
                                        style: {
                                          display: "flex",
                                          alignItems: "center"
                                        },
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            "img",
                                            {
                                              src: exclamationCircle,
                                              alt: "",
                                              style: {
                                                marginRight: "0.5rem",
                                                width: "1rem",
                                                height: "1rem"
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f" }, children: t("modal.proxyForm.testFailed") })
                                        ]
                                      }
                                    ) })
                                  ] }) }) })
                                ] }),
                                proxyInputType === "existing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  proxyGroups.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Form.Item,
                                    {
                                      label: t("modal.proxy.groupFilter", {
                                        defaultValue: "分组筛选"
                                      }),
                                      labelAlign: "left",
                                      labelCol: { style: { width: labelWidth } },
                                      wrapperCol: {
                                        style: {
                                          width: `calc(100% - ${labelWidth}px)`
                                        }
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Select,
                                        {
                                          placeholder: t("modal.proxy.allGroups", {
                                            defaultValue: "全部分组"
                                          }),
                                          allowClear: true,
                                          value: proxyGroupId,
                                          onChange: (v) => {
                                            setProxyGroupId(v);
                                            setProxyList([]);
                                            setProxyPage(1);
                                            setProxyTotal(0);
                                            loadProxyList(1, false);
                                          },
                                          options: proxyGroups,
                                          style: { width: 400, height: 40 }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Form.Item,
                                      {
                                        name: "proxyId",
                                        label: t("create.batch.proxyAddress"),
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        style: { marginBottom: 0 },
                                        extra: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              color: "var(--Basic_light-5, #8F9BB3)",
                                              fontSize: 12
                                            },
                                            children: t("create.existingProxyPurchaseHint")
                                          }
                                        ),
                                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          Select,
                                          {
                                            placeholder: t("create.batch.selectExistingProxyFromList"),
                                            showSearch: true,
                                            optionLabelProp: "title",
                                            open: batchChecking ? true : proxyDropdownOpen,
                                            onDropdownVisibleChange: (v) => {
                                              if (!batchChecking) setProxyDropdownOpen(v);
                                            },
                                            value: validProxyId,
                                            onChange: (value2, option) => {
                                              form.setFieldValue("proxyId", value2);
                                              if (option && typeof option === "object" && "item" in option) {
                                                const selectedProxy = option.item;
                                                if (!selectedProxy) return;
                                                const updated = {
                                                  proxyId: String(selectedProxy.id ?? value2 ?? ""),
                                                  proxyHost: selectedProxy.host ?? "",
                                                  proxyPort: Number(selectedProxy.port ?? 0),
                                                  proxyUsername: selectedProxy.username ?? "",
                                                  proxyPassword: selectedProxy.password ?? "",
                                                  proxyType: selectedProxy.protocol ?? "",
                                                  proxyTimezone: selectedProxy.timezone ?? "",
                                                  IPChecker: typeof selectedProxy.ipChecker === "string" && selectedProxy.ipChecker ? selectedProxy.ipChecker : ipCheckerDefault
                                                };
                                                setFormData((prev) => ({
                                                  ...prev,
                                                  ...updated
                                                }));
                                                form.setFieldsValue(updated);
                                              }
                                            },
                                            style: { width: 400, height: 40 },
                                            dropdownRender: (menu) => {
                                              return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                                menu,
                                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                                  "div",
                                                  {
                                                    style: {
                                                      padding: "0.5rem",
                                                      borderTop: "1px solid #f0f0f0",
                                                      display: "flex",
                                                      justifyContent: "space-between",
                                                      alignItems: "center",
                                                      gap: "0.5rem"
                                                    },
                                                    children: [
                                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                        Button,
                                                        {
                                                          size: "small",
                                                          type: "link",
                                                          loading: batchChecking,
                                                          onClick: (e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            void handleInlineCheckAll();
                                                          },
                                                          children: t("modal.proxyForm.testAll")
                                                        }
                                                      ),
                                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                        Pagination,
                                                        {
                                                          current: proxyPage,
                                                          pageSize: proxyPageSize,
                                                          total: proxyTotal,
                                                          showSizeChanger: true,
                                                          pageSizeOptions: [10, 20, 50, 100],
                                                          size: "small",
                                                          onChange: (page, newPageSize) => {
                                                            if (newPageSize !== proxyPageSize) {
                                                              setProxyPageSize(newPageSize);
                                                            }
                                                            void loadProxyList(page, false, newPageSize);
                                                          }
                                                        }
                                                      )
                                                    ]
                                                  }
                                                )
                                              ] });
                                            },
                                            filterOption: (input, option) => {
                                              const item = option?.item;
                                              const text = `${item?.protocol}://${item?.host}:${item?.port} ${item?.realIp ?? item?.host ?? ""} - ${item?.username ?? ""}`.toLowerCase();
                                              return text.includes(String(input).toLowerCase());
                                            },
                                            options: proxyOptions
                                          },
                                          `proxy-select-${validProxyId ?? "empty"}`
                                        )
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Tooltip,
                                      {
                                        title: t("create.batch.copyTooltip", {
                                          value: proxyCopyPreview
                                        }),
                                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              height: 40,
                                              cursor: "pointer"
                                            },
                                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                              "img",
                                              {
                                                src: copy,
                                                style: EDIT_PAGE_STYLES.copyIcon,
                                                onClick: handleProxyCopy
                                              }
                                            )
                                          }
                                        )
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Button,
                                      {
                                        style: {
                                          borderRadius: "0.5rem",
                                          // 8px
                                          border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                                          background: "var(--Global-Colors-Navy-400, #5050FA)",
                                          color: "var(--Fixed-F, #FFF)",
                                          textAlign: "center",
                                          fontFamily: '"PingFang SC"',
                                          fontSize: "0.875rem",
                                          // 14px
                                          fontStyle: "normal",
                                          fontWeight: 600,
                                          lineHeight: "1.375rem",
                                          // 22px
                                          height: 36,
                                          flexShrink: 0
                                        },
                                        onClick: handleTestProxyClick,
                                        loading: proxyLoading,
                                        children: t("create.batch.checkProxy")
                                      }
                                    )
                                  ] }),
                                  proxyResult !== null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "0.625rem", marginLeft: labelWidth }, children: proxyResult.success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        color: "#52c41a"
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
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "img",
                                                {
                                                  src: checkCircleOkIcon,
                                                  alt: "",
                                                  style: { width: "1rem", height: "1rem" }
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600 }, children: t("modal.proxyForm.testSuccess") }),
                                              proxyResult?.data?.ip && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                t("modal.proxyForm.exitIP"),
                                                "：",
                                                proxyResult.data.ip
                                              ] })
                                            ]
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              gap: "0.5rem"
                                            },
                                            children: [
                                              proxyResult?.data?.timezone && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                t("modal.proxyForm.timezone"),
                                                "：",
                                                proxyResult.data.timezone
                                              ] }),
                                              proxyResult?.data?.country && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                                t("modal.proxyForm.region"),
                                                "：",
                                                proxyResult.data.country
                                              ] })
                                            ]
                                          }
                                        )
                                      ]
                                    }
                                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center" }, children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "img",
                                      {
                                        src: exclamationCircle,
                                        alt: "",
                                        style: {
                                          marginRight: "0.5rem",
                                          width: "1rem",
                                          height: "1rem"
                                        }
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f" }, children: t("modal.proxyForm.testFailed") })
                                  ] }) })
                                ] })
                              ] })
                            }
                          ),
                          extra: genExtra("2"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "3",
                          label: t("form.account"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                ProFormList,
                                {
                                  name: "accountInfo",
                                  creatorButtonProps: {
                                    position: "bottom",
                                    creatorButtonText: t("create.batch.addAccount"),
                                    style: {
                                      width: `calc(${labelWidth}px + 27rem)`,
                                      height: "2.5rem",
                                      // 40px
                                      borderRadius: "0.5rem",
                                      // 8px
                                      border: "1px dashed var(--Basic_light-4, #C5CEE0)",
                                      background: "var(--Basic_light-1, #F7F9FC)",
                                      color: "var(--Basic_light-6, #2E3A59)",
                                      fontWeight: 500
                                    }
                                  },
                                  itemRender: ({ listDom, action }, { index }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        ...EDIT_PAGE_STYLES.accountCard,
                                        width: `calc(${labelWidth}px + 27rem)`
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EDIT_PAGE_STYLES.accountCardHeader, children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: EDIT_PAGE_STYLES.accountCardTitle, children: t("create.batch.accountLabel", { index: index + 1 }) }),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { textAlign: "right" }, children: action })
                                        ] }),
                                        listDom
                                      ]
                                    }
                                  ),
                                  copyIconProps: {
                                    tooltipText: t("create.batch.copyAccountInfo")
                                  },
                                  deleteIconProps: {
                                    tooltipText: t("create.batch.deleteAccount")
                                  },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText,
                                      {
                                        name: ["url"],
                                        label: "URL",
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        placeholder: t("create.batch.inputAccount"),
                                        fieldProps: {
                                          style: {
                                            width: "25rem",
                                            // 400px
                                            borderRadius: "0.5rem",
                                            // 8px
                                            border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                            background: "var(--Basic_light-0, #FFF)",
                                            height: 40
                                          }
                                        },
                                        hidden: true
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormSelect,
                                      {
                                        name: ["platform"],
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        options: PLATFORM_OPTIONS,
                                        fieldProps: {
                                          placeholder: t("create.batch.platformPlaceholder"),
                                          style: { height: "2.5rem", width: "25rem" },
                                          showSearch: true,
                                          filterOption: (input, option) => option?.label?.toLowerCase().includes(input.toLowerCase()),
                                          optionRender: (option) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                                            PLATFORM_ICONS[option.value] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                              "img",
                                              {
                                                src: PLATFORM_ICONS[option.value],
                                                alt: "",
                                                style: { width: 20, height: 20, borderRadius: 4 }
                                              }
                                            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                              "svg",
                                              {
                                                width: "20",
                                                height: "20",
                                                viewBox: "0 0 20 20",
                                                fill: "none",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                style: { borderRadius: 4 },
                                                children: [
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "circle",
                                                    {
                                                      cx: "10",
                                                      cy: "10",
                                                      r: "9",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2",
                                                      fill: "#f0f0f0"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "ellipse",
                                                    {
                                                      cx: "10",
                                                      cy: "10",
                                                      rx: "4",
                                                      ry: "9",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "line",
                                                    {
                                                      x1: "1",
                                                      y1: "7",
                                                      x2: "19",
                                                      y2: "7",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "line",
                                                    {
                                                      x1: "1",
                                                      y1: "13",
                                                      x2: "19",
                                                      y2: "13",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  )
                                                ]
                                              }
                                            ),
                                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: option.label })
                                          ] }),
                                          labelRender: (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                                            PLATFORM_ICONS[props.value] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                              "img",
                                              {
                                                src: PLATFORM_ICONS[props.value],
                                                alt: "",
                                                style: { width: 16, height: 16, borderRadius: 2 }
                                              }
                                            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                              "svg",
                                              {
                                                width: "16",
                                                height: "16",
                                                viewBox: "0 0 20 20",
                                                fill: "none",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                style: { borderRadius: 2 },
                                                children: [
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "circle",
                                                    {
                                                      cx: "10",
                                                      cy: "10",
                                                      r: "9",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2",
                                                      fill: "#f0f0f0"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "ellipse",
                                                    {
                                                      cx: "10",
                                                      cy: "10",
                                                      rx: "4",
                                                      ry: "9",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "line",
                                                    {
                                                      x1: "1",
                                                      y1: "7",
                                                      x2: "19",
                                                      y2: "7",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  ),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    "line",
                                                    {
                                                      x1: "1",
                                                      y1: "13",
                                                      x2: "19",
                                                      y2: "13",
                                                      stroke: "#8c8c8c",
                                                      strokeWidth: "1.2"
                                                    }
                                                  )
                                                ]
                                              }
                                            ),
                                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: props.label })
                                          ] })
                                        },
                                        rules: [
                                          { required: true, message: t("create.batch.platformRequired") }
                                        ],
                                        required: false,
                                        colon: false,
                                        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                          t("form.platform"),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f", marginLeft: 4 }, children: "*" })
                                        ] })
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(ProFormDependency, { name: [["platform"]], children: ({ platform }) => platform === "custom" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText,
                                      {
                                        name: ["customUrl"],
                                        label: t("create.batch.platformCustomUrlLabel"),
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: { width: `calc(100% - ${labelWidth}px)` }
                                        },
                                        placeholder: t("create.batch.platformCustomUrlPlaceholder"),
                                        fieldProps: {
                                          style: {
                                            width: "25rem",
                                            borderRadius: "0.5rem",
                                            border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                            background: "var(--Basic_light-0, #FFF)",
                                            height: 40
                                          },
                                          onBlur: (e) => {
                                            const trimmed = e.target.value.trim();
                                            if (trimmed !== e.target.value) {
                                              form.setFieldsValue({ customUrl: trimmed });
                                            }
                                          }
                                        },
                                        rules: [
                                          {
                                            required: true,
                                            message: t("create.batch.platformCustomUrlRequired")
                                          },
                                          {
                                            pattern: /^https?:\/\/.+/,
                                            message: t("create.batch.platformCustomUrlInvalid")
                                          },
                                          { transform: (v) => v?.trim() }
                                        ],
                                        required: false,
                                        colon: false
                                      }
                                    ) : null }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText,
                                      {
                                        name: ["account"],
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        placeholder: t("create.batch.inputAccount"),
                                        fieldProps: {
                                          style: {
                                            width: "25rem",
                                            // 400px
                                            borderRadius: "0.5rem",
                                            // 8px
                                            border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                            background: "var(--Basic_light-0, #FFF)",
                                            height: 40
                                          },
                                          onBlur: (e) => {
                                            const trimmed = e.target.value.trim();
                                            if (trimmed !== e.target.value) {
                                              form.setFieldsValue({ account: trimmed });
                                            }
                                          }
                                        },
                                        rules: [
                                          { required: true, message: t("create.batch.inputAccount") },
                                          { min: 3, message: t("create.batch.accountMinLength") },
                                          { transform: (v) => v?.trim() }
                                        ],
                                        required: false,
                                        colon: false,
                                        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                          t("form.account"),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f", marginLeft: 4 }, children: "*" })
                                        ] })
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      WrappedProFormText.Password,
                                      {
                                        name: ["password"],
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        placeholder: t("form.passwordPlaceholder"),
                                        fieldProps: {
                                          style: {
                                            width: "25rem",
                                            // 400px
                                            borderRadius: "0.5rem",
                                            // 8px
                                            border: "1px solid var(--Basic_light-4, #C5CEE0)",
                                            background: "var(--Basic_light-0, #FFF)",
                                            height: 40
                                          },
                                          iconRender: (visible) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.passwordIconContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            "img",
                                            {
                                              alt: "logo",
                                              src: visible ? Vector : EyeClosed,
                                              style: EDIT_PAGE_STYLES.passwordIcon
                                            }
                                          ) })
                                        },
                                        rules: [
                                          { required: true, message: t("form.passwordPlaceholder") },
                                          {
                                            min: 6,
                                            message: t("create.batch.passwordMinLength", { min: 6 })
                                          }
                                        ],
                                        required: false,
                                        colon: false,
                                        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                          t("form.password"),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f", marginLeft: 4 }, children: "*" })
                                        ] })
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      ProForm.Item,
                                      {
                                        label: t("create.batch.twoFA"),
                                        name: ["twofa"],
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        rules: [
                                          {
                                            max: 1e3,
                                            message: t("create.batch.twoFAFormatError"),
                                            required: false
                                          }
                                        ],
                                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: { width: "25rem" }, children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            WrappedProFormText.Password,
                                            {
                                              name: "twofaInput",
                                              placeholder: t("create.batch.twoFAPlaceholderInput"),
                                              fieldProps: {
                                                style: { height: 40 },
                                                iconRender: (visible) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.passwordIconContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  "img",
                                                  {
                                                    alt: "logo",
                                                    src: visible ? Vector : EyeClosed,
                                                    style: EDIT_PAGE_STYLES.passwordIcon
                                                  }
                                                ) })
                                              },
                                              noStyle: true
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            Upload,
                                            {
                                              showUploadList: false,
                                              accept: "image/*",
                                              beforeUpload: async (file) => {
                                                try {
                                                  const twofaSecret = await parseQRCode(file);
                                                  form.setFieldValue(
                                                    [
                                                      "accountInfo",
                                                      form.getFieldValue("accountInfo")?.length - 1 || 0,
                                                      "twofa"
                                                    ],
                                                    twofaSecret
                                                  );
                                                  message.success(t("create.batch.qrCodeParseSuccess"));
                                                } catch (error) {
                                                  message.error(t("create.batch.qrCodeParseFailed"));
                                                  console.error("二维码解析错误:", error);
                                                }
                                                return false;
                                              },
                                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: { height: 40 }, children: t("create.batch.uploadQRCode") })
                                            }
                                          )
                                        ] })
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      ProForm.Item,
                                      {
                                        label: t("create.batch.passwordProtection"),
                                        name: ["security"],
                                        labelAlign: "left",
                                        labelCol: { style: { width: labelWidth } },
                                        wrapperCol: {
                                          style: {
                                            width: `calc(100% - ${labelWidth}px)`
                                          }
                                        },
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            Segmented,
                                            {
                                              options: [
                                                { label: t("create.options.enable"), value: "enable" },
                                                { label: t("create.options.disable"), value: "disable" }
                                              ],
                                              className: styles.segmentedContainer
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: EDIT_PAGE_STYLES.hintText, children: t("create.batch.passwordProtectionDescription") }) })
                                        ]
                                      }
                                    )
                                  ]
                                }
                              )
                            }
                          ),
                          extra: genExtra("3"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "4",
                          label: t("form.cookie"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Form.Item,
                                {
                                  label: t("form.cookie"),
                                  labelAlign: "left",
                                  style: { marginBottom: 0 },
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        position: "relative",
                                        width: 400,
                                        display: "inline-block"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          ProFormTextArea,
                                          {
                                            name: "cookie",
                                            placeholder: t("create.batch.cookiePlaceholder"),
                                            rules: [
                                              {
                                                validator: validateCookieFormat
                                              }
                                            ],
                                            fieldProps: {
                                              style: { width: 400, height: 100 },
                                              onPaste: handleCookiePaste
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "a",
                                          {
                                            onClick: () => setMergeCookieModalVisible(true),
                                            style: {
                                              position: "absolute",
                                              bottom: 6,
                                              right: 4,
                                              fontSize: 12,
                                              cursor: "pointer",
                                              zIndex: 1,
                                              color: "#5050FA"
                                            },
                                            children: t("modal.updateForm.mergeCookie")
                                          }
                                        )
                                      ]
                                    }
                                  )
                                }
                              )
                            }
                          ),
                          extra: genExtra("3"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "5",
                          label: t("form.startPage"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.afterStart"),
                                    labelAlign: "left",
                                    name: ["startPage", "mode"],
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Radio.Group,
                                      {
                                        style: {
                                          display: "flex",
                                          flexDirection: "column",
                                          gap: 8
                                        },
                                        options: [
                                          { value: "last", label: t("create.batch.continueLastPage") },
                                          { value: "custom", label: t("create.batch.openSpecificPage") },
                                          { value: "none", label: t("create.batch.openNoPage") }
                                          // 新增选项
                                        ],
                                        onChange: (e) => {
                                          if (e.target.value === "custom") {
                                            form.setFieldsValue({
                                              startPage: { mode: "custom", value: [""] }
                                            });
                                          } else if (e.target.value === "last") {
                                            form.setFieldsValue({ startPage: { mode: "last", value: [] } });
                                          } else if (e.target.value === "none") {
                                            form.setFieldsValue({ startPage: { mode: "none", value: [] } });
                                          }
                                        }
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["startPage", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(Form.List, { name: ["startPage", "value"], initialValue: [""], children: (fields, { add, remove }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    style: {
                                      marginLeft: labelWidth,
                                      marginTop: 10
                                    },
                                    children: fields.map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "div",
                                      {
                                        style: {
                                          display: "flex",
                                          alignItems: "center",
                                          marginBottom: 8,
                                          gap: 8
                                          // 按钮和输入框间距
                                        },
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            WrappedProFormText,
                                            {
                                              ...field,
                                              name: [field.name],
                                              fieldKey: [field.key],
                                              placeholder: t("create.batch.urlPlaceholder"),
                                              fieldProps: {
                                                style: { width: 400, height: 40 }
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              onClick: () => add(),
                                              style: {
                                                height: "2.5rem",
                                                padding: "0 0.75rem",
                                                fontSize: "1.25rem",
                                                cursor: "pointer",
                                                lineHeight: "2.5rem",
                                                userSelect: "none",
                                                marginBottom: "1.5625rem"
                                              },
                                              children: "+"
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              onClick: () => remove(field.name),
                                              disabled: fields.length === 1,
                                              style: {
                                                height: "2.5rem",
                                                padding: "0 0.75rem",
                                                fontSize: "1.25rem",
                                                cursor: fields.length === 1 ? "not-allowed" : "pointer",
                                                lineHeight: "2.5rem",
                                                userSelect: "none",
                                                opacity: fields.length === 1 ? 0.5 : 1,
                                                // 禁用时半透明
                                                marginBottom: "1.5625rem"
                                              },
                                              children: "-"
                                            }
                                          )
                                        ]
                                      },
                                      field.key
                                    ))
                                  }
                                ) }) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Form.Item,
                                  {
                                    label: t("create.batch.otherSettings"),
                                    labelAlign: "left",
                                    colon: false,
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                      "div",
                                      {
                                        style: {
                                          display: "flex",
                                          flexDirection: "column",
                                          gap: 10,
                                          flex: "1 0 0",
                                          alignItems: "flex-start"
                                        },
                                        children: [
                                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                            "div",
                                            {
                                              style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 14,
                                                alignSelf: "stretch"
                                              },
                                              children: [
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  Form.Item,
                                                  {
                                                    name: ["otherConfig", "openConfigPage"],
                                                    valuePropName: "checked",
                                                    noStyle: true,
                                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                                  }
                                                ),
                                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("create.batch.openConfigPage") })
                                              ]
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                            "div",
                                            {
                                              style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 14,
                                                alignSelf: "stretch"
                                              },
                                              children: [
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  Form.Item,
                                                  {
                                                    name: ["otherConfig", "checkPage"],
                                                    valuePropName: "checked",
                                                    noStyle: true,
                                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                                  }
                                                ),
                                                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("create.batch.checkPage") })
                                              ]
                                            }
                                          ),
                                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                            "div",
                                            {
                                              style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 14,
                                                alignSelf: "stretch"
                                              },
                                              children: [
                                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                  Form.Item,
                                                  {
                                                    name: ["otherConfig", "extensionTab"],
                                                    valuePropName: "checked",
                                                    noStyle: true,
                                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                                  }
                                                ),
                                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                                                  t("create.batch.extensionTabMode"),
                                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: EDIT_PAGE_STYLES.betaTag, children: "Beta" })
                                                ] })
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
                          ),
                          extra: genExtra("4"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "6",
                          label: t("form.advancedConfig"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 24], children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: "WebRTC",
                                    labelAlign: "left",
                                    name: "webrtc",
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.fingerprint.realIP"), value: "real" },
                                          {
                                            label: t("create.fingerprint.replaceIP"),
                                            value: "replace"
                                          },
                                          { label: t("create.fingerprint.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.timezone"),
                                      labelAlign: "left",
                                      name: ["timezone", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.fingerprint.basedOnIP"), value: "ip" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "timezone",
                                                "value"
                                              ]);
                                              if (!currentValue && timezones.length > 0) {
                                                form.setFieldsValue({
                                                  timezone: { mode: "custom", value: timezones[0] }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Form.Item,
                                    {
                                      noStyle: true,
                                      shouldUpdate: (prev, curr) => prev?.timezone?.mode !== curr?.timezone?.mode,
                                      children: ({ getFieldValue }) => {
                                        const mode = getFieldValue(["timezone", "mode"]);
                                        return mode === "custom" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "div",
                                          {
                                            style: {
                                              marginLeft: labelWidth,
                                              height: "2.8125rem",
                                              marginTop: "0.9375rem",
                                              marginBottom: "-0.625rem"
                                            },
                                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                              WrappedProFormSelect,
                                              {
                                                name: ["timezone", "value"],
                                                options: timezones.map((tz) => ({
                                                  label: tz,
                                                  value: tz
                                                })),
                                                placeholder: t("create.batch.selectTimezone"),
                                                showSearch: true,
                                                allowClear: true,
                                                style: { width: "25rem", height: "2.5rem" }
                                              }
                                            )
                                          }
                                        ) : null;
                                      }
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.geolocation"),
                                      labelAlign: "left",
                                      name: ["geolocation", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.fingerprint.basedOnIP"), value: "ip" },
                                            { label: t("create.options.custom"), value: "custom" },
                                            { label: t("create.fingerprint.prohibit"), value: "disable" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentLat = form.getFieldValue([
                                                "geolocation",
                                                "value",
                                                "lat"
                                              ]);
                                              const currentLng = form.getFieldValue([
                                                "geolocation",
                                                "value",
                                                "lng"
                                              ]);
                                              if (!currentLat && !currentLng) {
                                                form.setFieldsValue({
                                                  geolocation: {
                                                    mode: "custom",
                                                    value: {
                                                      lat: (Math.random() * 180 - 90).toFixed(4),
                                                      lng: (Math.random() * 360 - 180).toFixed(4)
                                                    }
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["geolocation", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "flex-start",
                                        gap: "0.5rem",
                                        alignSelf: "stretch",
                                        marginTop: "0.625rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              paddingLeft: "9.375rem",
                                              alignItems: "center",
                                              gap: "1rem",
                                              alignSelf: "stretch",
                                              height: "2.8125rem"
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.geolocationLabel, children: "lat" }),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                WrappedProFormText,
                                                {
                                                  name: ["geolocation", "value", "lat"],
                                                  placeholder: t("create.fingerprint.latPlaceholder"),
                                                  fieldProps: {
                                                    style: {
                                                      width: "25rem",
                                                      height: "2.5rem",
                                                      marginTop: "1.875rem"
                                                    }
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
                                              display: "flex",
                                              paddingLeft: "9.375rem",
                                              alignItems: "center",
                                              gap: "1rem",
                                              alignSelf: "stretch",
                                              height: "2.8125rem"
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "div",
                                                {
                                                  style: {
                                                    width: "3.75rem",
                                                    color: "var(--Basic_light-5, #8F9BB3)",
                                                    fontFamily: '"PingFang SC"',
                                                    fontSize: "0.875rem",
                                                    fontStyle: "normal",
                                                    fontWeight: 600,
                                                    lineHeight: "1.375rem"
                                                  },
                                                  children: "lng"
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                WrappedProFormText,
                                                {
                                                  name: ["geolocation", "value", "lng"],
                                                  placeholder: t("create.fingerprint.lngPlaceholder"),
                                                  fieldProps: {
                                                    style: {
                                                      width: "25rem",
                                                      height: "2.5rem",
                                                      marginTop: "1.875rem"
                                                    }
                                                  }
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "img",
                                                {
                                                  src: refreshSvg,
                                                  onClick: () => handleRandomize("geolocation"),
                                                  alt: t("create.batch.refresh"),
                                                  style: {
                                                    cursor: "pointer",
                                                    width: "1.5rem",
                                                    height: "1.5rem",
                                                    marginTop: "0.625rem"
                                                  }
                                                }
                                              )
                                            ]
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.language"),
                                      labelAlign: "left",
                                      name: ["language", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.fingerprint.basedOnIP"), value: "ip" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "language",
                                                "value"
                                              ]);
                                              if (!currentValue && languages.length > 0) {
                                                form.setFieldsValue({
                                                  language: { mode: "custom", value: languages[0].value }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["language", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        marginLeft: labelWidth,
                                        height: "2.8125rem",
                                        marginTop: "0.9375rem",
                                        marginBottom: "-0.625rem"
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        WrappedProFormSelect,
                                        {
                                          name: ["language", "value"],
                                          options: languages,
                                          placeholder: t("create.batch.selectLanguage"),
                                          showSearch: true,
                                          fieldProps: {
                                            style: { width: "25rem", height: "2.5rem" },
                                            filterOption: (input, option) => (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                                          }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.uiLanguage"),
                                      labelAlign: "left",
                                      name: ["uiLanguage", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.fingerprint.basedOnIP"), value: "ip" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "uiLanguage",
                                                "value"
                                              ]);
                                              if (!currentValue && languages.length > 0) {
                                                form.setFieldsValue({
                                                  uiLanguage: {
                                                    mode: "custom",
                                                    value: languages[0].value
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["uiLanguage", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        marginLeft: labelWidth,
                                        height: "2.8125rem",
                                        marginTop: "0.9375rem",
                                        marginBottom: "-0.625rem"
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        WrappedProFormSelect,
                                        {
                                          name: ["uiLanguage", "value"],
                                          options: languages,
                                          placeholder: t("create.batch.selectUILanguage"),
                                          showSearch: true,
                                          fieldProps: {
                                            style: { width: "25rem", height: "2.5rem" },
                                            filterOption: (input, option) => (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                                          }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.resolution"),
                                      labelAlign: "left",
                                      name: ["resolution", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.random"), value: "random" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "resolution",
                                                "value"
                                              ]);
                                              if (!currentValue && resolutionOptions.length > 0) {
                                                form.setFieldsValue({
                                                  resolution: {
                                                    mode: "custom",
                                                    value: resolutionOptions[0].value
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["resolution", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 12,
                                        marginTop: 16,
                                        marginLeft: labelWidth
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: { display: "flex", alignItems: "center", gap: 12 },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: ["resolution", "value"], noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                Select,
                                                {
                                                  options: [
                                                    ...resolutionOptions,
                                                    {
                                                      label: t("create.fingerprint.custom"),
                                                      value: "__custom__"
                                                    }
                                                  ],
                                                  placeholder: t("create.batch.selectResolution"),
                                                  style: { width: "25rem", height: 40 },
                                                  showSearch: true,
                                                  filterOption: (input, option) => option?.value?.toLowerCase().includes(input.toLowerCase()),
                                                  onChange: () => {
                                                    form.setFieldsValue({
                                                      resolution: {
                                                        customWidth: void 0,
                                                        customHeight: void 0
                                                      }
                                                    });
                                                  }
                                                }
                                              ) }),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "img",
                                                {
                                                  src: refreshSvg,
                                                  onClick: () => handleRandomize("resolution"),
                                                  alt: t("create.batch.refresh"),
                                                  style: { cursor: "pointer", width: 24, height: 24 }
                                                }
                                              )
                                            ]
                                          }
                                        ),
                                        getFieldValue(["resolution", "value"]) === "__custom__" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 8
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: ["resolution", "customWidth"], noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                Input,
                                                {
                                                  type: "number",
                                                  min: 1,
                                                  placeholder: t("create.batch.windowWidth"),
                                                  style: { width: "11rem", height: 40 }
                                                }
                                              ) }),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#666" }, children: "x" }),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                Form.Item,
                                                {
                                                  name: ["resolution", "customHeight"],
                                                  noStyle: true,
                                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                    Input,
                                                    {
                                                      type: "number",
                                                      min: 1,
                                                      placeholder: t("create.batch.windowHeight"),
                                                      style: { width: "11rem", height: 40 }
                                                    }
                                                  )
                                                }
                                              )
                                            ]
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.windowSize"),
                                      labelAlign: "left",
                                      name: ["windowSize", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.default"), value: "default" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "windowSize",
                                                "value"
                                              ]);
                                              if (!currentValue?.width || !currentValue?.height) {
                                                form.setFieldsValue({
                                                  windowSize: {
                                                    mode: "custom",
                                                    value: { width: 1e3, height: 1e3 }
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["windowSize", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 8,
                                        marginTop: 8,
                                        marginLeft: labelWidth
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: ["windowSize", "value", "width"], noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          Input,
                                          {
                                            type: "number",
                                            min: 0,
                                            max: 7680,
                                            placeholder: t("create.batch.windowWidthPlaceholder"),
                                            style: { width: "11rem", height: 40 }
                                          }
                                        ) }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#666" }, children: "x" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: ["windowSize", "value", "height"], noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          Input,
                                          {
                                            type: "number",
                                            min: 0,
                                            max: 4320,
                                            placeholder: t("create.batch.windowHeightPlaceholder"),
                                            style: { width: "11rem", height: 40 }
                                          }
                                        ) })
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("form.fonts"),
                                      labelAlign: "left",
                                      name: ["fonts", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.default"), value: "default" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue(["fonts", "value"]);
                                              if (!currentValue) {
                                                form.setFieldsValue({
                                                  fonts: {
                                                    mode: "custom",
                                                    value: randomFonts$1(form.getFieldValue("os"))
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["fonts", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        // 让子元素垂直居中
                                        gap: "0.75rem",
                                        alignSelf: "stretch",
                                        marginLeft: labelWidth,
                                        height: "4.6875rem",
                                        marginTop: "1.5625rem",
                                        marginBottom: "-1.25rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          ProFormTextArea,
                                          {
                                            name: ["fonts", "value"],
                                            placeholder: t("create.batch.fontPlaceholder"),
                                            disabled: true,
                                            fieldProps: {
                                              style: { width: "25rem", height: "4.75rem" }
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: refreshSvg,
                                            onClick: () => handleRandomize("fonts"),
                                            alt: t("create.batch.refresh"),
                                            style: {
                                              cursor: "pointer",
                                              width: "1.5rem",
                                              height: "1.5rem",
                                              marginTop: "-1.25rem"
                                            }
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: "WebGL",
                                      labelAlign: "left",
                                      name: ["webgl", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.real"), value: "real" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentVendor = form.getFieldValue([
                                                "webgl",
                                                "value",
                                                "glVendor"
                                              ]);
                                              const currentRender = form.getFieldValue([
                                                "webgl",
                                                "value",
                                                "glRender"
                                              ]);
                                              if (!currentVendor && !currentRender) {
                                                const currentOS = form.getFieldValue("os") || "Windows";
                                                const randomDev = getCreateDeviceByOS(currentOS);
                                                form.setFieldsValue({
                                                  webgl: {
                                                    mode: "custom",
                                                    value: {
                                                      glVendor: randomDev.glVendor,
                                                      glRender: randomDev.glRender
                                                    }
                                                  }
                                                });
                                                const webgpuMode = form.getFieldValue(["webgpu", "mode"]);
                                                if (webgpuMode === "webgl") {
                                                  const gpuInfo = getGPUInfo(
                                                    randomDev.glRender,
                                                    randomDev.glVendor
                                                  );
                                                  if (gpuInfo) {
                                                    form.setFieldsValue({
                                                      webgpu: {
                                                        mode: "webgl",
                                                        value: {
                                                          gpuVendor: gpuInfo.gpuVendor,
                                                          gpuArch: gpuInfo.gpuArch
                                                        }
                                                      }
                                                    });
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["webgl", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "flex-start",
                                        gap: "0.5rem",
                                        alignSelf: "stretch",
                                        marginTop: "0.625rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              paddingLeft: `${labelWidth}px`,
                                              alignItems: "center",
                                              gap: "1rem",
                                              alignSelf: "stretch",
                                              height: "2.8125rem"
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "div",
                                                {
                                                  style: {
                                                    width: "8.125rem",
                                                    color: "var(--Basic_light-5, #8F9BB3)",
                                                    fontFamily: '"PingFang SC"',
                                                    fontSize: "0.875rem",
                                                    fontStyle: "normal",
                                                    fontWeight: 600,
                                                    lineHeight: "1.375rem"
                                                  },
                                                  children: "WebGL Vendor"
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                WrappedProFormText,
                                                {
                                                  name: ["webgl", "value", "glVendor"],
                                                  placeholder: t("create.batch.randomGenerate"),
                                                  fieldProps: {
                                                    readOnly: true,
                                                    style: {
                                                      width: "25rem",
                                                      height: "2.5rem",
                                                      marginTop: "1.875rem"
                                                    }
                                                  }
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: "1.5rem", height: "1.5rem" } })
                                            ]
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                          "div",
                                          {
                                            style: {
                                              display: "flex",
                                              paddingLeft: `${labelWidth}px`,
                                              alignItems: "center",
                                              gap: "1rem",
                                              alignSelf: "stretch",
                                              height: "2.8125rem"
                                            },
                                            children: [
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "div",
                                                {
                                                  style: {
                                                    width: "8.125rem",
                                                    color: "var(--Basic_light-5, #8F9BB3)",
                                                    fontFamily: '"PingFang SC"',
                                                    fontSize: "0.875rem",
                                                    fontStyle: "normal",
                                                    fontWeight: 600,
                                                    lineHeight: "1.375rem"
                                                  },
                                                  children: "WebGL Render"
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                WrappedProFormText,
                                                {
                                                  name: ["webgl", "value", "glRender"],
                                                  placeholder: t("create.batch.randomGenerate"),
                                                  fieldProps: {
                                                    style: {
                                                      width: "25rem",
                                                      height: "2.5rem",
                                                      marginTop: "1.875rem"
                                                    }
                                                  }
                                                }
                                              ),
                                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                                "img",
                                                {
                                                  src: refreshSvg,
                                                  onClick: () => handleRandomize("webgl"),
                                                  alt: t("create.batch.refresh"),
                                                  style: {
                                                    cursor: "pointer",
                                                    width: "1.5rem",
                                                    height: "1.5rem",
                                                    marginTop: "0.625rem"
                                                  }
                                                }
                                              )
                                            ]
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: "WebGPU",
                                    labelAlign: "left",
                                    name: ["webgpu", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.batch.basedOnWebGL"), value: "webgl" },
                                          { label: t("create.options.real"), value: "real" },
                                          { label: t("create.fingerprint.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer,
                                        onChange: (value2) => {
                                          if (value2 === "webgl") {
                                            const currentWebGL = form.getFieldValue(["webgl", "value"]);
                                            if (currentWebGL && currentWebGL.glVendor && currentWebGL.glRender) {
                                              const gpuInfo = getGPUInfo(
                                                currentWebGL.glRender,
                                                currentWebGL.glVendor
                                              );
                                              if (gpuInfo) {
                                                form.setFieldsValue({
                                                  webgpu: {
                                                    mode: "webgl",
                                                    value: {
                                                      gpuVendor: gpuInfo.gpuVendor,
                                                      gpuArch: gpuInfo.gpuArch
                                                    }
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.canvas"),
                                    labelAlign: "left",
                                    name: ["canvas", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.batch.randomNoise"), value: "random" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.audioContext"),
                                    labelAlign: "left",
                                    name: ["audioContext", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.batch.randomNoise"), value: "random" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.speechVoices"),
                                    labelAlign: "left",
                                    name: ["speechVoices", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.batch.randomNoise"), value: "random" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.clientRects"),
                                    labelAlign: "left",
                                    name: ["clientRects", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.batch.randomNoise"), value: "random" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.cpu"),
                                      labelAlign: "left",
                                      name: ["cpu", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.real"), value: "real" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue(["cpu", "value"]);
                                              if (!currentValue) {
                                                form.setFieldsValue({ cpu: { mode: "custom", value: 4 } });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["cpu", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        marginTop: "1.25rem",
                                        marginLeft: labelWidth,
                                        marginBottom: "-1.5625rem",
                                        height: "2.8125rem"
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        WrappedProFormSelect,
                                        {
                                          name: ["cpu", "value"],
                                          placeholder: t("create.batch.selectCPUCores"),
                                          options: [
                                            { label: `4${t("create.batch.core")}`, value: 4 },
                                            { label: `8${t("create.batch.core")}`, value: 8 },
                                            { label: `10${t("create.batch.core")}`, value: 10 },
                                            { label: `12${t("create.batch.core")}`, value: 12 },
                                            { label: `16${t("create.batch.core")}`, value: 16 },
                                            { label: `20${t("create.batch.core")}`, value: 20 },
                                            { label: `24${t("create.batch.core")}`, value: 24 },
                                            { label: `32${t("create.batch.core")}`, value: 32 }
                                          ],
                                          style: { width: "25rem", height: "2.5rem" }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.ram"),
                                      labelAlign: "left",
                                      name: ["ram", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.real"), value: "real" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue(["ram", "value"]);
                                              if (!currentValue) {
                                                form.setFieldsValue({ ram: { mode: "custom", value: 4 } });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["ram", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        marginTop: "1.25rem",
                                        marginLeft: labelWidth,
                                        marginBottom: "-1.5625rem",
                                        height: "2.8125rem"
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        WrappedProFormSelect,
                                        {
                                          name: ["ram", "value"],
                                          placeholder: t("create.batch.selectRAM"),
                                          options: [
                                            { label: "4GB", value: 4 },
                                            { label: "8GB", value: 8 },
                                            { label: "16GB", value: 16 },
                                            { label: "32GB", value: 32 },
                                            { label: "64GB", value: 64 }
                                          ],
                                          style: { width: "25rem", height: 40 }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.fingerprint.deviceMedia"),
                                    labelAlign: "left",
                                    name: ["deviceMedia", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.fingerprint.random"), value: "random" },
                                          { label: t("create.fingerprint.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.deviceName"),
                                      labelAlign: "left",
                                      name: ["deviceName", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.real"), value: "real" },
                                            { label: t("create.options.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "deviceName",
                                                "value"
                                              ]);
                                              if (!currentValue) {
                                                form.setFieldsValue({
                                                  deviceName: {
                                                    mode: "custom",
                                                    value: generateRandomDeviceNameForOS(
                                                      formData.os,
                                                      formData.mobileDevice
                                                    )
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["deviceName", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        marginTop: "1.25rem",
                                        marginLeft: labelWidth,
                                        marginBottom: "-1.5625rem",
                                        height: "2.8125rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          WrappedProFormText,
                                          {
                                            name: ["deviceName", "value"],
                                            placeholder: t("create.batch.deviceNamePlaceholder"),
                                            fieldProps: {
                                              style: {
                                                width: "25rem",
                                                height: "2.5rem"
                                              }
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: refreshSvg,
                                            onClick: () => handleRandomize("deviceName"),
                                            alt: t("create.batch.refresh"),
                                            style: {
                                              cursor: "pointer",
                                              width: "1.5rem",
                                              height: "1.5rem",
                                              marginTop: "-1.25rem"
                                            }
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.macAddress"),
                                      labelAlign: "left",
                                      name: ["macAddress", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.real"), value: "real" },
                                            { label: t("create.batch.custom"), value: "custom" }
                                          ],
                                          className: styles.segmentedContainer,
                                          onChange: (value2) => {
                                            if (value2 === "custom") {
                                              const currentValue = form.getFieldValue([
                                                "macAddress",
                                                "value"
                                              ]);
                                              if (!currentValue) {
                                                form.setFieldsValue({
                                                  macAddress: {
                                                    mode: "custom",
                                                    value: generateRandomMacAddress()
                                                  }
                                                });
                                              }
                                            }
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["macAddress", "mode"]) === "custom" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "div",
                                    {
                                      style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        marginTop: "1.25rem",
                                        marginLeft: labelWidth,
                                        marginBottom: "-1.5625rem",
                                        height: "2.8125rem"
                                      },
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          WrappedProFormText,
                                          {
                                            name: ["macAddress", "value"],
                                            placeholder: t("create.batch.macAddressPlaceholder"),
                                            fieldProps: {
                                              style: {
                                                width: "25rem",
                                                height: "2.5rem"
                                              }
                                            }
                                          }
                                        ),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "img",
                                          {
                                            src: refreshSvg,
                                            onClick: handleRandomizeMacAddress,
                                            alt: t("create.batch.refresh"),
                                            style: {
                                              cursor: "pointer",
                                              width: "1.5rem",
                                              height: "1.5rem",
                                              marginTop: "-1.25rem"
                                            }
                                          }
                                        )
                                      ]
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: "Do Not Track",
                                    labelAlign: "left",
                                    name: ["doNotTrack", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.options.enable"), value: "enable" },
                                          { label: t("create.options.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.portScanProtection"),
                                      labelAlign: "left",
                                      name: ["portScanProtection", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.enable"), value: "enable" },
                                            { label: t("create.options.disable"), value: "disable" }
                                          ],
                                          className: styles.segmentedContainer
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["portScanProtection", "mode"]) === "enable" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        marginLeft: labelWidth,
                                        marginTop: 10
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        ProFormTextArea,
                                        {
                                          name: ["portScanProtection", "value"],
                                          placeholder: t("create.batch.allowedPortsPlaceholder"),
                                          fieldProps: {
                                            style: { width: "25rem", height: 76 }
                                          }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.bluetooth"),
                                    labelAlign: "left",
                                    name: ["bluetooth", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.options.privacy"), value: "privacy" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.battery"),
                                    labelAlign: "left",
                                    name: ["battery", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.options.privacy"), value: "privacy" },
                                          { label: t("create.options.real"), value: "real" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.hardwareAcceleration"),
                                    labelAlign: "left",
                                    name: ["hardwareAcceleration", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.options.enable"), value: "enable" },
                                          { label: t("create.options.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Col, { span: 24, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.disableTLS"),
                                      labelAlign: "left",
                                      name: ["disableTLS", "mode"],
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Segmented,
                                        {
                                          options: [
                                            { label: t("create.options.enable"), value: "enable" },
                                            { label: t("create.options.disable"), value: "disable" }
                                          ],
                                          className: styles.segmentedContainer
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: true, children: ({ getFieldValue }) => getFieldValue(["disableTLS", "mode"]) === "enable" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      style: {
                                        marginLeft: labelWidth,
                                        marginTop: "0.9375rem",
                                        height: "2.8125rem",
                                        marginBottom: "-0.625rem"
                                      },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        WrappedProFormSelect,
                                        {
                                          name: ["disableTLS", "value"],
                                          mode: "multiple",
                                          options: cipherTls,
                                          placeholder: t("create.batch.selectCipherSuites"),
                                          rules: [
                                            {
                                              required: true,
                                              message: t("create.batch.cipherSuitesRequired")
                                            }
                                          ],
                                          fieldProps: {
                                            maxTagCount: 1,
                                            maxTagPlaceholder: (omittedValues) => t("create.batch.headerStringFormat", {
                                              count: omittedValues.length
                                            }),
                                            style: { width: "25rem", height: 40 }
                                          }
                                        }
                                      )
                                    }
                                  ) })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableSandbox"),
                                    labelAlign: "left",
                                    name: ["disableSandbox", "mode"],
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      Segmented,
                                      {
                                        options: [
                                          { label: t("create.options.enable"), value: "enable" },
                                          { label: t("create.options.disable"), value: "disable" }
                                        ],
                                        className: styles.segmentedContainer
                                      }
                                    )
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Form.Item,
                                  {
                                    label: t("create.batch.startupParams"),
                                    labelAlign: "left",
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      ProFormTextArea,
                                      {
                                        name: "startupParams",
                                        placeholder: t("create.batch.startupParamsPlaceholder"),
                                        fieldProps: { style: { width: "25rem", height: 76 } }
                                      }
                                    )
                                  }
                                ) })
                              ] })
                            }
                          ),
                          extra: genExtra("3"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        },
                        {
                          key: "7",
                          label: t("create.batch.preferences"),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                paddingLeft: 20 / 1920 * windowWidth
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { gutter: [0, 24], children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.clearCacheOnStartLabel"),
                                    labelAlign: "left",
                                    name: "clearCacheOnStart",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.clearCachePreserveExtensionsOnStartLabel"),
                                    labelAlign: "left",
                                    name: "clearCachePreserveExtensionsOnStart",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.clearCookiesOnStartLabel"),
                                    labelAlign: "left",
                                    name: "clearCookiesOnStart",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.clearHistoryOnStartLabel"),
                                    labelAlign: "left",
                                    name: "clearHistoryOnStart",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableImagesLabel"),
                                    labelAlign: "left",
                                    name: "disableImages",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ProForm.Item,
                                    {
                                      label: t("create.batch.blockLargeImagesLabel"),
                                      labelAlign: "left",
                                      name: "blockLargeImages",
                                      valuePropName: "checked",
                                      labelCol: commonLabelCol,
                                      style: { marginBottom: 0 },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    ForwardRefProFormDigit,
                                    {
                                      name: "maxImageKB",
                                      min: 0,
                                      fieldProps: { style: { width: 100 } },
                                      formItemProps: { style: { marginBottom: 0 } }
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--app-text-muted)" }, children: "KB" })
                                ] }) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.randomFingerprintOnStartLabel"),
                                    labelAlign: "left",
                                    name: "randomFingerprint",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.syncCookiesLabel"),
                                    tooltip: t("create.batch.syncCookiesTooltip"),
                                    labelAlign: "left",
                                    name: "syncCookies",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.syncPasswordsLabel"),
                                    tooltip: t("create.batch.syncPasswordsTooltip"),
                                    labelAlign: "left",
                                    name: "syncPasswords",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                false,
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableMediaAutoplayLabel"),
                                    labelAlign: "left",
                                    name: "disableMediaAutoplay",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.muteAllMediaLabel"),
                                    labelAlign: "left",
                                    name: "muteAllMedia",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableGoogleTranslateLabel"),
                                    labelAlign: "left",
                                    name: "disableGoogleTranslate",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableSavePasswordPromptLabel"),
                                    labelAlign: "left",
                                    name: "disableSavePasswordPrompt",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.disableNotificationsLabel"),
                                    labelAlign: "left",
                                    name: "disableNotifications",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.blockClipboardReadLabel"),
                                    labelAlign: "left",
                                    name: "blockClipboardRead",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.stopOnNetworkIssueLabel"),
                                    labelAlign: "left",
                                    name: "stopOnNetworkIssue",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.stopOnIPChangeLabel"),
                                    labelAlign: "left",
                                    name: "stopOnIPChange",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Col, { span: 24, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ProForm.Item,
                                  {
                                    label: t("create.batch.stopOnCountryChangeLabel"),
                                    labelAlign: "left",
                                    name: "stopOnCountryChange",
                                    valuePropName: "checked",
                                    labelCol: commonLabelCol,
                                    style: { marginBottom: 0 },
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, {})
                                  }
                                ) })
                              ] })
                            }
                          ),
                          extra: genExtra("6"),
                          styles: {
                            header: {
                              borderRadius: 10,
                              background: "var(--Basic_light-2, #EDF1F7)",
                              marginBottom: 16
                            }
                          }
                        }
                      ]
                    }
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.footerButtonArea, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EDIT_PAGE_STYLES.footerButtonContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => {
                  navigate("/envs/list");
                },
                style: EDIT_PAGE_STYLES.cancelButton,
                children: t("create.batch.cancel")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => form.submit(),
                loading,
                style: EDIT_PAGE_STYLES.confirmButton,
                children: t("create.batch.confirm")
              }
            )
          ] }) })
        ] })
      }
    ) }),
    !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          position: "relative",
          zIndex: 1e3,
          top: -35,
          // 自行调整下移多少像素
          right: -20,
          width: 380 / 1920 * windowWidth,
          transition: "all 0.3s",
          borderLeft: "1px solid #f0f0f0",
          background: "#FFF",
          padding: "0.5rem",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: collapsed ? "center" : "stretch",
          height: 890 / 1080 * windowHeight - 30,
          marginLeft: "0.3125rem"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                padding: "0.5rem 0.75rem",
                alignItems: "center",
                gap: "0.75rem",
                alignSelf: "stretch"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: collapsed ? arrowRightIcon : arrowRightIcon,
                    alt: collapsed ? t("create.batch.expand") : t("create.batch.collapse"),
                    style: { width: "1.5rem", height: "1.5rem" },
                    onClick: () => setCollapsed(!collapsed)
                  }
                ),
                !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.sidebarTitle, children: t("create.batch.envInfo") }),
                !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_PAGE_STYLES.sidebarButtonContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: refreshFingerprint, style: EDIT_PAGE_STYLES.sidebarRefreshButton, children: t("create.batch.refreshFingerprint") }) })
              ]
            }
          ),
          !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0 0 0.625rem 0" } }),
          !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                // marginTop: 0.75rem,
                flex: 1,
                overflow: "auto",
                background: "#fff",
                borderRadius: "0.5rem",
                padding: "1rem"
                // boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              },
              className: "custom-scrollbar",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "env-description-content",
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    alignItems: "center"
                    // 内容整体居中
                  },
                  children: [
                    {
                      label: t("form.browser"),
                      value: capitalizeFirstLetter(formData.browser) || t("create.quick.notSet")
                    },
                    {
                      label: t("form.userAgent"),
                      value: formData.userAgent || t("create.quick.notSet")
                    },
                    { label: t("form.os"), value: formData.os || t("create.quick.notSet") },
                    {
                      label: t("form.timezone"),
                      value: formData.timezone?.value || t("create.quick.notSet")
                    },
                    {
                      label: t("create.fingerprint.webrtc"),
                      value: formData.webrtc === "disable" ? t("create.options.disable") : t("create.options.enable")
                    },
                    {
                      label: t("form.geolocation"),
                      value: formData.geolocation?.mode === "ip" ? t("create.fingerprint.basedOnIP") : formData.geolocation?.mode === "custom" ? `${t("create.quick.longitude")}: ${formData.geolocation?.value?.lng}, ${t("create.quick.latitude")}: ${formData.geolocation?.value?.lat}` : t("create.fingerprint.disable")
                    },
                    {
                      label: t("form.language"),
                      value: formData.language?.mode === "ip" ? t("create.fingerprint.basedOnIP") : formData.language?.value || t("create.quick.notSet")
                    },
                    {
                      label: t("form.resolution"),
                      value: formData.resolution?.mode === "random" ? t("create.options.random") : formData.resolution?.value || t("create.quick.notSet")
                    },
                    {
                      label: t("form.fonts"),
                      value: formData.fonts?.mode === "default" ? t("create.options.default") : formData.fonts?.value || "" || t("create.quick.notSet")
                    },
                    {
                      label: t("create.batch.canvas"),
                      value: formData.canvas?.mode === "random" ? t("create.options.random") : t("create.options.real")
                    },
                    {
                      label: t("create.batch.webgl"),
                      value: formData.webgl?.mode === "real" ? t("create.options.real") : `${formData.webgl?.value?.glVendor || ""} - ${formData.webgl?.value?.glRender || ""}`
                    },
                    {
                      label: t("create.batch.cpu"),
                      value: formData.cpu?.mode === "real" ? t("create.options.real") : `${formData.cpu?.value || ""}${t("create.batch.core")}`
                    },
                    {
                      label: t("create.batch.ram"),
                      value: formData.ram?.mode === "real" ? t("create.options.real") : `${formData.ram?.value || ""}GB`
                    },
                    {
                      label: t("create.batch.deviceName"),
                      value: formData.deviceName?.mode === "real" ? t("create.options.real") : formData.deviceName?.value || t("create.quick.notSet")
                    },
                    {
                      label: t("create.batch.macAddress"),
                      value: formData.macAddress?.mode === "real" ? t("create.options.real") : formData.macAddress?.value || t("create.quick.notSet")
                    },
                    {
                      label: t("create.batch.portScanProtection"),
                      value: formData.portScanProtection?.mode === "enable" ? t("create.batch.enabled") : t("create.batch.disabledText")
                    },
                    {
                      label: t("create.batch.bluetooth"),
                      value: formData.bluetooth?.mode === "real" ? t("create.options.real") : t("create.options.privacy")
                    },
                    {
                      label: t("create.batch.battery"),
                      value: formData.battery?.mode === "real" ? t("create.options.real") : t("create.options.privacy")
                    },
                    {
                      label: t("create.batch.hardwareAcceleration"),
                      value: formData.hardwareAcceleration?.mode === "enable" ? t("create.batch.enabled") : t("create.batch.disabledText")
                    },
                    {
                      label: t("create.batch.tlsFingerprint"),
                      value: formData.disableTLS?.mode === "enable" ? t("create.batch.enabled") : t("create.batch.disabledText")
                    },
                    {
                      label: t("create.batch.sandbox"),
                      value: formData.disableSandbox?.mode === "enable" ? t("create.batch.enabled") : t("create.batch.disabledText")
                    }
                  ].map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        width: "100%",
                        maxWidth: "37.5rem",
                        justifyContent: "space-between",
                        padding: "0.5rem 1rem",
                        background: "var(--Basic_light-1)",
                        borderRadius: "0.375rem"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500, flexShrink: 0 }, children: item.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: String(item.value), placement: "topRight", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              marginLeft: "2.5rem",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              minWidth: 0
                            },
                            children: item.value
                          }
                        ) })
                      ]
                    },
                    index
                  ))
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: t("create.batch.selectCookiePlatform"),
        open: platformSelectModalVisible,
        onOk: handlePlatformConfirm,
        onCancel: () => {
          setPlatformSelectModalVisible(false);
          setPendingHeaderString("");
          setSelectedPlatform("openai");
          setCustomDomain("");
        },
        okText: t("create.batch.ok"),
        cancelText: t("create.batch.cancel"),
        width: 500,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "1rem 0" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginBottom: 16, color: "var(--app-text-muted)" }, children: t("create.batch.headerStringDetected") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Select,
            {
              value: selectedPlatform,
              onChange: (value2) => setSelectedPlatform(value2),
              style: { width: "100%" },
              size: "large",
              placeholder: t("create.batch.platformPlaceholder"),
              showSearch: true,
              optionFilterProp: "label",
              options: [
                { value: "openai", label: "OpenAI (.openai.com)" },
                { value: "chatgpt", label: "ChatGPT (.chatgpt.com)" },
                { value: "claude", label: "Claude (.claude.ai)" },
                { value: "google", label: "Google (.google.com)" },
                { value: "bing", label: "Bing (.bing.com)" },
                { value: "github", label: "GitHub (.github.com)" },
                { value: "twitter", label: "Twitter (.twitter.com)" },
                { value: "x", label: "X (.x.com)" },
                { value: "facebook", label: "Facebook (.facebook.com)" },
                { value: "instagram", label: "Instagram (.instagram.com)" },
                { value: "linkedin", label: "LinkedIn (.linkedin.com)" },
                { value: "reddit", label: "Reddit (.reddit.com)" },
                { value: "youtube", label: "YouTube (.youtube.com)" },
                { value: "tiktok", label: "TikTok (.tiktok.com)" },
                { value: "amazon", label: "Amazon (.amazon.com)" },
                { value: "netflix", label: "Netflix (.netflix.com)" },
                { value: "baidu", label: "百度 (.baidu.com)" },
                { value: "bilibili", label: "哔哩哔哩 (.bilibili.com)" },
                { value: "douyin", label: "抖音 (.douyin.com)" },
                { value: "juejin", label: "掘金 (.juejin.cn)" },
                { value: "kuaishou", label: "快手 (.kuaishou.com)" },
                { value: "meituan", label: "美团 (.meituan.com)" },
                { value: "other", label: "其他/自定义domain" }
              ]
            }
          ),
          selectedPlatform === "other" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 16 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: customDomain,
                onChange: (e) => setCustomDomain(e.target.value),
                placeholder: t("create.batch.customDomainPlaceholder"),
                size: "large",
                style: { width: "100%" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginTop: 8, fontSize: 12, color: "var(--app-text-muted)" }, children: t("create.batch.customDomainTip") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginTop: 16, fontSize: 12, color: "var(--app-text-muted)" }, children: t("create.batch.platformTip") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        title: t("modal.updateForm.mergeCookieTitle"),
        open: mergeCookieModalVisible,
        onOk: handleMergeCookie,
        onCancel: () => {
          setMergeCookieModalVisible(false);
          setNewCookieValue("");
        },
        okText: t("modal.updateForm.merge"),
        cancelText: t("create.batch.cancel"),
        width: 600,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginBottom: 8, color: "var(--app-text-muted)" }, children: t("modal.updateForm.mergeCookieDesc") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextArea,
            {
              value: newCookieValue,
              onChange: (e) => setNewCookieValue(e.target.value),
              onPaste: handleMergeCookiePaste,
              placeholder: t("modal.updateForm.mergeCookiePlaceholder"),
              rows: 8,
              style: { width: "100%" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { marginTop: 8, fontSize: 12, color: "var(--app-text-muted)" }, children: t("modal.updateForm.mergeCookieTips") })
        ] })
      }
    )
  ] });
};
export {
  EditBrowser as default
};
