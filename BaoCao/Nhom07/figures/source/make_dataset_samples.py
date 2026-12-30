"""Sinh hình ảnh mẫu của bộ dữ liệu (ảnh gốc + khung nhãn thật, và mẫu biển cắt theo lớp) cho Chương 2.

Chạy từ gốc repo (cần dataset/processed/v1):
    .venv/Scripts/python BaoCao/Nhom07/figures/source/make_dataset_samples.py
Ra: figures/ch2_mau_du_lieu.pdf. Chỉ dùng tập huấn luyện; chọn ảnh có quy tắc cố định (không chọn tay).
"""
from __future__ import annotations

import random
import textwrap
from pathlib import Path

import cv2
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import yaml  # noqa: E402
from matplotlib.patches import Patch, Rectangle  # noqa: E402

ROOT = Path(__file__).resolve().parents[4]
FIG = Path(__file__).resolve().parents[1]
DATA = ROOT / "dataset/processed/v1/train"
CLASSES = yaml.safe_load((ROOT / "configs/classes.yaml").read_text(encoding="utf8"))["classes"]
SUPER = {"prohibitory": ("Biển cấm", "#D55E00"), "warning": ("Biển nguy hiểm", "#E69F00"),
         "mandatory": ("Biển hiệu lệnh", "#0072B2"), "info": ("Biển chỉ dẫn", "#56B4E9"),
         "other": ("Biển báo khác", "#7f7f7f")}
plt.rcParams.update({"font.family": "Arial", "font.size": 8, "pdf.fonttype": 42,
                     "savefig.bbox": "tight", "savefig.pad_inches": 0.02})


def labels(img: Path) -> list[tuple[int, float, float, float, float]]:
    p = DATA / "labels" / f"{img.stem}.txt"
    if not p.exists():
        return []
    rows = [ln.split() for ln in p.read_text().splitlines() if ln.strip()]
    return [(int(r[0]), *map(float, r[1:5])) for r in rows]


rng = random.Random(42)
images = sorted((DATA / "images").glob("*.jpg"))
rng.shuffle(images)
info = []
for p in images:
    lb = labels(p)
    if not lb:
        continue
    im = cv2.imread(str(p))
    h, w = im.shape[:2]
    info.append((p, f"{w}x{h}", lb))

# 6 ảnh toàn cảnh: 2 ảnh mỗi độ phân giải chính, ưu tiên ảnh có ≥2 nhóm biển khác nhau
picked = []
for res in ("960x540", "1622x626", "1920x1080"):
    cand = [x for x in info if x[1] == res and len({CLASSES[c]["superclass"] for c, *_ in x[2]}) >= 2
            and 2 <= len(x[2]) <= 8
            and max(b[3] * int(x[1].split("x")[0]) for b in x[2]) >= 28]
    picked += cand[:2]

# mẫu biển cắt: biển lớn nhất của 12 lớp đại diện các nhóm
crop_ids = [20, 4, 5, 19, 15, 17, 10, 23, 22, 2, 0, 26]
best: dict[int, tuple[float, Path, tuple]] = {}
for p, res, lb in info[:2500]:
    W, H = map(int, res.split("x"))
    for c, xc, yc, bw, bh in lb:
        area = bw * W * bh * H
        if c in crop_ids and area > best.get(c, (0,))[0] and bw * W < 300:
            best[c] = (area, p, (xc, yc, bw, bh))

fig = plt.figure(figsize=(7.2, 6.9))
gs = fig.add_gridspec(4, 6, height_ratios=[1, 1, 1, 0.62], hspace=0.13, wspace=0.05)
for k, (p, res, lb) in enumerate(picked):
    ax = fig.add_subplot(gs[k // 2, (k % 2) * 3:(k % 2) * 3 + 3])
    im = cv2.cvtColor(cv2.imread(str(p)), cv2.COLOR_BGR2RGB)
    H, W = im.shape[:2]
    # cắt giữa về cùng tỉ lệ 2:1 để 6 ảnh cùng kích thước (nhãn được dịch theo)
    cw, ch = min(W, 2 * H), min(H, W // 2)
    ox, oy = (W - cw) // 2, (H - ch) // 2
    ax.imshow(im[oy:oy + ch, ox:ox + cw])
    for c, xc, yc, bw, bh in lb:
        col = SUPER[CLASSES[c]["superclass"]][1]
        ax.add_patch(Rectangle(((xc - bw / 2) * W - ox, (yc - bh / 2) * H - oy), bw * W, bh * H, fill=False, ec=col,
                               lw=1.3))
    ax.set_xlim(0, cw)
    ax.set_ylim(ch, 0)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.set_title(f"{res.replace('x', '×')} · {len(lb)} biển", fontsize=7.5, pad=2)
sub = gs[3, :].subgridspec(1, 12, wspace=0.08)
for j, c in enumerate(crop_ids):
    ax = fig.add_subplot(sub[0, j])
    _, p, (xc, yc, bw, bh) = best[c]
    im = cv2.cvtColor(cv2.imread(str(p)), cv2.COLOR_BGR2RGB)
    H, W = im.shape[:2]
    m = 0.15
    x0, x1 = int(max(0, (xc - bw / 2 - m * bw) * W)), int(min(W, (xc + bw / 2 + m * bw) * W))
    y0, y1 = int(max(0, (yc - bh / 2 - m * bh) * H)), int(min(H, (yc + bh / 2 + m * bh) * H))
    crop = cv2.resize(im[y0:y1, x0:x1], (96, 96), interpolation=cv2.INTER_AREA)
    ax.imshow(crop)
    for s in ax.spines.values():
        s.set_edgecolor(SUPER[CLASSES[c]["superclass"]][1])
        s.set_linewidth(1.6)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.set_xlabel(textwrap.fill(CLASSES[c]["name_vi"], 11), fontsize=5.2, labelpad=2, linespacing=1.0)
fig.legend(handles=[Patch(fc="none", ec=v[1], lw=1.6, label=v[0]) for v in SUPER.values()], loc="lower center",
           ncol=5, frameon=False, bbox_to_anchor=(0.5, -0.01), fontsize=7.5)
out = FIG / "ch2_mau_du_lieu.pdf"
fig.savefig(out)
print("wrote", out, [x[0].name for x in picked])
