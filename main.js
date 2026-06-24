document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 24-HOUR COUNTDOWN TIMER
    // ==========================================================================
    const timerHours = document.getElementById('timer-hours');
    const timerMinutes = document.getElementById('timer-minutes');
    const timerSeconds = document.getElementById('timer-seconds');

    function initCountdown() {
        const key = 'la_ciencia_del_jabon_countdown';
        let targetTime = localStorage.getItem(key);

        const now = new Date().getTime();

        // If no target time exists or it has already expired, set a new 24-hour target
        if (!targetTime || parseInt(targetTime, 10) < now) {
            const newTarget = now + (24 * 60 * 60 * 1000); // 24 hours in milliseconds
            localStorage.setItem(key, newTarget);
            targetTime = newTarget;
        } else {
            targetTime = parseInt(targetTime, 10);
        }

        function updateTimer() {
            const currentTime = new Date().getTime();
            let distance = targetTime - currentTime;

            // If timer expired, reset it for another 24 hours (as per user requirement)
            if (distance <= 0) {
                const newTarget = currentTime + (24 * 60 * 60 * 1000);
                localStorage.setItem(key, newTarget);
                targetTime = newTarget;
                distance = 24 * 60 * 60 * 1000;
            }

            // Calculations for hours, minutes and seconds
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Display results with leading zeros
            if (timerHours) timerHours.textContent = String(hours).padStart(2, '0');
            if (timerMinutes) timerMinutes.textContent = String(minutes).padStart(2, '0');
            if (timerSeconds) timerSeconds.textContent = String(seconds).padStart(2, '0');
        }

        // Run immediately and then every second
        updateTimer();
        setInterval(updateTimer, 1000);
    }

    initCountdown();

    // ==========================================================================
    // FAQ ACCORDION LOGIC
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all open items first for a clean accordion behavior
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // SCROLL REVEAL EFFECT (Micro-animations)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.method-card, .problems-box, .solutions-box, .guarantee-card, .offer-card');
    
    // Add initial opacity styling programmatically to avoid flickering before JS loads
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // ==========================================================================
    // VIDEO EMBED PLACEHOLDER INTERACTION
    // ==========================================================================
    const videoContainer = document.querySelector('.video-placeholder-container');
    if (videoContainer) {
        videoContainer.addEventListener('click', () => {
            alert('Espacio reservado para tu video. Aquí podrás enlazar un video explicativo de YouTube, Vimeo o subir tu propio video de fabricación o ventas para maximizar la conversión.');
        });
    }
});
