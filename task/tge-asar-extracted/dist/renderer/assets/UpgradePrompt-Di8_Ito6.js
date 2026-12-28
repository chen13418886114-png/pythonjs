import { j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { e as exclamationCircle } from "./exclamation-circle-LQB1o5pt.js";
import { d as useNavigate, b as useTranslation, M as Modal, ch as RefIcon } from "./index-DIDChr1b.js";
const checkCirclePolarGreenIcon = "data:image/svg+xml,%3csvg%20width='25'%20height='25'%20viewBox='0%200%2025%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M22.7559%2012.4961C22.7559%2018.0189%2018.2787%2022.4961%2012.7559%2022.4961C7.23301%2022.4961%202.75586%2018.0189%202.75586%2012.4961C2.75586%206.97325%207.23301%202.49609%2012.7559%202.49609C18.2787%202.49609%2022.7559%206.97325%2022.7559%2012.4961ZM16.7862%209.46576C17.0791%209.75866%2017.0791%2010.2335%2016.7862%2010.5264L11.7862%2015.5264C11.4933%2015.8193%2011.0184%2015.8193%2010.7255%2015.5264L8.72553%2013.5264C8.43264%2013.2335%208.43264%2012.7587%208.72553%2012.4658C9.01842%2012.1729%209.4933%2012.1729%209.78619%2012.4658L11.2559%2013.9354L13.4907%2011.7006L15.7255%209.46576C16.0184%209.17287%2016.4933%209.17287%2016.7862%209.46576Z'%20fill='%2352C41A'/%3e%3c/svg%3e";
const container = "_container_fs4e7_1";
const left = "_left_fs4e7_8";
const title = "_title_fs4e7_16";
const accent = "_accent_fs4e7_25";
const notice = "_notice_fs4e7_30";
const noticeText = "_noticeText_fs4e7_41";
const desc = "_desc_fs4e7_47";
const features = "_features_fs4e7_54";
const featureItem = "_featureItem_fs4e7_63";
const featureText = "_featureText_fs4e7_69";
const cta = "_cta_fs4e7_76";
const upgradeBtn = "_upgradeBtn_fs4e7_81";
const right = "_right_fs4e7_106";
const rightHeader = "_rightHeader_fs4e7_114";
const rightSubtitle = "_rightSubtitle_fs4e7_126";
const rightGrid = "_rightGrid_fs4e7_135";
const highlightCard = "_highlightCard_fs4e7_142";
const highlightTitle = "_highlightTitle_fs4e7_155";
const highlightDesc = "_highlightDesc_fs4e7_163";
const showcaseStyles = {
  container,
  left,
  title,
  accent,
  notice,
  noticeText,
  desc,
  features,
  featureItem,
  featureText,
  cta,
  upgradeBtn,
  right,
  rightHeader,
  rightSubtitle,
  rightGrid,
  highlightCard,
  highlightTitle,
  highlightDesc
};
const buildDefaultBenefits = (t) => [
  t("upgrade-plan:features.exportEnv", { defaultValue: "导出窗口" }),
  t("upgrade-plan:features.exportCookie", { defaultValue: "导出 Cookie" }),
  t("upgrade-plan:features.backupCookie", { defaultValue: "备份 Cookie" }),
  t("upgrade-plan:features.exportProxy", { defaultValue: "批量导出代理" }),
  t("upgrade-plan:features.shareEnv", { defaultValue: "分享窗口" }),
  t("upgrade-plan:features.transferEnv", { defaultValue: "转移窗口" }),
  t("upgrade-plan:features.deleteToRecycle", { defaultValue: "删除窗口至回收站" }),
  t("upgrade-plan:features.receiveShare", { defaultValue: "接收分享/转移" }),
  // t('upgrade-plan:features.dailyCreateLimit', { defaultValue: '提升每日创建窗口数量' }),
  // t('upgrade-plan:features.dailyOpenLimit', { defaultValue: '提升每日打开窗口数量' }),
  t("upgrade-plan:features.restoreEnv", { defaultValue: "恢复窗口" })
];
const buildShowcaseTexts = (t) => {
  const highlightItems = [
    {
      title: t("upgrade-plan:showcase.highlightCards.limits.title", {
        defaultValue: "额度全面提升"
      }),
      description: t("upgrade-plan:showcase.highlightCards.limits.description", {
        defaultValue: "每日创建 / 打开次数提升，批量导入导出无限制"
      })
    },
    {
      title: t("upgrade-plan:showcase.highlightCards.team.title", {
        defaultValue: "团队协作提速"
      }),
      description: t("upgrade-plan:showcase.highlightCards.team.description", {
        defaultValue: "分享、转移、回收站等高级权限一键解锁"
      })
    },
    {
      title: t("upgrade-plan:showcase.highlightCards.support.title", {
        defaultValue: "专属服务支持"
      }),
      description: t("upgrade-plan:showcase.highlightCards.support.description", {
        defaultValue: "优先技术支持与安全保障，业务更放心"
      })
    }
  ].filter((card) => card.title && card.description);
  return {
    titlePrefix: t("upgrade-plan:showcase.titlePrefix", { defaultValue: "升级" }),
    titleHighlight: t("upgrade-plan:showcase.titleAccent", { defaultValue: "套餐" }),
    description: t("upgrade-plan:showcase.description", {
      defaultValue: "升级套餐以解锁更多，付费计划还包含以下高级功能："
    }),
    upgradeButtonLabel: t("upgrade-plan:showcase.upgradeButton", { defaultValue: "升级套餐" }),
    highlightTitle: t("upgrade-plan:showcase.highlightTitle", { defaultValue: "升级亮点" }),
    highlightSubtitle: t("upgrade-plan:showcase.highlightSubtitle", {
      defaultValue: "企业级功能助你高效协作"
    }),
    highlightItems
  };
};
const openUpgradeShowcase = ({
  reason,
  benefits,
  onUpgrade,
  titlePrefix,
  titleHighlight,
  description,
  upgradeButtonLabel,
  highlightTitle: highlightTitle2,
  highlightSubtitle,
  highlightItems
}) => {
  const items = benefits && benefits.length > 0 ? benefits : [];
  const showcaseHighlights = highlightItems && highlightItems.length > 0 ? highlightItems : [];
  const showRightColumn = showcaseHighlights.length > 0 || Boolean(highlightTitle2) || Boolean(highlightSubtitle);
  const modal = Modal.confirm({
    icon: null,
    title: null,
    className: "upgrade-showcase-modal",
    width: 960,
    centered: true,
    okButtonProps: { style: { display: "none" } },
    cancelButtonProps: { style: { display: "none" } },
    closable: true,
    closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(RefIcon, { style: { fontSize: 18, color: "var(--Basic_light-6, #2E3A59)" } }),
    content: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: showcaseStyles.container, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: showcaseStyles.left, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: showcaseStyles.title, children: [
          titlePrefix,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: showcaseStyles.accent, children: titleHighlight })
        ] }),
        reason ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: showcaseStyles.notice, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: exclamationCircle, alt: "", width: 18, height: 18 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.noticeText, children: reason })
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.desc, children: description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: showcaseStyles.features, children: items.map((text, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: showcaseStyles.featureItem, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: checkCirclePolarGreenIcon, alt: "", width: 16, height: 16 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: showcaseStyles.featureText, children: text })
        ] }, idx)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.cta, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: showcaseStyles.upgradeBtn,
            onClick: () => {
              try {
                onUpgrade();
              } finally {
                modal.destroy();
              }
            },
            children: upgradeButtonLabel
          }
        ) })
      ] }),
      showRightColumn ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: showcaseStyles.right, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.rightHeader, children: highlightTitle2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.rightSubtitle, children: highlightSubtitle }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.rightGrid, children: showcaseHighlights.map((card, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: showcaseStyles.highlightCard, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.highlightTitle, children: card.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: showcaseStyles.highlightDesc, children: card.description })
        ] }, idx)) })
      ] }) : null
    ] })
  });
};
const useUpgradePrompt = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(["common", "upgrade-plan"]);
  const showcaseTexts = buildShowcaseTexts(t);
  const showPrompt = (feature, customContent) => {
    const reason = customContent || /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("upgrade-plan:modal.freePlanNotSupport", {
        feature,
        defaultValue: `免费套餐不支持${feature}功能`
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: t("upgrade-plan:modal.upgradeToUnlock", { defaultValue: "升级套餐后可享受完整功能" }) })
    ] });
    openUpgradeShowcase({
      reason,
      benefits: buildDefaultBenefits(t),
      onUpgrade: () => navigate("/upgrade-plan"),
      ...showcaseTexts
    });
  };
  return { showPrompt };
};
const useDailyLimitPrompt = () => {
  const navigate = useNavigate();
  const { t } = useTranslation(["envs", "common", "upgrade-plan"]);
  const showcaseTexts = buildShowcaseTexts(t);
  const showDailyLimitPrompt = (type, used, limit) => {
    const isCreate = type === "create";
    const message1Key = isCreate ? t("list.modals.dailyCreateLimitMessage1", {
      used,
      limit,
      defaultValue: `今日已创建 ${used}/${limit} 个窗口，已达上限`
    }) : t("list.modals.dailyLimitMessage1", {
      used,
      limit,
      defaultValue: `今日已打开 ${used}/${limit} 个窗口，已达上限`
    });
    const message2Key = isCreate ? t("list.modals.dailyCreateLimitMessage2", {
      defaultValue: "升级套餐可获得更高的每日创建限制"
    }) : t("list.modals.dailyLimitMessage2", {
      defaultValue: "升级套餐可获得更高的每日打开限制"
    });
    const reason = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: message1Key }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: message2Key })
    ] });
    openUpgradeShowcase({
      reason,
      benefits: buildDefaultBenefits(t),
      onUpgrade: () => navigate("/upgrade-plan"),
      ...showcaseTexts
    });
  };
  const showDailyLimitExceedPrompt = (type, remaining, requested) => {
    const isCreate = type === "create";
    const message1Key = isCreate ? t("list.modals.dailyCreateLimitExceedMessage1", {
      remaining,
      requested,
      defaultValue: `今日剩余可创建次数仅 ${remaining} 次，当前选择了 ${requested} 个环境。`
    }) : t("list.modals.dailyLimitExceedMessage1", {
      remaining,
      requested,
      defaultValue: `今日剩余可打开次数仅 ${remaining} 次，当前选择了 ${requested} 个环境。`
    });
    const message2Key = isCreate ? t("list.modals.dailyCreateLimitExceedMessage2", {
      defaultValue: "请减少选择数量，或升级套餐获得更多每日创建次数。"
    }) : t("list.modals.dailyLimitExceedMessage2", {
      defaultValue: "请减少选择数量，或升级套餐获得更多每日打开次数。"
    });
    const reason = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: message1Key }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: message2Key })
    ] });
    openUpgradeShowcase({
      reason,
      benefits: buildDefaultBenefits(t),
      onUpgrade: () => navigate("/upgrade-plan"),
      ...showcaseTexts
    });
  };
  const showEnvLimitPrompt = (used, limit) => {
    console.log("showEnvLimitPrompt", used, limit);
    const message2 = t("common:messages.upgradeForMoreEnvs", {
      defaultValue: "升级套餐后可获得更多环境配额，或删除不需要的环境后继续创建。"
    });
    const reason = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: message2 }) });
    openUpgradeShowcase({
      reason,
      benefits: buildDefaultBenefits(t),
      onUpgrade: () => navigate("/upgrade-plan"),
      ...showcaseTexts
    });
  };
  const showEnvLimitExceedPrompt = (remaining, requested) => {
    const message1 = t("common:messages.envLimitExceedMessage1", {
      remaining,
      requested,
      defaultValue: `剩余可创建环境数量仅 ${remaining} 个，当前选择了 ${requested} 个环境。`
    });
    const message2 = t("common:messages.envLimitExceedMessage2", {
      defaultValue: "请减少选择数量，或升级套餐获得更多环境配额。"
    });
    const reason = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: message1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--Basic_light-5, #8F9BB3)" }, children: message2 })
    ] });
    openUpgradeShowcase({
      reason,
      benefits: buildDefaultBenefits(t),
      onUpgrade: () => navigate("/upgrade-plan"),
      ...showcaseTexts
    });
  };
  return {
    showDailyLimitPrompt,
    showDailyLimitExceedPrompt,
    showEnvLimitPrompt,
    showEnvLimitExceedPrompt
  };
};
export {
  useUpgradePrompt as a,
  checkCirclePolarGreenIcon as c,
  useDailyLimitPrompt as u
};
