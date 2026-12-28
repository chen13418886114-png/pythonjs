/**
 * 测试同步关系恢复（纯内存模拟，不依赖 better-sqlite3）
 *
 * 验证：云端数据有外键关联时，ID 映射后关联是否正确恢复
 * 测试场景：
 * 1. 代理分组 → 代理（groupId 映射）
 * 2. 环境分组 → 环境（groupId 映射）
 * 3. 代理 → 环境（proxyId 映射）
 * 4. 扩展 → 环境分组（extension_groups 关联表）
 */

// ========== 模拟云端数据（ID 从 101 开始，本地自增从 1 开始） ==========

const CLOUD_PROXY_GROUPS = [
  { id: 101, name: '日本线路', profileId: 'pg-101' },
  { id: 102, name: '美国线路', profileId: 'pg-102' }
]

const CLOUD_ENV_GROUPS = [
  { id: 201, name: '社交媒体', profileId: 'eg-201' },
  { id: 202, name: '电商运营', profileId: 'eg-202' }
]

const CLOUD_PROXIES = [
  { id: 301, protocol: 'socks5', host: '1.2.3.4', port: 1080, groupId: 101, profileId: 'px-301' },
  { id: 302, protocol: 'http', host: '5.6.7.8', port: 8080, groupId: 102, profileId: 'px-302' },
  { id: 303, protocol: 'socks5', host: '9.9.9.9', port: 1080, groupId: null, profileId: 'px-303' }
]

const CLOUD_ENVS = [
  { id: 401, browserName: 'Chrome', proxyId: 301, groupId: 201, profileId: 'env-401' },
  { id: 402, browserName: 'Chrome', proxyId: 302, groupId: 202, profileId: 'env-402' },
  { id: 403, browserName: 'Firefox', proxyId: null, groupId: 201, profileId: 'env-403' }
]

const CLOUD_EXTENSIONS = [
  { id: 501, name: 'AdBlock', assignToAll: false, profileId: 'ext-501', groups: [{ id: 201 }] },
  { id: 502, name: 'VPN', assignToAll: true, profileId: 'ext-502', groups: [] }
]

// ========== 模拟同步逻辑 ==========

function simulateSync() {
  // 本地表（自增 ID 从 1 开始）
  const localProxyGroups = []
  const localEnvGroups = []
  const localProxies = []
  const localEnvs = []
  const localExtensions = []
  const localExtGroups = []

  // ID 映射表
  const proxyGroupMap = new Map() // cloudId → localId
  const envGroupMap = new Map()
  const proxyMap = new Map()

  let nextId = 1

  // 1. 同步代理分组
  for (const cloud of CLOUD_PROXY_GROUPS) {
    const localId = nextId++
    localProxyGroups.push({ id: localId, name: cloud.name, profileId: cloud.profileId })
    proxyGroupMap.set(String(cloud.id), String(localId))
  }

  // 2. 同步环境分组
  for (const cloud of CLOUD_ENV_GROUPS) {
    const localId = nextId++
    localEnvGroups.push({ id: localId, name: cloud.name, profileId: cloud.profileId })
    envGroupMap.set(String(cloud.id), String(localId))
  }

  // 3. 同步代理（groupId 使用映射后的本地 ID）
  for (const cloud of CLOUD_PROXIES) {
    const localId = nextId++
    const localGroupId = cloud.groupId ? proxyGroupMap.get(String(cloud.groupId)) || null : null
    localProxies.push({
      id: localId,
      address: `${cloud.protocol}://${cloud.host}:${cloud.port}`,
      protocol: cloud.protocol,
      host: cloud.host,
      port: cloud.port,
      groupId: localGroupId,
      profileId: cloud.profileId
    })
    proxyMap.set(String(cloud.id), String(localId))
  }

  // 4. 同步环境（proxyId、groupId 使用映射后的本地 ID）
  for (const cloud of CLOUD_ENVS) {
    const localId = nextId++
    const localProxyId = cloud.proxyId ? proxyMap.get(String(cloud.proxyId)) || null : null
    const localGroupId = cloud.groupId ? envGroupMap.get(String(cloud.groupId)) || null : null
    localEnvs.push({
      id: localId,
      browserName: cloud.browserName,
      proxyId: localProxyId,
      groupId: localGroupId,
      profileId: cloud.profileId
    })
  }

  // 5. 同步扩展
  for (const cloud of CLOUD_EXTENSIONS) {
    const localId = nextId++
    localExtensions.push({
      id: localId,
      name: cloud.name,
      assignToAll: cloud.assignToAll,
      profileId: cloud.profileId
    })

    // 6. 同步 extension_groups 关联表
    if (cloud.groups?.length && !cloud.assignToAll) {
      for (const group of cloud.groups) {
        const localGroupId = envGroupMap.get(String(group.id))
        if (localGroupId) {
          localExtGroups.push({ extensionId: localId, groupId: localGroupId })
        }
      }
    }
  }

  return {
    localProxyGroups,
    localEnvGroups,
    localProxies,
    localEnvs,
    localExtensions,
    localExtGroups,
    proxyGroupMap,
    envGroupMap,
    proxyMap
  }
}

