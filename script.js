// =============== THEME TOGGLE ===============
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Check for saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}

themeToggleBtn.addEventListener('click', () => {
    toggleTheme();
});

function toggleTheme(isDark = !document.body.classList.contains('dark-mode')) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('portfolio-theme', 'light');
    }
}

// System Theme Detection
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
if (!localStorage.getItem('portfolio-theme')) {
    toggleTheme(prefersDark.matches);
}
prefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('portfolio-theme')) toggleTheme(e.matches);
});


// =============== MOBILE MENU ===============
const mobileToggleBtn = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

mobileToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileToggleBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggleBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});


"use strict";

// =============== DEBOUNCE FUNCTION ===============
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// =============== STICKY NAVBAR & ACTIVE LINKS ===============
const header = document.querySelector('.header');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Sticky header
    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }

    // Active link update
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        
        const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
        if(navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});


// =============== TYPING ANIMATION ===============
const typedTextSpan = document.querySelector('.typed-text');
let textArray = ["Software Developer", "Web Developer", "Python Enthusiast"];
const typingDelay = 100;
const erasingDelay = 70;
const newTextDelay = 2000; 
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    const currentArray = getDynamicTextArray();
    if (textArrayIndex >= currentArray.length) textArrayIndex = 0;
    const currentString = currentArray[textArrayIndex] || "";
    
    if (charIndex < currentString.length) {
        typedTextSpan.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    const currentArray = getDynamicTextArray();
    if (textArrayIndex >= currentArray.length) textArrayIndex = 0;
    
    if (charIndex > 0) {
        // Safe erase by substring
        typedTextSpan.textContent = typedTextSpan.textContent.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= currentArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}

function getDynamicTextArray() {
    const savedPhrases = localStorage.getItem('portfolio-typing-phrases');
    const arr = savedPhrases ? savedPhrases.split(',').map(s => s.trim()).filter(s => s.length > 0) : textArray;
    return arr.length > 0 ? arr : ["Software Developer"];
}

document.addEventListener("DOMContentLoaded", function() {
    // 1. Loading Screen
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loader) loader.classList.add('fade-out');
        }, 1500);
    });

    // 2. Typing Animation
    setTimeout(type, newTextDelay + 250);

    // 3. Particles.js Initialization
    if (window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#22d3ee" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#22d3ee", "opacity": 0.4, "width": 1 },
                "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
                "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
            },
            "retina_detect": true
        });
    }

    // 4. Vanilla Tilt Initialization
    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll(".skill-category, .project-card, .exp-card, .cert-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }

    // 5. Chatbot Logic
    initChatbot();
});


// =============== SCROLL REVEAL ANIMATIONS ===============
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const progressBars = document.querySelectorAll('.progress');

const revealCallback = function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Circular Skills Animation
            if (entry.target.classList.contains('skills-grid') || entry.target.closest('.skills')) {
                const circles = document.querySelectorAll('.progress-circle');
                circles.forEach(circle => {
                    const percent = circle.getAttribute('data-percent');
                    const circumference = 2 * Math.PI * 45; // r=45
                    const offset = circumference - (percent / 100) * circumference;
                    circle.style.strokeDasharray = circumference;
                    circle.style.strokeDashoffset = offset;
                });
            }
        }
    });
};

const revealOptions = {
    threshold: 0.15,
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));


// =============== SCROLL TO TOP ===============
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// =============== FORM VALIDATION ===============
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        const date = new Date().toLocaleString();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        const formspreeUrl = localStorage.getItem('portfolio-formspree') || "";
        let success = true;

        // 1. Real submission if endpoint exists
        if (formspreeUrl) {
            try {
                const response = await fetch(formspreeUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, message, _subject: `Portfolio Message from ${name}` })
                });
                if (!response.ok) throw new Error();
            } catch (err) {
                success = false;
            }
        }

        // 2. Local Save (Always save locally for the inbox)
        const savedMessages = JSON.parse(localStorage.getItem('portfolio-messages') || "[]");
        savedMessages.unshift({ name, email, message, date });
        localStorage.setItem('portfolio-messages', JSON.stringify(savedMessages));

        // 3. UI Response
        if (success) {
            formStatus.textContent = "Message sent successfully!";
            formStatus.className = 'form-status success';
            contactForm.reset();
        } else {
            formStatus.textContent = "Sent locally, but email failed (Check Endpoint).";
            formStatus.className = 'form-status error';
        }
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        setTimeout(() => {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
        }, 5000);
    });
}

// =============== EDIT PROFILE LOGIC ===============
const editProfileBtn = document.getElementById('edit-profile-btn');
const editModal = document.getElementById('edit-modal');
const closeModalBtn = document.getElementById('close-modal');
const cancelEditBtn = document.getElementById('cancel-edit');
const editProfileForm = document.getElementById('edit-profile-form');

const editNameInput = document.getElementById('edit-name');
const editDescriptionInput = document.getElementById('edit-description');
const editAboutInput = document.getElementById('edit-about');
const editImageInput = document.getElementById('edit-image');
const editFontInput = document.getElementById('edit-font');
const imagePreview = document.getElementById('image-preview');

const profileNameLabel = document.getElementById('profile-name');
const profileDescriptionLabel = document.getElementById('profile-description');
const profileAboutLabel = document.getElementById('profile-about');
const profileImgElement = document.getElementById('profile-img');

// New dynamic fields inputs
const editTypingInput = document.getElementById('edit-typing');
const editEmailInput = document.getElementById('edit-email');
const editPhoneInput = document.getElementById('edit-phone');
const editGithubInput = document.getElementById('edit-github');
const editLinkedinInput = document.getElementById('edit-linkedin');
const editResumeInput = document.getElementById('edit-resume');
const editResumeFileInput = document.getElementById('edit-resume-file');
const editFormspreeInput = document.getElementById('edit-formspree');

// Display elements
const aboutEmail = document.getElementById('about-email');
const aboutPhone = document.getElementById('about-phone');
const contactEmail = document.getElementById('contact-email');
const contactPhone = document.getElementById('contact-phone');
const homeGithub = document.getElementById('home-github');
const homeLinkedin = document.getElementById('home-linkedin');
const homeEmail = document.getElementById('home-email');
const contactGithub = document.getElementById('contact-github');
const contactLinkedin = document.getElementById('contact-linkedin');
const resumeLink = document.getElementById('resume-link');

// Default Data constants
const defaults = {
    name: "Rajendra Sahoo",
    intro: "Aspiring Software Developer with a strong foundation in C, Python, Java, Data Structures, and SQL. Ready to build responsive web applications and tackle complex problems.",
    about: "Computer Science graduate with strong knowledge of C, Python, Java, Data Structures, and SQL. Skilled in HTML, CSS, and JavaScript for building responsive web applications. Strong problem-solving ability and eagerness to grow as a software professional.",
    typing: "Software Developer, Web Developer, Python Enthusiast",
    email: "bikram1285@gmail.com",
    phone: "+91 7978911787",
    github: "https://github.com/Rajendra2810",
    linkedin: "https://linkedin.com/in/rajendra-sahoo",
    resume: "#",
    formspree: "",
    font: "'Outfit', sans-serif"
};

