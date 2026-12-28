import { dg as App } from "./index-DIDChr1b.js";
function useAntdMessage() {
  const { message } = App.useApp();
  return message;
}
export {
  useAntdMessage as u
};
