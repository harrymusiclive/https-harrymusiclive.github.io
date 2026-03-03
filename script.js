/* ============================
   HARRY MUSIC – JAVASCRIPT
   ============================ */

// ---- Year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
});

// ---- Scroll Animations ----
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Fade up (default)
document.querySelectorAll(
    '.spotify-card, .video-card, .beat-card, .license-card, .beats-store-banner, .contact-form, .contact-card, .stat-card'
).forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Slide from left
document.querySelectorAll('.about-image-wrap').forEach(el => {
    el.classList.add('fade-in-left');
    observer.observe(el);
});

// Slide from right
document.querySelectorAll('.about-text').forEach(el => {
    el.classList.add('fade-in-right');
    observer.observe(el);
});

// ---- Staggered delays ----
document.querySelectorAll('.stat-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.spotify-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.15}s`;
});
document.querySelectorAll('.video-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
});
document.querySelectorAll('.beat-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.license-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.contact-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
});

// ---- Genre tag stagger ----
const genreObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.genre-tag').forEach((tag, i) => {
                tag.style.transitionDelay = `${i * 0.07}s`;
                tag.classList.add('visible');
            });
            genreObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
const genreSection = document.querySelector('.genre-tags');
if (genreSection) {
    genreSection.querySelectorAll('.genre-tag').forEach(tag => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(10px) scale(0.9)';
        tag.style.transition = 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
    genreSection.addEventListener('transitionend', () => { });
    genreObserver.observe(genreSection.closest('.about-text') || genreSection);
}
// Patch: add 'visible' trigger for genre tags on scroll
observer.takeRecords;
const genreTrigger = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.genre-tag').forEach((tag, i) => {
                setTimeout(() => {
                    tag.style.opacity = '1';
                    tag.style.transform = 'none';
                }, i * 70);
            });
            genreTrigger.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
if (genreSection) genreTrigger.observe(genreSection);

// ---- 3D Card tilt on hover ----
function addTilt(selector) {
    document.querySelectorAll(selector).forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}
addTilt('.beat-card');
addTilt('.video-card');
addTilt('.spotify-card');
addTilt('.license-card');

// ---- Cursor spotlight ----
const spotlight = document.createElement('div');
spotlight.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    top: 0; left: 0;
`;
document.body.appendChild(spotlight);

let mouseX = 0, mouseY = 0, spotX = 0, spotY = 0;
document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
function animateSpotlight() {
    spotX += (mouseX - spotX) * 0.1;
    spotY += (mouseY - spotY) * 0.1;
    spotlight.style.left = spotX + 'px';
    spotlight.style.top = spotY + 'px';
    requestAnimationFrame(animateSpotlight);
}
animateSpotlight();



// ---- Counter Animation ----
function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
    }
    requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-count]').forEach(animateCount);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statObserver.observe(statsSection);

// ---- Active Nav Link ----
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinksAll.forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === `#${entry.target.id}`) {
                    link.style.color = '#c9a84c';
                }
            });
        }
    });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ---- Contact Form ----
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    // Simulate submission
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
        formSuccess.style.display = 'block';
        contactForm.reset();
        btn.textContent = 'Send Message ✉';
        btn.disabled = false;
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1200);
});

// ---- Smooth reveal hero on load ----
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
