"""为现有 JSON 状态日志追加一行便于人工阅读的中文说明。"""

from __future__ import annotations

import builtins
import json
import os
from typing import Any


_ORIGINAL_PRINT = builtins.print
_INSTALLED = False

_COMPACT_LOGIN_SUCCESS_STATUS = "account_login_success_timing"
_COMPACT_FAILURE_STATUS_WORDS = (
    "error",
    "failed",
    "failure",
    "blocked",
    "rate_limited",
    "timeout",
    "exhausted",
    "invalid",
    "rejected",
)
_COMPACT_FAILURE_TEXT_WORDS = (
    "error",
    "failed",
    "failure",
    "exception",
    "timeout",
    "timed out",
    "blocked",
    "429",
    "403",
    "500",
    "失败",
    "错误",
    "异常",
    "封禁",
    "限流",
    "超时",
)

_STATUS_MESSAGES = {
    "clash_active_node_pool_refreshed": "\u4ee3\u7406\u8282\u70b9\u5df2\u8f6e\u6362\u5b8c\u4e00\u8f6e\uff0c\u5df2\u91cd\u65b0\u8bfb\u53d6\u6700\u65b0\u8282\u70b9\u6c60",
    "clash_pool_layout_reset": "代理订阅或节点排列已经变化，已从新的交叉节点池开头重新轮换",
    "clash_provider_failure_recorded": "当前代理订阅发生一次 Cloudflare 拒绝",
    "clash_provider_cooldown_started": "当前代理订阅连续被 Cloudflare 拒绝，已经暂停使用",
    "clash_provider_health_recovered": "当前代理订阅已经成功恢复，失败次数已清零",
    "account_slot_scheduler_started": "账户轮询调度器已经启动",
    "daily_query_counts_loaded": "已读取今天各账户的查询次数",
    "task_batch_refreshing": "正在从服务器重新拉取任务列表",
    "task_batch_collecting": "正在收集这一批任务",
    "fetched": "任务拉取完成",
    "task_batch_saved": "当前任务批次已经保存到内存",
    "active_account_selected": "已选择本轮要执行的账户",
    "account_queue_state": "当前账户队列状态已更新",
    "task_execution_registered": "任务已登记为本批次已经检查",
    "task_execution_skipped_already_registered": "该任务本批次已经处理过，本次跳过",
    "task_execution_group_routed": "任务已分配到对应的执行分组",
    "task_execution_group_unmatched": "任务没有匹配到执行分组，已跳过",
    "execution_group_task_refill_started": "当前执行粒度的可执行任务已用完或都在暂停，正在单独补充该粒度任务",
    "execution_group_task_refill_completed": "当前执行粒度的任务数组已经重新拉取并补充完成",
    "execution_group_task_refill_failed": "当前执行粒度补充任务失败，其他执行粒度继续运行",
    "group_worker_query_started": "执行分组 worker 已开始查询",
    "group_worker_task_pause_started": "当前执行分组的任务已经结束，worker 开始独立等待",
    "task_environment_creating": "正在为任务创建浏览器和独立代理环境",
    "task_environment_ready": "浏览器和代理环境已经准备完成",
    "task_environment_retained": "当前浏览器和代理环境继续保留复用",
    "cf_browser_opening": "正在浏览器中打开 Cloudflare 验证页面",
    "cf_click_skipped": "本次没有找到可点击的 Cloudflare 验证控件",
    "cf_waiting_for_clearance": "正在等待 Cloudflare 验证通过",
    "cf_auto_clicked": "已自动点击一次 Cloudflare 验证控件",
    "cf_admitted": "Cloudflare 验证已经通过",
    "protocol_login_started": "协议登录已经开始",
    "protocol_browser_identity_applied": "协议请求已使用当前浏览器的指纹信息",
    "protocol_login_success": "账户协议登录成功",
    "b2c_request_started": "B2C 登录步骤开始请求",
    "b2c_request_completed": "B2C 登录步骤请求完成",
    "post_login_query_continuing_immediately": "登录状态已经确认，立即继续查询，不做固定等待",
    "schedule_query_started": "预约日期查询已经开始",
    "schedule_information_query_waiting": "首次确认申请信息时，正在按配置间隔后查询下一个信息接口",
    "schedule_context_cache_hit": "已命中两天缓存，复用账户申请信息",
    "appointment_mode_configured": "已确定该任务是新预约还是改约",
    "schedule_dates_result": "预约日期接口已经返回结果",
    "schedule_query_success": "本次预约日期查询成功完成",
    "wechat_notification_sent": "企业微信提醒已经发送",
    "daily_query_count_updated": "该账户今天的查询次数已经更新",
    "shared_availability_match_summary": "已用本次查到的日期匹配同中心、同类型任务",
    "shared_availability_group_checked": "共享日期匹配检查已经完成",
    "active_account_query_scheduled": "已安排当前账户的下一次查询时间",
    "scheduler_waiting": "调度器正在等待下一个可执行时间",
    "next_account_prelogin_started": "当前账户即将到期，已提前登录下一个账户",
    "account_prelogin_error": "下一个账户提前登录失败，已进入冷却",
    "expired_account_cycle_recycled_before_booking": "发现旧账户生命周期已过期，正在创建新环境",
    "proxy_lease_collision_rejected": "选到的代理已被其他账户使用，正在换另一个节点",
    "schedule_query_reauthenticating": "当前登录状态失效，准备重新认证",
    "schedule_page_error": "排期页没有正确加载申请人，或网站返回了 500 错误",
    "appointment_schedule_page_error": "预约过程中排期页状态异常，当前任务已经停止",
    "account_rate_limited": "账户或出口 IP 被限流，已进入冷却",
    "active_account_switching": "当前账户生命周期结束，正在切换账户",
    "task_environment_closed_and_deleted": "当前任务已经结束，浏览器和代理环境已关闭并删除",
    "tgebrowser_orphan_cache_cleaned": "TgeBrowser 无主缓存清理完成",
    "tgebrowser_orphan_cache_cleanup_failed": "TgeBrowser 无主缓存清理失败，调度器将继续运行",
    "task_network_rotation_exhausted": "当前任务连续更换代理节点仍然失败，已结束任务并释放执行槽位",
    "task_batch_completed": "这一批任务已经处理完成",
    "task_batch_retry_backoff": "当前批次暂时没有可执行账户，稍后重试",
    "all_accounts_temporarily_unavailable": "当前批次的账户都在冷却或暂停中",
    "outside_active_hours": "当前不在允许运行的时间段内",
    "execution_groups_outside_active_time": "当前执行分组都不在各自配置的运行时间段内",
    "invalid_task": "服务器记录字段不完整或格式错误，该任务已跳过",
    "cycle_error": "调度循环发生错误",
    "error": "任务执行失败",
    "stopped": "程序已经停止",
}

