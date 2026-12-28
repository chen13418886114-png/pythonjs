# 代理商店后端设计文档

## 概述

本文档描述代理商店模块的后端设计方案，基于 NestJS + TypeORM 实现，支持住宅代理和静态代理的购买、订单管理等功能。

## 功能需求

- **代理类型**: 住宅代理 (residential) / 静态代理 (static)
- **住宅代理**: 按流量套餐购买，支持国家选择，支持免费试用套餐
- **静态代理**: 按国家、时长、数量购买
- **支付方式**: 钱包余额、支付宝、微信（复用已有钱包系统）

---

## 数据库实体设计

### 1. 代理套餐 (ProxyPackage)

定义可购买的代理套餐/产品。

```typescript
@Entity('proxy_package')
@Index('idx_package_type', ['proxyType'])
@Index('idx_package_active', ['isActive'])
export class ProxyPackage {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ comment: '套餐名称' })
  name: string

  @Column({ comment: '套餐标识: free/starter/medium/advanced/pro' })
  code: string

  @Column({ length: 50, nullable: true, comment: '供应商标识' })
  provider?: string

  @Column({ comment: '代理类型: residential/static' })
  proxyType: 'residential' | 'static'

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: '流量额度(G)，住宅代理用'
  })
  trafficQuota?: number

  @Column({ type: 'int', comment: '有效期(天)，0表示无限期' })
  durationDays: number

  @Column({ type: 'decimal', precision: 10, scale: 4, comment: '单价(每G或每个/天)' })
  unitPrice: number

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '套餐总价' })
  totalPrice: number

  @Column({ type: 'varchar', length: 10, default: 'CNY', comment: '货币类型' })
  currency: string

  @Column({ default: false, comment: '是否免费套餐' })
  isFree: boolean

  @Column({ type: 'int', default: 1, comment: '免费套餐每用户限购次数' })
  freeLimitPerUser: number

  @Column({ type: 'simple-json', nullable: true, comment: '支持的国家代码列表' })
  supportedCountries?: string[]

  @Column({ type: 'text', nullable: true, comment: '套餐描述' })
  description?: string

  @Column({ type: 'simple-json', nullable: true, comment: '套餐特性列表' })
  features?: string[]

  @Column({ type: 'int', default: 0, comment: '排序权重' })
  sortOrder: number

  @Column({ default: true, comment: '是否启用' })
  isActive: boolean

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
```

### 2. 代理订单 (ProxyOrder)

记录用户购买代理的订单信息。

```typescript
@Entity('proxy_order')
@Index('idx_order_no', ['orderNo'], { unique: true })
@Index('idx_order_user', ['userId'])
@Index('idx_order_team', ['teamId'])
@Index('idx_order_status', ['status'])
export class ProxyOrder {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true, length: 32, comment: '订单号' })
  orderNo: string

  @Column({ type: 'int', comment: '用户ID' })
  userId: number

  @Column({ type: 'int', nullable: true, comment: '团队ID' })
  teamId?: number

  @Column({ type: 'int', comment: '套餐ID' })
  packageId: number

  @Column({ comment: '代理类型: residential/static' })
  proxyType: 'residential' | 'static'

  @Column({ length: 10, nullable: true, comment: '国家代码(静态代理)' })
  country?: string

  @Column({ type: 'int', default: 1, comment: '购买数量' })
  quantity: number

  @Column({ type: 'int', comment: '购买时长(天)' })
  durationDays: number

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true, comment: '流量额度(G)' })
  trafficQuota?: number

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '原价' })
  originalPrice: number

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0, comment: '折扣率(百分比)' })
  discountRate: number

  @Column({ type: 'decimal', precision: 10, scale: 2, comment: '实付金额' })
  actualPrice: number

  @Column({ type: 'varchar', length: 10, default: 'CNY', comment: '货币类型' })
  currency: string

  @Column({ length: 20, comment: '支付方式: wallet/alipay/wechat' })
  paymentMethod: 'wallet' | 'alipay' | 'wechat'

  @Column({ length: 20, default: 'pending', comment: '订单状态' })
  status: 'pending' | 'paying' | 'paid' | 'completed' | 'cancelled' | 'failed'

  @Column({ length: 64, nullable: true, comment: '第三方支付单号' })
  transactionId?: string

  @Column({ type: 'timestamp', nullable: true, comment: '支付时间' })
  paidAt?: Date

  @Column({ type: 'timestamp', comment: '订阅开始时间' })
  startTime: Date

  @Column({ type: 'timestamp', comment: '订阅结束时间' })
  endTime: Date

  @Column({ type: 'text', nullable: true, comment: '备注' })
  remark?: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
```