// Load Data from Local Storage on Page Load
function loadProfileData() {
    const name = localStorage.getItem('portfolio-name') || defaults.name;
    const intro = localStorage.getItem('portfolio-intro') || defaults.intro;
    const about = localStorage.getItem('portfolio-about') || defaults.about;
    const email = localStorage.getItem('portfolio-email') || defaults.email;
    const phone = localStorage.getItem('portfolio-phone') || defaults.phone;
    const github = localStorage.getItem('portfolio-github') || defaults.github;
    const linkedin = localStorage.getItem('portfolio-linkedin') || defaults.linkedin;
    const resume = localStorage.getItem('portfolio-resume') || defaults.resume;
    const font = localStorage.getItem('portfolio-font') || defaults.font;
    const savedImage = localStorage.getItem('portfolio-image');
    const savedResumeFile = localStorage.getItem('portfolio-resume-file');

    if (profileNameLabel) profileNameLabel.textContent = name;
    if (profileDescriptionLabel) profileDescriptionLabel.textContent = intro;
    if (profileAboutLabel) profileAboutLabel.textContent = about;
    if (savedImage && profileImgElement) profileImgElement.src = savedImage;
    
    // Apply Font
    document.documentElement.style.setProperty('--font-primary', font);
    
    // Sync contact info
    if (aboutEmail) aboutEmail.textContent = email;
    if (contactEmail) contactEmail.textContent = email;
    if (aboutPhone) aboutPhone.textContent = phone;
    if (contactPhone) contactPhone.textContent = phone;
    
    // Sync social links
    if (homeGithub) homeGithub.href = github;
    if (contactGithub) contactGithub.href = github;
    if (homeLinkedin) homeLinkedin.href = linkedin;
    if (contactLinkedin) contactLinkedin.href = linkedin;
    if (homeEmail) homeEmail.href = `mailto:${email}`;

    const resumeIcon = document.getElementById('resume-icon');
    const resumeStatusText = document.getElementById('resume-status-text');

    if (savedResumeFile) {
        resumeLink.href = savedResumeFile;
        resumeLink.setAttribute('download', 'Rajendra_Sahoo_Resume.pdf');
        resumeLink.removeAttribute('target');
        if (resumeIcon) resumeIcon.className = 'fas fa-file-pdf';
        if (resumeStatusText) resumeStatusText.innerHTML = 'Using: <span style="color: var(--accent-color);">Uploaded File</span>';
    } else {
        resumeLink.href = resume;
        resumeLink.setAttribute('target', '_blank');
        resumeLink.removeAttribute('download');
        if (resumeIcon) resumeIcon.className = 'fas fa-link';
        if (resumeStatusText) resumeStatusText.innerHTML = 'Using: <span style="color: var(--accent-color);">Direct Link</span>';
    }
}

// Call on startup
loadProfileData();

// Open Modal
if (editProfileBtn) {
    editProfileBtn.addEventListener('click', () => {
        editNameInput.value = profileNameLabel ? profileNameLabel.textContent : "";
        editDescriptionInput.value = profileDescriptionLabel ? profileDescriptionLabel.textContent : "";
        editAboutInput.value = profileAboutLabel ? profileAboutLabel.textContent : "";
        editFontInput.value = localStorage.getItem('portfolio-font') || defaults.font;
        editTypingInput.value = localStorage.getItem('portfolio-typing-phrases') || defaults.typing;
        editEmailInput.value = localStorage.getItem('portfolio-email') || defaults.email;
        editPhoneInput.value = localStorage.getItem('portfolio-phone') || defaults.phone;
        editGithubInput.value = localStorage.getItem('portfolio-github') || defaults.github;
        editLinkedinInput.value = localStorage.getItem('portfolio-linkedin') || defaults.linkedin;
        editResumeInput.value = localStorage.getItem('portfolio-resume') || defaults.resume;
        editFormspreeInput.value = localStorage.getItem('portfolio-formspree') || defaults.formspree;

        // Reset file inputs
        editImageInput.value = "";
        editResumeFileInput.value = "";
        
        // Update status UI
        loadProfileData();
        
        editModal.classList.add('show');
    });
}

// Close Modal
function closeEditModal() {
    editModal.classList.remove('show');
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeEditModal);
if (cancelEditBtn) cancelEditBtn.addEventListener('click', closeEditModal);

// Close if clicked outside
window.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Handle Image Selection and Preview
let base64ImageString = "";

if (editImageInput) {
    editImageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                base64ImageString = event.target.result;
                imagePreview.src = base64ImageString;
                imagePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Handle Resume Controls
const previewResumeBtn = document.getElementById('preview-resume-btn');
const clearResumeBtn = document.getElementById('clear-resume-btn');

let base64ResumeString = "";
if (editResumeFileInput) {
    editResumeFileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                base64ResumeString = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

if (previewResumeBtn) {
    previewResumeBtn.addEventListener('click', () => {
        const file = localStorage.getItem('portfolio-resume-file');
        const url = localStorage.getItem('portfolio-resume') || defaults.resume;
        window.open(file || url, '_blank');
    });
}

if (clearResumeBtn) {
    clearResumeBtn.addEventListener('click', () => {
        if (confirm('Remove uploaded resume file and use URL instead?')) {
            localStorage.removeItem('portfolio-resume-file');
            base64ResumeString = "";
            editResumeFileInput.value = "";
            loadProfileData();
        }
    });
}

// Save Profile Data
const saveProfileData = debounce(function() {
    const newName = editNameInput.value;
    const newIntro = editDescriptionInput.value;
    const newAbout = editAboutInput.value;
    const newFont = editFontInput.value;
    const newTyping = editTypingInput.value;
    const newEmail = editEmailInput.value;
    const newPhone = editPhoneInput.value;
    const newGithub = editGithubInput.value;
    const newLinkedin = editLinkedinInput.value;
    const newResume = editResumeInput.value;
    const newFormspree = editFormspreeInput.value;
    
    // Save to localStorage
    localStorage.setItem('portfolio-name', newName);
    localStorage.setItem('portfolio-intro', newIntro);
    localStorage.setItem('portfolio-about', newAbout);
    localStorage.setItem('portfolio-font', newFont);
    localStorage.setItem('portfolio-typing-phrases', newTyping);
    localStorage.setItem('portfolio-email', newEmail);
    localStorage.setItem('portfolio-phone', newPhone);
    localStorage.setItem('portfolio-github', newGithub);
    localStorage.setItem('portfolio-linkedin', newLinkedin);
    localStorage.setItem('portfolio-resume', newResume);
    localStorage.setItem('portfolio-formspree', newFormspree);

    if (base64ImageString) {
        localStorage.setItem('portfolio-image', base64ImageString);
    }
    
    if (base64ResumeString) {
        localStorage.setItem('portfolio-resume-file', base64ResumeString);
    }
    
    // Reload all page data
    loadProfileData();
    
    // We rely on bounds checking in the animation loop rather than resetting indices here
}, 500);

// Add listeners for auto-save
[editNameInput, editDescriptionInput, editAboutInput, editTypingInput, editEmailInput, editPhoneInput, editGithubInput, editLinkedinInput, editResumeInput, editFormspreeInput].forEach(input => {
    if (input) input.addEventListener('input', saveProfileData);
});

// Handle Explicit Save Button Click
const saveProfileBtn = document.getElementById('save-profile-btn');
if (saveProfileBtn) {
    saveProfileBtn.addEventListener('click', function() {
        const originalContent = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        this.disabled = true;

        // Force immediate save (calling the original function without debounce delay)
        // We'll call loadProfileData inside saveProfileData, so this should work.
        // Since saveProfileData is debounced, we can't call it directly if we want it immediate.
        // Let's refactor saveProfileData slightly or just call its logic.
        
        // Actually, we can just trigger the debounced function, it will save after 500ms.
        // But for "Save changes" button, we want it to feel instant.
        
        saveProfileData();
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Saved!';
            this.classList.replace('btn-primary', 'btn-success');
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.disabled = false;
                this.classList.replace('btn-success', 'btn-primary');
            }, 2000);
        }, 600);
    });
}

