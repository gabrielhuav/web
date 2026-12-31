// Main JavaScript file for Portfolio

// Apply saved institutional palette immediately to avoid flash of default color
(function () {
    try {
        var savedPalette = localStorage.getItem('ea-palette');
        if (savedPalette && /^(android|escom|ipn|uam)$/.test(savedPalette)) {
            if (savedPalette === 'escom') {
                document.documentElement.removeAttribute('data-palette');
            } else {
                document.documentElement.setAttribute('data-palette', savedPalette);
            }
        }
    } catch (e) {}
})();

// Initialize AOS (Animate On Scroll)
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.AOS) {
    AOS.init({
        disable: prefersReducedMotion,
        duration: 600,
        easing: 'ease-out',
        once: true,
        mirror: false
    });
}

// ===== Unified rAF-throttled passive scroll controller =====
(function () {
    var handlers = [];
    var ticking = false;
    window.__registerScrollHandler = function (fn) {
        handlers.push(fn);
    };
    function run() {
        var y = window.scrollY || window.pageYOffset || 0;
        for (var i = 0; i < handlers.length; i++) handlers[i](y);
        ticking = false;
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(run);
        }
    }, { passive: true });
    document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
})();

// Navbar scroll effect
(function () {
    var navbar = null;
    window.__registerScrollHandler(function (y) {
        if (!navbar) navbar = document.querySelector('.navbar');
        if (!navbar) return;
        navbar.classList.toggle('scrolled', y > 50);
    });
})();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        var tabTarget = this.getAttribute('data-open-tab');
        if (tabTarget && window.activateContribTab) {
            window.activateContribTab(tabTarget);
        }
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link highlighting (cached section offsets — no forced reflow on scroll)
(function () {
    var sectionOffsets = [];
    var navLinks = [];
    var lastActive = null;

    function measureSections() {
        var sections = document.querySelectorAll('section[id]');
        navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav .nav-link, .a-nav a[href^="#"]'));
        sectionOffsets = Array.prototype.map.call(sections, function (sec) {
            return { id: sec.getAttribute('id'), top: sec.offsetTop };
        });
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(measureSections, 150);
    }, { passive: true });
    document.addEventListener('DOMContentLoaded', measureSections);
    window.addEventListener('load', measureSections);

    window.__registerScrollHandler(function (y) {
        if (!sectionOffsets.length) measureSections();
        var current = '';
        for (var i = 0; i < sectionOffsets.length; i++) {
            if (y >= sectionOffsets[i].top - 200) {
                current = sectionOffsets[i].id;
            }
        }
        if (current === lastActive) return;
        lastActive = current;
        for (var j = 0; j < navLinks.length; j++) {
            var link = navLinks[j];
            var href = link.getAttribute('href') || '';
            link.classList.toggle('active', href.slice(1) === current);
        }
    });
})();

// Animated counter
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target') || +counter.innerText.replace('+', '');
            const data = +counter.innerText.replace('+', '') || 0;
            
            const time = value / speed;
            if (data < value) {
                counter.innerText = Math.ceil(data + time) + '+';
                setTimeout(animate, 1);
            } else {
                counter.innerText = value + '+';
            }
        }
        animate();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Carrusel automático para imágenes de proyectos
    const carousels = document.querySelectorAll('.project-image-carousel');
    
    carousels.forEach(carousel => {
        const images = carousel.querySelectorAll('.carousel-image');
        const indicators = carousel.querySelectorAll('.indicator');
        let currentIndex = 0;
        
        function showImage(index) {
            // Ocultar todas las imágenes
            images.forEach(img => img.classList.remove('active'));
            indicators.forEach(ind => ind.classList.remove('active'));
            
            // Mostrar imagen actual
            images[index].classList.add('active');
            indicators[index].classList.add('active');
        }
        
        function nextImage() {
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        }
        
        // Cambiar imagen cada 3 segundos
        setInterval(nextImage, 3000);
        
        // Click en indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                showImage(currentIndex);
            });
        });
        
        // Pausar en hover
        carousel.addEventListener('mouseenter', () => {
            carousel.classList.add('paused');
        });
        
        carousel.addEventListener('mouseleave', () => {
            carousel.classList.remove('paused');
        });
    });
});


// Trigger counter animation when in viewport
const observeCounters = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observeCounters.unobserve(entry.target);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        observeCounters.observe(aboutSection);
    }
});

// Skill progress bars animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.progress-bar');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Trigger skill bars animation when in viewport
const observeSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            observeSkills.unobserve(entry.target);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        observeSkills.observe(skillsSection);
    }
});

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual implementation)
            setTimeout(() => {
                // Show success message
                showNotification('¡Mensaje enviado correctamente!', 'success');
                
                // Reset form
                this.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'success' ? 'success' : 'info'} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification) {
            notification.remove();
        }
    }, 5000);
}

// Typing effect for hero section
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-section h1 .text-primary');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 150);
        }, 1000);
    }
});

// Parallax effect for hero content (translates content elements to avoid white background gaps)
(function () {
    var heroContent = null;
    var heroImage = null;
    window.__registerScrollHandler(function (scrolled) {
        if (!heroContent) heroContent = document.querySelector('.hero-content');
        if (!heroImage) heroImage = document.querySelector('.hero-image');
        if (!heroContent && !heroImage) return;
        if (prefersReducedMotion || window.innerWidth < 992) {
            if (heroContent) heroContent.style.transform = '';
            if (heroImage) heroImage.style.transform = '';
            return;
        }
        if (scrolled > 700) return;
        if (heroContent) heroContent.style.transform = 'translateY(' + (scrolled * 0.18) + 'px)';
        if (heroImage) heroImage.style.transform = 'translateY(' + (scrolled * 0.10) + 'px)';
    });
})();

// Project card hover effects
document.addEventListener('DOMContentLoaded', function() {
    if (prefersReducedMotion) return;
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Theme switcher (optional)
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-theme');
    
    if (isDark) {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Back to top button
document.addEventListener('DOMContentLoaded', function() {
    // Create back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'btn btn-primary back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Subir');
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        display: none;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // Show/hide button based on scroll position
    var bttVisible = false;
    window.__registerScrollHandler(function (y) {
        var shouldShow = y > 300;
        if (shouldShow === bttVisible) return;
        bttVisible = shouldShow;
        backToTopBtn.style.display = shouldShow ? 'flex' : 'none';
    });
    
    // Scroll to top functionality
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Console log for developers
console.log(`
    ____             __  ____      ___    
   / __ \\____  _____/ /_/ __/___  / (_)___
  / /_/ / __ \\/ ___/ __/ /_/ __ \\/ / / __ \\
 / ____/ /_/ / /  / /_/ __/ /_/ / / / /_/ /
/_/    \\____/_/   \\__/_/  \\____/_/_/\\____/ 

¡Hola desarrollador! 👋
Si estás viendo esto, probablemente eres un desarrollador curioso.
¡Me encantaría conectar contigo!

Portafolio creado con ❤️ usando Bootstrap 5
`);
// ===== Project category filter (All / Web / Android) =====
document.addEventListener('DOMContentLoaded', function () {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const grid = document.getElementById('projectsGrid');
    if (!filterBtns.length || !grid) return;
    const items = grid.querySelectorAll('[data-category]');
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.getAttribute('data-filter');
            items.forEach(function (it) {
                const show = (f === 'all') || (it.getAttribute('data-category') === f);
                it.style.display = show ? '' : 'none';
            });
            if (window.AOS && AOS.refresh) AOS.refresh();
        });
    });
});

// ===== Project double-carousel showcase (outer = projects, inner = images) =====
(function () {
    function initShowcase(id, projects, labels) {
        var root = document.getElementById(id);
        if (!root || !projects || !projects.length) return;
        var media = root.querySelector('.showcase-media');
        var img = root.querySelector('.sc-img');
        var dots = root.querySelector('.sc-dots');
        var badge = root.querySelector('.sc-badge');
        var badgeText = root.querySelector('.sc-badge-text');
        var nameEl = root.querySelector('.sc-name');
        var descEl = root.querySelector('.sc-desc');
        var techEl = root.querySelector('.sc-tech');
        var linksEl = root.querySelector('.sc-links');
        var counter = root.querySelector('.sc-counter');
        var pills = root.querySelector('.sc-pills');
        var imgPrev = root.querySelector('.sc-img-prev');
        var imgNext = root.querySelector('.sc-img-next');
        var pi = 0, ii = 0, timer = null, hasMountedImg = false;

        var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
        function getPlay(p) {
            for (var i = 0; i < (p.links || []).length; i++) {
                if ((p.links[i].url || '').indexOf('play.google.com') !== -1) return p.links[i].url;
            }
            return null;
        }
        projects.forEach(function (p, idx) {
            var b = document.createElement('button');
            b.className = 'sc-pill';
            b.type = 'button';
            if (getPlay(p)) {
                b.innerHTML = p.name + ' <i class="fas fa-circle-check sc-pill-check"></i>';
                b.title = isES ? 'App oficial en Google Play' : 'Official app on Google Play';
            } else {
                b.textContent = p.name;
            }
            b.addEventListener('click', function () { pi = idx; hasMountedImg = true; renderProject(); });
            pills.appendChild(b);
        });

        // Official Play Store apps get a verified check in the info panel and on the media corner.
        var verified = document.createElement('a');
        verified.className = 'sc-verified';
        verified.target = '_blank';
        verified.rel = 'noopener';
        verified.innerHTML = '<i class="fas fa-circle-check"></i> ' + (isES ? 'Oficial · Google Play' : 'Official · Google Play');
        nameEl.parentNode.insertBefore(verified, nameEl);
        var mediaCheck = document.createElement('a');
        mediaCheck.className = 'sc-media-check';
        mediaCheck.target = '_blank';
        mediaCheck.rel = 'noopener';
        mediaCheck.title = isES ? 'App oficial en Google Play' : 'Official app on Google Play';
        mediaCheck.innerHTML = '<i class="fas fa-circle-check"></i>';
        media.appendChild(mediaCheck);

        function ensureImgMounted() {
            if (!hasMountedImg) {
                hasMountedImg = true;
                renderImage();
            }
        }
        function renderImage() {
            var p = projects[pi];
            img.alt = p.name;
            if (hasMountedImg) {
                img.loading = 'lazy';
                img.decoding = 'async';
                img.src = p.images[ii] || '';
            }
            Array.prototype.forEach.call(dots.children, function (d, k) {
                d.classList.toggle('active', k === ii);
            });
        }
        function buildDots(p) {
            dots.innerHTML = '';
            p.images.forEach(function (_, k) {
                var d = document.createElement('span');
                d.className = 'sc-dot' + (k === 0 ? ' active' : '');
                d.addEventListener('click', function () { ii = k; hasMountedImg = true; renderImage(); restart(); });
                dots.appendChild(d);
            });
            var single = p.images.length <= 1;
            dots.style.display = single ? 'none' : '';
            imgPrev.style.display = single ? 'none' : '';
            imgNext.style.display = single ? 'none' : '';
        }
        function renderProject() {
            ii = 0;
            var p = projects[pi];
            buildDots(p);
            renderImage();
            nameEl.textContent = p.name;
            descEl.textContent = p.desc;
            if (p.badge) {
                badge.style.display = '';
                badge.href = p.badgeUrl || '#';
                badge.title = p.badgeTitle || '';
                badgeText.textContent = p.badgeText || labels.badge;
            } else {
                badge.style.display = 'none';
            }
            var pu = getPlay(p);
            if (pu) {
                verified.style.display = ''; verified.href = pu;
                mediaCheck.style.display = ''; mediaCheck.href = pu;
            } else {
                verified.style.display = 'none';
                mediaCheck.style.display = 'none';
            }
            techEl.innerHTML = '';
            p.tech.forEach(function (t) {
                var s = document.createElement('span');
                s.className = 'tech-badge';
                s.textContent = t;
                techEl.appendChild(s);
            });
            linksEl.innerHTML = '';
            p.links.forEach(function (l, k) {
                var a = document.createElement('a');
                a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
                a.className = 'btn btn-sm ' + (k === 0 ? 'btn-primary' : 'btn-outline-primary') + ' me-2 mb-2';
                a.innerHTML = (l.icon ? '<i class="' + l.icon + '"></i> ' : '') + l.label;
                linksEl.appendChild(a);
            });
            counter.textContent = (pi + 1) + ' / ' + projects.length;
            Array.prototype.forEach.call(pills.children, function (b, k) {
                b.classList.toggle('active', k === pi);
            });
            var active = pills.children[pi];
            if (active && pills.scrollWidth > pills.clientWidth) {
                pills.scrollLeft = Math.max(0, active.offsetLeft - (pills.clientWidth - active.offsetWidth) / 2);
            }
            restart();
        }
        function nextImg() { var p = projects[pi]; ii = (ii + 1) % p.images.length; renderImage(); }
        function prevImg() { var p = projects[pi]; ii = (ii - 1 + p.images.length) % p.images.length; renderImage(); }
        var isOnScreen = false;
        var isHovered = false;
        function stopTimer() {
            if (timer) { clearInterval(timer); timer = null; }
        }
        function restart() {
            stopTimer();
            if (hasMountedImg && isOnScreen && !isHovered && !document.hidden && projects[pi].images.length > 1) {
                timer = setInterval(nextImg, 4000);
            }
        }
        if ('IntersectionObserver' in window) {
            var scObs = new IntersectionObserver(function (entries) {
                isOnScreen = entries[0].isIntersecting;
                if (isOnScreen) {
                    ensureImgMounted();
                    restart();
                } else {
                    stopTimer();
                }
            }, { rootMargin: '250px 0px', threshold: 0.01 });
            scObs.observe(root);
        } else {
            isOnScreen = true;
            ensureImgMounted();
        }
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) stopTimer(); else restart();
        });
        root.querySelector('.sc-next').addEventListener('click', function () { pi = (pi + 1) % projects.length; hasMountedImg = true; renderProject(); });
        root.querySelector('.sc-prev').addEventListener('click', function () { pi = (pi - 1 + projects.length) % projects.length; hasMountedImg = true; renderProject(); });
        imgNext.addEventListener('click', function () { hasMountedImg = true; nextImg(); restart(); });
        imgPrev.addEventListener('click', function () { hasMountedImg = true; prevImg(); restart(); });
        media.addEventListener('mouseenter', function () { isHovered = true; stopTimer(); });
        media.addEventListener('mouseleave', function () { isHovered = false; restart(); });

        renderProject();
    }
    document.addEventListener('DOMContentLoaded', function () {
        if (!window.PROJECT_DATA) return;
        var L = window.SC_LABELS || { badge: 'DB Course' };
        initShowcase('showcase-android', window.PROJECT_DATA.android, L);
        initShowcase('showcase-web', window.PROJECT_DATA.web, L);
    });
})();

