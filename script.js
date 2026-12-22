(function () {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    const iconUse = toggle ? toggle.querySelector('use') : null;

    if (toggle && nav) {
        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            const isOpen = nav.classList.toggle('active');
            toggle.setAttribute('aria-expanded', String(isOpen));
            if (iconUse) iconUse.setAttribute('href', isOpen ? '#ic-times' : '#ic-bars');
        });

        document.addEventListener('click', function (e) {
            if (!toggle.contains(e.target) && !nav.contains(e.target)) {
                nav.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                if (iconUse) iconUse.setAttribute('href', '#ic-bars');
            }
        });

        document.querySelectorAll('nav a').forEach(function (link) {
            link.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const yOffset = -72;
                        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
                        window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                }
                nav.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                if (iconUse) iconUse.setAttribute('href', '#ic-bars');
            });
        });
    }
})();

function openWhatsApp() {
    const phone = '917485019664';
    const msg = encodeURIComponent('Hi, I want to know more about the male companion job registration and verification process.');
    window.open('https://wa.me/' + phone + '?text=' + msg, '_blank', 'noopener,noreferrer');
}

function makeCall() {
    window.location.href = 'tel:+917485019664';
}