// Reset Profile Logic
const resetProfileBtn = document.getElementById('reset-profile-btn');
if (resetProfileBtn) {
    resetProfileBtn.addEventListener('click', function() {
        if (confirm('This will clear all your custom changes and restore the original data. Continue?')) {
            // Clear all portfolio keys
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith('portfolio-')) {
                    localStorage.removeItem(key);
                }
            });
            window.location.reload();
        }
    });
}

if (editFontInput) editFontInput.addEventListener('change', saveProfileData);
if (editImageInput) editImageInput.addEventListener('change', saveProfileData);
if (editResumeFileInput) editResumeFileInput.addEventListener('change', saveProfileData);

if (editProfileForm) {
    editProfileForm.addEventListener('submit', (e) => e.preventDefault());
}

// =============== EDIT EDUCATION LOGIC ===============
const educationTimeline = document.getElementById('education-timeline');
const editEducationBtn = document.getElementById('edit-education-btn');
const editEducationModal = document.getElementById('edit-education-modal');
const closeEducationModalBtn = document.getElementById('close-education-modal');
const cancelEducationEditBtn = document.getElementById('cancel-education-edit');
const editEducationForm = document.getElementById('edit-education-form');
const educationInputsContainer = document.getElementById('education-inputs-container');
const addEducationBtn = document.getElementById('add-education-btn');

// Default Education Data
const defaultEducation = [
    { degree: "MCA", institution: "NIIS Institute, Odisha", year: "2024–2026 | CGPA: 8.09" },
    { degree: "BSc Physics", institution: "Utkal University", year: "2021–2024 | CGPA: 8.18" },
    { degree: "CHSE", institution: "Higher Secondary Education", year: "2019–2021" },
    { degree: "BSE", institution: "Secondary Education", year: "2018–2019" }
];

let currentEducationData = [];

// Load and Render Education Timeline
function renderEducation() {
    if (!educationTimeline) return;
    
    const savedEdu = localStorage.getItem('portfolio-education');
    if (savedEdu) {
        currentEducationData = JSON.parse(savedEdu);
    } else {
        currentEducationData = [...defaultEducation];
    }
    
    educationTimeline.innerHTML = '';
    currentEducationData.forEach(item => {
        educationTimeline.innerHTML += `
            <div class="timeline-item reveal-up active">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h4>${item.degree}</h4>
                    <p class="institution">${item.institution}</p>
                    <span class="year">${item.year}</span>
                </div>
            </div>
        `;
    });
}

// Initial Render
renderEducation();

// Render Edit Inputs
function renderEditInputs() {
    educationInputsContainer.innerHTML = '';
    currentEducationData.forEach((item, index) => {
        addEducationInputGroup(item.degree, item.institution, item.year, index);
    });
}

// Add a single input group to modal
function addEducationInputGroup(degree = '', institution = '', year = '', id = Date.now()) {
    const groupElement = document.createElement('div');
    groupElement.className = 'dynamic-input-group';
    groupElement.dataset.id = id;
    
    groupElement.innerHTML = `
        <button type="button" class="remove-btn" title="Remove Entry"><i class="fas fa-trash"></i></button>
        <div class="form-group-modal">
            <label>Degree/Title</label>
            <input type="text" class="edu-degree" value="${degree}" required>
        </div>
        <div class="form-group-modal">
            <label>Institution</label>
            <input type="text" class="edu-institution" value="${institution}" required>
        </div>
        <div class="form-group-modal">
            <label>Year & Details</label>
            <input type="text" class="edu-year" value="${year}" required>
        </div>
    `;
    educationInputsContainer.appendChild(groupElement);
}

// Open Education Modal
if (editEducationBtn) {
    editEducationBtn.addEventListener('click', () => {
        renderEditInputs();
        editEducationModal.classList.add('show');
    });
}

// Add New Education Button inside Modal
if (addEducationBtn) {
    addEducationBtn.addEventListener('click', () => {
        addEducationInputGroup();
    });
}

// Close Education Modal
function closeEducationModal() {
    editEducationModal.classList.remove('show');
}

if (closeEducationModalBtn) closeEducationModalBtn.addEventListener('click', closeEducationModal);
if (cancelEducationEditBtn) cancelEducationEditBtn.addEventListener('click', closeEducationModal);

// Close if clicked outside
window.addEventListener('click', (e) => {
    if (e.target === editEducationModal) {
        closeEducationModal();
    }
});

// Save Education Changes
const saveEducationData = debounce(function() {
    const newEducationData = [];
    const groups = educationInputsContainer.querySelectorAll('.dynamic-input-group');
    
    groups.forEach(group => {
        const degree = group.querySelector('.edu-degree').value;
        const institution = group.querySelector('.edu-institution').value;
        const year = group.querySelector('.edu-year').value;
        newEducationData.push({ degree, institution, year });
    });
    
    localStorage.setItem('portfolio-education', JSON.stringify(newEducationData));
    currentEducationData = newEducationData;
    renderEducation();
}, 500);