// ===== Teaching: expandable course repositories =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.course-repo-toggle').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var panel = document.getElementById(btn.getAttribute('data-target'));
            if (!panel) return;
            var willOpen = panel.hasAttribute('hidden');
            if (willOpen) { panel.removeAttribute('hidden'); } else { panel.setAttribute('hidden', ''); }
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            btn.classList.toggle('open', willOpen);
        });
    });
});

// ===== Mobile hamburger menu toggle (Android / Mobile views) =====
document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.a-nav-toggle');
    var menu = document.getElementById('a-nav-menu');
    if (!toggle || !menu) return;
    function setOpen(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        var icon = toggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !open);
            icon.classList.toggle('fa-times', open);
        }
    }
    toggle.addEventListener('click', function () {
        setOpen(!menu.classList.contains('open'));
    });
    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setOpen(false);
        });
    });
});

// ===== Store & web-research cards: interactive screenshot thumbnails + lazy ambient blur + platform pill + lazy video/YouTube =====
document.addEventListener('DOMContentLoaded', function () {
    var ambientQueue = new WeakMap();
    var ambientObs = ('IntersectionObserver' in window)
        ? new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var fn = ambientQueue.get(entry.target);
                if (fn) {
                    fn();
                    ambientQueue.delete(entry.target);
                }
                ambientObs.unobserve(entry.target);
            });
        }, { rootMargin: '200px 0px' })
        : null;

    var themeUpdaters = [];
    var isDarkNow = function () { return document.documentElement.getAttribute('data-theme') === 'dark'; };

    document.querySelectorAll('.store-card, .web-paper-card').forEach(function (card) {
        var stage = card.querySelector('.store-preview');
        if (!stage) return;
        var videoSrc = stage.getAttribute('data-video-src') || '';
        var ytId = stage.getAttribute('data-yt-id') || '';
        var posterSrc = stage.getAttribute('data-poster') || '';
        var playLabel = stage.getAttribute('data-play-label') || 'Preview';
        var thumbs = card.querySelectorAll('.store-thumb');
        var ambientLoaded = false;
        var currentAmbientSrc = '';

        function setAmbient(src) {
            if (!src) return;
            currentAmbientSrc = src;
            var absUrl = src;
            try { absUrl = new URL(src, window.location.href).href; } catch (e) {}
            stage.style.setProperty('--preview-bg', 'url("' + String(absUrl).replace(/"/g, '\\"') + '")');
            ambientLoaded = true;
        }

        function ensureOverlays() {
            if (card.classList.contains('store-card') && !stage.querySelector('.store-platform-pill')) {
                var isDual = Boolean(card.querySelector('.store-as'));
                var pill = document.createElement('span');
                pill.className = 'store-platform-pill' + (isDual ? ' dual' : '');
                pill.innerHTML = isDual
                    ? '<i class="fab fa-android"></i><i class="fab fa-apple"></i> iOS &amp; Android'
                    : '<i class="fab fa-android"></i> Android';
                stage.appendChild(pill);
            }
            if (!stage.classList.contains('store-preview-video') && !stage.querySelector('.preview-zoom-hint')) {
                var zh = document.createElement('span');
                zh.className = 'preview-zoom-hint';
                zh.setAttribute('aria-hidden', 'true');
                zh.innerHTML = '<i class="fas fa-expand"></i>';
                stage.appendChild(zh);
            }
        }

        var initialImg = stage.querySelector('.store-preview-img');
        if (initialImg && initialImg.getAttribute('src')) {
            currentAmbientSrc = initialImg.getAttribute('src');
            if (isDarkNow() && initialImg.hasAttribute('data-dark')) {
                currentAmbientSrc = initialImg.getAttribute('data-dark');
                initialImg.setAttribute('src', currentAmbientSrc);
            }
            if (ambientObs) {
                ambientQueue.set(stage, function () { setAmbient(currentAmbientSrc); });
                ambientObs.observe(stage);
            } else {
                setAmbient(currentAmbientSrc);
            }
        }
        ensureOverlays();

        function renderImage(src, alt, withPlayOverlay, dLight, dDark) {
            stage.innerHTML = '';
            setAmbient(src);
            var img = document.createElement('img');
            img.className = 'store-preview-img';
            img.loading = 'lazy';
            img.decoding = 'async';
            img.src = src;
            img.alt = alt || '';
            if (dLight) img.setAttribute('data-light', dLight);
            if (dDark) img.setAttribute('data-dark', dDark);
            stage.appendChild(img);
            if (withPlayOverlay && (videoSrc || ytId)) {
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'store-play-btn';
                btn.setAttribute('aria-label', playLabel);
                btn.innerHTML = '<i class="fas fa-play"></i> <span>' + playLabel + '</span>';
                btn.addEventListener('click', mountVideo);
                stage.appendChild(btn);
            }
            ensureOverlays();
        }

        function mountVideo() {
            if (ytId) {
                stage.innerHTML = '';
                var iframe = document.createElement('iframe');
                iframe.className = 'store-iframe';
                iframe.loading = 'lazy';
                iframe.title = playLabel;
                iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
                iframe.allowFullscreen = true;
                stage.appendChild(iframe);
                return;
            }
            if (!videoSrc) return;
            stage.innerHTML = '';
            var v = document.createElement('video');
            v.className = 'store-video';
            v.controls = true;
            v.autoplay = true;
            v.playsInline = true;
            v.preload = 'none';
            if (posterSrc) v.poster = posterSrc;
            var s = document.createElement('source');
            s.src = videoSrc;
            s.type = 'video/mp4';
            v.appendChild(s);
            stage.appendChild(v);
            v.play().catch(function () {});
        }

        var initialPlayBtn = stage.querySelector('.store-play-btn');
        if (initialPlayBtn) {
            initialPlayBtn.addEventListener('click', mountVideo);
        }

        thumbs.forEach(function (btn) {
            btn.addEventListener('click', function () {
                thumbs.forEach(function (t) { t.classList.remove('active'); });
                btn.classList.add('active');
                if (btn.hasAttribute('data-video-trigger')) {
                    mountVideo();
                } else {
                    var full = btn.getAttribute('data-full');
                    var alt = btn.getAttribute('data-alt') || '';
                    if (full) renderImage(full, alt, false, btn.getAttribute('data-light'), btn.getAttribute('data-dark'));
                }
            });
        });

        // Register reactive Light/Dark screenshot updater if this card has paired media
        var hasPaired = card.querySelector('[data-light][data-dark]');
        if (hasPaired) {
            themeUpdaters.push(function (dark) {
                thumbs.forEach(function (btn) {
                    var lUrl = btn.getAttribute('data-light');
                    var dUrl = btn.getAttribute('data-dark');
                    if (!lUrl || !dUrl) return;
                    var nextUrl = dark ? dUrl : lUrl;
                    btn.setAttribute('data-full', nextUrl);
                    var ti = btn.querySelector('img');
                    if (ti && ti.getAttribute('src') !== nextUrl) {
                        ti.setAttribute('src', nextUrl);
                    }
                });
                var activeThumb = card.querySelector('.store-thumb.active[data-light][data-dark]');
                var previewImg = stage.querySelector('.store-preview-img');
                if (previewImg) {
                    var pLight = (activeThumb && activeThumb.getAttribute('data-light')) || previewImg.getAttribute('data-light');
                    var pDark = (activeThumb && activeThumb.getAttribute('data-dark')) || previewImg.getAttribute('data-dark');
                    if (pLight && pDark) {
                        var nextPreview = dark ? pDark : pLight;
                        previewImg.setAttribute('data-light', pLight);
                        previewImg.setAttribute('data-dark', pDark);
                        if (previewImg.getAttribute('src') !== nextPreview) {
                            previewImg.setAttribute('src', nextPreview);
                        }
                        if (activeThumb) {
                            var nextAlt = activeThumb.getAttribute('data-alt');
                            if (nextAlt) previewImg.setAttribute('alt', nextAlt);
                        }
                        currentAmbientSrc = nextPreview;
                        if (ambientLoaded) {
                            setAmbient(nextPreview);
                        } else if (ambientObs) {
                            ambientQueue.set(stage, function () { setAmbient(currentAmbientSrc); });
                        }
                    }
                }
            });
        }
    });

    function syncThemeMedia() {
        var dark = isDarkNow();
        themeUpdaters.forEach(function (fn) { fn(dark); });
    }
    window.syncThemeMedia = syncThemeMedia;
    syncThemeMedia();

    if ('MutationObserver' in window) {
        var themeMo = new MutationObserver(function () { syncThemeMedia(); });
        themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
});

// ===== Interactive Student Contributions: tabs, pagination, broken-image fallback =====
document.addEventListener('DOMContentLoaded', function () {
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    // 1. iOS segmented tabs (with lazy-mounting of deferred tab panels)
    var tabPaginationArgs = {
        'panel-db':      ['db-grid', 'db-filters', 'db-more', 'equipos', 'teams'],
        'panel-db262':   ['db262-grid', 'db262-filters', 'db262-more', 'proyectos', 'projects'],
        'panel-db261':   ['db261-grid', 'db261-filters', 'db261-more', 'proyectos', 'projects'],
        'panel-damn261': ['damn261-grid', 'damn261-filters', 'damn261-more', 'proyectos', 'projects']
    };
    function ensurePanelMounted(targetId) {
        if (targetId === 'panel-db' && window.mountDb2027) {
            window.mountDb2027();
        } else if (window.mountArchivePanel && tabPaginationArgs[targetId]) {
            window.mountArchivePanel(targetId);
        } else if (targetId === 'panel-photos' && window.mountStudentPhotos) {
            window.mountStudentPhotos();
        }
        var args = tabPaginationArgs[targetId];
        if (args) setupPagination(args[0], args[1], args[2], args[3], args[4]);
    }
    function activateContribTab(targetId) {
        if (!targetId) return;
        ensurePanelMounted(targetId);
        document.querySelectorAll('.contrib-tabs').forEach(function (tablist) {
            var tabs = tablist.querySelectorAll('.contrib-tab');
            var hasMatch = Array.prototype.some.call(tabs, function (t) { return t.getAttribute('data-target') === targetId; });
            if (!hasMatch) return;
            tabs.forEach(function (t) {
                var isActive = (t.getAttribute('data-target') === targetId);
                t.classList.toggle('active', isActive);
                t.setAttribute('aria-selected', isActive ? 'true' : 'false');
                var pid = t.getAttribute('data-target');
                var panel = pid ? document.getElementById(pid) : null;
                if (panel) panel.hidden = !isActive;
            });
        });
        if (window.AOS && AOS.refresh) AOS.refresh();
    }
    window.activateContribTab = activateContribTab;

    document.querySelectorAll('.contrib-tabs').forEach(function (tablist) {
        var tabs = tablist.querySelectorAll('.contrib-tab');
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                activateContribTab(tab.getAttribute('data-target'));
            });
        });
    });

    // 2. Graceful branded fallback for dead external images inside student contribution grids
    function guardImages(grid) {
        if (!grid) return;
        grid.querySelectorAll('img').forEach(function (img) {
            function replaceWithPlaceholder() {
                var media = img.parentElement;
                if (!media || media.querySelector('.damn-cover, .damn-ph')) return;
                var card = media.closest('.damn-card');
                var h4 = card ? card.querySelector('h4') : null;
                var title = (h4 && h4.textContent.trim()) ? h4.textContent.trim() : (isES ? 'Proyecto de alumno' : 'Student project');
                var techEl = card ? card.querySelector('.damn-tech span') : null;
                var tech = (techEl && techEl.textContent.trim()) ? techEl.textContent.trim() : '';
                var hay = (title + ' ' + tech).toLowerCase();
                var isGame = /(godot|juego|game|arcade|ritmo|knight|chess|buscaminas|memorama|blackjack|tiro|tron|pixel|dojo)/.test(hay);

                media.innerHTML = '';
                var cover = document.createElement('div');
                cover.className = 'damn-cover';
                cover.setAttribute('aria-label', title);

                var icoWrap = document.createElement('span');
                icoWrap.className = 'damn-cover-ico';
                icoWrap.setAttribute('aria-hidden', 'true');
                var ico = document.createElement('i');
                ico.className = isGame ? 'fas fa-gamepad' : 'fab fa-android';
                icoWrap.appendChild(ico);

                var tEl = document.createElement('span');
                tEl.className = 'damn-cover-title';
                tEl.textContent = title;

                var pill = document.createElement('span');
                pill.className = 'damn-cover-pill';
                pill.textContent = tech
                    ? (tech + (isES ? ' · Ver ficha' : ' · View details'))
                    : (isES ? 'Ver ficha en GitHub' : 'View on GitHub');

                cover.appendChild(icoWrap);
                cover.appendChild(tEl);
                cover.appendChild(pill);
                media.appendChild(cover);
            }
            function checkBrokenYtThumb() {
                if (img.naturalWidth === 0) {
                    replaceWithPlaceholder();
                } else if (img.naturalWidth === 120 && img.naturalHeight === 90 && (img.src || '').indexOf('img.youtube.com') !== -1) {
                    replaceWithPlaceholder();
                }
            }
            img.addEventListener('error', replaceWithPlaceholder);
            img.addEventListener('load', checkBrokenYtThumb);
            if (img.complete) checkBrokenYtThumb();
        });
    }

    // 3. Clean 6-card initial pagination + Show all / Show less toggle (idempotent)
    function setupPagination(gridId, filtersId, moreBtnId, nounES, nounEN) {
        var grid = document.getElementById(gridId);
        var filters = document.getElementById(filtersId);
        var moreBtn = document.getElementById(moreBtnId);
        if (!grid || !grid.children.length || grid.dataset.paginated === '1') return;
        grid.dataset.paginated = '1';
        if (gridId === 'damn-grid') guardImages(grid);
        if (!moreBtn) return;

        var LIMIT = 6;
        var expanded = false;
        var activeQuery = '';

        // Add live search input above filters inside each panel
        if (filters && filters.parentNode && !filters.parentNode.querySelector('.contrib-search-wrap[data-for="' + gridId + '"]')) {
            var sw = document.createElement('div');
            sw.className = 'contrib-search-wrap';
            sw.setAttribute('data-for', gridId);
            var si = document.createElement('i');
            si.className = 'fas fa-search';
            si.setAttribute('aria-hidden', 'true');
            var inp = document.createElement('input');
            inp.type = 'search';
            inp.className = 'contrib-search';
            inp.setAttribute('aria-label', isES ? 'Buscar proyecto, @autor o tecnología' : 'Search project, @author, or tech');
            inp.placeholder = isES ? 'Buscar proyecto, @autor o tecnología…' : 'Search project, @author, or tech…';
            sw.appendChild(si);
            sw.appendChild(inp);
            filters.parentNode.insertBefore(sw, filters);
            inp.addEventListener('input', function () {
                activeQuery = (inp.value || '').trim().toLowerCase();
                expanded = Boolean(activeQuery);
                applySearch();
                update();
            });
        }

        function applySearch() {
            Array.prototype.forEach.call(grid.children, function (cd) {
                var catHidden = cd.getAttribute('data-cat-hidden') === '1';
                if (catHidden) {
                    cd.hidden = true;
                    return;
                }
                if (!activeQuery) {
                    cd.hidden = false;
                    return;
                }
                var txt = (cd.textContent || '').toLowerCase();
                cd.hidden = txt.indexOf(activeQuery) === -1;
            });
        }

        function update() {
            var visible = Array.prototype.filter.call(grid.children, function (cd) { return !cd.hidden; });
            var total = visible.length;
            visible.forEach(function (cd, idx) {
                cd.classList.toggle('is-collapsed', !expanded && idx >= LIMIT);
            });
            Array.prototype.forEach.call(grid.children, function (cd) {
                if (cd.hidden) cd.classList.remove('is-collapsed');
            });
            if (total <= LIMIT) {
                moreBtn.hidden = true;
            } else {
                moreBtn.hidden = false;
                if (expanded) {
                    moreBtn.innerHTML = '<i class="fas fa-chevron-up"></i> ' + (isES ? 'Mostrar menos' : 'Show less');
                } else {
                    moreBtn.innerHTML = '<i class="fas fa-chevron-down"></i> ' + (isES ? 'Ver todos (' + total + ' ' + nounES + ')' : 'Show all (' + total + ' ' + nounEN + ')');
                }
            }
        }

        moreBtn.addEventListener('click', function () {
            expanded = !expanded;
            update();
        });

        if (filters) {
            filters.addEventListener('click', function (e) {
                var btn = e.target.closest('.damn-filter');
                if (!btn) return;
                // Wait for grid renderer's own click handler to set card.hidden
                setTimeout(function () {
                    var visibleCount = 0;
                    Array.prototype.forEach.call(grid.children, function (cd) {
                        cd.setAttribute('data-cat-hidden', cd.hidden ? '1' : '0');
                        if (!cd.hidden) visibleCount++;
                    });
                    var isAll = (visibleCount === grid.children.length);
                    expanded = !isAll || Boolean(activeQuery);
                    applySearch();
                    update();
                }, 0);
            });
        }

        update();
    }

    setupPagination('damn-grid', 'damn-filters', 'damn-more', 'proyectos', 'projects');
    setupPagination('db-grid', 'db-filters', 'db-more', 'equipos', 'teams');
    setupPagination('db262-grid', 'db262-filters', 'db262-more', 'proyectos', 'projects');
    setupPagination('db261-grid', 'db261-filters', 'db261-more', 'proyectos', 'projects');
    setupPagination('damn261-grid', 'damn261-filters', 'damn261-more', 'proyectos', 'projects');

    // 4. Shortcuts (e.g. from #web) that open a specific student-course tab
    document.addEventListener('click', function (e) {
        var link = e.target && e.target.closest ? e.target.closest('[data-open-tab]') : null;
        if (!link) return;
        activateContribTab(link.getAttribute('data-open-tab'));
    });
});

