import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { c as checkGuideCompleted, T as TaskGuideModal } from "./TaskGuideModal-IIv1FYY3.js";
import { u as useLocalSettingsStore } from "./useLocalSettingsStore-BQFBuq7E.js";
import { I as InfoIcon } from "./info-circle-B7PKyfDP.js";
import { b as useTranslation, d as useNavigate } from "./index-DIDChr1b.js";
import { S as Spin } from "./index-BvCFar_K.js";
import "./useAntdMessage-BZr4QI7b.js";
import "./index-B915llSv.js";
import "./progress-D1Q7e0aZ.js";
import "./CheckOutlined-D3cZG7v0.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
const GuideIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%2019.5C4%2018.837%204.26339%2018.2011%204.73223%2017.7322C5.20107%2017.2634%205.83696%2017%206.5%2017H20'%20stroke='%232E3A59'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M6.5%203H20V21H6.5C5.83696%2021%205.20107%2020.7366%204.73223%2020.2678C4.26339%2019.7989%204%2019.163%204%2018.5V5.5C4%204.83696%204.26339%204.20107%204.73223%203.73223C5.20107%203.26339%205.83696%203%206.5%203Z'%20stroke='%232E3A59'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M8%207H16'%20stroke='%232E3A59'%20stroke-width='2'%20stroke-linecap='round'/%3e%3cpath%20d='M8%2011H16'%20stroke='%232E3A59'%20stroke-width='2'%20stroke-linecap='round'/%3e%3cpath%20d='M8%2015H12'%20stroke='%232E3A59'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/svg%3e";
const GuidePage = () => {
  const { t } = useTranslation(["common"]);
  const navigate = useNavigate();
  const [open, setOpen] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(true);
  const { setGuideShownOnce } = useLocalSettingsStore();
  reactExports.useEffect(() => {
    checkIfShouldShowGuide();
  }, []);
  const checkIfShouldShowGuide = async () => {
    try {
      setLoading(true);
      const result = await checkGuideCompleted();
      setOpen(!result.completed);
    } catch (error) {
      console.error("检查引导状态失败:", error);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };
  const handleClose = () => {
    setOpen(false);
    setGuideShownOnce(true);
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spin, { size: "large" })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "2rem" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TaskGuideModal, { open, onClose: handleClose }),
    !open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          maxWidth: "800px",
          margin: "0 auto",
          paddingTop: "4rem"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                background: "var(--Basic_light-1, #F7F9FC)",
                borderRadius: "0.75rem",
                padding: "3rem 2rem",
                textAlign: "center",
                border: "1px solid var(--Basic_light-2, #EDF1F7)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: GuideIcon,
                    alt: "guide",
                    style: {
                      width: "4rem",
                      height: "4rem",
                      marginBottom: "1.5rem",
                      opacity: 0.8
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    style: {
                      fontSize: "1.5rem",
                      fontWeight: 600,
                      color: "var(--Basic_light-7, #222B45)",
                      marginBottom: "0.75rem",
                      fontFamily: "PingFang SC"
                    },
                    children: t("common:guidePage.title", { defaultValue: "新手引导" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      color: "var(--Basic_light-6, #2E3A59)",
                      fontSize: "0.9375rem",
                      lineHeight: "1.6",
                      marginBottom: "2rem",
                      fontFamily: "PingFang SC"
                    },
                    children: t("common:guidePage.completed", { defaultValue: "您已完成新手引导" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    onClick: () => setOpen(true),
                    style: {
                      padding: "0.75rem 2.5rem",
                      fontSize: "1rem",
                      borderRadius: "0.5rem",
                      border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
                      background: "var(--Global-Colors-Navy-400, #5050FA)",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: 500,
                      fontFamily: "PingFang SC",
                      transition: "all 0.2s",
                      boxShadow: "none"
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.opacity = "0.9";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.opacity = "1";
                    },
                    children: t("common:guidePage.rewatch", { defaultValue: "重新查看引导" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                marginTop: "1.5rem",
                background: "#fff",
                borderRadius: "0.75rem",
                padding: "1.5rem",
                border: "1px solid var(--Basic_light-2, #EDF1F7)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "1rem"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: InfoIcon,
                          alt: "info",
                          style: {
                            width: "1.25rem",
                            height: "1.25rem",
                            marginRight: "0.5rem"
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "var(--Basic_light-7, #222B45)",
                            fontFamily: "PingFang SC"
                          },
                          children: t("common:guidePage.tipTitle", { defaultValue: "温馨提示" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      color: "var(--Basic_light-6, #2E3A59)",
                      fontSize: "0.875rem",
                      lineHeight: "1.8",
                      fontFamily: "PingFang SC"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: "0.5rem" }, children: [
                        t("common:guidePage.tip1", {
                          defaultValue: "• 如需隐藏菜单中的新手引导入口，可前往"
                        }),
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              color: "var(--Global-Colors-Navy-400, #5050FA)",
                              fontWeight: 500,
                              cursor: "pointer",
                              textDecoration: "underline"
                            },
                            onClick: () => navigate("/settings"),
                            children: t("common:guidePage.localSettings", { defaultValue: "本地设置" })
                          }
                        ),
                        " ",
                        t("common:guidePage.tip1End", { defaultValue: '关闭"显示新手引导"选项' })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: "0.5rem" }, children: t("common:guidePage.tip2", {
                        defaultValue: "• 您可以随时通过此页面重新查看新手引导内容"
                      }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("common:guidePage.tip3", {
                        defaultValue: "• 完成新手引导并通过答题可获得免费奖励"
                      }) })
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
};
export {
  GuidePage as default
};
