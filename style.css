.svg-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
    display: inline-block;
    vertical-align: -.125em;
    flex-shrink: 0
}

*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box
}

:root {
    --primary: #e84393;
    --primary-dark: #c72a7a;
    --light: #ffffff;
    --light-bg: #f8f9fa;
    --dark-text: #2d3436;
    --gray-text: #4a4a4a;
    --success: #00b894;
    --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06);
    --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.08);
    --shadow-lg: 0 8px 30px rgba(232, 67, 147, 0.18);
    --gradient-main: linear-gradient(135deg, #e84393, #6c5ce7);
    --font-stack: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    --radius: 14px;
    --radius-sm: 10px
}

html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%
}

body {
    font-family: var(--font-stack);
    background: var(--light-bg);
    color: var(--dark-text);
    line-height: 1.6;
    padding-top: 68px;
    overflow-x: hidden
}

.container {
    width: 100%;
    max-width: 1120px;
    padding: 0 16px;
    margin: 0 auto
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0)
    }

    50% {
        transform: translateY(-8px)
    }
}

@keyframes pulse {
    0% {
        transform: scale(1);
        opacity: 0.7
    }

    70% {
        transform: scale(1.3);
        opacity: 0
    }

    100% {
        transform: scale(1);
        opacity: 0
    }
}

.floating-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: inherit;
    z-index: -1;
    animation: pulse 2s ease-in-out infinite
}

@keyframes fadeUp {
    from {
        opacity: 0.9;
        transform: translateY(28px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

.logo-float {
    animation: float 3s ease-in-out infinite
}

.gradient-text {
    background: var(--gradient-main);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 700
}

.section-title {
    text-align: center;
    font-size: clamp(22px, 5vw, 32px);
    margin-bottom: 8px;
    color: var(--dark-text);
    font-weight: 700
}

.section-title::after {
    content: '';
    display: block;
    width: 48px;
    height: 4px;
    background: var(--gradient-main);
    border-radius: 3px;
    margin: 10px auto 0
}

.section-subtitle {
    text-align: center;
    color: var(--gray-text);
    font-size: clamp(14px, 2vw, 17px);
    max-width: 680px;
    margin: 6px auto 24px
}

header {
    background: var(--light);
    padding: 10px 0;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    box-shadow: var(--shadow-sm);
    border-bottom: 3px solid var(--primary);
    height: 68px;
    display: flex;
    align-items: center
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%
}

.logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none
}

.logo-icon {
    width: 38px;
    height: 38px;
    background: var(--gradient-main);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 17px;
    flex-shrink: 0;
    box-shadow: 0 3px 12px rgba(232, 67, 147, 0.3)
}

.site-title {
    display: block;
    font-size: clamp(15px, 3vw, 20px);
    line-height: 1.2;
    font-weight: 700;
    color: var(--dark-text)
}

.site-title span {
    color: var(--primary)
}

.logo-tagline {
    display: block;
    font-size: clamp(8px, 1.2vw, 10px);
    color: var(--gray-text);
    letter-spacing: 0.3px
}

.menu-toggle {
    background: var(--gradient-main);
    border: none;
    color: #fff;
    font-size: 17px;
    cursor: pointer;
    padding: 7px 16px;
    border-radius: 30px;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 3px 12px rgba(232, 67, 147, 0.3);
    line-height: 1.4;
    min-height: 44px;
    min-width: 44px;
    display: flex;
    align-items: center;
    justify-content: center
}

.menu-toggle:hover {
    transform: scale(1.04)
}

.menu-toggle:focus-visible {
    outline: 3px solid var(--primary-dark);
    outline-offset: 2px
}

nav {
    position: fixed;
    top: 68px;
    right: 12px;
    left: 12px;
    background: #fff;
    border-radius: var(--radius);
    transform: translateY(-120%);
    opacity: 0;
    visibility: hidden;
    transition: transform 0.3s ease, opacity 0.3s ease;
    z-index: 999;
    padding: 10px 0;
    box-shadow: var(--shadow-lg);
    max-height: calc(100vh - 80px);
    overflow-y: auto;
    width: auto;
    max-width: 360px;
    margin-left: auto
}

nav.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible
}

nav ul {
    list-style: none
}

nav a {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    color: var(--dark-text);
    text-decoration: none;
    font-size: 15px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04);
    transition: background 0.2s
}

