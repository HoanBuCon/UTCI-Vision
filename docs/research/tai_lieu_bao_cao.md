# Tài liệu tham khảo dùng trong báo cáo cuối kỳ — đã xác thực

> Lần 1: 12–13/11/2026. Lần 2 (03–04/12/2026): rút danh mục từ 68 xuống 38 mục theo yêu cầu (bỏ trang tài liệu web, slide
> học phần, tài liệu nội bộ, mục không truy cập công khai), thêm 8 bài gốc cho các khối của YOLO11s, rồi kiểm định chéo bằng 3
> sub-agent độc lập. Mỗi mục được đối chiếu tác giả, tên, nơi đăng, năm, trang, DOI (Crossref API, doi.org, CVF Open Access,
> NeurIPS proceedings, arXiv, trang tạp chí) và đối chiếu từng câu trích dẫn trong báo cáo với tóm tắt / nội dung bài.
> Khoá BibTeX trong `BaoCao/Nhom07/references.bib`; mọi mục đều có DOI hoặc URL bấm được trong PDF.

## Trạng thái

| Ký hiệu | Nghĩa |
|---|---|
| ✅ | Khớp đủ: tác giả, nơi đăng, năm, trang, DOI / URL chính thức |
| ☑️ | Khớp nơi đăng và năm; không có DOI — ghi URL chính thức |
| ⚠️ | Tiền ấn phẩm arXiv, chưa bình duyệt — chỉ dùng làm bối cảnh / mốc tham chiếu |

## Danh mục (39)

