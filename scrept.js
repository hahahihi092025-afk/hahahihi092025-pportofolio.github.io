// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.hash).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add a class to the header on scroll to make it smaller/add shadow
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Optional: Mobile navigation toggle (if you implement a hamburger menu)
// const navToggle = document.querySelector('.nav-toggle');
// const navMenu = document.querySelector('nav ul');

// if (navToggle) {
//     navToggle.addEventListener('click', () => {
//         navMenu.classList.toggle('active');
//     });
// }