nav a:hover,
nav a:focus-visible {
    background: rgba(232, 67, 147, 0.06)
}

nav a:last-child {
    border-bottom: none
}

nav a .svg-icon {
    height: 15px;
    width: 22px;
    color: var(--primary);
    font-size: 15px;
    text-align: center
}

.nav-cta {
    background: var(--gradient-main);
    color: #fff !important;
    margin: 8px 16px;
    border-radius: var(--radius-sm);
    border: none;
    font-weight: 600
}

.nav-cta .svg-icon {
    color: #fff !important
}

.nav-cta:hover {
    opacity: 0.92
}

main {
    display: block
}

.hero {
    padding: 28px 0 36px;
    background: linear-gradient(160deg, #ffffff, #f5f6fa);
    text-align: center;
    animation: fadeUp 0.4s ease-out
}

.hero h1 {
    font-size: clamp(22px, 5.5vw, 38px);
    line-height: 1.3;
    font-weight: 700
}

.hero h1 .gradient-text {
    display: inline-block
}

.hero-box {
    background: #fff;
    border-radius: var(--radius);
    padding: 20px 16px;
    margin: 16px auto 0;
    box-shadow: var(--shadow-lg);
    border: 1px solid rgba(232, 67, 147, 0.08);
    max-width: 700px
}

.hero-box p {
    font-size: clamp(14px, 2vw, 16px);
    color: var(--gray-text)
}

.hero-box p strong {
    color: var(--dark-text)
}

.badge-earn {
    display: inline-block;
    background: linear-gradient(135deg, #00b894, #00a381);
    color: #fff;
    padding: 8px 20px;
    border-radius: 40px;
    font-size: clamp(14px, 2vw, 17px);
    font-weight: 700;
    margin: 8px 0;
    box-shadow: 0 4px 12px rgba(0, 184, 148, 0.25)
}

.badge-reg {
    display: inline-block;
    background: linear-gradient(135deg, #fdcb6e, #f39c12);
    color: #2d3436;
    padding: 6px 16px;
    border-radius: 40px;
    font-size: clamp(12px, 1.5vw, 14px);
    font-weight: 700;
    margin: 4px 0
}

.hero-features {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-top: 10px;
    font-size: clamp(12px, 1.4vw, 14px);
    color: var(--gray-text)
}

.hero-features span {
    display: inline-flex;
    align-items: center;
    gap: 5px
}

.hero-features .svg-icon {
    color: var(--success)
}

.hero-buttons {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-top: 18px
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 13px 28px;
    border-radius: 50px;
    font-size: clamp(14px, 1.6vw, 16px);
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
    text-decoration: none;
    min-height: 50px;
    min-width: 200px;
    width: 100%;
    max-width: 280px
}

.btn:focus-visible {
    outline: 3px solid var(--primary-dark);
    outline-offset: 2px
}

.btn-primary {
    background: var(--gradient-main);
    color: #fff;
    box-shadow: 0 4px 16px rgba(232, 67, 147, 0.3)
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(232, 67, 147, 0.4)
}

.btn-secondary {
    background: var(--primary-dark);
    color: #ffffff;
    border: 2px solid var(--primary-dark)
}

.btn-secondary:hover {
    background: #a32262;
    transform: translateY(-2px)
}

section {
    padding: 44px 0
}

.section-bg-white {
    background: #fff
}

.section-bg-light {
    background: var(--light-bg)
}

/* New content prose & disclaimer styles */
.content-prose {
    max-width: 850px;
    margin: 0 auto 24px;
    color: var(--gray-text);
    font-size: clamp(14px, 1.5vw, 16px);
    line-height: 1.75
}

.content-prose p {
    margin-bottom: 14px
}

.content-prose h3 {
    color: #73063f;
    font-size: clamp(18px, 2.2vw, 22px);
    margin: 20px 0 10px;
    font-weight: 700
}

.content-prose a {
    color: var(--primary-dark);
    text-decoration: underline;
    font-weight: 600
}

.city-list {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
    margin: 12px 0
}

.city-list li {
    background: var(--light-bg);
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    border-left: 3px solid var(--primary);
    font-size: clamp(13px, 1.4vw, 15px)
}

.disclaimer-box {
    max-width: 750px;
    margin: 20px auto 0;
    background: #fff8e6;
    border: 1px solid #f39c12;
    border-left: 5px solid #f39c12;
    padding: 14px 18px;
    border-radius: var(--radius-sm);
    font-size: clamp(13px, 1.4vw, 15px);
    color: #5c4400
}

.about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px
}

.about-card {
    background: #fff;
    border-radius: var(--radius);
    padding: 18px 16px;
    border-left: 4px solid var(--primary);
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.about-card:hover {
    transform: translateX(4px);
    box-shadow: var(--shadow-md)
}

.about-card h3 {
    color: var(--primary);
    font-size: clamp(16px, 2vw, 18px);
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 8px
}

.about-card h3 .svg-icon {
    font-size: 18px
}

.about-card p {
    font-size: clamp(13px, 1.4vw, 15px);
    color: var(--gray-text)
}

.job-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px
}

.job-card {
    background: #fff;
    border-radius: var(--radius);
    padding: 18px 16px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.job-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md)
}

.job-card h3 {
    color: var(--primary);
    font-size: clamp(15px, 1.8vw, 17px);
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px
}

.job-card h3 .svg-icon {
    font-size: 16px
}

.job-card p {
    font-size: clamp(13px, 1.4vw, 15px);
    color: var(--gray-text)
}

.job-card ul {
    list-style: none;
    padding: 0
}

.job-card ul li {
    padding: 4px 0;
    font-size: clamp(12px, 1.3vw, 14px);
    color: var(--gray-text);
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.04)
}

