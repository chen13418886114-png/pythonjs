# -*- coding: utf-8 -*-
"""
补齐 device-data.json 中缺失的机型，并修正既有条目中的假数据 / 错码 / 错分辨率。
型号代码来源: gatieme/MobileModels (brands/*.md) + 厂商官网/ZOL/deviceinfohw 核对。
"""
import json, collections, re

SRC = r'D:\ant\tgebrowser-client\src\shared\device-data.json'
REPORT = r'D:\ant\tgebrowser-client\.workbuddy\new-devices\patch-report.txt'
PLATFORM = 'Linux armv8l'

# ---------------------------------------------------------------- 1. 修正既有条目
# id: (name, resolution, ua_model, ua_resolution)
FIX = {
    # --- 假机型 Xiaomi 16 系列（小米跳过 16 直接 17）→ 换成真实的 17 系列
    1934: ('Xiaomi 17',          '444x966', '25113PN0EC', '1220*2656'),
    1935: ('Xiaomi 17 Pro',      '444x966', '25098PN5AC', '1220*2656'),
    1936: ('Xiaomi 17 Pro Max',  '436x948', '2509FPN0BC', '1200*2608'),
    # --- 假机型 MIX Fold 5 / 错码 MIX Flip 2
    1937: ('Xiaomi MIX Fold 1',  '393x916', 'M2011J18C',  '1080*2520'),
    1938: ('Xiaomi MIX Flip 2',  '408x971', '2505APX7BC', '1224*2912'),
    # --- Xiaomi 15 / 14 系列代码错位 + 分辨率错
    1939: ('Xiaomi 15 Pro',      '480x1067', '2410DPN6CC', '1440*3200'),
    1940: ('Xiaomi 15',          '436x971',  '24129PN74C', '1200*2670'),
    1941: ('Xiaomi 14 Ultra',    '480x1067', '24031PN0DC', '1440*3200'),
    1942: ('Xiaomi 14 Pro',      '480x1067', '23116PN5BC', '1440*3200'),
    1943: ('Xiaomi 14',          '436x971',  '23127PN0CC', '1200*2670'),
    # --- Redmi K90 / K80 / Note 系列代码错 + 分辨率错
    1944: ('Redmi K90 Pro Max',  '436x948', '25102RKBEC', '1200*2608'),
    1945: ('Redmi K90',          '420x913', '2510DRK44C', '1156*2510'),
    1946: ('Redmi Note 15 Pro+', '444x986', '2510ERA8BC', '1220*2712'),
    1947: ('Redmi Note 15 Pro',  '444x986', '25080RABDC', '1220*2712'),
    1948: ('Redmi K80 Pro',      '480x1067', '24122RKC7C', '1440*3200'),
    1949: ('Redmi K80',          '480x1067', '24117RK2CC', '1440*3200'),
    1950: ('Redmi Note 14 Pro+', '444x986', '24115RA8EC', '1220*2712'),
    1951: ('Redmi Note 14 Pro',  '444x986', '24090RA29C', '1220*2712'),
    # --- OPPO：X8 Pro 挂了 Find X7 的码；X9/X9 Pro/Reno13 全是错的
    1952: ('OPPO Find X9 Pro',   '460x1011', 'PLG110', '1264*2780'),
    1953: ('OPPO Find X9',       '457x1004', 'PLJ110', '1256*2760'),
    1954: ('OPPO Reno13 Pro',    '457x1004', 'PKK110', '1256*2760'),
    1955: ('OPPO Reno13',        '457x1004', 'PKM110', '1256*2760'),
    1956: ('OPPO Find X8 Ultra', '480x1056', 'PKJ110', '1440*3168'),
    1957: ('OPPO Find X8 Pro',   '480x1056', 'PKC110', '1440*3168'),
    1958: ('OPPO Find X8',       '457x1004', 'PKB110', '1256*2760'),
    # --- vivo X300/X200 码错位（V2405A 是 X200 Pro，不是 X200）
    1959: ('vivo X300 Pro',      '420x933', 'V2502A', '1260*2800'),
    1960: ('vivo X300',          '442x960', 'V2509A', '1216*2640'),
    1961: ('vivo S20 Pro',       '420x933', 'V2430A', '1260*2800'),
    1962: ('vivo S20',           '420x933', 'V2429A', '1260*2800'),
    1963: ('vivo X200 Pro',      '420x933', 'V2405A', '1260*2800'),
    1964: ('vivo X200',          '420x933', 'V2415A', '1260*2800'),
    # --- OnePlus 13T 被写成 OPPO Find X8 的码；Nord 5 被写成 Nord CE 4 Lite 的码
    1965: ('OnePlus 13T',        '442x960',  'PKX110',  '1216*2640'),
    1966: ('OnePlus Ace 5 Pro',  '460x1011', 'PKR110',  '1264*2780'),
    1967: ('OnePlus Nord 5',     '463x1008', 'CPH2707', '1272*2772'),
    1968: ('OnePlus 13',         '480x1056', 'PJZ110',  '1440*3168'),
    1969: ('OnePlus 12',         '480x1056', 'PJD110',  '1440*3168'),
    # --- realme GT 7 Pro 码错；14 Pro/Pro+ 换成已核实的 GT6/GT6T
    1970: ('realme GT 7 Pro',    '460x1011', 'RMX5011', '1264*2780'),
    1971: ('realme GT 6',        '460x1011', 'RMX3851', '1264*2780'),
    1972: ('realme GT 6T',       '460x1011', 'RMX3853', '1264*2780'),
    1973: ('realme GT 5 Pro',    '460x1011', 'RMX3888', '1264*2780'),
    1974: ('realme GT 5',        '451x1008', 'RMX3820', '1240*2772'),
    # --- POCO F7/F7 Pro/X7/X7 Pro 代码错
    1975: ('POCO F7 Pro',        '480x1067', '24117RK2CG', '1440*3200'),
    1976: ('POCO F7',            '465x1008', '25053PC47G', '1280*2772'),
    1977: ('POCO X7 Pro',        '444x986',  '2412DPC0AG', '1220*2712'),
    1978: ('POCO X7',            '444x986',  '24095PCADG', '1220*2712'),
    # --- iQOO 14 / 14 Pro 是不存在的机型（iQOO 13 之后直接 15）
    1979: ('iQOO 15',            '480x1056', 'V2505A', '1440*3168'),
    1980: ('iQOO 15 Ultra',      '480x1056', 'V2546A', '1440*3168'),
    1981: ('iQOO Neo10 Pro',     '420x933',  'V2426A', '1260*2800'),
    1982: ('iQOO 13',            '480x1056', 'V2408A', '1440*3168'),
    1983: ('iQOO 12',            '480x1067', 'V2307A', '1440*3200'),
    # --- Pixel 9/10 系列分辨率按真机面板修正
    1984: ('Google Pixel 10 Pro', '488x1088', 'GC848', '1280*2856'),
    1985: ('Google Pixel 10',     '411x923',  'GC548', '1080*2424'),
    1986: ('Google Pixel 10a',    '411x923',  'GA448', '1080*2424'),
    1987: ('Google Pixel 9 Pro',  '488x1088', 'GC6VR', '1280*2856'),
    1988: ('Google Pixel 9',      '411x923',  'GC448', '1080*2424'),
}

