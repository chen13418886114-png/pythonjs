import { s as request } from "./index-DIDChr1b.js";
async function getGroups(params) {
  const queryParams = {};
  if (params) {
    if (params.sortField) queryParams.sortField = params.sortField;
    if (params.sortOrder) queryParams.sortOrder = params.sortOrder;
    if (params.current !== void 0) queryParams.current = params.current;
    if (params.pageSize) queryParams.pageSize = params.pageSize;
    if (params.keyword !== void 0) queryParams.keyword = params.keyword;
  }
  return request("/api/groups/list", {
    method: "GET",
    params: Object.keys(queryParams).length > 0 ? queryParams : void 0
  });
}
async function getGroupsData() {
  return getGroups();
}
async function createGroup(data) {
  return request("/api/groups", {
    method: "POST",
    data
  });
}
async function orderGroup(data) {
  return request("/api/groups/order", {
    method: "PUT",
    data
  });
}
async function updateGroup(id, data) {
  return request(`/api/groups/${id}`, {
    method: "PUT",
    data
  });
}
async function deleteGroup(id) {
  return request(`/api/groups/${id}`, {
    method: "DELETE"
  });
}
async function batchDeleteGroup(ids) {
  return request(`/api/groups/batch`, {
    method: "DELETE",
    data: {
      ids
    }
  });
}
async function batchAssignToGroup(groupId, ids) {
  return request(`/api/envs/batch/group/${groupId}`, {
    method: "PUT",
    data: { ids }
  });
}
async function batchRemoveFromGroup(ids) {
  return request(`/api/envs/batch/group`, {
    method: "DELETE",
    data: { ids }
  });
}
export {
  batchAssignToGroup as a,
  batchRemoveFromGroup as b,
  createGroup as c,
  getGroups as d,
  batchDeleteGroup as e,
  deleteGroup as f,
  getGroupsData as g,
  orderGroup as o,
  updateGroup as u
};
