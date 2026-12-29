// Main JavaScript file for Portfolio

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

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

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

// Active navigation link highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .a-nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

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
window.addEventListener('scroll', function() {
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    if (prefersReducedMotion || window.innerWidth < 992) {
        if (heroContent) heroContent.style.transform = '';
        if (heroImage) heroImage.style.transform = '';
        return;
    }
    const scrolled = window.pageYOffset;
    if (scrolled > 700) return;
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.18}px)`;
    }
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.10}px)`;
    }
});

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
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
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
        var pi = 0, ii = 0, timer = null;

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
            b.addEventListener('click', function () { pi = idx; renderProject(); });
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

        function renderImage() {
            var p = projects[pi];
            img.src = p.images[ii] || '';
            img.alt = p.name;
            Array.prototype.forEach.call(dots.children, function (d, k) {
                d.classList.toggle('active', k === ii);
            });
        }
        function buildDots(p) {
            dots.innerHTML = '';
            p.images.forEach(function (_, k) {
                var d = document.createElement('span');
                d.className = 'sc-dot' + (k === 0 ? ' active' : '');
                d.addEventListener('click', function () { ii = k; renderImage(); restart(); });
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
        function restart() {
            if (timer) clearInterval(timer);
            if (projects[pi].images.length > 1) timer = setInterval(nextImg, 4000);
        }
        root.querySelector('.sc-next').addEventListener('click', function () { pi = (pi + 1) % projects.length; renderProject(); });
        root.querySelector('.sc-prev').addEventListener('click', function () { pi = (pi - 1 + projects.length) % projects.length; renderProject(); });
        imgNext.addEventListener('click', function () { nextImg(); restart(); });
        imgPrev.addEventListener('click', function () { prevImg(); restart(); });
        media.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
        media.addEventListener('mouseleave', function () { restart(); });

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

// ===== Store cards: interactive screenshot thumbnails + lazy video/YouTube preview =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.store-card, .web-paper-card').forEach(function (card) {
        var stage = card.querySelector('.store-preview');
        if (!stage) return;
        var videoSrc = stage.getAttribute('data-video-src') || '';
        var ytId = stage.getAttribute('data-yt-id') || '';
        var posterSrc = stage.getAttribute('data-poster') || '';
        var playLabel = stage.getAttribute('data-play-label') || 'Preview';
        var thumbs = card.querySelectorAll('.store-thumb');

        function renderImage(src, alt, withPlayOverlay) {
            stage.innerHTML = '';
            var img = document.createElement('img');
            img.className = 'store-preview-img';
            img.loading = 'lazy';
            img.src = src;
            img.alt = alt || '';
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
                    if (full) renderImage(full, alt, false);
                }
            });
        });
    });
});

