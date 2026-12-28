# -*- coding: utf-8 -*-
"""
向 src/shared/gpu-data.json 追加 2025-2026 代真实 GPU。

原则：**只用真机/驱动实测报告过的渲染器字符串**，不做命名外推。
每条的来源都记录在 SOURCES 里，并写入 patch-gpu-report.txt。

字段沿用库内既有四元组：glVendor / glRender / gpuVendor / gpuArch
"""
import json
import os
import shutil

ROOT = r"D:\ant\tgebrowser-client"
TARGET = os.path.join(ROOT, "src", "shared", "gpu-data.json")
BAK = os.path.join(ROOT, ".workbuddy", "new-devices", "gpu-data.json.bak")
REPORT = os.path.join(ROOT, ".workbuddy", "new-devices", "gpu-data-report.txt")

# (glVendor, glRender, gpuVendor, gpuArch, 来源, 首次现身的真实设备)
ADD = [
    # ---------------- Qualcomm / Adreno ----------------
    ("Qualcomm", "Adreno (TM) 810", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描）",
     "Snapdragon 7s Gen 3 / 6 Gen 4 / 7s Gen 4 —— Redmi Note 14/15 Pro+、Nothing Phone (3a)、Poco M8 Pro"),
    ("Qualcomm", "Adreno (TM) 825", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描，2026-06-08 收录；另 Geekbench OpenCL 见 QUALCOMM Adreno(TM) 825）",
     "Snapdragon 8s Gen 4 —— iQOO Z10 Turbo Pro(V2453A)、Redmi Turbo 4 Pro、POCO F7、Meizu 22"),
    ("Qualcomm", "Adreno (TM) 829", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描）",
     "Snapdragon 8 Gen 5(SM8845, 2025-11) —— OnePlus Ace 6T、Motorola Signature、vivo X300 FE"),
    ("Qualcomm", "ANGLE (Qualcomm, Adreno (TM) 810, OpenGL ES 3.2)", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "同上"),
    ("Qualcomm", "ANGLE (Qualcomm, Adreno (TM) 825, OpenGL ES 3.2)", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "同上"),
    ("Qualcomm", "ANGLE (Qualcomm, Adreno (TM) 829, OpenGL ES 3.2)", "qualcomm", "adreno-8xx",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "同上"),

    # ---------------- ARM / Mali ----------------
    ("ARM", "Mali-G1-Ultra MC12", "arm", "gen-5",
     "Geekbench Browser Vulkan 实测 Device Name（2 份独立报告：6156356 / 5595789）",
     "Dimensity 9500(MT6993) —— vivo X300(V2515)"),
    ("ARM", "ANGLE (ARM, Mali-G1-Ultra MC12, OpenGL ES 3.2)", "arm", "gen-5",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "同上，及 OPPO Find X9 / Find X9 Pro / vivo X300 Pro / 小米 17T Pro"),
    ("ARM", "Mali-G925-Immortalis MC12", "arm", "gen-5",
     "Geekbench Browser Vulkan 实测 Device Name（vivo X200 报告 5953183）；OpenCL 侧同为 Mali-G925-Immortalis MC12 r0p1",
     "Dimensity 9400 —— vivo X200(V2415A)、OPPO Find X8 Pro、Redmi K80 至尊版"),
    ("ARM", "ANGLE (ARM, Mali-G925-Immortalis MC12, OpenGL ES 3.2)", "arm", "gen-5",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "同上"),
    ("ARM", "ANGLE (ARM, Mali-G720-Immortalis MC12, OpenGL ES 3.2)", "arm", "valhall",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态）",
     "Dimensity 9400e —— realme GT 7"),
    ("ARM", "Mali-G2-Ultra-NX MC16", "arm", "gen-6",
     "vulkan.gpuinfo.org 真机提交（2026-09-10 / 2026-09-11 两条）",
     "Xiaomi M367FC、Xiaomi 2608BPX34C（Arm CSS for Mobile 2 的 Mali G2-Ultra NX，2026-09-08 发布）"),

    # ---------------- Samsung / Xclipse ----------------
    ("Samsung Electronics Co., Ltd.", "Samsung Xclipse 960", "samsung", "rdna-4",
     "vulkan.gpuinfo.org 真机提交（report 51278 / 47308）",
     "Exynos 2600 —— Samsung Galaxy S26 (SM-S942B)，驱动 25.3.17"),

    # ---------------- Imagination / PowerVR ----------------
    ("Imagination Technologies", "PowerVR D-Series DXT-48-1536", "imagination", "d-series",
     "checkproxy.org GPU 库（真实 WebGL 扫描，ANGLE 包装形态：ANGLE (Imagination Technologies, PowerVR D-Series DXT-48-1536, OpenGL ES 3.2)）",
     "Google Tensor G5 —— Pixel 10 / 10 Pro / 10 Pro XL"),
    ("Imagination Technologies", "PowerVR D-Series DXT-48-1536 MC16", "imagination", "d-series",
     "vulkan.gpuinfo.org 真机提交（report 50840 / 46886 / 43823 / 41603）",
     "Google Tensor G5 —— Google Pixel 10"),
    ("Imagination Technologies", "PowerVR C-Series CXTP-48-1536 MC1", "imagination", "c-series",
     "vulkan.gpuinfo.org 真机提交（2026-09-09）",
     "Google Tensor G6 —— Google Pixel 11"),
]