if (educationInputsContainer) {
    educationInputsContainer.addEventListener('input', saveEducationData);
    educationInputsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.remove-btn');
        if (btn) {
            btn.parentElement.remove();
            saveEducationData();
        }
    });
}
if (addEducationBtn) {
    addEducationBtn.addEventListener('click', () => {
        addEducationInputGroup();
        saveEducationData();
    });
}
if (editEducationForm) {
    editEducationForm.addEventListener('submit', (e) => e.preventDefault());
}

// =============== EDIT SKILLS LOGIC ===============
const skillsGrid = document.getElementById('skills-grid');
const editSkillsBtn = document.getElementById('edit-skills-btn');
const editSkillsModal = document.getElementById('edit-skills-modal');
const closeSkillsModalBtn = document.getElementById('close-skills-modal');
const cancelSkillsEditBtn = document.getElementById('cancel-skills-edit');
const editSkillsForm = document.getElementById('edit-skills-form');

const progContainer = document.getElementById('programming-inputs-container');
const webContainer = document.getElementById('web-inputs-container');
const dbContainer = document.getElementById('database-inputs-container');
const toolsInput = document.getElementById('tools-input');

// Default Data 
const defaultSkills = {
    programming: [
        { name: "Python", percent: "90%" },
        { name: "Java", percent: "80%" },
        { name: "C", percent: "85%" }
    ],
    web: [
        { name: "HTML5 System", percent: "95%" },
        { name: "CSS3", percent: "85%" },
        { name: "JavaScript", percent: "80%" }
    ],
    database: [
        { name: "MySQL", percent: "85%" },
        { name: "Data Structures & Algorithms", percent: "80%" }
    ],
    tools: ["VS Code", "Git", "MySQL Workbench"]
};

let currentSkillsData = {};