| Khoá | Tài liệu | Nơi đăng | DOI / URL | TT |
|---|---|---|---|---|
| `stallkamp2012gtsrb` | Stallkamp et al. — Man vs. computer (GTSRB) | Neural Networks 32: 323–332, 2012 | 10.1016/j.neunet.2012.02.016 | ✅ |
| `houben2013gtsdb` | Houben et al. — GTSDB | IJCNN 2013 | 10.1109/IJCNN.2013.6706807 | ✅ |
| `zhu2016tt100k` | Zhu et al. — Traffic-sign detection and classification in the wild | CVPR 2016: 2110–2118 | 10.1109/CVPR.2016.232 + CVF | ✅ |
| `ertler2020mapillary` | Ertler et al. — Mapillary Traffic Sign Dataset | ECCV 2020, LNCS: 68–84 | 10.1007/978-3-030-58592-1_5 | ✅ |
| `lin2014coco` | Lin et al. — Microsoft COCO | ECCV 2014, LNCS 8693: 740–755 | 10.1007/978-3-319-10602-1_48 | ✅ |
| `tung2024vietnam` | Pham X. T., Nguyen L. T., Pham V. B. N., Vu M. H. — TSR module in Vietnam | ETASR 14(1): 12740–12744, 2024 | 10.48084/etasr.6658 | ✅ |
| `cu2024vietnamese` | Cu T. T. A., Vuong X. C., Nguyen C. T., Vu T. T., Nguyen T. A. — Vietnamese danger & warning signs | JESTEC 19(1): 133–145, 2024 | jestec.taylors.edu.my (PDF) | ☑️ |
| `roboflow_dataset` | merge_Real-time Viet Nam Traffic Dtctn 2 (v1), CC BY 4.0 | Roboflow Universe | xác nhận qua README của bản export | ☑️ |
| `kaggle_vnts` | Mai Tam, Thanh Hiep Vo — Vietnam Traffic Signs (Kaggle), CC BY-SA 4.0 | Kaggle | kaggle.com/datasets/maitam/vietnamese-traffic-signs (Kaggle API) | ☑️ |
| `secret350_repo` | Secret350 — Real-time Vietnamese Traffic Sign Detection (kho mã của tác giả bộ dữ liệu) | GitHub | github.com/Secret350/Real-time-Traffic-Signs-Detection | ☑️ |
| `zalo2020tsd` | Zalo AI Challenge 2020 — Traffic Sign Detection | Dataset Ninja | datasetninja.com/zalo-traffic-sign | ☑️ |
| `escalera1997road` | de la Escalera et al. — Road traffic sign detection and classification | IEEE TIE 44(6): 848–859, 1997 | 10.1109/41.649946 | ✅ |
| `maldonado2007svm` | Maldonado-Bascón et al. — Road-sign detection and recognition based on SVMs | IEEE T-ITS 8(2): 264–278, 2007 | 10.1109/TITS.2007.895311 | ✅ |
| `dalal2005hog` | Dalal, Triggs — HOG | CVPR 2005: 886–893 | 10.1109/CVPR.2005.177 | ✅ |
| `cortes1995svm` | Cortes, Vapnik — Support-vector networks | Machine Learning 20(3): 273–297 | 10.1007/BF00994018 | ✅ |
| `lowe2004sift` | Lowe — SIFT | IJCV 60(2): 91–110, 2004 | 10.1023/B:VISI.0000029664.99615.94 | ✅ |
| `hu1962moments` | Hu — Moment invariants | IRE Trans. IT 8(2): 179–187, 1962 | 10.1109/TIT.1962.1057692 | ✅ |
| `zuiderveld1994clahe` | Zuiderveld — CLAHE | Graphics Gems IV: 474–485, 1994 | 10.1016/B978-0-12-336156-1.50061-6 | ✅ |
| `tomasi1998bilateral` | Tomasi, Manduchi — Bilateral filtering | ICCV 1998: 839–846 | 10.1109/ICCV.1998.710815 | ✅ |
| `ke2017lightgbm` | Ke et al. — LightGBM | NIPS 2017: 3146–3154 | proceedings.neurips.cc | ☑️ |
| `vieira2025hogsvm` | Vieira — Preprocessing for TSR with HOG-SVM | arXiv 2504.09424 | arxiv.org/abs/2504.09424 | ⚠️ |
| `redmon2016yolo` | Redmon et al. — YOLO | CVPR 2016: 779–788 | 10.1109/CVPR.2016.91 | ✅ |
| `ren2015faster` | Ren et al. — Faster R-CNN | IEEE TPAMI 39(6): 1137–1149, 2017 | 10.1109/TPAMI.2016.2577031 | ✅ |
| `khanam2024yolo11` | Khanam, Hussain — YOLOv11 overview | arXiv 2410.17725 | arxiv.org/abs/2410.17725 | ⚠️ |
| `ultralytics_yolo11` | Jocher, Qiu — Ultralytics YOLO11 v11.0.0 | Phần mềm, 2024 (trích dẫn theo docs.ultralytics.com) | github.com/ultralytics/ultralytics | ☑️ |
| `wang2020cspnet` | Wang et al. — CSPNet | CVPRW 2020: 1571–1580 | 10.1109/CVPRW50498.2020.00203 | ✅ |
| `he2015spp` | He et al. — Spatial pyramid pooling | IEEE TPAMI 37(9): 1904–1916, 2015 | 10.1109/TPAMI.2015.2389824 | ✅ |
| `lin2017fpn` | Lin et al. — Feature pyramid networks | CVPR 2017: 936–944 | 10.1109/CVPR.2017.106 | ✅ |
| `liu2018panet` | Liu et al. — Path aggregation network | CVPR 2018: 8759–8768 | 10.1109/CVPR.2018.00913 | ✅ |
| `wang2024yolov10` | Wang et al. — YOLOv10 (khối PSA) | NeurIPS 2024 (37) | 10.52202/079017-3429 + proceedings.neurips.cc | ✅ |
| `li2020gfl` | Li et al. — Generalized Focal Loss (DFL) | NeurIPS 2020 (33): 21002–21012 | proceedings.neurips.cc | ☑️ |
| `zheng2020ciou` | Zheng et al. — Distance-IoU loss (CIoU) | AAAI 2020, 34(7): 12993–13000 | 10.1609/aaai.v34i07.6999 | ✅ |
| `feng2021tood` | Feng et al. — TOOD (TAL) | ICCV 2021: 3490–3499 | 10.1109/ICCV48922.2021.00349 | ✅ |
| `akyon2022sahi` | Akyon et al. — SAHI | ICIP 2022: 966–970 | 10.1109/ICIP46576.2022.9897990 | ✅ |
| `bewley2016sort` | Bewley et al. — SORT | ICIP 2016: 3464–3468 | 10.1109/ICIP.2016.7533003 | ✅ |
| `kalman1960filter` | Kalman — Linear filtering and prediction | J. Basic Eng. 82(1): 35–45, 1960 | 10.1115/1.3662552 | ✅ |
| `kuhn1955hungarian` | Kuhn — Hungarian method | NRLQ 2(1–2): 83–97, 1955 | 10.1002/nav.3800020109 | ✅ |
| `vietocr_repo` | VietOCR (VGG + Transformer) | GitHub pbcquoc/vietocr | github.com/pbcquoc/vietocr | ☑️ |
| `goodfellow2016deep` | Goodfellow, Bengio, Courville — Deep Learning | MIT Press, 2016 | deeplearningbook.org | ☑️ |