// ========== 测试用例 ==========

function findLocal(list, profileId) {
  return list.find((item) => item.profileId === profileId)
}

describe('同步关系恢复', () => {
  let localProxyGroups
  let localEnvGroups
  let localProxies
  let localEnvs
  let localExtensions
  let localExtGroups
  let proxyGroupMap
  let envGroupMap
  let proxyMap

  beforeAll(() => {
    const result = simulateSync()
    ;({
      localProxyGroups,
      localEnvGroups,
      localProxies,
      localEnvs,
      localExtensions,
      localExtGroups,
      proxyGroupMap,
      envGroupMap,
      proxyMap
    } = result)
  })

  describe('测试 1: ID 映射正确', () => {
    it('映射表与本地表数量正确', () => {
      expect(proxyGroupMap.size).toBe(2)
      expect(envGroupMap.size).toBe(2)
      expect(proxyMap.size).toBe(3)
      expect(localProxyGroups).toHaveLength(2)
      expect(localEnvGroups).toHaveLength(2)
      expect(localProxies).toHaveLength(3)
      expect(localEnvs).toHaveLength(3)
    })

    it('云端 ID → 本地 ID 映射正确', () => {
      // 云端 ID 101 → 本地 ID 1, 云端 ID 102 → 本地 ID 2
      expect(proxyGroupMap.get('101')).toBe('1')
      expect(proxyGroupMap.get('102')).toBe('2')
      expect(envGroupMap.get('201')).toBe('3')
      expect(envGroupMap.get('202')).toBe('4')
    })
  })

  describe('测试 2: 代理 groupId → 本地代理分组', () => {
    it('groupId 映射正确', () => {
      const proxy1 = findLocal(localProxies, 'px-301')
      const proxy2 = findLocal(localProxies, 'px-302')
      const proxy3 = findLocal(localProxies, 'px-303')

      expect(proxy1?.groupId).toBe('1')
      expect(proxy2?.groupId).toBe('2')
      expect(proxy3?.groupId).toBeNull()
    })

    it('地址计算正确', () => {
      const proxy1 = findLocal(localProxies, 'px-301')
      const proxy2 = findLocal(localProxies, 'px-302')

      expect(proxy1?.address).toBe('socks5://1.2.3.4:1080')
      expect(proxy2?.address).toBe('http://5.6.7.8:8080')
    })
  })

  describe('测试 3: 环境 proxyId/groupId → 本地代理/分组', () => {
    it('proxyId 关联正确', () => {
      const env1 = findLocal(localEnvs, 'env-401')
      const env2 = findLocal(localEnvs, 'env-402')
      const env3 = findLocal(localEnvs, 'env-403')

      expect(env1?.proxyId).toBe('5')
      expect(env2?.proxyId).toBe('6')
      expect(env3?.proxyId).toBeNull()
    })

    it('groupId 关联正确', () => {
      const env1 = findLocal(localEnvs, 'env-401')
      const env2 = findLocal(localEnvs, 'env-402')
      const env3 = findLocal(localEnvs, 'env-403')

      expect(env1?.groupId).toBe('3')
      expect(env2?.groupId).toBe('4')
      expect(env3?.groupId).toBe('3')
    })
  })

  describe('测试 4: JOIN 查询验证完整关联链路', () => {
    it('环境 → 代理 → 代理分组 → 环境分组 链路完整', () => {
      // 模拟 JOIN: 环境 + 代理 + 代理分组 + 环境分组
      const envWithProxyAndGroups = localEnvs.map((env) => {
        const proxy = localProxies.find((p) => String(p.id) === env.proxyId)
        const proxyGroup = proxy
          ? localProxyGroups.find((g) => String(g.id) === proxy.groupId)
          : null
        const envGroup = localEnvGroups.find((g) => String(g.id) === env.groupId)
        return {
          ...env,
          proxyAddress: proxy?.address || null,
          proxyGroupName: proxyGroup?.name || null,
          envGroupName: envGroup?.name || null
        }
      })

      const joinEnv1 = envWithProxyAndGroups.find((e) => e.profileId === 'env-401')
      expect(joinEnv1?.proxyAddress).toBe('socks5://1.2.3.4:1080')
      expect(joinEnv1?.proxyGroupName).toBe('日本线路')
      expect(joinEnv1?.envGroupName).toBe('社交媒体')

      const joinEnv2 = envWithProxyAndGroups.find((e) => e.profileId === 'env-402')
      expect(joinEnv2?.proxyGroupName).toBe('美国线路')
      expect(joinEnv2?.envGroupName).toBe('电商运营')

      const joinEnv3 = envWithProxyAndGroups.find((e) => e.profileId === 'env-403')
      expect(joinEnv3?.proxyAddress).toBeNull()
      expect(joinEnv3?.envGroupName).toBe('社交媒体')
    })
  })

  describe('测试 5: extension_groups 关联表', () => {
    it('AdBlock 关联到社交媒体分组', () => {
      expect(localExtGroups).toHaveLength(1)

      const adblockLocalId = findLocal(localExtensions, 'ext-501')?.id
      const socialGroupId = envGroupMap.get('201')
      const hasAdBlockRelation = localExtGroups.some(
        (eg) => eg.extensionId === adblockLocalId && String(eg.groupId) === socialGroupId
      )
      expect(hasAdBlockRelation).toBe(true)
    })

    it('VPN (assignToAll=true) 无分组关联', () => {
      const vpnLocalId = findLocal(localExtensions, 'ext-502')?.id
      const vpnRelations = localExtGroups.filter((eg) => eg.extensionId === vpnLocalId)
      expect(vpnRelations).toHaveLength(0)
    })
  })

  describe('测试 6: 未映射的引用安全降级', () => {
    it('未映射的 proxyId/groupId → null', () => {
      const CLOUD_ENVS_WITH_MISSING_REFS = [
        { id: 999, browserName: 'Edge', proxyId: 9999, groupId: 9999, profileId: 'env-999' }
      ]
      const envGroupMap2 = new Map() // 空映射
      const proxyMap2 = new Map()
      const envsCopy = [...localEnvs]

      for (const cloud of CLOUD_ENVS_WITH_MISSING_REFS) {
        const localProxyId = cloud.proxyId ? proxyMap2.get(String(cloud.proxyId)) || null : null
        const localGroupId = cloud.groupId ? envGroupMap2.get(String(cloud.groupId)) || null : null
        const localId =
          localEnvs.length +
          localProxies.length +
          localProxyGroups.length +
          localEnvGroups.length +
          localExtensions.length +
          10
        envsCopy.push({
          id: localId,
          browserName: cloud.browserName,
          proxyId: localProxyId,
          groupId: localGroupId,
          profileId: cloud.profileId
        })
      }

      const env999 = findLocal(envsCopy, 'env-999')
      expect(env999?.proxyId).toBeNull()
      expect(env999?.groupId).toBeNull()
    })
  })
})
