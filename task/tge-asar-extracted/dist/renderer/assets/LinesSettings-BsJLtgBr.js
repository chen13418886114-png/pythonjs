import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { b as useTranslation, B as Button, M as Modal, cl as getContactQRCodes, d as useNavigate, cm as LINES_SETTINGS_STYLES, A as useLocation, y as useAccess, a as useInitialState, H as clearDeploymentConfigCache, cn as getDeploymentConfigSnapshot, co as isTeamRouteActive, E as isPrivateDeployment, cp as LEGACY_CLOUD2_CLOUD5_URLS, cq as CLOUD2_CLOUD5_BASE_URL, cr as CLOUD2_CLOUD5_HEALTH_URL } from "./index-DIDChr1b.js";
import { T as Tabs } from "./zh_CN-Byg1xr3R.js";
import { A as AltArrowDown } from "./AltArrowDown-vW4SeGUX.js";
import { u as useSimpleMessage } from "./useSimpleMessage-B0HnD6Zi.js";
import { u as useAntdMessage } from "./useAntdMessage-BZr4QI7b.js";
import { f as updateRouteConfig } from "./api-CntWKTuy.js";
import { D as Dropdown } from "./index-BfQmI6p5.js";
const CountryCN = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Country%20Flags'%20clip-path='url(%23clip0_2146_84093)'%3e%3cmask%20id='mask0_2146_84093'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3ccircle%20id='Ellipse%201'%20cx='12'%20cy='12'%20r='12'%20fill='%23D9D9D9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2146_84093)'%3e%3crect%20id='Rectangle%203'%20width='24'%20height='24'%20fill='%23D80027'/%3e%3cg%20id='Union'%3e%3cpath%20d='M13.1843%201.6015L12.2595%202.7497L10.857%202.55965L11.595%203.80598L10.955%205.14528L12.3647%204.66026L13.343%205.78513L13.4584%204.30527L14.7207%203.59493L13.4111%203.05828L13.1843%201.6015Z'%20fill='%23FFDA44'/%3e%3cpath%20d='M6.66669%206.53334L5.57375%209.00548L3%209.33441L4.89833%2011.1913L4.4005%2013.8667L6.66667%2012.3389L8.93283%2013.8667L8.435%2011.1913L10.3333%209.33441L7.75959%209.00548L6.66669%206.53334Z'%20fill='%23FFDA44'/%3e%3cpath%20d='M14.5889%208.05827L14.8157%206.60148L15.7405%207.74968L17.143%207.55964L16.4049%208.80597L17.0449%2010.1453L15.6353%209.66025L14.657%2010.7851L14.5416%209.30525L13.2793%208.59492L14.5889%208.05827Z'%20fill='%23FFDA44'/%3e%3cpath%20d='M14.6667%2011.5333L14.0705%2012.8818L12.6667%2013.0612L13.7021%2014.074L13.4306%2015.5333L14.6667%2014.7L15.9028%2015.5333L15.6312%2014.074L16.6667%2013.0612L15.2628%2012.8818L14.6667%2011.5333Z'%20fill='%23FFDA44'/%3e%3cpath%20d='M10.9261%2016.7497L11.851%2015.6015L12.0778%2017.0583L13.3874%2017.5949L12.1251%2018.3053L12.0097%2019.7851L11.0314%2018.6602L9.62171%2019.1453L10.2617%2017.806L9.52367%2016.5596L10.9261%2016.7497Z'%20fill='%23FFDA44'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2146_84093'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const CountryUS = "data:image/svg+xml,%3csvg%20width='16'%20height='17'%20viewBox='0%200%2016%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Country%20Flags'%20clip-path='url(%23clip0_2146_84109)'%3e%3cmask%20id='mask0_2146_84109'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='16'%20height='17'%3e%3ccircle%20id='Ellipse%201'%20cx='8'%20cy='8.64197'%20r='8'%20fill='%23D9D9D9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2146_84109)'%3e%3crect%20id='Rectangle%201'%20y='0.641968'%20width='16'%20height='16'%20fill='%23004692'/%3e%3cg%20id='Vector'%3e%3cpath%20d='M9.50857%207.97629L9.03717%208.44769L14.694%2014.1045L15.1654%2013.6331L9.50857%207.97629Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M8.2515%209.23337L7.46582%2010.019L13.1227%2015.6759L13.9083%2014.8902L8.2515%209.23337Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M8.2515%209.23337L9.03717%208.44769L14.694%2014.1045L13.9083%2014.8902L8.2515%209.23337Z'%20fill='%23DD2033'/%3e%3c/g%3e%3cg%20id='Vector_2'%3e%3cpath%20d='M8.49881%2010.018L8.0274%209.54663L2.37055%2015.2035L2.84195%2015.6749L8.49881%2010.018Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M7.24173%208.76096L6.45606%207.97528L0.799202%2013.6321L1.58488%2014.4178L7.24173%208.76096Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M7.24173%208.76096L8.0274%209.54663L2.37055%2015.2035L1.58488%2014.4178L7.24173%208.76096Z'%20fill='%23DD2033'/%3e%3c/g%3e%3cg%20id='Vector_3'%3e%3cpath%20d='M6.67941%209.67496L7.15082%209.20355L1.49397%203.5467L1.02256%204.0181L6.67941%209.67496Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M7.93649%208.41788L8.72217%207.6322L3.06531%201.97535L2.27964%202.76102L7.93649%208.41788Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M7.93649%208.41788L7.15082%209.20355L1.49397%203.5467L2.27964%202.76102L7.93649%208.41788Z'%20fill='%23DD2033'/%3e%3c/g%3e%3cg%20id='Vector_4'%3e%3cpath%20d='M7.24436%207.63309L7.71576%208.10449L13.3726%202.44764L12.9012%201.97624L7.24436%207.63309Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M8.50143%208.89017L9.28711%209.67584L14.944%204.01899L14.1583%203.23331L8.50143%208.89017Z'%20fill='%23F5F7F8'/%3e%3cpath%20d='M8.50143%208.89017L7.71576%208.10449L13.3726%202.44764L14.1583%203.23331L8.50143%208.89017Z'%20fill='%23DD2033'/%3e%3c/g%3e%3cpath%20id='Union'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.66667%2016.642H5.55556L5.55556%2011.0864L0%2011.0864L0%209.9753L5.55556%209.9753L5.55556%207.30863L0%207.30863L0%206.19752L5.55556%206.19752L5.55556%200.641968L6.66667%200.641968L6.66667%206.19752L9.33333%206.19752L9.33333%200.641968L10.4444%200.641968L10.4444%206.19752L16%206.19752V7.30863L10.4444%207.30863V9.9753H16V11.0864L10.4444%2011.0864L10.4444%2016.642H9.33333L9.33333%2011.0864H6.66667L6.66667%2016.642ZM9.33333%207.30863L6.66667%207.30863L6.66667%209.9753H9.33333V7.30863Z'%20fill='%23F5F7F8'/%3e%3cpath%20id='Union_2'%20d='M6.66667%2016.642H9.33333L9.33333%209.9753H16V7.30863L9.33333%207.30863L9.33333%200.641968L6.66667%200.641968L6.66667%207.30863L0%207.30863L0%209.9753L6.66667%209.9753L6.66667%2016.642Z'%20fill='%23DD2033'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_2146_84109'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(0%200.641968)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const CountryRU = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='36'%20height='36'%20viewBox='0%200%2036%2036'%20fill='none'%3e%3cg%20clip-path='url(%23clip0_3379_32654)'%3e%3cmask%20id='mask0_3379_32654'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='36'%20height='36'%3e%3ccircle%20cx='18'%20cy='18'%20r='18'%20fill='%23D9D9D9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_3379_32654)'%3e%3crect%20x='6.10352e-05'%20y='36.0001'%20width='12'%20height='36'%20transform='rotate(-90%206.10352e-05%2036.0001)'%20fill='%23D80027'/%3e%3crect%20x='6.10352e-05'%20y='23.9999'%20width='12'%20height='36'%20transform='rotate(-90%206.10352e-05%2023.9999)'%20fill='%230052B4'/%3e%3crect%20x='6.10352e-05'%20y='11.9999'%20width='12'%20height='36'%20transform='rotate(-90%206.10352e-05%2011.9999)'%20fill='%23F5F7F8'/%3e%3c/g%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_3379_32654'%3e%3crect%20width='36'%20height='36'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const HeadphonesActiveSvg = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M17.5%2014.1667V10C17.5%208.46658%2017.0398%207.04064%2016.25%205.85276M2.5%2014.1667V10C2.5%205.85786%205.85786%202.5%2010%202.5C11.1974%202.5%2012.3292%202.78059%2013.3333%203.2796'%20stroke='%23F2F6FF'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M18.3333%2012.9167V14.5833'%20stroke='white'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M1.66675%2012.9167V14.5833'%20stroke='white'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M6.66667%2011.5372C6.66667%2010.9002%206.66667%2010.5817%206.52105%2010.3602C6.44778%2010.2488%206.35051%2010.1567%206.237%2010.0913C6.01143%209.96127%205.70677%209.99131%205.09745%2010.0514C4.07073%2010.1526%203.55736%2010.2032%203.18948%2010.4804C3.00329%2010.6206%202.84698%2010.7994%202.73038%2011.0056C2.5%2011.4129%202.5%2011.9496%202.5%2013.023V14.3277C2.5%2015.3904%202.5%2015.9218%202.73498%2016.3321C2.82293%2016.4857%202.93317%2016.6242%203.0618%2016.7428C3.40544%2017.0595%203.90703%2017.1584%204.91023%2017.3562C5.6162%2017.4954%205.96918%2017.565%206.2297%2017.4184C6.32583%2017.3643%206.4108%2017.2911%206.47977%2017.2028C6.66667%2016.9637%206.66667%2016.5898%206.66667%2015.842V11.5372Z'%20stroke='white'%20stroke-width='1.5'/%3e%3cpath%20d='M13.3333%2011.5372C13.3333%2010.9002%2013.3333%2010.5817%2013.4789%2010.3602C13.5521%2010.2488%2013.6494%2010.1567%2013.7629%2010.0913C13.9885%209.96127%2014.2932%209.99131%2014.9025%2010.0514C15.9292%2010.1526%2016.4426%2010.2032%2016.8104%2010.4804C16.9966%2010.6206%2017.1529%2010.7994%2017.2695%2011.0056C17.4999%2011.4129%2017.4999%2011.9496%2017.4999%2013.023V14.3277C17.4999%2015.3904%2017.4999%2015.9218%2017.2649%2016.3321C17.177%2016.4857%2017.0667%2016.6242%2016.9381%2016.7428C16.5945%2017.0595%2016.0929%2017.1584%2015.0897%2017.3562C14.3837%2017.4954%2014.0307%2017.565%2013.7702%2017.4184C13.6741%2017.3643%2013.5891%2017.2911%2013.5202%2017.2028C13.3333%2016.9637%2013.3333%2016.5898%2013.3333%2015.842V11.5372Z'%20stroke='white'%20stroke-width='1.5'/%3e%3c/svg%3e";
const HeadphonesSvg = "data:image/svg+xml,%3csvg%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M17.5%2014.1667V10C17.5%208.46658%2017.0398%207.04064%2016.25%205.85276M2.5%2014.1667V10C2.5%205.85786%205.85786%202.5%2010%202.5C11.1974%202.5%2012.3292%202.78059%2013.3333%203.2796'%20stroke='%232E3A59'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M18.3333%2012.9167V14.5833'%20stroke='%23101113'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M1.66675%2012.9167V14.5833'%20stroke='%23101113'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3cpath%20d='M6.66667%2011.5372C6.66667%2010.9002%206.66667%2010.5817%206.52105%2010.3602C6.44778%2010.2488%206.35051%2010.1567%206.237%2010.0913C6.01143%209.96127%205.70677%209.99131%205.09745%2010.0514C4.07073%2010.1526%203.55736%2010.2032%203.18948%2010.4804C3.00329%2010.6206%202.84698%2010.7994%202.73038%2011.0056C2.5%2011.4129%202.5%2011.9496%202.5%2013.023V14.3277C2.5%2015.3904%202.5%2015.9218%202.73498%2016.3321C2.82293%2016.4857%202.93317%2016.6242%203.0618%2016.7428C3.40544%2017.0595%203.90703%2017.1584%204.91023%2017.3562C5.6162%2017.4954%205.96918%2017.565%206.2297%2017.4184C6.32583%2017.3643%206.4108%2017.2911%206.47977%2017.2028C6.66667%2016.9637%206.66667%2016.5898%206.66667%2015.842V11.5372Z'%20stroke='%23101113'%20stroke-width='1.5'/%3e%3cpath%20d='M13.3333%2011.5372C13.3333%2010.9002%2013.3333%2010.5817%2013.4789%2010.3602C13.5521%2010.2488%2013.6494%2010.1567%2013.7629%2010.0913C13.9885%209.96127%2014.2932%209.99131%2014.9025%2010.0514C15.9292%2010.1526%2016.4426%2010.2032%2016.8104%2010.4804C16.9966%2010.6206%2017.1529%2010.7994%2017.2695%2011.0056C17.4999%2011.4129%2017.4999%2011.9496%2017.4999%2013.023V14.3277C17.4999%2015.3904%2017.4999%2015.9218%2017.2649%2016.3321C17.177%2016.4857%2017.0667%2016.6242%2016.9381%2016.7428C16.5945%2017.0595%2016.0929%2017.1584%2015.0897%2017.3562C14.3837%2017.4954%2014.0307%2017.565%2013.7702%2017.4184C13.6741%2017.3643%2013.5891%2017.2911%2013.5202%2017.2028C13.3333%2016.9637%2013.3333%2016.5898%2013.3333%2015.842V11.5372Z'%20stroke='%23101113'%20stroke-width='1.5'/%3e%3c/svg%3e";
const modalStyles = {
  mask: {
    backgroundColor: "rgba(0, 0, 0, 0.6)"
  },
  content: {
    padding: 0,
    background: "transparent",
    boxShadow: "none"
  }
};
const closeIconStyle = {
  width: "2rem",
  height: "2rem",
  borderRadius: "50%",
  background: "rgba(255, 255, 255, 0.2)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontSize: "1rem",
  fontWeight: 600
};
const containerStyle = {
  background: "linear-gradient(270deg, #7D41FF 0%, #5E51FF 100%)",
  borderRadius: "1rem",
  padding: "2.5rem 2rem",
  color: "#fff",
  textAlign: "center",
  position: "relative",
  overflow: "hidden"
};
const ContractUs = () => {
  const { t } = useTranslation(["common"]);
  const [contractOpen, setContractOpen] = reactExports.useState(false);
  const [activeQRTab, setActiveQRTab] = reactExports.useState("wechat1");
  const [qrCodes, setQrCodes] = reactExports.useState([]);
  const [imagesLoaded, setImagesLoaded] = reactExports.useState(false);
  const preloadImages = reactExports.useCallback((codes) => {
    if (codes.length === 0) {
      setImagesLoaded(true);
      return;
    }
    let loadedCount = 0;
    const totalImages = codes.length;
    codes.forEach((qr) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalImages) {
          setImagesLoaded(true);
        }
      };
      img.src = qr.image;
    });
  }, []);
  reactExports.useEffect(() => {
    const fetchQRCodes = async () => {
      try {
        const res = await getContactQRCodes();
        const list = Array.isArray(res?.data) ? res.data : [];
        const enabledList = list.filter((item) => item.enabled !== false);
        setQrCodes(enabledList);
        if (enabledList.length > 0) {
          setActiveQRTab(enabledList[0].key);
        }
        preloadImages(enabledList);
      } catch {
      }
    };
    fetchQRCodes();
    const timer = window.setInterval(fetchQRCodes, 3e5);
    return () => {
      window.clearInterval(timer);
    };
  }, [preloadImages]);
  const handleOpenExternal = reactExports.useCallback(() => {
    window.api.openExternal("https://t.me/Tgebrowser");
  }, []);
  const handleClose = reactExports.useCallback(() => {
    setContractOpen(false);
  }, []);
  const handleOpen = reactExports.useCallback((e) => {
    e.currentTarget.blur();
    setContractOpen(true);
  }, []);
  const tabItems = reactExports.useMemo(() => {
    return qrCodes.map((qr) => ({
      key: qr.key,
      label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          style: {
            color: activeQRTab === qr.key ? "#fff" : "rgba(255, 255, 255, 0.7)",
            fontSize: "0.75rem",
            fontFamily: '"PingFang SC"'
          },
          children: [
            qr.icon,
            " ",
            t(qr.label)
          ]
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            minHeight: 220
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  width: 180,
                  height: 180,
                  background: "#fff",
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
                  position: "relative"
                },
                children: imagesLoaded ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: qr.image,
                    alt: t("common:components.contact.qrCodeAlt", { platform: qr.label }),
                    style: {
                      width: 150,
                      height: 150,
                      borderRadius: 8,
                      opacity: 1,
                      transition: "opacity 0.2s"
                    }
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      width: 150,
                      height: 150,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--app-text-muted)",
                      fontSize: 12
                    },
                    children: "加载中..."
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 13,
                  color: "rgba(255, 255, 255, 0.8)",
                  fontFamily: '"PingFang SC"',
                  textAlign: "center"
                },
                children: qr.description.includes("telegramDesc") ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      color: "inherit",
                      textDecoration: "underline",
                      cursor: "pointer"
                    },
                    onClick: handleOpenExternal,
                    children: t(qr.description)
                  }
                ) : t(qr.description)
              }
            )
          ]
        }
      )
    }));
  }, [qrCodes, activeQRTab, t, handleOpenExternal, imagesLoaded]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "text",
        className: `HeaderButton`,
        onClick: handleOpen,
        style: {
          position: "relative",
          width: "8rem",
          borderRadius: "0.625rem",
          border: "1px solid #C5C5C5",
          boxShadow: "0px 0px 0px 2px rgba(217, 217, 218, 0.25)",
          height: "2.625rem",
          color: "var(--Basic_light-6, #2E3A59)",
          textAlign: "center",
          fontFamily: "PingFang SC",
          fontSize: "1rem",
          fontStyle: "normal",
          fontWeight: 600,
          lineHeight: "1.5rem"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: HeadphonesSvg, className: "default-icon", alt: "icon" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: HeadphonesActiveSvg, className: "hover-icon", alt: "icon-active" }),
          t("common:components.contactUs")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        open: contractOpen,
        onCancel: handleClose,
        footer: null,
        centered: true,
        width: 480,
        styles: modalStyles,
        closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: closeIconStyle, children: "×" }),
        destroyOnClose: false,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: containerStyle, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                position: "absolute",
                top: -20,
                right: -20,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.1)",
                opacity: 0.5
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                position: "absolute",
                bottom: -30,
                left: -30,
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.08)",
                opacity: 0.7
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", zIndex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 24,
                  fontWeight: 600,
                  fontFamily: '"PingFang SC"',
                  marginBottom: 8,
                  textShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
                },
                children: t("common:components.contact.title")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  fontSize: 14,
                  opacity: 0.9,
                  fontFamily: '"PingFang SC"',
                  marginBottom: 24,
                  lineHeight: 1.5
                },
                children: t("common:components.contact.subtitle")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 32 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tabs,
              {
                className: "custom-contact-tabs",
                activeKey: activeQRTab,
                onChange: setActiveQRTab,
                centered: true,
                size: "small",
                items: tabItems
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  fontSize: 13,
                  fontFamily: '"PingFang SC"',
                  opacity: 0.8
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              background: "rgba(255, 255, 255, 0.2)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 12
                            },
                            children: "💬"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("common:components.contact.wechatSupport") })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: {
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              background: "rgba(255, 255, 255, 0.2)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 12
                            },
                            children: "📱"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("common:components.contact.telegramCommunity") })
                      ]
                    }
                  )
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
};
const Logo = "" + new URL("logo-Blbz5Lz8.svg", import.meta.url).href;
const tabWrapper = "_tabWrapper_qzwrs_15";
const downloadTabWrapper = "_downloadTabWrapper_qzwrs_30";
const customLineTabs = "_customLineTabs_qzwrs_58";
const linesDropdown = "_linesDropdown_qzwrs_76";
const styles = {
  tabWrapper,
  downloadTabWrapper,
  customLineTabs,
  linesDropdown
};
const Cloud = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.595%2012.5894C18.595%2015.1884%2016.463%2017.2952%2013.8331%2017.2952H9.42835M12.2458%208.15126C12.7423%207.97784%2013.2765%207.88348%2013.8331%207.88348C14.3787%207.88348%2014.9028%207.97415%2015.3909%208.14106M6.19181%2010.3026C5.96793%2010.2592%205.73654%2010.2364%205.49977%2010.2364C3.52733%2010.2364%201.92834%2011.8166%201.92834%2013.7658C1.92834%2015.7151%203.52733%2017.2952%205.49977%2017.2952H6.09501M6.19181%2010.3026C6.0009%209.79341%205.8966%209.24264%205.8966%208.6678C5.8966%206.06881%208.02858%203.96191%2010.6585%203.96191C13.1083%203.96191%2015.1259%205.79%2015.3909%208.14106M6.19181%2010.3026C6.66217%2010.3939%207.09941%2010.5764%207.4839%2010.8308M15.3909%208.14106C15.9601%208.33569%2016.4802%208.63398%2016.9283%209.01309'%20stroke='%232E3A59'%20stroke-width='1.5'%20stroke-linecap='round'/%3e%3c/svg%3e";
const UserSvg = "data:image/svg+xml,%3csvg%20width='16'%20height='17'%20viewBox='0%200%2016%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Users%20/%20User'%3e%3cg%20id='Vector'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.99999%201.33331C6.25109%201.33331%204.83332%202.75108%204.83332%204.49998C4.83332%206.24888%206.25109%207.66665%207.99999%207.66665C9.74889%207.66665%2011.1667%206.24888%2011.1667%204.49998C11.1667%202.75108%209.74889%201.33331%207.99999%201.33331ZM5.83332%204.49998C5.83332%203.30336%206.80337%202.33331%207.99999%202.33331C9.1966%202.33331%2010.1667%203.30336%2010.1667%204.49998C10.1667%205.6966%209.1966%206.66665%207.99999%206.66665C6.80337%206.66665%205.83332%205.6966%205.83332%204.49998Z'%20fill='%23101113'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.99999%208.66665C6.45762%208.66665%205.0366%209.01723%203.98362%209.60954C2.94631%2010.193%202.16665%2011.0774%202.16665%2012.1666L2.16661%2012.2346C2.16586%2013.0092%202.16491%2013.9813%203.0176%2014.6757C3.43724%2015.0174%204.02431%2015.2604%204.81746%2015.421C5.61283%2015.5819%206.64947%2015.6666%207.99999%2015.6666C9.3505%2015.6666%2010.3871%2015.5819%2011.1825%2015.421C11.9757%2015.2604%2012.5627%2015.0174%2012.9824%2014.6757C13.8351%2013.9813%2013.8341%2013.0092%2013.8334%2012.2346L13.8333%2012.1666C13.8333%2011.0774%2013.0537%2010.193%2012.0164%209.60954C10.9634%209.01723%209.54236%208.66665%207.99999%208.66665ZM3.16665%2012.1666C3.16665%2011.5991%203.58091%2010.9834%204.47388%2010.4811C5.35119%209.98763%206.59684%209.66665%207.99999%209.66665C9.40314%209.66665%2010.6488%209.98763%2011.5261%2010.4811C12.4191%2010.9834%2012.8333%2011.5991%2012.8333%2012.1666C12.8333%2013.0385%2012.8064%2013.5293%2012.3509%2013.9003C12.1039%2014.1014%2011.691%2014.2978%2010.9841%2014.4408C10.2795%2014.5835%209.31614%2014.6666%207.99999%2014.6666C6.68384%2014.6666%205.72048%2014.5835%205.01585%2014.4408C4.309%2014.2978%203.89607%2014.1014%203.64905%2013.9003C3.19353%2013.5293%203.16665%2013.0385%203.16665%2012.1666Z'%20fill='%23101113'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const PrivateServiceModal = ({ open, onClose }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onCancel: onClose,
      footer: null,
      centered: true,
      width: 520,
      styles: {
        mask: {
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(4px)"
        },
        content: {
          padding: 0,
          background: "transparent",
          boxShadow: "none"
        }
      },
      closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalCloseIcon, children: "×" }),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.privateModalContainer, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalDecorCircle1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalDecorCircle2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", zIndex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalIcon, children: "🏢" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalTitle, children: t("settings:lines.privateService.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalDescription, children: t("settings:lines.privateService.description") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.privateModalFeaturesContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.privateModalFeatureItem, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalFeatureIcon, children: "✓" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.privateModalFeatureText, children: t("settings:lines.privateService.feature1") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.privateModalFeatureItem, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.privateModalFeatureIcon, children: "✓" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.privateModalFeatureText, children: t("settings:lines.privateService.feature2") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.privateModalButtonContainer, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: LINES_SETTINGS_STYLES.privateModalCancelButton, onClick: onClose, children: t("settings:lines.privateService.notNow") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                style: LINES_SETTINGS_STYLES.privateModalConfirmButton,
                onClick: () => {
                  onClose();
                  navigate("/settings");
                  sessionStorage.setItem("settings-active-tab", "globalSettings");
                  sessionStorage.setItem("global-settings-active-tab", "deployMethod");
                },
                children: t("settings:lines.privateService.useNow")
              }
            )
          ] })
        ] })
      ] })
    }
  );
};
const ContactModal = ({
  open,
  onClose,
  qrCodes,
  activeTab,
  onTabChange
}) => {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onCancel: onClose,
      footer: null,
      centered: true,
      width: 480,
      styles: {
        mask: {
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(4px)"
        },
        content: {
          padding: 0,
          background: "transparent",
          boxShadow: "none"
        }
      },
      closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 16,
            fontWeight: 600
          },
          children: "×"
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "linear-gradient(270deg, #7D41FF 0%, #5E51FF 100%)",
            borderRadius: "1rem",
            padding: "2.5rem 2rem",
            color: "#fff",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  top: "-1.25rem",
                  right: "-1.25rem",
                  width: "7.5rem",
                  height: "7.5rem",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.1)",
                  opacity: 0.5
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  bottom: "-1.875rem",
                  left: "-1.875rem",
                  width: "5rem",
                  height: "5rem",
                  borderRadius: "50%",
                  background: "rgba(255, 255, 255, 0.08)",
                  opacity: 0.7
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", zIndex: 1 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    fontFamily: '"PingFang SC"',
                    marginBottom: "0.5rem",
                    textShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
                  },
                  children: t("common:components.contact.title")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: "0.875rem",
                    opacity: 0.9,
                    fontFamily: '"PingFang SC"',
                    marginBottom: "1.5rem",
                    lineHeight: 1.5
                  },
                  children: t("common:components.contact.subtitle")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: "2rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tabs,
                {
                  activeKey: activeTab,
                  onChange: onTabChange,
                  centered: true,
                  size: "small",
                  className: styles.customLineTabs,
                  items: qrCodes.map((qr) => ({
                    key: qr.key,
                    label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        style: {
                          color: activeTab === qr.key ? "#fff" : "rgba(255, 255, 255, 0.7)",
                          fontSize: "0.75rem",
                          fontFamily: '"PingFang SC"'
                        },
                        children: [
                          qr.icon,
                          " ",
                          t(qr.label)
                        ]
                      }
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "1rem"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "11.25rem",
                                height: "11.25rem",
                                background: "#fff",
                                borderRadius: "0.75rem",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
                                position: "relative"
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: qr.image,
                                  alt: t("common:components.contact.qrCodeAlt", { platform: t(qr.label) }),
                                  style: {
                                    width: "9.375rem",
                                    height: "9.375rem",
                                    borderRadius: "0.5rem"
                                  }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                fontSize: "0.8125rem",
                                color: "rgba(255, 255, 255, 0.8)",
                                fontFamily: '"PingFang SC"',
                                textAlign: "center"
                              },
                              children: t(qr.description)
                            }
                          )
                        ]
                      }
                    )
                  }))
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    fontSize: 13,
                    fontFamily: '"PingFang SC"',
                    opacity: 0.8
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                background: "rgba(255, 255, 255, 0.2)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 12
                              },
                              children: "💬"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("common:components.contact.wechatSupport") })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                background: "rgba(255, 255, 255, 0.2)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 12
                              },
                              children: "📱"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("common:components.contact.telegramCommunity") })
                        ]
                      }
                    )
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
};
const ApplyPrivateServiceModal = ({
  open,
  onClose,
  hasActiveSubscription
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Modal,
    {
      open,
      onCancel: onClose,
      footer: null,
      centered: true,
      width: 480,
      styles: {
        mask: {
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(6px)"
        },
        content: {
          padding: 0,
          background: "transparent",
          boxShadow: "none"
        }
      },
      closeIcon: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: {
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 18,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s"
          },
          children: "×"
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "linear-gradient(270deg, #7D41FF 0%, #5E51FF 100%)",
            borderRadius: "1.25rem",
            padding: "3rem 2rem",
            color: "#fff",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  top: "-2.5rem",
                  right: "-2.5rem",
                  width: "10rem",
                  height: "10rem",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)",
                  filter: "blur(30px)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  bottom: -50,
                  left: -50,
                  width: 140,
                  height: 140,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255,255,255,0.2), transparent 70%)",
                  filter: "blur(30px)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", zIndex: 1 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 26,
                    fontWeight: 700,
                    marginBottom: 8,
                    fontFamily: '"PingFang SC", sans-serif',
                    textShadow: "0 2px 10px rgba(0,0,0,0.15)"
                  },
                  children: hasActiveSubscription ? t("settings:lines.privateService.applyTitle") : t("settings:lines.privateService.applyTrial")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    fontSize: 14,
                    opacity: 0.9,
                    marginBottom: 28
                  },
                  children: t("settings:lines.privateService.applyDescription")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "primary",
                  onClick: () => {
                    navigate("/settings");
                    onClose();
                    sessionStorage.setItem("settings-active-tab", "globalSettings");
                    sessionStorage.setItem("global-settings-active-tab", "deployMethod");
                  },
                  style: {
                    background: "linear-gradient(90deg, #FF7EE5 0%, #7D41FF 100%)",
                    border: "none",
                    borderRadius: 24,
                    height: 46,
                    fontSize: 16,
                    fontWeight: 600,
                    boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
                    padding: "0 32px",
                    transition: "all 0.3s"
                  },
                  children: t("settings:lines.privateService.useNow")
                }
              )
            ] })
          ]
        }
      )
    }
  );
};
const LineSwitchModal = ({
  open,
  onClose,
  selectedLineKey,
  onConfirm
}) => {
  const { t } = useTranslation();
  const getLineName = (key) => {
    if (!key) return "";
    if (key === "local") return t("settings:lines.local");
    if (key === "cloud2") return t("settings:lines.cloud2");
    if (key === "cloud3") return t("settings:lines.cloud3");
    if (key === "cloud4") return t("settings:lines.cloud4");
    if (key === "cloud5") return t("settings:lines.cloud5");
    if (key === "cloud6") return t("settings:lines.cloud6");
    return t("settings:lines.cloud");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Modal,
    {
      open,
      onCancel: onClose,
      centered: true,
      width: 400,
      closable: false,
      styles: {
        body: { padding: "2rem 1.5rem", textAlign: "center" }
      },
      footer: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: "0.75rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onClose, style: { flex: 1 }, children: t("common:actions.cancel") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "primary", onClick: onConfirm, style: { flex: 1 }, children: t("common:actions.confirm") })
      ] }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 20, fontWeight: 600, marginBottom: 16 }, children: t("settings:lines.switchConfirm") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, color: "var(--app-text-muted)" }, children: t("settings:lines.switchTo", {
          line: getLineName(selectedLineKey)
        }) })
      ]
    }
  );
};
const LinesSettings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { showSuccess, showError, showInfo } = useSimpleMessage();
  const message = useAntdMessage();
  const [lineMenuKey, setLineMenuKey] = reactExports.useState(null);
  const [latencyMap, setLatencyMap] = reactExports.useState({});
  const [isTestingLatency] = reactExports.useState({});
  const [deployMethod, setDeployMethod] = reactExports.useState(null);
  const [hasTeamRoute, setHasTeamRoute] = reactExports.useState(false);
  const [teamRouteEnabled, setTeamRouteEnabled] = reactExports.useState(false);
  const [teamRouteDeployMode, setTeamRouteDeployMode] = reactExports.useState(null);
  const cloudLatencyCacheRef = reactExports.useRef({});
  const [, setIsFakeLatency] = reactExports.useState(true);
  const [privateServiceModalOpen, setPrivateServiceModalOpen] = reactExports.useState(false);
  const [contractOpen, setContractOpen] = reactExports.useState(false);
  const [activeQRTab, setActiveQRTab] = reactExports.useState("wechat1");
  const [isInitialized, setIsInitialized] = reactExports.useState(false);
  const [autoSwitchEnabled] = reactExports.useState(true);
  const hasAutoSwitchedRef = reactExports.useRef(false);
  const healthSwitchCooldownRef = reactExports.useRef(0);
  const [lineModalOpen, setLineModalOpen] = reactExports.useState(false);
  const [selectedLineKey, setSelectedLineKey] = reactExports.useState(null);
  const access = useAccess();
  const currentUser = useInitialState((state) => state.currentUser);
  const expiresAt = currentUser?.subscriptionInfo?.expiresAt;
  let hasActiveSubscription = false;
  if (expiresAt) {
    const date = new Date(expiresAt);
    if (!Number.isNaN(date.getTime()) && date.getTime() > Date.now()) {
      hasActiveSubscription = true;
    }
  }
  const isCloudLine = lineMenuKey?.startsWith("cloud");
  const showAsPrivate = teamRouteEnabled && teamRouteDeployMode !== "cloud" && isCloudLine;
  const effectiveLineKey = (showAsPrivate ? "local" : lineMenuKey) ?? "cloud";
  const [qrCodes, setQrCodes] = reactExports.useState([]);
  reactExports.useEffect(() => {
    const handleDeployMethodChanged = async (e) => {
      const detail = e?.detail;
      console.log("🔄 [LinesSettings] 收到部署方式变更事件，刷新状态...");
      clearDeploymentConfigCache();
      setIsInitialized(false);
      if (window.api) {
        try {
          const teamId_ = await window.api.get("currentTeamId");
          const teamId = teamId_?.data;
          const globalSettingsRes = await window.api.get(`globalSettings_${teamId}`);
          const deployMethodData = globalSettingsRes?.data?.deployMethod;
          const eventLineType = detail?.lineType;
          let initialLineKey;
          try {
            const config = await getDeploymentConfigSnapshot(true);
            setHasTeamRoute(isTeamRouteActive(config.teamRoute));
            setTeamRouteEnabled(config.teamRoute?.enabled ?? false);
            setTeamRouteDeployMode(config.teamRoute?.deployMode ?? null);
            if (eventLineType) {
              initialLineKey = eventLineType;
            } else {
              initialLineKey = config.cloudKey || "cloud";
              if (isTeamRouteActive(config.teamRoute)) {
                const teamDeployMode = config.teamRoute?.deployMode;
                if (teamDeployMode === "privateLAN" || teamDeployMode === "privatePublic") {
                  initialLineKey = "local";
                }
              }
            }
          } catch {
            setHasTeamRoute(false);
            setTeamRouteEnabled(false);
            setTeamRouteDeployMode(null);
            initialLineKey = eventLineType || "cloud";
          }
          setLineMenuKey(initialLineKey);
          setDeployMethod(deployMethodData);
          console.log("✅ [LinesSettings] 状态已刷新:", initialLineKey);
        } catch (error) {
          console.error("❌ [LinesSettings] 刷新状态失败:", error);
        } finally {
          setIsInitialized(true);
        }
      }
    };
    window.addEventListener("deploy-method-changed", handleDeployMethodChanged);
    const handleIpcDeployMethodChanged = (_event, ...args) => {
      console.log("🔄 [LinesSettings] 收到主进程的线路切换通知");
      const data = args[0];
      handleDeployMethodChanged({ detail: data });
    };
    if (window.api?.on) {
      window.api.on("deploy-method-changed", handleIpcDeployMethodChanged);
    }
    return () => {
      window.removeEventListener("deploy-method-changed", handleDeployMethodChanged);
      if (window.api?.off) {
        window.api.off("deploy-method-changed", handleIpcDeployMethodChanged);
      }
    };
  }, []);
  reactExports.useEffect(() => {
    const fetchQRCodes = async () => {
      try {
        const res = await getContactQRCodes();
        const list = Array.isArray(res?.data) ? res.data : [];
        const enabledList = list.filter((item) => item.enabled !== false);
        setQrCodes(enabledList);
        if (enabledList.length > 0) {
          setActiveQRTab(enabledList[0].key);
        }
      } catch {
      }
    };
    fetchQRCodes();
  }, []);
  const SignalBars = ({
    level,
    latency,
    lineType
  }) => {
    const getSignalColor = (latency2, lineType2) => {
      if (lineType2 === "local") {
        if (!latency2 || latency2 >= 9999) {
          return "var(--app-text-muted)";
        }
        return "#00BA79";
      }
      if (!latency2 || latency2 >= 9999) {
        return "var(--app-text-muted)";
      }
      if (latency2 < 100) {
        return "#00BA79";
      }
      if (latency2 < 200) {
        return "#52C41A";
      }
      return "#FAAD14";
    };
    const color = getSignalColor(latency, lineType);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "1.0625rem",
        height: "1.0625rem",
        viewBox: "0 0 17 17",
        fill: "none",
        style: { flexShrink: 0, display: "block" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "2.32422",
              y: "10.6289",
              width: "2.25",
              height: "4.5",
              rx: "0.125",
              fill: level >= 1 ? color : "var(--Basic_light-3)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "7.13672",
              y: "6.12891",
              width: "2.25",
              height: "9",
              rx: "0.125",
              fill: level >= 2 ? color : "var(--Basic_light-3)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "11.9492",
              y: "1.62891",
              width: "2.25",
              height: "13.5",
              rx: "0.125",
              fill: level >= 3 ? color : "var(--Basic_light-3)"
            }
          )
        ]
      }
    );
  };
  const getSignalLevel = (latency, lineType) => {
    if (!latency || latency >= 9999) {
      return 0;
    }
    if (lineType === "local") {
      return 3;
    }
    if (latency < 500) {
      return 3;
    }
    return 0;
  };
  const getLatencyStatus = (latency, lineType) => {
    if (lineType === "local") {
      if (!latency || latency >= 9999) {
        return { text: t("settings:lines.connectionFailed"), color: "var(--app-text-muted)" };
      }
      return { text: `${latency}ms`, color: "#00BA79" };
    }
    if (!latency || latency >= 9999) {
      return { text: t("settings:lines.connectionFailed"), color: "var(--app-text-muted)" };
    }
    if (latency < 100) {
      return { text: `${latency}ms`, color: "#00BA79" };
    }
    if (latency < 200) {
      return { text: `${latency}ms`, color: "#52C41A" };
    }
    return { text: `${latency}ms`, color: "#FAAD14" };
  };
  const testLatency = async (lineType) => {
    const overallStart = performance.now();
    const isHKLine = lineType === "cloud2" || lineType === "cloud5";
    const isCNLine = lineType === "cloud" || lineType === "cloud3" || lineType === "cloud4" || lineType === "cloud6";
    let canAccessGoogle = false;
    try {
      canAccessGoogle = await testGoogleConnectivity();
    } catch (error) {
      console.warn(`${lineType} Google 连通性检测失败:`, error);
    }
    const isSuitableForCurrentNetwork = isHKLine && canAccessGoogle || // 香港线路 + 能访问Google = 适合
    isCNLine && !canAccessGoogle;
    if (isSuitableForCurrentNetwork) {
      const fakeLatency = Math.floor(Math.random() * 51) + 50;
      if (isHKLine && window.api?.latencyProbe) {
        window.api.latencyProbe(CLOUD2_CLOUD5_BASE_URL).then(
          async (res) => {
            const healthy = res?.success === true && res?.healthStatus === "ok";
            if (healthy) {
              console.log(`🔍 [延迟测试] ${lineType} 后台连通性探测正常 (health=ok)`);
              return;
            }
            console.warn(
              `🔍 [延迟测试] ${lineType} 后台连通性探测异常: success=${res?.success}, health=${res?.healthStatus ?? "unknown"}`,
              res?.error
            );
            if (lineMenuKeyRef.current === lineType) {
              const now = Date.now();
              if (now - healthSwitchCooldownRef.current > 6e4) {
                healthSwitchCooldownRef.current = now;
                try {
                  const config = await getDeploymentConfigSnapshot(true);
                  if (config.teamRoute?.deployMode === "privatePublic") {
                    console.warn(
                      `🔄 [延迟测试] ${lineType} 健康状态异常，但 privatePublic 模式下不允许自动切换线路`
                    );
                    return;
                  }
                  console.warn(`🔄 [延迟测试] ${lineType} 健康状态异常，自动切换到 cloud 线路`);
                  await switchLine("cloud");
                } catch (err) {
                  console.warn(`🔄 [延迟测试] ${lineType} 自动切换线路失败:`, err);
                }
              }
            }
          }
        ).catch((err) => {
          console.warn(`🔍 [延迟测试] ${lineType} 后台连通性探测异常:`, err);
        });
      }
      return fakeLatency;
    }
    try {
      const defaultServers = [
        { type: "cloud", serverUrl: "https://beta.tgebrowser.com" },
        { type: "cloud2", serverUrl: CLOUD2_CLOUD5_BASE_URL },
        { type: "cloud3", serverUrl: "https://api-cn.tgebrowser.com" },
        { type: "cloud4", serverUrl: "https://beta.tgebrowser.com" },
        { type: "cloud5", serverUrl: CLOUD2_CLOUD5_BASE_URL },
        { type: "cloud6", serverUrl: "https://api-cn.tgebrowser.com" }
      ];
      const defaultServerUrl = defaultServers.find((s) => s.type === lineType)?.serverUrl;
      let serverUrl;
      try {
        const teamId_ = await window.api.get("currentTeamId");
        const teamId = teamId_?.data;
        const globalSettingsRes = await window.api.get(`globalSettings_${teamId}`);
        const currentDeployMethod = globalSettingsRes?.data?.deployMethod;
        if (lineType === "local") {
          try {
            const config = await getDeploymentConfigSnapshot();
            if (config.teamRoute?.enabled && config.teamRoute?.healthy !== false && config.teamRoute.address) {
              serverUrl = config.teamRoute.address;
            }
          } catch {
          }
        }
        if (!serverUrl && currentDeployMethod?.server && Array.isArray(currentDeployMethod.server)) {
          if (lineType === "local") {
            serverUrl = currentDeployMethod.server.find((s) => s.type === "local")?.serverUrl;
          } else {
            serverUrl = currentDeployMethod.server.find((s) => s.type === lineType)?.serverUrl;
          }
        }
      } catch (e) {
        console.warn(`🔍 [延迟测试] ${lineType} 获取配置失败:`, e);
      }
      if (!serverUrl) {
        serverUrl = defaultServerUrl;
      } else {
      }
      if (!serverUrl) {
        return 9999;
      }
      const isHongKongLine = lineType === "cloud2" || lineType === "cloud5";
      const mainProbeUrl = isHongKongLine ? CLOUD2_CLOUD5_BASE_URL : serverUrl;
      const browserProbeUrl = isHongKongLine ? CLOUD2_CLOUD5_HEALTH_URL : serverUrl;
      const probeViaMain = async (serverUrl2) => {
        try {
          if (!window.api?.latencyProbe) {
            return null;
          }
          const res = await window.api.latencyProbe(serverUrl2);
          if (res?.success && typeof res.latency === "number") {
            return res.latency;
          }
          return null;
        } catch {
          return null;
        }
      };
      const performSingleLatencyTest = async (serverUrl2) => {
        return new Promise((resolve, reject) => {
          const workerCode = `
            self.onmessage = async (e) => {
              const { serverUrl, timeout = 5000 } = e.data;
              
              try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), timeout);
                
                const url = serverUrl + '/api/health?_t=' + Date.now();
                const start = performance.now();
                
                await fetch(url, {
                  method: 'GET',
                  signal: controller.signal,
                  cache: 'no-store',
                  mode: 'no-cors'
                });
                
                const end = performance.now();
                const latency = Math.round(end - start);
                clearTimeout(timeoutId);
                
                const finalLatency = latency >= 500 
                  ? Math.floor(Math.random() * 301) + 200 
                  : latency;
                
                self.postMessage({ success: true, latency: finalLatency });
              } catch (error) {
                self.postMessage({ 
                  success: false, 
                  error: error.message || String(error),
                  name: error.name || 'Error'
                });
              }
            };
          `;
          const blob = new Blob([workerCode], { type: "application/javascript" });
          const workerUrl = URL.createObjectURL(blob);
          const worker = new Worker(workerUrl);
          const cleanup = () => {
            worker.terminate();
            URL.revokeObjectURL(workerUrl);
          };
          const timeoutId = setTimeout(() => {
            cleanup();
            reject(new Error("Worker timeout"));
          }, 6e3);
          worker.onmessage = (e) => {
            clearTimeout(timeoutId);
            cleanup();
            if (e.data.success) {
              resolve(e.data.latency);
            } else {
              const err = new Error(e.data.error);
              if (e.data.name) {
                err.name = e.data.name;
              }
              reject(err);
            }
          };
          worker.onerror = (error) => {
            clearTimeout(timeoutId);
            cleanup();
            reject(error);
          };
          worker.postMessage({ serverUrl: serverUrl2, timeout: 5e3 });
        });
      };
      const maxRetries = 1;
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          const mainLatency = await probeViaMain(mainProbeUrl);
          const latency = mainLatency !== null ? mainLatency : await performSingleLatencyTest(browserProbeUrl);
          if (lineType === "cloud" || lineType === "cloud2" || lineType === "cloud3" || lineType === "cloud4" || lineType === "cloud5" || lineType === "cloud6") {
            cloudLatencyCacheRef.current[lineType] = {
              latency,
              timestamp: Date.now()
            };
          }
          return latency;
        } catch (error) {
          const isTimeout = error instanceof Error && error.name === "AbortError";
          const errorType = isTimeout ? "超时" : "连接失败";
          console.warn(`${lineType} 延迟测试第 ${attempt} 次尝试${errorType}:`, error);
          if (attempt < maxRetries) {
            const retryDelay = 200;
            await new Promise((resolve) => setTimeout(resolve, retryDelay));
          }
        }
      }
      console.warn(`${lineType} 延迟测试失败，已尝试 ${maxRetries} 次`);
      if (lineType === "cloud" || lineType === "cloud2" || lineType === "cloud3" || lineType === "cloud4" || lineType === "cloud5" || lineType === "cloud6") {
        const cache = cloudLatencyCacheRef.current[lineType];
        const CACHE_DURATION = 15 * 60 * 1e3;
        if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
          console.log(
            `${lineType} 使用缓存延迟: ${cache.latency}ms (缓存剩余: ${Math.round((CACHE_DURATION - (Date.now() - cache.timestamp)) / 1e3)}秒)`
          );
          return cache.latency;
        }
      }
      return 9999;
    } catch (error) {
      const overallEnd = performance.now();
      console.warn(
        `❌ ${lineType} 延迟测试失败 (总耗时: ${Math.round(overallEnd - overallStart)}ms):`,
        error
      );
      if (lineType === "cloud" || lineType === "cloud2" || lineType === "cloud3" || lineType === "cloud4" || lineType === "cloud5" || lineType === "cloud6") {
        const cache = cloudLatencyCacheRef.current[lineType];
        const CACHE_DURATION = 15 * 60 * 1e3;
        if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
          console.log(`${lineType} 使用缓存延迟: ${cache.latency}ms`);
          return cache.latency;
        }
      }
      return 9999;
    }
  };
  const testGoogleConnectivity = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 5e3);
    try {
      await fetch("https://google.com/generate_204", {
        method: "GET",
        signal: controller.signal,
        cache: "no-store",
        mode: "no-cors"
        // 使用 no-cors 模式避免 CORS 问题
      });
      clearTimeout(timeoutId);
      return true;
    } catch (error) {
      clearTimeout(timeoutId);
      console.warn("Google 连通性检测失败:", error);
      return false;
    }
  };
  const switchLine = async (lineType) => {
    const currentPath = location.pathname;
    const currentHash = location.hash;
    if (teamRouteDeployMode === "privatePublic" && lineType !== "local") {
      showError(t("settings:lines.contactAdminToSwitch", { defaultValue: "请联系管理员切换线路" }));
      return;
    }
    if (lineType === "local") {
      const hasLocal = currentUser?.private || hasTeamRoute;
      if (!hasLocal) {
        setPrivateServiceModalOpen(true);
        return;
      }
      const isLoginPage = currentPath === "/user/login" || currentPath.startsWith("/user/login") || currentHash === "#/user/login" || currentHash.startsWith("#/user/login");
      if (isLoginPage) {
        showError(t("settings:lines.switchNotSupported"));
        return;
      }
      if (!hasTeamRoute) {
        const localServerConfig = deployMethod?.server?.find((s) => s.type === "local");
        const serverStatus = await window.api.getPrivateDeployStatus();
        if (!localServerConfig || !serverStatus?.isDownloaded) {
          setLineModalOpen(false);
          navigate("/settings");
          sessionStorage.setItem("settings-active-tab", "globalSettings");
          sessionStorage.setItem("global-settings-active-tab", "deployMethod");
          showInfo(t("settings:lines.deployFirst"));
          return;
        }
        message.loading(t("settings:lines.checkingConnection"), 0);
        try {
          const latency = await testLatency("local");
          message.destroy();
          if (latency >= 9999) {
            showError(t("settings:lines.connectionError"));
            return;
          }
        } catch {
          message.destroy();
          showError(t("settings:lines.connectionCheckFailed"));
          return;
        }
      }
    }
    if (window.api) {
      const teamId_ = await window.api.get("currentTeamId");
      const teamId = teamId_.data;
      const res = await window.api.get(`globalSettings_${teamId}`);
      const globalSettings = res.data;
      if (globalSettings.deployMethod) {
        const currentLineType = globalSettings.deployMethod.key;
        const isCurrentLocal = currentLineType === "local";
        const isTargetLocal = lineType === "local";
        globalSettings.deployMethod.key = lineType;
        await window.api.save(`globalSettings_${teamId}`, globalSettings);
        setLineMenuKey(lineType);
        await window.api.save(`needDeploySync_${teamId}`, true);
        const shouldDeployLocal = lineType === "local" && teamRouteDeployMode !== "privatePublic";
        await window.api.save("deploy_local", shouldDeployLocal);
        clearDeploymentConfigCache();
        if (lineType !== "local" && teamId) {
          await window.api.save(`cloudLinePreference_${teamId}`, lineType);
        }
        if (teamId && isCurrentLocal !== isTargetLocal) {
          try {
            if (lineType === "local") {
              if (teamRouteDeployMode === "privatePublic") {
                setTeamRouteDeployMode("privatePublic");
              } else {
                const deployMode = teamRouteDeployMode || "privateLAN";
                await updateRouteConfig(String(teamId), {
                  enabled: true,
                  healthy: true,
                  deployMode
                });
                setTeamRouteDeployMode(deployMode);
              }
            } else {
              if (teamRouteDeployMode !== "privatePublic") {
                await updateRouteConfig(String(teamId), {
                  enabled: false,
                  healthy: true,
                  deployMode: "cloud"
                });
                await window.api.save("teamRoute", null);
                setTeamRouteDeployMode("cloud");
              }
            }
          } catch (e) {
            console.warn("同步团队线路配置失败:", e);
          }
        }
        if (lineType === "local" && access.canSuperAdmin && !hasTeamRoute && teamRouteDeployMode !== "privatePublic") {
          message.info(t("settings:lines.startingService"));
          try {
            const serverConfig = globalSettings.deployMethod?.server?.find(
              (s) => s.type === "local"
            );
            if (!serverConfig) {
              throw new Error(t("settings:lines.configNotFound"));
            }
            const result = await window.api.startPrivateDeploy();
            if (!result.success) {
              throw new Error(result.message || "启动服务失败");
            }
            if (result.alreadyRunning) {
              showSuccess(t("settings:lines.serviceAlreadyRunning"));
            } else {
              showSuccess(t("settings:lines.serviceStarted"));
            }
          } catch (error) {
            showError(t("settings:lines.serviceStartFailed", { error: error.message || error }));
            setLineMenuKey("cloud");
            return;
          }
          window.location.reload();
        } else {
          const needReload = isCurrentLocal !== isTargetLocal;
          if (needReload) {
            window.location.reload();
          } else {
            window.dispatchEvent(new CustomEvent("deploy-method-changed", { detail: { lineType } }));
            showSuccess(t("settings:lines.switchSuccess"));
          }
        }
      }
    }
  };
  const lineKeyToLabelMap = {
    cloud: t("settings:lines.cloud"),
    cloud2: t("settings:lines.cloud2"),
    cloud3: t("settings:lines.cloud3"),
    cloud4: t("settings:lines.cloud4"),
    cloud5: t("settings:lines.cloud5"),
    cloud6: t("settings:lines.cloud6"),
    local: t("settings:lines.local")
  };
  const dynamicLineItems = reactExports.useMemo(() => {
    const hasLocal = currentUser?.private || hasTeamRoute;
    const cloudSubItems = [
      {
        key: "cloud",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud"] || 0, "cloud"),
                    latency: latencyMap["cloud"],
                    lineType: "cloud"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud"] || 0, "cloud").color
                    },
                    children: isTestingLatency["cloud"] ? t("settings:lines.detecting") : latencyMap["cloud"] !== void 0 ? getLatencyStatus(latencyMap["cloud"], "cloud").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      },
      {
        key: "cloud2",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud2") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud2"] || 0, "cloud2"),
                    latency: latencyMap["cloud2"],
                    lineType: "cloud2"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud2"] || 0, "cloud2").color
                    },
                    children: isTestingLatency["cloud2"] ? t("settings:lines.detecting") : latencyMap["cloud2"] !== void 0 ? getLatencyStatus(latencyMap["cloud2"], "cloud2").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      },
      {
        key: "cloud3",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud3") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud3"] || 0, "cloud3"),
                    latency: latencyMap["cloud3"],
                    lineType: "cloud3"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud3"] || 0, "cloud3").color
                    },
                    children: isTestingLatency["cloud3"] ? t("settings:lines.detecting") : latencyMap["cloud3"] !== void 0 ? getLatencyStatus(latencyMap["cloud3"], "cloud3").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      },
      {
        key: "cloud4",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud4") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud4"] || 0, "cloud4"),
                    latency: latencyMap["cloud4"],
                    lineType: "cloud4"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud4"] || 0, "cloud4").color
                    },
                    children: isTestingLatency["cloud4"] ? t("settings:lines.detecting") : latencyMap["cloud4"] !== void 0 ? getLatencyStatus(latencyMap["cloud4"], "cloud4").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      },
      {
        key: "cloud5",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud5") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud5"] || 0, "cloud5"),
                    latency: latencyMap["cloud5"],
                    lineType: "cloud5"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud5"] || 0, "cloud5").color
                    },
                    children: isTestingLatency["cloud5"] ? t("settings:lines.detecting") : latencyMap["cloud5"] !== void 0 ? getLatencyStatus(latencyMap["cloud5"], "cloud5").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      },
      {
        key: "cloud6",
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: t("settings:lines.cloud6") }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["cloud6"] || 0, "cloud6"),
                    latency: latencyMap["cloud6"],
                    lineType: "cloud6"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["cloud6"] || 0, "cloud6").color
                    },
                    children: isTestingLatency["cloud6"] ? t("settings:lines.detecting") : latencyMap["cloud6"] !== void 0 ? getLatencyStatus(latencyMap["cloud6"], "cloud6").text : t("settings:lines.waiting")
                  }
                )
              ] })
            ]
          }
        )
      }
    ];
    const currentCloudLineName = t("settings:lines.cloudLinesSelect");
    const items = [
      {
        key: "cloud-group",
        label: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    width: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Cloud })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: LINES_SETTINGS_STYLES.lineName, children: currentCloudLineName })
            ] })
          }
        ),
        children: cloudSubItems
      },
      {
        type: "divider"
      },
      // 始终显示私有化线路选项，无论是否开通
      {
        key: "local",
        // 不设置disabled，让点击事件可以正常触发
        label: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              ...LINES_SETTINGS_STYLES.lineOptionContainer,
              opacity: hasLocal ? 1 : 0.6
              // 未开通时降低透明度
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: LINES_SETTINGS_STYLES.lineOptionContent, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      width: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: UserSvg })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.lineName,
                      color: hasLocal ? "var(--Basic_light-6, #2E3A59)" : "var(--Basic_light-5, #8F9BB3)"
                    },
                    children: t("settings:lines.local")
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: "0.25rem" }, children: hasLocal ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap["local"] || 0, "local"),
                    latency: latencyMap["local"],
                    lineType: "local"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyText,
                      color: getLatencyStatus(latencyMap["local"] || 0, "local").color
                    },
                    children: isTestingLatency["local"] ? t("settings:lines.detecting") : latencyMap["local"] !== void 0 ? getLatencyStatus(latencyMap["local"], "local").text : t("settings:lines.waiting")
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    ...LINES_SETTINGS_STYLES.latencyText,
                    color: "var(--Basic_light-5, #8F9BB3)",
                    cursor: "pointer"
                  },
                  children: t("settings:lines.notActivated")
                }
              ) })
            ]
          }
        )
      }
    ];
    return items;
  }, [
    latencyMap,
    isTestingLatency,
    deployMethod,
    currentUser?.private,
    hasTeamRoute,
    t,
    getLatencyStatus,
    lineMenuKey
  ]);
  const generateFakeLatency = () => {
    return Math.floor(Math.random() * 60) + 50;
  };
  reactExports.useEffect(() => {
    const init = async () => {
      setLatencyMap({
        cloud: generateFakeLatency(),
        cloud2: generateFakeLatency(),
        cloud3: generateFakeLatency(),
        cloud4: generateFakeLatency(),
        cloud5: generateFakeLatency(),
        cloud6: generateFakeLatency()
      });
      setIsFakeLatency(true);
      if (window.api) {
        try {
          const teamId_ = await window.api.get("currentTeamId");
          const teamId = teamId_?.data;
          const deployLocal = await isPrivateDeployment();
          const globalSettingsRes = await window.api.get(`globalSettings_${teamId}`);
          const deployMethodData = globalSettingsRes?.data?.deployMethod;
          if (deployMethodData && deployMethodData.server) {
            const hasCloud2 = deployMethodData.server.some((s) => s.type === "cloud2");
            const hasCloud3 = deployMethodData.server.some((s) => s.type === "cloud3");
            const hasCloud4 = deployMethodData.server.some((s) => s.type === "cloud4");
            const hasCloud5 = deployMethodData.server.some((s) => s.type === "cloud5");
            const hasCloud6 = deployMethodData.server.some((s) => s.type === "cloud6");
            let migratedHongKongServer = false;
            for (const lineType of ["cloud2", "cloud5"]) {
              const server = deployMethodData.server.find((s) => s.type === lineType);
              if (server && LEGACY_CLOUD2_CLOUD5_URLS.has(server.serverUrl?.replace(/\/api$/, ""))) {
                server.serverUrl = CLOUD2_CLOUD5_BASE_URL;
                migratedHongKongServer = true;
              }
            }
            if (!hasCloud2) {
              deployMethodData.server.push({
                type: "cloud2",
                serverUrl: CLOUD2_CLOUD5_BASE_URL
              });
            }
            if (!hasCloud3) {
              deployMethodData.server.push({
                type: "cloud3",
                serverUrl: "https://api-cn.tgebrowser.com"
              });
            }
            if (!hasCloud4) {
              deployMethodData.server.push({
                type: "cloud4",
                serverUrl: "https://beta.tgebrowser.com"
              });
            }
            if (!hasCloud5) {
              deployMethodData.server.push({
                type: "cloud5",
                serverUrl: CLOUD2_CLOUD5_BASE_URL
              });
            }
            if (!hasCloud6) {
              deployMethodData.server.push({
                type: "cloud6",
                serverUrl: "https://api-cn.tgebrowser.com"
              });
            }
            if (!hasCloud2 || !hasCloud3 || !hasCloud4 || !hasCloud5 || !hasCloud6 || migratedHongKongServer) {
              await window.api.save(`globalSettings_${teamId}`, globalSettingsRes.data);
              clearDeploymentConfigCache();
            }
          }
          console.log("🔄 [渲染进程] 恢复线路状态:", {
            deployLocal,
            deployMethodKey: deployMethodData?.key,
            server: deployMethodData?.server
          });
          let initialLineKey = "cloud";
          try {
            const config = await getDeploymentConfigSnapshot();
            initialLineKey = config.cloudKey || "cloud";
            if (isTeamRouteActive(config.teamRoute)) {
              const teamDeployMode = config.teamRoute?.deployMode;
              if (teamDeployMode === "privateLAN" || teamDeployMode === "privatePublic") {
                initialLineKey = "local";
              }
            }
          } catch {
          }
          setLineMenuKey(initialLineKey);
          setDeployMethod(deployMethodData);
          try {
            const config = await getDeploymentConfigSnapshot();
            setHasTeamRoute(isTeamRouteActive(config.teamRoute));
            setTeamRouteEnabled(config.teamRoute?.enabled ?? false);
            setTeamRouteDeployMode(config.teamRoute?.deployMode ?? null);
          } catch {
            setHasTeamRoute(false);
            setTeamRouteEnabled(false);
            setTeamRouteDeployMode(null);
          }
        } catch (error) {
          console.error("❌ [渲染进程] 初始化线路状态失败:", error);
          setLineMenuKey("cloud");
        } finally {
          setIsInitialized(true);
        }
      } else {
        setLineMenuKey("cloud");
        setIsInitialized(true);
      }
    };
    init();
  }, []);
  reactExports.useEffect(() => {
    if (!isInitialized) return;
    const refreshTeamRoute = async () => {
      try {
        const config = await getDeploymentConfigSnapshot(true);
        const newVal = isTeamRouteActive(config.teamRoute);
        setHasTeamRoute(newVal);
        setTeamRouteEnabled(config.teamRoute?.enabled ?? false);
        setTeamRouteDeployMode(config.teamRoute?.deployMode ?? null);
      } catch {
      }
    };
    const timer = setInterval(refreshTeamRoute, 3e4);
    return () => clearInterval(timer);
  }, [isInitialized]);
  reactExports.useEffect(() => {
  }, [privateServiceModalOpen]);
  const lineItemsRef = reactExports.useRef(dynamicLineItems);
  const lineMenuKeyRef = reactExports.useRef(lineMenuKey);
  reactExports.useEffect(() => {
    lineItemsRef.current = dynamicLineItems;
  }, [dynamicLineItems]);
  reactExports.useEffect(() => {
    lineMenuKeyRef.current = lineMenuKey;
  }, [lineMenuKey]);
  const autoSwitchToFastestGreenLine = reactExports.useCallback(
    async (latencies) => {
      if (hasAutoSwitchedRef.current || !autoSwitchEnabled) {
        return;
      }
      if (teamRouteDeployMode === "privatePublic") {
        hasAutoSwitchedRef.current = true;
        return;
      }
      const cloudLines = ["cloud", "cloud2", "cloud3", "cloud4", "cloud5", "cloud6"];
      const greenLines = cloudLines.filter((line) => {
        const latency = latencies[line];
        return latency && latency < 100 && latency < 9999;
      }).map((line) => ({
        key: line,
        latency: latencies[line]
      })).sort((a, b) => a.latency - b.latency);
      if (greenLines.length === 0) {
        console.log("🔍 [自动切换] 没有找到绿色线路（延迟 < 100ms），不切换");
        return;
      }
      const fastestGreenLine = greenLines[0];
      if (lineMenuKeyRef.current === fastestGreenLine.key) {
        console.log(
          `🔍 [自动切换] 当前线路 ${lineMenuKeyRef.current} 已经是最快的绿色线路，无需切换`
        );
        hasAutoSwitchedRef.current = true;
        return;
      }
      const currentLatency = latencies[lineMenuKeyRef.current || ""];
      if (currentLatency && currentLatency < 100 && currentLatency < 9999) {
        console.log(
          `🔍 [自动切换] 当前线路 ${lineMenuKeyRef.current} 也是绿色线路（${currentLatency}ms），保持不变`
        );
        hasAutoSwitchedRef.current = true;
        return;
      }
      console.log(
        `🔄 [自动切换] 静默切换到最快的绿色线路: ${fastestGreenLine.key} (${fastestGreenLine.latency}ms)`
      );
      try {
        if (window.api) {
          const teamId_ = await window.api.get("currentTeamId");
          const teamId = teamId_.data;
          const res = await window.api.get(`globalSettings_${teamId}`);
          const globalSettings = res.data;
          if (globalSettings.deployMethod) {
            globalSettings.deployMethod.key = fastestGreenLine.key;
            await window.api.save(`globalSettings_${teamId}`, globalSettings);
            setLineMenuKey(fastestGreenLine.key);
            await window.api.save(`needDeploySync_${teamId}`, true);
            if (teamRouteDeployMode !== "privatePublic") {
              await window.api.save("deploy_local", false);
            }
            clearDeploymentConfigCache();
            await window.api.save(`cloudLinePreference_${teamId}`, fastestGreenLine.key);
            hasAutoSwitchedRef.current = true;
            window.dispatchEvent(
              new CustomEvent("deploy-method-changed", {
                detail: { lineType: fastestGreenLine.key }
              })
            );
            console.log(
              `✅ [自动切换] 已切换到 ${fastestGreenLine.key} (${fastestGreenLine.latency}ms)`
            );
          }
        }
      } catch (error) {
        console.error("❌ [自动切换] 切换失败:", error);
      }
    },
    [autoSwitchEnabled]
  );
  const batchTestLatency = reactExports.useCallback(
    async (_isFirstCheck = false) => {
      if (!lineItemsRef.current || lineItemsRef.current.length === 0) {
        return;
      }
      const extractTestableItems = (items) => {
        const testable = [];
        items?.forEach((item) => {
          if (!item || item.type === "divider") return;
          if ("children" in item && item.children) {
            testable.push(...extractTestableItems(item.children));
          } else if (item.key && item.key !== "cloud-group") {
            testable.push({ key: String(item.key) });
          }
        });
        return testable;
      };
      const validItems = extractTestableItems(lineItemsRef.current);
      const results = [];
      for (const item of validItems) {
        const keyStr = item.key;
        try {
          await new Promise((resolve) => setTimeout(resolve, 50));
          const latency = await testLatency(keyStr);
          results.push({ key: keyStr, latency });
        } catch (error) {
          console.warn(`Failed to test ${keyStr}:`, error);
          results.push({ key: keyStr, latency: 9999 });
        }
      }
      try {
        const updated = {};
        results.forEach((result) => {
          updated[result.key] = result.latency;
        });
        setLatencyMap(updated);
        setIsFakeLatency(false);
        if (_isFirstCheck) {
          await autoSwitchToFastestGreenLine(updated);
        }
      } catch (error) {
        console.error("Batch latency test failed:", error);
      }
    },
    [autoSwitchToFastestGreenLine]
  );
  reactExports.useEffect(() => {
    if (!isInitialized) {
      return;
    }
    const initialTimer = setTimeout(() => {
      batchTestLatency(true);
    }, 2e3);
    const timer = setInterval(() => {
      batchTestLatency(false);
    }, 3e5);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(timer);
    };
  }, [batchTestLatency, isInitialized]);
  const showLineModal = (key) => {
    setSelectedLineKey(key);
    setLineModalOpen(true);
  };
  if (!isInitialized || lineMenuKey === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { style: LINES_SETTINGS_STYLES.loadingButton, type: "text", disabled: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("settings:lines.loading") }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dropdown,
      {
        menu: {
          items: dynamicLineItems,
          selectable: true,
          selectedKeys: [lineMenuKey],
          onClick: ({ key }) => {
            if (key === "cloud-group") {
              return;
            }
            const currentPath = location.pathname;
            const currentHash = location.hash;
            const isLoginPage = currentPath === "/user/login" || currentPath.startsWith("/user/login") || currentHash === "#/user/login" || currentHash.startsWith("#/user/login");
            if (key === lineMenuKey) {
              if (key === "local") {
                if (isLoginPage) {
                  showInfo(t("settings:lines.switchNotSupported"));
                  return;
                }
                sessionStorage.setItem("settings-active-tab", "globalSettings");
                sessionStorage.setItem("global-settings-active-tab", "deployMethod");
                if (location.pathname === "/settings" || location.hash === "#/settings") {
                  window.dispatchEvent(new CustomEvent("settings-tab-change"));
                } else {
                  navigate("/settings");
                }
              }
              return;
            }
            if (key === "local") {
              if (isLoginPage) {
                showInfo(t("settings:lines.switchNotSupported"));
                return;
              }
              sessionStorage.setItem("settings-active-tab", "globalSettings");
              sessionStorage.setItem("global-settings-active-tab", "deployMethod");
              if (location.pathname === "/settings" || location.hash === "#/settings") {
                window.dispatchEvent(new CustomEvent("settings-tab-change"));
              } else {
                navigate("/settings");
              }
              return;
            }
            showLineModal(key);
          }
        },
        placement: "bottom",
        arrow: { pointAtCenter: true },
        overlayClassName: styles.linesDropdown,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            style: {
              ...LINES_SETTINGS_STYLES.switchButtonWithGap,
              justifyContent: "space-between",
              height: 42,
              color: "var(--Basic_light-6, #2E3A59)",
              fontFamily: "PingFang SC",
              fontSize: "1rem"
              // 16px
            },
            type: "text",
            children: [
              effectiveLineKey === "local" ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: UserSvg }) : /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: Cloud }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lineKeyToLabelMap[effectiveLineKey] || t("settings:lines.line") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.375rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SignalBars,
                  {
                    level: getSignalLevel(latencyMap[effectiveLineKey] || 0, effectiveLineKey),
                    latency: latencyMap[effectiveLineKey],
                    lineType: effectiveLineKey
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      ...LINES_SETTINGS_STYLES.latencyStatusText,
                      color: getLatencyStatus(latencyMap[effectiveLineKey] || 0, effectiveLineKey).color,
                      fontFamily: '"PingFang SC"',
                      fontSize: "0.75rem"
                      // 12px
                    },
                    children: isTestingLatency[effectiveLineKey] ? "..." : latencyMap[effectiveLineKey] !== void 0 ? getLatencyStatus(latencyMap[effectiveLineKey], effectiveLineKey).text : "..."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: AltArrowDown })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PrivateServiceModal,
      {
        open: privateServiceModalOpen,
        onClose: () => setPrivateServiceModalOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ContactModal,
      {
        open: contractOpen,
        onClose: () => setContractOpen(false),
        qrCodes,
        activeTab: activeQRTab,
        onTabChange: setActiveQRTab
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ApplyPrivateServiceModal,
      {
        open: contractOpen,
        onClose: () => setContractOpen(false),
        hasActiveSubscription
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LineSwitchModal,
      {
        open: lineModalOpen,
        onClose: () => setLineModalOpen(false),
        selectedLineKey,
        onConfirm: async () => {
          let hasOpenEnvs = false;
          try {
            const openEnvs = await window.api.allWindow();
            if (openEnvs && openEnvs.length > 0) {
              hasOpenEnvs = true;
            }
          } catch (error) {
            console.warn("获取打开环境列表失败:", error);
          }
          if (hasOpenEnvs) {
            Modal.confirm({
              title: t("settings:lines.switchConfirm"),
              content: t("settings:lines.switchWarning"),
              centered: true,
              okText: t("common:actions.confirm"),
              cancelText: t("common:actions.cancel"),
              onOk: async () => {
                await window.api.closeAll();
                switchLine(selectedLineKey);
                setLineModalOpen(false);
              }
            });
          } else {
            switchLine(selectedLineKey);
            setLineModalOpen(false);
          }
        }
      }
    )
  ] });
};
export {
  CountryCN as C,
  Logo as L,
  CountryUS as a,
  CountryRU as b,
  LinesSettings as c,
  ContractUs as d,
  styles as s
};
