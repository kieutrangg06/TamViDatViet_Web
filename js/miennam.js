// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
});
document.querySelectorAll('a, button, .card, .timeline-item, .instagram-reel, .restaurant-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    document.getElementById('progress-bar').style.width = `${scrollPercentage}%`;
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 1000);
});

// City Search
const citySearch = document.getElementById('citySearch');
const suggestions = document.getElementById('suggestions');
const cities = [
    'TP Hồ Chí Minh',
    'Bình Dương',
    'Đồng Nai',
    'Tây Ninh',
    'Bà Rịa - Vũng Tàu',
    'Long An',
    'Tiền Giang',
    'Vĩnh Long',
    'Cần Thơ',
    'An Giang'
];

citySearch.addEventListener('input', () => {
    const query = citySearch.value.toLowerCase();
    suggestions.innerHTML = '';
    if (query) {
        const filteredCities = cities.filter(city => city.toLowerCase().includes(query));
        if (filteredCities.length > 0) {
            filteredCities.forEach(city => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                div.textContent = city;
                div.addEventListener('click', () => {
                    citySearch.value = city;
                    suggestions.style.display = 'none';
                });
                suggestions.appendChild(div);
            });
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
    } else {
        suggestions.style.display = 'none';
    }
});

document.addEventListener('click', (e) => {
    if (!document.querySelector('.search-container').contains(e.target)) {
        suggestions.style.display = 'none';
    }
});

function searchCity() {
    const query = citySearch.value;
    if (cities.includes(query)) {
        alert(`Đang tìm kiếm quán ngon tại ${query}!`);
    } else {
        alert('Vui lòng chọn tỉnh thành hợp lệ từ danh sách gợi ý.');
    }
}

// Dish Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const dishItems = document.querySelectorAll('.dish');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        dishItems.forEach(item => {
            item.style.display = (filter === 'all' || item.classList.contains(filter)) ? 'block' : 'none';
        });
    });
});

// Animation for Elements
const animatedElements = document.querySelectorAll('.card, .timeline-item, .instagram-reel, .video-container, .culture-container, .restaurant-item');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

animatedElements.forEach(element => observer.observe(element));

// Initialize Map
const map = L.map('map').setView([10.7769, 106.7009], 10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const restaurants = [
    {
        name: 'Cơm Tấm Ba Ghiền',
        lat: 10.7919,
        lng: 106.6984,
        description: 'Sườn nướng to bản, thấm gia vị, cơm tấm dẻo thơm.'
    },
    {
        name: 'Lẩu Mắm Bà Dú',
        lat: 10.0299,
        lng: 105.7689,
        description: 'Lẩu mắm đậm đà, hải sản tươi, rau miền Tây đa dạng.'
    },
    {
        name: 'Bánh Xèo Mười Xiềm',
        lat: 10.0344,
        lng: 105.7632,
        description: 'Bánh xèo giòn rụm, nhân tôm thịt, ăn kèm rau vườn.'
    }
];

restaurants.forEach(restaurant => {
    L.marker([restaurant.lat, restaurant.lng])
        .addTo(map)
        .bindPopup(`<b>${restaurant.name}</b><br>${restaurant.description}`);
});

// Restaurant Search
const restaurantSearch = document.querySelector('.restaurant-search-bar');
const restaurantItems = document.querySelectorAll('.restaurant-item');

restaurantSearch.addEventListener('input', () => {
    const query = restaurantSearch.value.toLowerCase();
    restaurantItems.forEach(item => {
        const name = item.querySelector('h5').textContent.toLowerCase();
        item.style.display = name.includes(query) ? 'block' : 'none';
    });
});