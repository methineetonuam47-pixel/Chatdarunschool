// script.js

document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================
       1. Mobile Menu Toggle
       =================================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        // Toggle hamburger icon between bars and x
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.classList.contains('dropbtn') && window.innerWidth <= 768) {
                // Prevent scrolling to #curriculum immediately on first tap on mobile if we want them to see the menu
                e.preventDefault();
                return;
            }
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    /* ===================================================
       2. Sticky Navbar & Smooth Scroll
       =================================================== */
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            // Slight slide down animation when scrolled
            navbar.style.transform = 'translateY(0)';
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust for sticky header height
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ===================================================
       3. Scroll Reveal Animation
       =================================================== */
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        // The element reveals when its top is within this point of the viewport
        const elementVisible = 150;

        reveals.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // Initial check on load
    reveal();

    // Check on scroll
    window.addEventListener('scroll', reveal);

    /* ===================================================
       4. Form Submission Mockup
       =================================================== */
    const ctaForm = document.querySelector('.contact-form');
    if (ctaForm) {
        ctaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = ctaForm.querySelectorAll('input');
            let allFilled = true;

            inputs.forEach(input => {
                if (!input.value) allFilled = false;
            });

            if (allFilled) {
                const btn = ctaForm.querySelector('button');
                const originalText = btn.innerText;
                btn.innerText = "ส่งข้อมูลเรียบร้อยแล้ว!";
                btn.style.backgroundColor = "var(--secondary)";
                btn.style.color = "#2F7C66";

                setTimeout(() => {
                    inputs.forEach(input => input.value = '');
                    btn.innerText = originalText;
                    btn.style.backgroundColor = "";
                    btn.style.color = "";
                }, 3000);
            }
        });
    }

});