_STAGE_NAMES = {
    "password": "提交账号密码",
    "confirm": "确认并进入下一步",
    "security_answers": "提交安全问题答案",
}

_NEXT_ACTION_NAMES = {
    "wait_before_selecting_next_group_task": "仅暂停当前执行分组，暂停结束后再选择该分组的下一个任务",
    "wait_until_execution_group_active": "等待对应执行分组进入配置的运行时间段",
    "restart_rotation_from_latest_subscription_nodes": "\u4ece\u6700\u65b0\u8ba2\u9605\u8282\u70b9\u6c60\u5f00\u59cb\u4e0b\u4e00\u8f6e\u8f6e\u6362",
    "restart_interleaved_proxy_rotation": "从新的交叉订阅节点池开头重新轮换",
    "continue_interleaved_proxy_rotation": "继续按订阅交叉顺序轮换节点",
    "query_appointment_dates": "查询预约日期",
    "query_next_application_information_interface": "查询下一个申请信息确认接口",
    "pop_accounts_until_batch_exhausted": "按顺序执行当前批次账户",
    "refetch_and_replace_task_list": "重新拉取并替换任务列表",
    "keep_current_account_until_lifecycle_expires": "继续使用当前账户直到生命周期结束",
    "book_matches_without_requerying_matched_tasks": "直接预约命中任务，命中任务不再重复查询",
    "book_matches_then_query_unmatched_tasks": "先预约命中任务，未命中任务继续按默认流程查询",
    "continue_default_task_queries": "本次没有命中，其他任务继续使用各自账户查询",
    "choose_another_node": "选择另一个代理节点",
    "create_fresh_environment_for_same_task": "为同一任务创建全新环境",
    "wait_until_active_start": "等待允许运行时间开始",
    "pause_account_close_environment_and_rotate": "冷却当前账户，关闭删除环境并执行下一个任务",
    "pause_account_and_rotate_without_blocking_group": "仅暂停当前异常账户，执行分组立即选择下一个任务",
    "fetch_and_supplement_matching_group_tasks": "重新拉取任务，并只补充当前中心或类型对应的任务数组",
    "schedule_next_matching_group_task": "立即执行当前中心或类型任务数组中的下一个任务",
    "wait_and_refill_group_again": "当前粒度暂时没有新任务，按轮询间隔再次补充",
    "retry_group_refill_after_poll_interval": "其他粒度继续运行，当前粒度稍后再次拉取任务",
    "continue_scheduler_and_retry_environment_cleanup_later": "继续运行任务，后续环境回收时再次尝试",
}