### 3. 购买代理 (PurchasedProxy)

记录用户购买的代理信息，与自定义代理分离存储。

```typescript
@Entity('purchased_proxy')
@Index('idx_purchased_proxy_user', ['userId'])
@Index('idx_purchased_proxy_team', ['teamId'])
@Index('idx_purchased_proxy_order', ['orderId'])
@Index('idx_purchased_proxy_status', ['status'])
@Index('idx_purchased_proxy_category', ['proxyCategory'])
@Index('idx_purchased_proxy_expire', ['expireTime'])
export class PurchasedProxy {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'int', comment: '用户ID' })
  userId: number

  @Column({ type: 'int', nullable: true, comment: '团队ID' })
  teamId?: number

  @Column({ type: 'int', comment: '关联订单ID' })
  orderId: number

  @Column({ length: 32, comment: '关联订单号' })
  orderNo: string

  @Column({
    length: 50,
    comment: '代理分类: static_residential/static_datacenter/dynamic_residential/dynamic_datacenter'
  })
  proxyCategory:
    | 'static_residential'
    | 'static_datacenter'
    | 'dynamic_residential'
    | 'dynamic_datacenter'

  @Column({ length: 20, comment: '代理协议: http/https/socks5' })
  protocol: string

  @Column({ length: 255, comment: '代理主机地址' })
  host: string

  @Column({ type: 'int', comment: '代理端口' })
  port: number

  @Column({ length: 100, nullable: true, comment: '用户名' })
  username?: string

  @Column({ length: 100, nullable: true, comment: '密码' })
  password?: string

  @Column({ length: 10, nullable: true, comment: '国家代码' })
  country?: string

  @Column({ length: 50, nullable: true, comment: '城市' })
  city?: string

  @Column({ length: 50, nullable: true, comment: '供应商标识' })
  provider?: string

  @Column({ length: 100, nullable: true, comment: '供应商代理ID' })
  providerProxyId?: string

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
    comment: '流量配额(G)，动态代理用'
  })
  trafficQuota?: number

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0, comment: '已用流量(G)' })
  usedTraffic: number

  @Column({ type: 'timestamp', comment: '生效时间' })
  startTime: Date

  @Column({ type: 'timestamp', comment: '过期时间' })
  expireTime: Date

  @Column({ type: 'int', default: 1, comment: '状态: 1-正常 2-即将过期 3-已过期 4-已禁用' })
  status: number

  @Column({ length: 50, nullable: true, comment: '最后检测IP' })
  lastIp?: string

  @Column({ length: 50, nullable: true, comment: '最后检测国家' })
  lastCountry?: string

  @Column({ type: 'timestamp', nullable: true, comment: '最后检测时间' })
  lastCheckTime?: Date

  @Column({ type: 'text', nullable: true, comment: '备注' })
  remark?: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
```

### 4. 现有 Proxy 实体说明

原有的 `Proxy` 实体保持不变，仅用于存储用户自定义添加的代理。购买的代理使用独立的 `PurchasedProxy` 实体存储，实现数据隔离。

---

## API 接口设计

### 代理商店模块

| 接口                                      | 方法 | 说明         |
| ----------------------------------------- | ---- | ------------ |
| `/api/proxy-store/packages`               | GET  | 获取套餐列表 |
| `/api/proxy-store/orders`                 | POST | 创建订单     |
| `/api/proxy-store/orders`                 | GET  | 订单列表     |
| `/api/proxy-store/orders/:orderNo`        | GET  | 查询订单详情 |
| `/api/proxy-store/orders/:orderNo/cancel` | POST | 取消订单     |

### 购买代理列表模块

| 接口                                   | 方法 | 说明                 |
| -------------------------------------- | ---- | -------------------- |
| `/api/proxy-store/proxies`             | GET  | 获取购买的代理列表   |
| `/api/proxy-store/proxies/:id`         | GET  | 获取购买代理详情     |
| `/api/proxy-store/proxies/:id/check`   | POST | 检测单个购买代理     |
| `/api/proxy-store/proxies/batch-check` | POST | 批量检测购买代理     |
| `/api/proxy-store/proxies/stats`       | GET  | 获取购买代理统计信息 |

---

### 创建订单请求体

```typescript
interface CreateOrderDto {
  packageId: number
  proxyType: 'residential' | 'static'
  country?: string // 静态代理必填
  quantity: number
  durationDays: number
  paymentMethod: 'wallet' | 'alipay' | 'wechat'
}
```

### 查询购买代理列表请求参数

