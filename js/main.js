import { navigateTo } from './router.js';

document.addEventListener('DOMContentLoaded', () => {

  // Initial load transition override
  setTimeout(() => {
    document.getElementById('loading-screen').classList.remove('active');
  }, 1000);

  // Router override for back/forward browser buttons
  window.addEventListener('popstate', () => {
    navigateTo(window.location.pathname);
  });

  // Attach navigation events to sidebar items and logo
  document.querySelectorAll('.nav-item, .brand-section').forEach(el => {
    el.addEventListener('click', (e) => {
      // Don't trigger if it's already active to save loading time
      if (el.classList.contains('active')) return;

      const path = el.getAttribute('data-path') || '/';
      navigateTo(path);

      // Close sidebar if on mobile or after click
      closeSidebar();
    });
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


  // Chatbot Logic
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const closeChat = document.getElementById('close-chat');
  const chatSendBtn = document.getElementById('chat-send');
  const chatInput = document.getElementById('chat-input-msg');
  const chatMessages = document.getElementById('chat-messages');

  function addMessage(msg, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerText = msg;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
  });

  closeChat.addEventListener('click', () => {
    chatWindow.classList.remove('open');
  });

  const responses = [
    "Walchand College of Engineering provides a 95% placement rate!",
    "You can find the lost and found section in the sidebar menu.",
    "Our campus features a beautiful Ganpati mandir and an IT Hut.",
    "Are you looking for admissions? Visit the online services tab."
  ];

  function handleSend() {
    const val = chatInput.value.trim();
    if (val) {
      addMessage(val, 'user');
      chatInput.value = '';

      // Simulate bot typing
      setTimeout(() => {
        const randomReply = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomReply, 'bot');
      }, 600);
    }
  }

  chatSendBtn.addEventListener('click', handleSend);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // Initial Route Check
  const initialPath = window.location.pathname === '/' || window.location.pathname === '/index.html' ? '/' : window.location.pathname;
  if (initialPath !== '/') {
    navigateTo(initialPath);
  } else {
    navigateTo('/');
  }

});