_STATUS_MESSAGES.update({
    "prewarm_pool_started": "\u65e0\u4e3b\u9884\u70ed\u73af\u5883\u6c60\u5df2\u542f\u52a8",
    "prewarm_pool_refilling": "\u9884\u70ed\u73af\u5883\u6570\u91cf\u4e0d\u8db3\uff0c\u6b63\u5728\u540e\u53f0\u521b\u5efa\u65b0\u73af\u5883",
    "prewarm_environment_creating": "\u6b63\u5728\u521b\u5efa\u65e0\u8d26\u6237\u7684\u6d4f\u89c8\u5668\u548c\u4ee3\u7406\u73af\u5883",
    "prewarm_environment_ready": "\u65e0\u4e3b\u73af\u5883\u5df2\u901a\u8fc7 Cloudflare \u9a8c\u8bc1\u5e76\u8fdb\u5165\u5f85\u7528\u6c60",
    "prewarm_environment_refresh_result": "\u9884\u70ed\u73af\u5883\u5df2\u5237\u65b0\u767b\u5f55\u5165\u53e3\u5e76\u5b8c\u6210\u72b6\u6001\u68c0\u67e5",
    "prewarm_environment_challenge_refreshing": "\u9884\u70ed\u73af\u5883\u68c0\u6d4b\u5230\u6311\u6218\uff0c\u6b63\u5728\u539f\u73af\u5883\u91cd\u65b0\u5b8c\u6210\u9a8c\u8bc1",
    "prewarm_environment_network_refreshing": "\u9884\u70ed\u73af\u5883\u5237\u65b0\u540e\u4ecd\u6709\u7f51\u7edc\u95ee\u9898\uff0c\u6b63\u5728\u539f\u73af\u5883\u518d\u6267\u884c\u4e00\u6b21\u5b8c\u6574\u5237\u65b0\u548c\u6311\u6218\u5904\u7406",
    "prewarm_environment_maintained": "\u9884\u70ed\u73af\u5883\u4ecd\u7136\u5065\u5eb7\uff0c\u5df2\u653e\u56de\u5f85\u7528\u6c60",
    "prewarm_environment_maintenance_failed": "\u9884\u70ed\u73af\u5883\u7ef4\u62a4\u5931\u8d25\uff0c\u5df2\u5173\u95ed\u5220\u9664\u5e76\u51c6\u5907\u8865\u5efa",
    "prewarm_pool_ready_count_updated": "\u9884\u70ed\u73af\u5883\u6c60\u7684\u5f85\u7528\u6570\u91cf\u5df2\u66f4\u65b0",
    "prewarm_environment_acquired": "\u771f\u5b9e\u4efb\u52a1\u5df2\u9886\u53d6\u4e00\u4e2a\u6311\u6218\u5df2\u901a\u8fc7\u7684\u65e0\u4e3b\u73af\u5883",
    "task_environment_adopted_from_prewarm": "\u5f53\u524d\u4efb\u52a1\u5df2\u63a5\u7ba1\u9884\u70ed\u73af\u5883\uff0c\u73b0\u5728\u76f4\u63a5\u8fdb\u5165\u8d26\u6237\u767b\u5f55\u6d41\u7a0b",
    "prewarm_environment_login_success": "\u7f13\u5b58\u6c60\u73af\u5883\u5df2\u7ecf\u6210\u529f\u5b8c\u6210\u8d26\u6237\u767b\u5f55",
    "account_login_success_timing": "账户登录成功，已记录本次完整登录耗时",
    "prewarm_environment_expired": "\u9884\u70ed\u73af\u5883\u5df2\u8fc7\u671f\u6216\u5931\u6548\uff0c\u5df2\u5173\u95ed\u5220\u9664",
    "prewarm_environment_error": "\u672c\u6b21\u9884\u70ed\u73af\u5883\u521b\u5efa\u5931\u8d25",
    "prewarm_pool_refill_failed": "\u9884\u70ed\u73af\u5883\u6c60\u672c\u8f6e\u8865\u5145\u5931\u8d25\uff0c\u7a0d\u540e\u7ee7\u7eed\u5c1d\u8bd5",
    "prewarm_environment_adoption_failed": "\u9884\u70ed\u73af\u5883\u6240\u6709\u6743\u8f6c\u79fb\u5931\u8d25\uff0c\u5f53\u524d\u4efb\u52a1\u5c06\u521b\u5efa\u65b0\u73af\u5883",
    "prewarm_environment_rejected": "\u9884\u70ed\u73af\u5883\u5728\u767b\u5f55\u6216\u67e5\u8be2\u65f6\u5931\u6548\uff0c\u5df2\u56de\u6536\u5e76\u5207\u6362\u65b0\u73af\u5883",
    "prewarm_pool_stopped": "\u9884\u70ed\u73af\u5883\u6c60\u5df2\u505c\u6b62\uff0c\u672a\u88ab\u9886\u53d6\u7684\u73af\u5883\u5df2\u56de\u6536",
    "account_lifecycle_query_count_updated": (
        "\u8be5\u8d26\u6237\u672c\u6b21\u751f\u547d\u5468\u671f\u7684\u67e5\u8be2\u6b21\u6570\u5df2\u66f4\u65b0"
    ),
    "account_query_skipped_lifecycle_query_limit": (
        "\u8be5\u8d26\u6237\u5df2\u8fbe\u5230\u672c\u6b21\u751f\u547d\u5468\u671f\u67e5\u8be2\u4e0a\u9650\uff0c\u672c\u6b21\u67e5\u8be2\u5df2\u8df3\u8fc7"
    ),
    "schedule_query_cf_redirected_to_login": (
        "\u67e5\u8be2\u65e5\u671f\u9047\u5230 CF \u6311\u6218\uff0c\u5237\u65b0\u540e\u8df3\u56de\u4e86\u767b\u5f55\u9875\uff0c\u672c\u8f6e\u4e0d\u518d\u767b\u5f55"
    ),
    "browser_clearance_redirected_to_login": (
        "CF \u5237\u65b0\u540e\u8fdb\u5165\u4e86 B2C \u5b89\u5168\u95ee\u9898\u6216\u767b\u5f55\u9875\uff0c\u5df2\u7acb\u5373\u505c\u6b62"
    ),
    "browser_security_questions_detected": (
        "\u5df2\u4ece B2C \u9875\u9762\u7684\u5b9e\u9645 DOM \u7ed3\u6784\u8bc6\u522b\u5b89\u5168\u95ee\u9898\u548c\u7b54\u6848\u6846"
    ),
    "browser_security_answers_filled": (
        "B2C \u5b89\u5168\u95ee\u9898\u7b54\u6848\u5df2\u586b\u5199\u5b8c\u6574\uff0c\u51c6\u5907\u7ee7\u7eed\u767b\u5f55"
    ),
    "schedule_challenge_redirected_to_login": (
        "\u5df2\u6682\u505c\u8be5\u8d26\u6237\u5e76\u56de\u6536\u5f53\u524d\u6d4f\u89c8\u5668\u548c\u4ee3\u7406\u73af\u5883"
    ),
})