// ===== Protected watermarked <canvas> gallery: Fotos con mis estudiantes =====
document.addEventListener('DOMContentLoaded', function () {
    var block = document.getElementById('student-photos');
    var grid = document.getElementById('student-photos-grid');
    if (!block || !grid) return;

    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
    var watermarkText = '© Gabriel Hurtado Avilés · UAM / IPN';
    var W = 640;
    var H = 480;

    // Populate this array with { src: 'assets/images/students/foto1.jpg', captionES: '...', captionEN: '...' }
    // when adding real photos. Images are drawn straight onto <canvas> pixels with a baked-in watermark.
    window.STUDENT_PHOTOS = window.STUDENT_PHOTOS || [];

    var placeholders = isES
        ? [
            { title: 'ESCOM · Apps Móviles', sub: 'Próximamente' },
            { title: 'ESCOM · Bases de Datos', sub: 'Próximamente' },
            { title: 'UAM Azcapotzalco', sub: 'Próximamente' },
            { title: 'Congresos y coloquios', sub: 'Próximamente' }
        ]
        : [
            { title: 'ESCOM · Mobile Apps', sub: 'Coming soon' },
            { title: 'ESCOM · Databases', sub: 'Coming soon' },
            { title: 'UAM Azcapotzalco', sub: 'Coming soon' },
            { title: 'Conferences & talks', sub: 'Coming soon' }
        ];

    function drawTiledWatermark(ctx, alpha) {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        ctx.rotate(-28 * Math.PI / 180);
        ctx.font = '700 18px Inter, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha + ')';
        for (var y = -H; y <= H; y += 78) {
            for (var x = -W; x <= W; x += 330) {
                ctx.fillText(watermarkText, x + (Math.round(y / 78) % 2 ? 120 : 0), y);
            }
        }
        ctx.restore();
    }

    function getPaletteCanvasColors() {
        var cs = getComputedStyle(document.documentElement);
        return {
            accentRgb: (cs.getPropertyValue('--ea-accent-rgb') || '').trim() || '0, 102, 153',
            brightRgb: (cs.getPropertyValue('--ea-accent-bright-rgb') || '').trim() || '56, 189, 248',
            lightHex: (cs.getPropertyValue('--ea-accent-light') || '').trim() || '#7dd3fc'
        };
    }

    function drawPlaceholder(canvas, title, sub) {
        canvas.width = W;
        canvas.height = H;
        var ctx = canvas.getContext('2d');
        if (!ctx) return;

        var pal = getPaletteCanvasColors();

        var grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0f1a24');
        grad.addColorStop(1, '#1b2a36');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Subtle palette-aware radial accent
        var glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 10, W * 0.85, H * 0.15, 240);
        glow.addColorStop(0, 'rgba(' + pal.accentRgb + ', 0.32)');
        glow.addColorStop(1, 'rgba(' + pal.accentRgb + ', 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        drawTiledWatermark(ctx, 0.13);

        // Center badge icon (camera silhouette)
        ctx.save();
        ctx.strokeStyle = 'rgba(' + pal.brightRgb + ', 0.88)';
        ctx.fillStyle = 'rgba(' + pal.accentRgb + ', 0.18)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 46, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = pal.lightHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(W / 2 - 18, H / 2 - 56, 36, 24);
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 44, 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#ffffff';
        ctx.font = '700 24px Poppins, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, W / 2, H / 2 + 34);

        ctx.fillStyle = pal.lightHex;
        ctx.font = '600 16px Inter, sans-serif';
        ctx.fillText(sub.toUpperCase(), W / 2, H / 2 + 68);

        // Corner attribution stamp
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.font = '600 12px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('© Gabriel Hurtado', W - 16, H - 16);
    }

    function paintBitmapOnCanvas(canvas, bmp) {
        var ctx = canvas.getContext('2d');
        if (!ctx) return;
        // Dark slate background + fit (contain) so no student on the edges and no bottom copyright bar is ever cropped
        var grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0f1a24');
        grad.addColorStop(1, '#1b2a36');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
        var scale = Math.min(W / bmp.width, H / bmp.height);
        var dw = bmp.width * scale;
        var dh = bmp.height * scale;
        var dx = (W - dw) / 2;
        var dy = (H - dh) / 2;
        ctx.drawImage(bmp, dx, dy, dw, dh);
    }

    function hardenCanvas(canvas) {
        try {
            Object.defineProperty(canvas, 'toDataURL', {
                value: function () { return ''; },
                configurable: false,
                writable: false
            });
            Object.defineProperty(canvas, 'toBlob', {
                value: function (cb) { if (typeof cb === 'function') cb(null); },
                configurable: false,
                writable: false
            });
        } catch (e) {
            canvas.toDataURL = function () { return ''; };
            canvas.toBlob = function (cb) { if (typeof cb === 'function') cb(null); };
        }
    }

    function loadAndPaintPhoto(canvas, item) {
        if (canvas.dataset.loaded === '1' || canvas.dataset.loading === '1') return;
        canvas.dataset.loading = '1';
        function onFail() {
            canvas.dataset.loading = '0';
            drawPlaceholder(canvas, isES ? (item.captionES || 'Foto con estudiantes') : (item.captionEN || 'Student photo'), isES ? 'No disponible' : 'Unavailable');
        }
        function renderFromBlob(blob) {
            if (window.createImageBitmap) {
                createImageBitmap(blob).then(function (bmp) {
                    paintBitmapOnCanvas(canvas, bmp);
                    if (bmp.close) bmp.close();
                    canvas.dataset.loaded = '1';
                    canvas.dataset.loading = '0';
                }).catch(fallbackImgBlob);
            } else {
                fallbackImgBlob();
            }
            function fallbackImgBlob() {
                var objUrl = URL.createObjectURL(blob);
                var img = new Image();
                img.onload = function () {
                    paintBitmapOnCanvas(canvas, img);
                    URL.revokeObjectURL(objUrl);
                    canvas.dataset.loaded = '1';
                    canvas.dataset.loading = '0';
                };
                img.onerror = function () {
                    URL.revokeObjectURL(objUrl);
                    onFail();
                };
                img.src = objUrl;
            }
        }
        if (window.fetch) {
            fetch(item.src, { credentials: 'same-origin' })
                .then(function (r) {
                    if (!r.ok) throw new Error('HTTP ' + r.status);
                    return r.blob();
                })
                .then(renderFromBlob)
                .catch(onFail);
        } else {
            var img = new Image();
            img.onload = function () {
                paintBitmapOnCanvas(canvas, img);
                canvas.dataset.loaded = '1';
                canvas.dataset.loading = '0';
            };
            img.onerror = onFail;
            img.src = item.src;
        }
    }

    function makeCard(canvas, caption, cat) {
        var card = document.createElement('div');
        card.className = 'student-photo-card';
        if (cat) card.setAttribute('data-photo-cat', cat);
        var frame = document.createElement('div');
        frame.className = 'student-photo-frame';
        frame.appendChild(canvas);
        var shield = document.createElement('div');
        shield.className = 'photo-shield';
        shield.setAttribute('aria-hidden', 'true');
        frame.appendChild(shield);
        card.appendChild(frame);
        var cap = document.createElement('div');
        cap.className = 'student-photo-cap';
        cap.textContent = caption;
        card.appendChild(cap);
        return card;
    }

    var photosMounted = false;
    function mountStudentPhotos() {
        if (photosMounted) return;
        photosMounted = true;
        grid.innerHTML = '';

        var list = Array.isArray(window.STUDENT_PHOTOS) ? window.STUDENT_PHOTOS : [];
        if (list.length > 0) {
            var LIMIT = 8;
            var activeCat = 'all';
            var expanded = false;
            var photoItems = [];

            var catDefs = isES
                ? [
                    { id: 'all', label: 'Todas' },
                    { id: 'bd', label: 'Bases de Datos' },
                    { id: 'tc', label: 'Teoría de la Computación' },
                    { id: 'mob', label: 'Apps Móviles' },
                    { id: 'is', label: 'Ing. de Software' },
                    { id: 'other', label: 'Otros' }
                ]
                : [
                    { id: 'all', label: 'All' },
                    { id: 'bd', label: 'Databases' },
                    { id: 'tc', label: 'Theory of Computation' },
                    { id: 'mob', label: 'Mobile Apps' },
                    { id: 'is', label: 'Software Eng.' },
                    { id: 'other', label: 'Other' }
                ];

            var fbar = document.createElement('div');
            fbar.className = 'student-photos-filters';
            fbar.setAttribute('role', 'group');
            fbar.setAttribute('aria-label', isES ? 'Filtrar fotos por materia' : 'Filter photos by course');

            var moreWrap = document.createElement('div');
            moreWrap.className = 'student-photos-more-wrap';
            var moreBtn = document.createElement('button');
            moreBtn.type = 'button';
            moreBtn.className = 'contrib-more-btn student-photos-more';
            moreWrap.appendChild(moreBtn);

            var copyNote = document.createElement('p');
            copyNote.className = 'student-photos-copyright';
            copyNote.innerHTML = isES
                ? '<i class="fas fa-copyright"></i> Gabriel Hurtado Avilés · IPN ESCOM — Fotos con marca de agua incrustada y metadatos EXIF eliminados. Uso exclusivo de visualización.'
                : '<i class="fas fa-copyright"></i> Gabriel Hurtado Avilés · IPN ESCOM — Photos carry a baked-in watermark with EXIF metadata stripped. View-only gallery.';

            var photoQueue = new WeakMap();
            var photoObs = ('IntersectionObserver' in window)
                ? new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        var rec = photoQueue.get(entry.target);
                        if (rec) {
                            loadAndPaintPhoto(rec.canvas, rec.item);
                            photoQueue.delete(entry.target);
                        }
                        photoObs.unobserve(entry.target);
                    });
                }, { rootMargin: '150px 0px' })
                : null;

            list.forEach(function (item) {
                var capText = isES ? (item.captionES || 'Foto con estudiantes') : (item.captionEN || 'Student photo');
                var canvas = document.createElement('canvas');
                canvas.className = 'student-photo-canvas';
                canvas.setAttribute('aria-label', capText);
                drawPlaceholder(canvas, capText, isES ? 'Cargando...' : 'Loading...');
                hardenCanvas(canvas);
                var card = makeCard(canvas, capText, item.cat || 'other');
                grid.appendChild(card);
                photoItems.push({ card: card, canvas: canvas, item: item, cat: item.cat || 'other' });
            });

            function scheduleVisibleLoads() {
                photoItems.forEach(function (rec) {
                    if (rec.card.hidden || rec.card.classList.contains('is-collapsed')) return;
                    if (rec.canvas.dataset.loaded === '1' || rec.canvas.dataset.loading === '1') return;
                    if (photoObs) {
                        photoQueue.set(rec.card, rec);
                        photoObs.observe(rec.card);
                    } else {
                        loadAndPaintPhoto(rec.canvas, rec.item);
                    }
                });
            }

            function applyView() {
                var matching = photoItems.filter(function (rec) {
                    return activeCat === 'all' || rec.cat === activeCat;
                });
                photoItems.forEach(function (rec) {
                    var ok = (activeCat === 'all' || rec.cat === activeCat);
                    rec.card.hidden = !ok;
                    if (!ok) rec.card.classList.remove('is-collapsed');
                });
                matching.forEach(function (rec, idx) {
                    rec.card.classList.toggle('is-collapsed', !expanded && idx >= LIMIT);
                });
                if (matching.length <= LIMIT) {
                    moreBtn.hidden = true;
                } else {
                    moreBtn.hidden = false;
                    moreBtn.innerHTML = expanded
                        ? '<i class="fas fa-chevron-up"></i> ' + (isES ? 'Mostrar menos' : 'Show less')
                        : '<i class="fas fa-chevron-down"></i> ' + (isES ? 'Ver todas (' + matching.length + ' fotos)' : 'Show all (' + matching.length + ' photos)');
                }
                scheduleVisibleLoads();
            }

            catDefs.forEach(function (cd) {
                var count = cd.id === 'all' ? list.length : list.filter(function (x) { return (x.cat || 'other') === cd.id; }).length;
                if (cd.id !== 'all' && !count) return;
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'damn-filter' + (cd.id === 'all' ? ' active' : '');
                b.appendChild(document.createTextNode(cd.label + ' '));
                var sp = document.createElement('span');
                sp.className = 'n';
                sp.textContent = count;
                b.appendChild(sp);
                b.addEventListener('click', function () {
                    fbar.querySelectorAll('.damn-filter').forEach(function (x) { x.classList.remove('active'); });
                    b.classList.add('active');
                    activeCat = cd.id;
                    expanded = (cd.id !== 'all');
                    applyView();
                });
                fbar.appendChild(b);
            });

            moreBtn.addEventListener('click', function () {
                expanded = !expanded;
                applyView();
            });

            grid.parentNode.insertBefore(fbar, grid);
            grid.parentNode.appendChild(moreWrap);
            grid.parentNode.appendChild(copyNote);
            applyView();
        } else {
            var placeholderCanvases = [];
            placeholders.forEach(function (ph) {
                var canvas = document.createElement('canvas');
                canvas.className = 'student-photo-canvas';
                canvas.setAttribute('aria-label', ph.title + ' — ' + ph.sub);
                drawPlaceholder(canvas, ph.title, ph.sub);
                hardenCanvas(canvas);
                placeholderCanvases.push({ canvas: canvas, ph: ph });
                grid.appendChild(makeCard(canvas, ph.title));
            });
            window.addEventListener('ea-palette-change', function () {
                placeholderCanvases.forEach(function (entry) {
                    drawPlaceholder(entry.canvas, entry.ph.title, entry.ph.sub);
                });
            });
        }
    }
    window.mountStudentPhotos = mountStudentPhotos;
    var photosPanel = document.getElementById('panel-photos');
    if (!photosPanel || !photosPanel.hasAttribute('hidden')) {
        mountStudentPhotos();
    }

    // Deterrents against right-click, drag, copy, save & print-screen shortcuts inside this block
    ['contextmenu', 'dragstart', 'selectstart', 'copy', 'cut'].forEach(function (evt) {
        block.addEventListener(evt, function (e) {
            e.preventDefault();
            return false;
        }, true);
    });
    block.addEventListener('mousedown', function (e) {
        if (e.button === 2) {
            e.preventDefault();
            return false;
        }
    }, true);
    block.addEventListener('keydown', function (e) {
        var k = (e.key || '').toLowerCase();
        if (k === 'printscreen' || ((e.ctrlKey || e.metaKey) && (k === 's' || k === 'c' || k === 'u' || k === 'p'))) {
            e.preventDefault();
            return false;
        }
    });
});