.job-card ul li:last-child {
    border-bottom: none
}

.job-card ul li .svg-icon {
    height: 13px;
    color: var(--success);
    width: 18px;
    font-size: 13px;
    flex-shrink: 0
}

.gallery-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 16px
}

.gallery-item {
    position: relative;
    border-radius: var(--radius-sm);
    overflow: hidden;
    aspect-ratio: 4 / 3;
    background: #e9ecef;
    box-shadow: var(--shadow-sm);
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer
}

.gallery-item:hover {
    transform: scale(1.02);
    box-shadow: var(--shadow-md)
}

.gallery-item picture {
    display: block;
    width: 100%;
    height: 100%
}

.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block
}

.gallery-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 10px 12px;
    background: linear-gradient(to top, rgba(232, 67, 147, 0.85), transparent);
    color: #fff;
    transform: translateY(100%);
    transition: transform 0.3s
}

.gallery-item:hover .gallery-overlay {
    transform: translateY(0)
}

.gallery-overlay h3 {
    font-size: clamp(12px, 1.3vw, 14px);
    font-weight: 600
}

.gallery-overlay p {
    font-size: clamp(10px, 1.1vw, 12px);
    opacity: 0.9
}

.why-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    margin-top: 16px
}

.why-item {
    background: #fff;
    border-radius: var(--radius-sm);
    padding: 16px 12px;
    text-align: center;
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.why-item:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md)
}

.why-item>.svg-icon {
    font-size: clamp(24px, 3vw, 32px);
    color: var(--primary);
    margin: 0 auto 4px;
    display: block
}

.why-item h3 {
    font-size: clamp(13px, 1.4vw, 15px);
    font-weight: 600
}

.why-item p {
    font-size: clamp(11px, 1.2vw, 13px);
    color: var(--gray-text)
}

.process-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin-top: 16px
}

.step {
    background: #fff;
    border-radius: var(--radius);
    padding: 18px 12px 14px;
    text-align: center;
    box-shadow: var(--shadow-sm);
    position: relative;
    transition: transform 0.25s, box-shadow 0.25s
}

.step:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md)
}

