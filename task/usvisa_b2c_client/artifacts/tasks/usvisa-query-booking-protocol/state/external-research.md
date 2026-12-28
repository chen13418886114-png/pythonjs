<!-- generated: external-research; source=task.externalRefs; do-not-edit-directly -->

# 外部检索

- 状态: completed
- 提供方: web.run
- 模式: official-docs-only
- 搜索轮次: 2
- 查询: site:developers.cloudflare.com cf_clearance cookie browser visitor challenge passage | site:developers.cloudflare.com challenge passage cf_clearance same visitor browser
- 最后应用时间: 2026-12-10T08:26:35.842Z
- 最后决策摘要: 官方资料支持浏览器同源传输与 clearance 状态保持方案
- 置信度: 95

## 策略评估

- 策略路径: (none)
- 策略版本: (none)
- 评估时间: 2026-12-10T08:26:35.843Z
- 模式: official-docs-only
- 决策: searched
- 原因: 命中 Cloudflare 商业保护信号
- 可检索性评分: 100

## 触发信号

- signature
- protocol
- provider:Cloudflare

## 特征束

- Hosts: (none)
- URL Path Hints: (none)
- Keywords: (none)
- Function Names: (none)
- Route Tracks: (none)
- Topic Hints: (none)

## 结果摘要

- Cloudflare 官方说明 cf_clearance 由浏览器挑战签发并与具体访问者/设备绑定
- 浏览器 fetch/XHR 应携带 clearance Cookie 维持挑战通过状态

## 命中参考

- Clearance | https://developers.cloudflare.com/cloudflare-challenges/concepts/clearance/ | status=review
- Precursor | https://developers.cloudflare.com/cloudflare-challenges/precursor/ | status=review

## 已采纳结论

- 保留 TgeBrowser 自己的 Cloudflare Cookie，仅注入协议登录业务 Cookie
- 业务 custom-actions 全部由同一 TgeBrowser 页面 fetch 发起

## 已拒绝结论

- （无）

## 未决问题

- （无）

## 候选切入点草案

- （无）

## Probe 草案

- （无）

## 草案对账

- Merge: 0
- Review: 0
- Reject: 0
- （无）

## 备注

- （无）
