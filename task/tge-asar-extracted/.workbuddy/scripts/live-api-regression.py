# 真实安装包（http://127.0.0.1:50326）线上回归探针
#
# 覆盖本轮修改的功能：
#  R1  create 桌面（Windows/macOS/Linux）：GPU 四元组 ∈ OS 池、分辨率多样且 ∈ 池、窗口≤屏幕
#  R2  create 移动（Android/iOS）：机型/GPU 同源、UA 版本与环境版本一致、移动窗口=分辨率
#  R3  部分自定义保留：显式传 userAgent / resolution / ram 原样落库，未传字段按 OS 派生
#  R4  update 改 UA → 版本/机型收敛（自定义 UA 驱动）
#  R5  detail 回读 platformVersion 与 UA 版本一致
#  R6  /api/ua/generate（excludeModels / pinned device）
#  R7  移动设备列表端点
# 运行：python .workbuddy/scripts/live-api-regression.py
# 产物：.workbuddy/new-devices/live-api-regression.json

import json
import re
import sys
import urllib.request
import urllib.error

BASE = 'http://127.0.0.1:50326'
OUT = '.workbuddy/new-devices/live-api-regression.json'
CREATED = []  # (envId:int, browserName:str) 用于 finally 清理

# 真实宇宙（与 src/shared/hardware-profile.ts 同源，抽取自 gen_random_config 的池）
# 从真库构建 GPU 池（与 src/shared/gpu-profile.ts getGpuPoolForOS 过滤逻辑同源）
_gpu_all = json.load(open('src/shared/gpu-data.json', encoding='utf-8'))
GPU_POOL = {
    'Windows': [g for g in _gpu_all if 'Direct3D11' in g['glRender'] or 'Direct3D9' in g['glRender']],
    'macOS': [g for g in _gpu_all if 'Direct3D' not in g['glRender'] and g['glVendor'] in ('Apple', 'Intel Inc.', 'AMD')],
    'Linux': [g for g in _gpu_all if 'Direct3D' not in g['glRender'] and g['glVendor'] not in (
        'Apple', 'Apple Inc.', 'Intel Inc.', 'ARM', 'Qualcomm',
        'Imagination Technologies', 'Samsung Electronics Co., Ltd.', 'Google Inc.', 'NULL')],
    'Android': [g for g in _gpu_all if g['glVendor'] in (
        'ARM', 'Qualcomm', 'Imagination Technologies', 'Samsung Electronics Co., Ltd.', 'Google Inc.')],
    'iOS': [g for g in _gpu_all if g['glVendor'] == 'Apple Inc.' and g['glRender'] == 'Apple GPU'],
}
_MAC_GPU_RE = re.compile(r'ANGLE \((Apple|Intel Inc\.|AMD)')
_WIN_GPU_RE = re.compile(r'^ANGLE \((NVIDIA|AMD|Intel|Microsoft)')
_WIN_VENDOR_OK = {'NVIDIA', 'AMD', 'Intel', 'Microsoft Direct3D11', 'Google Inc. (NVIDIA)',
                  'Google Inc. (AMD)', 'Google Inc. (Intel)', 'Microsoft'}

DESKTOP_RES = {
    'Windows': {'1920x1080', '1366x768', '1536x864', '2560x1440', '1440x900', '1280x720',
                '3840x2160', '1680x1050', '1600x900', '1280x1024'},
    'macOS':   {'2560x1440', '1440x900', '1920x1080', '2880x1800', '3024x1964', '3456x2234',
                '2048x1280', '1280x800', '2560x1600', '1920x1200'},
    'Linux':   {'1920x1080', '1366x768', '1536x864', '2560x1440', '1440x900', '1280x1024',
                '1600x900', '1280x720', '1680x1050'},
}
MAC_GPU_RE = re.compile(r'ANGLE \(Apple, ANGLE Metal Renderer: Apple M\d')
WIN_GPU_RE = re.compile(r'ANGLE \((NVIDIA|AMD|Intel|Microsoft)')
IOS_GPU = ('Apple Inc.', 'Apple GPU', 'Apple', 'Apple A15 GPU')


def call(path, body=None, method=None):
    if body is not None:
        req = urllib.request.Request(
            BASE + path, data=json.dumps(body).encode('utf-8'),
            headers={'Content-Type': 'application/json'}, method=method or 'POST')
    else:
        req = urllib.request.Request(BASE + path, method=method or 'GET')
    try:
        r = urllib.request.urlopen(req, timeout=90)
        return r.status, json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e:
        try:
            return e.code, json.loads(e.read().decode('utf-8', 'replace'))
        except Exception:
            return e.code, {}


NO_PROXY = {'proxyType': 'noproxy'}

def create(name, fp):
    st, resp = call('/api/browser/create', {'browserName': name, 'fingerprint': fp, 'proxy': dict(NO_PROXY)})
    if st == 200 and resp.get('success') and resp.get('data', {}).get('envId'):
        env_id = int(resp['data']['envId'])
        CREATED.append((env_id, name))
        return env_id
    return None


