# WeChat Environment Simulation Design

**Date:** 2026-06-02
**Status:** Draft

## Overview

Add WeChat in-app browser simulation capability to TgeBrowser. When enabled, the browser environment will present itself as WeChat's built-in WebView to websites, including User-Agent string, JavaScript environment, and WeChat-specific APIs.

## Requirements

| Requirement      | Decision                                               |
| ---------------- | ------------------------------------------------------ |
| WeChat versions  | Cover all common versions (7.x ~ 8.0.62, ~10 versions) |
| Simulation depth | UA + JS environment + WeChat APIs                      |
| Activation       | Toggle switch in environment config                    |
| Version coupling | WeChat version independent from Chrome kernel version  |

## Architecture

### Component Diagram

```
┌─────────────────────────────────────────────────────┐
│                   Renderer Process                   │
│  ┌───────────────────────────────────────────────┐  │
│  │  Environment Create/Edit Form                  │  │
│  │  ┌─────────────────────────────────────────┐  │  │
│  │  │ [✓] WeChat Simulation   Version: [8.0.62▾] │  │
│  │  └─────────────────────────────────────────┘  │  │
│  │  UA Input (auto-filled when toggle ON)        │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                        │
                   IPC invoke
                        │
┌─────────────────────────────────────────────────────┐
│                    Main Process                     │
│  ┌──────────────┐  ┌──────────────┐                 │
│  │ generateUA() │  │ Fingerprint  │                 │
│  │  + WeChat    │  │   Handler    │                 │
│  └──────┬───────┘  └──────┬───────┘                 │
│         │                 │                          │
│         ▼                 ▼                          │
│  ┌──────────────┐  ┌──────────────┐                 │
│  │  Chrome UA   │  │  CDP Inject  │                 │
│  │  String      │  │  Script      │                 │
│  └──────────────┘  └──────────────┘                 │
└─────────────────────────────────────────────────────┘
                        │
                   --user-agent=...
                   + Page.addScriptToEvaluateOnNewDocument
                        │
                        ▼
              ┌──────────────────┐
              │  Chrome/WebView  │
              │  (WeChat env)    │
              └──────────────────┘
```

## Data Model

### Fingerprint Type Extension

```typescript
// src/main/fingerprint/types.ts
interface Fingerprint {
  // ...existing fields
  wechat?: boolean // WeChat simulation toggle
  wechatVersion?: string // WeChat version, e.g. '8.0.62'
}
```

### BrowserConfig Type Extension

```typescript
// Passed to Chrome kernel
interface BrowserConfig {
  // ...existing fields
  wechat?: boolean
  wechatVersion?: string
  xwebVersion?: string // XWEB kernel version
  mmwebsdkVersion?: string // MMWEBSDK version
  mmwebid?: string // Random device ID
}
```

## WeChat Version Configuration

### Version Table

| WeChat Version | Chrome Version | XWEB   | MMWEBSDK | Release Period |
| -------------- | -------------- | ------ | -------- | -------------- |
| 8.0.62         | 137.0.5117.150 | 139010 | 20250512 | 2025 Q2        |
| 8.0.56         | 121.0.5152.112 | 118467 | 20240415 | 2024 Q1        |
| 8.0.53         | 125.0.5059.119 | 127480 | 20240113 | 2024 Q1        |
| 8.0.47         | 118.0.5993.80  | 115661 | 20231024 | 2023 Q4        |
| 8.0.44         | 116.0.5845.163 | 112844 | 20230815 | 2023 Q3        |
| 8.0.41         | 114.0.5735.106 | 110226 | 20230612 | 2023 Q2        |
| 8.0.38         | 112.0.5615.135 | 108445 | 20230418 | 2023 Q2        |
| 8.0.33         | 110.0.5481.153 | 106321 | 20230214 | 2023 Q1        |
| 8.0.30         | 108.0.5359.128 | 104112 | 20221206 | 2022 Q4        |
| 7.0.20         | 104.0.5112.97  | 98654  | 20220815 | 2022 Q3        |

> Note: Exact version numbers should be verified against real devices. The above are representative values.

### MMWEBID Generation

Random 6-digit number generated per environment:

```typescript
const generateMMWEBID = (): string => {
  return String(Math.floor(100000 + Math.random() * 900000))
}
```

## UA Generation

### Function Signature