```typescript
interface QueryPurchasedProxyDto {
  // 分页参数
  current?: number // 当前页码，默认 1
  pageSize?: number // 每页数量，默认 20

  // 状态筛选
  status?: 'all' | 'normal' | 'expiring' | 'expired'
  // all: 全部
  // normal: 正常（未过期且距离过期 > 7天）
  // expiring: 即将过期（距离过期 <= 7天）
  // expired: 已过期

  // 代理类型筛选
  proxyCategory?:
    | 'static_residential'
    | 'static_datacenter'
    | 'dynamic_residential'
    | 'dynamic_datacenter'
  // static_residential: 静态住宅代理
  // static_datacenter: 静态机房代理
  // dynamic_residential: 动态住宅代理
  // dynamic_datacenter: 动态机房代理

  // 其他筛选
  country?: string // 国家代码筛选
  keyword?: string // 关键词搜索（IP、备注等）
  orderId?: number // 按订单ID筛选

  // 排序
  sortField?: 'id' | 'expireTime' | 'createdAt' | 'usedTraffic'
  sortOrder?: 'ASC' | 'DESC'
}
```

### 查询购买代理列表响应

```typescript
interface PurchasedProxyListResponse {
  success: boolean
  data: PurchasedProxyItem[]
  total: number
  current: number
  pageSize: number
}

interface PurchasedProxyItem {
  id: number
  orderId: number
  orderNo: string
  proxyCategory:
    | 'static_residential'
    | 'static_datacenter'
    | 'dynamic_residential'
    | 'dynamic_datacenter'
  proxyCategoryName: string // 类型中文名称
  protocol: string
  host: string
  port: number
  username?: string
  password?: string
  country?: string
  countryName?: string // 国家中文名称
  city?: string
  provider?: string
  trafficQuota?: number // 流量配额(G)
  usedTraffic: number // 已用流量(G)
  trafficPercent?: number // 流量使用百分比
  startTime: string
  expireTime: string
  remainingDays: number // 剩余天数
  status: number // 1-正常 2-即将过期 3-已过期 4-已禁用
  statusName: string // 状态中文名称
  lastIp?: string
  lastCountry?: string
  lastCheckTime?: string
  remark?: string
  createdAt: string
}
```

### 获取购买代理统计信息响应

```typescript
interface PurchasedProxyStatsResponse {
  success: boolean
  data: {
    total: number // 总数
    normal: number // 正常数量
    expiring: number // 即将过期数量
    expired: number // 已过期数量
    byCategory: {
      static_residential: number
      static_datacenter: number
      dynamic_residential: number
      dynamic_datacenter: number
    }
  }
}
```

---

## 模块结构

```
src/modules/proxy-store/
├── proxy-store.module.ts
├── proxy-store.controller.ts
├── proxy-store.service.ts
├── purchased-proxy.controller.ts    # 购买代理列表控制器
├── purchased-proxy.service.ts       # 购买代理列表服务
├── entities/
│   ├── proxy-package.entity.ts
│   ├── proxy-order.entity.ts
│   ├── purchased-proxy.entity.ts    # 购买代理实体
│   └── index.ts
└── dto/
    ├── create-order.dto.ts
    ├── query-order.dto.ts
    └── query-purchased-proxy.dto.ts # 查询购买代理DTO
```

---

## 业务流程

### 购买流程

```
1. 用户选择套餐/配置参数
2. 前端调用创建订单接口
3. 后端计算价格、生成订单
4. 根据支付方式:
   - wallet: 调用已有钱包服务扣款，订单完成
   - alipay/wechat: 返回支付URL，等待回调
5. 支付成功后:
   - 更新订单状态
   - 调用供应商API获取代理
   - 创建Proxy记录
```

---

## 注意事项

1. **事务处理**: 涉及金额操作必须使用数据库事务
2. **幂等性**: 支付回调需要做幂等处理
3. **订单超时**: 未支付订单需要定时任务自动取消
4. **钱包集成**: 复用已有的钱包余额和流水表
5. **数据隔离**: 购买代理与自定义代理使用独立表存储，查询时互不影响
6. **状态自动更新**: 定时任务自动更新代理状态（正常→即将过期→已过期）

---

## 购买代理列表业务逻辑

### 状态判断规则

```typescript
// 状态枚举
enum PurchasedProxyStatus {
  NORMAL = 1, // 正常
  EXPIRING = 2, // 即将过期（7天内）
  EXPIRED = 3, // 已过期
  DISABLED = 4 // 已禁用
}

// 状态判断逻辑
function calculateStatus(expireTime: Date): PurchasedProxyStatus {
  const now = new Date()
  const diffDays = Math.ceil((expireTime.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays <= 0) {
    return PurchasedProxyStatus.EXPIRED
  } else if (diffDays <= 7) {
    return PurchasedProxyStatus.EXPIRING
  } else {
    return PurchasedProxyStatus.NORMAL
  }
}
```

