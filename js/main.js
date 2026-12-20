document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            event.preventDefault();
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = targetSection.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    const statNumbers = document.querySelectorAll('.stat-number');

    const animateNumbers = (element) => {
        const target = parseInt(element.getAttribute('data-target') || '0', 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateNumber = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = target;
            }
        };

        updateNumber();
    };

    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers(entry.target);
                numberObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(number => {
        numberObserver.observe(number);
    });

    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const mailMenuToggle = document.querySelector('.mail-menu-toggle');
    const mailServiceMenu = document.querySelector('.mail-service-menu');
    const copyButtons = document.querySelectorAll('.contact-copy-btn');
    const mailLinks = document.querySelectorAll('.contact-mail-link');

    const setMailMenu = (isOpen) => {
        if (!mailMenuToggle || !mailServiceMenu) return;

        mailMenuToggle.setAttribute('aria-expanded', String(isOpen));
        mailServiceMenu.setAttribute('aria-hidden', String(!isOpen));
        mailServiceMenu.classList.toggle('active', isOpen);
    };

    const showContactFeedback = (element, message) => {
        const feedback = element.closest('.contact-card')?.querySelector('.copy-feedback');
        if (!feedback) return;

        feedback.textContent = message;
        window.setTimeout(() => {
            feedback.textContent = '';
        }, 2200);
    };

    const copyText = async (value) => {
        try {
            await navigator.clipboard.writeText(value);
        } catch (error) {
            const textarea = document.createElement('textarea');
            textarea.value = value;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
        }
    };

    mailMenuToggle?.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = mailMenuToggle.getAttribute('aria-expanded') === 'true';
        setMailMenu(!isOpen);
    });

    document.addEventListener('click', (event) => {
        if (!mailServiceMenu?.classList.contains('active')) return;
        if (mailServiceMenu.contains(event.target) || mailMenuToggle?.contains(event.target)) return;

        setMailMenu(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMailMenu(false);
        }
    });

    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const value = button.getAttribute('data-copy') || '';
            await copyText(value);
            showContactFeedback(button, '이메일이 복사되었습니다.');
            setMailMenu(false);
        });
    });

    mailLinks.forEach(link => {
        link.addEventListener('click', () => {
            const value = link.getAttribute('data-copy') || '';
            copyText(value);
            showContactFeedback(link, '이메일을 복사한 뒤 메일 서비스를 열었습니다.');
            setMailMenu(false);
        });
    });

    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    });

    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && heroTitle.getAttribute('data-typing')) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;

        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        typeWriter();
    }

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');

        if (hero && scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });
});


// Local files cannot send the web origin required by YouTube embeds.
if (location.protocol === 'http:' || location.protocol === 'https:') {
    document.querySelectorAll('template[data-youtube-player]').forEach(template => {
        template.replaceWith(template.content.cloneNode(true));
    });
}
