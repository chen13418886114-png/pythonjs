# 批量更新环境 Cookie API 文档

## API 端点

```
PUT /api/envs/batch/update-cookie
```

## 请求格式

### Headers

```
Content-Type: application/json
Authorization: Bearer <token>
```

### Request Body

**方式 1：使用 JSON 数组对象**

```json
{
  "items": [
    {
      "envId": "1",
      "cookie": [
        {
          "name": "session",
          "value": "abc123",
          "domain": ".example.com",
          "path": "/",
          "secure": true,
          "httpOnly": true,
          "session": false,
          "expires": 1735689600,
          "sameSite": "lax"
        },
        {
          "name": "token",
          "value": "xyz789",
          "domain": ".example.com",
          "path": "/",
          "secure": true,
          "httpOnly": false,
          "session": false,
          "expires": 1735689600,
          "sameSite": "lax"
        }
      ]
    },
    {
      "envId": "2",
      "cookie": [
        {
          "name": "session",
          "value": "def456",
          "domain": ".example.com",
          "path": "/",
          "secure": false,
          "httpOnly": false,
          "session": false,
          "expires": 1735689600,
          "sameSite": "lax"
        }
      ]
    }
  ]
}
```

**方式 2：使用 JSON 字符串**

```json
{
  "items": [
    {
      "envId": "1",
      "cookie": "[{\"name\":\"session\",\"value\":\"abc123\",\"domain\":\".example.com\",\"path\":\"/\",\"secure\":true,\"httpOnly\":true}]"
    },
    {
      "envId": "2",
      "cookie": "[{\"name\":\"session\",\"value\":\"def456\",\"domain\":\".example.com\"}]"
    }
  ]
}
```

> **注意**：`cookie` 字段既可以是 JSON 数组对象，也可以是 JSON 字符串。后端会自动处理两种格式。

## 请求参数说明

### items 数组项

| 字段   | 类型          | 必填 | 说明                                            |
| ------ | ------------- | ---- | ----------------------------------------------- |
| envId  | string/number | 是   | 环境 ID                                         |
| cookie | Array/string  | 是   | Cookie 数据，可以是 JSON 数组对象或 JSON 字符串 |

### Cookie 对象字段说明

| 字段     | 类型    | 必填 | 说明                                                                 |
| -------- | ------- | ---- | -------------------------------------------------------------------- |
| name     | string  | 是   | Cookie 名称                                                          |
| value    | string  | 是   | Cookie 值                                                            |
| domain   | string  | 否   | Cookie 域名，如 `.example.com`                                       |
| path     | string  | 否   | Cookie 路径，默认 `/`                                                |
| secure   | boolean | 否   | 是否仅通过 HTTPS 传输，默认 false                                    |
| httpOnly | boolean | 否   | 是否禁止 JavaScript 访问，默认 false                                 |
| session  | boolean | 否   | 是否为会话 Cookie，默认 false                                        |
| expires  | number  | 否   | 过期时间（Unix 时间戳，秒），默认 1 年后                             |
| sameSite | string  | 否   | SameSite 属性，可选值：`lax`、`strict`、`no_restriction`，默认 `lax` |

## 响应格式

### 成功响应

```json
{
  "success": true,
  "message": "批量更新 Cookie 成功",
  "data": {
    "updated": 2,
    "failed": 0
  }
}
```

### 错误响应

```json
{
  "success": false,
  "message": "批量更新 Cookie 失败",
  "errorCode": "BATCH_UPDATE_FAILED"
}
```

## 使用示例

### 前端调用示例

**示例 1：使用 JSON 数组对象**

```typescript
import { updateEnvsCookieBatch } from '@renderer/service/envs/api'

// 准备 Cookie 数据（数组格式）
const items = [
  {
    envId: '1',
    cookie: [
      {
        name: 'session',
        value: 'abc123',
        domain: '.example.com',
        path: '/',
        secure: true,
        httpOnly: true
      }
    ]
  },
  {
    envId: '2',
    cookie: [
      {
        name: 'token',
        value: 'xyz789',
        domain: '.example.com'
      }
    ]
  }
]

// 调用 API
try {
  const response = await updateEnvsCookieBatch(items)
  if (response.success) {
    console.log('批量更新成功')
  }
} catch (error) {
  console.error('批量更新失败:', error)
}
```

**示例 2：使用 JSON 字符串**

```typescript
import { updateEnvsCookieBatch } from '@renderer/service/envs/api'

// 准备 Cookie 数据（字符串格式）
const items = [
  {
    envId: '1',
    cookie:
      '[{"name":"session","value":"abc123","domain":".example.com","path":"/","secure":true,"httpOnly":true}]'
  },
  {
    envId: '2',
    cookie: '[{"name":"token","value":"xyz789","domain":".example.com"}]'
  }
]

// 调用 API
try {
  const response = await updateEnvsCookieBatch(items)
  if (response.success) {
    console.log('批量更新成功')
  }
} catch (error) {
  console.error('批量更新失败:', error)
}
```

### 主进程调用示例

```typescript
import { updateEnvsCookieBatch } from './api'

const result = await updateEnvsCookieBatch({
  items: [
    {
      envId: '1',
      cookie: [
        {
          name: 'session',
          value: 'abc123',
          domain: '.example.com',
          path: '/',
          secure: true,
          httpOnly: true
        }
      ]
    }
  ]
})
```

## 注意事项

1. **Cookie 格式**：
   - 支持 JSON 数组对象格式：`[{name: "session", value: "abc"}]`
   - 支持 JSON 字符串格式：`"[{\"name\":\"session\",\"value\":\"abc\"}]"`
   - 每个 Cookie 元素必须包含 `name` 和 `value` 字段
2. **域名格式**：如果需要跨子域共享，domain 应以 `.` 开头，如 `.example.com`

3. **过期时间**：expires 字段使用 Unix 时间戳（秒），不是毫秒

4. **批量限制**：建议单次批量更新不超过 100 个环境

5. **错误处理**：如果部分环境更新失败，API 会返回成功和失败的数量

6. **自动转换**：前端会自动处理普通字符串格式（如 `"key=value; key2=value2"`）并转换为标准格式

## 相关文件

- 主进程 API：`src/main/api/index.ts`
- 渲染进程服务：`src/renderer/src/service/envs/api.ts`
- 前端组件：`src/renderer/src/pages/envs/list/components/modal/BatchEditCookieModal.tsx`
- Cookie 解析工具：`src/renderer/src/utils/cookieParser.ts`
