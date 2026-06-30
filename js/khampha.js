// Data for provinces and dishes
const searchData = [
  {
    name: "Đà Nẵng",
    type: "province",
    img: "../img/khampha/danang.jpg",
    desc: "Thành phố đáng sống với bãi biển Mỹ Khê tuyệt đẹp, cầu Rồng độc đáo."
  },
  {
    name: "Hà Nội",
    type: "province",
    img: "../img/khampha/hanoi.jpg",
    desc: "Thủ đô ngàn năm văn hiến với hồ Gươm, phố cổ và ẩm thực đặc sắc."
  },
  {
    name: "TP. Hồ Chí Minh",
    type: "province",
    img: "../img/khampha/hcm.jpg",
    desc: "Thành phố năng động với những tòa nhà cao tầng và di tích lịch sử."
  },
  {
    name: "Huế",
    type: "province",
    img: "../img/khampha/hue.jpg",
    desc: "Kinh đô xưa với lăng tẩm, đền đài và dòng sông Hương thơ mộng."
  },
  {
    name: "Sapa",
    type: "province",
    img: "../img/khampha/sapa.jpg",
    desc: "Thị trấn vùng cao với ruộng bậc thang, bản làng và đỉnh Fansipan."
  },
  {
    name: "Hội An",
    type: "province",
    img: "../img/khampha/hoian.jpg",
    desc: "Phố cổ rực rỡ đèn lồng với di sản kiến trúc và văn hóa giao thoa."
  },
  {
    name: "Mì Quảng",
    type: "dish",
    img: "../img/khampha/miquang.jfif",
    desc: "Mì Quảng tôm thịt không chỉ nổi tiếng ở khu vực miền Trung mà đã trở thành món ăn yêu thích với nước chan đậm đà, béo ngọt kèm với sợi mì dai ngon."
  }
];

const provinces = searchData.filter(item => item.type === "province");

let currentIndex = 0;
let autoSlideInterval;

