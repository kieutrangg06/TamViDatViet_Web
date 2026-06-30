/* Hero Section */
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slideshow-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    slideInterval = setInterval(nextSlide, 5000);

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            showSlide(parseInt(dot.getAttribute('data-slide')));
            slideInterval = setInterval(nextSlide, 5000);
        });
    });

    showSlide(currentSlide);
});

/* History Section */
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const popup = item.querySelector('.timeline-popup');
            popup.style.opacity = '1';
            popup.style.visibility = 'visible';
        });
        item.addEventListener('mouseleave', () => {
            const popup = item.querySelector('.timeline-popup');
            popup.style.opacity = '0';
            popup.style.visibility = 'hidden';
        });
    });
});

/* Ingredients & Flavor Section */
document.addEventListener('DOMContentLoaded', () => {
    const bowl = document.querySelector('.bowl-3d');
    let isDragging = false;
    let startX, currentRotation = 0;

    bowl.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        bowl.classList.add('paused');
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - startX;
            currentRotation += deltaX * 0.5;
            bowl.style.transform = `rotateY(${currentRotation}deg)`;
            startX = e.clientX;
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        bowl.classList.remove('paused');
        bowl.style.transform = `rotateY(${currentRotation}deg)`;
    });

    bowl.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        bowl.classList.add('paused');
    });

    document.addEventListener('touchmove', (e) => {
        if (isDragging) {
            const deltaX = e.touches[0].clientX - startX;
            currentRotation += deltaX * 0.5;
            bowl.style.transform = `rotateY(${currentRotation}deg)`;
            startX = e.touches[0].clientX;
        }
    });

    document.addEventListener('touchend', () => {
        isDragging = false;
        bowl.classList.remove('paused');
        bowl.style.transform = `rotateY(${currentRotation}deg)`;
    });

    const items = document.querySelectorAll('.ingredients-flavor-grid .item');
    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const tooltip = item.querySelector('.item-tooltip');
            tooltip.style.opacity = '1';
            tooltip.style.visibility = 'visible';
        });
        item.addEventListener('mouseleave', () => {
            const tooltip = item.querySelector('.item-tooltip');
            tooltip.style.opacity = '0';
            tooltip.style.visibility = 'hidden';
        });
    });
});

/* Village Section */
document.addEventListener('DOMContentLoaded', () => {
    const carousel = new bootstrap.Carousel(document.querySelector('#villageCarousel'), {
        interval: 5000,
        ride: 'carousel'
    });
});

/* Restaurants Section */
const map = L.map('map').setView([16.0678, 108.2234], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

const miQuangIcon = L.divIcon({
    className: 'custom-marker',
    iconSize: [32, 32]
});

const restaurants = [
    {
        name: 'Quán Bà Mua',
        lat: 16.0678,
        lng: 108.2234,
        price: 'budget',
        type: 'tôm thịt',
        area: 'Hải Châu',
        popup: `
            <h3>Quán Bà Mua</h3>
            <img src="../img/ba-mua-mi-quang.jpg" style="width:100%;height:150px;border-radius:8px;margin-bottom:10px;">
            <p><i class="fas fa-money-bill"></i> 30,000 - 50,000 VNĐ</p>
            <p><i class="fas fa-star"></i> 4.5/5</p>
            <button class="btn btn-book" style="width:100%;">Đặt bàn</button>
        `
    },
    {
        name: 'Quán Anh Nam',
        lat: 16.0712,
        lng: 108.2245,
        price: 'budget',
        type: 'ếch',
        area: 'Hải Châu',
        popup: `
            <h3>Quán Anh Nam</h3>
            <img src="../img/anh-nam-mi-quang.jpg" style="width:100%;height:150px;border-radius:8px;margin-bottom:10px;">
            <p><i class="fas fa-money-bill"></i> 40,000 - 60,000 VNĐ</p>
            <p><i class="fas fa-star"></i> 4.8/5</p>
            <button class="btn btn-book" style="width:100%;">Đặt bàn</button>
        `
    },
    {
        name: 'Quán Cô Hạnh',
        lat: 16.0605,
        lng: 108.2210,
        price: 'budget',
        type: 'tôm thịt',
        area: 'Hải Châu',
        popup: `
            <h3>Quán Cô Hạnh</h3>
            <img src="../img/co-hanh-mi-quang.jpg" style="width:100%;height:150px;border-radius:8px;margin-bottom:10px;">
            <p><i class="fas fa-money-bill"></i> 25,000 - 45,000 VNĐ</p>
            <p><i class="fas fa-star"></i> 4.2/5</p>
            <button class="btn btn-book" style="width:100%;">Đặt bàn</button>
        `
    }
];

let markers = [];
restaurants.forEach(restaurant => {
    const marker = L.marker([restaurant.lat, restaurant.lng], { icon: miQuangIcon })
        .bindPopup(restaurant.popup)
        .addTo(map);
    markers.push({ marker, restaurant });
});

const filterButtons = document.querySelectorAll('.filter-btn');
let activeFilters = { price: null, type: null, area: null };

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterType = button.getAttribute('data-filter');
        const filterValue = button.getAttribute('data-value');

        if (filterType) {
            if (activeFilters[filterType] === filterValue) {
                activeFilters[filterType] = null;
                button.classList.remove('active');
            } else {
                document.querySelectorAll(`[data-filter="${filterType}"]`).forEach(btn => btn.classList.remove('active'));
                activeFilters[filterType] = filterValue;
                button.classList.add('active');
            }
            updateRestaurants();
        }
    });
});