.step-num {
    position: absolute;
    top: -10px;
    left: -10px;
    width: 32px;
    height: 32px;
    background: var(--gradient-main);
    color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    font-weight: 700;
    box-shadow: 0 3px 10px rgba(232, 67, 147, 0.3)
}

.step-icon {
    font-size: clamp(26px, 3.5vw, 34px);
    color: var(--primary);
    margin-bottom: 4px
}

.step h3 {
    font-size: clamp(14px, 1.6vw, 16px);
    font-weight: 600
}

.step p {
    font-size: clamp(11px, 1.2vw, 13px);
    color: var(--gray-text)
}

.earn-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin-top: 16px
}

.earn-card {
    background: #fff;
    border-radius: var(--radius);
    padding: 18px 12px;
    text-align: center;
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.earn-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md)
}

.earn-card .step-icon {
    font-size: clamp(26px, 3.5vw, 34px);
    color: var(--primary);
    display: block;
    margin-bottom: 2px
}

.earn-card h3 {
    font-size: clamp(14px, 1.6vw, 16px);
    font-weight: 600
}

.earn-amount {
    font-size: clamp(20px, 3.5vw, 28px);
    font-weight: 700;
    color: var(--primary);
    margin: 2px 0
}

.earn-card p {
    font-size: clamp(11px, 1.2vw, 13px);
    color: var(--gray-text)
}

.rating-summary {
    background: var(--gradient-main);
    color: #fff;
    border-radius: var(--radius);
    padding: 22px 16px;
    text-align: center;
    margin-bottom: 20px;
    box-shadow: var(--shadow-lg)
}

.rating-summary h3 {
    font-size: clamp(16px, 2vw, 20px);
    font-weight: 600
}

.rating-big {
    font-size: clamp(36px, 6vw, 48px);
    font-weight: 700;
    line-height: 1
}

.rating-stars {
    font-size: clamp(18px, 3vw, 26px);
    color: #fdcb6e;
    margin: 4px 0
}

.rating-summary p {
    font-size: clamp(13px, 1.4vw, 15px);
    opacity: 0.9
}

.review-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px
}

.review-card {
    background: #fff;
    border-radius: var(--radius);
    padding: 16px;
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.review-card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md)
}

.review-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 6px
}

.review-avatar {
    width: 40px;
    height: 40px;
    background: var(--gradient-main);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 17px;
    font-weight: 700;
    flex-shrink: 0
}

.review-info h3 {
    font-size: clamp(14px, 1.5vw, 16px);
    font-weight: 600
}

.review-stars {
    color: #fdcb6e;
    font-size: clamp(12px, 1.2vw, 14px)
}

.review-text {
    font-size: clamp(13px, 1.4vw, 15px);
    color: var(--gray-text)
}

.contact-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
    margin-top: 16px
}

.contact-card {
    background: #fff;
    border-radius: var(--radius);
    padding: 20px 16px;
    text-align: center;
    box-shadow: var(--shadow-sm);
    transition: transform 0.25s, box-shadow 0.25s
}

.contact-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md)
}

.contact-card>.svg-icon {
    font-size: clamp(30px, 4vw, 38px);
    color: var(--primary);
    display: block;
    margin: 0 auto 6px
}

.contact-card h3 {
    font-size: clamp(16px, 1.8vw, 18px);
    font-weight: 600
}

.contact-card p {
    font-size: clamp(13px, 1.4vw, 15px);
    color: var(--gray-text)
}

.contact-card .btn {
    margin-top: 10px;
    max-width: 180px;
    font-size: clamp(12px, 1.2vw, 14px);
    padding: 10px 18px;
    min-height: 44px;
    min-width: auto;
    width: auto
}

.contact-sub {
    font-size: 12px;
    color: #444
}

.register-box {
    margin-top: 24px;
    background: #fff;
    border-radius: var(--radius);
    padding: 20px 16px;
    box-shadow: var(--shadow-md);
    border: 1px solid rgba(232, 67, 147, 0.08)
}

.register-box h3 {
    text-align: center;
    color: var(--primary);
    font-size: clamp(17px, 2vw, 20px);
    margin-bottom: 12px
}

