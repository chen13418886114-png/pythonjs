import { r as reactExports, R as React, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { u as useSyncSettings } from "./useSyncSettings-Bb2_-DHm.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { b as useTranslation } from "./index-DIDChr1b.js";
import { S as Switch } from "./index-D40Y-73q.js";
const useTooltip = () => {
  const timeoutRef = reactExports.useRef(null);
  const isShowingRef = reactExports.useRef(false);
  const activeTooltipRef = reactExports.useRef(false);
  const showTooltip = reactExports.useCallback(async (element, options) => {
    const { content, delay = 0, offset = 20 } = options;
    if (!content || content.trim() === "") {
      return;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    const showTooltipAction = async () => {
      if (!isShowingRef.current) {
        return;
      }
      try {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        if (!window.api?.getWindowBounds || !window.api?.showTooltip) {
          return;
        }
        const windowBounds = await window.api.getWindowBounds();
        const pos = {
          x: Math.floor(centerX + windowBounds.x),
          // 元素中心点的屏幕坐标
          y: Math.floor(rect.bottom + windowBounds.y) + offset
          // 元素底部向下偏移
        };
        if (isShowingRef.current) {
          activeTooltipRef.current = true;
          window.api.showTooltip({
            position: pos,
            content: content.trim()
          });
        }
      } catch (error) {
        console.error("显示tooltip失败:", error);
      }
    };
    isShowingRef.current = true;
    if (delay > 0) {
      timeoutRef.current = setTimeout(showTooltipAction, delay);
    } else {
      await showTooltipAction();
    }
  }, []);
  const hideTooltip = reactExports.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    isShowingRef.current = false;
    if (activeTooltipRef.current) {
      activeTooltipRef.current = false;
      try {
        if (window.api?.hideTooltip) {
          window.api.hideTooltip();
        }
      } catch (error) {
        console.error("隐藏tooltip失败:", error);
      }
    }
  }, []);
  const getTooltipHandlers = reactExports.useCallback(
    (options) => ({
      onMouseEnter: async (e) => {
        await showTooltip(e.currentTarget, options);
      },
      onMouseLeave: () => {
        hideTooltip();
      },
      onMouseDown: () => {
        hideTooltip();
      },
      onFocus: () => {
        hideTooltip();
      },
      onBlur: () => {
        hideTooltip();
      }
    }),
    [showTooltip, hideTooltip]
  );
  return {
    showTooltip,
    hideTooltip,
    getTooltipHandlers
  };
};
const Tooltip = ({
  content,
  delay = 0,
  offset = 20,
  children,
  className = ""
}) => {
  const { getTooltipHandlers, hideTooltip } = useTooltip();
  const isContentValid = Boolean(content && content.trim());
  const handlers = isContentValid ? getTooltipHandlers({ content, delay, offset }) : {};
  reactExports.useEffect(() => {
    return () => {
      if (isContentValid) {
        hideTooltip();
      }
    };
  }, [hideTooltip, isContentValid]);
  if (!isContentValid) {
    return React.cloneElement(children, {
      className: [children.props.className, className].filter(Boolean).join(" ")
    });
  }
  return React.cloneElement(children, {
    ...children.props,
    ...handlers,
    className: [children.props.className, className].filter(Boolean).join(" ")
  });
};
const DragGroupIcon = "data:image/svg+xml,%3csvg%20width='11'%20height='14'%20viewBox='0%200%2011%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M3.38672%201.75C3.38672%202.57841%202.71513%203.25%201.88672%203.25C1.05831%203.25%200.386719%202.57841%200.386719%201.75C0.386719%200.921572%201.05831%200.25%201.88672%200.25C2.71513%200.25%203.38672%200.921572%203.38672%201.75ZM1.88672%208.5C2.71513%208.5%203.38672%207.82841%203.38672%207C3.38672%206.17159%202.71513%205.5%201.88672%205.5C1.05831%205.5%200.386719%206.17159%200.386719%207C0.386719%207.82841%201.05831%208.5%201.88672%208.5ZM1.88672%2013.75C2.71513%2013.75%203.38672%2013.0784%203.38672%2012.25C3.38672%2011.4216%202.71513%2010.75%201.88672%2010.75C1.05831%2010.75%200.386719%2011.4216%200.386719%2012.25C0.386719%2013.0784%201.05831%2013.75%201.88672%2013.75Z'%20fill='%238F9BB3'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.1367%201.75C10.1367%202.57841%209.46513%203.25%208.63672%203.25C7.80831%203.25%207.13672%202.57841%207.13672%201.75C7.13672%200.921572%207.80831%200.25%208.63672%200.25C9.46513%200.25%2010.1367%200.921572%2010.1367%201.75ZM8.63672%208.5C9.46513%208.5%2010.1367%207.82841%2010.1367%207C10.1367%206.17159%209.46513%205.5%208.63672%205.5C7.80831%205.5%207.13672%206.17159%207.13672%207C7.13672%207.82841%207.80831%208.5%208.63672%208.5ZM8.63672%2013.75C9.46513%2013.75%2010.1367%2013.0784%2010.1367%2012.25C10.1367%2011.4216%209.46513%2010.75%208.63672%2010.75C7.80831%2010.75%207.13672%2011.4216%207.13672%2012.25C7.13672%2013.0784%207.80831%2013.75%208.63672%2013.75Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const SyncRefreshIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.9037%202.9555C5.1134%201.90728%206.66102%201.33127%208.2617%201.3335C11.9437%201.3335%2014.9284%204.31817%2014.9284%208.00017C14.9284%209.42417%2014.4817%2010.7442%2013.7217%2011.8268L11.595%208.00017H13.595C13.5951%206.95459%2013.2879%205.93204%2012.7115%205.05967C12.1351%204.18731%2011.315%203.50361%2010.3532%203.09359C9.39132%202.68356%208.33017%202.5653%207.30167%202.75351C6.27316%202.94173%205.32267%203.4281%204.56837%204.15217L3.9037%202.9555ZM12.6197%2013.0448C11.41%2014.0931%209.86237%2014.6691%208.2617%2014.6668C4.5797%2014.6668%201.59503%2011.6822%201.59503%208.00017C1.59503%206.57617%202.0417%205.25617%202.8017%204.1735L4.92836%208.00017H2.92837C2.92828%209.04575%203.23553%2010.0683%203.81192%2010.9407C4.38831%2011.813%205.20841%2012.4967%206.17025%2012.9068C7.13208%2013.3168%208.19322%2013.435%209.22173%2013.2468C10.2502%2013.0586%2011.2007%2012.5722%2011.955%2011.8482L12.6197%2013.0448Z'%20fill='%235050FA'/%3e%3c/svg%3e";
const SyncWindowIcon = "data:image/svg+xml,%3csvg%20width='15'%20height='14'%20viewBox='0%200%2015%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M1.13672%201.75H13.3867V12.25H1.13672V1.75Z'%20fill='%23F2F6FF'/%3e%3cpath%20d='M12.5117%202.625H2.01172V4.375H12.5117V2.625Z'%20fill='%23788396'/%3e%3cpath%20d='M2.01172%202.625H2.88672V3.5H2.01172V2.625ZM3.76172%202.625H4.63672V3.5H3.76172V2.625ZM5.51172%202.625H6.38672V3.5H5.51172V2.625Z'%20fill='white'/%3e%3cpath%20d='M6.38672%2011.375H2.01172V2.625H12.5117V6.125H13.3867V1.75H1.13672V12.25H6.38672V11.375Z'%20fill='%23788396'/%3e%3cpath%20d='M9.88672%207.875C11.3742%207.875%2012.5117%208.575%2012.5117%209.1875C12.5117%209.8%2011.3742%2010.5%209.88672%2010.5C8.39922%2010.5%207.26172%209.8%207.26172%209.1875C7.26172%208.575%208.39922%207.875%209.88672%207.875ZM9.88672%207C7.96172%207%206.38672%207.9625%206.38672%209.1875C6.38672%2010.4125%207.96172%2011.375%209.88672%2011.375C11.8117%2011.375%2013.3867%2010.4125%2013.3867%209.1875C13.3867%207.9625%2011.8117%207%209.88672%207Z'%20fill='%23353A45'/%3e%3cpath%20d='M9.01172%209.1875C9.01172%208.94588%209.20759%208.75%209.44922%208.75H10.3242C10.5658%208.75%2010.7617%208.94588%2010.7617%209.1875C10.7617%209.42912%2010.5658%209.625%2010.3242%209.625H9.44922C9.20759%209.625%209.01172%209.42912%209.01172%209.1875Z'%20fill='%233373F2'/%3e%3c/svg%3e";
const SyncStopIcon = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%2022C17.5228%2022%2022%2017.5228%2022%2012C22%206.47715%2017.5228%202%2012%202C6.47715%202%202%206.47715%202%2012C2%2017.5228%206.47715%2022%2012%2022ZM8.07612%208.61732C8%208.80109%208%209.03406%208%209.5V14.5C8%2014.9659%208%2015.1989%208.07612%2015.3827C8.17761%2015.6277%208.37229%2015.8224%208.61732%2015.9239C8.80109%2016%209.03406%2016%209.5%2016C9.96594%2016%2010.1989%2016%2010.3827%2015.9239C10.6277%2015.8224%2010.8224%2015.6277%2010.9239%2015.3827C11%2015.1989%2011%2014.9659%2011%2014.5V9.5C11%209.03406%2011%208.80109%2010.9239%208.61732C10.8224%208.37229%2010.6277%208.17761%2010.3827%208.07612C10.1989%208%209.96594%208%209.5%208C9.03406%208%208.80109%208%208.61732%208.07612C8.37229%208.17761%208.17761%208.37229%208.07612%208.61732ZM13.0761%208.61732C13%208.80109%2013%209.03406%2013%209.5V14.5C13%2014.9659%2013%2015.1989%2013.0761%2015.3827C13.1776%2015.6277%2013.3723%2015.8224%2013.6173%2015.9239C13.8011%2016%2014.0341%2016%2014.5%2016C14.9659%2016%2015.1989%2016%2015.3827%2015.9239C15.6277%2015.8224%2015.8224%2015.6277%2015.9239%2015.3827C16%2015.1989%2016%2014.9659%2016%2014.5V9.5C16%209.03406%2016%208.80109%2015.9239%208.61732C15.8224%208.37229%2015.6277%208.17761%2015.3827%208.07612C15.1989%208%2014.9659%208%2014.5%208C14.0341%208%2013.8011%208%2013.6173%208.07612C13.3723%208.17761%2013.1776%208.37229%2013.0761%208.61732Z'%20fill='%23101113'/%3e%3c/svg%3e";
const SyncPlayCircleIcon = "data:image/svg+xml,%3csvg%20width='15'%20height='14'%20viewBox='0%200%2015%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.26174%2012.8332C10.4834%2012.8332%2013.0951%2010.2215%2013.0951%206.99984C13.0951%203.77818%2010.4834%201.1665%207.26174%201.1665C4.04008%201.1665%201.42841%203.77818%201.42841%206.99984C1.42841%2010.2215%204.04008%2012.8332%207.26174%2012.8332ZM6.49961%209.24323L9.25305%207.61757C9.70908%207.34833%209.70908%206.65135%209.25305%206.38211L6.49961%204.75645C6.0564%204.49478%205.51174%204.83536%205.51174%205.37418V8.62549C5.51174%209.16431%206.0564%209.5049%206.49961%209.24323Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const SyncQuitCircleIcon = "data:image/svg+xml,%3csvg%20width='15'%20height='14'%20viewBox='0%200%2015%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1.42837%206.99984C1.42837%2010.2215%204.04004%2012.8332%207.2617%2012.8332C10.4834%2012.8332%2013.095%2010.2215%2013.095%206.99984C13.095%203.77818%2010.4834%201.1665%207.2617%201.1665C4.04004%201.1665%201.42837%203.77818%201.42837%206.99984ZM9.25332%205.00821C8.91161%204.6665%208.36164%204.6665%207.2617%204.6665C6.16175%204.6665%205.61178%204.6665%205.27007%205.00821C4.92837%205.34992%204.92837%205.89989%204.92837%206.99984C4.92837%208.09978%204.92837%208.64975%205.27007%208.99146C5.61178%209.33317%206.16175%209.33317%207.2617%209.33317C8.36164%209.33317%208.91161%209.33317%209.25332%208.99146C9.59503%208.64975%209.59503%208.09978%209.59503%206.99984C9.59503%205.89989%209.59503%205.34992%209.25332%205.00821Z'%20fill='%23ED003F'/%3e%3c/svg%3e";
const SyncFrameIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2.86173%202H14.8617C15.0385%202%2015.2081%202.07024%2015.3331%202.19526C15.4582%202.32029%2015.5284%202.48986%2015.5284%202.66667V13.3333C15.5284%2013.5101%2015.4582%2013.6797%2015.3331%2013.8047C15.2081%2013.9298%2015.0385%2014%2014.8617%2014H2.86173C2.68492%2014%202.51535%2013.9298%202.39033%2013.8047C2.26531%2013.6797%202.19507%2013.5101%202.19507%2013.3333V2.66667C2.19507%202.48986%202.26531%202.32029%202.39033%202.19526C2.51535%202.07024%202.68492%202%202.86173%202ZM14.1951%206.66667H3.5284V12.6667H14.1951V6.66667ZM10.8617%204V5.33333H13.5284V4H10.8617Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const SyncAltArrowRightIcon = "data:image/svg+xml,%3csvg%20width='15'%20height='14'%20viewBox='0%200%2015%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.2772%204.96529C12.4345%205.14874%2012.4132%205.42494%2012.2298%205.58218L8.14645%209.08218C7.98261%209.22262%207.74084%209.22262%207.57701%209.08218L3.49367%205.58218C3.31022%205.42494%203.28897%205.14874%203.44622%204.96529C3.60347%204.78183%203.87966%204.76059%204.06311%204.91783L7.86173%208.17379L11.6603%204.91783C11.8438%204.76059%2012.12%204.78183%2012.2772%204.96529Z'%20fill='%238F9BB3'/%3e%3c/svg%3e";
const SyncInputIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M14.4867%204.40625C14.8319%204.40625%2015.1117%204.68608%2015.1117%205.03125V13.625C15.1117%2013.9702%2014.8319%2014.25%2014.4867%2014.25H5.90857C5.5634%2014.25%205.28357%2013.9702%205.28357%2013.625V5.03125C5.28357%204.68608%205.5634%204.40625%205.90857%204.40625H14.4867ZM11.7992%201.75C12.1444%201.75%2012.4242%202.02983%2012.4242%202.375V3.59375H11.1742V3.5C11.1742%203.22386%2010.9503%203%2010.6742%203H4.36169C4.08832%203%203.86618%203.21941%203.86176%203.49172L3.86169%203.5V9.8125C3.86169%2010.0859%204.0811%2010.308%204.35341%2010.3124L4.36169%2010.3125H4.39294V11.5625H3.23669C2.89152%2011.5625%202.61169%2011.2827%202.61169%2010.9375V2.375C2.61169%202.02983%202.89152%201.75%203.23669%201.75H11.7992ZM12.7523%209.71875H7.76794C7.4918%209.71875%207.26794%209.94261%207.26794%2010.2188C7.26794%2010.4921%207.48735%2010.7143%207.75966%2010.7187L7.76794%2010.7188H12.7523C13.0285%2010.7188%2013.2523%2010.4949%2013.2523%2010.2188C13.2523%209.94261%2013.0285%209.71875%2012.7523%209.71875ZM10.8148%207.0625H7.76794C7.4918%207.0625%207.26794%207.28636%207.26794%207.5625C7.26794%207.83588%207.48735%208.05802%207.75966%208.06244L7.76794%208.0625H10.8148C11.091%208.0625%2011.3148%207.83864%2011.3148%207.5625C11.3148%207.28636%2011.091%207.0625%2010.8148%207.0625Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const SyncTabIcon = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.46033%201.66514V14.6651C3.46028%2014.7324%203.47722%2014.7987%203.50957%2014.8577C3.54193%2014.9167%203.58866%2014.9666%203.64542%2015.0028C3.70219%2015.0389%203.76717%2015.0602%203.83433%2015.0646C3.9015%2015.0689%203.96868%2015.0563%204.02966%2015.0278L8.86033%2012.7731L13.6917%2015.0278C13.7526%2015.0561%2013.8197%2015.0687%2013.8868%2015.0642C13.9539%2015.0598%2014.0187%2015.0385%2014.0754%2015.0024C14.1321%2014.9662%2014.1787%2014.9164%2014.2111%2014.8574C14.2434%2014.7985%2014.2603%2014.7324%2014.2603%2014.6651V1.66514C14.2603%201.55905%2014.2182%201.45731%2014.1432%201.38229C14.0682%201.30728%2013.9664%201.26514%2013.8603%201.26514H3.86033C3.75424%201.26514%203.6525%201.30728%203.57748%201.38229C3.50247%201.45731%203.46033%201.55905%203.46033%201.66514ZM6.86033%203.99847H10.8603C10.9479%203.99821%2011.0348%204.01527%2011.1158%204.04868C11.1968%204.08209%2011.2704%204.13119%2011.3323%204.19314C11.3943%204.2551%2011.4434%204.3287%2011.4768%204.4097C11.5102%204.49071%2011.5273%204.57752%2011.527%204.66514C11.5272%204.75273%2011.51%204.8395%2011.4766%204.92047C11.4432%205.00143%2011.3941%205.07499%2011.3321%205.13693C11.2702%205.19887%2011.1966%205.24797%2011.1157%205.28141C11.0347%205.31486%2010.9479%205.33198%2010.8603%205.3318H6.86033C6.77273%205.33198%206.68596%205.31486%206.605%205.28141C6.52403%205.24797%206.45047%205.19887%206.38853%205.13693C6.32659%205.07499%206.27749%205.00143%206.24405%204.92047C6.21061%204.8395%206.19348%204.75273%206.19366%204.66514C6.19348%204.57754%206.21061%204.49077%206.24405%204.40981C6.27749%204.32884%206.32659%204.25528%206.38853%204.19334C6.45047%204.1314%206.52403%204.0823%206.605%204.04886C6.68596%204.01542%206.77273%203.99829%206.86033%203.99847Z'%20fill='%232E3A59'/%3e%3c/svg%3e";
const SyncPanelPage = () => {
  const { t } = useTranslation(["sync", "common"]);
  const { showWarning } = useSimpleMessage();
  const [isCollapsed, setIsCollapsed] = reactExports.useState(false);
  const [isSyncing, setIsSyncing] = reactExports.useState(false);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const [initialWindowCount, setInitialWindowCount] = reactExports.useState(0);
  const [syncCount, setSyncCount] = reactExports.useState(0);
  const inactivityTimerRef = reactExports.useRef(null);
  const windowMonitorRef = reactExports.useRef(null);
  const INACTIVITY_TIMEOUT = 1e4;
  const ignoreNextActivity = reactExports.useRef(false);
  const [isPopoverOpen, setIsPopoverOpen] = reactExports.useState(false);
  const { hideTooltip } = useTooltip();
  const {
    settings
    // updateSettings
  } = useSyncSettings();
  const [clickDelayEnabled, setClickDelayEnabled] = reactExports.useState(false);
  const handleClickDelayToggle = async (enabled) => {
    setClickDelayEnabled(enabled);
    try {
      if (enabled) {
        const delayInMs = settings.mouseInputDelayMin * 1e3;
        await window.api.setMessageDelay(delayInMs);
      } else {
        await window.api.setMessageDelay(0);
      }
      localStorage.setItem("syncPanelClickDelayEnabled", JSON.stringify(enabled));
    } catch (error) {
      console.error(t("sync:panel.setClickDelayFailed"), error);
    }
  };
  const resetInactivityTimer = () => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    if (!isCollapsed && !isPopoverOpen) {
      inactivityTimerRef.current = setTimeout(() => {
        setIsCollapsed(true);
        if (window.api && window.api.resizeSyncWindow) {
          window.api.resizeSyncWindow(180, 48);
        }
      }, INACTIVITY_TIMEOUT);
    }
  };
  const expandPanel = () => {
    if (isCollapsed) {
      setIsCollapsed(false);
      if (window.api && window.api.resizeSyncWindow) {
        window.api.resizeSyncWindow(763, 48);
      }
    }
    resetInactivityTimer();
  };
  const handleWindowAction = (action) => {
    ignoreNextActivity.current = true;
    action();
    setTimeout(() => {
      ignoreNextActivity.current = false;
    }, 100);
  };
  const handlePopoverAction = (action) => {
    setIsPopoverOpen(true);
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
    action();
  };
  reactExports.useEffect(() => {
    const handleUserActivity = (event) => {
      if (ignoreNextActivity.current) {
        return;
      }
      const target = event.target;
      if (target && (target.closest("[data-window-action]") || // 标记为开窗操作的元素
      target.closest("[data-popover-trigger]"))) {
        return;
      }
      resetInactivityTimer();
    };
    resetInactivityTimer();
    document.addEventListener("mousedown", handleUserActivity);
    document.addEventListener("mousemove", handleUserActivity);
    document.addEventListener("keydown", handleUserActivity);
    document.addEventListener("scroll", handleUserActivity);
    return () => {
      document.removeEventListener("mousedown", handleUserActivity);
      document.removeEventListener("mousemove", handleUserActivity);
      document.removeEventListener("keydown", handleUserActivity);
      document.removeEventListener("scroll", handleUserActivity);
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isCollapsed, isPopoverOpen]);
  reactExports.useEffect(() => {
    const handlePopoverClosed = () => {
      setIsPopoverOpen(false);
      resetInactivityTimer();
    };
    if (window.api && window.api.onSortpopoverClicked) {
      window.api.onSortpopoverClicked(handlePopoverClosed);
    }
    if (window.api && window.api.onTabpopoverClicked) {
      window.api.onTabpopoverClicked(handlePopoverClosed);
    }
    return () => {
    };
  }, []);
  reactExports.useEffect(() => {
    if (!isPopoverOpen && !isCollapsed) {
      resetInactivityTimer();
    }
  }, [isPopoverOpen]);
  reactExports.useEffect(() => {
    const savedState = localStorage.getItem("syncPanelClickDelayEnabled");
    if (savedState) {
      try {
        const enabled = JSON.parse(savedState);
        setClickDelayEnabled(enabled);
      } catch (error) {
        console.error(t("sync:panel.loadClickDelayFailed"), error);
      }
    }
  }, []);
  reactExports.useEffect(() => {
    setIsSyncing(true);
    const initializeWindowCount = async () => {
      try {
        const windows = await window.api.allWindow();
        setInitialWindowCount(windows.length);
        setSyncCount(windows.length);
      } catch (error) {
        console.error(t("sync:panel.getWindowCountFailed"), error);
      }
    };
    initializeWindowCount();
  }, []);
  reactExports.useEffect(() => {
    if (!isSyncing) {
      return;
    }
    const monitorWindows = async () => {
      try {
        const windows = await window.api.allWindow();
        const currentCount = windows.length;
        if (currentCount < initialWindowCount) {
          showWarning(t("sync:panel.syncWindowClosedWarning"));
          window.api.stopSync();
          return;
        }
        setSyncCount(currentCount);
      } catch (error) {
        console.error(t("sync:panel.monitorWindowFailed"), error);
      }
    };
    monitorWindows();
    windowMonitorRef.current = setInterval(monitorWindows, 1e3);
    return () => {
      if (windowMonitorRef.current) {
        clearInterval(windowMonitorRef.current);
        windowMonitorRef.current = null;
      }
    };
  }, [isSyncing, initialWindowCount]);
  reactExports.useEffect(() => {
    if (window.api && window.api.onSyncStateChanged) {
      const handleSyncStateChange = (data) => {
        setIsSyncing(data.isActive);
        if (!data.isActive) {
          window.api.closeSyncPanel();
        }
      };
      window.api.onSyncStateChanged(handleSyncStateChange);
    }
  }, []);
  reactExports.useEffect(() => {
    return () => {
      hideTooltip();
    };
  }, [hideTooltip]);
  reactExports.useEffect(() => {
    hideTooltip();
  }, [isCollapsed, isSyncing, isPopoverOpen, hideTooltip]);
  reactExports.useEffect(() => {
    const handleBlur = () => {
      hideTooltip();
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideTooltip();
      }
    };
    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [hideTooltip]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `select-none rounded-lg shadow-[0px_6px_21px_8px_rgba(87,98,114,0.07)] shadow-[0px_0px_12px_0px_rgba(87,98,114,0.15)] shadow-[0px_4px_10px_-4px_rgba(46,58,89,0.19)] inline-flex justify-start items-start overflow-hidden transition-all duration-300 ease-in-out ${isCollapsed ? "cursor-pointer" : ""}`,
      onMouseEnter: () => {
        if (isCollapsed) {
          expandPanel();
        }
      },
      onMouseLeave: () => {
      },
      style: {
        maxWidth: isCollapsed ? "180px" : "763px",
        width: isCollapsed ? "180px" : "763px",
        opacity: isCollapsed ? 0.75 : 1,
        // 折叠时75%不透明度，稍微透明
        backgroundColor: isCollapsed ? "rgba(255, 255, 255, 0.8)" : "transparent"
        // 折叠时80%不透明背景
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "self-stretch p-1 border-t border-b border-slate-100 rounded-l-lg flex justify-start items-center gap-1 transition-all duration-300 ease-in-out",
            style: {
              backgroundColor: isCollapsed ? "rgba(255, 255, 255, 0.75)" : "white"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 self-stretch p-2 bg-white/0 rounded-lg flex justify-center items-center gap-2 overflow-hidden draggable", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: DragGroupIcon, alt: "", className: "cursor-pointer" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 bg-white/0 rounded-lg flex justify-center items-center gap-3 overflow-hidden draggable", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pr-2 flex justify-start items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 relative overflow-hidden nodrag", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncRefreshIcon, className: "spin" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-900 text-sm font-normal font-['PingFang_SC'] leading-snug whitespace-nowrap", children: isCollapsed ? t("sync:panel.syncing") : t("sync:panel.syncingCount", { count: syncCount }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `flex justify-start items-center gap-2 transition-all duration-300 draggable  ease-in-out ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: t("sync:panel.syncWindow"), offset: 25, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-3.5 h-3.5 relative overflow-hidden cursor-pointer nodrag",
                        onClick: () => {
                          hideTooltip();
                          window.api.showSyncWindow();
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncWindowIcon })
                      }
                    ) })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `flex justify-start items-center gap-2 transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Tooltip,
                      {
                        content: isSyncing && !isPaused ? t("sync:panel.pauseSync") : t("sync:panel.startSync"),
                        offset: 25,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            "data-style": "Bold",
                            className: "w-3.5 h-3.5 relative overflow-hidden cursor-pointer nodrag",
                            onClick: async () => {
                              hideTooltip();
                              if (!isSyncing) {
                                const startResult = await window.api.startSync(null);
                                if (!startResult?.success) {
                                  showWarning(startResult?.message || t("common:operationFailed"));
                                  return;
                                }
                                setIsSyncing(true);
                                setIsPaused(false);
                                return;
                              }
                              if (!isPaused) {
                                window.api.pauseSync(null);
                                setIsPaused(true);
                              } else {
                                window.api.resumeSync(null);
                                setIsPaused(false);
                              }
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: isSyncing && !isPaused ? SyncStopIcon : SyncPlayCircleIcon })
                          }
                        )
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `flex justify-start items-center gap-2 transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: t("sync:panel.stopSync"), offset: 25, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "data-style": "Bold",
                        className: "w-3.5 h-3.5 relative origin-top-left overflow-hidden cursor-pointer nodrag",
                        "data-window-action": true,
                        onClick: () => {
                          hideTooltip();
                          handleWindowAction(() => {
                            window.api.stopSync();
                            window.api.closeSyncPanel();
                            if (windowMonitorRef.current) {
                              clearInterval(windowMonitorRef.current);
                              windowMonitorRef.current = null;
                            }
                            setIsSyncing(false);
                          });
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncQuitCircleIcon, alt: "" })
                      }
                    ) })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-[0.60px] h-4 border-l border-gray-300 transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0" : "opacity-100"}`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `p-2 bg-white/0 rounded-lg flex justify-center items-center gap-1 overflow-hidden transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncFrameIcon }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "justify-start text-slate-900 text-sm font-normal font-['PingFang_SC'] leading-snug cursor-pointer whitespace-nowrap nodrag",
                        "data-popover-trigger": true,
                        onClick: (e) => {
                          hideTooltip();
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pos = {
                            x: Math.floor(rect.x + window.screenX) - 40,
                            y: Math.floor(rect.y + window.screenY + rect.height + 8) + 10
                          };
                          handlePopoverAction(() => {
                            window.api.showSortpopover(pos);
                          });
                        },
                        children: t("sync:panel.windowArrangement")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "data-style": "Outline",
                        className: "w-3.5 h-3.5 relative origin-top-left overflow-hidden",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncAltArrowRightIcon, alt: "" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `p-2 bg-white/0 rounded-lg flex justify-center items-center gap-2 overflow-hidden transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 relative overflow-hidden nodrag", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncInputIcon }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug cursor-pointer whitespace-nowrap nodrag",
                        "data-window-action": true,
                        onClick: () => {
                          hideTooltip();
                          handleWindowAction(() => {
                            window.api.openBatchInput();
                          });
                        },
                        children: t("sync:panel.batchInput")
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `p-2 rounded-lg flex justify-center items-center gap-1 overflow-hidden transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0" : "opacity-100 w-auto"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncTabIcon, alt: "" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "justify-start text-slate-700 text-sm font-normal font-['PingFang_SC'] leading-snug cursor-pointer whitespace-nowrap nodrag",
                        "data-popover-trigger": true,
                        onClick: (e) => {
                          hideTooltip();
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pos = {
                            x: Math.floor(rect.x + window.screenX) - 40,
                            y: Math.floor(rect.y + window.screenY + rect.height + 8) + 10
                          };
                          handlePopoverAction(() => {
                            window.api.showTabpopover(pos);
                          });
                        },
                        children: t("sync:panel.tabManagement")
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "data-style": "Outline",
                        className: "w-3.5 h-3.5 relative origin-top-left overflow-hidden",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: SyncAltArrowRightIcon, alt: "" })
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
            className: `self-stretch p-1 border-t border-b border-slate-100 rounded-r-lg flex justify-start items-center gap-2.5 transition-all duration-300 draggable ease-in-out ${isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"}`,
            style: {
              backgroundColor: isCollapsed ? "rgba(255, 255, 255, 0.75)" : "white"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[0.60px] h-4 border-l border-gray-300" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 bg-white/0 rounded-lg flex justify-center items-center gap-2 overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "justify-start text-slate-900 text-sm font-normal font-['PingFang_SC'] leading-snug whitespace-nowrap", children: t("sync:panel.clickDelay") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: clickDelayEnabled,
                    onChange: handleClickDelayToggle,
                    style: { transform: "scale(0.75)", WebkitAppRegion: "no-drag" }
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
};
export {
  SyncPanelPage as default
};
