# 代理商店前端对接文档

## 概述

本文档描述代理商店模块的前端对接规范，包括 API 接口、数据结构、业务流程等。

## 基础信息

- **Base URL**: `/api`
- **认证方式**: Bearer Token (JWT)
- **请求头**: `Authorization: Bearer <token>`

---

## 数据类型定义

### 代理分类 (ProxyCategory)

```typescript
enum ProxyCategory {
  STATIC_RESIDENTIAL = 'static_residential', // 静态住宅代理
  STATIC_DATACENTER = 'static_datacenter', // 静态机房代理
  DYNAMIC_RESIDENTIAL = 'dynamic_residential', // 动态住宅代理
  DYNAMIC_DATACENTER = 'dynamic_datacenter' // 动态机房代理
}
```

### 订单状态 (OrderStatus)

```typescript
enum OrderStatus {
  PENDING = 'pending', // 待支付
  PAYING = 'paying', // 支付中
  PAID = 'paid', // 已支付（处理中）
  COMPLETED = 'completed', // 已完成
  CANCELLED = 'cancelled', // 已取消
  REFUNDED = 'refunded', // 已退款
  FAILED = 'failed' // 失败
}
```

### 支付方式 (PaymentMethod)

```typescript
enum PaymentMethod {
  WALLET = 'wallet', // 钱包余额
  ALIPAY = 'alipay', // 支付宝
  WECHAT = 'wechat' // 微信支付
}
```

### 过期状态筛选 (ExpireStatus)

```typescript
enum ExpireStatus {
  ALL = 'all', // 全部
  NORMAL = 'normal', // 正常（7天后过期）
  EXPIRING = 'expiring', // 即将过期（7天内）
  EXPIRED = 'expired' // 已过期
}
```

---

## API 接口

### 1. 供应商相关

#### 1.1 获取供应商列表

```
GET /proxy-store/providers
```

**响应示例：**

```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "name": "IPRocket",
      "code": "iprocket",
      "logo": "https://example.com/logo.png",
      "tags": ["高速", "稳定"],
      "supportedTypes": "residential,static",
      "sortOrder": 0,
      "isActive": true
    }
  ]
}
```

---

### 2. 套餐相关

#### 2.1 获取套餐列表

```
GET /proxy-store/packages
```

**查询参数：**

| 参数          | 类型   | 必填 | 说明         |
| ------------- | ------ | ---- | ------------ |
| proxyCategory | string | 否   | 代理分类筛选 |
| providerId    | number | 否   | 供应商ID筛选 |

**响应示例：**

```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "name": "免费试用套餐",
      "code": "free_trial",
      "providerId": 1,
      "proxyCategory": "dynamic_residential",
      "proxyType": "residential",
      "trafficQuota": 0.1,
      "durationDays": 1,
      "unitPrice": 0,
      "totalPrice": 0,
      "currency": "CNY",
      "isFree": true,
      "freeLimitPerUser": 1,
      "supportedCountries": ["US", "CN", "JP", "KR"],
      "description": "新用户免费试用",
      "features": ["100MB流量", "1天有效期", "全球节点"],
      "sortOrder": 0,
      "isActive": true
    },
    {
      "id": 2,
      "name": "基础套餐",
      "code": "basic",
      "providerId": 1,
      "proxyCategory": "dynamic_residential",
      "proxyType": "residential",
      "trafficQuota": 1,
      "durationDays": 30,
      "unitPrice": 50,
      "totalPrice": 50,
      "currency": "CNY",
      "isFree": false,
      "supportedCountries": ["US", "CN", "JP", "KR", "DE", "GB"],
      "description": "适合个人用户",
      "features": ["1GB流量", "30天有效期", "全球节点", "24小时客服"],
      "sortOrder": 1,
      "isActive": true
    }
  ]
}
```

#### 2.2 获取套餐详情

```
GET /proxy-store/packages/:id
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "id": 2,
    "name": "基础套餐",
    "code": "basic",
    "providerId": 1,
    "provider": {
      "id": 1,
      "name": "IPRocket",
      "code": "iprocket"
    },
    "proxyCategory": "dynamic_residential",
    "proxyType": "residential",
    "trafficQuota": 1,
    "durationDays": 30,
    "unitPrice": 50,
    "totalPrice": 50,
    "currency": "CNY",
    "isFree": false,
    "supportedCountries": ["US", "CN", "JP", "KR", "DE", "GB"],
    "description": "适合个人用户",
    "features": ["1GB流量", "30天有效期", "全球节点", "24小时客服"],
    "isActive": true
  }
}
```

---

### 3. 订单相关

#### 3.1 创建订单

