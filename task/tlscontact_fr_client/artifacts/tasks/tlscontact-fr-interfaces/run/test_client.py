from pathlib import Path

from pure_tlscontact_client import parse_slots, save_qr

ROOT = Path(__file__).resolve().parent
html = (ROOT / "appointment-page.html").read_text(encoding="utf-8")
slots = parse_slots(html)
assert slots, "no slots parsed from captured SSR page"
assert any(x.date == "2026-11-30" and x.time == "15:30" and x.label == "prime" for x in slots)

qr = ROOT / "test-payment-qr.png"
save_qr("https://dm.feizhu.com/vfs/pay.html?id=TEST", qr)
assert qr.exists() and qr.stat().st_size > 100
assert qr.with_suffix(".txt").read_text(encoding="utf-8").strip().endswith("id=TEST")
print(f"parsed_slots={len(slots)} qr_bytes={qr.stat().st_size}")