// ===== Visual & UX upgrades: scroll progress bar, pub filters, SCARA lazy videos, copy-email, keyboard showcase =====
document.addEventListener('DOMContentLoaded', function () {
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    // 1. Scroll progress bar (registered in unified rAF scroll loop)
    if (!document.querySelector('.ea-scroll-progress')) {
        var bar = document.createElement('div');
        bar.className = 'ea-scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);
        window.__registerScrollHandler(function (y) {
            var docH = document.documentElement.scrollHeight - window.innerHeight;
            var pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
            bar.style.width = pct.toFixed(2) + '%';
        });
    }

    // 2. Publication category filters
    var pubCards = Array.prototype.slice.call(document.querySelectorAll('.publication-card'));
    if (pubCards.length > 0) {
        var pubGridHost = document.querySelector('.pub-grid') || (pubCards[0].closest('.row'));
        if (pubGridHost && pubGridHost.parentNode) {
            var isRow = pubGridHost.classList.contains('row');
            var entries = pubCards.map(function (card) {
                var typeTxt = ((card.querySelector('.pub-type') || {}).textContent || '').toLowerCase();
                var cat = 'journal';
                if (typeTxt.indexOf('memorias') !== -1 || typeTxt.indexOf('proceedings') !== -1 || typeTxt.indexOf('congreso') !== -1) {
                    cat = 'proceedings';
                } else if (typeTxt.indexOf('capítulo de libro') !== -1 || typeTxt.indexOf('book chapter') !== -1) {
                    cat = 'chapter';
                } else if (typeTxt.indexOf('tesis') !== -1 || typeTxt.indexOf('thesis') !== -1) {
                    cat = 'thesis';
                }
                return { card: card, wrap: isRow ? card.parentElement : card, cat: cat };
            });

            var labels = isES
                ? { all: 'Todas', journal: 'Revistas', proceedings: 'Congresos', chapter: 'Capítulos', thesis: 'Tesis' }
                : { all: 'All', journal: 'Journals', proceedings: 'Proceedings', chapter: 'Book Chapters', thesis: 'Theses' };
            var order = ['all', 'journal', 'proceedings', 'chapter', 'thesis'];
            var fbar = document.createElement('div');
            fbar.className = 'pub-filters';
            fbar.setAttribute('role', 'group');
            fbar.setAttribute('aria-label', isES ? 'Filtrar publicaciones' : 'Filter publications');

            order.forEach(function (cat) {
                var count = cat === 'all' ? entries.length : entries.filter(function (x) { return x.cat === cat; }).length;
                if (cat !== 'all' && count === 0) return;
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'pub-filter' + (cat === 'all' ? ' active' : '');
                b.appendChild(document.createTextNode(labels[cat] + ' '));
                var n = document.createElement('span');
                n.className = 'n';
                n.textContent = count;
                b.appendChild(n);
                b.addEventListener('click', function () {
                    fbar.querySelectorAll('.pub-filter').forEach(function (x) { x.classList.remove('active'); });
                    b.classList.add('active');
                    entries.forEach(function (x) {
                        x.wrap.hidden = (cat !== 'all' && x.cat !== cat);
                    });
                    if (window.AOS && AOS.refresh) AOS.refresh();
                });
                fbar.appendChild(b);
            });
            pubGridHost.parentNode.insertBefore(fbar, pubGridHost);
        }
    }

    // 3. Lazy YouTube click-to-play for publication videos (SCARA / Antropomórfico)
    document.querySelectorAll('.pub-video-card[data-yt-id]').forEach(function (card) {
        var stage = card.querySelector('.pub-video-stage');
        var ytId = card.getAttribute('data-yt-id');
        var title = card.getAttribute('data-yt-title') || 'YouTube video';
        if (!stage || !ytId) return;
        stage.addEventListener('click', function () {
            if (stage.querySelector('iframe')) return;
            stage.innerHTML = '';
            var iframe = document.createElement('iframe');
            iframe.className = 'pub-video-iframe';
            iframe.loading = 'lazy';
            iframe.title = title;
            iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.allowFullscreen = true;
            stage.appendChild(iframe);
        });
    });

    // 4. One-click copy email button next to mailto CTA in #contact
    var mailCta = document.querySelector('#contact a[href^="mailto:gabrielhuav@gmail.com"]');
    if (mailCta && mailCta.parentNode && !document.querySelector('.copy-email-btn')) {
        var cbtn = document.createElement('button');
        cbtn.type = 'button';
        cbtn.className = 'copy-email-btn';
        cbtn.innerHTML = '<i class="fas fa-copy"></i> <span>' + (isES ? 'Copiar correo' : 'Copy email') + '</span>';
        cbtn.addEventListener('click', function () {
            var email = 'gabrielhuav@gmail.com';
            function showCopied() {
                cbtn.classList.add('copied');
                cbtn.innerHTML = '<i class="fas fa-check"></i> <span>' + (isES ? '¡Copiado!' : 'Copied!') + '</span>';
                setTimeout(function () {
                    cbtn.classList.remove('copied');
                    cbtn.innerHTML = '<i class="fas fa-copy"></i> <span>' + (isES ? 'Copiar correo' : 'Copy email') + '</span>';
                }, 1800);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
            } else {
                var ta = document.createElement('textarea');
                ta.value = email;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); } catch (err) {}
                document.body.removeChild(ta);
                showCopied();
            }
        });
        mailCta.parentNode.insertBefore(cbtn, mailCta.nextSibling);
    }

    // 5. Keyboard arrows inside project showcases
    document.querySelectorAll('.project-showcase').forEach(function (sc) {
        sc.setAttribute('tabindex', '0');
        sc.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') {
                var prev = sc.querySelector('.sc-prev');
                if (prev) prev.click();
            } else if (e.key === 'ArrowRight') {
                var next = sc.querySelector('.sc-next');
                if (next) next.click();
            }
        });
    });
});

