# 🍜 Tâm Vị Đất Việt - Hành Trình Văn Hóa Ẩm Thực Việt Nam

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet_Maps-199900?style=for-the-badge&logo=Leaflet&logoColor=white)](https://leafletjs.com/)

**Tâm Vị Đất Việt** là nền tảng web quảng bá văn hóa và di sản ẩm thực Việt Nam xuyên suốt từ Bắc vào Nam. Nơi người dùng có thể khám phá các món ăn đặc sản theo vùng miền, tra cứu địa điểm ẩm thực qua bản đồ tương tác, tìm hiểu ẩm thực qua dòng thời gian lịch sử và các dịp lễ hội truyền thống.

---

## 📸 Hình Ảnh Giao Diện Dự Án

### 1. Trang chủ & Video Intro Banner
> Giao diện giới thiệu ấn tượng với video nền trực quan và lối vào hành trình ẩm thực.

### 2. Bản Đồ & Trải Nghiệm Ẩm Thực Đà Nẵng
> Tích hợp bản đồ Leaflet tra cứu vị trí quán ăn, lọc món theo ngân sách và gợi ý tour 24h.

### 3. Vòng Tròn Lễ Hội & Dòng Thời Gian Lịch Sử
> Tra cứu món ăn đặc trưng theo 12 tháng lễ hội và lịch sử tiến hóa ẩm thực Việt.

---

## ✨ Tính Năng Nổi Bật

* **🧭 Khám Phá Ẩm Thực Vùng Miền (Miền Bắc, Miền Trung - Đà Nẵng, Miền Nam):**
  * Danh mục món ăn chi tiết theo tiêu chí (món nước, món khô, món chay, tráng miệng).
  * Bộ lọc linh hoạt theo mức độ cay, ngân sách, dịp sử dụng và đối tượng đi kèm.
  * Modal hiển thị công thức, nguyên liệu và mẹo chế biến chuẩn vị.

* **🗺️ Bản Đồ Tương Tác Qua Leaflet JS:**
  * Tra cứu chính xác tọa độ các chợ nổi tiếng, quán ăn đặc sản theo khu vực.
  * Chức năng **"Tìm gần tôi"** hỗ trợ định vị vị trí thực tế của người dùng.

* **🎉 Văn Hóa, Lễ Hội & Lịch Sử (Flavor of Time):**
  * Vòng tròn thời gian 12 tháng tương tác hiển thị món ăn lễ hội tương ứng.
  * Dòng thời gian (Timeline) thể hiện sự chuyển biến ẩm thực qua các thời kỳ lịch sử.

* **🧪 Tạo Công Thức Gia Vị (Spice Recipe Builder):**
  * Cho phép người dùng tự phối hợp các gia vị truyền thống Việt Nam (nước mắm, sả, ớt, vỏ quýt...) để nhận gợi ý món ăn tương ứng.

* **🎥 Video Cooking & Check-in Cộng Đồng:**
  * Nhúng trực tiếp video hướng dẫn nấu ăn chuẩn vị từ YouTube.
  * Tích hợp khung hiển thị Reel/Post từ Instagram.
  * Form chia sẻ hình ảnh check-in trải nghiệm dành cho Food Reviewer/Blogger.

* **🔐 Đăng Nhập & Đăng Ký Đa Vai Trò:**
  * Hệ thống Form đăng ký dành cho cả **Thành viên cá nhân** và **Chủ quán ăn** muốn quảng bá địa điểm.

---

## 🛠️ Công Nghệ Sử Dụng

* **Frontend:** HTML5, CSS3, JavaScript (ES6+)
* **UI Framework:** Bootstrap v5.3.3
* **Icon Set:** Font Awesome v6.4.0
* **Interactive Map:** Leaflet.js v1.9.4
* **Typography:** Google Fonts (*Noto Serif, Great Vibes, Playfair Display, Dancing Script, Quicksand*)

---

## 📂 Cấu Trúc Dự Án

```text
TamViDatViet/
├── css/
│   ├── header.css          # Style thanh điều hướng chung
│   ├── footer.css          # Style chân trang chung
│   ├── index.css           # Style trang Intro Video
│   ├── trangchu.css        # Style trang chủ
│   ├── khampha.css         # Style trang Khám phá & Gia vị
│   ├── danang.css          # Style trang Ẩm thực Đà Nẵng
│   ├── mienbac.css         # Style trang Ẩm thực Miền Bắc
│   ├── miennam.css         # Style trang Ẩm thực Miền Nam
│   ├── hanhtrinh.css       # Style trang Hành trình
│   ├── lienhe.css          # Style trang Liên hệ & Đăng ký quảng bá
│   └── dangnhap.css        # Style trang Đăng nhập / Đăng ký
├── js/
│   ├── loadLayout.js       # Tải linh hoạt Header/Footer động cho toàn bộ các trang
│   ├── khampha.js          # Logic lọc món ăn, vòng tròn 12 tháng, Recipe Builder
│   ├── danang.js           # Logic bản đồ Leaflet, bộ lọc giá, timeline 24h Đà Nẵng
│   ├── mienbac.js          # Logic hiệu ứng slider & tra cứu quán ăn Miền Bắc
│   ├── miennam.js          # Logic hiệu ứng slider & tra cứu quán ăn Miền Nam
│   ├── lienhe.js           # Xử lý form gửi góp ý & đăng ký đối tác
│   └── dangnhap.js         # Xử lý chuyển đổi tab Auth & kiểm tra dữ liệu đầu vào
├── html/
│   ├── index.html          # Trang Intro Video mở đầu
│   ├── trangchu.html       # Trang chủ chính
│   ├── khampha.html        # Trang Khám phá văn hóa & gia vị
│   ├── danang.html         # Trang chi tiết Ẩm thực Đà Nẵng
│   ├── mienbac.html        # Trang chi tiết Ẩm thực Miền Bắc
│   ├── miennam.html        # Trang chi tiết Ẩm thực Miền Nam
│   ├── hanhtrinh.html      # Trang Hành trình di sản
│   ├── lienhe.html         # Trang Liên hệ & Quảng bá quán ăn
│   └── dangnhap.html       # Trang Đăng nhập & Đăng ký
├── img/                    # Chứa logo, banner, video mp4 và hình ảnh món ăn
└── README.md               # Tài liệu hướng dẫn dự án
