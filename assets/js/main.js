// Minimal script for Md. Ershad Alam's portfolio

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  initMarketStatus();
  initMobileMenu();
  initContactForm();
});

// Indian Stock Market (NSE/BSE) Live Indicator
function initMarketStatus() {
  const dot = document.getElementById('market-dot');
  const label = document.getElementById('market-label');
  if (!dot || !label) return;

  function checkMarket() {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const ist = new Date(utc + (3600000 * 5.5)); // IST = UTC + 5:30

    const day = ist.getDay(); // 0: Sun, 6: Sat
    const mins = ist.getHours() * 60 + ist.getMinutes();

    const isWeekday = day >= 1 && day <= 5;
    const isOpen = isWeekday && (mins >= 555 && mins <= 930); // 9:15 AM to 3:30 PM IST

    if (isOpen) {
      dot.className = 'w-2 h-2 rounded-full bg-emerald-400 pulse-dot';
      label.innerText = 'Markets Live (NSE/BSE)';
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-slate-500';
      label.innerText = 'Markets Closed';
    }
  }

  checkMarket();
  setInterval(checkMarket, 60000);
}

// Mobile navigation toggle
function initMobileMenu() {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-nav');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

// Simple contact form submit
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (toast) {
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 4000);
    }
    form.reset();
  });
}