.register-steps {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    max-width: 500px;
    margin: 0 auto
}

.register-steps>div {
    text-align: center;
    padding: 10px 8px;
    background: var(--light-bg);
    border-radius: var(--radius-sm)
}

.register-steps .num {
    font-size: clamp(18px, 2.5vw, 22px);
    font-weight: 700;
    color: var(--primary);
    display: block
}

.register-steps p {
    font-size: clamp(11px, 1.2vw, 13px);
    color: var(--gray-text);
    margin-top: 2px
}

.faq-list {
    max-width: 800px;
    margin: 16px auto 0;
    display: grid;
    gap: 10px
}

.faq-item {
    background: #fff;
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    border-left: 4px solid var(--primary)
}

.faq-item summary {
    padding: 14px 18px;
    cursor: pointer;
    font-weight: 600;
    font-size: clamp(14px, 1.5vw, 16px);
    list-style: none;
    position: relative;
    padding-right: 44px;
    color: var(--dark-text)
}

.faq-item summary::-webkit-details-marker {
    display: none
}

.faq-item summary::after {
    content: '+';
    position: absolute;
    right: 18px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 20px;
    color: var(--primary);
    font-weight: 700;
    transition: transform 0.2s
}

.faq-item[open] summary::after {
    content: '−'
}

.faq-item p {
    padding: 0 18px 14px;
    color: var(--gray-text);
    font-size: clamp(13px, 1.4vw, 15px)
}

footer {
    background: #2d3436;
    color: #fff;
    padding: 36px 0 16px
}

.footer-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 22px;
    margin-bottom: 18px
}

.footer-col h3 {
    color: #fd79a8;
    font-size: clamp(16px, 1.8vw, 18px);
    margin-bottom: 8px;
    font-weight: 600
}

.footer-col p {
    color: rgba(255, 255, 255, 0.7);
    font-size: clamp(13px, 1.3vw, 14px)
}

.footer-links a {
    display: block;
    color: rgba(255, 255, 255, 0.65);
    text-decoration: none;
    font-size: clamp(12px, 1.2vw, 14px);
    padding: 3px 0;
    transition: color 0.2s
}

.footer-links a:hover,
.footer-links a:focus-visible {
    color: var(--primary)
}

.footer-contact p {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: clamp(12px, 1.2vw, 14px);
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 4px
}

.footer-contact .svg-icon {
    height: 14px;
    color: var(--primary);
    width: 18px;
    flex-shrink: 0
}

.social-icons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 6px
}

.social-icons a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    text-decoration: none;
    transition: background 0.25s, transform 0.2s;
    font-size: 18px
}

.social-icons a:hover,
.social-icons a:focus-visible {
    background: var(--primary);
    transform: translateY(-3px)
}

.copyright {
    text-align: center;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    font-size: clamp(11px, 1.1vw, 13px);
    color: rgba(255, 255, 255, 0.75)
}

.copyright .disclaimer {
    font-size: clamp(9px, 0.9vw, 11px);
    color: rgba(255, 255, 255, 0.65);
    margin-top: 4px
}

.floating-buttons {
    position: fixed;
    bottom: 20px;
    right: 18px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 10px
}

.floating-btn {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 22px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.18);
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: transform 0.25s;
    position: relative
}

.floating-btn:hover {
    transform: scale(1.08)
}

.floating-btn:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 2px
}

.wa-float {
    background: linear-gradient(135deg, #25D366, #128C7E)
}

.call-float {
    background: linear-gradient(135deg, #e84393, #6c5ce7)
}

.float-bubble {
    position: absolute;
    right: 60px;
    top: 50%;
    transform: translateY(-50%);
    background: #fff;
    padding: 4px 12px;
    border-radius: 20px;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.12);
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s, transform 0.3s;
    color: var(--dark-text)
}

.float-bubble::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -5px;
    transform: translateY(-50%);
    border-left: 5px solid #fff;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent
}

.floating-btn:hover .float-bubble {
    opacity: 1;
    transform: translateY(-50%) translateX(-4px)
}