// ===== Flagship Polish v2: Bento Hero Card, Impact Strip, Browser Frame, Lightbox & Theme Toggle =====
document.addEventListener('DOMContentLoaded', function () {
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    // 1. iOS Light / Dark Theme Toggle + dynamic <meta name="theme-color">
    var THEME_COLORS = { escom: '#006699', ipn: '#6c1d45', uam: '#cd032e', android: '#16a34a' };
    function syncThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) return;
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        var pal = document.documentElement.getAttribute('data-palette') || 'escom';
        meta.setAttribute('content', isDark ? '#0f1722' : (THEME_COLORS[pal] || THEME_COLORS.escom));
    }

    var savedTheme = null;
    try { savedTheme = localStorage.getItem('ea-theme'); } catch (e) {}
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    syncThemeColor();
    var navHost = document.querySelector('.a-nav') || document.querySelector('.language-switch');
    if (navHost && !document.querySelector('.ea-theme-toggle')) {
        var tbtn = document.createElement('button');
        tbtn.type = 'button';
        tbtn.className = 'ea-theme-toggle';
        function syncThemeIcon() {
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            tbtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            tbtn.setAttribute('aria-label', isDark ? (isES ? 'Cambiar a modo claro' : 'Switch to light mode') : (isES ? 'Cambiar a modo oscuro' : 'Switch to dark mode'));
            tbtn.title = tbtn.getAttribute('aria-label');
        }
        syncThemeIcon();
        tbtn.addEventListener('click', function () {
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            var next = isDark ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('ea-theme', next); } catch (e) {}
            syncThemeIcon();
            syncThemeColor();
        });
        navHost.appendChild(tbtn);
    }
    if (navHost && !document.querySelector('.ea-print-btn')) {
        var prBtn = document.createElement('button');
        prBtn.type = 'button';
        prBtn.className = 'ea-print-btn';
        prBtn.innerHTML = '<i class="fas fa-print" aria-hidden="true"></i>';
        prBtn.setAttribute('aria-label', isES ? 'Imprimir o guardar CV en PDF' : 'Print or save CV as PDF');
        prBtn.title = prBtn.getAttribute('aria-label');
        prBtn.addEventListener('click', function () { window.print(); });
        navHost.appendChild(prBtn);
    }

    // 1b. Institutional 4-Palette Switcher (Azul ESCOM → Guinda IPN → Rojo UAM AZC → Verde Android)
    var PALETTE_ORDER = ['escom', 'ipn', 'uam', 'android'];
    var PALETTES = {
        escom:   { es: 'Azul ESCOM',    en: 'ESCOM Blue',    dot: '#006699' },
        ipn:     { es: 'Guinda IPN',    en: 'IPN Burgundy',  dot: '#6c1d45' },
        uam:     { es: 'Rojo UAM AZC',  en: 'UAM AZC Red',   dot: '#cd032e' },
        android: { es: 'Verde Android', en: 'Android Green', dot: '#16a34a' }
    };
    var currentPalette = 'escom';
    try {
        var sp = localStorage.getItem('ea-palette');
        if (sp && PALETTES[sp]) currentPalette = sp;
    } catch (e) {}

    var paletteToast = document.createElement('div');
    paletteToast.className = 'ea-palette-toast';
    paletteToast.setAttribute('role', 'status');
    paletteToast.setAttribute('aria-live', 'polite');
    var ptLabel = document.createElement('span');
    ptLabel.className = 'ea-pt-label';
    var ptSwatches = document.createElement('span');
    ptSwatches.className = 'ea-pt-swatches';
    PALETTE_ORDER.forEach(function (key) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'ea-pt-dot';
        dot.setAttribute('data-palette-opt', key);
        dot.style.setProperty('--dot-c', PALETTES[key].dot);
        var nm = isES ? PALETTES[key].es : PALETTES[key].en;
        dot.title = nm;
        dot.setAttribute('aria-label', nm);
        dot.addEventListener('click', function () {
            applyPalette(key, true);
            popTriggers();
        });
        ptSwatches.appendChild(dot);
    });
    paletteToast.appendChild(ptLabel);
    paletteToast.appendChild(ptSwatches);
    document.body.appendChild(paletteToast);

    var toastTimer = null;
    var toastHovered = false;
    function scheduleToastHide() {
        if (toastTimer) clearTimeout(toastTimer);
        if (toastHovered) return;
        toastTimer = setTimeout(function () {
            paletteToast.classList.remove('show');
        }, 2800);
    }
    paletteToast.addEventListener('mouseenter', function () {
        toastHovered = true;
        if (toastTimer) clearTimeout(toastTimer);
    });
    paletteToast.addEventListener('mouseleave', function () {
        toastHovered = false;
        scheduleToastHide();
    });

    var paletteTriggers = [];
    function popTriggers() {
        paletteTriggers.forEach(function (el) {
            el.classList.remove('is-popping');
            void el.offsetWidth;
            el.classList.add('is-popping');
        });
    }

    function applyPalette(key, showToast) {
        if (!PALETTES[key]) key = 'escom';
        currentPalette = key;
        if (key === 'escom') {
            document.documentElement.removeAttribute('data-palette');
        } else {
            document.documentElement.setAttribute('data-palette', key);
        }
        try { localStorage.setItem('ea-palette', key); } catch (e) {}
        syncThemeColor();

        var meta = PALETTES[key];
        var nextKey = PALETTE_ORDER[(PALETTE_ORDER.indexOf(key) + 1) % PALETTE_ORDER.length];
        var nextName = isES ? PALETTES[nextKey].es : PALETTES[nextKey].en;
        var tip = (isES ? 'Tema: ' + meta.es + ' · Clic para cambiar a ' : 'Theme: ' + meta.en + ' · Click for ') + nextName;

        paletteTriggers.forEach(function (el) {
            el.title = tip;
            el.setAttribute('aria-label', tip);
        });
        ptLabel.textContent = isES ? meta.es : meta.en;
        ptSwatches.querySelectorAll('.ea-pt-dot').forEach(function (d) {
            var active = d.getAttribute('data-palette-opt') === key;
            d.classList.toggle('active', active);
            d.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        try {
            window.dispatchEvent(new CustomEvent('ea-palette-change', { detail: { palette: key } }));
        } catch (e) {}

        if (showToast) {
            paletteToast.classList.add('show');
            scheduleToastHide();
        }
    }

    function cyclePalette() {
        var next = PALETTE_ORDER[(PALETTE_ORDER.indexOf(currentPalette) + 1) % PALETTE_ORDER.length];
        applyPalette(next, true);
        popTriggers();
    }

    var brandAndroid = document.querySelector('.a-brand i.fa-android');
    if (brandAndroid) {
        brandAndroid.classList.add('ea-palette-trigger');
        brandAndroid.setAttribute('role', 'button');
        brandAndroid.setAttribute('tabindex', '0');
        brandAndroid.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            cyclePalette();
        });
        brandAndroid.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                cyclePalette();
            }
        });
        paletteTriggers.push(brandAndroid);
    } else if (navHost && !document.querySelector('.ea-palette-btn')) {
        var pbtn = document.createElement('button');
        pbtn.type = 'button';
        pbtn.className = 'ea-palette-btn';
        pbtn.innerHTML = '<i class="fab fa-android" aria-hidden="true"></i>';
        pbtn.addEventListener('click', cyclePalette);
        var themeToggleBtn = navHost.querySelector('.ea-theme-toggle');
        if (themeToggleBtn) {
            navHost.insertBefore(pbtn, themeToggleBtn);
        } else {
            navHost.appendChild(pbtn);
        }
        paletteTriggers.push(pbtn);
    }

    applyPalette(currentPalette, false);

    // 2. Bento Glass Profile Spotlight Card in Hero
    var portraitHost = document.querySelector('.a-hero-art') || document.querySelector('.hero-image .image-container');
    if (portraitHost && !portraitHost.querySelector('.ea-profile-card')) {
        var pImg = portraitHost.querySelector('img');
        if (pImg) {
            var pc = document.createElement('div');
            pc.className = 'ea-profile-card';
            pImg.classList.add('ea-pc-avatar');
            var pWrap = (pImg.parentElement && pImg.parentElement.tagName === 'PICTURE') ? pImg.parentElement : pImg;
            pc.appendChild(pWrap);

            var nm = document.createElement('p');
            nm.className = 'ea-pc-name';
            nm.textContent = 'Gabriel Hurtado Avilés';
            pc.appendChild(nm);

            var loc = document.createElement('p');
            loc.className = 'ea-pc-loc';
            loc.innerHTML = '<i class="fas fa-location-dot"></i> ' + (isES ? 'Ciudad de México, MX' : 'Mexico City, MX');
            pc.appendChild(loc);

            var chips = document.createElement('div');
            chips.className = 'ea-pc-chips';
            chips.innerHTML = '<span>UAM Azcapotzalco</span><span>IPN ESCOM</span>';
            pc.appendChild(chips);

            var ql = document.createElement('div');
            ql.className = 'ea-pc-links';
            ql.innerHTML =
                '<a href="https://play.google.com/store/apps/developer?id=gabrielhuav" target="_blank" rel="noopener" aria-label="Google Play"><i class="fab fa-google-play"></i></a>' +
                '<a href="https://apps.apple.com/developer/gabriel-hurtado-aviles/id6840441615" target="_blank" rel="noopener" aria-label="App Store"><i class="fab fa-app-store-ios"></i></a>' +
                '<a href="https://github.com/gabrielhuav" target="_blank" rel="noopener" aria-label="GitHub"><i class="fab fa-github"></i></a>' +
                '<a href="https://orcid.org/0009-0002-5686-1822" target="_blank" rel="noopener" aria-label="ORCID"><i class="fab fa-orcid"></i></a>';
            pc.appendChild(ql);

            portraitHost.appendChild(pc);
        }
    }

    // 3. 4-Tile Floating Bento Quick-Impact Strip directly under hero
    var heroEl = document.querySelector('header.a-hero') || document.getElementById('home');
    if (heroEl && heroEl.parentNode && !document.querySelector('.ea-bento-strip')) {
        var strip = document.createElement('div');
        strip.className = 'ea-bento-strip';
        var isAndroidPage = heroEl.classList.contains('a-hero');
        var tiles = isES
            ? [
                { href: '#stores', icon: 'fas fa-mobile-screen-button', num: '7', lbl: 'Apps Android & iOS' },
                { href: '#web-research', icon: 'fas fa-flask', num: '6', lbl: 'Sistemas web e investigación' },
                { href: isAndroidPage ? '#pubs' : '#publications', icon: 'fas fa-book-open', num: '10 + 10', lbl: 'Publicaciones y ponencias' },
                { href: isAndroidPage ? '#course' : '#teaching', icon: 'fas fa-graduation-cap', num: '157', lbl: 'Proyectos en 5 cursos' }
            ]
            : [
                { href: '#stores', icon: 'fas fa-mobile-screen-button', num: '7', lbl: 'Android & iOS Apps' },
                { href: '#web-research', icon: 'fas fa-flask', num: '6', lbl: 'Web & Research Systems' },
                { href: isAndroidPage ? '#pubs' : '#publications', icon: 'fas fa-book-open', num: '10 + 10', lbl: 'Publications & Talks' },
                { href: isAndroidPage ? '#course' : '#teaching', icon: 'fas fa-graduation-cap', num: '157', lbl: 'Projects · 5 Courses' }
            ];
        var bg = document.createElement('div');
        bg.className = 'ea-bento-grid';
        tiles.forEach(function (t) {
            var a = document.createElement('a');
            a.className = 'ea-bento-tile';
            a.href = t.href;
            a.innerHTML =
                '<span class="ea-bento-ico"><i class="' + t.icon + '"></i></span>' +
                '<span class="ea-bento-meta"><span class="ea-bento-num">' + t.num + '</span><span class="ea-bento-lbl">' + t.lbl + '</span></span>';
            a.addEventListener('click', function (e) {
                var dest = document.querySelector(t.href);
                if (dest) {
                    e.preventDefault();
                    dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
            bg.appendChild(a);
        });
        strip.appendChild(bg);
        heroEl.parentNode.insertBefore(strip, heroEl.nextSibling);
    }

    // 4. Browser-Chrome Frame around PLAYDEVELOPER.png
    document.querySelectorAll('.developer-profile-preview').forEach(function (box) {
        if (box.querySelector('.ea-browser-bar')) return;
        box.classList.add('ea-browser-frame');
        var bar = document.createElement('div');
        bar.className = 'ea-browser-bar';
        bar.innerHTML =
            '<span class="ea-browser-dots"><span></span><span></span><span></span></span>' +
            '<span class="ea-browser-url"><i class="fas fa-lock" style="margin-right:5px;opacity:.65;"></i>play.google.com/store/apps/developer?id=gabrielhuav</span>';
        box.insertBefore(bar, box.firstChild);
    });

    // 5. Full-Screen Frosted-Glass Lightbox (explicitly excludes #student-photos & video stages)
    var lb = document.createElement('div');
    lb.className = 'ea-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', isES ? 'Visor de imágenes' : 'Image viewer');
    lb.innerHTML =
        '<button type="button" class="ea-lb-close" aria-label="' + (isES ? 'Cerrar' : 'Close') + '"><i class="fas fa-times"></i></button>' +
        '<button type="button" class="ea-lb-prev" aria-label="' + (isES ? 'Anterior' : 'Previous') + '"><i class="fas fa-chevron-left"></i></button>' +
        '<div class="ea-lb-stage"><img class="ea-lb-img" src="" alt=""></div>' +
        '<button type="button" class="ea-lb-next" aria-label="' + (isES ? 'Siguiente' : 'Next') + '"><i class="fas fa-chevron-right"></i></button>' +
        '<div class="ea-lb-caption"></div>' +
        '<div class="ea-lb-counter"></div>';
    document.body.appendChild(lb);

    var lbImg = lb.querySelector('.ea-lb-img');
    var lbCap = lb.querySelector('.ea-lb-caption');
    var lbCnt = lb.querySelector('.ea-lb-counter');
    var lbPrev = lb.querySelector('.ea-lb-prev');
    var lbNext = lb.querySelector('.ea-lb-next');
    var lbItems = [];
    var lbIdx = 0;

    function renderLb() {
        var cur = lbItems[lbIdx];
        if (!cur) return;
        lbImg.src = cur.src;
        lbImg.alt = cur.alt || '';
        lbImg.classList.toggle('pub-gal-diagram', cur.kind === 'pub' && !cur.noInvert);
        lbImg.classList.toggle('pub-gal-natural', cur.kind === 'pub' && Boolean(cur.noInvert));
        lbCap.textContent = cur.alt || '';
        lbCnt.textContent = lbItems.length > 1 ? ((lbIdx + 1) + ' / ' + lbItems.length) : '';
        lbPrev.hidden = lbItems.length <= 1;
        lbNext.hidden = lbItems.length <= 1;
    }

    function openLb(items, startIdx) {
        if (!items || !items.length) return;
        lbItems = items;
        lbIdx = Math.max(0, Math.min(startIdx || 0, items.length - 1));
        renderLb();
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLb() {
        lb.classList.remove('open');
        document.body.style.overflow = '';
    }

    lb.querySelector('.ea-lb-close').addEventListener('click', closeLb);
    lbPrev.addEventListener('click', function () {
        lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
        renderLb();
    });
    lbNext.addEventListener('click', function () {
        lbIdx = (lbIdx + 1) % lbItems.length;
        renderLb();
    });
    lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLb();
        else if (e.key === 'ArrowLeft' && lbItems.length > 1) { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; renderLb(); }
        else if (e.key === 'ArrowRight' && lbItems.length > 1) { lbIdx = (lbIdx + 1) % lbItems.length; renderLb(); }
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest('#student-photos')) return;
        if (e.target.closest('.store-play-btn, .store-iframe, .store-video, .sc-img-arrow, .sc-dots')) return;

        // 1) Store & Web Research previews
        var preview = e.target.closest('.store-preview');
        if (preview && !preview.querySelector('iframe, video, .store-play-btn')) {
            var card = preview.closest('.store-card, .web-paper-card');
            if (!card) return;
            var curImg = preview.querySelector('.store-preview-img');
            var curSrc = curImg ? curImg.getAttribute('src') : '';
            var items = [];
            card.querySelectorAll('.store-thumb[data-full]').forEach(function (t) {
                items.push({ src: t.getAttribute('data-full'), alt: t.getAttribute('data-alt') || '' });
            });
            if (!items.length && curSrc) items.push({ src: curSrc, alt: curImg.alt || '' });
            var idx = items.findIndex(function (x) { return x.src === curSrc; });
            openLb(items, idx >= 0 ? idx : 0);
            return;
        }

        // 3) Paper & thesis figure galleries
        var pubGalStage = e.target.closest('.pub-gal-stage');
        if (pubGalStage && !e.target.closest('.pub-gal-arrow')) {
            var galHost = pubGalStage.closest('[data-pub-gallery], [data-edu-gallery]');
            var gKey = galHost ? (galHost.getAttribute('data-pub-gallery') || galHost.getAttribute('data-edu-gallery')) : '';
            var gList = (window.PUB_FIGURES && gKey) ? window.PUB_FIGURES[gKey] : null;
            if (gList && gList.length) {
                var curIdx = parseInt(pubGalStage.getAttribute('data-cur-idx') || '0', 10) || 0;
                var lbList = gList.map(function (f) { return { src: f.src, alt: isES ? f.es : f.en, kind: 'pub', noInvert: Boolean(f.noInvert) }; });
                openLb(lbList, curIdx);
                return;
            }
        }

        // 2) Student grid & showcase images
        var mediaImg = e.target.closest('.damn-media img, .showcase-media img');
        if (mediaImg && mediaImg.getAttribute('src')) {
            openLb([{ src: mediaImg.getAttribute('src'), alt: mediaImg.alt || '' }], 0);
        }
    });
});

