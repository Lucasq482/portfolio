// --- Configuration & Links ---
const socialLinks = {
    github: "https://github.com/Lucasq482",
    linkedin: "https://www.linkedin.com/in/lucas-quilaguy-vivanco-296681282/"
};

// --- Element Selectors ---
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const githubBtnNav = document.querySelector('#btn-github-nav');
const githubIconAbout = document.querySelector('#icon-github');
const linkedinIconAbout = document.querySelector('#icon-linkedin');
const linkedinFooter = document.querySelector('#link-linkedin-footer');
const contactBtnAbout = document.querySelector('#btn-contact-about');
const cvBtn = document.querySelector('#btn-cv');

// --- Mobile Menu Toggle ---
menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark'); 
    navLinks.classList.toggle('active');
};

// Close menu when a link is clicked (Mobile)
navLinks.querySelectorAll('a').forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('fa-xmark');
        navLinks.classList.remove('active');
    };
});

// --- Navigation & External Redirects ---

// GitHub Redirects
const goToGithub = () => window.open(socialLinks.github, "_blank");
githubBtnNav.addEventListener('click', goToGithub);
githubIconAbout.addEventListener('click', goToGithub);

// LinkedIn
const goToLinkedin = () => window.open(socialLinks.linkedin, "_blank");
linkedinIconAbout.addEventListener('click', goToLinkedin);
linkedinFooter.addEventListener('click', goToLinkedin);

// Contact 
contactBtnAbout.addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
});

// CV Download Placeholder
cvBtn.addEventListener('click', () => {
    window.open('Lucas_Quilaguy_CV.pdf', '_blank'); 
});

// Changes header opacity or shadow when scrolling
window.onscroll = () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
    } else {
        header.style.boxShadow = "none";
    }
};