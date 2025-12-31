//Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

//Sticky Header
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

//Scroll to Top Button 
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Slideshow Functionality
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlideIndex].classList.add('active');
    
    // Update dots
    const dots = document.querySelectorAll('.slide-dots .dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlideIndex);
    });
}

function changeSlide(direction) {
    currentSlideIndex += direction;
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
}

// Auto-advance slideshow
if (slides.length > 0) {
    setInterval(() => {
        currentSlideIndex++;
        showSlide(currentSlideIndex);
    }, 5000);
}

// Doctor Search and Filter 
const searchInput = document.getElementById('searchDoctor');
const filterDepartment = document.getElementById('filterDepartment');
const doctorCards = document.querySelectorAll('.doctor-card');

if (searchInput) {
    searchInput.addEventListener('input', filterDoctors);
}

if (filterDepartment) {
    filterDepartment.addEventListener('change', filterDoctors);
}

function filterDoctors() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedDept = filterDepartment.value.toLowerCase();
    
    doctorCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const cardDept = card.getAttribute('data-dept');
        
        const matchesSearch = cardText.includes(searchTerm);
        const matchesDept = !selectedDept || cardDept === selectedDept;
        
        if (matchesSearch && matchesDept) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

//Language Switcher
const languageBtn = document.getElementById('languageBtn');
const languages = ['EN', 'HI', 'TE'];
let currentLangIndex = 0;

if (languageBtn) {
    languageBtn.addEventListener('click', () => {
        currentLangIndex = (currentLangIndex + 1) % languages.length;
        languageBtn.textContent = languages[currentLangIndex];
        
        // Simulate language change
        const langTexts = {
            'EN': ['Home', 'About', 'Departments', 'Doctors', 'Appointment', 'Emergency'],
            'HI': ['होम', 'के बारे में', 'विभाग', 'डॉक्टर', 'अपॉइंटमेंट', 'आपातकालीन'],
            'TE': ['హోమ్', 'గురించి', 'శాఖలు', 'డాక్టర్లు', 'నియామకం', 'అత్యవసర']
        };
        
        const navLinks = document.querySelectorAll('.nav-menu a');
        const selectedLang = languages[currentLangIndex];
        
        if (langTexts[selectedLang]) {
            navLinks.forEach((link, i) => {
                if (i < langTexts[selectedLang].length) {
                    const textNode = Array.from(link.childNodes).find(node => node.nodeType === 3);
                    if (textNode) {
                        textNode.textContent = ' ' + langTexts[selectedLang][i];
                    }
                }
            });
        }
    });
}

//Appointment Form Validatio
const appointmentForm = document.getElementById('appointmentForm');

if (appointmentForm) {
    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    // Department-Doctor mapping
    const departmentSelect = document.getElementById('department');
    const doctorSelect = document.getElementById('doctor');
    
    if (departmentSelect && doctorSelect) {
        departmentSelect.addEventListener('change', () => {
            const selectedDept = departmentSelect.value;
            doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
            
            const doctors = {
                cardiology: ['Dr. Arjun Patel', 'Dr. Sneha Reddy', 'Dr. Meera Desai'],
                pediatrics: ['Dr. Mohan Kumar', 'Dr. Anjali Sharma'],
                orthopedics: ['Dr. Rajesh Singh'],
                ophthalmology: ['Dr. Priya Mehta'],
                neurology: ['Dr. Vikram Agarwal'],
                pulmonology: ['Dr. Kavita Verma'],
                ent: ['Dr. Amit Joshi'],
                oncology: ['Dr. Sunita Nair'],
                medicine: ['Dr. Ramesh Iyer']
            };
            
            if (doctors[selectedDept]) {
                doctors[selectedDept].forEach(doctor => {
                    const option = document.createElement('option');
                    option.value = doctor.toLowerCase().replace(/\s+/g, '-');
                    option.textContent = doctor;
                    doctorSelect.appendChild(option);
                });
            }
        });
    }
    
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(appointmentForm);
        const data = Object.fromEntries(formData);
        
        // Show confirmation
        alert(`Thank you, ${data.patientName}! Your appointment has been confirmed for ${data.appointmentDate} at ${data.appointmentTime}.`);
        
        // Reset form
        appointmentForm.reset();
        if (doctorSelect) {
            doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        }
    });
}

//Login Form
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login functionality is for demo purposes only. In a real application, this would connect to a backend system.');
    });
}

//Feedback Form
const feedbackForm = document.getElementById('feedbackForm');

if (feedbackForm) {
    // Rating stars
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            for (let i = 0; i <= index; i++) {
                stars[i].classList.add('active');
            }
            for (let i = index + 1; i < stars.length; i++) {
                stars[i].classList.remove('active');
            }
        });
    });
    
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your feedback! Your input helps us improve our services.');
        feedbackForm.reset();
    });
}

//Testimonials Carousel
let currentTestimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    
    if (index >= testimonialCards.length) currentTestimonialIndex = 0;
    if (index < 0) currentTestimonialIndex = testimonialCards.length - 1;
    
    testimonialCards[currentTestimonialIndex].classList.add('active');
    
    // Update dots
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    if (dots.length > 0) {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentTestimonialIndex);
        });
    }
}

window.currentTestimonial = function(index) {
    currentTestimonialIndex = index - 1;
    showTestimonial(currentTestimonialIndex);
};

// Auto-advance testimonials
if (testimonialCards.length > 0) {
    setInterval(() => {
        currentTestimonialIndex++;
        showTestimonial(currentTestimonialIndex);
    }, 4000);
}

