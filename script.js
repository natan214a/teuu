// Efeitos interativos para deixar o site mais dinâmico
document.addEventListener('DOMContentLoaded', function() {
    
    // Animação de digitação no título hero
    function typeWriterEffect() {
        const h1 = document.querySelector('.hero h1');
        if (!h1) return;
        
        const text = h1.innerText;
        h1.innerText = '';
        let i = 0;
        
        function type() {
            if (i < text.length) {
                h1.innerText += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        type();
    }

    // Contador animado para as estatísticas dos criadores
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;
        
        counters.forEach(counter => {
            const target = +counter.innerText.replace('K', '') * 1000;
            const count = +counter.innerText;
            let start = 0;
            
            // Se for número com K, animar de forma diferente
            if (counter.innerText.includes('K')) {
                const updateCount = () => {
                    const increment = target / speed;
                    if (start < target) {
                        start += increment;
                        counter.innerText = Math.round(start/1000) + 'K';
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target/1000 + 'K';
                    }
                };
                updateCount();
            } else {
                // Números normais
                const updateCount = () => {
                    const increment = target / speed;
                    if (start < target) {
                        start += increment;
                        counter.innerText = Math.round(start);
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            }
        });
    }

    // Observador de interseção para animar elementos quando aparecem na tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                
                // Se for card de criador, animar contadores
                if (entry.target.classList.contains('creator-card')) {
                    setTimeout(animateCounters, 500);
                }
            }
        });
    }, {
        threshold: 0.1
    });

    // Observar todos os cards de features e criadores
    document.querySelectorAll('.feature-card, .creator-card, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });

    // Classe show para animação
    const style = document.createElement('style');
    style.textContent = `
        .show {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Efeito parallax no hero
    function parallaxEffect() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.backgroundPosition = `center ${rate}px`;
        });
    }

    // Tooltips para os ícones de features
    function initTooltips() {
        const features = document.querySelectorAll('.feature-icon');
        features.forEach(feature => {
            feature.addEventListener('mouseenter', (e) => {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = e.target.parentElement.querySelector('h3').textContent;
                tooltip.style.position = 'absolute';
                tooltip.style.background = 'var(--gradient)';
                tooltip.style.color = 'white';
                tooltip.style.padding = '8px 15px';
                tooltip.style.borderRadius = '5px';
                tooltip.style.fontSize = '14px';
                tooltip.style.zIndex = '1000';
                tooltip.style.top = '-40px';
                tooltip.style.left = '50%';
                tooltip.style.transform = 'translateX(-50%)';
                
                e.target.appendChild(tooltip);
                
                setTimeout(() => {
                    if (tooltip.parentElement) {
                        tooltip.parentElement.removeChild(tooltip);
                    }
                }, 2000);
            });
        });
    }

    // Inicializar tudo
    typeWriterEffect();
    parallaxEffect();
    initTooltips();
    
    // Adicionar classe loaded ao body para transições suaves
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Smooth scroll para links âncora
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