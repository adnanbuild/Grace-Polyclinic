document.addEventListener('DOMContentLoaded', () => {
    
    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // --- Navbar Animation on Scroll ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'py-2');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.remove('scrolled', 'py-2');
            navbar.classList.add('py-4');
        }
    });

    // --- Form Handling (Demo) ---
    const form = document.getElementById('bookingForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerHTML = '<span class="material-symbols-outlined animate-spin">refresh</span> Processing...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Slot Confirmed!';
                btn.classList.replace('bg-primary', 'bg-green-500');
                
                setTimeout(() => {
                    form.reset();
                    btn.innerText = originalText;
                    btn.classList.replace('bg-green-500', 'bg-primary');
                    btn.disabled = false;
                    alert("Thank you! Your appointment request has been received. Our team will contact you shortly.");
                }, 2000);
            }, 1500);
        });
    }

    // --- Counter Animation ---
    // Simple counter for numbers in Hero section
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    const startCounters = () => {
        if (counted) return;
        
        const heroSection = document.querySelector('header');
        if (!heroSection) return;
        
        const rect = heroSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16); 
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current) + "+";
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + "+";
                    }
                };
                updateCounter();
            });
            counted = true;
        }
    };

    window.addEventListener('scroll', startCounters);
});