//Chatbot Functionality
const chatbotIcon = document.getElementById('chatbotIcon');
const chatbotContainer = document.getElementById('chatbotContainer');
const closeChatbot = document.getElementById('closeChatbot');
const chatInput = document.getElementById('chatInput');
const sendMessageBtn = document.getElementById('sendMessage');
const chatbotMessages = document.getElementById('chatbotMessages');

// Chatbot responses
const chatbotResponses = {
    'hello': 'Hello! How can I help you today?',
    'hi': 'Hi there! I\'m here to assist you. What do you need help with?',
    'appointment': 'To book an appointment, please visit our appointment page or call us at +91 123 456 7890.',
    'emergency': 'For emergencies, please call our emergency helpline immediately at +91 123 456 7890.',
    'timing': 'Our hospital is open 24/7 for emergency services. Regular appointments are available from 9 AM to 5 PM.',
    'location': 'We are located at 123 Medical Street, Health City.',
    'phone': 'You can reach us at +91 123 456 7890.',
    'email': 'Send us an email at info@lifecarehospital.com',
    'departments': 'We have various departments including Cardiology, Pediatrics, Orthopedics, Neurology, and many more.',
    'insurance': 'Yes, we accept most major insurance policies. Please contact our billing department for more details.',
    'default': 'Thank you for your message. Please call us at +91 123 456 7890 for more information or visit our contact page.'
};

if (chatbotIcon) {
    chatbotIcon.addEventListener('click', () => {
        chatbotContainer.classList.add('active');
    });
}

if (closeChatbot) {
    closeChatbot.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    messageDiv.textContent = text;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (message.includes(key)) {
            return response;
        }
    }
    
    return chatbotResponses.default;
}

if (sendMessageBtn) {
    sendMessageBtn.addEventListener('click', sendMessage);
}

if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function sendMessage() {
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    addMessage(message, true);
    chatInput.value = '';
    
    setTimeout(() => {
        const response = getResponse(message);
        addMessage(response, false);
    }, 500);
}

// Welcome message
if (chatbotMessages && chatbotMessages.children.length === 0) {
    addMessage('Hello! I\'m here to help you. How can I assist you today?', false);
}

//Emergency Functions
window.requestAmbulance = function() {
    alert('Ambulance request noted. Our emergency team will dispatch an ambulance to your location shortly. Please stay on the line for further instructions.');
};

//Payment Process
window.processPayment = function() {
    const billNumber = document.getElementById('billNumber');
    const paymentMethod = document.getElementById('paymentMethod');
    
    if (billNumber && paymentMethod) {
        if (!billNumber.value || !paymentMethod.value) {
            alert('Please fill in all required fields.');
            return;
        }
        
        alert('This is a demo payment interface. In a real application, this would process your payment securely.');
        
        // Reset form
        document.getElementById('billingForm').reset();
    }
};

//  Smooth Scrolling 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

//Animate on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.dept-card, .service-card, .doctor-card, .package-card, .blog-card, .access-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Medicine Reminder (Demo) 
window.setMedicineReminder = function() {
    const time = document.getElementById('medicineTime');
    if (!time || !time.value) {
        alert('Please select a time for your reminder.');
        return;
    }
    
    alert(`Medicine reminder set for ${time.value}. You will be notified at that time.`);
};

// Blood Donation Form 
const bloodForm = document.getElementById('bloodForm');
if (bloodForm) {
    bloodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for registering for blood donation! Our team will contact you shortly to schedule your donation.');
        bloodForm.reset();
    });
}

// Organ Donation Form 
const organForm = document.getElementById('organForm');
if (organForm) {
    organForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const selectedOrgans = [];
        document.querySelectorAll('.organ-checklist input[type="checkbox"]:checked').forEach(cb => {
            selectedOrgans.push(cb.value);
        });
        
        if (selectedOrgans.length > 0) {
            alert(`Thank you for registering as an organ donor! You have chosen to donate: ${selectedOrgans.join(', ')}. Our team will send you more information via email.`);
            organForm.reset();
        } else {
            alert('Please select at least one organ to donate.');
        }
    });
}

// Initialize 
document.addEventListener('DOMContentLoaded', () => {
    console.log('LifeCare Hospital website loaded successfully!');
    
    // Set current year in footer
    const yearElements = document.querySelectorAll('.footer-bottom p');
    yearElements.forEach(el => {
        if (el.textContent.includes('2024')) {
            el.innerHTML = el.innerHTML.replace('2024', new Date().getFullYear());
        }
    });
});

//  Form Validation Helper 
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return re.test(phone);
}

// Add validation to all email inputs
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', (e) => {
        if (e.target.value && !validateEmail(e.target.value)) {
            e.target.style.borderColor = 'red';
        } else {
            e.target.style.borderColor = '#ddd';
        }
    });
});

// Add validation to all phone inputs
document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('blur', (e) => {
        if (e.target.value && !validatePhone(e.target.value)) {
            e.target.style.borderColor = 'red';
        } else {
            e.target.style.borderColor = '#ddd';
        }
    });
});

//  Print Page Function
window.printPage = function() {
    window.print();
};

// ===== Share Page Function =====
window.sharePage = function() {
    if (navigator.share) {
        navigator.share({
            title: 'LifeCare Hospital',
            text: 'Check out LifeCare Hospital',
            url: window.location.href
        });
    } else {
        alert('Share functionality is not supported in your browser.');
    }
};