const carousel = document.getElementById("custom-carousel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const searchBtn = document.getElementById("searchBtn");
const searchContainer = document.querySelector(".search-container");

function renderCarousel() {
  carousel.innerHTML = "";
  provinces.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("custom-carousel-item");
    const leftIndex = (currentIndex - 1 + provinces.length) % provinces.length;
    const rightIndex = (currentIndex + 1) % provinces.length;
    const farLeftIndex = (currentIndex - 2 + provinces.length) % provinces.length;
    const farRightIndex = (currentIndex + 2) % provinces.length;

    if (index === currentIndex) {
      div.classList.add("active");
      div.setAttribute("aria-current", "true");
    } else if (index === leftIndex) {
      div.classList.add("left");
    } else if (index === rightIndex) {
      div.classList.add("right");
    } else if (index === farLeftIndex) {
      div.classList.add("far-left");
    } else if (index === farRightIndex) {
      div.classList.add("far-right");
    }

    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}" onerror="this.src='../img/fallback.jpg'">
      <div class="custom-caption">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <button class="btn-view">VIEW MORE</button>
      </div>
    `;
    carousel.appendChild(div);
  });
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % provinces.length;
    renderCarousel();
  }, 5000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  searchResults.innerHTML = "";
  searchResults.style.display = query ? "block" : "none";

  if (query) {
    const filteredResults = searchData.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query)
    );

    if (filteredResults.length) {
      filteredResults.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("search-result-item");
        div.innerHTML = `
          <h4>${item.name} (${item.type === "province" ? "Tỉnh/Thành" : "Món Ăn"})</h4>
          <p>${item.desc}</p>
        `;
        div.addEventListener("click", () => {
          if (item.type === "province") {
            const index = provinces.findIndex(p => p.name === item.name);
            if (index !== -1) {
              stopAutoSlide();
              currentIndex = index;
              renderCarousel();
              startAutoSlide();
            }
          } else {
            alert(`Bạn đã chọn món ăn: ${item.name}! ${item.desc}`);
          }
          searchInput.value = "";
          searchResults.style.display = "none";
        });
        searchResults.appendChild(div);
      });
    } else {
      searchResults.innerHTML = `<div class="search-result-item"><p>Không tìm thấy kết quả.</p></div>`;
    }
  }
}

searchInput.addEventListener("input", performSearch);
searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") performSearch();
});

document.addEventListener("click", (e) => {
  if (!searchContainer.contains(e.target)) {
    searchResults.style.display = "none";
  }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  stopAutoSlide();
  currentIndex = (currentIndex + 1) % provinces.length;
  renderCarousel();
  startAutoSlide();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  stopAutoSlide();
  currentIndex = (currentIndex - 1 + provinces.length) % provinces.length;
  renderCarousel();
  startAutoSlide();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    stopAutoSlide();
    currentIndex = (currentIndex - 1 + provinces.length) % provinces.length;
    renderCarousel();
    startAutoSlide();
  } else if (e.key === "ArrowRight") {
    stopAutoSlide();
    currentIndex = (currentIndex + 1) % provinces.length;
    renderCarousel();
    startAutoSlide();
  }
});

carousel.addEventListener("mouseenter", stopAutoSlide);
carousel.addEventListener("mouseleave", startAutoSlide);

renderCarousel();
startAutoSlide();

// P2
const festivalData = [
  {
    month: "Tháng 1",
    festival: "Tết Nguyên Đán",
    dishes: [
      {
        name: "Bánh Chưng",
        img: "../img/khampha/banhchung.jpg",
        desc: "Bánh chưng tượng trưng cho đất, được làm từ gạo nếp, đậu xanh, thịt lợn và gói trong lá dong, là món ăn không thể thiếu trong ngày Tết.",
        link: "#"
      },
      {
        name: "Thịt Kho Tàu",
        img: "../img/khampha/thitkho.jpg",
        desc: "Món thịt hầm với trứng vịt và nước dừa, mang ý nghĩa đoàn viên, thường xuất hiện trên mâm cỗ Tết miền Nam.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 2",
    festival: "Tết Nguyên Tiêu",
    dishes: [
      {
        name: "Chè Trôi Nước",
        img: "../img/khampha/chetroi.jpg",
        desc: "Món chè ngọt ngào với viên bột nếp nhân đậu xanh hoặc mè, tượng trưng cho sự tròn đầy trong rằm tháng Giêng.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 3",
    festival: "Tết Hàn Thực",
    dishes: [
      {
        name: "Bánh Trôi",
        img: "../img/khampha/banhtroi.jpg",
        desc: "Bánh trôi nhỏ nhắn, trắng mịn, nhân đường phèn, là món ăn truyền thống để tưởng nhớ tổ tiên vào ngày 3/3 âm lịch.",
        link: "#"
      },
      {
        name: "Bánh Chay",
        img: "../img/khampha/banhchay.jpg",
        desc: "Bánh chay nhân đậu xanh, ăn kèm nước đường gừng, mang ý nghĩa thanh tịnh trong Tết Hàn Thực.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 4",
    festival: "Giỗ Tổ Hùng Vương",
    dishes: [
      {
        name: "Bánh Giầy",
        img: "../img/khampha/banhgiay.jpg",
        desc: "Bánh giầy dẻo thơm tượng trưng cho trời, thường được dâng cúng Vua Hùng để tưởng nhớ công lao dựng nước.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 5",
    festival: "Tết Đoan Ngọ",
    dishes: [
      {
        name: "Cơm Rượu",
        img: "../img/khampha/comruou.jpg",
        desc: "Cơm rượu nếp ngọt nhẹ, có men rượu, được ăn để diệt sâu bọ vào mùng 5/5 âm lịch.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 6",
    festival: "Không có lễ truyền thống lớn",
    dishes: [
      {
        name: "Canh Chua Cá Lóc",
        img: "../img/khampha/canhchua.jpg",
        desc: "Món canh chua thanh mát, phổ biến trong bữa ăn mùa hè ở miền Nam Việt Nam.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 7",
    festival: "Lễ Vu Lan",
    dishes: [
      {
        name: "Xôi Chè Chay",
        img: "../img/khampha/xoiche.jpg",
        desc: "Món xôi chè chay thanh tịnh, thường được dâng cúng để báo hiếu cha mẹ trong ngày lễ Vu Lan.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 8",
    festival: "Tết Trung Thu",
    dishes: [
      {
        name: "Bánh Trung Thu",
        img: "../img/khampha/banhtrungthu.jfif",
        desc: "Bánh trung thu với nhân thập cẩm hoặc đậu xanh, là biểu tượng của sự đoàn viên trong đêm rằm tháng Tám.",
        link: "#"
      },
      {
        name: "Kẹo Dẻo",
        img: "../img/khampha/keo.jfif",
        desc: "Kẹo dẻo mềm ngọt, thường được trẻ em yêu thích trong các lễ hội Trung Thu.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 9",
    festival: "Rằm tháng 9",
    dishes: [
      {
        name: "Bánh Dẻo Nhân Đậu Xanh",
        img: "../img/khampha/banhdeo.jpg",
        desc: "Món bánh dẻo truyền thống vẫn được ăn sau Tết Trung Thu, thể hiện sự ngọt ngào, ấm áp gia đình.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 10",
    festival: "Không có lễ lớn truyền thống",
    dishes: [
      {
        name: "Bánh Tét Chuối",
        img: "../img/khampha/tetchuoi.jpg",
        desc: "Món bánh dân dã từ chuối và nếp, đặc biệt được ưa chuộng ở miền Nam trong mùa thu hoạch.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 11",
    festival: "Ngày Nhà Giáo Việt Nam",
    dishes: [
      {
        name: "Bánh Phu Thê",
        img: "../img/khampha/phuthe.jpg",
        desc: "Bánh phu thê ngọt ngào, thường được biếu tặng trong ngày tri ân thầy cô như một món quà thanh lịch.",
        link: "#"
      }
    ]
  },
  {
    month: "Tháng 12",
    festival: "Tết Ông Công Ông Táo",
    dishes: [
      {
        name: "Chè Đậu Đỏ",
        img: "../img/khampha/chedaudo.jpg",
        desc: "Chè đậu đỏ ngọt ngào, thường được dâng cúng để tiễn Ông Táo về trời vào ngày 23/12 âm lịch.",
        link: "#"
      }
    ]
  }
];

const monthCircle = document.getElementById("month-circle");
const festivalContent = document.getElementById("festival-content");

function renderMonthCircle() {
  monthCircle.innerHTML = "";
  const circle = monthCircle.getBoundingClientRect();
  const circleSize = Math.min(circle.width, circle.height); // Lấy kích thước thực tế của vòng tròn
  const radius = circleSize * 0.4; // Điều chỉnh bán kính để chấm sát viền (40% kích thước)
  const centerX = circleSize / 2; // Tâm X của vòng tròn
  const centerY = circleSize / 2; // Tâm Y của vòng tròn

  festivalData.forEach((item, index) => {
    const angle = (index / festivalData.length) * 360 - 90; // Bắt đầu từ đỉnh trên
    const x = centerX + Math.cos((angle * Math.PI) / 180) * radius;
    const y = centerY + Math.sin((angle * Math.PI) / 180) * radius;

    const monthItem = document.createElement("div");
    monthItem.classList.add("month-item");
    monthItem.style.position = "absolute";
    monthItem.style.left = `${x}px`;
    monthItem.style.top = `${y}px`;
    monthItem.textContent = item.month;
    monthItem.setAttribute("data-index", index);
    monthItem.addEventListener("click", () => {
      document.querySelectorAll(".month-item").forEach(item => item.classList.remove("active"));
      monthItem.classList.add("active");
      renderFestivalContent(index);
    });
    monthCircle.appendChild(monthItem);
  });

  document.querySelector(".month-item[data-index='0']").classList.add("active");
  renderFestivalContent(0);
}

// Gọi lại hàm renderMonthCircle khi thay đổi kích thước cửa sổ
window.addEventListener("resize", renderMonthCircle);

function renderFestivalContent(index) {
  const festival = festivalData[index];
  festivalContent.innerHTML = `
    <h3>${festival.festival}</h3>
    <div class="row">
      ${festival.dishes.map(dish => `
        <div class="col-md-6 mb-3">
          <img src="${dish.img}" alt="${dish.name}" onerror="this.src='../img/fallback.jpg'">
          <h4>${dish.name}</h4>
          <p>${dish.desc}</p>
          <a href="${dish.link}" class="btn-view">TÌM HIỂU THÊM</a>
        </div>
      `).join("")}
    </div>
  `;
  festivalContent.classList.add("active");
}

renderMonthCircle();

// P3
const cultureData = [
  {
    name: "Bánh Chưng",
    img: "../img/khampha/banhchung.jpg",
    custom: "Bánh chưng thường được đặt trên bàn thờ tổ tiên trong ngày Tết, gói bằng lá dong và ăn cùng dưa hành. Gia đình quây quần quanh mâm cơm, dùng tay hoặc đũa để thưởng thức, thể hiện sự gắn kết.",
    blessing: "Ăn bánh chưng đầu năm mang ý nghĩa cầu mong một năm sung túc, đủ đầy, đất trời hòa hợp.",
    taboo: "Không đặt bánh chưng đã cắt lên bàn thờ, vì điều này tượng trưng cho sự thiếu trọn vẹn.",
    link: "#"
  },
  {
    name: "Thịt Kho Tàu",
    img: "../img/khampha/thitkho.jpg",
    custom: "Món ăn được bày trên mâm cỗ Tết miền Nam, thường ăn cùng cơm trắng và dưa giá. Gia đình ngồi quanh mâm tròn, chia sẻ món ăn để thể hiện sự đoàn viên.",
    blessing: "Cầu chúc một năm thịnh vượng, gia đình hạnh phúc, mọi sự tròn đầy như trứng trong món ăn.",
    taboo: "Tránh làm vỡ trứng trong món thịt kho, vì điều này được cho là mang lại xui xẻo.",
    link: "#"
  },
  {
    name: "Bánh Trôi",
    img: "../img/khampha/banhtroi.jpg",
    custom: "Bánh trôi được dâng cúng trong Tết Hàn Thực, ăn kèm nước đường gừng. Phong tục là cả gia đình cùng làm bánh, thể hiện lòng thành kính với tổ tiên.",
    blessing: "Ăn bánh trôi cầu mong sự thanh tịnh, nhẹ nhàng và may mắn trong cuộc sống.",
    taboo: "Không ăn bánh trôi quá nguội, vì điều này được cho là làm mất đi ý nghĩa thanh khiết của món ăn.",
    link: "#"
  },
  {
    name: "Bánh Trung Thu",
    img: "../img/khampha/banhtrungthu.jfif",
    custom: "Bánh trung thu được tặng và chia sẻ trong đêm rằm tháng Tám, thường ăn cùng trà xanh. Gia đình ngồi dưới ánh trăng, cắt bánh thành miếng nhỏ để mọi người cùng thưởng thức.",
    blessing: "Cầu mong sự đoàn viên, hạnh phúc và ánh sáng trăng rằm soi đường cho cả gia đình.",
    taboo: "Không cắt bánh trung thu trước khi cúng trăng, vì điều này bị coi là thiếu tôn kính.",
    link: "#"
  },
  {
    name: "Xôi Chè Chay",
    img: "../img/khampha/xoiche.jpg",
    custom: "Món xôi chè chay được dâng cúng trong lễ Vu Lan, ăn trong không khí trang nghiêm. Thường được bày trên mâm cao để thể hiện lòng thành kính với cha mẹ.",
    blessing: "Cầu mong sức khỏe và bình an cho cha mẹ, báo hiếu bằng lòng biết ơn sâu sắc.",
    taboo: "Không dùng nguyên liệu mặn trong xôi chè chay, để giữ sự thanh tịnh của lễ Vu Lan.",
    link: "#"
  }
];

const cultureContainer = document.getElementById("culture-container");

function renderCultureCards() {
  cultureContainer.innerHTML = cultureData.map(item => `
    <div class="flip-card">
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <img src="${item.img}" alt="${item.name}" onerror="this.src='../img/fallback.jpg'">
          <h3>${item.name}</h3>
        </div>
        <div class="flip-card-back">
          <h4>Phong Tục</h4>
          <p>${item.custom}</p>
          <h4>Lời Chúc</h4>
          <p>${item.blessing}</p>
          <h4>Kiêng Kỵ</h4>
          <p>${item.taboo}</p>
          <a href="${item.link}" class="btn-view">TÌM HIỂU THÊM</a>
        </div>
      </div>
    </div>
  `).join("");
}

renderCultureCards();

// P4 & P5: Combined Vietnamese Cuisine Data
const cuisineData = [
  {
    name: "Phở Bò",
    meaning: "Biểu tượng ẩm thực đường phố miền Bắc, thể hiện sự tinh tế trong nước dùng.",
    origin: "Hà Nội, xuất hiện từ đầu thế kỷ 20.",
    region: "Miền Bắc",
    occasion: "Hàng ngày",
    img: "../img/khampha/pho.jpg",
    video: "https://www.youtube.com/watch?v=example_phobo",
    dishType: "Món nước",
    placeType: "Truyền thống",
    location: "Phở Thìn Lò Đúc, 13 Lò Đúc, Hai Bà Trưng",
    desc: "Tô phở nước dùng trong veo, thơm lừng, ăn kèm rau sống. Quán nằm trong con hẻm nhỏ, mang đậm nét Hà Nội xưa, lý tưởng để chụp ảnh vintage.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Bánh Mì",
    meaning: "Biểu tượng của sự giao thoa văn hóa Việt - Pháp, đại diện cho ẩm thực đường phố.",
    origin: "Miền Nam, đặc biệt phổ biến ở Sài Gòn từ thế kỷ 20.",
    region: "Miền Nam",
    occasion: "Hàng ngày",
    img: "../img/khampha/banhmi.jfif",
    video: "",
    dishType: "Món khô",
    placeType: "Hiện đại",
    location: "Bánh Mì Huỳnh Hoa, 26 Lê Thị Riêng, Quận 1",
    desc: "Bánh mì kẹp pate thơm ngon, đầy ắp nhân. Quán có không gian hiện đại với ánh sáng tự nhiên, góc chụp ảnh cực chất.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Bún Bò Huế",
    meaning: "Thể hiện sự mạnh mẽ và tinh tế của ẩm thực cung đình Huế.",
    origin: "Miền Trung, bắt nguồn từ Huế, gắn với văn hóa cung đình.",
    region: "Miền Trung",
    occasion: "Hàng ngày",
    img: "../img/khampha/bunbo.jpg",
    video: "https://www.youtube.com/watch?v=example_bunbohue",
    dishType: "Món nước",
    placeType: "Truyền thống",
    location: "Quán Bà Tuyết, 47 Nguyễn Công Trứ",
    desc: "Bún bò nước lèo cay nồng, đậm đà. Quán nằm gần sông Hương, có góc chụp ảnh thơ mộng với background cầu Trường Tiền.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Chè Ba Màu",
    meaning: "Biểu tượng của sự tươi mát và sắc màu cuộc sống.",
    origin: "Miền Trung, phổ biến ở Đà Nẵng, thường xuất hiện trong các dịp tụ họp.",
    region: "Miền Trung",
    occasion: "Hàng ngày",
    img: "../img/khampha/che3mau.jpg",
    video: "",
    dishType: "Tráng miệng",
    placeType: "Hiện đại",
    location: "Chè Liên, 175 Hải Phòng, Hải Châu",
    desc: "Chè ba màu ngọt mát, đầy màu sắc. Quán có decor hiện đại với tường họa tiết, là điểm chụp ảnh yêu thích của giới trẻ.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Gỏi Cuốn",
    meaning: "Tượng trưng cho sự hài hòa của các nguyên liệu tươi ngon.",
    origin: "Miền Nam, đặc biệt phổ biến ở các tỉnh phía Nam.",
    region: "Miền Nam",
    occasion: "Hàng ngày",
    img: "../img/khampha/goicuonchay.jpg",
    video: "https://www.youtube.com/watch?v=example_goicuon",
    dishType: "Món chay",
    placeType: "View đẹp",
    location: "Nhà hàng Chay Veggie Castle, 23B Hàng Tre, Hoàn Kiếm",
    desc: "Gỏi cuốn chay tươi ngon, thanh nhẹ. Quán có view hồ Gươm, bàn ghế gỗ mộc mạc, lý tưởng để chụp ảnh bình yên.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Bánh Chưng",
    meaning: "Biểu tượng của đất, tượng trưng cho sự sung túc và đoàn viên.",
    origin: "Miền Bắc, gắn với truyền thuyết Lang Liêu thời Hùng Vương.",
    region: "Miền Bắc",
    occasion: "Lễ hội",
    img: "../img/khampha/banhchung.jpg",
    video: "https://www.youtube.com/watch?v=example_banhchung",
    dishType: "Món khô",
    placeType: "Truyền thống",
    location: "Chợ Đồng Xuân, Hoàn Kiếm",
    desc: "Bánh chưng truyền thống, gói bằng lá dong, ăn kèm dưa hành. Chợ Đồng Xuân là điểm đến lý tưởng để trải nghiệm văn hóa ẩm thực Tết.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Xôi Chè Chay",
    meaning: "Biểu tượng của sự thanh tịnh và lòng biết ơn.",
    origin: "Miền Bắc, gắn với lễ Vu Lan và các dịp cúng lễ.",
    region: "Miền Bắc",
    occasion: "Cúng lễ",
    img: "../img/khampha/xoiche.jpg",
    video: "",
    dishType: "Món chay",
    placeType: "Truyền thống",
    location: "Chùa Hương, Mỹ Đức",
    desc: "Xôi chè chay thanh tịnh, thường được dâng cúng. Chùa Hương mang không gian linh thiêng, lý tưởng cho ảnh check-in tâm linh.",
    detailsLink: "#",
    visitLink: "#"
  },
  {
    name: "Cơm Tấm Sườn Nướng",
    meaning: "Biểu tượng ẩm thực đường phố Sài Gòn, thể hiện sự gần gũi và phóng khoáng.",
    origin: "Miền Nam, phổ biến ở TP. Hồ Chí Minh từ thế kỷ 20.",
    region: "Miền Nam",
    occasion: "Hàng ngày",
    img: "../img/khampha/comtam.jpg",
    video: "",
    dishType: "Món khô",
    placeType: "View đẹp",
    location: "Cơm Tấm Cali, 179 Nguyễn Đình Chiểu, Quận 3",
    desc: "Cơm tấm với sườn nướng thơm lừng, ăn kèm nước mắm. Quán có sân thượng view thành phố, hoàn hảo cho ảnh check-in buổi tối.",
    detailsLink: "#",
    visitLink: "#"
  }
];

const cuisineGrid = document.getElementById("cuisine-grid");
const cuisineSearchInput = document.getElementById("cuisineSearchInput");
const cuisineSearchBtn = document.getElementById("cuisineSearchBtn");
const regionFilter = document.getElementById("region-filter");
const occasionFilter = document.getElementById("occasion-filter");
const dishTypeFilter = document.getElementById("dish-type-filter");
const placeTypeFilter = document.getElementById("place-type-filter");

function renderCuisineCards(data) {
  cuisineGrid.innerHTML = data.length ? data.map(item => `
    <div class="cuisine-card">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='../img/fallback.jpg'">
      <div class="cuisine-card-content">
        <h3>${item.name}</h3>
        <p><strong>Ý nghĩa:</strong> ${item.meaning}</p>
        <p class="meta"><strong>Nguồn gốc:</strong> ${item.origin}</p>
        <p class="meta"><strong>Vùng miền:</strong> ${item.region} | <strong>Dịp ăn:</strong> ${item.occasion}</p>
        ${item.location ? `<p class="location"><i class="fas fa-map-marker-alt"></i> ${item.location}</p>` : ""}
        <p>${item.desc}</p>
        ${item.video ? `<a href="${item.video}" class="video-link" target="_blank"><i class="fas fa-video"></i> Xem video chế biến</a>` : ""}
        <a href="${item.detailsLink}" class="btn-details">CHI TIẾT</a>
        ${item.location ? `<a href="${item.visitLink}" class="btn-visit">GHÉ THĂM</a>` : ""}
      </div>
    </div>
  `).join("") : `<p style="color: #666; font-size: 16px;">Không tìm thấy món ăn hoặc địa điểm phù hợp.</p>`;
}

function filterCuisineCards() {
  const query = cuisineSearchInput.value.trim().toLowerCase();
  const region = regionFilter.value;
  const occasion = occasionFilter.value;
  const dishType = dishTypeFilter.value;
  const placeType = placeTypeFilter.value;

  const filteredData = cuisineData.filter(item => 
    (item.name.toLowerCase().includes(query) || 
     item.meaning.toLowerCase().includes(query) || 
     item.origin.toLowerCase().includes(query) || 
     (item.desc && item.desc.toLowerCase().includes(query))) &&
    (region === "all" || item.region === region) &&
    (occasion === "all" || item.occasion === occasion) &&
    (dishType === "all" || !item.dishType || item.dishType === dishType) &&
    (placeType === "all" || !item.placeType || item.placeType === placeType)
  );

  renderCuisineCards(filteredData);
}

cuisineSearchInput.addEventListener("input", filterCuisineCards);
cuisineSearchBtn.addEventListener("click", filterCuisineCards);
cuisineSearchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") filterCuisineCards();
});
regionFilter.addEventListener("change", filterCuisineCards);
occasionFilter.addEventListener("change", filterCuisineCards);
dishTypeFilter.addEventListener("change", filterCuisineCards);
placeTypeFilter.addEventListener("change", filterCuisineCards);

renderCuisineCards(cuisineData);

// P6
const spiceData = [
  {
    name: "Nước Mắm",
    img: "../img/khampha/nuocmam.jpg",
    origin: "Phú Quốc, Nha Trang, nổi tiếng với quy trình ủ cá cơm truyền thống.",
    usage: "Dùng làm nước chấm, gia vị nêm nếm cho phở, bún bò, gỏi cuốn.",
    aroma: "Hương thơm đậm đà, mặn mà, gợi lên hình ảnh biển cả.",
    dishes: ["Phở", "Bún Bò Huế", "Gỏi Cuốn"],
    relatedRecipes: ["Phở Bò", "Gỏi Cuốn", "Cơm Tấm"]
  },
  {
    name: "Sả",
    img: "../img/khampha/sa.jfif",
    origin: "Trồng phổ biến ở miền Trung và Nam, đặc biệt ở Huế.",
    usage: "Dùng để ướp thịt, phi thơm, hoặc nấu nước lèo cho các món lẩu.",
    aroma: "Hương thơm nồng nàn, tươi mát, như làn gió đồng quê.",
    dishes: ["Gà Nướng Sả", "Lẩu Thái", "Bún Bò Huế"],
    relatedRecipes: ["Gà Nướng Sả", "Bún Bò Huế"]
  },
  {
    name: "Lá Chanh",
    img: "../img/khampha/lachanh.png",
    origin: "Phổ biến ở khắp Việt Nam, thường trồng trong vườn nhà.",
    usage: "Thái nhỏ để rắc lên món ăn hoặc ướp thịt, cá, tạo mùi thơm đặc trưng.",
    aroma: "Hương thơm thanh mát, dịu nhẹ, gợi cảm giác gần gũi thiên nhiên.",
    dishes: ["Gỏi Gà", "Cá Nướng", "Bánh Xèo"],
    relatedRecipes: ["Gỏi Gà", "Bánh Xèo"]
  },
  {
    name: "Ớt",
    img: "../img/khampha/ot.jpg",
    origin: "Trồng nhiều ở miền Trung, đặc biệt là Quảng Ngãi, Huế.",
    usage: "Làm gia vị cay cho nước chấm, món xào, hoặc muối ớt ăn kèm trái cây.",
    aroma: "Hương cay nồng, kích thích vị giác, như ngọn lửa nhỏ trong món ăn.",
    dishes: ["Bún Bò Huế", "Muối Ớt", "Phở"],
    relatedRecipes: ["Bún Bò Huế", "Muối Ớt Xanh"]
  },
  {
    name: "Rau Thơm",
    img: "../img/khampha/rauthom.jfif",
    origin: "Khắp Việt Nam, từ vườn nhà đến chợ quê.",
    usage: "Ăn kèm phở, bún, gỏi cuốn, hoặc dùng để trang trí món ăn.",
    aroma: "Hương thơm tươi mát, hòa quyện, như hơi thở của đồng quê.",
    dishes: ["Phở", "Gỏi Cuốn", "Bún Chả"],
    relatedRecipes: ["Phở Bò", "Gỏi Cuốn"]
  }
];

const spiceGrid = document.getElementById("spice-grid");
const recipeIngredients = document.getElementById("recipe-ingredients");
const generateRecipeBtn = document.getElementById("generate-recipe");
const recipeResult = document.getElementById("recipe-result");
const spiceModal = document.getElementById("spice-modal");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

function renderSpiceCards() {
  spiceGrid.innerHTML = spiceData.map(item => `
    <div class="spice-card" data-spice="${item.name}">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='../img/fallback.jpg'">
      <div class="spice-card-content">
        <h3>${item.name}</h3>
        <p>${item.aroma}</p>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".spice-card").forEach(card => {
    card.addEventListener("click", () => {
      const spiceName = card.getAttribute("data-spice");
      const spice = spiceData.find(item => item.name === spiceName);
      modalContent.innerHTML = `
        <img src="${spice.img}" alt="${spice.name}" onerror="this.src='../img/fallback.jpg'">
        <h3>${spice.name}</h3>
        <p><strong>Nguồn gốc:</strong> ${spice.origin}</p>
        <p><strong>Cách sử dụng:</strong> ${spice.usage}</p>
        <p class="aroma-note"><strong>Hương vị:</strong> ${spice.aroma}</p>
        <p class="dishes-list"><strong>Món ăn tiêu biểu:</strong> ${spice.dishes.join(", ")}</p>
      `;
      spiceModal.style.display = "flex";
    });
  });
}