function renderSkills() {
    if (!skillsGrid) return;
    
    const savedSkills = localStorage.getItem('portfolio-skills');
    if (savedSkills) {
        currentSkillsData = JSON.parse(savedSkills);
    } else {
        currentSkillsData = JSON.parse(JSON.stringify(defaultSkills)); // deep copy
    }
    
    // Build HTML blocks
    const progHTML = buildSkillCategoryHTML("Programming", "fa-code", currentSkillsData.programming);
    const webHTML = buildSkillCategoryHTML("Web Development", "fa-globe", currentSkillsData.web);
    const dbHTML = buildSkillCategoryHTML("Database & Core", "fa-database", currentSkillsData.database);
    
    // Tools HTML
    const toolsTagsHTML = currentSkillsData.tools.map(tool => `<span class="tool-tag">${tool.trim()}</span>`).join('');
    const toolsHTML = `
        <div class="skill-category glass-card">
            <h3 class="skill-title"><i class="fas fa-tools"></i> Tools</h3>
            <div class="tools-tags">
                ${toolsTagsHTML}
            </div>
        </div>
    `;
    
    skillsGrid.innerHTML = progHTML + webHTML + dbHTML + toolsHTML;
    
    // Vanilla Tilt for new elements
    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll(".skill-category"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
}

function buildSkillCategoryHTML(title, iconClass, skillsArray) {
    let itemsHTML = '';
    skillsArray.forEach(skill => {
        const percentValue = parseInt(skill.percent);
        itemsHTML += `
            <div class="circular-skill">
                <svg viewBox="0 0 100 100">
                    <circle class="bg" cx="50" cy="50" r="45"></circle>
                    <circle class="progress-circle" cx="50" cy="50" r="45" data-percent="${percentValue}"></circle>
                </svg>
                <div class="skill-data">
                    <span class="percent">${skill.percent}</span>
                    <span class="name">${skill.name}</span>
                </div>
            </div>
        `;
    });
    
    return `
        <div class="skill-category glass-card">
            <h3 class="skill-title"><i class="fas ${iconClass}"></i> ${title}</h3>
            <div class="skills-container-circular">
                ${itemsHTML}
            </div>
        </div>
    `;
}

// Initial Render
renderSkills();

// Modal functions
function addSkillInputGroup(containerId, name = '', percent = '') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const row = document.createElement('div');
    row.className = 'skill-input-row';
    row.innerHTML = `
        <input type="text" class="skill-name-input" placeholder="Skill Name" value="${name}" required>
        <input type="text" class="percent-input skill-percent-input" placeholder="e.g. 90%" value="${percent}" required>
        <button type="button" class="remove-skill-btn" title="Remove"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(row);
    // Explicit save after adding via UI
    saveSkillsData();
}

function populateSkillsModal() {
    progContainer.innerHTML = '';
    webContainer.innerHTML = '';
    dbContainer.innerHTML = '';
    
    currentSkillsData.programming.forEach(s => addSkillInputGroup('programming-inputs-container', s.name, s.percent));
    currentSkillsData.web.forEach(s => addSkillInputGroup('web-inputs-container', s.name, s.percent));
    currentSkillsData.database.forEach(s => addSkillInputGroup('database-inputs-container', s.name, s.percent));
    
    toolsInput.value = currentSkillsData.tools.join(', ');
}

// Open / Close Modal
if (editSkillsBtn) {
    editSkillsBtn.addEventListener('click', () => {
        populateSkillsModal();
        editSkillsModal.classList.add('show');
    });
}

function closeSkillsModal() {
    editSkillsModal.classList.remove('show');
}

if (closeSkillsModalBtn) closeSkillsModalBtn.addEventListener('click', closeSkillsModal);
if (cancelSkillsEditBtn) cancelSkillsEditBtn.addEventListener('click', closeSkillsModal);

window.addEventListener('click', (e) => {
    if (e.target === editSkillsModal) closeSkillsModal();
});

// Save Skills Functionality
const saveSkillsData = debounce(function() {
    const extractSkills = (container) => {
        const arr = [];
        const rows = container.querySelectorAll('.skill-input-row');
        rows.forEach(row => {
           arr.push({
               name: row.querySelector('.skill-name-input').value,
               percent: row.querySelector('.skill-percent-input').value
           }); 
        });
        return arr;
    };
    
    const newProg = extractSkills(progContainer);
    const newWeb = extractSkills(webContainer);
    const newDb = extractSkills(dbContainer);
    let newTools = toolsInput.value.split(',').map(s => s.trim()).filter(s => s.length > 0);
    
    const newSkillsData = {
        programming: newProg,
        web: newWeb,
        database: newDb,
        tools: newTools
    };
    
    localStorage.setItem('portfolio-skills', JSON.stringify(newSkillsData));
    currentSkillsData = newSkillsData;
    renderSkills();
}, 500);

[progContainer, webContainer, dbContainer].forEach(container => {
    if (container) {
        container.addEventListener('input', saveSkillsData);
        container.addEventListener('click', (e) => {
            const btn = e.target.closest('.remove-skill-btn');
            if (btn) {
                btn.parentElement.remove();
                saveSkillsData();
            }
        });
    }
});
if (toolsInput) toolsInput.addEventListener('input', saveSkillsData);
if (editSkillsForm) {
    editSkillsForm.addEventListener('submit', (e) => e.preventDefault());
}
// Removed duplicated addSkillInputGroup function

// =============== EDIT & VIEW PROJECTS LOGIC ===============
const projectsGrid = document.getElementById('projects-grid');
const editProjectsBtn = document.getElementById('edit-projects-btn');
const editProjectsModal = document.getElementById('edit-projects-modal');
const closeProjectsModalBtn = document.getElementById('close-projects-modal');
const cancelProjectsEditBtn = document.getElementById('cancel-projects-edit');
const editProjectsForm = document.getElementById('edit-projects-form');
const projectsInputsContainer = document.getElementById('projects-inputs-container');
const addProjectBtn = document.getElementById('add-project-btn');

// View Project Modal
const viewProjectModal = document.getElementById('view-project-modal');
const closeViewProjectModalBtn = document.getElementById('close-view-project-modal');
const viewProjectTitle = document.getElementById('view-project-title');
const defaultProjects = [
    {
        title: "Farm-Connect",
        shortDesc: "A farmer-buyer marketplace system focusing on agriculture trade and management.",
        details: "Farm-Connect is a comprehensive platform designed to bridge the gap between local farmers and buyers.\n\nKey Features:\n- Secure user authentication and profiles.\n- Real-time marketplace feed for agricultural products.\n- Direct messaging system between buyers and sellers.\n- Responsive dashboard for mobile and desktop.",
        image: "https://images.unsplash.com/photo-1500937386664-56d1dfef4428?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Rajendra2810/farm-connect",
        live: "https://farm-connect-demo.netlify.app"
    },
    {
        title: "Flashcard Web App",
        shortDesc: "A web application for efficient learning via flashcards and secure authentication.",
        details: "This application allows students to create, manage, and study custom flashcard decks to improve retention and learning speed.\n\nKey Features:\n- Full CRUD operations for Flashcards and Decks.\n- Spaced repetition algorithm integration.\n- Progress tracking dashboard.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["Django", "HTML", "CSS"],
        github: "https://github.com/Rajendra2810/flashcards",
        live: "https://flashcard-app-demo.netlify.app"
    }
];

let currentProjectsData = [];

// Load and Render Projects
function renderProjects() {
    if (!projectsGrid) return;
    
    const savedProjects = localStorage.getItem('portfolio-projects');
    if (savedProjects) {
        currentProjectsData = JSON.parse(savedProjects);
        
        // Auto-fix broken Farm-Connect image if it's currently saved
        let updated = false;
        currentProjectsData.forEach(p => {
            if (p.title === "Farm-Connect" && p.image === "https://images.unsplash.com/photo-1595841696677-6489ffa3e5af?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80") {
                p.image = "https://images.unsplash.com/photo-1500937386664-56d1dfef4428?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80";
                updated = true;
            }
        });
        if(updated) localStorage.setItem('portfolio-projects', JSON.stringify(currentProjectsData));
        
    } else {
        currentProjectsData = JSON.parse(JSON.stringify(defaultProjects));
    }
    
    projectsGrid.innerHTML = '';
    currentProjectsData.forEach((project, index) => {
        const delay = index * 0.1;
        const tagsHTML = project.tags.map(t => `<span>${t.trim()}</span>`).join('');
        
        const card = document.createElement('div');
        card.className = 'project-card glass-card reveal-up active';
        card.style.transitionDelay = `${delay}s`;
        card.setAttribute('data-tilt', ''); // For Vanilla Tilt
        
        card.innerHTML = `
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="project-overlay">
                    <div class="overlay-content">
                        <button class="btn btn-primary btn-sm" onclick="openViewProjectModal(${index})">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                    </div>
                </div>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.shortDesc}</p>
                <div class="project-tags">
                    ${tagsHTML}
                </div>
            </div>
        `;
        projectsGrid.appendChild(card);
    });

    // Re-init Tilt for new cards
    if (window.VanillaTilt) {
        VanillaTilt.init(document.querySelectorAll(".project-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
        });
    }
}

renderProjects();

// View Project Modal Logic (Enhanced)
window.openViewProjectModal = function(index) {
    const project = currentProjectsData[index];
    if(!project) return;
    
    // Using new IDs from project-detail-modal
    const modal = document.getElementById('project-detail-modal');
    document.getElementById('modal-project-title').textContent = project.title;
    document.getElementById('modal-project-img').src = project.image;
    document.getElementById('modal-project-description').textContent = project.details;
    document.getElementById('modal-project-tags').innerHTML = project.tags.map(t => `<span class="tag">${t.trim()}</span>`).join('');
    
    const githubLink = document.getElementById('modal-project-github');
    const liveLink = document.getElementById('modal-project-live');
    
    if (githubLink) githubLink.href = project.github || "#";
    if (liveLink) liveLink.href = project.live || "#";
    
    modal.classList.add('show');
}

function closeViewProjectModal() { viewProjectModal.classList.remove('show'); }
if(closeViewProjectModalBtn) closeViewProjectModalBtn.addEventListener('click', closeViewProjectModal);

// Edit Projects Modal Logic
function addProjectInputGroup(project = {title:'', shortDesc:'', details:'', image:'', tags:[]}, id = Date.now()) {
    const group = document.createElement('div');
    group.className = 'dynamic-input-group';
    group.style.paddingRight = "3rem";
    
    // Store image base64 locally in a data attribute
    group.dataset.imgbase64 = project.image || '';
    
    group.innerHTML = `
        <button type="button" class="remove-btn" title="Remove Project"><i class="fas fa-trash"></i></button>
        
        <div class="form-group-modal">
            <label>Project Title</label>
            <input type="text" class="proj-title" value="${project.title}" required>
        </div>
        
        <div class="form-group-modal">
            <label>Short Description (Card View)</label>
            <textarea class="proj-short" rows="2" required>${project.shortDesc}</textarea>
        </div>
        
        <div class="form-group-modal">
            <label>Detailed Description (View Popup)</label>
            <textarea class="proj-details" rows="5" required>${project.details}</textarea>
        </div>
        
        <div class="form-group-modal">
            <label>Tags (Comma Separated)</label>
            <input type="text" class="proj-tags" value="${project.tags.join(', ')}" required>
        </div>
        
        <div class="form-group-modal">
            <label for="proj-file-${id}" class="file-label">
                <i class="fas fa-cloud-upload-alt"></i> Upload Project Image
            </label>
            <input type="file" id="proj-file-${id}" accept="image/*" class="file-input proj-file">
            <img class="proj-img-preview" src="${project.image || ''}" alt="Preview" style="display: ${project.image ? 'block' : 'none'}; max-height: 150px; margin-top: 10px; border-radius: 5px; object-fit: cover;">
        </div>
    `;
    
    // Setup file reader for this specific group
    const fileInput = group.querySelector('.proj-file');
    const preview = group.querySelector('.proj-img-preview');
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if(file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                group.dataset.imgbase64 = event.target.result;
                preview.src = event.target.result;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
    
    projectsInputsContainer.appendChild(group);
}

function renderEditProjectsInputs() {
    projectsInputsContainer.innerHTML = '';
    currentProjectsData.forEach(p => addProjectInputGroup(p));
}

if(editProjectsBtn) {
    editProjectsBtn.addEventListener('click', () => {
        renderEditProjectsInputs();
        editProjectsModal.classList.add('show');
    });
}
if(addProjectBtn) {
    addProjectBtn.addEventListener('click', () => addProjectInputGroup());
}

function closeProjectsModal() { editProjectsModal.classList.remove('show'); }
if(closeProjectsModalBtn) closeProjectsModalBtn.addEventListener('click', closeProjectsModal);
if(cancelProjectsEditBtn) cancelProjectsEditBtn.addEventListener('click', closeProjectsModal);

window.addEventListener('click', (e) => {
    if (e.target === editProjectsModal) closeProjectsModal();
    if (e.target === viewProjectModal) closeViewProjectModal();
});

// Save Projects
const saveProjectsData = debounce(function() {
    const newProjects = [];
    const groups = projectsInputsContainer.querySelectorAll('.dynamic-input-group');
    
    groups.forEach(group => {
        const title = group.querySelector('.proj-title').value;
        const shortDesc = group.querySelector('.proj-short').value;
        const details = group.querySelector('.proj-details').value;
        const tagsStr = group.querySelector('.proj-tags').value;
        const image = group.dataset.imgbase64;
        
        const tags = tagsStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
        
        newProjects.push({ title, shortDesc, details, image, tags });
    });
    
    localStorage.setItem('portfolio-projects', JSON.stringify(newProjects));
    currentProjectsData = newProjects;
    renderProjects();
}, 500);

if (projectsInputsContainer) {
    projectsInputsContainer.addEventListener('input', saveProjectsData);
    projectsInputsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.remove-btn');
        if (btn) {
            btn.parentElement.remove();
            saveProjectsData();
        }
    });
}
if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
        addProjectInputGroup();
        saveProjectsData();
    });
}
if (editProjectsForm) {
    editProjectsForm.addEventListener('submit', (e) => e.preventDefault());
}

// =============== EDIT INTERNSHIPS LOGIC ===============
const internshipsGrid = document.getElementById('internships-grid');
const editInternshipsBtn = document.getElementById('edit-internships-btn');
const editInternshipsModal = document.getElementById('edit-internships-modal');
const closeInternshipsModalBtn = document.getElementById('close-internships-modal');
const cancelInternshipsEditBtn = document.getElementById('cancel-internships-edit');
const editInternshipsForm = document.getElementById('edit-internships-form');
const internshipsInputsContainer = document.getElementById('internships-inputs-container');
const addInternshipBtn = document.getElementById('add-internship-btn');

const defaultInternships = [
    {
        company: "CTTC Bhubaneswar",
        role: "Python Programming",
        desc: "Completed intensive training and practical projects in Python programming."
    },
    {
        company: "INTERNPE",
        role: "Web Development",
        desc: "Developed responsive web applications using modern web technologies."
    }
];

let currentInternshipsData = [];

function renderInternships() {
    if(!internshipsGrid) return;
    
    const saved = localStorage.getItem('portfolio-internships');
    currentInternshipsData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultInternships));
    
    internshipsGrid.innerHTML = '';
    currentInternshipsData.forEach(item => {
        internshipsGrid.innerHTML += `
            <div class="exp-card">
                <div class="exp-icon"><i class="fas fa-briefcase"></i></div>
                <h4>${item.company}</h4>
                <h5>${item.role}</h5>
                <p>${item.desc}</p>
            </div>
        `;
    });
}
renderInternships();

function addInternshipInputGroup(item = {company:'', role:'', desc:''}) {
    const group = document.createElement('div');
    group.className = 'dynamic-input-group';
    group.style.paddingRight = "3rem";
    group.innerHTML = `
        <button type="button" class="remove-btn" title="Remove"><i class="fas fa-trash"></i></button>
        <div class="form-group-modal">
            <label>Company / Organization</label>
            <input type="text" class="int-company" value="${item.company}" required>
        </div>
        <div class="form-group-modal">
            <label>Role / Title</label>
            <input type="text" class="int-role" value="${item.role}" required>
        </div>
        <div class="form-group-modal">
            <label>Description</label>
            <textarea class="int-desc" rows="2" required>${item.desc}</textarea>
        </div>
    `;
    internshipsInputsContainer.appendChild(group);
}

if(editInternshipsBtn) {
    editInternshipsBtn.addEventListener('click', () => {
        internshipsInputsContainer.innerHTML = '';
        currentInternshipsData.forEach(p => addInternshipInputGroup(p));
        editInternshipsModal.classList.add('show');
    });
}
if(addInternshipBtn) addInternshipBtn.addEventListener('click', () => addInternshipInputGroup());

function closeInternshipsModal() { editInternshipsModal.classList.remove('show'); }
if(closeInternshipsModalBtn) closeInternshipsModalBtn.addEventListener('click', closeInternshipsModal);
if(cancelInternshipsEditBtn) cancelInternshipsEditBtn.addEventListener('click', closeInternshipsModal);

// Save Internships Changes
const saveInternshipsData = debounce(function() {
    const newData = [];
    internshipsInputsContainer.querySelectorAll('.dynamic-input-group').forEach(group => {
        newData.push({
            company: group.querySelector('.int-company').value,
            role: group.querySelector('.int-role').value,
            desc: group.querySelector('.int-desc').value
        });
    });
    localStorage.setItem('portfolio-internships', JSON.stringify(newData));
    currentInternshipsData = newData;
    renderInternships();
}, 500);

if (internshipsInputsContainer) {
    internshipsInputsContainer.addEventListener('input', saveInternshipsData);
    internshipsInputsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.remove-btn');
        if (btn) {
            btn.parentElement.remove();
            saveInternshipsData();
        }
    });
}
if (addInternshipBtn) {
    addInternshipBtn.addEventListener('click', () => {
        addInternshipInputGroup();
        saveInternshipsData();
    });
}
if (editInternshipsForm) {
    editInternshipsForm.addEventListener('submit', (e) => e.preventDefault());
}

// =============== EDIT CERTIFICATIONS LOGIC ===============
const certsGrid = document.getElementById('certs-grid');
const editCertsBtn = document.getElementById('edit-certs-btn');
const editCertsModal = document.getElementById('edit-certs-modal');
const closeCertsModalBtn = document.getElementById('close-certs-modal');
const cancelCertsEditBtn = document.getElementById('cancel-certs-edit');
const editCertsForm = document.getElementById('edit-certs-form');
const certsInputsContainer = document.getElementById('certs-inputs-container');
const addCertBtn = document.getElementById('add-cert-btn');

const defaultCerts = [
    { title: "Data Analytics (E-SDP)", issuer: "MSME - CTTC Bhubaneswar", icon: "fa-certificate" },
    { title: "Python Programming", issuer: "CTTC", icon: "fa-certificate" },
    { title: "Web Development", issuer: "InternPe", icon: "fa-certificate" },
    { title: "Drone Electronics", issuer: "C-DAC", icon: "fa-certificate" },
    { title: "Hackathon 2025", issuer: "NIIS (Participant/Winner)", icon: "fa-trophy" }
];

let currentCertsData = [];

function renderCerts() {
    if(!certsGrid) return;
    
    const saved = localStorage.getItem('portfolio-certs');
    currentCertsData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultCerts));
    
    certsGrid.innerHTML = '';
    currentCertsData.forEach(item => {
        const linkHTML = item.link ? `<a href="${item.link}" target="_blank" class="cert-link" title="View Credential"><i class="fas fa-external-link-alt"></i></a>` : '';
        certsGrid.innerHTML += `
            <div class="cert-card">
                <i class="fas ${item.icon || 'fa-certificate'} cert-icon"></i>
                <div class="cert-info">
                    <h4>${item.title}</h4>
                    <span>${item.issuer}</span>
                </div>
                ${linkHTML}
            </div>
        `;
    });
}
renderCerts();

function addCertInputGroup(item = {title:'', issuer:'', icon:'fa-certificate', link:''}) {
    const group = document.createElement('div');
    group.className = 'dynamic-input-group';
    group.style.paddingRight = "3rem";
    group.innerHTML = `
        <button type="button" class="remove-btn" title="Remove"><i class="fas fa-trash"></i></button>
        <div class="form-group-modal">
            <label>Certification Title</label>
            <input type="text" class="cert-title" value="${item.title}" required>
        </div>
        <div class="form-group-modal">
            <label>Issuer / Organization</label>
            <input type="text" class="cert-issuer" value="${item.issuer}" required>
        </div>
        <div class="form-group-modal">
            <label>FontAwesome Icon Class (e.g. fa-certificate, fa-trophy)</label>
            <input type="text" class="cert-icon-class" value="${item.icon}" required>
        </div>
        <div class="form-group-modal">
            <label>Credential / Drive Link (Optional)</label>
            <input type="url" class="cert-link-input" placeholder="https://..." value="${item.link || ''}">
        </div>
    `;
    certsInputsContainer.appendChild(group);
}

if(editCertsBtn) {
    editCertsBtn.addEventListener('click', () => {
        certsInputsContainer.innerHTML = '';
        currentCertsData.forEach(p => addCertInputGroup(p));
        editCertsModal.classList.add('show');
    });
}
if(addCertBtn) addCertBtn.addEventListener('click', () => addCertInputGroup());

function closeCertsModal() { editCertsModal.classList.remove('show'); }
if(closeCertsModalBtn) closeCertsModalBtn.addEventListener('click', closeCertsModal);
if(cancelCertsEditBtn) cancelCertsEditBtn.addEventListener('click', closeCertsModal);

// Save Certifications Changes
const saveCertsData = debounce(function() {
    const newData = [];
    certsInputsContainer.querySelectorAll('.dynamic-input-group').forEach(group => {
        newData.push({
            title: group.querySelector('.cert-title').value,
            issuer: group.querySelector('.cert-issuer').value,
            icon: group.querySelector('.cert-icon-class').value || 'fa-certificate',
            link: group.querySelector('.cert-link-input').value
        });
    });
    localStorage.setItem('portfolio-certs', JSON.stringify(newData));
    currentCertsData = newData;
    renderCerts();
}, 500);

if (certsInputsContainer) {
    certsInputsContainer.addEventListener('input', saveCertsData);
    certsInputsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.remove-btn');
        if (btn) {
            btn.parentElement.remove();
            saveCertsData();
        }
    });
}
if (addCertBtn) {
    addCertBtn.addEventListener('click', () => {
        addCertInputGroup();
        saveCertsData();
    });
}
if (editCertsForm) {
    editCertsForm.addEventListener('submit', (e) => e.preventDefault());
}

window.addEventListener('click', (e) => {
    if (e.target === editInternshipsModal) closeInternshipsModal();
    if (e.target === editCertsModal) closeCertsModal();
});
// =============== MESSAGE INBOX LOGIC ===============
const messagesModal = document.getElementById('messages-modal');
const messagesContainer = document.getElementById('messages-container');
const viewMessagesBtn = document.getElementById('view-messages-btn');
const closeMessagesModalBtn = document.getElementById('close-messages-modal');
const clearInboxBtn = document.getElementById('clear-inbox-btn');

function renderMessages() {
    const savedMessages = JSON.parse(localStorage.getItem('portfolio-messages') || "[]");
    
    if (savedMessages.length === 0) {
        messagesContainer.innerHTML = '<div class="no-messages">Your inbox is empty.</div>';
        return;
    }

    messagesContainer.innerHTML = '';
    savedMessages.forEach((msg, index) => {
        messagesContainer.innerHTML += `
            <div class="message-card">
                <button class="delete-msg-btn" onclick="deleteMessage(${index})" title="Delete Message"><i class="fas fa-times"></i></button>
                <div class="message-header">
                    <div class="message-sender">
                        <h4>${msg.name}</h4>
                        <span>${msg.email}</span>
                    </div>
                    <div class="message-date">${msg.date}</div>
                </div>
                <div class="message-body">${msg.message}</div>
            </div>
        `;
    });
}

window.deleteMessage = function(index) {
    const savedMessages = JSON.parse(localStorage.getItem('portfolio-messages') || "[]");
    savedMessages.splice(index, 1);
    localStorage.setItem('portfolio-messages', JSON.stringify(savedMessages));
    renderMessages();
};

if (viewMessagesBtn) {
    viewMessagesBtn.addEventListener('click', () => {
        renderMessages();
        messagesModal.classList.add('show');
    });
}

if (closeMessagesModalBtn) {
    closeMessagesModalBtn.addEventListener('click', () => {
        messagesModal.classList.remove('show');
    });
}

if (clearInboxBtn) {
    clearInboxBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all messages?')) {
            localStorage.setItem('portfolio-messages', JSON.stringify([]));
            renderMessages();
        }
    });
}

window.addEventListener('click', (e) => {
    if (e.target === messagesModal) messagesModal.classList.remove('show');
});

// =============== PREMIUM INTERACTIONS ===============

// 1. Custom Cursor Logic (Unified)
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
const interactiveElements = 'a, button, .project-card, .skill-category, .edit-btn, .edit-btn-small';

// Mobile Check
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (cursor && cursorDot && !isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        
        cursor.animate({
            left: e.clientX + 'px',
            top: e.clientY + 'px'
        }, { duration: 500, fill: "forwards" });
    });

    // Handle hover states
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveElements)) {
            cursor.classList.add('active');
        }
    });

    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
}

// 1b. Project Detail Modal Controller
function openProjectDetail(projectData) {
    const modal = document.getElementById('project-detail-modal');
    document.getElementById('modal-project-title').textContent = projectData.title;
    document.getElementById('modal-project-img').src = projectData.img;
    document.getElementById('modal-project-description').textContent = projectData.description;
    
    const tagsContainer = document.getElementById('modal-project-tags');
    tagsContainer.innerHTML = projectData.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    document.getElementById('modal-project-github').href = projectData.github || "#";
    document.getElementById('modal-project-live').href = projectData.live || "#";
    
    modal.classList.add('show');
}

// 1c. Resume Preview Controller
const resumePreviewBtn = document.getElementById('resume-link');
if (resumePreviewBtn) {
    resumePreviewBtn.addEventListener('click', (e) => {
        // Only trigger modal if it's not a direct download link
        if (resumePreviewBtn.getAttribute('target') === '_blank') {
            e.preventDefault();
            const modal = document.getElementById('resume-preview-modal');
            const iframe = document.getElementById('resume-iframe');
            iframe.src = resumePreviewBtn.href;
            modal.classList.add('show');
        }
    });
}

// Close Modal Logic
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('show');
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// 2. Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollProgress = document.querySelector('.scroll-progress');
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    if (scrollProgress) {
        scrollProgress.style.width = scrollPercentage + '%';
    }
});

// 3. Magnetic Buttons Effect
const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .social-icons a');

magneticElements.forEach(item => {
    item.addEventListener('mousemove', function(e) {
        const position = item.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;

        item.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    item.addEventListener('mouseout', function() {
        item.style.transform = 'translate(0px, 0px)';
    });
});

// 4. Chatbot Logic (Nexus-7)
function initChatbot() {
    const chatbot = document.getElementById('chatbot');
    const toggle = document.getElementById('chatbot-toggle');
    const close = document.getElementById('close-chat');
    const send = document.getElementById('send-chat');
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');

    if (!toggle || !chatbot) return;

    toggle.addEventListener('click', () => chatbot.classList.toggle('active'));
    close.addEventListener('click', () => chatbot.classList.remove('active'));

    const addMessage = (text, sender) => {
        const msg = document.createElement('div');
        msg.className = `message ${sender}`;
        msg.textContent = text;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    };

    const handleBotResponse = (userText) => {
        const text = userText.toLowerCase();
        
        // Dynamic data extraction for chatbot
        const currentName = localStorage.getItem('portfolio-name') || defaults.name;
        const currentSkills = JSON.parse(localStorage.getItem('portfolio-skills') || JSON.stringify(defaultSkills));
        const currentProjects = JSON.parse(localStorage.getItem('portfolio-projects') || JSON.stringify(defaultProjects));
        const currentEmail = localStorage.getItem('portfolio-email') || defaults.email;
        const currentPhone = localStorage.getItem('portfolio-phone') || defaults.phone;

        let response = `I'm not sure about that. Try asking about ${currentName.split(' ')[0]}'s skills, projects, or contact info!`;

        if (text.includes('hi') || text.includes('hello')) {
            response = `Hello! I'm Nexus-7. How can I assist you in exploring ${currentName}'s portfolio?`;
        } else if (text.includes('skill') || text.includes('know')) {
            const prog = currentSkills.programming || [];
            const web = currentSkills.web || [];
            const db = currentSkills.database || [];
            const skillNames = [...prog, ...web, ...db].map(s => s.name).join(', ');
            response = skillNames 
                ? `${currentName} is skilled in ${skillNames}. He also uses tools like ${(currentSkills.tools || []).join(', ')}.`
                : `I'm still learning about ${currentName.split(' ')[0]}'s specific skills. Check the Skills section!`;
        } else if (text.includes('project')) {
            const projects = currentProjects || [];
            const projectNames = projects.map(p => p.title).join(' and ');
            response = projectNames 
                ? `He has worked on several projects, including ${projectNames}. Check out the 'Projects' section for details!`
                : `You can see some of ${currentName.split(' ')[0]}'s work in the Projects section.`;
        } else if (text.includes('contact') || text.includes('email') || text.includes('phone')) {
            response = `You can contact ${currentName} at ${currentEmail} or call ${currentPhone}.`;
        } else if (text.includes('who are you')) {
            response = `I am Nexus-7, a highly advanced AI designed to represent ${currentName}.`;
        }

        setTimeout(() => addMessage(response, 'bot'), 600);
    };

    const sendMessage = () => {
        const text = input.value.trim();
        if (text) {
            addMessage(text, 'user');
            input.value = '';
            handleBotResponse(text);
        }
    };

    send.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

