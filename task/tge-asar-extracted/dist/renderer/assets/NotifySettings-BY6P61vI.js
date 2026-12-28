import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation, a as useInitialState, h as getGlobalSettings, dX as setGlobalSettings } from "./index-DIDChr1b.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { N as NOTIFY_SETTINGS_STYLES } from "./index-1b_N8ZmM.js";
import { S as Spin } from "./index-BvCFar_K.js";
import { S as Switch } from "./index-D40Y-73q.js";
import "./Captch-Cs_KZsGW.js";
import "./useWindowSize-DheuOPzX.js";
import "./Search-A-BFSVa_eq.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-B915llSv.js";
import "./index-D8Y4joI4.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./useForm-CHF_kg3K.js";
import "./index-DlUmoXKA.js";
import "./index-L4f5pIW2.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./index-PVvyzL73.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./index-WcdP_fil.js";
import "./Breadcrumb-CeHzzQqZ.js";
const NotifySettings = () => {
  const { t } = useTranslation(["settings", "common"]);
  const { showError } = useSimpleMessage();
  const [settingsData, setSettingsData] = reactExports.useState({});
  const [loading, setLoading] = reactExports.useState(true);
  const currentUser = useInitialState((state) => state.currentUser);
  const fetchSettings = async () => {
    try {
      setLoading(true);
      const localStore = await window.api.get("globalSettings");
      if (localStore.data !== null) {
        setSettingsData(localStore.data ?? {});
      } else {
        const res = await getGlobalSettings();
        if (res.success) {
          setSettingsData(res.data ?? {});
          window.api.save("globalSettings", res.data);
        }
      }
    } catch (e) {
    } finally {
      setLoading(false);
    }
  };
  reactExports.useEffect(() => {
    fetchSettings();
  }, []);
  const handleToggle = async (key, checked) => {
    try {
      const newData = { ...settingsData, [key]: checked };
      setSettingsData(newData);
      await setGlobalSettings(key, checked);
      await window.api.delete("globalSettings");
      await fetchSettings();
    } catch (err) {
      showError(t("settings:notify.updateFailed"));
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { spinning: loading, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.container, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.innerContainer, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.title, children: t("settings:notify.balanceAlert") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.cardContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.cardRow, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.card, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.cardContent, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.cardTextContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.cardTitle, children: t("settings:notify.messageCenter") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.cardDescription, children: t("settings:notify.messageCenterDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.switchContainerWithMargin, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: settingsData.messageCenter,
            onChange: (e) => {
              handleToggle("messageCenter", e);
            }
          }
        ) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.card, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.cardContent, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: NOTIFY_SETTINGS_STYLES.cardTextContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.cardTitle, children: t("settings:notify.emailPush") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.cardDescription, children: currentUser?.email }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTIFY_SETTINGS_STYLES.cardDescription, children: t("settings:notify.emailPushDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NOTIFY_SETTINGS_STYLES.switchContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: settingsData.messageEmail,
            onChange: (e) => {
              handleToggle("messageEmail", e);
            }
          }
        ) })
      ] }) })
    ] }) })
  ] }) }) });
};
export {
  NotifySettings
};