## Kết quả kiểm định chéo (04/12/2026) và chỉnh sửa đã áp dụng

- Không phát hiện trích dẫn bịa hoặc DOI sai đối tượng; mọi DOI được Crossref xác nhận.
- Sửa metadata: trang TOOD 3490–3499 (Crossref); thêm tác giả thứ 4 và DOI cho Pham et al. (ETASR); ghi đủ 5 tác giả Cu et al.;
  thêm trang Mapillary 68–84; thêm URL/DOI cho Vieira, Khanam, TT100K, YOLOv10, LightGBM, QCVN.
- Sửa câu nói quá nguồn:
  - Bỏ câu “HOG + bộ phân loại tuyến tính là phương pháp cơ sở trên GTSDB” (không đối chiếu được trong bài).
  - Bỏ câu “lời giải của nhiều đội Zalo AI 2020 dùng cắt ô” (trang dẫn không nêu); thay bằng mô tả ảnh 1622×626, biển rất nhỏ.
  - Nguồn gốc bộ dữ liệu (đính chính 04/12/2026): bản Roboflow do tác giả gộp từ Kaggle Vietnam Traffic Signs (~3 000 ảnh,
    52 lớp) và Zalo AI 2020 (~5 000 ảnh tự gán nhãn) → 32 lớp; số liệu theo README của kho mã `secret350_repo`. Kho mã ghi
    ~16 000 ảnh sau tăng cường; bản xuất Roboflow nhóm dùng có 5 453 ảnh (đếm trực tiếp). Ảnh 1622×626 được xem là nguồn Zalo
    vì cùng định dạng cuộc thi.
  - Tomasi & Manduchi chỉ được trích cho ý “làm trơn mà giữ biên”, không cho ý chung về lọc Gaussian.
  - SPPF: ghi là biến thể của Ultralytics dựa trên ý tưởng SPP (bài SPP không có SPPF).
  - DFL: 16 mức là cài đặt của thư viện, không phải khuyến nghị của bài GFL.
  - “Không dùng hộp neo” được bỏ khỏi ô bảng có trích dẫn (các nguồn được dẫn không nêu).
  - LightGBM: nêu đúng thuật toán histogram + GOSS + EFB.
  - Kalman: ghi rõ trạng thái 8 chiều là biến thể của nhóm (SORT gốc 7 chiều).
- Không truy cập tự động được (Cloudflare): thuvienphapluat.vn, universe.roboflow.com — trang mở bình thường bằng trình duyệt;
  thông tin bộ dữ liệu được xác nhận qua `README.dataset.txt` của bản export (tên, v1, URL, CC BY 4.0).

## Liên kết truy cập mở (04/12/2026, lần 3)