_NEXT_ACTION_NAMES.update({
    "refill_prewarm_pool": "\u540e\u53f0\u8865\u5145\u65b0\u7684\u6311\u6218\u5df2\u901a\u8fc7\u73af\u5883",
    "refresh_prewarm_clearance_same_environment": "\u5728\u539f\u9884\u70ed\u6d4f\u89c8\u5668\u548c\u539f\u4ee3\u7406\u4e0a\u91cd\u65b0\u5b8c\u6210\u6311\u6218",
    "replace_failed_prewarm_environment": "\u5220\u9664\u5f02\u5e38\u9884\u70ed\u73af\u5883\u5e76\u8865\u5efa\u65b0\u73af\u5883",
    "create_anonymous_cf_ready_environment": "\u521b\u5efa\u65e0\u8d26\u6237\u73af\u5883\u5e76\u5b8c\u6210 Cloudflare \u6311\u6218",
    "login_with_adopted_environment": "\u4f7f\u7528\u5df2\u63a5\u7ba1\u7684\u73af\u5883\u76f4\u63a5\u767b\u5f55\u8d26\u6237",
    "hold_authenticated_session_for_scheduled_query": "\u4fdd\u7559\u5df2\u767b\u5f55\u4f1a\u8bdd\uff0c\u7b49\u5f85\u8c03\u5ea6\u5668\u53d1\u8d77\u65e5\u671f\u67e5\u8be2",
    "continue_account_task": "\u7ee7\u7eed\u5f53\u524d\u8d26\u6237\u4efb\u52a1",
    "retry_prewarm_with_new_environment": "\u66f4\u6362\u4ee3\u7406\u8282\u70b9\u540e\u91cd\u65b0\u521b\u5efa\u9884\u70ed\u73af\u5883",
    "refill_prewarm_pool_later": "\u7b49\u5f85\u4e0b\u4e00\u6b21\u5065\u5eb7\u68c0\u67e5\u518d\u8865\u5145\u73af\u5883\u6c60",
    "rotate_account_after_lifecycle_query_limit": (
        "\u5df2\u8fbe\u5230\u672c\u6b21 20 \u5206\u949f\u751f\u547d\u5468\u671f\u7684\u67e5\u8be2\u4e0a\u9650\uff0c"
        "\u7acb\u5373\u5207\u6362\u4e0b\u4e00\u4e2a\u8d26\u6237"
    ),
    "pause_account_and_rotate_without_login": (
        "\u4e0d\u91cd\u65b0\u767b\u5f55\uff0c\u6682\u505c\u5f53\u524d\u8d26\u6237\u5e76\u5207\u6362\u4e0b\u4e00\u4e2a\u8d26\u6237"
    ),
    "close_delete_and_switch_next_task": (
        "关闭并删除当前浏览器和代理环境，然后执行下一个排队任务"
    ),
})


