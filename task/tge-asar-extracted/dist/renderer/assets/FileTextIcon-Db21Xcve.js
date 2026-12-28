import { j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
const FileTextActiveSvg = "" + new URL("FileText-Active-BebdBcaq.svg", import.meta.url).href;
const FileTextSvg = "" + new URL("FileText-BTMGnOGe.svg", import.meta.url).href;
const FileTextIcon = ({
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
    return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FileTextActiveSvg, className, style: iconStyle, onClick });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: FileTextSvg, className, style: iconStyle, onClick });
};
export {
  FileTextIcon as F
};