```
POST /proxy-store/orders
```

**请求体：**

```json
{
  "packageId": 2,
  "quantity": 1,
  "paymentMethod": "wallet",
  "country": "US",
  "purpose": "数据采集"
}
```

**参数说明：**

| 参数          | 类型   | 必填 | 说明                           |
| ------------- | ------ | ---- | ------------------------------ |
| packageId     | number | 是   | 套餐ID                         |
| quantity      | number | 是   | 购买数量（静态代理用）         |
| paymentMethod | string | 是   | 支付方式: wallet/alipay/wechat |
| country       | string | 否   | 国家代码（静态代理必填）       |
| purpose       | string | 否   | 用途说明                       |

**响应示例（钱包支付）：**

```json
{
  "code": 0,
  "data": {
    "orderNo": "PO20251217123456789",
    "status": "completed",
    "actualPrice": 50,
    "message": "购买成功"
  }
}
```

**响应示例（第三方支付）：**

```json
{
  "code": 0,
  "data": {
    "orderNo": "PO20251217123456789",
    "status": "pending",
    "actualPrice": 50,
    "paymentUrl": "https://openapi.alipay.com/...",
    "paymentParams": {
      "appId": "xxx",
      "timeStamp": "1702800000",
      "nonceStr": "xxx",
      "package": "prepay_id=xxx",
      "signType": "RSA2",
      "paySign": "xxx"
    }
  }
}
```

#### 3.2 查询订单详情

```
GET /proxy-store/orders/:orderNo
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "id": 1,
    "orderNo": "PO20251217123456789",
    "userId": 100,
    "packageId": 2,
    "package": {
      "id": 2,
      "name": "基础套餐",
      "code": "basic"
    },
    "providerId": 1,
    "provider": {
      "id": 1,
      "name": "IPRocket"
    },
    "proxyCategory": "dynamic_residential",
    "proxyType": "residential",
    "country": null,
    "quantity": 1,
    "durationDays": 30,
    "trafficQuota": 1,
    "purpose": "数据采集",
    "originalPrice": 50,
    "discountRate": 0,
    "actualPrice": 50,
    "currency": "CNY",
    "paymentMethod": "wallet",
    "status": "completed",
    "transactionId": null,
    "paidAt": "2025-12-17T10:30:00.000Z",
    "startTime": "2025-12-17T10:30:00.000Z",
    "endTime": "2026-01-16T10:30:00.000Z",
    "autoRenewal": false,
    "createdAt": "2025-12-17T10:30:00.000Z"
  }
}
```

#### 3.3 查询订单列表

```
GET /proxy-store/orders
```

**查询参数：**

| 参数          | 类型   | 必填 | 默认值 | 说明         |
| ------------- | ------ | ---- | ------ | ------------ |
| page          | number | 否   | 1      | 页码         |
| pageSize      | number | 否   | 10     | 每页数量     |
| status        | string | 否   | -      | 订单状态筛选 |
| proxyCategory | string | 否   | -      | 代理分类筛选 |

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "orderNo": "PO20251217123456789",
        "packageName": "基础套餐",
        "proxyCategory": "dynamic_residential",
        "quantity": 1,
        "actualPrice": 50,
        "status": "completed",
        "startTime": "2025-12-17T10:30:00.000Z",
        "endTime": "2026-01-16T10:30:00.000Z",
        "createdAt": "2025-12-17T10:30:00.000Z"
      }
    ],
    "total": 1,
    "page": 1,
    "pageSize": 10
  }
}
```

#### 3.4 取消订单

```
POST /proxy-store/orders/:orderNo/cancel
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "success": true,
    "message": "订单已取消"
  }
}
```

#### 3.5 查询订单支付状态

```
GET /proxy-store/orders/:orderNo/payment-status
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "orderNo": "PO20251217123456789",
    "status": "completed",
    "paidAt": "2025-12-17T10:30:00.000Z"
  }
}
```

---

### 4. 已购代理列表

#### 4.1 获取已购代理列表

```
GET /proxies/store/list
```

**查询参数：**

| 参数          | 类型   | 必填 | 默认值     | 说明                                  |
| ------------- | ------ | ---- | ---------- | ------------------------------------- |
| current       | number | 否   | 1          | 当前页码                              |
| pageSize      | number | 否   | 10         | 每页数量                              |
| sortField     | string | 否   | createTime | 排序字段                              |
| sortOrder     | string | 否   | DESC       | 排序方向                              |
| groupId       | number | 否   | -          | 分组ID                                |
| protocol      | string | 否   | -          | 协议类型                              |
| keyword       | string | 否   | -          | 关键词搜索                            |
| status        | number | 否   | -          | 代理状态                              |
| expireStatus  | string | 否   | all        | 过期状态: all/normal/expiring/expired |
| proxyCategory | string | 否   | -          | 代理分类                              |

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "name": "美国住宅代理-1",
        "host": "us.proxy.example.com",
        "port": 10001,
        "username": "user_xxx",
        "password": "pass_xxx",
        "protocol": "http",
        "isStoreProxy": true,
        "orderId": 1,
        "order": {
          "orderNo": "PO20251217123456789",
          "proxyCategory": "dynamic_residential",
          "trafficQuota": 1,
          "durationDays": 30,
          "startTime": "2025-12-17T10:30:00.000Z",
          "endTime": "2026-01-16T10:30:00.000Z"
        },
        "status": 1,
        "createTime": "2025-12-17T10:30:00.000Z"
      }
    ],
    "total": 1,
    "current": 1,
    "pageSize": 10
  }
}
```

