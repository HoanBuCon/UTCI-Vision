"""Ảnh minh hoạ cho trang Thư viện biển báo -> web/public/library/<id lớp>.jpg. Phụ trách: TV2.

    python scripts/export_library_images.py

Mỗi lớp lấy MỘT biển thật trong dataset/processed/v1 (đúng nhãn của lớp đó). Ứng viên được xếp theo cạnh ngắn của khung
chia tỉ lệ dài/rộng (biển to, rõ, không méo, không chạm mép ảnh), rồi chọn tay bằng mắt — kết quả chọn ghi cứng trong
PICKS (split, tên ảnh, chỉ số khung trong file nhãn) để tái lập được. Ảnh đầu ra nhỏ (≤ 240 px, vài KB) và được commit để
web hiển thị khi không có dataset. Nguồn: bộ dữ liệu biển báo trên Roboflow, CC BY 4.0.
"""

from __future__ import annotations

import cv2

from utci_vision.config import load_classes, resolve
from utci_vision.data.crops import padded_crop
from utci_vision.data.labels import read_labels

DATASET = resolve("dataset/processed/v1")
OUT = resolve("web/public/library")
MAX_SIDE = 240
PAD = 0.15

# id lớp -> (split, tên ảnh không đuôi, chỉ số khung). Đã kiểm tra bằng mắt: biển trong khung đúng là biển của lớp.
PICKS: dict[int, tuple[str, str, int]] = {
    0: ("val", "2924_jpg.rf.a4656dbfd3222a0cdbaa18b76fbcfc3d", 0),
    1: ("val", "1855_jpg.rf.700746419259dddbb24cebbeb547c744", 0),
    2: ("train", "4981_png.rf.c19f3b38760027795861d18503d2bdfb", 0),
    3: ("train", "3056_jpg.rf.dab5abf8f21b55a9f7f92cd86a0b932a", 3),
    4: ("train", "2522_jpg.rf.9d1018929c87d56c7a4e8d8281185c76", 0),
    5: ("test", "2745_jpg.rf.0e7a479acd76923aaf5e2ec552806d1f", 0),
    6: ("train", "2542_jpg.rf.fb4d125890b52e0e9d3f6f3af917f62c", 0),
    7: ("val", "2875_jpg.rf.ba3479776cad33e35aaf4674b371a535", 0),
    8: ("train", "3182_jpg.rf.6066652c0c96255808ef8b844f9217ca", 0),
    9: ("train", "4706_png_png_png.rf.550f10d7057bf32ac14aa7960a4f0105", 0),
    10: ("val", "3038_jpg.rf.0905da9bdd4adf79fc402776fe19f9e8", 3),
    11: ("test", "0241_jpg.rf.229d74330ed9d02ad353bdd7016d1fb7", 0),
    12: ("train", "1220_jpg.rf.c80d4cb1cfadf896f431100da1cb8746", 0),
    13: ("train", "2950_jpg.rf.79363208d0926e3c668b1862b5986544", 0),
    14: ("val", "4868_png_png_png.rf.52b425364133256611e97a6d42395e69", 0),
    15: ("train", "1615_jpg.rf.d040ad512695710afa769bb0b6dedd39", 1),
    16: ("train", "2466_jpg.rf.b3229c9046188b6c275f7ed5a240111b", 1),
    17: ("train", "0859_jpg.rf.b8816722df7b8c1eaff0f13da43c97e4", 1),
    18: ("train", "10641_png_png.rf.0723f579c3f47ada1064563129bf538d", 0),
    19: ("test", "0592_jpg.rf.a2b395e1bf89f124f86f2f080229f985", 0),
    20: ("test", "0891_jpg.rf.11b229d59787b60e6b4b6170204dc088", 0),
    21: ("train", "1304_png_png.rf.e5438bb7b963eb4dd268e9ea57807635", 0),
    22: ("train", "180_png_png_png.rf.a1044d96d9a611878503d11d3e1acd87", 0),
    23: ("train", "2521_jpg.rf.532c1b4b131b0d8602c4594411b3f3ef", 0),
    24: ("train", "1097_jpg.rf.eb62be99bc81b4a63845f8a879bd28bb", 3),
    25: ("train", "7790_png_png_png.rf.1dcd25b686af9aa9ca4063e1a9652674", 3),
    26: ("train", "3124_jpg.rf.65a38049a9fd1d363dbc110bd424fcbb", 0),
}


def main() -> None:
    classes = load_classes()
    assert sorted(PICKS) == [c.id for c in classes], "PICKS phải có đủ mọi lớp"
    OUT.mkdir(parents=True, exist_ok=True)
    for cid, (split, stem, idx) in PICKS.items():
        img_path = next((DATASET / split / "images").glob(f"{stem}.*"))
        image = cv2.imread(str(img_path))
        box = read_labels(DATASET / split / "labels" / f"{stem}.txt")[idx]
        assert box.class_id == cid, f"{stem}[{idx}] là lớp {box.class_id}, không phải {cid}"
        h, w = image.shape[:2]
        crop = padded_crop(image, box.to_xyxy(w, h), PAD)
        scale = MAX_SIDE / max(crop.shape[:2])
        if scale < 1:
            crop = cv2.resize(crop, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
        cv2.imwrite(str(OUT / f"{cid}.jpg"), crop, [cv2.IMWRITE_JPEG_QUALITY, 88])
        print(f"{cid:2d} {classes[cid].name_vi}: {crop.shape[1]}×{crop.shape[0]}")


if __name__ == "__main__":
    main()
