/* ===== GLOBAL INIT ===== */
    document.addEventListener('DOMContentLoaded', function () {
        initMobileMenu();
        initToast();
        initPageAnimations();
    });

    /* ===== TOAST ===== */
      function initToast() {
        window.showToast = function (msg, duration) {
            duration = duration || 3500;

            var t = document.createElement('div');
            t.className = 'toast';
            t.style.setProperty('--toast-duration', (duration / 1000) + 's');

            t.innerHTML =
                '<div class="toast-inner">' +
                    '<div class="toast-icon">' +
                        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>' +
                    '</div>' +
                    '<div class="toast-body">' +
                        '<span class="toast-title">Notification</span>' +
                        '<span class="toast-msg">' + msg + '</span>' +
                    '</div>' +
                    '<button class="toast-close" aria-label="Close">&times;</button>' +
                '</div>' +
                '<div class="toast-bar"></div>';

            document.body.appendChild(t);

            var closeBtn = t.querySelector('.toast-close');
            var bar = t.querySelector('.toast-bar');
            var removed = false;

            function removeToast() {
                if (removed) return;
                removed = true;
                t.classList.remove('show');
                setTimeout(function () {
                    if (t.parentNode) t.remove();
                }, 700);
            }

            closeBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                removeToast();
            });

            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    t.classList.add('show');
                    if (bar) bar.classList.add('animate');
                });
            });

            setTimeout(removeToast, duration);
        };
    }

    /* ===== MOBILE MENU ===== */
    function initMobileMenu() {
        var btn = document.getElementById('mobile-menu-btn');
        var menu = document.getElementById('mobile-menu');
        var closeBtn = document.getElementById('mobile-close-btn');
        if (!btn || !menu) return;

        btn.addEventListener('click', function () {
            menu.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        });

        function closeMenu() {
            menu.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        if (closeBtn) closeBtn.addEventListener('click', closeMenu);
        menu.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', closeMenu);
        });
    }

    /* ===== REVEAL HELPERS (IntersectionObserver-based) ===== */
    function revealItem(el, vars) {
        if (!el) return;
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    gsap.to(el, vars);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
        observer.observe(el);
    }

    function revealGroup(items, container, vars) {
        if (!items || !items.length || !container) return;
        gsap.set(items, vars.from);
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    gsap.to(items, vars.to);
                    observer.unobserve(container);
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
        observer.observe(container);
    }

    /* ===== PAGE ANIMATIONS (GSAP + ScrollTrigger) ===== */
    function initPageAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        window.addEventListener('load', function () {
            ScrollTrigger.refresh();
        });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(function () {
                ScrollTrigger.refresh();
            });
        }

        gsap.utils.toArray('.line-reveal > span').forEach(function (span) {
            gsap.to(span, {
                y: 0,
                duration: 1,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: span.closest('.line-reveal'),
                    start: 'top 88%',
                    once: true
                }
            });
        });

        gsap.utils.toArray('.fade-up').forEach(function (el) {
            revealItem(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' });
        });

        var glassCards = gsap.utils.toArray('.glass-card');
        if (glassCards.length) {
            revealGroup(glassCards, glassCards[0].parentElement, {
                from: { opacity: 0, y: 30 },
                to: { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }
            });
        }

        var serviceCards = gsap.utils.toArray('.service-card-plain');
        if (serviceCards.length) {
            var serviceContainer = serviceCards[0].closest('section') || serviceCards[0].parentElement;
            revealGroup(serviceCards, serviceContainer, {
                from: { opacity: 0, y: 40 },
                to: { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            });
        }

        var principleCards = gsap.utils.toArray('.principle-card');
        if (principleCards.length) {
            revealGroup(principleCards, principleCards[0].parentElement, {
                from: { opacity: 0, y: 35 },
                to: { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            });
        }

        var statCards = gsap.utils.toArray('.about-stat-card');
        if (statCards.length) {
            revealGroup(statCards, statCards[0].parentElement, {
                from: { opacity: 0, y: 30 },
                to: { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
            });
        }

        var caseCards = gsap.utils.toArray('.case-card');
        if (caseCards.length) {
            var caseContainer = caseCards[0].closest('section') || caseCards[0].parentElement;
            revealGroup(caseCards, caseContainer, {
                from: { opacity: 0, y: 40 },
                to: { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            });
        }

        var awardItems = gsap.utils.toArray('.award-item');
        if (awardItems.length) {
            revealGroup(awardItems, awardItems[0].parentElement, {
                from: { opacity: 0, x: -20 },
                to: { opacity: 1, x: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
            });
        }

        var bentoItems = gsap.utils.toArray('.bento-item');
        if (bentoItems.length) {
            var bentoContainer = bentoItems[0].closest('.bento-grid') || bentoItems[0].parentElement;
            revealGroup(bentoItems, bentoContainer, {
                from: { opacity: 0, y: 30 },
                to: { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            });
        }

        var contactCards = gsap.utils.toArray('.contact-info-card');
        if (contactCards.length) {
            revealGroup(contactCards, contactCards[0].parentElement, {
                from: { opacity: 0, y: 25 },
                to: { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
            });
        }

        var aboutTags = gsap.utils.toArray('.about-tag');
        if (aboutTags.length) {
            revealGroup(aboutTags, aboutTags[0].parentElement, {
                from: { opacity: 0, scale: 0.8 },
                to: { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(1.7)' }
            });
        }

        gsap.utils.toArray('.about-float-badge').forEach(function (badge) {
            gsap.set(badge, { opacity: 0, scale: 0.7 });
            revealItem(badge, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' });
        });

        /* ── floating metric cards (hero) — the ONLY place these get their pop-in ── */
        var floatMetrics = gsap.utils.toArray('.hero-float-metric');
        floatMetrics.forEach(function (m, i) {
            gsap.set(m, { opacity: 0, y: 20, scale: 0.9 });
            revealItem(m, { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: 0.1 * i, ease: 'back.out(1.6)' });
        });

     /* ── zig-zag timeline (Featured Results) ── */
        var zigzagCards = gsap.utils.toArray('.zigzag-card');
        if (zigzagCards.length) {
            zigzagCards.forEach(function (card, i) {
                revealItem(card, { opacity: 1, x: 0, duration: 0.8, delay: 0.05 * i, ease: 'power3.out' });
            });
        }

        var zigzagMarkers = gsap.utils.toArray('.zigzag-marker');
        if (zigzagMarkers.length) {
            zigzagMarkers.forEach(function (m, i) {
                gsap.set(m, { opacity: 0, scale: 0.5 });
                revealItem(m, { opacity: 1, scale: 1, duration: 0.6, delay: 0.05 * i + 0.1, ease: 'back.out(1.7)' });
            });
        }

        var zigzagConnectors = gsap.utils.toArray('.zigzag-connector');
        if (zigzagConnectors.length) {
            zigzagConnectors.forEach(function (c, i) {
                revealItem(c, { scaleX: 1, duration: 0.5, delay: 0.05 * i + 0.25, ease: 'power2.out' });
            });
        }

        /* ── bento feature blocks (Services) ── */
        var bentoFeature = gsap.utils.toArray('.bento-feature-card, .bento-stack-card');
        if (bentoFeature.length) {
            revealGroup(bentoFeature, bentoFeature[0].closest('.services-bento') || bentoFeature[0].parentElement, {
                from: { opacity: 0, y: 40 },
                to: { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }
            });
        }

        /* ── background ambient layers (parallax + slow rotation) ── */
        initBackgroundLayers();

        /* ── SVG timeline path draw ── */
        initTimelinePathDraw();

        /* ── section divider path draw ── */
        initSectionDividers();

        // Page-specific inits
        if (document.getElementById('hero')) initHero();
        if (document.getElementById('laptop-intro')) initLaptopIntro();
        if (document.querySelector('.about-portrait-card')) initPortraitTilt();
        if (document.getElementById('contact-form')) initContactForm();
        if (document.querySelector('.floating-nav-3d')) initFloatingNav();

        initPageSnake();
    }

    /* ===== AMBIENT BACKGROUND LAYERS ===== */
    function initBackgroundLayers() {
        // Slow-rotating orbit rings
        gsap.utils.toArray('.bg-orbit-ring').forEach(function (ring, i) {
            gsap.to(ring, {
                rotation: i % 2 === 0 ? 360 : -360,
                duration: 40 + i * 12,
                repeat: -1,
                ease: 'none'
            });
        });

        // Parallax drift for big background words + blueprint grids at different speeds
        gsap.utils.toArray('.bg-word').forEach(function (word) {
            gsap.to(word, {
                yPercent: -18,
                ease: 'none',
                scrollTrigger: {
                    trigger: word.closest('section'),
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            });
        });

        gsap.utils.toArray('.bg-grid-layer').forEach(function (grid) {
            gsap.to(grid, {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: grid.closest('section'),
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.2
                }
            });
        });

        gsap.utils.toArray('.bg-float-dot').forEach(function (dot, i) {
            gsap.to(dot, {
                y: (i % 2 === 0 ? -1 : 1) * (20 + (i * 7) % 40),
                x: (i % 3 === 0 ? 1 : -1) * (10 + (i * 5) % 25),
                duration: 6 + (i % 5),
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        });
    }

    /* ===== TIMELINE SVG PATH (Featured Results) ===== */
    function initTimelinePathDraw() {
        var path = document.getElementById('timeline-spine-path');
        if (!path) return;
        var len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;

        ScrollTrigger.create({
            trigger: '#work',
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
            onUpdate: function (self) {
                path.style.strokeDashoffset = len - (len * self.progress);
            }
        });
    }

    /* ===== SECTION DIVIDER WAVE PATHS ===== */
    function initSectionDividers() {
        gsap.utils.toArray('.section-divider-path').forEach(function (path) {
            var len = path.getTotalLength ? path.getTotalLength() : 0;
            if (!len) return;
            path.style.strokeDasharray = len;
            path.style.strokeDashoffset = len;
            ScrollTrigger.create({
                trigger: path.closest('.section-divider'),
                start: 'top 90%',
                once: true,
                onEnter: function () {
                    gsap.to(path, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' });
                }
            });
        });
    }

    /* ===== HERO ANIMATIONS ===== */
    function initHero() {
        var tl = gsap.timeline({ delay: 0.3 });

        var labelChars = document.querySelectorAll('.hero-label-char');
        if (labelChars.length) {
            tl.from(labelChars, {
                opacity: 0,
                y: 20,
                rotateX: -90,
                stagger: 0.03,
                duration: 0.6,
                ease: 'back.out(1.7)'
            }, 0);
        }

        var heroLines = document.querySelectorAll('#hero .line-reveal > span');
        if (heroLines.length) {
            tl.to(heroLines, {
                y: 0,
                duration: 1.1,
                stagger: 0.12,
                ease: 'power4.out'
            }, 0.2);
        }

        var heroSub = document.getElementById('hero-sub');
        if (heroSub) {
            tl.from(heroSub, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: 'power3.out'
            }, 0.7);
            tl.add(function () {
                heroSub.classList.add('floating');
            }, 1.5);
        }

        var urlWrap = document.querySelector('.url-input-wrapper');
        if (urlWrap) {
            tl.fromTo(urlWrap, {
                opacity: 0,
                y: 20
            }, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out'
            }, 0.9);
        }

        /* =====================================================================
           FIX: only animate the MOBILE inline metric row here.
           Previously this selected '#hero .metric-item', which also matched the
           desktop '.hero-float-metric' cards. Because those cards already had
           their own IntersectionObserver-driven "pop" animation (back.out) in
           initBackgroundLayers(), this second tl.from() reset their opacity to 0
           again as soon as the hero timeline played, killing the pop effect.
           Excluding .hero-float-metric here fixes it.
           ===================================================================== */
        var metrics = document.querySelectorAll('#hero .metric-item:not(.hero-float-metric)');
        if (metrics.length) {
            tl.from(metrics, {
                opacity: 0,
                y: 15,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power3.out'
            }, 1.1);
        }

        var scrollInd = document.querySelector('.scroll-indicator');
        if (scrollInd) {
            tl.from(scrollInd, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            }, 1.5);
        }

        initMagneticButtons();

        if (scrollInd) {
            ScrollTrigger.create({
                start: 'top -80',
                onEnter: function () { gsap.to(scrollInd, { opacity: 0, duration: 0.4 }); },
                onLeaveBack: function () { gsap.to(scrollInd, { opacity: 1, duration: 0.4 }); }
            });
        }

        // Hero background grid subtle mouse parallax
        var heroBgGrid = document.querySelector('#hero .bg-grid-layer');
        var heroSection = document.getElementById('hero');
        if (heroBgGrid && heroSection) {
            heroSection.addEventListener('mousemove', function (e) {
                var rect = heroSection.getBoundingClientRect();
                var x = (e.clientX - rect.left) / rect.width - 0.5;
                var y = (e.clientY - rect.top) / rect.height - 0.5;
                gsap.to(heroBgGrid, { x: x * 16, y: y * 16, duration: 0.6, ease: 'power2.out' });
            });
        }
    }

    /* ===== MAGNETIC BUTTONS ===== */
    function initMagneticButtons() {
        document.querySelectorAll('.magnetic-btn').forEach(function (btn) {
            var inner = btn.querySelector('.btn-inner');
            if (!inner) return;

            btn.addEventListener('mousemove', function (e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: 'power2.out' });
                gsap.to(inner, { x: x * 0.15, y: y * 0.15, duration: 0.3, ease: 'power2.out' });
            });

            btn.addEventListener('mouseleave', function () {
                gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
                gsap.to(inner, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
            });
        });
    }

    /* ===== LAPTOP INTRO ===== */
    function initLaptopIntro() {
        var nameEl = document.querySelector('.laptop-name');
        var cursorEl = document.querySelector('.type-cursor');
        var fullName = 'Vivek Nathwani';
        var charIndex = 0;

        function typeChar(onDone) {
            if (charIndex < fullName.length) {
                var textNode = document.createTextNode(fullName[charIndex]);
                if (cursorEl) {
                    nameEl.insertBefore(textNode, cursorEl);
                } else {
                    nameEl.appendChild(textNode);
                }
                charIndex++;
                setTimeout(function () { typeChar(onDone); }, 80 + Math.random() * 60);
            } else if (typeof onDone === 'function') {
                onDone();
            }
        }

        var searchInput = document.querySelector('.laptop-search-input');
        var searchTerm = 'Vivek Nathwani';
        var searchCharIndex = 0;

        function typeSearchQuery() {
            if (!searchInput) {
                switchToAbout();
                return;
            }
            if (searchCharIndex < searchTerm.length) {
                searchInput.value += searchTerm[searchCharIndex];
                searchCharIndex++;
                setTimeout(typeSearchQuery, 70 + Math.random() * 50);
            } else {
                setTimeout(switchToAbout, 500);
            }
        }

        ScrollTrigger.create({
            trigger: '#laptop-intro',
            start: 'top 75%',
            once: true,
            onEnter: function () {
                setTimeout(function () {
                    typeChar(function () {
                        setTimeout(typeSearchQuery, 500);
                    });
                }, 400);
            }
        });

        var screenContent = document.querySelector('.laptop-screen-content');
        var aboutView = document.querySelector('.laptop-about-view');
        var flash = document.querySelector('.laptop-screen-flash');
        var switched = false;

        function switchToAbout() {
            if (switched || !screenContent || !aboutView) return;
            switched = true;
            if (flash) {
                gsap.to(flash, { opacity: 0.6, duration: 0.15, onComplete: function () {
                    screenContent.style.display = 'none';
                    aboutView.classList.add('is-active');
                    gsap.to(flash, { opacity: 0, duration: 0.3 });
                }});
            } else {
                screenContent.style.display = 'none';
                aboutView.classList.add('is-active');
            }
        }

        var laptopScrollBtn = document.querySelector('.laptop-scroll-btn');
        if (laptopScrollBtn) {
            laptopScrollBtn.addEventListener('click', function () {
                window.location.href = 'about.html';
            });
        }
    }

    /* ===== PORTRAIT 3D TILT ===== */
    function initPortraitTilt() {
        var card = document.querySelector('.about-portrait-card');
        if (!card) return;

        card.addEventListener('mousemove', function (e) {
            var rect = card.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, {
                rotateY: x * 15,
                rotateX: -y * 15,
                duration: 0.5,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function () {
            gsap.to(card, {
                rotateY: 0,
                rotateX: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    }

    /* =====================================================================
       FULL-PAGE DUAL SNAKE LINES (scroll-driven, no mouse reactivity)
       ===================================================================== */
    function initPageSnake() {
    var wrap   = document.getElementById('page-snake-wrap');
    var svg    = document.getElementById('page-snake-svg');
    var pathLR = document.getElementById('snake-lr');
    var pathRL = document.getElementById('snake-rl');
    var markerBox = document.getElementById('snake-markers');
    if (!wrap || !svg || !pathLR || !pathRL) return;

    var STROKE      = 10;
    var POINT_GAP   = 85;
    var WAVE_AMP    = 0.055;
    var MORPH_CYCLE = 2.6;
    var EASE        = 0.10;

    var W = 0, spanH = 0, startY = 0;
    var ptsLR = [], ptsRL = [];
    var progress = 0;
    var raf = null, running = false, footerOff = false;
    var secMarkers = [];

    [pathLR, pathRL].forEach(function(p) {
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke-width', STROKE);
        p.setAttribute('stroke-linecap', 'round');
        p.setAttribute('stroke-linejoin', 'round');
        p.setAttribute('vector-effect', 'non-scaling-stroke');
        p.style.mixBlendMode = 'multiply';
        p.style.opacity = '0.82';
    });

    // MODIFIED: Check if on services page and start from 80% through services section
        function getStartY() {
        var heroSection     = document.getElementById('hero');
        var servicesSection = document.getElementById('services');
        var workSection     = document.getElementById('work');
        var aboutSection    = document.getElementById('about');
        var laptopIntro     = document.getElementById('laptop-intro');

        /* ── SERVICES PAGE: start after 80% of #services ── */
        if (servicesSection && heroSection && !aboutSection && !laptopIntro) {
            var sRect = servicesSection.getBoundingClientRect();
            return (sRect.top + (window.scrollY || 0)) + (sRect.height * 0.8);
        }

        /* ── CASE-STUDIES PAGE: start after 80% of #work (MY APPROACH) ── */
        if (workSection && heroSection && !servicesSection && !aboutSection && !laptopIntro) {
            var wRect = workSection.getBoundingClientRect();
            return (wRect.top + (window.scrollY || 0)) + (wRect.height * 0.8);
        }

        /* ── INDEX / ABOUT / CONTACT (default): start after section bottom ── */
        var el = laptopIntro || aboutSection || heroSection;
        if (!el) return 0;
        return Math.max(0, el.getBoundingClientRect().bottom + (window.scrollY || 0));
    }

    function buildPoints() {
        var docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        startY = getStartY();
        spanH  = Math.max(1, docH - startY);
        W      = window.innerWidth;

        wrap.style.top    = startY + 'px';
        wrap.style.height = spanH + 'px';
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + spanH);
        svg.style.height  = spanH + 'px';

        var n = Math.max(10, Math.round(spanH / POINT_GAP));
        ptsLR = [];
        ptsRL = [];

        for (var i = 0; i <= n; i++) {
            var t = i / n;
            var y = spanH * t;

            ptsLR.push({ t: t, baseX: W * (0.08 + 0.84 * t), x: 0, targetX: 0, y: y, ph: i * 0.62 });
            ptsRL.push({ t: t, baseX: W * (0.92 - 0.84 * t), x: 0, targetX: 0, y: y, ph: i * 0.62 + Math.PI });
        }
    }

    function smoothPath(pts) {
        if (pts.length < 2) return '';
        var d = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
        for (var i = 0; i < pts.length - 1; i++) {
            var a = pts[Math.max(0, i - 1)];
            var b = pts[i];
            var c = pts[Math.min(pts.length - 1, i + 1)];
            var e = pts[Math.min(pts.length - 1, i + 2)];
            d += ' C'
               + (b.x + (c.x - a.x) / 6).toFixed(1) + ',' + (b.y + (c.y - a.y) / 6).toFixed(1)
               + ' '
               + (c.x - (e.x - b.x) / 6).toFixed(1) + ',' + (c.y - (e.y - b.y) / 6).toFixed(1)
               + ' '
               + c.x.toFixed(1) + ',' + c.y.toFixed(1);
        }
        return d;
    }

    function computeTargets(pts, dir) {
        var ms = progress * Math.PI * 2 * MORPH_CYCLE * dir;
        for (var i = 0; i < pts.length; i++) {
            var p = pts[i];
            var w1 = Math.sin(p.t * Math.PI * 3   + ms + p.ph)       * W * WAVE_AMP;
            var w2 = Math.sin(p.t * Math.PI * 5.4 + ms * 0.5 + 1.2) * W * WAVE_AMP * 0.28;
            var w3 = Math.sin(p.t * Math.PI * 1.6 + ms * 0.2 + 2.8) * W * WAVE_AMP * 0.12;
            p.targetX = p.baseX + w1 + w2 + w3;
        }
    }

    function easePoints(pts) {
        var settled = true;
        for (var i = 0; i < pts.length; i++) {
            var diff = pts[i].targetX - pts[i].x;
            if (Math.abs(diff) > 0.4) {
                pts[i].x += diff * EASE;
                settled = false;
            } else {
                pts[i].x = pts[i].targetX;
            }
        }
        return settled;
    }

    function render() {
        pathLR.setAttribute('d', smoothPath(ptsLR));
        pathRL.setAttribute('d', smoothPath(ptsRL));
        [pathLR, pathRL].forEach(function(p) {
            var len = p.getTotalLength();
            if (len < 1) return;
            p.style.strokeDasharray  = len;
            p.style.strokeDashoffset = len * (1 - progress);
        });
    }

    function loop() {
        computeTargets(ptsLR, 1);
        computeTargets(ptsRL, -1);
        var a = easePoints(ptsLR);
        var b = easePoints(ptsRL);
        render();
        if (a && b) { running = false; raf = null; }
        else { raf = requestAnimationFrame(loop); }
    }

    function kick() {
        if (!running && !footerOff) { running = true; raf = requestAnimationFrame(loop); }
    }

    function makeMarkers() {
        if (!markerBox) return;
        markerBox.innerHTML = '';
        secMarkers = [];
        var scrollY  = window.scrollY || 0;
        var vpHeight = window.innerHeight;

        document.querySelectorAll('section').forEach(function(sec) {
            if (sec.id === 'hero' || sec.id === 'laptop-intro' || sec.id === 'work') return;
            var rect = sec.getBoundingClientRect();
            var docTop = rect.top + scrollY;
            if (docTop < startY) return;
            var markerY = (docTop + rect.height * 0.35) - startY;

            var el = document.createElement('div');
            el.className = 'snake-marker';
            el.style.left = 'calc(50% - 15px)';
            el.style.top  = markerY + 'px';
            el.innerHTML =
                '<svg width="30" height="30" viewBox="0 0 30 30">' +
                '<circle cx="15" cy="15" r="11" fill="rgba(14,165,233,0.06)" stroke="#0EA5E9" stroke-width="1.5"/>' +
                '<path d="M10 10L20 20M20 10L10 20" stroke="#0EA5E9" stroke-width="2" stroke-linecap="round" fill="none"/>' +
                '</svg>';

            var secBottom = docTop + rect.height;
            if (secBottom < scrollY + vpHeight * 0.8) el.classList.add('is-visible');

            markerBox.appendChild(el);
            secMarkers.push({ el: el, sec: sec });
        });
    }

    function initMarkerTriggers() {
        ScrollTrigger.getAll().forEach(function(st) {
            if (st.vars && st.vars.id === 'snake-mkr') st.kill();
        });
        secMarkers.forEach(function(m) {
            ScrollTrigger.create({
                id: 'snake-mkr',
                trigger: m.sec,
                start: 'bottom 80%',
                once: true,
                onEnter: function() { m.el.classList.add('is-visible'); }
            });
        });
    }

    var footer = document.querySelector('footer');
    if (footer && window.IntersectionObserver) {
        new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                footerOff = entry.isIntersecting;
                gsap.to(wrap, { opacity: footerOff ? 0 : 1, duration: 0.6, ease: 'power2.out' });
            });
        }, { threshold: 0.05 }).observe(footer);
    }

    var resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() { fullRebuild(); }, 200);
    });

    function attachScrollTrigger() {
        ScrollTrigger.getAll().forEach(function(st) {
            if (st.vars && st.vars.id === 'snake') st.kill();
        });
        ScrollTrigger.create({
            id: 'snake',
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: function(self) {
                progress = self.progress;
                wrap.classList.add('is-visible');
                kick();
            }
        });
    }

    function fullRebuild() {
        buildPoints();
        computeTargets(ptsLR, progress);
        computeTargets(ptsRL, progress);
        ptsLR.forEach(function(p) { p.x = p.targetX; });
        ptsRL.forEach(function(p) { p.x = p.targetX; });
        render();
        ScrollTrigger.refresh();
    }

    buildPoints();
    computeTargets(ptsLR, 0);
    computeTargets(ptsRL, 0);
    ptsLR.forEach(function(p) { p.x = p.targetX; });
    ptsRL.forEach(function(p) { p.x = p.targetX; });
    render();
    attachScrollTrigger();

    window.addEventListener('load', fullRebuild);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fullRebuild);

    if (window.ResizeObserver) {
        var ro = new ResizeObserver(function() {
            buildPoints();
            computeTargets(ptsLR, progress);
            computeTargets(ptsRL, progress);
            ptsLR.forEach(function(p) { p.x = p.targetX; });
            ptsRL.forEach(function(p) { p.x = p.targetX; });
            render();
            ScrollTrigger.refresh();
        });
        ro.observe(document.body);
    }
}
    /* ===== FLOATING NAV 3D ===== */
    function initFloatingNav() {
        var nav = document.querySelector('.floating-nav-3d');
        var cube = document.querySelector('.cube-3d');
        var dots = document.querySelectorAll('.nav-dot');
        var sectionName = document.querySelector('.nav-section-name');
        var sections = document.querySelectorAll('section[id]');

        if (!nav || !cube) return;

        ScrollTrigger.create({
            start: 'top -300',
            onEnter: function () { gsap.to(nav, { opacity: 1, pointerEvents: 'auto', duration: 0.5 }); },
            onLeaveBack: function () { gsap.to(nav, { opacity: 0, pointerEvents: 'none', duration: 0.3 }); }
        });

        gsap.to(cube, {
            rotateX: -20,
            rotateY: 390,
            ease: 'none',
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.5
            }
        });

        var sectionLabels = [];
        sections.forEach(function (sec) { sectionLabels.push({ id: sec.id, el: sec }); });

        dots.forEach(function (dot) {
            var target = dot.getAttribute('data-target');
            if (target) {
                dot.addEventListener('click', function () {
                    var el = document.getElementById(target);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                });
            }
        });

        function updateActiveDot() {
            var scrollPos = window.scrollY + window.innerHeight / 2;
            var activeId = '';
            sectionLabels.forEach(function (s) {
                if (s.el.offsetTop <= scrollPos) activeId = s.id;
            });

            dots.forEach(function (dot) {
                dot.classList.remove('active');
                if (dot.getAttribute('data-target') === activeId) dot.classList.add('active');
            });

            if (sectionName) {
                var activeSection = sectionLabels.find(function (s) { return s.id === activeId; });
                if (activeSection) sectionName.textContent = activeSection.id.replace(/-/g, ' ');
            }
        }

        window.addEventListener('scroll', updateActiveDot, { passive: true });
        updateActiveDot();
    }

    /* ===== CONTACT FORM ===== */
    function initContactForm() {
        var form = document.getElementById('contact-form');
        if (!form) return;

        var RECEIVER_EMAIL = 'jasminvarvadiya@gmail.com';

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = form.querySelector('[name="name"]');
            var email = form.querySelector('[name="email"]');
            var message = form.querySelector('[name="message"]');
            var company = form.querySelector('[name="company"]');
            var website = form.querySelector('[name="website"]');
            var service = form.querySelector('[name="service"]');
            var revenue = form.querySelector('[name="revenue"]');
            var valid = true;

            form.querySelectorAll('.contact-input, .contact-select, .contact-textarea').forEach(function (f) {
                f.style.borderColor = '#E2E8F0';
            });

            if (name && !name.value.trim()) { name.style.borderColor = '#ef4444'; valid = false; }
            if (email && (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))) { email.style.borderColor = '#ef4444'; valid = false; }
            if (message && !message.value.trim()) { message.style.borderColor = '#ef4444'; valid = false; }

            if (!valid) { showToast('Please fill in all required fields correctly.'); return; }

            var subject = 'New enquiry from ' + name.value.trim();
            var bodyLines = [
                'Name: ' + name.value.trim(),
                'Email: ' + email.value.trim(),
                'Company: ' + (company && company.value.trim() ? company.value.trim() : '-'),
                'Website: ' + (website && website.value.trim() ? website.value.trim() : '-'),
                'Looking for: ' + (service && service.value ? service.value : '-'),
                'Revenue range: ' + (revenue && revenue.value ? revenue.value : '-'),
                '', 'Message:', message.value.trim()
            ];

            var mailtoLink = 'mailto:' + RECEIVER_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'));

            var btn = form.querySelector('.contact-submit-btn');
            if (btn) { btn.textContent = 'OPENING EMAIL...'; btn.disabled = true; btn.style.opacity = '0.7'; }

            window.location.href = mailtoLink;
            showToast("Your email app is opening — just hit send there!");

            setTimeout(function () {
                form.reset();
                form.querySelectorAll('.contact-input, .contact-select, .contact-textarea').forEach(function (f) {
                    f.style.borderColor = '#E2E8F0';
                });
                if (btn) {
                    btn.innerHTML = 'Send Message <iconify-icon icon="lucide:send" width="16"></iconify-icon>';
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }
            }, 1200);
        });

        form.querySelectorAll('.contact-input, .contact-select, .contact-textarea').forEach(function (f) {
            f.addEventListener('focus', function () { f.style.borderColor = '#0EA5E9'; });
            f.addEventListener('blur', function () { f.style.borderColor = '#E2E8F0'; });
        });
    }

    /* ===== HAMBURGER ANIMATION ===== */
    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('mobile-menu-btn');
        if (!btn) return;

        var bar1 = btn.querySelector('.bar-1');
        var bar2 = btn.querySelector('.bar-2');
        var bar3 = btn.querySelector('.bar-3');

        btn.addEventListener('click', function () {
            btn.classList.toggle('is-active');
            if (btn.classList.contains('is-active')) {
                if (bar1) gsap.to(bar1, { rotation: 45, y: 7, duration: 0.3, ease: 'power2.out' });
                if (bar2) gsap.to(bar2, { opacity: 0, duration: 0.2 });
                if (bar3) gsap.to(bar3, { rotation: -45, y: -7, duration: 0.3, ease: 'power2.out' });
            } else {
                if (bar1) gsap.to(bar1, { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
                if (bar2) gsap.to(bar2, { opacity: 1, duration: 0.2 });
                if (bar3) gsap.to(bar3, { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
            }
        });

        var menu = document.getElementById('mobile-menu');
        var closeBtn = document.getElementById('mobile-close-btn');
        function resetHamburger() {
            btn.classList.remove('is-active');
            if (bar1) gsap.to(bar1, { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
            if (bar2) gsap.to(bar2, { opacity: 1, duration: 0.2 });
            if (bar3) gsap.to(bar3, { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
        }
        if (closeBtn) closeBtn.addEventListener('click', resetHamburger);
        if (menu) {
            menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', resetHamburger); });
        }
    });

    document.querySelectorAll(".glass-card").forEach((card)=>{
        card.addEventListener("mousemove",(e)=>{
            const rect=card.getBoundingClientRect();
            const x=e.clientX-rect.left;
            const y=e.clientY-rect.top;
            const rotateY=((x/rect.width)-0.5)*16;
            const rotateX=((y/rect.height)-0.5)*-16;
            gsap.to(card,{ rotateX, rotateY, duration:.35, ease:"power2.out" });
        });
        card.addEventListener("mouseleave",()=>{
            gsap.to(card,{ rotateX:0, rotateY:0, scale:1, duration:.6, ease:"elastic.out(1,0.45)" });
        });
    });

    // Awards / Media tab switch
    (function () {
        var tabs = document.querySelectorAll('.gallery-btn');
        if (!tabs.length) return;
        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                var targetId = tab.getAttribute('data-target');
                var targetPanel = document.getElementById(targetId);
                if (!targetPanel) return;
                tabs.forEach(function (t) { t.classList.remove('active'); });
                tab.classList.add('active');
                document.querySelectorAll('.gallery-panel').forEach(function (p) {
                    p.style.display = (p.id === targetId) ? 'grid' : 'none';
                });
            });
        });
    })();

    /* ===== PREMIUM CHAT WIDGET ===== */
    (function(){
        document.addEventListener('DOMContentLoaded', function() {
            var toggle = document.getElementById('chat-toggle');
            var box    = document.getElementById('chat-box');
            var close  = document.getElementById('chat-close');
            var form   = document.getElementById('chat-form');
            var body   = document.getElementById('chat-body');
            var isOpen = false;

            if(!toggle || !box) return;

            function openChat() { isOpen = true; box.classList.add('is-open'); toggle.classList.add('is-active'); }
            function closeChat() { isOpen = false; box.classList.remove('is-open'); toggle.classList.remove('is-active'); }

            toggle.addEventListener('click', function(e){
                e.preventDefault(); e.stopPropagation();
                if(isOpen) { closeChat(); } else { openChat(); }
            });

            if(close){
                close.addEventListener('click', function(e){
                    e.preventDefault(); e.stopPropagation();
                    closeChat();
                });
            }

            if(form){
                form.addEventListener('submit', function(e){
                    e.preventDefault();
                    var name    = form.querySelector('[name="name"]');
                    var email   = form.querySelector('[name="email"]');
                    var message = form.querySelector('[name="message"]');

                    if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
                        if(window.showToast) showToast('Please fill in all fields correctly.');
                        return;
                    }

                    var userMsgHtml = document.createElement('div');
                    userMsgHtml.className = 'chat-message chat-message-outgoing';
                    userMsgHtml.innerHTML = '<div class="chat-bubble">' + message.value.trim() + '</div>';
                    body.appendChild(userMsgHtml);
                    body.scrollTop = body.scrollHeight;

                    var WHATSAPP_NUMBER = '919662752011';
                    var waText = 'Hi Vivek! 👋\n\n' +
                        'Name: ' + name.value.trim() + '\n' +
                        'Email: ' + email.value.trim() + '\n\n' +
                        'Message:\n' + message.value.trim();
                    var waLink = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waText);
                    window.open(waLink, '_blank');

                    setTimeout(function(){
                        var autoReply = document.createElement('div');
                        autoReply.className = 'chat-message chat-message-incoming';
                        autoReply.innerHTML = '<div class="chat-avatar-sm">VN</div><div class="chat-bubble">Thanks, ' + name.value.trim().split(' ')[0] + '! 🙌 WhatsApp is opening now — just hit send there and I\'ll reply within hours.</div>';
                        body.appendChild(autoReply);
                        body.scrollTop = body.scrollHeight;
                    }, 600);

                    form.reset();
                    if(window.showToast) showToast("Opening WhatsApp — just hit send! 💬");
                });

                form.querySelectorAll('.chat-input').forEach(function(f){
                    f.addEventListener('focus', function(){ f.style.borderColor = '#0EA5E9'; });
                    f.addEventListener('blur', function(){ f.style.borderColor = '#E2E8F0'; });
                });
            }
        });
    })();
    var galleryCards = gsap.utils.toArray('.gallery-card');
        if (galleryCards.length) {
            var galleryContainer = galleryCards[0].closest('.gallery-panel') || galleryCards[0].parentElement;
            revealGroup(galleryCards, galleryContainer, {
                from: { opacity: 0, y: 30, scale: 0.96 },
                to: { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
            });
        }

        /* ── bento card 3D tilt (Principles / Expertise) ── */
        document.querySelectorAll('.bento-item').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var rotateY = ((x / rect.width) - 0.5) * 10;
                var rotateX = ((y / rect.height) - 0.5) * -10;
                gsap.to(card, { rotateX: rotateX, rotateY: rotateY, duration: 0.35, ease: 'power2.out', transformPerspective: 700 });
            });
            card.addEventListener('mouseleave', function () {
                gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
            });
        });

        /* ── animated stat counters ── */
        var statNumbers = document.querySelectorAll('.about-stat-card .font-display, .hero-float-metric .num, .metric-item .font-display, .cta-metric-row .font-display');
        statNumbers.forEach(function (el) {
            var raw = el.textContent.trim();
            var match = raw.match(/^([\d.]+)(.*)$/);
            if (!match) return;
            var target = parseFloat(match[1]);
            var suffix = match[2];
            if (isNaN(target)) return;

            var counterObj = { val: 0 };
            var started = false;
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !started) {
                        started = true;
                        gsap.to(counterObj, {
                            val: target,
                            duration: 1.6,
                            ease: 'power2.out',
                            onUpdate: function () {
                                var isInt = Number.isInteger(target);
                                el.textContent = (isInt ? Math.round(counterObj.val) : counterObj.val.toFixed(1)) + suffix;
                            }
                        });
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.4 });
            observer.observe(el);
        });

    // Ultimate fallback — 4 sec baad bhi kuch hidden reh gaya toh force show
    setTimeout(function () {
        document.querySelectorAll('.zigzag-card, .fade-up, .timeline-node').forEach(function (el) {
            var opacity = window.getComputedStyle(el).opacity;
            if (parseFloat(opacity) < 1) {
                el.style.opacity = '1';
                el.style.transform = 'none';
            }
        });
    }, 4000);

