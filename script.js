// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Photography Filtering
const photoFilterBtns = document.querySelectorAll('.photo-filter-btn');
const photoItems = document.querySelectorAll('.photo-item');

photoFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        photoFilterBtns.forEach(button => button.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        photoItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Testimonial Slider
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
    // Hide all slides
    testimonialSlides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show the selected slide
    testimonialSlides[n].classList.add('active');
    dots[n].classList.add('active');
    
    currentSlide = n;
}

// Add click events to dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Auto-advance testimonials
setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialSlides.length;
    showSlide(currentSlide);
}, 5000);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Form Submission: build a pre-filled mailto: link and open user's mail client
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const service = document.getElementById('contactService').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !service || !message) {
        alert('Please fill in all fields before sending.');
        return;
    }

    // Check for EmailJS configuration on the form (optional)
    const formEl = document.getElementById('contactForm');
    const emailjsService = formEl.getAttribute('data-emailjs-service');
    const emailjsTemplate = formEl.getAttribute('data-emailjs-template');
    const emailjsPublicKey = formEl.getAttribute('data-emailjs-publickey');

    if (window.emailjs && emailjsService && emailjsTemplate && emailjsPublicKey) {
        // Initialize EmailJS and send the form
        try {
            emailjs.init(emailjsPublicKey);
            emailjs.send(emailjsService, emailjsTemplate, {
                name: name,
                email: email,
                service: service,
                message: message
            }).then(function(response) {
                alert('Message sent — thank you!');
                contactForm.reset();
            }, function(error) {
                console.error('EmailJS error:', error);
                alert('There was an error sending your message. Falling back to your email client.');
                // Fallback to mailto below
                openMailTo();
            });
        } catch (err) {
            console.error('EmailJS initialization error:', err);
            alert('Email service not configured correctly. Falling back to your email client.');
            openMailTo();
        }
    } else {
        // No EmailJS configuration provided — fallback to mailto
        openMailTo();
    }

    function openMailTo() {
        const to = 'gelila609@gmail.com';
        const subject = `Website Contact: ${service} - ${name}`;
        const bodyLines = [
            `Name: ${name}`,
            `Email: ${email}`,
            `Service: ${service}`,
            '',
            'Message:',
            message
        ];
        const body = bodyLines.join('\r\n');
        const mailtoLink = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoLink;
        setTimeout(() => contactForm.reset(), 500);
    }
});

// Resume Download
const downloadResumeBtn = document.querySelector('.download-resume');
downloadResumeBtn.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Resume download would start now. In a real implementation, this would download a PDF file.');
    // In a real implementation, you would link to an actual PDF file
    // window.location.href = 'path/to/resume.pdf';
});

// Active Navigation Link Highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Initialize the first testimonial slide
showSlide(0);