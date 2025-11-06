// Toggle menu mobile
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Tombol Buy Now (mobile)
const buyNowBtn = document.getElementById('buyNowBtn');
buyNowBtn.addEventListener('click', () => {
    window.location.href = "#product";
});
