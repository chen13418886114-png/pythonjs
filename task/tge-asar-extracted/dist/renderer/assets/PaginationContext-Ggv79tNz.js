import { r as reactExports, j as jsxRuntimeExports } from "./react-dnd-vendor-BCI56p8z.js";
import { A as useLocation, E as isPrivateDeployment } from "./index-DIDChr1b.js";
const PaginationContext = reactExports.createContext(null);
const showPaginationRoutes = [
  "/envs/list",
  "/recyclebin",
  "/team",
  "/groups",
  "/bookmarks",
  "/extension",
  "/proxy/list"
];
const getCachedPagination = (path) => {
  try {
    const raw = localStorage.getItem(`pagination-${path}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const page = typeof parsed.page === "number" && parsed.page > 0 ? parsed.page : 1;
        const pageSize = typeof parsed.pageSize === "number" && parsed.pageSize > 0 ? parsed.pageSize : 10;
        return {
          show: false,
          total: 0,
          page,
          pageSize
        };
      }
    }
  } catch (error) {
    console.warn(`Failed to parse pagination cache for ${path}:`, error);
    localStorage.removeItem(`pagination-${path}`);
  }
  return {
    show: false,
    total: 0,
    page: 1,
    pageSize: 10
  };
};
const autoDowngradePageSize = async (pageSize) => {
  const isPrivate = await isPrivateDeployment();
  const maxSize = isPrivate ? 1e3 : 200;
  if (pageSize > maxSize) {
    console.log(
      `🔄 检测到${isPrivate ? "私有化" : "云端"}服务，分页大小从 ${pageSize} 自动降级到 ${maxSize}`
    );
    return maxSize;
  }
  return pageSize;
};
const PaginationProvider = ({ children }) => {
  const location = useLocation();
  const activeCachePathRef = reactExports.useRef(location.pathname);
  const userChangedPageSizeRef = reactExports.useRef(false);
  const [pagination, setPagination] = reactExports.useState(() => {
    if (showPaginationRoutes.includes(location.pathname)) {
      const cached = getCachedPagination(location.pathname);
      return {
        ...cached,
        show: true,
        ready: true,
        path: location.pathname
      };
    }
    return {
      show: false,
      total: 0,
      page: 1,
      pageSize: 10,
      ready: false,
      path: location.pathname
    };
  });
  reactExports.useLayoutEffect(() => {
    const pathname = location.pathname;
    activeCachePathRef.current = pathname;
    if (!showPaginationRoutes.includes(pathname)) {
      setPagination((prev) => {
        const shouldUpdate = prev.show !== false || prev.ready !== false || prev.path !== pathname;
        if (!shouldUpdate) return prev;
        return { ...prev, show: false, ready: false, path: pathname };
      });
      return;
    }
    const cachedState = getCachedPagination(pathname);
    userChangedPageSizeRef.current = false;
    setPagination((prev) => {
      return {
        ...prev,
        page: cachedState.page,
        pageSize: cachedState.pageSize,
        total: 0,
        show: true,
        ready: true,
        path: pathname,
        routeChangeToken: (prev.routeChangeToken ?? 0) + 1
      };
    });
    if (cachedState.pageSize <= 200) {
      return;
    }
    let cancelled = false;
    autoDowngradePageSize(cachedState.pageSize).then((adjustedPageSize) => {
      if (cancelled) return;
      if (adjustedPageSize === cachedState.pageSize) return;
      setPagination((prev) => {
        if (prev.pageSize === adjustedPageSize) return prev;
        return { ...prev, pageSize: adjustedPageSize };
      });
      localStorage.setItem(
        `pagination-${pathname}`,
        JSON.stringify({
          page: cachedState.page,
          pageSize: adjustedPageSize
        })
      );
    });
    return () => {
      cancelled = true;
    };
  }, [location.pathname]);
  reactExports.useEffect(() => {
    const cachePath = activeCachePathRef.current;
    if (showPaginationRoutes.includes(cachePath) && pagination.page > 0) {
      const cacheKey = `pagination-${cachePath}`;
      const newCacheData = {
        page: pagination.page,
        pageSize: pagination.pageSize
      };
      console.log("[PaginationContext] Saving to localStorage:", cacheKey, newCacheData);
      const currentCache = localStorage.getItem(cacheKey);
      let currentData = null;
      if (currentCache) {
        try {
          const parsed = JSON.parse(currentCache);
          currentData = parsed && typeof parsed === "object" ? parsed : null;
        } catch {
          localStorage.removeItem(cacheKey);
          currentData = null;
        }
      }
      const currentPage = currentData && typeof currentData.page === "number" ? currentData.page : void 0;
      const currentPageSize = currentData && typeof currentData.pageSize === "number" ? currentData.pageSize : void 0;
      if (currentPage !== pagination.page || currentPageSize !== pagination.pageSize) {
        localStorage.setItem(cacheKey, JSON.stringify(newCacheData));
        console.log("[PaginationContext] Updated localStorage:", {
          from: currentPageSize,
          to: pagination.pageSize
        });
      }
    }
  }, [pagination.page, pagination.pageSize]);
  const setCurrentPage = reactExports.useCallback((page) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);
  const setPageSize = reactExports.useCallback((size) => {
    if (!userChangedPageSizeRef.current) {
      const cachePath = activeCachePathRef.current;
      if (showPaginationRoutes.includes(cachePath)) {
        const cached = getCachedPagination(cachePath);
        if (size !== cached.pageSize) {
          return;
        }
      }
    }
    setPagination((prev) => {
      if (prev.pageSize === size) return prev;
      return { ...prev, pageSize: size };
    });
  }, []);
  const setPageSizeFromUI = reactExports.useCallback((size) => {
    userChangedPageSizeRef.current = true;
    setPagination((prev) => {
      if (prev.pageSize === size) return prev;
      return { ...prev, pageSize: size };
    });
  }, []);
  const setTotal = reactExports.useCallback((total) => {
    setPagination((prev) => ({ ...prev, total }));
  }, []);
  const setReady = reactExports.useCallback((ready) => {
    setPagination((prev) => ({ ...prev, ready }));
  }, []);
  const contextValue = reactExports.useMemo(
    () => ({
      pagination,
      setPagination,
      setCurrentPage,
      setPageSize,
      setPageSizeFromUI,
      setTotal,
      setReady
    }),
    // setPagination 是 useState 返回的稳定引用，无需加入依赖数组
    [pagination, setCurrentPage, setPageSize, setPageSizeFromUI, setReady, setTotal]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PaginationContext.Provider, { value: contextValue, children });
};
const usePagination = () => {
  const context = reactExports.useContext(PaginationContext);
  if (!context) {
    throw new Error("usePagination must be used within a PaginationProvider");
  }
  return context;
};
export {
  PaginationProvider as P,
  usePagination as u
};
