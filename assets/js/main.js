
// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');

    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');

    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light';
    }
}

// Intersection Observer for animations
function setupScrollAnimations() {
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    loadTheme();
    setupScrollAnimations();
});

// Download CV functionality
function downloadCV() {
    // Create a sample CV content
    const cvContent = `
SHERIF DAHY - FULL STACK DEVELOPER

Contact Information:
Phone: +20 123 456 7890
Email: sherif.dahy@email.com
Location: Cairo, Egypt

ABOUT ME:
Passionate full stack developer specializing in ASP.NET API/MVC backend and Angular frontend development.

TECHNICAL SKILLS:
Backend:
• C#, ASP.NET Web API, ASP.NET MVC, ASP.NET Core
• RESTful APIs, JWT Authentication, OAuth 2.0
• SQL Server, Entity Framework, LINQ, T-SQL
• Clean Architecture, SOLID Principles, Repository Pattern

Frontend:
• Angular, TypeScript, RxJS, Angular Material
• HTML5, CSS3, JavaScript, Bootstrap
• Responsive Design, SPA Development

Tools & DevOps:
• Git & GitHub, Visual Studio, Postman, Swagger
• Azure, IIS, Unit Testing

PROJECTS:
1. Fashion E-Commerce Platform (ASP.NET API + Angular)
2. Furniture Showcase Website (ASP.NET MVC + Angular)
3. POS Desktop Application (C# WPF)

EXPERIENCE:
• Full Stack Developer (ASP.NET + Angular) - DEPI
• Angular Frontend Developer - ITI
• CCNA Certification - NTI

EDUCATION:
Communications & Computer Engineering - Benha University (2021 – Present)
            `;

    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sherif_Dahy_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Scroll to section functionality
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}



// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for internal links
document.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// Project gallery functionality
const galleries = {
    fashion: { currentSlide: 0, totalSlides: 4 },
    furniture: { currentSlide: 0, totalSlides: 5 },
    pos: { currentSlide: 0, totalSlides: 4 }
};

function showSlide(projectName, slideIndex) {
    const gallery = document.getElementById(`gallery-${projectName}`);
    const dots = gallery.parentElement.querySelectorAll('.gallery-dot');

    // Update current slide
    galleries[projectName].currentSlide = slideIndex;

    // Move gallery
    const translateX = -slideIndex * 100;
    gallery.style.transform = `translateX(${translateX}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === slideIndex);
    });
}

// Auto-play galleries
function autoPlayGalleries() {
    Object.keys(galleries).forEach(projectName => {
        const gallery = galleries[projectName];
        const nextSlide = (gallery.currentSlide + 1) % gallery.totalSlides;
        showSlide(projectName, nextSlide);
    });
}

// Start auto-play
setInterval(autoPlayGalleries, 4000);

// Pause auto-play on hover
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    card.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(autoPlayGalleries, 4000);
    });
});

let autoPlayInterval = setInterval(autoPlayGalleries, 4000);

// Skills slider functionality
let currentSkillsSlide = 0;
const totalSkillsSlides = 6;

function changeSkillsSlide(direction) {
    currentSkillsSlide += direction;

    if (currentSkillsSlide >= totalSkillsSlides) {
        currentSkillsSlide = 0;
    } else if (currentSkillsSlide < 0) {
        currentSkillsSlide = totalSkillsSlides - 1;
    }

    updateSkillsSlider();
}

function goToSkillsSlide(slideIndex) {
    currentSkillsSlide = slideIndex;
    updateSkillsSlider();
}

function updateSkillsSlider() {
    const slider = document.getElementById('skillsSlider');
    const dots = document.querySelectorAll('.skills-dot');

    // Move slider
    const translateX = -currentSkillsSlide * 100;
    slider.style.transform = `translateX(${translateX}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSkillsSlide);
    });
}

// Auto-play skills slider
function autoPlaySkills() {
    changeSkillsSlide(1);
}

// Start skills auto-play
let skillsAutoPlay = setInterval(autoPlaySkills, 5000);

// Pause skills auto-play on hover
document.querySelector('.skills-container').addEventListener('mouseenter', () => {
    clearInterval(skillsAutoPlay);
});

document.querySelector('.skills-container').addEventListener('mouseleave', () => {
    skillsAutoPlay = setInterval(autoPlaySkills, 5000);
});

// Soft Skills slider functionality
let currentSoftSkillsSlide = 0;
const totalSoftSkillsSlides = 2;

function changeSoftSkillsSlide(direction) {
    currentSoftSkillsSlide += direction;

    if (currentSoftSkillsSlide >= totalSoftSkillsSlides) {
        currentSoftSkillsSlide = 0;
    } else if (currentSoftSkillsSlide < 0) {
        currentSoftSkillsSlide = totalSoftSkillsSlides - 1;
    }

    updateSoftSkillsSlider();
}

function goToSoftSkillsSlide(slideIndex) {
    currentSoftSkillsSlide = slideIndex;
    updateSoftSkillsSlider();
}

function updateSoftSkillsSlider() {
    const slider = document.getElementById('softSkillsSlider');
    const dots = document.querySelectorAll('.soft-skills-dot');

    // Move slider
    const translateX = -currentSoftSkillsSlide * 100;
    slider.style.transform = `translateX(${translateX}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSoftSkillsSlide);
    });
}

// Auto-play soft skills slider
function autoPlaySoftSkills() {
    changeSoftSkillsSlide(1);
}

// Start soft skills auto-play
let softSkillsAutoPlay = setInterval(autoPlaySoftSkills, 6000);

// Pause soft skills auto-play on hover
document.querySelector('.soft-skills-container').addEventListener('mouseenter', () => {
    clearInterval(softSkillsAutoPlay);
});

document.querySelector('.soft-skills-container').addEventListener('mouseleave', () => {
    softSkillsAutoPlay = setInterval(autoPlaySoftSkills, 6000);
});

(function () { function c() { var b = a.contentDocument || a.contentWindow.document; if (b) { var d = b.createElement('script'); d.innerHTML = "window.__CF$cv$params={r:'98a4d8f1675fa10c',t:'MTc1OTc1MDQ0My4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);"; b.getElementsByTagName('head')[0].appendChild(d) } } if (document.body) { var a = document.createElement('iframe'); a.height = 1; a.width = 1; a.style.position = 'absolute'; a.style.top = 0; a.style.left = 0; a.style.border = 'none'; a.style.visibility = 'hidden'; document.body.appendChild(a); if ('loading' !== document.readyState) c(); else if (window.addEventListener) document.addEventListener('DOMContentLoaded', c); else { var e = document.onreadystatechange || function () { }; document.onreadystatechange = function (b) { e(b); 'loading' !== document.readyState && (document.onreadystatechange = e, c()) } } } })();
