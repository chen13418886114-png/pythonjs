const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AccountSettings-DEOv6w6b.js","./react-dnd-vendor-BCI56p8z.js","./index-DIDChr1b.js","./index-DgIXfqbd.css","./index-B915llSv.js","./index-DX5guFs9.js","./useForm-CHF_kg3K.js","./row-D2UU9KGC.js","./zh_CN-Byg1xr3R.js","./index-DFa6Peb6.js","./index-cQfWzaKD.js","./isMobile-Cj7BSldQ.js","./QuestionCircleOutlined-q5hGNpZe.js","./index-DlUmoXKA.js","./index-L4f5pIW2.js","./BaseInput-CVRyrD1B.js","./SearchOutlined-DNuumYGQ.js","./index-WcdP_fil.js","./check-circle-error-D85NRuT9.js","./index-C9rME_Xj.js","./createForOfIteratorHelper-MjDjiuV1.js","./ReloadOutlined-Dfg0yij7.js","./index-BvCFar_K.js","./api-CntWKTuy.js","./Captch-Cs_KZsGW.js","./Refresh-BdB0rbOl.js","./GitHubLogomark-ArDGqhLO.js","./useSimpleMessage-B0HnD6Zi.js","./useWindowSize-DheuOPzX.js","./Search-A-BFSVa_eq.js","./index-D8Y4joI4.js","./useBubbleLock-CbkfmmyJ.js","./index-PVvyzL73.js","./index-BIHa3Eo2.js","./objectSpread2-6CgTJEm6.js","./index-CefheRKT.js","./Breadcrumb-CeHzzQqZ.js","./GlobalSettings-GwZ8j0t1.js","./unsavedChanges-BS_4OrS3.js","./index-D40Y-73q.js","./api-B2oM9QwQ.js","./Clear-Chj1u8V5.js","./index-NktsPs4f.js","./exclamation-circle-LQB1o5pt.js","./UpgradePrompt-Di8_Ito6.js","./UpgradePrompt-BKB_Q-yV.css","./Key-BbYxp2sC.js","./useAntdMessage-BZr4QI7b.js","./api-BMdjgl0_.js","./index-DEVh_icG.js","./CheckOutlined-D3cZG7v0.js","./index-CMrmgu8O.js","./ExclamationCircleOutlined-DZvQbaUt.js","./SaveOutlined-BYkuQPyC.js","./index-txMNv08l.js","./index-DQe4xLgO.js","./LocalSettings-Cc20SUVu.js","./progress-D1Q7e0aZ.js","./index-jWjBL2Ac.js","./UserAgreement-CJFpdO3k.js","./PrivacyPolicy-FClQwB-9.js","./purify.es-CkA_R0qX.js","./useLocalSettingsStore-BQFBuq7E.js","./NotifySettings-BY6P61vI.js"])))=>i.map(i=>d[i]);
import { b as useTranslation, d as useNavigate, a as useInitialState, y as useAccess, M as Modal, B as Button, aX as Loading, aY as sendEmailCode, aZ as deregister, l as logout, a_ as sendDeregisterPhoneCode, ax as __vitePreload } from "./index-DIDChr1b.js";
import { j as jsxRuntimeExports, r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
import { C as CaptchaA } from "./Captch-Cs_KZsGW.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useWindowSize } from "./useWindowSize-DheuOPzX.js";
import { S as SearchIcon } from "./Search-A-BFSVa_eq.js";
import { T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { D as Divider } from "./index-B915llSv.js";
import { R as Radio } from "./index-D8Y4joI4.js";
import { I as Input } from "./index-DlUmoXKA.js";
import { P as PageContainer } from "./index-PVvyzL73.js";
const QuitActiveSvg = "data:image/svg+xml,%3csvg%20width='14'%20height='15'%20viewBox='0%200%2014%2015'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_3642_19432)'%3e%3cpath%20d='M8.71787%201.6062C7.92011%201.60619%207.27709%201.60618%206.77136%201.67417C6.2463%201.74477%205.8042%201.89579%205.45309%202.24691C5.14688%202.55312%204.99215%202.92941%204.91093%203.37157C4.83201%203.80123%204.81691%204.32704%204.8134%204.95793C4.81206%205.19955%205.00684%205.39652%205.24846%205.39786C5.49008%205.39921%205.68704%205.20442%205.68839%204.9628C5.69194%204.32493%205.7085%203.8728%205.77153%203.52965C5.83227%203.19901%205.92979%203.00764%206.0718%202.86562C6.23325%202.70418%206.45992%202.59892%206.88795%202.54137C7.32857%202.48213%207.91256%202.4812%208.74988%202.4812H9.33321C10.1705%202.4812%2010.7545%202.48213%2011.1951%202.54137C11.6232%202.59892%2011.8498%202.70418%2012.0113%202.86562C12.1727%203.02707%2012.278%203.25374%2012.3355%203.68177C12.3948%204.12239%2012.3957%204.70638%2012.3957%205.5437V10.2104C12.3957%2011.0477%2012.3948%2011.6317%2012.3355%2012.0723C12.278%2012.5003%2012.1727%2012.727%2012.0113%2012.8884C11.8498%2013.0499%2011.6232%2013.1552%2011.1951%2013.2127C10.7545%2013.2719%2010.1705%2013.2729%209.33321%2013.2729H8.74988C7.91256%2013.2729%207.32857%2013.2719%206.88795%2013.2127C6.45992%2013.1552%206.23325%2013.0499%206.0718%2012.8884C5.92979%2012.7464%205.83227%2012.5551%205.77153%2012.2244C5.7085%2011.8813%205.69194%2011.4291%205.68839%2010.7913C5.68704%2010.5496%205.49008%2010.3549%205.24846%2010.3562C5.00684%2010.3576%204.81206%2010.5545%204.8134%2010.7961C4.81691%2011.427%204.83201%2011.9528%204.91093%2012.3825C4.99215%2012.8247%205.14688%2013.201%205.45309%2013.5072C5.8042%2013.8583%206.2463%2014.0093%206.77136%2014.0799C7.27709%2014.1479%207.92011%2014.1479%208.71787%2014.1479H9.36522C10.163%2014.1479%2010.806%2014.1479%2011.3117%2014.0799C11.8368%2014.0093%2012.2789%2013.8583%2012.63%2013.5072C12.9811%2013.156%2013.1321%2012.714%2013.2027%2012.1889C13.2707%2011.6832%2013.2707%2011.0401%2013.2707%2010.2424V5.5117C13.2707%204.71393%2013.2707%204.07091%2013.2027%203.56518C13.1321%203.04012%2012.9811%202.59802%2012.63%202.24691C12.2789%201.89579%2011.8368%201.74477%2011.3117%201.67417C10.806%201.60618%2010.163%201.60619%209.36523%201.6062H8.71787Z'%20fill='%235050FA'/%3e%3cpath%20d='M1.16699%207.43897C0.925367%207.43897%200.729492%207.63484%200.729492%207.87647C0.729492%208.11809%200.925368%208.31397%201.16699%208.31397L8.15098%208.31397L7.00727%209.29429C6.82382%209.45154%206.80257%209.72773%206.95982%209.91119C7.11706%2010.0946%207.39326%2010.1159%207.57671%209.95864L9.61838%208.20864C9.71535%208.12552%209.77116%208.00418%209.77116%207.87647C9.77116%207.74875%209.71535%207.62741%209.61838%207.54429L7.57671%205.79429C7.39326%205.63704%207.11706%205.65829%206.95982%205.84174C6.80257%206.0252%206.82382%206.30139%207.00727%206.45864L8.15098%207.43897L1.16699%207.43897Z'%20fill='%235050FA'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3642_19432'%3e%3crect%20width='14'%20height='14'%20fill='white'%20transform='translate(0%200.876953)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const QuitSvg = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_3642_20527)'%3e%3cpath%20d='M8.71787%200.729248C7.92011%200.729237%207.27709%200.729227%206.77136%200.797221C6.2463%200.867813%205.8042%201.01883%205.45309%201.36995C5.14688%201.67616%204.99215%202.05246%204.91093%202.49462C4.83201%202.92428%204.81691%203.45009%204.8134%204.08098C4.81206%204.3226%205.00684%204.51956%205.24846%204.52091C5.49008%204.52225%205.68704%204.32747%205.68839%204.08585C5.69194%203.44798%205.7085%202.99585%205.77153%202.6527C5.83227%202.32206%205.92979%202.13069%206.0718%201.98867C6.23325%201.82723%206.45992%201.72197%206.88795%201.66442C7.32857%201.60518%207.91256%201.60425%208.74988%201.60425H9.33321C10.1705%201.60425%2010.7545%201.60518%2011.1951%201.66442C11.6232%201.72197%2011.8498%201.82723%2012.0113%201.98867C12.1727%202.15012%2012.278%202.37678%2012.3355%202.80482C12.3948%203.24544%2012.3957%203.82942%2012.3957%204.66675V9.33342C12.3957%2010.1707%2012.3948%2010.7547%2012.3355%2011.1953C12.278%2011.6234%2012.1727%2011.85%2012.0113%2012.0115C11.8498%2012.1729%2011.6232%2012.2782%2011.1951%2012.3357C10.7545%2012.395%2010.1705%2012.3959%209.33321%2012.3959H8.74988C7.91256%2012.3959%207.32857%2012.395%206.88795%2012.3357C6.45992%2012.2782%206.23325%2012.1729%206.0718%2012.0115C5.92979%2011.8695%205.83227%2011.6781%205.77153%2011.3475C5.7085%2011.0043%205.69194%2010.5522%205.68839%209.91431C5.68704%209.67269%205.49008%209.47791%205.24846%209.47926C5.00684%209.4806%204.81206%209.67756%204.8134%209.91918C4.81691%2010.5501%204.83201%2011.0759%204.91093%2011.5055C4.99215%2011.9477%205.14688%2012.324%205.45309%2012.6302C5.8042%2012.9813%206.2463%2013.1324%206.77136%2013.2029C7.27709%2013.2709%207.92011%2013.2709%208.71787%2013.2709H9.36522C10.163%2013.2709%2010.806%2013.2709%2011.3117%2013.2029C11.8368%2013.1324%2012.2789%2012.9813%2012.63%2012.6302C12.9811%2012.2791%2013.1321%2011.837%2013.2027%2011.3119C13.2707%2010.8062%2013.2707%2010.1632%2013.2707%209.36542V4.63474C13.2707%203.83698%2013.2707%203.19396%2013.2027%202.68823C13.1321%202.16316%2012.9811%201.72107%2012.63%201.36995C12.2789%201.01883%2011.8368%200.867813%2011.3117%200.797221C10.806%200.729227%2010.163%200.729237%209.36523%200.729248H8.71787Z'%20fill='%23101113'/%3e%3cpath%20d='M1.16699%206.56201C0.925367%206.56201%200.729492%206.75789%200.729492%206.99951C0.729492%207.24114%200.925368%207.43701%201.16699%207.43701L8.15098%207.43701L7.00727%208.41734C6.82382%208.57458%206.80257%208.85078%206.95982%209.03423C7.11706%209.21769%207.39326%209.23893%207.57671%209.08169L9.61838%207.33169C9.71535%207.24857%209.77116%207.12723%209.77116%206.99951C9.77116%206.8718%209.71535%206.75045%209.61838%206.66734L7.57671%204.91734C7.39326%204.76009%207.11706%204.78134%206.95982%204.96479C6.80257%205.14825%206.82382%205.42444%207.00727%205.58169L8.15098%206.56201L1.16699%206.56201Z'%20fill='%23101113'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3642_20527'%3e%3crect%20width='14'%20height='14'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const QuitIcon = ({
  active = false,
  className,
  style,
  size = 16,
  color,
  onClick
}) => {
  const iconStyle = {
    width: size,
    height: size,
    color,
    cursor: onClick ? "pointer" : "default",
    ...style
  };
  if (active) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuitActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: QuitSvg, className, style: iconStyle, onClick });
};
const StopCircleActiveSvg = "data:image/svg+xml,%3csvg%20width='14'%20height='15'%20viewBox='0%200%2014%2015'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.99935%2013.7104C10.221%2013.7104%2012.8327%2011.0987%2012.8327%207.87703C12.8327%204.65537%2010.221%202.0437%206.99935%202.0437C3.77769%202.0437%201.16602%204.65537%201.16602%207.87703C1.16602%2011.0987%203.77769%2013.7104%206.99935%2013.7104ZM5.00772%205.88541C4.66602%206.22712%204.66602%206.77709%204.66602%207.87703C4.66602%208.97698%204.66602%209.52695%205.00772%209.86866C5.34943%2010.2104%205.89941%2010.2104%206.99935%2010.2104C8.09929%2010.2104%208.64926%2010.2104%208.99097%209.86866C9.33268%209.52695%209.33268%208.97698%209.33268%207.87703C9.33268%206.77709%209.33268%206.22712%208.99097%205.88541C8.64926%205.5437%208.09929%205.5437%206.99935%205.5437C5.89941%205.5437%205.34943%205.5437%205.00772%205.88541Z'%20fill='white'/%3e%3c/svg%3e";
const StopCircleSvg = "data:image/svg+xml,%3csvg%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.99984%2012.8334C10.2215%2012.8334%2012.8332%2010.2217%2012.8332%207.00008C12.8332%203.77842%2010.2215%201.16675%206.99984%201.16675C3.77818%201.16675%201.1665%203.77842%201.1665%207.00008C1.1665%2010.2217%203.77818%2012.8334%206.99984%2012.8334ZM5.00821%205.00846C4.6665%205.35017%204.6665%205.90014%204.6665%207.00008C4.6665%208.10003%204.6665%208.65%205.00821%208.99171C5.34992%209.33341%205.89989%209.33341%206.99984%209.33341C8.09978%209.33341%208.64975%209.33341%208.99146%208.99171C9.33317%208.65%209.33317%208.10003%209.33317%207.00008C9.33317%205.90014%209.33317%205.35017%208.99146%205.00846C8.64975%204.66675%208.09978%204.66675%206.99984%204.66675C5.89989%204.66675%205.34992%204.66675%205.00821%205.00846Z'%20fill='%23ED003F'/%3e%3c/svg%3e";
const StopCircleIcon = ({
  active = false,
  className,
  style,
  size = 16,
  color,
  onClick
}) => {
  const iconStyle = {
    width: size,
    height: size,
    color,
    cursor: onClick ? "pointer" : "default",
    ...style
  };
  if (active) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: StopCircleActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: StopCircleSvg, className, style: iconStyle, onClick });
};
const tabTitle = "_tabTitle_1bdaq_1";
const styles = {
  tabTitle
};
const UnionError = "data:image/svg+xml,%3csvg%20width='24'%20height='25'%20viewBox='0%200%2024%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.6443%208.19573C16.6443%208.07787%2016.5478%207.98145%2016.43%207.98145L14.6621%207.98948L11.9996%2011.1636L9.3398%207.99216L7.56927%207.98412C7.45141%207.98412%207.35498%208.07787%207.35498%208.19841C7.35498%208.2493%207.37373%208.29752%207.40587%208.3377L10.8907%2012.4895L7.40587%2016.6386C7.37351%2016.6778%207.35555%2016.727%207.35498%2016.7779C7.35498%2016.8957%207.45141%2016.9922%207.56927%2016.9922L9.3398%2016.9841L11.9996%2013.81L14.6594%2016.9814L16.4273%2016.9895C16.5452%2016.9895%2016.6416%2016.8957%2016.6416%2016.7752C16.6416%2016.7243%2016.6228%2016.6761%2016.5907%2016.6359L13.1112%2012.4868L16.5961%208.33502C16.6282%208.29752%2016.6443%208.24662%2016.6443%208.19573Z'%20fill='%23FF3D71'/%3e%3cpath%20d='M12%200.431641C5.37321%200.431641%200%205.80485%200%2012.4316C0%2019.0584%205.37321%2024.4316%2012%2024.4316C18.6268%2024.4316%2024%2019.0584%2024%2012.4316C24%205.80485%2018.6268%200.431641%2012%200.431641ZM12%2022.3959C6.49821%2022.3959%202.03571%2017.9334%202.03571%2012.4316C2.03571%206.92986%206.49821%202.46736%2012%202.46736C17.5018%202.46736%2021.9643%206.92986%2021.9643%2012.4316C21.9643%2017.9334%2017.5018%2022.3959%2012%2022.3959Z'%20fill='%23FF3D71'/%3e%3c/svg%3e";
const pasteSimulationTip = "" + new URL("tip.9c1978e9-DTEVRI1q.png", import.meta.url).href;
const FONT_STYLES = {
  // 正文
  bodyText: {
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const SIDEBAR_STYLES = {
  // 侧边栏容器
  container: {
    display: "flex",
    width: "18.875rem",
    // 302px
    paddingRight: "0.625rem",
    // 10px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    flexShrink: 0,
    borderRight: "1px solid rgba(0, 0, 0, 0.10)"
  },
  // 菜单项
  menuItem: {
    display: "flex",
    height: "3rem",
    // 48px
    padding: "0.625rem 1.25rem",
    // 10px 20px
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    cursor: "pointer"
  },
  // 菜单项文本
  menuItemText: {
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 菜单项激活状态
  menuItemActive: {
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--White, #FFF)"
  },
  // 菜单项默认状态
  menuItemDefault: {
    background: "transparent",
    color: "var(--Basic_light-6, #2E3A59)"
  }
};
const CONTAINER_STYLES = {
  // 设置页面主容器
  main: {
    display: "flex",
    width: "100%",
    padding: "0.625rem 1.25rem 1.875rem 0",
    // 10px 20px 30px 0
    alignItems: "stretch",
    gap: "1.5rem",
    // 24px
    overflow: "hidden"
  }
};
const ACCOUNT_SETTINGS_STYLES = {
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "0.9375rem 0.625rem 0.625rem 0",
    // 15px 10px 10px 0
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单标签
  formLabel: {
    textAlign: "left",
    width: "9.375rem",
    // 150px
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 输入框
  input: {
    width: "16.875rem",
    // 270px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 38
  },
  // 只读输入框
  inputReadonly: {
    width: "16.875rem",
    // 270px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)",
    height: 40
  },
  // 操作按钮
  actionButton: {
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #C5C5C5",
    background: "var(--Basic_light-0)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  }
};
const THIRD_PARTY_STYLES = {
  // 第三方登录行
  row: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem"
    // 12px
  },
  // 第三方登录图标
  icon: {
    width: "1.5rem",
    // 24px
    height: "1.5rem"
    // 24px
  },
  // 第三方登录信息容器
  infoContainer: {
    display: "flex",
    height: "2rem",
    // 32px
    padding: "0.125rem 0.625rem",
    // 2px 10px
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)",
    minWidth: "12.5rem"
    // 200px
  },
  // 第三方登录信息文本
  infoText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 绑定按钮
  bindButton: {
    height: 32,
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 解绑按钮
  unbindButton: {
    height: 32,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #F00",
    background: "var(--Basic_light-0)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Danger-6, #ED003F)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  }
};
const TWO_FA_STYLES = {
  // 图标容器 - 未启用
  iconContainerInactive: {
    display: "flex",
    padding: "0.25rem",
    // 4px
    alignItems: "center",
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)",
    height: 32,
    width: 32
  },
  // 图标容器 - 已启用
  iconContainerActive: {
    display: "flex",
    padding: "0.25rem",
    // 4px
    alignItems: "center",
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-25, #EDEDFF)",
    height: 32,
    width: 32
  },
  // 绑定按钮
  bindButton: {
    height: 32,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #C5C5C5",
    background: "var(--Basic_light-0)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 解绑按钮
  unbindButton: {
    height: 32,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid #F00",
    background: "var(--Basic_light-0)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    color: "var(--Danger-6, #ED003F)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  }
};
const FORM_ROW_STYLES = {
  // 表单行容器
  container: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    marginLeft: "1.9375rem"
    // 31px
  },
  // 图标按钮
  iconButton: {
    width: "1.25rem",
    // 20px
    height: "1.25rem",
    // 20px
    cursor: "pointer"
  },
  // 刷新图标
  refreshIcon: {
    width: "1rem",
    // 16px
    height: "1rem",
    // 16px
    objectFit: "contain",
    verticalAlign: "middle"
  }
};
const SETTING_ITEM_STYLES = {
  // 设置项标签（16px 加粗）
  label: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 设置项值（16px 普通）
  value: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const PAGE_HEADER_STYLES = {
  // 页面标题
  title: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1.625rem",
    // 26px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "2rem"
    // 32px
  },
  // 操作区容器
  extraContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 搜索输入框
  searchInput: {
    width: "16.875rem",
    // 270px
    height: 36,
    borderRadius: "0.375rem"
    // 6px
  },
  // 操作按钮
  actionButton: {
    height: 36,
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 危险操作按钮
  dangerButton: {
    border: "1px solid var(--Dust-Red-3, #FFA39E)",
    color: "var(--Dust-Red-6, #F5222D)",
    background: "var(--Dust-Red-1, #FFF1F0)",
    borderRadius: "0.375rem",
    // 6px
    height: 36,
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  }
};
const MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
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
  // 确认按钮（危险）
  dangerConfirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Danger-6, #ED003F)",
    background: "var(--Danger-6, #ED003F)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 警告框
  warningBox: {
    display: "flex",
    padding: "0.625rem 0.75rem",
    // 10px 12px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Danger-5, #FF708D)",
    background: "var(--Danger-1, #FFF2F2)"
  },
  // 警告标题行
  warningTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告标题文本
  warningTitle: {
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 警告详情容器
  warningDetailContainer: {
    display: "flex",
    paddingLeft: "2.25rem",
    // 36px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告详情文本
  warningDetail: {
    flex: "1 0 0",
    color: "var(--Basic_light-8, #192038)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 表单区域
  formArea: {
    display: "flex",
    padding: "0 0.625rem",
    // 0 10px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 验证方式选择区
  verifyMethodArea: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    // 12px
    alignSelf: "stretch"
  },
  // 链接按钮
  linkButton: {
    padding: 0,
    height: "auto",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 验证码输入容器
  codeInputContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.9375rem",
    // 15px
    alignSelf: "stretch"
  },
  // 验证码输入框
  codeInput: {
    width: "3rem",
    // 48px
    height: "3rem",
    // 48px
    textAlign: "center",
    fontSize: "1.5rem",
    // 24px
    borderRadius: "0.5625rem",
    // 9px
    background: "var(--Basic_light-0, #FFF)",
    outline: "none",
    transition: "border-color 0.3s, box-shadow 0.3s"
  },
  // 验证码输入框 - 激活状态
  codeInputActive: {
    border: "1.5px solid var(--Primary-6, #36F)",
    boxShadow: "0 0 0 0.125rem rgba(51, 102, 255, 0.20)"
    // 0 0 0 2px
  },
  // 验证码输入框 - 默认状态
  codeInputDefault: {
    border: "1.5px solid var(--Basic_light-4, #C5CEE0)",
    boxShadow: "none"
  }
};
const END_TO_END_STYLES = {
  // 区块标题
  sectionTitle: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 区块容器
  sectionContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    width: "100%",
    padding: "1rem 1.25rem",
    // 16px 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-0)"
  },
  // 卡片内容行
  cardContentRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    alignSelf: "stretch"
  },
  // 卡片信息列
  cardInfoColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片描述
  cardDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 操作按钮
  actionButton: {
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0px 0px 0px 2px
    padding: "0.5rem 1rem",
    // 8px 16px
    display: "flex",
    alignItems: "center",
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 分隔行
  dividerRow: {
    display: "flex",
    paddingTop: "0.625rem",
    // 10px
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    alignSelf: "stretch",
    borderTop: "1px solid rgba(0, 0, 0, 0.10)"
  },
  // 信息列
  infoColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 信息标题行
  infoTitleRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    alignSelf: "stretch"
  },
  // 链接文本
  linkText: {
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    cursor: "pointer"
  }
};
const END_TO_END_MODAL_STYLES = {
  // Modal 内容容器
  contentContainer: {
    display: "flex",
    padding: "1rem 4.25rem",
    // 16px 68px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 空状态容器
  emptyStateContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2.25rem",
    // 36px
    zIndex: 10,
    backgroundColor: "white"
  },
  // 空状态文本容器
  emptyStateTextContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 空状态标题
  emptyStateTitle: {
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
  // 空状态描述
  emptyStateDescription: {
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
  // 密钥显示容器
  keyDisplayContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 密钥显示标题
  keyDisplayTitle: {
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1.25rem",
    // 20px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.75rem",
    // 28px
    width: "100%"
  },
  // 密钥框
  keyBox: {
    display: "flex",
    padding: "1.75rem 0",
    // 28px 0
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "1rem",
    // 16px
    alignSelf: "stretch",
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid var(--Basic_light-3, #E4E9F2)",
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 密钥文本
  keyText: {
    alignSelf: "stretch",
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 复制按钮
  copyButton: {
    display: "flex",
    width: "9.75rem",
    // 156px
    padding: "0.4375rem 1rem",
    // 7px 16px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.375rem",
    // 6px
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 身份验证 Modal 内容
  authModalContent: {
    display: "flex",
    padding: "2.25rem 2.5rem",
    // 36px 40px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 身份验证表单容器
  authFormContainer: {
    display: "flex",
    padding: "1.5rem 3rem 1.5rem 1.5rem",
    // 24px 48px 24px 24px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.75rem",
    // 12px
    alignSelf: "stretch"
  },
  // 身份验证标题容器
  authTitleContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem"
    // 10px
  },
  // 身份验证标题
  authTitle: {
    color: "var(--app-text-primary)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 身份验证描述
  authDescription: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 身份验证输入行
  authInputRow: {
    display: "flex",
    alignItems: "center",
    alignSelf: "stretch"
  },
  // 身份验证标签容器
  authLabelContainer: {
    display: "flex",
    width: "6.25rem",
    // 100px
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 身份验证标签
  authLabel: {
    width: "6.25rem",
    // 100px
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 身份验证输入容器
  authInputContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    flex: "1 0 0"
  },
  // 验证码输入组
  codeInputGroup: {
    width: "23.8125rem",
    // 381px
    height: 38
  },
  // 验证码输入框
  codeInput: {
    width: "70%",
    height: 38
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "30%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  }
};
const SETUP_TWO_FA_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 上一步按钮
  previousButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "2.25rem 2.5rem",
    // 36px 40px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 步骤容器
  stepContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 步骤0 - 外层容器
  step0OuterContainer: {
    display: "flex",
    padding: "0 1.5rem",
    // 0 24px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 步骤0 - 内层容器
  step0InnerContainer: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 表单输入框
  formInput: {
    width: 313,
    height: 38,
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 验证码容器
  verificationCodeContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    marginTop: "0.3125rem"
    // 5px
  },
  // 验证码提示文本
  verificationCodeHint: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 验证码输入组
  verificationCodeInputGroup: {
    width: 313,
    height: 38
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "40%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    padding: "0.5rem 0.25rem"
    // 8px 4px
  },
  // 步骤1 - 容器
  step1Container: {
    display: "flex",
    padding: "1.25rem 0",
    // 20px 0
    flexDirection: "column",
    alignItems: "center",
    gap: "1.375rem",
    // 22px
    alignSelf: "stretch"
  },
  // 扫码提示文本
  scanHintText: {
    alignSelf: "stretch",
    color: "var(--app-text-primary)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 无法扫码文本
  cannotScanText: {
    alignSelf: "stretch",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 推荐验证器容器
  authenticatorContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    alignSelf: "stretch",
    borderRadius: "0.75rem",
    // 12px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 推荐验证器标题行
  authenticatorTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 推荐验证器标题
  authenticatorTitle: {
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 获取帮助链接
  getHelpLink: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 验证器列表
  authenticatorList: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    // 24px
    alignSelf: "stretch"
  },
  // 验证器项
  authenticatorItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 验证器箭头
  authenticatorArrow: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.75rem",
    // 12px
    fontWeight: 500,
    lineHeight: "100%"
  },
  // 验证器名称
  authenticatorName: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 500,
    lineHeight: "1.375rem"
    // 22px
  },
  // 步骤2 - 容器
  step2Container: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 步骤2 - 输入行
  step2InputRow: {
    display: "flex",
    alignItems: "center",
    alignSelf: "stretch"
  },
  // 步骤2 - 标签容器
  step2LabelContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 必填星号
  requiredStar: {
    flexShrink: 0,
    color: "var(--Danger-6, #ED003F)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 步骤2 - 标签
  step2Label: {
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 步骤2 - 输入框
  step2Input: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    width: 409,
    height: 38
  }
};
const SYSTEM_ERROR_SETTING_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 内容卡片
  contentCard: {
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
  // 描述文本
  descText: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 上传按钮
  uploadButton: {
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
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
  // 上传图标
  uploadIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  },
  // Modal 取消按钮
  cancelButton: {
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
  // Modal 确认按钮
  confirmButton: {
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
  // Modal 内容容器
  modalContent: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 成功提示容器
  successContainer: {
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
    border: "1px solid var(--success-5, #51F0B0)",
    background: "var(--success-1, #EDFFF3)"
  },
  // 警告提示容器
  warningContainer: {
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
    border: "1px solid var(--warning-5, #FFD93D)",
    background: "var(--warning-1, #FFF8E6)"
  },
  // 提示标题行
  alertTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 提示标题文本
  alertTitleText: {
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
  // 提示内容行
  alertContentRow: {
    display: "flex",
    paddingLeft: "2.25rem",
    // 36px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 提示内容文本
  alertContentText: {
    flex: "1 0 0",
    color: "var(--Basic_light-8, #192038)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  }
};
const CHANGE_EMAIL_MODAL_STYLES = {
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0px 2px 0px 0px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.125rem 1.25rem",
    // 18px 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 提示文本
  hintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 验证码容器
  codeContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    marginTop: 5
  },
  // 验证码提示文本
  codeHintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "40%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    padding: "0.5rem 0.25rem"
    // 8px 4px
  },
  // 成功容器
  successContainer: {
    display: "flex",
    padding: "3rem 3rem 1.5rem 3rem",
    // 48px 48px 24px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  }
};
const DISABLE_TWO_FA_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "#FFF",
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "2.25rem 2.5rem",
    // 36px 40px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.75rem",
    // 12px
    alignSelf: "stretch"
  },
  // 表单行
  formRow: {
    display: "flex",
    alignItems: "flex-start",
    alignSelf: "stretch"
  },
  // 标签容器
  labelContainer: {
    display: "flex",
    width: "6.25rem",
    // 100px
    padding: "0.5rem 0",
    // 8px 0
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 标签容器（俄语）
  labelContainerRu: {
    display: "flex",
    width: "7.5rem",
    // 120px
    padding: "0.5rem 0",
    // 8px 0
    justifyContent: "center",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 必填标记
  requiredMark: {
    color: "var(--Danger-6, #ED003F)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 标签文本
  labelText: {
    width: "6.25rem",
    // 100px
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 标签文本（俄语）
  labelTextRu: {
    width: "7.5rem",
    // 120px
    flexShrink: 0,
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 输入容器
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    flex: "1 0 0"
  },
  // 输入框
  input: {
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    height: 38,
    width: "25.5625rem"
    // 409px
  },
  // 切换链接
  switchLink: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    cursor: "pointer"
  },
  // 验证码输入组
  codeInputGroup: {
    width: "25.5625rem",
    // 409px
    height: 38
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "40%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)"
  }
};
const URL_MANAGEMENT_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    marginBottom: "1rem"
    // 16px
  },
  // 开关容器
  switchContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)",
    marginBottom: "1rem"
    // 16px
  },
  // 开关标题
  switchTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 开关描述
  switchDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    marginTop: "0.25rem"
    // 4px
  },
  // 配置容器
  configContainer: {
    padding: "1.25rem",
    // 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 配置标题
  configTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    marginBottom: "0.75rem"
    // 12px
  },
  // 配置提示
  configTip: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "0.8125rem",
    // 13px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.25rem",
    // 20px
    marginBottom: "0.75rem"
    // 12px
  },
  // 文本域
  textArea: {
    marginBottom: "1rem",
    // 16px
    fontFamily: "monospace",
    fontSize: "0.875rem"
    // 14px
  },
  // URL 列表容器
  urlListContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    // 8px
    padding: "0.75rem",
    // 12px
    borderRadius: "0.375rem",
    // 6px
    background: "var(--White, #FFF)",
    minHeight: "3.125rem"
    // 50px
  },
  // URL 标签
  urlTag: {
    padding: "0.375rem 0.75rem",
    // 6px 12px
    fontSize: "0.875rem",
    // 14px
    lineHeight: "1.25rem",
    // 20px
    borderRadius: "0.25rem"
    // 4px
  },
  // 空状态
  emptyState: {
    padding: "1.25rem",
    // 20px
    textAlign: "center",
    color: "var(--Basic_light-5, #8F9BB3)",
    fontSize: "0.875rem",
    // 14px
    background: "var(--White, #FFF)",
    borderRadius: "0.375rem"
    // 6px
  },
  // 保存提示容器
  saveWarningContainer: {
    marginTop: "1rem",
    // 16px
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "#FFF7E6",
    border: "1px solid #FFD591",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }
};
const DATA_SYNC_SETTING_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1.25rem"
    // 20px
  },
  // 卡片容器带上边距
  cardContainerWithMargin: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1.25rem",
    // 20px
    marginTop: "1.25rem"
    // 20px
  },
  // 卡片
  card: {
    flex: "0 0 calc(50% - 0.625rem)",
    // calc(50% - 10px)
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)",
    boxSizing: "border-box"
  },
  // 卡片内容
  cardContent: {
    flex: 1
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片描述
  cardDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const CHANGE_PHONE_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.125rem 1.25rem",
    // 18px 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 提示文本
  hintText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 输入框
  input: {
    width: 409,
    height: 38,
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 输入框（可编辑）
  inputEditable: {
    width: 409,
    height: 38
  },
  // 必填星号
  requiredStar: {
    color: "#ff4d4f",
    marginLeft: "0.25rem"
    // 4px
  },
  // 验证码输入组
  codeInputGroup: {
    width: 409,
    height: 38
  },
  // 验证码输入框
  codeInput: {
    width: "60%",
    height: 38
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "40%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    padding: "0.5rem 0.25rem"
    // 8px 4px
  },
  // 完成步骤容器
  completeContainer: {
    display: "flex",
    padding: "3rem 3rem 1.5rem 3rem",
    // 48px 48px 24px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  }
};
const NOTIFY_SETTINGS_STYLES = {
  // 主容器
  container: {
    display: "flex",
    padding: "1.875rem 1.25rem 1.875rem 1.875rem",
    // 30px 20px 30px 30px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.5rem",
    // 24px
    alignSelf: "stretch"
  },
  // 内部容器
  innerContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    alignSelf: "stretch"
  },
  // 标题
  title: {
    color: "var(--Basic_light-5, #8F9BB3)",
    textAlign: "center",
    fontFamily: "PingFang SC",
    fontSize: "1.25rem",
    // 20px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.75rem"
    // 28px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    alignSelf: "stretch",
    borderRadius: "0.75rem",
    // 12px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片行
  cardRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 卡片
  card: {
    display: "flex",
    padding: "1rem 1.25rem",
    // 16px 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    flex: "1 0 0",
    alignSelf: "stretch",
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-0)"
  },
  // 卡片内容
  cardContent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "stretch"
  },
  // 卡片文本容器
  cardTextContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片描述
  cardDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 开关容器
  switchContainer: {
    display: "flex",
    alignItems: "center",
    height: "100%"
  },
  // 开关容器（带上边距）
  switchContainerWithMargin: {
    display: "flex",
    alignItems: "center",
    height: "100%",
    marginTop: "1.5625rem"
    // 25px
  }
};
const CLEAR_CLOUD_DATA_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片描述
  cardDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 清除按钮
  clearButton: {
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
    padding: "0.5rem 1rem",
    // 8px 16px
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    // 8px
    height: 42,
    color: "var(--Basic_light-6, #2E3A59)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 清除图标
  clearIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  },
  // Modal 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // Modal 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0 0.3125rem 0"
    // 5px 0 5px 0
  }
};
const PASTE_SIMULATION_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题行
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 提示容器
  tooltipContainer: {
    display: "flex",
    padding: "0.5rem",
    // 8px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
    // 8px
    width: 477
  },
  // 提示标题
  tooltipTitle: {
    alignSelf: "stretch",
    color: "#FFF",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 提示内容
  tooltipContent: {
    alignSelf: "stretch",
    color: "#FFF",
    textAlign: "left",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  },
  // 提示图片
  tooltipImage: {
    height: "16.7630625rem",
    alignSelf: "stretch",
    aspectRatio: "461.00/268.21",
    borderRadius: "0.25rem",
    backgroundImage: `url(${pasteSimulationTip})`,
    backgroundPosition: "50%",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundColor: "lightgray"
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    justifyContent: "space-between",
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)",
    width: "100%",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem"
    // 16px
  },
  // 开关行
  switchRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    alignSelf: "stretch"
  },
  // 开关标签容器
  switchLabelContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 开关标签
  switchLabel: {
    alignSelf: "stretch",
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 延迟行
  delayRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.875rem"
    // 14px
  },
  // 延迟标签
  delayLabel: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  }
};
const CHANGE_PASSWORD_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0 2px 0 0
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0"
    // 5px 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "0 2.5rem",
    // 0 40px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 表单容器
  formContainer: {
    display: "flex",
    padding: "3rem 4.5rem 3rem 3rem",
    // 48px 72px 48px 48px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.25rem",
    // 36px
    alignSelf: "stretch"
  },
  // 必填星号
  requiredStar: {
    color: "#ff4d4f",
    marginLeft: "0.25rem"
    // 4px
  },
  // 输入框
  input: {
    width: 400,
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)"
  },
  // 输入框（禁用）
  inputDisabled: {
    width: 400,
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 验证码输入组
  codeInputGroup: {
    width: 409,
    height: 38
  },
  // 验证码输入框
  codeInput: {
    width: "60%",
    height: 38
  },
  // 发送验证码按钮
  sendCodeButton: {
    width: "40%",
    height: 38,
    borderLeft: "1px solid var(--Basic_light-4, #C5CEE0)",
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem",
    // 22px
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    padding: "0.5rem 0.25rem"
    // 8px 4px
  }
};
const ACCOUNT_SECURITY_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 标题行
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    marginBottom: "0.9375rem",
    // 15px
    flexWrap: "wrap"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 警告文本
  warningText: {
    color: "var(--warning-6, #FA0)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签（主要）
  optionLabelPrimary: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 选项标签（次要）
  optionLabelSecondary: {
    marginLeft: "0.3125rem",
    // 5px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const LINE_SWITCH_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题行
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 描述文本
  descText: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    width: "100%",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签容器
  optionLabelContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签文本
  optionLabelText: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 警告延迟文本
  warningLatency: {
    color: "var(--warning-5, #FF944D)",
    fontFamily: "Roboto",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem"
    // 24px
  },
  // 成功延迟文本
  successLatency: {
    color: "var(--success-5, #00C87F)",
    fontFamily: "Roboto",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "1.5rem"
    // 24px
  }
};
const CONSOLE_MESSAGE_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片行
  cardRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 卡片
  card: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1rem",
    // 16px
    flex: "1 0 0",
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片内容
  cardContent: {
    display: "flex",
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    alignSelf: "stretch"
  },
  // 卡片内部容器
  cardInner: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0",
    alignSelf: "stretch"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 值容器
  valueContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.375rem"
    // 6px
  },
  // 值文本
  valueText: {
    color: "var(--warning-6, #FA0)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 复制图标
  copyIcon: {
    cursor: "pointer"
  }
};
const VERSION_SETTING_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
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
  // 卡片内容
  cardContent: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 版本号
  versionNumber: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 版本状态
  versionStatus: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem"
    // 22px
  },
  // 更新按钮
  updateButton: {
    borderRadius: "0.625rem",
    // 10px
    border: "1px solid #C5C5C5",
    background: "var(--White, #FFF)",
    boxShadow: "0 0 0 0.125rem rgba(217, 217, 218, 0.25)",
    // 0 0 0 2px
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
  // 更新图标
  updateIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  }
};
const LOCAL_NETWORK_CHECK_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0",
    width: "100%"
  },
  // 标题容器
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "0.25rem",
    // 4px
    width: "100%"
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    width: "100%",
    padding: "0.625rem 1.25rem 1.25rem 1.25rem",
    // 10px 20px 20px 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片头部行
  cardHeaderRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    alignSelf: "stretch"
  },
  // 卡片标题
  cardTitle: {
    flex: "1 0 0",
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 检测按钮
  checkButton: {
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
  // 检测按钮图标
  checkButtonIcon: {
    width: "1.25rem",
    // 20px
    height: "1.25rem"
    // 20px
  }
};
const RELOGIN_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0"
    // 5px 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告框
  warningBox: {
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
    border: "1px solid var(--Danger-5, #FF708D)",
    background: "var(--Danger-1, #FFF2F2)"
  },
  // 警告标题行
  warningTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告标题文本
  warningTitleText: {
    flex: "1 0 0",
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 警告内容容器
  warningContentContainer: {
    display: "flex",
    paddingLeft: "2.25rem",
    // 36px
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 警告内容文本
  warningContentText: {
    flex: "1 0 0",
    color: "var(--Basic_light-8, #192038)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontWeight: 400,
    lineHeight: "1.375rem"
    // 22px
  }
};
const AUTHORIZED_METHOD_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 内容描述
  contentDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 警告文本
  warningText: {
    color: "var(--warning-6, #FA0)",
    fontFamily: "PingFang SC",
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.375rem",
    // 22px
    marginBottom: "0.9375rem"
    // 15px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签（主要）
  optionLabelPrimary: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 选项标签（次要）
  optionLabelSecondary: {
    marginLeft: "0.3125rem",
    // 5px
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const BROWSER_START_PAGE_STYLES = {
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 描述文本
  description: {
    color: "var(--Basic_light-5, #8F9BB3)",
    fontFamily: '"PingFang SC"',
    fontSize: "0.875rem",
    // 14px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.625rem"
    // 26px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1.25rem",
    // 16px 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 头部行
  headerRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    // 12px
    marginBottom: "0.9375rem",
    // 15px
    flexWrap: "wrap"
  },
  // 头部标题
  headerTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签
  optionLabel: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // URL 输入行
  urlInputRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "0.375rem",
    // 6px
    marginBottom: "0.5rem"
    // 8px
  },
  // URL 输入框
  urlInput: {
    width: "25rem",
    // 400px
    height: "2.5rem"
    // 40px
  },
  // 添加/删除按钮
  addRemoveButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: "2.5rem",
    // 40px
    width: "2.5rem",
    // 40px
    padding: 0,
    fontSize: "1.25rem",
    // 20px
    cursor: "pointer",
    userSelect: "none",
    border: "1px solid #d9d9d9",
    borderRadius: "0.375rem",
    // 6px
    background: "#fff",
    transition: "all 0.2s"
  },
  // URL 列表容器
  urlListContainer: {
    marginTop: "0.5rem"
    // 8px
  }
};
const CUSTOM_ENV_LOGO_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题行
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    width: "100%",
    padding: "1.25rem",
    // 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 单选组
  radioGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
    // 8px
  },
  // 选项标签
  optionLabel: {
    color: "var(--Basic_light-10, #101426)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  },
  // 预览图片
  previewImage: {
    display: "block",
    transform: "translate(-0.9375rem, -0.9375rem)"
    // translate(-15px, -15px)
  }
};
const SECURITY_SETTING_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题
  title: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 外层容器
  outerContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1.25rem",
    // 20px
    alignSelf: "stretch"
  },
  // 内层容器
  innerContainer: {
    display: "flex",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 卡片容器
  cardContainer: {
    display: "flex",
    padding: "1rem 1.25rem",
    // 16px 20px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "2.1875rem",
    // 35px
    flex: "1 0 0",
    borderRadius: "0.5rem",
    // 8px
    background: "var(--Basic_light-1, #F7F9FC)"
  },
  // 卡片内容行
  cardContentRow: {
    display: "flex",
    alignItems: "center",
    gap: "2.1875rem",
    // 35px
    alignSelf: "stretch"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 卡片描述
  cardDescription: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: "PingFang SC",
    fontSize: "1rem",
    // 16px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.5rem"
    // 24px
  }
};
const SERVICE_AGREEMENT_STYLES = {
  // 主容器
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.25rem",
    // 20px
    flex: "1 0 0"
  },
  // 标题行
  titleRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.25rem"
    // 4px
  },
  // 标题文本
  titleText: {
    color: "var(--Basic_light-6, #2E3A59)",
    fontFamily: '"PingFang SC"',
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    cursor: "pointer"
  },
  // 卡片容器
  cardContainer: {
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
  // 卡片内容
  cardContent: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.25rem",
    // 4px
    flex: "1 0 0"
  },
  // 卡片标题
  cardTitle: {
    color: "var(--Basic_light-7, #222B45)",
    fontFamily: "PingFang SC",
    fontSize: "1.125rem",
    // 18px
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.5rem"
    // 24px
  },
  // 链接文本
  linkText: {
    color: "var(--Global-Colors-Navy-400, #5050FA)",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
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
  }
};
const EDIT_TEAM_NAME_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 取消按钮
  cancelButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)",
    boxShadow: "0 0.125rem 0 0 rgba(0, 0, 0, 0.02)",
    // 0px 2px 0px 0px
    color: "var(--Basic_light-10, #101426)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 400,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 确认按钮
  confirmButton: {
    borderRadius: "0.375rem",
    // 6px
    border: "1px solid var(--Global-Colors-Navy-400, #5050FA)",
    background: "var(--Global-Colors-Navy-400, #5050FA)",
    color: "var(--Fixed-F, #FFF)",
    textAlign: "center",
    fontFamily: '"PingFang SC"',
    fontSize: "1rem",
    // 16px
    fontWeight: 600,
    lineHeight: "1.5rem",
    // 24px
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0"
    // 5px 0
  },
  // 内容容器
  contentContainer: {
    display: "flex",
    padding: "1.5rem 2.5rem",
    // 24px 40px
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "0.625rem",
    // 10px
    alignSelf: "stretch"
  },
  // 输入框
  input: {
    width: "25rem",
    // 400px
    height: 40,
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--Basic_light-4, #C5CEE0)",
    background: "var(--Basic_light-0, #FFF)"
  }
};
const UNBIND_THIRD_PARTY_MODAL_STYLES = {
  // 底部按钮容器
  footerContainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 按钮
  button: {
    height: 40
  },
  // 分隔线
  divider: {
    margin: "0.3125rem 0"
    // 5px 0
  },
  // 内容容器
  contentContainer: {
    padding: "1.125rem 1.25rem"
    // 18px 20px
  },
  // 警告框
  warningBox: {
    padding: "0.625rem 0.75rem",
    // 10px 12px
    borderRadius: "0.5rem",
    // 8px
    border: "1px solid var(--warning-5, #FFC94D)",
    background: "var(--warning-1, #FFFAE8)"
  },
  // 警告标题行
  warningTitleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.625rem"
    // 10px
  },
  // 警告标题文本
  warningTitleText: {
    fontWeight: 600
  },
  // 警告内容
  warningContent: {
    paddingLeft: "2.25rem",
    // 36px
    marginTop: "0.375rem"
    // 6px
  }
};
const AccountSettings = reactExports.lazy(async () => ({
  default: (await __vitePreload(async () => {
    const { AccountSettings: AccountSettings2 } = await import("./AccountSettings-DEOv6w6b.js");
    return { AccountSettings: AccountSettings2 };
  }, true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]) : void 0, import.meta.url)).AccountSettings
}));
const GlobalSettings = reactExports.lazy(async () => ({
  default: (await __vitePreload(async () => {
    const { GlobalSettings: GlobalSettings2 } = await import("./GlobalSettings-GwZ8j0t1.js");
    return { GlobalSettings: GlobalSettings2 };
  }, true ? __vite__mapDeps([37,1,38,2,3,39,30,31,6,13,14,15,16,10,40,41,27,4,42,43,44,45,23,9,11,8,46,47,17,48,22,49,50,51,52,53,7,12,54,55,28,24,29,32,33,34,35,36]) : void 0, import.meta.url)).GlobalSettings
}));
const LocalSettings = reactExports.lazy(async () => ({
  default: (await __vitePreload(async () => {
    const { LocalSettings: LocalSettings2 } = await import("./LocalSettings-Cc20SUVu.js");
    return { LocalSettings: LocalSettings2 };
  }, true ? __vite__mapDeps([56,1,41,27,2,3,47,13,14,15,16,10,42,31,54,11,49,8,9,50,57,4,30,6,58,39,59,60,61,17,28,62,22,24,29,32,33,34,35,36]) : void 0, import.meta.url)).LocalSettings
}));
const NotifySettings = reactExports.lazy(async () => ({
  default: (await __vitePreload(async () => {
    const { NotifySettings: NotifySettings2 } = await import("./NotifySettings-BY6P61vI.js");
    return { NotifySettings: NotifySettings2 };
  }, true ? __vite__mapDeps([63,1,2,3,27,22,39,24,28,29,8,9,10,11,4,30,31,6,13,14,15,16,32,33,34,35,17,36]) : void 0, import.meta.url)).NotifySettings
}));
const withTabSuspense = (content) => /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {}), children: content });
const renderScrollableTab = (content, windowHeight, className) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "div",
  {
    style: {
      height: windowHeight - 300,
      overflowY: "auto"
    },
    className,
    children: withTabSuspense(content)
  }
);
const Settingspage = () => {
  const { t } = useTranslation(["settings", "common"]);
  const navigate = useNavigate();
  const { showSuccess, showError } = useSimpleMessage();
  const [activeKey, setActiveKey] = reactExports.useState(() => {
    try {
      return sessionStorage.getItem("settings-active-tab") || "accountSettings";
    } catch {
      return "accountSettings";
    }
  });
  const { height: windowHeight } = useWindowSize();
  const currentUser = useInitialState((state) => state.currentUser);
  const refresh = useInitialState((state) => state.refresh);
  const logoutUser = useInitialState((state) => state.logoutUser);
  const [loading, setLoading] = reactExports.useState(false);
  const [isLogOffOpen, setisLogOffOpen] = reactExports.useState(false);
  const [countdown, setCountdown] = reactExports.useState(0);
  const inputLength = 6;
  const [values, setValues] = reactExports.useState(Array(inputLength).fill(""));
  const [focusedIndex, setFocusedIndex] = reactExports.useState(null);
  const inputsRef = reactExports.useRef([]);
  const [code, setCode] = reactExports.useState("");
  const [confirmLoading, setConfirmLoading] = reactExports.useState(false);
  const access = useAccess();
  const [verifyMethod, setVerifyMethod] = reactExports.useState("email");
  const [_deregisterTarget, setDeregisterTarget] = reactExports.useState(null);
  const items = reactExports.useMemo(
    () => [
      {
        key: "accountSettings",
        label: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: activeKey === "accountSettings" ? styles.tabTitleActive : styles.tabTitle,
            children: t("settings:tabs.accountSettings")
          }
        ),
        children: renderScrollableTab(/* @__PURE__ */ jsxRuntimeExports.jsx(AccountSettings, {}), windowHeight)
      },
      ...access.canAdmin ? [
        {
          key: "notifySettings",
          label: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: activeKey === "notifySettings" ? styles.tabTitleActive : styles.tabTitle,
              children: t("settings:tabs.notifySettings")
            }
          ),
          children: renderScrollableTab(/* @__PURE__ */ jsxRuntimeExports.jsx(NotifySettings, {}), windowHeight)
        }
      ] : [],
      ...access.permissions.teamManageDeploy ? [
        {
          key: "globalSettings",
          label: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: activeKey === "globalSettings" ? styles.tabTitleActive : styles.tabTitle,
              children: t("settings:tabs.globalSettings")
            }
          ),
          children: withTabSuspense(/* @__PURE__ */ jsxRuntimeExports.jsx(GlobalSettings, {}))
        }
      ] : [],
      {
        key: "localSettings",
        label: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: activeKey === "localSettings" ? styles.tabTitleActive : styles.tabTitle, children: t("settings:tabs.localSettings") }),
        children: renderScrollableTab(/* @__PURE__ */ jsxRuntimeExports.jsx(LocalSettings, {}), windowHeight, "custom-scrollbar")
      }
    ],
    [t, windowHeight, access.canAdmin, access.canSuperAdmin, activeKey]
  );
  reactExports.useEffect(() => {
    const availableKeys = items.map((item) => item.key);
    if (!availableKeys.includes(activeKey)) {
      const defaultKey = availableKeys[0];
      setActiveKey(defaultKey);
      try {
        sessionStorage.setItem("settings-active-tab", defaultKey);
      } catch (error) {
        console.error("Failed to save default tab to sessionStorage:", error);
      }
    }
  }, [activeKey, items]);
  reactExports.useEffect(() => {
    const handleTabChange = () => {
      const newActiveKey = sessionStorage.getItem("settings-active-tab") || "accountSettings";
      setActiveKey(newActiveKey);
    };
    window.addEventListener("settings-tab-change", handleTabChange);
    return () => {
      window.removeEventListener("settings-tab-change", handleTabChange);
    };
  }, []);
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
  const handleDeregisterCaptchaSuccess = async (captchaVerifyParam) => {
    try {
      if (currentUser?.phone) {
        const res = await sendDeregisterPhoneCode({ captchaVerifyParam });
        setDeregisterTarget({
          sentTo: "phone",
          target: currentUser.phone
        });
        showSuccess(t("settings:account.codeSent"));
        setCountdown(60);
        return res.success;
      }
      return false;
    } catch (error) {
      console.error("发送验证码失败：", error);
      showError(t("settings:account.sendCodeFailed"));
      return false;
    }
  };
  const handleSendDeregisterCode = async () => {
    try {
      if (verifyMethod === "email" && currentUser?.email) {
        await sendEmailCode({
          email: currentUser.email,
          type: "deregister"
        });
        setDeregisterTarget({
          sentTo: "email",
          target: currentUser.email
        });
        showSuccess(t("settings:account.codeSent"));
        setCountdown(60);
      } else if (verifyMethod === "phone" && currentUser?.phone) {
        document.getElementById("captcha-button-deregister")?.click();
      }
    } catch (error) {
      console.error("发送验证码失败：", error);
      showError(t("settings:account.sendCodeFailed"));
    }
  };
  const hasEmail = !!currentUser?.email;
  const hasPhone = !!currentUser?.phone;
  const hasBothMethods = hasEmail && hasPhone;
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
    Modal.confirm({
      title: t("common:messages.notice"),
      content,
      centered: true,
      okText: t("common:actions.confirm"),
      cancelText: t("common:actions.cancel"),
      onOk: async () => {
        try {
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
        } catch (error) {
          console.error("退出登录失败:", error);
          showError(t("common:messages.error"));
        }
      }
    });
  };
  reactExports.useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (currentUser) {
        } else {
          await refresh();
        }
      } catch (e) {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUser, refresh]);
  const handleDeregister = async () => {
    setConfirmLoading(true);
    try {
      const payload = verifyMethod === "email" ? { code } : { phoneCode: code };
      await deregister(payload);
      showSuccess(t("settings:account.logoffSuccess"));
      setTimeout(async () => {
        if (currentUser?.email) {
          await window.api.delPassword(currentUser.email);
        }
        try {
          await logout();
        } catch (error) {
          console.warn("调用退出登录接口失败:", error);
        }
        await window.api.stopOpen();
        await window.api.closeAll();
        await window.api.delete("accessToken");
        await logoutUser();
        navigate("/user/login");
      }, 2e3);
    } catch {
    } finally {
      setConfirmLoading(false);
      setCountdown(0);
      setCode("");
      setValues(Array(inputLength).fill(""));
    }
  };
  const onChange = (key) => {
    setActiveKey(key);
    try {
      sessionStorage.setItem("settings-active-tab", key);
    } catch (error) {
      console.error("Failed to save active tab to sessionStorage:", error);
    }
  };
  const isComposingRef = reactExports.useRef(false);
  const handleChange = (e, index2) => {
    if (isComposingRef.current) {
      return;
    }
    const value = e.target.value;
    const lastChar = value.slice(-1);
    if (!/^[0-9]?$/.test(lastChar)) {
      return;
    }
    const newValues = [...values];
    newValues[index2] = lastChar;
    setValues(newValues);
    setCode(newValues.join(""));
    if (lastChar && index2 < inputLength - 1) {
      inputsRef.current[index2 + 1]?.focus();
    }
  };
  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };
  const handleCompositionEnd = (e, index2) => {
    isComposingRef.current = false;
    const value = e.currentTarget.value;
    const lastChar = value.slice(-1);
    if (/^[0-9]$/.test(lastChar)) {
      const newValues = [...values];
      newValues[index2] = lastChar;
      setValues(newValues);
      setCode(newValues.join(""));
      if (index2 < inputLength - 1) {
        inputsRef.current[index2 + 1]?.focus();
      }
    }
  };
  const handleKeyDown = (e, index2) => {
    if (e.key === "Backspace" && !values[index2] && index2 > 0) {
      inputsRef.current[index2 - 1]?.focus();
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").trim();
    if (!/^\d+$/.test(paste)) {
      return;
    }
    const pasteValues = paste.split("").slice(0, inputLength);
    const newValues = [...values];
    for (let i = 0; i < pasteValues.length; i++) {
      newValues[i] = pasteValues[i];
    }
    setValues(newValues);
    setCode(newValues.join(""));
    const lastIndex = pasteValues.length - 1;
    if (inputsRef.current[lastIndex]) {
      inputsRef.current[lastIndex].focus();
    }
  };
  const isActive = (index2) => focusedIndex === index2 || values[index2] !== "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    PageContainer,
    {
      header: {
        style: {
          height: 60
        }
      },
      title: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: PAGE_HEADER_STYLES.title, children: t("settings:title") }),
      loading,
      extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: PAGE_HEADER_STYLES.extraContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            prefix: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SearchIcon }),
            placeholder: t("common:actions.search"),
            allowClear: true,
            style: PAGE_HEADER_STYLES.searchInput
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: async (e) => {
              e.currentTarget.blur();
              await logout$1();
            },
            style: PAGE_HEADER_STYLES.actionButton,
            className: `OperateButton`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(QuitIcon, { className: "default-icon" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(QuitIcon, { active: true, className: "hover-icon" }),
              t("common:logout")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: (e) => {
              e.currentTarget.blur();
              if (!hasEmail && !hasPhone) {
                showError(t("settings:account.noContactMethod"));
                return;
              }
              if (hasEmail && !hasPhone) {
                setVerifyMethod("email");
              } else if (!hasEmail && hasPhone) {
                setVerifyMethod("phone");
              } else {
                setVerifyMethod("email");
              }
              setisLogOffOpen(true);
            },
            style: PAGE_HEADER_STYLES.dangerButton,
            className: "OperateRedButton",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StopCircleIcon, { className: "default-icon" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StopCircleIcon, { active: true, className: "hover-icon" }),
              t("settings:account.logoff")
            ]
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { activeKey, items, onChange }),
        isLogOffOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Modal,
          {
            title: t("settings:account.logoff"),
            open: isLogOffOpen,
            destroyOnHidden: true,
            onCancel: () => {
              setisLogOffOpen(false);
              setCountdown(0);
              setCode("");
              setValues(Array(inputLength).fill(""));
              setDeregisterTarget(null);
              setVerifyMethod("email");
            },
            footer: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: MODAL_STYLES.cancelButton,
                  onClick: () => {
                    setisLogOffOpen(false);
                    setCountdown(0);
                    setCode("");
                    setValues(Array(inputLength).fill(""));
                    setDeregisterTarget(null);
                    setVerifyMethod("email");
                  },
                  children: t("common:actions.cancel")
                },
                "cancel"
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  style: {
                    ...MODAL_STYLES.dangerConfirmButton,
                    opacity: code.length === 6 ? 1 : 0.5
                  },
                  onClick: handleDeregister,
                  loading: confirmLoading,
                  children: t("settings:account.logoffConfirm")
                },
                "confirm"
              )
            ],
            width: 604,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.625rem 0" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.contentContainer, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.warningBox, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.warningTitleRow, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: UnionError, alt: "" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.warningTitle, children: t("settings:account.logoffWarning") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.warningDetailContainer, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.warningDetail, children: t("settings:account.logoffDetails") }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.formArea, children: [
                  hasBothMethods && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: MODAL_STYLES.verifyMethodArea, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: FONT_STYLES.bodyText, children: t("settings:account.selectVerifyMethod") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Radio.Group,
                      {
                        value: verifyMethod,
                        onChange: (e) => {
                          setVerifyMethod(e.target.value);
                          setCountdown(0);
                          setCode("");
                          setValues(Array(inputLength).fill(""));
                          setDeregisterTarget(null);
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Radio, { value: "email", children: [
                            t("settings:account.emailVerify"),
                            " (",
                            currentUser?.email,
                            ")"
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Radio, { value: "phone", children: [
                            t("settings:account.phoneVerify"),
                            " (",
                            currentUser?.phone,
                            ")"
                          ] })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.625rem",
                        alignSelf: "stretch"
                      },
                      children: countdown === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "link",
                          onClick: handleSendDeregisterCode,
                          style: MODAL_STYLES.linkButton,
                          children: t("settings:account.sendCode")
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.linkButton, children: t("settings:account.countdown", { seconds: countdown }) })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MODAL_STYLES.codeInputContainer, children: values.map((val, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: (el) => {
                        inputsRef.current[i] = el ?? null;
                      },
                      value: val,
                      onChange: (e) => handleChange(e, i),
                      onKeyDown: (e) => handleKeyDown(e, i),
                      onCompositionStart: handleCompositionStart,
                      onCompositionEnd: (e) => handleCompositionEnd(e, i),
                      maxLength: 2,
                      onFocus: () => setFocusedIndex(i),
                      onBlur: () => setFocusedIndex(null),
                      onPaste: handlePaste,
                      style: {
                        ...MODAL_STYLES.codeInput,
                        ...isActive(i) ? MODAL_STYLES.codeInputActive : MODAL_STYLES.codeInputDefault,
                        caretColor: "var(--Primary-6, #36F)"
                      }
                    },
                    i
                  )) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Divider, { style: { margin: "0.3125rem 0" } })
            ]
          }
        ),
        isLogOffOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          CaptchaA,
          {
            buttonId: "captcha-button-deregister",
            onVerifySuccess: handleDeregisterCaptchaSuccess
          }
        )
      ]
    }
  );
};
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Settingspage
}, Symbol.toStringTag, { value: "Module" }));
export {
  ACCOUNT_SETTINGS_STYLES as A,
  BROWSER_START_PAGE_STYLES as B,
  CHANGE_PASSWORD_MODAL_STYLES as C,
  DISABLE_TWO_FA_MODAL_STYLES as D,
  EDIT_TEAM_NAME_MODAL_STYLES as E,
  FORM_ROW_STYLES as F,
  LINE_SWITCH_STYLES as L,
  MODAL_STYLES as M,
  NOTIFY_SETTINGS_STYLES as N,
  PASTE_SIMULATION_STYLES as P,
  RELOGIN_MODAL_STYLES as R,
  SETUP_TWO_FA_MODAL_STYLES as S,
  THIRD_PARTY_STYLES as T,
  UNBIND_THIRD_PARTY_MODAL_STYLES as U,
  VERSION_SETTING_STYLES as V,
  CHANGE_EMAIL_MODAL_STYLES as a,
  CHANGE_PHONE_MODAL_STYLES as b,
  TWO_FA_STYLES as c,
  ACCOUNT_SECURITY_STYLES as d,
  AUTHORIZED_METHOD_STYLES as e,
  CLEAR_CLOUD_DATA_STYLES as f,
  DATA_SYNC_SETTING_STYLES as g,
  END_TO_END_STYLES as h,
  UnionError as i,
  SETTING_ITEM_STYLES as j,
  END_TO_END_MODAL_STYLES as k,
  SECURITY_SETTING_STYLES as l,
  URL_MANAGEMENT_STYLES as m,
  CONTAINER_STYLES as n,
  SIDEBAR_STYLES as o,
  CONSOLE_MESSAGE_STYLES as p,
  CUSTOM_ENV_LOGO_STYLES as q,
  LOCAL_NETWORK_CHECK_STYLES as r,
  SERVICE_AGREEMENT_STYLES as s,
  SYSTEM_ERROR_SETTING_STYLES as t,
  index as u
};
