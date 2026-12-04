# UTCI-VISION — Hệ thống nhận diện biển báo giao thông Việt Nam

![Minh hoạ nhận diện biển báo](assets/peak_traffic_sign_detection.png)

| | |
|---|---|
| **Đề tài** | Hệ thống nhận diện biển báo giao thông |
| **Học phần** | Thị giác máy tính — Trường ĐH Công nghệ Thông tin và Truyền thông (ICTU), Đại học Thái Nguyên |
| **Nhóm** | Nhóm 7 — Trần Trọng Hoàn (nhóm trưởng), Nông Hữu Thịnh, Nguyễn Quang Minh, Vũ Ngọc Quý, Trần Văn Dưỡng |
| **Giảng viên hướng dẫn** | TS. Nguyễn Thị Thanh Nhàn |
| **Kho mã** | **https://gitlab.com/hoanbucon/utci-vision** (chính) · bản cũ: https://github.com/HoanBuCon/UTCI-Vision |
| **Bảng công việc** | Trello: https://trello.com/b/BcQ48yqk/faketime-traffic-signs-cant-detect · nguồn kế hoạch: [`planning/sprint_plan.json`](planning/sprint_plan.json) |
| **Thời gian** | 6 sprint × 7 ngày, từ 23/10/2026 đến 03/12/2026 |

