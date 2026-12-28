import { $ as create, df as persist } from "./index-DIDChr1b.js";
const useLocalSettingsStore = create()(
  persist(
    (set) => ({
      showGuide: true,
      setShowGuide: (show) => set({ showGuide: show }),
      guideShownOnce: false,
      setGuideShownOnce: (shown) => set({ guideShownOnce: shown })
    }),
    {
      name: "local-settings-store"
    }
  )
);
export {
  useLocalSettingsStore as u
};
