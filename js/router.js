// App routing and loading
import HomeView from './views/home.js';
import AlumniView from './views/alumni.js';
import ClubsView from './views/clubs.js';
import CodersView from './views/coders.js';
import LostFoundView from './views/lostfound.js';
import HistoryView from './views/history.js';
import AcademicsView from './views/academics.js';
import AdmissionsView from './views/admissions.js';
import OfficialsView from './views/officials.js';
import SportsView from './views/sports.js';
import CareersView from './views/careers.js';

import AdministrationView from './views/administration.js';
import CampusView from './views/campus.js';

// Map paths to functions that return HTML strings
const routes = {
  '/': HomeView,
  '/alumni': AlumniView,
  '/clubs': ClubsView,
  '/coders': CodersView,
  '/lostfound': LostFoundView,
  '/history': HistoryView,
  '/academics': AcademicsView,
  '/admissions': AdmissionsView,
  '/officials': OfficialsView,
  '/sports': SportsView,
  '/careers': CareersView,
  '/administration': AdministrationView,
  '/campus': CampusView,
};

// Simple Fallback View
const NotFoundView = () => `
  <div class="container section-py text-center">
    <h2>Page in Development</h2>
    <p class="mb-4">This section is currently being constructed with the best UI possible.</p>
    <button class="btn-primary" onclick="window.history.pushState({}, '', '/'); window.dispatchEvent(new Event('popstate'));">Go Home</button>
  </div>
`;

export async function navigateTo(path) {
  const root = document.getElementById('app-root');
  const loading = document.getElementById('loading-screen');

  // Show loading screen
  loading.classList.add('active');

  // Update browser history
  window.history.pushState({}, path, window.location.origin + path);

  // Minimal delay for smooth view swap
  await new Promise(resolve => setTimeout(resolve, 150));

  // Change view
  const lang = localStorage.getItem('selectedLanguage') || 'en';
  const View = routes[path] || NotFoundView;
  root.innerHTML = View(lang);

  // Update Sidebar active state
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.remove('active');
    if (el.dataset.path === path) el.classList.add('active');
  });

  // Execute any scripts specific to the view
  if (View.init) {
    View.init();
  }

  // Scroll to top
  window.scrollTo(0, 0);

  // Hide loading screen
  loading.classList.remove('active');
}