Mục lục: [1. Đề tài và bài toán](#1-đề-tài-và-bài-toán) · [2. Phương pháp](#2-phương-pháp) · [3. Kết quả chính](#3-kết-quả-chính) ·
[4. Thành viên, nhiệm vụ và phạm vi](#4-thành-viên-nhiệm-vụ-và-phạm-vi) · [5. Ma trận phụ trách mã nguồn](#5-ma-trận-phụ-trách-mã-nguồn) ·
[6. Cấu trúc mã nguồn](#6-cấu-trúc-mã-nguồn) · [7. Cài đặt và chạy](#7-cài-đặt-và-chạy) · [8. Tài liệu](#8-tài-liệu) · [9. Quy ước làm việc](#9-quy-ước-làm-việc) ·
[10. Nguồn và giấy phép](#10-nguồn-và-giấy-phép)

---

## 1. Đề tài và bài toán

### 1.1 Bài toán

Biển báo giao thông cung cấp thông tin về quy định, cảnh báo và hướng đi. Hệ thống cần **tìm vị trí** biển trong ảnh, **xác định
loại** biển và **đọc nội dung** chữ, số khi có, từ ba nguồn đầu vào: ảnh tĩnh, video và webcam.

| | Mô tả |
|---|---|
| **Đầu vào** | Ảnh màu (JPEG/PNG), video, luồng webcam |
| **Đầu ra** | Với mỗi biển: khung bao, tên lớp (1 trong 27 lớp), độ tin cậy, mã theo vết (video), giá trị số + đơn vị (vd. 40 km/h, 2,0 m), chữ trên biển / biển phụ khi đọc được, mã hiệu và ý nghĩa theo QCVN 41:2019/BGTVT |
| **Khó khăn** | 53,7% số biển có cạnh < 32 px (18,3% < 16 px); ảnh tối, mờ, nhiễu; nhiều lớp chỉ khác ký hiệu nhỏ bên trong; nền đường phố có nhiều vật cùng màu với biển; dữ liệu mất cân bằng 22 lần giữa lớp nhiều nhất và ít nhất |

### 1.2 Mục tiêu

| Mã | Mục tiêu | Tiêu chí |
|---|---|---|
| M1 | Hệ thống hoàn chỉnh: ảnh / video / webcam → kết quả có ý nghĩa QCVN; web + API; chạy được bằng Docker | Chạy được trên máy sạch, offline |
| M2 | Dùng **hai phương pháp** của học phần và đánh giá riêng từng phương pháp | Bảng so sánh CV truyền thống ↔ học sâu (E8), ablation từng khâu (E2) |
| M3 | Cải thiện biển nhỏ và ảnh tối **không bổ sung dữ liệu** | Recall biển < 16 px ≥ 0,70; recall ảnh rất tối ≥ 0,80 |
| M4 | Đánh giá đáng tin cậy, tái lập được | Chia dữ liệu theo cụm ảnh gần trùng, CI 95%, sổ đăng ký thí nghiệm |

### 1.3 Phạm vi

- **Trong phạm vi:** 27 lớp biển (26 lớp riêng + "Biển báo khác" gộp 6 lớp hiếm), đọc số (km/h, m) và chữ tiếng Việt, web app, REST + WebSocket API, Docker CPU/GPU.
- **Ngoài phạm vi:** biển ngoài bộ dữ liệu, đèn tín hiệu, vạch kẻ đường, điều khiển phương tiện, ứng dụng di động.
- **Ràng buộc:** bộ dữ liệu được **giữ cố định** ở phiên bản `processed/v1` — không thêm ảnh, không gán thêm nhãn. Do đó không có nhãn chữ để đo OCR định lượng và không có tập kiểm thử ngoài phân phối.

Chi tiết yêu cầu: [`docs/02_SRS.md`](docs/02_SRS.md) · đề xuất kỹ thuật: [`docs/04_BAO_CAO_DE_XUAT.md`](docs/04_BAO_CAO_DE_XUAT.md).

---

## 2. Phương pháp

### 2.1 Hệ thống chính (dùng khi chạy thật)

```
Ảnh / khung hình
  ─► [CV] Đánh giá chất lượng (độ sáng V, tương phản L, phương sai Laplacian)     enhance.py
  ─► [CV] Tăng cường thích nghi, chỉ khi cần: gamma → CLAHE kênh L → lọc song phương
  ─► [DL] YOLO11s: phát hiện + phân loại 27 lớp, suy luận 1280 px                 detector.py
  ─► [CV+ML] Bộ xác minh: màu, hình dạng, Hu, HOG + ngữ cảnh YOLO → LightGBM      verifier.py   (tắt mặc định)
  ─► [CV] Theo vết Kalman + Hungarian (IoU) + bỏ phiếu nhãn — chỉ video / webcam  tracking.py
  ─► [CV] Cắt vùng số / dòng chữ / biển phụ → [DL] VietOCR → regex + từ điển      ocr.py
  ─► Kết quả + thông tin QCVN ─► FastAPI (REST / WebSocket) ─► React              pipeline.py, api/, web/
```

### 2.2 Hệ thống đối chứng (chỉ để so sánh, không dùng khi chạy thật)

```
Ảnh ─► [CV] Phân đoạn màu HSV + hình thái học ─► [CV] Lọc hình dạng (tìm vùng ứng viên)
    ─► [CV] HOG 32×32 (324 chiều) + histogram HSV 16×4 (64 chiều) ─► SVM RBF (27 lớp + lớp nền)   traditional.py
```

| Phương pháp học phần | Thành phần | Vai trò |
|---|---|---|
| **Học sâu** | YOLO11s (fine-tune từ COCO), VietOCR | Lõi phát hiện, phân loại và đọc chữ |
| **CV truyền thống** | Đánh giá chất lượng + tăng cường thích nghi, theo vết, cắt vùng chữ | Khâu tiền / hậu xử lý trong hệ thống chính |
| **CV truyền thống + học máy** | HOG + màu + SVM; SIFT-BoVW (đối chứng âm); bộ xác minh LightGBM | Hệ thống đối chứng và thí nghiệm so sánh |

Kiến trúc và lý do lựa chọn: [`docs/00_PHUONG_AN.md`](docs/00_PHUONG_AN.md), [`docs/adr/`](docs/adr/README.md).

---

## 3. Kết quả chính

Tập kiểm thử `processed/v1`: 826 ảnh, 2 017 biển; ngưỡng 0,25, đúng lớp + IoU ≥ 0,5; GPU RTX 4060 Laptop.

| Thí nghiệm | Kết quả |
|---|---|
| YOLO11s (S1) | mAP@50 0,892 [CI 0,868–0,917], mAP@50:95 0,676; P 0,860, R 0,893 |
| Hệ thống mặc định (E1) | **P 0,862 · R 0,917 · F1 0,889**; recall biển < 16 px **0,734**; 22,5 ms/ảnh |
| Biển nhỏ (T3) | Suy luận 1280 thay 960: recall < 16 px 0,634 → 0,737, precision giữ nguyên |
| Ảnh tối (T4) | Tăng cường thích nghi: ảnh rất tối (γ 3,5) recall 0,686 → **0,822**; không hại ảnh tốt / ảnh nhiễu |
| CV ↔ DL (E8) | Phân loại: HOG + màu + SVM **91,0%** · YOLO11s 92,4% · SIFT-BoVW 71,1%; biển < 16 px hai bên ngang nhau |
| Bộ xác minh (T1, E2) | Ở cùng recall không hơn điểm YOLO (ΔP +0,005, không ý nghĩa) → tắt mặc định |
| Tốc độ | Ảnh qua API, Docker CPU, có OCR: 0,9–1,6 s; khâu phát hiện 54,6 FPS (GPU, 960 px) |

Chi tiết: [`docs/danh_gia/`](docs/danh_gia/) · báo cáo LaTeX: [`BaoCao/Nhom07/`](BaoCao/Nhom07/main.tex).

---

## 4. Thành viên, nhiệm vụ và phạm vi

### 4.1 Tổng quan

| Mã | Thành viên | Vai trò | Mảng phụ trách chính |
|---|---|---|---|
| TV1 | **Trần Trọng Hoàn** (nhóm trưởng) | Tech Lead · tích hợp · đánh giá | Kiến trúc, pipeline tích hợp, tác vụ bất đồng bộ, bộ xác minh, hệ thống đối chứng CV, toàn bộ thí nghiệm, review mã |
| TV2 | **Nông Hữu Thịnh** | CV · Frontend | Tăng cường ảnh, cắt vùng số, vẽ kết quả, giao diện web (cấu hình demo dùng chung, thời gian thực), video demo |
| TV3 | **Nguyễn Quang Minh** | Học sâu · Backend · DevOps | YOLO11, notebook, API / WebSocket / job video, theo vết, OCR, Docker, CI |
| TV4 | **Vũ Ngọc Quý** | Báo cáo · nội dung | Báo cáo LaTeX, slide, nội dung 27 lớp QCVN, hậu xử lý OCR (regex, từ điển) |
| TV5 | **Trần Văn Dưỡng** | Dữ liệu · Kiểm thử | Dữ liệu (kiểm tra, EDA, chia, đóng gói), trang Dữ liệu / Thư viện, benchmark, kiểm thử |

**Nguyên tắc chung:** mỗi file có **một người chịu trách nhiệm chính** (cột "Chính" ở [mục 5](#5-ma-trận-phụ-trách-mã-nguồn)); mọi Pull
Request do TV1 hoặc TV3 review; thay đổi hợp đồng API (`schemas.py` ↔ `web/src/api/types.ts`) cần cả người làm backend và frontend đồng ý.

### 4.2 Trần Trọng Hoàn — Tech Lead, tích hợp, đánh giá

**Phạm vi:** quyết định kiến trúc và cấu hình mặc định; ghép các khâu thành pipeline; thiết kế, chạy và tổng hợp mọi thí nghiệm;
bộ xác minh và hệ thống đối chứng CV; review kỹ thuật toàn bộ mã và báo cáo.

| Sprint | Nhiệm vụ |
|---|---|
| S1 | Đưa khung mã nguồn + CI lên repo; workshop chốt phương án và schema JSON của API |
| S2 | Bộ đánh giá E1; pipeline khung + `POST /detect/image` |
| S3 | Bộ xác minh LightGBM + đặc trưng vùng + thử nghiệm khả thi T0/T1; E8 (HOG / SIFT + SVM ↔ YOLO) và hệ thống đối chứng CV; tích hợp xác minh + đọc số vào pipeline |
| S4 | Tác vụ theo vết chạy bất đồng bộ trong `Recognizer`; T3 (biển nhỏ) và T4 (tăng cường ảnh) |
| S5 | Ablation E2 và tổng hợp kết quả; review kỹ thuật bản nháp báo cáo |
| S6 | `ClassicRecognizer` + `make_recognizer`: video / webcam chọn được học sâu hoặc CV truyền thống (CV chạy thời gian thực); review cuối, chuẩn bị phản biện |
| Xuyên suốt | Review Pull Request, hướng dẫn kỹ thuật, cập nhật SRS / ADR / tài liệu bàn giao |

**Mã nguồn phụ trách:**
- Lõi: [`src/utci_vision/pipeline.py`](src/utci_vision/pipeline.py), [`src/utci_vision/config.py`](src/utci_vision/config.py), [`src/utci_vision/structures.py`](src/utci_vision/structures.py), [`src/utci_vision/registry.py`](src/utci_vision/registry.py)
- Bộ xác minh: [`src/utci_vision/verifier.py`](src/utci_vision/verifier.py), [`configs/verifier.yaml`](configs/verifier.yaml), [`scripts/fit_verifier.py`](scripts/fit_verifier.py), [`scripts/verifier_feasibility.py`](scripts/verifier_feasibility.py)
- Hệ thống đối chứng CV: [`src/utci_vision/traditional.py`](src/utci_vision/traditional.py), [`configs/traditional.yaml`](configs/traditional.yaml), [`scripts/train_hog_svm.py`](scripts/train_hog_svm.py), [`scripts/compare_traditional_dl.py`](scripts/compare_traditional_dl.py)
- Đánh giá: [`src/utci_vision/evaluation/metrics.py`](src/utci_vision/evaluation/metrics.py), [`src/utci_vision/evaluation/experiments.py`](src/utci_vision/evaluation/experiments.py), [`scripts/evaluate.py`](scripts/evaluate.py) (E1, E2), [`scripts/analyze_run.py`](scripts/analyze_run.py), [`scripts/enhance_robustness.py`](scripts/enhance_robustness.py), [`experiments/registry.csv`](experiments/registry.csv)
- Cấu hình hệ thống: [`configs/pipeline.yaml`](configs/pipeline.yaml)
- Kiểm thử: [`tests/test_pipeline.py`](tests/test_pipeline.py), [`tests/test_evaluation.py`](tests/test_evaluation.py)
- Tài liệu: [`docs/02_SRS.md`](docs/02_SRS.md), [`docs/00_PHUONG_AN.md`](docs/00_PHUONG_AN.md), [`docs/04_BAO_CAO_DE_XUAT.md`](docs/04_BAO_CAO_DE_XUAT.md), [`docs/adr/`](docs/adr/README.md), [`docs/danh_gia/`](docs/danh_gia/), [`docs/handover/`](docs/handover/README.md), [`docs/research/`](docs/research/README.md), [`docs/quy_uoc.md`](docs/quy_uoc.md), [`planning/`](planning/README.md), [`utcitour.md`](utcitour.md)

### 4.3 Nông Hữu Thịnh — CV và Frontend

**Phạm vi:** các khâu xử lý ảnh truyền thống có đặc tả rõ (tăng cường, cắt vùng số, vẽ kết quả); giao diện web theo hợp đồng API đã chốt;
hình minh hoạ và video demo.

| Sprint | Nhiệm vụ |
|---|---|
| S1 | Cài môi trường + khung frontend; spike CV đo chất lượng ảnh, chọn ngưỡng tăng cường |
| S2 | `enhance.py` (đánh giá chất lượng + tăng cường thích nghi) theo đặc tả; trang Demo ảnh |
| S3 | Cắt vùng số cho OCR; trang Video |
| S4 | Trang Webcam |
| S5 | Trang Pipeline / Giải thích + đầu ra debug |
| S6 | Cấu hình demo dùng chung cho mọi trang (`SettingsPanel`, nhớ trong trình duyệt, nút Mặc định); tự lấy ảnh / video từ `inputs/`; chế độ thời gian thực cho trang Video, chọn DL / CV trên Video và Webcam; quay và dựng video demo 3–5 phút; hình minh hoạ cho báo cáo |

**Mã nguồn phụ trách:**
- CV: [`src/utci_vision/enhance.py`](src/utci_vision/enhance.py), [`src/utci_vision/visualize.py`](src/utci_vision/visualize.py), hàm `value_region` trong [`src/utci_vision/ocr.py`](src/utci_vision/ocr.py), [`scripts/spike_enhance.py`](scripts/spike_enhance.py)
- Giao diện: [`web/src/App.tsx`](web/src/App.tsx), [`web/src/main.tsx`](web/src/main.tsx), [`web/src/layout/`](web/src/layout/AppShell.tsx), [`web/src/components/`](web/src/components/ui.tsx), [`web/src/styles.css`](web/src/styles.css), [`web/src/theme.tsx`](web/src/theme.tsx)
- Cấu hình demo, thời gian thực: [`web/src/settings.tsx`](web/src/settings.tsx), [`SettingsPanel`](web/src/components/SettingsPanel.tsx), [`InputPicker`](web/src/components/InputPicker.tsx) (tab `inputs/`), [`useRealtime`](web/src/components/useRealtime.ts), [`SeenList`](web/src/components/SeenList.tsx)
- Trang: [`DlDemoPage`](web/src/pages/DlDemoPage.tsx), [`TraditionalPage`](web/src/pages/TraditionalPage.tsx), [`ComparePage`](web/src/pages/ComparePage.tsx), [`PipelinePage`](web/src/pages/PipelinePage.tsx), [`VideoPage`](web/src/pages/VideoPage.tsx), [`WebcamPage`](web/src/pages/WebcamPage.tsx), [`ResultsPage`](web/src/pages/ResultsPage.tsx), [`DashboardPage`](web/src/pages/DashboardPage.tsx), [`AboutPage`](web/src/pages/AboutPage.tsx)
- Số liệu tĩnh cho web: [`scripts/export_web_data.py`](scripts/export_web_data.py) → [`web/public/data/`](web/public/data/results.json); ảnh Thư viện biển: [`scripts/export_library_images.py`](scripts/export_library_images.py) → [`web/public/library/`](web/public/library/0.jpg)
- Kiểm thử: [`tests/test_enhance.py`](tests/test_enhance.py)
- Hình: [`report/figures/spike_enhance/`](report/figures/spike_enhance/before_after_01.png), [`BaoCao/Nhom07/figures/`](BaoCao/Nhom07/figures/source/make_qualitative.py) (ảnh định tính, ảnh giao diện)

### 4.4 Nguyễn Quang Minh — Học sâu, Backend, DevOps

**Phạm vi:** huấn luyện và suy luận YOLO11; OCR; theo vết; toàn bộ API và xử lý video / webcam; đóng gói, môi trường, CI, phát hành v1.0.

| Sprint | Nhiệm vụ |
|---|---|
| S1 | Lớp `Detector`; 3 notebook fine-tune; baseline YOLO11s; khung API + web + Docker (cổng custom) |
| S2 | Fine-tune YOLO11 trên `processed/v1` (E3 cấu hình) |
| S3 | Tích hợp VietOCR; theo vết Kalman + IoU + bỏ phiếu; job video + giới hạn upload |
| S4 | WebSocket `/stream` + back-pressure; OCR dòng chữ, biển phụ, chọn khung tốt nhất |
| S5 | Tối ưu FPS + export ONNX; Docker GPU + healthcheck; chốt trọng số (model freeze) |
| S6 | API `GET /settings` (cấu hình mặc định), `GET /inputs` + phục vụ tệp `inputs/`, tham số `input` / `method` cho ảnh, job video và `/stream`; sửa lỗi, code freeze, tag v1.0; README tái lập + kiểm tra máy sạch |

**Mã nguồn phụ trách:**
- Học sâu: [`src/utci_vision/detector.py`](src/utci_vision/detector.py), [`src/utci_vision/training.py`](src/utci_vision/training.py), [`configs/yolo.yaml`](configs/yolo.yaml), [`notebooks/train/`](notebooks/README.md) (`_template.py` + 3 notebook), [`scripts/build_notebooks.py`](scripts/build_notebooks.py), [`scripts/import_run.py`](scripts/import_run.py), [`scripts/infer.py`](scripts/infer.py)
- Theo vết, OCR: [`src/utci_vision/tracking.py`](src/utci_vision/tracking.py), [`src/utci_vision/ocr.py`](src/utci_vision/ocr.py) (`TextReader`, `text_lines`, `find_sub_sign`, `read_sign`), [`configs/ocr.yaml`](configs/ocr.yaml)
- API: [`src/utci_vision/api/`](src/utci_vision/api/main.py) (`main.py`, `routes.py`, `schemas.py`, `jobs.py`, `__main__.py`), [`configs/api.yaml`](configs/api.yaml) (gồm `inputs_dir`), [`web/src/api/`](web/src/api/client.ts) (gồm [`useInputs.ts`](web/src/api/useInputs.ts))
- Môi trường, DevOps: [`src/utci_vision/env.py`](src/utci_vision/env.py), [`scripts/env.py`](scripts/env.py), [`scripts/dev.py`](scripts/dev.py), [`Makefile`](Makefile), [`docker-compose.yml`](docker-compose.yml), [`docker/`](docker/api.Dockerfile), [`web/Dockerfile`](web/Dockerfile), [`web/nginx.conf.template`](web/nginx.conf.template), [`.github/workflows/ci.yml`](.github/workflows/ci.yml), [`pyproject.toml`](pyproject.toml), `requirements*.txt`, [`.env.example`](.env.example), [`jupyter_server_config.py`](jupyter_server_config.py)
- Kiểm thử: [`tests/test_api.py`](tests/test_api.py), [`tests/test_api_contract.py`](tests/test_api_contract.py), [`tests/test_config_env.py`](tests/test_config_env.py), [`tests/test_training.py`](tests/test_training.py)
- Tài liệu: [`docs/01_TECHSTACK.md`](docs/01_TECHSTACK.md), [`docs/models.md`](docs/models.md), [`docs/huong_dan_colab_kaggle.md`](docs/huong_dan_colab_kaggle.md), [`docs/HUONG_DAN_CHAY_WINDOWS.md`](docs/HUONG_DAN_CHAY_WINDOWS.md)

### 4.5 Vũ Ngọc Quý — Báo cáo và nội dung

**Phạm vi:** báo cáo cuối kỳ và báo cáo mốc mỗi sprint; slide; nội dung biển báo theo QCVN; quy tắc hậu xử lý OCR (regex, từ điển) — phần
mã có TV1 review.

| Sprint | Nhiệm vụ |
|---|---|
| S1 | Khung báo cáo + Chương 1 (cơ sở lý thuyết) |
| S2 | Ý nghĩa 27 lớp biển (QCVN) cho web |
| S3 | Regex hợp lệ hoá giá trị số + từ điển chữ biển phụ; Chương 2 phần dữ liệu |
| S4 | Hậu xử lý chữ (từ điển, ý nghĩa); Chương 2 phần phương pháp |
| S5 | Chương 3 kết quả (bản nháp, dùng số liệu do TV1 tổng hợp) |
| S1–S5 | Báo cáo mốc 1–2 trang cuối mỗi sprint |
| S6 | Hoàn thiện báo cáo cuối kỳ; slide thuyết trình |

**Mã nguồn phụ trách:**
- Báo cáo: [`BaoCao/Nhom07/`](BaoCao/Nhom07/main.tex) (`chapters/`, `frontmatter/`, `tables/`, `references.bib`, `metadata.tex`), [`report/README.md`](report/README.md)
- Nội dung: phần `meaning` / QCVN trong [`configs/classes.yaml`](configs/classes.yaml), [`configs/ocr_lexicon.txt`](configs/ocr_lexicon.txt)
- Hậu xử lý OCR: `parse_value`, `correct_text`, `parse_meaning`, `vote` trong [`src/utci_vision/ocr.py`](src/utci_vision/ocr.py); mục `value.valid_values`, `postprocess` của [`configs/ocr.yaml`](configs/ocr.yaml)

### 4.6 Trần Văn Dưỡng — Dữ liệu và Kiểm thử

**Phạm vi:** toàn bộ vòng đời dữ liệu (kiểm tra, EDA, ảnh gần trùng, chia, đóng gói, hồ sơ dữ liệu); tập ảnh suy giảm; chạy benchmark;
kiểm thử chấp nhận, unit test, hồi quy và checklist nộp bài.

| Sprint | Nhiệm vụ |
|---|---|
| S1 | Kiểm tra dữ liệu + EDA; xác nhận `classes.yaml` (QCVN, `has_value`, `has_text`); smoke test notebook trên Colab + Kaggle, đo FPS mốc S1 |
| S2 | Chia lại dữ liệu → `processed/v1` + DATA_CARD; đóng gói và upload |
| S3 | Trang Thư viện biển |
| S4 | Tập ảnh suy giảm (E4); benchmark qua API / WebSocket |
| S5 | Kiểm thử chấp nhận A1–A7; bổ sung unit test (≥ 30); đo E6 (nhấp nháy nhãn) khi có video |
| S6 | Kiểm thử hồi quy cuối + checklist nộp bài |
| Dropped | Gán nhãn giá trị số / chữ, thu 2 video đường phố — không thực hiện vì dữ liệu được giữ cố định |

**Mã nguồn phụ trách:**
- Dữ liệu: [`src/utci_vision/data/`](src/utci_vision/data/split.py) (`audit.py`, `dedup.py`, `split.py`, `labels.py`, `crops.py`, `package.py`), [`scripts/data.py`](scripts/data.py), [`scripts/eda.py`](scripts/eda.py), [`configs/data.yaml`](configs/data.yaml), [`configs/classes.yaml`](configs/classes.yaml) (danh mục lớp, ánh xạ 32 → 27), [`configs/samples.yaml`](configs/samples.yaml)
- Benchmark, ảnh suy giảm: lệnh `benchmark` và `--degrade` của [`scripts/evaluate.py`](scripts/evaluate.py); hàm `darken`, `gaussian_noise`, `motion_blur` trong [`src/utci_vision/evaluation/experiments.py`](src/utci_vision/evaluation/experiments.py)
- Giao diện: [`web/src/pages/LibraryPage.tsx`](web/src/pages/LibraryPage.tsx), [`web/src/pages/DataPage.tsx`](web/src/pages/DataPage.tsx)
- Kiểm thử: [`tests/test_data.py`](tests/test_data.py) và phần bổ sung trong [`tests/`](tests/)
- Tài liệu, hình: [`docs/data/DATA_CARD.md`](docs/data/DATA_CARD.md), [`docs/data/review/`](docs/data/review/summary.md), [`report/figures/eda/`](report/figures/eda/fig1_class_distribution.png)

### 4.7 Việc chung của cả nhóm

Planning, Review và Retro mỗi sprint; diễn tập thuyết trình 2 lần trước buổi bảo vệ; mọi thành viên đọc
[`utcitour.md`](utcitour.md) để trả lời được câu hỏi ngoài phần mình làm.

---

## 5. Ma trận phụ trách mã nguồn

Viết tắt: **H** Hoàn · **T** Thịnh · **M** Minh · **Q** Quý · **D** Dưỡng.

| Đường dẫn | Nội dung | Chính | Phối hợp |
|---|---|---|---|
| [`src/utci_vision/pipeline.py`](src/utci_vision/pipeline.py) | Ghép các khâu, `Recognizer`, `ClassicRecognizer` (CV cho video / webcam), `make_recognizer`, tác vụ nền theo vết | H | M |
| [`src/utci_vision/config.py`](src/utci_vision/config.py), [`structures.py`](src/utci_vision/structures.py), [`registry.py`](src/utci_vision/registry.py) | Cấu hình, kiểu dữ liệu chung, sổ đăng ký thí nghiệm | H | M |
| [`src/utci_vision/enhance.py`](src/utci_vision/enhance.py) | [CV] Đánh giá chất lượng + tăng cường thích nghi | T | H |
| [`src/utci_vision/detector.py`](src/utci_vision/detector.py) | [DL] YOLO11: suy luận, FP16, cắt ô | M | H |
| [`src/utci_vision/verifier.py`](src/utci_vision/verifier.py) | [CV+ML] Bộ xác minh LightGBM | H | — |
| [`src/utci_vision/tracking.py`](src/utci_vision/tracking.py) | [CV] Kalman + Hungarian + bỏ phiếu | M | H |
| [`src/utci_vision/ocr.py`](src/utci_vision/ocr.py) | [CV+DL] Cắt vùng, VietOCR, hậu xử lý | M | T (cắt vùng số), Q (regex, từ điển) |
| [`src/utci_vision/traditional.py`](src/utci_vision/traditional.py) | [CV] Hệ thống đối chứng HSV / hình dạng / HOG / SVM | H | T |
| [`src/utci_vision/visualize.py`](src/utci_vision/visualize.py) | Vẽ khung, nhãn tiếng Việt | T | M |
| [`src/utci_vision/training.py`](src/utci_vision/training.py), [`env.py`](src/utci_vision/env.py) | Tiện ích notebook, môi trường / cổng | M | — |
| [`src/utci_vision/api/`](src/utci_vision/api/routes.py) | FastAPI: route, schema, job video, WebSocket, cấu hình mặc định, thư mục `inputs/` | M | H |
| [`src/utci_vision/data/`](src/utci_vision/data/split.py) | Nhãn YOLO, kiểm tra, ảnh gần trùng, chia, đóng gói | D | H |
| [`src/utci_vision/evaluation/`](src/utci_vision/evaluation/metrics.py) | Metric, ablation, ảnh suy giảm, đo FPS | H | D |
| [`configs/`](configs/pipeline.yaml) | `pipeline`, `verifier`, `traditional` (H) · `yolo`, `ocr`, `api` (M) · `data`, `samples`, `classes` (D) · `ocr_lexicon`, ý nghĩa lớp (Q) | theo file | — |
| [`scripts/`](scripts/evaluate.py) | Thí nghiệm (H) · dữ liệu, EDA (D) · huấn luyện, suy luận, môi trường (M) · spike, xuất số liệu web (T) | theo file | — |
| [`notebooks/train/`](notebooks/README.md) | Notebook fine-tune Local / Colab / Kaggle | M | D (smoke test) |
| [`tests/`](tests/) | Unit test, test hợp đồng API | theo module | D (bổ sung, hồi quy) |
| [`web/src/pages/`](web/src/pages/DlDemoPage.tsx), [`components/`](web/src/components/ui.tsx), [`layout/`](web/src/layout/AppShell.tsx), [`settings.tsx`](web/src/settings.tsx) | Giao diện React, cấu hình demo dùng chung, thời gian thực | T | D (Library, Data) |
| [`web/src/api/`](web/src/api/client.ts) | Client + kiểu TypeScript (hợp đồng API) | M | T |
| [`docker/`](docker/api.Dockerfile), [`docker-compose.yml`](docker-compose.yml), [`Makefile`](Makefile), [`.github/`](.github/workflows/ci.yml) | Đóng gói, lệnh DevOps, CI | M | — |
| [`docs/`](docs/02_SRS.md) | SRS, ADR, đánh giá, bàn giao (H) · techstack, models, hướng dẫn chạy (M) · data card (D) | theo file | — |
| [`BaoCao/Nhom07/`](BaoCao/Nhom07/main.tex), [`report/`](report/README.md) | Báo cáo LaTeX, báo cáo mốc, hình | Q | T (hình), H (review) |
| [`planning/`](planning/README.md) | Kế hoạch sprint, xuất Trello | H | — |

---

## 6. Cấu trúc mã nguồn

Không đưa vào git (`.gitignore`, ràng buộc C-06): `dataset/`, `models/`, `runs_out/`, `outputs/`, `reports/`, video, `BaoCao/Nhom07/build/`,
tài liệu bài giảng `BaoCao/Nhom07/tailieu/`. Cách lấy lại: [`docs/models.md`](docs/models.md), [`docs/HUONG_DAN_CHAY_WINDOWS.md`](docs/HUONG_DAN_CHAY_WINDOWS.md).

```
UTCI-VISION/
├── README.md                     # tài liệu này
├── utcitour.md                   # tài liệu học + bảo vệ chung của nhóm
├── Makefile                      # env, venv, install, check-env, lint, test, ci, dev*, up, up-gpu, down, logs…
├── pyproject.toml                # package utci_vision, ruff, pytest
├── requirements.txt              # thư viện đã khoá phiên bản (không gồm torch)
├── requirements-dev.txt · requirements-nodeps.txt
├── docker-compose.yml            # profile cpu / gpu: api + web (Nginx)
├── .env.example                  # cổng custom: API 18100, web 18080, Vite 15173, Jupyter 18888
├── jupyter_server_config.py
├── LICENSE · NOTICE              # Apache-2.0
│
├── src/utci_vision/              # thư viện lõi của hệ thống
│   ├── pipeline.py               # Recognizer: ghép các khâu; tác vụ nền theo vết
│   ├── enhance.py                # [CV] đánh giá chất lượng + gamma / CLAHE / lọc song phương
│   ├── detector.py               # [DL] YOLO11: suy luận, FP16, cắt ô chồng lấn
│   ├── verifier.py               # [CV+ML] đặc trưng vùng + LightGBM (tắt mặc định)
│   ├── tracking.py               # [CV] Kalman + Hungarian theo IoU + bỏ phiếu nhãn
│   ├── ocr.py                    # [CV+DL] cắt vùng số / chữ / biển phụ → VietOCR → regex + từ điển
│   ├── traditional.py            # [CV] hệ thống đối chứng: HSV → hình dạng → HOG + màu → SVM
│   ├── visualize.py              # vẽ khung + nhãn tiếng Việt
│   ├── config.py                 # đọc configs/*.yaml, danh mục lớp, ánh xạ 32 → 27 lớp
│   ├── structures.py             # kiểu dữ liệu chung (BBox, Detection…)
│   ├── registry.py               # ghi experiments/registry.csv
│   ├── training.py               # tiện ích dùng chung cho 3 notebook fine-tune
│   ├── env.py                    # cổng từ .env, thông tin torch / CUDA / GPU
│   ├── api/
│   │   ├── main.py               # FastAPI app factory, nạp mô hình khi khởi động
│   │   ├── routes.py             # /api/v1: health, classes, detect/image, samples, traditional, compare, jobs, stream
│   │   ├── schemas.py            # hợp đồng JSON với frontend
│   │   ├── jobs.py               # xử lý video chạy nền
│   │   └── __main__.py           # python -m utci_vision.api [--reload]
│   ├── data/
│   │   ├── labels.py             # đọc / ghi nhãn YOLO
│   │   ├── audit.py              # kiểm tra toàn vẹn + thống kê
│   │   ├── dedup.py              # pHash, gom cụm ảnh gần trùng
│   │   ├── split.py              # chia train / val / test theo cụm, phân tầng
│   │   ├── crops.py              # cắt crop lớp có số / chữ
│   │   └── package.py            # zip + checksum để upload
│   └── evaluation/
│       ├── metrics.py            # IoU, ghép dự đoán, P / R / mAP, Wilson
│       └── experiments.py        # ablation, ảnh suy giảm (tối / nhiễu / mờ), đo FPS
│
├── configs/
│   ├── classes.yaml              # 27 lớp: tên, nhóm biển, mã QCVN, ý nghĩa, has_value / has_text
│   ├── data.yaml                 # đường dẫn dữ liệu, tỉ lệ chia, hạt giống
│   ├── yolo.yaml                 # tham số huấn luyện YOLO11
│   ├── pipeline.yaml             # bật / tắt từng khâu, ngưỡng, imgsz 1280
│   ├── verifier.yaml             # đặc trưng vùng, dải màu HSV, HOG, LightGBM
│   ├── traditional.yaml          # tham số tìm ứng viên của hệ thống đối chứng
│   ├── ocr.yaml · ocr_lexicon.txt # VietOCR, cắt vùng, regex, từ điển
│   ├── api.yaml                  # giới hạn upload ảnh / video, kích thước khung webcam
│   └── samples.yaml              # 16 ảnh mẫu cho web
│
├── scripts/
│   ├── data.py                   # audit / split / package / crops
│   ├── eda.py                    # EDA + hình phân tích dữ liệu
│   ├── evaluate.py               # detect (E1, --ablation E2, --degrade E4), small (T3), flicker (E6), benchmark
│   ├── analyze_run.py            # phân tích một lần fine-tune (CI, theo lớp, kích thước, tương đồng)
│   ├── verifier_feasibility.py   # T0, T1
│   ├── compare_traditional_dl.py # E8
│   ├── enhance_robustness.py     # T4
│   ├── fit_verifier.py           # huấn luyện bộ xác minh
│   ├── train_hog_svm.py          # huấn luyện SVM của hệ thống đối chứng
│   ├── spike_enhance.py          # spike S1: đo chất lượng ảnh, chọn ngưỡng
│   ├── build_notebooks.py        # sinh 3 notebook từ _template.py
│   ├── import_run.py             # nhập run fine-tune → models/ + registry
│   ├── infer.py                  # suy luận dòng lệnh: ảnh / thư mục / video
│   ├── export_web_data.py        # xuất web/public/data/*.json
│   ├── dev.py                    # chạy API + Vite cùng lúc
│   └── env.py                    # kiểm tra môi trường
│
├── notebooks/train/              # _template.py → train_local / train_colab / train_kaggle.ipynb
├── tests/                        # test_api, test_api_contract, test_config_env, test_data, test_enhance,
│                                 # test_evaluation, test_pipeline, test_training (pytest)
├── experiments/registry.csv      # sổ đăng ký mọi lần huấn luyện / đánh giá
│
├── web/                          # React 19 + Vite + TypeScript
│   ├── src/
│   │   ├── App.tsx · main.tsx    # định tuyến, khởi tạo
│   │   ├── layout/               # AppShell (sidebar, header, footer), nav
│   │   ├── pages/                # Dashboard, Data, Library, Pipeline, DlDemo, Traditional, Video, Webcam,
│   │   │                         # Compare, Results, About
│   │   ├── components/           # ui, charts, InputPicker, BeforeAfter, DegradeControl, DetectionList…
│   │   ├── api/                  # client.ts, types.ts (hợp đồng API), staticTypes.ts, useHealth, useClasses
│   │   ├── theme.tsx · styles.css
│   ├── public/data/              # eda.json, results.json (sinh bằng export_web_data.py)
│   ├── Dockerfile · nginx.conf.template
│   └── package.json · vite.config.ts · tsconfig.json
├── docker/                       # api.Dockerfile (CPU), api.gpu.Dockerfile
├── .github/workflows/ci.yml      # CI: lint, test, build web, kiểm tra compose
│
├── docs/
│   ├── 00_PHUONG_AN.md · 01_TECHSTACK.md · 02_SRS.md · 03_SPRINT_PLAN.md · 04_BAO_CAO_DE_XUAT.md
│   ├── HUONG_DAN_CHAY_WINDOWS.md · huong_dan_colab_kaggle.md · models.md · quy_uoc.md
│   ├── adr/                      # ADR-001…009: quyết định kiến trúc
│   ├── data/                     # DATA_CARD.md, review/ (kết quả kiểm tra dữ liệu)
│   ├── danh_gia/                 # S1 baseline, S3: hệ thống (E1/E2/E4/T3), E8/T4, T0/T1 + CSV
│   ├── handover/                 # tài liệu bàn giao theo đợt
│   └── research/                 # tài liệu tham khảo, nhật ký xác thực
├── planning/                     # sprint_plan.json, build_docs.py, trello_import.py
├── report/                       # báo cáo mốc sprint + hình EDA, spike tăng cường
├── BaoCao/Nhom07/                # báo cáo cuối kỳ LaTeX
│   ├── main.tex · metadata.tex · preamble.tex · ictureport.cls · references.bib
│   ├── frontmatter/ · chapters/ · tables/
│   └── figures/                  # hình; figures/source/ = script sinh biểu đồ, ảnh, sơ đồ draw.io
└── assets/                       # ảnh minh hoạ README
```

---

## 7. Cài đặt và chạy

```bash
git clone git@gitlab.com:hoanbucon/utci-vision.git && cd utci-vision
make env            # tạo .env — mọi cổng là cổng custom (API 18100, web 18080, Vite 15173, Jupyter 18888)
make venv           # rồi TỰ cài PyTorch theo GPU: https://pytorch.org/get-started/locally/  (torch >= 2.4)
make install        # thư viện dùng chung (đã khoá phiên bản, không chứa torch) + VietOCR + package
make check-env
make ci             # lint + test + notebook khớp template + build web + compose hợp lệ
make help           # toàn bộ lệnh DevOps
```

Chạy local (PowerShell hoặc Git Bash; cổng lấy từ `.env`):

```bash
make dev            # API + web trong cùng terminal; Ctrl+C dừng cả hai
make dev-api        # chỉ API (http://localhost:18100)
make dev-web        # chỉ giao diện (http://localhost:15173)
make dev-status     # kiểm tra cổng
```

Dữ liệu demo đặt sẵn: chép ảnh (JPG/PNG) và video (MP4…) vào thư mục `inputs/` (không commit). Các trang demo tự liệt kê
và chọn sẵn tệp đầu tiên, không cần tải lên; trang Video có hai chế độ: **Thời gian thực** (phát trên trình duyệt, nhận diện
song song, bỏ qua frame khi máy chậm) và **Xuất video kết quả** (job nền, xử lý mọi frame). Cấu hình pipeline (kích thước
suy luận, tăng cường, bộ xác minh, cắt ô, OCR, giả lập điều kiện xấu) dùng chung cho mọi trang, mặc định lấy từ
`configs/pipeline.yaml` và được nhớ trong trình duyệt (nút "Mặc định" để quay về cấu hình máy chủ).

Demo bằng Docker (trọng số đặt ở `models/current/`, mount vào container):

```bash
make up             # CPU  — http://localhost:18080
make up-gpu         # GPU  (cần NVIDIA driver + Docker Desktop WSL2)
```

Dữ liệu, huấn luyện và đánh giá:

```bash
python scripts/data.py audit --dedup            # kiểm tra + thống kê + gom ảnh gần trùng
python scripts/data.py split                    # chia lại -> dataset/processed/v1
python scripts/data.py package                  # zip + checksum để upload Drive / Kaggle
python scripts/import_run.py <thư-mục-run> --promote   # nhập run fine-tune từ notebook
python scripts/train_hog_svm.py                 # SVM của hệ thống đối chứng (~5 phút CPU)
python scripts/fit_verifier.py                  # bộ xác minh
python scripts/evaluate.py detect --split test  # E1; xem thêm: python scripts/evaluate.py --help
```

Fine-tune YOLO11 chỉ bằng notebook: [Local](notebooks/train/train_local.ipynb) · [Colab](notebooks/train/train_colab.ipynb) ·
[Kaggle](notebooks/train/train_kaggle.ipynb) — sinh từ [`notebooks/train/_template.py`](notebooks/train/_template.py) bằng
`python scripts/build_notebooks.py`. Hướng dẫn đầy đủ trên Windows: [`docs/HUONG_DAN_CHAY_WINDOWS.md`](docs/HUONG_DAN_CHAY_WINDOWS.md).

---

## 8. Tài liệu

| Tài liệu | Nội dung |
|---|---|
| [`utcitour.md`](utcitour.md) | Tổng hợp dự án để học và bảo vệ: bản đồ mã nguồn, câu trả lời mẫu |
| [`docs/00_PHUONG_AN.md`](docs/00_PHUONG_AN.md) · [`docs/01_TECHSTACK.md`](docs/01_TECHSTACK.md) | Phương án kỹ thuật · công nghệ, phiên bản, cổng |
| [`docs/02_SRS.md`](docs/02_SRS.md) · [`docs/03_SPRINT_PLAN.md`](docs/03_SPRINT_PLAN.md) | Đặc tả yêu cầu · kế hoạch 6 sprint (sinh từ `planning/sprint_plan.json`) |
| [`docs/04_BAO_CAO_DE_XUAT.md`](docs/04_BAO_CAO_DE_XUAT.md) · [`docs/research/`](docs/research/README.md) | Đề xuất kỹ thuật · nghiên cứu liên quan đã xác thực |
| [`docs/adr/`](docs/adr/README.md) · [`docs/data/DATA_CARD.md`](docs/data/DATA_CARD.md) · [`docs/models.md`](docs/models.md) | Quyết định kiến trúc · hồ sơ dữ liệu · trọng số |
| [`docs/danh_gia/`](docs/danh_gia/) | Kết quả đánh giá: [S1 baseline](docs/danh_gia/S1_baseline_yolo11s_960.md), [hệ thống](docs/danh_gia/S3_danh_gia_he_thong.md), [E8/T4](docs/danh_gia/S3_E8_T4_phuong_phap_truyen_thong.md), [T0/T1](docs/danh_gia/S3_T0_T1_kha_thi_bo_xac_minh.md) |
| [`docs/handover/`](docs/handover/README.md) | Tài liệu bàn giao theo đợt |
| [`docs/HUONG_DAN_CHAY_WINDOWS.md`](docs/HUONG_DAN_CHAY_WINDOWS.md) · [`docs/huong_dan_colab_kaggle.md`](docs/huong_dan_colab_kaggle.md) | Chạy trên Windows · huấn luyện trên Colab / Kaggle |
| [`BaoCao/Nhom07/`](BaoCao/Nhom07/main.tex) | Báo cáo cuối kỳ (XeLaTeX + Biber) |

---

## 9. Quy ước làm việc

- Nhánh `feature/*`, `fix/*`, `docs/*` tách từ `develop`; Pull / Merge Request vào `develop`; `main` chỉ nhận bản phát hành.
- Commit theo Conventional Commits; mỗi PR chạy `make ci` trước khi tạo.
- Không commit dữ liệu, trọng số, video (C-06). Mọi lần huấn luyện / đánh giá ghi vào `experiments/registry.csv`.
- Chi tiết: [`docs/quy_uoc.md`](docs/quy_uoc.md).

---

## 10. Nguồn và giấy phép

- Mã nguồn dự án: Apache-2.0 — Copyright 2026 **LiemDaiHiep** ([`LICENSE`](LICENSE), [`NOTICE`](NOTICE)). Ultralytics là AGPL-3.0 — nếu phát hành sản phẩm / dịch vụ dùng YOLO11 phải tuân thủ AGPL; với đồ án học thuật chỉ cần ghi nguồn.
- Dữ liệu: *merge_Real-time Viet Nam Traffic Dtctn 2* — Roboflow Universe, **CC BY 4.0** ([link](https://universe.roboflow.com/nguyns-workspace-17a6o/merge_real-time-viet-nam-traffic-dtctn-2-a7emf)).
- [Ultralytics YOLO11](https://github.com/ultralytics/ultralytics) — AGPL-3.0 · [VietOCR](https://github.com/pbcquoc/vietocr).
- Tham khảo: [Secret350/Real-time-Traffic-Objects-Detection](https://github.com/Secret350/Real-time-Traffic-Objects-Detection).