/* =====================================================================
   PRELOADER — the ONLY preloader animation block.
   ===================================================================== */
(function () {
    var preloader = document.getElementById('preloader');
    var mainSite  = document.getElementById('main-site');

    if (!preloader || !mainSite) return;

    // Reset scroll restoration so refresh always starts at top —
    // prevents ScrollTrigger/animation jank when the browser tries
    // to restore a mid-page scroll position during reload.
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    var ALREADY_PLAYED = sessionStorage.getItem('vn_intro_played');

    // ── REPEAT VISIT (refresh, back/forward, other pages this session) ──
    // Reveal instantly. Don't wait for window 'load' — that's the bug.
    if (ALREADY_PLAYED) {
        preloader.style.display = 'none';
        mainSite.style.opacity = '1';
        mainSite.style.clipPath = 'none';
        mainSite.style.filter = 'none';
        mainSite.style.transform = 'none';
        document.body.style.overflow = '';
        return;
    }

    // ── FIRST VISIT THIS SESSION — play the full intro ──
    sessionStorage.setItem('vn_intro_played', '1');

    // Safety net: if fonts/images stall, don't let the preloader
    // hang forever — force-start the animation after 3.5s regardless.
    var started = false;
    function startIntro() {
        if (started) return;
        started = true;
        runPreloaderTimeline(preloader, mainSite);
    }

    window.addEventListener('load', startIntro);
    setTimeout(startIntro, 3500);
})();