// ===== Lazy interactive figure galleries for Publications & UAM Theses =====
document.addEventListener('DOMContentLoaded', function () {
    if (!window.PUB_FIGURES) return;
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;
    var targets = document.querySelectorAll('[data-pub-gallery], [data-edu-gallery]');
    if (!targets.length) return;

    function mountGallery(host, key, isEdu) {
        var figs = window.PUB_FIGURES[key];
        if (!figs || !figs.length || host.querySelector('.pub-gallery')) return;

        var wrap = document.createElement('div');
        wrap.className = 'pub-gallery' + (isEdu ? ' edu-gallery' : '');
        if (figs.length > 1) {
            wrap.setAttribute('tabindex', '0');
            wrap.setAttribute('role', 'region');
            wrap.setAttribute('aria-label', isEdu
                ? (isES ? 'Galería de figuras de la tesis' : 'Thesis figures gallery')
                : (isES ? 'Galería de figuras del paper' : 'Paper figures gallery'));
        }

        var head = document.createElement('div');
        head.className = 'pub-gal-head';
        var label = document.createElement('span');
        label.className = 'pub-gal-title';
        label.innerHTML = '<i class="fas fa-images"></i> ' + (isEdu
            ? (isES ? 'Figuras de la tesis (' + figs.length + ')' : 'Thesis figures (' + figs.length + ')')
            : (isES ? 'Figuras del paper (' + figs.length + ')' : 'Paper figures (' + figs.length + ')'));
        var counter = document.createElement('span');
        counter.className = 'pub-gal-counter';
        counter.textContent = '1 / ' + figs.length;
        head.appendChild(label);
        head.appendChild(counter);
        wrap.appendChild(head);

        var stage = document.createElement('div');
        stage.className = 'pub-gal-stage';
        stage.setAttribute('data-cur-idx', '0');

        var img = document.createElement('img');
        img.className = 'pub-gal-img ' + (figs[0].noInvert ? 'pub-gal-natural' : 'pub-gal-diagram');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = isES ? figs[0].es : figs[0].en;
        stage.appendChild(img);

        var zoomHint = document.createElement('span');
        zoomHint.className = 'preview-zoom-hint';
        zoomHint.setAttribute('aria-hidden', 'true');
        zoomHint.innerHTML = '<i class="fas fa-expand"></i>';
        stage.appendChild(zoomHint);

        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pub-gal-arrow pub-gal-prev';
        prevBtn.setAttribute('aria-label', isES ? 'Figura anterior' : 'Previous figure');
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pub-gal-arrow pub-gal-next';
        nextBtn.setAttribute('aria-label', isES ? 'Siguiente figura' : 'Next figure');
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';

        if (figs.length > 1) {
            stage.appendChild(prevBtn);
            stage.appendChild(nextBtn);
        }
        wrap.appendChild(stage);

        var foot = document.createElement('div');
        foot.className = 'pub-gal-foot';
        var cap = document.createElement('span');
        cap.className = 'pub-gal-cap';
        cap.textContent = isES ? figs[0].es : figs[0].en;
        foot.appendChild(cap);

        var dots = document.createElement('div');
        dots.className = 'pub-gal-dots';
        var idx = 0;

        function showSlide(nextIdx) {
            idx = (nextIdx + figs.length) % figs.length;
            var f = figs[idx];
            img.src = f.src;
            img.alt = isES ? f.es : f.en;
            img.classList.toggle('pub-gal-natural', Boolean(f.noInvert));
            img.classList.toggle('pub-gal-diagram', !f.noInvert);
            cap.textContent = isES ? f.es : f.en;
            counter.textContent = (idx + 1) + ' / ' + figs.length;
            stage.setAttribute('data-cur-idx', String(idx));
            Array.prototype.forEach.call(dots.children, function (d, k) {
                d.classList.toggle('active', k === idx);
            });
        }

        if (figs.length > 1) {
            figs.forEach(function (_, k) {
                var dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'pub-gal-dot' + (k === 0 ? ' active' : '');
                dot.setAttribute('aria-label', (isES ? 'Figura ' : 'Figure ') + (k + 1));
                dot.addEventListener('click', function (e) {
                    e.stopPropagation();
                    showSlide(k);
                });
                dots.appendChild(dot);
            });
            foot.appendChild(dots);
            prevBtn.addEventListener('click', function (e) { e.stopPropagation(); showSlide(idx - 1); });
            nextBtn.addEventListener('click', function (e) { e.stopPropagation(); showSlide(idx + 1); });
            wrap.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowLeft') { e.preventDefault(); showSlide(idx - 1); }
                else if (e.key === 'ArrowRight') { e.preventDefault(); showSlide(idx + 1); }
            });
        }
        wrap.appendChild(foot);

        // Insert before .pub-tags in publication cards, or directly inside .edu-gallery-slot
        var pubTags = isEdu ? null : host.querySelector('.pub-tags');
        if (pubTags && pubTags.parentNode) {
            pubTags.parentNode.insertBefore(wrap, pubTags);
        } else {
            host.appendChild(wrap);
        }

        return function loadFirstSlide() {
            if (!img.getAttribute('src')) {
                img.src = figs[0].src;
            }
        };
    }

    var galQueue = new WeakMap();
    var galObs = ('IntersectionObserver' in window)
        ? new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var loadFn = galQueue.get(entry.target);
                if (loadFn) {
                    loadFn();
                    galQueue.delete(entry.target);
                }
                galObs.unobserve(entry.target);
            });
        }, { rootMargin: '250px 0px' })
        : null;

    targets.forEach(function (host) {
        var isEdu = host.hasAttribute('data-edu-gallery');
        var key = isEdu ? host.getAttribute('data-edu-gallery') : host.getAttribute('data-pub-gallery');
        var loadFirst = mountGallery(host, key, isEdu);
        if (!loadFirst) return;
        if (galObs) {
            galQueue.set(host, loadFirst);
            galObs.observe(host);
        } else {
            loadFirst();
        }
    });
});

// ===== 1-click Copy Citation (APA / BibTeX) on Publications & UAM Theses =====
document.addEventListener('DOMContentLoaded', function () {
    if (!window.PUB_CITATIONS) return;
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
        }
        return fallbackCopy(text);
    }
    function fallbackCopy(text) {
        return new Promise(function (resolve) {
            try {
                var ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                ta.setAttribute('readonly', '');
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            } catch (e) {}
            resolve();
        });
    }

    function makeCiteBtn(label, iconCls, text, copiedLabel) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pub-cite-btn';
        btn.setAttribute('data-cite-format', label.toLowerCase());
        btn.title = (isES ? 'Copiar cita ' : 'Copy ') + label + (isES ? '' : ' citation');
        btn.innerHTML = '<i class="' + iconCls + '" aria-hidden="true"></i> ' + label;
        var timer = null;
        btn.addEventListener('click', function () {
            copyText(text).then(function () {
                btn.classList.add('copied');
                btn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> ' + copiedLabel;
                if (timer) clearTimeout(timer);
                timer = setTimeout(function () {
                    btn.classList.remove('copied');
                    btn.innerHTML = '<i class="' + iconCls + '" aria-hidden="true"></i> ' + label;
                }, 1800);
            });
        });
        return btn;
    }

    document.querySelectorAll('[data-pub-gallery], [data-edu-gallery]').forEach(function (host) {
        var isEdu = host.hasAttribute('data-edu-gallery');
        var key = isEdu ? host.getAttribute('data-edu-gallery') : host.getAttribute('data-pub-gallery');
        var cite = window.PUB_CITATIONS[key];
        if (!cite) return;

        var actions = null;
        if (isEdu) {
            var parent = host.parentElement;
            if (!parent) return;
            actions = parent.querySelector('.pub-actions');
            if (!actions) {
                var pdfLink = parent.querySelector('.pub-edu-pdf');
                actions = document.createElement('div');
                actions.className = 'pub-actions edu-cite-actions';
                if (pdfLink) {
                    parent.insertBefore(actions, pdfLink);
                    actions.appendChild(pdfLink);
                } else {
                    parent.insertBefore(actions, host);
                }
            }
        } else {
            actions = host.querySelector('.pub-actions');
            if (!actions) {
                actions = document.createElement('div');
                actions.className = 'pub-actions';
                var content = host.querySelector('.pub-content') || host;
                var tags = content.querySelector('.pub-tags');
                if (tags) content.insertBefore(actions, tags);
                else content.appendChild(actions);
            }
        }
        if (actions.querySelector('.pub-cite-btn')) return;

        actions.appendChild(makeCiteBtn('APA', 'fas fa-quote-right', cite.apa, isES ? 'APA copiado' : 'APA copied'));
        actions.appendChild(makeCiteBtn('BibTeX', 'fas fa-code', cite.bibtex, isES ? 'BibTeX copiado' : 'BibTeX copied'));

        // Lawful reader-side translation helper (no modified derivative PDFs hosted)
        if (!isEdu && TRANSLATE_TARGETS[key] && !actions.querySelector('.pub-translate-btn')) {
            var trCfg = TRANSLATE_TARGETS[key];
            var trLink = document.createElement('a');
            trLink.className = 'pub-translate-btn';
            trLink.setAttribute('data-translate-key', key);
            trLink.setAttribute('data-translate-mode', trCfg.mode);
            trLink.target = '_blank';
            trLink.rel = 'noopener';
            if (trCfg.mode === 'pdf-modal') {
                trLink.setAttribute('aria-haspopup', 'dialog');
                trLink.addEventListener('click', function (e) {
                    e.preventDefault();
                    var cardEl = trLink.closest('.publication-card, .pub-item, .pub-card, [data-pub-gallery]') || host;
                    var titleEl = cardEl.querySelector('h5, h4, h3, .pub-title');
                    var paperTitle = titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : key;
                    openTranslateModal(trCfg, paperTitle, trLink);
                });
            }
            trLink.innerHTML = '<i class="fas fa-language" aria-hidden="true"></i> ' + (isES ? 'Traducir' : 'Translate');
            actions.appendChild(trLink);
            syncTranslateLink(trLink, trCfg);
        }
    });

    function getUiLang() {
        var hl = (document.documentElement.lang || (isES ? 'es' : 'en')).toLowerCase();
        if (hl.indexOf('fr') === 0) return 'fr';
        if (hl.indexOf('de') === 0) return 'de';
        if (hl.indexOf('zh') === 0) return 'zh';
        if (hl.indexOf('en') === 0) return 'en';
        return 'es';
    }

    function getTargetLang(uiLang, origLang) {
        if (uiLang === 'fr' || uiLang === 'de') return { key: uiLang, code: uiLang, label: uiLang.toUpperCase() };
        if (uiLang === 'zh') return { key: 'zh', code: 'zh-CN', label: 'ZH' };
        if (uiLang === 'es') {
            return origLang === 'en'
                ? { key: 'es', code: 'es', label: 'ES' }
                : { key: 'en', code: 'en', label: 'EN' };
        }
        return origLang === 'es'
            ? { key: 'en', code: 'en', label: 'EN' }
            : { key: 'es', code: 'es', label: 'ES' };
    }

    function syncTranslateLink(el, cfg) {
        var uiLang = getUiLang();
        var tlObj = getTargetLang(uiLang, cfg.origLang);
        var i18n = TR_MODAL_I18N[uiLang] || TR_MODAL_I18N.es;

        if (cfg.mode === 'html') {
            el.href = 'https://translate.google.com/translate?sl=' + cfg.origLang + '&tl=' + tlObj.code + '&u=' + encodeURIComponent(cfg.htmlUrl);
            el.title = i18n.htmlTooltip.replace('{lang}', tlObj.label);
        } else if (cfg.mode === 'pdf-direct') {
            var baseUrl = PDF2GO_URLS[tlObj.key] || PDF2GO_URLS.en;
            el.href = baseUrl + '?remote_url=' + encodeURIComponent(cfg.pdfUrl);
            var tip = i18n.pdfDirectTooltip.replace('{lang}', tlObj.label);
            if (cfg.pagesHint) {
                tip += ' (' + i18n.pagesLabel.replace('{pages}', cfg.pagesHint) + ')';
            }
            el.title = tip;
        } else {
            el.href = cfg.pdfUrl;
            el.title = i18n.pdfTooltip.replace('{lang}', tlObj.label);
        }
    }

    function syncAllTranslateLinks() {
        document.querySelectorAll('.pub-translate-btn[data-translate-key]').forEach(function (el) {
            var k = el.getAttribute('data-translate-key');
            if (TRANSLATE_TARGETS[k]) syncTranslateLink(el, TRANSLATE_TARGETS[k]);
        });
    }

    var trModalEl = null;
    var trLastTrigger = null;

    function ensureTranslateModal() {
        if (trModalEl) return trModalEl;
        var modal = document.createElement('div');
        modal.className = 'ea-tr-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'ea-tr-modal-title');
        modal.setAttribute('aria-hidden', 'true');
        modal.innerHTML =
            '<div class="ea-tr-backdrop" data-tr-close="1"></div>' +
            '<div class="ea-tr-dialog" role="document">' +
                '<div class="ea-tr-head">' +
                    '<div class="ea-tr-head-main">' +
                        '<span class="ea-tr-icon" aria-hidden="true"><i class="fas fa-language"></i></span>' +
                        '<div>' +
                            '<h3 id="ea-tr-modal-title" class="ea-tr-title"></h3>' +
                            '<span class="ea-tr-badge" id="ea-tr-lang-badge"></span>' +
                        '</div>' +
                    '</div>' +
                    '<button type="button" class="ea-tr-close" data-tr-close="1" aria-label="Close">&times;</button>' +
                '</div>' +
                '<p class="ea-tr-paper" id="ea-tr-paper-title"></p>' +
                '<div class="ea-tr-steps">' +
                    '<div class="ea-tr-step">' +
                        '<span class="ea-tr-step-num" aria-hidden="true">1</span>' +
                        '<div class="ea-tr-step-body">' +
                            '<div class="ea-tr-step-label" id="ea-tr-step1-label"></div>' +
                            '<a id="ea-tr-pdf-link" class="ea-tr-btn ea-tr-btn-primary" target="_blank" rel="noopener">' +
                                '<i class="fas fa-file-pdf" aria-hidden="true"></i> <span id="ea-tr-pdf-text"></span>' +
                            '</a>' +
                        '</div>' +
                    '</div>' +
                    '<div class="ea-tr-step">' +
                        '<span class="ea-tr-step-num" aria-hidden="true">2</span>' +
                        '<div class="ea-tr-step-body">' +
                            '<div class="ea-tr-step-label" id="ea-tr-step2-label"></div>' +
                            '<div class="ea-tr-btn-group">' +
                                '<a id="ea-tr-pdf2go-link" class="ea-tr-btn ea-tr-btn-accent" target="_blank" rel="noopener">' +
                                    '<i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i> <span id="ea-tr-pdf2go-text"></span>' +
                                '</a>' +
                                '<a id="ea-tr-gdocs-link" class="ea-tr-btn ea-tr-btn-secondary" target="_blank" rel="noopener">' +
                                    '<i class="fas fa-globe" aria-hidden="true"></i> <span id="ea-tr-gdocs-text"></span>' +
                                '</a>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="ea-tr-bonus" id="ea-tr-bonus" hidden>' +
                    '<a id="ea-tr-html-link" class="ea-tr-bonus-link" target="_blank" rel="noopener">' +
                        '<i class="fas fa-external-link-alt" aria-hidden="true"></i> <span id="ea-tr-html-text"></span>' +
                    '</a>' +
                '</div>' +
                '<p class="ea-tr-note" id="ea-tr-note"></p>' +
            '</div>';

        modal.addEventListener('click', function (e) {
            if (e.target && e.target.getAttribute('data-tr-close') === '1') {
                closeTranslateModal();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeTranslateModal();
            }
        });

        document.body.appendChild(modal);
        trModalEl = modal;
        return modal;
    }

    function openTranslateModal(cfg, paperTitle, triggerEl) {
        var modal = ensureTranslateModal();
        var uiLang = getUiLang();
        var i18n = TR_MODAL_I18N[uiLang] || TR_MODAL_I18N.es;
        var tlObj = getTargetLang(uiLang, cfg.origLang);
        var pdf2goUrl = PDF2GO_URLS[tlObj.key] || PDF2GO_URLS.en;
        var gDocsUrl = 'https://translate.google.com/?op=docs&sl=' + cfg.origLang + '&tl=' + tlObj.code;

        trLastTrigger = triggerEl || null;

        modal.querySelector('#ea-tr-modal-title').textContent = i18n.modalTitle;
        modal.querySelector('#ea-tr-lang-badge').textContent = cfg.origLang.toUpperCase() + ' \u2192 ' + tlObj.label;
        modal.querySelector('#ea-tr-paper-title').textContent = paperTitle;
        modal.querySelector('.ea-tr-close').setAttribute('aria-label', i18n.closeLabel);

        modal.querySelector('#ea-tr-step1-label').textContent = i18n.step1;
        modal.querySelector('#ea-tr-pdf-link').href = cfg.pdfUrl;
        modal.querySelector('#ea-tr-pdf-text').textContent = i18n.downloadBtn;

        modal.querySelector('#ea-tr-step2-label').textContent = i18n.step2;
        modal.querySelector('#ea-tr-pdf2go-link').href = pdf2goUrl;
        modal.querySelector('#ea-tr-pdf2go-text').textContent = i18n.pdf2goBtn;
        modal.querySelector('#ea-tr-gdocs-link').href = gDocsUrl;
        modal.querySelector('#ea-tr-gdocs-text').textContent = i18n.gdocsBtn;

        var bonusWrap = modal.querySelector('#ea-tr-bonus');
        if (cfg.htmlUrl) {
            var htmlLink = modal.querySelector('#ea-tr-html-link');
            htmlLink.href = 'https://translate.google.com/translate?sl=' + cfg.origLang + '&tl=' + tlObj.code + '&u=' + encodeURIComponent(cfg.htmlUrl);
            modal.querySelector('#ea-tr-html-text').textContent = i18n.htmlBonus.replace('{lang}', tlObj.label);
            bonusWrap.hidden = false;
        } else {
            bonusWrap.hidden = true;
        }

        modal.querySelector('#ea-tr-note').textContent = i18n.note;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('ea-tr-lock');

        var closeBtn = modal.querySelector('.ea-tr-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeTranslateModal() {
        if (!trModalEl) return;
        trModalEl.classList.remove('open');
        trModalEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('ea-tr-lock');
        if (trLastTrigger && typeof trLastTrigger.focus === 'function') {
            trLastTrigger.focus();
        }
        trLastTrigger = null;
    }

    if ('MutationObserver' in window) {
        var langMo = new MutationObserver(syncAllTranslateLinks);
        langMo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
});

