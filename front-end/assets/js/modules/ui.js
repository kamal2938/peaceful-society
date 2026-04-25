export function initUI() {
    // Apply Custom Logo
    const customLogo = localStorage.getItem('ps-admin-logo');
    if (customLogo) {
        document.querySelectorAll('.navbar-logo, .logo-icon, .footer-brand h3').forEach(container => {
            const icon = container.querySelector('i.fa-mosque');
            if (icon) icon.outerHTML = `<img src="${customLogo}" alt="Logo" class="custom-nav-logo">`;
        });
    }

    // Loading Screen
    const loader = document.getElementById('loading-screen');
    if (loader) {
        setTimeout(() => loader.style.display = 'none', 600);
    }

    // Navbar Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 20) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // Mobile Menu
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (hamburger && mobileMenu) {
        hamburger.onclick = () => {
            mobileMenu.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            if (icon) icon.className = mobileMenu.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
        };
    }

    // Active Link
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(link => {
        if (link.getAttribute('href') === path) link.classList.add('active');
    });
}

export function initAnimations() {
    // FORCE ALL ANIMATIONS TO BE VISIBLE IMMEDIATELY
    // This fixes issues with IntersectionObserver or stuck opacities
    const els = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');
    els.forEach(el => {
        el.classList.add('visible');
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
}
