import { r as reactExports } from "./react-dnd-vendor-BCI56p8z.js";
function useWindowSize() {
  const [windowSize, setWindowSize] = reactExports.useState({
    width: window.innerWidth,
    height: window.innerHeight,
    ratio: window.devicePixelRatio
  });
  reactExports.useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
        ratio: window.devicePixelRatio
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return windowSize;
}
export {
  useWindowSize as u
};