// 5. GitHub API Integration
async function fetchGitHubStats() {
    const username = 'Rajendra2810';
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) throw new Error('GitHub user not found');
        const data = await response.json();
        
        const statsContainer = document.getElementById('github-stats');
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="stat-item glass-card">
                    <span class="stat-value">${data.public_repos}</span>
                    <span class="stat-label">Repositories</span>
                </div>
                <div class="stat-item glass-card">
                    <span class="stat-value">${data.followers}</span>
                    <span class="stat-label">Followers</span>
                </div>
            `;
        }
    } catch (err) {
        console.error('GitHub fetch failed:', err);
    }
}

// 6. Visitor Counter
function updateVisitorCounter() {
    let count = parseInt(localStorage.getItem('portfolio-visits') || "0");
    count++;
    localStorage.setItem('portfolio-visits', count);
    
    const countEl = document.getElementById('visitor-count');
    if (countEl) countEl.textContent = count;
}

// 7. Hidden Easter Egg (Konami Code)
function initEasterEgg() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let inputCode = [];
    
    document.addEventListener('keydown', (e) => {
        inputCode.push(e.key);
        inputCode = inputCode.slice(-konamiCode.length);
        
        if (JSON.stringify(inputCode) === JSON.stringify(konamiCode)) {
            triggerNexusOverload();
        }
    });
}

function triggerNexusOverload() {
    document.body.classList.add('nexus-overload');
    const msg = document.createElement('div');
    msg.className = 'nexus-msg';
    msg.innerHTML = '<h2>NEXUS OVERLOAD DETECTED</h2><p>Easter Egg Discovered!</p>';
    document.body.appendChild(msg);
    
    setTimeout(() => {
        document.body.classList.remove('nexus-overload');
        msg.remove();
    }, 5000);
}

// Call new initializers
document.addEventListener('DOMContentLoaded', () => {
    fetchGitHubStats();
    updateVisitorCounter();
    initEasterEgg();
});
