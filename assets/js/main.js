/* =========================================================
   CONFIGURAÇÃO: edite aqui o preço e o link de pagamento
   ========================================================= */
const CONFIG = {
  // Link do checkout (Kiwify, Hotmart, Eduzz, Cakto etc.)
  checkoutUrl: 'https://pay.monetizze.com.br/KKF472927',

  precoDe: 'R$ 97,00',        // valor "de" (riscado)
  preco: 'R$ 34,90',          // valor final
};

/* ---------- Aplica a configuração ---------- */
document.querySelectorAll('[data-preco]').forEach(el => (el.textContent = CONFIG.preco));
document.querySelectorAll('[data-preco-de]').forEach(el => (el.textContent = CONFIG.precoDe));
document.querySelectorAll('[data-checkout]').forEach(el => (el.href = CONFIG.checkoutUrl));
document.querySelectorAll('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

/* ---------- Animações contínuas (botão pulsando, "role a página") ----------
   Só ligam na primeira interação (toque, rolagem, clique, tecla, mouse),
   para não atrasar a medição de carregamento do Google (Speed Index). */
['pointerdown', 'touchstart', 'scroll', 'keydown', 'mousemove'].forEach(ev =>
  window.addEventListener(ev, () => document.documentElement.classList.add('anim'), { passive: true, once: true })
);

/* ---------- Animação ao rolar ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

/* ---------- CTA fixo (mobile): aparece sempre que o botão da capa não está na tela,
   e some na oferta. Em celulares pequenos (o botão da capa fica abaixo da dobra)
   a barra já aparece logo ao abrir a página. ---------- */
const sticky = document.querySelector('.sticky-cta');
const hero = document.querySelector('.hero .btn') || document.querySelector('.hero');
const offer = document.querySelector('#oferta');
let pastHero = false;
let atOffer = false;
const updateSticky = () => {
  const show = pastHero && !atOffer;
  sticky.classList.toggle('is-visible', show);
};

if ('IntersectionObserver' in window && sticky) {
  new IntersectionObserver(([e]) => { pastHero = e.intersectionRatio < 1; updateSticky(); }, { threshold: [0, 1] }).observe(hero);
  new IntersectionObserver(([e]) => { atOffer = e.isIntersecting; updateSticky(); }, { threshold: 0.1 }).observe(offer);
}

/* ---------- FAQ: mantém só uma pergunta aberta ---------- */
document.querySelectorAll('.faq details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.faq details').forEach(o => { if (o !== d) o.open = false; });
  });
});