// ===== Interactive Student Contributions: tabs, pagination, broken-image fallback =====
document.addEventListener('DOMContentLoaded', function () {
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    // 1. iOS segmented tabs
    function activateContribTab(targetId) {
        if (!targetId) return;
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

    // 2. Graceful fallback for dead external images inside student contribution grids
    function guardImages(grid) {
        if (!grid) return;
        grid.querySelectorAll('img').forEach(function (img) {
            function replaceWithPlaceholder() {
                var media = img.parentElement;
                if (!media || media.querySelector('.damn-ph')) return;
                img.remove();
                var icon = document.createElement('i');
                icon.className = 'fas fa-image damn-ph';
                icon.setAttribute('aria-hidden', 'true');
                media.appendChild(icon);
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

    // 3. Clean 6-card initial pagination + Show all / Show less toggle
    function setupPagination(gridId, filtersId, moreBtnId, nounES, nounEN) {
        var grid = document.getElementById(gridId);
        var filters = document.getElementById(filtersId);
        var moreBtn = document.getElementById(moreBtnId);
        if (!grid) return;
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

    function drawPlaceholder(canvas, title, sub) {
        canvas.width = W;
        canvas.height = H;
        var ctx = canvas.getContext('2d');
        if (!ctx) return;

        var grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0f1a24');
        grad.addColorStop(1, '#1b2a36');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Subtle green radial accent
        var glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 10, W * 0.85, H * 0.15, 240);
        glow.addColorStop(0, 'rgba(22, 163, 74, 0.30)');
        glow.addColorStop(1, 'rgba(22, 163, 74, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        drawTiledWatermark(ctx, 0.13);

        // Center badge icon (camera silhouette)
        ctx.save();
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.88)';
        ctx.fillStyle = 'rgba(22, 163, 74, 0.16)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 46, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#86efac';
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

        ctx.fillStyle = '#86efac';
        ctx.font = '600 16px Inter, sans-serif';
        ctx.fillText(sub.toUpperCase(), W / 2, H / 2 + 68);

        // Corner attribution stamp
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.font = '600 12px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('© Gabriel Hurtado', W - 16, H - 16);
    }

    function drawPhotoOnCanvas(canvas, item) {
        drawPlaceholder(canvas, isES ? (item.captionES || 'Foto con estudiantes') : (item.captionEN || 'Student photo'), isES ? 'Cargando...' : 'Loading...');
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () {
            var ctx = canvas.getContext('2d');
            if (!ctx) return;
            var scale = Math.max(W / img.width, H / img.height);
            var dw = img.width * scale;
            var dh = img.height * scale;
            var dx = (W - dw) / 2;
            var dy = (H - dh) / 2;
            ctx.clearRect(0, 0, W, H);
            ctx.drawImage(img, dx, dy, dw, dh);
            drawTiledWatermark(ctx, 0.24);
            ctx.fillStyle = 'rgba(15, 26, 36, 0.55)';
            ctx.fillRect(W - 164, H - 30, 152, 22);
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 11px Inter, sans-serif';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText('© Gabriel Hurtado Avilés', W - 16, H - 19);
        };
        img.src = item.src;
    }

    function makeCard(canvas, caption) {
        var card = document.createElement('div');
        card.className = 'student-photo-card';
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

    grid.innerHTML = '';
    if (window.STUDENT_PHOTOS.length > 0) {
        window.STUDENT_PHOTOS.forEach(function (item) {
            var canvas = document.createElement('canvas');
            canvas.className = 'student-photo-canvas';
            canvas.setAttribute('aria-label', isES ? (item.captionES || 'Foto con estudiantes') : (item.captionEN || 'Student photo'));
            drawPhotoOnCanvas(canvas, item);
            grid.appendChild(makeCard(canvas, isES ? (item.captionES || '') : (item.captionEN || '')));
        });
    } else {
        placeholders.forEach(function (ph) {
            var canvas = document.createElement('canvas');
            canvas.className = 'student-photo-canvas';
            canvas.setAttribute('aria-label', ph.title + ' — ' + ph.sub);
            drawPlaceholder(canvas, ph.title, ph.sub);
            grid.appendChild(makeCard(canvas, ph.title));
        });
    }

    // Deterrents against right-click, drag, copy, save shortcuts inside this block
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
        if ((e.ctrlKey || e.metaKey) && (k === 's' || k === 'c' || k === 'u' || k === 'p')) {
            e.preventDefault();
            return false;
        }
    });
});

// ===== Visual & UX upgrades: scroll progress bar, pub filters, SCARA lazy videos, copy-email, keyboard showcase =====
document.addEventListener('DOMContentLoaded', function () {
    var isES = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

    // 1. Scroll progress bar
    if (!document.querySelector('.ea-scroll-progress')) {
        var bar = document.createElement('div');
        bar.className = 'ea-scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);
        var ticking = false;
        function updateProgress() {
            var docH = document.documentElement.scrollHeight - window.innerHeight;
            var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
            bar.style.width = pct.toFixed(2) + '%';
            ticking = false;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateProgress);
            }
        }, { passive: true });
        updateProgress();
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
                }
                return { card: card, wrap: isRow ? card.parentElement : card, cat: cat };
            });

            var labels = isES
                ? { all: 'Todas', journal: 'Revistas', proceedings: 'Congresos', chapter: 'Capítulos' }
                : { all: 'All', journal: 'Journals', proceedings: 'Proceedings', chapter: 'Book Chapters' };
            var order = ['all', 'journal', 'proceedings', 'chapter'];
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
