import asyncio
import json
import time
from dataclasses import dataclass, field
from typing import Any, Awaitable, Callable

import requests


BASE_URL = 'http://127.0.0.1:50326/api'
TOKEN = 'asp_b96d2e322020cd71fa884bbf27af5d176d0a750629fa406c'
WORKER_COUNT = 10
RUN_DURATION_SECONDS = 300
SUMMARY_INTERVAL_SECONDS = 15
OPEN_SECONDS = 5
REQUEST_TIMEOUT = 60
NAME_PREFIX = 'XHS_CONCURRENT'
MAX_FAILURE_SAMPLES = 100


@dataclass
class EnvHandle:
    env_id: int
    user_index: int
    browser_name: str


@dataclass
class RunStats:
    cycles_started: int = 0
    cycles_completed: int = 0
    create_success: int = 0
    create_fail: int = 0
    start_success: int = 0
    start_fail: int = 0
    stop_success: int = 0
    stop_fail: int = 0
    cache_success: int = 0
    cache_fail: int = 0
    delete_success: int = 0
    delete_fail: int = 0
    failure_samples: list[str] = field(default_factory=list)
    dropped_failures: int = 0


class BrowserAPI:
    def __init__(self, base_url: str = BASE_URL, token: str | None = None):
        self.base_url = base_url
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
            'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36',
            'Content-Type': 'application/json',
        }
        if token:
            self.headers['Authorization'] = f'Bearer {token}'

    def _request_json(
        self,
        method: str,
        path: str,
        payload: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        try:
            response = requests.request(
                method,
                f'{self.base_url}{path}',
                headers=self.headers,
                json=payload,
                timeout=REQUEST_TIMEOUT,
            )
        except requests.RequestException as exc:
            raise RuntimeError(f'{method} {path} 请求失败: {exc}') from exc

        try:
            body: Any = response.json()
        except ValueError:
            body = response.text.strip()

        if not response.ok:
            if isinstance(body, dict):
                detail = body.get('message') or body.get('detail') or json.dumps(
                    body, ensure_ascii=False
                )
            else:
                detail = body or response.reason
            raise RuntimeError(f'{method} {path} 失败: HTTP {response.status_code} - {detail}')

        if not isinstance(body, dict):
            raise RuntimeError(f'{method} {path} 返回非 JSON: {body!r}')

        return body

    def create_env(self, browser_name: str) -> dict[str, Any]:
        fingerprint = {
            'os': 'Windows',
            'kernel': '143',
            'randomFingerprint': True,
            'resolution': '1920x1080',
            'canvas': True,
            'audioContext': True,
            'speechVoices': True,
            'clientRects': True,
            'hardwareAcceleration': True,
            'disableSandbox': False,
            'deviceMedia': True,
            'timezoneBaseIp': True,
            'geolocationBaseIp': True,
            'windowWidth': 120,
            'windowHeight': 800,
        }

        payload = {
            'browserName': browser_name,
            'fingerprint': fingerprint,
            'proxy': {'protocol': 'direct'},
        }
        return self._request_json('POST', '/browser/create', payload)

    def start_env(self, user_index: int) -> dict[str, Any]:
        return self._request_json('POST', '/browser/start', {'userIndex': user_index})

    def stop_env(self, user_index: int) -> dict[str, Any]:
        return self._request_json('POST', '/browser/stop', {'userIndex': user_index})

    def delete_env_cache(self, env_id: int) -> dict[str, Any]:
        return self._request_json('POST', '/browser/cache/delete', {'envId': env_id})

    def delete_env(self, env_id: int) -> dict[str, Any]:
        return self._request_json('POST', '/browser/delete', {'envId': env_id})


def unwrap_success(response: dict[str, Any], action: str) -> Any:
    if not isinstance(response, dict):
        raise RuntimeError(f'{action}返回格式异常: {response!r}')

    if response.get('success') is not True:
        raise RuntimeError(str(response.get('message') or f'{action}失败'))

    return response.get('data')


def describe_env(env: EnvHandle) -> str:
    return f'{env.browser_name} (envId={env.env_id}, userIndex={env.user_index})'


async def create_one(api: BrowserAPI, browser_name: str) -> EnvHandle:
    response = await asyncio.to_thread(api.create_env, browser_name)
    data = unwrap_success(response, f'创建环境 {browser_name}')

    if not isinstance(data, dict):
        raise RuntimeError(f'创建环境 {browser_name} 返回 data 格式异常: {data!r}')

    env_id = data.get('envId')
    user_index = data.get('userIndex')
    if not isinstance(env_id, int) or not isinstance(user_index, int):
        raise RuntimeError(f'创建环境 {browser_name} 缺少 envId 或 userIndex: {data!r}')

    return EnvHandle(env_id=env_id, user_index=user_index, browser_name=browser_name)


async def start_one(api: BrowserAPI, env: EnvHandle) -> dict[str, Any]:
    response = await asyncio.to_thread(api.start_env, env.user_index)
    data = unwrap_success(response, f'打开环境 {env.env_id}')
    return data if isinstance(data, dict) else {'data': data}


async def stop_one(api: BrowserAPI, env: EnvHandle) -> dict[str, Any]:
    response = await asyncio.to_thread(api.stop_env, env.user_index)
    data = unwrap_success(response, f'停止环境 {env.env_id}')
    return data if isinstance(data, dict) else {'data': data}


async def delete_cache_one(api: BrowserAPI, env: EnvHandle) -> Any:
    response = await asyncio.to_thread(api.delete_env_cache, env.env_id)
    return unwrap_success(response, f'删除缓存 {env.env_id}')


async def delete_env_one(api: BrowserAPI, env: EnvHandle) -> Any:
    response = await asyncio.to_thread(api.delete_env, env.env_id)
    return unwrap_success(response, f'删除环境 {env.env_id}')


def record_failure(stats: RunStats, message: str) -> None:
    if len(stats.failure_samples) < MAX_FAILURE_SAMPLES:
        stats.failure_samples.append(message)
        return
    stats.dropped_failures += 1


def print_stats(stats: RunStats, elapsed_seconds: float, final: bool = False) -> None:
    title = '最终汇总' if final else '运行中汇总'
    print(f'\n=== {title} ({elapsed_seconds:.1f}s) ===')
    print(f'循环: started={stats.cycles_started}, completed={stats.cycles_completed}')
    print(f'创建环境: success={stats.create_success}, fail={stats.create_fail}')
    print(f'打开环境: success={stats.start_success}, fail={stats.start_fail}')
    print(f'停止环境: success={stats.stop_success}, fail={stats.stop_fail}')
    print(f'删除缓存: success={stats.cache_success}, fail={stats.cache_fail}')
    print(f'删除环境: success={stats.delete_success}, fail={stats.delete_fail}')
    if stats.dropped_failures > 0:
        print(f'失败样本截断: dropped={stats.dropped_failures}')


def print_failure_samples(stats: RunStats) -> None:
    if not stats.failure_samples:
        return

    print('\n=== 失败样本 ===')
    for message in stats.failure_samples:
        print(f'- {message}')


async def cleanup_env(api: BrowserAPI, env: EnvHandle, worker_label: str, stats: RunStats) -> bool:
    cleanup_ok = True
    steps: list[
        tuple[str, Callable[[BrowserAPI, EnvHandle], Awaitable[Any]], str, str]
    ] = [
        ('停止环境', stop_one, 'stop_success', 'stop_fail'),
        ('删除缓存', delete_cache_one, 'cache_success', 'cache_fail'),
        ('删除环境', delete_env_one, 'delete_success', 'delete_fail'),
    ]

    for stage_name, operation, success_attr, fail_attr in steps:
        try:
            await operation(api, env)
            setattr(stats, success_attr, getattr(stats, success_attr) + 1)
        except Exception as exc:
            setattr(stats, fail_attr, getattr(stats, fail_attr) + 1)
            cleanup_ok = False
            message = f'{worker_label} {stage_name}失败: {exc}'
            record_failure(stats, message)
            print(f'[FAIL] {message}')

    return cleanup_ok


async def worker_loop(
    worker_id: int,
    api: BrowserAPI,
    deadline: float,
    run_tag: str,
    stats: RunStats,
) -> None:
    cycle = 0

    while time.monotonic() < deadline:
        cycle += 1
        stats.cycles_started += 1

        worker_label = f'W{worker_id:02d} C{cycle:04d}'
        browser_name = f'{NAME_PREFIX}_{run_tag}_W{worker_id:02d}_{cycle:04d}'
        env: EnvHandle | None = None
        start_ok = False

        try:
            env = await create_one(api, browser_name)
            stats.create_success += 1
            print(
                f'[{worker_label}] 创建成功: '
                f'envId={env.env_id}, userIndex={env.user_index}, name={env.browser_name}'
            )
        except Exception as exc:
            stats.create_fail += 1
            message = f'{worker_label} 创建失败: {exc}'
            record_failure(stats, message)
            print(f'[FAIL] {message}')
            continue

        try:
            await start_one(api, env)
            stats.start_success += 1
            start_ok = True
            print(f'[{worker_label}] 打开成功: envId={env.env_id}')

            if OPEN_SECONDS > 0:
                sleep_time = min(OPEN_SECONDS, max(0.0, deadline - time.monotonic()))
                if sleep_time > 0:
                    await asyncio.sleep(sleep_time)
        except Exception as exc:
            stats.start_fail += 1
            message = f'{worker_label} 打开失败: {exc}'
            record_failure(stats, message)
            print(f'[FAIL] {message}')
        finally:
            if env is None:
                continue

            cleanup_ok = await cleanup_env(api, env, worker_label, stats)
            if start_ok and cleanup_ok:
                stats.cycles_completed += 1
                print(f'[{worker_label}] 完成: envId={env.env_id}')


async def progress_reporter(stats: RunStats, start_time: float, deadline: float) -> None:
    while True:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            return

        await asyncio.sleep(min(SUMMARY_INTERVAL_SECONDS, remaining))
        print_stats(stats, time.monotonic() - start_time)


async def main() -> None:
    api = BrowserAPI(token=TOKEN)
    run_tag = time.strftime('%Y%m%d_%H%M%S')
    start_time = time.monotonic()
    deadline = start_time + RUN_DURATION_SECONDS
    stats = RunStats()

    print('\n=== 持续并发压测开始 ===')
    print(f'worker_count={WORKER_COUNT}')
    print(f'run_duration_seconds={RUN_DURATION_SECONDS}')
    print(f'open_seconds={OPEN_SECONDS}')
    print(f'request_timeout={REQUEST_TIMEOUT}')

    workers = [
        worker_loop(worker_id=index + 1, api=api, deadline=deadline, run_tag=run_tag, stats=stats)
        for index in range(WORKER_COUNT)
    ]

    await asyncio.gather(progress_reporter(stats, start_time, deadline), *workers)

    print_stats(stats, time.monotonic() - start_time, final=True)
    print_failure_samples(stats)


if __name__ == '__main__':
    asyncio.run(main())
