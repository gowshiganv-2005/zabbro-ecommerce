(function ($) {
    "use strict";
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 100, 'easeInOutExpo');
        return false;
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: true,
        loop: true,
        center: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });


    // Vendor carousel
    $('.vendor-carousel').owlCarousel({
        loop: true,
        margin: 45,
        dots: false,
        autoplay: true,
        smartSpeed: 1000,
        items:5,
        responsive: {
            0:{
                items:2
            },
            576:{
                items:3
            },
            768:{
                items:4
            },
            992:{
                items:5
            }
        }
    });

    // Our Works - 3D Concave Perspective Arc Carousel (verhost-style)
    (function () {
        var viewport = document.getElementById('worksArcViewport');
        var track = document.getElementById('worksArcTrack');
        if (!viewport || !track) return;

        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        // Duplicate cards x3 for seamless infinite loop
        var originals = Array.prototype.slice.call(track.children);
        if (originals.length === 0) return;
        for (var rep = 1; rep < 2; rep++) {
            originals.forEach(function (node) {
                track.appendChild(node.cloneNode(true));
            });
        }
        var cards = Array.prototype.slice.call(track.children);
        var total = cards.length;
        var half = total / 2;

        var cfg = {};
        function measure() {
            var w = viewport.clientWidth || window.innerWidth;
            var cardW = 340, minScale = 0.62, maxScale = 1, gap = 22, beta = 0.45, scaleExp = 2.0;
            var viewHalf = Math.max(340, w * 0.48), curveZ = 190, maxRot = 16, persp = 1400;
            if (w < 640) {
                cardW = 220; minScale = 0.62; gap = 14; beta = 0.45; scaleExp = 2.0;
                viewHalf = Math.max(240, w * 0.56); curveZ = 130; maxRot = 14; persp = 1000;
            } else if (w < 1024) {
                cardW = 270; minScale = 0.62; gap = 18; beta = 0.45; scaleExp = 2.0;
                viewHalf = Math.max(330, w * 0.5); curveZ = 155; maxRot = 15; persp = 1200;
            }
            cfg = {
                cardW: cardW, minScale: minScale, maxScale: maxScale, beta: beta, scaleExp: scaleExp,
                sigma0: cardW * minScale + gap, sigmaInf: cardW * maxScale + gap,
                viewHalf: viewHalf, curveZ: curveZ, maxRot: maxRot
            };
            viewport.style.perspective = persp + 'px';
        }

        function layout(pos) {
            var hideAt = cfg.viewHalf + cfg.cardW * 1.35;
            var fadeAt = cfg.viewHalf * 1.08;
            for (var i = 0; i < total; i++) {
                var el = cards[i];
                var r = i - pos;
                r = (((r + half) % total) + total) % total - half;
                var x = cfg.sigmaInf * r - ((cfg.sigmaInf - cfg.sigma0) / cfg.beta) * Math.tanh(cfg.beta * r);
                var absX = Math.abs(x);
                if (absX > hideAt) {
                    if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden';
                    continue;
                }
                if (el.style.visibility === 'hidden') el.style.visibility = 'visible';
                var c = x / cfg.viewHalf;
                var absC = Math.abs(c);
                var t = 1 - Math.exp(-cfg.scaleExp * c * c);
                var clampedT = Math.min(1, t);
                var scale = cfg.minScale + (cfg.maxScale - cfg.minScale) * clampedT;
                var z = -(1 - clampedT) * cfg.curveZ;
                var rotY = -Math.sign(c) * Math.min(1, Math.pow(absC, 0.85)) * cfg.maxRot;
                var opacity = absX > fadeAt ? Math.max(0, Math.min(1, (hideAt - absX) / (hideAt - fadeAt))) : 1;
                el.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, ' + z.toFixed(2) + 'px) rotateY(' + rotY.toFixed(2) + 'deg) scale(' + scale.toFixed(3) + ')';
                el.style.opacity = opacity.toFixed(3);
                el.style.zIndex = String(Math.max(1, Math.round(clampedT * 30) + 1));
            }
        }

        var pos = 0, vel = 0, baseSpeed = 0.0045;
        var isVisible = true, isHover = false, isDrag = false, dragMoved = false;
        var lastX = 0, lastT = 0;

        viewport.addEventListener('mouseenter', function () { isHover = true; });
        viewport.addEventListener('mouseleave', function () { isHover = false; });

        viewport.addEventListener('pointerdown', function (e) {
            isDrag = true;
            dragMoved = false;
            lastX = e.clientX;
            lastT = performance.now();
            vel = 0;
            viewport.classList.add('is-dragging');
        });
        window.addEventListener('pointermove', function (e) {
            if (!isDrag) return;
            var now = performance.now();
            var dx = e.clientX - lastX;
            if (Math.abs(dx) > 4) dragMoved = true;
            var dt = Math.max(8, now - lastT);
            var dPos = -dx / (cfg.sigma0 || 170);
            pos += dPos;
            vel = (dPos / dt) * 16;
            lastX = e.clientX;
            lastT = now;
        });
        window.addEventListener('pointerup', function () {
            if (!isDrag) return;
            isDrag = false;
            viewport.classList.remove('is-dragging');
        });
        track.addEventListener('click', function (e) {
            if (dragMoved) {
                e.preventDefault();
                dragMoved = false;
            }
        }, true);

        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                isVisible = entries[0].isIntersecting;
            }, { rootMargin: '120px' });
            io.observe(viewport);
        }

        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () { measure(); layout(pos); }, 100);
        });

        measure();
        layout(pos);

        var lastFrame = performance.now();
        function tick(now) {
            var dt = Math.min(48, now - lastFrame) / 16.67;
            lastFrame = now;
            if (isVisible) {
                if (!isDrag) {
                    if (Math.abs(vel) > 0.0005) {
                        pos += vel * dt;
                        vel *= Math.pow(0.92, dt);
                    } else if (!isHover) {
                        pos += baseSpeed * dt;
                    }
                }
                layout(pos);
            }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    })();

    // Scroll Progress Bar (GPU scaleX only, zero GSAP needed)
    (function () {
        var bar = document.getElementById('scrollProgressBar');
        if (!bar) return;
        var ticking = false;
        function update() {
            var doc = document.documentElement;
            var max = Math.max(1, doc.scrollHeight - window.innerHeight);
            var p = Math.max(0, Math.min(1, (window.scrollY || doc.scrollTop) / max));
            bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
            ticking = false;
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    })();

    // Active Navbar Scroll-Spy
    if ('IntersectionObserver' in window) {
        var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav a.nav-link[href^="#"]'));
        var sections = navLinks.map(function (a) {
            return document.getElementById(a.getAttribute('href').slice(1));
        }).filter(Boolean);
        if (sections.length) {
            var spy = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var id = entry.target.id;
                        navLinks.forEach(function (link) {
                            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                        });
                    }
                });
            }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
            sections.forEach(function (sec) { spy.observe(sec); });
        }
    }

    // Auto-collapse mobile navbar menu after clicking a section link
    document.querySelectorAll('#navbarCollapse a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function () {
            var navCollapse = document.getElementById('navbarCollapse');
            if (navCollapse && navCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
                var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });


    // Redirect Quote & Newsletter forms to WhatsApp (+91 9025361098)
    (function () {
        var WA_NUMBER = '919025361098';

        var quoteForm = document.getElementById('quoteForm');
        if (quoteForm) {
            quoteForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var name = (document.getElementById('quoteName').value || '').trim();
                var email = (document.getElementById('quoteEmail').value || '').trim();
                var service = (document.getElementById('quoteService').value || '').trim();
                var message = (document.getElementById('quoteMessage').value || '').trim();

                var text =
                    'Hello Zabbro Digital Solutions!%0A%0A' +
                    '*New Project Quote Request*%0A' +
                    'Name: ' + encodeURIComponent(name) + '%0A' +
                    'Email: ' + encodeURIComponent(email) + '%0A' +
                    'Package: ' + encodeURIComponent(service) + '%0A' +
                    'Project Details: ' + encodeURIComponent(message);

                var url = 'https://wa.me/' + WA_NUMBER + '?text=' + text;
                window.open(url, '_blank', 'noopener,noreferrer');
                quoteForm.reset();
            });
        }

        var newsForm = document.getElementById('newsletterForm');
        if (newsForm) {
            newsForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var email = (document.getElementById('newsletterEmail').value || '').trim();
                if (!email) return;
                var text = 'Hello Zabbro Digital Solutions! Please subscribe my email for updates: ' + encodeURIComponent(email);
                window.open('https://wa.me/' + WA_NUMBER + '?text=' + text, '_blank', 'noopener,noreferrer');
                newsForm.reset();
            });
        }
    })();


    // Pre-select package in Quote form when clicking Pricing / Consultation buttons
    document.querySelectorAll('[data-package]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var sel = document.getElementById('quoteService');
            if (sel) sel.value = btn.getAttribute('data-package');
        });
    });

})(jQuery);

