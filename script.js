
  const WHATSAPP_NUMBER = "95756 30515";

  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const burger = document.getElementById('burger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    iconMenu.style.display = isOpen ? 'none' : 'block';
    iconClose.style.display = isOpen ? 'block' : 'none';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    iconMenu.style.display = 'block';
    iconClose.style.display = 'none';
  }));

  // Beat strip generator (signature element)
  function buildBeatStrip(el, color) {
    for (let i = 0; i < 24; i++) {
      const bar = document.createElement('span');
      bar.className = 'beat-bar';
      bar.style.background = color;
      bar.style.animationDelay = `${(i % 8) * 0.09}s`;
      el.appendChild(bar);
    }
  }
  buildBeatStrip(document.getElementById('beat-dark'), 'var(--marigold)');
  buildBeatStrip(document.getElementById('beat-light'), 'var(--maroon)');

  // WhatsApp link builder
  function waLink(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }
  const genericText = "Namaste! I'd like to know more about your wedding entry services.";
  ['wa-nav-btn', 'wa-nav-btn-mobile', 'wa-footer-btn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waLink(genericText);
  });
  
    // Booking form -> WhatsApp
  const bookBtn = document.getElementById('wa-book-btn');
  bookBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value || '—';
    const phone = document.getElementById('phone').value || '—';
    const date = document.getElementById('date').value || '—';
    
    const text = `Namaste! I'd like to book a Decoration Entry .\nName: ${name}\nPhone: ${phone}\n On date: ${date}\n Thanks`;
    bookBtn.href = waLink(text);
  });
