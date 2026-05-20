// Inicialização de Ícones Lucide
lucide.createIcons();

// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    mobileMenuBtn.setAttribute('aria-expanded', menuOpen);
});

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        menuOpen = false;
        mobileMenu.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
});

// ===== Smooth Scroll Customizado com Easing (Efeito Barra Lateral/Mouse) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const targetPosition = target.offsetTop - 80; // Desconto da altura da Navbar
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000; // Duração da transição
            let start = null;

            const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const progress = Math.min(timeElapsed / duration, 1);
                
                const run = startPosition + distance * easeOutCubic(progress);
                
                window.scrollTo(0, run);

                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                } else {
                    window.history.pushState(null, '', targetId);
                }
            }
            requestAnimationFrame(animation);
        }
    });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        navbar.classList.add('shadow-md');
        navbar.classList.remove('shadow-sm');
            } else {
        navbar.classList.remove('shadow-md');
        navbar.classList.add('shadow-sm');
    }
});

// ===== Back to Top Button Visibility =====
const backToTopBtn = document.getElementById('backToTopBtn');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 600) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// ===== Voltar ao Topo com o Mesmo Easing Suave (Efeito Seta) =====
backToTopBtn.addEventListener('click', () => {
    const startPosition = window.pageYOffset;
    const targetPosition = 0;
    const distance = targetPosition - startPosition;
    const duration = 1000;
    let start = null;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        
        const run = startPosition + distance * easeOutCubic(progress);
        
        window.scrollTo(0, run);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        } else {
            if (window.location.hash) {
                window.history.pushState(null, '', window.location.pathname);
            }
        }
    }
    requestAnimationFrame(animation);
});

// ===== FAQ Accordion Otimizado =====
document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const content = item.querySelector('.faq-content');
        const icon = btn.querySelector('.faq-icon');
        const isOpen = content.classList.contains('open');

        document.querySelectorAll('.faq-content').forEach(c => c.classList.remove('open'));
        document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotated'));
        document.querySelectorAll('.faq-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));

        if (!isOpen) {
            content.classList.add('open');
            icon.classList.add('rotated');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
});

// ===== Counter Animation =====
function animateCounters() {
    document.querySelectorAll('.counter-number').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * eased);
            
            counter.textContent = current.toLocaleString('pt-BR');
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        requestAnimationFrame(updateCounter);
    });
}

// ===== Intersection Observer for Fade-In and Counters =====
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.querySelector('.counter-number')) {
                animateCounters();
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

const trustSection = document.querySelector('.counter-number')?.closest('section');
if (trustSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    counterObserver.observe(trustSection);
}

// ===== Lógica do Carrossel Hero Dinâmico =====
const carouselWrapper = document.getElementById('heroCarouselWrapper');
const prevBtn = document.getElementById('prevHeroBtn');
const nextBtn = document.getElementById('nextHeroBtn');
const dots = document.querySelectorAll('.hero-dot');
const slides = carouselWrapper ? carouselWrapper.children : [];

if (carouselWrapper && slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let carouselInterval;

    function updateCarousel(index) {
        // Trata os limites dos índices (loop infinito)
        if (index >= totalSlides) currentSlide = 0;
        else if (index < 0) currentSlide = totalSlides - 1;
        else currentSlide = index;

        // Move o wrapper lateralmente com base no slide ativo
        carouselWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Atualiza o estado visual das bolinhas (dots)
        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.remove('bg-white/50');
                dot.classList.add('bg-white', 'w-6'); // Bolinha ativa fica esticada/destacada
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.classList.remove('bg-white', 'w-6');
                dot.classList.add('bg-white/50');
                dot.removeAttribute('aria-current');
            }
        });
    }

    // Função para avançar automaticamente
    function startAutoSlide() {
        carouselInterval = setInterval(() => {
            updateCarousel(currentSlide + 1);
        }, 5000); // 5000ms = 5 segundos por imagem
    }

    function resetAutoSlide() {
        clearInterval(carouselInterval);
        startAutoSlide();
    }

    // Ouvintes de evento para os botões direcionais
    nextBtn.addEventListener('click', () => {
        updateCarousel(currentSlide + 1);
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        updateCarousel(currentSlide - 1);
        resetAutoSlide();
    });

    // Ouvintes de evento para as bolinhas (dots)
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateCarousel(index);
            resetAutoSlide();
        });
    });

    // Pausa o carrossel se o usuário passar o mouse por cima (melhora a experiência)
    carouselWrapper.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    carouselWrapper.addEventListener('mouseleave', startAutoSlide);

    // Inicializa o estado visual das bolinhas e ativa o slider automático
    updateCarousel(0);
    startAutoSlide();
}
// ===== JavaScript para Redimensionamento Inteligente (Ajuste por Contenção) =====
window.addEventListener('DOMContentLoaded', () => {
    const carouselImages = document.querySelectorAll('#heroCarouselWrapper img');
    
    carouselImages.forEach(img => {
        // Remove classes automáticas do Tailwind que possam conflitar
        img.classList.remove('object-cover');
        
        // Aplica estilização inline via JS para garantir prioridade máxima
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'contain'; // Encolhe a foto inteira para caber na caixa
        img.style.maxHeight = '100%';
        img.style.maxWidth = '100%';
        
        // Opcional: define um fundo escuro idêntico ao tema do site 
        // para preencher possíveis espaços vazios nas laterais da foto
        if (img.parentElement) {
            img.parentElement.style.backgroundColor = '#0f0f23'; 
            img.parentElement.style.display = 'flex';
            img.parentElement.style.justifyContent = 'center';
            img.parentElement.style.alignItems = 'center';
        }
    });
});