# ---------------------------------------------------------------- 2. 新增机型
# (name, ua_model, ua_resolution[物理, W*H], resolution[视口, WxH])
ADD = [
    # ===== Xiaomi 数字系列 / MIX =====
    ('Xiaomi 11',          'M2011K2C',   '1440*3200', '480x1067'),
    ('Xiaomi 11 Pro',      'M2102K1AC',  '1440*3200', '480x1067'),
    ('Xiaomi 11 Ultra',    'M2102K1C',   '1440*3200', '480x1067'),
    ('Xiaomi 12',          '2201123C',   '1080*2400', '393x873'),
    ('Xiaomi 12 Pro',      '2201122C',   '1440*3200', '480x1067'),
    ('Xiaomi 12X',         '2112123AC',  '1080*2400', '393x873'),
    ('Xiaomi 12S',         '2206123SC',  '1080*2400', '393x873'),
    ('Xiaomi 12S Pro',     '2206122SC',  '1440*3200', '480x1067'),
    ('Xiaomi 12S Ultra',   '2203121C',   '1440*3200', '480x1067'),
    ('Xiaomi 13',          '2211133C',   '1080*2400', '393x873'),
    ('Xiaomi 13 Pro',      '2210132C',   '1440*3200', '480x1067'),
    ('Xiaomi 13 Ultra',    '2304FPN6DC', '1440*3200', '480x1067'),
    ('Xiaomi 14 Civi',     '24053PY09I', '1236*2750', '412x917'),
    ('Xiaomi 15 Ultra',    '25019PNF3C', '1440*3200', '480x1067'),
    ('Xiaomi MIX 4',       '2106118C',   '1080*2400', '393x873'),
    ('Xiaomi MIX Fold 2',  '22061218C',  '1080*2520', '393x916'),
    ('Xiaomi MIX Fold 3',  '2308CPXD0C', '1080*2520', '393x916'),
    ('Xiaomi MIX Fold 4',  '24072PX77C', '1080*2520', '393x916'),
    ('Xiaomi MIX Flip',    '2405CPX3DC', '1224*2912', '408x971'),
    # ===== Redmi K / Note / Turbo =====
    ('Redmi K40',          'M2012K11AC',  '1080*2400', '393x873'),
    ('Redmi K40 Pro',      'M2012K11C',   '1080*2400', '393x873'),
    ('Redmi K40S',         '22021211RC',  '1080*2400', '393x873'),
    ('Redmi K50',          '22041211AC',  '1440*3200', '480x1067'),
    ('Redmi K50 Pro',      '22011211C',   '1440*3200', '480x1067'),
    ('Redmi K50 至尊版',    '22081212C',  '1220*2712', '444x986'),
    ('Redmi K60',          '23013RK75C',  '1440*3200', '480x1067'),
    ('Redmi K60 Pro',      '22127RK46C',  '1440*3200', '480x1067'),
    ('Redmi K60E',         '22122RK93C',  '1220*2712', '444x986'),
    ('Redmi K60 至尊版',    '23078RKD5C', '1220*2712', '444x986'),
    ('Redmi K70',          '23113RKC6C',  '1220*2712', '444x986'),
    ('Redmi K70 Pro',      '23117RK66C',  '1440*3200', '480x1067'),
    ('Redmi K70E',         '2311DRK48C',  '1220*2712', '444x986'),
    ('Redmi K70 至尊版',    '2407FRK8EC', '1220*2712', '444x986'),
    ('Redmi K80 至尊版',    '25060RK16C', '1280*2772', '465x1008'),
    ('Redmi Note 13 Pro',  '2312DRA50C',  '1220*2712', '444x986'),
    ('Redmi Note 14 5G',   '24094RAD4C',  '1220*2712', '444x986'),
    ('REDMI Note 15',      '25098RA98C',  '1220*2712', '444x986'),
    ('Redmi Turbo 3',      '24069RA21C',  '1220*2712', '444x986'),
    ('REDMI Turbo 4',      '24129RT7CC',  '1220*2712', '444x986'),
    ('REDMI Turbo 4 Pro',  '25053RT47C',  '1280*2772', '465x1008'),
    # ===== POCO =====
    ('POCO F5',            '23049PCD8G',  '1080*2400', '393x873'),
    ('POCO F5 Pro',        '23013PC75G',  '1440*3200', '480x1067'),
    ('POCO F6',            '24069PC21G',  '1220*2712', '444x986'),
    ('POCO F6 Pro',        '23113RKC6G',  '1440*3200', '480x1067'),
    ('POCO F8 Pro',        '2510DPC44G',  '1156*2510', '420x913'),
    ('POCO F8 Ultra',      '25102PCBEG',  '1200*2608', '436x948'),
    ('POCO X6 5G',         '23122PCD1G',  '1220*2712', '444x986'),
    ('POCO X6 Pro 5G',     '2311DRK48G',  '1220*2712', '444x986'),
    # ===== vivo / iQOO =====
    ('vivo X80',           'V2183A', '1080*2400', '393x873'),
    ('vivo X80 Pro',       'V2185A', '1440*3200', '480x1067'),
    ('vivo X90',           'V2241A', '1260*2800', '420x933'),
    ('vivo X90 Pro',       'V2242A', '1260*2800', '420x933'),
    ('vivo X90 Pro+',      'V2227A', '1440*3200', '480x1067'),
    ('vivo X100',          'V2309A', '1260*2800', '420x933'),
    ('vivo X100 Pro',      'V2324A', '1260*2800', '420x933'),
    ('vivo X100 Ultra',    'V2366GA', '1440*3200', '480x1067'),
    ('vivo X200 Pro mini', 'V2419A', '1216*2640', '442x960'),
    ('vivo X200 Ultra',    'V2454A', '1440*3168', '480x1056'),
    ('vivo S18',           'V2323A', '1260*2800', '420x933'),
    ('vivo S19',           'V2364A', '1260*2800', '420x933'),
    ('vivo X Fold3',       'V2303A', '1172*2748', '391x916'),
    ('vivo X Fold5',       'V2436A', '1172*2748', '391x916'),
    ('iQOO 10',            'V2217A', '1080*2400', '393x873'),
    ('iQOO 11',            'V2243A', '1440*3200', '480x1067'),
    ('iQOO Neo8',          'V2301A', '1260*2800', '420x933'),
    ('iQOO Neo9',          'V2338A', '1260*2800', '420x933'),
    ('iQOO Neo10',         'V2425A', '1260*2800', '420x933'),
    ('iQOO Neo11',         'V2520A', '1260*2800', '420x933'),
    # ===== OPPO / OnePlus / realme =====
    ('OPPO Find X3',       'PEDM00',   '1440*3216', '480x1072'),
    ('OPPO Find X3 Pro',   'PEEM00',   '1440*3216', '480x1072'),
    ('OPPO Find X5',       'PFFM10',   '1080*2400', '393x873'),
    ('OPPO Find X5 Pro',   'PFEM10',   '1440*3216', '480x1072'),
    ('OPPO Find X6',       'PGFM10',   '1240*2772', '451x1008'),
    ('OPPO Find X6 Pro',   'PGEM10',   '1440*3168', '480x1056'),
    ('OPPO Find X7',       'PHZ110',   '1264*2780', '460x1011'),
    ('OPPO Find X7 Ultra', 'PHY110',   '1440*3168', '480x1056'),
    ('OPPO Find X8s',      'PKT110',   '1216*2640', '442x960'),
    ('OPPO Find N3',       'PHN110',   '1116*2480', '319x709'),
    ('OPPO Find N5',       'PKH110',   '1140*2616', '326x747'),
    ('OPPO Reno10',        'PHW110',   '1080*2412', '393x877'),
    ('OPPO Reno11',        'PJH110',   '1080*2412', '393x877'),
    ('OPPO Reno12',        'PJV110',   '1080*2412', '393x877'),
    ('OPPO Reno14',        'PLA110',   '1256*2760', '457x1004'),
    ('OnePlus 10 Pro',     'NE2210',   '1440*3216', '480x1072'),
    ('OnePlus 11',         'PHB110',   '1440*3216', '480x1072'),
    ('OnePlus 15',         'PLK110',   '1272*2772', '463x1008'),
    ('OnePlus Ace 2',      'PHK110',   '1240*2772', '451x1008'),
    ('OnePlus Ace 3',      'PJE110',   '1240*2772', '451x1008'),
    ('OnePlus Ace 3 Pro',  'PJX110',   '1264*2780', '460x1011'),
    ('OnePlus Ace 5',      'PKG110',   '1264*2780', '460x1011'),
    ('OnePlus Nord 4',     'CPH2661',  '1240*2772', '451x1008'),
    ('realme GT 2 Pro',    'RMX3301',  '1440*3216', '480x1072'),
    ('realme GT 3',        'RMX3709',  '1240*2772', '451x1008'),
    # ===== Honor =====
    ('Honor Magic4 Pro',   'LGE-AN10', '1312*2848', '375x814'),
    ('Honor Magic5 Pro',   'PGT-AN10', '1312*2848', '375x814'),
    ('Honor Magic6 Pro',   'BVL-AN16', '1280*2800', '366x800'),
    ('Honor Magic7 Pro',   'PTP-AN10', '1280*2800', '366x800'),
    ('Honor Magic8',       'BKQ-AN00', '1256*2760', '359x789'),
    ('Honor Magic8 Pro',   'BKQ-AN10', '1256*2808', '359x802'),
    ('Honor Magic V3',     'FCP-AN10', '1064*2376', '304x679'),
    ('Honor 100',          'MAA-AN00', '1224*2700', '350x771'),
    ('Honor 200 Pro',      'ELP-AN00', '1224*2700', '350x771'),
    ('Honor 300 Ultra',    'AMP-AN10', '1224*2700', '350x771'),
    # ===== HUAWEI =====
    ('HUAWEI Mate 50 Pro', 'DCO-AL00', '1212*2616', '346x747'),
    ('HUAWEI Mate 60 Pro', 'ALN-AL00', '1260*2720', '360x777'),
    ('HUAWEI Mate 70 Pro', 'PLR-AL00', '1316*2832', '376x809'),
    ('HUAWEI P60 Pro',     'MNA-AL00', '1220*2700', '349x771'),
    ('HUAWEI Pura 70 Ultra', 'HBP-AL00', '1260*2844', '360x813'),
    ('HUAWEI Pura 80 Pro', 'LMR-AL00', '1276*2848', '365x814'),
    ('HUAWEI nova 12',     'BLK-AL00', '1080*2412', '360x804'),
    ('HUAWEI Mate X5',     'ALT-AL10', '1080*2504', '309x715'),
    # ===== Samsung =====
    ('Samsung Galaxy S23',        'SM-S911B', '1080*2340', '360x780'),
    ('Samsung Galaxy S23+',       'SM-S916B', '1080*2340', '360x780'),
    ('Samsung Galaxy S23 Ultra',  'SM-S918B', '1440*3088', '384x824'),
    ('Samsung Galaxy S26',        'SM-S942B', '1080*2340', '360x780'),
    ('Samsung Galaxy S26+',       'SM-S947B', '1440*3120', '411x891'),
    ('Samsung Galaxy S26 Ultra',  'SM-S948B', '1440*3120', '411x891'),
    ('Samsung Galaxy Z Fold5',    'SM-F946B', '1812*2176', '604x725'),
    ('Samsung Galaxy Z Flip5',    'SM-F731B', '1080*2640', '360x880'),
    ('Samsung Galaxy A54',        'SM-A546B', '1080*2340', '360x780'),
    ('Samsung Galaxy A55',        'SM-A556B', '1080*2340', '360x780'),
    # ===== Google =====
    ('Google Pixel 8',     'GKWS6', '1080*2400', '411x914'),
    ('Google Pixel 8 Pro', 'GC3VE', '1344*2992', '384x855'),
    ('Google Pixel 8a',    'G6GPR', '1080*2400', '411x914'),
    ('Google Pixel 9a',    'GTF7P', '1080*2424', '411x923'),
    # ===== 游戏向 / 小众 =====
    ('Asus ROG Phone 7',      'ASUS_AI2205_C', '1080*2448', '360x816'),
    ('Asus ROG Phone 8 Pro',  'ASUS_AI2401_D', '1080*2400', '360x800'),
    ('Asus ROG Phone 9',      'ASUSAI2501A',   '1080*2400', '360x800'),
    ('Asus Zenfone 10',       'ASUS_AI2302',   '1080*2400', '360x800'),
    ('nubia Z60 Ultra',       'NX721J',        '1116*2480', '319x709'),
    ('nubia Z70 Ultra',       'NX733J',        '1216*2688', '347x768'),
    ('RedMagic 9 Pro',        'NX769J',        '1116*2480', '319x709'),
    ('RedMagic 10 Pro',       'NX789J',        '1216*2688', '347x768'),
    ('Meizu 20',              'M381Q',         '1080*2400', '360x800'),
    ('Meizu 21',              'M461Q',         '1080*2340', '360x780'),
]

