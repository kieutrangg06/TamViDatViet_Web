// Hero Section
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, 5000);
    showSlide(currentSlide);
});

// Food Map Section
document.addEventListener('DOMContentLoaded', () => {
    const map = L.map('map-container').setView([16.0544, 108.2022], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);

    const restaurants = [
        {
            lat: 16.0678, lng: 108.224, title: 'Mì Quảng Bà Mua', type: 'monchinh', price: 'binhdan',
            info: '123 Lê Duẩn, Hải Châu', hours: '7:00 - 22:00', phone: '0905 123 456', rating: 4.5,
            image: '../img/trangchu/mientrung/danang/miquang.jfif'
        },
        {
            lat: 16.0478, lng: 108.245, title: 'Hải sản Bé Mặn', type: 'haisan', price: 'trungcap',
            info: '45 Võ Nguyên Giáp, Mỹ Khê', hours: '10:00 - 23:00', phone: '0935 987 654', rating: 4.8,
            image: '../img/trangchu/mientrung/danang/haisan.jfif'
        },
        {
            lat: 16.0598, lng: 108.210, title: 'Bánh tráng cô Hạnh', type: 'anvat', price: 'binhdan',
            info: '78 Nguyễn Văn Linh, Hải Châu', hours: '15:00 - 22:00', phone: '0912 345 678', rating: 4.2,
            image: '../img/trangchu/mientrung/danang/banhtrang.jfif'
        },
        {
            lat: 16.0401, lng: 108.230, title: 'Trà sữa Nhà Làm', type: 'douong', price: 'binhdan',
            info: '12 Trần Phú, Sông Hàn', hours: '9:00 - 23:00', phone: '0906 789 123', rating: 4.0,
            image: '../img/trangchu/mientrung/danang/trasua.jfif'
        }
    ];

    const markers = [];
    restaurants.forEach(restaurant => {
        const marker = L.marker([restaurant.lat, restaurant.lng], {
            icon: L.icon({
                iconUrl: getMarkerIcon(restaurant.type),
                iconSize: [32, 32],
                iconAnchor: [16, 32],
                popupAnchor: [0, -32]
            })
        }).addTo(map);

        marker.bindPopup(`
            <div>
                <img src="${restaurant.image}" alt="${restaurant.title}">
                <h5>${restaurant.title}</h5>
                <p><i class="fas fa-map-marker-alt"></i> ${restaurant.info}</p>
                <p><i class="fas fa-clock"></i> ${restaurant.hours}</p>
                <p><i class="fas fa-phone"></i> ${restaurant.phone}</p>
                <p class="rating"><i class="fas fa-star"></i> ${restaurant.rating}</p>
                <a href="#" style="color: #2E8B57; text-decoration: none;">Đặt bàn</a>
            </div>
        `);

        marker.type = restaurant.type;
        marker.price = restaurant.price;
        markers.push(marker);
    });

    const filterButtons = document.querySelectorAll('.filter-btn');
    const priceFilter = document.getElementById('price-filter');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterMarkers();
        });
    });

    priceFilter.addEventListener('change', filterMarkers);

    function filterMarkers() {
        const typeFilter = document.querySelector('.filter-btn.active').getAttribute('data-type');
        const priceFilterValue = priceFilter.value;

        markers.forEach(marker => {
            const typeMatch = typeFilter === 'all' || marker.type === typeFilter;
            const priceMatch = priceFilterValue === 'all' || marker.price === priceFilterValue;
            if (typeMatch && priceMatch) {
                marker.addTo(map);
            } else {
                map.removeLayer(marker);
            }
        });
    }

    document.getElementById('find-near-me').addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const userPos = [position.coords.latitude, position.coords.longitude];
                map.setView(userPos, 15);
                L.marker(userPos, {
                    icon: L.icon({
                        iconUrl: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                        iconSize: [32, 32],
                        iconAnchor: [16, 32],
                        popupAnchor: [0, -32]
                    })
                }).addTo(map).bindPopup('Vị trí của bạn').openPopup();
            }, () => {
                alert('Không thể lấy vị trí của bạn. Vui lòng thử lại.');
            });
        } else {
            alert('Trình duyệt của bạn không hỗ trợ định vị.');
        }
    });

    function getMarkerIcon(type) {
        const icons = {
            monchinh: '../img/trangchu/mientrung/danang/icons8-noodle-20.png',
            haisan: '../img/trangchu/mientrung/danang/icons8-shrimp-19.png',
            anvat: 'https://img.icons8.com/color/48/000000/pizza.png',
            douong: '../img/trangchu/mientrung/danang/icons8-bubble-tea-20.png'
        };
        return icons[type] || '../img/trangchu/mientrung/danang/icons8-dead-food-20.png';
    }
});

