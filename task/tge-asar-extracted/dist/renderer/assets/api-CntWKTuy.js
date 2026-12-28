import { s as request } from "./index-DIDChr1b.js";
async function getTeams(params) {
  return request("/api/teams/members/list", {
    method: "GET",
    params
  });
}
async function deleteMembers(memberIds, action) {
  return request(`/api/teams/members`, {
    method: "DELETE",
    data: {
      memberIds,
      action
    }
  });
}
async function enableMembers(memberIds) {
  return request(`/api/teams/members/enable`, {
    method: "POST",
    data: {
      memberIds
    }
  });
}
async function disbleMembers(memberIds) {
  return request(`/api/teams/members/disable`, {
    method: "POST",
    data: {
      memberIds
    }
  });
}
async function inviteMembers(data) {
  return request(`/api/teams/invite`, {
    method: "POST",
    data
  });
}
async function createMemberAccountByAdmin(data) {
  return request(`/api/teams/members/create-account`, {
    method: "POST",
    data
  });
}
async function updateMembers(memberId, data) {
  return request(`/api/teams/members/${memberId}`, {
    method: "PUT",
    data
  });
}
async function updateMemberAccount(memberId, data) {
  return request(`/api/teams/members/${memberId}/account`, {
    method: "PUT",
    data
  });
}
async function recordEnvironmentCreate(teamId, count = 1) {
  return request(`/api/teams/${teamId}/create/record/${count}`, {
    method: "POST"
  });
}
async function updateTeamName(id, name) {
  return request(`/api/teams/${id}/name`, {
    method: "PUT",
    data: { name }
  });
}
async function getRouteConfig() {
  return request("/api/teams/route-config", {
    method: "GET"
  });
}
async function updateRouteConfig(teamId, routeConfig) {
  return request(`/api/teams/${teamId}/route-config`, {
    method: "PUT",
    data: { routeConfig }
  });
}
export {
  updateMembers as a,
  deleteMembers as b,
  createMemberAccountByAdmin as c,
  disbleMembers as d,
  enableMembers as e,
  updateRouteConfig as f,
  getTeams as g,
  updateTeamName as h,
  inviteMembers as i,
  getRouteConfig as j,
  recordEnvironmentCreate as r,
  updateMemberAccount as u
};
