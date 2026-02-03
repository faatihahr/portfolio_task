// Data Heroes Marvel
const heroData = {
    'Catching the Cake': {
        description: 'A fun and interactive birthday game built with Next.js and Phaser! Help the cute cat character catch birthday cakes while avoiding dangerous bombs. ',
        tech: ['Next.js', 'Phaser', 'JavaScript', 'HTML5 Canvas'],
    },
    'Restyled': {
        description: 'ReStyled is an innovative AI-powered fashion application that revolutionizes your wardrobe experience. We combine computer vision, machine learning, and intelligent algorithms to help you digitize your wardrobe, get smart outfit suggestions, track your wear history, and promote sustainable fashion choices.\n Say goodbye to outfit dilemmas and hello to endless styling possibilities tailored to your taste, occasion, and lifestyle.',
        tech: ['Next.js', 'React Hooks', 'TypeScript', 'Tailwind CSS' , 'PostgreSQL'],
    },
    'Circle': {
        description: 'Circle is a modern online community platform designed to bring people together through meaningful connections and shared interests. Built with a focus on user experience and scalability, Circle provides a seamless space for communities to thrive.',
        tech: ['React', 'Node.js', 'Express', 'Socket.io', 'PostgreSQL'],
    }
};

document.addEventListener('DOMContentLoaded', function() {
    const heroModal = document.getElementById('heroModal');
    
    if (heroModal) {
        heroModal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            const heroName = button.getAttribute('data-hero');
            const heroInfo = heroData[heroName];
            
            if (heroInfo) {
                const modalLabel = document.getElementById('heroModalLabel');
                const heroDetails = document.getElementById('heroDetails');
                
                modalLabel.textContent = heroName;
                
                let techHtml = heroInfo.tech
                    .map(power => `<span class="badge bg-danger me-2 mb-2">${power}</span>`)
                    .join('');
                
                heroDetails.innerHTML = `
                    <h6 class="mb-3">${heroInfo.description}</h6>
                    <div class="mt-3">
                        <strong>Teknologi:</strong><br>
                        ${techHtml}
                    </div>
                `;
            }
        });
    }
    
    // Smooth scroll 
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // scroll animation untuk cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe hero cards
    document.querySelectorAll('.hero-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Observe about section
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        aboutSection.style.opacity = '0';
        aboutSection.style.transform = 'translateY(20px)';
        aboutSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(aboutSection);
    }

    // Typewriter effect 
    const typewriterEl = document.getElementById('typewriter');
    const phrases = ['IT & Robotics Teacher', 'Project-based Learning', 'Coding, Apps & Games'];
    if (typewriterEl) {
        let twIndex = 0;
        let twPos = 0;
        let deleting = false;

        function typeTick() {
            const current = phrases[twIndex];
            if (!deleting) {
                twPos++;
                typewriterEl.textContent = current.slice(0, twPos);
                if (twPos >= current.length) {
                    deleting = true;
                    setTimeout(typeTick, 1000);
                    return;
                }
            } else {
                twPos--;
                typewriterEl.textContent = current.slice(0, twPos);
                if (twPos <= 0) {
                    deleting = false;
                    twIndex = (twIndex + 1) % phrases.length;
                }
            }
            setTimeout(typeTick, deleting ? 40 : 80);
        }

        typeTick();
    }

    // 3D avatar hover effect
    const avatar = document.querySelector('.hero-avatar');
    if (avatar) {
        let isHovering = false;

        avatar.addEventListener('mouseenter', () => {
            isHovering = true;
        });

        avatar.addEventListener('mouseleave', () => {
            isHovering = false;
            avatar.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isHovering) return;

            const rect = avatar.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const mouseX = e.clientX;
            const mouseY = e.clientY;

            const distX = (mouseX - centerX) / rect.width;
            const distY = (mouseY - centerY) / rect.height;

            const rotateY = distX * 25;
            const rotateX = -distY * 25;

            avatar.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
    }
});
