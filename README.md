
<div align="center">

# ✎ KHOI NOTES

### Your thoughts. Your space. Your notes.

**Không gian ghi chú cá nhân — Đơn giản, tinh tế và hiệu quả.**

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![UI](https://img.shields.io/badge/UI-Notion_Premium-292524?style=flat-square)
![TH01](https://img.shields.io/badge/Assignment-TH01-78716C?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-39866B?style=flat-square)
![PLAI](https://img.shields.io/badge/PLAI-PC1--PC5-success?style=flat-square)

<br>

<a href="https://snack.expo.dev/@lengockhoi0601/khoinotes">
  <img src="https://img.shields.io/badge/▶_LIVE_DEMO-TRẢI_NGHIỆM_ỨNG_DỤNG-292524?style=for-the-badge&logo=expo&logoColor=white" alt="Live Demo"/>
</a>

<br><br>

*Every great idea begins with a simple note.*

---

**LÊ NGỌC KHÔI**

`CDCNTT18B16` · `React Native` · `TH01`

</div>

## 📖 01. Giới thiệu dự án

**Khoi Notes** là ứng dụng ghi chú cá nhân đa màn hình được phát triển bằng React Native trên nền tảng Expo Snack.

Ứng dụng hướng đến trải nghiệm ghi chú đơn giản, trực quan và hiện đại, giúp người dùng lưu giữ ý tưởng, sắp xếp suy nghĩ và ghi nhớ những điều quan trọng trong học tập cũng như cuộc sống.

Lấy cảm hứng từ phong cách thiết kế **Notion Premium**, Khoi Notes sử dụng bảng màu trung tính, bố cục tối giản, các thẻ nội dung bo góc và hệ thống component đồng nhất.

Dự án được thực hiện nhằm đáp ứng yêu cầu bài thực hành TH01, đồng thời vận dụng kiến thức về React Native, component tái sử dụng, quản lý trạng thái và điều hướng đa màn hình.

> “Mọi ý tưởng đều bắt đầu từ một dòng ghi chú.”

---

## 👨‍💻 02. Thông tin sinh viên

| Thông tin | Nội dung |
| :--- | :--- |
| Họ và tên | **Lê Ngọc Khôi** |
| Mã số sinh viên | **CDCNTT18B16** |
| Tên dự án | **Khoi Notes** |
| Bài thực hành | TH01 |
| Chủ đề | Giao diện ứng dụng ghi chú đa màn hình |
| Công nghệ | React Native, JavaScript, Expo |
| Phong cách giao diện | Notion Premium |
| Ngày thực hiện | 29/12/2026 |
| Nền tảng hỗ trợ học tập | PLAI |

---

## 🎯 03. Yêu cầu bài thực hành

> **TH01 — React Native:** Xây dựng ứng dụng ghi chú gồm màn hình danh sách, chi tiết và nhập ghi chú; tổ chức component tái sử dụng.

### Mục tiêu thực hiện

- [x] Xây dựng ứng dụng gồm ba màn hình.
- [x] Hiển thị danh sách ghi chú.
- [x] Chọn ghi chú để xem thông tin chi tiết.
- [x] Nhập và hiển thị ghi chú mới.
- [x] Điều hướng giữa các màn hình.
- [x] Tổ chức component có khả năng tái sử dụng.
- [x] Quản lý dữ liệu bằng React State.
- [x] Thiết kế giao diện phù hợp với chủ đề.
- [x] Kiểm thử các chức năng chính.
- [x] Thực hiện PC1–PC5 trên PLAI.

---

## 📱 04. Giao diện ứng dụng

<div align="center">

### A personal workspace for your thoughts.

<table>
  <tr>
    <td align="center" width="33%">
      <b>01. Danh sách</b>
    </td>
    <td align="center" width="33%">
      <b>02. Chi tiết</b>
    </td>
    <td align="center" width="33%">
      <b>03. Tạo ghi chú</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="images/02_TrangChu.png" width="250" alt="Màn hình danh sách ghi chú"/>
    </td>
    <td align="center">
      <img src="images/04_ChiTietGhiChu.png" width="250" alt="Màn hình chi tiết ghi chú"/>
    </td>
    <td align="center">
      <img src="images/05_TaoGhiChu.png" width="250" alt="Màn hình tạo ghi chú"/>
    </td>
  </tr>
  <tr>
    <td align="center">
      Quản lý ghi chú
    </td>
    <td align="center">
      Khám phá nội dung
    </td>
    <td align="center">
      Lưu giữ ý tưởng
    </td>
  </tr>
</table>

</div>

### 4.1. Màn hình danh sách — Note List

- Hiển thị tổng số ghi chú hiện có.
- Hiển thị danh sách bằng FlatList.
- Tìm kiếm theo tiêu đề và nội dung.
- Hiển thị ngày tạo ghi chú.
- Chọn ghi chú để xem chi tiết.
- Truy cập màn hình tạo ghi chú mới.
- Hiển thị trạng thái khi không có kết quả.

### 4.2. Màn hình chi tiết — Note Detail

- Hiển thị đầy đủ tiêu đề ghi chú.
- Hiển thị ngày tạo theo định dạng ngày/tháng/năm.
- Hiển thị nội dung ghi chú.
- Thống kê số từ theo khoảng trắng.
- Thống kê số ký tự.
- Điều hướng trở về danh sách.

### 4.3. Màn hình nhập ghi chú — Note Add

- Nhập tiêu đề và nội dung.
- Hỗ trợ nội dung nhiều dòng.
- Giới hạn tiêu đề tối đa 100 ký tự.
- Giới hạn nội dung tối đa 2.000 ký tự.
- Hiển thị bộ đếm ký tự.
- Kiểm tra tiêu đề bắt buộc.
- Lưu ghi chú và cập nhật danh sách.
- Hủy thao tác nhập dữ liệu.

---

## ✨ 05. Tính năng nổi bật

| Tính năng | Mô tả | Trạng thái |
| :--- | :--- | :---: |
| 📝 Danh sách ghi chú | Hiển thị ghi chú bằng FlatList | ✅ |
| 📖 Xem chi tiết | Hiển thị đầy đủ thông tin ghi chú | ✅ |
| ➕ Thêm ghi chú | Tạo ghi chú mới | ✅ |
| 🔍 Tìm kiếm | Tìm theo tiêu đề và nội dung | ✅ |
| 📊 Thống kê | Hiển thị tổng số ghi chú | ✅ |
| 🔢 Đếm ký tự | Theo dõi độ dài nội dung nhập | ✅ |
| 📅 Ngày tạo | Hiển thị ngày tạo ghi chú | ✅ |
| 🛡️ Validation | Kiểm tra tiêu đề bắt buộc | ✅ |
| 📭 Empty State | Thông báo khi không có kết quả | ✅ |
| ↩️ Điều hướng | Chuyển đổi giữa ba màn hình | ✅ |
| 🎨 Notion Premium | Giao diện tối giản, đồng nhất | ✅ |

---

## 🎨 06. Design System

Khoi Notes được thiết kế theo định hướng:

**Minimal · Elegant · Personal · Functional**

### Bảng màu chủ đạo

| Màu sắc | HEX | Vai trò |
| :--- | :---: | :--- |
| ![#F8F7F4](https://placehold.co/16x16/F8F7F4/F8F7F4.png) Warm Ivory | `#F8F7F4` | Nền ứng dụng |
| ![#292524](https://placehold.co/16x16/292524/292524.png) Charcoal | `#292524` | Tiêu đề và nút chính |
| ![#44403C](https://placehold.co/16x16/44403C/44403C.png) Stone Dark | `#44403C` | Nội dung văn bản |
| ![#78716C](https://placehold.co/16x16/78716C/78716C.png) Stone Gray | `#78716C` | Văn bản phụ |
| ![#EDEBE7](https://placehold.co/16x16/EDEBE7/EDEBE7.png) Soft Beige | `#EDEBE7` | Thẻ phụ |
| ![#FFFFFF](https://placehold.co/16x16/FFFFFF/FFFFFF.png) White | `#FFFFFF` | Thẻ ghi chú |
| ![#DC2626](https://placehold.co/16x16/DC2626/DC2626.png) Error Red | `#DC2626` | Thông báo lỗi |

### Nguyên tắc thiết kế

- Sử dụng màu sắc trung tính, nhẹ nhàng.
- Ưu tiên nội dung và khả năng đọc.
- Bo góc mềm mại, khoảng cách hợp lý.
- Thống nhất kiểu chữ và hệ thống nút bấm.
- Phân biệt rõ trạng thái thông thường và trạng thái lỗi.
- Hạn chế các chi tiết trang trí không cần thiết.

---

## 🛠️ 07. Công nghệ sử dụng

| Công nghệ | Vai trò |
| :--- | :--- |
| React Native | Xây dựng giao diện ứng dụng |
| JavaScript | Xử lý logic và dữ liệu |
| Expo Snack | Phát triển và chạy thử trực tuyến |
| React Hooks | Quản lý trạng thái và hiệu ứng |
| useState | Quản lý danh sách và dữ liệu nhập |
| useEffect | Xử lý sự kiện Back trên Android |
| FlatList | Hiển thị danh sách ghi chú |
| StyleSheet | Tổ chức định dạng giao diện |
| TextInput | Nhập dữ liệu |
| TouchableOpacity | Xử lý tương tác |
| GitHub | Lưu trữ mã nguồn |
| PLAI | Hỗ trợ quá trình học tập và thực hành |

---

## 📂 08. Cấu trúc thư mục

```text
KhoiNotes/
│
├── assets/
│
├── components/
│   ├── CustomButton.js
│   ├── CustomInput.js
│   ├── Header.js
│   └── NoteCard.js
│
├── data/
│   └── notes.js
│
├── screens/
│   ├── NoteAddScreen.js
│   ├── NoteDetailScreen.js
│   └── NoteListScreen.js
│
├── images/
│   ├── 01_CauTrucThuMuc.png
│   ├── 02_TrangChu.png
│   ├── 04_ChiTietGhiChu.png
│   ├── 05_TaoGhiChu.png
│   ├── 06_NhapGhiChu.png
│   ├── 07_LuuThanhCong.png
│   ├── 08_TimKiem.png
│   ├── 09_KhongTimThay.png
│   ├── 10_KiemTraDuLieu.png
│   └── PLAI/
│       ├── PC1/
│       ├── PC2/
│       ├── PC3/
│       ├── PC4/
│       └── PC5/
│
├── App.js
├── package.json
└── README.md
```

### Minh chứng cấu trúc thực tế

<div align="center">

<img src="images/01_CauTrucThuMuc.png" width="350" alt="Cấu trúc thư mục Khoi Notes"/>

*Hình 01 — Tổ chức mã nguồn trên Expo Snack.*

</div>

---

## 🧩 09. Component tái sử dụng

Ứng dụng được chia thành các component độc lập nhằm giảm trùng lặp mã nguồn và nâng cao khả năng bảo trì.

| Component | Chức năng |
| :--- | :--- |
| `Header.js` | Hiển thị thương hiệu, tiêu đề, mô tả và nút quay lại |
| `NoteCard.js` | Hiển thị thông tin tóm tắt của ghi chú |
| `CustomButton.js` | Cung cấp nút bấm dùng chung |
| `CustomInput.js` | Cung cấp ô nhập liệu, bộ đếm và thông báo lỗi |

### Các màn hình

| File | Chức năng |
| :--- | :--- |
| `NoteListScreen.js` | Danh sách, thống kê và tìm kiếm |
| `NoteDetailScreen.js` | Hiển thị thông tin chi tiết |
| `NoteAddScreen.js` | Nhập và lưu ghi chú |
| `notes.js` | Cung cấp dữ liệu ghi chú mẫu |
| `App.js` | Quản lý state và điều hướng |

---

## 🔄 10. Luồng hoạt động

```mermaid
flowchart TD
    A["Khởi động Khoi Notes"] --> B["Màn hình danh sách"]
    B --> C["Tìm kiếm ghi chú"]
    C --> B
    B --> D["Chọn ghi chú"]
    D --> E["Màn hình chi tiết"]
    E --> B
    B --> F["Tạo ghi chú mới"]
    F --> G["Nhập tiêu đề và nội dung"]
    G --> H{"Tiêu đề hợp lệ?"}
    H -->|Không| I["Hiển thị thông báo lỗi"]
    I --> G
    H -->|Có| J["Cập nhật danh sách"]
    J --> B
    F -->|Hủy bỏ| B

    style A fill:#292524,color:#FFFFFF
    style B fill:#EDEBE7,color:#292524
    style E fill:#EDEBE7,color:#292524
    style F fill:#EDEBE7,color:#292524
    style I fill:#FEE2E2,color:#DC2626
    style J fill:#D1FAE5,color:#065F46
```

### Mô hình dữ liệu

Mỗi ghi chú gồm các thuộc tính:

```javascript
{
  id: '1',
  title: 'Kế hoạch học tập',
  content: 'Ôn tập kiến thức React Native và Expo.',
  createdAt: '2026-12-29T08:00:00'
}
```

### Quản lý trạng thái

```javascript
const [notes, setNotes] = useState(initialNotes);

const [currentScreen, setCurrentScreen] =
  useState('list');

const [selectedNote, setSelectedNote] =
  useState(null);
```

Dữ liệu được quản lý tập trung tại App.js và truyền xuống các màn hình thông qua props.

Khi người dùng tạo ghi chú mới, danh sách được cập nhật bằng setNotes và giao diện tự động hiển thị dữ liệu mới.

---

## 📸 11. Minh chứng chức năng

### 11.1. Nhập và lưu ghi chú mới

<div align="center">

<table>
  <tr>
    <td align="center" width="50%">
      <b>Nhập thông tin</b>
    </td>
    <td align="center" width="50%">
      <b>Lưu thành công</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="images/06_NhapGhiChu.png" width="280" alt="Nhập ghi chú mới"/>
    </td>
    <td align="center">
      <img src="images/07_LuuThanhCong.png" width="280" alt="Lưu ghi chú thành công"/>
    </td>
  </tr>
</table>

*Hình 06–07 — Nhập dữ liệu và cập nhật danh sách từ 3 lên 4 ghi chú.*

</div>

### 11.2. Tìm kiếm ghi chú

<div align="center">

<table>
  <tr>
    <td align="center" width="50%">
      <b>Tìm kiếm có kết quả</b>
    </td>
    <td align="center" width="50%">
      <b>Không có kết quả</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="images/08_TimKiem.png" width="280" alt="Tìm kiếm ghi chú"/>
    </td>
    <td align="center">
      <img src="images/09_KhongTimThay.png" width="280" alt="Không tìm thấy ghi chú"/>
    </td>
  </tr>
</table>

*Hình 08–09 — Kiểm thử hai trạng thái tìm kiếm.*

</div>

### 11.3. Kiểm tra dữ liệu đầu vào

<div align="center">

<img src="images/10_KiemTraDuLieu.png" width="300" alt="Kiểm tra tiêu đề bắt buộc"/>

*Hình 10 — Hiển thị cảnh báo khi người dùng bỏ trống tiêu đề.*

</div>

Ứng dụng kiểm tra dữ liệu trước khi lưu. Nếu tiêu đề bị bỏ trống, hệ thống hiển thị thông báo:

> Vui lòng nhập tiêu đề ghi chú.

Người dùng vẫn ở màn hình nhập liệu để tiếp tục chỉnh sửa thông tin.

---

## 🧪 12. Kiểm thử ứng dụng

<div align="center">

![Test Cases](https://img.shields.io/badge/Test_Cases-10-292524?style=for-the-badge)
![Passed](https://img.shields.io/badge/Passed-10-39866B?style=for-the-badge)
![Failed](https://img.shields.io/badge/Failed-0-78716C?style=for-the-badge)

</div>

| ID | Nội dung kiểm thử | Kết quả thực tế | Trạng thái |
| :--- | :--- | :--- | :---: |
| TC01 | Khởi động ứng dụng | Giao diện hiển thị thành công | PASS |
| TC02 | Hiển thị dữ liệu mẫu | Hiển thị 3 ghi chú | PASS |
| TC03 | Mở màn hình tạo ghi chú | Điều hướng chính xác | PASS |
| TC04 | Xem chi tiết ghi chú | Hiển thị đúng thông tin | PASS |
| TC05 | Tìm kiếm "học tập" | Trả về 1 ghi chú phù hợp | PASS |
| TC06 | Thêm ghi chú mới | Danh sách tăng từ 3 lên 4 | PASS |
| TC07 | Bỏ trống cả hai ô nhập | Hiển thị lỗi tiêu đề | PASS |
| TC08 | Hủy thao tác nhập | Không phát sinh ghi chú | PASS |
| TC09 | Tìm kiếm "XYZ123" | Hiển thị 0 kết quả | PASS |
| TC10 | Có nội dung nhưng thiếu tiêu đề | Từ chối lưu và báo lỗi | PASS |

### Tổng kết

- Tổng số trường hợp đã kiểm thử: **10**
- Thành công: **10**
- Thất bại: **0**
- Tỷ lệ thành công: **100% trên các trường hợp đã thực hiện**

Kết quả trên được tổng hợp từ quá trình kiểm thử thủ công và ảnh minh chứng thực tế, không phải kết quả kiểm thử tự động.

---

## 🤖 13. Quá trình thực hành trên PLAI

Trong quá trình thực hiện TH01, em đã sử dụng hệ thống Trợ lý học lập trình PLAI để hỗ trợ phân tích yêu cầu, lập kế hoạch, tìm hiểu cách triển khai, chẩn đoán lỗi và tự đánh giá kết quả.

| Giai đoạn | Nội dung thực hiện | Trạng thái |
| :--- | :--- | :---: |
| PC1 | Phân tích yêu cầu bài thực hành | Hoàn thành |
| PC2 | Lập kế hoạch xây dựng ứng dụng | Hoàn thành |
| PC3 | Tham khảo hướng dẫn triển khai | Hoàn thành |
| PC4 | Tìm và sửa lỗi | Hoàn thành |
| PC5 | Kiểm tra và tự đánh giá kết quả | Hoàn thành |

### PC1 — Phân tích yêu cầu

- Xác định các màn hình cần xây dựng.
- Phân tích chức năng chính.
- Xác định dữ liệu và component cần sử dụng.

### PC2 — Lập kế hoạch

- Thiết kế cấu trúc thư mục.
- Xác định mô hình dữ liệu ghi chú.
- Lựa chọn phương pháp quản lý state.
- Lập kế hoạch điều hướng giữa ba màn hình.

### PC3 — Hướng dẫn lập trình

- Tham khảo cách khởi tạo dự án trên Expo Snack.
- Tổ chức component tái sử dụng.
- Xây dựng từng màn hình.
- Kết nối dữ liệu và các thao tác tương tác.

### PC4 — Tìm và sửa lỗi

Trong quá trình xây dựng ứng dụng, em gặp lỗi:

```text
Missing semicolon. (1:13)
```

Nguyên nhân là chuỗi ký tự thừa đứng trước từ khóa import trong App.js.

Đoạn mã minh họa lỗi:

```javascript
screensimport React from 'react';
```

Sau khi sửa:

```javascript
import React from 'react';
```

Em đã kiểm tra lại cú pháp import, loại bỏ tham chiếu component không hợp lệ và chạy lại ứng dụng trên Expo Snack.

Kết quả: Ứng dụng khởi động và hiển thị giao diện thành công.

### PC5 — Kiểm tra và tự đánh giá

- Đối chiếu kết quả thực tế với yêu cầu TH01.
- Tổng hợp các trường hợp kiểm thử.
- Kiểm tra thao tác thêm ghi chú hợp lệ.
- Kiểm tra trường hợp bỏ trống tiêu đề.
- Kiểm tra tìm kiếm không có kết quả.
- Nhận diện hạn chế về lưu trữ dữ liệu lâu dài.

PLAI đã đưa ra nhận xét dựa trên kết quả tự báo cáo và đề xuất các tình huống kiểm thử bổ sung.

### Minh chứng quá trình học tập

| Giai đoạn | Thư mục minh chứng |
| :--- | :--- |
| PC1 | [Xem minh chứng PC1](images/PLAI/PC1/) |
| PC2 | [Xem minh chứng PC2](images/PLAI/PC2/) |
| PC3 | [Xem minh chứng PC3](images/PLAI/PC3/) |
| PC4 | [Xem minh chứng PC4](images/PLAI/PC4/) |
| PC5 | [Xem minh chứng PC5](images/PLAI/PC5/) |

---

## 🚀 14. Hướng dẫn chạy ứng dụng

### Cách 1 — Chạy trực tuyến bằng Expo Snack

Đây là cách nhanh nhất để trải nghiệm Khoi Notes mà không cần cài đặt môi trường lập trình.

1. Truy cập liên kết Expo Snack bên dưới.
2. Chờ hệ thống tải mã nguồn.
3. Chọn Android, iOS hoặc Web để chạy thử.
4. Trải nghiệm các chức năng của ứng dụng.

<div align="center">

<a href="https://snack.expo.dev/@lengockhoi0601/khoinotes">
  <img src="https://img.shields.io/badge/OPEN_KHOI_NOTES-EXPO_SNACK-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Open Khoi Notes"/>
</a>

</div>

**Liên kết trực tiếp:**

https://snack.expo.dev/@lengockhoi0601/khoinotes

### Cách 2 — Chạy trên điện thoại

1. Cài đặt ứng dụng Expo Go.
2. Mở dự án Khoi Notes trên Expo Snack.
3. Chọn chế độ chạy trên thiết bị.
4. Quét mã QR nếu Expo Snack cung cấp.
5. Trải nghiệm ứng dụng trên điện thoại tương thích.

### Cách 3 — Chạy trên máy tính cá nhân

Yêu cầu môi trường:

- Node.js.
- npm.
- Git hoặc mã nguồn dự án đã tải về.
- Expo Go hoặc trình giả lập phù hợp.

Tải mã nguồn từ repository GitHub, sau đó mở terminal tại thư mục dự án.

Cài đặt các thư viện:

```bash
npm install
```

Khởi động Expo:

```bash
npx expo start
```

Các tùy chọn thông dụng:

| Phím | Chức năng |
| :---: | :--- |
| `a` | Mở Android Emulator |
| `w` | Mở trình duyệt Web |
| `r` | Tải lại ứng dụng |

Phiên bản Expo SDK và các thư viện cần tương thích với cấu hình trong package.json.

---

## 📝 15. Tự đánh giá kết quả

### Kiến thức đã vận dụng

Thông qua bài thực hành TH01, em đã vận dụng và củng cố các kiến thức:

- Xây dựng giao diện với React Native.
- Tổ chức dự án theo từng chức năng.
- Xây dựng component tái sử dụng.
- Truyền dữ liệu thông qua props.
- Quản lý trạng thái bằng useState.
- Xử lý hiệu ứng bằng useEffect.
- Hiển thị danh sách với FlatList.
- Kiểm tra dữ liệu đầu vào.
- Điều hướng giữa các màn hình.
- Tìm nguyên nhân và khắc phục lỗi cú pháp.
- Kiểm thử và ghi nhận kết quả thực tế.

### Kết quả mong đợi và kết quả thực tế

Các chức năng chính của ứng dụng đã đáp ứng kết quả mong đợi trong những trường hợp kiểm thử đã thực hiện.

Ứng dụng có đủ ba màn hình, hỗ trợ hiển thị, nhập và xem chi tiết ghi chú, đồng thời sử dụng các component tái sử dụng.

Các tính năng tìm kiếm, thống kê và kiểm tra dữ liệu được bổ sung nhằm cải thiện trải nghiệm người dùng.

### Ý nghĩa của component tái sử dụng

Việc tách Header, NoteCard, CustomButton và CustomInput thành các component riêng giúp:

- Giảm trùng lặp mã nguồn.
- Duy trì sự đồng nhất của giao diện.
- Dễ dàng sửa đổi và bảo trì.
- Tăng khả năng mở rộng ứng dụng.
- Phân chia trách nhiệm rõ ràng.

---

## ⚠️ 16. Hạn chế hiện tại

Khoi Notes là phiên bản thực hành tập trung vào giao diện, quản lý state và tổ chức component.

Một số hạn chế:

- Dữ liệu đang được quản lý bằng useState.
- Ghi chú mới không được lưu vĩnh viễn khi ứng dụng khởi động lại.
- Chưa hỗ trợ chỉnh sửa và xóa ghi chú.
- Chưa tích hợp cơ sở dữ liệu.
- Chưa có chức năng đồng bộ dữ liệu.
- Chưa kiểm thử hiệu năng với danh sách trên 50 ghi chú.
- Chưa triển khai kiểm thử tự động.

Những hạn chế này là cơ sở để tiếp tục phát triển ứng dụng trong các bài thực hành tiếp theo.

---

## 🔮 17. Định hướng phát triển

| Tính năng | Kế hoạch |
| :--- | :---: |
| Lưu trữ ghi chú bằng AsyncStorage | Dự kiến |
| Tích hợp SQLite | Dự kiến |
| Chỉnh sửa ghi chú | Dự kiến |
| Xóa ghi chú | Dự kiến |
| Ghim ghi chú quan trọng | Dự kiến |
| Phân loại ghi chú | Dự kiến |
| Giao diện Dark Mode | Dự kiến |
| Đồng bộ dữ liệu | Dự kiến |
| Kiểm thử tự động | Dự kiến |

---

## 🏁 18. Kết luận

Khoi Notes là kết quả của quá trình thực hành xây dựng ứng dụng React Native đa màn hình, kết hợp kiến thức lập trình, tư duy tổ chức mã nguồn và thiết kế trải nghiệm người dùng.

Ứng dụng đã đáp ứng các chức năng chính của TH01, có giao diện đồng nhất, component tái sử dụng và kết quả kiểm thử thực tế.

Thông qua dự án, em hiểu rõ hơn về cách xây dựng một ứng dụng React Native có cấu trúc, cách quản lý dữ liệu bằng state và cách kiểm tra chất lượng sản phẩm.

---

## 👤 19. Tác giả

<div align="center">

### LÊ NGỌC KHÔI

**MSSV: CDCNTT18B16**

*Information Technology Student*

<a href="https://github.com/lengockhoi-0601">
  <img src="https://img.shields.io/badge/GitHub-lengockhoi--0601-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
</a>

<a href="https://snack.expo.dev/@lengockhoi0601/khoinotes">
  <img src="https://img.shields.io/badge/Expo-Khoi_Notes-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
</a>

---

### KHOI NOTES

**Designed with simplicity. Built with passion.**

*Your thoughts deserve a beautiful space.*

© 2026 Lê Ngọc Khôi

**TH01 · React Native · Personal Workspace**

<a href="#-khoi-notes">↑ Quay về đầu trang</a>

</div>