def _enabled() -> bool:
    value = os.getenv("USVISA_CHINESE_LOG_EXPLANATION", "1").strip().casefold()
    return value not in {"0", "false", "no", "off"}


def _count(value: Any) -> int:
    return len(value) if isinstance(value, (list, tuple, set, dict)) else 0


def _seconds(value: Any) -> str | None:
    try:
        seconds = float(value)
    except (TypeError, ValueError):
        return None
    if seconds >= 60:
        minutes = seconds / 60
        return f"约 {minutes:.1f} 分钟"
    return f"约 {seconds:.1f} 秒"


def _generic_message(status: str) -> str:
    if any(word in status for word in ("error", "failed", "failure")):
        return "这一步执行失败"
    if any(word in status for word in ("waiting", "sleep", "cooldown", "paused")):
        return "程序正在等待或冷却"
    if status.endswith(("_started", "_starting")):
        return "程序开始执行这一步"
    if status.endswith(("_completed", "_success")):
        return "这一步已经成功完成"
    if "skipped" in status:
        return "这一步已被跳过"
    if status.endswith(("_ready", "_saved", "_updated", "_sent")):
        return "这一步已经处理完成"
    return "程序正在处理当前状态"


def explain_status(payload: dict[str, Any]) -> str:
    """把一条状态 JSON 转成简短中文说明。"""
    status = str(payload.get("status") or "").strip()
    base = _STATUS_MESSAGES.get(status, _generic_message(status))
    details: list[str] = []

    task_id = payload.get("task_id") or payload.get("source_query_task_id")
    if task_id:
        details.append(f"任务 {task_id}")
    if payload.get("slot") is not None:
        details.append(f"执行槽位 {payload['slot']}")
    if payload.get("center"):
        details.append(f"预约中心 {payload['center']}")

    if status == "account_slot_scheduler_started":
        details.extend([
            f"同时在线账户数 {payload.get('online_account_limit', 0)}",
            f"查询间隔 {_seconds(payload.get('query_interval_seconds')) or payload.get('query_interval_seconds')} ",
            f"账户生命周期 {_seconds(payload.get('account_lifecycle_ttl_seconds')) or payload.get('account_lifecycle_ttl_seconds')}",
            f"单任务网络失败最多轮换 {payload.get('network_rotation_attempts', 0)} 个节点",
            f"运行时段 {payload.get('active_hours', '')}",
        ])
    elif status == "task_batch_collecting":
        details.extend([
            f"第 {payload.get('fetch_call', 0)} 次拉取",
            f"返回 {_count(payload.get('returned_task_ids'))} 个任务",
            f"新增 {_count(payload.get('new_task_ids'))} 个任务",
            f"累计 {payload.get('collected_task_count', 0)} 个任务",
        ])
    elif status in {"fetched", "task_batch_saved"}:
        details.append(f"任务数量 {payload.get('task_count', 0)}")
        if payload.get("account_count") is not None:
            details.append(f"账户数量 {payload.get('account_count', 0)}")
    elif status == "account_queue_state":
        details.extend([
            f"正在运行 {payload.get('online_account_count', 0)} 个账户",
            f"排队 {payload.get('queued_account_count', 0)} 个账户",
        ])
    elif status in {"task_environment_creating", "task_environment_ready"}:
        if payload.get("vpn_region"):
            details.append(f"代理地区 {payload['vpn_region']}")
        if payload.get("vpn_exit_ip"):
            details.append(f"出口 IP {payload['vpn_exit_ip']}")
        if status == "task_environment_ready":
            details.append("复用旧浏览器" if payload.get("browser_reused") else "使用新浏览器")
    elif status == "account_login_success_timing":
        if payload.get("username"):
            details.append(f"账户 {payload['username']}")
        if payload.get("applicant"):
            details.append(f"申请人 {payload['applicant']}")
        if payload.get("environment_source") == "prewarm_pool":
            details.append("环境来源 缓存池")
        else:
            details.append("环境来源 当前任务环境")
        if payload.get("pool_id"):
            details.append(f"环境编号 {payload['pool_id']}")
        if payload.get("env_id") is not None:
            details.append(f"浏览器环境 {payload['env_id']}")
        if payload.get("proxy_provider"):
            details.append(f"代理订阅 {payload['proxy_provider']}")
        if payload.get("vpn_node"):
            details.append(f"代理节点 {payload['vpn_node']}")
        if payload.get("vpn_exit_ip"):
            details.append(f"出口 IP {payload['vpn_exit_ip']}")
        if payload.get("login_elapsed_seconds") is not None:
            details.append(f"登录总耗时 {payload['login_elapsed_seconds']} 秒")
        if payload.get("login_started_at"):
            details.append(f"开始时间 {payload['login_started_at']}")
        if payload.get("login_completed_at"):
            details.append(f"完成时间 {payload['login_completed_at']}")
        if payload.get("session_remaining_seconds") is not None:
            details.append(
                "登录会话剩余 "
                f"{_seconds(payload['session_remaining_seconds'])}"
            )
    elif status.startswith("prewarm_") or status == "task_environment_adopted_from_prewarm":
        if payload.get("pool_id"):
            details.append(f"\u73af\u5883\u7f16\u53f7 {payload['pool_id']}")
        if payload.get("env_id") is not None:
            details.append(f"\u6d4f\u89c8\u5668\u73af\u5883 {payload['env_id']}")
        if payload.get("ready_count") is not None:
            details.append(
                f"\u5f85\u7528 {payload.get('ready_count', 0)}/"
                f"{payload.get('target_ready_count', 0)} \u4e2a"
            )
        if payload.get("remaining_ready_count") is not None:
            details.append(
                f"\u6c60\u4e2d\u5269\u4f59 {payload['remaining_ready_count']} \u4e2a"
            )
        if payload.get("reason"):
            details.append(f"\u539f\u56e0 {payload['reason']}")
        if status == "prewarm_environment_login_success":
            if payload.get("username"):
                details.append(f"\u8d26\u6237 {payload['username']}")
            if payload.get("applicant"):
                details.append(f"\u7533\u8bf7\u4eba {payload['applicant']}")
            if payload.get("proxy_provider"):
                details.append(f"\u4ee3\u7406\u8ba2\u9605 {payload['proxy_provider']}")
            if payload.get("vpn_node"):
                details.append(f"\u4ee3\u7406\u8282\u70b9 {payload['vpn_node']}")
            if payload.get("vpn_exit_ip"):
                details.append(f"\u51fa\u53e3 IP {payload['vpn_exit_ip']}")
            if payload.get("session_remaining_seconds") is not None:
                details.append(
                    "\u767b\u5f55\u4f1a\u8bdd\u5269\u4f59 "
                    f"{_seconds(payload['session_remaining_seconds'])}"
                )
            if payload.get("adopted_to_login_seconds") is not None:
                details.append(
                    "\u4ece\u9886\u53d6\u5230\u767b\u5f55\u8017\u65f6 "
                    f"{payload['adopted_to_login_seconds']} \u79d2"
                )
    elif status == "task_network_rotation_exhausted":
        details.extend([
            f"已经轮换 {payload.get('rotation_attempts', 0)} 个节点",
            f"最后错误 {payload.get('reason', '')}",
            "当前浏览器和代理将被删除，接着执行下一个任务",
        ])
    elif status == "clash_active_node_pool_refreshed":
        details.extend([
            f"\u7b2c {payload.get('pool_round', 0)} \u8f6e",
            f"\u66f4\u65b0\u524d\u8282\u70b9 {payload.get('previous_candidate_count', 0)} \u4e2a",
            f"\u66f4\u65b0\u540e\u8282\u70b9 {payload.get('candidate_count', 0)} \u4e2a",
            f"\u6b63\u5728\u4f7f\u7528 {payload.get('leased_node_count', 0)} \u4e2a",
            f"\u5f53\u524d\u53ef\u5206\u914d {payload.get('available_candidate_count', 0)} \u4e2a",
        ])
    elif status == "clash_pool_layout_reset":
        details.extend([
            f"排列版本 {payload.get('layout_version', 0)}",
            f"节点数量 {payload.get('candidate_count', 0)}",
            f"订阅：{'、'.join(payload.get('subscriptions') or [])}",
        ])
    elif status in {
        "clash_provider_failure_recorded",
        "clash_provider_cooldown_started",
        "clash_provider_health_recovered",
    }:
        if payload.get("provider"):
            details.append(f"订阅 {payload['provider']}")
        if payload.get("consecutive_failures") is not None:
            details.append(
                f"连续失败 {payload.get('consecutive_failures', 0)}/"
                f"{payload.get('failure_threshold', 0)} 次"
            )
        if payload.get("cooldown_seconds"):
            details.append(f"暂停 {_seconds(payload['cooldown_seconds'])}")
    elif status in {"b2c_request_started", "b2c_request_completed"}:
        stage = str(payload.get("stage") or "")
        details.append(f"步骤：{_STAGE_NAMES.get(stage, stage)}")
        if payload.get("http_status") is not None:
            details.append(f"HTTP 状态码 {payload['http_status']}")
        if payload.get("elapsed") is not None:
            details.append(f"耗时 {payload['elapsed']} 秒")
    elif status in {"schedule_dates_result", "schedule_query_success"}:
        details.extend([
            f"查到 {payload.get('available_day_count', 0)} 个日期",
            f"命中任务范围 {payload.get('matched_day_count', 0)} 个日期",
        ])
    elif status == "shared_availability_match_summary":
        details.extend([
            f"同中心同类型候选 {_count(payload.get('center_type_candidate_task_ids'))} 个",
            f"最终命中 {_count(payload.get('matched_task_ids'))} 个任务",
        ])
    elif status == "shared_availability_group_checked":
        details.extend([
            f"命中并转入预约 {_count(payload.get('matched_task_ids'))} 个任务",
            f"保留等待独立查询 {_count(payload.get('remaining_default_query_task_ids'))} 个任务",
        ])
    elif status == "daily_query_count_updated":
        details.append(
            f"今天已查询 {payload.get('daily_query_count', 0)}/{payload.get('daily_query_limit', 0)} 次"
        )
    elif status == "next_account_prelogin_started":
        details.extend([
            f"当前任务 {payload.get('current_task_id', '')}",
            f"提前登录 {payload.get('next_task_id', '')}",
        ])
    if (
        payload.get("account_lifecycle_query_count") is not None
        and payload.get("account_lifecycle_query_limit") is not None
        and status in {
            "account_lifecycle_query_count_updated",
            "account_query_skipped_lifecycle_query_limit",
            "active_account_query_scheduled",
            "active_account_switching",
        }
    ):
        details.append(
            "\u672c\u6b21\u751f\u547d\u5468\u671f\u5df2\u67e5\u8be2 "
            f"{payload.get('account_lifecycle_query_count', 0)}/"
            f"{payload.get('account_lifecycle_query_limit', 0)} \u6b21"
        )

    wait_value = next((payload.get(name) for name in (
        "sleep_seconds", "cooldown_seconds", "next_query_in_seconds", "next_attempt_in_seconds",
    ) if payload.get(name) is not None), None)
    wait_text = _seconds(wait_value)
    if wait_text:
        details.append(f"等待时间 {wait_text}")

    error = payload.get("error")
    if error:
        details.append(f"错误原因：{error}")
    reason = payload.get("reason")
    if reason and status not in {"task_execution_registered", "cf_click_skipped"}:
        details.append(f"原因：{reason}")
    if status == "cf_click_skipped" and reason == "widget_box_not_found":
        details.append("页面暂时没有出现验证框，程序会继续等待")

    next_action = payload.get("next_action")
    if next_action:
        details.append(f"下一步：{_NEXT_ACTION_NAMES.get(str(next_action), str(next_action))}")

    clean_details = [str(item).strip() for item in details if str(item).strip()]
    if clean_details:
        return f"{base}：{'；'.join(clean_details)}。"
    return f"{base}。"


