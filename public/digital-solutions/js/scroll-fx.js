(function () {
    "use strict";

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        return;
    }

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Strip wow classes so WOW.js / CSS animate never conflicts with GSAP
    document.querySelectorAll(".wow").forEach(function (el) {
        el.classList.remove("wow", "fadeIn", "fadeInUp", "zoomIn", "slideInUp", "slideInDown", "slideInLeft", "slideInRight");
        el.style.visibility = "visible";
    });

    var EASE = "power3.out";

    // Bulletproof reveal helper: never leaves elements stuck at opacity:0
    function reveal(targets, fromVars, triggerEl, startPos) {
        var list = gsap.utils.toArray(targets);
        if (!list.length) return;
        var trig = triggerEl || list[0];
        var rect = trig.getBoundingClientRect();
        var alreadyInView = rect.top < window.innerHeight * 0.95;

        // If already in or above the viewport on load/jump, animate immediately (or show if scrolled past)
        if (rect.bottom < 0) {
            gsap.set(list, { opacity: 1, clearProps: "transform,opacity" });
            return;
        }

        var toVars = {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: fromVars.duration || 0.72,
            stagger: fromVars.stagger || 0,
            ease: fromVars.ease || EASE,
            clearProps: "transform,opacity"
        };

        var startState = Object.assign({ opacity: 0 }, fromVars);
        delete startState.duration;
        delete startState.stagger;
        delete startState.ease;

        if (alreadyInView) {
            gsap.fromTo(list, startState, toVars);
        } else {
            gsap.set(list, startState);
            ScrollTrigger.create({
                trigger: trig,
                start: startPos || "top 88%",
                once: true,
                onEnter: function () {
                    gsap.to(list, toVars);
                }
            });
        }
    }

    // 1. Scroll-scrubbed top progress bar (single owner: GSAP)
    var bar = document.getElementById("scrollProgressBar");
    if (bar) {
        gsap.set(bar, { scaleX: 0, transformOrigin: "0% 50%" });
        gsap.to(bar, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.12
            }
        });
    }

    // 2. Hero parallax (scrubbed image depth + caption lift)
    var hero = document.getElementById("header-carousel");
    if (hero) {
        hero.querySelectorAll(".carousel-item img").forEach(function (img) {
            gsap.to(img, {
                yPercent: 12,
                scale: 1.07,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
        hero.querySelectorAll(".carousel-caption").forEach(function (cap) {
            gsap.to(cap, {
                y: -48,
                opacity: 0.2,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }

    // 3. Facts counter bar
    reveal(".facts .col-lg-4", { y: 38, scale: 0.96, duration: 0.7, stagger: 0.1 }, document.querySelector(".facts"), "top 90%");

    // 4. Section titles (eyebrow + heading stagger)
    document.querySelectorAll(".section-title").forEach(function (title) {
        var children = title.querySelectorAll("h5, h1, h2, h3");
        reveal(children, { y: 24, duration: 0.65, stagger: 0.08 }, title, "top 90%");
    });

    // 5. About & Why Choose Us images — scroll-scrubbed parallax depth
    document.querySelectorAll('img[src="img/about.webp"], img[src="img/feature.webp"]').forEach(function (img) {
        var frame = img.parentElement;
        if (!frame) return;
        frame.style.overflow = "hidden";
        frame.style.borderRadius = "0.5em";
        gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
                scale: 1.04,
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                    trigger: frame,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            }
        );
    });

    // 6. Services grid — staggered wave cards
    var serviceCards = document.querySelectorAll(".service-item");
    if (serviceCards.length) {
        reveal(serviceCards, { y: 44, scale: 0.96, duration: 0.65, stagger: { amount: 0.4, from: "start" } }, serviceCards[0].closest(".row"), "top 86%");
    }

    // 7. Our Works 3D arc — opacity-only reveal on viewport so 3D perspective is never flattened
    var worksSec = document.getElementById("our-works");
    if (worksSec) {
        var worksBtn = worksSec.querySelector(".works-cta-btn");
        if (worksBtn) {
            reveal(worksBtn, { y: 18, scale: 0.96, duration: 0.6 }, worksBtn, "top 92%");
        }
        var worksVp = document.getElementById("worksArcViewport");
        if (worksVp) {
            reveal(worksVp, { duration: 0.8 }, worksSec, "top 84%");
        }
    }

    // 8. Pricing cards stagger
    var pricingCards = document.querySelectorAll(".col-lg-4 .bg-light.h-100, .col-lg-4 .bg-white.h-100");
    if (pricingCards.length) {
        reveal(pricingCards, { y: 46, scale: 0.96, duration: 0.7, stagger: 0.12 }, pricingCards[0].closest(".row"), "top 86%");
    }

    // 9. Custom Consultation CTA card
    var ctaCard = document.querySelector(".custom-cta-card");
    if (ctaCard) {
        reveal(ctaCard, { y: 36, scale: 0.97, duration: 0.7 }, ctaCard, "top 90%");
    }

    // 10. Testimonials carousel entrance
    var testi = document.querySelector(".testimonial-carousel");
    if (testi) {
        reveal(testi, { y: 34, duration: 0.75 }, testi, "top 88%");
    }

    // 11. Team cards stagger
    var teamItems = document.querySelectorAll(".team-item");
    if (teamItems.length) {
        reveal(teamItems, { y: 42, scale: 0.96, duration: 0.7, stagger: 0.12 }, teamItems[0].closest(".row"), "top 86%");
    }

    // 12. Vendor logos strip entrance
    var vendors = document.querySelector(".vendor-carousel");
    if (vendors) {
        reveal(vendors, { y: 24, duration: 0.65 }, vendors, "top 92%");
    }

    // 13. Contact / Request A Quote section
    var contact = document.getElementById("contact");
    if (contact) {
        var cols = contact.querySelectorAll(".row.g-5 > div");
        if (cols.length >= 2) {
            reveal(cols[0], { x: -32, duration: 0.75 }, contact, "top 86%");
            reveal(cols[1], { x: 32, scale: 0.97, duration: 0.75 }, contact, "top 86%");
        }
    }


    // 14. Choreographed Hero Entrance (active slide)
    var activeSlide = document.querySelector("#header-carousel .carousel-item.active .carousel-caption");
    if (activeSlide) {
        var heroParts = activeSlide.querySelectorAll("h3, h1, .d-flex");
        if (heroParts.length) {
            heroParts.forEach(function (el) {
                el.classList.remove("animated", "slideInDown", "zoomIn", "slideInLeft", "slideInRight");
            });
            gsap.fromTo(
                heroParts,
                { y: 26, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity" }
            );
        }
    }

    // 15. Active Navbar Scroll-Spy (IntersectionObserver - zero layout thrash)
    if ("IntersectionObserver" in window) {
        var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav a.nav-link[href^="#"]'));
        var sectionIds = navLinks.map(function (a) { return a.getAttribute("href").slice(1); }).filter(Boolean);
        var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);

        if (sections.length) {
            var spy = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var id = entry.target.id;
                        navLinks.forEach(function (link) {
                            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
                        });
                    }
                });
            }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
            sections.forEach(function (sec) { spy.observe(sec); });
        }
    }

    // 16. Auto-collapse mobile navbar menu after tapping a section link
    document.querySelectorAll('#navbarCollapse a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function () {
            var navCollapse = document.getElementById("navbarCollapse");
            if (navCollapse && navCollapse.classList.contains("show") && typeof bootstrap !== "undefined") {
                var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    // 17. Subtle Magnetic Hover on Primary Pill CTAs (desktop fine-pointer only)
    var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer) {
        document.querySelectorAll(".works-cta-btn, .custom-cta-btn").forEach(function (btn) {
            btn.addEventListener("pointermove", function (e) {
                var rect = btn.getBoundingClientRect();
                var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
                var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
                gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: "power2.out", overwrite: "auto" });
            });
            btn.addEventListener("pointerleave", function () {
                gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.55)", overwrite: "auto" });
            });
        });
    }

    // Keep ScrollTrigger offsets accurate after fonts, images, and Owl Carousel settle
    window.addEventListener("load", function () {
        ScrollTrigger.refresh();
    });
    setTimeout(function () {
        ScrollTrigger.refresh();
    }, 350);
    var resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            ScrollTrigger.refresh();
        }, 150);
    });
})();
