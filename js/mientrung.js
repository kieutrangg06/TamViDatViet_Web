// Spice Filter
document.addEventListener('DOMContentLoaded', () => {
    const spiceButtons = document.querySelectorAll('.spice-btn');
    const spiceCards = document.querySelectorAll('.spice-card');

    spiceButtons.forEach(button => {
        button.addEventListener('click', () => {
            spiceButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const spiceFilter = button.getAttribute('data-spice');
            spiceCards.forEach(card => {
                card.style.display = (spiceFilter === 'all' || card.getAttribute('data-spice') === spiceFilter) ? 'block' : 'none';
            });
        });
    });
});

// Filter Dishes
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const dishCards = document.querySelectorAll('.dish-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const regionFilter = button.getAttribute('data-region');
            dishCards.forEach(card => {
                card.style.display = (regionFilter === 'all' || card.getAttribute('data-region') === regionFilter) ? 'block' : 'none';
            });
        });
    });
});

// Timeline Navigation
document.addEventListener('DOMContentLoaded', () => {
    const timelineContainer = document.querySelector('.timeline-container');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const scrollAmount = 350;

    nextBtn.addEventListener('click', () => {
        timelineContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        updateButtonState();
    });

    prevBtn.addEventListener('click', () => {
        timelineContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        updateButtonState();
    });

    function updateButtonState() {
        prevBtn.disabled = timelineContainer.scrollLeft <= 0;
        nextBtn.disabled = timelineContainer.scrollLeft >= timelineContainer.scrollWidth - timelineContainer.clientWidth;
    }

    timelineContainer.addEventListener('scroll', updateButtonState);
    updateButtonState();
});

// Form Submission
document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('uploadForm');
    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cảm ơn bạn đã chia sẻ! Bài đăng của bạn đã được gửi (giả lập).');
        uploadForm.reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('uploadModal'));
        modal.hide();
    });
});

// Custom Cursor and Scroll Progress
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.custom-cursor');
    document.addEventListener('mousemove', e => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });
    document.querySelectorAll('a, button, .card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        document.getElementById('progress-bar').style.width = `${scrollPercentage}%`;
    });
});

// City Search
document.addEventListener('DOMContentLoaded', () => {
    const citySearch = document.getElementById('citySearch');
    const suggestions = document.getElementById('suggestions');
    const searchContainer = document.querySelector('.search-container');
    const cities = [
        'Đà Nẵng',
        'Huế',
        'Quảng Nam',
        'Quảng Ngãi',
        'Quảng Bình',
        'Quảng Trị',
        'Thừa Thiên Huế',
        'Phú Yên',
        'Bình Định',
        'Khánh Hòa'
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
        if (!searchContainer.contains(e.target)) {
            suggestions.style.display = 'none';
        }
    });

    function searchCity(city) {
        if (city === 'Đà Nẵng') {
            window.location.href = '../html/danang.html';
        } else if (city) {
            console.log(`Selected city: ${city}`);
        }
    }
});