def main() -> None:
    raw = open(TARGET, "rb").read()
    text = raw.decode("utf-8")
    data = json.loads(text)
    before = len(data)

    # 备份
    os.makedirs(os.path.dirname(BAK), exist_ok=True)
    if not os.path.exists(BAK):
        shutil.copyfile(TARGET, BAK)
        print("backup ->", BAK)

    existing = {d["glRender"] for d in data}

    added, skipped = [], []
    for glVendor, glRender, gpuVendor, gpuArch, src, devices in ADD:
        if glRender in existing:
            skipped.append(glRender)
            continue
        data.append({
            "glVendor": glVendor,
            "glRender": glRender,
            "gpuVendor": gpuVendor,
            "gpuArch": gpuArch,
        })
        existing.add(glRender)
        added.append((glVendor, glRender, gpuVendor, gpuArch, src, devices))

    out = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
    open(TARGET, "wb").write(out.encode("utf-8"))

    # 校验格式
    raw2 = open(TARGET, "rb").read()
    print("bytes", len(raw2), "CRLF", raw2.count(b"\r\n"), "BOM", raw2[:3] == b"\xef\xbb\xbf")
    print("roundtrip identical:", raw2.decode("utf-8") == out)
    print("entries %d -> %d  (+%d, skipped %d)" % (before, len(data), len(added), len(skipped)))
    for s in skipped:
        print("  skip(already exists):", s)

    # 报告
    lines = []
    lines.append("gpu-data.json 追加 2025-2026 代 GPU —— 明细与来源")
    lines.append("=" * 70)
    lines.append("")
    lines.append("条数: %d -> %d  (新增 %d)" % (before, len(data), len(added)))
    lines.append("备份: .workbuddy/new-devices/gpu-data.json.bak")
    lines.append("")
    lines.append("原则: 只收录真机 / 驱动实测报告出现的渲染器字符串, 不做命名外推。")
    lines.append("")
    for i, (glVendor, glRender, gpuVendor, gpuArch, src, devices) in enumerate(added, 1):
        lines.append("%2d. glRender   = %s" % (i, glRender))
        lines.append("    glVendor  = %s" % glVendor)
        lines.append("    gpuVendor = %s   gpuArch = %s" % (gpuVendor, gpuArch))
        lines.append("    来源      = %s" % src)
        lines.append("    实机      = %s" % devices)
        lines.append("")
    lines.append("-" * 70)
    lines.append("未收录（硬件为真, 但拿不到真机渲染器字符串, 按'不猜测'原则暂缺）:")
    lines.append("  * Adreno (TM) 812  — Snapdragon 6 Gen 5 (SM6850, 2026-05-07 发布)")
    lines.append("      首机 Honor X80 Pro Max (BSN-AN00), 目前只有 Geekbench CPU 成绩,")
    lines.append("      checkproxy / vulkan.gpuinfo 均无该 GPU 的提交记录。")
    lines.append("      补法: 该机跑一次 Geekbench OpenCL/Vulkan 或 chrome://gpu 即可确认。")
    open(REPORT, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print("report ->", REPORT)


if __name__ == "__main__":
    main()
