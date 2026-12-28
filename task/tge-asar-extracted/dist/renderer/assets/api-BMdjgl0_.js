import { s as request } from "./index-DIDChr1b.js";
async function getProxyList(params) {
  return request("/api/proxies/list", {
    method: "GET",
    params: {
      ...params
    }
  });
}
async function getProxy(id) {
  return request(`/api/proxies/${id}`, {
    method: "GET"
  });
}
async function randomProxies(count, protocol, onlyUnboundEnv) {
  let url = `/api/proxies/random/${count}?protocol=${protocol}`;
  if (onlyUnboundEnv === "true") {
    url += "&onlyUnboundEnv=true";
  }
  return request(url, {
    method: "GET"
  });
}
async function addProxy(data) {
  return request("/api/proxies", {
    method: "POST",
    data
  });
}
async function addProxies(data) {
  return request("/api/proxies/batch", {
    method: "POST",
    data
  });
}
async function updateProxy(data) {
  return request(`/api/proxies/${data.id}`, {
    method: "PUT",
    data
  });
}
async function updateProxysBatch(data) {
  return request(`/api/proxies/batch`, {
    method: "PUT",
    data
  });
}
async function removeProxies(ids) {
  return request("/api/proxies/batch/delete", {
    method: "POST",
    data: { ids }
  });
}
async function addProxyGroup(data) {
  return request("/api/proxies/group", {
    method: "POST",
    data
  });
}
async function getProxyGroups() {
  return request("/api/proxies/group/list", {
    method: "GET"
  });
}
async function assignGroup(proxyIds, groupId) {
  return request("/api/proxies/group/assign", {
    method: "POST",
    data: {
      proxyIds,
      groupId
    }
  });
}
async function delGroup(groupId) {
  return request(`/api/proxies/group/${groupId}`, {
    method: "DELETE"
  });
}
async function getCheckerOptions() {
  const res = await request("/api/proxies/checker/options", {
    method: "GET"
  });
  return res.data ?? [];
}
async function setIPChecker(proxyIds, ipChecker) {
  return request("/api/proxies/setChecker", {
    method: "POST",
    data: {
      proxyIds: proxyIds.map(String),
      ipChecker
    }
  });
}
export {
  getProxyList as a,
  getProxyGroups as b,
  addProxy as c,
  updateProxysBatch as d,
  getProxy as e,
  addProxies as f,
  getCheckerOptions as g,
  removeProxies as h,
  addProxyGroup as i,
  delGroup as j,
  assignGroup as k,
  randomProxies as r,
  setIPChecker as s,
  updateProxy as u
};