function renderRecipeIngredients() {
  recipeIngredients.innerHTML = spiceData.map(item => `
    <span class="recipe-ingredient" data-spice="${item.name}">${item.name}</span>
  `).join("");

  document.querySelectorAll(".recipe-ingredient").forEach(ingredient => {
    ingredient.addEventListener("click", () => {
      ingredient.classList.toggle("selected");
    });
  });
}

function generateRecipe() {
  const selectedIngredients = Array.from(document.querySelectorAll(".recipe-ingredient.selected"))
    .map(ing => ing.getAttribute("data-spice"));
  
  if (selectedIngredients.length === 0) {
    recipeResult.innerHTML = `<p>Vui lòng chọn ít nhất một nguyên liệu!</p>`;
    return;
  }

  let suggestedDishes = [];
  spiceData.forEach(spice => {
    if (selectedIngredients.includes(spice.name)) {
      suggestedDishes = [...new Set([...suggestedDishes, ...spice.relatedRecipes])];
    }
  });

  if (suggestedDishes.length > 0) {
    recipeResult.innerHTML = `
      <p><strong>Gợi ý món ăn:</strong> ${suggestedDishes.join(", ")}</p>
      <p>Thử kết hợp ${selectedIngredients.join(", ")} để tạo nên những món ăn đậm chất Việt!</p>
    `;
  } else {
    recipeResult.innerHTML = `<p>Không tìm thấy món ăn phù hợp với tổ hợp nguyên liệu này.</p>`;
  }
}

