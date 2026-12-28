import { j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
const RulerCrossPenActiveSvg = "" + new URL("RulerCrossPen-Active-CAYurG2Y.svg", import.meta.url).href;
const RulerCrossPenSvg = "" + new URL("RulerCrossPen-Db4dGEUR.svg", import.meta.url).href;
const RulerCrossPenIcon = ({
  active = false,
  className,
  style,
  size = 20,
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
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: RulerCrossPenActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: RulerCrossPenSvg, className, style: iconStyle, onClick });
};
const StopActiveSvg = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.9843%2010.1995C18.9843%2014.8019%2015.2533%2018.5329%2010.651%2018.5329C6.04859%2018.5329%202.31763%2014.8019%202.31763%2010.1995C2.31763%205.59717%206.04859%201.86621%2010.651%201.86621C15.2533%201.86621%2018.9843%205.59717%2018.9843%2010.1995Z'%20stroke='white'%20stroke-width='1.5'/%3e%3cpath%20d='M7.31763%2010.1995C7.31763%208.6282%207.31763%207.84252%207.80578%207.35437C8.29394%206.86621%209.07961%206.86621%2010.651%206.86621C12.2223%206.86621%2013.008%206.86621%2013.4961%207.35437C13.9843%207.84252%2013.9843%208.6282%2013.9843%2010.1995C13.9843%2011.7709%2013.9843%2012.5566%2013.4961%2013.0447C13.008%2013.5329%2012.2223%2013.5329%2010.651%2013.5329C9.07961%2013.5329%208.29394%2013.5329%207.80578%2013.0447C7.31763%2012.5566%207.31763%2011.7709%207.31763%2010.1995Z'%20stroke='white'%20stroke-width='1.5'/%3e%3c/svg%3e";
const StopSvg = "data:image/svg+xml,%3csvg%20width='21'%20height='21'%20viewBox='0%200%2021%2021'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.9843%2010.9071C18.9843%2015.5094%2015.2533%2019.2404%2010.651%2019.2404C6.04859%2019.2404%202.31763%2015.5094%202.31763%2010.9071C2.31763%206.30469%206.04859%202.57373%2010.651%202.57373C15.2533%202.57373%2018.9843%206.30469%2018.9843%2010.9071Z'%20stroke='%232E3A59'%20stroke-width='1.5'/%3e%3cpath%20d='M7.31763%2010.9071C7.31763%209.33572%207.31763%208.55004%207.80578%208.06189C8.29394%207.57373%209.07961%207.57373%2010.651%207.57373C12.2223%207.57373%2013.008%207.57373%2013.4961%208.06189C13.9843%208.55004%2013.9843%209.33572%2013.9843%2010.9071C13.9843%2012.4784%2013.9843%2013.2641%2013.4961%2013.7522C13.008%2014.2404%2012.2223%2014.2404%2010.651%2014.2404C9.07961%2014.2404%208.29394%2014.2404%207.80578%2013.7522C7.31763%2013.2641%207.31763%2012.4784%207.31763%2010.9071Z'%20stroke='%232E3A59'%20stroke-width='1.5'/%3e%3c/svg%3e";
const StopIcon = ({
  active = false,
  className,
  style,
  size = 20,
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
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: StopActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: StopSvg, className, style: iconStyle, onClick });
};
export {
  RulerCrossPenIcon as R,
  StopIcon as S
};
