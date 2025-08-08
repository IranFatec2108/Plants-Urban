import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

// --- INICIALIZAÇÃO DO CARROSSEL ---
const swiper = new Swiper('.swiper', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 32,
  grabCursor: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    }
  }
});


// --- LÓGICA PARA ANIMAÇÃO DE SCROLL ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1
});

const elementsToReveal = document.querySelectorAll('.reveal');
elementsToReveal.forEach((el) => observer.observe(el));


// --- LÓGICA DO WHATSAPP ---
const seuNumeroDeWhatsapp = '5515999998888'; // <-- TROQUE PELO SEU NÚMERO

document.body.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  const isWhatsAppLink = link && (link.classList.contains('btn-whatsapp') || (link.href && link.href.includes('wa.me')));

  if (isWhatsAppLink) {
    event.preventDefault();
    
    let mensagemBase = "Olá! Vim pelo site e ";
    let interesse = "gostaria de mais informações.";

    const card = link.closest('.card-planta');
    if (card) {
      const nomePlanta = card.querySelector('h3').textContent.trim();
      interesse = `tenho interesse na planta: *${nomePlanta}*.`;
    } 
    else if (link.dataset.nomePlanta) {
      interesse = link.dataset.nomePlanta;
    }

    const mensagemFinal = encodeURIComponent(mensagemBase + interesse);
    window.open(`https://wa.me/${seuNumeroDeWhatsapp}?text=${mensagemFinal}`, '_blank');
  }
});