/* ============================================
   TSGUANQIAN.COM - Advanced Animations
   ============================================ */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initParticleField();
        initTiltEffect();
        initCursorGlow();
        initTextReveal();
        initProgressBars();
        initTypewriter();
        initDrawLines();
        initRipple();
    });

    /* ============================================
       Particle Field
       ============================================ */
    function initParticleField() {
        const containers = document.querySelectorAll('.particles');
        if (!containers.length) return;

        containers.forEach(function(container) {
            const count = parseInt(container.getAttribute('data-count'), 10) || 30;
            createParticles(container, count);
        });
    }

    function createParticles(container, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 4 + 1;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const tx = (Math.random() - 0.5) * 200;
            const ty = (Math.random() - 0.5) * 200;
            const duration = Math.random() * 6 + 4;
            const delay = Math.random() * 5;

            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = x + '%';
            particle.style.top = y + '%';
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            particle.style.animationDuration = duration + 's';
            particle.style.animationDelay = delay + 's';

            if (Math.random() > 0.5) {
                particle.style.background = 'var(--color-accent)';
            } else {
                particle.style.background = 'rgba(255, 255, 255, 0.5)';
            }

            container.appendChild(particle);
        }
    }

    /* ============================================
       3D Tilt Effect
       ============================================ */
    function initTiltEffect() {
        const tiltElements = document.querySelectorAll('[data-tilt]');
        if (!tiltElements.length) return;

        tiltElements.forEach(function(el) {
            el.addEventListener('mousemove', function(e) {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                el.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
            });

            el.addEventListener('mouseleave', function() {
                el.style.transform = '';
            });
        });
    }

    /* ============================================
       Cursor Glow Effect
       ============================================ */
    function initCursorGlow() {
        if (window.innerWidth < 768) return;

        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        glow.style.cssText = 'position:fixed;width:600px;height:600px;background:radial-gradient(circle, rgba(227,25,55,0.06) 0%, transparent 70%);pointer-events:none;z-index:0;transform:translate(-50%,-50%);transition:opacity 0.3s;opacity:0;';
        document.body.appendChild(glow);

        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;
        let ticking = false;

        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            glow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', function() {
            glow.style.opacity = '0';
        });

        function updateGlow() {
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
            ticking = false;
        }

        function animate() {
            if (!ticking) {
                requestAnimationFrame(updateGlow);
                ticking = true;
            }
            requestAnimationFrame(animate);
        }

        animate();
    }

    /* ============================================
       Text Reveal (split by chars)
       ============================================ */
    function initTextReveal() {
        const elements = document.querySelectorAll('.text-reveal');
        if (!elements.length) return;

        elements.forEach(function(el) {
            const text = el.textContent;
            el.innerHTML = '';

            [...text].forEach(function(char, i) {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.display = 'inline-block';
                span.style.opacity = '0';
                span.style.transform = 'translateY(20px)';
                span.style.transition = 'opacity 0.6s ' + (i * 0.03) + 's, transform 0.6s ' + (i * 0.03) + 's';
                el.appendChild(span);
            });
        });

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const spans = entry.target.querySelectorAll('span');
                    spans.forEach(function(span) {
                        span.style.opacity = '1';
                        span.style.transform = 'translateY(0)';
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        elements.forEach(function(el) {
            observer.observe(el);
        });
    }

    /* ============================================
       Progress Bar Animation
       ============================================ */
    function initProgressBars() {
        const bars = document.querySelectorAll('.progress-bar-fill');
        if (!bars.length) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const value = target.getAttribute('data-value') || 100;
                    setTimeout(function() {
                        target.style.width = value + '%';
                    }, 100);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.3 });

        bars.forEach(function(bar) {
            observer.observe(bar);
        });
    }

    /* ============================================
       Typewriter Effect
       ============================================ */
    function initTypewriter() {
        const elements = document.querySelectorAll('[data-typewriter]');
        if (!elements.length) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    typewrite(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        elements.forEach(function(el) {
            observer.observe(el);
        });
    }

    function typewrite(el) {
        const text = el.getAttribute('data-typewriter');
        const speed = parseInt(el.getAttribute('data-speed'), 10) || 50;
        let i = 0;
        el.textContent = '';

        function type() {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }

        type();
    }

    /* ============================================
       SVG Line Drawing
       ============================================ */
    function initDrawLines() {
        const paths = document.querySelectorAll('svg path[data-draw], svg circle[data-draw], svg line[data-draw]');
        if (!paths.length) return;

        paths.forEach(function(path) {
            const length = path.getTotalLength ? path.getTotalLength() : 1000;
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.style.transition = 'stroke-dashoffset 2s ease';
        });

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.strokeDashoffset = '0';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        paths.forEach(function(path) {
            observer.observe(path);
        });
    }

    /* ============================================
       Click Ripple Effect
       ============================================ */
    function initRipple() {
        const buttons = document.querySelectorAll('.btn-ripple');
        buttons.forEach(function(btn) {
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';

            btn.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = 'position:absolute;width:' + size + 'px;height:' + size + 'px;left:' + x + 'px;top:' + y + 'px;background:rgba(255,255,255,0.3);border-radius:50%;transform:scale(0);animation:ripple 0.6s ease-out;pointer-events:none;';
                btn.appendChild(ripple);

                setTimeout(function() {
                    ripple.remove();
                }, 600);
            });
        });
    }

    /* ============================================
       Dynamic Background Generation
       ============================================ */
    function generateGridBackground(element) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.style.position = 'absolute';
        svg.style.inset = '0';
        svg.style.opacity = '0.3';

        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        pattern.setAttribute('id', 'grid');
        pattern.setAttribute('width', '40');
        pattern.setAttribute('height', '40');
        pattern.setAttribute('patternUnits', 'userSpaceOnUse');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M 40 0 L 0 0 0 40');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', '#222');
        path.setAttribute('stroke-width', '1');

        pattern.appendChild(path);
        svg.appendChild(pattern);

        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('width', '100%');
        rect.setAttribute('height', '100%');
        rect.setAttribute('fill', 'url(#grid)');
        svg.appendChild(rect);

        element.style.position = 'relative';
        element.insertBefore(svg, element.firstChild);
    }

    /* ============================================
       Sticky Element Animations
       ============================================ */
    function initStickyAnimations() {
        const stickyElements = document.querySelectorAll('.sticky-animate');
        if (!stickyElements.length) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.2 });

        stickyElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    initStickyAnimations();

})();