```typescript
// Both server (contant.ts) and renderer (constants.ts)
generateWeChatUA(
  chromeVersion: string,    // Chrome kernel version
  os: string,               // 'Android' | 'iOS'
  platformVersion?: string, // OS version
  mobileDevice?: MobileDevice,
  wechatVersion?: string    // WeChat version, default '8.0.62'
): string
```

### Output Format

**Android:**

```
Mozilla/5.0 (Linux; Android {androidVersion}; {deviceModel} Build/{buildId}; wv)
AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/{chromeVersion}.0.{minor}.{build}
Mobile Safari/537.36 XWEB/{xweb} MMWEBSDK/{mmwebsdk} MMWEBID/{mmwebid}
MicroMessenger/{wechatVersion}(0x{hexId}) WeChat/{arch} Weixin
NetType/{netType} Language/{lang} ABI/{abi}
```

**iOS:**

```
Mozilla/5.0 (iPhone; CPU iPhone OS {iosVersion}_0 like Mac OS X)
AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/{buildVersion}
MicroMessenger/{wechatVersion}(0x{hexId}) WeChat/arm64 Weixin
NetType/{netType} Language/{lang} ABI/arm64
```

### Field Randomization

| Field            | Source                          | Randomization     |
| ---------------- | ------------------------------- | ----------------- |
| `androidVersion` | `platformVersion.split('.')[0]` | User-configurable |
| `deviceModel`    | `mobileDevice.name` or random   | Per OS pool       |
| `buildId`        | Device config                   | Fixed per device  |
| `chromeVersion`  | User-selected kernel            | 10 options        |
| `minor`          | `getChromeMinorVersion()`       | Fixed per kernel  |
| `build`          | `generateBuildNumber()`         | 0-150             |
| `xweb`           | WeChat version config           | Fixed per version |
| `mmwebsdk`       | WeChat version config           | Fixed per version |
| `mmwebid`        | Random                          | 6-digit random    |
| `wechatVersion`  | User-selected                   | 10 options        |
| `hexId`          | Random                          | 8-char hex        |
| `netType`        | Random                          | WIFI / 4G / 5G    |
| `lang`           | Config                          | zh_CN / en_US     |
| `arch`           | Fixed                           | arm64             |

### Comparison with Standard Chrome UA

| Component          | Standard Chrome | WeChat  |
| ------------------ | --------------- | ------- |
| `wv` flag          | Absent          | Present |
| `Version/4.0`      | Absent          | Present |
| `XWEB/*`           | Absent          | Present |
| `MMWEBSDK/*`       | Absent          | Present |
| `MMWEBID/*`        | Absent          | Present |
| `MicroMessenger/*` | Absent          | Present |
| `WeChat/*`         | Absent          | Present |
| `Weixin`           | Absent          | Present |
| `NetType/*`        | Absent          | Present |
| `Language/*`       | Absent          | Present |
| `ABI/*`            | Absent          | Present |

## JS Environment Injection

### Injection Mechanism

Use Chrome DevTools Protocol (CDP) to inject script before page load:

```typescript
// src/main/fingerprint/index.ts — after Chrome launch
if (fingerprint.wechat) {
  const script = buildWeChatInjectScript(fingerprint)
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: script })
}
```

### Injection Targets

Create `src/main/wechat/inject.ts` exporting a script builder function:

```typescript
buildWeChatInjectScript(config: WeChatInjectConfig): string
```

#### 1. Global WeChat Environment Variable

```javascript
window.__wxjs_environment = {
  WXVersion: '{wechatVersion}',
  WXDevToolsVersion: '{wechatVersion}',
  locale: 'zh_CN'
}
```

#### 2. WeixinJSBridge Object

```javascript
window.WeixinJSBridge = {
  invoke: function (api, params, callback) {
    // Handle common WeChat JSAPI calls
    // getNetworkType, getSystemInfo, etc.
  },
  on: function (event, callback) {
    // Event system for WeChat events
  },
  publish: function (event, data) {
    // Publish events
  },
  call: function (handler, data, callback) {
    // Legacy call interface
  }
}
```

#### 3. Navigator Overrides

```javascript
Object.defineProperty(navigator, 'platform', {
  get: function () {
    return 'Linux armv8l'
  } // Android
  // or 'iPhone' for iOS
})

Object.defineProperty(navigator, 'language', {
  get: function () {
    return 'zh-CN'
  }
})

Object.defineProperty(navigator, 'languages', {
  get: function () {
    return ['zh-CN', 'zh']
  }
})
```