closeModal.addEventListener("click", () => {
  spiceModal.style.display = "none";
});

spiceModal.addEventListener("click", (e) => {
  if (e.target === spiceModal) {
    spiceModal.style.display = "none";
  }
});

generateRecipeBtn.addEventListener("click", generateRecipe);

renderSpiceCards();
renderRecipeIngredients();

// P7
const eraData = [
  {
    era: "Thời Hùng Vương (Trước 258 TCN)",
    img: "../img/khampha/hungvuong.jpg",
    context: "Thời Hùng Vương, ẩm thực Việt Nam gắn liền với nông nghiệp lúa nước. Các món ăn đơn giản nhưng mang ý nghĩa tâm linh, như bánh chưng để cúng tổ tiên.",
    dishes: [
      {
        name: "Bánh Chưng",
        img: "../img/khampha/banhchung.jpg",
        desc: "Bánh chưng được làm từ gạo nếp, đậu xanh, thịt lợn, gói trong lá dong, tượng trưng cho đất và lòng biết ơn tổ tiên.",
        recipe: [
          "Ngâm gạo nếp và đậu xanh qua đêm.",
          "Chuẩn bị thịt lợn ướp muối, tiêu.",
          "Gói bánh bằng lá dong, buộc chặt, luộc 10-12 giờ.",
          "Thưởng thức kèm dưa hành."
        ],
        yearRange: [0, 258]
      }
    ]
  },
  {
    era: "Thời Lý (1010-1225)",
    img: "../img/khampha/ly.jpg",
    context: "Thời Lý, ẩm thực bắt đầu tinh tế hơn với các món ăn phục vụ trong cung đình và các phiên chợ sầm uất ở Thăng Long.",
    dishes: [
      {
        name: "Bánh Cuốn",
        img: "../img/khampha/banhcuon.jpg",
        desc: "Bánh cuốn mỏng nhẹ với nhân thịt băm và mộc nhĩ, ăn kèm nước chấm, phổ biến ở các phiên chợ thời Lý.",
        recipe: [
          "Pha bột gạo với nước, tráng mỏng trên nồi hấp.",
          "Chuẩn bị nhân từ thịt lợn băm, mộc nhĩ, hành phi.",
          "Cuốn bánh, rắc hành phi, chấm nước mắm.",
          "Ăn kèm chả quế."
        ],
        yearRange: [1010, 1225]
      }
    ]
  },
  {
    era: "Thời Nguyễn (1802-1945)",
    img: "../img/khampha/nguyen.jpg",
    context: "Thời Nguyễn, ẩm thực cung đình Huế phát triển rực rỡ với các món chè và món ăn tinh xảo, thể hiện sự cầu kỳ của hoàng gia.",
    dishes: [
      {
        name: "Chè Cung Đình Huế",
        img: "../img/khampha/checungdinh.jpg",
        desc: "Chè cung đình với đậu xanh, hạt sen, và nước cốt dừa, được trang trí cầu kỳ, là món tráng miệng yêu thích của vua chúa.",
        recipe: [
          "Nấu đậu xanh và hạt sen đến khi mềm.",
          "Thêm đường và nước cốt dừa, khuấy đều.",
          "Trang trí với lá dứa hoặc hoa nhài.",
          "Dọn ra bát nhỏ, dùng lạnh."
        ],
        yearRange: [1802, 1945]
      }
    ]
  },
  {
    era: "Thời Hiện Đại (1945-Nay)",
    img: "../img/khampha/morden.jpg",
    context: "Thời hiện đại, ẩm thực Việt Nam kết hợp truyền thống và hiện đại, với các món ăn đường phố như bánh mì và phở trở thành biểu tượng toàn cầu.",
    dishes: [
      {
        name: "Bánh Mì",
        img: "../img/khampha/banhmi.jfif",
        desc: "Bánh mì kẹp pate, thịt, rau, và nước sốt, là món ăn đường phố nổi tiếng, phản ánh sự giao thoa văn hóa.",
        recipe: [
          'Nướng bánh mì giòn, phết pate.',
          'Thêm thịt nguội, dưa leo, rau mùi, ớt.',
          'Rưới nước sốt mayonnaise hoặc nước mắm.',
          'Dọn kèm dưa chua.'
        ],
        yearRange: [1945, 2025]
      }
    ]
  }
];

