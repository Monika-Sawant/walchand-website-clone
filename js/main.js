// IRONCLAD INITIALIZATION - Executing immediately as script is at the end of index.html
(function () {
  // Prevent double initialization
  if (window.WCE_INITIALIZED) return;
  window.WCE_INITIALIZED = true;

  // Global Assignment for Bundled Scoping Excellence (Using var for redeclaration safety)
  if (typeof translations !== 'undefined') window.translations = translations;
  if (typeof navigateTo !== 'undefined') window.navigateTo = navigateTo;

  // Reliable Loading Screen Removal
  var clearLoading = function() {
    var loader = document.getElementById('loading-screen');
    if (loader && (loader.classList.contains('active') || loader.style.display !== 'none')) {
      loader.classList.remove('active');
      loader.style.display = 'none'; // Forced removal
    }
  };

  // Immediate fade-out call
  setTimeout(clearLoading, 300);

  // Attach navigation events (Event Delegation)
  document.body.addEventListener('click', function(e) {
    var navItem = e.target.closest('.nav-item, .brand-section, .nav-item-link');
    if (navItem) {
      if (navItem.classList.contains('active')) return;
      var path = navItem.getAttribute('data-path') || '/';
      if (window.navigateTo) window.navigateTo(path);
      closeSidebar();
    }
  });

  // --- UI CONTROLS ---

  // Sidebar Logic
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebar-overlay');

  function openSidebar() {
    if (sidebar && overlay) {
      sidebar.classList.add('open');
      overlay.classList.add('active');
    }
  }

  function closeSidebar() {
    if (sidebar && overlay) {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    }
  }

  var openBtn = document.getElementById('open-sidebar');
  var closeBtn = document.getElementById('close-sidebar');
  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Language Toggle Logic
  var langToggle = document.getElementById('language-toggle');
  
  function updateLanguage(lang) {
    if (typeof translations === 'undefined') return;
    var t = translations[lang];
    if (!t) return;

    // Update all elements with data-path attribute (EXCEPT branding)
    document.querySelectorAll('[data-path]').forEach(function(el) {
       if (el.id === 'nav-brand') return; // Do not wipe out branding info
       var pathStr = el.getAttribute('data-path') || '/';
       var key = pathStr.replace('/', '') || 'home';
       if (t[key]) {
          // If it's a sidebar item, preserve the emoji
          var content = el.innerText || "";
          var emoji = content.split(' ')[0];
          if (emoji && emoji.length <= 2 && isEmoji(emoji)) {
             el.innerText = emoji + ' ' + t[key];
          } else {
             el.innerText = t[key];
          }
       }
    });

    // Update specific UI components
    document.querySelectorAll('.nav-item-link').forEach(function(el) {
       var pathStr = el.getAttribute('data-path') || '/';
       var key = pathStr.replace('/', '');
       if (t[key]) el.innerText = t[key];
    });

    var quickLinksHeader = document.querySelector('footer h4:nth-child(1)');
    if (quickLinksHeader) quickLinksHeader.innerText = t.quick_links;
  }

  function isEmoji(str) {
    return /[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(str) || /\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F]/.test(str);
  }

  if (langToggle) {
    langToggle.addEventListener('change', function(e) {
      var lang = e.target.value;
      localStorage.setItem('selectedLanguage', lang);
      updateLanguage(lang);
      // Refresh current view with new language
      var currentPath = window.location.hash.slice(1) || '/';
      if (window.navigateTo) window.navigateTo(currentPath);
    });
  }

  // Set initial language from storage
  var savedLang = localStorage.getItem('selectedLanguage') || 'en';
  if (langToggle) langToggle.value = savedLang;
  updateLanguage(savedLang);

  // Clock Update for Footer
  function updateClock() {
    var clockEl = document.getElementById('current-time');
    if (clockEl) {
      var now = new Date();
      var options = { weekday: 'long', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true, day: 'numeric', month: 'long', year: 'numeric' };
      clockEl.innerText = now.toLocaleString('en-US', options);
    }
  }
  setInterval(updateClock, 1000);

  // --- MODAL LOGIC (Resilient Attachment) ---
  var modals = {
    search: document.getElementById('modal-search'),
    calendar: document.getElementById('modal-calendar'),
    notifications: document.getElementById('modal-notifications'),
    map: document.getElementById('modal-map')
  };

  var actionButtons = {
    search: document.getElementById('action-search'),
    calendar: document.getElementById('action-calendar'),
    notifications: document.getElementById('action-notifications'),
    map: document.getElementById('action-map')
  };

  function openModal(modalId) {
    if (modals[modalId]) {
      modals[modalId].classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = ''; 
    }
  }

  // Re-attach modal listeners
  Object.entries(actionButtons).forEach(function(entry) {
    var id = entry[0];
    var btn = entry[1];
    if (btn) {
      btn.onclick = function(e) { 
        e.preventDefault();
        e.stopPropagation();
        openModal(id); 
      };
    }
  });

  document.querySelectorAll('.close-modal').forEach(function(btn) {
    btn.onclick = function(e) {
      closeModal(e.target.closest('.wce-modal'));
    };
  });

  window.onclick = function(e) {
    if (e.target.classList.contains('wce-modal')) {
      closeModal(e.target);
    }
  };

  // --- CHATBOT UI ---
  var chatToggle = document.getElementById('chat-toggle');
  var chatWindow = document.getElementById('chat-window');
  if (chatToggle && chatWindow) {
    chatToggle.onclick = function() {
      chatWindow.classList.toggle('open');
    };
  }

  // Initial Route Check (Hash Based)
  var initialHash = window.location.hash.slice(1) || '/';
  if (typeof navigateTo !== 'undefined') {
    navigateTo(initialHash);
  }

})();
