<!-- generated: task-contract; source=task.taskContract; do-not-edit-directly -->

# 任务契约

- 目标: Deliver a tested Python reconstruction with send-code and verify-code JSON endpoints.
- 不可退让约束: retain one upstream session across both steps | omit session values from API output | discover current action IDs dynamically
- 当前交付层级: local-reproduction
- 完成判据: Python compilation passes | self-test passes | live action discovery passes | local API smoke test passes | browser observation covers success and error branches
- 禁止回退 / workaround: (none)
- 禁止冒充完成的替代态: Only opening the page or listing network requests | Capturing requests without runnable reconstruction | Generating code before compilation and repeatable verification | Passing local smoke tests without observing the successful browser branch
- 当前 claimLevel: delivered
- 契约状态: fulfilled
