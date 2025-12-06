// ======= Utilities =======
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

// Sticky nav show on scroll
(function stickyNav(){
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) navbar.classList.add('sticky');
        else navbar.classList.remove('sticky');
    });
})();

// Smooth scroll for nav links
$$('.nav-links a').forEach(a => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        const id = a.getAttribute('href');
        const target = document.querySelector(id);
        if (!target) return;
        target.scrollIntoView({behavior:'smooth', block:'start'});
    });
});

// Typing effect for hero (gentle)
(function typingHero(){
    const el = document.getElementById('typed');
    const text = "Hi, I'm Ron Manaoat";
    let i = 0;
    let forward = true;
    const speed = 70;

    function tick(){
        el.textContent = text.slice(0, i);
        if (forward) {
            i++;
            if (i > text.length) {
                forward = false;
                setTimeout(()=>{}, 400);
            }
        } else {
            return;
        }
        if (forward) setTimeout(tick, speed);
    }
    tick();
})();

// Intersection observer for sections
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            if (entry.target.id === 'skills') animateSkillBars();
        }
    });
},{ threshold: 0.12, rootMargin: '0px 0px -80px 0px' });

$$('.section').forEach(s => io.observe(s));

// Animate skill bars
let skillsAnimated = false;
function animateSkillBars(){
    if (skillsAnimated) return;
    skillsAnimated = true;

    const bars = $$('.skill-bar');
    bars.forEach(bar => {
        const target = Number(bar.getAttribute('data-percent')) || 0;

        requestAnimationFrame(() => {
            bar.style.width = target + '%';
        });

        const parent = bar.closest('.skill-card');
        const counter = parent.querySelector('.skill-percent');
        countUp(counter, target, 1200);
    });
}

// count-up helper
function countUp(el, to, duration=1000){
    const start = 0;
    const range = to - start;
    let startTime = null;

    function step(ts){
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const value = Math.floor(start + (range * easeOutCubic(progress)));
        el.textContent = value + '%';
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}
function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

// Project card subtle tilt effect
$$('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rotateY = (px - 0.5) * 6;
        const rotateX = (0.5 - py) * 6;

        card.style.transform =
            `perspective(800px) translateZ(0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Set footer year
(function setYear(){
    const y = new Date().getFullYear();
    const el = document.getElementById('year');
    if (el) el.textContent = y;
})();

// Accessibility focus effects
$$('.project-card').forEach(c => {
    c.addEventListener('focus', () => c.classList.add('focused'));
    c.addEventListener('blur', () => c.classList.remove('focused'));
});

// Sticky navbar functionality
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Section animation on scroll
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Skill bar animations
const skillBars = document.querySelectorAll('.skill-bar');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const percent = bar.getAttribute('data-percent');
            bar.style.width = percent + '%';
            // Animate the percentage text
            const percentText = bar.parentElement.previousElementSibling.querySelector('.skill-percent');
            let count = 0;
            const interval = setInterval(() => {
                if (count >= percent) {
                    clearInterval(interval);
                } else {
                    count++;
                    percentText.textContent = count + '%';
                }
            }, 20);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active'); // Animate hamburger to X
    navLinks.classList.toggle('open'); // Slide/fade menu
    hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active')); // Update ARIA for accessibility
});

// Close menu on link click (for better mobile UX)
navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { // Only if a link is clicked
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent normal form submit

    const formData = new FormData(this);

    fetch("process.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const popup = document.getElementById("popup-message");
            popup.style.display = "block";
            setTimeout(() => popup.style.display = "none", 3000); // hide after 3s
            document.getElementById("contactForm").reset();
        }
    })
    .catch(err => console.error(err));
});