var PDF2GO_URLS = {
    es: 'https://www.pdf2go.com/es/traducir-pdf',
    en: 'https://www.pdf2go.com/translate-pdf',
    fr: 'https://www.pdf2go.com/fr/traduire-pdf',
    de: 'https://www.pdf2go.com/de/pdf-uebersetzen',
    zh: 'https://www.pdf2go.com/zh/translate-pdf'
};

var TR_MODAL_I18N = {
    es: {
        modalTitle: 'Traducir PDF original',
        closeLabel: 'Cerrar',
        step1: 'Paso 1: Descarga el PDF oficial sin modificar',
        downloadBtn: '1. Descargar PDF original',
        step2: 'Paso 2: Súbelo de forma privada en el traductor',
        pdf2goBtn: 'PDF2Go (Traductor de PDF con IA)',
        gdocsBtn: 'Google Translate Documentos',
        htmlBonus: 'Leer ficha oficial traducida a {lang} (Google Translate)',
        note: 'El repositorio institucional Zaloamati (UAM) limita descargas automáticas de terceros (HTTP 429), por lo que este PDF se traduce en 2 pasos. Así se respetan los derechos del repositorio sin alojar copias modificadas.',
        htmlTooltip: 'Abrir traducción automática de la página oficial en {lang} (Google Translate)',
        pdfDirectTooltip: 'Abrir PDF original cargado automáticamente en PDF2Go IA hacia {lang}',
        pagesLabel: 'págs. {pages}',
        pdfTooltip: 'Abrir asistente de 2 pasos para traducir el PDF original a {lang} (PDF2Go / Google Translate)'
    },
    en: {
        modalTitle: 'Translate original PDF',
        closeLabel: 'Close',
        step1: 'Step 1: Download the unmodified official PDF',
        downloadBtn: '1. Download original PDF',
        step2: 'Step 2: Upload it privately to your translator',
        pdf2goBtn: 'PDF2Go (AI PDF Translator)',
        gdocsBtn: 'Google Translate Documents',
        htmlBonus: 'Read official landing page translated to {lang} (Google Translate)',
        note: 'The institutional repository Zaloamati (UAM) rate-limits automated third-party fetches (HTTP 429), so this PDF uses a 2-step flow. This respects repository copyright without hosting modified copies.',
        htmlTooltip: 'Open official page auto-translated to {lang} (Google Translate)',
        pdfDirectTooltip: 'Open original PDF preloaded in PDF2Go AI translator targeting {lang}',
        pagesLabel: 'pp. {pages}',
        pdfTooltip: 'Open 2-step helper to translate the original PDF into {lang} (PDF2Go / Google Translate)'
    },
    fr: {
        modalTitle: 'Traduire le PDF original',
        closeLabel: 'Fermer',
        step1: 'Étape 1 : Téléchargez le PDF officiel non modifié',
        downloadBtn: '1. Télécharger le PDF original',
        step2: 'Étape 2 : Importez-le dans votre traducteur',
        pdf2goBtn: 'PDF2Go (Traducteur PDF IA)',
        gdocsBtn: 'Google Traduction Documents',
        htmlBonus: 'Lire la fiche officielle traduite en {lang} (Google Traduction)',
        note: 'Le dépôt institutionnel Zaloamati (UAM) limite les téléchargements automatiques tiers (HTTP 429) : ce PDF passe donc par un flux en 2 étapes qui respecte les droits sans héberger de copie modifiée.',
        htmlTooltip: 'Ouvrir la page officielle traduite automatiquement en {lang} (Google Traduction)',
        pdfDirectTooltip: 'Ouvrir le PDF original préchargé dans PDF2Go IA vers {lang}',
        pagesLabel: 'pp. {pages}',
        pdfTooltip: 'Ouvrir l’assistant en 2 étapes pour traduire le PDF original en {lang} (PDF2Go / Google Traduction)'
    },
    de: {
        modalTitle: 'Original-PDF übersetzen',
        closeLabel: 'Schließen',
        step1: 'Schritt 1: Unverändertes Original-PDF herunterladen',
        downloadBtn: '1. Original-PDF herunterladen',
        step2: 'Schritt 2: Privat im Übersetzer hochladen',
        pdf2goBtn: 'PDF2Go (KI-PDF-Übersetzer)',
        gdocsBtn: 'Google Übersetzer Dokumente',
        htmlBonus: 'Offizielle Seite übersetzt in {lang} lesen (Google Übersetzer)',
        note: 'Das institutionelle Repositorium Zaloamati (UAM) begrenzt automatische Abrufe durch Drittanbieter (HTTP 429). Dieser 2-Schritte-Ablauf respektiert die Rechte ohne modifizierte Kopien.',
        htmlTooltip: 'Offizielle Seite automatisch in {lang} übersetzt öffnen (Google Übersetzer)',
        pdfDirectTooltip: 'Original-PDF automatisch in PDF2Go KI auf {lang} geladen öffnen',
        pagesLabel: 'S. {pages}',
        pdfTooltip: '2-Schritte-Assistent öffnen, um das Original-PDF in {lang} zu übersetzen (PDF2Go / Google Übersetzer)'
    },
    zh: {
        modalTitle: '翻译原始 PDF',
        closeLabel: '关闭',
        step1: '第 1 步：下载未修改的官方原始 PDF',
        downloadBtn: '1. 下载原始 PDF',
        step2: '第 2 步：在翻译工具中手动上传文件',
        pdf2goBtn: 'PDF2Go（AI PDF 翻译）',
        gdocsBtn: 'Google 翻译（文档）',
        htmlBonus: '阅读翻译为 {lang} 的官方简介页（Google 翻译）',
        note: '由于机构知识库 Zaloamati（UAM）限制第三方自动抓取（HTTP 429），此 PDF 采用 2 步翻译流程，以尊重版权且不托管修改后的副本。',
        htmlTooltip: '打开自动翻译为 {lang} 的官方页面（Google 翻译）',
        pdfDirectTooltip: '在 PDF2Go AI 中自动加载原始 PDF 并预选 {lang}',
        pagesLabel: '第 {pages} 页',
        pdfTooltip: '打开 2 步翻译助手将原始 PDF 翻译为 {lang}（PDF2Go / Google 翻译）'
    }
};

var TRANSLATE_TARGETS = {
    'pub-1': { mode: 'html', origLang: 'en', htmlUrl: 'https://www.mdpi.com/2227-9709/13/6/83' },
    'pub-2': { mode: 'pdf-direct', origLang: 'es', pdfUrl: 'https://azcatl.azc.uam.mx/index.php/azcatl/article/download/75/110/2461' },
    'pub-3': { mode: 'pdf-direct', origLang: 'en', pdfUrl: 'https://raw.githubusercontent.com/gabrielhuav/PublicMunicipalWorks_DWH/main/paper/Paper_37_1.pdf' },
    'pub-4': { mode: 'pdf-direct', origLang: 'en', pdfUrl: 'https://raw.githubusercontent.com/gabrielhuav/Data_Warehouse_static/main/paper/dw_agua_icokg2026_FINAL.pdf' },
    'pub-5': { mode: 'pdf-direct', origLang: 'en', pdfUrl: 'https://raw.githubusercontent.com/gabrielhuav/PublicMunicipalWorks_IJCOPI/main/paper/ijcopi/envios/2026-11-27_v12/Paper37_IJCOPI_v12_revision_editorial_APA7.pdf' },
    'pub-6': { mode: 'pdf-direct', origLang: 'en', pdfUrl: 'https://raw.githubusercontent.com/gabrielhuav/Data_Warehouse_IJCOPI/main/paper/ijcopi/38_IJCOPI_agua_revision_editorial_r9.pdf' },
    'pub-7': { mode: 'pdf-direct', origLang: 'es', pdfUrl: 'https://ontologica.cs.buap.mx/icokg2024/libroICOKG2024.pdf', pagesHint: '100–112' },
    'pub-8': { mode: 'pdf-direct', origLang: 'es', pdfUrl: 'https://ontologica.cs.buap.mx/icokg2024/libroICOKG2024.pdf', pagesHint: '23–35' },
    'pub-9': { mode: 'pdf-modal',  origLang: 'es', pdfUrl: 'https://zaloamati.azc.uam.mx/server/api/core/bitstreams/d683a2ca-841b-4cfb-bbc5-c224c8994100/content' }
};

