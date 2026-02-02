document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Live Business Hours Logic ---
    const checkHours = () => {
        const now = new Date();
        const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
        const hour = now.getHours();
        
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');

        // Logic: Open Mon-Fri (1-5), 8am - 6pm (18:00)
        const isOpenDay = day >= 1 && day <= 5;
        const isOpenTime = hour >= 8 && hour < 18;

        if (isOpenDay && isOpenTime) {
            statusDot.classList.add('open');
            statusDot.classList.remove('closed');
            statusText.textContent = "Open Now (Closes at 6 PM)";
        } else {
            statusDot.classList.add('closed');
            statusDot.classList.remove('open');
            statusText.textContent = "Closed (Opens Mon 8 AM)";
        }
    };
    checkHours();

    // --- 2. Before/After Slider Logic ---
    const slider1 = document.getElementById('slider1');
    const input1 = slider1.querySelector('.slider-input');
    const afterImg1 = slider1.querySelector('.after');
    const handle1 = slider1.querySelector('.slider-handle');

    input1.addEventListener('input', (e) => {
        const val = e.target.value;
        afterImg1.style.width = `${val}%`;
        handle1.style.left = `${val}%`;
    });

    // --- 3. WhatsApp Concierge Form ---
    const waForm = document.getElementById('whatsappForm');
    waForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const service = document.getElementById('service').value;
        const datetime = document.getElementById('datetime').value;

        if(!name || !service) {
            alert("Please fill in required fields.");
            return;
        }

        // Format message
        const message = `Hello Apex Dental. I'd like to request an appointment.%0A%0A*Name:* ${name}%0A*Service:* ${service}%0A*Preferred Time:* ${datetime}`;
        
        // Replace with actual clinic number
        const phone = "15551234567"; 
        
        const url = `https://wa.me/${phone}?text=${message}`;
        window.open(url, '_blank');
        
        waForm.reset();
    });

    // --- 4. FAQ Accordion ---
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close others
            accordions.forEach(other => {
                if(other !== item) other.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });

    // --- 5. Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
        }
    });

    // --- 6. Scroll Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});