function updateRestaurants() {
    const restaurantCards = document.querySelectorAll('.restaurant-card');
    restaurantCards.forEach(card => {
        const price = card.getAttribute('data-price');
        const type = card.getAttribute('data-type');
        const area = card.getAttribute('data-area');
        const isVisible = (!activeFilters.price || activeFilters.price === price) &&
                         (!activeFilters.type || activeFilters.type === type) &&
                         (!activeFilters.area || activeFilters.area === area);
        card.style.display = isVisible ? 'block' : 'none';
    });

    markers.forEach(({ marker, restaurant }) => {
        const isVisible = (!activeFilters.price || activeFilters.price === restaurant.price) &&
                         (!activeFilters.type || activeFilters.type === restaurant.type) &&
                         (!activeFilters.area || activeFilters.area === restaurant.area);
        if (isVisible) {
            marker.addTo(map);
        } else {
            marker.remove();
        }
    });
}

function flyToRestaurant(lat, lng) {
    map.flyTo([lat, lng], 15, { duration: 1 });
}

function findNearby() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            L.marker([userLat, userLng], {
                icon: L.divIcon({
                    className: 'custom-marker',
                    html: '<div style="background: #007BFF; width: 20px; height: 20px; border-radius: 50%;"></div>',
                    iconSize: [20, 20]
                })
            }).addTo(map).bindPopup('Vị trí của bạn');
            map.flyTo([userLat, userLng], 13, { duration: 1 });
        }, () => {
            alert('Không thể lấy vị trí của bạn. Vui lòng cho phép truy cập vị trí.');
        });
    } else {
        alert('Trình duyệt của bạn không hỗ trợ geolocation.');
    }
}

/* Share Section */
document.addEventListener('DOMContentLoaded', () => {
    const likeButtons = document.querySelectorAll('.photo-like');
    likeButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('fas');
            button.classList.toggle('far');
            button.style.color = button.classList.contains('fas') ? '#FFC107' : '#fff';
        });
    });

    const form = document.getElementById('shareForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const instagram = document.getElementById('instagram').value;
        const restaurant = document.getElementById('restaurant').value;
        const description = document.getElementById('description').value;
        const photo = document.getElementById('photo').files[0];

        if (photo) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const photoGrid = document.getElementById('photo-grid');
                const newItem = document.createElement('div');
                newItem.classList.add('photo-item');
                newItem.innerHTML = `
                    <img src="${event.target.result}" alt="${restaurant}">
                    <div class="photo-caption">@${instagram}: ${description}</div>
                    <i class="far fa-heart photo-like"></i>
                `;
                photoGrid.prepend(newItem);

                newItem.querySelector('.photo-like').addEventListener('click', function() {
                    this.classList.toggle('fas');
                    this.classList.toggle('far');
                    this.style.color = this.classList.contains('fas') ? '#FFC107' : '#fff';
                });

                const modal = bootstrap.Modal.getInstance(document.getElementById('shareModal'));
                modal.hide();
                alert('Cảm ơn bạn đã chia sẻ!');
                form.reset();
            };
            reader.readAsDataURL(photo);
        }
    });

    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        const rect = submitBtn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        submitBtn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

/* Events Section */
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventCards = document.querySelectorAll('.event-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            eventCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-month') === filter || card.getAttribute('data-type') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    window.addToCalendar = (title, start, end, location, description) => {
        const startDate = new Date(start).toISOString().replace(/-|:|\.\d{3}/g, '');
        const endDate = new Date(end).toISOString().replace(/-|:|\.\d{3}/g, '');
        const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(location)}`;
        window.open(calendarUrl, '_blank');
    };

    const mainVideo = document.getElementById('main-video');
    const playBtn = document.getElementById('play-btn');
    const videoItems = document.querySelectorAll('.video-item');

    playBtn.addEventListener('click', () => {
        if (mainVideo.paused) {
            mainVideo.play();
            playBtn.classList.remove('fa-play');
            playBtn.classList.add('fa-pause');
        } else {
            mainVideo.pause();
            playBtn.classList.remove('fa-pause');
            playBtn.classList.add('fa-play');
        }
    });

    videoItems.forEach(item => {
        item.addEventListener('click', () => {
            const videoSrc = item.getAttribute('data-video');
            const posterSrc = item.getAttribute('data-poster');
            mainVideo.src = videoSrc;
            mainVideo.poster = posterSrc;
            mainVideo.play();
            playBtn.classList.remove('fa-play');
            playBtn.classList.add('fa-pause');
        });
    });
});