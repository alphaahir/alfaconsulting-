document.addEventListener('DOMContentLoaded', () => {
    
    // Config
    const whatsappNumber = '9990266719'; // Replace with actual business WhatsApp number

    // 1. Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const spans = menuToggle.querySelectorAll('span');
            if(mobileMenu.classList.contains('active')){
                spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // 3. WhatsApp Integration
    const whatsappLinks = document.querySelectorAll('.whatsapp-link');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const message = link.getAttribute('data-msg') || 'Hello Alfa Consulting, I am interested in your supplies.';
            const encodedMessage = encodeURIComponent(message);
            // Open in new tab/window
            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
        });
    });

    // 4. Form Validation (If contact form exists on page)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const requirement = document.getElementById('requirement').value.trim();
            
            if (!name || !phone || !requirement) {
                alert('Please fill out all fields before submitting.');
                return;
            }

            // In a real app, this would send an API request or email.
            // For now, let's trigger a whatsapp message with the form details since they prefer WhatsApp/Call
            const message = `*New Lead from Website*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Requirement:* ${requirement}`;
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
            
            // Reset form
            contactForm.reset();
        });
    }

});
