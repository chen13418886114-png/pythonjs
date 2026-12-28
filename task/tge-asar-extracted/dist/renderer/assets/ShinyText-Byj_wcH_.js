import { j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
/* empty css                   */
const ShinyText = ({
  text,
  disabled = false,
  speed = 5,
  className = "",
  style = {}
}) => {
  const animationDuration = `${speed}s`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `shiny-text ${disabled ? "disabled" : ""} ${className}`,
      style: { animationDuration, ...style },
      children: text
    }
  );
};
export {
  ShinyText as S
};
