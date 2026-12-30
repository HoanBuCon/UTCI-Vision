# TỔNG HỢP DỰ ÁN UTCI-VISION — Học, trình bày và bảo vệ

- **Đề tài:** Hệ thống nhận diện biển báo giao thông (UTCI-Vision)
- **Học phần:** Thị giác máy tính, ICTU · **Nhóm 7**
- **Giảng viên hướng dẫn:** TS. Nguyễn Thị Thanh Nhàn
- **Ngày tổng hợp:** 20/11/2026 · **Cập nhật:** 04/12/2026
- **Dùng cho:** (1) các bài kiểm tra thường xuyên còn lại, (2) buổi bảo vệ cuối kỳ (Sprint 6, đợt 27/11–04/12/2026).

> **Báo cáo là nguồn chuẩn; tài liệu này giúp đọc nhanh.**
> - Báo cáo: PDF 98 trang `BaoCao/Nhom07/BaoCao_Nhom07.pdf` (nhánh `develop`). Mở PDF song song với Phần 1: tiêu đề "BC x.y (tr. n)" là đúng số mục và số trang trong PDF.
> - Mã nguồn: `develop` = `42727ff` (repo trên GitLab `gitlab.com/hoanbucon/utci-vision`, dùng Merge Request).
> - Khi tài liệu này và báo cáo khác nhau, theo báo cáo; các chỗ báo cáo tự lệch hoặc lệch mã nguồn ghi ở §12.
> - Các thay đổi trước đó (bản in 20/11, số hình/bảng cũ, các đợt cập nhật 04/12) ghi ở [Phụ lục: Nhật ký cập nhật](#phụ-lục-nhật-ký-cập-nhật).

> **Tiêu chí của tài liệu này:**
> - Đọc xong, **cả 5 thành viên biết và hiểu như nhau**: nói cùng một con số, cùng một cách giải thích, cùng một giới hạn.
> - Mỗi người hiểu rõ **phần mình làm**: làm gì, chi tiết đến tệp/hàm, và nói được **ý đồ, ý tưởng, cách tư duy** (Phần 2).

**Về tài liệu:**
- Đây là tài liệu học nội bộ, **không phải** một chương báo cáo và **không thay** `BaoCao/Nhom07/guide.md`.
  - `guide.md` vẫn là tài liệu đi sâu cho bài kiểm tra 2 (từng công thức, từng tiêu chí).
  - File này là bản **tổng hợp toàn dự án + bảo vệ cuối kỳ**.
- File này **được giữ trong git có chủ đích** (từ commit `2aae7e6`, PR #22 trên GitHub cũ) để cả nhóm cùng cập nhật một bản; ai có quyền xem repo đều đọc được.
  - `.gitignore` chỉ còn chặn tên cũ `/TONG_HOP_DU_AN.md`.
- Mọi con số dưới đây lấy từ báo cáo LaTeX `BaoCao/Nhom07` và các hồ sơ `docs/danh_gia/*`; không có số nào được chạy mới.
- Ghi chú **(suy luận — X tự xác nhận)** trong Phần 2: lý do được suy ra từ mã và kết quả, nguồn không nói thẳng; người phụ trách phần đó tự kiểm và sửa lại nếu khác ý định thật.

## Cách dùng tài liệu và lộ trình học

**Bố cục:**
- **§2 Dự án trong một trang:** đọc đầu tiên.
- **Phần 1 — Báo cáo tóm tắt:** đi đúng thứ tự PDF (Mở đầu → Chương 1 → Chương 2 → Chương 3 → Kết luận → Phụ lục A). Mỗi mục: báo cáo nói gì, hình/bảng, ghi chú để bảo vệ.
- **Phần 2 — Hồ sơ từng thành viên:** phần việc, ý đồ và cách tư duy, bằng chứng, giới hạn, câu hỏi hay gặp, câu trả lời 1 phút.
- **Phần 3 — Chuẩn bị bảo vệ:** nhóm và lịch sử (§3), phần mềm và mã nguồn (§9), báo cáo LaTeX (§10), điểm phải thống nhất (§12), trình bày (§13–§14), bộ câu hỏi (§15), lịch luyện tập (§16), tra nguồn (§17), viết tắt (§21).

**Nguyên tắc học:** với mỗi khâu của hệ thống, ai cũng phải nói được **6 câu**:
*Giải quyết vấn đề gì? → Nhận gì? → Làm gì? → Trả gì? → Bằng chứng nào cho thấy nó có ích? → Giới hạn là gì?*
Đó cũng là thứ tự trả lời khi giảng viên hỏi sâu.

**Lộ trình cho người chưa làm phần kỹ thuật (khoảng 4 buổi, mỗi buổi 1,5–2 giờ):**

| Buổi | Đọc mục | Kết quả cần đạt |
|---|---|---|
| 1 | §2, BC Mở đầu, BC 2.1, BC 2.2, BC Chương 1 | Nói được đề tài trong 30 giây; giải thích 32 → 27 lớp và vì sao chia theo cụm; nắm lý thuyết nền |
| 2 | BC 2.3–2.7, BC 1.6 | Tự vẽ lại pipeline chính và pipeline đối chứng; tự tính P/R/F1 từ ví dụ; biết công trình nào làm nền cho khâu nào |
| 3 | BC Chương 3, BC Kết luận, §12, "Hình và bảng" từng chương | Thuộc bảng "con số phải nhớ"; nói được điều kiện đo của mỗi số; giải thích được từng hình/bảng theo số thứ tự |
| 4 | Hồ sơ của mình, §13–§16 | Nói được ý đồ phần mình; tập slide phần mình, trả lời ngẫu nhiên 10 câu ở §15 (gồm cả nhóm D lý thuyết) |

**Người đã làm kỹ thuật** vẫn đọc §2, BC 2.7, BC Chương 3, §12, §15:
- người làm OCR phải biết vì sao chưa có CER;
- người làm web phải biết confidence không phải độ chính xác;
- người huấn luyện phải nói được CV truyền thống đóng góp gì.

Các công thức cần biết (Gamma, CLAHE, HOG 324 chiều, IoU, mAP, CI, tích chập, PCA, pHash…) đều có trong BC 2.3–2.7 và BC Chương 1.
`BaoCao/Nhom07/guide.md` chỉ là tài liệu tham khảo thêm, không bắt buộc đọc.

## Mục lục

  - [2. Dự án trong một trang](#2-dự-án-trong-một-trang)
- [PHẦN 1 — BÁO CÁO TÓM TẮT](#phần-1--báo-cáo-tóm-tắt)
  - [BC Mở đầu](#bc-mở-đầu)
  - [BC Chương 1. Cơ sở lý thuyết (tr. 1)](#bc-chương-1-cơ-sở-lý-thuyết-tr-1)
  - [BC Chương 2. Phương pháp và mô hình (tr. 25)](#bc-chương-2-phương-pháp-và-mô-hình-tr-25)
  - [BC Chương 3. Kết quả thực hiện (tr. 47)](#bc-chương-3-kết-quả-thực-hiện-tr-47)
  - [BC Kết luận (tr. 68)](#bc-kết-luận-tr-68)
  - [BC Phụ lục A. Mã nguồn và tái lập (tr. 77)](#bc-phụ-lục-a-mã-nguồn-và-tái-lập-tr-77)
- [PHẦN 2 — HỒ SƠ TỪNG THÀNH VIÊN](#phần-2--hồ-sơ-từng-thành-viên)
  - [Hồ sơ: Trần Trọng Hoàn (TV1)](#hồ-sơ-trần-trọng-hoàn-tv1)
  - [Hồ sơ: Thịnh (TV2)](#hồ-sơ-thịnh-tv2)
  - [Hồ sơ: Nguyễn Quang Minh (TV3)](#hồ-sơ-nguyễn-quang-minh-tv3)
  - [Hồ sơ: Quý (TV4)](#hồ-sơ-quý-tv4)
  - [Hồ sơ: Dưỡng (TV5)](#hồ-sơ-dưỡng-tv5)
- [PHẦN 3 — CHUẨN BỊ BẢO VỆ](#phần-3--chuẩn-bị-bảo-vệ)
  - [3. Nhóm, vai trò và lịch sử dự án](#3-nhóm-vai-trò-và-lịch-sử-dự-án)
  - [9. Phần mềm: mã nguồn, API, web, Docker](#9-phần-mềm-mã-nguồn-api-web-docker)
  - [10. Báo cáo LaTeX: cấu trúc và cách biên dịch](#10-báo-cáo-latex-cấu-trúc-và-cách-biên-dịch)
  - [12. Những điểm phải thống nhất trước khi nói](#12-những-điểm-phải-thống-nhất-trước-khi-nói)
  - [13. Trình bày: bài kiểm tra thường xuyên](#13-trình-bày-bài-kiểm-tra-thường-xuyên)
  - [14. Trình bày: bảo vệ cuối kỳ — slide, phân vai, kịch bản, demo](#14-trình-bày-bảo-vệ-cuối-kỳ--slide-phân-vai-kịch-bản-demo)
  - [15. Bảo vệ: nguyên tắc trả lời và bộ câu hỏi](#15-bảo-vệ-nguyên-tắc-trả-lời-và-bộ-câu-hỏi)
  - [16. Lịch luyện tập và phiếu tự kiểm tra](#16-lịch-luyện-tập-và-phiếu-tự-kiểm-tra)
  - [17. Bảng tra nguồn nhanh](#17-bảng-tra-nguồn-nhanh)
  - [21. Bảng viết tắt](#21-bảng-viết-tắt)
- [PHỤ LỤC](#phụ-lục)
  - [Phụ lục: Meta-prompt đã dùng](#phụ-lục-meta-prompt-đã-dùng)
  - [Phụ lục: Nhật ký cập nhật](#phụ-lục-nhật-ký-cập-nhật)

## 2. Dự án trong một trang

### 2.1. Thông tin chung

- **Tên đề tài:** Hệ thống nhận diện biển báo giao thông (tên dự án: UTCI-Vision).
- **Đầu vào:** ảnh tĩnh, video, webcam.
- **Đầu ra:**
  - Khung bao + tên lớp (27 lớp) + điểm tin cậy.
  - Giá trị số (km/h, m) và chữ khi đủ rõ.
  - Mã theo vết với video; tên tiếng Việt, nhóm biển và mã hiệu QCVN (trường `meaning` trong `configs/classes.yaml` còn rỗng cho cả 27 lớp, web chưa hiện ý nghĩa — §12 #20).
- **Lõi học sâu:**
  - YOLO11s fine-tune từ COCO (phát hiện + phân loại).
  - VietOCR pretrained (đọc chữ/số).
- **CV truyền thống:**
  - Đánh giá chất lượng + tăng cường thích nghi (Gamma, CLAHE, lọc song phương).
  - Theo vết Kalman + Hungarian; cắt vùng chữ.
  - Pipeline đối chứng: HSV → hình thái học → contour/hình dạng → HOG + histogram HSV → SVM.
- **Học máy (ML):** SVM (đối chứng), LightGBM (bộ xác minh, **tắt mặc định**).
- **Dữ liệu:**
  - Roboflow *merge_Real-time Viet Nam Traffic Dtctn 2*, CC BY 4.0.
  - Tác giả bộ dữ liệu gộp từ bộ Vietnam Traffic Signs trên Kaggle và ảnh Zalo AI 2020 tự gán nhãn.
  - Bản nhóm tải về có 5.453 ảnh, 32 lớp.
  - 2.213 ảnh 1622×626 cùng định dạng ảnh Zalo nên được xem là phần từ Zalo.
- **Phần mềm:** FastAPI (REST + WebSocket) · React 19 + Vite + TypeScript · Docker Compose (CPU/GPU) · Nginx.
- **Repo:** https://gitlab.com/hoanbucon/utci-vision (chính từ 26/11; bản cũ https://github.com/HoanBuCon/UTCI-Vision).
- **Trello:** board "faketime-traffic-signs-cant-detect".
- **Báo cáo:**
  - `BaoCao/Nhom07/main.tex` → PDF 98 trang, bản biên dịch sẵn `BaoCao/Nhom07/BaoCao_Nhom07.pdf`.
  - Lớp `ictureport.cls`, XeLaTeX + Biber.

### 2.2. Câu giới thiệu 30 giây (ai cũng phải thuộc ý, không cần thuộc chữ)

> "Nhóm xây dựng hệ thống nhận diện biển báo giao thông Việt Nam từ ảnh, video và webcam. Lõi là YOLO11s fine-tune để tìm
> và phân loại 27 lớp biển; trước YOLO có bước đánh giá chất lượng và chỉ tăng cường ảnh khi cần; với video có theo vết
> Kalman; khi vùng đủ rõ thì đọc số bằng VietOCR. Song song, nhóm xây một hệ thống chỉ dùng CV truyền thống — màu, hình dạng,
> HOG và SVM — để so sánh trực tiếp hai hướng tiếp cận trên cùng tập kiểm thử."

### 2.3. Bản 2 phút (thêm kết quả)

Thêm vào sau bản 30 giây:

> "Dữ liệu khó vì hơn một nửa số biển có cạnh dưới 32 pixel. Nhóm chia dữ liệu theo cụm ảnh gần trùng để tập kiểm thử không chứa
> cảnh lặp của tập huấn luyện. Ba kết quả chính: suy luận ở 1280 px thay vì 960 px tăng recall biển dưới 16 px từ 0,634 lên 0,737 mà
> không giảm precision; tăng cường thích nghi tăng recall ảnh rất tối từ 0,686 lên 0,822 mà không làm hại ảnh nhiễu; ở khâu phân loại,
> HOG + màu + SVM đạt 91,0 % so với 92,4 % của YOLO, nghĩa là điểm yếu của CV truyền thống nằm ở khâu tìm biển. Bộ xác minh LightGBM
> không cải thiện thật nên tắt mặc định. Hệ thống mặc định đạt precision 0,862, recall 0,917 trên tập kiểm thử. OCR và theo vết
> chạy được nhưng chưa đo định lượng vì không có nhãn chữ và video thật."

### 2.4. Mười con số phải thuộc (kèm điều kiện)

| # | Con số | Điều kiện phải nói kèm |
|---|---|---|
| 1 | **32 → 27 lớp** | 26 lớp giữ riêng + 1 lớp gộp "Biển báo khác" (6 lớp có < 60 cụm cảnh) |
| 2 | **5.386 ảnh, 13.476 biển** | Sau lọc; chia 3.707 / 853 / 826 ảnh (train/val/test) |
| 3 | **53,7 % biển < 32 px; 18,3 % < 16 px** | Cạnh tương đương √(w·h) |
| 4 | **mAP@50 ≈ 0,89–0,91** | YOLO11s, 960 px, test; thư viện 0,905, nhóm tính lại 0,892 |
| 5 | **Recall < 16 px: 0,634 → 0,737** | T3, cùng trọng số, 960 → 1280 px, precision giữ 0,861 |
| 6 | **Recall ảnh rất tối: 0,686 → 0,822** | T4, ảnh làm tối giả lập γ 3,5, YOLO 960 px |
| 7 | **91,0 % vs 92,4 %** | E8, accuracy phân loại; HOG + màu + SVM được cho sẵn vị trí, YOLO phải tự tìm |
| 8 | **ΔP = +0,005, CI [−0,012; +0,022]** | T1, bộ xác minh ở cùng recall → không có ý nghĩa → tắt |
| 9 | **P 0,862 · R 0,917 · F1 0,889** | E1, cấu hình mặc định, test, ngưỡng 0,25, IoU 0,5 |
| 10 | **22,5 ms/ảnh** | RTX 4060 Laptop; chỉ gồm chất lượng + tăng cường + phát hiện, **không** gồm OCR |

---

# PHẦN 1 — BÁO CÁO TÓM TẮT

Đi theo đúng thứ tự PDF 98 trang (`BaoCao/Nhom07/BaoCao_Nhom07.pdf`). Mỗi mục ghi số trang để mở báo cáo đối chiếu. Mỗi mục gồm: báo cáo nói gì, con số cần nhớ, ai trả lời, câu hỏi hay gặp.

## BC Mở đầu

**Báo cáo nói gì:**

- Biển báo cung cấp quy định, cảnh báo, hướng đi. Nhận diện từ ảnh/video gồm tìm vị trí biển, xác định loại biển, đọc chữ/số khi có.
- Khó khăn nêu ở Mở đầu: biển ở xa rất nhỏ; ánh sáng yếu hoặc ảnh mờ đổi màu và hình dạng; nhiều loại biển chỉ khác ký hiệu bên trong; nền đường phố có vật thể cùng màu với biển.
- Các công trình về biển báo Việt Nam gần đây chủ yếu dùng họ YOLO trên dữ liệu riêng (Pham và cs.; Cu và cs.), ít so sánh trực tiếp với xử lý ảnh truyền thống.
- Đề tài "Hệ thống nhận diện biển báo giao thông" kết hợp:
  - học sâu: YOLO11 phát hiện và phân loại, VietOCR đọc chữ và số;
  - CV truyền thống: đánh giá chất lượng và tăng cường ảnh, theo vết bằng Kalman, đặc trưng màu, hình dạng, HOG + SVM.
- Phạm vi: 27 lớp trong bộ dữ liệu đã chọn, giữ cố định suốt quá trình; không xử lý đèn tín hiệu, vạch kẻ đường, điều khiển phương tiện.
- Bố cục: Chương 1 (cơ sở lý thuyết và nghiên cứu liên quan), Chương 2 (dữ liệu, kiến trúc, phương pháp), Chương 3 (kết quả, demo, thảo luận).

**Bốn mục tiêu (M1–M4) và kết quả** (Mở đầu của báo cáo):

| Mục tiêu | Nội dung | Đạt được |
|---|---|---|
| M1 | Hệ thống hoàn chỉnh: ảnh, video, webcam → vị trí, lớp, giá trị số, ý nghĩa QCVN cho 27 lớp | Có: API + web + Docker chạy offline; đầu ra kèm tên tiếng Việt và mã QCVN, phần ý nghĩa (`meaning`) còn trống (§12 #20) |
| M2 | Đánh giá riêng từng phương pháp, so sánh đặc trưng thủ công với học sâu | E8, T4, T1 (có cả kết quả âm) |
| M3 | Cải thiện biển nhỏ và ảnh tối mà không thêm dữ liệu | T3 (1280 px), T4 (tăng cường thích nghi) |
| M4 | Đánh giá đáng tin cậy, có CI, tái lập được | Chia cụm, ngưỡng vận hành, theo kích thước/lớp/mức tương đồng, bootstrap + Wilson, sổ đăng ký thí nghiệm |

**Ghi chú để bảo vệ:**

- **Định hướng học thuật:** xây dựng, giải thích và kiểm chứng một hệ thống kết hợp — **không** đề xuất kiến trúc mạng mới. Nói câu này đầu tiên khi bị hỏi "đóng góp của nhóm là gì".
- Cột "Đạt được" là câu trả lời cho "mục tiêu nào đã xong": mỗi mục tiêu gắn với thí nghiệm cụ thể (E8, T1, T3, T4 ở BC 3.3–3.6).
- Bốn mục tiêu ứng với ba khoảng trống nêu ở BC 1.6.5 (so sánh trực tiếp, đo từng khâu, biển nhỏ/ảnh tối).

## BC Chương 1. Cơ sở lý thuyết (tr. 1)

> Các ghi chú "(Bài X)" dưới đây chỉ để ôn theo bài giảng. Báo cáo đã bỏ mọi trích dẫn bài giảng, nên đừng nói "báo cáo trích Bài X".
> Báo cáo bổ sung cho LightGBM: tách theo histogram, GOSS, EFB.

- Chương 1 (`chuong1_nentang.tex` cho 1.1–1.5, `chuong1_lienquan.tex` cho 1.6) không trình bày cái mới của nhóm, nhưng là nơi giảng viên hỏi để kiểm tra **hiểu bài**.
- Mỗi mục có dòng "**Trong đề tài:**" để nối lý thuyết với hệ thống. Luôn nói kèm dòng đó.

### BC 1.1. Trí tuệ nhân tạo và thị giác máy tính (tr. 1)

#### BC 1.1.1. Khái niệm và mục tiêu của trí tuệ nhân tạo (tr. 1)

**Báo cáo nói gì:**

- **AI:** xây hệ thống có khả năng nhận biết, suy luận, học từ dữ liệu, ra quyết định trong phạm vi nhiệm vụ xác định; hoạt động theo quy tắc do người thiết kế hoặc theo mô hình học từ ví dụ.
- Trong nhận diện biển báo, thông tin ban đầu chỉ là điểm ảnh: phải tìm vùng chứa biển, phân biệt loại, đọc nội dung nếu có.
- Ví dụ: vùng tròn đỏ có thể là biển giao thông hoặc logo trên xe → cần kết hợp nhiều dấu hiệu, không chỉ một màu hay một hình dạng.

**Ghi chú để bảo vệ:**

- Ví dụ "vùng tròn đỏ = logo xe" nối với báo động giả "áo đỏ bị nhận nhầm Cấm đỗ xe" ở Hình 2.10 (BC 2.6.2).

#### BC 1.1.2. Mối quan hệ giữa trí tuệ nhân tạo, học máy và học sâu (tr. 1)

**Báo cáo nói gì:**

- **ML** ⊂ AI: mô hình học quy luật từ dữ liệu.
- **DL** ⊂ ML: mạng nơ-ron nhiều lớp học luôn cách biểu diễn (Hình 1.1). Mạng nơ-ron ít lớp cũng là mô hình học máy nhưng thường không gọi là mạng sâu.
- Ba cách nhận diện một vùng biển:
  - (1) quy tắc "vùng đỏ gần tròn";
  - (2) tính đặc trưng màu/hình rồi học bộ phân loại từ vùng đã gán nhãn;
  - (3) mạng sâu học đặc trưng trực tiếp từ ảnh.

**Hình/bảng:** Hình 1.1 (xem cuối chương).

**Ghi chú để bảo vệ:**

- **Trong đề tài:** quy tắc = lọc hình dạng; ML = HOG + SVM, LightGBM; DL = YOLO11s, VietOCR.

#### BC 1.1.3. Thị giác máy tính và các bài toán cơ bản (tr. 2)

**Báo cáo nói gì:**

- **Xử lý ảnh** thường tạo ra ảnh mới (giảm nhiễu, tăng tương phản). **Thị giác máy tính** dùng thông tin đó để mô tả đối tượng và cảnh; có thể dùng cả quy tắc xử lý ảnh, học máy và mạng sâu.
- Bốn bài toán cơ bản:
  - **phân loại** (loại gì);
  - **phát hiện** (loại gì + ở đâu, bằng khung bao);
  - **phân đoạn** (điểm ảnh nào thuộc vùng);
  - **theo dõi** (liên kết đối tượng qua nhiều khung hình).
- Ảnh biển đã cắt sẵn chỉ cần phân loại; ảnh đường phố phải tìm biển giữa nhiều vật thể trước khi xác định lớp.
- Nhận dạng ký tự (OCR) thêm bước chuyển chữ/số trong vùng biển thành văn bản.

**Ghi chú để bảo vệ:**

- Sự phân biệt "vùng đã cắt" và "ảnh đường phố" là cơ sở thiết kế E8 (BC 1.6.1, BC 3.5): phân loại tốt trên vùng cắt không thay được chỉ số phát hiện.

#### BC 1.1.4. Quá trình thu nhận ảnh (tr. 3)

**Báo cáo nói gì:**

- **Lấy mẫu** chia mặt phẳng ảnh thành lưới vị trí; **lượng tử hóa** biểu diễn mức sáng bằng số mức hữu hạn (số bit). Hai bước khác nhau: tăng số điểm ảnh làm lưới dày hơn, tăng số bit làm mức cường độ chi tiết hơn.
- Diện mạo phụ thuộc bề mặt, nguồn sáng, cách ghi hình (cùng mặt biển đỏ tối hơn trong bóng râm, nhạt khi phản sáng).
- Vùng đã bão hòa trắng hoặc mất chi tiết trong tối thì **tăng sáng không tạo lại nét**.
- Các nguồn suy giảm chất lượng:
  - chuyển động khi phơi sáng → mờ;
  - lấy nét sai → biên loang;
  - nén → khối hoặc dao động quanh biên.
- **Độ phân giải không phải tiêu chí duy nhất**: ảnh lớn mà mờ có thể ít thông tin nhận dạng hơn vùng nhỏ nét.

**Ghi chú để bảo vệ:**

- **Trong đề tài:** giải thích vì sao ảnh tối giả lập khác ảnh đêm thật, và vì sao phóng ảnh không tạo chi tiết.

### BC 1.2. Học máy (tr. 3)

#### BC 1.2.1. Các hình thức học và quy trình xây dựng mô hình (tr. 3)

**Báo cáo nói gì:**

- **Bốn hình thức học** (Bảng 1.1, Hình 1.2), phân biệt theo thông tin dùng khi huấn luyện:
  - có giám sát (mẫu có nhãn đích);
  - không giám sát (tìm cấu trúc, ví dụ phân cụm);
  - bán giám sát (kết hợp; ví dụ chọn dự đoán đủ tin cậy làm nhãn giả);
  - tăng cường (học hành động qua tương tác và phần thưởng).
- Phân loại biển từ ảnh có nhãn = có giám sát; phân cụm ảnh để kiểm tra dữ liệu = không giám sát.
- **Quy trình:** xác định đầu vào/nhãn → kiểm tra dữ liệu → chọn biểu diễn → huấn luyện → đánh giá trên mẫu độc lập. Chất lượng nhãn và cách chia ảnh hưởng trực tiếp độ tin cậy, ngay cả khi giữ nguyên thuật toán.

**Hình/bảng:** Bảng 1.1, Hình 1.2 (xem cuối chương).

**Ghi chú để bảo vệ:**

- **Trong đề tài:** phân loại/phát hiện biển = có giám sát; gom cụm pHash để kiểm tra dữ liệu = không giám sát.

#### BC 1.2.2. Các mô hình học máy (tr. 4)

**Báo cáo nói gì:**

- Mô hình nhận vector đặc trưng (màu, hình, cấu trúc nét; xem BC 1.5) và trả lớp hoặc điểm dự đoán.
- **SVM:** ranh giới biên lớn; mẫu gần biên (vector hỗ trợ) quyết định.
  - kernel → ranh giới phi tuyến;
  - chấp nhận sai một số mẫu khó (tham số C) để cân bằng biên rộng và mức khớp;
  - **cần chuẩn hóa** vì đặc trưng có thang lớn sẽ chi phối khoảng cách.
- **Cây quyết định:** chuỗi câu hỏi theo ngưỡng đặc trưng (ví dụ tỉ lệ màu vượt ngưỡng); cây sâu dễ theo nhiễu.
- **Random Forest:** nhiều cây học với ngẫu nhiên mẫu/đặc trưng, lấy tổng hợp → ít phụ thuộc một cây.
- **LightGBM (tăng cường cây):** cây mới được xây để giảm sai số còn lại của mô hình hiện tại (khác RF: cây không độc lập).
  - tìm phép tách theo histogram (chia giá trị thành khoảng rời rạc) để nhanh, ít bộ nhớ;
  - thêm GOSS (lấy mẫu theo gradient) và EFB (gộp đặc trưng loại trừ nhau);
  - số cây, số lá, tốc độ học ảnh hưởng độ phức tạp; thêm cây/lá không tự bảo đảm tốt hơn trên ảnh mới.
- **Điểm dự đoán ≠ xác suất:** nhóm mẫu có điểm gần 0,8 có thể chỉ đúng ít hơn 80 %.
  - **Hiệu chỉnh** kiểm tra và điều chỉnh quan hệ đó bằng dữ liệu thích hợp (khác với chọn ngưỡng).

#### BC 1.2.3. Chia dữ liệu, quá khớp và khả năng tổng quát hoá (tr. 5)

**Báo cáo nói gì:**

- **Chia dữ liệu:**
  - train học tham số;
  - val chọn mô hình, siêu tham số, ngưỡng;
  - test đánh giá sau khi đã chốt;
  - chuẩn hóa/PCA chỉ fit trên train.
- **Quá khớp:** sai số train giảm mà val không cải thiện hoặc xấu đi.
  - Giảm bằng giới hạn độ phức tạp, tăng cường dữ liệu phù hợp, dừng sớm.
  - Cả hai tập đều kém → xem lại khả năng biểu diễn, dữ liệu, quá trình huấn luyện.
- Ảnh cùng đoạn video gần trùng → chia ngẫu nhiên từng ảnh đưa cảnh giống nhau vào cả hai tập → chia theo video/phiên/cụm.
- Dữ liệu dùng huấn luyện **bất kỳ thành phần nào** phải tách khỏi test của toàn hệ thống.

**Ghi chú để bảo vệ:**

- Ba nguyên tắc này là nền cho cách chia theo cụm (BC 2.2.2) và quy tắc "fit trên train" của bộ xác minh (BC 3.6).

### BC 1.3. Mạng nơ-ron và học sâu (tr. 6)

#### BC 1.3.1. Mạng nơ-ron nhân tạo và mạng tích chập (tr. 6)

**Báo cáo nói gì:**

- **Nơ-ron:** y = φ(wᵀx + b); φ tạo phi tuyến, ví dụ **ReLU φ(z) = max(0, z)**. Nhiều lớp kết hợp biểu diễn trung gian.
- **Tích chập (một kênh, bước 1, bỏ qua xử lý biên):** Y(i, j) = φ(b + Σᵤ Σᵥ K(u, v)·X(i+u, j+v)).
  - Bộ lọc k×k **dùng chung trọng số** ở mọi vị trí → nhận cùng một mẫu ở nhiều chỗ mà không cần trọng số riêng cho từng điểm ảnh.
  - Nhiều kênh vào thì cộng thêm theo kênh. Thư viện gọi là tích chập nhưng thực chất là tương quan chéo.
- Lớp đầu học mẫu cục bộ (nét ngang/dọc), lớp sau kết hợp thành hình rộng hơn. Bước trượt, phần đệm điều chỉnh kích thước bản đồ đặc trưng.
- **Gộp (pooling)** giảm độ phân giải → giảm tính toán nhưng **có thể mất chi tiết vật nhỏ**.
- **Vùng tiếp nhận:** phần ảnh ảnh hưởng tới một giá trị đặc trưng; mở rộng qua các lớp, nhưng không cứu được chi tiết đã mất ở bước giảm độ phân giải.
- Dùng chung bộ lọc ≠ bất biến với mọi biến đổi: đổi tỉ lệ, xoay mạnh, ánh sáng, che khuất vẫn làm dự đoán thay đổi → dữ liệu huấn luyện phải phản ánh các biến đổi có ý nghĩa.
- Đầu ra phân loại tổng hợp cả vùng; đầu ra phát hiện phải giữ thông tin vị trí → hai kiểu tổ chức phần dự đoán khác nhau (vector đặc trưng của ảnh đã cắt không phải danh sách vị trí đối tượng).

**Hình/bảng:** Hình 1.3 (CNN phân loại điển hình: phần trích đặc trưng + phần ra lớp), Bảng 1.2 (ML truyền thống vs DL; xem BC 1.3.2).

**Ghi chú để bảo vệ:**

- **Trong đề tài:** giải thích vì sao biển < 16 px khó và vì sao suy luận 1280 px giúp.

#### BC 1.3.2. Nguyên lý học của mạng nơ-ron (tr. 8)

**Báo cáo nói gì:**

- **Hàm mất mát** đo sai khác dự đoán – nhãn. **Lan truyền ngược** tính gradient; cập nhật trên lô: **θₜ₊₁ = θₜ − η∇L(θₜ)**.
- 1 **epoch** = 1 lượt qua toàn tập train. η lớn → dao động; nhỏ → chậm.
- Mất mát phân loại liên quan lớp; mất mát định vị liên quan khung bao. Hàm mất mát phải hợp với đầu ra cần học, chỉ số đánh giá phản ánh chất lượng theo tiêu chí sử dụng.
- **Mất mát giảm không có nghĩa mọi nhóm lỗi giảm như nhau** (ví dụ biển nhỏ).
- **Tăng cường dữ liệu** phải giữ nhãn: lật ngang biển có hướng tạo lớp khác → nhóm tắt lật ngang. Giới hạn trọng số/độ phức tạp, dừng sớm là các biện pháp khác chống quá khớp.
- **Học chuyển giao / fine-tune:** dùng biểu diễn học từ dữ liệu nguồn; đóng băng bộ trích đặc trưng và chỉ học phần dự đoán mới, hoặc cập nhật một phần/toàn bộ mạng.
  - Đóng băng nhiều lớp: ít tham số cần học nhưng hạn chế thích nghi. Cập nhật toàn bộ: thích nghi rộng hơn nhưng cần kiểm soát tốc độ học và quá khớp.
  - Chọn theo dữ liệu val, không theo số lớp của mô hình.
  - Trọng số pretrained cho đặc trưng khởi đầu (biên, màu, kết cấu) nhưng không thay được ví dụ biển nhỏ, ảnh mờ, ban đêm.

**Hình/bảng:** Bảng 1.2 (ML truyền thống vs DL):

- ML truyền thống: đặc trưng do người thiết kế (màu, biên, hình, HOG rồi đưa vào SVM/RF/LightGBM), cần ít dữ liệu, nhẹ (nhiều mô hình huấn luyện trên CPU), dễ kiểm tra đặc trưng, nhưng hiệu quả phụ thuộc bước trích chọn và khó bao quát cảnh phức tạp.
- DL: tự học biểu diễn (CNN, YOLO), cần nhiều dữ liệu (học chuyển giao giảm nhu cầu) và GPU, mạnh trên cảnh phức tạp; phải kiểm soát quá khớp và khó giải thích hơn.

**Ghi chú để bảo vệ:**

- **Trong đề tài:** fine-tune toàn mạng YOLO11s từ COCO, AdamW, lr 0,001, cosine, 3 epoch warm-up, chọn epoch theo val (chi tiết BC 2.5.1).

#### BC 1.3.3. Các phương pháp phát hiện đối tượng (tr. 9)

**Báo cáo nói gì:**

- **Hai giai đoạn — Faster R-CNN:** mạng đề xuất vùng (RPN) chia sẻ đặc trưng tích chập với mạng phát hiện, giảm trích đặc trưng lặp lại.
  - Vùng đề xuất được phân loại và hiệu chỉnh khung.
- **Một giai đoạn — YOLO:** dự đoán khung và lớp trực tiếp từ đặc trưng ảnh, hợp xử lý liên tiếp nhiều khung (Bài 9 của học phần).
  - Cấu trúc lưới của YOLOv1 không mô tả chung cho mọi phiên bản sau.
- Kết quả phụ thuộc dữ liệu, kích thước đầu vào, biến thể mạng, phần cứng. Biển nhỏ: giảm độ phân giải làm mất nét phân biệt lớp → phải xét cùng lúc định vị, phân loại, thời gian xử lý.

**Ghi chú để bảo vệ:**

- Lý do chọn một giai đoạn cho video: nhanh, hợp xử lý khung liên tiếp (nối BC 1.6.3).

### BC 1.4. Xử lý ảnh số (tr. 10)

#### BC 1.4.1. Biểu diễn ảnh và các không gian màu (tr. 10)

**Báo cáo nói gì:**

- Ảnh xám: một giá trị cường độ mỗi điểm; ảnh RGB: ba thành phần; 8 bit mỗi kênh → 0–255. OpenCV đọc **BGR** → phải thống nhất thứ tự kênh trước khi hiển thị hoặc đưa vào mô hình.
- **HSV:** sắc màu H (tuần hoàn — đỏ nằm ở hai đầu miền H), bão hòa S, độ sáng V; thuận tiện chọn vùng màu gần nhau.
- **Lab:** độ sáng L*, trục a* (lục–đỏ), b* (lam–vàng); xử lý riêng độ sáng hạn chế đổi màu khi tăng tương phản.
- Hình 1.4: các kênh hiển thị bằng thang xám, sáng = giá trị kênh cao.
  - Đó là cách xem từng kênh, **không phải ảnh bị mất màu**.
  - Với kênh H, giá trị cao không có nghĩa màu sáng hơn.

**Hình/bảng:** Bảng 1.3, Hình 1.4:

| Không gian | Thành phần | Dùng trong đề tài |
|---|---|---|
| RGB (OpenCV đọc **BGR**) | Đỏ, lục, lam; 8 bit 0–255 | Ảnh đầu vào; phải thống nhất thứ tự kênh trước khi hiển thị/đưa vào mô hình |
| HSV | Sắc màu H (tuần hoàn — đỏ ở hai đầu), bão hòa S, độ sáng V | Ngưỡng màu đỏ/xanh/vàng; μV để đo ảnh tối; histogram HSV 16×4 |
| Lab | Độ sáng L*, trục a* (lục–đỏ), b* (lam–vàng) | CLAHE trên L; σL để đo tương phản |

#### BC 1.4.2. Lấy mẫu, đổi kích thước và cắt vùng ảnh (tr. 11)

**Báo cáo nói gì:**

- Đổi kích thước tạo lưới điểm ảnh mới, giá trị ước lượng bằng nội suy: láng giềng gần nhất / song tuyến tính / theo diện tích khi thu nhỏ.
- Thu nhỏ làm nét mảnh (vài điểm ảnh) trộn vào nền rồi biến mất; phóng to không thêm chi tiết vốn không có → kích thước sau nội suy khác lượng thông tin thực còn lại.
- Ép chữ nhật thành vuông bằng hai hệ số khác nhau làm tròn thành elip → giữ tỉ lệ + đệm (letterbox).
  - Lưu tỉ lệ và độ lệch để đổi tọa độ về ảnh gốc; ảnh hưởng cả khung bao và vùng cắt cho bước sau.
- Vùng cắt quá hẹp mất viền/ký tự; quá rộng đưa nền và vật thể khác vào bộ nhận dạng.
- Mặt nạ nhãn không nên dùng nội suy tạo giá trị trung gian (đổi ý nghĩa nhãn) → ảnh màu và mặt nạ không nhất thiết dùng cùng phép nội suy.

#### BC 1.4.3. Chất lượng ảnh và điều chỉnh độ sáng (tr. 12)

**Báo cáo nói gì:**

- Ba số đo cơ bản:
  - độ sáng trung bình;
  - độ phân tán cường độ (tương phản);
  - phương sai Laplacian (dấu hiệu độ nét — nhưng nhiễu và nền nhiều chi tiết cũng làm nó tăng) → kết hợp các chỉ báo, kiểm tra theo loại ảnh.
- **Histogram** đếm điểm ảnh theo mức; hẹp → tương phản thấp; **không cho biết vị trí** sáng/tối (hai ảnh bố trí khác nhau vẫn có thể cùng histogram) → xem cùng cấu trúc cục bộ.
- **Gamma:** s = r^(1/γ), r ∈ [0, 1], γ > 0; γ > 1 sáng lên, 0 < γ < 1 tối đi; 0 và 1 giữ nguyên.
  - Phải nêu quy ước vì có tài liệu viết số mũ trực tiếp là γ (chiều tác động đảo lại).
  - Ví dụ r = 0,25, γ = 2 → s = 0,5.
- **Cân bằng histogram toàn ảnh** dùng một phép chung cho mọi vị trí.
- **CLAHE** chia vùng cục bộ, cắt (giới hạn) histogram trước khi cân bằng, ghép kết quả giữa các vùng để tránh ranh giới giả, hạn chế khuếch đại nhiễu; làm trên kênh độ sáng thì màu ít bị ảnh hưởng hơn xử lý riêng từng kênh RGB.
- Tăng tương phản phải giữ nét thật, không chỉ làm mọi chi tiết (kể cả nhiễu) nổi lên.

**Ghi chú để bảo vệ:**

- Gamma + CLAHE trên L là hai phép dùng trong tăng cường thích nghi (BC 2.6.1, T4 ở BC 3.4); μV và σL (BC 1.4.1) là số đo quyết định bật/tắt.

#### BC 1.4.4. Lọc nhiễu và làm nổi biên (tr. 13)

**Báo cáo nói gì:**

- Phép lọc xét vùng lân cận thay vì từng điểm ảnh; cửa sổ/σ lớn làm trơn mạnh và mất cấu trúc nhỏ. Lọc song phương được đề xuất để làm trơn mà vẫn giữ biên.
- **Gradient:** Gx, Gy.
  - Độ lớn **m = √(Gx² + Gy²)**.
  - Hướng **α = atan2(Gy, Gx)** (hướng tăng cường độ mạnh nhất, không phải hướng đường biên).
- Sobel ước lượng đạo hàm bậc 1; **Laplacian** dùng đạo hàm bậc 2.
- Biên thật, nhiễu, vân nền đều cho đáp ứng lớn. Lọc trước khi tính biên giảm nhiễu nhưng có thể làm yếu nét nhỏ.
- Đáp ứng có dấu phải lưu đúng kiểu số (không ép ngay về số nguyên không dấu, mất phần âm).
- Ảnh biên là thông tin để mô tả/phân vùng, chưa phải kết luận về lớp.

**Hình/bảng:** Bảng 1.4 (báo cáo in 3 phép: Gaussian, trung vị, song phương; bản dưới thêm dòng Trung bình):

| Phép lọc | Cách xử lý | Lưu ý |
|---|---|---|
| Trung bình | Trung bình lân cận | Giảm dao động nhưng mờ biên |
| Gaussian | Trọng số theo khoảng cách tới tâm | Cửa sổ/σ lớn → mất cấu trúc nhỏ |
| Trung vị | Lấy giá trị giữa trong cửa sổ | Tốt với nhiễu xung (điểm sáng/tối bất thường rời rạc); cửa sổ lớn xóa nét mảnh |
| Song phương | Xét cả khoảng cách và chênh cường độ | Giữ biên tốt hơn; phụ thuộc tham số, tốn thời gian |

#### BC 1.4.5. Phân vùng ảnh và đặc trưng hình dạng (tr. 14)

**Báo cáo nói gì:**

- Phân vùng tách vùng có ý nghĩa (mặt nạ đỏ, vùng sáng chứa chữ).
  - Ngưỡng màu đơn giản nhưng nhạy ánh sáng, bóng đổ.
  - Ảnh biên có thể rời rạc, chưa thành đường bao kín.
- **Hình thái học** (phần tử cấu trúc là mẫu lân cận nhỏ; kích thước phải hợp chi tiết cần giữ):
  - co thu hẹp vùng trắng, giãn mở rộng;
  - **mở = co → giãn** (xóa đốm);
  - **đóng = giãn → co** (lấp lỗ, nối khe).
- Từ đường bao tính: diện tích, chu vi, tâm, số đỉnh sau xấp xỉ đa giác.
  - **Độ tròn C = 4πA/P²** (tròn lý tưởng = 1; kém tròn thì nhỏ hơn).
  - Tỉ lệ rộng/cao; **độ đặc** (diện tích / diện tích bao lồi).
  - Mức sai lệch khi xấp xỉ đa giác ảnh hưởng số đỉnh đếm được: sai lệch nhỏ giữ cả răng cưa do ảnh số, lớn thì gọn nhưng mất góc thật → đếm 3 hay 4 đỉnh phải đi cùng cách xấp xỉ và chất lượng mặt nạ.
  - Góc nghiêng làm tròn thành elip → kết hợp nhiều đặc trưng, không dùng một ngưỡng cứng.
- **Moment:** m_pq = Σ Σ xᵖ yᵠ M(x, y), M là mặt nạ nhị phân (1 trong vùng, 0 ngoài).
  - m₀₀ = diện tích (theo điểm ảnh); tâm (m₁₀/m₀₀, m₀₁/m₀₀) khi m₀₀ > 0.
  - Trừ tâm → bất biến tịnh tiến; chuẩn hóa → giảm ảnh hưởng tỉ lệ.
  - **7 moment Hu** bất biến tịnh tiến, tỉ lệ, quay (lý tưởng).
  - Trên ảnh thật vẫn đổi do nội suy, nhiễu, che khuất, góc nhìn; Hu thứ 7 đổi dấu khi phản chiếu. Moment bổ sung mô tả toàn vùng, không thay đường bao hay ký hiệu bên trong.

**Hình/bảng:** Hình 1.5:

- hàng trên: 4 phép co, giãn, mở, đóng trên một ảnh nhị phân tự tạo, kernel vuông 3×3;
- hàng dưới: đường bao (đỏ), khung bao (xanh đứt), tâm (chấm đen) của hình tròn, tam giác, hình vuông xoay nghiêng;
- hàng dưới **không phải** kết quả của hàng trên.

**Ghi chú để bảo vệ:**

- Độ tròn, độ đặc, số đỉnh, tỉ lệ rộng/cao là các điều kiện của lọc hình dạng trong pipeline CV đối chứng (BC 2.6.2).

#### BC 1.4.6. Biến đổi ảnh trong miền tần số (tr. 16)

**Báo cáo nói gì:**

- Miền không gian: cường độ tại vị trí; miền tần số: thành phần biến thiên chậm/nhanh. Nền đồng đều ↔ tần số thấp; biên, nét mảnh, một phần nhiễu ↔ tần số cao.
- **Fourier (DFT)** dùng sin/cos, theo hai hướng của ảnh.
  - Biên độ = mức đóng góp; pha = sắp xếp trong không gian.
  - Chỉ biên độ thì không tái tạo được vị trí chi tiết.
- **DCT** biểu diễn bằng tổng cosin; với ảnh tự nhiên năng lượng tập trung ở hệ số thấp → biểu diễn gọn cấu trúc tổng thể.
  - Bỏ hệ số cao có thể mất nét nhỏ → không hợp để bảo toàn mọi ký tự.
- Làm trơn = giảm biến thiên nhanh: giảm nhiễu nhưng yếu biên.
- Không phải mọi tần số cao là nhiễu, không phải mọi tần số thấp đều cần giữ: so ảnh gần trùng dùng thành phần thấp (bố cục chung); nhận dạng ký hiệu cần chính nét nhỏ.

**Ghi chú để bảo vệ:**

- Miền tần số: Bài 2.
- **Trong đề tài:** pHash dùng hệ số DCT thấp để so bố cục ảnh gần trùng (BC 1.5.4).

### BC 1.5. Đặc trưng ảnh và giảm chiều dữ liệu (tr. 17)

#### BC 1.5.1. Màu sắc, hình dạng và kết cấu (tr. 17)

**Báo cáo nói gì:**

- **Đặc trưng** chuyển vùng ảnh thành tập giá trị cùng quy ước để so sánh hoặc đưa vào mô hình:
  - màu (phân bố màu);
  - hình dạng (đường bao/vùng);
  - kết cấu (biến thiên cường độ lân cận).
- Tỉ lệ điểm ảnh thuộc một khoảng màu ít phụ thuộc kích thước hơn số điểm tuyệt đối, nhưng không biết màu ở viền hay giữa; histogram màu bỏ nhiều thông tin vị trí → cần thêm hình dạng/cấu trúc nét.
- **Cục bộ** (quanh điểm nổi bật, như SIFT — Bài 4) vs **toàn vùng** (như HOG):
  - vùng rất nhỏ không có đủ điểm nổi bật ổn định;
  - vector toàn vùng nhạy với nền bị cắt vào.
- Ghép đặc trưng phải giữ đúng thứ tự, cách tính ở cả lúc học và lúc dùng; giá trị **thiếu** (không tìm được đường bao) khác giá trị đo bằng **0**. Đổi kích thước vùng, chọn mặt nạ, chuẩn hóa cũng là một phần của biểu diễn.

**Ghi chú để bảo vệ:**

- "Vùng rất nhỏ không đủ điểm nổi bật" là lý do SIFT làm đối chứng âm trong E8 (BC 1.6.2, BC 3.5).

#### BC 1.5.2. Mô tả hướng biên (tr. 18)

**Báo cáo nói gì:**

- **HOG** thống kê phân bố nét trong vùng ảnh: gom hướng biến thiên vào ô nhỏ thay vì ghi cường độ từng điểm → hai vùng khác mức sáng nhưng nét giống nhau có biểu diễn gần nhau.
- Quy trình:
  - vùng kích thước thống nhất → gradient từng điểm (độ lớn và góc theo công thức ở BC 1.4.4);
  - histogram hướng theo ô (trọng số theo độ lớn; không phân biệt dấu thì gộp hai hướng chênh 180°);
  - ghép ô thành khối (có thể chồng lấn), chuẩn hóa (giảm ảnh hưởng thay đổi độ sáng, vì nhân độ sáng làm mọi độ lớn gradient cùng tăng);
  - nối các vector khối theo thứ tự cố định.
- Ví dụ 4×4 ô, 9 hướng, khối 2×2 trượt 1 ô → 3×3 khối × 36 (= 2×2×9) = **324** thành phần. Chỉ là ví dụ cách xác định số chiều, không phải kích thước bắt buộc của HOG.
- Ô nhỏ chi tiết nhưng nhạy nhiễu, vector dài; ô lớn gọn nhưng trộn nét.
- HOG không tự bất biến với quay hay phối cảnh; chất lượng vùng cắt và lượng chi tiết vẫn quyết định thông tin còn lại.

#### BC 1.5.3. Phân tích thành phần chính (tr. 19)

**Báo cáo nói gì:**

- **PCA** tìm hệ trục mới để biểu diễn bằng ít chiều hơn: chọn hướng có phương sai lớn, giữ phần biến thiên chủ yếu, giảm bộ nhớ và chi phí.
- Với n vector xᵢ ∈ ℝᵈ (n > 1): μ = trung bình; S = ma trận hiệp phương sai (chia n − 1); vector riêng = hướng mới, trị riêng = phương sai theo hướng.
  - Sắp trị riêng giảm dần, giữ r < d hướng đầu thành U_r → **z = U_rᵀ(x − μ)** (tổ hợp đặc trưng cũ, không phải xóa bớt vị trí).
- Số chiều giữ chọn theo tỉ lệ tổng phương sai hoặc kiểm tra theo nhiệm vụ: giữ nhiều ít giảm chi phí, giữ quá ít mất nét phân biệt.
- **Không dùng nhãn** → phương sai lớn ≠ phân loại tốt.
- Chuẩn hóa thang đo trước PCA là lựa chọn riêng (chu vi theo điểm ảnh ghép với tỉ lệ màu 0–1 sẽ bị nhóm giá trị lớn chi phối); trừ trung bình và chia độ lệch chuẩn là hai bước khác nhau.
- Vector trung bình, phép chuẩn hóa, trục PCA fit trên train rồi giữ cố định cho val/test/ảnh mới. Tính lại trên toàn bộ dữ liệu trước khi chia thì thông tin test đã ảnh hưởng biểu diễn; khác bộ PCA → khác không gian đầu vào.

#### BC 1.5.4. Độ tương đồng và ảnh gần trùng (tr. 20)

**Báo cáo nói gì:**

- So ảnh qua biểu diễn: khoảng cách nhỏ chỉ có nghĩa trong quy ước đặc trưng đã chọn (gần về màu ≠ cùng đối tượng; gần về hình ≠ cùng nội dung chữ). Dùng khoảng cách vector (Bài 6).
- Phân biệt **trùng tệp**, **gần trùng nội dung** (nén lại, đổi kích thước), **cùng lớp đối tượng**; mỗi loại phục vụ mục đích kiểm tra khác.
- **pHash:** xám → kích thước thống nhất → DCT → lấy hệ số tần số thấp → so trung vị → chuỗi bit.
  - Là ứng dụng biểu diễn tần số để so bố cục; không phải mã hóa bảo mật, không đọc nội dung biển.
  - **Hamming** d_H = số vị trí bit khác (hai mã cùng L bit).
  - Ngưỡng rộng gộp nhầm cảnh khác; chặt bỏ sót bản gần trùng. Ảnh cắt nhiều, quay mạnh, đổi bố cục có thể cho mã khác dù cùng nguồn.
- Kiểm tra gần trùng hạn chế thông tin lặp giữa các tập; nhóm nghi ngờ phải được duyệt cùng nguồn ghi hình trước khi chia tập. Trong cụm nối bắc cầu, hai ảnh ở hai đầu có thể khác nhau đáng kể.

**Ghi chú để bảo vệ:**

- Phần này là nền của bước gom cụm pHash trước khi chia tập (BC 2.2.2).

### BC 1.6. Các nghiên cứu liên quan (tr. 21)

**Báo cáo nói gì:**

- Báo cáo chia bốn nhóm công trình (dữ liệu và đánh giá; CV truyền thống; học sâu và biển nhỏ; theo vết) kèm Bảng 1.5 tổng hợp và ba khoảng trống. Mỗi công trình đều có **vai trò cụ thể trong đề tài** — đó là điều phải nói được.

#### BC 1.6.1. Bộ dữ liệu và cách đánh giá (tr. 21)

**Báo cáo nói gì:**

- **GTSRB** (2012)
  - **Nội dung:** phân loại vùng đã cắt, 43 lớp; trong cuộc thi, tổ hợp CNN vượt người thử nghiệm.
  - **Vai trò:** tách đánh giá phân loại → thiết kế E8.
- **GTSDB** (2013)
  - **Nội dung:** phát hiện trên ảnh đường phố, 900 ảnh (600 train / 300 test), chấm riêng theo nhóm cấm/nguy hiểm/hiệu lệnh.
  - **Vai trò:** phân loại tốt trên vùng cắt không thay được chỉ số phát hiện (nguyên tắc áp dụng khi so truyền thống với YOLO ở E8).
- **TT100K** (2016)
  - **Nội dung:** 100 nghìn ảnh toàn cảnh, ≈ 30 nghìn biển, phần lớn chiếm diện tích rất nhỏ; detector thiết kế cho vật lớn làm kém.
  - **Vai trò:** phân tích theo kích thước biển.
- **Mapillary** (2020)
  - **Nội dung:** phạm vi toàn cầu, lớp *other-sign* cho biển ngoài danh mục, báo cáo theo kích thước.
  - **Vai trò:** tiền lệ cho lớp "Biển báo khác" và cho cách phân tích theo kích thước.
- **Zalo AI Challenge 2020**
  - **Nội dung:** ảnh đường phố 1622×626, nhiều biển rất nhỏ — cùng vấn đề biển nhỏ.
  - **Vai trò:** một trong hai nguồn của bộ dữ liệu; ảnh độ phân giải này chiếm 41 % số ảnh.
- **Vietnam Traffic Signs (Kaggle)**; kho mã của tác giả bộ Roboflow
  - **Nội dung:** nguồn thứ hai (~3.000 ảnh, 52 lớp, CC BY-SA 4.0) và mô tả cách gộp.
  - **Vai trò:** ghi nguồn gốc dữ liệu đúng giấy phép (BC 2.2.1).
- **Pham và cs.; Cu và cs.** (2024)
  - **Nội dung:** Pham: mô-đun YOLOv5 huấn luyện trên dữ liệu tự thu ngoài đường, chạy trên Jetson. Cu: bộ dữ liệu biển nguy hiểm theo QCVN 41:2019 + YOLOv5 (báo cáo nêu tên quy chuẩn, không trích nó).
  - **Vai trò:** bối cảnh trong nước; dùng dữ liệu riêng, **chưa so với phương pháp truyền thống** trên cùng tập test.

#### BC 1.6.2. Phương pháp thị giác máy tính truyền thống (tr. 22)

**Báo cáo nói gì:**

- Hướng kinh điển: tìm ứng viên theo màu + hình dạng rồi nhận dạng vùng đó. Ưu: nhanh, dễ giải thích. Nhược: ngưỡng màu đổi theo ánh sáng, hình dạng biến dạng theo góc nhìn.
- **De la Escalera và cs.** (1997)
  - **Nội dung:** định vị theo ngưỡng màu + hình dạng, nhận dạng bằng mạng nơ-ron.
  - **Vai trò:** nền của pipeline đối chứng.
- **Maldonado-Bascón và cs.** (2007)
  - **Nội dung:** phân đoạn màu → SVM tuyến tính phân loại hình dạng → SVM nhân Gauss nhận dạng nội dung.
  - **Vai trò:** nền cho SVM sau ứng viên màu.
- **Dalal & Triggs** (2005)
  - **Nội dung:** HOG: histogram hướng gradient theo ô, chuẩn hóa theo khối.
  - **Vai trò:** đặc trưng thủ công chính.
- **Vieira** (2025)
  - **Nội dung:** tiền xử lý cho HOG-SVM trên GTSRB: 89,65 % → 91,25 % khi chuyển sang YUV; ghép nhiều bước (CLAHE, kênh Hue, YUV) không luôn tốt hơn.
  - **Vai trò:** mốc tham chiếu HOG-SVM (không so trực tiếp vì khác dữ liệu).
- **SIFT + túi từ thị giác**
  - **Nội dung:** hiệu quả với vật giàu kết cấu; biển báo ít điểm đặc trưng, nhất là khi nhỏ.
  - **Vai trò:** đối chứng âm trong E8 để kiểm chứng nhận định đó.

#### BC 1.6.3. Học sâu và vấn đề biển nhỏ (tr. 22)

**Báo cáo nói gì:**

- **Faster R-CNN**; **YOLO** (Redmon 2016)
  - **Nội dung:** hai giai đoạn (đề xuất vùng rồi phân loại) vs một giai đoạn (khung và lớp trong một lần truyền, hợp thời gian thực).
  - **Vai trò:** lý do chọn một giai đoạn cho video.
- **YOLO11** (Ultralytics; Khanam & Hussain)
  - **Nội dung:** khối C3k2, C2PSA, SPPF; backbone–neck–head; cỡ nano → extra-large; thường khởi tạo từ trọng số COCO rồi tinh chỉnh.
  - **Vai trò:** detector lõi (biến thể s); kiến trúc chi tiết ở BC 2.4.1.
- **Bài gốc cho kiến trúc:** CSPNet, SPP, YOLOv10 (PSA), FPN, PANet, GFL, TOOD (TAL), CIoU
  - **Nội dung:** nguồn của từng khối/thành phần trong YOLO11s.
  - **Vai trò:** trả lời "khối này lấy ý tưởng từ đâu".
- **SAHI** (2022)
  - **Nội dung:** chia ảnh thành ô chồng lấn, chạy detector từng ô rồi gộp kết quả: chỉ suy luận cắt ô +5,1–6,8 AP (VisDrone, xView); tinh chỉnh thêm trên ô +12,7–14,5 AP.
  - **Vai trò:** thí nghiệm T3 (nhóm chỉ thử phần suy luận vì không thể bổ sung dữ liệu và huấn luyện lại; thử tăng độ phân giải suy luận và cắt ô).
- Ảnh Zalo (1622×626, biển rất nhỏ) đặt ra cùng vấn đề biển nhỏ.

#### BC 1.6.4. Theo vết và xác minh trên video (tr. 23)

**Báo cáo nói gì:**

- **SORT** (2016)
  - **Nội dung:** Kalman dự đoán vị trí + Hungarian ghép phát hiện theo IoU; đơn giản mà đạt độ chính xác tương đương các bộ theo vết trực tuyến cùng thời, ≈ 260 FPS; chất lượng phụ thuộc nhiều vào detector.
  - **Vai trò:** cơ sở cho mô-đun theo vết.

**Ghi chú để bảo vệ:**

- Nếu bị hỏi về ý tưởng bộ xác minh: giải thích bằng T0/T1 (BC 3.6), **không dẫn Šegvić** (báo cáo đã bỏ Sapkota và Šegvić khỏi văn bản và Bảng 1.5).

#### BC 1.6.5. Tổng hợp và khoảng trống (tr. 23)

**Báo cáo nói gì:**

- Bảng 1.5 tóm tắt các công trình chính và vai trò trong đề tài (nội dung các nhóm trên).
- **Ba khoảng trống đề tài nhắm tới:**
  - (1) So sánh trực tiếp truyền thống vs học sâu trên cùng tập test biển Việt Nam, theo kích thước biển, có CI.
  - (2) Đo đóng góp từng khâu CV trong hệ thống học sâu, kể cả khâu không có ích.
  - (3) Cải thiện recall biển nhỏ và độ bền với ảnh tối khi không thể thêm dữ liệu: tăng độ phân giải suy luận, cắt ô, tăng cường ảnh thích nghi.

**Ghi chú để bảo vệ:**

- **Tài liệu tham khảo:** báo cáo (`develop`) có **39 tài liệu tham khảo**.
  - Mục nào cũng có DOI/URL và đều được trích.
  - 20 mục bị chặn truy cập trỏ tới bản mở.
  - PDF: `BaoCao/Nhom07/BaoCao_Nhom07.pdf`, 98 trang.
- Nếu bị hỏi "số liệu của bài X có so được với nhóm không?" → **không so trực tiếp**, vì khác dữ liệu, cách chia và chỉ số.

### Hình và bảng của Chương 1

Giảng viên thường lật PDF và hỏi "Hình x / Bảng x nói gì?". Trả lời theo mẫu: **hình/bảng trình bày gì → điểm cần nhìn → kết luận**. Số thứ tự theo PDF 98 trang (`BaoCao/Nhom07/BaoCao_Nhom07.pdf`). Nếu giảng viên cầm bản in cũ, số hình/bảng của Chương 2 lệch; in bản nào thì nói theo số của bản đó (bảng đổi số ở Phụ lục nhật ký cập nhật, mục §17–§21).

**Hình**

| Số | Nội dung | Điểm cần nhìn / kết luận | Xem lại |
|---|---|---|---|
| 1.1 | Quan hệ AI ⊃ ML ⊃ mạng nơ-ron ⊃ DL | DL nằm trong ML | BC 1.1.2 |
| 1.2 | Bốn hình thức học máy | Đề tài là có giám sát | BC 1.2.1 |
| 1.3 | CNN điển hình (nguồn InterData) | Phần trích đặc trưng + phần ra lớp | BC 1.3.1 |
| 1.4 | Các kênh RGB, HSV, Lab (thang xám) | Không phải ảnh mất màu; kênh H tuần hoàn | BC 1.4.1 |
| 1.5 | Co, giãn, mở, đóng; đường bao, khung, tâm | Hàng dưới độc lập với hàng trên | BC 1.4.5 |

**Bảng**

| Số | Nội dung | Xem lại |
|---|---|---|
| 1.1 | Các hình thức học máy | BC 1.2.1 |
| 1.2 | ML truyền thống vs học sâu | BC 1.3.2 |
| 1.3 | Đặc điểm các không gian màu | BC 1.4.1 |
| 1.4 | Đặc điểm một số phép lọc | BC 1.4.4 |
| 1.5 | Tóm tắt nghiên cứu liên quan | BC 1.6.5 |

## BC Chương 2. Phương pháp và mô hình (tr. 25)

**Báo cáo nói gì (cả chương):**
- Hệ thống dùng hai nhóm phương pháp theo yêu cầu học phần.
  - **Học sâu (DL):** YOLO11 phát hiện + phân loại; VietOCR đọc chữ/số.
  - **CV truyền thống:** đánh giá chất lượng ảnh, tăng cường thích nghi, theo vết Kalman, và một pipeline đối chứng hoàn toàn bằng đặc trưng thủ công (màu, hình dạng, HOG) + SVM.
- Thứ tự chương: phát biểu bài toán → dữ liệu → kiến trúc tổng thể → từng phương pháp → tổ chức huấn luyện, đánh giá. Kết quả thực nghiệm ở Chương 3.

---

### BC 2.1. Phát biểu bài toán nhận diện biển báo (tr. 25)

#### BC 2.1.1. Mô tả bài toán (tr. 25)

**Báo cáo nói gì:**
- Bài toán gồm **ba nhiệm vụ** cần kết hợp để trả thông tin dùng được:
  1. **Phát hiện (detection):** tìm vị trí biển trong cả cảnh bằng khung bao.
  2. **Phân loại (classification):** gán tên lớp cho vùng biển đã tìm.
  3. **Nhận dạng chữ/số (OCR):** đọc nội dung bên trong vùng biển khi đủ rõ.
- Đầu vào: một ảnh màu hoặc chuỗi khung hình từ video/camera. Đầu ra mỗi biển: vị trí, tên lớp, điểm tin cậy; biển có chữ/số thì đọc thêm khi vùng ảnh đủ rõ.
- Với video, thêm **theo vết (tracking)**: gắn cùng một mã cho các lần xuất hiện của một biển qua nhiều khung hình để tổng hợp thông tin và hạn chế thông báo lặp.
- Tên và ý nghĩa hiển thị tra từ danh mục lớp theo **QCVN 41:2019/BGTVT**; giá trị cụ thể (con số) phải đọc từ ảnh. (Trong mã hiện tại, danh mục có tên và mã QCVN; cột ý nghĩa còn rỗng — §12 #20.)
- Biểu diễn toán học (`eq:output_problem`, `eq:box_problem`, `eq:system_problem`):
  - Ảnh thời điểm t là I_t (H_t×W_t×3, giá trị 0–255); tập nhãn C = {0,…,26} theo tệp cấu hình lớp.
  - Đầu ra tại thời điểm t là **tập các bộ (khung bao b, lớp c, điểm s, mã vết k, thông tin bổ sung o)**; o chứa chữ biển chính, chữ biển phụ, giá trị số, đơn vị, trạng thái đọc.
  - Giá trị "chưa có/không áp dụng" ký hiệu **⊥**, khác với số 0. Một đối tượng có thể đã có lớp và vị trí nhưng chữ vẫn là ⊥. Với ảnh tĩnh, mã vết rỗng.
  - Khung bao dùng tọa độ điểm ảnh của ảnh gốc, gốc ở góc trên trái (x_min < x_max ≤ W, y_min < y_max ≤ H); tọa độ từ ảnh đã đổi kích thước được quy đổi về ảnh gốc trước khi cắt hoặc hiển thị. Ảnh không có biển → tập kết quả rỗng.
  - Kích thước biển đo bằng **cạnh tương đương √(wh)**; bốn nhóm < 16, 16–32, 32–64, ≥ 64 px dùng xuyên suốt báo cáo.
  - Ánh xạ xử lý (Ŷ_t, S_t) = F_{θ,ψ,ω}(I_t, S_{t-1}): θ là tham số bộ phát hiện, ψ bộ xác minh, ω bộ đọc chữ; S là trạng thái theo vết và chữ đã đọc. Ba bộ tham số học/nạp riêng; công thức mô tả quan hệ vào–ra, **không phải hàm mất mát chung** để huấn luyện toàn hệ thống.

**Hình/bảng:**
- **Hình 2.1** — Minh họa bài toán nhận diện: nhìn khung + lớp + giá trị đọc được.

**Ghi chú để bảo vệ:**
- **Ví dụ phải nói được:** gặp biển giới hạn tốc độ → hệ thống trả khung bao, lớp "Giới hạn tốc độ", điểm tin cậy, rồi mới đọc "40" và gắn "km/h".
  - Tên lớp **không** cho biết con số; con số phải đọc từ ảnh.
  - Nếu vùng số quá nhỏ thì vẫn trả lớp và khung bao, để trống giá trị.

#### BC 2.1.2. Phạm vi và giới hạn xử lý (tr. 27)

**Báo cáo nói gì:**
- 27 lớp = 26 lớp giữ riêng + lớp "Biển báo khác". Sáu lớp có ít hơn 60 cụm cảnh độc lập được gộp vào lớp này theo quyết định thiết kế của nhóm; lớp gộp không phải bộ nhận diện mọi biển ngoài dữ liệu, hệ thống không trả tên chi tiết từng biển trong đó.
- Đọc số chỉ cho **giới hạn tốc độ (km/h)** và **giới hạn chiều cao (m)**; giới hạn trọng lượng đã bị gộp nên đọc tải trọng không thuộc phạm vi.
- Biển phụ chưa là lớp phát hiện riêng; vùng biển phụ tìm bằng xử lý ảnh phía dưới biển chính.
- Dữ liệu cố định ở phiên bản v1: không thêm ảnh, không gán thêm nhãn → không có nhãn chữ để đo định lượng đọc chữ, không có tập kiểm thử ngoài phân phối.
- Không giải quyết đèn tín hiệu, vạch kẻ đường, điều khiển phương tiện.

**Ghi chú để bảo vệ:**
- **Phạm vi (nói sai phần này là mất điểm nhanh nhất):**
  - 27 lớp mô hình. "Biển báo khác" là **lớp gộp có dữ liệu huấn luyện cụ thể**, không phải bộ nhận diện mọi biển lạ.
  - Đọc số: tốc độ (km/h) và chiều cao (m). Giới hạn **trọng lượng (T) không thuộc phạm vi** vì lớp này đã bị gộp (README ghi "km/h, m" — xem §12 #4).
  - Biển phụ được tìm bằng xử lý ảnh ngay dưới biển chính, chưa phải lớp phát hiện riêng.
  - Không có nhãn chữ → OCR chỉ đánh giá định tính. Không có video đường phố thật → chưa đo độ ổn định theo vết.
  - Không xử lý đèn tín hiệu, vạch kẻ đường, điều khiển xe.
- Danh mục theo **QCVN 41:2019/BGTVT**.
  - Quy chuẩn này đã được thay bằng **QCVN 41:2024/BGTVT từ 01/01/2025**.
  - Báo cáo hiện không ghi điều này trong Hạn chế; chỉ nói khi bị hỏi.
- **Định hướng học thuật:** xây dựng, giải thích và kiểm chứng một hệ thống kết hợp — **không** đề xuất kiến trúc mạng mới.
- (Bốn mục tiêu M1–M4 và kết quả nằm ở BC Mở đầu.)

#### BC 2.1.3. Khó khăn trong nhận diện (tr. 28)

**Báo cáo nói gì:**
- Ảnh thu nhận thay đổi theo khoảng cách, góc nhìn, điều kiện ghi hình.
  - Biển ở xa chiếm ít điểm ảnh: **53,7 %** số biển có cạnh dưới 32 px. Biển nhỏ cũng là thách thức ở các bộ dữ liệu lớn (TT100K, Mapillary).
  - Góc nghiêng làm đổi hình dạng; mưa, bóng đổ, rung máy, che khuất làm mất nét.
- Nhiều lớp chỉ khác nhau một ký hiệu hoặc chữ số nhỏ; nền đường phố có logo, quảng cáo, áo, xe cùng màu biển.
- Dữ liệu mất cân bằng → mô hình học lớp phổ biến tốt hơn; chỉ số trung bình phải xem cùng kết quả theo lớp và theo kích thước.

**Ghi chú để bảo vệ:**
- Cách nói ngắn:
  - Biển ở xa rất nhỏ (53,7 % dưới 32 px).
  - Ánh sáng yếu, mờ, nhiễu làm đổi màu và hình dạng; góc nghiêng làm biển tròn thành elip.
  - Nhiều lớp chỉ khác nhau một ký hiệu nhỏ.
  - Nền đường phố có áo, xe, quảng cáo cùng màu với biển.
  - Dữ liệu mất cân bằng (chênh **22 lần** giữa lớp nhiều nhất và ít nhất sau gộp).

#### BC 2.1.4. Các hướng tiếp cận (tr. 28)

**Báo cáo nói gì:**
- **Màu + hình dạng** (Escalera 1997; Maldonado-Bascón 2007): chọn vùng đỏ/xanh/vàng, làm sạch mặt nạ, kiểm tra đường bao gần tròn/tam giác/chữ nhật. Dễ quan sát, giải thích; nhưng ngưỡng màu đổi theo ánh sáng, hình dạng bị ảnh hưởng bởi góc nhìn và che khuất.
- **Đặc trưng thủ công + học máy:** đưa màu, hình dạng hoặc HOG vào bộ phân loại; khi đầu vào là cả cảnh vẫn cần bước tạo vùng ứng viên.
- **Học sâu:** học biểu diễn trực tiếp từ dữ liệu; mạng phát hiện dự đoán cả vị trí và lớp.
- Hệ thống kết hợp: mỗi thành phần một nhiệm vụ (tăng cường, tìm biển, xác minh, đọc chữ, tổng hợp theo thời gian). **Mỗi khâu thêm vào phải đo đóng góp riêng**, vì thêm bước làm tăng thời gian và có thể sinh lỗi mới — nguyên tắc chính của phần thực nghiệm.

---

### BC 2.2. Dữ liệu và cách chuẩn bị (tr. 28)

#### BC 2.2.1. Nguồn dữ liệu và nhãn (tr. 28)

**Báo cáo nói gì:**
- Bộ dữ liệu có sẵn trên Roboflow Universe: *merge_Real-time Viet Nam Traffic Dtctn 2* (phiên bản 1, xuất 21/10/2026), **CC BY 4.0**.
- **Nguồn gốc** (báo cáo Mục 2.2.1, Phụ lục, `docs/data/DATA_CARD.md`). Theo README kho mã của tác giả bộ dữ liệu (GitHub `Secret350/Real-time-Traffic-Signs-Detection`), bộ này gộp hai nguồn:
  - bộ **Vietnam Traffic Signs trên Kaggle**: khoảng 3.000 ảnh, 52 lớp, **CC BY-SA 4.0**;
  - ảnh đường phố **Zalo AI Challenge 2020**: khoảng 5.000 ảnh, **do tác giả tự gán nhãn**.
- Tác giả ánh xạ lại mã lớp, gộp lớp cùng nghĩa, loại lớp dưới 40 mẫu → **32 lớp**; kho mã ghi khoảng 16.000 ảnh **sau tăng cường**.
- Bản xuất Roboflow nhóm tải về: **5.453 ảnh**, 32 lớp; nhóm tiền xử lý lại (bảng nguồn gốc dữ liệu ở Phụ lục).
- 2.213 ảnh 1622×626 cùng định dạng ảnh Zalo nên được xem là phần từ Zalo (chiếm 41 % số ảnh).
- Nhãn định dạng YOLO; nhãn gốc 32 lớp, ánh xạ sang 27 lớp mô hình nằm trong danh mục lớp của dự án (kèm mã hiệu QCVN, nhóm biển, ý nghĩa). Trong `configs/classes.yaml`, trường ý nghĩa (`meaning`) còn rỗng cả 27 lớp (§12 #20).

**Hình/bảng:**
- **Hình 2.2** — Ảnh mẫu: 3 độ phân giải chính kèm khung nhãn gốc (trên) + mẫu biển cắt từ 12 lớp (dưới), viền màu theo nhóm biển. Ảnh được cắt giữa về tỉ lệ 2:1 để trình bày; chọn tự động theo quy tắc cố định từ tập huấn luyện. Điều cần nhìn: nhiều biển chỉ chiếm vài chục điểm ảnh.

**Ghi chú để bảo vệ:**
- **Nói đúng đóng góp của nhóm.** Câu nói mẫu:
  > "*Theo kho mã của tác giả, dữ liệu gộp từ Kaggle và Zalo AI 2020; nhóm dùng bản xuất 5.453 ảnh trên Roboflow và tiền xử lý lại.*"
- Nếu bị hỏi con số 16.000: đó là số ảnh sau tăng cường của tác giả, không phải bản nhóm dùng.
- **Nhóm không tự quay ảnh, không tự gán toàn bộ nhãn.** Đóng góp của nhóm: kiểm tra, lọc, gom cụm gần trùng, ánh xạ lớp, chia lại, đóng gói, phân tích EDA.
- **Nhãn YOLO:** mỗi dòng `class_id x_c/W y_c/H w/W h/H` (tọa độ tâm và kích thước, chuẩn hóa theo ảnh).
  - Ví dụ ảnh 1000×500, dòng `20 0.5 0.4 0.1 0.2` → lớp id 20, tâm (500, 200), khung 100×100 px.
  - Nhãn detection (lớp + khung) **không đủ** cho OCR (cần bản chép chữ) và tracking (cần video liên tục có định danh).
- **27 lớp (theo `configs/classes.yaml`).** Năm nhóm biển (siêu lớp): **Biển cấm** (đỏ, tròn), **Biển nguy hiểm** (vàng, tam giác), **Biển hiệu lệnh** (xanh, tròn), **Biển chỉ dẫn** (xanh, chữ nhật), **Biển báo khác** (lớp gộp).

| Nhóm | Các lớp |
|---|---|
| Biển cấm | Biển cấm phương tiện · Cấm đi ngược chiều · Cấm đỗ xe · Cấm dừng và đỗ xe · Cấm quay đầu · Cấm rẽ phải · Cấm rẽ trái · Giới hạn chiều cao (đọc số, m) · Giới hạn tốc độ (đọc số, km/h) |
| Biển nguy hiểm | Chỗ ngoặt nguy hiểm · Chú ý chướng ngại vật · Đi chậm · Đường bị thu hẹp · Đường giao nhau · Đường người đi bộ cắt ngang · Giao nhau với đường không ưu tiên · Gồ giảm tốc phía trước · Trẻ em |
| Biển hiệu lệnh | Biển gộp làn đường theo phương tiện · Nơi giao nhau chạy theo vòng xuyến · Phải đi vòng sang bên phải |
| Biển chỉ dẫn | Bến xe buýt · Biển chỉ dẫn hướng đi · Chỗ quay xe · Đường một chiều · Vạch sang đường cho người đi bộ |
| Khác (gộp 6 lớp) | Cấm đi thẳng và rẽ phải · Cấm rẽ trái và phải · Cấm rẽ trái và quay đầu xe · Giao nhau với đường sắt có rào chắn · Giới hạn trọng lượng · Kiểm tra |

#### BC 2.2.2. Kiểm tra, lọc và chia dữ liệu (tr. 29)

**Báo cáo nói gì:**
- Năm bước chuẩn bị (Hình 2.3a):
  1. Kiểm tra toàn bộ 5.453 ảnh, 13.478 nhãn gốc: không có ảnh hỏng định dạng hay khung vượt biên; loại 12 ảnh lỗi nội dung + 55 ảnh còn biển chưa gán nhãn (có danh sách lý do).
  2. Gom ảnh gần trùng bằng pHash 8×8; Hamming ≤ 6 → cùng cụm → **3.889 cụm cảnh**.
  3. Gộp sáu lớp có < 60 cụm vào "Biển báo khác" → 27 lớp.
  4. Chia lại theo cụm 70/15/15, phân tầng theo lớp và độ phân giải, seed 42; cả cụm vào cùng một tập nên test không chứa ảnh gần trùng ảnh train.
  5. Đóng gói phiên bản v1 kèm mã băm và báo cáo chia tập.
- Hình 2.3b: vai trò từng tập. Bảng 2.1: số ảnh, số biển sau chia.

**Hình/bảng:**
- **Hình 2.3** — (a) 5 bước chuẩn bị dữ liệu, (b) vai trò từng tập. Độ rộng thanh tỉ lệ số ảnh (Val, Test nới tối thiểu để đọc nhãn). C là tham số điều chuẩn của SVM: C lớn phạt nặng mẫu train bị phân loại sai (ranh giới phức tạp, dễ quá khớp), C nhỏ cho phép sai một ít để ranh giới đơn giản hơn; C ∈ {1, 10} chọn trên val.
- **Bảng 2.1** — Thống kê chia tập theo cụm:

| | Train | Val | Test | Tổng |
|---|---|---|---|---|
| Số ảnh | 3.707 | 853 | 826 | 5.386 |
| Số biển | 9.450 | 2.009 | 2.017 | 13.476 |
| Tỉ lệ ảnh | 68,8 % | 15,8 % | 15,3 % | 100 % |

  - 53 ảnh không có biển được giữ làm ảnh nền. Tỉ lệ không đúng 70/15/15 vì cụm phải đi nguyên khối.

**Ghi chú để bảo vệ:**
- Tóm tắt năm bước (kèm kết quả):

| Bước | Làm gì | Kết quả |
|---|---|---|
| 1. Kiểm tra | Toàn bộ 5.453 ảnh, 13.478 nhãn gốc, 32 lớp | Không có ảnh hỏng định dạng hay khung vượt biên; loại **67 ảnh** (có danh sách lý do) |
| 2. Gom ảnh gần trùng | pHash 8×8 (64 bit); Hamming ≤ 6 → cùng cụm (nối bắc cầu) | **3.889 cụm cảnh** |
| 3. Gộp lớp hiếm | 6 lớp có < 60 cụm → "Biển báo khác" | 27 lớp |
| 4. Chia theo cụm | 70/15/15, phân tầng theo lớp và độ phân giải, seed 42; cả cụm đi vào một tập | Không ảnh test nào gần trùng ảnh train |
| 5. Đóng gói | Phiên bản v1 + mã băm SHA-256 + báo cáo chia | Tái lập được |

- Chi tiết 67 ảnh bị loại: **12 ảnh lỗi nội dung + 55 ảnh còn biển chưa gán nhãn = 67 ảnh**.
- **Vì sao bỏ bản chia gốc?** Bản gốc có 4 cụm gần trùng vắt qua nhiều tập, và 6/32 lớp không có trong tập kiểm thử.
- **Vì sao không chia ngẫu nhiên từng ảnh?** Hai khung hình liên tiếp của một đoạn đường gần như giống nhau. Nếu một ảnh vào train, ảnh kia vào test, mô hình được "chấm" trên cảnh đã quen → con số đẹp nhưng không nói gì về đường mới.
- **Vai trò của từng tập (phải nói đúng):**
  - **Train:** học tham số YOLO; tạo vùng cắt để học SVM.
  - **Val:** chọn epoch YOLO; chọn C của SVM; học bộ xác minh LightGBM.
  - **Test:** đánh giá cuối. (Báo cáo viết "không tham gia lựa chọn nào" — xem lưu ý ở §12.)

#### BC 2.2.3. Phân tích khám phá dữ liệu (tr. 31)

**Báo cáo nói gì:**
- **Biển rất nhỏ:** cạnh tương đương trung vị **30 px**; **18,3 %** dưới 16 px; **53,7 %** dưới 32 px. Một số lớp có 38–48 % biển dưới 16 px (Cấm đi ngược chiều, Phải đi vòng sang bên phải, Giới hạn chiều cao, Vạch sang đường cho người đi bộ).
- **Bốn độ phân giải:** 960×540 (2.346 ảnh), 1622×626 (2.213 ảnh, nguồn Zalo), 1920×1080 (798 ảnh), 540×960 (29 ảnh). Ảnh 1622×626 có nhiều biển nhỏ ở xa.
- **Mất cân bằng lớp:** nhiều nhất Giới hạn tốc độ (1.705 biển), ít nhất Chỗ quay xe (76 biển) → chênh **22 lần** (trước gộp 55 lần); biển cấm chiếm 57 %.
- **Nhiều biển / ảnh:** trung bình 2,5 biển; 73 ảnh có ≥ 10 biển.

**Hình/bảng:**
- **Hình 2.4** — Phân bố kích thước biển, độ phân giải, số biển/ảnh. Cột đỏ: < 16 px; cam: 16–32 px → biển rất nhỏ.
- **Hình 2.5** — Số biển 27 lớp theo nhóm; trong ngoặc là cạnh tương đương trung vị. Kết luận: mất cân bằng 22 lần.

**Ghi chú để bảo vệ:**
- EDA dẫn tới thiết kế:

| Đặc điểm | Số liệu | Hệ quả thiết kế |
|---|---|---|
| Biển rất nhỏ | Cạnh trung vị 30 px; 18,3 % < 16 px; 53,7 % < 32 px; vài lớp có 38–48 % < 16 px | Phân tích theo kích thước; T3 (1280 px, cắt ô) |
| Bốn độ phân giải | 960×540 (2.346), 1622×626 (2.213, định dạng Zalo), 1920×1080 (798), 540×960 (29) | Phân tầng khi chia; ảnh 1622×626 nhiều biển xa |
| Mất cân bằng | Nhiều nhất Giới hạn tốc độ 1.705 biển; ít nhất Chỗ quay xe 76 biển → chênh 22 lần (trước gộp 55 lần); biển cấm 57 % | Xem chỉ số theo lớp, macro-F1, không chỉ trung bình |
| Nhiều biển / ảnh | TB 2,5 biển; 73 ảnh có ≥ 10 biển | Cần detector, không thể phân loại cả ảnh |
| Không có nhãn chữ, video thật | — | OCR định tính; chưa đo tracking |

#### BC 2.2.4. Dữ liệu chữ và video (tr. 33)

**Báo cáo nói gì:**
- Nhãn lớp + khung bao không đủ đo khả năng đọc: cần bản chép đúng giá trị số và chữ, kể cả dấu tiếng Việt. Dữ liệu đóng băng → **không có nhãn chữ**; đọc chữ chỉ đánh giá **định tính** trên ảnh test.
- Video chỉ để minh họa chức năng theo vết. **Ghép ảnh tĩnh thành video không hợp lệ** để đo độ ổn định nhãn vì cảnh đổi sau mỗi vài khung.

---

### BC 2.3. Kiến trúc tổng thể (tr. 33)

**Báo cáo nói gì:**
- Hình 2.6 là kiến trúc hệ thống chính, dùng chung cho API ảnh, xử lý video nền và webcam. Mỗi khâu gắn nhãn **CV** (xử lý ảnh, đặc trưng thủ công) hoặc **DL** (học sâu); mỗi khâu có cờ bật/tắt trong tệp cấu hình để đo đóng góp riêng.
- Luồng xử lý một khung hình, năm bước:
  1. **Đánh giá chất lượng [CV]:** đo độ sáng, tương phản, độ nét trên ảnh thu nhỏ; chỉ khi chỉ báo vượt ngưỡng mới tăng cường; ảnh tốt đi thẳng.
  2. **Phát hiện và phân loại [DL]:** YOLO11s trả khung bao, lớp, điểm cho 27 lớp.
  3. **Xác minh [CV + DL, tùy chọn]:** LightGBM trên đặc trưng thủ công + ngữ cảnh YOLO; **tắt mặc định** theo kết quả T1.
  4. **Theo vết [CV]:** video — ghép phát hiện qua khung bằng Kalman + Hungarian, bỏ phiếu nhãn theo vết.
  5. **Đọc số, chữ [CV + DL]:** cắt vùng chữ bằng xử lý ảnh, đọc bằng VietOCR, kiểm bằng regex + từ điển; ghép thông tin QCVN của lớp.
- Ảnh tĩnh: các khâu chạy tuần tự. Video: xác minh và đọc chữ chạy **nền** theo từng vết (khi vết mới xuất hiện hoặc sau mỗi 10 khung), không chặn luồng phát hiện.
- Song song có **hệ thống đối chứng** chỉ dùng CV truyền thống (BC 2.6.2); không dùng trong sản phẩm, chỉ để so sánh trên cùng ảnh và cùng tập test (Chương 3).

**Hình/bảng:**
- **Hình 2.6** — Kiến trúc hệ thống (CV xanh lá / DL xanh dương; nét liền = dữ liệu, nét đứt = tùy chọn). Ảnh nhỏ là kết quả trung gian thật trên ảnh test; khâu xác minh vẽ trước theo vết là sơ đồ chức năng (§12 #3).

**Ghi chú để bảo vệ:**
- Sơ đồ — tự vẽ lại được không nhìn tài liệu:

```text
HỆ THỐNG CHÍNH (dùng chung cho API ảnh, video, webcam — src/utci_vision/pipeline.py)

Ảnh / khung hình
  → (1) Đánh giá chất lượng [CV]        đo độ sáng, tương phản, độ nét trên ảnh thu nhỏ 320 px
  → (2) Tăng cường thích nghi [CV]       chỉ khi cần: Gamma + CLAHE / CLAHE / lọc song phương
  → (3) YOLO11s 1280 px [DL]             khung bao + lớp (27) + điểm; ngưỡng 0,25; NMS IoU 0,5
  → (4) Bộ xác minh LightGBM [CV+ML]     TÙY CHỌN, TẮT mặc định
  → (5) Theo vết [CV] (chỉ video)        Kalman + Hungarian theo IoU + bỏ phiếu nhãn
  → (6) Đọc số/chữ [CV + DL]             cắt vùng bằng CV → VietOCR → regex + từ điển
  → Kết quả có cấu trúc + tên tiếng Việt, mã QCVN (tra danh mục lớp) → FastAPI → React

  Ảnh tĩnh: các khâu chạy tuần tự.
  Video/webcam: phát hiện + theo vết mỗi khung; xác minh và OCR chạy NỀN theo từng vết
  (khi vết mới xuất hiện hoặc sau mỗi 10 khung), không chặn luồng phát hiện.

HỆ THỐNG ĐỐI CHỨNG (chỉ CV truyền thống + ML, không dùng mạng nơ-ron)

Ảnh → HSV, ngưỡng đỏ/xanh/vàng → mở/đóng 3×3 → contour → lọc hình dạng (tròn/tam giác/chữ nhật)
    → cắt nới 10 %, resize 32×32 → HOG 324 + histogram HSV 64 = 388 chiều → SVM RBF 28 lớp (27 biển + nền)
```

- **Ghi nhớ:** hệ thống đối chứng **không dùng trong sản phẩm**; nó tồn tại để so sánh hai phương pháp trên cùng ảnh và cùng tập kiểm thử.
- **Cấu hình mặc định (`configs/pipeline.yaml`):**

| Khâu | Mặc định |
|---|---|
| Đánh giá chất lượng | Bật; ảnh thu nhỏ rộng 320 px; ngưỡng tối μV < 0,30; tương phản thấp σL < 0,13; "nhiễu" Laplacian > 4000 |
| Tăng cường | Bật (chỉ áp khi chất lượng yêu cầu); Gamma đích 0,5, kẹp 0,4–3,0; CLAHE clip 2,0 lưới 8×8; song phương d=5, σ=50 |
| YOLO | `imgsz 1280`, `conf 0.25`, `iou 0.5`, FP16 trên GPU; `proposal_conf 0.10` chỉ dùng khi bật xác minh |
| Theo vết | Bật; IoU ghép ≥ 0,3; xác nhận sau 3 lần; xóa sau 15 khung mất dấu; cửa sổ bỏ phiếu 10 |
| Tác vụ nền theo vết | 2 worker; làm mới sau 10 khung |
| Bộ xác minh | **Tắt** |
| OCR | Bật |

---

### BC 2.4. Các phương pháp và mô hình sử dụng (tr. 35)

**Báo cáo nói gì:**
- Bảng 2.2 tổng hợp phương pháp, mô hình, loại và công trình gốc ở từng khâu. Mô hình trung tâm là **YOLO11s** (kiến trúc ở BC 2.4.1); các khâu còn lại ở BC 2.5 và BC 2.6.

**Hình/bảng:**
- **Bảng 2.2** — Các phương pháp và mô hình theo từng khâu (CV: xử lý ảnh và đặc trưng thủ công; DL: học sâu; ML: học máy trên đặc trưng thủ công):

| Khâu | Phương pháp / mô hình | Loại | Công trình gốc |
|---|---|---|---|
| Tăng cường ảnh | Hiệu chỉnh gamma, CLAHE, lọc song phương; chỉ áp khi chỉ báo chất lượng vượt ngưỡng | CV | Zuiderveld 1994 (CLAHE); Tomasi & Manduchi 1998 (song phương) |
| Phát hiện và phân loại | YOLO11s: mạng tích chập phát hiện một giai đoạn, 27 lớp | DL | Redmon 2016 (YOLO); Khanam & Hussain 2024 (YOLO11); Ultralytics |
| Suy luận ảnh lớn (tùy chọn) | Cắt ô chồng lấn theo SAHI | DL | Akyon 2022 (SAHI) |
| Xác minh (tùy chọn) | LightGBM trên HOG, màu HSV, mô men Hu và ngữ cảnh YOLO | CV + ML | Ke 2017 (LightGBM); Dalal & Triggs 2005 (HOG); Hu 1962 |
| Theo vết | Kalman + ghép Hungarian theo IoU (kiểu SORT) | CV | Bewley 2016 (SORT); Kalman 1960; Kuhn 1955 |
| Đọc số, chữ | Cắt vùng chữ bằng xử lý ảnh; VietOCR (VGG + Transformer) | CV + DL | VietOCR (kho mã) |
| Hệ thống đối chứng | Phân đoạn màu HSV, lọc hình dạng, HOG + histogram màu, SVM nhân RBF; SIFT làm đối chứng âm | CV | Maldonado-Bascón 2007; Dalal & Triggs 2005; Cortes & Vapnik 1995 (SVM); Lowe 2004 (SIFT) |

- Tóm tắt từng phương pháp theo khâu (loại — làm gì — chi tiết xem mục):
  - **Đánh giá chất lượng + tăng cường thích nghi** — CV truyền thống. Đo độ sáng, tương phản, độ nét; chỉ khi cần mới áp Gamma / CLAHE / lọc song phương (BC 2.6.1).
  - **YOLO11s** — học sâu, công trình gốc YOLO (Redmon 2016) và YOLO11 (Ultralytics, Khanam & Hussain 2024). Một mạng một giai đoạn tìm và phân loại biển; tinh chỉnh từ COCO (BC 2.4.1, 2.5.1).
  - **Cắt ô SAHI** — tùy chọn, dùng cho ảnh độ phân giải cao (Akyon 2022); recall cao hơn nhưng precision giảm, chậm 2,5 lần (BC 2.5.1).
  - **Bộ xác minh LightGBM** — CV + ML (cây tăng cường, không phải học sâu), tùy chọn, tắt mặc định (BC 2.6.3).
  - **Theo vết Kalman + Hungarian (kiểu SORT)** — CV truyền thống / tối ưu tổ hợp; gắn mã vết và bỏ phiếu nhãn (BC 2.6.4).
  - **VietOCR** — học sâu (VGG-Transformer), pretrained, không fine-tune; vùng chữ cắt bằng CV, hậu xử lý bằng regex + từ điển (BC 2.5.2).
  - **Pipeline đối chứng** — CV + ML (HSV, hình thái học, contour, HOG, histogram màu, SVM; SIFT-BoVW là đối chứng âm) (BC 2.6.2).

**Ghi chú để bảo vệ — Khâu nào là CV, ML, DL? (hay bị hỏi):**

| Khâu | Loại |
|---|---|
| Đánh giá chất lượng, Gamma, CLAHE, song phương | CV truyền thống |
| HSV, hình thái học, contour, đặc trưng hình dạng, HOG, histogram, SIFT | CV truyền thống (trích đặc trưng) |
| SVM, LightGBM, isotonic, PCA | Học máy (ML) |
| Kalman, Hungarian, IoU | CV truyền thống (theo vết) / tối ưu tổ hợp |
| YOLO11s, VietOCR | Học sâu (DL) |
| Regex, từ điển | Luật / hậu xử lý |

- Vì vậy: nhánh đối chứng = "**CV truyền thống kết hợp ML**"; bộ xác minh = "**CV + ML dùng ngữ cảnh detector**".

#### BC 2.4.1. Kiến trúc mạng YOLO11s (tr. 36)

**Báo cáo nói gì:**
- YOLO coi phát hiện là bài toán hồi quy: một mạng dự đoán trực tiếp khung bao và xác suất lớp từ toàn ảnh trong một lần đánh giá (Redmon 2016). YOLO11 do Ultralytics phát hành 2024; theo Khanam & Hussain: ba phần backbone, neck, head; **C3k2 thay C2f**, giữ SPPF, thêm **C2PSA** (chú ý).
- Hình 2.7 vẽ lại kiến trúc theo cấu hình Ultralytics công bố; số kênh và kích thước đo trên mô hình của nhóm (27 lớp, ảnh vào 960×960). Mô hình có **9.438.241 tham số**.
- **Backbone:** Conv (3×3, bước 2, chuẩn hóa theo lô, SiLU) xen **C3k2**; năm lần giảm mẫu tạo ba mức **P3** (bước 8, 120×120), **P4** (bước 16, 60×60), **P5** (bước 32, 30×30).
  - C3k2 theo ý tưởng CSPNet (Wang 2020): chia đôi kênh theo tích chập 1×1 đầu; một nửa giữ nguyên, nửa còn lại qua chuỗi Bottleneck (hai tích chập 3×3 có nối tắt), rồi ghép → giảm gradient trùng lặp và tính toán. Ở tầng 6, 8, 22 khối bên trong là C3k.
  - **SPPF:** ba lần gộp cực đại 5×5 nối tiếp, ghép bốn nhánh; biến thể nhanh của SPP (He 2015) để tổng hợp ngữ cảnh nhiều phạm vi.
  - **C2PSA:** khối chú ý một phần (PSA) của YOLOv10 đặt ở P5; chia đôi kênh, một nửa qua tự chú ý đa đầu + mạng truyền thẳng. Theo nhóm tác giả YOLOv10, cách này bổ sung quan hệ toàn cục với chi phí thấp. Ở mô hình nhóm: 4 đầu chú ý trên 256 kênh.
- **Neck:** nhánh trên xuống theo **FPN** (Lin 2017; tầng 11–16) phóng P5 ghép với P4, P3; nhánh dưới lên theo **PANet** (Liu 2018; tầng 17–22) giảm mẫu và ghép ngược — theo tác giả PANet, rút ngắn đường đi thông tin định vị. YOLO11 ghép theo kênh (Concat) rồi trộn bằng C3k2 (FPN gốc cộng đặc trưng). P3 "nhiều khả năng" đóng vai trò lớn nhất với biển nhỏ vì phần lớn biển < 32 px.
- **Head (Detect):** hai nhánh tách riêng ở mỗi mức P3, P4, P5.
  - Nhánh hộp dự đoán khoảng cách từ điểm lưới tới bốn cạnh khung, **không dùng hộp neo**; theo Generalized Focal Loss (Li 2020) mỗi khoảng cách là phân bố rời rạc 16 mức, giải mã bằng kỳ vọng.
  - Nhánh lớp cho 27 điểm qua sigmoid.
  - Ở 960 px: 120² + 60² + 30² = **18.900 vị trí dự đoán**; khung trùng lọc bằng NMS.
- **Gán mẫu dương TAL** (TOOD, Feng 2021): độ đo căn chỉnh t = s^α · u^β (s điểm lớp, u IoU khung dự đoán–thật); k = 10 vị trí có t lớn nhất làm mẫu dương; α = 0,5, β = 6.
- **Hàm mất mát** (`eq:yolo_loss`): L = 7,5·L_CIoU + 0,5·L_BCE + 1,5·L_DFL. L_BCE: entropy chéo nhị phân cho điểm lớp; L_DFL: Distribution Focal Loss cho phân bố khoảng cách; L_CIoU (Zheng 2020): IoU đầy đủ, xét diện tích chồng lấn, khoảng cách tâm, tỉ lệ khung. Trọng số là mặc định thư viện, nhóm không đổi.

**Hình/bảng:**
- **Hình 2.7** — Kiến trúc YOLO11s: backbone (a), neck FPN + PAN (b), head P3/P4/P5 (c); kích thước đo ở 960 px. Số trước tên khối là chỉ số tầng; dòng dưới là kích thước ra (kênh × cao × rộng). Khi suy luận 1280 px, số kênh giữ nguyên, chỉ đổi cao/rộng. Điều cần nhìn: P3 120×120 dành cho biển nhỏ; 9,44 triệu tham số.

**Ghi chú để bảo vệ:**
- Kiến trúc (báo cáo: Mục 2.4.1, Hình 2.7, Bảng 2.2): ảnh vào 960×960; **9.438.241 tham số**, 27 lớp; ba phần backbone, neck, head.
- Các câu nhận định:
  - "Thêm quan hệ toàn cục với chi phí thấp" là nhận định **của nhóm tác giả YOLOv10**; báo cáo ghi rõ như vậy.
  - "Rút ngắn đường đi thông tin định vị" là nhận định của tác giả PANet.
  - Báo cáo viết P3 "**nhiều khả năng**" đóng vai trò lớn nhất với biển nhỏ: đó là lập luận, nhóm **chưa đo riêng từng mức**.
- Trọng số loss mặc định thư viện, khớp `configs/yolo.yaml` (không ghi đè `box`, `cls`, `dfl`).
- Suy luận 1280 px giữ nguyên số kênh, chỉ đổi chiều cao/rộng bản đồ đặc trưng.

---

### BC 2.5. Phương pháp học sâu (tr. 38)

#### BC 2.5.1. Huấn luyện mô hình YOLO11s (tr. 38)

**Báo cáo nói gì:**
- Chọn YOLO11s của Ultralytics, khởi tạo từ trọng số COCO (Lin 2014) rồi **tinh chỉnh toàn bộ mạng** trên tập train. Một mô hình làm cả định vị và phân loại → không cần mạng phân loại biển riêng.
- Bảng 2.3 là cấu hình lần huấn luyện được chọn.
- **Huấn luyện 960 px, suy luận 1280 px:** phóng ảnh làm biển nhỏ chiếm nhiều điểm ảnh hơn trên bản đồ đặc trưng, không cần huấn luyện lại; T3 cho thấy tăng recall biển nhỏ mà không giảm precision.
- Tùy chọn cắt ô 640×640 chồng lấn theo ý tưởng SAHI cho ảnh độ phân giải cao.

**Hình/bảng:**
- **Bảng 2.3** — Cấu hình huấn luyện và suy luận YOLO11s:

| Cấu hình huấn luyện | Giá trị |
|---|---|
| Kích thước ảnh | 960 px (cạnh dài), giữ tỉ lệ, đệm |
| Epoch / batch | 80 / 8 |
| Tối ưu | AdamW, lr 0,001, cosine, 3 epoch warm-up |
| Tăng cường dữ liệu | mosaic 1,0; **mixup 0,1**; **copy-paste 0,1**; HSV; scale 0,5; **tắt lật ngang**; **tắt mosaic 15 epoch cuối** (chi tiết: ghi chú 1 dưới bảng) |
| Dừng sớm | `patience 25` (không kích hoạt: chạy đủ 80 epoch) |
| Chọn trọng số | Epoch có mAP@50:95 cao nhất trên **val** |
| Môi trường | Colab Tesla T4, Ultralytics 8.4.183, 2 giờ 52 phút; một lần chạy, seed 42 |
| Suy luận | 1280 px, ngưỡng 0,25, NMS IoU 0,5, FP16 |

**Ghi chú để bảo vệ:**
- **Vì sao YOLO11s:** một mô hình làm cả định vị lẫn phân loại; một giai đoạn, nhanh, hợp ảnh/video; biến thể "s" nhỏ, vừa GPU tầm trung; có trọng số pretrained COCO. **Không** nói "tốt nhất": nhóm chưa so có kiểm soát n/s/m hay các họ detector khác.
- **Fine-tune:** khởi tạo từ COCO rồi cập nhật **toàn bộ mạng** trên dữ liệu 27 lớp. Không train từ đầu.
- **Ghi chú về ô "Tăng cường dữ liệu":**
  1. Báo cáo (**Bảng 2.3**, `tab:ch2_detector_config`) ghi "mặc định thư viện"; giá trị **thực tế** lấy từ `configs/yolo.yaml` tại commit huấn luyện `4182dbb`.
  2. Giá trị thực tế: mosaic 1,0; **mixup 0,1** và **copy-paste 0,1** (thư viện mặc định là 0); HSV (h 0,015 / s 0,7 / v 0,4); scale 0,5.
  3. **Tắt lật ngang** vì biển trái/phải đổi nghĩa.
  4. **Tắt mosaic 15 epoch cuối.**
  5. Xem §12 #17.
- **Train 960 mà suy luận 1280 có mâu thuẫn không?** Không. Cùng trọng số; phóng ảnh làm biển nhỏ chiếm nhiều ô hơn trên bản đồ đặc trưng.
  - Nội suy **không tạo thêm chi tiết**, chỉ giúp mạng khai thác tín hiệu sẵn có. Kiểm chứng bằng T3, không suy ra "càng to càng tốt" (biển ≥ 64 px giảm nhẹ 0,976 → 0,958).
- **NMS:** nhiều khung cùng chỉ một biển → giữ khung điểm cao, bỏ khung trùng (IoU > 0,5).
- **Cắt ô 640 (kiểu SAHI):** tùy chọn; recall cao hơn nhưng mất ngữ cảnh, lỗi mép ô, precision giảm, chậm 2,5 lần.

#### BC 2.5.2. Đọc chữ và giá trị số (tr. 39)

**Báo cáo nói gì:**
- OCR gồm tìm vùng chữ + nhận dạng nội dung (Hình 2.8). Hệ thống tách hai bước: vùng chữ cắt bằng xử lý ảnh [CV]; nội dung đọc bằng **VietOCR** cấu hình VGG-Transformer (VGG trích đặc trưng, Transformer giải mã) [DL].
- **Số (tốc độ, chiều cao):** cắt đĩa trong viền đỏ (78 % đường kính), phóng 3 lần, yêu cầu chiều cao vùng ≥ 40 px.
- **Chữ / biển phụ:** tìm tấm chữ nhật sáng phía dưới biển chính (vùng tìm cao 1,2 lần biển), tách dòng bằng chiếu histogram theo hàng, CLAHE, chỉnh nghiêng.
- **Hậu xử lý:** regex tách số + đơn vị; tốc độ thuộc danh sách hợp lệ 5–120 km/h; chiều cao 1,5–6 m; chữ so với từ điển bằng độ tương đồng chuỗi ≥ 80/100; dòng có độ tin cậy VietOCR < 0,75 bị bỏ.
- Lưu cả chuỗi gốc và chuỗi đã xử lý. Quy tắc sửa **không "đoán"**: nếu ảnh chưa phân biệt được 50 và 60, danh sách giá trị hợp lệ không đủ căn cứ → để trống.
- Video: vùng đọc chọn từ khung có tích (diện tích × độ nét) lớn nhất của vết.

**Hình/bảng:**
- **Hình 2.8** — Kiến trúc OCR cơ bản: tìm vùng chữ → nhận dạng.

**Ghi chú để bảo vệ:**
- **Vì sao phải cắt vùng trước?** VietOCR cần nhìn một dòng chữ/số, không phải cả ảnh đường phố.
- Cấu hình VietOCR: VGG-Transformer, **pretrained, không fine-tune**; nếu vùng chiều cao < 40 px thì chờ khung gần hơn.
- **Nguyên tắc "không đoán":** 50 và 60 đều hợp lệ → nếu ảnh không phân biệt được thì để trống. Không dùng tên lớp để tự điền số.
- **Giới hạn:** **chưa có nhãn chữ** → không có CER, không có tỉ lệ khớp toàn chuỗi. Các ví dụ đọc đúng "40 km/h", "60 km/h", "2,0 m" là **định tính**.

---

### BC 2.6. Phương pháp thị giác máy tính truyền thống (tr. 40)

#### BC 2.6.1. Đánh giá chất lượng và tăng cường ảnh thích nghi (tr. 40)

**Báo cáo nói gì:**
- Ảnh thu nhỏ về rộng 320 px, đo 3 chỉ báo: μV (độ sáng trung bình kênh V của HSV), σL (độ lệch chuẩn kênh L của Lab), phương sai Laplacian trên ảnh xám. Tập phép tăng cường (`eq:enhance_rule`, lấy hợp các điều kiện thỏa):
  - μV < 0,30 → **Gamma + CLAHE**
  - σL < 0,13 → **CLAHE**
  - phương sai Laplacian > 4000 → **lọc song phương**
  - Không thỏa điều kiện nào → giữ nguyên ảnh.
- Ngưỡng chọn từ thống kê dữ liệu ở Sprint 1, trước khi có tập test của các thí nghiệm.
- **Gamma tự động** (`eq:gamma`): γ = clip(ln μV / ln 0,5; 0,4; 3,0); I' = 255·(I/255)^(1/γ). Ảnh tối (μV < 0,5) → γ > 1 → số mũ 1/γ < 1 → ảnh sáng lên.
- **CLAHE** (Zuiderveld 1994): trên kênh L của Lab, clip 2,0, lưới 8×8 — tăng tương phản cục bộ mà không làm lệch màu đỏ/xanh/vàng của biển.
- **Lọc song phương** (Tomasi & Manduchi 1998): đường kính 5, σ màu = σ không gian = 50; giảm nhiễu, giữ biên.
- Thiết kế "chỉ tăng cường khi cần" xuất phát từ quan sát rằng áp mọi phép cho mọi ảnh có thể làm hại ảnh tốt hoặc ảnh nhiễu; **T4 kiểm chứng** (BC 3.4).

**Ghi chú để bảo vệ:**
- **Vấn đề:** ảnh tối/tương phản thấp làm mất tín hiệu biển; nhưng xử lý mạnh mọi ảnh lại làm hại ảnh tốt hoặc ảnh nhiễu.
- **Đầu vào:** ảnh màu, thu nhỏ rộng 320 px để đo nhanh. **Đầu ra:** chỉ số chất lượng + ảnh (đã xử lý hoặc nguyên).
- **Gamma:** nói "đưa độ sáng về **gần** 0,5", không nói "bằng đúng 0,5".
- **CLAHE:** cân bằng histogram **cục bộ** theo ô 8×8, có giới hạn tương phản (clip 2,0) để không khuếch đại quá; áp trên kênh L để hạn chế làm lệch màu.
- **Lọc song phương:** làm mịn vùng giống nhau, giữ biên.
- **Bằng chứng:** T4 — ảnh rất tối 0,686 → 0,822; "luôn CLAHE" làm hại ảnh nhiễu (0,799 → 0,706) còn chế độ thích nghi thì không.
- **Giới hạn:**
  - Ngưỡng tối bỏ sót 20–32 % ảnh đã làm tối.
  - Laplacian không phân biệt nhiễu với tán lá/chữ → lọc song phương chưa kích hoạt trong T4, **chưa có bằng chứng khử nhiễu**.
  - Ảnh tối là giả lập, không phải ảnh đêm thật.
  - Ngưỡng chọn từ thống kê Sprint 1, chưa chọn lại trên val.
- Mã liên quan: `needed_ops` + `auto_gamma` trong `enhance.py` (Phụ lục có đoạn mã rút gọn; nếu bị hỏi, đọc theo thứ tự điều kiện như bảng quy tắc trên).

#### BC 2.6.2. Pipeline đối chứng: màu, hình dạng, HOG và SVM (tr. 41)

**Báo cáo nói gì:**
- Pipeline giải toàn bộ bài toán phát hiện + phân loại **không dùng mạng nơ-ron** (Hình 2.9), kế thừa hướng màu–hình dạng kinh điển (Escalera 1997; Maldonado-Bascón 2007) và HOG (Dalal & Triggs 2005).
- **Phân đoạn màu:** chuyển HSV, lấy ngưỡng ba màu quy chuẩn: đỏ (hai dải H ∈ [0,10] ∪ [160,179] vì đỏ nằm ở hai đầu vòng màu; S ≥ 70, V ≥ 50), xanh H ∈ [95,130], vàng H ∈ [15,35]. Mỗi mặt nạ mở rồi đóng với phần tử 3×3.
- **Ứng viên theo hình dạng:** đường bao ngoài diện tích từ 60 px² đến 25 % ảnh; tính tỉ lệ khung a = w/h, số đỉnh k (xấp xỉ đa giác sai số 0,04 chu vi), độ đặc ρ = A/A_bao-lồi, độ tròn bao lồi C_hull = 4πA_hull/P_hull² (`eq:hull_circularity`). Viền đỏ biển cấm là vòng rỗng → dùng bao lồi.
  - **Tròn:** 0,6 ≤ a ≤ 1,6 và C_hull ≥ 0,75.
  - **Tam giác:** đỏ/vàng, k = 3, 0,7 ≤ a ≤ 1,5, ρ > 0,6.
  - **Chữ nhật:** xanh, 4 ≤ k ≤ 6, 0,5 ≤ a ≤ 3, ρ > 0,8.
  - Ứng viên trùng loại bằng NMS (IoU 0,3); loại mảnh màu nằm trong biển lớn hơn.
- **Đặc trưng thủ công:** cắt nới 10 % mỗi phía, về 32×32. **HOG** trên ảnh xám 9 hướng, ô 8×8, khối 2×2 → **324** chiều; **histogram HSV** 16×4 (16 sắc độ, 4 bão hòa) chuẩn hóa tổng 1 → **64** chiều; ghép **388**. HOG bỏ màu, màu là thông tin quy chuẩn → bổ sung nhau.
- **SVM:** RBF (Cortes & Vapnik 1995) sau chuẩn hóa đặc trưng, **28 lớp = 27 biển + 1 nền**. Mẫu nền là ứng viên màu–hình dạng trên ảnh train không trùng biển thật nào (IoU < 0,1) → loại vùng giả như áo, xe, mái tôn. Train 15.449 mẫu (6.000 nền), trọng số lớp cân bằng; C ∈ {1, 10} chọn trên val (3.509 mẫu) → **C = 10**; ứng viên xác suất < 0,30 không hiển thị.
- **SIFT + túi từ thị giác (đối chứng âm):** SIFT (Lowe 2004) trên vùng 64×64, từ điển 256 từ bằng k-means MiniBatch, histogram từ → cùng SVM. Biển ít kết cấu → dự kiến kém HOG; E8 kiểm chứng.

**Hình/bảng:**
- **Hình 2.9** — Pipeline CV đối chứng: HSV → ứng viên hình dạng → HOG + HSV → SVM có lớp nền.
- **Hình 2.10** — Các bước CV truyền thống trên ảnh test. Vùng (d) đầu tiên: **áo đỏ bị nhận nhầm "Cấm đỗ xe", xác suất 0,50** — báo động giả điển hình của hướng màu–hình dạng.

**Ghi chú để bảo vệ:**
- Theo từng bước (kèm lưu ý):
  - **Phân đoạn màu HSV:** mặt nạ màu **chưa phải** kết quả nhận diện; áo đỏ cũng lọt.
  - **Hình thái học:** mở xóa đốm nhỏ; đóng nối viền đứt.
  - **Ứng viên theo hình dạng:** viền đỏ biển cấm là vòng rỗng → dùng bao lồi.
  - **Quy tắc hình:** NMS IoU 0,3; loại mảnh màu nằm trong biển lớn.
  - **Đặc trưng:** HOG trên ảnh xám bỏ màu; màu là thông tin quy chuẩn → bổ sung nhau.
  - **SVM:** lớp nền lấy từ ứng viên trên ảnh train có IoU < 0,1 với biển thật; **không** nói "nhận 28 loại biển".
  - **SIFT-BoVW:** dự kiến kém vì biển ít kết cấu → E8 xác nhận.
- Kết quả SVM trên val (12/11): accuracy biển 0,880, nhận đúng nền 0,971 (nguồn: `docs/models.md`, handover 12/11; báo cáo không nêu số này).
- Mã liên quan: đoạn lọc hình dạng trong `traditional.py` (Phụ lục có đoạn mã rút gọn; nếu bị hỏi, đọc theo thứ tự điều kiện như bảng quy tắc hình trên).

#### BC 2.6.3. Bộ xác minh (tr. 43)

**Báo cáo nói gì:**
- Bộ xác minh đánh giá lại phát hiện YOLO bằng đặc trưng thủ công của vùng đó (`eq:verifier_problem`): z_j = φ(I, b_j, c_j, s_j^det), q_j = g_ψ(z_j).
- Vector z gồm ngữ cảnh YOLO (điểm, lớp, kích thước, vị trí), tỉ lệ màu HSV, đặc trưng hình học, **bảy moment Hu** (Hu 1962), HOG giảm chiều bằng PCA (16 thành phần).
- g_ψ là **LightGBM** (Ke 2017): 400 cây, lr 0,05, 31 lá, cân bằng lớp + **hiệu chỉnh xác suất isotonic**.
- Nhãn huấn luyện: phát hiện YOLO trên **val** ở ngưỡng thấp 0,10; đúng lớp và IoU ≥ 0,5 với một biển thật → dương, còn lại → âm.
- T1: bộ xác minh **không vượt** điểm tin cậy của YOLO → **tắt mặc định** (BC 3.6).

**Ghi chú để bảo vệ:**
- **Ý tưởng:** đánh giá lại từng phát hiện của YOLO bằng đặc trưng thủ công để loại báo nhầm. **Không** tìm lại biển YOLO bỏ sót.
- Vẫn bật được trên giao diện khi muốn ít báo nhầm hơn.
- **Gọi đúng tên:** LightGBM là **học máy (cây tăng cường)**, không phải học sâu. Báo cáo gắn nhãn "[CV + DL]" vì có ngữ cảnh YOLO — khi nói, dùng "**CV + ML, có ngữ cảnh từ YOLO**" (§12).

#### BC 2.6.4. Theo vết và tổng hợp nhãn (tr. 43)

**Báo cáo nói gì:**
- Theo vết kiểu **SORT** (Bewley 2016). **Kalman** (1960) ước lượng trạng thái **8 chiều** (SORT gốc 7 chiều với tỉ lệ khung cố định): tâm (cx, cy), kích thước (w, h) và vận tốc thay đổi của bốn đại lượng này trên ảnh; bước dự đoán ước lượng vị trí khung sau, bước cập nhật kết hợp dự đoán với phát hiện mới.
- Ghép phát hiện mới với vết bằng **Hungarian** (Kuhn 1955) sao cho tổng IoU lớn nhất; cặp IoU < 0,3 bị loại.
- Vết xác nhận sau **3** lần quan sát; xóa sau **15** khung không xuất hiện lại.
- Nhãn hiển thị = lớp có tổng điểm lớn nhất trong cửa sổ **10** quan sát gần nhất → giảm nhãn nhảy do mờ/che khuất. Cửa sổ dài ổn định hơn nhưng chậm sửa nhãn sai.
- Các đại lượng Kalman mô tả chuyển động biểu kiến trên ảnh, không phải tốc độ hay khoảng cách vật lý.

**Ghi chú để bảo vệ:**
- **Vấn đề:** cùng một biển xuất hiện ở nhiều khung; nhãn có thể "nhảy" giữa các khung do mờ.
- Các bước:
  1. Kalman dự đoán khung ở khung hình sau.
  2. Tính IoU giữa khung dự đoán và phát hiện mới.
  3. Hungarian ghép một–một sao cho tổng IoU lớn nhất; cặp IoU < 0,3 bị loại.
  4. Vết xác nhận sau 3 lần quan sát; xóa sau 15 khung mất dấu.
  5. Nhãn hiển thị = lớp có tổng điểm lớn nhất trong 10 quan sát gần nhất (bỏ phiếu có trọng số).
- **Đầu ra:** mã vết ổn định + nhãn đã bỏ phiếu; OCR chọn khung có (diện tích × độ nét) lớn nhất của vết.
- **Giới hạn:**
  - Kalman mô tả **chuyển động biểu kiến trên ảnh**, không đo tốc độ xe.
  - **Chưa đo** mức giảm "nhảy nhãn" vì chưa có video đường phố thật (công cụ `evaluate.py flicker` đã có).
  - Ghép ảnh tĩnh thành video **không hợp lệ** để đo.

---

### BC 2.7. Tổ chức huấn luyện và đánh giá (tr. 44)

#### BC 2.7.1. Huấn luyện riêng từng mô hình (tr. 44)

**Báo cáo nói gì:**
- Bốn mô hình huấn luyện riêng, dữ liệu và mục tiêu khác nhau (Hình 2.3b): YOLO11s trên ảnh train; SVM đối chứng trên vùng cắt từ ảnh train; bộ xác minh trên phát hiện YOLO ở val; VietOCR dùng trọng số huấn luyện trước, không tinh chỉnh.
- Mỗi lần huấn luyện/đánh giá ghi vào **sổ đăng ký thí nghiệm** (mã thí nghiệm, commit, cấu hình, môi trường, kết quả) để mọi con số ở Chương 3 truy được về một lần chạy.

**Ghi chú để bảo vệ — ai học trên tập nào:**

| Mô hình | Học trên | Chọn tham số trên |
|---|---|---|
| YOLO11s | Train | Val (chọn epoch) |
| SVM đối chứng | Vùng cắt từ train (9.449 vùng biển + nền) | Val (chọn C) |
| LightGBM xác minh | Phát hiện YOLO trên val | — (đánh giá trên test) |
| VietOCR | Không huấn luyện (pretrained) | — |

- Mọi lần chạy được ghi vào `experiments/registry.csv` (mã thí nghiệm, commit, cấu hình, môi trường, kết quả).

#### BC 2.7.2. Các chỉ số đánh giá phát hiện biển báo (tr. 44)

**Báo cáo nói gì:**
- **IoU** = |B_p ∩ B_g| / |B_p ∪ B_g| (`eq:iou`).
- Tại một ngưỡng điểm và IoU: đúng lớp + khớp một nhãn thật chưa ghép → **TP**; sai lớp, không khớp hoặc trùng lặp → **FP**; biển thật chưa được phát hiện → **FN**. P = TP/(TP+FP), R = TP/(TP+FN), F1 = 2PR/(P+R) (`eq:precision_recall`).
- Đổi ngưỡng điểm → đường precision–recall; **AP** tóm tắt đường này cho một lớp, **mAP** = trung bình AP của C lớp. mAP@50 dùng IoU 0,5; mAP@50:95 trung bình 10 ngưỡng 0,50–0,95 → đòi khung khớp chặt hơn (`eq:map`).

**Ghi chú để bảo vệ — độ đo, ví dụ tính tay (ai cũng phải tự làm được):**
- **IoU = diện tích giao / diện tích hợp.** Hai khung cùng diện tích 100, giao 60 → hợp = 100 + 100 − 60 = 140 → IoU ≈ 0,429 < 0,5 → không khớp.
- **TP / FP / FN:** đúng lớp và khớp một nhãn chưa ghép → TP; sai lớp, không khớp hoặc trùng → FP; biển thật chưa được phát hiện đúng → FN. Khung đúng vị trí nhưng **sai lớp** → không phải TP (thường tạo 1 FP và 1 FN).
- **Ví dụ:** 10 biển thật, hệ thống trả 12 khung, 8 khung khớp đúng → TP = 8, FP = 4, FN = 2. P = 8/12 ≈ 0,667 · R = 8/10 = 0,8 · F1 = 2PR/(P+R) ≈ 0,727.
- **Precision:** trong những gì báo ra, bao nhiêu đúng. **Recall:** trong các biển thật, tìm đúng bao nhiêu.
- **AP:** tóm tắt đường precision–recall của một lớp; **mAP** = trung bình AP các lớp.
  - mAP@50 dùng IoU 0,5; mAP@50:95 trung bình 10 ngưỡng IoU 0,50–0,95 (đòi khung khớp chặt hơn).
  - **mAP 0,905 không có nghĩa "đúng 90,5 % biển".**
- **Accuracy** (chỉ dùng cho phân loại vùng cắt, E8) = số vùng đúng / số vùng. **Macro-F1** = trung bình F1 từng lớp (lớp hiếm nặng ngang lớp phổ biến).
- **Ba ngưỡng IoU khác nhau, đừng lẫn:** 0,5 để chấm detection · 0,5 cho NMS · 0,3 để ghép vết.
- **Confidence 0,9 không có nghĩa đúng 90 %.** Đó là điểm của mô hình, chưa được hiệu chỉnh thành xác suất.

#### BC 2.7.3. Giao thức đánh giá (tr. 44)

**Báo cáo nói gì:**
- Giao thức cố định cho mọi thí nghiệm:
  - **Điểm vận hành:** P, R, F1 tại ngưỡng hiển thị **0,25**, **đúng lớp** và **IoU ≥ 0,5**. Precision ở ngưỡng tối ưu F1 của thư viện không phải thứ người dùng thấy. Ma trận nhầm lẫn mặc định của Ultralytics 8.4 ghép cả dự đoán điểm 0,001 → không dùng làm bằng chứng.
  - **Theo kích thước và theo lớp:** 4 nhóm < 16, 16–32, 32–64, ≥ 64 px; recall từng lớp (giá trị trung bình che điểm yếu ở biển nhỏ và lớp hiếm).
  - **Khoảng tin cậy:** CI 95 % bootstrap theo ảnh 500–2.000 lần (ghép cặp khi so hai cấu hình trên cùng ảnh); Wilson cho tỉ lệ theo lớp. Hai cấu hình chỉ khác nhau khi CI của hiệu **không chứa 0**.
  - **Mức tương đồng với train:** chia ảnh test theo khoảng cách pHash tới ảnh train gần nhất (≤ 10, 11–14, ≥ 15 bit); nhóm "khác train" gần ước lượng ảnh mới hơn — thay cho tập ngoài phân phối mà đề tài không có.
  - **Ảnh xấu giả lập:** tối I' = 255(I/255)^γ với γ 2,5 / 3,5; nhiễu Gauss σ 15; mờ chuyển động ngang nhân 9 px.
  - **Tốc độ:** ghi phần cứng, kích thước ảnh, các khâu được tính.

#### BC 2.7.4. Các thí nghiệm (tr. 45)

**Báo cáo nói gì:**
- Bảng 2.4 liệt kê thí nghiệm, câu hỏi và mục trình bày kết quả (S1 → BC 3.2; T0/T1 → BC 3.6; T3 → BC 3.3; T4/E4 → BC 3.4; E8 → BC 3.5; E1/E2 → BC 3.7).

**Hình/bảng:**
- **Bảng 2.4** — Danh sách thí nghiệm (`tab:experiments`):

| Mã | Câu hỏi | Thiết kế |
|---|---|---|
| S1 | YOLO11s học tốt đến đâu trên dữ liệu cùng nguồn? | Huấn luyện 960 px; mAP, CI, theo lớp, kích thước, tương đồng |
| T0, T1 | Đặc trưng thủ công có giúp loại phát hiện sai của YOLO? | Ablation tập đặc trưng bộ xác minh; P ở cùng recall |
| T3 | Tăng recall biển nhỏ mà không huấn luyện lại? | Suy luận 960 / 1280 / cắt ô 640 |
| T4, E4 | Tăng cường thích nghi có giúp khi ảnh xấu? | Tối, nhiễu, mờ; không xử lý / thích nghi / luôn áp |
| E8 | Đặc trưng thủ công + SVM so với YOLO ở phân loại? | Cùng 2.017 biển; theo kích thước; ghép cặp |
| E1, E2 | Hệ thống mặc định đạt bao nhiêu; mỗi khâu đóng góp gì? | Cấu hình mặc định; ablation từng khâu |

**Ghi chú để bảo vệ:**
- (E5 = OCR, E6 = ổn định nhãn video: **chưa đo** định lượng.)

#### BC 2.7.5. Đánh giá đọc chữ, tốc độ và độ ổn định (tr. 46)

**Báo cáo nói gì:**
- Đọc chữ nên đo bằng **CER = (S + D + I)/N** (S, D, I: số phép thay, xóa, chèn; N: độ dài chuỗi tham chiếu) và tỉ lệ khớp hoàn toàn. Không có nhãn chữ → **chỉ đánh giá định tính**.
- **FPS = n/T** và độ trễ từ lúc nhận ảnh đến lúc có kết quả đo riêng cho khâu phát hiện, cho API ảnh và cho luồng WebSocket.
- Video: độ ổn định nhãn = tỉ lệ khung hình mà nhãn hiển thị của cùng một vết bị đổi; công cụ đo đã có nhưng **chưa có video đường phố thật để đo**.

**Ghi chú để bảo vệ:**
- **CER** = (S + D + I)/N. Ví dụ "40" đọc thành "60" → CER = 1/2 = 0,5. **Chưa tính được** vì không có nhãn chữ.
- **FPS** = số khung / thời gian. FPS detector ≠ thời gian API có OCR ≠ FPS webcam đầu cuối.

---

### Hình và bảng của Chương 2

**Hình** (số theo PDF 98 trang; in bản cũ thì số lệch — xem bảng đổi số ở Phụ lục nhật ký). Trả lời theo mẫu: hình/bảng trình bày gì → điểm cần nhìn → kết luận.

| Số | Nội dung | Điểm cần nhìn / kết luận | Xem lại |
|---|---|---|---|
| 2.1 | Minh họa bài toán nhận diện | Khung + lớp + giá trị đọc được | BC 2.1.1 |
| **2.2** | Ảnh mẫu: 3 độ phân giải kèm khung nhãn gốc + mẫu biển 12 lớp, viền màu theo nhóm | Nhiều biển chỉ vài chục điểm ảnh | BC 2.2.1 |
| 2.3 | (a) 5 bước chuẩn bị dữ liệu, (b) vai trò từng tập | Thanh tỉ lệ số ảnh; C ∈ {1, 10} chọn trên val | BC 2.2.2 |
| 2.4 | Phân bố kích thước, độ phân giải, số biển/ảnh | Cột đỏ < 16 px, cam 16–32 px → biển rất nhỏ | BC 2.2.3 |
| 2.5 | Số biển 27 lớp theo nhóm; trong ngoặc cạnh trung vị | Mất cân bằng 22 lần | BC 2.2.3 |
| 2.6 | **Kiến trúc hệ thống** (CV xanh lá / DL xanh dương; liền = dữ liệu, đứt = tùy chọn) | Ảnh nhỏ là kết quả trung gian thật trên ảnh test; xác minh vẽ trước theo vết là sơ đồ chức năng | BC 2.3, §12 #3 |
| **2.7** | **Kiến trúc YOLO11s**: backbone (a), neck FPN + PAN (b), head P3/P4/P5 (c); kích thước đo ở 960 px | P3 120×120 dành cho biển nhỏ; 9,44 triệu tham số | BC 2.4.1 |
| 2.8 | Kiến trúc OCR cơ bản | Tìm vùng chữ → nhận dạng | BC 2.5.2 |
| 2.9 | **Pipeline CV đối chứng** | HSV → ứng viên hình dạng → HOG + HSV → SVM có lớp nền | BC 2.6.2 |
| 2.10 | Các bước CV truyền thống trên ảnh test | Vùng (d) đầu tiên: **áo đỏ bị nhận nhầm "Cấm đỗ xe", xác suất 0,50** — báo động giả điển hình | BC 2.6.2 |

**Bảng**

| Số | Nội dung | Xem lại |
|---|---|---|
| 2.1 | Thống kê chia tập theo cụm | BC 2.2.2 |
| **2.2** | Các phương pháp và mô hình theo từng khâu (loại CV/DL/ML, công trình gốc) | BC 2.4 |
| 2.3 | Cấu hình huấn luyện và suy luận YOLO11s | BC 2.5.1 |
| 2.4 | Danh sách thí nghiệm | BC 2.7.4 |

- Phụ lục có thêm 2 đoạn mã lõi (rút gọn): `needed_ops` + `auto_gamma` trong `enhance.py` (quy tắc BC 2.6.1) và đoạn lọc hình dạng trong `traditional.py` (quy tắc BC 2.6.2). Nếu bị hỏi, đọc theo thứ tự điều kiện như hai bảng quy tắc đó.

## BC Chương 3. Kết quả thực hiện (tr. 47)

**Báo cáo nói gì:**
- Chương trình bày thiết lập, kết quả YOLO11s, biển nhỏ, ảnh xấu, so sánh CV truyền thống với DL, bộ xác minh, hệ thống đầy đủ, tốc độ, demo, thảo luận.
- Mọi con số tính bằng script từ các lần chạy trong sổ đăng ký thí nghiệm; biểu đồ sinh tự động từ cùng tệp số liệu, không chép tay.
- Trừ khi ghi khác: tập test **826 ảnh, 2.017 biển**, giao thức ở BC 2.7.3.

**Ghi chú để bảo vệ:**
- Hình/bảng của chương: xem "Hình và bảng của Chương 3" ở cuối chương.

### BC 3.1. Thiết lập thực nghiệm (tr. 47)

**Báo cáo nói gì:**
- YOLO11s huấn luyện một lần (seed 42) trên Google Colab; mọi đánh giá và đo tốc độ chạy trên máy cá nhân của nhóm.
- Bảng 3.1 (môi trường): Colab GPU Tesla T4, Python 3.13, PyTorch 2.11 + CUDA 13.0, Ultralytics 8.4.183; đánh giá trên RTX 4060 Laptop, PyTorch + CUDA 12.6.
- Triển khai: Docker Compose (profile CPU và GPU), FastAPI, React 19, Nginx. Thư viện: OpenCV 4.14, scikit-image (HOG), scikit-learn 1.9 (SVM), LightGBM 4.7, VietOCR.
- Dữ liệu: phiên bản v1 sau xử lý, 27 lớp; tập test chưa dùng cho bất kỳ lựa chọn nào.

**Ghi chú để bảo vệ:**
- **Huấn luyện:** Colab T4. **Đánh giá và đo tốc độ:** mọi phép đo trên RTX 4060 Laptop.
- **Tập test (trừ khi ghi khác):** 826 ảnh, 2.017 biển.

### BC 3.2. Kết quả huấn luyện YOLO11s (tr. 47)

#### BC 3.2.1. Quá trình hội tụ (tr. 47)

**Báo cáo nói gì:**
- Loss khung bao và phân loại, trên cả train lẫn val, giảm đều đến epoch 80; loss val không tăng lại nên không có dấu hiệu quá khớp.
- Bước tụt loss train quanh epoch 66 do tắt mosaic ở 15 epoch cuối.
- mAP@50:95 val: 0,645 (epoch 30) → 0,672 (epoch 50) → 0,685 (epoch 80); 15 epoch cuối chỉ thêm 0,003, mô hình gần bão hòa. Thời gian huấn luyện **2 giờ 52 phút**.

**Hình/bảng:**
- Hình 3.1: (a) loss, (b) chỉ số val theo epoch. Nhìn: giảm đều tới 80; tụt quanh epoch 66 do tắt mosaic; gần bão hòa.

**Ghi chú để bảo vệ:**
- Nói "**chưa thấy dấu hiệu quá khớp trên đường cong**", không nói "chắc chắn không quá khớp".

#### BC 3.2.2. Kết quả tổng (tr. 48)

**Báo cáo nói gì:**
- Bảng 3.2 so chỉ số thư viện với chỉ số nhóm tính lại, CI 95 % bootstrap 500 lần theo ảnh. Hai cách lệch khoảng 0,01 do khác cách đệm ảnh → báo cáo "mAP@50 ≈ 0,89–0,91".
- Val (mAP@50 0,894; mAP@50:95 0,683) tương đương test → chọn epoch không quá khớp val.
- Precision 0,920 của thư viện là ở ngưỡng tối ưu F1; ở ngưỡng hiển thị 0,25 là 0,860.

**Hình/bảng:**

| Chỉ số | Ultralytics | Nhóm tính lại | CI 95 % |
|---|---|---|---|
| mAP@50 | 0,905 | 0,892 | [0,868; 0,917] |
| mAP@50:95 | 0,684 | 0,676 | [0,657; 0,702] |
| Precision @ 0,25 | — | 0,860 | [0,842; 0,878] |
| Recall @ 0,25 | — | 0,893 | [0,875; 0,913] |

#### BC 3.2.3. Theo kích thước biển (tr. 49)

**Báo cáo nói gì:**
- Bảng 3.3 phân tích từng biển thật của val + test ở ngưỡng 0,25. Biển ≥ 16 px: khoảng 95 % nhận đúng; biển < 16 px: chỉ 61,7 % đúng, 32,8 % bị bỏ sót.
- Nhầm lớp nhỏ ở mọi nhóm → điểm yếu chính là **TÌM biển nhỏ, không phải phân loại sai**.

**Hình/bảng:**

| Cạnh biển | Số biển | Đúng lớp | Sai lớp | Bỏ sót |
|---|---|---|---|---|
| < 16 px | 702 | 0,617 | 0,056 | 0,328 |
| 16–32 px | 1.427 | 0,922 | 0,036 | 0,043 |
| 32–64 px | 1.261 | 0,964 | 0,013 | 0,023 |
| ≥ 64 px | 636 | 0,975 | 0,003 | 0,022 |

#### BC 3.2.4. Theo lớp (tr. 49)

**Báo cáo nói gì:**
- Hình 3.2: recall 27 lớp kèm CI Wilson; **24/27 lớp recall ≥ 0,81**. Ba lớp yếu đều có nguyên nhân rõ:
  - Vạch sang đường cho người đi bộ (0,57; n = 30) và Giới hạn chiều cao (0,68; n = 65): 57 % và 34 % biển < 16 px; với biển ≥ 16 px recall 1,00 và 0,84.
  - Biển chỉ dẫn hướng đi (R 0,70, P 0,60): nhãn gốc gộp cả bảng chữ nhật lẫn biển tròn xanh → **lỗi định nghĩa lớp trong dữ liệu**, không sửa được vì dữ liệu đóng băng.
- Số lượng dữ liệu tương quan yếu với chất lượng lớp (Spearman 0,16–0,32 giữa số cụm cảnh và recall/AP). Lớp hiếm vẫn đạt 0,81–0,97 nhưng CI rộng (23–31 biển).
- Cặp nhầm lớn nhất ≤ 6 % số biển của lớp: Biển gộp làn ↔ Chỉ dẫn hướng đi; Cấm dừng và đỗ ↔ Cấm đỗ; Giới hạn tốc độ → Biển cấm phương tiện.

#### BC 3.2.5. Theo mức tương đồng với tập huấn luyện (tr. 50)

**Báo cáo nói gì:**
- Không ảnh test nào gần trùng train (pHash ≤ 6), nhưng khoảng 1/3 ảnh test vẫn khá giống (cùng tuyến, cùng camera). Hình 3.3 chia ảnh test theo khoảng cách pHash tới ảnh train gần nhất.
- Recall 0,978 (giống) → 0,805 (khác); precision 0,942 → 0,749. Chỉ xét biển ≥ 16 px, recall vẫn giảm 0,978 → 0,893; precision giảm mạnh nhất (cảnh lạ sinh nhiều phát hiện sai trên nền).
- Số ảnh / số biển: 243 / 667 (giống), 271 / 746 (trung bình), 265 / 604 (khác).

**Ghi chú để bảo vệ:**
- → **Con số trên nhóm "khác train" là ước lượng gần hơn cho đường mới.**
- Số ảnh nhóm: 243 / 271 / 265 = 779 ảnh — xem §12.

### BC 3.3. Biển nhỏ: độ phân giải suy luận và cắt ô (T3) (tr. 51)

**Báo cáo nói gì:**
- Không bổ sung được dữ liệu nên thử hai cách không huấn luyện lại: suy luận 1280 px và cắt ô 640 px chồng lấn kiểu SAHI.
- 1280 px: recall biển < 16 px +10,3 điểm (0,634 → 0,737), precision giữ nguyên, chậm thêm khoảng 15 %; recall biển ≥ 64 px giảm nhẹ 0,976 → 0,958 (biển lớn bị phóng quá cỡ mô hình đã học).
- Cắt ô: recall cao nhất nhưng precision −0,11 (ô cắt mất ngữ cảnh, báo nhầm ở mép ô), chậm 2,5 lần. Chọn **1280 px làm mặc định**, cắt ô là tùy chọn cho ảnh tĩnh độ phân giải cao.

**Hình/bảng:**
- Bảng 3.4 (cùng trọng số huấn luyện 960 px; GPU RTX 4060 Laptop, thời gian **chỉ khâu phát hiện**):

| Cách suy luận (cùng trọng số 960) | P | R | F1 | R < 16 px | ms/ảnh |
|---|---|---|---|---|---|
| 960 px | 0,861 | 0,893 | 0,877 | 0,634 | 18,6 |
| **1280 px (mặc định)** | 0,861 | 0,917 | 0,888 | **0,737** | 21,4 |
| 960 + cắt ô 640 | 0,749 | 0,932 | 0,831 | 0,784 | 46,5 |

- Hình 3.4: recall theo kích thước, 3 cách suy luận. Nhìn: 1280 giúp < 16 px; cắt ô cao nhất nhưng đánh đổi.

**Ghi chú để bảo vệ:**
- +10,3 là **điểm phần trăm** recall biển < 16 px (không phải +10,3 %).

### BC 3.4. Tăng cường ảnh khi điều kiện xấu (T4, E4) (tr. 52)

**Báo cáo nói gì:**
- 826 ảnh test làm xấu nhân tạo, đưa qua YOLO11s (960 px) theo 3 chế độ: không xử lý, tăng cường thích nghi của hệ thống, luôn áp gamma + CLAHE (đối chứng). CI bootstrap ghép cặp 1.000 lần theo ảnh.
- Ba nhận xét:
  - Ảnh tối: thích nghi khôi phục **53 % (γ 2,5)** và **66 % (γ 3,5)** phần recall bị mất, có ý nghĩa thống kê, đạt yêu cầu recall ≥ 0,80 trên ảnh rất tối; precision giảm nhẹ khoảng 0,02 (ảnh sáng hơn lộ thêm vật giống biển).
  - Bước đánh giá chất lượng là cần thiết: "luôn CLAHE" làm hại ảnh nhiễu (−0,093) và ảnh mờ vì khuếch đại cả nhiễu; thích nghi không kích hoạt nên không hại, gần như không chạm ảnh tốt (2,8 %).
  - Hạn chế: ngưỡng tối μV < 0,30 bỏ sót 20–32 % ảnh đã làm tối → thích nghi **kém hơn "luôn áp" trên ảnh tối**; phương sai Laplacian không phân biệt nhiễu Gauss với chi tiết thật như tán lá → lọc song phương chưa được kích hoạt, chưa có bằng chứng khử nhiễu.
- E4 (hệ thống đầy đủ, 1280 px, ảnh tối γ 2,5): P 0,884, R 0,866, F1 0,875.

**Hình/bảng:**
- Bảng 3.5 (recall khi ảnh xấu; YOLO 960 px, CI bootstrap ghép cặp 1.000 lần):

| Điều kiện | Không xử lý (R) | Thích nghi: % ảnh xử lý; R; ΔR (CI) | Luôn Gamma + CLAHE: R; ΔR (CI) |
|---|---|---|---|
| Ảnh gốc | 0,893 | 2,8 %; 0,892; −0,001 (−0,003; 0,000) | 0,890; −0,003 (−0,010; +0,004) |
| Tối γ 2,5 | 0,810 | 68,2 %; 0,853; +0,044 (+0,032; +0,056) | 0,873; +0,063 (+0,049; +0,077) |
| Rất tối γ 3,5 | 0,686 | 80,5 %; **0,822**; **+0,136** (+0,116; +0,155) | 0,854; +0,168 (+0,147; +0,188) |
| Nhiễu σ 15 | 0,799 | 2,8 %; 0,799; 0,000 (−0,001; +0,001) | **0,706; −0,093** (−0,109; −0,077) |
| Mờ chuyển động | 0,748 | 2,8 %; 0,748; 0,000 (−0,001; +0,002) | 0,734; −0,014 (−0,024; −0,004) |

- Hình 3.5: recall trên ảnh xấu, 3 chế độ. Nhìn: thích nghi giúp ảnh tối, không hại ảnh nhiễu.
- Hình 3.6: ảnh làm tối γ 3,5 trước/sau tăng cường. Nhìn: μV = 0,14 → chọn Gamma + CLAHE; tìm thêm biển ở mép phải.

### BC 3.5. So sánh đặc trưng thủ công và học sâu (E8) (tr. 54)

#### BC 3.5.1. Thiết kế so sánh (tr. 54)

**Báo cáo nói gì:**
- Theo cách tách đánh giá của GTSRB/GTSDB, E8 so riêng khâu **phân loại** trên cùng 2.017 biển test.
- Phương pháp truyền thống (HOG + SVM, HOG + màu + SVM, SIFT-BoVW + SVM) học trên 9.449 vùng train, chọn C trên 2.009 vùng val, được **cho sẵn vị trí** (vùng cắt từ nhãn thật, nới 10 %).
- YOLO11s phải tự tìm: lớp của YOLO = dự đoán điểm cao nhất có IoU ≥ 0,5; không có → tính sai. Vì truyền thống có lợi thế, phép so công bằng là trên **1.956 biển YOLO tìm thấy** (cùng tập mẫu cho mọi phương pháp).

**Ghi chú để bảo vệ:**
- Phải nói thiết kế này trước khi đọc số.

#### BC 3.5.2. Kết quả (tr. 55)

**Báo cáo nói gì:**
- Năm kết luận:
  - Đặc trưng thủ công cạnh tranh ở khâu phân loại: HOG + màu + SVM kém YOLO 1,4 điểm tổng; thêm màu HSV vào HOG +2,2 điểm (màu là thông tin quy chuẩn mà HOG ảnh xám bỏ qua). 91,0 % cùng mức HOG-SVM trên GTSRB (89,65–91,25 %), **không so trực tiếp được** vì khác dữ liệu.
  - Biển nhỏ: điểm yếu của YOLO là **tìm**, không phải phân loại. YOLO bỏ sót 15,5 % biển < 16 px; trên biển nhỏ YOLO tìm thấy hai bên **ngang nhau** (+2,0 điểm, CI −2,6 đến +6,6). Khi được cho vị trí, HOG + màu đúng 81,2 % biển nhỏ so với 70,6 % của YOLO (tính cả biển bỏ sót).
  - Biển lớn là nơi đặc trưng thủ công thua rõ nhất (−10,4 điểm, CI −14,3 đến −7,3): thu về 32×32 làm mất chi tiết biển chỉ dẫn, biển có chữ; CNN học đặc trưng nhiều tỉ lệ.
  - SIFT không hợp biển báo: kém HOG 17,7 điểm. Số điểm SIFT trung vị = 1 với biển < 16 px (93 % có < 5 điểm), 8 với biển 16–32 px, 74 với biển ≥ 64 px; biển là vùng phẳng, ít điểm góc, điểm khóa chủ yếu nằm trên viền tròn chung của nhiều lớp.
  - Đặc trưng thủ công rẻ (1,6–2,7 ms/vùng CPU) nhưng **cần bước định vị riêng** — chính là phần YOLO làm tốt.

**Hình/bảng:**
- Bảng 3.6 (phân loại, tập test):

| Phương pháp | Accuracy (CI 95 %) | Macro-F1 | Acc. trên biển YOLO tìm thấy | ms |
|---|---|---|---|---|
| SIFT-BoVW + SVM | 0,711 (0,691–0,730) | 0,662 | 0,724 | 2,7 / vùng (CPU) |
| HOG + SVM | 0,888 (0,874–0,901) | 0,852 | 0,901 | 1,6 / vùng (CPU) |
| **HOG + màu + SVM** | **0,910** (0,897–0,922) | 0,872 | 0,920 | 2,0 / vùng (CPU) |
| YOLO11s | **0,924** (0,912–0,935) | 0,917 | 0,953 | 22 / **ảnh** (GPU, gồm cả tìm biển) |

- Hình 3.7 (accuracy theo kích thước; thứ tự < 16 / 16–32 / 32–64 / ≥ 64 px, toàn bộ 2.017 biển): YOLO 0,706 / 0,957 / 0,979 / 0,993; HOG + màu 0,812 / 0,929 / 0,953 / 0,892. Truyền thống được cho vị trí; YOLO bị tính sai cả khi bỏ sót.
- Hình 3.8: chênh lệch ghép cặp HOG + màu − YOLO trên biển YOLO tìm thấy (bootstrap 2.000). Đỏ = CI không chứa 0; xám = không khác biệt; < 16 px ngang nhau, ≥ 64 px thua rõ.

**Ghi chú để bảo vệ:**
- Ghép cặp tổng thể trên biển YOLO tìm thấy: HOG + màu − YOLO = −3,3 điểm (0,920 vs 0,953).
- Với SIFT chỉ nói "**không phù hợp trong thử nghiệm của nhóm**", không nói "SIFT vô dụng".
- Không so 2 ms/vùng CPU với 22 ms/ảnh GPU để kết luận phương pháp nào nhanh hơn đầu cuối.
- **Tuyệt đối không nói:** "HOG-SVM tìm đúng 91 % biển ngoài đường" hay "hai detector gần ngang nhau".

#### BC 3.5.3. So sánh hai hệ thống trên cùng ảnh (tr. 57)

**Báo cáo nói gì:**
- Khác E8, Hình 3.9 so **toàn bộ** hai hệ thống (gồm định vị): YOLO11s và pipeline đối chứng màu + hình dạng + HOG + SVM, cùng khâu tăng cường thích nghi.
- Ảnh có 16 biển được gán nhãn: YOLO trả 22 phát hiện (có biển xa không gán nhãn và vài phát hiện trùng); pipeline truyền thống trả 8.
- Truyền thống gộp các biển cùng màu đứng sát nhau, bỏ sót biển chỉ dẫn nhiều màu và biển rất nhỏ, báo nhầm trên vùng đỏ như áo người đi xe máy (hàng giữa).
- Khi YOLO cho vị trí, HOG + màu + SVM đồng ý với YOLO ở 14/22 biển của ảnh hàng đầu.

**Hình/bảng:**
- Hình 3.9: YOLO (trái) vs CV truyền thống (phải) trên 3 ảnh test. Nhìn: 22 vs 8 phát hiện; gộp biển sát nhau; nhầm áo đỏ.

**Ghi chú để bảo vệ:**
- → **Nút thắt của CV truyền thống là định vị bằng màu–hình dạng, không phải phân loại.**

### BC 3.6. Bộ xác minh bằng đặc trưng thủ công (T0, T1) (tr. 58)

**Báo cáo nói gì:**
- **T0:** 68–71 % phát hiện sai của YOLO là vùng nền (sai lớp 21–25 %, định vị kém 4–8 %, tùy tập và ngưỡng) → dư địa lý thuyết lớn. Nhưng chính điểm YOLO đã phân biệt đúng/sai rất tốt: **AUC 0,941**.
- **T1:** LightGBM học trên phát hiện của val, đánh giá trên test (Bảng 3.7).
- Bộ đầy đủ ở cùng recall: **ΔP = +0,005, CI [−0,012; +0,022]** → không có ý nghĩa; mục tiêu P ≥ 0,90 không đạt.
- Đặc trưng thủ công **có tín hiệu** (AUC 0,856 > 0,5) nhưng **trùng lặp** với thông tin CNN đã học (biển điểm YOLO cao hầu như luôn đúng màu, hình).
- Thiếu mẫu âm (≈ 500 phát hiện sai vs 1.828 đúng trên val); không thêm được ảnh nền khó vì dữ liệu đóng băng → giữ như kết quả ablation trung thực, tắt mặc định.

**Hình/bảng:**

| Tập đặc trưng | AUC | P cùng recall (R 0,893) | P / R với ngưỡng chọn trên val |
|---|---|---|---|
| Điểm YOLO (không xác minh) | 0,941 | 0,864 | 0,864 / 0,893 |
| Ngữ cảnh YOLO (điểm, lớp, kích thước, vị trí) | 0,929 | 0,864 | 0,886 / 0,879 |
| + màu HSV | 0,933 | 0,863 | 0,880 / 0,881 |
| + màu + hình học + Hu | 0,935 | 0,859 | 0,875 / 0,888 |
| + màu + hình học + Hu + HOG | 0,935 | 0,876 | 0,873 / 0,895 |
| Đầy đủ (thêm độ nét, sáng) | 0,934 | 0,866 | 0,878 / 0,891 |
| Chỉ đặc trưng thủ công | 0,856 | 0,832 | 0,842 / 0,888 |

**Ghi chú để bảo vệ:**
- Câu trả lời mẫu:
  > "*Nhóm thử một giả thuyết có lý do, đo trước khi tích hợp;*
  > *lợi ích chưa đủ bằng chứng nên tắt mặc định và báo cáo như kết quả âm trung thực.*"

### BC 3.7. Hệ thống đầy đủ (E1) và đóng góp của từng khâu (E2) (tr. 59)

**Báo cáo nói gì:**
- **E1 — cấu hình mặc định:** tăng cường thích nghi bật, 1280 px, xác minh tắt, OCR bật (Bảng 3.8).
- So với YOLO 960 không tăng cường: R 0,893 → 0,917; R < 16 px 0,634 → 0,734 (đạt mục tiêu ≥ 0,70); P giữ nguyên.
- **E2 — ablation** bật từng khâu, đo ở **960 px** trước khi đổi mặc định sang 1280 (Bảng 3.9); theo vết không áp dụng cho ảnh tĩnh nên không có hàng riêng.
- Tăng cường: không đổi trên ảnh thường (kích hoạt ≈ 3 %), +0,041 recall trên ảnh tối — khớp T4.
- Xác minh: P +0,085 nhưng R −0,052, riêng biển < 16 px −0,108 → **dịch điểm vận hành, không phải cải thiện thật** (T1). Bộ xác minh có thể bật lại trên giao diện khi ưu tiên ít báo nhầm hơn tìm đủ biển.
- mAP trên đầu ra hệ thống (cắt ở 0,25): mAP@50 0,869, mAP@50:95 0,667, **thấp hơn** mAP mô hình vì đường P–R bị cắt; chỉ dùng để so giữa các cấu hình, không so với công trình khác.

**Hình/bảng:**
- Bảng 3.8 (E1; thời gian gồm chất lượng + tăng cường khi cần + phát hiện, RTX 4060 Laptop):

| Tập | P | R | F1 | R < 16 | R 16–32 | R 32–64 | R ≥ 64 | ms/ảnh |
|---|---|---|---|---|---|---|---|---|
| Test | 0,862 | 0,917 | 0,889 | 0,734 | 0,941 | 0,976 | 0,958 | 22,5 |
| Test làm tối γ 2,5 | 0,884 | 0,866 | 0,875 | 0,662 | 0,860 | 0,948 | 0,958 | 34,8 |

- Bảng 3.9 (E2, YOLO 960 px):

| Cấu hình | P | R | F1 | R < 16 | P tối | R tối | F1 tối |
|---|---|---|---|---|---|---|---|
| YOLO11s | 0,861 | 0,893 | 0,877 | 0,634 | 0,905 | 0,813 | 0,856 |
| + tăng cường thích nghi | 0,860 | 0,893 | 0,876 | 0,634 | 0,885 | 0,854 | 0,869 |
| + bộ xác minh | 0,946 | 0,841 | 0,891 | 0,526 | 0,960 | 0,796 | 0,871 |

**Ghi chú để bảo vệ:**
- **Không so E1 (1280) trực tiếp với E2 (960)** rồi quy hết cải thiện cho tăng cường.

### BC 3.8. Đọc số và chữ (tr. 61)

**Báo cáo nói gì:**
- Không có nhãn chữ → đánh giá chỉ định tính. Trên ảnh test, đọc đúng "40 km/h", "60 km/h" (giới hạn tốc độ) và "2,0 m" (giới hạn chiều cao); Hình ở BC 2.3 có ví dụ vùng số được cắt và đọc.
- Chữ trên biển nhỏ thường bị loại vì độ tin cậy VietOCR < 0,75: ngưỡng đặt để tránh chuỗi rác, đổi lại để trống thay vì đoán.
- Đo định lượng (CER, tỉ lệ khớp hoàn toàn) cần tập nhãn chữ riêng — là hướng phát triển.

**Ghi chú để bảo vệ:**
- OCR chỉ định tính. E5 (OCR) và E6 (ổn định nhãn video): **chưa đo** định lượng.

### BC 3.9. Tốc độ và triển khai (tr. 61)

**Báo cáo nói gì:**
- Khâu phát hiện đủ nhanh cho thời gian thực trên GPU tầm trung; ảnh tĩnh qua API trên CPU đạt yêu cầu ≤ 3 s kể cả đọc chữ.
- Trên CPU, webcam chỉ 3,5–9,3 FPS; webcam thời gian thực cần GPU, **chưa đo** qua giao diện web.
- Thời gian pipeline truyền thống phụ thuộc số ứng viên vì SVM nhân RBF chạy trên từng vùng.

**Hình/bảng:**
- Bảng 3.10 (tốc độ):

| Phép đo | Kết quả |
|---|---|
| Phát hiện, 960 px, FP16, RTX 4060 Laptop | 18,3 ms (54,6 FPS) |
| Chất lượng + tăng cường + phát hiện, 1280 px, cùng GPU | 22,5 ms/ảnh |
| Ảnh tĩnh qua API trong Docker CPU, **gồm OCR** | 0,9–1,6 s/ảnh (đạt yêu cầu ≤ 3 s) |
| Pipeline CV truyền thống trên CPU, ảnh mẫu | 50–225 ms/ảnh (phụ thuộc số ứng viên) |
| Webcam WebSocket, CPU, 960 px | 9,3 FPS |
| Webcam WebSocket, Docker CPU, 1280 px | 3,5 FPS |
| Video nền 30 khung (Docker CPU) | 10 s |
| Khởi động API, nạp 4 mô hình, không cần mạng | 11 s |

**Ghi chú để bảo vệ:**
- **Chưa đo:** webcam thời gian thực trên GPU qua giao diện web.
- Không so 2 ms/vùng CPU với 22 ms/ảnh GPU để kết luận phương pháp nào nhanh hơn đầu cuối.

### BC 3.10. Chương trình demo và giao diện (tr. 62)

**Báo cáo nói gì:**
- Ứng dụng web: FastAPI dùng lại đúng mã pipeline; giao diện React; đóng gói Docker Compose hai cấu hình CPU và GPU, chạy được khi không có mạng. Bảng 3.11 tóm tắt các trang:
  - Mô tả dữ liệu: thống kê chia tập, 27 lớp, nhóm biển, kích thước, số biển/ảnh, bản đồ nhiệt vị trí, độ phân giải, kết quả kiểm tra dữ liệu.
  - Pipeline hệ thống: sơ đồ tương tác hai hệ thống; chạy một ảnh xem chỉ số chất lượng, ảnh tăng cường, kết quả YOLO, vùng số, kết quả cuối.
  - Demo học sâu: chọn/tải ảnh; bật/tắt từng khâu (tăng cường, xác minh, cắt ô); đổi kích thước suy luận; mô phỏng ảnh tối, nhiễu, mờ; so sánh trước/sau; lịch sử; xuất JSON và ảnh.
  - Demo CV truyền thống: từng bước mặt nạ HSV, vùng ứng viên, kết quả; ảnh HOG, điểm SIFT, lớp SVM từng ứng viên.
  - So sánh CV – DL: hai hệ thống cùng ảnh; bảng phân loại HOG + màu + SVM trên từng biển YOLO tìm thấy; biểu đồ E8 và T4.
  - Kết quả thực nghiệm: đường cong huấn luyện, CI 95 %, E1, E2, T3, theo lớp, theo mức tương đồng, sổ đăng ký thí nghiệm.
  - Video, Webcam, Thư viện biển: video nền có theo vết; webcam qua WebSocket; tra cứu 27 lớp theo tên và mã QCVN (ý nghĩa chưa điền, §12 #20).

**Hình/bảng:**
- Hình 3.10 (trang Pipeline hệ thống): độ sáng 0,48, tương phản 0,23 → không tăng cường; đọc "40 km/h".
- Hình 3.11 (trang Demo học sâu, ảnh nhiều biển nhỏ): đổi kích thước, bật/tắt khâu, mô phỏng ảnh xấu → trình diễn trực tiếp T3/T4/E2; hiển thị biển theo nhóm, mã QCVN, thời gian từng khâu.
- Hình 3.12 (trang Demo CV truyền thống): ảnh vào → mask HSV → ứng viên → kết quả; thời gian từng bước và chỉ số chất lượng ghi dưới ảnh.
- Hình 3.13 (trang So sánh CV – DL): hai hệ thống cùng ảnh + bảng so khớp từng biển YOLO tìm thấy.

**Ghi chú để bảo vệ:**
- Chi tiết các trang và cách vận hành: §9.3.

### BC 3.11. Thảo luận (tr. 66)

#### BC 3.11.1. Trả lời các câu hỏi đặt ra (tr. 66)

**Báo cáo nói gì:**
- Học sâu hay đặc trưng thủ công? Ở phân loại, HOG + màu + SVM chỉ kém YOLO11s 1,4 điểm và ngang YOLO trên biển nhỏ đã định vị; khoảng cách lớn nằm ở định vị (phân đoạn màu và lọc hình dạng sinh báo động giả, bỏ sót). YOLO11s là lõi, đặc trưng thủ công là đối chứng có giá trị giải thích.
- Xử lý ảnh truyền thống đóng góp gì? Tăng cường thích nghi là đóng góp đo được rõ nhất (recall ảnh rất tối 0,686 → 0,822), với điều kiện có bước đánh giá chất lượng đứng trước. Bộ xác minh không cải thiện thật. Theo vết và cắt vùng chữ cần thiết về chức năng nhưng chưa đo định lượng.
- Cải thiện biển nhỏ khi không thêm được dữ liệu? Suy luận ở độ phân giải cao hơn lúc huấn luyện là cách rẻ và hiệu quả nhất (+10,3 điểm recall biển nhỏ, không mất precision); cắt ô tăng recall thêm nhưng đổi precision và tốc độ.

#### BC 3.11.2. Về việc đánh giá (tr. 67)

**Báo cáo nói gì:**
- Thận trọng với con số tổng: precision thư viện 0,920 khác precision ở ngưỡng thật 0,860; mAP cùng nguồn (≈ 0,89–0,91) khác kết quả trên cảnh ít tương đồng (precision 0,749); một khâu tăng precision có thể chỉ là dịch điểm vận hành.
- Đánh giá theo kích thước, lớp, mức tương đồng và so ở cùng recall kèm khoảng tin cậy giúp tránh các kết luận sai này.
- Con số công trình khác (ví dụ YOLOv5 trên biển Việt Nam) khác dữ liệu, cách chia, chỉ số → không so trực tiếp.

#### BC 3.11.3. Hạn chế (tr. 67)

**Báo cáo nói gì:**
- Một lần huấn luyện, một trọng số, chưa chạy nhiều seed; val đã dùng để chọn epoch YOLO và học bộ xác minh.
- Dữ liệu cùng nguồn, đóng băng; không có tập test ngoài phân phối; lỗi nhãn hệ thống đã biết (lớp "Biển chỉ dẫn hướng đi"); không có nhãn chữ nên không đo độ chính xác đọc số/chữ.
- Ảnh xấu là giả lập, khác ảnh đêm thật (đèn xe, đèn đường, nhiễu cảm biến); ngưỡng tối μV < 0,30 còn bỏ sót ảnh tối và nên chọn lại trên val.

**Ghi chú để bảo vệ:**
- Hạn chế có trong báo cáo thì nói chủ động; hai hàng đánh dấu "chỉ nói khi bị hỏi" thì đợi bị hỏi.

| Hạn chế | Hệ quả khi nói |
|---|---|
| Một lần huấn luyện, một trọng số, một seed | Chưa biết biến động do huấn luyện; CI bootstrap chỉ phản ánh bất định do mẫu test |
| Dữ liệu cùng nguồn, đóng băng; không có tập ngoài phân phối | Dùng nhóm "khác train" làm ước lượng gần hơn; chưa kết luận cho mọi đường phố |
| Lỗi nhãn đã biết (Biển chỉ dẫn hướng đi) | Báo cáo như hạn chế dữ liệu |
| Không có nhãn chữ | Không có CER/khớp chuỗi; OCR định tính |
| Ảnh xấu là giả lập | Chưa kiểm chứng ảnh đêm thật; ngưỡng tối nên chọn lại trên val |
| Không có video đường phố thật (không nêu trong mục Hạn chế của báo cáo, có ở Hướng phát triển) | Chưa đo độ ổn định nhãn (E6); webcam GPU chưa đo — **chỉ nói khi bị hỏi** |
| Val dùng cho nhiều việc | Chọn epoch YOLO và học bộ xác minh |
| Bootstrap theo ảnh | Ảnh trong cùng cụm có thể phụ thuộc → CI có thể hẹp hơn thực tế |
| QCVN 41:2019 đã được thay bằng 41:2024 (không nêu trong mục Hạn chế của báo cáo) | Cần rà lại mã hiệu và ý nghĩa — **chỉ nói khi bị hỏi** |

### Hình và bảng của Chương 3

Trả lời theo mẫu: **hình/bảng trình bày gì → điểm cần nhìn → kết luận**. Số theo PDF 98 trang.

| Hình | Nội dung | Điểm cần nhìn / kết luận | Xem lại |
|---|---|---|---|
| 3.1 | (a) loss, (b) chỉ số val theo epoch | Giảm đều tới 80; tụt quanh epoch 66 do tắt mosaic; gần bão hòa | BC 3.2.1 |
| 3.2 | Recall 27 lớp + CI Wilson | 24/27 ≥ 0,81; 3 lớp yếu có nguyên nhân | BC 3.2.4 |
| 3.3 | Kết quả theo mức tương đồng với train | R 0,978 → 0,805; P 0,942 → 0,749 | BC 3.2.5 |
| 3.4 | Recall theo kích thước, 3 cách suy luận (T3) | 1280 giúp < 16 px; cắt ô cao nhất nhưng đánh đổi | BC 3.3 |
| 3.5 | Recall trên ảnh xấu, 3 chế độ (T4) | Thích nghi giúp ảnh tối, không hại ảnh nhiễu | BC 3.4 |
| 3.6 | Ảnh làm tối γ 3,5 trước/sau tăng cường | μV = 0,14 → chọn Gamma + CLAHE; tìm thêm biển ở mép phải | BC 3.4 |
| 3.7 | Accuracy phân loại theo kích thước, 4 phương pháp (E8) | Truyền thống được cho vị trí; YOLO bị tính sai cả khi bỏ sót | BC 3.5.2 |
| 3.8 | Chênh lệch ghép cặp HOG + màu − YOLO trên biển YOLO tìm thấy (bootstrap 2.000) | Đỏ = CI không chứa 0; xám = không khác biệt; < 16 px ngang nhau, ≥ 64 px thua rõ | BC 3.5.2 |
| 3.9 | YOLO (trái) vs CV truyền thống (phải) trên 3 ảnh test | 22 vs 8 phát hiện; gộp biển sát nhau; nhầm áo đỏ | BC 3.5.3 |
| 3.10 | Trang Pipeline hệ thống | Độ sáng 0,48, tương phản 0,23 → không tăng cường; đọc "40 km/h" | BC 3.10, §9.3 |
| 3.11 | Trang Demo học sâu | Đổi kích thước, bật/tắt khâu, mô phỏng ảnh xấu → T3/T4/E2 trực tiếp | BC 3.10, §9.3 |
| 3.12 | Trang Demo CV truyền thống | Ảnh vào → mask HSV → ứng viên → kết quả, thời gian từng bước | BC 3.10, §9.3 |
| 3.13 | Trang So sánh CV – DL | Hai hệ thống cùng ảnh + bảng so khớp từng biển | BC 3.10, §9.3 |

| Bảng | Nội dung | Xem lại |
|---|---|---|
| 3.1 | Môi trường thực nghiệm | BC 3.1 |
| 3.2 | Kết quả YOLO11s 960 px trên test (S1) | BC 3.2.2 |
| 3.3 | Kết quả theo kích thước biển | BC 3.2.3 |
| 3.4 | T3 — cách suy luận và biển nhỏ | BC 3.3 |
| 3.5 | T4 — recall khi ảnh bị làm xấu | BC 3.4 |
| 3.6 | E8 — phân loại thủ công vs YOLO | BC 3.5.2 |
| 3.7 | T1 — ablation đặc trưng bộ xác minh | BC 3.6 |
| 3.8 | E1 — hệ thống mặc định | BC 3.7 |
| 3.9 | E2 — ablation từng khâu (960 px) | BC 3.7 |
| 3.10 | Tốc độ hệ thống | BC 3.9 |
| 3.11 | Các trang của ứng dụng web | BC 3.10, §9.3 |

## BC Kết luận (tr. 68)

**Báo cáo nói gì:**
- **1. Kết quả đạt được** (đối chiếu bốn mục tiêu ở Mở đầu):
  - M1 Hệ thống hoàn chỉnh: ảnh, video, webcam qua đánh giá chất lượng, tăng cường thích nghi, YOLO11s, theo vết, đọc số VietOCR; kết quả kèm tên tiếng Việt và mã QCVN. API FastAPI, giao diện web (dữ liệu, pipeline, demo hai phương pháp, kết quả thực nghiệm), đóng gói Docker chạy được khi không có mạng.
  - M2 Hai phương pháp: trên 2.017 biển test, HOG + màu + SVM đúng **91,0 %** so với **92,4 %** của YOLO11s, ngang YOLO trên biển nhỏ đã định vị; SIFT-BoVW chỉ 71,1 %. Tăng cường thích nghi nâng recall ảnh rất tối 0,686 → 0,822 mà không hại ảnh tốt hay ảnh nhiễu. Bộ xác minh không vượt điểm tin cậy của YOLO, báo cáo như kết quả âm.
  - M3 Biển nhỏ và ảnh xấu: 1280 px nâng recall biển < 16 px 0,634 → 0,737, không giảm precision, không huấn luyện lại. Hệ thống mặc định: P 0,862, R 0,917, F1 0,889 trên test.
  - M4 Đánh giá: dữ liệu chia theo cụm ảnh gần trùng; kết quả theo ngưỡng vận hành, kích thước, lớp, mức tương đồng với train, kèm CI bootstrap và Wilson; mọi lần chạy ghi vào sổ đăng ký thí nghiệm.
- **2. Bài học kinh nghiệm:**
  - Đo trước khi thêm khâu: T0/T1 cho thấy bộ xác minh không đạt mục tiêu trước khi tích hợp → chuyển nỗ lực sang tăng cường thích nghi và độ phân giải suy luận.
  - Xử lý ảnh truyền thống cần điều kiện áp dụng: CLAHE cho mọi ảnh hại ảnh nhiễu; có bước đánh giá chất lượng đứng trước mới giúp ảnh tối mà không hại ảnh khác.
  - So sánh công bằng phải tách khâu: so toàn hệ thống truyền thống thua xa; tách khâu phân loại mới thấy đặc trưng thủ công cạnh tranh, điểm yếu thật ở định vị.
  - Con số tổng dễ gây hiểu nhầm: precision ở ngưỡng tối ưu của thư viện, mAP trên dữ liệu cùng nguồn, khâu "tăng precision" đều cần xem kèm ngưỡng vận hành, mức tương đồng, so ở cùng recall.
- **3. Tác động dự kiến:**
  - Học thuật và giáo dục: bộ thí nghiệm so đặc trưng thủ công với học sâu theo kích thước biển, giao diện bật/tắt từng khâu và xem kết quả trung gian → tài liệu thực hành cho học phần Thị giác máy tính; mã, cấu hình, sổ đăng ký, script sinh hình tái lập được trên một máy cá nhân.
  - Ứng dụng: kiểm kê biển báo từ video tuyến đường, tra cứu biển trong ảnh. Trước khi dùng cảnh báo người lái cần đánh giá video thật nhiều điều kiện và cập nhật theo QCVN 41:2024/BGTVT.
- **4. Hướng phát triển:**
  - Dữ liệu: tập test ngoài phân phối (tuyến đường mới); nhãn chữ để đo CER; định nghĩa lại lớp "Biển chỉ dẫn hướng đi"; thêm ảnh nền khó để học lại bộ xác minh.
  - Biển nhỏ: huấn luyện trên ô cắt hoặc độ phân giải cao hơn; thêm đầu phát hiện độ phân giải cao (như các cải tiến trên TT100K).
  - Ảnh xấu: chọn lại ngưỡng trên val; chỉ báo nhiễu tốt hơn Laplacian; kiểm chứng ảnh đêm thật.
  - Video: đo độ ổn định nhãn có/không theo vết trên video thật; đo webcam GPU.
  - Mô hình: nhiều seed; thử YOLO11 cỡ khác; xuất ONNX chạy nhanh hơn trên CPU (phải kiểm độ đúng sau chuyển đổi).
- Đoạn cuối: xin góp ý của thầy cô và các bạn.

**Ghi chú để bảo vệ:**
- **Ứng dụng:** kiểm kê biển báo từ video tuyến đường, tra cứu biển trong ảnh. Trước khi dùng cảnh báo người lái cần đánh giá video thật nhiều điều kiện và cập nhật QCVN 41:2024.

## BC Phụ lục A. Mã nguồn và tái lập (tr. 77)

### BC A.1. Tổ chức mã nguồn (tr. 77)

**Báo cáo nói gì:**
- Mã công bố tại github.com/HoanBuCon/UTCI-Vision. Thư viện lõi chia từng khâu thành một mô-đun; script thí nghiệm và công cụ dữ liệu ở `scripts/`. Dữ liệu, trọng số, video không đưa vào kho mã; tạo lại hoặc tải theo A.3.
- Bảng A.1 (cấu trúc mã): `enhance.py` [CV] chất lượng, gamma tự động, CLAHE kênh L, lọc song phương; `detector.py` [DL] YOLO11s, FP16, cắt ô; `tracking.py` [CV] Kalman + Hungarian, bỏ phiếu nhãn; `verifier.py` HSV, hình học, Hu, HOG + ngữ cảnh YOLO → LightGBM; `ocr.py` cắt vùng số/dòng chữ/biển phụ, VietOCR, regex + từ điển; `traditional.py` pipeline đối chứng; `pipeline.py` ghép khâu, dùng chung cho API, video, webcam, đánh giá; `api/`, `evaluation/`, `configs/*.yaml`, `scripts/`, `notebooks/train/` (3 notebook), `web/`, `experiments/registry.csv`, `tests/` (pytest).
- Script ↔ thí nghiệm: `analyze_run.py` = S1; `verifier_feasibility.py` = T0, T1; `compare_traditional_dl.py` = E8; `enhance_robustness.py` = T4; `evaluate.py` = E1, E2 (`--ablation`), E4 (`--degrade dark`), T3 (`small`), tốc độ.

**Ghi chú để bảo vệ:**
- Chi tiết cấu trúc mã và lệnh chạy: §9.1 (Phần 3).

### BC A.2. Cài đặt lõi (tr. 78)

**Báo cáo nói gì:**
- Hai đoạn mã rút gọn: chọn phép tăng cường + gamma tự động trong `enhance.py` (quy tắc ở BC 2.6.1), và lọc ứng viên theo hình dạng trong `traditional.py` (BC 2.6.2).
- `needed_ops`: tối (μV < 0,30) → gamma + CLAHE; tương phản thấp (std L < 0,13) → CLAHE; nhiễu (Laplacian > 4000) → lọc nhiễu. `auto_gamma`: đưa độ sáng trung bình về 0,5, kẹp gamma trong [0,4; 3,0].
- Lọc hình dạng: vòng tròn (hull circularity ≥ 0,75, dùng bao lồi vì viền đỏ rỗng), tam giác (đỏ/vàng, 3 đỉnh), chữ nhật (xanh, 4–6 đỉnh, solidity > 0,8).

**Ghi chú để bảo vệ:**
- Nếu bị hỏi, đọc theo thứ tự điều kiện như hai bảng quy tắc ở BC 2.6.1 và BC 2.6.2.

### BC A.3. Hướng dẫn tái lập (tr. 79)

**Báo cáo nói gì:**
- Cần Python ≥ 3.11, Node.js, (tùy chọn) GPU NVIDIA. Cài bằng `make env`, `make venv`, `make install`, `make check-env`.
- Dữ liệu gốc tải từ Roboflow vào `dataset/raw`, tạo lại `processed/v1` bằng `scripts/data.py audit --dedup` và `split`; SHA-256 gói dữ liệu ghi trong hồ sơ dữ liệu. Trọng số nhập bằng `scripts/import_run.py --promote`; SVM đối chứng (≈ 5 phút CPU) và bộ xác minh tạo lại bằng `train_hog_svm.py`, `fit_verifier.py`. VietOCR tự tải trọng số lần chạy đầu.
- Bảng A.2 ánh xạ bảng/hình của Chương 3 tới lệnh: S1 → `analyze_run.py`; T3 → `evaluate.py small`; T4 → `enhance_robustness.py`; E8 → `compare_traditional_dl.py`; T1 → `verifier_feasibility.py`; E1, E2 → `evaluate.py detect [--ablation] [--degrade dark]`; biểu đồ/ảnh định tính → `export_web_data.py`, `make_charts.py`, `make_qualitative.py`.
- Chạy hệ thống: `make up` (CPU) hoặc `make up-gpu`, mở localhost:18080; `make ci` chạy kiểm tra định dạng, test đơn vị, test API trước khi tạo yêu cầu hợp nhất. Hình sinh bằng script ở `BaoCao/Nhom07/figures/source/`; sơ đồ draw.io có nguồn `.drawio` trong `figures/drawio/`.

**Ghi chú để bảo vệ:**
- Lệnh tái lập chi tiết: §9 và §10 (Phần 3).

### BC A.4. Hồ sơ nguồn gốc dữ liệu (tr. 80)

**Báo cáo nói gì:**
- Bộ gốc *merge_Real-time Viet Nam Traffic Dtctn 2* (v1, xuất 21/10/2026), Roboflow Universe, **CC BY 4.0**; theo kho mã tác giả, gộp từ Vietnam Traffic Signs trên Kaggle (CC BY-SA 4.0) và ảnh Zalo AI Challenge 2020 do tác giả tự gán nhãn. Báo cáo ghi nguồn đủ theo yêu cầu giấy phép.
- Bảng A.3 (thay đổi so với bản gốc):
  - Loại ảnh: 12 ảnh lỗi nội dung và 55 ảnh còn biển chưa gán nhãn.
  - Gộp lớp hiếm: Cấm đi thẳng và rẽ phải; Cấm rẽ trái và phải; Cấm rẽ trái và quay đầu xe; Giao nhau với đường sắt có rào chắn; Giới hạn trọng lượng; Kiểm tra → "Biển báo khác".
  - Chia lại: bỏ bản chia gốc (4 cụm gần trùng vắt qua nhiều tập, 6/32 lớp không có trong test); chia lại 70/15/15 theo cụm pHash.
  - Nhãn: không sửa nhãn; lỗi nhãn đã biết báo cáo như hạn chế.

### BC A.5. Kết quả bổ sung (tr. 81)

**Báo cáo nói gì:**
- Hai trang tổng hợp số liệu của ứng dụng web: Mô tả dữ liệu và Kết quả thực nghiệm; số liệu xuất từ cùng tệp kết quả dùng cho Chương 3.

### Hình và bảng của Phụ lục A

| Số | Nội dung | Xem lại |
|---|---|---|
| Hình A.1 | Trang Mô tả dữ liệu của ứng dụng web | BC A.5, §9.3 |
| Hình A.2 | Trang Kết quả thực nghiệm của ứng dụng web | BC A.5, §9.3 |
| Bảng A.1 | Cấu trúc mã nguồn | BC A.1, §9.1 |
| Bảng A.2 | Lệnh tái lập kết quả Chương 3 | BC A.3, §10 |
| Bảng A.3 | Thay đổi so với dữ liệu gốc | BC A.4, BC 2.2.2 |
| Đoạn mã A.1 | `needed_ops` + `auto_gamma` trong `enhance.py` (quy tắc BC 2.6.1) | BC A.2 |
| Đoạn mã A.2 | Lọc hình dạng trong `traditional.py` (quy tắc BC 2.6.2) | BC A.2 |

- Nếu bị hỏi về mã lõi: đọc theo thứ tự điều kiện như hai bảng quy tắc ở BC 2.6.1 và BC 2.6.2.

# PHẦN 2 — HỒ SƠ TỪNG THÀNH VIÊN

Mỗi người đọc kỹ hồ sơ của mình: phần việc, ý đồ và cách tư duy, bằng chứng trong mã và báo cáo, giới hạn, chỗ nối với người khác, câu hỏi hay gặp và câu trả lời 1 phút. Dòng ghi **(suy luận — X tự xác nhận)** là lý do Agent suy ra từ mã và tài liệu; người đó kiểm lại và sửa theo ý mình trước buổi bảo vệ.

## Hồ sơ: Trần Trọng Hoàn (TV1)

Vai trò: nhóm trưởng, Tech Lead, tích hợp và đánh giá (README §4.1). Điều phối hỏi đáp khi bảo vệ (§15.1). Phân vai theo `phancong.tex` (nhiệm vụ 2, 6, 11, 13) và README §4.2, §5.

### Phần việc

| Việc | Tệp / hàm chính | Mục báo cáo liên quan |
|---|---|---|
| Kiến trúc và hợp đồng API; ADR-001 (một pipeline thống nhất); schema JSON chốt ở workshop S1 | `docs/adr/ADR-001-pipeline-thong-nhat.md`, `docs/00_PHUONG_AN.md`, `docs/02_SRS.md` | BC 2.3 |
| Kho mã, CI, review Pull Request (mọi PR do TV1 hoặc TV3 review) | `.github/workflows/ci.yml`, `Makefile` (`make ci`), `.pre-commit-config.yaml` | BC 2.7.1 (sổ đăng ký) |
| Ghép pipeline: một lớp nhận diện cho ảnh, video, webcam | `pipeline.py`: `Components`, `load_components()`, `Recognizer.process()` | BC 2.3 |
| Tác vụ nền theo vết (xác minh, đọc số/chữ không chặn luồng khung) | `Recognizer._update_tracks()`, `_track_task()`, `ThreadPoolExecutor` | BC 2.3 |
| Hệ thống CV đối chứng chạy cho video/webcam (S6, 04/12) | `pipeline.py`: `ClassicRecognizer`, `make_recognizer()`, `METHODS = ("dl", "cv")` | BC 2.6.2, 3.5.3 |
| Cấu hình, kiểu dữ liệu, sổ đăng ký thí nghiệm | `config.py`, `structures.py`, `registry.py`, `configs/pipeline.yaml` | BC 2.7.1 |
| Bộ xác minh LightGBM, thử nghiệm khả thi T0/T1 | `verifier.py`, `configs/verifier.yaml`, `scripts/fit_verifier.py`, `scripts/verifier_feasibility.py` | BC 2.6.3, 3.6 |
| Hệ thống CV đối chứng (HSV, hình thái, contour, HOG + màu, SVM) | `traditional.py`, `configs/traditional.yaml`, `scripts/train_hog_svm.py` | BC 2.6.2 |
| Thí nghiệm E8 (đặc trưng thủ công so với YOLO) | `scripts/compare_traditional_dl.py` | BC 3.5 |
| Giao thức đánh giá, metric, ablation E2, E1, thiết kế T4/E4, phân tích lỗi | `evaluation/metrics.py`, `evaluation/experiments.py`, `scripts/evaluate.py`, `analyze_run.py`, `enhance_robustness.py` | BC 2.7.3, 2.7.4, 3.7, 3.11.2 |
| Tài liệu quyết định: SRS, ADR, đánh giá, bàn giao | `docs/`, `planning/`, `utcitour.md` | — |
| Báo cáo và slide (cùng Quý) | `BaoCao/Nhom07/` (review kỹ thuật), slide | BC toàn bộ |

Ghi chú về nguồn lệch (nói theo `phancong.tex`, §12 #18):
- README §5 ghi CI và `.github/` cho Minh; `phancong.tex` ghi "kho mã, CI" cho Hoàn. README §4.2 (S1) ghi Hoàn "đưa khung mã nguồn + CI lên repo". Cách nói: Hoàn dựng kho mã và CI, Minh viết `Makefile`, Docker.
- README §5 ghi báo cáo LaTeX chính là Quý, Hoàn review; `phancong.tex` ghi báo cáo và slide cho cả Hoàn và Quý.
- Docstring đầu `pipeline.py` còn ghi "Phụ trách: TV3"; README §5 ghi Hoàn là người chính, Minh phối hợp. Theo README.
- `verifier.py`: đặc trưng vùng (S2) do TV2 viết, phần mô hình (S3) do TV1. `compare_traditional_dl.py` ghi TV1, TV2.

### Ý đồ và cách tư duy

#### Kiến trúc: một pipeline thống nhất cho ảnh, video, webcam (ADR-001)
- **Vấn đề:** đề tài đòi một hệ thống có ML, DL và CV. Bản nháp đầu là ba chế độ Classic / Deep / Hybrid tách rời, kèm CNN phân loại riêng. Cả hai bị loại (ADR-001).
- **Ý tưởng:** YOLO11 phát hiện và phân loại 27 lớp ở mỗi khung. CV rẻ chạy mỗi khung: đánh giá chất lượng, tăng cường khi cần, theo vết Kalman. Việc đắt hơn (xác minh, VietOCR) chạy theo vết, bất đồng bộ.
- **Cơ chế trong mã:** `Recognizer(cfg, components, video)` là một lớp cho cả hai nguồn. `video=False` chạy `_run_tasks_sync()` (xác minh rồi OCR tuần tự). `video=True` tạo `Tracker` và `ThreadPoolExecutor(track_tasks.workers=2)`.
- **Mô hình nạp một lần:** `Components` giữ detector, verifier, reader, classic. Mỗi request chỉ tạo một `Recognizer` nhẹ. Thiếu trọng số thì ghi vào `status` (hiện ở `/health`), không làm sập API.
- **Vì sao chọn cách này:**
  - Một sản phẩm, không phải ba pipeline so sánh với nhau (ADR-001, Bối cảnh).
  - Một đường mã dùng chung cho API, `scripts/infer.py` và `scripts/evaluate.py`, nên số đo ở E1/E2 là số của hệ thống chạy thật (docstring `pipeline.py`).
  - Chỉ YOLO nằm trên đường găng realtime; khâu khác chia đều theo vết (ADR-001, Hệ quả).
  - Mỗi khâu có cờ `enabled` trong `configs/pipeline.yaml`, nên ablation E2 là đổi cấu hình, không đổi mã (BC 2.3; `evaluation/experiments.py: ABLATIONS`).
  - Bỏ CNN phân loại riêng vì trùng đầu phân loại của YOLO, tốn thời gian chạy và công bảo trì (ADR-001).
  - Bỏ SVM chữ số riêng (23/10) vì VietOCR đọc số đúng trong thử nghiệm: bớt một mô hình và một tập dữ liệu (ADR-001).
- **Nếu bị hỏi sâu:**
  - Hình kiến trúc đặt xác minh trước theo vết, mã video chạy theo vết trước. Trả lời: hình là sơ đồ chức năng; mã tách luồng ảnh tĩnh / video (§12 #3).
  - Khung hiện tại không chờ tác vụ nền: `_update_tracks()` chỉ `submit` khi vết đến hạn (`refresh_every=10`) và chưa có tác vụ đang chạy. Kết quả OCR hiện ở các khung sau.
  - Crop tốt nhất của vết chọn theo `frame_score` (diện tích × độ nét, hàm của `ocr.py`, phần Minh).

#### Tác vụ nền theo vết
- **Vấn đề:** OCR mất khoảng 570 ms trên CPU (Docker, A2) và sẽ chặn phát hiện nếu chạy chung luồng khung.
- **Ý tưởng:** `_update_tracks()` lưu crop tốt nhất cho mỗi vết (`track.best_crop`), đẩy `_track_task` vào pool khi vết mới hoặc sau 10 khung. `_track_task` xác minh rồi `read_sign`, kết quả vào `track.readings` và `vote()`.
- **Vì sao chọn cách này:** FR-PIPE-12 (SRS) yêu cầu tác vụ theo vết không chặn luồng khung. Chọn crop tốt nhất và bỏ phiếu giảm đọc sai trên khung mờ (mã: `pipeline.py`).
- **Nếu bị hỏi sâu:** vết bị xác minh bác (`verified is False`) thì ẩn. Vì xác minh tắt mặc định nên nhánh này không chạy trong cấu hình chuẩn.

#### Bộ xác minh LightGBM: làm rồi tắt mặc định (T0/T1)
- **Vấn đề:** đề xuất ban đầu (`04_BAO_CAO_DE_XUAT` §6.3) cho phần "phương pháp truyền thống kết hợp ML" là bộ xác minh HOG + màu + hình dạng + Hu → LightGBM, nhắm precision ≥ 0,90 với recall giảm ≤ 0,03 (mục tiêu G2).
- **Ý tưởng:** mỗi mẫu là một box YOLO chạy ở `proposal_conf` 0,10 trên tập val; nhãn 1 nếu đúng lớp và IoU ≥ 0,5 (`label_candidates`). Đặc trưng: ngữ cảnh YOLO (điểm, lớp, kích thước, vị trí), màu HSV, hình học, 7 moment Hu, HOG qua PCA 16 chiều, độ nét. LightGBM, hiệu chỉnh isotonic, `GroupKFold` theo ảnh. Đầu ra thay điểm YOLO, `verified = score ≥ 0,5`.
- **Cách đo (T0, T1):**
  - T0 đo dư địa: phát hiện sai gồm 68–71 % là nền, 21–25 % sai lớp, 4–8 % định vị kém.
  - T1 bỏ dần nhóm đặc trưng, so với điểm YOLO thuần ở cùng recall 0,893, bootstrap 1 000 lần theo ảnh.
  - Fit trên val, đánh giá trên test.
- **Vì sao tắt:**
  - Điểm YOLO đã có AUC 0,941; xác minh đầy đủ chỉ +0,005 precision ở cùng recall, CI [−0,012; +0,022] chứa 0 (BC 3.6).
  - Bật xác minh ở ngưỡng 0,5 cho precision +0,085 nhưng recall −0,052 (vượt giới hạn −0,03), biển < 16 px −0,108. Đó là dịch điểm vận hành, không phải cải thiện (BC 3.7).
  - Chỉ có khoảng 500 mẫu âm trên val so với 1 828 mẫu dương, và dữ liệu đóng băng nên không thêm được ảnh nền khó (BC 3.6).
- **Vì sao vẫn giữ trong mã:** `load_components()` nạp verifier cả khi tắt để trang `/demo/dl` bật lại theo từng request, làm ablation trực tiếp. Khi bật, detector dùng `proposal_conf` 0,10 thay `conf` 0,25 (mã: `Recognizer.process`, `_verify_on`).
- **Thái độ báo cáo:** kết quả âm trung thực, không che (§15.1 mục 3). Tài liệu T1 đưa ba hướng A/B/C; nhóm chọn hướng B: dồn vai trò "phương pháp truyền thống" sang E8, T4, theo vết.
- **Nếu bị hỏi sâu:**
  - "Xác minh tăng precision 0,085 sao không dùng?" → chỉ dịch điểm vận hành; ở cùng recall là +0,005, CI chứa 0 (§15.2 #20).
  - Nhãn [CV + ML] hay [CV + DL]? → CV + ML; báo cáo còn lệch ba chỗ ghi CV + DL (§12 #2).
  - Hạng mục "+ HOG" cho P cùng recall 0,876 (+0,010 so với YOLO, CI [−0,006; +0,025]) là cao nhất bảng nhưng CI chứa 0.

#### Hệ thống CV đối chứng, tách khỏi hệ thống chính
- **Vấn đề:** học phần yêu cầu cả học sâu lẫn CV truyền thống. Cần một câu trả lời đo được cho "CV truyền thống làm được gì, thua ở đâu" mà không phụ thuộc điểm YOLO (T1 tài liệu, hướng B).
- **Ý tưởng:** `traditional.py` giải đủ phát hiện và phân loại không dùng mạng nơ-ron: HSV đỏ/xanh/vàng, mở-đóng 3×3, contour, lọc hình dạng (độ tròn bao lồi ≥ 0,75, số đỉnh `approxPolyDP`, solidity, tỉ lệ khung), NMS, rồi HOG 32×32 (324 chiều) + histogram HSV 16×4 (64 chiều) = 388 chiều, SVM RBF 28 lớp (27 lớp + nền). Mẫu nền là ứng viên màu-hình dạng có IoU < 0,1 với biển thật.
- **Vì sao tách khỏi hệ thống chính:**
  - Đối chứng chỉ có giá trị khi độc lập; nếu trộn vào YOLO thì không còn "hai hướng" để so (BC 2.3, README §2.2).
  - Dải màu HSV và HOG dùng chung `configs/verifier.yaml`, nên khác biệt giữa hai hướng nằm ở phương pháp, không ở tham số.
  - Cho phép trang `/compare` chạy hai hệ thống trên cùng ảnh.
- **Vì sao chọn HOG, có lớp nền, bao lồi:**
  - HOG bắt hình dạng ký hiệu; thêm màu HSV tăng 2,2 điểm vì HOG trên ảnh xám bỏ qua màu quy chuẩn (BC 3.5.2).
  - Lớp nền để SVM loại vùng màu giả (áo đỏ, mái tôn); SVM chỉ phân loại, vị trí do bước màu + contour tạo (§15.2 #16, #17).
  - Bao lồi vì viền đỏ biển cấm là vòng rỗng, độ tròn của chính đường bao thấp (BC 2.6.2).
  - SIFT-BoVW làm đối chứng âm để chứng minh việc chọn HOG (BC 2.6.2).
- **Nếu bị hỏi sâu:** SVM chỉ dò C ∈ {1, 10}, chọn C = 10 trên val. Ngưỡng hiển thị `min_confidence` 0,30 và các ngưỡng contour nằm trong `traditional.yaml`.

#### E8: vì sao cho phương pháp truyền thống sẵn vị trí
- **Vấn đề:** HOG + SVM không tự tìm biển. So thẳng với YOLO (phát hiện + phân loại) sẽ lẫn hai việc.
- **Ý tưởng:** theo cách tách đánh giá của GTSRB / GTSDB (BC 3.5.1), E8 so riêng khâu phân loại trên cùng 2 017 biển test. Phương pháp truyền thống nhận crop GT nới 10 %. YOLO phải tự tìm: lấy lớp của dự đoán điểm cao nhất có IoU ≥ 0,5 (conf ≥ 0,001); không có thì tính sai. Fit trên 9 449 crop train, chọn C trên 2 009 crop val.
- **Vì sao chọn cách này:**
  - Phương pháp truyền thống có lợi thế được cho vị trí, nên so công bằng là cột "trên biển YOLO tìm thấy" (1 956 biển, cùng mẫu cho mọi phương pháp).
  - Báo cả accuracy tổng (bỏ sót tính sai) lẫn trên biển tìm thấy, để người đọc tự tách lỗi định vị khỏi lỗi phân loại.
  - Δ ghép cặp bootstrap 2 000 lần theo biển, CI 95 %.
- **Phát hiện chính:** điểm yếu YOLO với biển nhỏ là tìm, không phải phân loại. Nút thắt của CV truyền thống là định vị (BC 3.5.3, 3.11.1).
- **Nếu bị hỏi sâu:**
  - Nói điều kiện trước, rồi mới nói 91,0 so với 92,4 (§16 checklist).
  - Biển ≥ 64 px thua rõ (−10,5 theo tài liệu, −10,4 theo báo cáo; lệch làm tròn §12 #7) do crop thu về 32×32 mất chi tiết.
  - 91,0 % gần mức HOG-SVM trên GTSRB nhưng khác dữ liệu nên không so trực tiếp (BC 3.5.2).

#### `ClassicRecognizer` và `make_recognizer` (S6)
- **Vấn đề:** hệ thống CV chỉ chạy ở trang so sánh trên ảnh tĩnh. README S6 muốn video và webcam chọn được DL hoặc CV, CV chạy thời gian thực.
- **Ý tưởng:** `ClassicRecognizer` có cùng giao diện `process(frame) → FrameResult` và `close()` với `Recognizer`. Luồng: enhance → `traditional.detect()` → bỏ lớp nền của SVM → Kalman. `make_recognizer(cfg, components, method)` trả `Recognizer` cho `"dl"`, `ClassicRecognizer` cho `"cv"`, báo lỗi với giá trị khác.
- **Vì sao chọn cách này:**
  - Cùng giao diện nên `WS /stream` và `JobManager` gọi `make_recognizer(..., method)` mà không cần biết hệ thống nào chạy (mã: `pipeline.py`; §9.6 (j2)).
  - Dùng lại `Tracker`, `enhance`, `FrameResult` có sẵn, nên không thêm một vòng lặp video thứ hai (suy luận — Hoàn tự xác nhận).
  - Không có xác minh và OCR vì hai khâu đó chỉ thuộc hệ thống học sâu (docstring `ClassicRecognizer`). Công tắc DL/CV ở web khóa các tùy chọn chỉ có ở DL.
- **Nếu bị hỏi sâu:**
  - Docstring ghi 20–25 ms / khung 1280 px trên CPU, nhưng con số này không có trong báo cáo và chưa đo theo giao thức nhóm. Báo cáo ghi pipeline CV 50–225 ms / ảnh trên CPU (BC 3.9). Không dùng 20–25 ms làm kết quả.
  - Chế độ này là minh họa chức năng; chưa đo độ ổn định nhãn (E6).

#### Giao thức đánh giá: ngưỡng 0,25, IoU 0,5, bootstrap
- **Vấn đề:** số tổng dễ gây hiểu lầm. Precision thư viện 0,920 khác precision tại ngưỡng hiển thị 0,860; mAP cùng nguồn 0,89–0,91 khác cảnh ít giống train (precision 0,749); một khâu có thể chỉ dịch điểm vận hành (BC 3.11.2).
- **Ý tưởng:** chỉ số chính là P, R, F1 tại ngưỡng hiển thị 0,25, đúng lớp, IoU ≥ 0,5 (`evaluate_detections`, `evaluate.py detect`). Tách recall theo bốn nhóm kích thước (< 16, 16–32, 32–64, ≥ 64 px) và theo lớp. CI 95 % bootstrap theo ảnh, ghép cặp khi so hai cấu hình; Wilson cho tỉ lệ theo lớp. Ba nhóm tương đồng pHash (≤ 10, 11–14, ≥ 15 bit) thay tập ngoài phân phối. Ảnh xấu giả lập: γ 2,5 và 3,5, nhiễu Gauss σ 15, mờ chuyển động 9 px.
- **Vì sao chọn cách này:**
  - Ngưỡng 0,25 là điều người dùng nhìn thấy; ngưỡng tối ưu F1 của thư viện thì không. Ma trận nhầm lẫn Ultralytics 8.4 ghép cả dự đoán 0,001 nên không dùng làm bằng chứng (BC 2.7.3).
  - Theo kích thước vì hơn nửa số biển cạnh < 32 px; trung bình che điểm yếu biển nhỏ (BC 2.7.3).
  - Quy tắc "khác biệt khi CI của hiệu không chứa 0" tránh kết luận từ chênh lệch nhỏ (BC 2.7.3).
  - So ở cùng recall khi đánh giá khâu lọc, vì dịch ngưỡng làm precision tăng mà không có thông tin mới (T1).
  - Mọi lần chạy ghi `experiments/registry.csv` (mã thí nghiệm, commit, cấu hình, môi trường, kết quả), nên số trong báo cáo truy được về một lần chạy (BC 2.7.1).
- **Nếu bị hỏi sâu:**
  - Bootstrap theo ảnh: ảnh cùng cụm có thể phụ thuộc, CI có thể hẹp; CI không phản ánh biến động giữa các lần huấn luyện (một seed) (§15.2 #37).
  - Tập test không tham gia chọn trọng số, nhưng 1280 px (T3) và tắt xác minh (T1) dựa trên đo trên test, nên E1 không hoàn toàn độc lập (§12 #1).
  - CI chứa 0 không có nghĩa hai phương pháp bằng nhau; chỉ là chưa đủ bằng chứng (§15.2 #36).

#### Ablation E2 và các thí nghiệm do Hoàn thiết kế
- **Ý tưởng:** `ABLATIONS` trong `experiments.py` tắt dần khâu của cùng một pipeline: `yolo_only`, `+enhance`, `+verifier`, `full`. `apply_ablation()` sao chép cấu hình và đặt cờ `enabled=False`. OCR tắt khi đo vì không ảnh hưởng phát hiện (docstring `evaluate.py`).
- **Vì sao chọn cách này:** đo từng khâu trên cùng ảnh, cùng trọng số. Kết quả: tăng cường thích nghi +0,041 recall trên ảnh tối, không đổi ảnh thường; xác minh là dịch điểm vận hành (BC 3.7).
- **Thiết kế T4/E4:** ba nhánh (không xử lý / thích nghi / luôn áp) trên ảnh làm xấu giả lập, ngưỡng chất lượng chọn từ thống kê S1 chứ không tinh chỉnh trên test. Nhánh "luôn áp" làm bằng chứng cho việc cần bước đánh giá chất lượng (số của khâu này thuộc Thịnh).
- **Nếu bị hỏi sâu:** E2 đo ở imgsz 960 (trước khi đổi mặc định), E1 ở 1280; hai bảng không cộng trực tiếp. "full" trùng "+ bộ xác minh" vì theo vết không áp dụng cho ảnh tĩnh.

### Bằng chứng

Điều kiện chung: test `processed/v1`, 826 ảnh, 2 017 biển; ngưỡng 0,25, đúng lớp, IoU ≥ 0,5; RTX 4060 Laptop; một lần chạy, một trọng số `20261029-1030_yolo11s_960`.

| Chỉ số | Giá trị | Mục |
|---|---|---|
| E1 hệ thống mặc định (1280 px, tăng cường bật, xác minh tắt) | P 0,862 · R 0,917 · F1 0,889; recall < 16 px 0,734; 22,5 ms / ảnh (chưa gồm OCR) | BC 3.7 |
| So với S1 (960 px, không tăng cường) | R 0,893 → 0,917; R < 16 px 0,634 → 0,734; P giữ nguyên | BC 3.7 |
| E1 trên ảnh làm tối γ 2,5 | P 0,884 · R 0,866 · F1 0,875; 34,8 ms / ảnh | BC 3.7 |
| E2 YOLO thuần (960 px) | P 0,861 · R 0,893 · F1 0,877; R < 16 px 0,634 | BC 3.7 |
| E2 + tăng cường thích nghi | P 0,860 · R 0,893; tối: R 0,813 → 0,854 | BC 3.7 |
| E2 + xác minh (ngưỡng 0,5) | P 0,946 · R 0,841 · F1 0,891; R < 16 px 0,526 | BC 3.7 |
| T0 phát hiện sai | nền 68–71 %, sai lớp 21–25 %, định vị kém 4–8 % | BC 3.6 |
| T1 điểm YOLO | AUC 0,941; P cùng recall (R 0,893) 0,864 | BC 3.6 |
| T1 xác minh đầy đủ | AUC 0,934; ΔP cùng recall +0,005, CI [−0,012; +0,022] | BC 3.6 |
| T1 chỉ đặc trưng thủ công | AUC 0,856 | BC 3.6 |
| E8 phân loại, accuracy (CI 95 %) | HOG + màu + SVM 0,910 (0,897–0,922); YOLO11s 0,924 (0,912–0,935); HOG + SVM 0,888; SIFT-BoVW 0,711 | BC 3.5.2 |
| E8 trên 1 956 biển YOLO tìm thấy | HOG + màu 0,920; YOLO 0,953 | BC 3.5.2 |
| E8 Δ ghép cặp (HOG + màu − YOLO), tất cả | −0,033, CI [−0,046; −0,019] | BC 3.5.2 |
| E8 biển < 16 px, Δ ghép cặp | +0,020, CI [−0,026; +0,066] (không khác biệt); YOLO bỏ sót 15,5 % | BC 3.5.2 |
| E8 tốc độ | 1,6–2,7 ms / crop trên CPU (YOLO 22 ms / ảnh gồm tìm biển) | BC 3.5.2 |
| So sánh định tính | YOLO 22 phát hiện, CV truyền thống 8 trên ảnh 16 biển; HOG + màu đồng ý với YOLO ở 14/22 | BC 3.5.3 |
| Tốc độ CV đối chứng | 50–225 ms / ảnh trên CPU (ảnh mẫu) | BC 3.9 |

### Giới hạn

- Một lần huấn luyện, một seed: CI chưa phản ánh biến động giữa các lần huấn luyện (BC 3.11.3).
- Val dùng nhiều việc: chọn epoch YOLO và học bộ xác minh. Test chưa dùng cho lựa chọn trọng số nhưng đã dùng để quyết 1280 px và tắt xác minh (§12 #1, BC 3.11.3).
- Bộ xác minh thiếu mẫu âm (khoảng 500 so với 1 828) và chưa thử đổi mục tiêu thành "biển / không phải biển"; T1 là một lần chạy LightGBM (`random_state` 0), siêu tham số mặc định.
- E8: phương pháp truyền thống có lợi thế được cho vị trí; SVM chỉ dò C ∈ {1, 10}.
- Hệ thống CV đối chứng chỉ có so sánh định tính toàn pipeline (BC 3.5.3); chưa có P/R phát hiện đầu-cuối của nó trên toàn test theo giao thức của nhóm (suy luận từ báo cáo — Hoàn tự xác nhận).
- E2 và T4/E4 ablation đo ở 960 px, E1 ở 1280 px. Ảnh xấu là giả lập, không phải ảnh đêm thật.
- Chưa đo E6 (độ ổn định nhãn theo vết) vì không có video đường phố thật; `ClassicRecognizer` và webcam GPU qua web chưa đo định lượng.
- Hai điểm báo cáo còn lệch: nhãn bộ xác minh "[CV + DL]" so với "[CV + ML]" (§12 #2); thứ tự xác minh / theo vết trên hình so với mã (§12 #3).

### Nối với người khác

- **Nhận từ Dưỡng:** chia 70/15/15 theo cụm pHash, đóng gói v1 và ảnh suy giảm. Không có chia cụm thì mọi CI đều quá lạc quan.
- **Nhận từ Minh:** `detector.py` (YOLO, trọng số), `tracking.py`, `ocr.py` (`read_sign`, `frame_score`, `vote`), API gọi `make_recognizer`. Hoàn ghép các khâu này trong `Recognizer.process()`.
- **Nhận từ Thịnh:** `enhance.py` (`assess`, `needed_ops`, `enhance`), `value_region`; đặc trưng vùng của `verifier.py` theo docstring tệp (README §5 ghi `verifier.py` chỉ có Hoàn). Hoàn gọi trong cả `Recognizer` và `ClassicRecognizer`.
- **Nhận từ Quý:** hậu xử lý OCR (`parse_value`, `correct_text`, `parse_meaning`, `vote`) và cột `meaning` của `classes.yaml` (còn rỗng, §12 #20).
- **Nhận từ Dưỡng (danh mục lớp):** `classes.yaml` với `has_value`, `has_text`, `value_unit` mà `_run_tasks_sync` tra khi quyết có OCR (README §4.6 S1).
- **Đưa cho:** Minh (API, job video, WebSocket dựa trên `make_recognizer`), Thịnh (web demo dùng cấu hình và kết quả), Dưỡng (`scripts/evaluate.py` tái dùng cho benchmark), Quý (số liệu và hình cho báo cáo; slide chung).

### Câu hỏi hay gặp về phần này

Số câu trong §15.2: 2, 3, 4, 16, 17, 19, 20, 21, 32, 33, 35, 36, 37, 38, 44, 45, 46.

**Vì sao một lớp `Recognizer` cho cả ảnh và video, không viết hai pipeline?**
→ Một đường mã cho API, infer và evaluate, nên số đo E1/E2 là số của hệ thống chạy thật.
- `video=False` chạy xác minh và OCR đồng bộ; `video=True` thêm `Tracker` và pool nền (mã: `pipeline.py`; ADR-001).

**Vì sao so precision ở cùng recall, không ở cùng ngưỡng?**
→ Đổi ngưỡng làm precision tăng nhưng recall giảm; đó là dịch điểm vận hành, không phải thông tin mới.
- Ở cùng recall 0,893 xác minh chỉ +0,005, CI chứa 0 (BC 3.6, 3.7).

**Vì sao bộ xác minh vẫn được nạp khi đang tắt?**
→ Để web bật lại theo từng request và làm ablation trực tiếp trên giao diện.
- `/health` ghi "tắt (cấu hình)" khi không có trọng số, hoặc "loaded" khi đã nạp (mã: `load_components`).

**Vì sao không đo toàn bộ pipeline CV trên cả test mà chỉ làm E8 và so định tính?**
→ E8 đo được rõ phần phân loại, không phụ thuộc định vị; so định tính cho thấy định vị là nút thắt (BC 3.5.3).
- Đây là giới hạn của phép so sánh: chưa có P/R phát hiện đầu-cuối của hệ thống CV (suy luận — Hoàn tự xác nhận).

**Vì sao `ClassicRecognizer` không có xác minh và OCR?**
→ Hai khâu đó thuộc hệ thống học sâu; hệ thống CV chỉ gồm tăng cường, màu-hình dạng, HOG + SVM, theo vết.
- Công tắc DL/CV ở web khóa các tùy chọn không dùng được với CV (§9.3 trang Video, Webcam).

**Vì sao E2 đo ở 960 px còn E1 ở 1280 px?**
→ E2 chạy trước khi T3 đổi mặc định sang 1280; đổi mặc định sau.
- Vì vậy hai bảng so riêng, không cộng (BC 3.7).

### Câu trả lời 1 phút

**Hoàn (TV1)**

- **Việc:**
  > Em thiết kế giao thức đánh giá chung cho mọi thí nghiệm: chấm ở ngưỡng hiển thị 0,25, đúng lớp, IoU ≥ 0,5, tách theo kích thước biển, có khoảng tin cậy bootstrap.
  > Trên giao thức đó em làm T0/T1 cho bộ xác minh LightGBM.
  > Em xây hệ thống CV đối chứng HSV → hình thái học → contour → HOG + màu → SVM và thiết kế E8 sao cho so công bằng: phương pháp truyền thống được cho sẵn vị trí, nên phải so thêm trên 1.956 biển YOLO tìm thấy.
- **Bằng chứng:**
  > T0 cho thấy 68–71 % phát hiện sai là vùng nền, nghe thì có nhiều chỗ để sửa, nhưng điểm của YOLO đã đạt AUC 0,941.
- **Quyết định:**
  > Ở cùng recall, bộ xác minh chỉ hơn +0,005 precision, CI từ −0,012 đến +0,022 chứa 0, nên nhóm tắt mặc định và ghi là kết quả âm.
- **Giới hạn:**
  > Chỉ một lần huấn luyện, CI chưa phản ánh biến động giữa các seed.
- **Nối:**
  > Phần của em dựa trên việc chia cụm của Dưỡng; không có nó thì mọi CI đều quá lạc quan.

---

## Hồ sơ: Thịnh (TV2)

### Phần việc
Theo `phancong.tex` (nhiệm vụ 5 và 10) và README §4.3, §5. Thịnh phụ trách các khâu xử lý ảnh truyền thống có đặc tả rõ và giao diện web (cùng Dưỡng ở trang Thư viện, Dữ liệu).

| Việc | Tệp / hàm chính | Mục báo cáo liên quan |
|---|---|---|
| Đánh giá chất lượng ảnh | `enhance.py`: `assess`, `FrameQuality`, `needed_ops` | BC 2.6.1, BC 1.4.3 |
| Tăng cường thích nghi | `enhance.py`: `auto_gamma`, `gamma_correct`, `clahe_lab`, `enhance`; ngưỡng `configs/pipeline.yaml` (`quality`, `enhance`) | BC 2.6.1, BC 3.4 (T4) |
| Spike S1 chọn ngưỡng | `scripts/spike_enhance.py`; hình `report/figures/spike_enhance/` | BC 2.6.1 |
| Kiểm thử tăng cường | `tests/test_enhance.py` (4 test: đo tối/sáng, ngưỡng, gamma, `ops` rỗng giữ nguyên ảnh) | BC 2.6.1 |
| Cắt vùng số cho OCR | `ocr.py`: `value_region`, `_clahe_bgr`; `configs/ocr.yaml` mục `value` | BC 2.5.2, BC 3.8 |
| Vẽ kết quả lên ảnh / video | `visualize.py`: `draw`, `label_of`, `SUPERCLASS_COLORS` | BC 3.10 |
| Khung giao diện và trang | `web/src/App.tsx`, `layout/`, `components/ui.tsx`, `styles.css`, `theme.tsx`; `DlDemoPage`, `TraditionalPage`, `ComparePage`, `PipelinePage`, `VideoPage`, `WebcamPage`, `ResultsPage`, `DashboardPage`, `AboutPage` | BC 3.10 |
| Bảng cài đặt dùng chung (04/12) | `web/src/settings.tsx` (`SettingsProvider`, `useSettings`, `pipelineParams`), `components/SettingsPanel.tsx` | BC 3.10 |
| Tab `inputs/` (04/12) | `components/InputPicker.tsx` (`pickInputImage`, `autoPick`), `api/useInputs` | BC 3.10 |
| Chế độ thời gian thực (04/12) | `components/useRealtime.ts`, `SeenList.tsx`, `VideoPage.tsx` (chế độ `realtime` / `job`) | BC 3.10, BC 3.9 |
| Công tắc DL / CV trên Video, Webcam (04/12) | trường `method` trong `settings.tsx`, mục "Hệ thống" trong `SettingsPanel` | BC 3.10 |
| Số liệu tĩnh cho web | `scripts/export_web_data.py` → `web/public/data/*.json` | BC 3.10 |
| Hình minh hoạ báo cáo | `BaoCao/Nhom07/figures/` (ảnh định tính, ảnh giao diện) | BC 3.10 |

Ghi chú nguồn:
- Phần mới 04/12 (`settings`, `inputs/`, thời gian thực, DL/CV) chỉ có trong README và utcitour; `phancong.tex` ghi gộp vào "giao diện web". Phía máy chủ (`GET /settings`, `GET /inputs`, `WS /stream`, `ClassicRecognizer`) do Minh và Hoàn làm; Thịnh làm phía trình duyệt.
- README §4.3 (S6) ghi thêm "video demo" cho Thịnh; `phancong.tex` không có việc này, và đến 04/12 repo không có video demo. Chỉ nói theo `phancong.tex`.
- `visualize.py` ghi "Phụ trách: TV3 — S2" trong docstring; README §5 ghi Thịnh là người chính, Minh phối hợp. Theo README và `phancong.tex`.
- `ocr.py` chia ba người: Thịnh chỉ giữ `value_region`; VietOCR, `text_lines`, `find_sub_sign` là của Minh; hậu xử lý là của Quý.

### Ý đồ và cách tư duy

#### Đánh giá chất lượng trước khi tăng cường
- **Vấn đề:** ảnh tối hoặc tương phản thấp làm YOLO mất tín hiệu biển. Xử lý mạnh mọi ảnh lại có thể làm hại ảnh tốt và ảnh nhiễu (BC 2.6.1).
- **Ý tưởng:** `assess()` thu ảnh về rộng 320 px (`downscale_width`, `INTER_AREA`), đo ba chỉ báo trong `FrameQuality`.
  - `mean_v`: độ sáng trung bình kênh V của HSV, thang 0–1.
  - `std_l`: độ lệch chuẩn kênh L của Lab, thang 0–1, đo tương phản.
  - `laplacian_var`: phương sai Laplacian trên ảnh xám, đo chi tiết cao / nhiễu.
- `needed_ops()` lấy hợp các điều kiện: `mean_v` < 0,30 → gamma + CLAHE; `std_l` < 0,13 → CLAHE; `laplacian_var` > 4000 → lọc song phương. Không thỏa điều kiện nào thì ảnh đi thẳng, không bị chạm tới.
- **Vì sao chọn cách này:**
  - Bằng chứng T4: "luôn Gamma + CLAHE" làm recall ảnh nhiễu giảm 0,799 → 0,706 (ΔR −0,093; CI −0,109 đến −0,077) và ảnh mờ 0,748 → 0,734; chế độ thích nghi giữ nguyên hai loại ảnh này (BC 3.4). Đây là lý do duy nhất cần bước đánh giá.
  - Trên ảnh gốc, chế độ thích nghi chỉ xử lý 2,8 % ảnh nên không làm hại ảnh tốt (BC 3.4).
  - Đo trên ảnh 320 px để rẻ: docstring `enhance.py` ghi "< 1 ms", nên chạy được mỗi khung video (mã: `enhance.py` docstring).
  - Ngưỡng lấy theo phân vị trên dữ liệu thật, không đoán: spike S1 đo toàn bộ ảnh bằng `spike_enhance.py` (phân vị 5 % của độ sáng và tương phản, 95 % của Laplacian). Kết quả: ngưỡng tối 0,30 chạm 1,7 % ảnh, tương phản 0,13 chạm 1,3 %, Laplacian 4000 chạm 0,6 % (mã: chú thích `configs/pipeline.yaml`).
  - Ngưỡng chọn ở Sprint 1, trước khi có tập test của các thí nghiệm, nên T4 không dùng test để chỉnh ngưỡng (BC 2.6.1).
  - Dùng V cho độ sáng vì V tách độ sáng khỏi sắc độ. Dùng L (Lab) cho tương phản vì L tách độ sáng khỏi màu a*, b* (suy luận — Thịnh tự xác nhận lý do chọn mỗi kênh cho từng chỉ báo).
- **Nếu bị hỏi sâu:**
  - "Sao thích nghi kém 'luôn áp' trên ảnh tối?" → ngưỡng μV < 0,30 bỏ sót 20–32 % ảnh đã làm tối (thích nghi: rất tối 0,822 so với 0,854); đổi lại không hại ảnh nhiễu, mờ, tốt. Chọn lại ngưỡng trên val là hướng phát triển (BC 3.4).
  - "Laplacian có nhận ra nhiễu thật?" → không; phương sai Laplacian cao cả với tán lá và chữ, nên trong T4 nhánh lọc song phương không kích hoạt và chưa có bằng chứng khử nhiễu (BC 3.4).

#### Tăng cường: Gamma, CLAHE, lọc song phương
- **Vấn đề:** mỗi lỗi ảnh cần một phép riêng: tối cần gamma, tương phản thấp cần CLAHE, nhiễu cần lọc giữ biên.
- **Ý tưởng:** `enhance()` chạy theo thứ tự gamma → CLAHE → song phương, mỗi phép chỉ chạy nếu có trong `ops`.
  - `auto_gamma`: γ = clip(ln μV / ln 0,5; 0,4; 3,0), rồi I' = 255·(I/255)^(1/γ) bằng bảng tra `cv2.LUT`. Ảnh tối → γ > 1 → ảnh sáng lên; nói "về gần 0,5", không nói "đúng 0,5" (BC 2.6.1).
  - `clahe_lab`: CLAHE kênh L của Lab, `clip_limit` 2,0, lưới 8×8; chỉ đổi L nên màu đỏ, xanh, vàng của biển ít lệch (BC 2.6.1).
  - `cv2.bilateralFilter` d=5, σ màu = σ không gian = 50: làm mịn vùng đồng đều, giữ biên (BC 2.6.1).
- **Vì sao chọn cách này:**
  - Gamma tự động theo từng ảnh thay cho gamma cố định: mức tối khác nhau, γ kẹp 0,4–3,0 để không bùng nổ với ảnh gần đen (mã: `auto_gamma`).
  - CLAHE cục bộ có giới hạn tương phản thay cho cân bằng histogram toàn ảnh: cân bằng toàn ảnh dùng một phép chung cho cả khung, dễ cháy vùng sáng; CLAHE cắt histogram theo ô để không khuếch đại quá (BC 1.4.3; câu 65).
  - Song phương thay cho Gaussian: Gaussian làm mờ cả biên và nét chữ trên biển, đúng thứ cần giữ (BC 1.4.4; câu 66).
  - Gamma + CLAHE đi cùng nhau khi tối: gamma kéo độ sáng chung, CLAHE sửa tương phản cục bộ sau đó (suy luận từ `needed_ops` — Thịnh tự xác nhận).
- **Nếu bị hỏi sâu:** "Sao CLAHE tăng nhiễu?" → CLAHE khuếch đại tương phản cục bộ nên khuếch đại luôn nhiễu; đó là cơ chế làm hại ảnh nhiễu trong T4 (BC 3.4).

#### Cắt vùng số cho OCR (`value_region`)
- **Vấn đề:** VietOCR đọc chữ trên dòng; biển có giá trị số (tốc độ, chiều cao) có đĩa trắng trong viền đỏ. Nếu đưa nguyên crop biển vào, viền đỏ trên và dưới bị đọc thành ký tự, ký tự nhỏ khó đọc (BC 2.5.2; mã: chú thích trong `value_region`).
- **Ý tưởng:** `value_region(crop, cfg)` làm bốn bước.
  - Từ chối crop có chiều thấp hơn `min_crop_height` = 40 px (trả `None`, chờ khung gần hơn).
  - Cắt đĩa trong: giữ `inner_disc_ratio` = 0,78 đường kính, bỏ viền đỏ.
  - Chỉ giữ dải giữa theo chiều dọc (từ 18 % đến 82 % chiều cao), vì số nằm ngang giữa biển.
  - Phóng 3 lần bằng `INTER_CUBIC`, rồi CLAHE kênh L (`_clahe_bgr`).
- **Vì sao chọn cách này:**
  - Bỏ viền đỏ để VietOCR không nhận viền là nét ký tự (mã: chú thích trong hàm).
  - Phóng to vì biển nhỏ chỉ vài chục pixel; nội suy không tạo thêm chi tiết nhưng đưa kích thước về gần mức VietOCR học (BC 2.5.2; câu 9 nói nội suy không tạo chi tiết). Lý do "gần mức VietOCR học" là suy luận (suy luận — Thịnh tự xác nhận).
  - CLAHE sau phóng to để chữ số tách khỏi nền trắng khi ảnh tối, mờ.
  - Ngưỡng 40 px: crop nhỏ hơn thì đọc dễ sai; hệ thống chờ khung gần hơn thay vì đọc bừa. Với video, vùng đọc là khung có tích diện tích và độ nét lớn nhất của vết (BC 2.5.2).
  - Quy tắc "không đoán": chưa phân biệt được 50 và 60 thì để trống (BC 2.5.2), phần này của Quý.
- **Nếu bị hỏi sâu:** "Độ chính xác đọc số bao nhiêu?" → chưa đo định lượng, không có nhãn chữ và số; chỉ đánh giá định tính (BC 3.8).

#### Vẽ kết quả (`visualize.py`)
- **Vấn đề:** ảnh kết quả trả từ API và video xuất cần khung, nhãn tiếng Việt có dấu; `cv2.putText` không hỗ trợ Unicode.
- **Ý tưởng:** `draw()` đổi sang Pillow, vẽ khung màu theo siêu lớp (cấm đỏ, nguy hiểm vàng, hiệu lệnh xanh dương, chỉ dẫn xanh lục, khác xám) và nhãn "#mã vết · tên · giá trị · độ tin cậy"; thêm dòng chữ và "Biển phụ:" khi có. Cỡ chữ và nét vẽ tính theo chiều cao ảnh; nhãn tự đổi xuống dưới khung khi sát mép trên.
- **Vì sao chọn cách này:** màu khớp `web/src/styles.css` để ảnh trên server và khung trên canvas cùng nhìn (mã: chú thích `SUPERCLASS_COLORS`); chọn màu theo siêu lớp để người xem nhận nhóm biển ngay (suy luận — Thịnh tự xác nhận).
- **Nếu bị hỏi sâu:** "Sao dùng Pillow?" → `cv2.putText` chỉ hiển thị ASCII; tên lớp tiếng Việt cần phông TrueType (mã: `FONTS`, `_font`).

#### Giao diện web giải thích phương pháp
- **Vấn đề:** hội đồng cần thấy vai trò của từng kỹ thuật và kiểm chứng số liệu; một trang "tải ảnh, ra khung" không làm được việc đó (SRS: giảng viên, hội đồng "hiểu vai trò từng kỹ thuật").
- **Ý tưởng:** nhiều trang, mỗi trang chứng minh một điều (BC 3.10).
  - `/pipeline`: sơ đồ hai hệ thống; chạy một ảnh, xem chỉ số chất lượng, ảnh tăng cường, kết quả YOLO, vùng số.
  - `/demo/dl`: bật tắt từng khâu, đổi 960 / 1280, mô phỏng ảnh tối, nhiễu, mờ; dựng lại trực tiếp T3, T4, E2.
  - `/demo/traditional`: mặt nạ HSV, vùng ứng viên, HOG, SIFT, lớp SVM.
  - `/compare`: hai hệ thống trên cùng ảnh; biểu đồ E8, T4.
  - `/results`, `/`, `/about`: đường cong huấn luyện, CI, E1/E2/T3; KPI; công nghệ.
- **Vì sao chọn cách này:**
  - Mỗi giai đoạn trong `PipelinePage` ghi nhãn CV hay DL, tệp và lý do kèm kết quả đo; bảo vệ thấy ngay phần nào là CV truyền thống (mã: `DL_PIPE`, `CV_PIPE`).
  - Bật tắt khâu trên giao diện biến ablation thành thao tác trực tiếp, thay vì chỉ có bảng số (BC 3.10).
  - Số liệu tĩnh của trang Kết quả, Dữ liệu, Dashboard xuất sẵn bằng `export_web_data.py` ra JSON nhỏ (vài chục KB) và commit; web hiển thị cả khi không có dataset hoặc API chưa nạp mô hình, thiếu nguồn nào bỏ qua mục đó (mã: docstring `export_web_data.py`).
  - Hợp đồng API (`schemas.py` ↔ `web/src/api/types.ts`) chốt trước; đổi hợp đồng cần cả backend và frontend đồng ý (README §4.1).
- **Nếu bị hỏi sâu:** "Số trên trang Kết quả lấy từ đâu?" → từ `docs/danh_gia/*.csv`, `reports/*`, `results.csv` của run, sổ thí nghiệm, qua `export_web_data.py`; không gõ tay (mã: docstring).

#### Bảng cài đặt dùng chung và tab `inputs/` (04/12)
- **Vấn đề:** mỗi trang demo có cấu hình riêng thì người dùng phải chỉnh lại ở từng trang, và kết quả giữa các trang không so được. Demo cần mở ảnh, video có sẵn mà không phải tải lên mỗi lần (README §4.3, S6).
- **Ý tưởng:**
  - `SettingsProvider` giữ một `DemoSettings` (imgsz, enhance, verifier, tiled, ocr, degrade, method). Mặc định lấy từ `api.settings()` (đúng `configs/pipeline.yaml`); chỉnh trên web ghi vào `localStorage` khóa `utci.demoSettings`; nút "Mặc định" gọi `reset()`. Có `FALLBACK` khi API chưa trả lời.
  - `SettingsPanel` nhận `fields` để ẩn mục trang không dùng, không tạo cấu hình riêng. Khi `method = cv` thì khóa các mục chỉ có ở DL (kích thước, xác minh, OCR).
  - `pipelineParams()` tạo tham số gửi lên API; mô phỏng ảnh xấu (`degrade`) tách riêng, không đi cùng.
  - `InputPicker` có chip "Thư mục inputs/" (mặc định, tự chọn ảnh đầu tiên khi `autoPick`), ảnh mẫu theo nhóm, và Dropzone; nút "Quét lại" gọi lại danh sách.
- **Vì sao chọn cách này:** một nguồn cấu hình bảo đảm cùng một cài đặt cho ảnh, so sánh, video, webcam (mã: ghi chú đầu `settings.tsx`); lưu trình duyệt để demo mở lại không mất; mặc định theo máy chủ để web luôn khớp `configs/pipeline.yaml` khi chưa chỉnh gì. Đọc ảnh từ `inputs/` bỏ bước tải lên khi demo trước hội đồng (README §4.3).
- **Nếu bị hỏi sâu:** "Nếu đổi cấu hình ở trang Video thì trang Ảnh có đổi?" → có, vì dùng chung `useSettings`; cố ý, nhóm cần một cấu hình duy nhất.

#### Chế độ thời gian thực và back-pressure (`useRealtime`)
- **Vấn đề:** phát video trên trình duyệt và nhận diện song song, trong khi nhận diện chậm hơn tốc độ phát (webcam CPU 1280 px chỉ 3,5–9,3 FPS, BC 3.9). Gửi mọi khung sẽ dồn hàng đợi và độ trễ tăng dần.
- **Ý tưởng:** `useRealtime.start(video, canvas, opts)` mở `WebSocket /stream`, vòng lặp một khung trên đường bay.
  - `send()` chụp khung từ `<video>`, thu về `maxWidth` (1280 cho video, 960 cho webcam), mã hóa JPEG 0,85 bằng `OffscreenCanvas.convertToBlob`, gửi.
  - Chỉ trong `ws.onmessage` mới gọi `send()` lần nữa: khung kế tiếp chỉ đi khi kết quả khung trước đã về. Đó là back-pressure một khung.
  - Kết quả vẽ lên canvas bằng khung đã gửi (`grab` còn giữ nguyên), nên khung và hộp luôn khớp nhau.
  - `seen` gom biển theo `track_id` cho `SeenList`; với tệp video ghi thêm giây xuất hiện đầu tiên (`sentAt = video.currentTime`) và tự dừng khi `video.ended`.
- **Vì sao chọn cách này:**
  - Khi máy chậm, các khung ở giữa bị bỏ; video vẫn chạy đúng thời gian thực, FPS nhận diện tự giảm (mã: chú thích `useRealtime`; BC 3.9 giải thích webcam CPU chậm mà không trễ cộng dồn).
  - Phương án khác: gửi theo bộ đếm giờ cố định (dồn hàng đợi, trễ tăng) hoặc xử lý cả video nền (có chế độ "Xuất video", không xem được trực tiếp). Nhóm giữ cả hai chế độ (BC 3.10).
  - `OffscreenCanvas` vì `toBlob` của canvas mất tới ~1 s khi trang bận vẽ (mã: chú thích `makeGrab`). Lý do này lấy từ chú thích trong mã, chưa có số đo của nhóm.
  - Mỗi kết nối một bộ nhận diện riêng với tracker riêng; phần này ở phía Minh và Hoàn (`make_recognizer`).
- **Nếu bị hỏi sâu:** "Realtime chưa?" → chất lượng + tăng cường + phát hiện mất 22,5 ms/ảnh trên RTX 4060 Laptop (≈ 44 FPS lý thuyết, chưa gồm OCR); webcam GPU qua web chưa đo; chế độ này chứng minh chức năng, chưa đo độ ổn định (§15.2 câu 41; BC 3.9).

#### Công tắc DL / CV trên Video và Webcam
- **Vấn đề:** hệ thống đối chứng CV chỉ được thử trên ảnh; Hoàn làm `ClassicRecognizer` + `make_recognizer`, Minh thêm tham số `method` cho job video và `/stream` (04/12, README §4.2, §4.4 S6); web cần cho chọn.
- **Ý tưởng:** trường `method` (`dl` hoặc `cv`) nằm trong cài đặt chung, chuyển thành `Seg` "Hệ thống" trong `SettingsPanel`; `pipelineParams` gửi `method` lên `/stream` và job video. Chọn CV thì khóa kích thước suy luận, xác minh, OCR, và `settingsLabel` hiện nhãn "CV truyền thống".
- **Vì sao chọn cách này:** cho phép so hai hệ thống trên cùng video, đúng tinh thần đối chứng của đề tài (BC 3.5). Nút bị khóa nói rõ "Chỉ áp dụng cho hệ thống học sâu" để người xem biết CV không có các khâu đó (mã: `dlOnly`).
- **Nếu bị hỏi sâu:** "CV trên video có đo không?" → chưa; chỉ minh họa chức năng (§14).

### Bằng chứng
Điều kiện chung: tập test 826 ảnh, YOLO 960 px, CI bootstrap ghép cặp 1.000 lần, recall ở ngưỡng hiển thị 0,25 (BC 3.4).

| Điều kiện | Không xử lý | Thích nghi (% ảnh xử lý; R; ΔR) | Luôn gamma + CLAHE (R; ΔR) |
|---|---|---|---|
| Ảnh gốc | 0,893 | 2,8 %; 0,892; −0,001 | 0,890; −0,003 |
| Tối γ 2,5 | 0,810 | 68,2 %; 0,853; +0,044 | 0,873; +0,063 |
| Rất tối γ 3,5 | 0,686 | 80,5 %; **0,822**; **+0,136** (+0,116; +0,155) | 0,854; +0,168 |
| Nhiễu σ 15 | 0,799 | 2,8 %; 0,799; 0,000 | **0,706; −0,093** (−0,109; −0,077) |
| Mờ chuyển động | 0,748 | 2,8 %; 0,748; 0,000 | 0,734; −0,014 (−0,024; −0,004) |

- Thích nghi khôi phục 53 % (γ 2,5) và 66 % (γ 3,5) phần recall bị mất; precision giảm nhẹ khoảng 0,02 (BC 3.4).
- E4 (hệ thống đầy đủ, 1280 px, ảnh tối γ 2,5): P 0,884, R 0,866, F1 0,875 (BC 3.4).
- E2: tăng cường không đổi trên ảnh thường (kích hoạt khoảng 3 %), +0,041 recall trên ảnh tối, khớp T4 (BC 3.7).
- Thông số cài đặt: Gamma đích 0,5 kẹp 0,4–3,0; CLAHE clip 2,0 lưới 8×8; song phương d=5, σ=50; `value_region`: 78 % đĩa, phóng 3 lần, tối thiểu 40 px (BC 2.6.1, BC 2.5.2).
- Phần việc giao diện không có số đo định lượng; báo cáo chỉ có ảnh chụp các trang (BC 3.10).

### Giới hạn
- Ảnh tối, nhiễu, mờ trong T4 là giả lập (Dưỡng tạo bằng `darken`, `gaussian_noise`, `motion_blur`), không phải ảnh đêm thật.
- Ngưỡng tối bỏ sót 20–32 % ảnh đã làm tối; thích nghi kém "luôn áp" trên ảnh tối (rất tối 0,822 so với 0,854).
- Laplacian không phân biệt nhiễu với tán lá hoặc chữ; lọc song phương không kích hoạt trong T4, nên chưa có bằng chứng khử nhiễu.
- Ngưỡng chọn từ thống kê Sprint 1, chưa chọn lại trên val.
- Cắt vùng số chưa có số định lượng; OCR chỉ đánh giá định tính vì không có nhãn chữ, số (BC 3.8).
- Webcam GPU qua giao diện chưa đo; chế độ thời gian thực và công tắc CV trên video chưa đo độ ổn định.
- Không có video demo: `phancong.tex` không giao việc này và nhóm không quay, dù README §4.3 còn ghi.

### Nối với người khác
- Nhận từ Dưỡng: ảnh suy giảm (`darken`, `gaussian_noise`, `motion_blur`) để đo T4; thống kê dữ liệu để chọn ngưỡng ở S1; trang Thư viện, Dữ liệu cùng khung giao diện.
- Nhận từ Hoàn: `Recognizer.process()` gọi `assess` → `needed_ops` → `enhance` làm khâu đầu; `ClassicRecognizer`, `make_recognizer` cho công tắc CV; thiết kế T4 và các thí nghiệm.
- Nhận từ Minh: API (`/settings`, `/inputs`, `/stream`, job video) và hợp đồng `types.ts`; VietOCR đọc vùng số.
- Đưa cho Minh: `value_region` quyết định VietOCR có đọc được giá trị hay không.
- Đưa cho Hoàn, Quý: ảnh giao diện, hình định tính cho báo cáo và slide; ảnh `draw()` dùng ở API và video xuất.

### Câu hỏi hay gặp về phần này
- Liên quan trong §15.2: câu 10, 11, 12, 41, 44, 62, 64, 65, 66, 67.
- Câu hỏi thêm:

**Vì sao không tăng cường mọi ảnh cho chắc?**
→ Vì "luôn áp" làm recall ảnh nhiễu giảm 0,799 → 0,706 và ảnh mờ giảm 0,748 → 0,734; ảnh gốc cũng giảm nhẹ 0,893 → 0,890 (BC 3.4).
- Bước đánh giá giữ ảnh tốt, nhiễu, mờ đúng nguyên trạng (chỉ 2,8 % ảnh gốc bị xử lý).

**Vì sao đo chất lượng trên ảnh 320 px, không đo ảnh gốc?**
→ Để rẻ, chạy mỗi khung video; `assess` thu về rộng 320 px bằng `INTER_AREA` (mã: `enhance.py`).
- Độ sáng, tương phản không cần chi tiết cao; Laplacian trên ảnh nhỏ thì khác thang so với ảnh gốc, nên ngưỡng 4000 chọn trên ảnh đã thu nhỏ (suy luận — Thịnh tự xác nhận).

**Ngưỡng 0,30 / 0,13 / 4000 chọn thế nào?**
→ Theo phân vị trên toàn dữ liệu ở spike S1 bằng `spike_enhance.py`: tối chạm 1,7 % ảnh, tương phản thấp 1,3 %, nhiễu 0,6 % (mã: chú thích `configs/pipeline.yaml`).
- Chọn trước khi có tập test, nên T4 là kiểm chứng độc lập; chưa chọn lại trên val.

**Vì sao cắt đĩa 78 % rồi mới phóng to?**
→ Bỏ viền đỏ để VietOCR không đọc viền thành ký tự, rồi phóng 3 lần để ký tự đủ lớn (BC 2.5.2; mã: `value_region`).
- Crop dưới 40 px thì không đọc, chờ khung gần hơn.

**Vì sao realtime bỏ khung thay vì xếp hàng?**
→ Back-pressure một khung: chỉ gửi khung mới khi kết quả khung trước đã về (mã: `useRealtime`).
- Video vẫn chạy đúng thời gian thực; FPS nhận diện giảm theo sức máy, độ trễ không cộng dồn (BC 3.9).

**Vì sao lưu cài đặt trong `localStorage`?**
→ Để demo mở lại giữ cấu hình, không cần máy chủ lưu trạng thái người dùng (mã: `settings.tsx`).
- Nút "Mặc định" quay về `configs/pipeline.yaml` của máy chủ.

### Câu trả lời 1 phút
**Thịnh (TV2)**

- **Việc:**
  > Em làm khâu đánh giá chất lượng và tăng cường thích nghi: đo độ sáng kênh V, tương phản kênh L, phương sai Laplacian trên ảnh thu nhỏ 320 px, chỉ khi ảnh tối mới áp Gamma + CLAHE.
  > Em viết hàm cắt vùng số (`value_region`) để đưa vào đọc giá trị, phần vẽ khung và nhãn lên ảnh kết quả, và các trang React.
- **Bằng chứng:**
  > T4 cho thấy recall ảnh rất tối tăng 0,686 → 0,822, còn nếu luôn áp CLAHE thì recall ảnh nhiễu tụt 0,799 → 0,706.
- **Quyết định:**
  > Vì vậy phải có bước đánh giá trước.
- **Giới hạn:**
  > Ảnh tối là giả lập, lọc song phương chưa có bằng chứng.
- **Nối:**
  > Khâu cắt vùng của em quyết định VietOCR mà Minh tích hợp có đọc được hay không, còn ảnh suy giảm để đo T4 do Dưỡng tạo.

---

## Hồ sơ: Nguyễn Quang Minh (TV3)

Vai trò theo README §4.4 và `phancong.tex`: học sâu, backend, DevOps. Hai nguồn chỉ lệch ở CI (xem "Nối với người khác").

### Phần việc

| Việc | Tệp / hàm chính | Mục báo cáo liên quan |
|---|---|---|
| Fine-tune YOLO11s (nhiệm vụ 4) | `detector.py`: `finetune()`, `train_params()`, `validate()`; `configs/yolo.yaml` | BC 2.4.1, BC 2.5.1, BC 3.2 |
| Notebook huấn luyện Local / Colab / Kaggle | `notebooks/train/_template.py`, `scripts/build_notebooks.py` (`parse_template`, `build`, `--check`), 3 tệp `train_*.ipynb` | BC 2.7.1 |
| Tiện ích huấn luyện, sổ chạy | `training.py`: `verify_checksum`, `verify_extracted`, `write_data_yaml`, `RunRecord`, `new_run_id`; `scripts/import_run.py` | BC 2.7.1 |
| Chốt trọng số (model freeze) | `models/current/yolo11.pt` (run `20261029-1030_yolo11s_960`), `import_run.py --promote` | BC 2.5.1 |
| Suy luận YOLO, FP16, cắt ô | `Detector.__init__` (warm-up), `detect()` (`quantize=16`, tham số `imgsz`), `detect_tiled()`; `scripts/infer.py` | BC 3.3, BC 3.9 |
| Theo vết (nhiệm vụ 7) | `tracking.py`: `_new_kalman`, `Tracker.update`, `_associate`, `Track.voted_class` | BC 2.6.4 |
| Tích hợp VietOCR, đọc chữ, biển phụ (nhiệm vụ 7) | `ocr.py`: `TextReader`, `text_lines`, `find_sub_sign`, `read_sign`, `frame_score`; `configs/ocr.yaml` | BC 2.5.2, BC 3.8 |
| API ảnh, WebSocket, job video (nhiệm vụ 8) | `api/main.py` (`lifespan`), `api/routes.py` (`detect_image`, `stream`, `create_video_job`), `api/jobs.py` (`JobManager`), `api/schemas.py`, `configs/api.yaml` | BC 2.3, BC 3.9 |
| Phần mới 04/12 | `GET /settings` (`settings`), `GET /inputs` + `GET /inputs/{name}/file` (`_input_files`, `_input_path`), tham số `input` (ảnh, job video), `method` (job video, `/stream`, `_method_error`) | BC 2.3 |
| Docker, môi trường, Makefile (nhiệm vụ 8) | `docker/api.Dockerfile`, `docker/api.gpu.Dockerfile`, `docker-compose.yml`, `web/nginx.conf.template`, `env.py`, `Makefile` | BC 3.9 |
| Tối ưu hiệu năng (nhiệm vụ 8) | FP16 (`half`), warm-up, thu nhỏ khung `stream.max_width`, OCR nền, `track_tasks.refresh_every`. ONNX: xem "Giới hạn" | BC 3.9 |
| CI | `.github/workflows/ci.yml`: README §4.4 ghi Minh, `phancong.tex` ghi Hoàn | không có mục riêng |
| Kiểm thử phần mình | `tests/test_api.py`, `test_api_contract.py`, `test_config_env.py`, `test_training.py` | BC 2.7.5 |

- Ghi chú về mã: docstring đầu `tracking.py` và `ocr.py` còn ghi người phụ trách cũ (TV2, TV1). Ma trận README §5 là nguồn chuẩn: Minh chính cả hai tệp.
- `value_region` (cắt vùng số) là của Thịnh; `parse_value`, `correct_text`, `parse_meaning`, `vote` là của Quý. Cả hai nằm trong `ocr.py` nhưng không phải việc của Minh.
- T3 (độ phân giải suy luận, cắt ô) do Hoàn thiết kế và chạy trên trọng số của Minh. Minh chỉ viết hàm `detect(imgsz=…)` và `detect_tiled()` để T3 gọi.

### Ý đồ và cách tư duy

#### Fine-tune YOLO11s
- **Vấn đề:** 5.453 ảnh (khoảng 13,5 nghìn hộp) là quá ít để train từ đầu; GPU nhóm là laptop 8 GB cộng quota Colab/Kaggle (ADR-004). Lỗi chính do S1 chỉ ra là bỏ sót biển dưới 16 px (BC 3.2).
- **Ý tưởng:** khởi tạo từ `yolo11s.pt` (COCO), cập nhật toàn mạng (`freeze: 0`), 80 epoch, batch 8, AdamW `lr0` 0,001, cosine, 3 epoch warm-up, `patience` 25, seed 42 (`configs/yolo.yaml`).
  - Ba lớp cấu hình ghép trong `train_params()`: yaml, rồi ghi đè của notebook (`IMGSZ`, `EPOCHS`, `BATCH`, `FREEZE`, `WORKERS`, `DEVICE`), rồi `smoke` (smoke luôn thắng).
  - `finetune()` copy `best.pt` thành `run_dir/yolo11.pt`; `resume` chỉ để chạy tiếp lần bị ngắt trên Colab.
- **Vì sao chọn cách này:**
  - YOLO11s: một giai đoạn, nhanh cho video, có pretrained COCO, vừa GPU nhóm (ADR-004; BC 2.5.1). Nhóm chưa so có kiểm soát n/s/m hay họ detector khác, nên không nói "tốt nhất" (§15.2 câu 5).
  - Fine-tune thay vì train lại: COCO không có 27 lớp biển, nhưng đặc trưng cạnh, góc, hình khối dùng lại được; hội tụ nhanh hơn, cần ít dữ liệu hơn (ADR-004).
  - AdamW lr 0,001: lr nhỏ để không phá đặc trưng pretrained (ghi chú trong `configs/yolo.yaml`).
  - 960 px thay vì 640: 53,7 % biển dưới 32 px (EDA của Dưỡng), nên cần giữ chi tiết nhỏ. ADR-004 chốt 960 nhưng không nêu lý do này. **(suy luận — Minh tự xác nhận)**
  - Tắt lật ngang (`fliplr: 0`): biển cấm rẽ trái/phải đổi nghĩa khi lật, giữ nhãn cũ là sai nhãn (ADR-004; §15.2 câu 7).
  - Tắt mosaic 15 epoch cuối (`close_mosaic: 15`): cuối quá trình học trên ảnh thật, gần phân phối lúc suy luận; đường loss tụt quanh epoch 66 do việc này (BC 3.2; §15.2 câu 8).
  - mixup 0,1 và copy-paste 0,1 (thư viện mặc định 0): nhóm chọn thêm để tăng đa dạng cho lớp hiếm và biển nhỏ; nguồn không ghi lý do. **(suy luận — Minh tự xác nhận)**
  - Bảng 2.3 trong báo cáo ghi "mặc định thư viện" cho cả khối tăng cường, trong khi cấu hình chạy thật (commit `4182dbb`) có mixup, copy-paste 0,1 (§12 #17, chưa sửa).
  - Chọn trọng số theo mAP@50:95 cao nhất trên val, không dùng test để chọn (BC 2.5.1).
- **Nếu bị hỏi sâu:**
  - "Train 960, suy luận 1280 có mâu thuẫn không?" Không. Cùng trọng số; phóng ảnh cho biển nhỏ chiếm nhiều ô hơn trên bản đồ đặc trưng, nội suy không thêm chi tiết. T3 kiểm chứng; biển ≥ 64 px giảm nhẹ nên không phóng mãi (§15.2 câu 9).
  - "Tại sao không freeze backbone?" Mặc định `freeze: 0`; ADR-004 dự kiến so với `freeze: 10` ở E3. Báo cáo không có kết quả so sánh này, nên đừng nói đã so.

#### Notebook huấn luyện: một template sinh ba notebook
- **Vấn đề:** thành viên chạy ở GPU cá nhân, Colab và Kaggle. Sửa tay ba tệp `.ipynb` sẽ lệch nhau, và diff JSON không review được (ADR-006).
- **Ý tưởng:**
  - `_template.py` là nguồn duy nhất; ô tách bằng `# %%`; thẻ `[local]`, `[colab]`, `[kaggle]` quyết định ô thuộc nền tảng nào (`MARKER`, `parse_template`).
  - `build()` sinh notebook, gán `id` ô ổn định (`colab-03`…) để diff gọn; `--check` so nội dung và trả mã lỗi 1 nếu lệch.
  - Notebook chỉ là lớp vỏ; logic ở `detector.finetune`, `training.py`, tham số ở `configs/`.
  - Luồng một lần chạy: kiểm môi trường, kiểm dữ liệu, tạo `RUN_ID`, `finetune`, `RunRecord.save`.
  - Kiểm dữ liệu theo nền tảng: Colab so SHA-256 của zip với tệp `.sha256` (`verify_checksum`); Kaggle và local so SHA-256 `manifest.csv` với `VERSION.json` (`verify_extracted`). Khác nhau vì Kaggle tự giải nén zip.
  - `SMOKE=True`: 1 epoch, 320 px, 1 % dữ liệu, để thử cả quy trình trong vài phút.
- **Vì sao chọn cách này:**
  - Ba nền tảng luôn đồng bộ; review qua `.py` (ADR-006).
  - SHA-256 bảo đảm mọi lần chạy huấn luyện trên đúng bản dữ liệu v1; hash ghi vào `run_record.json`, gắn kết quả với dữ liệu (mã: `RunRecord.dataset_sha256`).
  - `run_record.json` ghi cả commit, torch/CUDA/GPU, thời gian, nên `import_run.py` ghi `experiments/registry.csv` bằng môi trường của máy đã chạy, không phải máy hiện tại (mã: docstring `import_run.py`).
  - Phương án bỏ: sửa tay từng notebook (lệch nhau); chỉ dùng một nền tảng (quota GPU hạn chế).
- **Nếu bị hỏi sâu:**
  - "Làm sao biết notebook không bị sửa tay?" CI chạy `python scripts/build_notebooks.py --check` (`ci.yml`), kèm pre-commit và test.
  - "Vì sao không lock torch?" ADR-005: mỗi máy có GPU khác, Colab/Kaggle có sẵn torch; chỉ Docker cố định torch.

#### Theo vết Kalman + Hungarian + bỏ phiếu
- **Vấn đề:** cùng một biển xuất hiện ở nhiều khung và nhãn nhảy giữa các khung do mờ; OCR cần biết "biển nào là biển nào" để đọc một lần cho mỗi biển (BC 2.6.4).
- **Ý tưởng (kiểu SORT):**
  - `_new_kalman()`: `cv2.KalmanFilter(8, 4)`, trạng thái `[cx, cy, w, h, vcx, vcy, vw, vh]`, đo `[cx, cy, w, h]`, vận tốc không đổi, đơn vị khung.
  - `Tracker.update()`: dự đoán mọi vết; `_associate()` ghép bằng `linear_sum_assignment(-IoU)` (Hungarian tìm tổng nhỏ nhất, nên lấy âm IoU); bỏ cặp có IoU dưới 0,3; vết khớp thì `correct`; phát hiện thừa thì tạo vết mới.
  - Tham số `configs/pipeline.yaml`: `iou_threshold` 0,3, `min_hits` 3 (xác nhận), `max_age` 15 (xóa sau 15 khung mất dấu), `vote_window` 10.
  - `voted_class()`: cộng điểm theo lớp trong `deque(maxlen=10)`, lấy lớp có tổng lớn nhất; điểm hiển thị là điểm trung bình của lớp đó.
  - Chỉ vết `misses == 0` và `hits >= min_hits` mới xuất ra.
- **Vì sao chọn cách này:**
  - Kalman dự đoán vị trí khi biển dịch chuyển giữa hai khung, nên IoU với phát hiện mới vẫn cao khi xe chạy nhanh. Mô hình vận tốc không đổi đơn giản, đủ cho khoảng thời gian một khung (mã: `_new_kalman`).
  - Hungarian cho ghép một–một tối ưu toàn cục; ghép tham lam dễ gán hai phát hiện vào một vết.
  - Bỏ phiếu theo tổng điểm, không đếm số lần: khung rõ có điểm cao nặng hơn khung mờ.
  - Chỉ dùng IoU, không dùng đặc trưng hình ảnh (như DeepSORT): biển ít khi chồng nhau và cùng loại, nên IoU đủ; thêm mạng nhận dạng lại tăng chi phí. **(suy luận — Minh tự xác nhận)**
  - `min_hits` 3 loại báo nhầm một khung; `max_age` 15 giữ vết qua vài khung bị che hoặc YOLO bỏ sót.
- **Nếu bị hỏi sâu:**
  - "Kalman có phân loại biển không?" Không; ước lượng chuyển động khung trên ảnh. Nhãn ổn định nhờ bỏ phiếu (§15.2 câu 22).
  - "Giảm nhảy nhãn bao nhiêu?" Chưa đo vì chưa có video đường phố thật; công cụ `evaluate.py flicker` đã có (§15.2 câu 23).
  - "Kalman đo tốc độ xe?" Không; chỉ là chuyển động biểu kiến trên ảnh (BC 2.6.4).

#### Tích hợp VietOCR, đọc chữ và biển phụ
- **Vấn đề:** 27 lớp có biển mang số (tốc độ, chiều cao) và chữ (biển phụ: khung giờ, khoảng cách, loại xe được miễn). Không có nhãn chữ để huấn luyện OCR riêng (BC 2.5.2).
- **Ý tưởng:**
  - Cắt vùng bằng CV trước, rồi đưa VietOCR đọc: VietOCR cần một dòng chữ hoặc số, không phải cả ảnh đường phố (§15.2 câu 24).
  - `text_lines()`: phóng 3 lần, CLAHE, nắn nghiêng (`_deskew`, chỉ khi góc 1°–15°), nhị phân Otsu, chiếu histogram theo hàng, giữ đoạn cao 6–35 % chiều cao (lọc nhiễu và hình vẽ).
  - `find_sub_sign()`: tìm tấm chữ nhật nền trắng ngay dưới biển chính (HSV: S < 60, V > 150; vùng tìm cao 1,2 lần biển; tỉ lệ ≥ 1,2; độ lấp trắng ≥ 0,45).
  - `TextReader`: bọc VietOCR `vgg_transformer`, pretrained, không fine-tune; `read()` trả (chuỗi, xác suất).
  - `read_sign()` ghép các bước cho một biển: số (cho lớp `has_value`), chữ (`has_text`), biển phụ; trả thêm ảnh trung gian cho chế độ Giải thích.
  - Dòng có xác suất dưới 0,75 bị bỏ (`postprocess.min_confidence`): để trống thay vì trả chuỗi rác.
  - `frame_score()` = diện tích × phương sai Laplacian, chọn khung tốt nhất của vết để đọc.
- **Vì sao chọn cách này:**
  - VietOCR vì biển có chữ tiếng Việt có dấu; mô hình tiếng Việt có sẵn pretrained (BC 2.5.2). Kiểm chứng 22/10: "Trừ xe buýt" và "6h - 22h" đúng; "KIỂM TRA" đọc thành "KIỀM TRA" (docstring `ocr.py`).
  - Không fine-tune: không có nhãn chữ, dữ liệu đóng băng; chỉ nên làm khi đo được độ khớp dưới 80 % (§15.2 câu 26).
  - Nguyên tắc "không đoán": 50 và 60 đều hợp lệ, nếu ảnh không phân biệt thì để trống; không dùng tên lớp để tự điền số (BC 2.5.2).
  - Chạy offline: `TextReader` ưu tiên `config_file` và `weights` local; `cnn.pretrained = False` vì trọng số ImageNet của backbone bị nạp đè, tránh tải 548 MB khi khởi động (mã: `TextReader.__init__`).
  - `vietocr==0.3.13` cài `--no-deps` vì phụ thuộc cứng của nó không hợp numpy 2 (ADR-005).
- **Nếu bị hỏi sâu:**
  - "Độ chính xác OCR?" Chưa đo; không có nhãn chữ nên không có CER. Chỉ có ví dụ định tính "40 km/h", "60 km/h", "2,0 m" (BC 3.8; §15.2 câu 25).
  - "Hậu xử lý của ai?" `parse_value`, `correct_text`, `parse_meaning`, `vote` là của Quý; Minh làm cắt dòng, biển phụ, đọc và ghép trong `read_sign`.

#### OCR chạy nền theo vết
- **Vấn đề:** VietOCR chậm (khoảng 120–290 ms mỗi dòng trên CPU, docstring `ocr.py`). Nếu đọc ngay trong vòng lặp khung, FPS sụp.
- **Ý tưởng:** `Recognizer._update_tracks()` (Hoàn ghép, gọi `read_sign` của Minh) lưu khung tốt nhất của mỗi vết, rồi nộp `_track_task` vào `ThreadPoolExecutor(workers=2)`. Tác vụ chỉ chạy khi vết mới hoặc sau `refresh_every` = 10 khung, và không chạy chồng (`pending[track_id]` chưa `done`). Kết quả mỗi lần đọc thêm vào `track.readings`, rồi `vote` chọn (BC 2.6.4).
- **Vì sao chọn cách này:** luồng phát hiện không bao giờ bị OCR chặn; OCR đọc trên khung rõ nhất của vết nên chính xác hơn khung đầu; bỏ phiếu qua nhiều lần đọc giảm lỗi một khung (§9.6 (e); §15.2 câu 44). Khung hiện tại không chờ tác vụ nền, nên kết quả chữ hiện ra ở các khung sau.
- **Nếu bị hỏi sâu:** "Ảnh tĩnh có nền không?" Không; ảnh tĩnh chạy `_run_tasks_sync` tuần tự vì chỉ có một khung, không có vết.

#### API, WebSocket, back-pressure, job video
- **Vấn đề:** web cần gọi pipeline cho ảnh, video và webcam; không dựng hạ tầng nặng cho demo 1–vài người (ADR-003).
- **Ý tưởng:**
  - `lifespan` (`api/main.py`) nạp cấu hình và bốn mô hình một lần cho mọi request; `UTCI_SKIP_MODELS=1` bỏ qua nạp để test API và CI không cần trọng số.
  - `/detect/image`: nạp ảnh (upload, `sample`, hoặc `input`), `_degrade`, `_pipeline_cfg` (sao cấu hình mặc định rồi ghi đè `enhance`, `verifier`, `imgsz`, `tiled`, `ocr`), `Recognizer(video=False).process` trong `run_in_threadpool`.
  - `/jobs/video`: `JobManager.submit` đưa vào `ThreadPoolExecutor(1)`; `_run` đọc từng khung, từ chối video dài hơn 180 s, ghi video bằng `open_writer` (thử lần lượt `avc1`, `H264`, `VP80`, `mp4v`), cập nhật tiến độ mỗi 10 khung; web hỏi `GET /jobs/{id}`; kết quả cũ hơn 24 giờ bị dọn.
  - `/stream` (WebSocket): client gửi JPEG, server trả JSON; mỗi kết nối một `make_recognizer` riêng (tracker riêng) dùng chung mô hình; thu nhỏ khung rộng hơn 1280 px; `asyncio.to_thread(rec.process)`; ngắt kết nối thì `rec.close()` hủy tác vụ nền.
  - Giới hạn upload: ảnh 10 MB, video 200 MB (`configs/api.yaml`); trả 413, 415, 400 đúng mã.
- **Vì sao chọn cách này:**
  - Back-pressure một khung: client chỉ gửi khung tiếp theo sau khi nhận kết quả khung trước (`useRealtime` và `streamUrl` phía web). Máy chậm thì FPS tự giảm, không dồn hàng đợi và không có độ trễ cộng dồn. Webcam CPU 1280 px chỉ 3,5 FPS vẫn không trễ cộng dồn (BC 3.9).
  - Server chỉ trả JSON, client vẽ bằng canvas: giảm băng thông và độ trễ (ADR-003).
  - Không Redis/Celery: thread pool trong tiến trình đủ cho demo (ADR-003). Một worker vì máy chỉ có một GPU hoặc CPU; hai job song song tranh nhau và chậm cả hai. **(suy luận — Minh tự xác nhận)**
  - FastAPI vì tự sinh schema từ Pydantic và có WebSocket sẵn; Streamlit, Gradio khó làm webcam mượt (ADR-003).
  - `schemas.py` là hợp đồng với `web/src/api/types.ts`; có `test_api_contract.py` kiểm.
- **Nếu bị hỏi sâu:**
  - "Back-pressure nằm ở đâu?" Ở giao thức client: vòng lặp server tuần tự (nhận, xử lý, gửi), còn việc chờ kết quả mới gửi khung sau là của client. Nói rõ như vậy; đừng nói server tự điều tiết.
  - "Video 30 khung mất bao lâu?" 10 s trên Docker CPU (BC 3.9).

#### Phần mới 04/12: `settings`, `inputs/`, `method`
- **Vấn đề:** trước đó mỗi trang web tự đặt tham số mặc định, và muốn demo phải tải tệp lên mỗi lần. Chưa có cách chọn hệ thống học sâu hay CV truyền thống cho video, webcam.
- **Ý tưởng:**
  - `GET /settings` trả mặc định của pipeline (`enhance`, `verifier`, `imgsz`, `tiled`, `ocr`) từ `pipeline.yaml`; web dùng làm giá trị khởi đầu chung cho mọi trang demo.
  - `GET /inputs` liệt kê ảnh và video trong thư mục `inputs/` (`_input_files`, chỉ tầng đầu, đuôi hợp lệ); `GET /inputs/{name}/file` phục vụ tệp; `_describe` đọc kích thước, fps, thời lượng.
  - Tham số `input` (alias của `input_name`) cho `/detect/image`, `/traditional/analyze`, `/compare`, `/jobs/video`; video trong `inputs/` được đọc tại chỗ và không bị xóa (`delete_source=False`).
  - Tham số `method` = `dl` hoặc `cv` cho job video và `/stream`; `_method_error` trả 400 nếu sai, 503 nếu thiếu mô hình (`dl` cần YOLO, `cv` cần HOG + SVM); `make_recognizer` chọn `Recognizer` hoặc `ClassicRecognizer`.
- **Vì sao chọn cách này:**
  - Tách nguồn demo khỏi upload: tệp demo đặt sẵn trong `inputs/` (không commit), mở trang là chạy, không phụ thuộc tải lên lúc bảo vệ (README; `docker-compose.yml` mount `./inputs:/app/inputs:ro`).
  - Chỉ nhận tên nằm trong danh sách quét từ thư mục `inputs/`: tên tùy ý như `../x` không có trong từ điển nên trả 404, tránh đọc tệp ngoài thư mục (mã: `_input_path`, `input_file`).
  - `method`: hai hệ thống dùng chung giao diện `process(frame)`, nên API không cần biết đang chạy hệ thống nào; cho phép so DL với CV trên cùng video và webcam.
  - Giá trị mặc định đọc từ `pipeline.yaml`, không viết cứng ở web, nên đổi cấu hình ở một chỗ (suy luận từ mã `settings()`). **(suy luận — Minh tự xác nhận)**
- **Nếu bị hỏi sâu:** `ClassicRecognizer` và `make_recognizer` là mã của Hoàn (`pipeline.py`); Minh làm lớp API gọi chúng, và kiểm điều kiện mô hình trong `_method_error`.

#### Docker offline và tối ưu hiệu năng
- **Vấn đề:** demo chạy trên máy giảng viên hoặc nhóm (Windows, có hoặc không có GPU), và phòng bảo vệ có thể không có mạng (§14.5). Docker là nơi duy nhất cố định torch (ADR-005).
- **Ý tưởng:**
  - Hai image: `api.Dockerfile` (python 3.11-slim, torch CPU 2.14.1, mặc định) và `api.gpu.Dockerfile` (`pytorch/pytorch:…cuda12.6`); `HEALTHCHECK` gọi `/api/v1/health`.
  - Compose: service `api` (profile `cpu`), `api-gpu` (alias `api`, chạy trên GPU), `web` (Nginx proxy `/api` gồm WebSocket). `make up` và `make up-gpu`; cổng lấy từ `.env` (ADR-007).
  - Trọng số mount từ `./models` chế độ `:ro`, không đóng vào image; `./outputs` ghi video; `./inputs` ảnh, video demo.
  - Hiệu năng: FP16 khi chạy GPU (`half`, `quantize=16`; bản Ultralytics 8.4 thay `half`), warm-up một lần ở `Detector.__init__`, thu nhỏ khung, OCR nền.
- **Vì sao chọn cách này:**
  - Offline lúc chạy: trọng số YOLO, VietOCR và cấu hình VietOCR đều có sẵn ở `models/` (`TextReader` ưu tiên bản local); API khởi động khoảng 11 s, nạp 4 mô hình, không cần mạng (BC 3.9). Cần mạng chỉ lúc build image (tải torch).
  - Trọng số ngoài image: image nhỏ, đổi trọng số không phải build lại (ADR-003).
  - Warm-up vì lần chạy đầu chậm do khởi tạo CUDA (mã: `Detector.__init__`).
  - FP16 giảm thời gian và bộ nhớ; không dùng khi `device == cpu` (mã: `self.half`).
- **Nếu bị hỏi sâu:**
  - "Docker CPU mất bao lâu?" Ảnh tĩnh gồm OCR 0,9–1,6 s (yêu cầu ≤ 3 s); khác cấu hình với con số GPU (BC 3.9; §15.2 câu 42).
  - "ONNX đã làm chưa?" Chưa có trong mã (xem "Giới hạn").

### Bằng chứng

| Chỉ số | Giá trị | Điều kiện (BC) |
|---|---|---|
| mAP@50 | 0,905 (Ultralytics) / 0,892 (nhóm tính lại), CI 95 % [0,868; 0,917] | test, 960 px (BC 3.2) |
| mAP@50:95 | 0,684 / 0,676, CI [0,657; 0,702] | test, 960 px |
| Precision / Recall @ 0,25 | 0,860 / 0,893 | test; nói "mAP@50 khoảng 0,89–0,91" vì hai cách tính lệch do đệm ảnh |
| mAP val | mAP@50 0,894, mAP@50:95 0,683 | gần test: chọn epoch không quá khớp val |
| Huấn luyện | Colab Tesla T4, Ultralytics 8.4.183, 2 giờ 52 phút, một lần chạy, seed 42 | run `20261029-1030_yolo11s_960`, commit `4182dbb` (BC 2.5.1) |
| Tham số | 9.438.241, 27 lớp | BC 2.4.1 |
| Theo kích thước (đúng lớp) | < 16 px: 0,617; 16–32: 0,922; 32–64: 0,964; ≥ 64: 0,975 | val + test, ngưỡng 0,25 (BC 3.2) |
| T3 (trọng số của Minh) | 1280 px: recall biển < 16 px 0,634 → 0,737; precision giữ 0,861; 18,6 → 21,4 ms (≈ +15 %) | RTX 4060 Laptop, chỉ khâu phát hiện (BC 3.3). Thí nghiệm của Hoàn |
| Tốc độ | Phát hiện 960 px FP16 18,3 ms (54,6 FPS); tăng cường + phát hiện 1280 px 22,5 ms/ảnh | RTX 4060 Laptop (BC 3.9) |
| API Docker CPU | ảnh gồm OCR 0,9–1,6 s; video 30 khung 10 s; webcam 1280 px 3,5 FPS; khởi động 11 s | Docker CPU (BC 3.9) |
| Webcam CPU | 9,3 FPS | WebSocket, 960 px, CPU (BC 3.9) |

- Hội tụ: mAP@50:95 val 0,645 (epoch 30) → 0,672 (50) → 0,685 (80). Nói "chưa thấy dấu hiệu quá khớp trên đường cong", không nói "chắc chắn không quá khớp".
- Bước tụt loss quanh epoch 66 do tắt mosaic.
- +10,3 là điểm phần trăm, không phải 10,3 %.

### Giới hạn
- Một lần huấn luyện, một seed; CI bootstrap theo ảnh không phản ánh biến động giữa các seed (BC 3.2).
- Theo vết chưa đo giảm nhảy nhãn: không có video đường phố thật; ghép ảnh tĩnh thành video không hợp lệ để đo (BC 2.6.4).
- OCR chưa có số định lượng: không có nhãn chữ, không có CER; chỉ ví dụ định tính (BC 3.8).
- Webcam GPU qua giao diện web chưa đo (BC 3.9). Không so 2 ms/vùng CPU với 22 ms/ảnh GPU để kết luận phương pháp nào nhanh hơn đầu cuối.
- Biển dưới 16 px vẫn là điểm yếu: recall 0,737 ở 1280 px.
- ONNX: plan ghi "Could" (FR-TRAIN-09, README S5) nhưng repo không có mã xuất ONNX; báo cáo xếp vào hướng phát triển ("xuất ONNX để chạy nhanh hơn trên CPU, phải kiểm độ đúng sau chuyển đổi"). Không nói đã làm. **(suy luận từ việc tìm không thấy trong mã — Minh tự xác nhận)**
- Docstring `ClassicRecognizer` ghi 20–25 ms/khung trên CPU: không có trong báo cáo, không nêu như kết quả (và là mã của Hoàn).
- Chưa so có kiểm soát n/s/m hay họ detector khác, nên không gọi YOLO11s là tối ưu.
- Giấy phép Ultralytics AGPL-3.0 ghi trong ADR-004; báo cáo LaTeX không nêu (§9.5).

### Nối với người khác
- Nhận từ Dưỡng: gói dữ liệu v1 + `VERSION.json` + SHA-256 (chia theo cụm); Dưỡng smoke test các notebook trên Colab và Kaggle.
- Nhận từ Thịnh: `value_region` (cắt vùng số) mà `read_sign` gọi; `draw()` vẽ khung cho ảnh và video kết quả; web gọi API qua `web/src/api/` (hợp đồng `schemas.py` ↔ `types.ts` cần cả hai bên đồng ý).
- Nhận từ Quý: `parse_value`, `correct_text`, `parse_meaning`, `vote`, từ điển `ocr_lexicon.txt`; `read_sign` gọi chúng. Cột `meaning` của `classes.yaml` (cũng của Quý) do API trả kèm phát hiện, không qua `read_sign`, và hiện còn rỗng (§12 #20).
- Đưa cho Hoàn: `Detector`, `Tracker`, `read_sign` để ghép trong `Recognizer.process()`, dùng chung cho ảnh, video, webcam; trọng số `models/current/yolo11.pt` để chạy S1, T3, E1/E2; Hoàn viết tác vụ nền `_track_task`, `ClassicRecognizer`, `make_recognizer`.
- CI: README §4.4 ghi Minh, `phancong.tex` ghi Hoàn. Cách nói an toàn (§12 #18): "Hoàn dựng kho mã và CI, Minh viết `Makefile`, Docker và các lệnh kiểm trong `make ci`."

### Câu hỏi hay gặp về phần này
- Liên quan trong §15.2: câu 5, 6, 7, 8, 9, 22, 23, 24, 25, 26, 41, 42, 43, 44, 59, 60.
- Câu mới, chưa có trong §15.2:

**Back-pressure nằm ở server hay client?**
→ Ở giao thức: client chỉ gửi khung tiếp theo sau khi nhận kết quả khung trước.
- Vòng lặp server tuần tự `receive_bytes` → `process` → `send_json`, nên không có hàng đợi ứng dụng (mã: `routes.stream`).
- Hệ quả: máy chậm thì FPS giảm, độ trễ không cộng dồn (BC 3.9).

**Vì sao job video một worker, không Redis hay Celery?**
→ Demo 1–vài người; thread pool trong tiến trình là đủ (ADR-003).
- `JobManager` giữ trạng thái trong bộ nhớ nên khởi động lại thì mất job; kết quả cũ hơn 24 giờ bị dọn.
- Một worker để hai job không tranh GPU hoặc CPU. **(suy luận — Minh tự xác nhận)**

**ONNX đã làm chưa?**
→ Chưa có trong mã; ADR và plan xếp "Could" (FR-TRAIN-09). Báo cáo ghi là hướng phát triển.
- Tối ưu đã làm: FP16 trên GPU, warm-up, thu nhỏ khung, OCR nền.

**Vì sao `inputs/` an toàn khi nhận tên tệp từ client?**
→ API chỉ chấp nhận tên có trong danh sách quét từ thư mục `inputs/` (tầng đầu, đuôi ảnh hoặc video hợp lệ); tên lạ trả 404 (mã: `_input_files`, `_input_path`).
- Compose mount `inputs/` chế độ chỉ đọc.

**Làm sao biết trọng số này là của lần chạy nào, trên dữ liệu nào?**
→ `run_record.json` ghi `run_id`, commit, `dataset_sha256`, cấu hình, môi trường; `import_run.py` nhập vào `models/<run_id>/` và `experiments/registry.csv`.
- Trọng số dùng: `20261029-1030_yolo11s_960`, commit `4182dbb` (BC 2.5.1).

**Vì sao OCR bỏ dòng có độ tin cậy dưới 0,75, trong khi vẫn là câu trả lời "không đọc được"?**
→ Thiết kế "để trống thay vì đoán": chuỗi rác trên biển nhỏ gây hại hơn không có kết quả (§3.3 D7; `ocr.yaml`, `postprocess.min_confidence`).
- Ngưỡng chọn từ quan sát, chưa tối ưu trên nhãn chữ (không có nhãn).

### Câu trả lời 1 phút

**Minh (TV3)**

- **Việc:**
  > Em viết một template notebook, sinh ra ba bản local/Colab/Kaggle, có kiểm SHA-256 dữ liệu và tự ghi vào sổ thí nghiệm.
  > Em fine-tune YOLO11s từ COCO ở 960 px, 80 epoch, AdamW lr 0,001.
  > Em làm theo vết Kalman + Hungarian theo IoU, tích hợp VietOCR đọc chữ và biển phụ, và phần API: ảnh, job video, WebSocket có back-pressure một khung; với video, OCR chạy nền theo từng vết để không chặn phát hiện.
  > Em đóng gói Docker chạy offline.
- **Quyết định:**
  > Tắt lật ngang vì biển trái/phải đổi nghĩa, tắt mosaic 15 epoch cuối.
  > S1 cho thấy lỗi chính là bỏ sót biển dưới 16 px, nên nhóm làm T3 trên trọng số của em.
- **Bằng chứng:**
  > mAP@50 khoảng 0,89–0,91 trên test.
  > Cùng trọng số, suy luận 1280 px đưa recall biển < 16 px từ 0,634 lên 0,737, precision giữ 0,861, chậm thêm khoảng 15 %.
- **Giới hạn:**
  > Một seed, theo vết chưa đo trên video thật, OCR chưa có số định lượng.
- **Nối:**
  > Các khâu của em được Hoàn ghép vào `Recognizer.process()`, dùng chung cho ảnh, video và webcam.

---

## Hồ sơ: Quý (TV4)

### Phần việc

Phân vai theo `phancong.tex` (nhiệm vụ 9 và 13) và README §4.5, §5. Hai nguồn lệch ở báo cáo: README ghi Quý là người chính (`report/README.md` ghi "Phụ trách TV4, TV2 hỗ trợ"); `phancong.tex` ghi báo cáo và slide cho Hoàn + Quý. Nói theo `phancong.tex`: Quý làm cùng Hoàn, Hoàn review.

| Việc | Tệp / hàm chính | Mục báo cáo liên quan |
|---|---|---|
| Hợp lệ hoá giá trị số theo đơn vị (regex) | `ocr.py: parse_value`; `configs/ocr.yaml > value.valid_values` | BC 2.5.2, BC 3.8 |
| Khớp mờ chữ với từ điển | `ocr.py: load_lexicon`, `correct_text`; `configs/ocr_lexicon.txt`; `postprocess.min_similarity` | BC 2.5.2 |
| Tách nghĩa biển phụ (khung giờ, khoảng cách, loại xe được miễn) | `ocr.py: parse_meaning` (`_TIME`, `_DIST`, `_EXCEPT`) | BC 2.5.2 |
| Bỏ phiếu qua nhiều lần đọc của một vết | `ocr.py: vote`; được `pipeline.py: _track_task` gọi | BC 2.5.2 |
| Nội dung ý nghĩa 27 lớp theo QCVN 41:2019 | trường `meaning` trong `configs/classes.yaml` (`LibraryPage.tsx`, `DetectionList.tsx` chỉ hiển thị khi khác rỗng; hiện rỗng cả 27 lớp, §12 #20) | BC 2.2.1, BC Kết luận |
| Báo cáo LaTeX (cùng Hoàn) | `BaoCao/Nhom07/` (`chapters/`, `frontmatter/`, `tables/`, `references.bib`), `report/README.md` | toàn bộ báo cáo |
| Slide thuyết trình (cùng Hoàn) | `report/slides/` theo dàn thư mục trong `report/README.md`; thư mục này chưa có trong repo | §14 |
| Báo cáo mốc sprint | `report/sprint/` theo `report/README.md`; thư mục này chưa có trong repo | — |

- Khâu phụ trợ không thuộc Quý: cắt vùng số/dòng chữ/biển phụ (`value_region`, `text_lines`, `find_sub_sign`) là của Thịnh (cắt vùng số) và Minh (dòng chữ, biển phụ); `TextReader` bọc VietOCR là của Minh (README §5).
- README §5 ghi `configs/ocr.yaml` thuộc Minh; Quý chỉ phụ trách mục `value.valid_values` và `postprocess`.
- Mã hiệu QCVN trong `classes.yaml` do Dưỡng (TV5) điền và xác nhận ngày 25/10/2026 (chú thích đầu tệp; README §4.6 S1); phần của Quý là cột `meaning`. README §4.5 ghi gộp "phần `meaning` / QCVN" cho Quý, nên khi bị hỏi mã hiệu thì nói Dưỡng điền, Quý dùng.
- Tiêu đề `ocr.py` còn ghi "hậu xử lý: TV1" và `classes.yaml` còn `TODO(TV4) viết nội dung`; hai ghi chú cũ lệch với README hiện hành. Nói theo README + `phancong.tex`.
- Phần mới ngày 04/12 (`inputs/`, cấu hình dùng chung, chế độ thời gian thực, DL/CV cho video, `ClassicRecognizer`) README không giao cho Quý.

### Ý đồ và cách tư duy

#### Hợp lệ hoá giá trị số theo đơn vị (`parse_value`)

- **Vấn đề:** VietOCR là mô hình đọc chữ pretrained, không biết biển báo. Trên đĩa nhỏ nó có thể trả "S0", "6O", "45", "12" hay chuỗi rác. Số sai trên biển tốc độ là lỗi nặng hơn hẳn việc không đọc được (BC 2.5.2).
- **Ý tưởng:**
  - Lớp có `has_value` mang theo `value_unit` (km/h, m, T). `parse_value(raw, unit, valid_values)` tra luật của đơn vị đó trong `ocr.yaml`.
  - Trước khi tìm số, chuỗi được sửa nhầm "O"/"o" thành "0" (VietOCR hay nhầm chữ O với số 0).
  - Regex `\d+(?:[.,]\d+)?` lấy từng số trong chuỗi, đổi dấu phẩy thành chấm, nhận số đầu tiên hợp lệ.
  - km/h: danh sách rời 5, 10, 15, …, 120. m: khoảng 1,5–6,0. T: khoảng 1–60 (chưa dùng vì lớp Giới hạn trọng lượng đã gộp vào "Biển báo khác", ADR-009).
  - Không có số hợp lệ thì trả `None` và web để trống.
- **Vì sao chọn cách này:**
  - Tốc độ trên biển Việt Nam chỉ nhận một tập giá trị rời; "45 km/h" không tồn tại nên loại được (BC 2.5.2; mã: `ocr.yaml`, test `("45","km/h",None)`).
  - Chiều cao dùng khoảng vì giá trị liên tục (3,5 m, 2,0 m); chặn "12 m" là số ngoài tầm biển giới hạn chiều cao (mã: test `("12","m",None)`).
  - Luật theo đơn vị, không theo tên lớp, nên thêm đơn vị mới chỉ cần sửa YAML (suy luận — Quý tự xác nhận).
  - Phương án khác: sửa số không hợp lệ về giá trị hợp lệ gần nhất (45 → 40 hoặc 50). Nhóm bỏ vì đó là đoán (BC 2.5.2, nguyên tắc "không đoán").
- **Nếu bị hỏi sâu:**
  - "Lọc có làm tăng độ chính xác không?" → Chưa đo định lượng, vì không có nhãn chữ (BC 3.8). Lọc chỉ chặn các giá trị không thể tồn tại.
  - "50 và 60 đều hợp lệ mà OCR nhầm thì sao?" → Danh sách hợp lệ không đủ căn cứ chọn; nếu ảnh không phân biệt được thì kết quả để trống (BC 2.5.2). Phiếu qua nhiều khung của vết giảm rủi ro này trên video.
  - "Lấy số đầu tiên hợp lệ có sai không?" → Mã chọn token hợp lệ đầu tiên theo thứ tự trong chuỗi; chưa có thí nghiệm riêng cho trường hợp chuỗi có hai số hợp lệ (suy luận từ mã — Quý tự xác nhận).

#### Khớp mờ với từ điển (`correct_text`, rapidfuzz)

- **Vấn đề:** VietOCR đọc đúng nhiều cụm ("Trừ xe buýt", "6h - 22h") nhưng sai dấu ở chữ in hoa: "KIỂM TRA" → "KIỀM TRA" (ghi trong docstring `ocr.py`, kiểm chứng ngày 22/10/2026). Chữ trên biển thuộc một tập cụm hẹp và lặp lại.
- **Ý tưởng:**
  - `configs/ocr_lexicon.txt` có 26 cụm hay gặp (KIỂM TRA, BẾN XE BUÝT, Trừ xe buýt, XE CỨU THƯƠNG…).
  - `correct_text` so cả chuỗi (viết hoa hết) với từng cụm bằng `fuzz.ratio` của rapidfuzz, lấy cụm giống nhất (`process.extractOne`).
  - Điểm ≥ `min_similarity` = 80/100 thì thay bằng cụm chuẩn trong từ điển; thấp hơn thì giữ nguyên chuỗi đọc được.
  - Chuỗi gốc (`raw`) và chuỗi đã sửa (`text`) đều lưu trong `SignText`.
- **Vì sao chọn cách này:**
  - Sửa dấu và ký tự gần giống là việc khớp mờ làm rất rẻ; không phải huấn luyện lại VietOCR khi không có nhãn chữ (BC 2.5.2, BC 2.2.4; §15.2 câu 26).
  - Ngưỡng 80/100 nằm ở `ocr.yaml > postprocess.min_similarity`. Sửa "KIỀM TRA" → "KIỂM TRA" thoả ngưỡng (test `correct_text("KIỀM TRA", …, 80)`), còn "xyz" bị giữ nguyên.
  - Giữ cả chuỗi gốc vì từ điển có thể sửa sai tên riêng (§15.2 câu 27).
  - Giá trị 80 do nhóm đặt; nguồn không ghi lý do chọn riêng con số này, không có thí nghiệm quét ngưỡng. Nói thẳng là ngưỡng đặt bằng kinh nghiệm (suy luận — Quý tự xác nhận).
  - So cả chuỗi, không so từng từ, nên một dòng dài như "Trừ xe buýt 6h-22h" thường không đạt 80 với cụm ngắn "Trừ xe buýt" (tỉ lệ độ dài 11/18). Chuỗi vẫn đi tiếp qua `parse_meaning`, khâu này dựa vào regex nên không cần từ điển (suy luận từ mã — Quý tự xác nhận).
- **Nếu bị hỏi sâu:**
  - "Vì sao `fuzz.ratio`, không phải `partial_ratio`?" → Mã dùng `ratio`, so toàn chuỗi để tránh khớp nhầm một từ con vào cụm dài; không có tài liệu ghi lý do chọn riêng (suy luận — Quý tự xác nhận).
  - "Từ điển có đủ không?" → Mới 26 cụm, đầu tệp còn `TODO(TV4) bổ sung`; chỉ sửa được cụm có trong từ điển.

#### Tách khung giờ, khoảng cách, loại xe được miễn (`parse_meaning`)

- **Vấn đề:** biển phụ mang điều kiện áp dụng của biển chính: "6h - 22h", "Cách 100m", "Trừ xe buýt". Hệ thống cần trả điều kiện này ở dạng có cấu trúc để web hiển thị và để người dùng hiểu biển chỉ có hiệu lực trong điều kiện nào (BC 2.5.2).
- **Ý tưởng:**
  - Ba regex: `_TIME` (giờ bắt đầu – kết thúc, chấp nhận "h", "giờ", ":", dấu gạch hoặc "đến"), `_DIST` (số kèm km hoặc m), `_EXCEPT` (sau từ "trừ").
  - Đầu ra là từ điển, chỉ có khoá nào khớp: `time_ranges` (dạng "06:00"–"22:00"), `distance_m` (km đổi sang m), `except_vehicles` (tách theo dấu phẩy, "và", chấm phẩy; chữ thường).
  - Khung giờ được xoá khỏi chuỗi trước khi tìm khoảng cách và loại xe, để "22h" không bị đọc thành khoảng cách hay tên xe.
  - Test chuẩn: "Trừ xe buýt 6h-22h, cách 100m" → `[["06:00","22:00"]]`, 100 m, "xe buýt".
- **Vì sao chọn cách này:**
  - Biển phụ Việt Nam có ba mẫu nội dung lặp lại này, nên luật regex đủ bao phủ mà không cần mô hình ngôn ngữ (suy luận từ mã — Quý tự xác nhận).
  - Mọi quy tắc có test chạy được không cần trọng số (`tests/test_pipeline.py`, nằm trong 8 tệp test của kho).
  - Chạy trên chuỗi đã qua từ điển (`fixed`), nên "Trừ xe buýt" chuẩn hoá được trước khi tách.
- **Nếu bị hỏi sâu:**
  - "Đo độ đúng của phần tách chưa?" → Chưa; chỉ có test ca đơn lẻ, không có tập nhãn chữ (BC 3.8).
  - "Biển phụ tìm bằng cách nào?" → Phần của Minh: tấm chữ nhật sáng ngay dưới biển, vùng tìm cao 1,2 lần biển (`find_sub_sign`); Quý nhận chữ từ khâu này.

#### Bỏ phiếu theo tổng độ tin cậy (`vote`)

- **Vấn đề:** trên video, một biển được đọc nhiều lần từ nhiều khung. Mỗi lần đọc có thể khác nhau (50, 60, 50…). Cần một kết quả duy nhất, ổn định, cho vết đó.
- **Ý tưởng:**
  - Mỗi lần đọc là `SignValue(number, unit, confidence)` hoặc `SignText`. Khoá nhóm là `(number, unit)` với số, là `text` (chuỗi đã sửa) với chữ.
  - Cộng độ tin cậy VietOCR của mọi lần đọc cùng khoá; khoá có tổng lớn nhất thắng. Giữ lại lần đọc có độ tin cậy cao nhất của khoá thắng làm kết quả.
  - Danh sách rỗng trả `None`.
  - `pipeline.py: _track_task` thêm kết quả mới vào `track.readings` rồi gọi lại `vote`; OCR chạy nền trên khung rõ nhất (diện tích × độ nét), tối đa mỗi 10 khung cho một vết (§9.6; BC 2.5.2).
- **Vì sao chọn cách này:**
  - Tổng độ tin cậy cân cả số lần xuất hiện lẫn độ chắc chắn: hai lần "50" (0,6 + 0,5 = 1,1) thắng một lần "60" (0,9), đúng theo test `vote`. Đa số đơn thuần bỏ qua việc một lần đọc rất chắc có thể đúng hơn; lấy lần đọc tin cậy nhất bỏ qua việc nhiễu đơn lẻ có thể có xác suất cao.
  - Cách bỏ phiếu cùng tinh thần với theo vết bỏ phiếu nhãn có trọng số của Minh (cửa sổ 10 quan sát; BC 2.6.4), nhờ vậy cả nhãn lẫn nội dung đọc ổn định theo thời gian (suy luận — Quý tự xác nhận).
  - Độ tin cậy là xác suất do VietOCR trả, chưa hiệu chỉnh (calibration); nói đây là trọng số tương đối giữa các lần đọc, không phải xác suất đúng.
- **Nếu bị hỏi sâu:**
  - "Có giới hạn số lần đọc đưa vào phiếu không?" → Trong `_track_task` danh sách `readings` chỉ thêm, không cắt cửa sổ (đọc từ mã; suy luận — Quý tự xác nhận).
  - "Vì sao không bỏ phiếu cho ảnh tĩnh?" → Ảnh tĩnh chỉ có một lần đọc nên không có gì để bỏ phiếu.

#### "Để trống thay vì đoán"

- **Vấn đề:** chữ trên biển nhỏ thường mờ; VietOCR vẫn trả một chuỗi, đôi khi rác (BC 3.8).
- **Ý tưởng:**
  - Dòng có xác suất VietOCR < 0,75 (`postprocess.min_confidence`) bị bỏ; nếu không dòng nào còn lại thì `text` = `None`.
  - Số không hợp lệ cho đơn vị thì `None`.
  - Không dùng tên lớp để điền số (ví dụ lớp "Giới hạn tốc độ" không tự gán 50) (BC 2.5.2).
- **Vì sao chọn cách này:** hiển thị sai trên biển báo gây hại hơn hiển thị trống; kết quả trống nói thẳng rằng hệ thống chưa đọc được, và video có thể đọc lại ở khung gần hơn (`min_crop_height` 40 px cho số, 60 px cho chữ) (BC 3.8; quyết định D7, §3.3).
- **Nếu bị hỏi sâu:** "Ngưỡng 0,75 lấy ở đâu?" → Đặt để loại chuỗi rác trên biển nhỏ (BC 3.8); chưa có thí nghiệm quét ngưỡng.

#### Nội dung 27 lớp theo QCVN 41:2019

- **Vấn đề:** web cần tên và ý nghĩa tiếng Việt cho mỗi lớp (mục tiêu M1: "ý nghĩa theo QCVN cho 27 lớp").
- **Ý tưởng:** mỗi lớp trong `classes.yaml` có `name_vi`, `superclass` (Cấm, Nguy hiểm, Hiệu lệnh, Chỉ dẫn, Khác), `qcvn` (mã hiệu như P.127 cho giới hạn tốc độ, W.225 cho trẻ em) và `meaning` (1–2 câu). API trả các trường này qua `GET /api/v1/classes` (`ClassInfoOut`); web tra theo `class_id` để hiện cạnh mỗi phát hiện (`DetectionList.tsx`); trang Thư viện tìm kiếm trên tên, mã và ý nghĩa.
- **Vì sao chọn cách này:**
  - Một nguồn sự thật cho 27 lớp trong YAML, API và web cùng đọc (§9.6 (l)).
  - Dùng đúng quy chuẩn hiện hành lúc đối chiếu nhãn: QCVN 41:2019/BGTVT (BC 2.2.1).
  - Lớp thứ 27 "Biển báo khác" gộp 6 lớp hiếm (ADR-009), không có mã QCVN và không đọc số/chữ.
- **Nếu bị hỏi sâu:**
  - **Trạng thái trường `meaning`:** kiểm tra `configs/classes.yaml` ở nhánh hiện tại cho thấy cả 27 lớp còn `meaning: ""` (đếm 27 dòng), tiêu đề tệp còn `TODO(TV4) viết nội dung`. `LibraryPage.tsx` và `DetectionList.tsx` chỉ hiển thị khi `meaning` khác rỗng. Trước khi bảo vệ, Quý phải xác nhận nội dung đã được điền (hoặc điền nốt) và đẩy lên.
  - **Chỗ lệch với báo cáo:** mục tiêu M1 ở Mở đầu nói "ý nghĩa theo QCVN cho 27 lớp"; Kết luận nói "tên tiếng Việt và mã QCVN" — mô tả sau khớp với trạng thái mã hơn. Nói theo mô tả sau nếu `meaning` chưa điền.
  - **QCVN 41:2019 đã được thay bằng QCVN 41:2024/BGTVT có hiệu lực từ 01/01/2025** (BC Kết luận, đoạn "Về ứng dụng"). Chỉ nói khi bị hỏi: danh mục đối chiếu theo bản 2019, mã hiệu và ý nghĩa cần rà lại theo bản 2024 trước khi dùng thực tế (§12 #13; §15.2 câu 49).
  - **Vì sao không chuyển sang 2024:** dữ liệu Roboflow được gán nhãn theo danh mục cũ và bị đóng băng; đổi quy chuẩn kéo theo đối chiếu lại mã từng lớp (suy luận — Quý tự xác nhận).

#### Báo cáo và slide sinh bảng/hình bằng script

- **Vấn đề:** báo cáo có nhiều bảng và hình số liệu; chép tay dễ lệch số so với kết quả thật.
- **Ý tưởng:**
  - Mọi lần chạy ghi vào `experiments/registry.csv`; bảng và biểu đồ sinh từ cùng tệp kết quả bằng script (`export_web_data.py`, `BaoCao/Nhom07/figures/source/make_charts.py`, `make_qualitative.py`).
  - Phụ lục có bảng ánh xạ từng bảng/hình của Chương 3 sang lệnh tạo ra nó. Sơ đồ vẽ bằng draw.io, giữ tệp `.drawio` (Phụ lục A, §15.2 câu 45).
  - Quý và Hoàn cùng viết LaTeX; số liệu do Hoàn tổng hợp (README S5: Quý viết Chương 3 bản nháp dùng số của TV1).
- **Vì sao chọn cách này:** số trong báo cáo truy được về một lần chạy cụ thể, kiểm tra lại được (mục tiêu M4: đánh giá tái lập được; BC 2.7).
- **Nếu bị hỏi sâu:** "Ai sinh các script này?" → Script thí nghiệm do Hoàn viết; Quý dùng đầu ra để trình bày, không viết lại số (README §5).

### Bằng chứng

- OCR chỉ có bằng chứng định tính (BC 3.8): trên ảnh kiểm thử đọc đúng "40 km/h", "60 km/h" (giới hạn tốc độ) và "2,0 m" (giới hạn chiều cao); chữ trên biển nhỏ thường bị loại do VietOCR dưới 0,75.
- Kiểm chứng VietOCR ngày 22/10/2026 (docstring `ocr.py`: vietocr 0.3.13, CPU): "Trừ xe buýt", "6h - 22h" đúng; "KIỂM TRA" bị đọc thành "KIỀM TRA"; khoảng 120–290 ms mỗi dòng.
- Ảnh tĩnh qua API trong Docker CPU, gồm OCR: 0,9–1,6 s/ảnh, đạt yêu cầu ≤ 3 s (BC 3.9). Con số 22,5 ms chỉ gồm chất lượng + tăng cường + phát hiện, không gồm OCR.
- Test đơn vị chạy không cần trọng số (`tests/test_pipeline.py`): `parse_value` (50, "6O"→60, 45→`None`, 3,5 m, 2.0 m, 12 m→`None`), `parse_meaning`, `correct_text`, `vote`.
- Không có CER, tỉ lệ khớp hoàn toàn, hay phép đo ablation riêng cho lọc, từ điển, bỏ phiếu.

### Giới hạn

- Không có nhãn chữ nên OCR chỉ đánh giá định tính (BC 2.2.4, BC 3.8); chưa đo CER, tỉ lệ khớp, tác động của lọc, từ điển, ngưỡng 80 và 0,75.
- VietOCR pretrained, không fine-tune (nhãn bị đóng băng); backlog chỉ làm nếu đo được độ khớp < 80 % (§15.2 câu 26).
- Từ điển 26 cụm; từ điển có thể sửa sai tên riêng (nên lưu cả chuỗi gốc).
- `meaning` trong `classes.yaml` hiện còn trống (xem khối QCVN).
- QCVN 41:2019 đã bị thay bằng 41:2024 từ 01/01/2025; chỉ nói khi bị hỏi.
- Theo vết và OCR trên video thật chưa đo (không có video đường phố thật); ghép ảnh tĩnh thành video không hợp lệ (BC 3.11.3).

### Nối với người khác

- Nhận từ Thịnh: vùng số đã cắt (`value_region`: đĩa 78 %, phóng to 3 lần, CLAHE). Nhận từ Minh: chữ từ VietOCR (`TextReader.read`), dòng chữ và biển phụ (`text_lines`, `find_sub_sign`), vết video (`track.readings`).
- Nhận từ Dưỡng: mã QCVN, `has_value`, `has_text` đã xác nhận trên contact-sheet trong `classes.yaml`.
- Đưa cho Hoàn: kết quả hậu xử lý để Hoàn ghép vào `Recognizer.process()` / `_track_task` cho ảnh, video, webcam; nhận từ Hoàn số liệu tổng hợp để viết báo cáo, và Hoàn review báo cáo.
- Đưa cho web/API: `parsed` (khung giờ, khoảng cách, loại xe) trả trong kết quả đọc của mỗi phát hiện; `meaning` (còn rỗng) và `qcvn` đi qua `GET /classes`, web ghép theo `class_id`.

### Câu hỏi hay gặp về phần này

- Câu trong §15.2: 24, 25, 26, 27, 45, 49 (và §12 #13).
- Câu hỏi mới:

**Vì sao chỉ nhận số tốc độ thuộc một danh sách rời mà không nhận mọi số nguyên?**
→ Biển Việt Nam chỉ dùng một tập tốc độ cố định (5–120), nên "45" chắc chắn là đọc sai.
- Nguồn: `ocr.yaml > value.valid_values`; test `("45","km/h",None)`.
- Phụ: nếu thêm giá trị lạ vào danh sách thì chỉ phải sửa YAML.

**Nếu OCR đọc 50 ở khung này, 60 ở khung khác thì kết quả là gì?**
→ Bỏ phiếu theo tổng độ tin cậy; khoá có tổng lớn nhất thắng.
- Nguồn: `ocr.py: vote`; test `vote([... 50:0,6 ... 60:0,9 ... 50:0,5])` → 50.
- Phụ: ảnh tĩnh chỉ có một lần đọc nên không có phiếu.

**Vì sao ngưỡng khớp mờ là 80 chứ không phải 90 hay 70?**
→ Ngưỡng đặt bằng kinh nghiệm để sửa lỗi dấu như "KIỀM TRA" mà không kéo chuỗi lạ vào cụm khác; chưa quét ngưỡng.
- Nguồn: `ocr.yaml > postprocess.min_similarity`; test `correct_text` (suy luận về lý do — Quý tự xác nhận).
- Phụ: chuỗi không đạt ngưỡng giữ nguyên, không bị ép.

**Hệ thống làm gì với biển "Cách 100 m" hoặc "6h - 22h"?**
→ `parse_meaning` đổi thành dữ liệu có cấu trúc: `distance_m` = 100, `time_ranges` = [["06:00","22:00"]].
- Nguồn: `ocr.py: parse_meaning`; test chuẩn "Trừ xe buýt 6h-22h, cách 100m".
- Phụ: khung giờ bị xoá trước khi tìm khoảng cách để không lẫn số.

**Nội dung ý nghĩa từng biển lấy từ đâu và có cập nhật theo QCVN mới không?**
→ Từ `classes.yaml` theo QCVN 41:2019; chưa rà theo bản 41:2024 (hiệu lực từ 01/01/2025).
- Nguồn: BC Kết luận; §12 #13.
- Phụ: chỉ nói khi bị hỏi; danh mục nhãn đóng băng cùng dữ liệu.

**Nhóm đảm bảo con số trong báo cáo không chép tay thế nào?**
→ Bảng và hình sinh bằng script từ cùng tệp kết quả; Phụ lục ghi lệnh tái lập từng bảng/hình.
- Nguồn: Phụ lục A (bảng `tab:reproduce`); `experiments/registry.csv`.
- Phụ: Quý trình bày số do Hoàn tổng hợp, không tự đo.

### Câu trả lời 1 phút

**Quý (TV4)**

- **Việc:**
  > Em cùng Hoàn viết báo cáo LaTeX và làm slide; báo cáo dùng bảng/hình sinh bằng script từ cùng tệp kết quả nên không chép tay số.
  > Em phụ trách nội dung biển báo: cột ý nghĩa của 27 lớp theo QCVN 41:2019 trong danh mục lớp. *(Chỉ nói câu này khi cột `meaning` đã được điền; hiện còn rỗng — §12 #20.)*
  > Em viết phần hậu xử lý OCR: lấy số hợp lệ theo đơn vị của lớp (ví dụ chỉ nhận giá trị tốc độ hợp lệ cho km/h), khớp mờ chữ với từ điển, tách khung giờ, khoảng cách, loại xe được miễn từ chữ biển phụ.
  > Em bỏ phiếu theo tổng độ tin cậy qua các lần đọc của cùng một vết.
- **Giới hạn:**
  > Không có nhãn chữ nên chỉ đánh giá OCR định tính.
- **Nối:**
  > Phần hậu xử lý của em nhận chữ từ VietOCR của Minh; danh mục lớp (tên, mã QCVN) được API trả qua `/classes` để web hiện cạnh mỗi phát hiện.

---

## Hồ sơ: Dưỡng (TV5)

Vai trò: Dữ liệu và Kiểm thử (README 4.1). Phụ trách toàn bộ vòng đời dữ liệu, ảnh suy giảm, benchmark, kiểm thử/hồi quy và hai trang web Thư viện, Dữ liệu.

### Phần việc
| Việc | Tệp / hàm chính | Mục báo cáo liên quan |
|---|---|---|
| Kiểm tra toàn vẹn dữ liệu (ảnh hỏng, nhãn sai, box ngoài biên, box rất nhỏ) | `src/utci_vision/data/audit.py` (`audit_dataset`, `AuditIssues`), `scripts/data.py audit`, `configs/data.yaml > audit` | BC 2.2.2 |
| Phân tích khám phá dữ liệu (EDA) và duyệt thủ công ảnh không nhãn, contact-sheet theo lớp | `scripts/eda.py` (`cmd_eda`, `cmd_review`, `cmd_sheets`, `cmd_excluded`), `docs/data/review/*`, `report/figures/eda/` | BC 2.2.3 |
| Tìm ảnh gần trùng, gom cụm | `data/dedup.py` (`compute_hashes`, `cluster_near_duplicates`), `configs/data.yaml > dedup` (phash, 8, Hamming 6) | BC 2.2.2, BC 1.5.4 |
| Lọc ảnh lỗi (67 ảnh) | `configs/data.yaml > split.exclude_lists`, `docs/data/review/excluded.txt` (12), `relabel_todo.txt` (55), `split.read_exclusions` | BC 2.2.2, BC A.4 |
| Chia lại 70/15/15 theo cụm, phân tầng lớp + độ phân giải, seed 42 | `data/split.py` (`grouped_stratified_split`, `stratification_vectors`, `split_report`, `materialize`), `scripts/data.py split`, ADR-002 | BC 2.2.2 |
| Gộp 6 lớp hiếm thành "Biển báo khác" (32 → 27 lớp) | ADR-009; ánh xạ `configs/classes.yaml > raw_ids`; `data/labels.py` (`remap_labels`), `config.raw_class_map` | BC 2.2.1, BC 2.2.2 |
| Xác nhận `classes.yaml` (QCVN, siêu lớp, `has_value`, `has_text`) và `samples.yaml` | `configs/classes.yaml`, `configs/samples.yaml` (README 4.6, S1) | BC 2.2.1 |
| Đóng gói v1 kèm SHA-256 | `data/package.py` (`package`), `scripts/data.py package`, `configs/data.yaml > package` | BC 2.2.2, BC A.3 |
| Hồ sơ dữ liệu | `docs/data/DATA_CARD.md`, `docs/data/review/summary.md`, `eda_notes.md` | BC A.4 |
| Cắt crop lớp có số/chữ để gán nhãn (công cụ; việc gán nhãn bị Dropped) | `data/crops.py` (`build_crops`), `scripts/data.py crops` | BC 2.2.4 |
| Ảnh suy giảm | `evaluation/experiments.py`: `darken`, `gaussian_noise`, `motion_blur` (và `DEGRADATIONS`); `--degrade` trong `scripts/evaluate.py` | BC 2.7.3, BC 3.4 |
| Benchmark tốc độ | lệnh `benchmark --yolo-only` trong `scripts/evaluate.py` (`benchmark_yolo`), `measure_fps` | BC 3.9 |
| Kiểm thử chấp nhận A1-A7, unit test, hồi quy, checklist nộp bài | `tests/test_data.py` và phần bổ sung trong `tests/`; `docs/danh_gia/S3_danh_gia_he_thong.md` (A1-A6) | BC 3.9, BC A.3 |
| Trang web Thư viện biển báo | `web/src/pages/LibraryPage.tsx` (nguồn `GET /api/v1/classes`) | BC 3.10 |
| Trang web Mô tả dữ liệu (EDA) | `web/src/pages/DataPage.tsx` (số liệu tĩnh `useStatic<Eda>("eda")`) | BC 3.10 |

- Ma trận README 5: `data/` do Dưỡng chính (Hoàn phối hợp); `evaluation/` do Hoàn chính (Dưỡng phối hợp); Library/Data là phối hợp trong `web/src/pages/` (Thịnh chính).
- `configs/data`, `samples`, `classes` do Dưỡng chính. Nội dung ý nghĩa 27 lớp và `ocr_lexicon` thuộc Quý.
- README 4.6 liệt kê ba việc không thực hiện: gán nhãn giá trị số/chữ và thu 2 video đường phố (Dropped, dữ liệu giữ cố định), và đo E6 phụ thuộc video.
- Hai chỗ lệch nguồn: phancong.tex đặt "Giao diện web" chung Thịnh + Dưỡng; README đặt Thịnh chính, Dưỡng phối hợp. Theo README, Dưỡng chỉ làm Library và Data.
- `scripts/enhance_robustness.py` (T4) ghi "Phụ trách: TV2, TV5"; phancong.tex đặt thiết kế và chạy thí nghiệm cho Hoàn. Phần của Dưỡng là ba hàm suy giảm mà T4 gọi.

### Ý đồ và cách tư duy

#### Kiểm tra dữ liệu và EDA
- **Vấn đề:** bộ Roboflow là bản gộp hai nguồn, lại qua tăng cường; chưa ai biết nó sạch đến đâu và có hợp để chia sẵn hay không.
  - Số đầu vào: 5 453 ảnh, 13 478 box, 32 lớp (train 4 157, valid 1 076, test 220) (BC 2.2.1, DATA_CARD 2).
- **Ý tưởng:** `audit_dataset` duyệt từng ảnh, mở bằng PIL (`verify`), đọc nhãn YOLO, đếm ảnh hỏng, thiếu nhãn, dòng sai, box ngoài [0,1], ảnh rỗng, box < 0,05% diện tích (`tiny_box_area`).
  - Xuất `images.csv`, `boxes.csv`, `class_distribution.csv`, `issues.json` để EDA và web dùng chung (mã: `audit.py`).
  - `scripts/eda.py` vẽ 6 hình (phân bố lớp, kích thước box, độ phân giải, số box/ảnh, bản đồ nhiệt vị trí, kích thước theo lớp) và tạo lưới ảnh để duyệt tay 118 ảnh không nhãn.
  - Kết quả duyệt: 53 ảnh nền thật, 55 ảnh có biển nhưng thiếu nhãn, 10 ảnh xoay 90 độ (`eda_notes.md`).
- **Vì sao chọn cách này:**
  - Không có ảnh hỏng, nhãn sai hay box ngoài biên (BC 2.2.2), nên rủi ro nằm ở nội dung nhãn. Vì vậy phải duyệt bằng mắt, không chỉ bằng script.
  - Gần một nửa ảnh "không nhãn" (55/118) thực ra chứa biển. Để nguyên thì dạy mô hình coi biển là nền và tính sai false positive ở val/test (`eda_notes.md`, mục 3).
  - Không sửa nhãn: nhóm loại ảnh thay vì gán thêm, vì dữ liệu giữ cố định ở v1 (BC 2.2.4, README 4.6 Dropped).
  - 12 ảnh lỗi nội dung + 55 ảnh thiếu nhãn = 67 ảnh bị loại, mỗi ảnh có lý do trong danh sách (BC 2.2.2, `test_exclusion_lists_in_repo_point_to_real_names` kiểm 67 tên).
- **Nếu bị hỏi sâu:**
  - Vì sao EDA vừa dùng dHash vừa dùng pHash? EDA Sprint 1 dùng dHash ngưỡng 4 để duyệt tay (464 cụm/1 555 ảnh; 0 cụm chạm test gốc) (`eda_notes.md` mục 4). Bước chia chính thức dùng pHash 64 bit, Hamming ≤ 6 trong `data/dedup.py`. Báo cáo chỉ nêu pHash (BC 2.2.2).
  - Vì sao 55 ảnh thiếu nhãn bị loại mà không gán nhãn? `relabel_todo.txt` ghi "loại tạm ở v1, gán nhãn bổ sung ở S2 -> v2" (`data.yaml`). Việc gán nhãn sau đó bị Dropped, nên v1 giữ nguyên.

#### Ảnh gần trùng bằng pHash và gom cụm
- **Vấn đề:** ảnh trích từ video dashcam và bản tăng cường của cùng một ảnh gốc gần như giống hệt. Nếu hai bản rơi vào train và test thì điểm test cao ảo (docstring `dedup.py`, BC 1.2.3).
- **Ý tưởng:** mỗi ảnh được băm pHash 8x8 (`imagehash.phash`, 64 bit). Khoảng cách Hamming là số bit khác nhau. Cặp có khoảng cách ≤ 6 nối nhau bằng union-find; mỗi thành phần liên thông là một "cụm cảnh" (`cluster_near_duplicates`).
  - Tính theo khối 128 hàng, so cả ma trận N x 64 bit; N = 5 453 nên so toàn cặp vẫn chạy được trên máy cá nhân (mã).
  - Kết quả: 3 889 cụm cảnh (BC 2.2.2). Trên dữ liệu gốc, 530 cụm chứa 2 033 ảnh, trong đó 4 cụm nằm vắt qua nhiều tập (ADR-002).
- **Vì sao chọn cách này:**
  - pHash dựa vào DCT, giữ thành phần tần số thấp (bố cục chung), nên bền với nén lại và đổi kích thước; hash này phù hợp cho "gần trùng nội dung" (BC 1.5.4, §15.2 #31).
  - Ngưỡng 6 trên 64 bit là một mức trung gian: quá rộng gộp nhầm cảnh khác nhau, quá chặt bỏ sót bản gần trùng (BC 1.5.4). Báo cáo ghi ngưỡng, không ghi thí nghiệm chọn 6 (suy luận — Dưỡng tự xác nhận cách chọn: nhìn các cụm mẫu rồi cố định).
  - Union-find chứ không chỉ so cặp: ảnh A giống B, B giống C thì A, B, C cùng một cụm, nên không có cặp nào bị tách qua hai tập.
  - Cấu hình `hash`/`hash_size`/`max_hamming` nằm trong `data.yaml`; đổi ngưỡng chỉ cần chạy lại `audit --dedup` (mã).
- **Nếu bị hỏi sâu:**
  - Cụm nối bắc cầu: hai ảnh ở hai đầu cụm vẫn có thể khác nhau nhiều (BC 1.5.4). Hệ quả là cụm to hơn thực tế, chia an toàn hơn nhưng phân tầng khó hơn.
  - pHash có bắt hết ảnh cùng tuyến đường không? Không. Khoảng một phần ba ảnh test vẫn khá giống ảnh train (cùng tuyến, cùng camera), nên nhóm báo cáo thêm theo mức tương đồng (BC 3.2.5).

#### Chia lại theo cụm 70/15/15, phân tầng, seed 42
- **Vấn đề:** bản chia gốc không dùng được. Có 4 cụm gần trùng vắt qua nhiều tập; 6/32 lớp không có mẫu trong test (2 lớp vắng cả valid lẫn test); phân bố lớp lệch (vd. "Cấm rẽ trái và phải": train 4, valid 87); test gốc 100% ảnh 1622x626 trong khi train chủ yếu 960x540 (ADR-002).
- **Ý tưởng:** gộp ba tập gốc, loại 67 ảnh, rồi `grouped_stratified_split`: đơn vị chia là cụm, không phải ảnh.
  - Mỗi ảnh mang vector [số box theo lớp | one-hot độ phân giải] (`stratification_vectors`), nên cân bằng cả lớp lẫn nguồn ảnh.
  - Thuật toán tham lam theo iterative stratification (Sechidis và cs., 2011): duyệt cụm từ cụm chứa lớp hiếm nhất, gán vào tập đang thiếu nhiều nhất so với tỉ lệ mục tiêu ở lớp hiếm nhất của cụm; cụm không có box dựa vào thiếu hụt số ảnh. Seed 42 phá thế hoà (mã).
  - Kết quả v1: train 3 707, val 853, test 826 ảnh; 9 450 / 2 009 / 2 017 biển; 53 ảnh nền được giữ (BC 2.2.2).
  - Vai trò các tập: train học YOLO; val chọn tham số và học bộ xác minh; test chỉ đánh giá cuối (ADR-002, BC 2.2.2).
- **Vì sao chọn cách này:**
  - Chia theo cụm là điều kiện để con số E1 của Hoàn đáng tin; không có nó mọi khoảng tin cậy đều lạc quan (BC 1.2.3, câu chốt §15.3).
  - Phân tầng theo lớp để mọi lớp có mặt ở cả ba tập (kiểm bằng `test_grouped_split_keeps_groups_together_and_covers_classes`).
  - Phân tầng thêm theo độ phân giải vì độ phân giải gắn với nguồn ảnh: ảnh 1622x626 (nguồn Zalo) có nhiều biển nhỏ ở xa (BC 2.2.3, ADR-002). Thiếu bước này, test có thể dồn vào một nguồn.
  - 70/15/15 đủ cho train lớn, val và test đều trên 800 ảnh, để mỗi lớp còn vài biển ở test sau khi gộp lớp (suy luận — Dưỡng tự xác nhận lý do chọn đúng tỉ lệ này).
  - Seed cố định 42 để chia lại được kết quả y hệt; `materialize` xoá bản dựng cũ nhưng từ chối xoá thư mục lạ không có `data.yaml` (mã, `test_materialize_refuses_to_delete_unknown_dir`).
  - Hệ quả ghi rõ trong ADR-002: số liệu không so trực tiếp được với repo tham khảo vì khác cách chia.
- **Nếu bị hỏi sâu:**
  - Val khác test thế nào? Val chọn trong phát triển, test để đánh giá cuối (§15.2 #32); lưu ý §12 #1 về T3/T1.
  - Vì sao bootstrap theo ảnh vẫn có CI hẹp? Ảnh cùng cụm vẫn có thể phụ thuộc (§15.2 #37). Chia theo cụm bảo vệ khỏi rò rỉ giữa tập, không loại phụ thuộc trong cùng một tập.

#### Gộp 6 lớp hiếm thành "Biển báo khác" (ADR-009)
- **Vấn đề:** sau khi chia, lớp ít nhất chỉ có 31 box, lệch 55 lần. Vì ảnh trích từ video nên số box không phản ánh số cảnh độc lập.
- **Ý tưởng:** đếm cụm cảnh độc lập của từng lớp bằng chính cụm pHash; lớp dưới 60 cụm bị gộp vào lớp mới `Biển báo khác` (id 26, siêu lớp `other`). Sáu lớp: Cấm rẽ trái và phải (54 cụm), Cấm đi thẳng và rẽ phải (43), Cấm rẽ trái và quay đầu xe (38), Kiểm tra (36), Giới hạn trọng lượng (31), Giao nhau với đường sắt có rào chắn (25) (ADR-009).
  - Ánh xạ nằm duy nhất ở `classes.yaml > raw_ids`; `audit` chạy trên id gốc, `split` đổi id khi dựng `processed/v1`.
  - 26 lớp giữ lại được đánh lại id liên tục 0-25.
- **Vì sao chọn cách này:**
  - Tiêu chí đặt trước, theo số cụm cảnh, chốt trước khi fine-tune baseline, nên không chọn theo kết quả mô hình (ADR-009).
  - Không xoá ảnh: xoá mất 431 ảnh (8%) và kéo theo hàng trăm box của lớp tốt (6, 4, 29, 7). Không bỏ nhãn: giữ ảnh mà bỏ nhãn dạy mô hình coi biển là nền, hại lớp cùng dạng (ADR-009).
  - Nhóm này còn dễ nhầm lớp phổ biến cùng dạng (12 với 8, 10; 25 với 24, 23) và có 1-9 cụm ở test, nên AP theo lớp không đáng tin (ADR-009).
  - Kết quả: không mất ảnh hay box nào (13 476 box, 535 box ở lớp gộp); mọi lớp mô hình có ít nhất 63 cụm cảnh. Đảo ngược được bằng cách tách lại khỏi `raw_ids` khi đủ dữ liệu.
  - Chênh lệch lớp sau gộp còn 22 lần (BC 2.2.3, nhiều nhất 1 705 biển, ít nhất Chỗ quay xe 76 biển).
- **Nếu bị hỏi sâu:**
  - "Biển báo khác" nhận được biển lạ không? Không; nó chỉ gộp 6 loại cụ thể có dữ liệu huấn luyện (§15.2 #29).
  - Ai quyết định gộp? ADR-009 ghi người đề xuất là TV1, ngày 29/10/2026; số cụm do cụm pHash của Dưỡng cung cấp. Dưỡng giải thích cơ sở dữ liệu, không nhận quyết định là của riêng mình.

#### Đóng gói v1 kèm SHA-256
- **Vấn đề:** nhóm huấn luyện trên Colab, Kaggle và máy local. Cả ba cần cùng một bản dữ liệu, có cách kiểm bản tải lên không bị lỗi hay lệch.
- **Ý tưởng:** `package()` nén `processed/v1` thành `utci_v1.zip` (ZIP_STORED vì ảnh JPEG đã nén sẵn, bỏ `*.cache` của Ultralytics). Zip chứa `data.yaml` với đường dẫn tương đối, `manifest.csv`, `VERSION.json` (version, SHA-256 của manifest, số ảnh, thời điểm tạo). Ngoài zip có `utci_v1.sha256` chứa SHA-256 của chính file zip (mã: `package.py`).
  - Kích thước khoảng 611 MB, 5 386 ảnh (`docs/huong_dan_colab_kaggle.md`). SHA-256 zip bắt đầu `40854cb1…6cc0` (`docs/danh_gia/S1_baseline_yolo11s_960.md`).
- **Vì sao chọn cách này:**
  - Một mã băm dài cố định cho phép so bản gốc và bản tải lên; Kaggle tự giải nén zip nên notebook kiểm bằng `VERSION.json` (docstring `package.py`).
  - Khoá một phiên bản dữ liệu (C-08) làm mọi thí nghiệm so sánh được; sổ đăng ký thí nghiệm ghi `dataset_version` và `dataset_sha256` (SRS 02, `run_record.json`).
  - SHA-256 thay cho CRC hay độ dài tệp vì bắt được mọi sai khác (suy luận — Dưỡng tự xác nhận).
  - Đóng gói ở S2 cùng lúc chia lại (README §4.6), để notebook trên Colab, Kaggle và local dùng cùng một bản; smoke test notebook ở S1 chạy trước đó trên dữ liệu chưa chia lại.
- **Nếu bị hỏi sâu:**
  - Phụ lục A.3 ghi mã băm "được ghi trong hồ sơ dữ liệu", nhưng `DATA_CARD.md` mục 5 còn trống ô SHA-256; số hiện có nằm ở tài liệu S1. Cần điền nốt trước khi nộp.
  - `sha256_file` nằm trong `training.py` (mã của Minh); Dưỡng gọi lại hàm này.

#### Ảnh suy giảm: tối, nhiễu, mờ chuyển động
- **Vấn đề:** đề tài không có tập ảnh xấu thật (tập ngoài phân phối). Cần cách đo hệ thống khi ảnh tối, nhiễu, mờ (BC 2.2.4, BC 2.7.3).
- **Ý tưởng:** ba hàm thuần OpenCV/NumPy trong `evaluation/experiments.py`:
  - `darken(img, gamma)`: bảng tra LUT `255*(I/255)^gamma`; gamma 2,5 là "tối", 3,5 là "rất tối".
  - `gaussian_noise(img, sigma=15, seed=0)`: cộng nhiễu Gauss, cắt về [0,255].
  - `motion_blur(img, ksize=9)`: nhân ngang 1/9 (bộ lọc `filter2D`).
  - Đăng ký trong `DEGRADATIONS` để `evaluate.py detect --degrade dark|noise|motion_blur` và `enhance_robustness.py` dùng chung (mã).
- **Vì sao chọn cách này:**
  - Gamma > 1 làm tối bằng cách nén vùng sáng, mô phỏng thiếu sáng mà vẫn giữ thông tin hình dạng; công thức đúng với bộ tăng cường dùng gamma ngược (BC 2.6.1, BC 2.7.3).
  - Thêm γ 3,5 vì mức 2,5 chưa đủ làm recall tụt sâu: không xử lý 0,810 ở γ 2,5, 0,686 ở γ 3,5. Mức rất tối cho thấy rõ tác dụng của tăng cường (BC 3.4). Vì sao chọn đúng hai mức 2,5 và 3,5 báo cáo không nói (suy luận — Dưỡng tự xác nhận).
  - Seed cố định cho nhiễu và nhân mờ cố định để kết quả tái lập (mã; `test_degradations_keep_shape`).
  - Đủ ba nhóm lỗi để kiểm điều quan trọng nhất của T4: CLAHE áp bừa hại ảnh nhiễu và mờ, nên bước đánh giá chất lượng là cần thiết (BC 3.4).
- **Nếu bị hỏi sâu:**
  - Ảnh xấu là giả lập, khác ảnh đêm thật (đèn xe, đèn đường, nhiễu cảm biến); ngưỡng tối `dark_mean_v 0,30` còn bỏ sót 20-32% ảnh đã làm tối (BC 3.4, BC 3.11.3).
  - Ai chạy T4? Script ghi TV2 và TV5; phancong.tex đặt thí nghiệm cho Hoàn. Dưỡng giải thích phần ảnh suy giảm, không nhận kết quả enhance.

#### Benchmark tốc độ, kiểm thử và hồi quy
- **Vấn đề:** cần số tốc độ đo có điều kiện (phần cứng, kích thước ảnh, khâu nào) và cần lưới an toàn để mỗi lần sửa không làm hỏng khâu cũ (BC 2.7.3, README 4.6).
- **Ý tưởng:** `measure_fps` bỏ 10 khung khởi động, đo từng khung bằng `time.perf_counter`, trả FPS, ms trung bình, ms p95. `benchmark_yolo` đo riêng `Detector.detect` (batch 1, ảnh đã nạp RAM) và ghi vào `experiments/registry.csv`.
  - Chỉ lệnh `benchmark --yolo-only` được triển khai. `benchmark` toàn pipeline hoặc `--api` còn `raise NotImplementedError` trong `evaluate.py`; docstring giữ `TODO(TV5)`.
  - Các số webcam, API, video nền lấy từ kiểm thử chấp nhận A1-A6 qua Docker (12/11/2026), do vậy có điều kiện đo riêng (`docs/danh_gia/S3_danh_gia_he_thong.md`).
  - Kiểm thử: `tests/test_data.py` 10 hàm (nhãn, chuyển toạ độ, gom cụm, chia nhóm, crop, đọc danh sách loại, dựng và xoá an toàn). Cả thư mục `tests/` có 58 hàm `test_*` theo `grep`, đạt mục tiêu README 4.6 (≥ 30). `make ci` chạy lint, unit test, kiểm thử API (BC A.3).
- **Vì sao chọn cách này:**
  - Tách đo khâu phát hiện khỏi đầu-cuối để không lẫn thời gian đọc video, theo vết và OCR (S1 doc, mục 7: "chưa gồm tracking, bộ xác minh, OCR").
  - Ghi vào sổ đăng ký để số tốc độ cũng không chép tay (§15.2 #45).
  - Test dữ liệu kiểm các bất biến, không kiểm số cụ thể: một cụm không bị tách, mọi lớp có mặt ở 3 tập, danh sách loại luôn khớp 67 ảnh thật.
  - Chưa tìm thấy tài liệu trong repo ghi kết quả hồi quy cuối ở S6; nguồn chỉ nêu kế hoạch (README 4.6). Nếu thầy hỏi "hồi quy chạy khi nào", Dưỡng trả lời theo kinh nghiệm thực tế và không viện dẫn tệp (suy luận — Dưỡng tự xác nhận).
- **Nếu bị hỏi sâu:**
  - "Thời gian thực chưa?" Khâu phát hiện 18,3 ms (54,6 FPS) ở 960 px; cấu hình mặc định 22,5 ms/ảnh ở 1280 px. Webcam đầu cuối trên CPU 3,5-9,3 FPS; webcam trên GPU qua web chưa đo (§15.2 #41).
  - Vì sao API 0,9-1,6 s? Docker CPU, có OCR, VietOCR chạy CPU (§15.2 #42).

#### Trang web Thư viện và Dữ liệu
- **Vấn đề:** người xem cần tra từng lớp biển và thấy dữ liệu đã chia ra sao mà không đọc CSV.
- **Ý tưởng:** `LibraryPage` lấy 27 lớp từ `GET /api/v1/classes`, nhóm theo siêu lớp (cấm, nguy hiểm, hiệu lệnh, chỉ dẫn, khác), tìm theo tên, mã QCVN hoặc ý nghĩa, hiện cờ "đọc giá trị" và "có chữ". `DataPage` đọc `Eda` tĩnh, hiện KPI (ảnh, biển, lớp, cạnh trung vị, mất cân bằng, cụm gần trùng), bảng chia tập, bản đồ nhiệt vị trí tâm biển, bảng theo lớp sắp xếp được.
- **Vì sao chọn cách này:** trang Dữ liệu dùng số tĩnh xuất từ `processed/v1` đã khoá (C-08) để web không phụ thuộc ảnh (ảnh không vào git, C-06). Script xuất số liệu thuộc Thịnh (README 5), Dưỡng làm giao diện hiển thị.
- **Nếu bị hỏi sâu:** nếu đổi nhãn lớp trong `classes.yaml`, Thư viện đổi theo vì đọc từ API; trang Dữ liệu chỉ đổi sau khi xuất lại số liệu tĩnh.

### Bằng chứng
- Dữ liệu gốc: 5 453 ảnh, 13 478 box; 530 cụm gần trùng chứa 2 033 ảnh, 4 cụm vắt qua nhiều tập; 6/32 lớp vắng trong test gốc (ADR-002, DATA_CARD 2).
- Sau xử lý (BC 2.2.2): loại 67 ảnh (12 lỗi nội dung + 55 thiếu nhãn); 3 889 cụm; train/val/test = 3 707 / 853 / 826 ảnh, 9 450 / 2 009 / 2 017 biển; 53 ảnh nền.
- EDA (BC 2.2.3): cạnh trung vị 30 px; 18,3% biển < 16 px; 53,7% biển < 32 px. Độ phân giải 960x540 (2 346), 1622x626 (2 213), 1920x1080 (798), 540x960 (29). Trung bình 2,5 biển/ảnh. Mất cân bằng 22 lần sau gộp (55 lần trước).
- Từ EDA đến phân tích theo kích thước (BC 3.2.3, val+test, ngưỡng 0,25): recall < 16 px 0,617 (n = 702); 16-32 px 0,922; 32-64 px 0,964; ≥ 64 px 0,975. Điểm yếu là tìm biển nhỏ, không phải phân loại.
- T3 (BC 3.3, cùng trọng số): suy luận 1280 px đưa recall biển < 16 px từ 0,634 lên 0,737, precision giữ 0,861.
- Mức tương đồng với train (BC 3.2.5): recall giảm 0,978 xuống 0,805 và precision 0,942 xuống 0,749 ở nhóm khác train nhất; nhóm này là ước lượng gần hơn cho đường mới.
- T4 recall YOLO11s 960 px, 826 ảnh test (BC 3.4): gốc 0,893; tối γ 2,5: 0,810 (thích nghi 0,853); rất tối γ 3,5: 0,686 (thích nghi 0,822, luôn áp 0,854); nhiễu σ 15: 0,799 (luôn áp 0,706); mờ chuyển động 0,748. Chế độ thích nghi xử lý 2,8% ảnh gốc.
- E4 hệ thống đầy đủ ở 1280 px, ảnh tối γ 2,5: precision 0,884, recall 0,866, F1 0,875 (BC 3.4).
- Tốc độ (BC 3.9): khâu phát hiện 960 px FP16, RTX 4060 Laptop 18,3 ms (54,6 FPS); đánh giá chất lượng + tăng cường + phát hiện 1280 px 22,5 ms/ảnh; API Docker CPU có OCR 0,9-1,6 s/ảnh; webcam WebSocket CPU 9,3 FPS (960 px) và 3,5 FPS (Docker, 1280 px); video nền 30 khung 10 s; khởi động API 11 s.

### Giới hạn
- pHash không bắt hết ảnh cùng tuyến đường, cùng camera: khoảng một phần ba ảnh test vẫn khá giống train, nên báo cáo thêm phân tích theo mức tương đồng (BC 3.2.5, BC 3.11.3).
- Ảnh xấu là giả lập, khác ảnh đêm thật; ngưỡng tối 0,30 bỏ sót 20-32% ảnh đã làm tối (BC 3.4, BC 3.11.3).
- Dữ liệu cố định ở v1: không có nhãn giá trị số, nhãn chữ OCR hay video đường phố thật, nên đọc chữ chỉ đánh giá định tính (BC 2.2.4).
- Không sửa nhãn; các lỗi nhãn đã biết được báo cáo như hạn chế (BC A.4). Lớp "Gộp" không còn đọc số tải trọng và chữ "KIỂM TRA" (ADR-009).
- Benchmark toàn pipeline và `--api` chưa triển khai trong `evaluate.py`; webcam GPU qua web chưa đo (BC 3.9).
- `DATA_CARD.md` mục 3-5 còn trống (số liệu lọc, thống kê sau lọc, SHA-256); số thật nằm ở BC và tài liệu S1.
- CI bootstrap theo ảnh chỉ phản ánh một seed huấn luyện và có thể hẹp khi ảnh cùng cụm phụ thuộc (§15.2 #37).

### Nối với người khác
- Cùng Hoàn: ADR-002 (người đề xuất TV1, TV5); quyết định gộp lớp (ADR-009); Hoàn dùng `processed/v1`, các hàm suy giảm và `registry.csv` để chạy E1, E2, E4 và T4.
- Với Quý: Dưỡng điền mã QCVN và xác nhận `has_value`, `has_text` trong `classes.yaml` (chú thích đầu tệp); Quý phụ trách cột `meaning` (còn rỗng, §12 #20). Trang Thư viện hiện ý nghĩa chỉ khi cột này đã điền.
- Đưa cho Minh: `utci_v1.zip` + `.sha256` để notebook huấn luyện Colab, Kaggle, local; Dưỡng làm smoke test notebook. Nhận lại API `/classes` và Docker để chạy kiểm thử A1-A6.
- Đưa cho Thịnh: các hàm ảnh tối, nhiễu, mờ để đo T4 (ngưỡng tăng cường đã chốt từ spike S1, không chỉnh theo ảnh suy giảm); nhận từ Thịnh script xuất số liệu cho trang Dữ liệu.

### Câu hỏi hay gặp về phần này
- Câu trong §15.2: 28, 29, 30, 31, 32, 37, 38, 40, 41, 42, 45; liên quan gián tiếp: 10, 11, 34.
- **Vì sao không chia ngẫu nhiên theo ảnh cho nhanh?**
  → Vì ảnh liền kề trong video gần như giống hệt, chia theo ảnh đưa cảnh giống nhau vào cả train và test, điểm test cao ảo (BC 1.2.3, `dedup.py`).
  - Bản chia gốc cũng có 4 cụm vắt qua nhiều tập và 6 lớp vắng test (ADR-002).
- **Vì sao pHash 64 bit và Hamming ≤ 6, đổi thành 10 hay 3 thì sao?**
  → 6 là ngưỡng cố định trong `data.yaml`: lớn hơn gộp nhầm cảnh khác nhau, nhỏ hơn bỏ sót bản gần trùng (BC 1.5.4).
  - Ngưỡng 10 chỉ dùng ở giai đoạn đánh giá: chia test theo khoảng cách tới train (≤ 10, 11-14, ≥ 15 bit) (BC 2.7.3). Hai ngưỡng có mục đích khác nhau.
  - Lý do chọn đúng 6 báo cáo không nêu (suy luận — Dưỡng tự xác nhận).
- **Test đã chia theo cụm mà vẫn lạc quan, vì sao?**
  → Chia theo cụm loại ảnh gần trùng (≤ 6 bit) nhưng không loại ảnh cùng tuyến đường, cùng camera nhưng khác khung (BC 3.2.5).
  - Nhóm khác train nhất có recall 0,805 và precision 0,749, là ước lượng thực tế hơn cho đường mới.
- **Có mất ảnh hay nhãn khi gộp 6 lớp thành "Biển báo khác" không?**
  → Không mất ảnh hay box nào: 13 476 box, trong đó 535 thuộc lớp gộp (ADR-009).
  - Xoá ảnh sẽ mất 431 ảnh (8%); bỏ nhãn sẽ dạy mô hình coi biển là nền.
  - Chỉ mất khả năng đọc số tải trọng và chữ "KIỂM TRA" (ADR-009).
- **Vì sao dùng γ 3,5, và ảnh làm tối có phải ảnh đêm không?**
  → Không phải ảnh đêm. γ 2,5 làm recall giảm từ 0,893 xuống 0,810; γ 3,5 xuống 0,686, mức đủ rõ để đo tác dụng tăng cường (BC 3.4).
  - Ảnh đêm thật có đèn xe, đèn đường, nhiễu cảm biến nên chế độ thích nghi có thể kém hơn; báo cáo nêu rõ đây là giới hạn (BC 3.11.3).
- **SHA-256 dùng để làm gì và kiểm thế nào?**
  → Mã băm của `utci_v1.zip` nằm trong `utci_v1.sha256`; `VERSION.json` trong zip mang mã băm manifest để notebook kiểm sau khi Kaggle giải nén (`package.py`).
  - So mã băm hai phía là đủ để biết bản tải đúng bản v1; sổ thí nghiệm lưu `dataset_sha256`.

### Câu trả lời 1 phút
**Dưỡng (TV5)**

- **Việc:**
  > Em kiểm tra toàn bộ 5.453 ảnh, loại 67 ảnh có lý do; gom ảnh gần trùng bằng pHash 64 bit, Hamming ≤ 6, được 3.889 cụm.
  > Chia 70/15/15 **theo cụm**, phân tầng theo lớp và độ phân giải, seed 42, đóng gói v1 kèm SHA-256.
  > Em viết các hàm tạo ảnh suy giảm (làm tối, nhiễu, mờ chuyển động) dùng cho T4, đo tốc độ, kiểm thử và hồi quy, và làm trang Thư viện, Dữ liệu trên web.
- **Quyết định:**
  > Lý do bỏ bản chia gốc: có cụm gần trùng vắt qua các tập và 6 lớp vắng trong test.
- **Bằng chứng:**
  > EDA của em chỉ ra 53,7 % biển dưới 32 px, từ đó nhóm phân tích theo kích thước và làm T3.
  > Ở nhóm khác train nhất, recall 0,805.
- **Giới hạn:**
  > pHash không bắt hết ảnh cùng tuyến đường, nên còn phân tích theo mức tương đồng.

# PHẦN 3 — CHUẨN BỊ BẢO VỆ

Giữ số mục cũ (§3, §9, §10, §12–§17, §21) để các ghi chú và tin nhắn trong nhóm vẫn trỏ đúng.

## 3. Nhóm, vai trò và lịch sử dự án

### 3.1. Thành viên

Nhiệm vụ theo báo cáo (`frontmatter/phancong.tex`):

- **TV1 — Trần Trọng Hoàn** (nhóm trưởng)
  - Thiết kế kiến trúc và API; kho mã nguồn, CI, review mã.
  - Ghép pipeline; bộ xác minh LightGBM; hệ thống CV đối chứng.
  - Thiết kế, chạy thí nghiệm, ablation, phân tích lỗi.
  - Báo cáo, slide.
- **TV2 — Nông Hữu Thịnh**
  - Tăng cường ảnh thích nghi; cắt vùng số; vẽ kết quả.
  - Giao diện web.
- **TV3 — Nguyễn Quang Minh**
  - Fine-tune YOLO11s, notebook huấn luyện, chốt trọng số.
  - Theo vết; tích hợp VietOCR, đọc chữ và biển phụ.
  - API, WebSocket, xử lý video; Docker, tối ưu hiệu năng.
- **TV4 — Vũ Ngọc Quý**
  - Hậu xử lý OCR; nội dung ý nghĩa 27 lớp biển báo.
  - Báo cáo, slide.
- **TV5 — Trần Văn Dưỡng**
  - Kiểm tra, phân tích, lọc, chia lại, đóng gói dữ liệu.
  - Giao diện web.
  - Ảnh suy giảm, đo hiệu năng; kiểm thử và hồi quy.

Cả 5 người cùng làm nhiệm vụ 1: tìm hiểu đề tài, khảo sát nghiên cứu liên quan, chốt phương án.
Bảng phân công không còn video demo (nhóm không quay video), gán nhãn OCR, "Quý cùng làm" các mảng khác.
**Chỉ nói theo bảng này, không theo bảng phân công cũ (20/11).**

**Theo `README.md` §4–5 (26/11, mỗi tệp một người chính)** khớp bảng trên, chỉ còn ba chỗ khác nhỏ (§12 #18):

- **TV1 Hoàn**
  - Mảng chính (§4.1): kiến trúc, pipeline tích hợp, tác vụ bất đồng bộ, bộ xác minh, **hệ thống đối chứng CV**, toàn bộ thí nghiệm, review mã.
  - Tệp chính (§5): `pipeline.py`, `config.py`, `verifier.py`, `traditional.py`, `evaluation/`, `scripts/evaluate.py`…, `docs/`, `planning/`, `utcitour.md`.
- **TV2 Thịnh**
  - Mảng chính: tăng cường ảnh, cắt vùng số, vẽ kết quả, giao diện web, **video demo**.
  - Tệp chính: `enhance.py`, `visualize.py`, hàm `value_region` (`ocr.py`), `web/src/pages/*` (trừ Library, Data), `export_web_data.py`.
- **TV3 Minh**
  - Mảng chính: YOLO11, notebook, API / WebSocket / job video, **theo vết, OCR**, Docker, CI.
  - Tệp chính: `detector.py`, `training.py`, `tracking.py`, `ocr.py` (`TextReader`, `text_lines`, `find_sub_sign`, `read_sign`), `api/`, `web/src/api/`, `Makefile`, `docker/`.
- **TV4 Quý**
  - Mảng chính: báo cáo LaTeX, slide, nội dung 27 lớp QCVN, **hậu xử lý OCR** (regex, từ điển).
  - Tệp chính: `BaoCao/Nhom07/`, ý nghĩa lớp trong `classes.yaml`, `ocr_lexicon.txt`, `parse_value`, `correct_text`, `parse_meaning`, `vote`.
- **TV5 Dưỡng**
  - Mảng chính: dữ liệu (kiểm tra, EDA, chia, đóng gói), trang Dữ liệu / Thư viện, benchmark, kiểm thử.
  - Tệp chính: `data/`, `scripts/data.py`, `eda.py`, `configs/data.yaml`, ảnh suy giảm (`darken`, `gaussian_noise`, `motion_blur`), `LibraryPage`, `DataPage`.

README ghi rõ việc **bị bỏ (Dropped)**: gán nhãn giá trị số/chữ và thu 2 video đường phố, vì dữ liệu giữ cố định (khớp §12 #9).

README cập nhật 04/12 (`756c134`) giao phần mới (mỗi người phải giải thích được phần mới của mình, §9.6 (i)–(j2)):

- **Minh:** API `GET /settings`, `GET /inputs`, tham số `input`/`method` cho ảnh, job video, `/stream`.
- **Thịnh:** bảng cài đặt dùng chung, tab `inputs/`, chế độ thời gian thực, công tắc DL/CV trên web.
- **Hoàn:** `ClassicRecognizer`, `make_recognizer`.

Ba chỗ README khác `phancong.tex`:

- README ghi **CI** cho Minh; `phancong.tex` ghi CI cho Hoàn (cùng kho mã).
- README ghi **video demo** cho Thịnh; `phancong.tex` bỏ hẳn video demo.
- README ghi Quý là người chính của **báo cáo LaTeX**; `phancong.tex` ghi báo cáo, slide cho cả Hoàn và Quý.

Khi giảng viên hỏi "em làm phần nào?", trả lời đúng bảng trên **và** nói được phần đó nối với phần khác ở đâu.
Không nhận công việc của người khác; không nói "phần đó bạn X làm nên em không biết".

### 3.2. Lịch sử theo sprint (sprint 1 tuần, chuyển vào thứ Sáu)

- **S1 (23/10–30/10)**
  - Repo, CI, Makefile, cổng custom; audit dữ liệu; 3 notebook.
  - Fine-tune baseline YOLO11s 960; chốt schema API.
  - Quyết định gộp lớp hiếm (ADR-009).
- **S2 (30/10–06/11)**
  - Dữ liệu v1 (lọc, pHash, chia cụm, đóng gói).
  - Fine-tune YOLO11s trên v1; tăng cường CV, tracking.
- **S3 (06/11–13/11)**
  - Nghiên cứu 24 tài liệu, báo cáo đề xuất.
  - T0/T1, E8, T4; pipeline đầy đủ, API ảnh/video/WebSocket.
  - E1/E2/E4/T3; Docker offline; web UI mới.
- **S4 (13/11–20/11)**
  - Báo cáo LaTeX cuối: viết lại Ch2, viết mới Ch3, Kết luận, Phụ lục.
  - 75 tài liệu tham khảo trong bản in 20/11; hình draw.io, biểu đồ sinh bằng script.
  - Guide bài kiểm tra 2.
- **S5 (20/11–27/11)**
  - Theo kế hoạch: tối ưu, chốt trọng số, kiểm thử chấp nhận, hoàn thiện báo cáo.
  - Trên repo: README toàn dự án (phân công, bản đồ mã nguồn); chuyển repo sang GitLab (26/11).
- **S6 (27/11–04/12)**
  - Theo kế hoạch: sửa lỗi, tag v1.0, slide 15–20 trang, video demo 3–5 phút, diễn tập ≥ 2 lần, bảo vệ.
  - Trên repo (04/12, đã merge vào `develop`):
    - thêm mục kiến trúc YOLO11s vào Chương 2;
    - cắt tài liệu tham khảo 75 → 38 rồi bỏ QCVN, thêm Kaggle + kho mã tác giả dữ liệu → 39;
    - sửa nguồn gốc dữ liệu; viết lại bảng phân công, bỏ video demo;
    - bỏ hai hạn chế (video/webcam, QCVN 2024); commit PDF 98 trang.
  - Đến 04/12 repo **chưa có tag v1.0**, **không có video demo**.

README ghi 6 sprint × 7 ngày từ 23/10 đến **03/12**; bảng trên lấy mốc chuyển sprint vào thứ Sáu nên S6 kết thúc 04/12.

### 3.3. Các quyết định đã chốt (ai cũng phải biết lý do)

| # | Quyết định | Lý do |
|---|---|---|
| D1 | Dữ liệu đóng băng ở v1: không thêm ảnh, không gán lại nhãn | Yêu cầu phạm vi của nhóm; để mọi thí nghiệm so sánh được với nhau |
| D2 | CV truyền thống chính trong hệ thống = đánh giá chất lượng + tăng cường thích nghi, và theo vết Kalman | T4 cho thấy có ích với ảnh tối, không hại ảnh nhiễu |
| D3 | Bộ xác minh LightGBM là tùy chọn, **tắt mặc định** | T1: không hơn điểm YOLO ở cùng recall; E2: giảm recall biển nhỏ |
| D4 | Suy luận 1280 px (train 960 px) | T3: recall biển < 16 px tăng 10,3 điểm, precision giữ nguyên, chậm thêm khoảng 15 % |
| D5 | Cắt ô 640 chỉ là tùy chọn | T3: recall cao nhất nhưng precision 0,749, chậm 2,5 lần |
| D6 | HOG + màu + SVM là phương pháp đối chứng; SIFT-BoVW là đối chứng âm | E8 |
| D7 | VietOCR chạy offline; bỏ dòng có độ tin cậy < 0,75 | Docker không cần mạng; tránh trả chuỗi rác trên biển nhỏ |
| D8 | Gộp 6 lớp < 60 cụm cảnh → 27 lớp (ADR-009) | Lớp quá ít cảnh độc lập không đủ để học và đánh giá |
| D9 | Mọi cổng là cổng custom (API 18100, web 18080, Vite 15173, Jupyter 18888) — ADR-007 | Tránh xung đột với dịch vụ khác trên máy thành viên |
| D10 | Fine-tune chỉ bằng notebook (local / Colab / Kaggle), sinh từ một template — ADR-006 | Ai cũng chạy được trên GPU miễn phí, cùng một quy trình |

---

## 9. Phần mềm: mã nguồn, API, web, Docker

### 9.1. Cấu trúc mã nguồn

| Tệp / thư mục | Chức năng |
|---|---|
| `src/utci_vision/enhance.py` | [CV] Đánh giá chất lượng; Gamma tự động, CLAHE kênh L, lọc song phương |
| `src/utci_vision/detector.py` | [DL] YOLO11s: suy luận, FP16, cắt ô chồng lấn |
| `src/utci_vision/tracking.py` | [CV] Kalman + Hungarian theo IoU, bỏ phiếu nhãn |
| `src/utci_vision/verifier.py` | [CV + ML] Đặc trưng HSV, hình học, Hu, HOG + ngữ cảnh YOLO → LightGBM |
| `src/utci_vision/ocr.py` | [CV + DL] Cắt vùng số/dòng chữ/biển phụ; VietOCR; regex + từ điển |
| `src/utci_vision/traditional.py` | [CV] Pipeline đối chứng HSV → hình thái → hình dạng → HOG + màu → SVM |
| `src/utci_vision/pipeline.py` | Ghép các khâu theo cấu hình; dùng chung cho API, video, webcam, đánh giá |
| `src/utci_vision/api/` | FastAPI: ảnh, video nền, WebSocket, so sánh, ảnh mẫu |
| `src/utci_vision/evaluation/` | Ghép dự đoán, mAP, bootstrap, Wilson, ảnh xấu giả lập |
| `src/utci_vision/data/` | Audit, dedup pHash, chia cụm, đóng gói, crop |
| `configs/*.yaml` | Lớp (QCVN), dữ liệu, YOLO, pipeline, xác minh, OCR, truyền thống, API, ảnh mẫu |
| `scripts/` | Các script (danh sách ngay dưới bảng) |
| `notebooks/train/` | 3 notebook fine-tune (local/Colab/Kaggle) sinh từ `_template.py` |
| `web/` | React 19 + Vite + TypeScript + Recharts |
| `tests/` | pytest: đơn vị + kiểm thử API (khớp kiểu Python ↔ TypeScript) |
| `experiments/registry.csv` | Sổ đăng ký mọi lần chạy |

Các script trong `scripts/`:
- `data.py`, `eda.py`
- `analyze_run.py` (S1)
- `verifier_feasibility.py` (T0/T1)
- `compare_traditional_dl.py` (E8)
- `enhance_robustness.py` (T4)
- `evaluate.py` (E1/E2/E4/T3/flicker/benchmark)
- `train_hog_svm.py`, `fit_verifier.py`, `infer.py`, `import_run.py`, `export_web_data.py`

### 9.2. API (`/api/v1`)

| Endpoint | Chức năng |
|---|---|
| `GET /health`, `GET /classes` | Trạng thái 4 mô hình (detector, verifier, classic, ocr); 27 lớp + QCVN |
| `POST /detect/image` | Ảnh hoặc ảnh mẫu; ghi đè `enhance`, `verifier`, `imgsz` (320–1920), `tiled`; `degrade` = dark/noise/blur |
| `GET /settings` | Cấu hình mặc định của pipeline (từ `configs/pipeline.yaml`) cho bảng cài đặt dùng chung trên web |
| `GET /samples` | 16 ảnh mẫu (ảnh test) |
| `GET /inputs`, `GET /inputs/{name}/file` | Liệt kê và phục vụ ảnh/video đặt sẵn trong `inputs/` (ghi chú 1) |
| `POST /traditional/analyze` | Pipeline CV truyền thống: ảnh input/enhanced/mask/ứng viên/kết quả, HOG + SIFT |
| `POST /compare` | YOLO và CV truyền thống trên cùng ảnh + bảng so khớp từng biển |
| `POST /jobs/video`, `GET /jobs/{id}` | Xử lý video nền, tiến độ, video kết quả (ghi chú 2) |
| `WS /stream` | Thời gian thực (webcam **hoặc** video phát trên trình duyệt): JPEG vào, JSON ra, back-pressure một khung (ghi chú 3) |

Ghi chú:
1. `inputs/`: cấu hình `api.yaml: inputs_dir`, không commit; Docker mount chỉ đọc. Các endpoint ảnh, video, so sánh nhận `?input=<tên>` thay cho tải tệp lên.
2. `/jobs/video`: nhận cùng tham số ghi đè như trang ảnh và `method=dl|cv`.
3. `WS /stream`: nhận tham số ghi đè và `method=dl|cv`.

### 9.3. Các trang web (giải thích phương pháp, không chỉ "khoe giao diện")

| Đường dẫn | Trang | Dùng để chứng minh |
|---|---|---|
| `/` | Bảng điều khiển | KPI, trạng thái mô hình |
| `/data` | Mô tả dữ liệu | EDA: chia tập, kích thước, mất cân bằng |
| `/library` | Thư viện biển | 27 lớp theo QCVN |
| `/pipeline` | Pipeline hệ thống | Sơ đồ hai hệ thống + từng khâu trên một ảnh |
| `/demo/dl` | Demo học sâu | Bật/tắt khâu, đổi 960 ↔ 1280, mô phỏng ảnh xấu → T3, T4, E2 trực tiếp |
| `/demo/traditional` | Demo CV truyền thống | Mask HSV, ứng viên, HOG, SIFT, lớp SVM |
| `/compare` | So sánh CV – DL | Hai hệ thống cùng ảnh; biểu đồ E8, T4 |
| `/results` | Kết quả thực nghiệm | Đường cong huấn luyện, CI, E1/E2/T3, theo lớp, tương đồng |
| `/demo/video`, `/demo/webcam` | Video, Webcam | Theo vết; WebSocket (ghi chú bên dưới) |
| `/about` | Giới thiệu | Công nghệ, giấy phép |

Trang Video và Webcam:
- Công tắc **"Hệ thống" DL / CV**: chọn CV thì khóa các tùy chọn chỉ có ở DL.
- Trang Video có hai chế độ:
  - **Thời gian thực**: phát trên trình duyệt, nhận diện song song, bỏ khung khi chậm.
  - **Xuất video**: job nền.

Cài đặt dùng chung:
- Mọi trang demo dùng chung **một bảng cài đặt** (`web/src/settings.tsx`, `SettingsPanel`): lưu trong trình duyệt, có nút về mặc định của máy chủ.
- Nguồn mặc định là thư mục `inputs/` (tự chọn ảnh/video đầu tiên); vẫn tải tệp lên được.

### 9.4. Chạy hệ thống

```bash
# Cài lần đầu
make env && make venv          # rồi TỰ cài PyTorch theo GPU (torch >= 2.4)
make install && make check-env

# Phát triển (PowerShell hoặc Git Bash)
make dev                       # API :18100 + web Vite :15173
make dev-api / make dev-web    # chạy riêng từng phần; make dev-status kiểm tra cổng
# Demo bằng Docker
make up                        # CPU  → http://localhost:18080
make up-gpu                    # GPU  (NVIDIA driver + Docker Desktop WSL2)
make ci                        # lint + test + build web + kiểm compose
```

File **không có trong git** cần chép trước khi demo:
- `models/current/yolo11.pt` (19 MB, run `20261029-1030_yolo11s_960`)
- `models/vietocr/vgg_transformer.pth` (152 MB)
- `models/current/hog_svm.joblib` (33 MB, `train_hog_svm.py` ≈ 5 phút CPU)
- `models/current/verifier.joblib` (7 MB, `fit_verifier.py`)
- `dataset/processed/v1/` (ảnh mẫu đọc từ `test/images`)

Ghi chú:
- Hướng dẫn chi tiết Windows: `docs/HUONG_DAN_CHAY_WINDOWS.md`.
- Dữ liệu, trọng số, video **không commit** (ràng buộc C-06), nên `models/` và `dataset/` phải chép tay.
- CI: `make ci` chạy cục bộ; tệp CI trên repo vẫn là GitHub Actions (`.github/workflows/ci.yml`), GitLab **chưa có** `.gitlab-ci.yml`.

### 9.5. Giấy phép (có thể bị hỏi)

- Mã dự án: Apache-2.0.
- **Ultralytics YOLO11 là AGPL-3.0**: đồ án học thuật chỉ cần ghi nguồn; phát hành sản phẩm/dịch vụ phải tuân AGPL.
- Dữ liệu: CC BY 4.0 (phải ghi nguồn — báo cáo đã ghi).
- VietOCR: mã nguồn mở.

### 9.6. Đi theo mã nguồn — khi giảng viên bảo "mở code chỗ X"

Mở file đúng chỗ, nói theo thứ tự dưới đây. Phần lõi đối chiếu theo commit `2aae7e6` (không đổi); các mục (h)–(j2) theo `42727ff`. Nếu mã đổi thì tìm theo **tên hàm**.

#### (a) API khởi động — `src/utci_vision/api/main.py`
- `lifespan()` chạy **một lần** khi bật server:
  - Đọc `configs/pipeline.yaml`, `api.yaml`.
  - `load_components()` nạp 4 mô hình vào `app.state.components`.
  - Tạo `JobManager` cho video.
- `create_app()` gắn router vào tiền tố `/api/v1`.
- Mô hình được **dùng chung** cho mọi request, mỗi request chỉ tạo một `Recognizer` nhẹ.

#### (b) Nạp mô hình — `pipeline.py: load_components()`
- Lần lượt: Detector (YOLO) → Verifier (LightGBM, **nạp cả khi tắt** để web bật lại theo request) → ClassicClassifier (HOG-SVM) → TextReader (VietOCR).
- Thiếu trọng số hoặc lỗi nạp **không làm sập API**: lỗi được ghi vào `status` và hiện ở `GET /health`.
- Đây là lý do `/health` phải báo 4/4 trước khi demo.

#### (c) Xử lý một khung — `pipeline.py: Recognizer.process()`
Hàm quan trọng nhất, nên đọc thuộc.
```text
t0 ─ assess(frame, 320)                       # enhance.py: μV, σL, phương sai Laplacian
     ops = needed_ops(q, cfg)                 # tập con của {"gamma", "clahe", "denoise"}; tối → {gamma, clahe}; rỗng = giữ nguyên
     if ops: image = enhance(frame, ops, cfg) # chỉ khi cần
t1 ─ conf = proposal_conf (0,10) nếu bật xác minh, ngược lại conf (0,25)
     detections = detector.detect([image], conf, imgsz=1280)   # hoặc detect_tiled() nếu tiled
t2 ─ nếu video:  _update_tracks()            # theo vết + đẩy tác vụ nền
     nếu ảnh:    _run_tasks_sync()           # xác minh rồi OCR tuần tự
     → FrameResult(detections, latency_ms từng khâu: enhance / detector / tracking|tasks / total)
```
- Mỗi khâu được bấm giờ riêng (`lat[...]`) → nguồn của các con số ms trong E1/T3.
- Con số 22,5 ms là `enhance + detector`, không gồm `tasks` (OCR).
- `debug=True` trả thêm ảnh trung gian (ảnh tăng cường, vùng cắt OCR) — trang `/pipeline` dùng chế độ này.

#### (d) Ảnh tĩnh — `_run_tasks_sync()`
- Nếu bật xác minh: giữ phát hiện có `verified=True`.
- Với từng biển: tra `classes.yaml` xem lớp có `has_value` / `has_text` không → gọi `ocr.read_sign()`.
- Lớp không có số/chữ thì **bỏ qua OCR** (tiết kiệm thời gian), trừ khi bật tìm biển phụ.

#### (e) Video/webcam — `_update_tracks()` + `_track_task()`
1. `tracker.update(dets)` trả các vết đã xác nhận (≥ 3 lần thấy, không mất dấu ở khung này).
2. Với mỗi vết:
   - Cắt vùng ngữ cảnh quanh biển (`_context_region`): rộng thêm 0,6 lần mỗi bên, **thêm 1,5 lần phía dưới** để có chỗ tìm biển phụ.
   - Chấm `frame_score` (diện tích × độ nét); giữ vùng tốt nhất của vết.
3. Nếu vết mới hoặc đã qua 10 khung **và** không có tác vụ nào đang chạy cho vết đó → `executor.submit(_track_task)` vào `ThreadPoolExecutor(2)`.
4. `_track_task` chạy **nền** trên vùng tốt nhất:
   - Xác minh (nếu bật) → `read_sign`.
   - Kết quả đọc được **bỏ phiếu** (`ocr.vote`) qua nhiều lần đọc rồi gắn vào vết.
5. Khung hiện tại **không chờ** tác vụ nền: kết quả OCR hiện ra ở các khung sau. Vết bị xác minh bác (`verified=False`) thì ẩn.

Câu nói:
> "*Luồng phát hiện không bao giờ bị OCR chặn;*
> *OCR chỉ chạy lại tối đa mỗi 10 khung cho mỗi biển, trên khung rõ nhất của biển đó.*"

#### (f) Theo vết — `tracking.py`
- `_new_kalman()`: `cv2.KalmanFilter(8, 4)`.
  - Trạng thái `[cx, cy, w, h, vcx, vcy, vw, vh]`, đo `[cx, cy, w, h]`.
  - Ma trận chuyển trạng thái = vận tốc không đổi (vị trí mới = vị trí + vận tốc, đơn vị 1 khung).
- `Tracker.update()`:
  - Dự đoán mọi vết.
  - `_associate()` dùng `scipy.optimize.linear_sum_assignment(-IoU)` (Hungarian, lấy **âm** IoU vì hàm tìm tổng **nhỏ nhất**).
  - Bỏ cặp IoU < 0,3.
  - Cập nhật vết khớp, tăng `misses` vết không khớp, tạo vết mới cho phát hiện thừa.
  - Xóa vết `misses > 15`.
- `voted_class()`: tổng điểm theo lớp trong `deque(maxlen=10)` → lớp lớn nhất.

#### (g) Detector — `detector.py`
- `Detector.detect()`:
  - Gọi `model.predict(imgsz, conf, iou, quantize=16)` của Ultralytics (bản 8.4 dùng `quantize=16` thay cho `half=True` để chạy FP16).
  - Đổi kết quả thành danh sách `Detection(bbox, class_id, score)`.
- `detect_tiled()`:
  - Ảnh đầy đủ **cộng** các ô 640×640 chồng nhau 25 % (thêm ô sát mép phải/dưới để phủ hết ảnh).
  - Dời tọa độ ô về ảnh gốc → `batched_nms` theo từng lớp gộp trùng.
- `finetune()` / `validate()` cũng ở file này — notebook gọi `detector.finetune(...)`.

#### (h) API ảnh — `api/routes.py: detect_image()`
- Nhận file **hoặc** `sample=<id>` → (`degrade` = dark/noise/blur nếu mô phỏng ảnh xấu).
- `_pipeline_cfg()` chép cấu hình mặc định rồi **ghi đè** `enhance`, `verifier`, `imgsz`, `tiled` theo request.
- `Recognizer(video=False).process()` chạy trong `run_in_threadpool` (không chặn vòng lặp async) → `to_response()` vẽ khung, trả JSON.
- Đây là cơ chế cho phép trang `/demo/dl` bật/tắt từng khâu → ablation trực tiếp trên giao diện.

#### (i) Webcam — `api/routes.py: stream()` (`WS /api/v1/stream`)
- Dùng cho cả webcam lẫn **video phát trên trình duyệt** (chế độ thời gian thực, hook `web/src/components/useRealtime.ts`).
- Mỗi kết nối một bộ nhận diện riêng từ `make_recognizer(cfg, components, method)` (tracker riêng), dùng chung mô hình đã nạp; `cfg` lấy từ tham số ghi đè trên URL.
- Vòng lặp:
  - Nhận JPEG → `cv2.imdecode`.
  - Thu nhỏ nếu rộng > 1280 px (`api.yaml: stream.max_width`); webcam gửi 960, video thời gian thực gửi tới 1280.
  - `asyncio.to_thread(rec.process)` → gửi JSON.
- **Back-pressure một khung:**
  - Trang webcam (dùng `streamUrl()` trong `web/src/api/client.ts`) **chỉ gửi khung tiếp theo sau khi nhận kết quả** khung trước.
  - Khi máy chậm, FPS tự giảm chứ không dồn hàng đợi và trễ tăng dần.
  - Đây là lý do webcam CPU 1280 px chỉ 3,5 FPS mà vẫn không trễ cộng dồn.
- Ngắt kết nối → `rec.close()` hủy tác vụ nền.

#### (j) Video nền — `api/jobs.py: JobManager`
- `POST /jobs/video` lưu file (hoặc đọc tại chỗ video trong `inputs/`, không xóa) → `submit()` vào `ThreadPoolExecutor(1)`.
- `_run()`:
  - Đọc từng khung, từ chối video > 180 s.
  - Chạy bộ nhận diện theo `method` (`make_recognizer`).
  - Ghi video kết quả bằng `cv2.VideoWriter` (thử lần lượt các codec trong `CODECS`).
  - Cập nhật tiến độ → web hỏi `GET /jobs/{id}`.
- Mỗi lần tạo job mới, kết quả cũ hơn 24 giờ bị dọn (`jobs.cleanup`, `api.yaml: outputs_ttl_hours`).

#### (j2) CV truyền thống cho video/webcam — `pipeline.py: ClassicRecognizer`, `make_recognizer`
- `make_recognizer(cfg, components, method)`: `"dl"` → `Recognizer` (học sâu), `"cv"` → `ClassicRecognizer`.
  - Hai lớp cùng giao diện `process(frame) → FrameResult`, nên API video/webcam không cần biết đang chạy hệ thống nào.
- `ClassicRecognizer.process()`:
  - Đánh giá chất lượng + tăng cường (nếu bật) → `traditional.detect()` (màu HSV + hình dạng → HOG + màu → SVM).
  - Bỏ lớp "nền" của SVM → theo vết Kalman.
  - **Không** có bộ xác minh, **không** OCR.
- API kiểm đúng mô hình theo `method` (`_method_error`): DL cần YOLO, CV cần HOG + SVM.
- Docstring ghi tốc độ khoảng 20–25 ms/khung 1280 px trên CPU.
  - Con số này **chưa có trong báo cáo**, chưa đo theo giao thức của nhóm.
  - Không đưa vào câu trả lời như kết quả.

#### (k) Notebook fine-tune — `notebooks/train/_template.py` → 3 notebook
- Một template, các ô gắn thẻ `[local]` / `[colab]` / `[kaggle]`; `scripts/build_notebooks.py` sinh 3 notebook (CI kiểm notebook khớp template).
- Các bước:
  - Chuẩn bị môi trường theo nền tảng.
  - Giải nén dữ liệu v1 và **kiểm SHA-256** (`training.verify_checksum`).
  - Tạo `RUN_ID`.
  - `detector.finetune()` đọc `configs/yolo.yaml` + ghi đè `IMGSZ, EPOCHS, BATCH, FREEZE`.
  - (Tùy chọn) `verifier.build_dataset()` trên **val** rồi `verifier.train()`.
  - Ghi `run_record.json`.
- `SMOKE=True`: 1 epoch, 320 px, 1 % dữ liệu — để kiểm quy trình trước khi chạy thật.
- Sau khi chạy: `python scripts/import_run.py <run> --promote`:
  - Chép trọng số vào `models/current/`.
  - Thêm dòng vào `experiments/registry.csv` (dòng `20261029-1030_yolo11s_960`, commit `4182dbb`, Colab Tesla T4).

#### (l) Cấu hình là "nguồn sự thật"
- Mọi ngưỡng nói trong bảo vệ đều nằm trong `configs/*.yaml` kèm chú thích lý do:
  - `pipeline.yaml` (BC 2.3)
  - `yolo.yaml` (BC 2.4.1, BC 2.5.1)
  - `ocr.yaml` (BC 2.5.2)
  - `traditional.yaml` (BC 2.6.2)
  - `verifier.yaml` (BC 2.6.3)
- Bị hỏi "số này lấy ở đâu?" → mở đúng file cấu hình.

---

## 10. Báo cáo LaTeX: cấu trúc và cách biên dịch

### 10.1. Bố cục (`BaoCao/Nhom07/main.tex`)

| Phần | Tệp | Nội dung |
|---|---|---|
| Bìa | `metadata.tex`, `ictureport.cls` | Tên đề tài, 5 thành viên (Hoàn có dấu # nhóm trưởng), GVHD, 11/2026 |
| Phần đầu (số La Mã) | `frontmatter/` | Lời cảm ơn, mục lục, phân công (theo sprint + theo thành viên), danh mục bảng/hình, viết tắt (**37 mục**) |
| Mở đầu | `chapters/modau.tex` | Bối cảnh, M1–M4, phạm vi, bố cục |
| Chương 1 — Cơ sở lý thuyết | `chuong1_nentang.tex`, `chuong1_lienquan.tex` | Nền tảng và nghiên cứu liên quan (chi tiết ở ghi chú 1) |
| Chương 2 — Phương pháp và mô hình | `chuong2.tex` | Bài toán, dữ liệu, kiến trúc, DL, CV, giao thức (chi tiết ở ghi chú 2) |
| Chương 3 — Kết quả thực hiện | `chuong3.tex` | Thiết lập; S1; T3; T4/E4; E8; T0/T1; E1/E2; OCR; tốc độ; demo web; thảo luận + hạn chế |
| Kết luận | `ketluan.tex` | Kết quả theo M1–M4, 4 bài học, tác động, 5 hướng phát triển |
| Tài liệu tham khảo | `references.bib` | **39 mục**, đều được trích, mục nào cũng có DOI/URL bấm được (ghi chú 3) |
| Phụ lục | `phuluc.tex` | Cấu trúc mã, đoạn mã lõi, bảng lệnh tái lập → bảng/hình, nguồn gốc dữ liệu, ảnh web |

Ghi chú cho bảng:

1. **Chương 1:**
   - AI/ML/DL, CNN, phát hiện đối tượng.
   - Xử lý ảnh (màu, lọc, phân vùng, tần số).
   - Đặc trưng (HOG, PCA, pHash).
   - Nghiên cứu liên quan + 3 khoảng trống.
2. **Chương 2:**
   - Bài toán; dữ liệu + EDA; kiến trúc.
   - **Mục 2.4 "Các phương pháp và mô hình sử dụng"**: Bảng 2.2, kiến trúc YOLO11s (Hình 2.7), TAL, hàm mất mát CIoU + BCE + DFL.
   - Các mục sau: DL (YOLO, OCR) 2.5, CV (tăng cường, đối chứng, SIFT, xác minh, theo vết) 2.6, huấn luyện–đánh giá 2.7.
   - Giao thức + danh sách thí nghiệm.
3. **Tài liệu tham khảo:**
   - 20 mục bị chặn truy cập (IEEE Xplore, Wiley, AAAI…) nay trỏ tới bản mở (CVF, arXiv, trang tác giả).
   - Xem `docs/research/tai_lieu_bao_cao.md`.
4. **Viết tắt (37 mục)** gồm BCE, CIoU, CSP, DFL, FPN, PAN, PSA, SPP/SPPF, TAL.

**Ba khoảng trống nghiên cứu** đề tài nhắm tới (Ch1 §Tổng hợp):

1. So sánh trực tiếp truyền thống vs học sâu trên cùng tập test biển Việt Nam, theo kích thước, có CI.
2. Đo đóng góp từng khâu CV trong hệ thống học sâu, kể cả khâu không cải thiện.
3. Cải thiện biển nhỏ và ảnh tối khi không thể thêm dữ liệu.

**Bốn bài học** (Kết luận): đo trước khi thêm khâu · xử lý ảnh truyền thống cần điều kiện áp dụng · so sánh công bằng phải tách khâu · con số tổng dễ gây hiểu nhầm.

### 10.2. Biên dịch

```powershell
cd D:\UTCI-Vision\BaoCao\Nhom07
latexmk -xelatex -outdir=build main.tex
# hoặc thủ công: xelatex → biber → xelatex → xelatex
```

- Cần XeLaTeX (do `fontspec`) + Biber.
- VS Code: mở đúng thư mục `BaoCao/Nhom07`, chọn recipe "XeLaTeX + Biber + XeLaTeX x2".
- PDF ở `build/main.pdf`; bản đã biên dịch được commit ở `BaoCao/Nhom07/BaoCao_Nhom07.pdf`.
- Lỗi `fontspec requires either XeTeX or LuaTeX` = chọn sai engine.
- Hình được sinh bằng script trong `figures/source/` (không chép tay số).
- Ghi chú local trong `note.md`: "chương 2 sửa phát biểu bài toán gộp 2.1.1 2.1.2" — việc còn lại của báo cáo.

---

## 12. Những điểm phải thống nhất trước khi nói

Khi đọc đối chiếu toàn bộ thư mục, có các chỗ chưa khớp. **Không tự sửa báo cáo trong file này**; nhóm cần thống nhất cách nói (và quyết định có sửa báo cáo không).

Mỗi điểm gồm các nhãn **Nguồn**, **Cách nói an toàn**, **Mức chắc chắn**; một số điểm có thêm **Trạng thái** (đã xử lý, chưa sửa, chờ xác nhận).

### #1. Mâu thuẫn "tập kiểm thử không tham gia lựa chọn"

- **Điểm:** báo cáo viết "tập kiểm thử không tham gia bất kỳ lựa chọn nào", nhưng chọn 1280 px (T3) và tắt bộ xác minh (T1) dựa trên kết quả đo trên test.
- **Nguồn:** `chuong2.tex` §Dữ liệu, `chuong3.tex` Bảng `tab:env`; T3/T1 đo trên test.
- **Cách nói an toàn:**
  > "Trọng số và tham số mô hình chọn trên val; hai quyết định vận hành (1280 px, tắt xác minh) dựa trên phép đo test, nên E1 không hoàn toàn độc lập — đây là giới hạn"
- **Mức chắc chắn:** chắc chắn có mâu thuẫn câu chữ.

### #2. Nhãn "[CV + DL]" cho bộ xác minh LightGBM

- **Điểm:** bộ xác minh LightGBM bị gán nhãn "[CV + DL]".
- **Nguồn:** `chuong2.tex` (kiến trúc, E2), `chuong3.tex`, phụ lục; `pipeline.yaml` ghi `[CV+ML]`.
- **Lệch:** Bảng 2.2 ghi **CV + ML**, ba chỗ còn lại vẫn ghi CV + DL → báo cáo tự lệch, cần sửa cho đồng nhất.
- **Cách nói an toàn:** nói "CV + ML, có ngữ cảnh YOLO".
- **Mức chắc chắn:** chắc chắn.

### #3. Thứ tự xác minh và theo vết

- **Điểm:** hình kiến trúc đặt xác minh **trước** theo vết; mã chạy video theo vết trước, xác minh/OCR chạy nền theo vết.
- **Nguồn:** `fig:system_pipeline` vs `pipeline.py`.
- **Cách nói an toàn:** giải thích hình là sơ đồ chức năng; tách luồng ảnh tĩnh / video như BC 2.3.
- **Mức chắc chắn:** chắc chắn.

### #4. README ghi đọc số "km/h, m, T"

- **Đã xử lý:** README mới (26/11) ghi "km/h, m".
- **Nguồn:** `README.md` §1.3 vs `chuong2.tex` §Phạm vi.
- **Cách nói an toàn:** chỉ km/h và m; T thuộc lớp gộp, không trong phạm vi.
- **Mức chắc chắn:** chắc chắn.

### #5. 9.450 biển train vs 9.449 vùng huấn luyện E8

- **Điểm:** 9.450 biển train (`tab:split`) lệch 9.449 vùng huấn luyện (§E8).
- **Nguồn:** `tab:split` vs §E8.
- **Giải thích theo mã:**
  - `scripts/compare_traditional_dl.py` (dòng ~43) **bỏ qua vùng cắt rỗng** (`crop.size == 0`, khung suy biến sau khi làm tròn tọa độ).
  - Chưa chỉ ra được đúng khung nào vì máy này không có dữ liệu.
- **Cách nói an toàn:** "*một khung quá nhỏ cho vùng cắt rỗng nên bị bỏ khi trích đặc trưng*".
- **Mức chắc chắn:** gần chắc (theo mã).
- **Trạng thái:** chờ Dưỡng xác nhận trên dữ liệu thật.

### #6. Test 826 ảnh nhưng nhóm tương đồng cộng lại 779 ảnh

- **Điểm:** test 826 ảnh nhưng nhóm tương đồng cộng lại 779 ảnh (243 + 271 + 265); số biển 667 + 746 + 604 = 2.017 đủ.
- **Nguồn:** `fig:similarity`, `similarity.csv`.
- **Đã giải thích theo mã:**
  - `scripts/analyze_run.py: similarity_groups()` đếm `anh = nunique(image)` trên **bảng biển thật**, nên ảnh không có biển không được đếm.
  - 826 − 779 = **47 ảnh nền trong test** (trong 53 ảnh nền toàn bộ).
  - FP trên ảnh nền vẫn được tính vào precision.
- **Mức chắc chắn:** chắc chắn (theo mã).

### #7. Chênh lệch biển lớn E8: −10,4 vs −10,5

- **Điểm:** báo cáo ghi −10,4 điểm, bàn giao 12/11 ghi −10,5.
- **Nguồn:** `chuong3.tex` vs `docs/handover/2026-11-12`.
- **Cách nói an toàn:** dùng số trong báo cáo (−10,4).
- **Mức chắc chắn:** làm tròn khác nhau.

### #8. Recall nhóm tương đồng "trung bình" (0,875)

- **Điểm:** số 0,875 chỉ có ở bàn giao; báo cáo chỉ nêu hai đầu.
- **Nguồn:** handover §4.5.
- **Cách nói an toàn:** chỉ nói hai đầu 0,978 → 0,805 trừ khi đã mở hình.
- **Mức chắc chắn:** —

### #9. Phân công ghi "gán nhãn OCR"

- **Đã xử lý (04/12):** `phancong.tex` mới không còn nhiệm vụ này; vẫn không nói đã có nhãn chữ.
- **Nguồn:** `phancong.tex` vs `chuong2.tex`.
- **Cách nói an toàn:** phân biệt nhiệm vụ kế hoạch với sản phẩm thực tế; không nói đã có tập nhãn OCR.
- **Mức chắc chắn:** chắc chắn.

### #10. Đường dẫn dữ liệu: `dataset/raw` vs `dataset/merged_dataset_traffic_signs`

- **Điểm:** phụ lục ghi tải dữ liệu vào `dataset/raw`; cấu hình dùng `dataset/merged_dataset_traffic_signs`.
- **Nguồn:** `phuluc.tex` vs `configs/data.yaml`.
- **Cách nói an toàn:** khi hướng dẫn chạy, theo `configs/data.yaml`.
- **Mức chắc chắn:** chắc chắn.

### #11. 22,5 ms bị gọi là "hệ thống đầy đủ"

- **Nguồn:** `tab:e1` chú thích.
- **Cách nói an toàn:** 22,5 ms chỉ gồm chất lượng + tăng cường + phát hiện; không gồm OCR, mạng, hiển thị.
- **Mức chắc chắn:** chắc chắn.

### #12. Sprint plan lỗi thời

- **Điểm:** sprint plan còn ghi "Chương 7 Kết luận", báo cáo Word/LaTeX TBD.
- **Nguồn:** `docs/03_SPRINT_PLAN.md`.
- **Cách nói an toàn:** báo cáo thực tế là LaTeX 3 chương + Kết luận; sprint plan là kế hoạch cũ.
- **Mức chắc chắn:** chắc chắn.

### #13. Danh mục theo QCVN 41:2019

- **Điểm:** báo cáo nêu tên quy chuẩn nhưng **không còn trích** nó trong tài liệu tham khảo, và **không còn ghi** việc quy chuẩn đã được thay trong Hạn chế.
- **Nguồn:** `classes.yaml`, báo cáo.
- **Cách nói an toàn:** "danh mục nhãn của dữ liệu đối chiếu QCVN 41:2019; quy chuẩn đã thay bằng 41:2024, cần rà lại".
- **Mức chắc chắn:** chắc chắn.

### #14. Mẫu hình thức DA/KLTN ICTU khác lớp đang dùng

- **Điểm:** mẫu `reportICTU.cls` khác lớp `ictureport.cls` đang dùng (lề, giãn dòng).
- **Nguồn:** `guide.md` §15.2.
- **Cách nói an toàn:** hỏi giảng viên mẫu nào áp dụng cho môn; chưa tự đổi.
- **Mức chắc chắn:** chắc chắn có khác biệt.

### #15. Lời cảm ơn và chữ ký

- **Điểm:** lời cảm ơn còn để trống "ngày …… tháng ……"; bảng phân công có cột chữ ký.
- **Nguồn:** `frontmatter/loicamon.tex`, `phancong.tex`.
- **Cách nói an toàn:** điền ngày và ký trên bản in trước khi nộp.
- **Mức chắc chắn:** chắc chắn.

### #16. Hình CNN (Hình 1.3) lấy từ web

- **Nguồn:** `chuong1_nentang.tex` (nguồn InterData).
- **Cách nói an toàn:** nếu bị hỏi, hình minh họa có ghi nguồn, không phải hình nhóm vẽ.
- **Mức chắc chắn:** chắc chắn.

### #17. Tăng cường dữ liệu "mặc định của thư viện" nhưng cấu hình thật khác

- **Điểm:** báo cáo ghi tăng cường dữ liệu "mặc định của thư viện", nhưng `configs/yolo.yaml` tại commit huấn luyện `4182dbb` đặt **mixup 0,1, copy-paste 0,1** (Ultralytics mặc định 0).
- **Nguồn:** `chuong2.tex` Bảng 2.3 (`tab:ch2_detector_config`, vẫn **chưa sửa**) vs `git show 4182dbb:configs/yolo.yaml`.
- **Cách nói an toàn:** nói đúng cấu hình đã chạy:
  > "*mặc định thư viện cho HSV, scale, mosaic; thêm mixup và copy-paste 0,1; tắt lật ngang; tắt mosaic 15 epoch cuối*"
- **Mức chắc chắn:** chắc chắn.
- **Trạng thái:** chưa sửa; nên sửa Bảng 2.3.

### #18. Phân vai README khác `phancong.tex`

- **Phần lớn đã xử lý (04/12):** `phancong.tex` viết lại theo README §4–5:
  - theo vết, OCR → Minh;
  - hệ thống CV đối chứng, pipeline → Hoàn;
  - hậu xử lý OCR → Quý;
  - web → Thịnh + Dưỡng;
  - bỏ video demo.
- **Còn lệch nhỏ:**
  - README ghi CI cho Minh, video demo cho Thịnh, Quý chính báo cáo.
  - `phancong.tex` ghi CI cho Hoàn, không có video, báo cáo và slide cho Hoàn + Quý.
- **Nguồn:** `README.md` §4.1, §5 vs `frontmatter/phancong.tex`.
- **Cách nói an toàn:** nói theo `phancong.tex` mới (bảng §3.1). Nếu bị hỏi CI: "Hoàn dựng kho mã và CI, Minh viết `Makefile`, Docker". Không nhắc video demo.
- **Mức chắc chắn:** chắc chắn.

### #19. Nguồn ảnh 1622×626 ghi ba cách

- **Đã xử lý (04/12, commit `b74a420`):**
  - Mục 2.2.1, Phụ lục và `DATA_CARD.md` cùng ghi: tác giả gộp Kaggle Vietnam Traffic Signs + Zalo AI 2020 tự gán nhãn.
  - Mục 1.6 ghi bộ dữ liệu có ảnh từ Zalo.
  - Trích thêm `kaggle_vnts`, `secret350_repo`.
- **Nguồn:** `chuong1_lienquan.tex`, `chuong2.tex`, `phuluc.tex`, `references.bib`.
- **Cách nói an toàn:** nói theo BC 2.2.1.
- **Mức chắc chắn:** chắc chắn.

### #20. Ý nghĩa 27 lớp biển còn trống trong mã

- **Điểm:** `configs/classes.yaml` có `meaning: ""` ở cả 27 lớp, đầu tệp còn ghi `TODO(TV4)`; API trả `meaning` rỗng và trang Thư viện biển chỉ hiện tên + mã QCVN.
- **Nguồn:** `configs/classes.yaml`, `api/schemas.py` (`meaning: str = ""`), `web/src/pages/LibraryPage.tsx` vs báo cáo Mở đầu (M1: "ý nghĩa theo QCVN cho 27 lớp"); Kết luận chỉ ghi "tên tiếng Việt và mã QCVN".
- **Cách nói an toàn:** "Hệ thống trả tên tiếng Việt và mã QCVN cho mỗi lớp; phần mô tả ý nghĩa chi tiết chưa điền vào danh mục." Không nói web đã hiện ý nghĩa từng biển.
- **Mức chắc chắn:** chắc chắn (kiểm tệp ngày 04/12, `develop` = `42727ff`).
- **Trạng thái:** chưa điền; Quý (TV4) quyết định điền trước buổi bảo vệ hay giữ cách nói trên.

**Ai chốt:**

- Hoàn (TV1): chốt cách nói cho #1, #2, #3 và phần còn lại của #18 (CI).
- Quý (TV4): quyết định #20 và có sửa báo cáo cho #12, #14, #15, #17.
- Dưỡng (TV5): xác nhận lại #5 trên dữ liệu thật.
- Minh (TV3): kiểm #10, #17.

---

## 13. Trình bày: bài kiểm tra thường xuyên

Bài kiểm tra thường xuyên chấm theo 10 tiêu chí; bảng dưới chỉ phần nào trong file này dùng cho tiêu chí nào (`guide.md` có bản chi tiết hơn nhưng không bắt buộc đọc):

| Tiêu chí | Nội dung dùng | Minh họa |
|---|---|---|
| 1. Phương pháp lựa chọn | Bài toán, mục tiêu, kiến trúc hai nhánh | Sơ đồ hệ thống |
| 2–5. Phương pháp (tiếp) | Chất lượng + Gamma/CLAHE · YOLO11s, fine-tune, 960/1280 · HSV–hình dạng–HOG–SVM · theo vết, OCR, xác minh | Ảnh tối trước/sau, T3, mask/contour, crop "40" |
| 6. Độ đo | IoU, TP/FP/FN, P/R/F1, mAP, CI, tốc độ | Ví dụ 10 biển |
| 7–8. Dữ liệu | Nguồn, nhãn, gộp lớp, audit, pHash, chia cụm, EDA | Một nhãn YOLO, bảng chia |
| 9. Hình thức | Bố cục ba chương, hình/bảng/trích dẫn | PDF đã kiểm |
| 10. Trình bày, hỏi đáp | Luồng lập luận, demo có mục đích | §15 |

**Nếu bài kiểm tra tiếp theo tập trung vào kết quả** (Chương 3):

- Dùng BC Chương 3 làm trục, mỗi thí nghiệm nói theo mẫu: "**câu hỏi → thiết kế → số chính kèm điều kiện → kết luận được phép → giới hạn**".
- Chọn tối đa 3–4 thí nghiệm (khuyên: T3, T4, E8, T1) thay vì đọc hết.

---

## 14. Trình bày: bảo vệ cuối kỳ — slide, phân vai, kịch bản, demo

> Thời lượng chính thức chưa được xác nhận. Phương án dưới đây: **≈ 15 phút thuyết trình + ≈ 5 phút demo + hỏi đáp**.
> Nếu giảng viên giao ít hơn, cắt theo §14.6.
> Sprint plan yêu cầu video demo 3–5 phút làm dự phòng, nhưng nhóm **không quay** (bảng phân công đã bỏ việc này); dự phòng dựa vào `make dev` và ảnh chụp.

### 14.1. Nguyên tắc phân vai

- Mỗi người **dẫn** phần gần với việc mình làm, nhưng **ai cũng phải trả lời được mọi phần** (§15). Khi luyện, đổi vai ngẫu nhiên ít nhất một lần.
- Một người **điều phối hỏi đáp** (Hoàn) — nghe câu hỏi, chỉ định người trả lời, bổ sung nếu thiếu; không tranh lời.
- Một người **điều khiển máy demo** (Minh), một người **giữ slide và đồng hồ** (Quý).

### 14.2. Dàn ý 18 slide và phân vai

| # | Slide | Người dẫn | Phút | Thông điệp / điều phải chỉ |
|---|---|---|---|---|
| 1 | Bìa: tên đề tài, nhóm 7, thành viên, GVHD | Quý | 0:20 | — |
| 2 | Bối cảnh và bài toán | Quý | 0:50 | Ảnh đường phố → khung, lớp, số; 3 nhiệm vụ + theo vết |
| 3 | Mục tiêu M1–M4 và phạm vi | Quý | 0:50 | 27 lớp; đọc km/h và m; không đèn/vạch/điều khiển xe |
| 4 | Dữ liệu: nguồn, nhãn, 32 → 27 | Dưỡng | 0:50 | Roboflow CC BY 4.0, tác giả gộp Kaggle + Zalo AI 2020; nhóm không tự thu; một dòng nhãn YOLO |
| 5 | Chuẩn bị dữ liệu: audit, pHash, chia cụm | Dưỡng | 1:00 | 67 ảnh loại; 3.889 cụm; bảng 3.707/853/826 |
| 6 | EDA: biển nhỏ, mất cân bằng | Dưỡng | 0:50 | 53,7 % < 32 px; chênh 22 lần → dẫn sang thiết kế |
| 7 | Kiến trúc hai hệ thống | Hoàn | 1:00 | Đi một vòng theo mũi tên; CV/ML/DL từng khâu; nhánh đối chứng để so sánh |
| 8 | Đánh giá chất lượng + tăng cường thích nghi | Thịnh | 1:00 | 3 chỉ báo, quy tắc chọn phép; Gamma, CLAHE; ảnh tối trước/sau |
| 9 | YOLO11s: fine-tune, train 960 / suy luận 1280 | Minh | 1:00 | Cấu hình huấn luyện; tắt lật ngang; vì sao 1280 |
| 10 | Pipeline CV truyền thống | Thịnh | 1:15 | HSV → mask → contour → HOG + màu 388 chiều → SVM 27 + nền |
| 11 | Theo vết + đọc số/chữ (+ xác minh tùy chọn) | Minh | 1:00 | Kalman/Hungarian/bỏ phiếu; cắt vùng → VietOCR → regex; "không đoán" |
| 12 | Giao thức đánh giá và độ đo | Hoàn | 1:00 | Ngưỡng 0,25, IoU 0,5; theo kích thước/lớp/tương đồng; CI; ví dụ P/R |
| 13 | S1 + T3: baseline và biển nhỏ | Minh | 0:50 | mAP ≈ 0,89–0,91; lỗi chính là bỏ sót biển < 16 px; 0,634 → 0,737 |
| 14 | T4: ảnh xấu | Thịnh | 0:50 | 0,686 → 0,822; "luôn CLAHE" hại ảnh nhiễu → cần đánh giá chất lượng |
| 15 | E8: thủ công vs học sâu | Hoàn | 1:00 | Nói điều kiện trước: truyền thống được cho vị trí; 91,0 vs 92,4; nút thắt là định vị |
| 16 | T1 + E1: bộ xác minh và hệ thống mặc định | Hoàn | 0:50 | Kết quả âm trung thực; P 0,862 / R 0,917 / F1 0,889 |
| 17 | Hạn chế và hướng phát triển | Dưỡng | 0:50 | Theo Mục 3.11.3: một seed, dữ liệu cùng nguồn, không có nhãn chữ (OCR định tính), ảnh xấu giả lập; hướng phát triển gồm đo trên video thật |
| 18 | Kết luận + chuyển sang demo | Quý | 0:40 | 4 bài học; mời xem demo |
| — | **Demo trực tiếp** | Minh (thao tác), Thịnh (thuyết minh phần CV) | 5:00 | §14.4 |

- Slide 10 (CV đối chứng) theo bảng phân công là phần của Hoàn; Hoàn quyết định có đổi người dẫn.
- Tổng thuyết trình ≈ 15 phút. Mỗi người nói 2,5–3,5 phút, cân bằng giữa các thành viên.
- **Slide dự phòng** (sau slide cuối, chỉ mở khi bị hỏi):
  - bảng cấu hình huấn luyện; bảng T1 đầy đủ; bảng E8 theo kích thước;
  - bảng tốc độ; recall theo lớp; tương đồng;
  - bảng 27 lớp; HOG 324 chiều; công thức mAP.

### 14.3. Lời nói mẫu (giữ ý và điều kiện, không cần đọc nguyên văn)

**Quý — mở đầu:**

> "Biển báo cho biết quy định, cảnh báo và hướng đi.
> Bài toán của nhóm là từ ảnh hoặc video, tìm vị trí từng biển, cho biết đó là biển gì và đọc số, chữ khi đủ rõ.
> Khó ở chỗ biển ở xa rất nhỏ, ánh sáng thay đổi và nền đường phố có nhiều vật cùng màu với biển."

**Dưỡng — sang dữ liệu:**

> "Trước khi chọn mô hình, nhóm phân tích dữ liệu.
> Nhóm dùng bộ dữ liệu có sẵn trên Roboflow, việc của nhóm là kiểm tra, lọc, gom ảnh gần trùng và chia lại.
> Hơn một nửa số biển có cạnh dưới 32 pixel — đặc điểm này quyết định nhiều lựa chọn phía sau."

**Hoàn — kiến trúc:**

> "Nhóm tổ chức hai hệ thống.
> Hệ thống chính lấy YOLO11s làm lõi; các khâu CV truyền thống đứng trước và sau nó, mỗi khâu có công tắc để đo đóng góp riêng.
> Hệ thống thứ hai chỉ dùng màu, hình dạng, HOG và SVM, để so sánh trực tiếp hai hướng tiếp cận."

**Thịnh — tăng cường:**

> "Hệ thống không tăng cường mọi ảnh.
> Nó đo độ sáng, tương phản, độ nét trước; chỉ ảnh tối mới được Gamma và CLAHE.
> Lý do nằm ở thí nghiệm T4: áp CLAHE cho mọi ảnh làm recall ảnh nhiễu giảm từ 0,799 xuống 0,706."

**Minh — YOLO:**

> "YOLO11s được fine-tune từ trọng số COCO trên tập huấn luyện ở 960 pixel.
> Khi suy luận nhóm dùng 1280 pixel với cùng trọng số; thí nghiệm T3 cho thấy recall biển dưới 16 pixel tăng từ 0,634 lên 0,737 mà precision không đổi."

**Hoàn — E8:**

> "Điều kiện quan trọng: phương pháp truyền thống được cho sẵn vị trí biển, còn YOLO phải tự tìm.
> Trong điều kiện đó HOG + màu + SVM đạt 91,0 %, YOLO 92,4 %.
> Nghĩa là đặc trưng thủ công phân loại được; cái nó thiếu là khả năng tìm biển."

**Hoàn — bộ xác minh:**

> "Nhóm thử thêm một bộ xác minh bằng đặc trưng thủ công.
> Ở cùng recall, cải thiện precision chỉ +0,005 và khoảng tin cậy chứa 0, nên nhóm tắt nó mặc định và báo cáo như một kết quả âm."

**Quý — kết thúc:**

> "Tóm lại, trong phạm vi dữ liệu đã chọn, tăng cường thích nghi giúp ảnh tối, tăng độ phân giải suy luận giúp biển nhỏ; OCR và theo vết chạy được nhưng chưa đo định lượng.
> Bài học lớn nhất của nhóm: đo trước khi thêm khâu, và mọi con số phải đi kèm điều kiện đo."

### 14.4. Kịch bản demo 5 phút (ảnh mẫu trong `configs/samples.yaml`)

| Bước | Trang | Ảnh mẫu | Thao tác | Câu nói (một ý) |
|---|---|---|---|---|
| 1 | `/pipeline` | `co_so1` | Chạy một ảnh | "Đây là chỉ số chất lượng, ảnh này đủ sáng nên đi thẳng; YOLO tìm biển, OCR đọc 40 km/h" |
| 2 | `/demo/dl` | `bien_nho1` | Đổi 960 ↔ 1280, xem bảng lịch sử | "Cùng trọng số, 1280 tìm thêm biển nhỏ — đây là T3" |
| 3 | `/demo/dl` | ảnh bất kỳ + "Tối" γ 3,5 | Bật/tắt tăng cường, kéo thanh trước/sau | "Ảnh tối là giả lập; bật tăng cường thì tìm lại được biển — T4" |
| 4 | `/demo/traditional` | `da_dang2` | Xem mask, ứng viên, HOG, SIFT | "Mask màu, ứng viên hình dạng, rồi SVM; biển nhỏ gần như không có điểm SIFT" |
| 5 | `/compare` | `nhieu_bien1` | Chạy hai hệ thống | "YOLO 22 phát hiện, CV 8; khi cho cùng vị trí thì phân loại khớp phần lớn — nút thắt là định vị" |
| 6 (nếu còn giờ) | `/demo/video` | video trong `inputs/` | Chế độ thời gian thực; đổi công tắc "Hệ thống" DL ↔ CV | "Theo vết gắn mã cho từng biển; có thể đổi sang hệ thống CV truyền thống trên cùng video. Đây là minh họa chức năng, chưa đo độ ổn định" |

Quy tắc demo:

- Thay đổi **một** công tắc mỗi lần; giữ cùng ảnh, cùng ngưỡng.
- Nếu OCR không đọc được thì giải thích là thiết kế "để trống thay vì đoán", không ngụy biện.

### 14.5. Chuẩn bị máy demo và phương án dự phòng

**Trước buổi bảo vệ (D−1 và sáng hôm đó; nếu bảo vệ ngay hôm nay thì làm hết trong buổi sáng):**

- [ ] Máy demo có đủ `models/current/yolo11.pt`, `hog_svm.joblib`, `verifier.joblib`, `models/vietocr/*`, `dataset/processed/v1/test/images`.
- [ ] `make up` (hoặc `make up-gpu`) chạy được, mở http://localhost:18080; `/health` báo 4/4 mô hình.
- [ ] Chạy thử đủ 6 bước demo **trên đúng máy sẽ dùng**, bấm giờ.
- [ ] Chép sẵn ảnh và video demo vào `inputs/` (không có trong git); mở trang Video, Webcam thử cả hai chế độ DL và CV.
- [ ] Docker chạy offline (không phụ thuộc wifi phòng học).
- [ ] Mở sẵn: PDF báo cáo, slide, trang web đã chạy một lần (để nạp mô hình — khởi động mất ≈ 11 s).
- [ ] Không huấn luyện, không cập nhật thư viện, không `git pull` trong ngày bảo vệ.

**Dự phòng (theo thứ tự):**

1. Chạy `make dev` thay Docker.
2. Ảnh chụp từng bước demo trong slide dự phòng.

Nhóm không có video demo quay sẵn. Nếu kịp quay trước giờ bảo vệ thì nói rõ "đây là video quay từ hệ thống", không trình bày như chạy trực tiếp.

### 14.6. Nếu bị rút thời gian

- **10 phút:** bỏ slide 1 (gộp vào 2), gộp 5 + 6, gộp 13 + 14, bỏ 11 (nói 1 câu ở slide 7), demo còn bước 1–3–5.
- **5 phút:** giữ bài toán, dữ liệu (1 slide), kiến trúc, T3 + T4, E8, kết luận; demo một bước (`/compare`).
- Không bao giờ cắt **điều kiện đo** khi nói số, cũng không cắt **hạn chế**.

---

## 15. Bảo vệ: nguyên tắc trả lời và bộ câu hỏi

### 15.1. Nguyên tắc

1. **Trả lời theo khung:** kết luận một câu → lý do/bằng chứng (thí nghiệm nào, số nào, điều kiện nào) → giới hạn.
2. **Không chắc thì nói đúng mức:** "phần đã biết là… / số này đo trong điều kiện… / phần này nhóm chưa đo". Không đoán số, không mượn số của thí nghiệm khác.
3. **Không phủ nhận kết quả âm:** bộ xác minh không cải thiện là phát hiện có giá trị, không phải điều cần che.
4. **Không nhận công quá mức:** dữ liệu là của Roboflow; VietOCR pretrained; YOLO là của Ultralytics. Đóng góp của nhóm là tích hợp, kiểm chứng, so sánh, giao thức đánh giá.
5. **Người được hỏi trả lời trước**, người điều phối (Hoàn) chỉ bổ sung khi cần, tối đa một người bổ sung.

### 15.2. Bộ câu hỏi có đáp án

#### A. Đề tài và lựa chọn phương pháp

**1. Đề tài giải quyết những nhiệm vụ nào?**
→ Phát hiện, phân loại biển; đọc số/chữ khi đủ rõ; theo vết với video.
- Lớp và giá trị số là hai thông tin khác nhau.

**2. Đóng góp chính của nhóm là gì, khi YOLO, VietOCR, dữ liệu đều có sẵn?**
→ Một hệ thống kết hợp chạy đầu–cuối.
- So sánh có kiểm soát CV truyền thống vs học sâu trên cùng tập test theo kích thước, có CI.
- Đo đóng góp từng khâu kể cả khâu không có ích.
- Hai cách cải thiện biển nhỏ và ảnh tối không cần thêm dữ liệu.
- Giao thức chia cụm chống rò rỉ.

**3. Vì sao không chỉ dùng CV truyền thống?**
→ E8 và so sánh định tính cho thấy các lỗi của CV truyền thống.
- Định vị bằng màu–hình dạng báo nhầm (áo đỏ).
- Gộp biển sát nhau.
- Bỏ biển nhỏ và biển nhiều màu.

**4. Vì sao không chỉ dùng YOLO?**
→ YOLO không đọc số, không liên kết thời gian, kém trên ảnh tối.
- Các khâu thêm vào được đo đóng góp (T4).
- Khâu không có ích (xác minh) thì tắt.

**5. Vì sao YOLO11s, không Faster R-CNN hay YOLO lớn hơn?**
→ Một giai đoạn, nhanh cho video, có pretrained, vừa GPU nhóm có.
- Nhóm chưa benchmark đồng điều kiện các detector → không gọi là tối ưu.
- Thử cỡ khác là hướng phát triển.

**6. Fine-tune khác dùng pretrained trực tiếp?**
→ COCO không có 27 lớp biển.
- Fine-tune cập nhật toàn mạng trên dữ liệu của nhóm.

**7. Vì sao tắt lật ngang?**
→ Biển trái/phải (Cấm rẽ trái/phải) đổi nghĩa khi lật.
- Giữ nhãn cũ sẽ sai nhãn.

**8. Vì sao tắt mosaic 15 epoch cuối?**
→ Để mô hình học trên ảnh thật, gần phân phối suy luận ở cuối quá trình.
- Bước tụt loss quanh epoch 66 là do việc này.

**9. Train 960 suy luận 1280 có hợp lệ?**
→ Có; cùng trọng số, kiểm chứng bằng T3.
- Nội suy không tạo chi tiết.
- Biển lớn giảm nhẹ nên không phóng mãi.

**10. CLAHE có luôn tốt?**
→ Không; khuếch đại nhiễu.
- T4 "luôn áp" làm recall ảnh nhiễu 0,799 → 0,706.

**11. Vì sao chế độ thích nghi lại kém "luôn áp" trên ảnh tối?**
→ Ngưỡng μV < 0,30 bỏ sót 20–32 % ảnh tối.
- Đổi lại không hại ảnh nhiễu/mờ/tốt.
- Chọn lại ngưỡng trên val là hướng phát triển.

**12. Lọc song phương có tác dụng không?**
→ Chưa có bằng chứng.
- Laplacian không phân biệt nhiễu với tán lá, nên trong T4 nó không được kích hoạt.

**13. Vì sao HSV mà không RGB?**
→ HSV tách sắc độ khỏi độ sáng, đặt miền màu dễ hơn; vẫn nhạy ánh sáng.
- Đỏ có hai dải H vì nằm ở hai đầu vòng màu.

**14. Vì sao dùng độ tròn của bao lồi?**
→ Viền đỏ biển cấm là vòng rỗng.
- Đường bao thô có độ tròn thấp; bao lồi khắc phục.

**15. HOG 324 chiều từ đâu?**
→ Ảnh 32×32, ô 8×8 → 4×4 ô; khối 2×2 trượt 1 ô → 3×3 khối.
- Mỗi khối 4 ô × 9 hướng = 36 → 324.
- Thêm HSV 16×4 = 64 → 388.

**16. SVM có tìm được biển không?**
→ Không; SVM phân loại vùng đã cắt.
- Vị trí do bước màu + contour tạo ra.

**17. Có lớp nền thì nhận 28 loại biển?**
→ Không; 28 lớp nội bộ = 27 biển + 1 nền.
- Lớp nền để loại ứng viên giả.

**18. Vì sao SIFT kém?**
→ Biển phẳng, ít kết cấu.
- Biển < 16 px có trung vị 1 điểm SIFT.
- Chỉ kết luận trong thử nghiệm của nhóm.

**19. LightGBM có phải học sâu?**
→ Không; là cây tăng cường (ML).

**20. Precision tăng 0,085 khi bật xác minh, sao không dùng?**
→ Vì đó chỉ là dịch điểm vận hành: ở cùng recall precision chỉ +0,005, CI chứa 0.
- Đổi lại recall giảm 0,052 (biển nhỏ −0,108).

**21. Isotonic làm gì?**
→ Hiệu chỉnh điểm thành xác suất phù hợp hơn (ánh xạ không giảm).
- Không tạo đặc trưng, không tự tăng accuracy.

**22. Kalman có phân loại biển?**
→ Không; ước lượng chuyển động khung trên ảnh.
- Nhãn ổn định nhờ bỏ phiếu trong cửa sổ 10 quan sát.

**23. Theo vết đã giảm nhảy nhãn bao nhiêu?**
→ Chưa đo; thiếu video đường phố thật.
- Công cụ đo đã có.

**24. OCR có đọc cả ảnh đường phố?**
→ Không; CV cắt vùng → VietOCR đọc → regex/từ điển kiểm.

**25. Độ chính xác OCR là bao nhiêu?**
→ Chưa đo định lượng (không có nhãn chữ).
- Chỉ có ví dụ định tính 40/60 km/h, 2,0 m.

**26. Vì sao không fine-tune VietOCR?**
→ Không có nhãn chữ (dữ liệu đóng băng).
- Backlog chỉ làm khi đo được độ khớp < 80 %.

**27. Từ điển có làm chữ luôn đúng?**
→ Không; có thể sửa sai tên riêng.
- Vì vậy lưu cả chuỗi gốc, ngưỡng tương đồng 80/100.

#### B. Dữ liệu và đánh giá

**28. Vì sao 32 lớp gốc mà mô hình 27 lớp?**
→ 26 giữ + 6 gộp thành 1 = 27.
- Tiêu chí < 60 cụm cảnh (ADR-009).

**29. Lớp "Biển báo khác" nhận được biển lạ không?**
→ Không; là lớp gộp 6 loại cụ thể có dữ liệu huấn luyện.

**30. Nhóm tự thu dữ liệu?**
→ Không; dùng nguồn công bố.
- Nhóm làm kiểm tra, lọc, gom cụm, ánh xạ, chia, đóng gói.

**31. pHash là gì, vì sao ngưỡng 6?**
→ Băm cảm nhận 64 bit; Hamming đếm bit khác; ≤ 6 coi là gần trùng; cụm nối bắc cầu.
- Không bảo đảm bắt mọi quan hệ cùng tuyến đường → có phân tích theo mức tương đồng.

**32. Val khác test?**
→ Val để chọn trong phát triển; test để đánh giá cuối.
- Lưu ý §12 #1 về T3/T1.

**33. mAP khác accuracy?**
→ mAP tóm tắt đường P–R theo lớp khi ghép khung với IoU.
- Accuracy chỉ có nghĩa khi tập đơn vị mẫu xác định (vùng cắt E8).
- Detection không có số "nền đúng" hữu hạn để tính accuracy.

**34. Vì sao thư viện 0,905 mà nhóm tính 0,892?**
→ Khác cách đệm ảnh khi suy luận.
- Báo cáo nêu cả hai, khoảng 0,89–0,91.

**35. Vì sao precision 0,920 và 0,860?**
→ 0,920 ở ngưỡng tối ưu F1 của thư viện.
- 0,860 ở ngưỡng hiển thị 0,25 mà người dùng thấy.

**36. CI chứa 0 nghĩa là hai phương pháp bằng nhau?**
→ Không; chỉ là chưa đủ bằng chứng khác biệt.

**37. Bootstrap theo ảnh có hạn chế gì?**
→ Ảnh cùng cụm có thể phụ thuộc → CI có thể hẹp.
- CI không phản ánh biến động giữa các lần huấn luyện (chỉ một seed).

**38. Kết quả có tổng quát cho đường phố khác?**
→ Chưa chứng minh.
- Nhóm "khác train" recall 0,805, precision 0,749 — ước lượng gần hơn cho đường mới.
- Cần tập ngoài phân phối.

**39. Có quá khớp không?**
→ Chưa thấy dấu hiệu qua đường cong.
- Loss val không tăng lại, val ≈ test.
- Không khẳng định loại trừ hoàn toàn.

**40. Vì sao số lượng mẫu ít mà lớp hiếm vẫn tốt?**
→ Tương quan số cụm và recall yếu (Spearman 0,16–0,32).
- Nhưng CI lớp hiếm rộng vì chỉ 23–31 biển.

#### C. Hệ thống, triển khai, quy trình

**41. Hệ thống chạy thời gian thực chưa?**
→ Khâu phát hiện 22,5 ms/ảnh trên RTX 4060 (≈ 44 FPS lý thuyết cho riêng khâu này).
- Webcam đầu cuối trên CPU 3,5–9,3 FPS.
- Webcam GPU qua web **chưa đo**.

**42. Vì sao ảnh qua API mất 0,9–1,6 s?**
→ Docker CPU, có OCR (VietOCR chạy CPU).
- Khác cấu hình với số GPU.

**43. Vì sao cần Docker?**
→ Môi trường nhất quán CPU/GPU, chạy offline.
- Ai cũng khởi động bằng một lệnh.

**44. Video và webcam khác ảnh tĩnh thế nào trong pipeline?**
→ Phát hiện + theo vết mỗi khung.
- Xác minh/OCR chạy nền theo vết khi vết mới hoặc sau 10 khung.

**45. Làm sao bảo đảm số liệu không chép tay?**
→ Mọi lần chạy ghi `experiments/registry.csv`.
- Biểu đồ sinh bằng script từ cùng tệp kết quả.
- Phụ lục có bảng lệnh tái lập từng bảng/hình.

**46. Nhóm làm việc thế nào?**
→ Scrum 6 sprint × 1 tuần, Trello, Git flow, CI, ADR ghi quyết định, SRS cập nhật liên tục.
- Git flow: nhánh `feature/*`, `fix/*`, `docs/*` → Merge Request vào `develop`; `main` chỉ nhận bản phát hành.
- Chạy `make ci` trước khi tạo MR; TV1 hoặc TV3 review.

**47. Giấy phép Ultralytics ảnh hưởng gì?**
→ AGPL-3.0: đồ án học thuật ghi nguồn.
- Nếu thương mại hóa phải tuân AGPL hoặc mua giấy phép.

**48. Nhóm có dùng công cụ AI hỗ trợ không?**
→ Trả lời trung thực theo thực tế của nhóm.
- Hồ sơ bàn giao ghi được lập với trợ giúp của Claude Code.
- Nhấn mạnh: số liệu đến từ các lần chạy có ghi nhận, nhóm kiểm và hiểu từng bước — chính là lý do có tài liệu này.

**49. Danh mục biển còn đúng quy chuẩn hiện hành?**
→ Theo QCVN 41:2019; đã được thay bằng 41:2024 từ 01/01/2025 → cần rà lại.
- Báo cáo hiện không còn ghi điều này trong Hạn chế; trả lời thẳng như trên.

**50. Nếu có thêm 1 tháng, làm gì trước?**
→ Nhãn chữ để đo OCR; video thật để đo theo vết; tập ngoài phân phối; nhiều seed.
- Ưu tiên đo được trước khi thêm mô hình.

#### D. Lý thuyết nền (Chương 1) — giảng viên hay hỏi để kiểm tra hiểu bài

**51. AI, ML, DL quan hệ thế nào?**
→ DL ⊂ ML ⊂ AI.
- ML học quy luật từ dữ liệu; DL dùng mạng nhiều lớp học luôn cách biểu diễn.
- Trong đề tài: luật màu/hình = quy tắc; HOG + SVM = ML; YOLO = DL.

**52. Đề tài thuộc hình thức học nào?**
→ Có giám sát (ảnh + nhãn lớp/khung).
- Gom cụm pHash để kiểm tra dữ liệu mang tính không giám sát.

**53. Phân loại, phát hiện, phân đoạn, theo dõi khác nhau?**
→ Phân loại: loại gì; phát hiện: loại gì + ở đâu (khung); phân đoạn: điểm ảnh nào thuộc vùng; theo dõi: liên kết qua thời gian.
- Mặt nạ HSV là phân đoạn; YOLO là phát hiện.
- SVM trên vùng cắt là phân loại; Kalman là theo dõi.

**54. Lấy mẫu khác lượng tử hóa?**
→ Lấy mẫu = chia lưới vị trí (số điểm ảnh); lượng tử hóa = số mức cường độ (số bit).
- Tăng sáng không khôi phục được vùng đã bão hòa hoặc tối mất chi tiết.

**55. Tích chập trong CNN làm gì?**
→ Bộ lọc nhỏ k×k trượt trên ảnh, nhân–cộng với vùng lân cận, cộng bias, qua hàm kích hoạt (ReLU = max(0, z)).
- Dùng chung trọng số ở mọi vị trí → nhận cùng một mẫu ở nhiều chỗ, ít tham số.

**56. Pooling / giảm độ phân giải ảnh hưởng biển nhỏ ra sao?**
→ Giảm tính toán nhưng có thể làm mất nét của vật nhỏ.
- Đó là lý do suy luận 1280 px giúp biển nhỏ.

**57. Vùng tiếp nhận là gì?**
→ Phần ảnh đầu vào ảnh hưởng tới một giá trị đặc trưng.
- Lớp sâu có vùng rộng hơn, nhưng không giữ được chi tiết đã mất khi giảm độ phân giải.

**58. Mạng học thế nào?**
→ Hàm mất mát đo sai khác; lan truyền ngược tính gradient; cập nhật θ ← θ − η∇L trên từng lô.
- 1 epoch = 1 lượt qua tập train.
- η quá lớn dao động, quá nhỏ học chậm (nhóm dùng AdamW, lr 0,001, cosine, warm-up).

**59. Học chuyển giao và fine-tune?**
→ Dùng biểu diễn học từ dữ liệu nguồn (COCO) cho nhiệm vụ mới.
- Fine-tune = tiếp tục cập nhật một phần hoặc toàn mạng (nhóm cập nhật toàn mạng).

**60. Quá khớp là gì, phòng thế nào?**
→ Học thuộc chi tiết riêng của train, kém trên mẫu mới.
- Dấu hiệu: loss train giảm, val không cải thiện/tăng.
- Phòng: tăng cường dữ liệu giữ nhãn, giới hạn độ phức tạp, dừng sớm/chọn epoch theo val.

**61. Hai giai đoạn và một giai đoạn khác nhau?**
→ Faster R-CNN: mạng đề xuất vùng (RPN) rồi phân loại + hiệu chỉnh khung.
- YOLO: dự đoán khung và lớp trực tiếp trong một lần truyền → nhanh, hợp video.

**62. RGB, HSV, Lab dùng vào đâu?**
→ RGB lưu ảnh (OpenCV đọc thứ tự **BGR**).
- HSV tách sắc màu để lấy ngưỡng đỏ/xanh/vàng.
- Lab tách độ sáng L khỏi màu a*, b* → CLAHE trên L ít làm lệch màu.

**63. Nội suy và letterbox?**
→ Đổi kích thước phải ước lượng giá trị mới (láng giềng gần nhất, song tuyến tính…).
- Ép ảnh chữ nhật thành vuông làm tròn thành elip.
- Giữ tỉ lệ + đệm thì phải nhớ tỉ lệ và độ lệch để đổi tọa độ khung về ảnh gốc.
- Mặt nạ nhãn không nên nội suy tạo giá trị trung gian.

**64. Histogram cho biết gì, không cho biết gì?**
→ Số điểm ảnh ở mỗi mức cường độ; hẹp → tương phản thấp.
- Không cho biết điểm sáng/tối nằm ở đâu.

**65. Cân bằng histogram toàn ảnh khác CLAHE?**
→ Toàn ảnh dùng một phép chung; CLAHE theo vùng cục bộ.
- CLAHE cắt histogram trước khi cân bằng, nội suy giữa các vùng để tránh ranh giới giả.

**66. Lọc trung bình, Gaussian, trung vị, song phương?**
→ Trung bình: làm mờ cả biên.
- Gaussian: trọng số lớn ở tâm.
- Trung vị: tốt với nhiễu xung (muối tiêu).
- Song phương: xét cả khoảng cách và chênh cường độ → giữ biên tốt hơn, tốn thời gian hơn.

**67. Gradient, Sobel, Laplacian?**
→ Gx, Gy là đạo hàm theo hai hướng; độ lớn m = √(Gx² + Gy²), hướng α = atan2(Gy, Gx).
- Sobel ước lượng đạo hàm bậc 1; Laplacian dùng đạo hàm bậc 2.
- Nhiễu và vân nền cũng tạo đáp ứng lớn → vì vậy phương sai Laplacian không phải thước đo nhiễu đáng tin.

**68. Co, giãn, mở, đóng?**
→ Co thu hẹp vùng trắng, giãn mở rộng.
- Mở = co rồi giãn (xóa đốm nhỏ); đóng = giãn rồi co (lấp lỗ, nối khe).
- Phần tử cấu trúc phải hợp với chi tiết cần giữ.

**69. Moment và Hu?**
→ m_pq = Σ xᵖ yᵠ M(x, y); m₀₀ = diện tích; tâm = (m₁₀/m₀₀, m₀₁/m₀₀).
- 7 moment Hu bất biến tịnh tiến, tỉ lệ, quay trong mô hình lý tưởng.
- Trên ảnh thật vẫn thay đổi do nhiễu, che khuất.
- Hu thứ 7 đổi dấu khi phản chiếu.

**70. Miền tần số liên quan gì tới đề tài?**
→ Nền đều = tần số thấp; biên, nét mảnh, nhiễu = tần số cao.
- Làm trơn giảm nhiễu nhưng yếu biên.
- **pHash** dùng DCT, lấy hệ số tần số thấp so với trung vị để tạo bit → so bố cục ảnh gần trùng.

**71. PCA làm gì?**
→ Trừ trung bình, tính ma trận hiệp phương sai, lấy r vector riêng có trị riêng lớn nhất, chiếu z = U_rᵀ(x − μ).
- Không dùng nhãn → phương sai lớn không đồng nghĩa phân loại tốt.
- Phải fit trên train, không fit trên test.
- Bộ xác minh giữ 16 thành phần HOG.

**72. SVM, cây quyết định, Random Forest, LightGBM khác nhau?**
→ SVM: ranh giới biên lớn, kernel RBF cho ranh giới phi tuyến, cần chuẩn hóa đặc trưng.
- Cây: câu hỏi theo ngưỡng đặc trưng, sâu dễ theo nhiễu.
- RF: nhiều cây độc lập có ngẫu nhiên.
- LightGBM: tăng cường — cây mới sửa sai số còn lại của mô hình hiện tại; chia giá trị thành khoảng để nhanh.

**73. Điểm 0,8 có phải xác suất 80 %?**
→ Chưa chắc; cần hiệu chỉnh (ví dụ isotonic) trên dữ liệu thích hợp.
- Hiệu chỉnh khác với chọn ngưỡng.

**74. Vì sao đặc trưng cục bộ (SIFT) kém trên biển nhỏ, còn HOG ổn?**
→ SIFT cần điểm nổi bật ổn định; vùng nhỏ, phẳng không có đủ điểm.
- HOG mô tả toàn vùng bằng hướng nét theo ô, không cần điểm khóa.

#### E. Kiến trúc YOLO11s (theo báo cáo, Mục 2.4.1, Hình 2.7; chi tiết BC 2.4.1, BC 2.5.1)

**75. YOLO11s gồm những phần nào?**
→ Backbone trích đặc trưng (Conv + C3k2, SPPF, C2PSA); neck; head.
- Neck trộn đặc trưng nhiều mức theo FPN (trên xuống) và PANet (dưới lên).
- Head dự đoán khung và lớp ở ba mức P3, P4, P5.
- Mô hình của nhóm có 9,44 triệu tham số.

**76. C3k2, SPPF, C2PSA khác nhau thế nào?**
→ C3k2 là khối CSP: chia đôi kênh, chỉ một nửa qua các Bottleneck → giảm tính toán và gradient trùng lặp.
- SPPF gộp cực đại 5×5 ba lần nối tiếp để lấy ngữ cảnh nhiều phạm vi.
- C2PSA thêm tự chú ý đa đầu trên một nửa số kênh ở P5 (4 đầu, 256 kênh) để mô hình hóa quan hệ toàn cục với chi phí thấp.

**77. Mức đặc trưng nào quan trọng nhất với dữ liệu của nhóm?**
→ P3 (bước 8, 120×120 ở 960 px), vì 53,7 % biển có cạnh dưới 32 px và P3 giữ độ phân giải cao nhất.
- Neck đưa ngữ nghĩa từ P5 xuống P3.
- Suy luận 1280 px (T3) làm P3 thành 160×160.
- Đây là lập luận từ thiết kế mạng và EDA (báo cáo viết "nhiều khả năng đóng vai trò lớn nhất").
- Nhóm chưa đo riêng vai trò từng mức.

**78. YOLO11 có dùng hộp neo không?**
→ Không.
- Nhánh hộp dự đoán khoảng cách từ mỗi điểm lưới tới bốn cạnh; mỗi khoảng cách là phân bố 16 mức, giải mã bằng kỳ vọng.
- Ở 960 px có 18.900 vị trí dự đoán, sau đó lọc bằng NMS.

**79. Hàm mất mát gồm những gì?**
→ CIoU cho khung, BCE cho điểm lớp, DFL cho phân bố khoảng cách.
- CIoU xét chồng lấn, khoảng cách tâm, tỉ lệ khung; trọng số 7,5.
- BCE trọng số 0,5; DFL trọng số 1,5.
- Đây là mặc định thư viện, nhóm không chỉnh.

**80. Khi huấn luyện, vị trí nào là mẫu dương?**
→ Gán nhãn căn chỉnh nhiệm vụ (TAL).
- Với mỗi biển thật, xếp hạng vị trí theo t = s^0,5 · u^6 (s điểm lớp, u IoU), lấy 10 vị trí cao nhất.
- Vị trí vừa phân loại đúng vừa định vị tốt được ưu tiên.

### 15.3. Câu hỏi về đóng góp cá nhân (mỗi người chuẩn bị 1 phút)

| Thành viên | Phải nói được |
|---|---|
| Hoàn | Kiến trúc, API, kho mã, CI, review; ghép pipeline; bộ xác minh (T0/T1, vì sao tắt); hệ thống CV đối chứng (E8); giao thức đánh giá, ablation; báo cáo |
| Thịnh | Đánh giá chất lượng + tăng cường thích nghi (T4); cắt vùng số cho OCR; vẽ kết quả; các trang React |
| Minh | Notebook fine-tune, cấu hình huấn luyện, trọng số dùng cho T3; theo vết Kalman + Hungarian; tích hợp VietOCR, biển phụ; FastAPI/WebSocket, job video; Docker, tối ưu |
| Quý | Hậu xử lý OCR (`parse_value`, `correct_text`, `parse_meaning`, `vote`); nội dung 27 lớp/QCVN; báo cáo, slide |
| Dưỡng | Audit, pHash, chia cụm, đóng gói, EDA; ảnh suy giảm (T4), benchmark tốc độ, kiểm thử, hồi quy; trang Thư viện / Dữ liệu |

Sau đó mỗi người nói thêm **một câu nối phần mình với phần của người khác** (ví dụ Dưỡng: "chia theo cụm là lý do nhóm có thể tin con số E1 của Hoàn").

#### Câu trả lời mẫu ≈ 1 phút

Câu trả lời mẫu 1 phút, phần việc chi tiết và ý đồ của từng người: xem **Phần 2 — Hồ sơ từng thành viên**.

## 16. Lịch luyện tập và phiếu tự kiểm tra

### 16.1. Lịch đề xuất (lập 20/11; đợt bảo vệ 27/11–04/12)

> Các mốc 20/11–03/12 đã qua; giữ lại để tra. Còn hiệu lực: dòng **Ngày bảo vệ**.
> Mục "chốt 17 điểm" nay là 19 điểm (§12 #18, #19). Đã xử lý: #4, #9, #19; #18 còn chỗ nhỏ về CI.

| Ngày | Việc | Ai |
|---|---|---|
| 20–21/11 | Mỗi người đọc file này; ghi câu chưa hiểu vào nhóm chat | Cả nhóm |
| 22/11 | **Buổi 1:** mỗi người tự vẽ pipeline, nói 2 phút; chốt 17 điểm ở §12 | Cả nhóm, Hoàn chủ trì |
| 23–24/11 | Quý làm slide theo §14.2; mỗi người viết ghi chú nói cho slide mình | Quý + từng người |
| 25/11 | **Buổi 2:** tính tay ví dụ P/R/F1, IoU, HOG 324; đọc 4 bảng (T3, T4, E8, T1) có điều kiện | Cả nhóm |
| 26/11 | Minh + Dưỡng kiểm máy demo (§14.5); Thịnh + Minh quay video demo dự phòng (**không làm**, đã bỏ) | Minh, Dưỡng, Thịnh |
| 28/11 | **Diễn tập 1:** bấm giờ toàn bài, chưa demo | Cả nhóm |
| 01/12 | **Diễn tập 2:** demo trực tiếp + hỏi đáp ngẫu nhiên 15 câu §15 (người hỏi chỉ định người trả lời) | Cả nhóm |
| 02–03/12 | Sửa slide theo diễn tập; luyện câu mỗi người còn yếu | Cả nhóm |
| Ngày bảo vệ | Kiểm máy sớm 30 phút; không thay đổi mã | Minh, Dưỡng |

### 16.2. Phiếu tự kiểm tra (mỗi người tự đánh dấu, không ai được bỏ mục nào)

- [ ] Nói được đề tài trong 30 giây và trong 2 phút (§2.2–2.3).
- [ ] Giải thích được 32 lớp gốc, 27 lớp mô hình, 28 lớp nội bộ SVM.
- [ ] Nói đúng phạm vi đọc số: km/h và m, không có T.
- [ ] Nói đúng đóng góp dữ liệu của nhóm; giải thích được vì sao chia theo cụm pHash.
- [ ] Tự vẽ được pipeline chính và pipeline đối chứng; biết khâu nào CV, ML, DL.
- [ ] Phân biệt luồng ảnh tĩnh và luồng video (tác vụ nền theo vết).
- [ ] Giải thích được quy tắc tăng cường thích nghi và vì sao "chỉ khi cần".
- [ ] Giải thích được train 960 / suy luận 1280; tắt lật ngang.
- [ ] Tính được HOG 324 + HSV 64 = 388.
- [ ] Tự tính được IoU, TP/FP/FN, P/R/F1 từ ví dụ.
- [ ] Không gọi mAP là accuracy; không coi confidence là độ chính xác.
- [ ] Thuộc 10 con số §2.4 **kèm điều kiện đo**.
- [ ] Nói được điều kiện của E8 trước khi nói 91,0 / 92,4.
- [ ] Nói được vì sao bộ xác minh tắt (T1, cùng recall, CI chứa 0).
- [ ] Không khẳng định đã đo OCR, theo vết, webcam GPU.
- [ ] Nêu được ít nhất 4 hạn chế và 3 hướng phát triển.
- [ ] Biết cách nói an toàn cho các điểm ở §12.
- [ ] Chạy được demo bước 1–5 hoặc thuyết minh được khi người khác thao tác.
- [ ] Mở được `Recognizer.process()` và kể lại luồng ảnh tĩnh / video theo §9.6 (c)–(e); giải thích được back-pressure WebSocket.
- [ ] Nói được câu trả lời mẫu 1 phút của mình (Hồ sơ từng thành viên (Phần 2)) và tóm được phần của ít nhất 2 người khác.
- [ ] Trả lời được ít nhất 65/80 câu ở §15 (gồm nhóm D lý thuyết và nhóm E kiến trúc YOLO11s) không nhìn tài liệu.
- [ ] Khi giảng viên chỉ một số hình/bảng bất kỳ (ví dụ "Hình 3.8"), nói được hình đó trình bày gì và kết luận gì ("Hình và bảng" cuối mỗi chương Phần 1).

---

## 17. Bảng tra nguồn nhanh

| Cần tra | Mở |
|---|---|
| Báo cáo (nguồn chính thức của mọi số) — mã nguồn LaTeX | `BaoCao/Nhom07/chapters/{modau,chuong2,chuong3,ketluan,phuluc}.tex` |
| Báo cáo — bản PDF | `BaoCao/Nhom07/BaoCao_Nhom07.pdf` (98 trang), hoặc `build/main.pdf` khi tự biên dịch |
| Guide bài kiểm tra 2 (công thức, 10 tiêu chí) | `BaoCao/Nhom07/guide.md` |
| Phân công, bìa | `BaoCao/Nhom07/frontmatter/phancong.tex`, `metadata.tex` |
| Cấu hình chạy, 27 lớp | `configs/pipeline.yaml`, `configs/classes.yaml`, `configs/ocr.yaml`, `configs/data.yaml` |
| Luồng ảnh/video thực tế | `src/utci_vision/pipeline.py` |
| S1 | `docs/danh_gia/S1_baseline_yolo11s_960.md` + thư mục CSV cùng tên |
| T0/T1 | `docs/danh_gia/S3_T0_T1_kha_thi_bo_xac_minh.md` |
| E8/T4 | `docs/danh_gia/S3_E8_T4_phuong_phap_truyen_thong.md` |
| E1/E2/E4/T3 | `docs/danh_gia/S3_danh_gia_he_thong.md`, `docs/danh_gia/S3_he_thong/*.csv` |
| Dữ liệu | `docs/data/DATA_CARD.md`, `docs/data/review/` |
| Quyết định kiến trúc | `docs/adr/ADR-001…007`, `ADR-009` (không có ADR-008) |
| Ai phụ trách tệp nào | `README.md` §4 (nhiệm vụ theo sprint), §5 (ma trận phụ trách mã nguồn) |
| Yêu cầu, kế hoạch | `docs/02_SRS.md`, `docs/03_SPRINT_PLAN.md`, `docs/00_PHUONG_AN.md`, `docs/04_BAO_CAO_DE_XUAT.md` |
| Lịch sử, kịch bản demo gốc | `docs/handover/2026-11-12_ban_giao.md` (§7 demo), `2026-11-13_bao_cao.md` |
| Tài liệu tham khảo đã xác thực | `docs/research/README.md`, `docs/research/tai_lieu_bao_cao.md` |
| Sổ đăng ký thí nghiệm | `experiments/registry.csv` |
| Hình kiến trúc YOLO11s | `BaoCao/Nhom07/figures/drawio/Fig_yolo11s_kien_truc.drawio`, sinh bởi `figures/source/make_drawio.py` |
| Hình ảnh mẫu dữ liệu | `BaoCao/Nhom07/figures/source/make_dataset_samples.py` |
| Chạy trên Windows | `docs/HUONG_DAN_CHAY_WINDOWS.md` |

- Khi báo cáo hoặc cấu hình thay đổi, kiểm lại con số ở đây trước khi dùng để nói.
- Không thay một số trong kịch bản bằng số đẹp hơn từ thí nghiệm khác mà bỏ mất điều kiện đo.

---

## 21. Bảng viết tắt

| Viết tắt | Đầy đủ — nghĩa |
|---|---|
| API | Application Programming Interface — giao diện lập trình ứng dụng |
| AP / mAP | Average Precision / Mean AP — độ chính xác trung bình của một lớp / trung bình các lớp |
| AUC | Area Under the ROC Curve — diện tích dưới đường ROC (0,5 = ngẫu nhiên, 1 = hoàn hảo) |
| BCE | Binary Cross-Entropy — entropy chéo nhị phân (mất mát lớp của YOLO11) |
| BoVW | Bag of Visual Words — túi từ thị giác |
| CER | Character Error Rate — tỉ lệ lỗi ký tự |
| CI | Confidence Interval — khoảng tin cậy |
| CIoU | Complete IoU — mất mát khung xét chồng lấn, khoảng cách tâm, tỉ lệ khung |
| CSP | Cross Stage Partial — chia kênh một phần (ý tưởng của C3k2) |
| CLAHE | Contrast Limited Adaptive Histogram Equalization — cân bằng histogram thích nghi có giới hạn tương phản |
| CNN | Convolutional Neural Network — mạng nơ-ron tích chập |
| CPU / GPU | Bộ xử lý trung tâm / đồ họa |
| CV | Computer Vision — trong báo cáo: xử lý ảnh và đặc trưng thủ công |
| DFL | Distribution Focal Loss — mất mát cho phân bố khoảng cách tới cạnh khung |
| DL / ML | Deep Learning / Machine Learning — học sâu / học máy |
| EDA | Exploratory Data Analysis — phân tích khám phá dữ liệu |
| TP / FP / FN | Phát hiện đúng / phát hiện sai / bỏ sót |
| FPN | Feature Pyramid Network — kim tự tháp đặc trưng (nhánh trên xuống của neck) |
| FPS | Frames Per Second — số khung hình mỗi giây |
| HOG | Histogram of Oriented Gradients — histogram hướng gradient |
| HSV | Hue, Saturation, Value — sắc màu, bão hòa, độ sáng |
| IoU | Intersection over Union — tỉ lệ giao trên hợp |
| NMS | Non-Maximum Suppression — loại khung không cực đại |
| OCR | Optical Character Recognition — nhận dạng ký tự quang học |
| PAN | Path Aggregation Network — nhánh dưới lên của neck |
| pHash | Perceptual Hash — băm cảm nhận |
| PSA | Partial Self-Attention — tự chú ý một phần (khối C2PSA) |
| QCVN | Quy chuẩn kỹ thuật quốc gia (41:2019/BGTVT về báo hiệu đường bộ) |
| RBF | Radial Basis Function — nhân Gauss của SVM |
| SAHI | Slicing Aided Hyper Inference — suy luận hỗ trợ bằng cắt ô |
| SIFT | Scale-Invariant Feature Transform — biến đổi đặc trưng bất biến tỉ lệ |
| SPP / SPPF | Spatial Pyramid Pooling (Fast) — gộp kim tự tháp không gian |
| SVM | Support Vector Machine — máy vector hỗ trợ |
| TAL | Task-Aligned Learning — gán mẫu dương căn chỉnh nhiệm vụ |
| YOLO | You Only Look Once — mô hình phát hiện một giai đoạn |

**Thêm (không có trong danh mục báo cáo nhưng hay dùng):**

- PCA — phân tích thành phần chính
- SORT — Simple Online and Realtime Tracking
- RPN — mạng đề xuất vùng
- ADR — Architecture Decision Record
- SRS — đặc tả yêu cầu phần mềm

---

# PHỤ LỤC

## Phụ lục: Meta-prompt đã dùng

```text
Vai trò: bạn là trưởng nhóm kỹ thuật kiêm người phản biện của đồ án môn Thị giác máy tính (ICTU),
viết cho các thành viên mới học CV.

Nhiệm vụ: đọc đầy đủ thư mục D:\UTCI-Vision — README, docs/ (phương án, techstack, SRS, sprint plan,
báo cáo đề xuất, ADR, đánh giá S1/S3, data card, bàn giao, research), báo cáo LaTeX BaoCao/Nhom07
(mở đầu, chương 1–3, kết luận, phụ lục, phân công, guide.md), configs/, src/utci_vision/ và web/.
Viết MỘT file markdown tổng hợp ở gốc dự án: TONG_HOP_DU_AN.md, thêm vào .gitignore.
Không tạo handover, không sửa báo cáo, không sửa guide.md, không chạy lại huấn luyện/đánh giá.

Mục đích: dùng cho cả bài kiểm tra thường xuyên và bảo vệ cuối kỳ. Tiêu chí: mọi thành viên
biết và hiểu như nhau.

Nội dung bắt buộc:
- Dự án trong một trang; câu giới thiệu 30 giây và 2 phút.
- Nhóm, vai trò TV1–TV5 theo tên, lịch sử sprint, quyết định đã chốt.
- Bài toán, mục tiêu M1–M4, phạm vi; các con số phải thuộc.
- Dữ liệu: nguồn, nhãn, audit, pHash, gộp lớp 32→27, chia cụm, EDA.
- Từng khâu theo khung: vấn đề → đầu vào → làm gì → đầu ra → bằng chứng → giới hạn.
- Huấn luyện, giao thức đánh giá, độ đo có ví dụ tính tay.
- Mọi thí nghiệm (S1, T0/T1, T3, T4/E4, E8, E1/E2, OCR, tốc độ) kèm điều kiện đo và câu được phép nói.
- Phần mềm (mã, API, web, Docker, cổng, lệnh), báo cáo LaTeX (cấu trúc, biên dịch).
- Hạn chế, hướng phát triển; danh sách điểm chưa khớp giữa các tài liệu.
- Trình bày: kiểm tra thường xuyên (tóm 10 tiêu chí) và bảo vệ cuối kỳ (15–20 slide,
  phân vai theo tên nhưng ai cũng học đủ, lời nói mẫu, demo từng bước, phương án dự phòng).
- Bộ câu hỏi phản biện có đáp án; lịch luyện tập đến 04/12; phiếu tự kiểm tra.

Quy tắc: không bịa số; mọi số kèm tập, ngưỡng, kích thước, phần cứng. Phân biệt detection với
classification crop, mAP với accuracy, confidence với độ chính xác, thời gian detector với đầu cuối,
32 lớp gốc / 27 lớp mô hình / 28 lớp nội bộ SVM. LightGBM, SVM là ML, không phải DL.
Không khẳng định OCR/tracking đã được đo định lượng. Chỗ nào tài liệu mâu thuẫn: ghi nguồn,
ghi mức chắc chắn, đề xuất cách nói an toàn. Văn phong tiếng Việt dễ hiểu, từng bước.
```

Phần còn lại là kết quả thực hiện meta-prompt này.

- File sau đó được đổi tên từ `TONG_HOP_DU_AN.md` thành `utcitour.md`.
- §9.6, §12 #17 và câu trả lời mẫu ở §15.3 được bổ sung ngày 20/11/2026 sau khi đối chiếu trực tiếp với mã nguồn.

---

## Phụ lục: Nhật ký cập nhật

Thân bài ghi trạng thái hiện tại. Mục này giữ các thay đổi đã qua để tra khi cần (ví dụ khi ai đó cầm bản in cũ).

### Các đợt cập nhật ngày 04/12/2026

**Lần 1** (đối chiếu README 26/11 và nhánh `docs/S6-kien-truc-yolo`):
- Repo chuyển sang GitLab (`gitlab.com/hoanbucon/utci-vision`, dùng Merge Request).
- Đồng bộ với `README.md` mới (26/11: phân công theo tệp, ma trận phụ trách mã nguồn).
- Báo cáo nhánh `docs/S6-kien-truc-yolo`: thêm mục kiến trúc YOLO11s; tài liệu tham khảo 75 → 38, sau đó thành 39.
- Thêm §12 #18 (lệch phân vai giữa README và `phancong.tex`), #19 (nguồn ảnh Zalo ghi không thống nhất).

**Lần 2** (`develop` = `cca616d`):
- Bốn nhánh S6 merge vào `develop`: `S6-kien-truc-yolo`, `S6-link-truy-cap`, `S6-nguon-du-lieu`, `S6-phan-cong`; từ đây "bản S6" chính là bản `develop`.
- `phancong.tex` viết lại theo README, bỏ video demo (§3.1, §15.3; §12 #18 gần như xong).
- Nguồn dữ liệu ghi rõ Kaggle + Zalo theo kho mã của tác giả (§5.1; §12 #19 đã xử lý).
- Bỏ trích QCVN 41:2019, thêm hai nguồn dữ liệu → 39 tài liệu tham khảo (§19).
- Mã nguồn khi đó không đổi; §12 #17 vẫn chưa sửa.

**Lần 3** (`develop` = `c48783c`):
- Mục Hạn chế (3.11.3) bỏ hai mục: video/webcam và phiên bản quy chuẩn QCVN 2024. Hai hạn chế này vẫn đúng sự thật: không nêu chủ động, chỉ trả lời khi bị hỏi (§11.1, câu 49).
- Báo cáo đổi "hạt giống" thành "seed", gọi đề tài đúng tên trên bìa (bỏ chữ "Việt Nam").
- PDF biên dịch sẵn được commit ở `BaoCao/Nhom07/BaoCao_Nhom07.pdf` (98 trang). Bản PDF 99 trang tạo lúc 01:58 ngày 04/12 là bản trước thay đổi này.

**Lần 4** (`develop` = `42727ff`, mã nguồn demo đổi):
- Video và webcam chọn được học sâu (DL) hoặc CV truyền thống (`ClassicRecognizer`, `make_recognizer`, tham số `method=dl|cv`).
- Trang Video có chế độ thời gian thực; mọi trang demo dùng chung một bảng cài đặt.
- Ảnh/video demo đặt sẵn trong thư mục `inputs/`; API thêm `GET /settings`, `GET /inputs`.
- Xem §9.2, §9.3, §9.6 (h)–(j2), §14.4. Báo cáo PDF không mô tả các tính năng này.

**Lần 5** (cùng ngày):
- Trình bày lại toàn bộ tài liệu cho dễ đọc (tách đoạn dài, câu hỏi dạng câu chốt + ý phụ); ghi chú lịch sử gom vào phụ lục này.
- Hàng viết tắt "PAN" trước đây nằm nhầm cuối bảng cấu hình §6.2, nay chuyển về §21.

**Lần 6** (cùng ngày, `develop` = `42727ff`): tổ chức lại theo báo cáo.
- Phần 1 đi theo thứ tự PDF 98 trang, mục ghi "BC x.y (tr. n)". Các mục cũ chuyển vào đây: §4 → BC Mở đầu/BC 2.1, §5 → BC 2.2, §6 → BC 2.3–2.7, §7 → BC 2.4, §8 → BC Chương 3, §11 → BC 3.11.3 và BC Kết luận, §18–§19 → BC Chương 1, §20 → mục "Hình và bảng" cuối mỗi chương.
- Phần 2 mới: hồ sơ từng thành viên (phần việc, ý đồ và cách tư duy, bằng chứng, giới hạn, chỗ nối, câu hỏi, câu trả lời 1 phút); dòng "(suy luận — X tự xác nhận)" chờ từng người kiểm. §15.3 cũ chuyển vào đây.
- Phần 3 giữ số cũ §3, §9, §10, §12–§17, §21. Thêm §12 #20 (ý nghĩa 27 lớp còn trống trong `configs/classes.yaml`).
- Meta-prompt (§0 cũ) chuyển xuống phụ lục.

### Ghi chú thay đổi theo từng mục

#### §0–§5

- §3.1: tiêu đề cột nhiệm vụ trước đây ghi "theo báo cáo, `frontmatter/phancong.tex`, viết lại 04/12 theo README".
- §3.1: bảng phân công cũ (20/11, theo kế hoạch sprint) đã bị thay bằng bản viết lại 04/12; ghi chú gốc dặn "đừng nói theo bảng cũ".
- §3.1: câu gốc "Theo README §4–5 (26/11, mỗi tệp một người chính) — nay khớp bảng trên, chỉ còn ba chỗ khác nhỏ": nay khớp bảng phân công.
- §4.4: báo cáo bản in 20/11 ghi việc QCVN 41:2019 được thay bằng QCVN 41:2024/BGTVT (hiệu lực 01/01/2025) trong mục Hạn chế; bản 04/12 đã bỏ.
- §4.4: bản gốc ghi "README mới đã ghi đúng \"km/h, m\" — xem §12 #4" (hàm ý README cũ chưa đúng); thân bài chỉ ghi README ghi "km/h, m".
- §5.1: đoạn Nguồn gốc dữ liệu (Mục 2.2.1, Phụ lục, DATA_CARD.md) được sửa ngày 04/12.

#### §6–§7

- §6.4 (Kiến trúc): chú thích gốc là "(báo cáo nhánh S6: Mục 2.4.1, Hình 2.7, Bảng 2.2)"; thân bài nay ghi "báo cáo: Mục 2.4.1, Hình 2.7, Bảng 2.2" (báo cáo hiện hành đã gồm S6).
- §6.4 (bảng cấu hình, ô Tăng cường dữ liệu): bản gốc ghi "Bảng 2.2 bản in 20/11 = Bảng 2.3 bản S6 hiện tại"; tức Bảng 2.3 trước 04/12 là Bảng 2.2.

#### §8–§9

- §9.1 (hàng `tests/`): báo cáo 04/12 đổi chữ "hợp đồng API" thành "kiểm thử API".
- §9.2 (`GET /settings`): endpoint này là mới ở S6.
- §9.2 (`GET /inputs`, `GET /inputs/{name}/file`): các endpoint này và tham số `?input=<tên>` là mới ở S6.
- §9.6 (đoạn mở đầu): trước đây đối chiếu theo commit `2aae7e6` (phần lõi không đổi); ngày 04/12 phần API/demo đổi ở commit `91888f6`, `aad1bea`; các mục (h)–(j) đã cập nhật theo bản `42727ff`.
- §9.6 (i): `api.yaml: stream.max_width` đổi 960 → 1280 ngày 04/12.
- §9.6 (j2): mục này là mới, thêm ngày 04/12.

#### §10–§14

- §10.1 (Phần đầu, viết tắt): danh sách viết tắt trước S6 có 28 mục; bản S6 tăng lên 37 mục, thêm BCE, CIoU, CSP, DFL, FPN, PAN, PSA, SPP/SPPF, TAL.
- §10.1 (Chương 2): Mục 2.4 "Các phương pháp và mô hình sử dụng" là phần mới của bản S6; các mục sau dịch +1 (trước S6: DL 2.4, CV 2.5, huấn luyện–đánh giá 2.6).
- §10.1 (Tài liệu tham khảo): bản in 20/11 có 75 mục được trích (`references.bib` khi đó có 76 khóa); bản S6 (nay là `develop`) còn 39 mục.
- §11.1 (hàng "Không có video đường phố thật"): báo cáo 04/12 bỏ mục này khỏi Hạn chế, vẫn giữ ở Hướng phát triển.
- §11.1 (hàng QCVN 41:2019): báo cáo 04/12 bỏ mục này khỏi Hạn chế.
- §12 #2: ghi chú "Bản S6" là Bảng 2.2 mới ghi CV + ML, ba chỗ cũ vẫn ghi CV + DL.
- §12 #4: bản gốc gạch ngang "README ghi đọc số km/h, m, T"; README mới (26/11) ghi "km/h, m".
- §12 #9: bản gốc gạch ngang "Phân công ghi 'gán nhãn OCR'"; `phancong.tex` mới (04/12) không còn nhiệm vụ này.
- §12 #13: từ 04/12 báo cáo vẫn nêu tên quy chuẩn nhưng không còn trích nó trong tài liệu tham khảo và không còn ghi việc quy chuẩn đã được thay trong Hạn chế.
- §12 #17: trong bản in 20/11 bảng cấu hình là Bảng 2.2; ở bản S6 là Bảng 2.3 (`tab:ch2_detector_config`), vẫn chưa sửa.
- §12 #18: bản gốc gạch ngang "Phân vai README khác `phancong.tex`"; xử lý phần lớn ngày 04/12 (`phancong.tex` viết lại theo README §4–5).
- §12 #19: bản gốc gạch ngang "Nguồn ảnh 1622×626 ghi ba cách"; xử lý 04/12, commit `b74a420`.
- §14 (đầu mục): "bảng phân công 04/12 đã bỏ việc quay video demo".
- §14.2 slide 17: "Theo Mục 3.11.3 bản 04/12".
- §14.2 (ghi chú slide 10): "theo phân công 04/12 là phần của Hoàn".

#### §15–§16

- §15.2 nhóm E: tiêu đề nhóm trước đây ghi "theo báo cáo nhánh S6, Mục 2.4.1, Hình 2.7; chi tiết §6.4"; nay chỉ ghi "theo báo cáo, Mục 2.4.1, Hình 2.7; chi tiết §6.4".
- §16.1: ghi chú gốc: "Đến 04/12 các mốc 20/11–03/12 dưới đây đã qua; giữ lại để tra. Còn hiệu lực: dòng **Ngày bảo vệ**. Mục 'chốt 17 điểm' nay là 19 điểm (thêm §12 #18, #19); đến 04/12 #4, #9, #19 đã xử lý, #18 còn chỗ nhỏ về CI."
- §16.1, hàng 26/11: gốc ghi "(**không làm**, đã bỏ khỏi phân công 04/12)" cho việc Thịnh + Minh quay video demo dự phòng; việc này bị bỏ khỏi phân công ngày 04/12.
- §16.1: lịch lập ngày 20/11; bảng giữ nguyên số "17 điểm" của thời điểm lập lịch (22/11).

#### §17–§21

- §17 (hàng "Báo cáo"): PDF `BaoCao/Nhom07/BaoCao_Nhom07.pdf` ghi "(commit 04/12)"; hàng gốc gộp mã nguồn LaTeX và PDF trong một ô.
- §17 (hàng hình kiến trúc YOLO11s): gốc ghi "(bản S6)".
- §17 (hàng hình ảnh mẫu dữ liệu): gốc ghi "(bản S6)".
- §18 (ghi chú đầu): gốc ghi "Báo cáo bản S6 đã bỏ mọi trích dẫn bài giảng" và "Bản S6 bổ sung cho LightGBM: tách theo histogram, GOSS, EFB."
- §19 (bảng Zalo/Vietnam Traffic Signs): hàng "Vietnam Traffic Signs (Kaggle); kho mã của tác giả bộ Roboflow" gốc ghi "(thêm 04/12)".
- §19 (hàng Pham và cs.; Cu và cs., 2024): gốc ghi "báo cáo nêu tên quy chuẩn, không còn trích nó" (QCVN 41:2019 trước đây được trích, sau đó bỏ).
- §19 (hàng YOLO11): gốc ghi "kiến trúc chi tiết ở Mục 2.4.1 bản S6 (§6.4)".
- §19 (hàng bài gốc kiến trúc): gốc ghi "Bài gốc cho kiến trúc (thêm ở bản S6): CSPNet, SPP, YOLOv10 (PSA), FPN, PANet, GFL, TOOD (TAL), CIoU".
- §19: bản S6 (`docs/S6-kien-truc-yolo`) bỏ Sapkota và Šegvić khỏi văn bản và Bảng 1.5; lời khuyên hiện tại giữ trong thân bài: nếu bị hỏi về ý tưởng bộ xác minh, giải thích bằng T0/T1 (§8.5), không dẫn Šegvić.
- §19: báo cáo bản S6 (đã merge, nay là `develop`) có 39 tài liệu tham khảo. Lịch sử số lượng: 75 → 38 → 39.
  - 75 → 38: bỏ tài liệu hướng dẫn web như OpenCV, sklearn, Stanford và bài giảng; giữ nguồn dữ liệu và phần mềm; thêm 8 bài gốc cho kiến trúc YOLO11s.
  - 38 → 39: bỏ QCVN 41:2019 và thêm bộ Kaggle + kho mã tác giả dữ liệu.
  - 20 mục bị chặn truy cập nay trỏ tới bản mở; PDF đã biên dịch lại (98 trang).
- §19: bản in 20/11 có 75 mục, đã đối chiếu DOI/nơi đăng; 4 mục trích arXiv đã đổi sang bản xuất bản; riêng bài ETASR (Pham và cs., 2024) chưa xác minh được DOI nên chỉ ghi URL.
- §20 (đoạn mở đầu): gốc ghi "Số thứ tự lấy từ bản biên dịch `build/main.pdf`."
- §20 (Cập nhật 04/12): Chương 2 ghi theo bản S6, nay đã merge vào `develop` (thêm Hình 2.2, Hình 2.7, Bảng 2.2; số trong ngoặc là số của bản in 20/11). Các commit sau đó không đổi số hình/bảng. Chương 1 và Chương 3 không đổi số. In bản nào thì nói theo số của bản đó.
- §20.1: Hình 2.2 là hình mới của bản S6 (không có trong bản in 20/11).
- §20.1: Hình 2.3 trước 04/12 là Hình 2.2.
- §20.1: Hình 2.4 trước 04/12 là Hình 2.3.
- §20.1: Hình 2.5 trước 04/12 là Hình 2.4.
- §20.1: Hình 2.6 (Kiến trúc hệ thống) trước 04/12 là Hình 2.5.
- §20.1: Hình 2.7 (Kiến trúc YOLO11s) là hình mới của bản S6.
- §20.1: Hình 2.8 (Kiến trúc OCR cơ bản) trước 04/12 là Hình 2.6.
- §20.1: Hình 2.9 (Pipeline CV đối chứng) trước 04/12 là Hình 2.7.
- §20.1: Hình 2.10 (Các bước CV truyền thống trên ảnh test) trước 04/12 là Hình 2.8.
- §20.2: Bảng 2.2 (Các phương pháp và mô hình theo từng khâu) là bảng mới của bản S6.
- §20.2: Bảng 2.3 (Cấu hình huấn luyện và suy luận YOLO11s) trước 04/12 là Bảng 2.2.
- §20.2: Bảng 2.4 (Danh sách thí nghiệm) trước 04/12 là Bảng 2.3.
