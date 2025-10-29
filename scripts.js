document.addEventListener('DOMContentLoaded', function() {
    const htmlElement = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');

    // --- 1. Initial Theme Load ---
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === 'dark';

    if (isDark) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }

    // --- 2. Theme Toggle Handler (Standardized Clickable Icon) ---
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            const newIsDark = htmlElement.classList.contains('dark');
            
            localStorage.setItem('theme', newIsDark ? 'dark' : 'light');

            htmlElement.dispatchEvent(new CustomEvent('themeChange', { detail: { isDark: newIsDark } }));
        });
    }

    // --- 3. Homepage TOC/Scroll Logic (FIXED VISIBILITY) ---
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('#toc-nav a');
    
    if (sections.length > 0 && navLinks.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            let lastVisibleId = null;
            
            for (let i = entries.length - 1; i >= 0; i--) {
                if (entries[i].isIntersecting) {
                    lastVisibleId = entries[i].target.getAttribute('id');
                    break;
                }
            }
            
            navLinks.forEach(link => {
                const linkP = link.querySelector('p');
                
                // 1. Remove ALL active styles (Background and Text)
                link.classList.remove('bg-primary-light', 'dark:bg-gray-800');
                linkP.classList.remove('text-primary', 'text-accent');

                const href = link.getAttribute('href').substring(1);
                
                // 2. Apply high-contrast active styles
                if(href === lastVisibleId){
                    // Light Mode: Light background (primary-light), Primary text color (deep indigo)
                    link.classList.add('bg-primary-light');
                    linkP.classList.add('text-primary');

                    // Dark Mode: Dark gray background, ACCENT (cyan) text for high contrast
                    link.classList.add('dark:bg-gray-800');
                    linkP.classList.add('text-accent'); 
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });

        navLinks.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
});