// Food Specialties Section
document.addEventListener('DOMContentLoaded', () => {
    const foodList = document.getElementById('food-list');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const spicyFilter = document.getElementById('spicy-filter');
    const suitableFilter = document.getElementById('suitable-filter');
    const randomBtn = document.querySelector('.random-btn');
    const recipeModal = new bootstrap.Modal(document.getElementById('recipeModal'));
    const recipeModalLabel = document.getElementById('recipeModalLabel');
    const recipeModalBody = document.querySelector('#recipeModal .modal-body');

    const foods = [
        {
            title: 'Mì Quảng',
            type: 'man',
            spicy: 'khongcay',
            suitable: 'giadinh',
            description: 'Sợi mì dai, nước dùng đậm đà, topping tôm, thịt, đậu phộng rang.',
            image: '../img/trangchu/mientrung/danang/miquang.jfif',
            details: `
                <img src="../img/trangchu/mientrung/danang/miquang.jfif" alt="Mì Quảng">
                <h6>Giới thiệu Mì Quảng</h6>
                <p>Mì Quảng là món ăn biểu tượng của Đà Nẵng, nổi bật với sợi mì dai mềm, nước dùng đậm đà và hương vị hài hòa từ tôm, thịt heo, đậu phộng rang và rau sống.</p>
                <h6>Nguyên liệu:</h6>
                <ul>
                    <li>Sợi mì Quảng: 500g</li>
                    <li>Tôm tươi: 200g</li>
                    <li>Thịt heo: 200g</li>
                    <li>Đậu phộng rang: 50g</li>
                    <li>Rau sống, hành lá, nước mắm, ớt</li>
                </ul>
                <h6>Cách làm:</h6>
                <ol>
                    <li>Luộc sợi mì đến khi dai mềm, để ráo.</li>
                    <li>Nấu nước dùng với xương heo, thêm tôm và thịt heo thái lát.</li>
                    <li>Cho mì vào tô, thêm topping, rắc đậu phộng và rau sống.</li>
                    <li>Chan nước dùng nóng, thưởng thức với nước mắm ớt.</li>
                </ol>
                <h6>Mẹo:</h6>
                <ul>
                    <li>Chan ít nước dùng để giữ độ đậm đà.</li>
                    <li>Thêm một ít dầu điều để tăng màu sắc hấp dẫn.</li>
                </ul>
            `
        },
        {
            title: 'Bánh tráng cuốn thịt heo',
            type: 'man',
            spicy: 'cay',
            suitable: 'banbe',
            description: 'Thịt heo luộc mềm, rau sống tươi, chấm mắm nêm cay.',
            image: '../img/trangchu/mientrung/danang/banhtrangcuonthitheo.jfif',
            details: `
                <img src="../img/trangchu/mientrung/danang/banhtrangcuonthitheo.jfif" alt="Bánh tráng cuốn thịt heo">
                <h6>Giới thiệu Bánh tráng cuốn thịt heo</h6>
                <p>Món ăn dân dã với thịt heo luộc mềm, rau sống tươi ngon, cuốn trong bánh tráng mỏng, chấm mắm nêm đậm đà, cay nồng.</p>
                <h6>Nguyên liệu:</h6>
                <ul>
                    <li>Bánh tráng: 10 cái</li>
                    <li>Thịt heo ba chỉ: 300g</li>
                    <li>Rau sống: xà lách, húng quế, diếp cá</li>
                    <li>Mắm nêm, ớt, tỏi, chanh</li>
                </ul>
                <h6>Cách làm:</h6>
                <ol>
                    <li>Luộc thịt heo, thái lát mỏng.</li>
                    <li>Chuẩn bị rau sống: xà lách, húng quế, diếp cá.</li>
                    <li>Nhúng bánh tráng vào nước, đặt thịt và rau lên, cuốn chặt.</li>
                    <li>Chấm mắm nêm pha ớt, thưởng thức.</li>
                </ol>
                <h6>Mẹo:</h6>
                <ul>
                    <li>Chọn thịt heo ba chỉ có lớp mỡ mỏng để không ngán.</li>
                    <li>Pha mắm nêm với tỏi, ớt, chanh để tăng hương vị.</li>
                </ul>
            `
        },
        {
            title: 'Hải sản nướng',
            type: 'man',
            spicy: 'cay',
            suitable: 'capdoi',
            description: 'Tôm, mực, cá tươi nướng trên than hoa, ăn kèm muối ớt xanh.',
            image: '../img/trangchu/mientrung/danang/haisan.jfif',
            details: `
                <img src="../img/trangchu/mientrung/danang/haisan.jfif" alt="Hải sản nướng">
                <h6>Giới thiệu Hải sản nướng</h6>
                <p>Hải sản nướng Đà Nẵng nổi tiếng với độ tươi ngon, mùi thơm từ than hoa và vị cay nồng của muối ớt xanh, rất hợp cho các buổi tối lãng mạn.</p>
                <h6>Nguyên liệu:</h6>
                <ul>
                    <li>Tôm sú: 300g</li>
                    <li>Mực tươi: 300g</li>
                    <li>Cá: 1 con (khoảng 500g)</li>
                    <li>Muối ớt xanh, dầu ăn, chanh, tỏi</li>
                </ul>
                <h6>Cách làm:</h6>
                <ol>
                    <li>Rửa sạch hải sản, ướp với muối, tiêu, dầu ăn.</li>
                    <li>Nướng trên than hoa đến khi vàng thơm.</li>
                    <li>Pha muối ớt xanh với chanh, tỏi.</li>
                    <li>Thưởng thức hải sản nóng kèm muối ớt.</li>
                </ol>
                <h6>Mẹo:</h6>
                <ul>
                    <li>Chọn hải sản tươi sống để giữ độ ngọt.</li>
                    <li>Nướng trên than hoa đỏ để có mùi thơm đặc trưng.</li>
                </ul>
            `
        },
        {
            title: 'Bánh xèo Đà Nẵng',
            type: 'anvat',
            spicy: 'cay',
            suitable: 'banbe',
            description: 'Vỏ giòn, nhân tôm, giá, chấm nước mắm chua ngọt.',
            image: '../img/trangchu/mientrung/danang/banhxeo.jfif',
            details: `
                <img src="../img/trangchu/mientrung/danang/banhxeo.jfif" alt="Bánh xèo">
                <h6>Giới thiệu Bánh xèo Đà Nẵng</h6>
                <p>Bánh xèo Đà Nẵng nổi tiếng với lớp vỏ giòn tan, nhân tôm và giá đỗ tươi, ăn kèm rau sống và nước mắm chua ngọt, rất hợp cho các buổi tụ họp bạn bè.</p>
                <h6>Nguyên liệu:</h6>
                <ul>
                    <li>Bột gạo: 200g</li>
                    <li>Tôm tươi: 200g</li>
                    <li>Giá đỗ: 100g</li>
                    <li>Nước mắm, chanh, ớt, đường, tỏi</li>
                    <li>Bột nghệ, hành lá</li>
                </ul>
                <h6>Cách làm:</h6>
                <ol>
                    <li>Pha bột gạo với nước, thêm bột nghệ cho màu vàng.</li>
                    <li>Đun nóng chảo, đổ bột, thêm tôm và giá đỗ.</li>
                    <li>Chiên đến khi vỏ giòn, gấp đôi bánh.</li>
                    <li>Chấm nước mắm chua ngọt, thưởng thức.</li>
                </ol>
                <h6>Mẹo:</h6>
                <ul>
                    <li>Thêm ít bia vào bột để bánh giòn hơn.</li>
                    <li>Chảo nóng đều giúp bánh không dính và giòn đều.</li>
                </ul>
            `
        },
        {
            title: 'Chè sầu riêng',
            type: 'ngot',
            spicy: 'khongcay',
            suitable: 'capdoi',
            description: 'Thơm lừng, béo ngậy, đặc biệt ở chợ Cồn.',
            image: '../img/trangchu/mientrung/danang/chesau.jfif',
            details: `
                <img src="../img/trangchu/mientrung/danang/chesau.jfif" alt="Chè sầu riêng">
                <h6>Giới thiệu Chè sầu riêng</h6>
                <p>Chè sầu riêng là món tráng miệng đặc trưng của Đà Nẵng, với hương vị béo ngậy, thơm lừng, rất được yêu thích tại chợ Cồn.</p>
                <h6>Nguyên liệu:</h6>
                <ul>
                    <li>Sầu riêng: 200g</li>
                    <li>Nước cốt dừa: 200ml</li>
                    <li>Đường: 50g</li>
                    <li>Đá bào, dừa khô</li>
                </ul>
                <h6>Cách làm:</h6>
                <ol>
                    <li>Xay nhuyễn sầu riêng với nước cốt dừa và đường.</li>
                    <li>Thêm đá bào vào ly, đổ hỗn hợp sầu riêng lên.</li>
                    <li>Rắc dừa khô, thưởng thức lạnh.</li>
                </ol>
                <h6>Mẹo:</h6>
                <ul>
                    <li>Chọn sầu riêng chín tự nhiên để có hương vị thơm nhất.</li>
                    <li>Thêm ít sữa đặc để tăng độ ngọt béo.</li>
                </ul>
            `
        }
    ];

    function renderFoods(filteredFoods) {
        foodList.innerHTML = ''; // Xóa nội dung cũ
        filteredFoods.forEach(food => {
            const card = document.createElement('div');
            card.className = 'col-lg-4 col-md-6 col-sm-12';
            card.innerHTML = `
                <div class="food-card" data-type="${food.type}" data-spicy="${food.spicy}" data-suitable="${food.suitable}">
                    <img src="${food.image}" alt="${food.title}">
                    <div class="food-card-body">
                        <h5 class="food-card-title">${food.title}</h5>
                        <p class="food-card-description">${food.description}</p>
                        <div class="food-card-buttons">
                            <button class="explore-btn" data-details="${encodeURIComponent(food.details)}" data-title="${food.title}">Khám phá</button>
                            <a href="#food-map">Tìm quán</a>
                        </div>
                    </div>
                </div>
            `;
            foodList.appendChild(card);
        });

        // Thêm sự kiện cho nút "Khám phá"
        document.querySelectorAll('.explore-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                recipeModalLabel.textContent = decodeURIComponent(btn.getAttribute('data-title'));
                recipeModalBody.innerHTML = decodeURIComponent(btn.getAttribute('data-details'));
                recipeModal.show(); // Hiển thị modal
            });
        });
    }

    renderFoods(foods);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterFoods();
        });
    });

    spicyFilter.addEventListener('change', filterFoods);
    suitableFilter.addEventListener('change', filterFoods);

    function filterFoods() {
        const typeFilter = document.querySelector('.filter-btn.active').getAttribute('data-type');
        const spicyFilterValue = spicyFilter.value;
        const suitableFilterValue = suitableFilter.value;

        const filteredFoods = foods.filter(food => {
            const typeMatch = typeFilter === 'all' || food.type === typeFilter;
            const spicyMatch = spicyFilterValue === 'all' || food.spicy === spicyFilterValue;
            const suitableMatch = suitableFilterValue === 'all' || food.suitable === suitableFilterValue;
            return typeMatch && spicyMatch && suitableMatch;
        });

        renderFoods(filteredFoods);
    }

    randomBtn.addEventListener('click', () => {
        const randomFood = foods[Math.floor(Math.random() * foods.length)];
        renderFoods([randomFood]);
    });
});

