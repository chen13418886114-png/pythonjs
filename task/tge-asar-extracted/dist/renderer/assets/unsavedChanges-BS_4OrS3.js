import { $ as create } from "./index-DIDChr1b.js";
const useUnsavedChangesStore = create((set) => ({
  hasUnsavedChanges: false,
  setHasUnsavedChanges: (hasChanges) => set({ hasUnsavedChanges: hasChanges })
}));
export {
  useUnsavedChangesStore as u
};
