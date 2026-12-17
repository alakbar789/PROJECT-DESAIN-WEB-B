// Menu hamburger untuk tampilan mobile
(function () {
    var header = document.querySelector('.main-header');
    var toggle = header && header.querySelector('.menu-toggle');
    if (!toggle) return;

    function setOpen(open) {
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    }

    toggle.addEventListener('click', function () {
        setOpen(!header.classList.contains('menu-open'));
    });

    // Tutup menu saat salah satu menu dipilih
    header.querySelectorAll('.main-nav a').forEach(function (a) {
        a.addEventListener('click', function () { setOpen(false); });
    });

    // Tutup menu saat klik di luar header atau tekan Esc
    document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });

    // Reset saat layar dilebarkan (tablet/desktop)
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) setOpen(false);
    });
})();
