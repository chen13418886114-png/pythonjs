<!-- generated: acceptance-checklist; source=task.acceptanceModel; do-not-edit-directly -->

# 验收检查

- claimLevel: delivered
- acceptanceGap: (none)
- nextEvidenceGate: (none)
- acceptancePath: 端到端成功：登录、申请人提交、保险、预约和线下支付处理均获得服务端 HTTP 200；run/WORKFLOW_PROTOCOL.md、run/applicant-form-schema.json、run/evidence 与最终 application-summary 页面共同验收，verify-once 通过后收尾。
- validators: live-nextjs-server-action-http-200, protocol-catalogue-field-review, final-application-summary-state, print-window-no-business-post, run/verify-once.mjs
- completionBlockedBy: (none)
- userRejectedApproaches: (none)
- prohibitedIntermediateSignals: (none)
- 当前微路线: 用户手动触发 -> 捕获 Next-Action 请求/响应 -> 解析字段与枚举 -> 记录状态转换 -> 最终页面核验
- 当前实验类别: live-request-observation
- 停损条件: 同类路线连续两轮无新增高价值证据时必须 retrospective / pivot。