@media(min-width:576px) {
    .gallery-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .why-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .process-grid {
        grid-template-columns: repeat(4, 1fr)
    }

    .earn-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .review-grid {
        grid-template-columns: repeat(2, 1fr)
    }

    .contact-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .footer-grid {
        grid-template-columns: repeat(4, 1fr)
    }

    .hero-buttons {
        flex-direction: row;
        justify-content: center
    }

    .hero-buttons .btn {
        width: auto;
        min-width: 180px;
        max-width: 260px
    }
}

@media(min-width:768px) {
    .about-grid {
        grid-template-columns: repeat(2, 1fr)
    }

    .job-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .gallery-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    nav {
        max-width: 300px;
        right: 16px
    }

    .container {
        padding: 0 24px
    }
}

@media(min-width:992px) {
    .about-grid {
        grid-template-columns: repeat(4, 1fr)
    }

    .job-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .gallery-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .review-grid {
        grid-template-columns: repeat(3, 1fr)
    }

    .why-grid {
        grid-template-columns: repeat(6, 1fr)
    }
}

@media(max-width:480px) {
    .gallery-overlay {
        transform: translateY(0) !important;
        background: linear-gradient(to top, rgba(232, 67, 147, 0.9), transparent)
    }

    body {
        padding-top: 60px
    }

    header {
        height: 60px;
        padding: 6px 0
    }

    nav {
        top: 60px;
        max-width: 100%;
        right: 8px;
        left: 8px;
        border-radius: var(--radius-sm)
    }

    .logo-icon {
        width: 32px;
        height: 32px;
        font-size: 14px
    }

    .menu-toggle {
        font-size: 15px;
        padding: 5px 12px;
        min-height: 38px;
        min-width: 38px
    }

    .hero {
        padding: 20px 0 28px
    }

    .hero-box {
        padding: 16px 12px
    }

    section {
        padding: 32px 0
    }

    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 8px
    }

    .process-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px
    }

    .earn-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px
    }

    .why-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px
    }

    .contact-grid {
        grid-template-columns: 1fr;
        gap: 10px
    }

    .footer-grid {
        grid-template-columns: 1fr 1fr;
        gap: 16px
    }

    .register-steps {
        grid-template-columns: repeat(2, 1fr);
        gap: 8px
    }

    .floating-buttons {
        bottom: 14px;
        right: 14px;
        gap: 8px
    }

    .floating-btn {
        width: 44px;
        height: 44px;
        font-size: 19px
    }

    .float-bubble {
        display: none
    }

    .btn {
        min-height: 44px;
        min-width: 160px;
        padding: 10px 20px;
        font-size: 13px;
        max-width: 100%
    }

    .hero-buttons .btn {
        min-width: 140px;
        max-width: 240px
    }

    nav a {
        font-size: 14px;
        padding: 10px 16px
    }

    .nav-cta {
        margin: 6px 12px
    }

    .rating-summary {
        padding: 16px 12px
    }

    .register-box {
        padding: 16px 12px
    }

    .register-box h3 {
        font-size: 16px
    }
}

@media(max-width:360px) {
    .gallery-grid {
        grid-template-columns: 1fr 1fr;
        gap: 6px
    }

    .process-grid {
        grid-template-columns: 1fr 1fr;
        gap: 8px
    }

    .earn-grid {
        grid-template-columns: 1fr 1fr;
        gap: 8px
    }

    .why-grid {
        grid-template-columns: 1fr 1fr;
        gap: 8px
    }

    .footer-grid {
        grid-template-columns: 1fr;
        gap: 14px
    }

    .register-steps {
        grid-template-columns: 1fr 1fr;
        gap: 6px
    }

    .hero h1 {
        font-size: 19px
    }

    .btn {
        font-size: 12px;
        padding: 8px 14px;
        min-height: 38px;
        min-width: 120px
    }
}

:focus-visible {
    outline: 3px solid var(--primary);
    outline-offset: 2px
}

.about-card h3,
.job-card h3,
.register-box h3 {
    color: #73063f !important
}