// ===== Export All Publications as BibTeX (.bib) + Global Spotlight Search (Ctrl+K) =====
document.addEventListener('DOMContentLoaded', function () {
    var baseIsES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    function getCurLang() {
        var hl = (document.documentElement.lang || (baseIsES ? 'es' : 'en')).toLowerCase();
        if (hl.indexOf('fr') === 0) return 'fr';
        if (hl.indexOf('de') === 0) return 'de';
        if (hl.indexOf('zh') === 0) return 'zh';
        if (hl.indexOf('en') === 0) return 'en';
        return 'es';
    }

    var BIB_I18N = {
        es: { label: 'Exportar .bib', done: '.bib descargado', title: 'Descargar todas las citas en formato BibTeX (.bib)' },
        en: { label: 'Export .bib', done: '.bib downloaded', title: 'Download all citations as BibTeX (.bib)' },
        fr: { label: 'Exporter .bib', done: '.bib téléchargé', title: 'Télécharger toutes les citations en BibTeX (.bib)' },
        de: { label: '.bib exportieren', done: '.bib geladen', title: 'Alle Zitate als BibTeX (.bib) herunterladen' },
        zh: { label: '导出 .bib', done: '已下载 .bib', title: '下载全部 BibTeX (.bib) 引用' }
    };

    function downloadAllBibtex() {
        if (!window.PUB_CITATIONS) return false;
        var entries = Object.keys(window.PUB_CITATIONS)
            .map(function (k) { return (window.PUB_CITATIONS[k] && window.PUB_CITATIONS[k].bibtex || '').trim(); })
            .filter(Boolean);
        if (!entries.length) return false;
        var blob = new Blob([entries.join('\n\n') + '\n'], { type: 'application/x-bibtex;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'gabriel-hurtado-publications.bib';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        return true;
    }

    var pubFilters = document.querySelector('#pubs .pub-filters, #publications .pub-filters');
    if (pubFilters && window.PUB_CITATIONS && !pubFilters.querySelector('.pub-bib-export-btn')) {
        var bibBtn = document.createElement('button');
        bibBtn.type = 'button';
        bibBtn.className = 'pub-bib-export-btn';
        function syncBibBtn(doneState) {
            var t = BIB_I18N[getCurLang()] || BIB_I18N.es;
            bibBtn.title = t.title;
            bibBtn.setAttribute('aria-label', t.title);
            bibBtn.innerHTML = doneState
                ? '<i class="fas fa-check" aria-hidden="true"></i> ' + t.done
                : '<i class="fas fa-file-arrow-down" aria-hidden="true"></i> ' + t.label;
        }
        syncBibBtn(false);
        var bibTimer = null;
        bibBtn.addEventListener('click', function () {
            if (!downloadAllBibtex()) return;
            bibBtn.classList.add('copied');
            syncBibBtn(true);
            if (bibTimer) clearTimeout(bibTimer);
            bibTimer = setTimeout(function () {
                bibBtn.classList.remove('copied');
                syncBibBtn(false);
            }, 2000);
        });
        pubFilters.appendChild(bibBtn);
        if ('MutationObserver' in window) {
            new MutationObserver(function () {
                if (!bibBtn.classList.contains('copied')) syncBibBtn(false);
            }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
    }

    // --- Global Spotlight Command Palette (Ctrl+K / Cmd+K / '/') ---
    var CMD_I18N = {
        es: {
            btnLabel: 'Buscar (Ctrl+K)',
            placeholder: 'Buscar secciones, apps, papers, habilidades o acciones…',
            close: 'Cerrar',
            empty: 'Sin resultados para tu búsqueda.',
            hint: '↑↓ navegar · Enter abrir · Esc cerrar',
            cats: { section: 'Sección', app: 'App', web: 'Sistema web', pub: 'Publicación', talk: 'Ponencia', skill: 'Habilidad', action: 'Acción' },
            actions: {
                theme: 'Cambiar modo claro / oscuro',
                palette: 'Cambiar paleta institucional (ESCOM / IPN / UAM / Android)',
                print: 'Imprimir o guardar CV en PDF',
                bib: 'Exportar todas las publicaciones (.bib)',
                email: 'Copiar correo (gabrielhuav@gmail.com)'
            }
        },
        en: {
            btnLabel: 'Search (Ctrl+K)',
            placeholder: 'Search sections, apps, papers, skills, or actions…',
            close: 'Close',
            empty: 'No matching results found.',
            hint: '↑↓ navigate · Enter open · Esc close',
            cats: { section: 'Section', app: 'App', web: 'Web system', pub: 'Publication', talk: 'Talk', skill: 'Skill', action: 'Action' },
            actions: {
                theme: 'Toggle light / dark mode',
                palette: 'Cycle institutional palette (ESCOM / IPN / UAM / Android)',
                print: 'Print or save CV as PDF',
                bib: 'Export all publications (.bib)',
                email: 'Copy email (gabrielhuav@gmail.com)'
            }
        },
        fr: {
            btnLabel: 'Rechercher (Ctrl+K)',
            placeholder: 'Rechercher sections, apps, articles, compétences ou actions…',
            close: 'Fermer',
            empty: 'Aucun résultat trouvé.',
            hint: '↑↓ naviguer · Entrée ouvrir · Échap fermer',
            cats: { section: 'Section', app: 'App', web: 'Système web', pub: 'Publication', talk: 'Conférence', skill: 'Compétence', action: 'Action' },
            actions: {
                theme: 'Basculer mode clair / sombre',
                palette: 'Changer la palette (ESCOM / IPN / UAM / Android)',
                print: 'Imprimer ou enregistrer le CV en PDF',
                bib: 'Exporter les publications (.bib)',
                email: 'Copier l’e-mail (gabrielhuav@gmail.com)'
            }
        },
        de: {
            btnLabel: 'Suchen (Strg+K)',
            placeholder: 'Abschnitte, Apps, Papers, Skills oder Aktionen suchen…',
            close: 'Schließen',
            empty: 'Keine Ergebnisse gefunden.',
            hint: '↑↓ navigieren · Enter öffnen · Esc schließen',
            cats: { section: 'Abschnitt', app: 'App', web: 'Websystem', pub: 'Publikation', talk: 'Vortrag', skill: 'Skill', action: 'Aktion' },
            actions: {
                theme: 'Hell- / Dunkelmodus umschalten',
                palette: 'Farbpalette wechseln (ESCOM / IPN / UAM / Android)',
                print: 'Lebenslauf als PDF drucken / speichern',
                bib: 'Alle Publikationen exportieren (.bib)',
                email: 'E-Mail kopieren (gabrielhuav@gmail.com)'
            }
        },
        zh: {
            btnLabel: '搜索 (Ctrl+K)',
            placeholder: '搜索板块、应用、论文、技能或快捷操作…',
            close: '关闭',
            empty: '未找到匹配结果。',
            hint: '↑↓ 切换 · Enter 打开 · Esc 关闭',
            cats: { section: '板块', app: '应用', web: 'Web 系统', pub: '论文', talk: '报告', skill: '技能', action: '操作' },
            actions: {
                theme: '切换浅色 / 深色模式',
                palette: '切换配色（ESCOM / IPN / UAM / Android）',
                print: '打印或导出简历 PDF',
                bib: '导出全部论文引用 (.bib)',
                email: '复制邮箱 (gabrielhuav@gmail.com)'
            }
        }
    };

    function normSearch(s) {
        return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
    }

    var cmdNavHost = document.querySelector('.a-nav') || document.querySelector('.language-switch');
    if (cmdNavHost && !document.querySelector('.ea-cmd-btn')) {
        var cmdBtn = document.createElement('button');
        cmdBtn.type = 'button';
        cmdBtn.className = 'ea-cmd-btn';
        cmdBtn.innerHTML = '<i class="fas fa-magnifying-glass" aria-hidden="true"></i>';
        function syncCmdBtn() {
            var lbl = (CMD_I18N[getCurLang()] || CMD_I18N.es).btnLabel;
            cmdBtn.title = lbl;
            cmdBtn.setAttribute('aria-label', lbl);
        }
        syncCmdBtn();
        cmdBtn.addEventListener('click', function () { openCmdPalette(cmdBtn); });
        var printRef = cmdNavHost.querySelector('.ea-print-btn');
        var themeRef = cmdNavHost.querySelector('.ea-theme-toggle');
        if (themeRef) cmdNavHost.insertBefore(cmdBtn, themeRef);
        else if (printRef) cmdNavHost.insertBefore(cmdBtn, printRef);
        else cmdNavHost.appendChild(cmdBtn);
        if ('MutationObserver' in window) {
            new MutationObserver(syncCmdBtn).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
    }

    var cmdModal = null;
    var cmdInput = null;
    var cmdList = null;
    var cmdIndexCache = null;
    var cmdVisible = [];
    var cmdActiveIdx = 0;
    var cmdLastTrigger = null;

    function buildCmdIndex() {
        var items = [];
        var seen = new Set();
        function add(cat, title, sub, icon, run) {
            var t = (title || '').replace(/\s+/g, ' ').trim();
            if (!t) return;
            var sig = cat + '|' + t;
            if (seen.has(sig)) return;
            seen.add(sig);
            items.push({ cat: cat, title: t, sub: (sub || '').replace(/\s+/g, ' ').trim(), icon: icon, search: normSearch(t + ' ' + sub), run: run });
        }

        // Quick actions
        add('action', '__ACT_THEME__', '', 'fas fa-circle-half-stroke', function () {
            var b = document.querySelector('.ea-theme-toggle'); if (b) b.click();
        });
        add('action', '__ACT_PALETTE__', '', 'fas fa-palette', function () {
            var b = document.querySelector('.ea-palette-btn, .ea-palette-trigger'); if (b) b.click();
        });
        add('action', '__ACT_PRINT__', '', 'fas fa-print', function () { window.print(); });
        if (window.PUB_CITATIONS) {
            add('action', '__ACT_BIB__', '', 'fas fa-file-arrow-down', downloadAllBibtex);
        }
        add('action', '__ACT_EMAIL__', '', 'fas fa-envelope', function () {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText('gabrielhuav@gmail.com').catch(function () {});
            }
            var cBtn = document.querySelector('.copy-email-btn');
            if (cBtn) cBtn.click();
        });

        // Sections
        document.querySelectorAll('section[id]').forEach(function (sec) {
            var h = sec.querySelector('h2.a-section-title, h2.section-title, h2');
            if (!h) return;
            add('section', h.textContent, '#' + sec.id, 'fas fa-hashtag', function () {
                sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        // Store apps
        document.querySelectorAll('.store-card').forEach(function (card) {
            var h = card.querySelector('h4');
            var p = card.querySelector('p');
            if (!h) return;
            add('app', h.textContent, p ? p.textContent.slice(0, 72) : '', 'fas fa-mobile-screen-button', function () {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });

        // Live Web research systems
        document.querySelectorAll('.web-paper-card').forEach(function (card) {
            var h = card.querySelector('h4');
            var p = card.querySelector('p');
            if (!h) return;
            add('web', h.textContent, p ? p.textContent.slice(0, 72) : '', 'fas fa-globe', function () {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });

        // Publications
        document.querySelectorAll('[data-pub-gallery]').forEach(function (card) {
            var h = card.querySelector('h5, h4, h3, .pub-title');
            if (!h) return;
            var bookEl = card.querySelector('.pub-book');
            var authEl = card.querySelector('.pub-authors');
            var tagsEl = card.querySelector('.pub-tags');
            var key = card.getAttribute('data-pub-gallery') || '';
            var subText = bookEl ? bookEl.textContent : key;
            var extraSearch = [key, subText, authEl ? authEl.textContent : '', tagsEl ? tagsEl.textContent : ''].join(' ');
            var prevLen = items.length;
            add('pub', h.textContent, subText.replace(/\s+/g, ' ').trim().slice(0, 96), 'fas fa-book-open', function () {
                var fAll = document.querySelector('.pub-filter');
                if (fAll && card.hidden) fAll.click();
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            if (items.length > prevLen) {
                items[items.length - 1].search = normSearch(h.textContent + ' ' + extraSearch);
            }
        });

        // Academic supervision, committee service & teaching materials cards
        document.querySelectorAll('.academic-cv-card').forEach(function (card) {
            var h = card.querySelector('.academic-cv-head h3, .academic-cv-head h4');
            if (!h) return;
            var detailTxt = (card.textContent || '').replace(/\s+/g, ' ').trim();
            var prevLen = items.length;
            add('section', h.textContent, detailTxt.slice(0, 100), 'fas fa-user-graduate', function () {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            if (items.length > prevLen) {
                items[items.length - 1].search = normSearch(h.textContent + ' ' + detailTxt);
            }
        });

        // Open computational packages & prototypes
        document.querySelectorAll('.open-pkg-card').forEach(function (card) {
            var h = card.querySelector('h4');
            var p = card.querySelector('p');
            if (!h) return;
            add('web', h.textContent, p ? p.textContent.slice(0, 96) : '', 'fas fa-cubes', function () {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });

        // Talks
        document.querySelectorAll('.talk-item, .talks-list li').forEach(function (el) {
            add('talk', el.textContent.slice(0, 96), '', 'fas fa-microphone', function () {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        });

        // Skills
        document.querySelectorAll('#skills a.skill-chip, #skills a.skill-tag').forEach(function (a) {
            add('skill', a.textContent, a.getAttribute('href') || '', 'fas fa-code', function () {
                window.open(a.href, '_blank', 'noopener');
            });
        });

        return items;
    }

    function ensureCmdModal() {
        if (cmdModal) return cmdModal;
        var modal = document.createElement('div');
        modal.className = 'ea-cmd-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-hidden', 'true');
        modal.innerHTML =
            '<div class="ea-cmd-backdrop" data-cmd-close="1"></div>' +
            '<div class="ea-cmd-dialog" role="document">' +
                '<div class="ea-cmd-search">' +
                    '<i class="fas fa-magnifying-glass" aria-hidden="true"></i>' +
                    '<input type="text" class="ea-cmd-input" id="ea-cmd-input" autocomplete="off" spellcheck="false">' +
                    '<button type="button" class="ea-cmd-close" data-cmd-close="1" aria-label="Close">&times;</button>' +
                '</div>' +
                '<div class="ea-cmd-list" id="ea-cmd-list" role="listbox"></div>' +
                '<div class="ea-cmd-foot"><span class="ea-cmd-hint" id="ea-cmd-hint"></span><span class="ea-cmd-kbd">Ctrl+K</span></div>' +
            '</div>';

        modal.addEventListener('click', function (e) {
            if (e.target && e.target.getAttribute('data-cmd-close') === '1') closeCmdPalette();
        });

        cmdInput = modal.querySelector('#ea-cmd-input');
        cmdList = modal.querySelector('#ea-cmd-list');

        cmdInput.addEventListener('input', function () { renderCmdList(cmdInput.value); });
        cmdInput.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (cmdVisible.length) { cmdActiveIdx = (cmdActiveIdx + 1) % cmdVisible.length; updateCmdActive(); }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (cmdVisible.length) { cmdActiveIdx = (cmdActiveIdx - 1 + cmdVisible.length) % cmdVisible.length; updateCmdActive(); }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (cmdVisible[cmdActiveIdx]) {
                    var fn = cmdVisible[cmdActiveIdx].run;
                    closeCmdPalette();
                    fn();
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeCmdPalette();
            }
        });

        document.body.appendChild(modal);
        cmdModal = modal;
        return modal;
    }

    function resolveItemTitle(item, t) {
        if (item.title === '__ACT_THEME__') return t.actions.theme;
        if (item.title === '__ACT_PALETTE__') return t.actions.palette;
        if (item.title === '__ACT_PRINT__') return t.actions.print;
        if (item.title === '__ACT_BIB__') return t.actions.bib;
        if (item.title === '__ACT_EMAIL__') return t.actions.email;
        return item.title;
    }

    function updateCmdActive() {
        if (!cmdList) return;
        var rows = cmdList.querySelectorAll('.ea-cmd-item');
        rows.forEach(function (r, idx) {
            var active = idx === cmdActiveIdx;
            r.classList.toggle('active', active);
            r.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active && r.scrollIntoView) r.scrollIntoView({ block: 'nearest' });
        });
    }

    function renderCmdList(rawQuery) {
        var t = CMD_I18N[getCurLang()] || CMD_I18N.es;
        var q = normSearch(rawQuery);
        if (!cmdIndexCache) cmdIndexCache = buildCmdIndex();

        var matches = cmdIndexCache.filter(function (it) {
            if (!q) return it.cat === 'action' || it.cat === 'section' || it.cat === 'app';
            var resolved = normSearch(resolveItemTitle(it, t) + ' ' + it.sub + ' ' + (t.cats[it.cat] || ''));
            return resolved.indexOf(q) !== -1;
        });

        cmdVisible = matches.slice(0, 14);
        cmdActiveIdx = 0;
        cmdList.innerHTML = '';

        if (!cmdVisible.length) {
            var empty = document.createElement('div');
            empty.className = 'ea-cmd-empty';
            empty.textContent = t.empty;
            cmdList.appendChild(empty);
            return;
        }

        cmdVisible.forEach(function (it, idx) {
            var row = document.createElement('button');
            row.type = 'button';
            row.className = 'ea-cmd-item' + (idx === 0 ? ' active' : '');
            row.setAttribute('role', 'option');
            row.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
            var label = resolveItemTitle(it, t);
            row.innerHTML =
                '<span class="ea-cmd-ico" aria-hidden="true"><i class="' + it.icon + '"></i></span>' +
                '<span class="ea-cmd-txt"><span class="ea-cmd-main"></span>' + (it.sub ? '<span class="ea-cmd-sub"></span>' : '') + '</span>' +
                '<span class="ea-cmd-cat">' + (t.cats[it.cat] || it.cat) + '</span>';
            row.querySelector('.ea-cmd-main').textContent = label;
            if (it.sub) row.querySelector('.ea-cmd-sub').textContent = it.sub;
            row.addEventListener('mouseenter', function () { cmdActiveIdx = idx; updateCmdActive(); });
            row.addEventListener('click', function () { closeCmdPalette(); it.run(); });
            cmdList.appendChild(row);
        });
    }

    function openCmdPalette(trigger) {
        var modal = ensureCmdModal();
        var t = CMD_I18N[getCurLang()] || CMD_I18N.es;
        cmdLastTrigger = trigger || document.activeElement;
        cmdInput.placeholder = t.placeholder;
        modal.querySelector('.ea-cmd-close').setAttribute('aria-label', t.close);
        modal.querySelector('#ea-cmd-hint').textContent = t.hint;
        cmdInput.value = '';
        renderCmdList('');
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('ea-cmd-lock');
        setTimeout(function () { if (cmdInput) cmdInput.focus(); }, 20);
    }

    function closeCmdPalette() {
        if (!cmdModal) return;
        cmdModal.classList.remove('open');
        cmdModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('ea-cmd-lock');
        if (cmdLastTrigger && typeof cmdLastTrigger.focus === 'function') {
            cmdLastTrigger.focus();
        }
        cmdLastTrigger = null;
    }

    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdModal && cmdModal.classList.contains('open')) closeCmdPalette();
            else openCmdPalette(document.querySelector('.ea-cmd-btn'));
            return;
        }
        if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            var tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
            var isEdit = document.activeElement && document.activeElement.isContentEditable;
            if (tag === 'input' || tag === 'textarea' || tag === 'select' || isEdit) return;
            if (cmdModal && cmdModal.classList.contains('open')) return;
            e.preventDefault();
            openCmdPalette(document.querySelector('.ea-cmd-btn'));
            return;
        }
        if (e.key === 'Escape' && cmdModal && cmdModal.classList.contains('open')) {
            closeCmdPalette();
        }
    });
});

// ===== Expand academic <details> panels automatically while printing CV =====
(function () {
    var restoreList = [];
    window.addEventListener('beforeprint', function () {
        restoreList = [];
        document.querySelectorAll('details.academic-details').forEach(function (d) {
            if (!d.open) {
                d.open = true;
                restoreList.push(d);
            }
        });
    });
    window.addEventListener('afterprint', function () {
        restoreList.forEach(function (d) { d.open = false; });
        restoreList = [];
    });
})();