### 代理类型映射

```typescript
const proxyCategoryMap = {
  static_residential: '静态住宅代理',
  static_datacenter: '静态机房代理',
  dynamic_residential: '动态住宅代理',
  dynamic_datacenter: '动态机房代理'
}
```

### 查询服务实现要点

```typescript
@Injectable()
export class PurchasedProxyService {
  async findAll(userId: number, query: QueryPurchasedProxyDto) {
    const qb = this.repo.createQueryBuilder('p').where('p.userId = :userId', { userId })

    // 状态筛选
    if (query.status && query.status !== 'all') {
      const now = new Date()
      const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

      switch (query.status) {
        case 'normal':
          qb.andWhere('p.expireTime > :sevenDays', { sevenDays: sevenDaysLater })
          break
        case 'expiring':
          qb.andWhere('p.expireTime > :now AND p.expireTime <= :sevenDays', {
            now,
            sevenDays: sevenDaysLater
          })
          break
        case 'expired':
          qb.andWhere('p.expireTime <= :now', { now })
          break
      }
    }

    // 代理类型筛选
    if (query.proxyCategory) {
      qb.andWhere('p.proxyCategory = :category', { category: query.proxyCategory })
    }

    // 国家筛选
    if (query.country) {
      qb.andWhere('p.country = :country', { country: query.country })
    }

    // 关键词搜索
    if (query.keyword) {
      qb.andWhere('(p.host LIKE :kw OR p.remark LIKE :kw OR p.lastIp LIKE :kw)', {
        kw: `%${query.keyword}%`
      })
    }

    // 排序
    const sortField = query.sortField || 'id'
    const sortOrder = query.sortOrder || 'DESC'
    qb.orderBy(`p.${sortField}`, sortOrder)

    // 分页
    const current = query.current || 1
    const pageSize = query.pageSize || 20
    qb.skip((current - 1) * pageSize).take(pageSize)

    const [data, total] = await qb.getManyAndCount()

    return {
      data: data.map((item) => this.formatProxyItem(item)),
      total,
      current,
      pageSize
    }
  }

  private formatProxyItem(item: PurchasedProxy): PurchasedProxyItem {
    const now = new Date()
    const remainingDays = Math.max(
      0,
      Math.ceil((item.expireTime.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    )

    return {
      ...item,
      proxyCategoryName: proxyCategoryMap[item.proxyCategory],
      remainingDays,
      trafficPercent: item.trafficQuota
        ? Math.round((item.usedTraffic / item.trafficQuota) * 100)
        : undefined,
      statusName: this.getStatusName(item.status)
    }
  }
}
```

### 定时任务：状态自动更新

```typescript
@Injectable()
export class PurchasedProxyScheduler {
  @Cron('0 0 * * * *') // 每小时执行一次
  async updateProxyStatus() {
    const now = new Date()
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

    // 更新已过期
    await this.repo.update(
      { expireTime: LessThanOrEqual(now), status: Not(PurchasedProxyStatus.EXPIRED) },
      { status: PurchasedProxyStatus.EXPIRED }
    )

    // 更新即将过期
    await this.repo.update(
      {
        expireTime: Between(now, sevenDaysLater),
        status: PurchasedProxyStatus.NORMAL
      },
      { status: PurchasedProxyStatus.EXPIRING }
    )
  }
}
```

---

## 前端集成说明

### 原有代理列表接口

原有的 `/api/proxies/list` 接口保持不变，仅返回用户自定义添加的代理，不包含购买的代理。

### 新增购买代理列表接口

前端需要新增调用 `/api/proxy-store/proxies` 接口来获取购买的代理列表，支持按状态和类型筛选。

### 前端筛选组件建议

```tsx
// 状态筛选选项
const statusOptions = [
  { value: 'all', label: '全部' },
  { value: 'normal', label: '正常' },
  { value: 'expiring', label: '即将过期' },
  { value: 'expired', label: '已过期' }
]

// 代理类型筛选选项
const proxyCategoryOptions = [
  { value: undefined, label: '全部类型' },
  { value: 'static_residential', label: '静态住宅代理' },
  { value: 'static_datacenter', label: '静态机房代理' },
  { value: 'dynamic_residential', label: '动态住宅代理' },
  { value: 'dynamic_datacenter', label: '动态机房代理' }
]
```