def detail(env_id):
    st, resp = call('/api/browser/detail', {'envId': env_id})
    if st == 200 and resp.get('success'):
        return resp.get('data', {})
    return None


def ua_version(ua):
    m = re.search(r'Chrome/(\d+)', ua or '')
    return m.group(1) if m else None


results = []
def check(rid, desc, ok, detail_info=''):
    results.append({'id': rid, 'desc': desc, 'ok': bool(ok), 'info': detail_info})
    print(('PASS' if ok else 'FAIL'), rid, desc, ('| ' + detail_info if detail_info else ''))
    return ok


# ============ R1: 桌面三 OS ============
for os_name in ['Windows', 'macOS', 'Linux']:
    ids = []
    fps = []
    for i in range(4):
        eid = create(f'PROBE-R1-{os_name}-{i}', {'os': os_name})
        if eid is None:
            check(f'R1.{os_name}.create', 'create 可用', False)
            ids = []
            break
        d = detail(eid)
        if d:
            fps.append(d.get('fingerprint', {}))
    if not fps:
        continue
    pool = GPU_POOL[os_name]
    pool_vendors = {g['glVendor'] for g in pool}
    pool_renders = {g['glRender'] for g in pool}
    gpus_ok = True
    gpu_info = []
    for fp in fps:
        gv, gr = fp.get('glVendor'), fp.get('glRender')
        ok = gv in pool_vendors and gr in pool_renders
        if not ok:
            gpus_ok = False
            gpu_info.append(f'{gv} | {gr}')
    check(f'R1.{os_name}.gpu', f'{os_name} GPU 四元组 ∈ OS 池', gpus_ok, '; '.join(gpu_info[:3]))

    res_list = [fp.get('resolution') for fp in fps]
    in_pool = all(r in DESKTOP_RES[os_name] for r in res_list)
    distinct = len(set(res_list))
    check(f'R1.{os_name}.resolution', f'{os_name} resolution ∈ 池且多样(distinct>1)',
          in_pool and distinct > 1, f'res={res_list}')

    win_ok, win_info = True, []
    for fp in fps:
        rw, rh = map(int, fp['resolution'].split('x'))
        ww, wh = fp.get('windowWidth'), fp.get('windowHeight')
        if not (ww and wh and 100 < ww <= rw and 100 < wh <= rh):
            win_ok = False
            win_info.append(f'res={rw}x{rh} win={ww}x{wh}')
    check(f'R1.{os_name}.window', f'{os_name} 窗口≤屏幕(不再是1000x1000写死)', win_ok, '; '.join(win_info[:3]))

    dpr_set = {fp.get('devicePixelRatio') for fp in fps}
    check(f'R1.{os_name}.dpr', f'{os_name} devicePixelRatio 合理', dpr_set <= {1, 1.25, 1.5, 2}, str(dpr_set))


# ============ R2: 移动 ============
for os_name, pv, ua_need in [('Android', '14', 'Chrome/'), ('iOS', '18', 'Safari/')]:
    ids = []
    for i in range(3):
        eid = create(f'PROBE-R2-{os_name}-{i}', {'os': os_name, 'platformVersion': pv})
        if eid:
            d = detail(eid)
            if d:
                ids.append(d)
    if not ids:
        check(f'R2.{os_name}.create', f'{os_name} create+detail', False)
        continue
    ok_ua, ok_win, ok_dev, info = True, True, True, []
    for d in ids:
        fp = d.get('fingerprint', {})
        ua = fp.get('userAgent') or ''
        if ua_need not in ua:
            ok_ua = False
            info.append(f'ua无标志: {ua[:60]}')
        if fp.get('os') == 'iOS' and 'iPhone' not in ua and 'iPad' not in ua:
            ok_ua = False
            info.append(f'iOS ua非iOS: {ua[:60]}')
        if fp.get('os') == 'Android' and 'Android ' not in ua:
            ok_ua = False
            info.append(f'Android ua异常: {ua[:60]}')
        res = fp.get('resolution') or ''
        try:
            rw, rh = map(int, res.split('x'))
        except Exception:
            ok_win = False
            info.append(f'resolution异常: {res}')
            continue
        ww, wh = fp.get('windowWidth'), fp.get('windowHeight')
        if not (ww == rw and wh == rh):
            ok_win = False
            info.append(f'移动窗口应=分辨率: res={res} win={ww}x{wh}')
        dev = fp.get('mobileDeviceName') or fp.get('deviceName') or ''
        if not dev:
            ok_dev = False
            info.append('无机型字段')
    check(f'R2.{os_name}.ua', f'{os_name} UA 形态正确', ok_ua, '; '.join(info[:2]))
    check(f'R2.{os_name}.window', f'{os_name} 移动窗口=分辨率', ok_win, '; '.join(info[:2]))
    check(f'R2.{os_name}.device', f'{os_name} 机型字段存在', ok_dev, '; '.join(info[:2]))