function runPreloaderTimeline(preloader, mainSite) {
    var line1 = document.getElementById('pl-line1');
    var line2 = document.getElementById('pl-line2');

    if (typeof gsap === 'undefined') {
        mainSite.style.opacity = '1';
        mainSite.style.clipPath = 'none';
        preloader.style.display = 'none';
        document.body.style.overflow = '';
        return;
    }

    function buildChars(el, text, gradWords) {
        gradWords = gradWords || [];
        el.innerHTML = '';
        var chars = [];
        text.split(' ').forEach(function (word, wi, arr) {
            var isGrad = gradWords.indexOf(word.replace(/[&,]/g, '')) !== -1;
            word.split('').forEach(function (ch) {
                var span = document.createElement('span');
                span.className = 'ch' + (isGrad ? ' grad' : '');
                span.textContent = ch;
                el.appendChild(span);
                chars.push(span);
            });
            if (wi < arr.length - 1) {
                var space = document.createElement('span');
                space.className = 'ch';
                space.innerHTML = '&nbsp;';
                space.style.opacity = '1';
                el.appendChild(space);
            }
        });
        return chars;
    }

    var chars1 = line1 ? buildChars(line1, 'Vivek Nathwani') : [];

    var phraseA = [], phraseB = [], wrapA = null, wrapB = null;
    if (line2) {
        line2.innerHTML = '';

        wrapA = document.createElement('span');
        wrapA.className = 'pl-phrase';
        wrapA.style.position = 'absolute';
        wrapA.style.left = '50%';
        wrapA.style.top = '50%';
        wrapA.style.transform = 'translate(-50%, -50%)';
        wrapA.style.whiteSpace = 'nowrap';
        line2.appendChild(wrapA);

        wrapB = document.createElement('span');
        wrapB.className = 'pl-phrase';
        wrapB.style.position = 'absolute';
        wrapB.style.left = '50%';
        wrapB.style.top = '50%';
        wrapB.style.transform = 'translate(-50%, -50%)';
        wrapB.style.whiteSpace = 'nowrap';
        wrapB.style.opacity = '0';
        line2.appendChild(wrapB);

        phraseA = buildChars(wrapA, 'Founder of Social Amplifiers', ['Social', 'Amplifiers']);
        phraseB = buildChars(wrapB, ' Businesses Advisor');
    }

    document.body.style.overflow = 'hidden';

    var tl = gsap.timeline({
        onComplete: function () {
            document.body.style.overflow = '';
            preloader.style.display = 'none';
        }
    });

    tl.to(chars1, { opacity: 1, y: 0, rotateX: 0, duration: 0.5, stagger: 0.04, ease: 'back.out(1.7)' }, 0.3);
    tl.to(line1, { opacity: 0, scale: 1.15, y: -30, duration: 0.5, ease: 'power2.in' }, 1.6);

    tl.set(line2, { opacity: 1 }, 2.1);
    tl.to(phraseA, { opacity: 1, y: 0, rotateX: 0, duration: 0.5, stagger: 0.04, ease: 'back.out(1.7)' }, 2.1);
    tl.to(wrapA, { opacity: 0, scale: 1.15, y: -30, duration: 0.5, ease: 'power2.in' }, 3.4);

    tl.set(wrapB, { opacity: 1 }, 3.9);
    tl.to(phraseB, { opacity: 1, y: 0, rotateX: 0, duration: 0.5, stagger: 0.04, ease: 'back.out(1.7)' }, 3.9);

    tl.set(mainSite, { opacity: 1, scale: 1.06, filter: 'blur(6px)', clipPath: 'circle(0% at 50% 50%)' }, 2.9);
    tl.to(mainSite, { clipPath: 'circle(150% at 50% 50%)', duration: 1.5, ease: 'expo.inOut' }, 4.9);
    tl.to(mainSite, { scale: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out' }, 5.1);
    tl.to(preloader, { opacity: 0, duration: 0.6, ease: 'power2.in' }, 6.0);
    tl.set(mainSite, { clipPath: 'none', filter: 'none' }, 6.5);
}
/* ===== BOOK A CALL WIDGET ===== */
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        var toggle = document.getElementById('booking-toggle');
        var panel  = document.getElementById('booking-panel');
        var close  = document.getElementById('booking-close');
        var iframe = document.getElementById('booking-iframe');
        var loader = document.getElementById('booking-loader');
        var isOpen = false;
        var loaded = false;

        if (!toggle || !panel) return;

        function openPanel() {
            isOpen = true;
            panel.classList.add('is-open');
            toggle.classList.add('is-active');

            var chatBox = document.getElementById('chat-box');
            var chatToggle = document.getElementById('chat-toggle');
            if (chatBox && chatBox.classList.contains('is-open')) {
                chatBox.classList.remove('is-open');
                if (chatToggle) chatToggle.classList.remove('is-active');
            }
        }

        function closePanel() {
            isOpen = false;
            panel.classList.remove('is-open');
            toggle.classList.remove('is-active');
        }

        toggle.addEventListener('click', function (e) {
            e.preventDefault(); e.stopPropagation();
            if (isOpen) { closePanel(); } else { openPanel(); }
        });

        if (close) {
            close.addEventListener('click', function (e) {
                e.preventDefault(); e.stopPropagation();
                closePanel();
            });
        }

        if (iframe && loader) {
            iframe.addEventListener('load', function () {
                if (!loaded) { loaded = true; loader.classList.add('is-hidden'); }
            });
            setTimeout(function () { loader.classList.add('is-hidden'); }, 6000);
        }
    });
})();