---

### 5. 用户子账号

#### 5.1 获取子账号列表

```
GET /proxy-store/accounts
```

**响应示例：**

```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "providerId": 1,
      "provider": {
        "id": 1,
        "name": "IPRocket"
      },
      "subAccountId": "sub_xxx",
      "usedTraffic": 0.5,
      "totalTrafficQuota": 1,
      "status": "active",
      "lastSyncAt": "2025-12-17T10:30:00.000Z"
    }
  ]
}
```

#### 5.2 获取子账号详情

```
GET /proxy-store/accounts/:id
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "account": {
      "id": 1,
      "providerId": 1,
      "subAccountId": "sub_xxx",
      "usedTraffic": 0.5,
      "totalTrafficQuota": 1,
      "status": "active",
      "lastSyncAt": "2025-12-17T10:30:00.000Z"
    },
    "trafficStats": {
      "used": 0.5,
      "total": 1,
      "remaining": 0.5,
      "percentage": 50
    }
  }
}
```

#### 5.3 手动同步子账号

```
POST /proxy-store/accounts/:id/sync
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "success": true,
    "account": {
      "id": 1,
      "usedTraffic": 0.52,
      "totalTrafficQuota": 1,
      "lastSyncAt": "2025-12-17T11:00:00.000Z"
    }
  }
}
```

---

### 6. 续费与自动续费

#### 6.1 续费订单

```
POST /proxy-store/orders/:orderNo/renew
```

**请求体：**

```json
{
  "durationDays": 30,
  "trafficQuota": 1,
  "paymentMethod": "wallet"
}
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "orderNo": "RN20251217123456789",
    "status": "completed",
    "actualPrice": 50,
    "newEndTime": "2026-02-15T10:30:00.000Z"
  }
}
```

#### 6.2 设置自动续费

```
PUT /proxy-store/orders/:orderNo/auto-renewal
```

**请求体：**

```json
{
  "enabled": true,
  "advanceDays": 3
}
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "success": true,
    "autoRenewal": true,
    "autoRenewalDays": 3
  }
}
```

---

### 7. 退款

#### 7.1 申请退款

```
POST /proxy-store/orders/:orderNo/refund
```

**请求体：**

```json
{
  "reason": "不需要了"
}
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "success": true,
    "refundAmount": 45,
    "refundTo": "wallet",
    "message": "退款成功，已退回钱包 ¥45.00"
  }
}
```

#### 7.2 查询退款金额预估

```
GET /proxy-store/orders/:orderNo/refund-estimate
```

**响应示例：**

```json
{
  "code": 0,
  "data": {
    "refundable": true,
    "estimatedAmount": 45,
    "reason": "剩余 27 天，退款比例 81.0%",
    "details": {
      "remainingDays": 27,
      "remainingRatio": 0.9,
      "feeRate": 0.1
    }
  }
}
```

---

## 业务流程

### 1. 购买流程

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  选择套餐    │────>│  创建订单    │────>│  支付处理    │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    │                          │                          │
                    ▼                          ▼                          ▼
            ┌─────────────┐           ┌─────────────┐           ┌─────────────┐
            │  钱包支付    │           │  支付宝支付  │           │  微信支付    │
            │  直接完成    │           │  跳转支付页  │           │  唤起支付    │
            └──────┬──────┘           └──────┬──────┘           └──────┬──────┘
                   │                          │                          │
                   │                          ▼                          ▼
                   │                  ┌─────────────┐           ┌─────────────┐
                   │                  │  轮询状态    │           │  轮询状态    │
                   │                  └──────┬──────┘           └──────┬──────┘
                   │                          │                          │
                   └──────────────────────────┼──────────────────────────┘
                                              │
                                              ▼
                                      ┌─────────────┐
                                      │  购买完成    │
                                      │  获取代理    │
                                      └─────────────┘
