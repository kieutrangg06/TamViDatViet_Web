/* Form Toggle and Submission */
document.addEventListener('DOMContentLoaded', () => {
    const userFormBtn = document.getElementById('userFormBtn');
    const restaurantFormBtn = document.getElementById('restaurantFormBtn');
    const userForm = document.getElementById('userForm');
    const restaurantForm = document.getElementById('restaurantForm');

    userFormBtn.addEventListener('click', () => {
        userForm.style.display = 'block';
        restaurantForm.style.display = 'none';
        userFormBtn.classList.add('active');
        restaurantFormBtn.classList.remove('active');
    });

    restaurantFormBtn.addEventListener('click', () => {
        userForm.style.display = 'none';
        restaurantForm.style.display = 'block';
        userFormBtn.classList.remove('active');
        restaurantFormBtn.classList.add('active');
    });

    window.handleUserFormSubmit = function (event) {
        event.preventDefault();
        alert('Cảm ơn bạn đã gửi liên hệ! Chúng tôi sẽ phản hồi sớm.');
        document.getElementById('userContactForm').reset();
    };

    window.handleRestaurantFormSubmit = function (event) {
        event.preventDefault();
        alert('Cảm ơn bạn đã đăng ký quảng bá quán ăn! Chúng tôi sẽ liên hệ để xác nhận.');
        document.getElementById('restaurantRegistrationForm').reset();
    };
});