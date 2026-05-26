// Smooth scrolling para todos os links de âncora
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

// Efeito de scroll no header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(30, 60, 114, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Animação de entrada dos cards de serviço
function animateCards() {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Formulário de contato
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Coleta dos dados
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    
    // Mensagem de sucesso
    const successMsg = `
        ✅ Obrigado, ${name}!
        
        Recebemos sua solicitação para: ${service}
        Entraremos em contato pelo WhatsApp: ${phone}
        
        📅 Aguardamos você na Click Estética Automotiva!
    `;
    
    // Simula envio (você pode integrar com API aqui)
    alert(successMsg);
    
    // Limpa o formulário
    this.reset();
    
    // Revalida campos obrigatórios
    this.querySelectorAll('[required]').forEach(input => {
        input.setCustomValidity('');
    });
});

// Interação com campos do formulário
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Revelação de elementos ao scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.service-card, .price-table, .contact-info, .contact-form');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            el.classList.add('animate');
        }
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    animateCards();
    revealOnScroll();
});

// Listeners para scroll
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('resize', animateCards);

// Navegação ativa
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});