const timeline = document.getElementById("timeline");
const eraDetails = document.getElementById("era-details");

function renderTimeline() {
  timeline.innerHTML = eraData.map((item, index) => `
    <div class="timeline-item ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${item.img}" alt="${item.era}" onerror="this.src='../img/fallback.jpg'">
      <span>${item.era}</span>
    </div>
  `).join("");

  document.querySelectorAll(".timeline-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".timeline-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      renderEraDetails(item.getAttribute("data-index"));
    });
  });

  renderEraDetails(0);
}

function renderEraDetails(index) {
  const era = eraData[index];
  eraDetails.innerHTML = `
    <h3>${era.era}</h3>
    <p>${era.context}</p>
    <div class="row">
      ${era.dishes.map(dish => `
        <div class="col-md-6 dish-item">
          <img src="${dish.img}" alt="${dish.name}" onerror="this.src='../img/fallback.jpg'">
          <div class="history-stamp"></div>
          <h4>${dish.name}</h4>
          <p>${dish.desc}</p>
          <div class="recipe-steps">
            <strong>Công thức cổ:</strong>
            <ol>
              ${dish.recipe.map(step => `<li>${step}</li>`).join("")}
            </ol>
          </div>
          <button class="btn-cook" onclick="tryCooking('${dish.name}')">Thử Nấu Món Này</button>
        </div>
      `).join("")}
    </div>
  `;
  eraDetails.classList.add("active");
}

function tryCooking(dishName) {
  alert(`Bạn đã chọn thử nấu món ${dishName}! Hãy làm theo công thức cổ và chia sẻ trải nghiệm của bạn!`);
}

renderTimeline();