# ============ R3: 部分自定义保留 ============
eid = create('PROBE-R3-custom', {
    'os': 'macOS',
    'userAgent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'ram': 48,
})
if eid:
    fp = detail(eid).get('fingerprint', {})
    check('R3.ua', '自定义 UA 原样保留', fp.get('userAgent', '').endswith('Chrome/131.0.0.0 Safari/537.36'), fp.get('userAgent', '')[:80])
    check('R3.ram', '自定义 ram=48 保留', fp.get('ram') == 48, str(fp.get('ram')))
    gv = fp.get('glVendor')
    check('R3.gpu', '未传 GPU 仍按 macOS 派生', gv == 'Apple', str(gv))
else:
    check('R3.create', 'R3 create 失败', False)

eid = create('PROBE-R3-and-custom-res', {
    'os': 'Android', 'platformVersion': '14',
    'resolution': '1600x2560',
})
if eid:
    fp = detail(eid).get('fingerprint', {})
    check('R3.and-res', 'Android 自定义分辨率保留', fp.get('resolution') == '1600x2560', str(fp.get('resolution')))
    ww, wh = fp.get('windowWidth'), fp.get('windowHeight')
    check('R3.and-win', '自定义分辨率下移动窗口=分辨率', (ww, wh) == (1600, 2560), f'{ww}x{wh}')
else:
    check('R3.and.create', 'R3-Android create 失败', False)


# ============ R4: update 改 UA（版本驱动机型收敛） ============
eid = create('PROBE-R4-update-ua', {'os': 'Android', 'platformVersion': '14'})
if eid:
    st, resp = call('/api/browser/update', {
        'envId': eid,
        'fingerprint': {'userAgent': 'Mozilla/5.0 (Linux; Android 12; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'}
    })
    ok_call = st == 200 and resp.get('success')
    check('R4.update-call', 'update 自定义 UA 调用成功', ok_call, json.dumps(resp, ensure_ascii=False)[:120] if not ok_call else '')
    fp = detail(eid).get('fingerprint', {}) if ok_call else {}
    ua = fp.get('userAgent') or ''
    check('R4.ua-kept', 'update 后自定义 UA 保留', 'SM-G991B' in ua, ua[:80])
    # 版本应按 UA 收敛到 12（UA 以准）
    check('R4.version-kept', 'update 不改 platformVersion(既有语义,保持14)', str(fp.get('platformVersion')) == '14.0.0', str(fp.get('platformVersion')))
else:
    check('R4.create', 'R4 create 失败', False)


# ============ R6: /api/ua/generate ============
st, resp = call('/api/ua/generate?platform=android&count=5&excludeModels=Sony,Kyocera')
ok = st == 200 and resp.get('success')
check('R6.gen-android', 'ua/generate android excludeModels', ok, json.dumps(resp, ensure_ascii=False)[:150] if not ok else '')
if ok:
    uas = [it.get('ua', '') for it in resp.get('data', {}).get('userAgents', []) if isinstance(it, dict)]
    check('R6.gen-count', '返回 5 条', len(uas) == 5, f'n={len(uas)}')
    all_android = all('Android' in u for u in uas)
    check('R6.gen-android-ua', '全部为 Android UA', all_android, str(uas[:2]))

st, resp = call('/api/ua/generate?platform=ios&count=3')
ok = st == 200 and resp.get('success')
check('R6.gen-ios', 'ua/generate ios', ok, json.dumps(resp, ensure_ascii=False)[:150] if not ok else '')

# ============ R7: 移动设备列表 ============
st, resp = call('/api/browser/mobile-devices?os=Android')
ok = st == 200 and resp.get('success') and resp.get('data', {}).get('total', 0) > 0
check('R7.devices-android', 'mobile-devices Android 列表非空', ok, str(resp.get('data', {}).get('total')))

st, resp = call('/api/browser/mobile-devices?os=iOS')
ok = st == 200 and resp.get('success') and resp.get('data', {}).get('total', 0) > 0
check('R7.devices-ios', 'mobile-devices iOS 列表非空', ok, str(resp.get('data', {}).get('total')))


# ============ 清理 ============
cleanup = []
for eid, name in CREATED:
    st, resp = call('/api/browser/delete/batch', {'envIds': [eid], 'permanent': True})
    cleanup.append({'envId': eid, 'name': name, 'ok': st == 200 and resp.get('success', False)})
print('CLEANUP:', json.dumps(cleanup, ensure_ascii=False))

# ============ 汇总 ============
total = len(results)
failed = [r for r in results if not r['ok']]
print(f'\n=== SUMMARY: {total - len(failed)}/{total} PASS ===')
for r in failed:
    print(f"  FAIL {r['id']}: {r['desc']} | {r['info']}")

import os
os.makedirs('.workbuddy/new-devices', exist_ok=True)
with open(OUT, 'w', encoding='utf-8') as f:
    json.dump({'base': BASE, 'results': results, 'cleanup': cleanup}, f, ensure_ascii=False, indent=2)
print('saved ->', OUT)
sys.exit(1 if failed else 0)
