// Initialize Lucide icons
        lucide.createIcons();

        // Mobile menu functionality
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');
            
            mobileMenu.classList.toggle('active');
            menuIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        }

        function closeMobileMenu() {
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');
            
            mobileMenu.classList.remove('active');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }

        // Smooth scroll for anchor links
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

        // Download CV functionality
        function downloadCV() {
    fetch('Cv.pdf')
        .then(response => response.blob())
        .then(blob => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'Cv-Joris-Godard.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        })
        .catch(err => console.error('Erreur de téléchargement:', err));
}


        // Form submission
        function handleSubmit(event) {
            event.preventDefault();
            
            const submitBtn = document.getElementById('submit-btn');
            const submitText = document.getElementById('submit-text');
            const form = document.getElementById('contact-form');
            
            // Disable button and show loading state
            submitBtn.disabled = true;
            submitText.textContent = 'Envoi en cours...';
            submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
            
            // Simulate form submission
            setTimeout(() => {
                // Show success message
                alert('Message envoyé avec succès ! Merci pour votre message. Je vous répondrai dans les plus brefs délais.');
                
                // Reset form
                form.reset();
                
                // Reset button
                submitBtn.disabled = false;
                submitText.textContent = 'Envoyer le message';
                submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            }, 2000);
        }

        // Scroll to top functionality
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Add scroll event listener for header background
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.classList.add('bg-background/95');
            } else {
                header.classList.remove('bg-background/95');
            }
        });

        // Animate progress bars on scroll
        function animateProgressBars() {
            const progressBars = document.querySelectorAll('.progress-fill');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progressBar = entry.target;
                        const width = progressBar.style.width;
                        progressBar.style.width = '0%';
                        setTimeout(() => {
                            progressBar.style.width = width;
                        }, 100);
                    }
                });
            }, { threshold: 0.5 });

            progressBars.forEach(bar => observer.observe(bar));
        }

        // Initialize animations when page loads
        document.addEventListener('DOMContentLoaded', function() {
            animateProgressBars();
        });