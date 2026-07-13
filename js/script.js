document.addEventListener("DOMContentLoaded", function() {
    //Mengubah Navbar saat Scroll
    const navbar = document.querySelector('#mainNav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });


    // Smooth Scroll untuk Navigasi Interna
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Untuk menutup navbar mobile setelah klik (jika menggunakan Bootstrap)
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('#navbarNav');
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // Tambahkan fungsionalitas kustom lainnya di sini...
    // Fade-up animation on scroll
    const fades = document.querySelectorAll(".fade-up");
    const fadeDuration = 1200;

    function checkFade() {
        fades.forEach(el => {
            const pos = el.getBoundingClientRect().top;
            if (pos < window.innerHeight - 100) {
                el.style.transition = `all ${fadeDuration}ms ease`;
                el.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", checkFade);
    window.addEventListener("load", checkFade);
});