```

### 2. 支付状态轮询

对于第三方支付（支付宝/微信），前端需要轮询订单状态：

```typescript
async function pollPaymentStatus(orderNo: string, maxAttempts = 60) {
  for (let i = 0; i < maxAttempts; i++) {
    const res = await api.get(`/proxy-store/orders/${orderNo}/payment-status`)

    if (res.data.status === 'completed') {
      return { success: true, data: res.data }
    }

    if (res.data.status === 'cancelled' || res.data.status === 'failed') {
      return { success: false, data: res.data }
    }

    // 等待 2 秒后继续轮询
    await new Promise((resolve) => setTimeout(resolve, 2000))
  }

  return { success: false, timeout: true }
}
```

### 3. 免费套餐领取

```typescript
// 检查是否可领取免费套餐
const packages = await api.get('/proxy-store/packages', {
  params: { proxyCategory: 'dynamic_residential' }
})

const freePackage = packages.data.find((p) => p.isFree)

if (freePackage) {
  // 领取免费套餐
  const order = await api.post('/proxy-store/orders', {
    packageId: freePackage.id,
    quantity: 1,
    paymentMethod: 'wallet' // 免费套餐使用钱包支付（金额为0）
  })
}
```

---

## 错误码

| 错误码 | 说明                 |
| ------ | -------------------- |
| 0      | 成功                 |
| 400    | 请求参数错误         |
| 401    | 未授权               |
| 403    | 无权限               |
| 404    | 资源不存在           |
| 10001  | 套餐不存在           |
| 10002  | 套餐已下架           |
| 10003  | 免费套餐已领取过     |
| 10004  | 余额不足             |
| 10005  | 订单不存在           |
| 10006  | 订单状态不允许此操作 |
| 10007  | 供应商服务异常       |
| 10008  | 库存不足             |
| 10009  | 退款失败             |
| 10010  | 订单已过期           |

---

## 前端组件建议

### 1. 套餐选择卡片

```tsx
interface PackageCardProps {
  package: ProxyPackage
  selected: boolean
  onSelect: () => void
}

// 显示内容：
// - 套餐名称
// - 价格（免费套餐显示"免费"）
// - 流量/时长
// - 特性列表
// - 支持的国家（可折叠）
```

### 2. 订单状态标签

```tsx
const statusMap = {
  pending: { text: '待支付', color: 'orange' },
  paying: { text: '支付中', color: 'blue' },
  paid: { text: '处理中', color: 'blue' },
  completed: { text: '已完成', color: 'green' },
  cancelled: { text: '已取消', color: 'gray' },
  refunded: { text: '已退款', color: 'purple' },
  failed: { text: '失败', color: 'red' }
}
```

### 3. 过期状态标签

```tsx
function getExpireStatus(endTime: string) {
  const now = new Date()
  const end = new Date(endTime)
  const daysLeft = Math.ceil((end.getTime() - now.getTime()) / (24 * 60 * 60 * 1000))

  if (daysLeft <= 0) {
    return { text: '已过期', color: 'red' }
  } else if (daysLeft <= 7) {
    return { text: `${daysLeft}天后过期`, color: 'orange' }
  } else {
    return { text: '正常', color: 'green' }
  }
}
```

### 4. 流量使用进度条

```tsx
interface TrafficProgressProps {
  used: number // 已用流量 (GB)
  total: number // 总流量 (GB)
}

// 显示：
// - 进度条（根据百分比变色：<60% 绿色，60-80% 黄色，>80% 红色）
// - 文字：已用 0.5GB / 1GB (50%)
```

---

## 国家代码参考

常用国家代码：

| 代码 | 国家   |
| ---- | ------ |
| US   | 美国   |
| CN   | 中国   |
| JP   | 日本   |
| KR   | 韩国   |
| DE   | 德国   |
| GB   | 英国   |
| FR   | 法国   |
| SG   | 新加坡 |
| HK   | 香港   |
| TW   | 台湾   |

---

## 注意事项

1. **支付超时**：订单创建后 30 分钟内未支付将自动取消
2. **免费套餐**：每个用户每种免费套餐只能领取一次
3. **退款规则**：
   - 免费套餐不支持退款
   - 已过期订单不支持退款
   - 退款金额按剩余时长/流量比例计算，扣除 10% 手续费
   - 退款统一退回钱包余额
4. **自动续费**：开启后会在到期前 3 天（可配置）自动从钱包扣款续费
5. **流量同步**：系统每 10 分钟自动同步流量使用情况，也可手动触发同步
