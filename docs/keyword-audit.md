# Kiểm Tra Từ Khóa & Nội Dung Hiện Có (Keyword Audit)

**Website:** Mâm Lốp Ô Tô Anh Bảy (`https://www.valopxeluudonganhbay.com`)  
**Ngày kiểm tra:** 18/12/2026  
**Phạm vi rà soát:** Toàn bộ 13 trang xuất tĩnh trong `out/` (gồm `/`, `/va-lop-luu-dong/`, `/va-xe-luu-dong-dak-lak/`, 6 trang `/khu-vuc/[slug]/`, `/mam-o-to/`, `/lop-o-to/`, `/ruot-o-to/`, `/lien-he/`), `src/data/siteConfig.ts`, `src/data/dakLakAreas.ts`, `src/lib/seo.ts`, các component tiêu đề, ảnh, FAQ và liên kết nội bộ.

---

## 1. Từ khóa hiện có & vị trí xuất hiện

| Trang hiện tại | Title (độ dài) | H1 | Nhóm từ khóa đang có | Độ dài nội dung chính |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Vá Lốp Xe Lưu Động Gần Nhất Đắk Lắk & Buôn Ma Thuột 24/24 \| Anh Bảy` (71 ký tự) | `Thủng lốp trên đường? Gọi Anh Bảy 24/24` | *vá lốp xe lưu động gần nhất*, *vá xe lưu động Đắk Lắk*, *Buôn Ma Thuột*, *Cuôr Đăng*, *QL14*, *mâm lốp ruột* | ~2.341 từ |
| `/va-lop-luu-dong/` | `Vá lốp xe lưu động gần nhất Đắk Lắk & Buôn Ma Thuột 24/24 – QL14 \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (99 ký tự) | `Vá lốp, vá xe ô tô lưu động 24/24h Đắk Lắk & Buôn Ma Thuột` | *vá lốp lưu động Đắk Lắk*, *vá xe lưu động*, *cứu hộ lốp QL14* | ~1.361 từ (lặp lại `ServiceAreaSection` + `VideoSection` từ trang chủ) |
| `/va-xe-luu-dong-dak-lak/` | `Vá lốp xe lưu động gần nhất Đắk Lắk 24/24 – Đủ 15 huyện thị & BMT \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (100 ký tự) | `Vá xe lưu động 24/24h Đắk Lắk – Buôn Ma Thuột & các huyện xã lân cận` | *vá xe lưu động Đắk Lắk*, *Buôn Ma Thuột*, *15 huyện thị* | ~1.612 từ (nhúng lại `ServiceAreaSection` + `VideoSection`) |
| 6 trang `/khu-vuc/[slug]/` | `92 – 101` ký tự (tất cả đều bị ghép thêm `\| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk`) | *Vá lốp xe lưu động gần nhất / 24/24h tại [Tên cụm huyện]...* | Tên 15 huyện/thị, tên đường và hơn 100 tên xã/phường | ~606 – 897 từ |
| `/mam-o-to/` | `Mâm ô tô mới và cũ Đắk Lắk – mua bán, trao đổi \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (77 ký tự) | `Mâm ô tô mới và cũ tại Cuôr Đăng, Đắk Lắk` | *mâm ô tô mới và cũ*, *trao đổi mâm cũ* | ~453 từ |
| `/lop-o-to/` | `Lốp ô tô mới và cũ Đắk Lắk – từ xe con đến xe tải, container \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (91 ký tự) | `Lốp ô tô mới & cũ – đủ cỡ từ xe con đến xe tải, container` | *lốp ô tô mới và cũ*, *lốp xe con* | ~491 từ |
| `/ruot-o-to/` | `Ruột (săm) ô tô mới và cũ – Mâm Lốp Anh Bảy Đắk Lắk \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (82 ký tự) | `Ruột ô tô mới và cũ – thay ruột nhanh gọn` | *ruột ô tô mới và cũ* | ~434 từ |
| `/lien-he/` | `Liên hệ Anh Bảy – vá xe lưu động, mâm lốp ô tô Đắk Lắk \| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (85 ký tự) | `Liên hệ Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` | *địa chỉ*, *số điện thoại*, *Zalo*, *bản đồ* | ~170 từ |

---

## 2. Những vấn đề phát hiện khi rà soát

### A. Lỗi nguyên tắc & dữ liệu cần chỉnh ngay
1. **Có chuỗi bị cấm `"KM 12"`:** Trong `src/data/dakLakAreas.ts` (dòng 51) có chuỗi `"Quốc lộ 14 (Đường Hồ Chí Minh KM 12 – KM 26)"`. Cần xóa bỏ hoàn toàn.
2. **Ngụ ý thời gian đến & bán kính ước lượng:**
   - `src/data/dakLakAreas.ts` (dòng 241) viết `"chỉ ít phút là tới chân Đèo Hà Lan"` (ngụ ý cam kết thời gian đến).
   - `src/lib/seo.ts` (dòng 83) đặt `geoRadius: 110000` (110 km) thay vì dùng `AdministrativeArea` `"Đắk Lắk"`.
   - Thiếu câu chuẩn theo yêu cầu: *"Gọi để được báo thời gian đến và giá trước khi thợ xuất phát."*
3. **Chưa thống nhất tên thương hiệu & địa chỉ (NAP):**
   - Header ghi `Mâm Lốp Anh Bảy` + `24/24H · QL14 · ĐẮK LẮK`.
   - `siteConfig.name` ghi `Mâm Lốp Ô Tô Anh Bảy Đắk Lắk`, còn địa chỉ ghi `KM 19, QL14, xã Cuôr Đăng, Đắk Lắk` (chưa thống nhất nguyên văn `Mâm Lốp Ô Tô Anh Bảy` và `KM 19, Quốc lộ 14, xã Cuôr Đăng, Đắk Lắk, Việt Nam` ở header, footer, liên hệ, schema, metadata).
4. **Dịch vụ chưa xác nhận (`[CẦN BỔ SUNG]`):**
   - Website hiện chưa nêu rõ dịch vụ **cân bằng động**, tình trạng **vá không ruột** / **bơm lốp**, và chưa có link **Facebook**. Cần giữ đúng quy ước `[CẦN BỔ SUNG: ...]` cho phần thiếu xác nhận, chỉ dùng phần đã xác nhận trong mục 1 (bơm lốp / vá không ruột nếu có trong câu chữ thực tế hoặc tách rõ phần chưa xác nhận).

### B. Lỗi SEO On-page & Cannibalization (tự cạnh tranh từ khóa)
1. **Title toàn bộ các trang vượt quá 60 ký tự:**
   - Trang chủ dài 71 ký tự; tất cả trang con dài **77 – 101 ký tự** vì `layout.tsx` nối thêm hậu tố dài `| Mâm Lốp Ô Tô Anh Bảy Đắk Lắk` (30 ký tự). Khi hiển thị trên Google sẽ bị cắt chữ.
2. **Meta Description vượt chuẩn 140 – 155 ký tự:**
   - Trang chủ 296 ký tự; các trang `/va-lop-luu-dong/`, `/va-xe-luu-dong-dak-lak/`, `/lop-o-to/`, `/lien-he/`, `/khu-vuc/*` dài 161 – 205 ký tự (bị cắt); còn `/mam-o-to/` (139 ký tự) và `/ruot-o-to/` (126 ký tự) lại hơi ngắn.
3. **Cannibalization nghiêm trọng ở nhóm từ khóa chính:**
   - Cùng lúc 4 nhóm URL (`/`, `/va-lop-luu-dong/`, `/va-xe-luu-dong-dak-lak/`, `/khu-vuc/cu-mgar-cuor-dang/`, `/khu-vuc/buon-ma-thuot/`) đều nhắm *"vá lốp xe lưu động gần nhất Đắk Lắk"* và *"vá xe lưu động Đắk Lắk / Buôn Ma Thuột"*.
   - Ba trang `/va-lop-luu-dong/`, `/va-xe-luu-dong-dak-lak/` và `/` cùng nhúng chung khối `ServiceAreaSection` và `VideoSection`, gây trùng lặp nội dung giữa các trang.
4. **Tạo trang theo cụm huyện + liệt kê danh sách địa danh dài:**
   - Hiện có 6 trang `/khu-vuc/[slug]/` và bảng liệt kê hơn 100 tên xã/phường/thị trấn trong `src/data/dakLakAreas.ts` & `NearMeFinder.tsx`. Điều này trái nguyên tắc *"Không tạo trang hàng loạt theo từng xã huyện; không liệt kê danh sách địa danh dài"*.
5. **Trang `/lien-he/` bị mỏng nội dung (thin content):**
   - Chỉ có ~170 từ ở `<main>`, thiếu hướng dẫn đường đi, cách đặt dịch vụ, lưu ý an toàn và FAQ.
6. **Chưa có Schema `AutomotiveBusiness` kết hợp `TireShop`:**
   - `src/lib/seo.ts` đang dùng `["TireShop", "AutoRepair"]` thay vì `["AutomotiveBusiness", "TireShop"]`.

### C. Từ khóa quan trọng còn thiếu hoặc chưa có trang đích riêng
- **Nhóm Gần đây (`/va-lop-o-to-gan-day/`):** Thiếu các cụm tìm kiếm phổ biến như `vá lốp xe gần đây`, `vá lốp ô tô gần đây`, `vá vỏ xe gần đây`, `tiệm vá lốp ô tô gần đây`, `chỗ vá lốp gần tôi`, `dịch vụ vá lốp gần tôi`, `thợ vá lốp ô tô gần đây`, `vá lốp quanh đây`.
- **Nhóm Khẩn cấp (`/cuu-ho-lop-o-to-tan-noi/`):** Thiếu `xe ô tô bị xẹp lốp gọi ai`, `cứu hộ xe thủng lốp`, `xe bị nổ lốp giữa đường`, `dịch vụ cứu hộ lốp ban đêm`, `xe bị đinh đâm lốp`, `cứu hộ lốp ô tô gần tôi`.
- **Nhóm Thay lốp (`/thay-lop-o-to-luu-dong/`):** Chưa có trang riêng cho `thay lốp ô tô lưu động`, `thay lốp ô tô giữa đường`, `thay bánh xe ô tô`, `thay lốp dự phòng`.
- **Nhóm Địa phương tách đúng 3 trang khác biệt (`/va-lop-o-to-buon-ma-thuot/`, `/va-lop-o-to-dak-lak/`, `/va-lop-o-to-cuor-dang/`):** Chưa tách riêng từ khóa `vá lốp xe KM 19`, `vá lốp xe Quốc lộ 14`, `vá vỏ xe Buôn Ma Thuột`.
- **Nhóm Hỏi giá (`/bang-gia/`):** Chưa có trang chuyên trả lời ý định tìm kiếm `giá vá lốp ô tô`, `vá lốp ô tô giá bao nhiêu` (theo hướng minh bạch: gọi báo giá trước khi thợ đi).
- **Nhóm Sản phẩm gom gọn (`/mam-lop-o-to/`):** Hiện đang chia lẻ 3 trang ngắn (`/mam-o-to/`, `/lop-o-to/`, `/ruot-o-to/`) nhắm chồng chéo nhau; gom thành `/mam-lop-o-to/` sẽ tập trung sức mạnh cho `mua bán mâm lốp ô tô cũ`, `lốp ô tô cũ Đắk Lắk`, `ruột ô tô`, `lốp xe con`.
- **Anchor liên kết nội bộ:** Các nút trên trang chủ đang dùng anchor chung chung như `"Chi tiết"`, `"Tuyến đường"`, nên đổi sang anchor tự nhiên chứa ngữ cảnh dịch vụ/khu vực.