Từ máy của nhóm, ieeexplore.ieee.org trả HTTP 420 (bị chặn); asmedigitalcollection (Kalman), Wiley (Kuhn), ojs.aaai.org
và proceedings.com cũng chặn hoặc bắt kiểm tra bot. Với các mục này, PDF chỉ in liên kết tới bản công khai đã kiểm tra
(mở được, đúng tên bài và tác giả ở trang đầu); thông tin nơi đăng, năm, trang giữ nguyên theo bản chính thức ở bảng trên.

| Khoá | Liên kết trong PDF |
|---|---|
| `redmon2016yolo`, `wang2020cspnet`, `lin2017fpn`, `liu2018panet`, `feng2021tood`, `ren2015faster`, `bewley2016sort`, `akyon2022sahi`, `he2015spp`, `zheng2020ciou`, `lin2014coco`, `ertler2020mapillary`, `li2020gfl`, `wang2024yolov10` | arXiv (bản tiền ấn phẩm của chính bài) |
| `ke2017lightgbm` | proceedings.neurips.cc (không có trên arXiv) |
| `zhu2016tt100k` | cg.cs.tsinghua.edu.cn/traffic-sign (trang tác giả) |
| `lowe2004sift` | cs.ubc.ca/~lowe (trang tác giả) |
| `escalera1997road` | hdl.handle.net/10016/7110 (kho của ĐH Carlos III Madrid, trường của tác giả) |
| `cortes1995svm` | homepages.math.uic.edu (bản PDF lưu ở trường đại học) |
| `zuiderveld1994clahe` | cse.unr.edu (bản scan dùng cho học phần) |
| `dalal2005hog` | lear.inrialpes.fr (trang tác giả) |
| `houben2013gtsdb` | ini.rub.de (viện của tác giả) |
| `maldonado2007svm` | gram.web.uah.es (nhóm tác giả) |
| `tomasi1998bilateral` | users.soe.ucsc.edu/~manduchi (trang tác giả) |
| `kalman1960filter` | cs.yale.edu (bản PDF lưu ở trường đại học) |
| `kuhn1955hungarian` | math.utoronto.ca (bản scan lưu ở trường đại học) |
| `hu1962moments` | cs.utexas.edu (bản scan dùng cho học phần) |
| `stallkamp2012gtsrb` | ini.rub.de (viện của tác giả) |

Bỏ `qcvn41_2019` (văn bản quy chuẩn, không phải nguồn khoa học) theo yêu cầu của nhóm; tên QCVN vẫn được nhắc trong
bài như chuẩn đặt tên lớp nhưng không trích dẫn. Danh mục còn 37 mục.

Rà soát lại 27/12/2026 (lần 4), ưu tiên arXiv theo yêu cầu của nhóm: openaccess.thecvf.com trả 403 (cả trong trình duyệt),
users.cs.duke.edu không kết nối được, link.springer.com trả 503, IEEE và Elsevier chặn. Đã thay liên kết của 15 mục ở bảng trên.
Còn lại: `roboflow_dataset` chỉ có trang gốc, Cloudflare có thể yêu cầu xác minh khi mở; `cu2024vietnamese` là liên kết tải PDF
trực tiếp từ tạp chí.

Rà soát 30/12/2026 (lần 5): mọi liên kết mở đúng bài; `roboflow_dataset` vẫn cần xác minh trình duyệt. QCVN 41:2019 và
41:2024 được dẫn nguồn bằng chú thích chân trang ở Mục 2.1.1, không đưa lại vào danh mục tài liệu.

## Phát hiện khi xác thực

- QCVN 41:2019/BGTVT đã được thay thế bởi QCVN 41:2024/BGTVT (TT 51/2024/TT-BGTVT, hiệu lực 01/01/2025) → ghi ở Hạn chế.
- Số liệu của các bài được trích (SAHI +5,1–6,8 / 12,7–14,5 AP; SORT ≈ 260 Hz; GTSDB 900 ảnh; TT100K 100 nghìn ảnh / 30
  nghìn biển; HOG-SVM 89,65% → 91,25%) được đối chiếu với tóm tắt / PDF của chính bài đó.
