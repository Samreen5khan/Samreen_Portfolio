
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mobile navigation icons
const mobileNavIcons = document.querySelectorAll('.mobile-nav-icons i');

mobileNavIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        const sectionId = icon.getAttribute('data-section');
        const section = document.querySelector(sectionId);
        if (section && window.innerWidth <= 768) {
            // Remove active class from all sections
            document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
            // Add active class to clicked section
            section.classList.add('active');
            // Scroll to the section position
            const sectionIndex = Array.from(document.querySelectorAll('section')).indexOf(section);
            window.scrollTo({
                top: sectionIndex * window.innerHeight,
                behavior: 'smooth'
            });
        } else if (section) {
            section.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Hide icon for active section
const sections = document.querySelectorAll('section');
const iconObserverOptions = {
    threshold: 0.5, // when 50% of section is visible
};

const iconObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const activeSectionId = entry.target.id;
            mobileNavIcons.forEach(icon => {
                const iconSection = icon.getAttribute('data-section').substring(1);
                if (iconSection === activeSectionId) {
                    icon.style.display = 'none';
                } else {
                    icon.style.display = 'block';
                }
            });
        }
    });
}, iconObserverOptions);

sections.forEach(section => {
    iconObserver.observe(section);
});

// Parallax scrolling effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Move the background layer
    const layer2 = document.querySelector('.layer-2');
    if (layer2) {
        layer2.style.transform = `translateY(${rate}px)`;
    }
});

// Simple fade-in animation on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Intersection Observer for timeline animations
const timelineObserverOptions = {
    threshold: 0,
    rootMargin: '0px 0px 0px 0px'
};

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, timelineObserverOptions);

// Theme toggle functionality
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

modeToggle.addEventListener('change', () => {
    body.classList.toggle('dark-mode');
});

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Observe timeline cards, dates, and icons for animation trigger
document.querySelectorAll('.timeline-card').forEach(card => {
    timelineObserver.observe(card);
});

document.querySelectorAll('.timeline-date').forEach(date => {
    timelineObserver.observe(date);
});

document.querySelectorAll('.timeline-icon').forEach(icon => {
    timelineObserver.observe(icon);
});

// Observe education items for animation trigger
document.querySelectorAll('.education-item').forEach(item => {
    item.style.animationPlayState = 'paused'; // Pause initially
    timelineObserver.observe(item);
});

// Observe achievement cards for animation trigger
document.querySelectorAll('.achievement-card').forEach(card => {
    card.style.animationPlayState = 'paused'; // Pause initially
    timelineObserver.observe(card);
});

// Observe skill items for animation trigger
document.querySelectorAll('.skill-item').forEach(item => {
    item.style.animationPlayState = 'paused'; // Pause initially
    timelineObserver.observe(item);
});

// Observe research items for animation trigger
document.querySelectorAll('.research-item').forEach(item => {
    item.style.animationPlayState = 'paused'; // Pause initially
    timelineObserver.observe(item);
});

// Experience Slider Functionality
const sliderContainer = document.querySelector('.slider-container');
const experienceItems = document.querySelectorAll('.experience-item');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

function updateSlider() {
    const slideWidth = 25;
    sliderContainer.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
    experienceItems.forEach((item, index) => {
        if (index === currentSlide) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % experienceItems.length;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + experienceItems.length) % experienceItems.length;
    updateSlider();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlider();
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}

if (dots) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
}

if (experienceItems.length > 0) {
    updateSlider();
}

const cards = document.querySelectorAll('.project-card');

const observer1 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      // observer.unobserve(entry.target); // uncomment if you want it only once
    }
  });
}, {
  threshold: 0.2   // fire when 20% of card is visible
});

cards.forEach(card => observer1.observe(card));
