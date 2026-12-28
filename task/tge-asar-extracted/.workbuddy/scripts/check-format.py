import json

p = r'D:\ant\tgebrowser-client\src\shared\device-data.json'
raw = open(p, 'rb').read()
print('has BOM:', raw[:3] == b'\xef\xbb\xbf')
txt = raw.decode('utf-8-sig')
print('crlf:', txt.count('\r\n'), 'lf:', txt.count('\n'))
d = json.loads(txt)
out = json.dumps(d, indent=2, ensure_ascii=False)
print('roundtrip identical:', out == txt.rstrip('\n') or out + '\n' == txt, )
# show a few diffs if not
if out != txt.rstrip('\n'):
    for i, (a, b) in enumerate(zip(out, txt)):
        if a != b:
            print('first diff at', i, repr(out[i-60:i+40]), '|||', repr(txt[i-60:i+40]))
            break
    print('len out', len(out), 'len txt', len(txt))
