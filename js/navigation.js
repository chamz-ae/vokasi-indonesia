/**
 * VOKASI INDONESIA - NAVIGATION & RESPONSIVE DRAWER CONTROLLER
 */

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Scroll Listener
  const mainNav = document.getElementById('main-navbar');
  if (mainNav) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        mainNav.classList.add('scrolled');
      } else {
        mainNav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // Mobile Drawer Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', closeDrawer);
    }

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) {
        closeDrawer();
      }
    });

    // Close on any internal link click
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Active Link Highlighter based on current path
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link-item');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Check if matching
    const isRoot = (href === 'index.html' || href === './' || href === '/' || href === '../index.html') && 
                   (currentPath.endsWith('/') || currentPath.endsWith('index.html') || currentPath === '');
    const isMatching = currentPath.includes(href.replace('../', '').replace('./', ''));

    if (isRoot || (href.length > 2 && isMatching)) {
      link.classList.add('text-blue-600', 'font-semibold');
      link.classList.remove('text-slate-600');
    }
  });
});
