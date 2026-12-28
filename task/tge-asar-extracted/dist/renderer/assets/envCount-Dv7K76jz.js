import { z as getEnvCount, A as recordEnvCount } from "./api-B2oM9QwQ.js";
import { a as useInitialState } from "./index-DIDChr1b.js";
const uploadEnvCountForPrivateDeployment = async (teamId) => {
  if (!teamId) return null;
  try {
    const res = await window.api?.get(`globalSettings_${teamId}`);
    const globalSettings = res?.data;
    if (globalSettings?.deployMethod?.key !== "local") {
      return null;
    }
    const envCountRes = await getEnvCount();
    const currentCount = envCountRes?.data || 0;
    if (!teamId) return null;
    await recordEnvCount(teamId, currentCount);
    const { refresh } = useInitialState.getState();
    await refresh();
    return currentCount;
  } catch (error) {
    console.error("上传私有化部署环境计数失败:", error);
    return null;
  }
};
export {
  uploadEnvCountForPrivateDeployment as u
};
