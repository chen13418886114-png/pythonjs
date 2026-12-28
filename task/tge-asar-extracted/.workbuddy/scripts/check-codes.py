import json, sys
p = r'D:\ant\tgebrowser-client\src\shared\device-data.json'
d = json.load(open(p, encoding='utf-8'))
codes = {}
for e in d:
    codes.setdefault((e['ua_model'] or '').upper(), []).append(e['name'])

targets = [
 # Xiaomi
 ('M2001J2C','Xiaomi 10'),('M2001J2G','Xiaomi 10'),('M2001J2I','Xiaomi 10'),('M2001J1G','Xiaomi Mi 10 Pro'),
 ('M2011K2C','Xiaomi 11'),('M2101K1C','Xiaomi 11 Pro'),('M2102K1C','Xiaomi 11 Ultra'),('2107119DC','Xiaomi 11 Lite 5G NE'),
 ('2201123C','Xiaomi 12'),('2201122C','Xiaomi 12 Pro'),('2112123AC','Xiaomi 12X'),('2206123SC','Xiaomi 12S'),('2206122SC','Xiaomi 12S Pro'),('2203121C','Xiaomi 12S Ultra'),
 ('2211133C','Xiaomi 13'),('2210132C','Xiaomi 13 Pro'),('2304FPN6DC','Xiaomi 13 Ultra'),('2210129SG','Xiaomi 13 Lite'),
 ('23127PN0CC','Xiaomi 14'),('23116PN5BC','Xiaomi 14 Pro'),('2402FPN6DC','Xiaomi 14 Ultra'),
 ('24129PN74G','Xiaomi 15'),('24129PN74C','Xiaomi 15 Pro'),('25010PN30C','Xiaomi 15 Ultra'),
 ('25113PN0EG','Xiaomi 17'),('25098PN5AC','Xiaomi 17 Pro'),('2509FPN0BC','Xiaomi 17 Pro Max'),
 # Redmi K
 ('M2001G7AE','Redmi K30'),('M2001J11C','Redmi K30 Pro'),('M2006J10C','Redmi K30 Ultra'),('M2007J3SC','Redmi K30S Ultra'),
 ('M2012K11AC','Redmi K40'),('M2012K11C','Redmi K40 Pro'),('M2104K10AC','Redmi K40 Gaming'),
 ('22041211AC','Redmi K50'),('22011211C','Redmi K50 Pro'),('22081212C','Redmi K50 Ultra'),('21121210C','Redmi K50 Gaming'),
 ('23013RK75C','Redmi K60'),('22127RK46C','Redmi K60 Pro'),('22122RK93C','Redmi K60E'),('23078RKD5C','Redmi K60 Ultra'),
 ('23113RKC6C','Redmi K70'),('23117RK66C','Redmi K70 Pro'),('2311DRK48C','Redmi K70E'),('2407FRK8EC','Redmi K70 Ultra'),
 ('24117RK2CC','Redmi K80'),('24122RKC7C','Redmi K80 Pro'),('25060RK16C','Redmi K80 Ultra'),('25102RKBEC','Redmi K90 Pro Max'),('2604FRK1EC','Redmi K90 Ultra'),
 # vivo
 ('V2241A','vivo X90'),('V2242A','vivo X90 Pro'),('V2227A','vivo X90 Pro+'),('V2309A','vivo X100'),('V2324A','vivo X100 Pro'),('V2366GA','vivo X100 Ultra'),
 ('V2405A','vivo X200'),('V2415A','vivo X200 Pro'),('V2419A','vivo X200 Pro mini'),('V2505A','vivo X300'),('V2406A','vivo X300 Pro'),
 # OPPO
 ('PGEM10','Find X6 Pro'),('PGFM10','Find X6'),('PHY110','Find X7 Ultra'),('PHZ110','Find X7'),('PKB110','Find X8'),('CPH2659','Find X8 Pro'),('PKT110','Find X8s'),
 # Honor / Huawei
 ('PGT-AN10','Magic5 Pro'),('BVL-AN16','Magic6 Pro'),('PTP-N49','Magic7 Pro'),('FCP-AN10','Magic V3'),('ALN-AL00','Mate 60 Pro'),('PLR-AL00','Mate 70 Pro'),
 # Samsung
 ('SM-S911B','S23'),('SM-S916B','S23+'),('SM-S918B','S23 Ultra'),('SM-F946B','Z Fold5'),('SM-F731B','Z Flip5'),
 # Google
 ('Pixel 8','Pixel 8'),('Pixel 8 Pro','Pixel 8 Pro'),('GC3VE','Pixel 8 Pro'),('GKWS6','Pixel 8'),('G9BQD','Pixel 8a'),
 # OnePlus
 ('CPH2451','OnePlus 11'),('CPH2583','OnePlus 12'),('CPH2649','OnePlus 13'),('PKX110','OnePlus 13T'),
 # iQOO
 ('V2307A','iQOO 12'),('V2407A','iQOO 13'),('V2416A','iQOO Neo10 Pro'),
]
miss = []
hit = []
for c, label in targets:
    if c.upper() in codes:
        hit.append((c, label, codes[c.upper()]))
    else:
        miss.append((c, label))
print('total target =', len(targets), ' hit =', len(hit), ' miss =', len(miss))
print('--- MISSING ---')
for c, l in miss:
    print('  MISSING', c, '->', l)
print('--- HIT (code already present) ---')
for c, l, nm in hit:
    print('  hit', c, '->', l, ' existing name:', nm)