#### 4. Screen Overrides (Mobile)

```javascript
Object.defineProperty(screen, 'width', {
  get: function() { return {screenWidth} }
})
Object.defineProperty(screen, 'height', {
  get: function() { return {screenHeight} }
})
Object.defineProperty(screen, 'availWidth', {
  get: function() { return {screenWidth} }
})
Object.defineProperty(screen, 'availHeight', {
  get: function() { return {screenHeight - statusBarHeight} }
})
```

#### 5. WeChat Specific Objects

```javascript
// wx.config mock
window.wx = {
  config: function () {},
  ready: function (cb) {
    cb && cb()
  },
  error: function () {},
  checkJsApi: function (opts) {
    opts.success && opts.success({ checkResult: {} })
  }
}
```

## UI Design

### Toggle Component

Located in environment create/edit forms, above the UA input field:

```
┌─────────────────────────────────────────────────────┐
│ WeChat Simulation                                    │
│ ┌──────┐  WeChat Version: ┌──────────────────────┐  │
│ │ [✓]  │                  │ 8.0.62           [▾] │  │
│ └──────┘                  └──────────────────────┘  │
├─────────────────────────────────────────────────────┤
│ User Agent                                          │
│ ┌───────────────────────────────────────────────┐   │
│ │ Mozilla/5.0 (Linux; Android 13; V2218A ...    │   │
│ └───────────────────────────────────────────────┘   │
│                                     [Random] [Copy] │
└─────────────────────────────────────────────────────┘
```

### Behavior

- Toggle ON: UA auto-regenerates as WeChat format, version dropdown enabled
- Toggle OFF: UA reverts to standard Chrome format, version dropdown disabled
- Version change: UA regenerates with new WeChat version fields
- OS change: UA regenerates with correct platform (Android/iOS)
- WeChat simulation only available for Android and iOS (not desktop)

### i18n Keys

```json
{
  "form.wechatSimulation": "微信模拟",
  "form.wechatVersion": "微信版本",
  "form.wechatSimulationTip": "模拟微信内置浏览器环境"
}
```

## File Changes

| File                                                        | Change Type | Description                                     |
| ----------------------------------------------------------- | ----------- | ----------------------------------------------- |
| `src/main/server/contant.ts`                                | Modify      | Add `generateWeChatUA()`, WeChat version config |
| `src/renderer/src/pages/envs/constants.ts`                  | Modify      | Add `generateWeChatUA()`, WeChat version config |
| `src/main/wechat/inject.ts`                                 | **New**     | JS injection script builder                     |
| `src/main/fingerprint/types.ts`                             | Modify      | Add `wechat`/`wechatVersion` to Fingerprint     |
| `src/main/fingerprint/index.ts`                             | Modify      | Inject script after Chrome launch               |
| `src/main/server/routes/browser.ts`                         | Modify      | UA generation branch for WeChat                 |
| `src/renderer/src/pages/envs/create/index.tsx`              | Modify      | Add toggle + version selector                   |
| `src/renderer/src/pages/envs/edit/index.tsx`                | Modify      | Add toggle + version selector                   |
| `src/renderer/src/pages/envs/create/BatchCreateBrowser.tsx` | Modify      | Batch create support                            |
| `src/renderer/src/pages/envs/create/BatchImportBrowser.tsx` | Modify      | Batch import support                            |
| `src/renderer/src/locales/zh-CN/*.json`                     | Modify      | Add Chinese translations                        |
| `src/renderer/src/locales/en/*.json`                        | Modify      | Add English translations                        |
| `src/renderer/src/locales/ru/*.json`                        | Modify      | Add Russian translations                        |

## Testing

### Unit Tests

- `generateWeChatUA()` output format validation for each OS
- WeChat version config completeness check
- MMWEBID random generation range validation
- JS injection script syntax validation

### Integration Tests

- Toggle ON → verify UA contains WeChat fields
- Toggle OFF → verify UA reverts to standard Chrome
- Version change → verify UA updates correctly
- OS switch → verify platform-specific format

## Open Questions

1. Should WeChat simulation be restricted to Android/iOS only, or also allow desktop WeChat (PC WeChat has different UA)?
2. Should the inject script handle WeChat payment APIs (wx.chooseWXPay) or only basic environment setup?
3. How to handle WeChat JSAPI authentication (config signature) — mock or skip?
