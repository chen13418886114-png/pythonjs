import { s as request, ay as uploadRequest } from "./index-DIDChr1b.js";
async function getEnvs(params) {
  return request("/api/envs/list", {
    method: "GET",
    params
  });
}
async function getEnvsV2(params) {
  return request("/api/envs/v2/list", {
    method: "GET",
    params
  });
}
async function getEnv(id) {
  return request(`/api/envs/${id}`, {
    method: "GET"
  });
}
async function batchGetEnvs(ids) {
  return request(`/api/envs/batch/detail?ids=${ids.join(",")}`, {
    method: "GET"
  });
}
async function getEnvCount() {
  return request(`/api/envs/count`, {
    method: "GET"
  });
}
async function createEnv(data) {
  return request("/api/envs", {
    method: "POST",
    data
  });
}
async function createEnvs(data, requestId) {
  return request("/api/envs/batch", {
    method: "POST",
    data,
    requestId
  });
}
async function cancelEnvBatch(batchId) {
  return request("/api/envs/batch/cancel", {
    method: "POST",
    data: { batchId }
  });
}
async function updateEnv(id, data) {
  return request(`/api/envs/${id}`, {
    method: "PUT",
    data
  });
}
async function updateEnvlastOpenTime(ids) {
  return request(`/api/envs/open?ids=${ids.join(",")}`, {
    method: "PUT"
  });
}
async function exportEnvs(ids, format, exportPw, groupId) {
  const params = new URLSearchParams();
  if (ids && ids.length) params.set("ids", ids.join(","));
  if (format) params.set("format", format);
  if (exportPw) params.set("exportPw", "true");
  if (groupId) params.set("groupId", String(groupId));
  const query = params.toString() ? `?${params.toString()}` : "";
  const url = `/api/envs/export${query}`;
  return request(url, {
    method: "GET",
    responseType: "blob"
    // 关键：返回文件流
  });
}
async function importEnvs(file) {
  const formData = new FormData();
  formData.append("file", file);
  return uploadRequest("/api/envs/import", formData);
}
async function exportEnvsTemplates() {
  const url = `/api/envs/export-template`;
  const res = await request(url, {
    method: "GET",
    responseType: "blob"
  });
  return res;
}
async function updateEnvsCookieBatch(items) {
  return request("/api/envs/batch/update-cookie", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: { items }
  });
}
async function updateEnvsStartpageBatch(envIds, field, value) {
  return request("/api/envs/batch/update", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      envIds,
      field,
      value
    }
  });
}
async function updateEnvsProxyBatch(envIds, field, value) {
  return request("/api/envs/batch/update", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      envIds,
      field,
      value
    }
  });
}
async function updateEnvsProxiesBatch(envIds, proxies) {
  return request("/api/envs/batch/update-proxy", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      envIds,
      proxies
    }
  });
}
async function updateEnvsTransferBatch(envIds, email, syncProxy, code) {
  return request("/api/envs/batch/transfer", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    data: {
      envIds,
      email,
      syncProxy: syncProxy || false,
      code: code || ""
    }
  });
}
async function deleteEnv(id) {
  return request(`/api/envs/${id}`, {
    method: "DELETE"
  });
}
async function removeEnvs(ids) {
  return request("/api/envs/batch/delete", {
    method: "POST",
    data: { ids }
  });
}
async function getRecyclebins(params) {
  return request("/api/envs/recyclebin/list", {
    method: "GET",
    params
  });
}
async function batchRestore(ids) {
  return request("/api/envs/recyclebin/batch-restore", {
    method: "PUT",
    data: { ids }
  });
}
async function batchPermanentDelete(ids) {
  return request("/api/envs/recyclebin/batch-delete", {
    method: "POST",
    data: { ids }
  });
}
async function recordEnvOpen(teamId, count) {
  return request(`/api/teams/${teamId}/record`, {
    method: "POST",
    data: {
      count
    }
  });
}
async function recordEnvCount(teamId, count) {
  return request(`/api/teams/${teamId}/count/record/${count}`, {
    method: "POST",
    data: {
      count
    }
  });
}
async function clearSyncCache(envIds) {
  return request("/api/envs/sync/clearCache", {
    method: "POST",
    data: { envIds }
  });
}
async function clearSyncCacheAll() {
  return request("/api/envs/sync/clearCache/all", {
    method: "POST"
  });
}
async function batchGetEnvsCookies(ids) {
  return request(
    `/api/envs/batch/cookies?ids=${ids.join(",")}`,
    {
      method: "GET"
    }
  );
}
export {
  recordEnvCount as A,
  clearSyncCacheAll as B,
  getEnvsV2 as a,
  batchGetEnvsCookies as b,
  getEnvs as c,
  batchGetEnvs as d,
  exportEnvs as e,
  updateEnvsProxiesBatch as f,
  getEnv as g,
  removeEnvs as h,
  deleteEnv as i,
  updateEnvsProxyBatch as j,
  updateEnv as k,
  updateEnvsStartpageBatch as l,
  clearSyncCache as m,
  importEnvs as n,
  updateEnvsTransferBatch as o,
  updateEnvsCookieBatch as p,
  cancelEnvBatch as q,
  recordEnvOpen as r,
  createEnvs as s,
  exportEnvsTemplates as t,
  updateEnvlastOpenTime as u,
  createEnv as v,
  getRecyclebins as w,
  batchPermanentDelete as x,
  batchRestore as y,
  getEnvCount as z
};