def _console_mode() -> str:
    return os.getenv("USVISA_CONSOLE_LOG_MODE", "verbose").strip().casefold()


def _is_failure_payload(payload: dict[str, Any]) -> bool:
    status = str(payload.get("status") or "").casefold()
    return bool(payload.get("error")) or any(
        word in status for word in _COMPACT_FAILURE_STATUS_WORDS
    )


def _compact_login_message(payload: dict[str, Any]) -> str:
    elapsed = payload.get("login_elapsed_seconds")
    try:
        elapsed_text = f"{float(elapsed):.1f} 秒"
    except (TypeError, ValueError):
        elapsed_text = "未知"
    return (
        f"【登录成功】任务：{payload.get('task_id') or '-'}；"
        f"账户：{payload.get('username') or '-'}；"
        f"申请人：{payload.get('applicant') or '-'}；"
        f"中心：{payload.get('center') or '-'}；耗时：{elapsed_text}"
    )


def _compact_query_message(payload: dict[str, Any]) -> str:
    dates: list[str] = []
    for item in payload.get("all_schedule_days") or []:
        value = item.get("Date") if isinstance(item, dict) else item
        if value:
            dates.append(str(value)[:10])
    earliest = min(dates) if dates else "暂无可预约日期"
    return (
        f"【查询最早日期】时间：{payload.get('queried_at') or '-'}；"
        f"任务：{payload.get('task_id') or '-'}；中心：{payload.get('center') or '-'}；"
        f"签证类型：{payload.get('visa_class') or '-'}；最早日期：{earliest}；"
        f"可预约日期数：{len(dates)}"
    )


