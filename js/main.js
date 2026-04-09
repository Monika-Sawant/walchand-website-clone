import { navigateTo } from './router.js';
import translations from './translations.js';

document.addEventListener('DOMContentLoaded', () => {

  // Quick initial fade-out
  setTimeout(() => {
    document.getElementById('loading-screen').classList.remove('active');
  }, 200);

  // Router override for back/forward browser buttons
  window.addEventListener('popstate', () => {
    navigateTo(window.location.pathname);
  });

  // Attach navigation events (Event Delegation)
  document.body.addEventListener('click', (e) => {
    const navItem = e.target.closest('.nav-item, .brand-section, .nav-item-link');
    if (navItem) {
      if (navItem.classList.contains('active')) return;
      const path = navItem.getAttribute('data-path') || '/';
      navigateTo(path);
      closeSidebar();
    }
  });

  // --- UI CONTROLS ---

  // Sidebar Logic
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
  }

  document.getElementById('open-sidebar').addEventListener('click', openSidebar);
  document.getElementById('close-sidebar').addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Language Toggle Logic
  const langToggle = document.getElementById('language-toggle');
  
  function updateLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-path]').forEach(el => {
       const path = el.getAttribute('data-path').replace('/', '') || 'home';
       if (t[path]) {
          // If it's a sidebar item, preserve the emoji
          const emoji = el.innerText.split(' ')[0];
          if (emoji.length <= 2 && isEmoji(emoji)) {
             el.innerText = `${emoji} ${t[path]}`;
          } else {
             el.innerText = t[path];
          }
       }
    });

    // Update specific UI components
    document.querySelectorAll('.nav-item-link').forEach(el => {
       const path = el.getAttribute('data-path').replace('/', '');
       if (t[path]) el.innerText = t[path];
    });

    document.querySelector('footer h4:nth-child(1)').innerText = t.quick_links;
    // ... more specific updates can be added here
  }

  function isEmoji(str) {
    return /[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(str) || /\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F]/.test(str);
  }

  langToggle.addEventListener('change', (e) => {
    const lang = e.target.value;
    localStorage.setItem('selectedLanguage', lang);
    updateLanguage(lang);
    // Refresh current view with new language
    navigateTo(window.location.pathname);
  });

  // Set initial language from storage
  const savedLang = localStorage.getItem('selectedLanguage') || 'en';
  langToggle.value = savedLang;
  updateLanguage(savedLang);

  // Clock Update for Footer
  function updateClock() {
    const clockEl = document.getElementById('current-time');
    if (clockEl) {
      const now = new Date();
      const options = { weekday: 'long', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true, day: 'numeric', month: 'long', year: 'numeric' };
      clockEl.innerText = now.toLocaleString('en-US', options);
    }
  }
  setInterval(updateClock, 1000);

  // Search Mock
  document.querySelector('.fa-magnifying-glass').addEventListener('click', () => {
     const query = prompt("Search WCE Portal:");
     if(query) alert("Searching for: " + query + " across WCE database...");
  });

  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');

  chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
  });

  // Initial Route Check
  const initialPath = window.location.pathname === '/' || window.location.pathname === '/index.html' ? '/' : window.location.pathname;
  if (initialPath !== '/') {
    navigateTo(initialPath);
  } else {
    navigateTo('/');
  }

});
