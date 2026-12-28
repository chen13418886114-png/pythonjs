import { j as jsxRuntimeExports, r as reactExports, R as React } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation, M as Modal, B as Button, d as useNavigate, a as useInitialState, y as useAccess, dC as sendNewEmailCode, dD as updateProfile, dE as sendEmailCode, dF as resetPassword, a1 as MessageManager, l as logout, dG as bindEmail, dH as bindPhone, dI as changePhone, dJ as disableTwoFa, dK as googleUnbind, dL as githubUnbind, dM as facebookUnbind, dN as wechatUnbind, dO as changeEmail, dP as twofaVerifyEmail, dQ as twofaGenerate, dR as twofaVerify, dS as sendCurrentPhoneCode, dT as sendNewPhoneCode } from "./index-DIDChr1b.js";
import { C as CHANGE_PASSWORD_MODAL_STYLES, R as RELOGIN_MODAL_STYLES, E as EDIT_TEAM_NAME_MODAL_STYLES, a as CHANGE_EMAIL_MODAL_STYLES, b as CHANGE_PHONE_MODAL_STYLES, S as SETUP_TWO_FA_MODAL_STYLES, D as DISABLE_TWO_FA_MODAL_STYLES, U as UNBIND_THIRD_PARTY_MODAL_STYLES, A as ACCOUNT_SETTINGS_STYLES, F as FORM_ROW_STYLES, T as THIRD_PARTY_STYLES, c as TWO_FA_STYLES } from "./index-1b_N8ZmM.js";
import { D as Divider } from "./index-B915llSv.js";
import { F as Form } from "./index-DX5guFs9.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { b as Space } from "./index-WcdP_fil.js";
import { c as checkCircleErrorSvg } from "./check-circle-error-D85NRuT9.js";
import { Q as QRCode } from "./index-C9rME_Xj.js";
import { h as updateTeamName } from "./api-CntWKTuy.js";
import { C as CaptchaA } from "./Captch-Cs_KZsGW.js";
import { r as refreshSvg } from "./Refresh-BdB0rbOl.js";
import { G as GoogleLogomark, a as GitHubLogomark, F as FacebookLogomark, W as WeChatLogomark } from "./GitHubLogomark-ArDGqhLO.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { S as Spin } from "./index-BvCFar_K.js";
import "./useWindowSize-DheuOPzX.js";
import "./Search-A-BFSVa_eq.js";
import "./zh_CN-Byg1xr3R.js";
import "./index-DFa6Peb6.js";
import "./index-cQfWzaKD.js";
import "./isMobile-Cj7BSldQ.js";
import "./index-D8Y4joI4.js";
import "./useBubbleLock-CbkfmmyJ.js";
import "./useForm-CHF_kg3K.js";
import "./index-PVvyzL73.js";
import "./index-BIHa3Eo2.js";
import "./objectSpread2-6CgTJEm6.js";
import "./index-CefheRKT.js";
import "./Breadcrumb-CeHzzQqZ.js";
import "./index-L4f5pIW2.js";
import "./row-D2UU9KGC.js";
import "./QuestionCircleOutlined-q5hGNpZe.js";
import "./BaseInput-CVRyrD1B.js";
import "./SearchOutlined-DNuumYGQ.js";
import "./createForOfIteratorHelper-MjDjiuV1.js";
import "./ReloadOutlined-Dfg0yij7.js";
const EllipseNavy = "data:image/svg+xml,%3csvg%20width='26'%20height='26'%20viewBox='0%200%2026%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='13.1792'%20cy='12.8149'%20r='12.5'%20fill='%235050FA'/%3e%3c/svg%3e";
const EllipseBasicLight = "data:image/svg+xml,%3csvg%20width='26'%20height='26'%20viewBox='0%200%2026%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20cx='12.8457'%20cy='12.8149'%20r='12.5'%20fill='%23F7F9FC'/%3e%3c/svg%3e";
const StepBar = ({ current = 0, onChange, steps }) => {
  const getCircleStyle = () => ({
    width: "1.5625rem",
    height: "1.5625rem",
    position: "relative",
    cursor: "pointer"
  });
  const getNumberStyle = (index) => ({
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: index === current ? "#FFF" : "#8F9BB3",
    fontFamily: '"PingFang SC"',
    fontSize: "1.09375rem",
    fontWeight: 500,
    lineHeight: "1.5625rem",
    zIndex: 1
  });
  const getLabelStyle = (index) => ({
    color: index === current ? "#5050FA" : "#C5CEE0",
    fontFamily: '"PingFang SC"',
    fontSize: "1.09375rem",
    fontWeight: 500,
    lineHeight: "1.5625rem",
    textAlign: "justify"
  });
  const getLineStyle = (index) => ({
    height: "2px",
    alignSelf: "stretch",
    background: index === current ? "#5050FA" : "#C5CEE0"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", alignSelf: "stretch" }, children: steps.map((label, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
        flex: "1 0 0",
        cursor: "pointer"
      },
      onClick: () => onChange?.(index),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              padding: "0 1.25rem 0 1rem",
              alignItems: "center",
              gap: "0.5rem"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: getCircleStyle(), children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: index === current ? EllipseNavy : EllipseBasicLight,
                    alt: "",
                    style: { width: "100%", height: "100%" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: getNumberStyle(index), children: index + 1 })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: getLabelStyle(index), children: label })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: getLineStyle(index) })
      ]
    },
    index
  )) });
};
const ChangePasswordModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  form,
  email,
  countdown,
  onSendCode,
  isRu
}) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.password.change"),
      open,
      onCancel,
      confirmLoading,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_PASSWORD_MODAL_STYLES.footerContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: CHANGE_PASSWORD_MODAL_STYLES.cancelButton, children: t("common:buttons.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            style: CHANGE_PASSWORD_MODAL_STYLES.confirmButton,
            loading: confirmLoading,
            children: t("common:buttons.confirm")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: CHANGE_PASSWORD_MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PASSWORD_MODAL_STYLES.contentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PASSWORD_MODAL_STYLES.formContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Form,
          {
            form,
            labelCol: { style: { width: isRu ? 160 : 140 } },
            labelAlign: "left",
            wrapperCol: { span: 20 },
            layout: "horizontal",
            name: "changePasswordForm",
            colon: false,
            initialValues: { email },
            requiredMark: (label, { required }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              label,
              required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: CHANGE_PASSWORD_MODAL_STYLES.requiredStar, children: "*" })
            ] }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form.Item,
                {
                  label: t("settings:account.password.new"),
                  name: "newPassword",
                  rules: [{ required: true, message: t("settings:account.password.newRequired") }],
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input.Password,
                    {
                      placeholder: t("settings:account.password.enterNew"),
                      style: CHANGE_PASSWORD_MODAL_STYLES.input
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Form.Item,
                {
                  label: t("settings:account.email"),
                  name: "email",
                  rules: [
                    { required: true, message: t("settings:account.emailRequired") },
                    { type: "email", message: t("settings:account.emailInvalid") }
                  ],
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: t("settings:account.enterEmail"),
                      disabled: true,
                      style: CHANGE_PASSWORD_MODAL_STYLES.inputDisabled
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.verificationCode"), required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: CHANGE_PASSWORD_MODAL_STYLES.codeInputGroup, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "code", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    style: CHANGE_PASSWORD_MODAL_STYLES.codeInput,
                    placeholder: t("settings:account.enterVerificationCode")
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    style: CHANGE_PASSWORD_MODAL_STYLES.sendCodeButton,
                    disabled: countdown > 0,
                    onClick: onSendCode,
                    children: countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode")
                  }
                )
              ] }) })
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: CHANGE_PASSWORD_MODAL_STYLES.divider })
      ]
    }
  );
};
const ReloginModal = ({ open, onConfirm, confirmLoading }) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.password.relogin"),
      open,
      onCancel: onConfirm,
      confirmLoading,
      width: 604,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RELOGIN_MODAL_STYLES.footerContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: RELOGIN_MODAL_STYLES.confirmButton, onClick: onConfirm, children: t("common:buttons.confirm") }) }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: RELOGIN_MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RELOGIN_MODAL_STYLES.contentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RELOGIN_MODAL_STYLES.warningBox, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: RELOGIN_MODAL_STYLES.warningTitleRow, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: checkCircleErrorSvg, alt: "" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RELOGIN_MODAL_STYLES.warningTitleText, children: t("settings:account.hint") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RELOGIN_MODAL_STYLES.warningContentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: RELOGIN_MODAL_STYLES.warningContentText, children: t("settings:account.passwordChangeHint") }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: RELOGIN_MODAL_STYLES.divider })
      ]
    }
  );
};
const EditTeamNameModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  form
}) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.editTeamName"),
      open,
      onCancel,
      confirmLoading,
      width: 600,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: EDIT_TEAM_NAME_MODAL_STYLES.footerContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: EDIT_TEAM_NAME_MODAL_STYLES.cancelButton, children: t("common:buttons.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            style: EDIT_TEAM_NAME_MODAL_STYLES.confirmButton,
            loading: confirmLoading,
            children: t("common:buttons.confirm")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: EDIT_TEAM_NAME_MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: EDIT_TEAM_NAME_MODAL_STYLES.contentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Form,
          {
            form,
            labelCol: { style: { width: 100 } },
            labelAlign: "left",
            wrapperCol: { span: 20 },
            layout: "horizontal",
            name: "editTeamNameForm",
            colon: false,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Form.Item,
              {
                label: t("settings:account.teamName"),
                name: "teamName",
                rules: [
                  { required: true, message: t("settings:account.teamNameRequired") },
                  { max: 50, message: t("settings:account.teamNameTooLong") }
                ],
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: t("settings:account.enterTeamName"),
                    style: EDIT_TEAM_NAME_MODAL_STYLES.input
                  }
                )
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: EDIT_TEAM_NAME_MODAL_STYLES.divider })
      ]
    }
  );
};
const taskDoneSvg = "" + new URL("TaskDone-BLGw3_4M.svg", import.meta.url).href;
const ChangeEmailModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  form,
  currentStep,
  isFirstBindEmail,
  currentEmail,
  countdown,
  onSendCode,
  onSendNewEmailCode,
  isRu
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const getButtonText = () => {
    if (currentStep === 2) {
      return isFirstBindEmail ? t("common:buttons.confirm") : t("settings:account.changeEmail.goLogin");
    }
    if (!isFirstBindEmail && currentStep === 0) {
      return t("settings:account.changeEmail.next");
    }
    return t("common:buttons.confirm");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: isFirstBindEmail ? t("settings:account.bindEmail") : t("settings:account.changeEmail.title"),
      open,
      onCancel,
      confirmLoading,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_EMAIL_MODAL_STYLES.footerContainer, children: [
        currentStep <= 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: CHANGE_EMAIL_MODAL_STYLES.cancelButton, children: t("common:buttons.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            style: CHANGE_EMAIL_MODAL_STYLES.confirmButton,
            loading: confirmLoading,
            children: getButtonText()
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_EMAIL_MODAL_STYLES.contentContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_EMAIL_MODAL_STYLES.innerContainer, children: [
            !isFirstBindEmail && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StepBar,
              {
                current: currentStep,
                steps: [
                  t("settings:account.changeEmail.steps.verify"),
                  t("settings:account.changeEmail.steps.update"),
                  t("settings:account.changeEmail.steps.complete")
                ]
              }
            ),
            currentStep <= 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_EMAIL_MODAL_STYLES.hintText, children: isFirstBindEmail ? t("settings:account.emailBindHint") : t("settings:account.emailVerifyHint") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_EMAIL_MODAL_STYLES.hintText, children: isFirstBindEmail ? t("settings:account.changeEmail.bindSuccess") : t("settings:account.emailChangedHint") })
          ] }),
          currentStep <= 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_EMAIL_MODAL_STYLES.formContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Form,
            {
              form,
              labelCol: { style: { width: isRu ? 160 : 140 } },
              layout: "horizontal",
              name: "changeEmailForm",
              colon: false,
              labelAlign: "left",
              initialValues: { email: currentEmail },
              requiredMark: (label, { required }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                label,
                required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#ff4d4f", marginLeft: 4 }, children: "*" })
              ] }),
              children: [
                !isFirstBindEmail && currentStep === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.email"), name: "email", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    disabled: true,
                    placeholder: "example@old.com",
                    style: {
                      width: "25.5625rem",
                      height: "2.375rem",
                      background: "var(--Basic_light-1, #F7F9FC)"
                    }
                  }
                ) }),
                !isFirstBindEmail && currentStep === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.verificationCode"), required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_EMAIL_MODAL_STYLES.codeContainer, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_EMAIL_MODAL_STYLES.codeHintText, children: t("settings:account.enterCode", { email: currentEmail }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: { width: "25.5625rem", height: "2.375rem" }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "code", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        style: { width: "60%", height: "2.375rem" },
                        placeholder: t("settings:account.enterVerificationCode")
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        style: CHANGE_EMAIL_MODAL_STYLES.sendCodeButton,
                        disabled: countdown > 0,
                        onClick: () => onSendCode(form.getFieldValue("email"), "changeEmail"),
                        children: countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode")
                      }
                    )
                  ] })
                ] }) }),
                (isFirstBindEmail || currentStep === 1) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Form.Item,
                  {
                    label: !isFirstBindEmail && currentStep === 1 ? t("settings:account.changeEmail.newEmail") : t("settings:account.email"),
                    name: "newEmail",
                    rules: [
                      { required: true, message: t("settings:account.enterNewEmail") },
                      { type: "email", message: t("settings:account.emailInvalid") }
                    ],
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: t("settings:account.enterNewEmail"),
                        style: { width: "25.5625rem", height: "2.375rem" }
                      }
                    )
                  }
                ),
                (isFirstBindEmail || currentStep === 1) && /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.verificationCode"), required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: { width: "25.5625rem", height: "2.375rem" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: isFirstBindEmail ? "code" : "newEmailCode", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      style: { width: "60%", height: "2.375rem" },
                      placeholder: t("settings:account.enterVerificationCode")
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      style: CHANGE_EMAIL_MODAL_STYLES.sendCodeButton,
                      disabled: countdown > 0,
                      onClick: onSendNewEmailCode,
                      children: countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode")
                    }
                  )
                ] }) })
              ]
            }
          ) }),
          currentStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_EMAIL_MODAL_STYLES.successContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: taskDoneSvg, alt: "" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const ChangePhoneModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  form,
  currentPhoneStep,
  hasPhone,
  currentPhone,
  countdown,
  phoneCountdown,
  onSendCode,
  isRu
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const getButtonText = () => {
    if (currentPhoneStep === 2) return t("common:buttons.confirm");
    if (hasPhone && currentPhoneStep === 0) return t("settings:account.changeEmail.next");
    return t("common:buttons.confirm");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: hasPhone ? t("settings:account.changePhone.title") : t("settings:account.bindPhone"),
      open,
      onCancel,
      confirmLoading,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_PHONE_MODAL_STYLES.footerContainer, children: [
        currentPhoneStep <= 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: CHANGE_PHONE_MODAL_STYLES.cancelButton, children: t("common:buttons.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            style: CHANGE_PHONE_MODAL_STYLES.confirmButton,
            loading: confirmLoading,
            children: getButtonText()
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_PHONE_MODAL_STYLES.contentContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: CHANGE_PHONE_MODAL_STYLES.innerContainer, children: [
            hasPhone && /* @__PURE__ */ jsxRuntimeExports.jsx(
              StepBar,
              {
                current: currentPhoneStep,
                steps: [
                  t("settings:account.changePhone.steps.verify"),
                  t("settings:account.changePhone.steps.update"),
                  t("settings:account.changePhone.steps.complete")
                ]
              }
            ),
            currentPhoneStep <= 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PHONE_MODAL_STYLES.hintText, children: hasPhone ? t("settings:account.phoneVerifyHint") : t("settings:account.phoneBindHint") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PHONE_MODAL_STYLES.hintText, children: hasPhone ? t("settings:account.changePhone.success") : t("settings:account.changePhone.bindSuccess") })
          ] }),
          currentPhoneStep <= 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PHONE_MODAL_STYLES.formContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Form,
            {
              form,
              labelCol: { style: { width: isRu ? 160 : 140 } },
              layout: "horizontal",
              name: "changePhoneForm",
              colon: false,
              labelAlign: "left",
              children: [
                hasPhone && currentPhoneStep === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.phone"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { disabled: true, value: currentPhone, style: CHANGE_PHONE_MODAL_STYLES.input }) }),
                (!hasPhone || currentPhoneStep === 1) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Form.Item,
                  {
                    label: currentPhoneStep === 1 ? t("settings:account.changePhone.newPhone") : t("settings:account.phone"),
                    name: "phone",
                    rules: [
                      { required: true, message: t("settings:account.phoneRequired") },
                      { pattern: /^[0-9]{10,15}$/, message: t("settings:account.phoneFormat") }
                    ],
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: t("settings:account.enterPhone"),
                        style: CHANGE_PHONE_MODAL_STYLES.inputEditable
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Form.Item,
                  {
                    label: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      t("settings:account.verificationCode"),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: CHANGE_PHONE_MODAL_STYLES.requiredStar, children: "*" })
                    ] }),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: CHANGE_PHONE_MODAL_STYLES.codeInputGroup, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "code", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          style: CHANGE_PHONE_MODAL_STYLES.codeInput,
                          placeholder: t("settings:account.enterVerificationCode")
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { noStyle: true, shouldUpdate: (prev, cur) => prev.phone !== cur.phone, children: () => {
                        const phoneValue = form.getFieldValue("phone");
                        const isPhoneValid = phoneValue && /^[0-9]{10,15}$/.test(phoneValue);
                        const needPhoneValidation = !hasPhone || currentPhoneStep === 1;
                        return /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            disabled: hasPhone && currentPhoneStep === 0 && countdown > 0 || needPhoneValidation && (phoneCountdown > 0 || !isPhoneValid),
                            onClick: onSendCode,
                            style: CHANGE_PHONE_MODAL_STYLES.sendCodeButton,
                            children: hasPhone && currentPhoneStep === 0 ? countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode") : phoneCountdown > 0 ? t("settings:account.retryAfter", { count: phoneCountdown }) : t("settings:account.getCode")
                          }
                        );
                      } })
                    ] })
                  }
                )
              ]
            }
          ) }),
          currentPhoneStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: CHANGE_PHONE_MODAL_STYLES.completeContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: taskDoneSvg, alt: "" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const SetupTwoFaModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  form,
  currentStep,
  qrValue,
  opt,
  onOptChange,
  countdown,
  onSendCode,
  onPrevious,
  isRu,
  currentEmail
}) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.twoFa.setup"),
      open,
      onCancel,
      confirmLoading,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.footerContainer, children: [
        currentStep >= 1 && currentStep <= 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onPrevious, style: SETUP_TWO_FA_MODAL_STYLES.previousButton, children: t("common:buttons.previous") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onConfirm, style: SETUP_TWO_FA_MODAL_STYLES.confirmButton, loading: confirmLoading, children: currentStep <= 1 ? t("settings:account.changeEmail.next") : t("common:buttons.confirm") })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.contentContainer, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.stepContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            StepBar,
            {
              current: currentStep,
              steps: [
                t("settings:account.twoFa.step1"),
                t("settings:account.twoFa.step2"),
                t("settings:account.twoFa.step3")
              ]
            }
          ) }),
          currentStep === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.step0OuterContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.step0InnerContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Form,
            {
              form,
              labelCol: { style: { width: isRu ? 160 : 140 } },
              labelAlign: "left",
              layout: "horizontal",
              name: "changeTwoFaForm",
              colon: false,
              initialValues: { email: currentEmail },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.email"), name: "email", required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { disabled: true, placeholder: "example@old.com", style: SETUP_TWO_FA_MODAL_STYLES.formInput }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { label: t("settings:account.verificationCode"), required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.verificationCodeContainer, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.verificationCodeHint, children: t("settings:account.enterCode", { email: currentEmail }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: SETUP_TWO_FA_MODAL_STYLES.verificationCodeInputGroup, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "code", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        style: { width: "60%", height: 38 },
                        placeholder: t("settings:account.enterVerificationCode")
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        style: SETUP_TWO_FA_MODAL_STYLES.sendCodeButton,
                        disabled: countdown > 0,
                        onClick: onSendCode,
                        children: countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode")
                      }
                    )
                  ] })
                ] }) })
              ]
            }
          ) }) }),
          currentStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.step1Container, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.scanHintText, children: t("settings:account.scanQRCodeHint") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRCode, { value: qrValue, size: 180 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.cannotScanText, children: t("settings:account.cannotScanQRCode") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorContainer, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorTitleRow, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorTitle, children: t("settings:account.recommendedAuthenticators") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.getHelpLink, children: t("settings:account.getHelp") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorList, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorItem, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorArrow, children: "➤" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorName, children: "Google Authenticator" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorItem, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorArrow, children: "➤" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.authenticatorName, children: "Microsoft Authenticator" })
                ] })
              ] })
            ] })
          ] }),
          currentStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.step2Container, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: SETUP_TWO_FA_MODAL_STYLES.step2InputRow, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  ...SETUP_TWO_FA_MODAL_STYLES.step2LabelContainer,
                  width: isRu ? "7.5rem" : "6.25rem"
                  // 120px : 100px
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: SETUP_TWO_FA_MODAL_STYLES.requiredStar, children: "* " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        ...SETUP_TWO_FA_MODAL_STYLES.step2Label,
                        width: isRu ? "7.5rem" : "6.25rem"
                        // 120px : 100px
                      },
                      children: t("settings:account.twoFa.verificationCode")
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: t("settings:account.twoFa.enterCodeFromApp"),
                style: SETUP_TWO_FA_MODAL_STYLES.step2Input,
                value: opt,
                onChange: (e) => onOptChange(e.target.value)
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const DisableTwoFaModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  delTwoFaType,
  onTypeChange,
  code,
  onCodeChange,
  countdown,
  onSendCode,
  isRu
}) => {
  const { t } = useTranslation(["settings", "common"]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.twoFa.disable"),
      open,
      onCancel,
      confirmLoading,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.footerContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: DISABLE_TWO_FA_MODAL_STYLES.cancelButton, children: t("common:buttons.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onConfirm,
            loading: confirmLoading,
            style: DISABLE_TWO_FA_MODAL_STYLES.confirmButton,
            children: t("settings:account.unbind")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DISABLE_TWO_FA_MODAL_STYLES.contentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DISABLE_TWO_FA_MODAL_STYLES.innerContainer, children: delTwoFaType === "twofa" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.formRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.labelContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DISABLE_TWO_FA_MODAL_STYLES.requiredMark, children: "* " }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DISABLE_TWO_FA_MODAL_STYLES.labelText, children: t("settings:account.twoFa.verificationCode") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.inputContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: t("settings:account.twoFa.enterCodeFromApp"),
                style: DISABLE_TWO_FA_MODAL_STYLES.input,
                value: code,
                onChange: (e) => onCodeChange(e.target.value)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: DISABLE_TWO_FA_MODAL_STYLES.switchLink,
                onClick: () => onTypeChange("email"),
                children: t("settings:account.switchToEmailVerify")
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.formRow, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: isRu ? DISABLE_TWO_FA_MODAL_STYLES.labelContainerRu : DISABLE_TWO_FA_MODAL_STYLES.labelContainer,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: DISABLE_TWO_FA_MODAL_STYLES.requiredMark, children: "* " }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: isRu ? DISABLE_TWO_FA_MODAL_STYLES.labelTextRu : DISABLE_TWO_FA_MODAL_STYLES.labelText,
                    children: t("settings:account.emailVerificationCode")
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: DISABLE_TWO_FA_MODAL_STYLES.inputContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Space.Compact, { style: DISABLE_TWO_FA_MODAL_STYLES.codeInputGroup, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  style: { width: "60%", height: 38 },
                  placeholder: t("settings:account.enterVerificationCode"),
                  value: code,
                  onChange: (e) => onCodeChange(e.target.value)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: DISABLE_TWO_FA_MODAL_STYLES.sendCodeButton,
                  disabled: countdown > 0,
                  onClick: onSendCode,
                  children: countdown > 0 ? t("settings:account.retryAfter", { count: countdown }) : t("settings:account.getCode")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: DISABLE_TWO_FA_MODAL_STYLES.switchLink,
                onClick: () => onTypeChange("twofa"),
                children: t("settings:account.switchToAuthenticatorVerify")
              }
            )
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
      ]
    }
  );
};
const unionExclamationMarkSvg = "data:image/svg+xml,%3csvg%20width='25'%20height='25'%20viewBox='0%200%2025%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M12.9062%200.885254C19.533%200.885254%2024.9062%206.25847%2024.9062%2012.8853C24.9062%2019.512%2019.533%2024.8853%2012.9062%2024.8853C6.27946%2024.8853%200.90625%2019.512%200.90625%2012.8853C0.90625%206.25847%206.27946%200.885254%2012.9062%200.885254ZM12.9062%202.92139C7.40446%202.92139%202.94238%207.38347%202.94238%2012.8853C2.94238%2018.387%207.40446%2022.8491%2012.9062%2022.8491C18.408%2022.8491%2022.8701%2018.387%2022.8701%2012.8853C22.8701%207.38347%2018.408%202.92139%2012.9062%202.92139ZM12.9062%2016.314C13.2471%2016.3141%2013.5744%2016.4489%2013.8154%2016.6899C14.0564%2016.931%2014.1913%2017.2583%2014.1914%2017.5991C14.1914%2017.9399%2014.0563%2018.2672%2013.8154%2018.5083C13.5744%2018.7493%2013.2471%2018.8851%2012.9062%2018.8853C12.5653%2018.8853%2012.2382%2018.7494%2011.9971%2018.5083C11.756%2018.2672%2011.6201%2017.9401%2011.6201%2017.5991C11.6202%2017.2583%2011.7561%2016.931%2011.9971%2016.6899C12.2381%2016.4491%2012.5655%2016.314%2012.9062%2016.314ZM13.5488%206.88525C13.6665%206.88533%2013.7625%206.9815%2013.7627%207.09912V14.3853C13.7627%2014.5031%2013.6666%2014.599%2013.5488%2014.5991H12.2627C12.145%2014.599%2012.0488%2014.503%2012.0488%2014.3853V7.09912C12.0491%206.98155%2012.1451%206.88541%2012.2627%206.88525H13.5488Z'%20fill='%23FFAA00'/%3e%3c/svg%3e";
const UnbindThirdPartyModal = ({
  open,
  onCancel,
  onConfirm,
  confirmLoading,
  type
}) => {
  const { t } = useTranslation(["settings", "common"]);
  const hintKey = `settings:account.unbind${type.charAt(0).toUpperCase() + type.slice(1)}Hint`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      title: t("settings:account.unbindThirdPartyTitle"),
      open,
      onCancel,
      width: 709,
      destroyOnHidden: true,
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.footerContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onCancel, style: UNBIND_THIRD_PARTY_MODAL_STYLES.button, children: t("settings:account.thinkAgain") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "primary",
            loading: confirmLoading,
            onClick: onConfirm,
            style: UNBIND_THIRD_PARTY_MODAL_STYLES.button,
            children: t("settings:account.unbind")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: UNBIND_THIRD_PARTY_MODAL_STYLES.divider }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.contentContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.warningBox, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.warningTitleRow, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: unionExclamationMarkSvg, alt: "" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.warningTitleText, children: t("settings:account.confirmUnbind") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: UNBIND_THIRD_PARTY_MODAL_STYLES.warningContent, children: t(hintKey) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: UNBIND_THIRD_PARTY_MODAL_STYLES.divider })
      ]
    }
  );
};
const editSvg = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='edit'%3e%3cpath%20id='bg'%20d='M14.8652%205.63086L13.4336%204.19922L6.34961%2011.2812L6.04492%2013.0195L7.78125%2012.7129L14.8652%205.63086Z'%20fill='%23F2F6FF'/%3e%3cpath%20id='Vector'%20d='M17.1875%2016.3281H2.8125C2.4668%2016.3281%202.1875%2016.6074%202.1875%2016.9531V17.6562C2.1875%2017.7422%202.25781%2017.8125%202.34375%2017.8125H17.6562C17.7422%2017.8125%2017.8125%2017.7422%2017.8125%2017.6562V16.9531C17.8125%2016.6074%2017.5332%2016.3281%2017.1875%2016.3281ZM5.0332%2014.6875C5.07227%2014.6875%205.11133%2014.6836%205.15039%2014.6777L8.43555%2014.1016C8.47461%2014.0937%208.51172%2014.0762%208.53906%2014.0469L16.8184%205.76758C16.8365%205.74951%2016.8508%205.72805%2016.8606%205.70442C16.8704%205.68079%2016.8755%205.65546%2016.8755%205.62988C16.8755%205.6043%2016.8704%205.57897%2016.8606%205.55535C16.8508%205.53172%2016.8365%205.51026%2016.8184%205.49219L13.5723%202.24414C13.5352%202.20703%2013.4863%202.1875%2013.4336%202.1875C13.3809%202.1875%2013.332%202.20703%2013.2949%202.24414L5.01562%2010.5234C4.98633%2010.5527%204.96875%2010.5879%204.96094%2010.627L4.38477%2013.9121C4.36577%2014.0167%204.37255%2014.1244%204.40454%2014.2258C4.43653%2014.3273%204.49276%2014.4193%204.56836%2014.4941C4.69727%2014.6191%204.85938%2014.6875%205.0332%2014.6875ZM6.34961%2011.2812L13.4336%204.19922L14.8652%205.63086L7.78125%2012.7129L6.04492%2013.0195L6.34961%2011.2812Z'%20fill='%233366FF'/%3e%3c/g%3e%3c/svg%3e";
const twofaQRCodeSvg = "" + new URL("TwoFaQRCode-DE7IJuyp.svg", import.meta.url).href;
const twofaQRCodeActiveSvg = "" + new URL("TwoFaQRCode-Active-DaqnRiSz.svg", import.meta.url).href;
const AccountSettings = () => {
  const { t, i18n } = useTranslation(["settings", "common", "user"]);
  const isRu = i18n?.language?.toLowerCase().startsWith("ru") === true;
  const navigate = useNavigate();
  const { showSuccess, showError, showWarning } = useSimpleMessage();
  const [form] = Form.useForm();
  const [editform] = Form.useForm();
  const [editEmailform] = Form.useForm();
  const [editPhoneform] = Form.useForm();
  const [setupTwoFaform] = Form.useForm();
  const [editTeamNameform] = Form.useForm();
  const currentUser = useInitialState((state) => state.currentUser);
  const logoutUser = useInitialState((state) => state.logoutUser);
  const refresh = useInitialState((state) => state.refresh);
  const access = useAccess();
  const [editPassOpen, setEditPassOpen] = reactExports.useState(false);
  const [editTeamNameOpen, setEditTeamNameOpen] = reactExports.useState(false);
  const [isEditPassOpen, setIsEditPassOpen] = reactExports.useState(false);
  const [editEmailOpen, setEditEmailOpen] = reactExports.useState(false);
  const [isFirstBindEmail, setIsFirstBindEmail] = reactExports.useState(false);
  const [editPhoneOpen, setEditPhoneOpen] = reactExports.useState(false);
  const [editTwoFaOpen, setEditTwoFaOpen] = reactExports.useState(false);
  const [delTwoFaOpen, setDelTwoFaOpen] = reactExports.useState(false);
  const [delGoogleOpen, setDelGoogleOpen] = reactExports.useState(false);
  const [delGithubOpen, setDelGithubOpen] = reactExports.useState(false);
  const [delFacebookOpen, setDelFacebookOpen] = reactExports.useState(false);
  const [delWechatOpen, setDelWechatOpen] = reactExports.useState(false);
  const [delTwoFaType, setDelTwoFaType] = reactExports.useState("twofa");
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const [countdown, setCountdown] = reactExports.useState(0);
  const [currentStep, setCurrentStep] = reactExports.useState(0);
  const [loading, setLoading] = reactExports.useState(false);
  const [phoneCountdown, setPhoneCountdown] = reactExports.useState(0);
  const [currentPhoneStep, setCurrentPhoneStep] = reactExports.useState(0);
  const [savedCurrentPhoneCode, setSavedCurrentPhoneCode] = reactExports.useState("");
  const [disabelTwoCode, setDisabelTwoCode] = reactExports.useState("");
  const [qrValue, setQrValue] = reactExports.useState("");
  const [opt, setOpt] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const roleMap = React.useMemo(
    () => ({
      super_admin: t("settings:account.roles.super_admin"),
      admin: t("settings:account.roles.admin"),
      member: t("settings:account.roles.member")
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  reactExports.useEffect(() => {
    setLoading(true);
    if (currentUser) {
      if (!currentUser?.teamInfo?.role) {
        return;
      }
      form.setFieldsValue({
        username: currentUser.username,
        teamName: currentUser?.teamInfo?.teamName,
        role: roleMap[currentUser?.teamInfo?.role] || t("settings:account.roles.unknown"),
        email: currentUser.email
      });
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [currentUser, roleMap]);
  const handleBlur = async () => {
    try {
      const values = await form.validateFields(["username"]);
      if (values.username !== currentUser?.username) {
        await updateProfile({
          username: values.username
        });
        await refresh();
        showSuccess(t("settings:account.nicknameUpdated"));
      }
    } catch (err) {
    }
  };
  const handlePressEnter = () => {
    inputRef.current?.blur();
  };
  const handleIconClick = () => {
    inputRef.current?.focus();
  };
  reactExports.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1e3);
    }
    return () => clearInterval(timer);
  }, [countdown]);
  reactExports.useEffect(() => {
    let timer;
    if (phoneCountdown > 0) {
      timer = setInterval(() => {
        setPhoneCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1e3);
    }
    return () => clearInterval(timer);
  }, [countdown, phoneCountdown]);
  const handleSendCode = async (email, type) => {
    try {
      if (!email) {
        showWarning(t("settings:account.enterEmailFirst"));
        return;
      }
      await form.validateFields(["email"]);
      await sendEmailCode({
        email,
        type
      });
      showSuccess(t("settings:account.codeSent"));
      setCountdown(60);
    } catch (error) {
    }
  };
  const handleCurrentPhoneCaptchaSuccess = async (captchaVerifyParam) => {
    try {
      const res = await sendCurrentPhoneCode({ captchaVerifyParam });
      showSuccess(t("settings:account.codeSent"));
      setCountdown(60);
      console.log(res);
      return res.success;
    } catch (error) {
      console.error("发送验证码失败:", error);
      return false;
    }
  };
  const handleNewPhoneCaptchaSuccess = async (captchaVerifyParam) => {
    try {
      const phone = editPhoneform.getFieldValue("phone");
      if (!phone) {
        showWarning(t("settings:account.enterPhoneFirst"));
        return false;
      }
      await editPhoneform.validateFields(["phone"]);
      const res = await sendNewPhoneCode({ phone, captchaVerifyParam });
      showSuccess(t("settings:account.codeSent"));
      setPhoneCountdown(60);
      return res.success;
    } catch (error) {
      console.error("发送验证码失败:", error);
      return false;
    }
  };
  const handlePhoneCaptchaSuccess = async (captchaVerifyParam) => {
    if (currentUser?.phone && currentPhoneStep === 0) {
      return await handleCurrentPhoneCaptchaSuccess(captchaVerifyParam);
    } else {
      return await handleNewPhoneCaptchaSuccess(captchaVerifyParam);
    }
  };
  const handleEditPass = async () => {
    try {
      setConfirmLoading(true);
      const values = await editform.validateFields();
      await resetPassword({
        email: values.email,
        code: values.code,
        newPassword: values.newPassword
      });
      showSuccess(t("settings:account.password.changeSuccess"));
      setIsEditPassOpen(true);
    } catch {
    } finally {
      setEditPassOpen(false);
      setConfirmLoading(false);
    }
  };
  const handleEditTeamName = async () => {
    try {
      setConfirmLoading(true);
      const values = await editTeamNameform.validateFields();
      const teamId = currentUser?.teamInfo?.teamId;
      if (!teamId) {
        showError(t("settings:account.teamNameUpdateFailed"));
        return;
      }
      await updateTeamName(String(teamId), values.teamName);
      showSuccess(t("settings:account.teamNameUpdated"));
      await refresh();
    } catch {
    } finally {
      setEditTeamNameOpen(false);
      setConfirmLoading(false);
      editTeamNameform.resetFields();
    }
  };
  const logout$1 = async () => {
    let hasOpenEnvs = false;
    try {
      const openEnvs = await window.api.allWindow();
      if (openEnvs && openEnvs.length > 0) {
        hasOpenEnvs = true;
      }
    } catch (error) {
      console.warn("获取打开环境列表失败:", error);
      hasOpenEnvs = true;
    }
    const content = hasOpenEnvs ? t("common:messages.logoutWithEnvsWarning") : t("common:messages.logoutConfirm");
    const manager = MessageManager.getInstance();
    manager.show({
      type: "modal",
      level: "confirm",
      content,
      onOk: async () => {
        try {
          await logout();
        } catch (error) {
          console.warn("调用退出登录接口失败:", error);
        }
        await window.api.stopOpen();
        await window.api.closeAll();
        await window.api.delete("accessToken");
        await logoutUser();
        const { pathname } = window.location;
        const redirect = new URL(window.location.href).searchParams.get("redirect");
        if (pathname !== "/user/login" && !redirect) {
          navigate("/user/login");
        }
      }
    });
  };
  const handleNext = async () => {
    try {
      await editEmailform.validateFields(["code"]);
      setCurrentStep(currentStep + 1);
      setCountdown(0);
    } catch (_) {
    }
  };
  const handleEditEmail = async () => {
    try {
      const values = await editEmailform.validateFields();
      await changeEmail({
        code: values.code,
        newEmailCode: values.newEmailCode,
        newEmail: values.newEmail
      });
      showSuccess(t("settings:account.changeEmail.success"));
    } catch {
      setCurrentStep(0);
    } finally {
      editEmailform.resetFields();
      setCurrentStep(currentStep + 1);
      setCountdown(0);
      await refresh();
    }
  };
  const handleEmailConfirm = async () => {
    try {
      setConfirmLoading(true);
      if (isFirstBindEmail) {
        if (currentStep === 2) {
          setEditEmailOpen(false);
          setCurrentStep(0);
          setIsFirstBindEmail(false);
          editEmailform.resetFields();
        } else {
          const values = await editEmailform.validateFields();
          await bindEmail({ code: values.code });
          showSuccess(t("settings:account.changeEmail.bindSuccess"));
          setCurrentStep(2);
          editEmailform.resetFields();
          await refresh();
        }
      } else {
        if (currentStep === 0) {
          handleNext();
        } else if (currentStep === 1) {
          handleEditEmail();
        } else if (currentStep === 2) {
          logout$1();
        }
      }
    } catch {
    } finally {
      setConfirmLoading(false);
    }
  };
  const handlePhoneConfirm = async () => {
    try {
      setConfirmLoading(true);
      if (!currentUser?.phone) {
        const values = await editPhoneform.validateFields();
        await bindPhone({ code: values.code });
        showSuccess(t("settings:account.changePhone.bindSuccess"));
        setCurrentPhoneStep(2);
        editPhoneform.resetFields();
        await refresh();
      } else {
        if (currentPhoneStep === 0) {
          const values = await editPhoneform.validateFields();
          setSavedCurrentPhoneCode(values.code);
          editPhoneform.resetFields();
          setCurrentPhoneStep(1);
        } else if (currentPhoneStep === 1) {
          const values = await editPhoneform.validateFields();
          if (!savedCurrentPhoneCode) {
            showError(t("settings:account.changePhone.oldCodeMissing"));
            setCurrentPhoneStep(0);
            return;
          }
          await changePhone({
            oldPhoneCode: savedCurrentPhoneCode,
            newPhoneCode: values.code
          });
          showSuccess(t("settings:account.changePhone.success"));
          setCurrentPhoneStep(2);
          editPhoneform.resetFields();
          setSavedCurrentPhoneCode("");
          await refresh();
        } else if (currentPhoneStep === 2) {
          setEditPhoneOpen(false);
          setCurrentPhoneStep(0);
        }
      }
    } catch {
    } finally {
      setConfirmLoading(false);
    }
  };
  const handleTwoFaConfirm = async () => {
    if (currentStep === 0) {
      handlTwofaVerifyEmail();
    } else if (currentStep === 1) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 2) {
      handleVerifyTwoFa();
    }
  };
  const handlTwofaVerifyEmail = async () => {
    try {
      setConfirmLoading(true);
      const values = await setupTwoFaform.validateFields();
      await twofaVerifyEmail({
        code: values.code
      });
      const qr = await twofaGenerate();
      setQrValue(qr.data.otpauthUrl);
      setCurrentStep(currentStep + 1);
    } catch {
    } finally {
      setConfirmLoading(false);
      await refresh();
    }
  };
  const handleVerifyTwoFa = async () => {
    try {
      setConfirmLoading(true);
      await twofaVerify({
        otp: opt
      });
      showSuccess(t("settings:account.twoFa.setupSuccess"));
    } catch {
    } finally {
      setConfirmLoading(false);
      setOpt("");
      setEditTwoFaOpen(false);
      setupTwoFaform.resetFields();
      setCurrentStep(0);
      setCountdown(0);
      await refresh();
    }
  };
  const handleDisableTwoFa = async () => {
    try {
      setConfirmLoading(true);
      const payload = delTwoFaType === "twofa" ? { twoFactorCode: disabelTwoCode } : { code: disabelTwoCode };
      await disableTwoFa(payload);
      showSuccess(t("settings:account.twoFa.disableSuccess"));
      await refresh();
    } catch {
    } finally {
      setConfirmLoading(false);
      setDelTwoFaOpen(false);
      setDelTwoFaType("twofa");
    }
  };
  reactExports.useEffect(() => {
    const handleBindComplete = async (_, data) => {
      try {
        setLoading(true);
        if (data.success) {
          const provider = data.provider || "google";
          const successKey = `settings:account.${provider}.bindSuccess`;
          showSuccess(t(successKey));
        } else {
          showError(data.message || t("settings:account.bindFailed"));
        }
        await refresh();
      } catch (e) {
        console.error("bindComplete error:", e);
      } finally {
        setLoading(false);
      }
    };
    window.api.bindComplete(handleBindComplete);
    return () => {
      window.api.removeBindComplete();
    };
  }, [refresh, showError, showSuccess, t]);
  const canUnbindSocialAccount = () => {
    const hasEmail = !!(currentUser?.email && currentUser.email.trim() !== "");
    const hasPhone = !!(currentUser?.phone && currentUser.phone.trim() !== "");
    return hasEmail || hasPhone;
  };
  const togoogleUnbind = async () => {
    if (!canUnbindSocialAccount()) {
      showWarning(t("settings:account.unbindWarning"));
      return;
    }
    try {
      setConfirmLoading(true);
      await googleUnbind();
      showSuccess(t("settings:account.google.unbindSuccess"));
      await refresh();
    } catch {
    } finally {
      setConfirmLoading(false);
      setDelGoogleOpen(false);
    }
  };
  const toGithubUnbind = async () => {
    if (!canUnbindSocialAccount()) {
      showWarning(t("settings:account.unbindWarning"));
      return;
    }
    try {
      setConfirmLoading(true);
      await githubUnbind();
      showSuccess(t("settings:account.github.unbindSuccess"));
      await refresh();
    } catch {
    } finally {
      setConfirmLoading(false);
      setDelGithubOpen(false);
    }
  };
  const toFacebookUnbind = async () => {
    if (!canUnbindSocialAccount()) {
      showWarning(t("settings:account.unbindWarning"));
      return;
    }
    try {
      setConfirmLoading(true);
      await facebookUnbind();
      showSuccess(t("settings:account.facebook.unbindSuccess"));
      await refresh();
    } catch {
    } finally {
      setConfirmLoading(false);
      setDelFacebookOpen(false);
    }
  };
  const toWechatUnbind = async () => {
    if (!canUnbindSocialAccount()) {
      showWarning(t("settings:account.unbindWarning"));
      return;
    }
    try {
      setConfirmLoading(true);
      await wechatUnbind();
      showSuccess(t("settings:account.wechat.unbindSuccess"));
      await refresh();
    } catch {
    } finally {
      setConfirmLoading(false);
      setDelWechatOpen(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Spin, { spinning: loading, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Form,
      {
        form,
        layout: "horizontal",
        colon: false,
        labelCol: {
          style: {
            width: 150
          }
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.userNickname") }),
              name: "username",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginLeft: "1.9375rem"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "username", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        ref: (el) => {
                          inputRef.current = el ?? null;
                        },
                        placeholder: t("settings:account.defaultNickname"),
                        style: {
                          ...ACCOUNT_SETTINGS_STYLES.input,
                          color: "var(--Basic_light-5, #8F9BB3)"
                        },
                        onBlur: handleBlur,
                        onPressEnter: handlePressEnter
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: editSvg,
                        style: { width: "1.25rem", height: "1.25rem", cursor: "pointer" },
                        onClick: handleIconClick
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.teamName") }),
              name: "teamName",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_ROW_STYLES.container, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Form.Item, { name: "teamName", noStyle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: t("settings:account.teamName"),
                    style: {
                      ...ACCOUNT_SETTINGS_STYLES.inputReadonly,
                      color: "var(--Basic_light-5, #8F9BB3)"
                    },
                    disabled: true
                  }
                ) }),
                access.permissions.teamEditName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: editSvg,
                    style: FORM_ROW_STYLES.iconButton,
                    onClick: () => {
                      editTeamNameform.setFieldsValue({ teamName: currentUser?.teamInfo?.teamName });
                      setEditTeamNameOpen(true);
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.role") }),
              name: "role",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  style: {
                    ...ACCOUNT_SETTINGS_STYLES.inputReadonly,
                    marginLeft: "1.9375rem",
                    color: "var(--Basic_light-5, #8F9BB3)"
                  },
                  disabled: true
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.passwordLabel") }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_ROW_STYLES.container, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    style: {
                      ...ACCOUNT_SETTINGS_STYLES.inputReadonly,
                      flexShrink: 0,
                      color: "var(--Basic_light-5, #8F9BB3)"
                    },
                    disabled: true,
                    value: "*********"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "text",
                    onClick: () => {
                      if (!currentUser?.email) {
                        showWarning(t("settings:account.password.bindEmailFirst"));
                        return;
                      }
                      setEditPassOpen(true);
                    },
                    style: ACCOUNT_SETTINGS_STYLES.actionButton,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: refreshSvg, alt: "refresh", style: FORM_ROW_STYLES.refreshIcon }),
                      t("settings:account.password.change")
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.email") }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_ROW_STYLES.container, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    style: {
                      ...ACCOUNT_SETTINGS_STYLES.inputReadonly,
                      flexShrink: 0,
                      color: "var(--Basic_light-5, #8F9BB3)"
                    },
                    disabled: true,
                    value: currentUser?.email || t("settings:account.notBound")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => {
                      setIsFirstBindEmail(!currentUser?.email);
                      setEditEmailOpen(true);
                    },
                    style: THIRD_PARTY_STYLES.bindButton,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: refreshSvg, alt: "refresh", style: FORM_ROW_STYLES.refreshIcon }),
                      currentUser?.email ? t("settings:account.changeEmail.title") : t("settings:account.bindEmail")
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.phone") }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: FORM_ROW_STYLES.container, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    style: {
                      ...ACCOUNT_SETTINGS_STYLES.inputReadonly,
                      flexShrink: 0,
                      color: "var(--Basic_light-5, #8F9BB3)"
                    },
                    disabled: true,
                    value: currentUser?.phone || t("settings:account.notBound")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => {
                      setEditPhoneOpen(true);
                    },
                    style: THIRD_PARTY_STYLES.bindButton,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: refreshSvg, alt: "refresh", style: FORM_ROW_STYLES.refreshIcon }),
                      currentUser?.phone ? t("settings:account.changePhone.change") : t("settings:account.bindPhone")
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.authenticator") }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...FORM_ROW_STYLES.container, width: "100%" }, children: [
                !currentUser?.isTwoFactorEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TWO_FA_STYLES.iconContainerInactive, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: twofaQRCodeSvg }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TWO_FA_STYLES.iconContainerActive, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: twofaQRCodeActiveSvg }) }),
                !currentUser?.isTwoFactorEnabled ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: () => {
                      setEditTwoFaOpen(true);
                    },
                    style: TWO_FA_STYLES.bindButton,
                    children: t("settings:account.bind")
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: () => {
                      setDelTwoFaOpen(true);
                    },
                    style: TWO_FA_STYLES.unbindButton,
                    children: t("settings:account.unbind")
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Form.Item,
            {
              label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: ACCOUNT_SETTINGS_STYLES.formLabel, children: t("settings:account.thirdPartyLogin") }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                    marginLeft: "1.9375rem"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: THIRD_PARTY_STYLES.row, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: GoogleLogomark, alt: "Google", style: THIRD_PARTY_STYLES.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoText, children: currentUser?.googleEmail || t("settings:account.google.account") }) }),
                      currentUser?.googleId === "" || currentUser?.googleId === void 0 || currentUser?.googleId === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.bindButton,
                          onClick: async () => {
                            const ret = await window.api.get("accessToken");
                            if (!ret.data) {
                              return;
                            }
                            const token = ret.data;
                            window.api.openExternal(
                              `https://beta.tgebrowser.com/api/auth/google/bind?token=${encodeURIComponent(String(token))}`
                            );
                          },
                          children: t("settings:account.bind")
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.unbindButton,
                          onClick: () => {
                            setDelGoogleOpen(true);
                          },
                          children: t("settings:account.unbind")
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: THIRD_PARTY_STYLES.row, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: GitHubLogomark, alt: "GitHub", style: THIRD_PARTY_STYLES.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoText, children: currentUser?.githubEmail || t("settings:account.github.account") }) }),
                      currentUser?.githubId === "" || currentUser?.githubId === void 0 || currentUser?.githubId === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.bindButton,
                          onClick: async () => {
                            const ret = await window.api.get("accessToken");
                            if (!ret.data) {
                              return;
                            }
                            const token = ret.data;
                            window.api.openExternal(
                              `https://beta.tgebrowser.com/api/auth/github/bind?token=${encodeURIComponent(String(token))}`
                            );
                          },
                          children: t("settings:account.bind")
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.unbindButton,
                          onClick: () => {
                            setDelGithubOpen(true);
                          },
                          children: t("settings:account.unbind")
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: THIRD_PARTY_STYLES.row, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FacebookLogomark, alt: "Facebook", style: THIRD_PARTY_STYLES.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoText, children: currentUser?.facebookEmail || t("settings:account.facebook.account") }) }),
                      currentUser?.facebookId === "" || currentUser?.facebookId === void 0 || currentUser?.facebookId === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.bindButton,
                          onClick: async () => {
                            const ret = await window.api.get("accessToken");
                            if (!ret.data) {
                              return;
                            }
                            const token = ret.data;
                            window.api.openExternal(
                              `https://beta.tgebrowser.com/api/auth/facebook/bind?token=${encodeURIComponent(String(token))}`
                            );
                          },
                          children: t("settings:account.bind")
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.unbindButton,
                          onClick: () => {
                            setDelFacebookOpen(true);
                          },
                          children: t("settings:account.unbind")
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: THIRD_PARTY_STYLES.row, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: WeChatLogomark, alt: "WeChat", style: THIRD_PARTY_STYLES.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: THIRD_PARTY_STYLES.infoText, children: currentUser?.wechatNickname || t("settings:account.wechat.account") }) }),
                      currentUser?.wechatUnionId === "" || currentUser?.wechatUnionId === void 0 || currentUser?.wechatUnionId === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.bindButton,
                          onClick: async () => {
                            try {
                              const ret = await window.api.get("accessToken");
                              if (!ret.data) {
                                showError(t("settings:account.getTokenFailed"));
                                return;
                              }
                              const token = ret.data;
                              if (!token) return;
                              await window.api?.openWechatLogin?.({
                                action: "bind",
                                token
                              });
                            } catch (error) {
                              console.error("打开微信绑定窗口失败:", error);
                              showError(t("settings:account.wechat.bindFailed"));
                            }
                          },
                          children: t("settings:account.bind")
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          style: THIRD_PARTY_STYLES.unbindButton,
                          onClick: () => {
                            setDelWechatOpen(true);
                          },
                          children: t("settings:account.unbind")
                        }
                      )
                    ] })
                  ]
                }
              )
            }
          )
        ]
      }
    ) }),
    editPassOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChangePasswordModal,
      {
        open: editPassOpen,
        onCancel: () => {
          setEditPassOpen(false);
          editform.resetFields();
        },
        onConfirm: handleEditPass,
        confirmLoading,
        form: editform,
        email: currentUser?.email,
        countdown,
        onSendCode: () => handleSendCode(editform.getFieldValue("email"), "resetPassword"),
        isRu
      }
    ),
    isEditPassOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(ReloginModal, { open: isEditPassOpen, onConfirm: logout$1, confirmLoading }),
    editTeamNameOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditTeamNameModal,
      {
        open: editTeamNameOpen,
        onCancel: () => {
          setEditTeamNameOpen(false);
          editTeamNameform.resetFields();
        },
        onConfirm: handleEditTeamName,
        confirmLoading,
        form: editTeamNameform
      }
    ),
    editEmailOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChangeEmailModal,
      {
        open: editEmailOpen,
        onCancel: () => {
          setEditEmailOpen(false);
          setCurrentStep(0);
          setIsFirstBindEmail(false);
          editEmailform.resetFields();
        },
        onConfirm: handleEmailConfirm,
        confirmLoading,
        form: editEmailform,
        currentStep,
        isFirstBindEmail,
        currentEmail: currentUser?.email,
        countdown,
        onSendCode: handleSendCode,
        onSendNewEmailCode: async () => {
          try {
            const email = editEmailform.getFieldValue("newEmail");
            if (!email) {
              showWarning(t("settings:account.enterEmailFirst"));
              return;
            }
            await editEmailform.validateFields(["newEmail"]);
            if (isFirstBindEmail) {
              await sendNewEmailCode({ email });
              showSuccess(t("settings:account.codeSent"));
              setCountdown(60);
            } else {
              handleSendCode(email, "verifyNewEmail");
            }
          } catch (error) {
            console.error("发送验证码失败:", error);
          }
        },
        isRu
      }
    ),
    editPhoneOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ChangePhoneModal,
      {
        open: editPhoneOpen,
        onCancel: () => {
          setEditPhoneOpen(false);
          editPhoneform.resetFields();
          setCurrentPhoneStep(0);
          setSavedCurrentPhoneCode("");
          setCountdown(0);
          setPhoneCountdown(0);
        },
        onConfirm: handlePhoneConfirm,
        confirmLoading,
        form: editPhoneform,
        currentPhoneStep,
        hasPhone: !!currentUser?.phone,
        currentPhone: currentUser?.phone || void 0,
        countdown,
        phoneCountdown,
        onSendCode: () => {
          document.getElementById("captcha-button-phone")?.click();
        },
        isRu
      }
    ),
    editTwoFaOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SetupTwoFaModal,
      {
        open: editTwoFaOpen,
        onCancel: () => {
          setOpt("");
          setEditTwoFaOpen(false);
          setCurrentStep(0);
        },
        onConfirm: handleTwoFaConfirm,
        confirmLoading,
        form: setupTwoFaform,
        currentStep,
        qrValue,
        opt,
        onOptChange: setOpt,
        countdown,
        onSendCode: () => {
          if (!currentUser?.email) {
            showWarning(t("settings:account.enterEmailFirst"));
            return;
          }
          handleSendCode(currentUser?.email, "enable2FA");
        },
        onPrevious: () => setCurrentStep(currentStep - 1),
        isRu,
        currentEmail: currentUser?.email || void 0
      }
    ),
    delTwoFaOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DisableTwoFaModal,
      {
        open: delTwoFaOpen,
        onCancel: () => {
          setDelTwoFaOpen(false);
          setDelTwoFaType("twofa");
        },
        onConfirm: handleDisableTwoFa,
        confirmLoading,
        delTwoFaType,
        onTypeChange: (type) => setDelTwoFaType(type),
        code: disabelTwoCode,
        onCodeChange: setDisabelTwoCode,
        countdown,
        onSendCode: () => {
          if (!currentUser?.email) {
            showError(t("settings:account.enterEmailFirst"));
            return;
          }
          handleSendCode(currentUser?.email, "verifyNewEmail");
        },
        isRu
      }
    ),
    delGoogleOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UnbindThirdPartyModal,
      {
        open: delGoogleOpen,
        onCancel: () => setDelGoogleOpen(false),
        onConfirm: togoogleUnbind,
        confirmLoading,
        type: "google"
      }
    ),
    delGithubOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UnbindThirdPartyModal,
      {
        open: delGithubOpen,
        onCancel: () => setDelGithubOpen(false),
        onConfirm: toGithubUnbind,
        confirmLoading,
        type: "github"
      }
    ),
    delFacebookOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UnbindThirdPartyModal,
      {
        open: delFacebookOpen,
        onCancel: () => setDelFacebookOpen(false),
        onConfirm: toFacebookUnbind,
        confirmLoading,
        type: "facebook"
      }
    ),
    delWechatOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UnbindThirdPartyModal,
      {
        open: delWechatOpen,
        onCancel: () => setDelWechatOpen(false),
        onConfirm: toWechatUnbind,
        confirmLoading,
        type: "wechat"
      }
    ),
    editPhoneOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(CaptchaA, { buttonId: "captcha-button-phone", onVerifySuccess: handlePhoneCaptchaSuccess })
  ] });
};
export {
  AccountSettings
};
