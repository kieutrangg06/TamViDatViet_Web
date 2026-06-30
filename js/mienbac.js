document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Section
    const cursor = document.querySelector('.custom-cursor');
    document.addEventListener('mousemove', e => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });
    document.querySelectorAll('a, button, .card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });

    // Scroll Progress Bar Section
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        document.getElementById('progress-bar').style.width = `${scrollPercentage}%`;
    });

    // Card Animation Section
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    cards.forEach(card => observer.observe(card));

    // Dish Filter Section
    const filterButtons = document.querySelectorAll('.filter-btn');
    const carousel = document.querySelector('#dishCarousel');
    const carouselInner = carousel.querySelector('.carousel-inner');
    let allDishes = Array.from(document.querySelectorAll('.dish'));

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filter = button.getAttribute('data-filter');

            let filteredDishes = filter === 'all' ? allDishes : allDishes.filter(dish => dish.classList.contains(filter));

            carouselInner.innerHTML = '';

            for (let i = 0; i < filteredDishes.length; i += 3) {
                const carouselItem = document.createElement('div');
                carouselItem.classList.add('carousel-item');
                if (i === 0) carouselItem.classList.add('active');

                const row = document.createElement('div');
                row.classList.add('row', 'row-cols-1', 'row-cols-md-3', 'g-4', 'dish-grid');

                for (let j = i; j < i + 3 && j < filteredDishes.length; j++) {
                    row.appendChild(filteredDishes[j]);
                }

                carouselItem.appendChild(row);
                carouselInner.appendChild(carouselItem);
            }

            const cards = carouselInner.querySelectorAll('.card');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.2 });
            cards.forEach(card => observer.observe(card));
        });
    });

    // Leaflet Map Section
    const map = L.map('map').setView([21.0285, 105.8542], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);
    const customIcon = L.divIcon({
        html: '<i class="fas fa-utensils fa-2x" style="color: #C70E1C;"></i>',
        iconSize: [30, 30],
        className: 'custom-icon'
    });
    L.marker([21.0285, 105.8542], { icon: customIcon }).addTo(map)
        .bindPopup('<b>Phở Thìn</b><br>13 Lò Đúc, Hà Nội<br><img src="../img/trangchu/mienbac/pho.jpg" class="img-fluid mt-2">');
    L.marker([21.0300, 105.8500], { icon: customIcon }).addTo(map)
        .bindPopup('<b>Bún Chả Hàng Mành</b><br>Hàng Mành, Hà Nội');
    L.marker([21.0320, 105.8520], { icon: customIcon }).addTo(map)
        .bindPopup('<b>Chả Cá Thăng Long</b><br>19-31 Chả Cá, Hà Nội');

    // Dining Search Section
    document.getElementById('searchInput').addEventListener('input', function () {
        const searchTerm = this.value.toLowerCase();
        const items = document.querySelectorAll('.dining-list .list-group-item');

        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });

    // City Search Section
    const citySearch = document.getElementById('citySearch');
    const suggestions = document.getElementById('suggestions');
    const cities = [
        'Hà Nội', 'Hải Phòng', 'Quảng Ninh', 'Hải Dương', 'Hưng Yên',
        'Bắc Ninh', 'Bắc Giang', 'Lào Cai', 'Lạng Sơn', 'Thái Nguyên'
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
                        searchCity(city);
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
});