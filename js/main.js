// Initialize Lucide Icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.querySelector('[data-lucide="menu"]');
  const closeIcon = document.querySelector('[data-lucide="x"]');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      
      if (isOpen) {
        mobileMenu.classList.remove('open');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      } else {
        mobileMenu.classList.add('open');
        menuIcon.style.display = 'none';
        closeIcon.style.display = 'block';
      }
    });
  }

  // --- Active Link Highlighting ---
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const setActive = (link) => {
    // Check if href matches current path (handling root path)
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === './') || (href === 'index.html' && currentPath === '')) {
      link.classList.add('text-gold-400');
      link.classList.remove('text-neutral-400');
      if (link.classList.contains('mobile-nav-link')) {
        link.classList.add('bg-neutral-800');
      }
    }
  };

  navLinks.forEach(setActive);
  mobileNavLinks.forEach(setActive);

  // --- WhatsApp Reservation Logic (Home Page) ---
  const reservationForm = document.getElementById('reservation-form');
  if (reservationForm) {
    const confirmBtn = document.getElementById('confirm-whatsapp');
    
    confirmBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('res-name').value;
      const phone = document.getElementById('res-phone').value;
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').value;
      const guests = document.getElementById('res-guests').value;

      // Basic validation
      if (!name || !phone) {
        alert('Please enter at least your name and phone number.');
        return;
      }

      const message = `Hello, I would like to reserve a table.%0A%0AName: ${name}%0APhone: ${phone}%0ADate: ${date}%0ATime: ${time}%0AGuests: ${guests}`;
      const url = `https://wa.me/211980820825?text=${message}`;
      
      window.open(url, '_blank');
    });
  }
});