# ---------------------------------------------------------------- 3. 应用
data = json.load(open(SRC, encoding='utf-8'))
by_id = {e['id']: e for e in data}

assert all(i in by_id for i in FIX), [i for i in FIX if i not in by_id]

fix_log = []
for i, (n, res, m, ures) in sorted(FIX.items()):
    e = by_id[i]
    fix_log.append('  id=%-5d %-22s -> %-22s | %-12s %-22s %s' %
                   (i, e['name'], n, m, ures, res))
    e['name'], e['resolution'], e['ua_model'], e['ua_resolution'] = n, res, m, ures

existing_names = {e['name'] for e in data}
dups = [n for n, *_ in ADD if n in existing_names]
assert not dups, 'name collision: %s' % dups

next_id = max(by_id) + 1
add_log = []
for n, m, ures, res in ADD:
    data.append({'name': n, 'resolution': res, 'ua_model': m,
                 'ua_resolution': ures, 'platform': PLATFORM, 'os': 3, 'id': next_id})
    add_log.append('  id=%-5d %-22s %-14s %-12s %s' % (next_id, n, m, ures, res))
    next_id += 1

json.dump(data, open(SRC, 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
open(SRC, 'a', encoding='utf-8').write('\n')

# ---------------------------------------------------------------- 4. 报告
lines = []
lines.append('修正 %d 条既有条目:' % len(FIX))
lines.extend(fix_log)
lines.append('')
lines.append('新增 %d 条机型 (id 1989..%d):' % (len(ADD), next_id - 1))
lines.extend(add_log)
lines.append('')
lines.append('新增按品牌:')
cnt = collections.Counter()
for n, *_ in ADD:
    cnt[n.split(' ')[0]] += 1
for k, v in cnt.most_common():
    lines.append('  %-16s %d' % (k, v))
lines.append('')
lines.append('文件条目总数: %d -> %d' % (len(by_id), len(data)))
open(REPORT, 'w', encoding='utf-8').write('\n'.join(lines))
print('OK  fix=%d  add=%d  total=%d' % (len(FIX), len(ADD), len(data)))
