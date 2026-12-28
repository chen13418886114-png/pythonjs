import { j as jsxRuntimeExports, R as React, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { C as CloseIcon } from "./syncclose-4Tdfw-NG.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { C as Checkbox } from "./index-NktsPs4f.js";
import { T as Tooltip } from "./index-DFa6Peb6.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
const SyncSettingsSvg = "" + new URL("SyncSettings-P7vrfX8X.svg", import.meta.url).href;
const SyncNoContentSvg = "" + new URL("SyncNoContent-BBqp5cfO.svg", import.meta.url).href;
const SyncSquareSortVerticalSvg = "data:image/svg+xml,%3csvg%20width='20'%20height='21'%20viewBox='0%200%2020%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.95251%201.46875H10.0481C11.9718%201.46874%2013.4793%201.46873%2014.6556%201.62687C15.8595%201.78874%2016.8095%202.12652%2017.5552%202.8722C18.3009%203.61787%2018.6387%204.56789%2018.8005%205.77184C18.9587%206.94808%2018.9587%208.45561%2018.9587%2010.3793V10.4749C18.9587%2012.3986%2018.9587%2013.9061%2018.8005%2015.0823C18.6387%2016.2863%2018.3009%2017.2363%2017.5552%2017.982C16.8095%2018.7276%2015.8595%2019.0654%2014.6556%2019.2273C13.4793%2019.3854%2011.9718%2019.3854%2010.0481%2019.3854H9.95252C8.02885%2019.3854%206.52132%2019.3854%205.34508%2019.2273C4.14113%2019.0654%203.19111%2018.7276%202.44544%2017.982C1.69976%2017.2363%201.36198%2016.2863%201.20011%2015.0823C1.04197%2013.9061%201.04198%2012.3986%201.04199%2010.4749V10.3793C1.04198%208.45561%201.04197%206.94808%201.20011%205.77184C1.36198%204.56789%201.69976%203.61787%202.44544%202.8722C3.19111%202.12652%204.14113%201.78874%205.34508%201.62687C6.52132%201.46873%208.02885%201.46874%209.95251%201.46875ZM5.51164%202.86573C4.4463%203.00896%203.80404%203.28137%203.32932%203.75608C2.85461%204.23079%202.5822%204.87306%202.43897%205.9384C2.29332%207.02171%202.29199%208.44523%202.29199%2010.4271C2.29199%2012.4089%202.29332%2013.8325%202.43897%2014.9158C2.5822%2015.9811%202.85461%2016.6234%203.32932%2017.0981C3.80404%2017.5728%204.4463%2017.8452%205.51164%2017.9884C6.59495%2018.1341%208.01847%2018.1354%2010.0003%2018.1354C11.9822%2018.1354%2013.4057%2018.1341%2014.489%2017.9884C15.5543%2017.8452%2016.1966%2017.5728%2016.6713%2017.0981C17.146%2016.6234%2017.4185%2015.9811%2017.5617%2014.9158C17.7073%2013.8325%2017.7087%2012.4089%2017.7087%2010.4271C17.7087%208.44523%2017.7073%207.02171%2017.5617%205.9384C17.4185%204.87306%2017.146%204.23079%2016.6713%203.75608C16.1966%203.28137%2015.5543%203.00896%2014.489%202.86573C13.4057%202.72008%2011.9822%202.71875%2010.0003%202.71875C8.01847%202.71875%206.59495%202.72008%205.51164%202.86573ZM12.0837%206.46875C12.2597%206.46875%2012.4277%206.54303%2012.5461%206.67333L14.6295%208.965C14.8616%209.22041%2014.8428%209.61569%2014.5874%209.84788C14.332%2010.0801%2013.9367%2010.0612%2013.7045%209.80584L12.7087%208.71038L12.7087%2013.7604C12.7087%2014.1056%2012.4288%2014.3854%2012.0837%2014.3854C11.7385%2014.3854%2011.4587%2014.1056%2011.4587%2013.7604L11.4587%208.71038L10.4628%209.80584C10.2306%2010.0612%209.83532%2010.0801%209.57991%209.84788C9.32449%209.61569%209.30567%209.22041%209.53786%208.965L11.6212%206.67333C11.7396%206.54303%2011.9076%206.46875%2012.0837%206.46875ZM7.91699%206.46875C8.26217%206.46875%208.54199%206.74857%208.54199%207.09375L8.54199%2012.1438L9.53786%2011.0483C9.77005%2010.7929%2010.1653%2010.7741%2010.4207%2011.0063C10.6762%2011.2385%2010.695%2011.6338%2010.4628%2011.8892L8.37946%2014.1808C8.261%2014.3111%208.09308%2014.3854%207.91699%2014.3854C7.7409%2014.3854%207.57298%2014.3111%207.45453%2014.1808L5.3712%2011.8892C5.139%2011.6338%205.15783%2011.2385%205.41324%2011.0063C5.66865%2010.7741%206.06393%2010.7929%206.29612%2011.0483L7.29199%2012.1438L7.29199%207.09375C7.29199%206.74857%207.57181%206.46875%207.91699%206.46875Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const ScreencastSvg = "data:image/svg+xml,%3csvg%20width='20'%20height='21'%20viewBox='0%200%2020%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.37732%203.13477C5.02829%203.13474%204.80632%203.13473%204.61234%203.15383C2.73302%203.33893%201.24615%204.82579%201.06106%206.70512C1.04195%206.89909%201.04197%207.12106%201.04199%207.47009L1.042%207.50977C1.042%207.85495%201.32182%208.13477%201.667%208.13477C2.01217%208.13477%202.292%207.85495%202.292%207.50977C2.292%207.10795%202.29275%206.95235%202.30504%206.82764C2.43168%205.54179%203.44901%204.52446%204.73487%204.39781C4.85958%204.38553%205.01518%204.38477%205.417%204.38477H11.667C13.256%204.38477%2014.3849%204.3861%2015.2413%204.50124C16.0797%204.61396%2016.5627%204.82535%2016.9154%205.17802C17.2681%205.5307%2017.4795%206.01374%2017.5922%206.85214C17.7073%207.70853%2017.7087%208.83742%2017.7087%2010.4264C17.7087%2012.0155%2017.7073%2013.1443%2017.5922%2014.0007C17.4795%2014.8391%2017.2681%2015.3222%2016.9154%2015.6749C16.5627%2016.0275%2016.0797%2016.2389%2015.2413%2016.3516C14.3849%2016.4668%2013.256%2016.4681%2011.667%2016.4681C11.3218%2016.4681%2011.042%2016.7479%2011.042%2017.0931C11.042%2017.4383%2011.3218%2017.7181%2011.667%2017.7181H11.714C13.2455%2017.7181%2014.4585%2017.7181%2015.4078%2017.5905C16.3849%2017.4591%2017.1757%2017.1824%2017.7993%2016.5587C18.4229%2015.9351%2018.6997%2015.1443%2018.831%2014.1673C18.9587%2013.218%2018.9587%2012.0049%2018.9587%2010.4735V10.3794C18.9587%208.84798%2018.9587%207.63492%2018.831%206.68558C18.6997%205.70857%2018.4229%204.91777%2017.7993%204.29414C17.1757%203.6705%2016.3849%203.39374%2015.4078%203.26238C14.4585%203.13475%2013.2455%203.13476%2011.714%203.13477L5.37732%203.13477Z'%20fill='%238F9BB3'/%3e%3cpath%20d='M1.667%208.9681C1.32182%208.9681%201.042%209.24793%201.042%209.5931C1.042%209.93828%201.32182%2010.2181%201.667%2010.2181C5.46395%2010.2181%208.542%2013.2961%208.542%2017.0931C8.542%2017.4383%208.82182%2017.7181%209.167%2017.7181C9.51217%2017.7181%209.792%2017.4383%209.792%2017.0931C9.792%2012.6058%206.15431%208.9681%201.667%208.9681Z'%20fill='%238F9BB3'/%3e%3cpath%20d='M1.042%2012.0931C1.042%2011.7479%201.32182%2011.4681%201.667%2011.4681C4.7736%2011.4681%207.292%2013.9865%207.292%2017.0931C7.292%2017.4383%207.01217%2017.7181%206.667%2017.7181C6.32182%2017.7181%206.042%2017.4383%206.042%2017.0931C6.042%2014.6769%204.08324%2012.7181%201.667%2012.7181C1.32182%2012.7181%201.042%2012.4383%201.042%2012.0931Z'%20fill='%238F9BB3'/%3e%3cpath%20d='M1.667%2013.9681C1.32182%2013.9681%201.042%2014.2479%201.042%2014.5931C1.042%2014.9383%201.32182%2015.2181%201.667%2015.2181C2.70253%2015.2181%203.542%2016.0576%203.542%2017.0931C3.542%2017.4383%203.82182%2017.7181%204.167%2017.7181C4.51217%2017.7181%204.792%2017.4383%204.792%2017.0931C4.792%2015.3672%203.39289%2013.9681%201.667%2013.9681Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("React caught error:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "1.25rem", color: "red" }, children: [
        "Error: ",
        String(this.state.error)
      ] });
    }
    return this.props.children;
  }
}
const SyncPage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const [envList, setEnvList] = reactExports.useState([]);
  const { showWarning } = useSimpleMessage();
  const SYNC_POLL_INTERVAL = 3e3;
  const resumePollingRef = reactExports.useRef(false);
  const ensureOneMaster = (envList2) => {
    const masters = (envList2 || []).filter((env) => env?.isMaster);
    const checkedEnvs = (envList2 || []).filter((env) => env?.checked);
    const checkedMasters = masters?.filter((env) => env?.checked);
    if (checkedMasters?.length === 0 && checkedEnvs?.length > 0) {
      let foundFirst = false;
      return envList2.map((env) => ({
        ...env,
        isMaster: env?.checked && !foundFirst ? (foundFirst = true, true) : false
      }));
    } else if (checkedMasters.length > 1) {
      let foundFirst = false;
      return envList2.map((env) => ({
        ...env,
        isMaster: env?.checked && env?.isMaster && !foundFirst ? (foundFirst = true, true) : false
      }));
    } else if (masters?.length > 1) {
      let foundFirst = false;
      return envList2?.map((env) => ({
        ...env,
        isMaster: env?.isMaster && !foundFirst ? (foundFirst = true, true) : false
      }));
    }
    return envList2;
  };
  const fetchEnvList = reactExports.useCallback(async () => {
    const openedEnvRes = await window.api.allWindow();
    if (openedEnvRes.length >= 1) {
      setEnvList((prevList) => {
        const updatedList = openedEnvRes.map((win, index) => {
          const id = typeof win.id === "number" ? win.id : index;
          const userIndex = typeof win.userIndex === "number" ? win.userIndex : void 0;
          const port = typeof win.port === "number" ? win.port : void 0;
          const existing = prevList.find((item) => item.id === id);
          return {
            ...win,
            id,
            name: userIndex?.toString() || `P-${index + 1}`,
            checked: existing ? existing.checked : true,
            isMaster: existing ? existing.isMaster : index === 0,
            wsPort: port
          };
        });
        return ensureOneMaster(updatedList);
      });
    } else {
      setEnvList([]);
    }
  }, []);
  reactExports.useEffect(() => {
    let disposed = false;
    let timer = null;
    let isFetching = false;
    const clearScheduledTimer = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };
    const scheduleNext = (delay = SYNC_POLL_INTERVAL) => {
      if (disposed) {
        return;
      }
      clearScheduledTimer();
      timer = setTimeout(async () => {
        if (!document.hidden && !isFetching) {
          isFetching = true;
          try {
            await fetchEnvList();
          } finally {
            isFetching = false;
          }
        }
        scheduleNext();
      }, delay);
    };
    const handleVisibilityResume = () => {
      if (document.hidden || disposed || isFetching) {
        return;
      }
      if (resumePollingRef.current) {
        return;
      }
      resumePollingRef.current = true;
      isFetching = true;
      clearScheduledTimer();
      fetchEnvList().finally(() => {
        isFetching = false;
        resumePollingRef.current = false;
        if (!disposed) {
          scheduleNext();
        }
      });
    };
    isFetching = true;
    fetchEnvList().finally(() => {
      isFetching = false;
      scheduleNext();
    });
    document.addEventListener("visibilitychange", handleVisibilityResume);
    window.addEventListener("focus", handleVisibilityResume);
    return () => {
      disposed = true;
      resumePollingRef.current = false;
      isFetching = false;
      clearScheduledTimer();
      document.removeEventListener("visibilitychange", handleVisibilityResume);
      window.removeEventListener("focus", handleVisibilityResume);
    };
  }, [fetchEnvList]);
  const toggleCheckbox = (id) => {
    setEnvList((prev) => {
      const updated = prev?.map(
        (env) => env?.id === id ? { ...env, checked: !env?.checked } : env
      );
      return ensureOneMaster(updated);
    });
  };
  const toSetMaster = (id) => {
    setEnvList((prev) => {
      const targetEnv = prev?.find((env) => env?.id === id);
      if (targetEnv && !targetEnv?.checked) {
        const updatedWithCheck = prev?.map((env) => ({
          ...env,
          checked: env?.id === id ? true : env?.checked,
          isMaster: env?.id === id
          // 设置为主控
        }));
        return updatedWithCheck;
      }
      return prev.map((env) => ({
        ...env,
        isMaster: env?.id === id
        // 只有一个为 true
      }));
    });
  };
  reactExports.useEffect(() => {
    const checkedEnvs = envList?.filter((env) => env?.checked);
    const checkedMasters = envList?.filter((env) => env?.checked && env?.isMaster);
    if (checkedEnvs?.length > 1 && checkedMasters?.length === 0) {
      const firstChecked = checkedEnvs[0];
      if (firstChecked) {
        toSetMaster(firstChecked?.id);
      }
    }
  }, [envList]);
  const selectedCount = envList?.filter((env) => env?.checked)?.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md bg-white rounded-2xl shadow-[0px_4px_12px_0px_rgba(0,0,0,0.06)] shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25)] outline outline-1 outline-offset-[-1px] outline-slate-200 inline-flex flex-col justify-start items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch flex flex-col justify-start items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch px-5 py-4 bg-white border-b border-black/10 inline-flex justify-start items-center gap-4 draggable", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-badge": "off",
            "data-dropdown": "off",
            "data-icon": "off",
            "data-subtitle": "off",
            "data-tabs": "off",
            className: "flex-1 flex justify-start items-center gap-1 overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-gray-900 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:list.title") })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-style": "Linear",
            className: "w-6 h-6 relative overflow-hidden nodrag cursor-pointer",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: SyncSettingsSvg,
                onClick: () => {
                  window.api.openSyncSetting();
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 relative overflow-hidden nodrag cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: CloseIcon,
            onClick: () => {
              window.api.closeSync();
            }
          }
        ) })
      ] }),
      envList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch h-80 px-5 py-2.5 flex flex-col justify-center items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncNoContentSvg }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-center text-slate-400 text-sm font-normal font-['PingFang_SC'] leading-snug", children: t("sync:list.startAtLeastTwo") })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch h-80 p-2.5 inline-flex flex-col justify-start items-start gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "self-stretch px-2.5 pt-5 pb-2.5 bg-gray-50 rounded-2xl flex flex-col justify-start items-start gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "self-stretch px-2.5 pb-2.5 border-b border-black/10 inline-flex justify-start items-center gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-start items-center gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              checked: selectedCount === envList.length,
              onChange: () => {
                const allChecked = selectedCount === envList.length;
                setEnvList((prev) => {
                  const updated = prev.map((env) => ({ ...env, checked: !allChecked }));
                  return ensureOneMaster(updated);
                });
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-400 text-base font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:list.selectedItems", { count: selectedCount }) }),
            selectedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-blue-600 text-sm font-normal", children: "•" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "justify-start text-blue-600 text-sm font-normal font-['PingFang_SC'] leading-normal", children: [
                t("sync:list.masterColon"),
                " ",
                envList.find((env) => env.isMaster && env.checked)?.name || t("sync:list.notSet")
              ] })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "wrapper",
            style: {
              maxHeight: "15.625rem",
              // 250px
              overflowY: "auto",
              width: "100%",
              boxSizing: "border-box"
            },
            children: envList.map((env) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `self-stretch w-full px-2.5 py-2 rounded-md border-b inline-flex justify-start items-center gap-6 ${env.isMaster ? "bg-blue-50 border-blue-200" : "bg-white"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex justify-start items-center gap-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Checkbox,
                      {
                        checked: env.checked,
                        onChange: () => toggleCheckbox(env.id),
                        disabled: env.isMaster && env.checked && envList.filter((e) => e.checked).length === 1
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `justify-start text-base font-semibold font-['PingFang_SC'] leading-normal ${env.isMaster ? "text-blue-700" : "text-slate-800"}`,
                          children: env.name
                        }
                      ),
                      env.isMaster && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-2 py-px bg-blue-100 rounded border border-blue-500 inline-flex justify-start items-center gap-[3px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-blue-600 text-xs font-semibold font-['PingFang_SC'] leading-normal", children: t("sync:list.master") }) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-start items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "data-style": "Outline",
                        className: "w-5 h-5 relative overflow-hidden cursor-pointer",
                        onClick: async () => {
                          await window.api.setWindowFront(String(env.id));
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { title: t("sync:list.switchWindow"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncSquareSortVerticalSvg, alt: "" }) })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "data-style": "Outline",
                        className: `w-5 h-5 relative overflow-hidden ${env.isMaster ? "cursor-default opacity-50" : "cursor-pointer"}`,
                        onClick: () => {
                          if (!env.isMaster) {
                            toSetMaster(env.id);
                          }
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Tooltip,
                          {
                            title: env.isMaster ? t("sync:list.currentMaster") : t("sync:list.setAsMaster"),
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: ScreencastSvg, alt: "" })
                          }
                        )
                      }
                    )
                  ] })
                ]
              },
              env.id
            ))
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full px-5 py-2.5 border-t border-black/10 flex justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "px-4 py-1.5 bg-white rounded-md inline-flex justify-center items-center gap-1.5",
          style: {
            boxShadow: "0 0.375rem 0.75rem rgba(0,0,0,0.1)"
          },
          onClick: async () => {
            await window.api.closeSync();
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-gray-900 text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:list.cancel") })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "px-4 py-1.5 bg-Global-Colors-Navy-400 rounded-md outline outline-1 outline-offset-[-1px] outline-Global-Colors-Navy-400 inline-flex justify-center items-center gap-1.5 overflow-hidden",
          onClick: async () => {
            const checkedEnvs = envList.filter((env) => env.checked);
            const checkedCount = checkedEnvs.length;
            const masterCount = checkedEnvs.filter((env) => env.isMaster).length;
            if (checkedCount < 2) {
              showWarning(t("sync:list.selectAtLeastTwo"));
              return;
            }
            if (masterCount === 0) {
              showWarning(t("sync:list.selectAtLeastOneMaster"));
              return;
            }
            if (masterCount > 1) {
              showWarning(t("sync:list.onlyOneMaster"));
              return;
            }
            const startResult = await window.api.startSync(
              envList
            );
            if (!startResult?.success) {
              showWarning(startResult?.message || t("common:operationFailed"));
              return;
            }
            await window.api.openSyncPanel();
            setTimeout(() => {
              window.api.windowArrange();
            }, 1e3);
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center justify-start text-white text-base font-normal font-['PingFang_SC'] leading-normal", children: t("sync:list.confirm") })
        }
      )
    ] })
  ] });
};
function WrappedSyncPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorBoundary, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SyncPage, {}) });
}
export {
  WrappedSyncPage as default
};