def _compact_print(*args: Any, **kwargs: Any) -> None:
    if len(args) != 1 or not isinstance(args[0], str):
        return
    text = args[0]
    try:
        payload = json.loads(text)
    except (TypeError, ValueError, json.JSONDecodeError):
        payload = None
    if not isinstance(payload, dict):
        lowered = text.casefold()
        if any(word in lowered for word in _COMPACT_FAILURE_TEXT_WORDS):
            _ORIGINAL_PRINT(*args, **kwargs)
        return
    status = str(payload.get("status") or "")
    if _is_failure_payload(payload):
        _ORIGINAL_PRINT(*args, **kwargs)
        return
    if status == _COMPACT_LOGIN_SUCCESS_STATUS:
        _ORIGINAL_PRINT(_compact_login_message(payload), **kwargs)
        return
    if status in {"schedule_query_success", "schedule_query_no_data"}:
        _ORIGINAL_PRINT(
            _compact_query_message(payload),
            file=kwargs.get("file"),
            flush=bool(kwargs.get("flush", False)),
        )
        return


def bilingual_print(*args: Any, **kwargs: Any) -> None:
    """保持原始输出，并在 JSON 状态日志后追加中文解释。"""
    if _console_mode() == "compact":
        _compact_print(*args, **kwargs)
        return
    _ORIGINAL_PRINT(*args, **kwargs)
    if not _enabled() or len(args) != 1 or not isinstance(args[0], str):
        return
    try:
        payload = json.loads(args[0])
    except (TypeError, ValueError, json.JSONDecodeError):
        return
    if not isinstance(payload, dict) or not payload.get("status"):
        return
    _ORIGINAL_PRINT(
        f"中文说明：{explain_status(payload)}",
        file=kwargs.get("file"),
        flush=bool(kwargs.get("flush", False)),
    )


def install_bilingual_output() -> None:
    """在当前 Python 进程中安装一次全局双语输出。"""
    global _INSTALLED
    if _INSTALLED:
        return
    builtins.print = bilingual_print
    _INSTALLED = True