// Market Stories Section
document.addEventListener('DOMContentLoaded', () => {
    const timelineContainer = document.querySelector('.timeline-container');
    const leftBtn = document.querySelector('.nav-btn.left');
    const rightBtn = document.querySelector('.nav-btn.right');

    leftBtn.addEventListener('click', () => {
        timelineContainer.scrollBy({ left: -320, behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
        timelineContainer.scrollBy({ left: 320, behavior: 'smooth' });
    });
});

// Street Food Section
document.addEventListener('DOMContentLoaded', () => {
    new bootstrap.Carousel(document.getElementById('streetFoodCarousel'), {
        interval: 5000,
        ride: 'carousel'
    });
});

// Food Events Section
document.addEventListener('DOMContentLoaded', () => {
    const eventList = document.getElementById('event-list');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const typeFilter = document.getElementById('type-filter');

    const events = [
        {
            title: 'Lễ hội Ẩm thực Biển Đà Nẵng',
            month: '4',
            type: 'lehoi',
            date: '16-20/04/2025',
            location: 'Biển Mỹ Khê, Đà Nẵng',
            description: 'Các gian hàng hải sản tươi ngon, thi nấu ăn, và biểu diễn văn nghệ bên bờ biển.',
            image: '../img/trangchu/mientrung/danang/lehoi.jpg',
            registerLink: 'https://danangfantasticity.com',
            calendar: {
                title: 'Lễ hội Ẩm thực Biển Đà Nẵng 2025',
                start: '2025-04-16',
                end: '2025-04-21',
                location: 'Biển Mỹ Khê, Đà Nẵng'
            }
        },
        {
            title: 'Chợ đêm Helio',
            month: '6',
            type: 'lehoi',
            date: '01-30/06/2025',
            location: 'Helio Center, 2/9 Street, Đà Nẵng',
            description: 'Thiên đường ăn uống với hơn 100 món ăn đường phố, từ bánh tráng nướng đến trà sữa.',
            image: '../img/trangchu/mientrung/danang/chodem.jfif',
            registerLink: '',
            calendar: {
                title: 'Chợ đêm Helio 2025',
                start: '2025-06-01',
                end: '2025-07-01',
                location: 'Helio Center, 2/9 Street, Đà Nẵng'
            }
        },
        {
            title: 'Cuộc thi Mì Quảng Ngon',
            month: '3',
            type: 'thinauan',
            date: '29/03/2025',
            location: 'Công viên Biển Đông, Đà Nẵng',
            description: 'Các đầu bếp tranh tài với món mì Quảng truyền thống, thưởng thức miễn phí.',
            image: '../img/trangchu/mientrung/danang/cuocthi.jpg',
            registerLink: 'https://danangfantasticity.com',
            calendar: {
                title: 'Cuộc thi Mì Quảng Ngon 2025',
                start: '2025-03-29',
                end: '2025-03-30',
                location: 'Công viên Biển Đông, Đà Nẵng'
            }
        }
    ];

    function renderEvents(filteredEvents) {
        eventList.innerHTML = '';
        filteredEvents.forEach(event => {
            const card = document.createElement('div');
            card.className = 'col-lg-4 col-md-6 col-sm-12';
            card.innerHTML = `
                <div class="event-card" data-month="${event.month}" data-type="${event.type}">
                    <img src="${event.image}" alt="${event.title}">
                    <div class="event-card-body">
                        <h5 class="event-card-title">${event.title}</h5>
                        <p class="event-card-details"><i class="fas fa-calendar-alt"></i> ${event.date}</p>
                        <p class="event-card-details"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                        <p class="event-card-description">${event.description}</p>
                        <div class="event-card-buttons">
                            ${event.registerLink ? `<a href="${event.registerLink}" target="_blank">Đăng ký tham gia</a>` : ''}
                            <button class="calendar-btn" data-calendar='${JSON.stringify(event.calendar)}'>Thêm vào lịch</button>
                        </div>
                    </div>
                </div>
            `;
            eventList.appendChild(card);
        });

        document.querySelectorAll('.calendar-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const calendarData = JSON.parse(btn.getAttribute('data-calendar'));
                const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calendarData.title)}&dates=${calendarData.start.replace(/-/g, '')}/${calendarData.end.replace(/-/g, '')}&location=${encodeURIComponent(calendarData.location)}&sf=true&output=xml`;
                window.open(calendarUrl, '_blank');
            });
        });
    }

    renderEvents(events);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterEvents();
        });
    });

    typeFilter.addEventListener('change', filterEvents);

    function filterEvents() {
        const monthFilter = document.querySelector('.filter-btn.active').getAttribute('data-month');
        const typeFilterValue = typeFilter.value;

        const filteredEvents = events.filter(event => {
            const monthMatch = monthFilter === 'all' || event.month === monthFilter;
            const typeMatch = typeFilterValue === 'all' || event.type === typeFilterValue;
            return monthMatch && typeMatch;
        });

        renderEvents(filteredEvents);
    }
});

// Cooking Videos Section
document.addEventListener('DOMContentLoaded', () => {
    const playPauseBtn = document.getElementById('play-pause-btn');
    let player;

    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = function () {
        player = new YT.Player('main-video', {
            events: {
                'onStateChange': onPlayerStateChange
            }
        });
    };

    function onPlayerStateChange(event) {
        playPauseBtn.innerHTML = event.data === YT.PlayerState.PLAYING
            ? '<i class="fas fa-pause"></i>'
            : '<i class="fas fa-play"></i>';
    }

    playPauseBtn.addEventListener('click', () => {
        if (player.getPlayerState() === YT.PlayerState.PLAYING) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
    });
});

// Share Food Section
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.photo-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            const rect = card.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    const shareForm = document.getElementById('share-form');
    shareForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const instagramName = document.getElementById('instagram-name').value;
        const foodName = document.getElementById('food-name').value;
        const caption = document.getElementById('caption').value;
        const foodImage = document.getElementById('food-image').files[0];

        console.log({
            instagramName,
            foodName,
            caption,
            foodImage: foodImage ? foodImage.name : null
        });

        alert('Cảm ơn bạn đã chia sẻ! Ảnh của bạn sẽ được duyệt trước khi đăng.');
        bootstrap.Modal.getInstance(document.getElementById('shareModal')).hide();
        shareForm.reset();
    });
});

// Food Tours Section
document.addEventListener('DOMContentLoaded', () => {
    const tourList = document.getElementById('tour-list');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const priceFilter = document.getElementById('price-filter');
    const typeFilter = document.getElementById('type-filter');

    const tours = [
        {
            title: 'Tour chợ Cồn buổi sáng',
            time: 'sang',
            price: 'binhdan',
            type: 'anvat',
            duration: '8:00 - 11:00',
            cost: '350,000 VNĐ/người',
            description: 'Thưởng thức bánh bèo, chè bắp, gỏi bò khô tại chợ Cồn sôi động.',
            stops: ['Quán Cô Lan - Bánh bèo', 'Quán Chè Bà Hoa - Chè bắp', 'Quán Gỏi Chị Mai - Gỏi bò khô'],
            image: '../img/trangchu/mientrung/danang/chocon.jfif',
            bookingLink: 'https://danangtours.com'
        },
        {
            title: 'Tour hải sản biển Mỹ Khê',
            time: 'chieu',
            price: 'trungcap',
            type: 'haisan',
            duration: '16:00 - 19:00',
            cost: '600,000 VNĐ/người',
            description: 'Ăn hải sản nướng, uống bia hơi bên bãi biển Mỹ Khê thơ mộng.',
            stops: ['Nhà hàng Bé Mặn - Hải sản nướng', 'Quán Bia Hơi Sông Hàn', 'Kem bơ Cô Hà'],
            image: '../img/trangchu/mientrung/danang/haisan.jfif',
            bookingLink: 'https://danangtours.com'
        },
        {
            title: 'Tour đêm sông Hàn',
            time: 'toi',
            price: 'binhdan',
            type: 'monchinh',
            duration: '18:00 - 21:00',
            cost: '400,000 VNĐ/người',
            description: 'Thưởng thức mì Quảng, bánh tráng nướng tại chợ đêm sông Hàn.',
            stops: ['Quán Mì Quảng Bà Mua', 'Bánh tráng nướng Cô Hạnh', 'Trà sữa Nhà Làm'],
            image: '../img/trangchu/mientrung/danang/chodem.jfif',
            bookingLink: 'https://danangtours.com'
        }
    ];

    function renderTours(filteredTours) {
        tourList.innerHTML = '';
        filteredTours.forEach(tour => {
            const card = document.createElement('div');
            card.className = 'col-lg-4 col-md-6 col-sm-12';
            card.innerHTML = `
                <div class="tour-card" data-time="${tour.time}" data-price="${tour.price}" data-type="${tour.type}">
                    <img src="${tour.image}" alt="${tour.title}">
                    <div class="tour-card-body">
                        <h5 class="tour-card-title">${tour.title}</h5>
                        <p class="tour-card-details"><i class="fas fa-clock"></i> ${tour.duration}</p>
                        <p class="tour-card-details"><i class="fas fa-money-bill"></i> ${tour.cost}</p>
                        <p class="tour-card-description">${tour.description}</p>
                        <p class="tour-card-details"><strong>Điểm dừng:</strong> ${tour.stops.join(', ')}</p>
                        <div class="tour-card-buttons">
                            <a href="${tour.bookingLink}" target="_blank">Đặt tour</a>
                        </div>
                    </div>
                </div>
            `;
            tourList.appendChild(card);
        });
    }

    renderTours(tours);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterTours();
        });
    });

    priceFilter.addEventListener('change', filterTours);
    typeFilter.addEventListener('change', filterTours);

    function filterTours() {
        const timeFilter = document.querySelector('.filter-btn.active').getAttribute('data-time');
        const priceFilterValue = priceFilter.value;
        const typeFilterValue = typeFilter.value;

        const filteredTours = tours.filter(tour => {
            const timeMatch = timeFilter === 'all' || tour.time === timeFilter;
            const priceMatch = priceFilterValue === 'all' || tour.price === priceFilterValue;
            const typeMatch = typeFilterValue === 'all' || tour.type === typeFilterValue;
            return timeMatch && priceMatch && typeMatch;
        });

        renderTours(filteredTours);
    }

    const customTourForm = document.getElementById('custom-tour-form');
    customTourForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('tour-name').value;
        const email = document.getElementById('tour-email').value;
        const time = document.getElementById('tour-time').value;
        const preferences = document.getElementById('tour-preferences').value;

        console.log({
            name,
            email,
            time,
            preferences
        });

        alert('Cảm ơn bạn đã gửi yêu cầu! Chúng tôi sẽ liên hệ sớm.');
        bootstrap.Modal.getInstance(document.getElementById('customTourModal')).hide();
        customTourForm.reset();
    });
});

// Food Timeline Section
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.timeline-content a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#food-map');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});