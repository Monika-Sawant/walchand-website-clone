import translations from '../js/translations.js';

const HomeView = (lang = 'en') => {
  const t = translations[lang] || translations.en;
  
  return `
  <!-- Tight, Data-Dense Hero Section -->
  <div style="background: linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding: 4rem 0; border-bottom: 1px solid var(--border-muted);">
    <div class="container grid-2" style="align-items:center; gap: 3rem;">
       
       <div class="fade-in">
         <div style="display:inline-block; padding: 5px 12px; background: rgba(2, 3, 129, 0.1); color: var(--primary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
           A Legacy Since 1947
         </div>
         <h1 style="font-size: 3.5rem; font-weight:800; color:var(--primary); line-height:1.1; margin-bottom: 1.5rem;">
           ${t.hero_title}
         </h1>
         <p style="font-size: 1.2rem; color: var(--text-muted); margin-bottom: 2rem;">
           ${t.hero_subtitle}
         </p>
         <div style="display:flex; gap: 1rem; flex-wrap:wrap;">
           <button class="btn-primary hover-lift" style="font-size:1.1rem; padding: 1rem 2rem; border-radius:30px;" onclick="document.querySelector('.nav-item[data-path=\\'/admissions\\']').click()">${t.predict_btn}</button>
           <button class="btn-secondary hover-lift" style="font-size:1.1rem; padding: 1rem 2rem; border-radius:30px; border:2px solid var(--primary); color:var(--primary); background:transparent;" onclick="document.querySelector('.nav-item[data-path=\\'/careers\\']').click()">${t.placements_btn}</button>
         </div>
       </div>

       <!-- Immediate Value Matrix -->
       <div class="fade-in" style="animation-delay:0.3s;">
          <div style="background:white; border-radius:20px; padding:2rem; box-shadow:0 20px 40px rgba(0,0,0,0.08); border:1px solid rgba(0,0,0,0.05); position:relative;">
             <div style="position:absolute; top:-15px; right:-15px; background:var(--secondary); width:60px; height:60px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:2rem; font-weight:bold; box-shadow:0 5px 15px rgba(252, 185, 0, 0.4);">
                A+
             </div>
             <h3 style="color:var(--text-dark); margin-bottom:1.5rem; font-size:1.5rem; border-bottom:2px solid var(--bg-light); padding-bottom:10px;">${t.highlights_title}</h3>
             <div class="grid-2" style="gap:1.5rem;">
                <div>
                   <div style="font-size:2.5rem; font-weight:800; color:var(--primary); line-height:1;"><span class="stat-counter" data-count-target="95">0</span><span style="font-size:1.5rem;">%</span></div>
                   <div style="color:var(--text-muted); font-size:0.9rem; font-weight:600;">${t.placement_rate}</div>
                </div>
                <div>
                   <div style="font-size:2.5rem; font-weight:800; color:var(--primary); line-height:1;"><span class="stat-counter" data-count-target="52">0</span><span style="font-size:1.5rem;">LPA</span></div>
                   <div style="color:var(--text-muted); font-size:0.9rem; font-weight:600;">${t.highest_pkg}</div>
                </div>
                <div>
                   <div style="font-size:2.5rem; font-weight:800; color:var(--primary); line-height:1;"><span class="stat-counter" data-count-target="12.5">0</span><span style="font-size:1.5rem;">LPA</span></div>
                   <div style="color:var(--text-muted); font-size:0.9rem; font-weight:600;">${t.avg_pkg}</div>
                </div>
                <div>
                   <div style="font-size:2.5rem; font-weight:800; color:var(--primary); line-height:1;"><span class="stat-counter" data-count-target="50">0</span><span style="font-size:1.5rem;">+</span></div>
                   <div style="color:var(--text-muted); font-size:0.9rem; font-weight:600;">${t.active_mous}</div>
                </div>
             </div>
          </div>
       </div>

    </div>
  </div>

  <!-- Giant Sliding Logos FIXED -->
  <div class="logos-slider" style="background: white; border-bottom: 1px solid #eee; padding: 3rem 0; overflow:hidden;">
    <div class="container text-center mb-3">
      <h3 style="color:var(--text-muted); font-size: 1rem; text-transform: uppercase; letter-spacing:2px; margin-bottom:1rem;">Top 30+ Global Recruiters Network</h3>
    </div>
    <div class="logos-track fade-in" style="width: max-content; animation: slideLogos 40s linear infinite;">
      <!-- Original Set -->
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" alt="TCS">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" alt="Infosys">
      <img src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Larsen_%26_Toubro_logo.svg" alt="L&T" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Morgan_Stanley_Logo_1.svg" alt="Morgan Stanley">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg" alt="NVIDIA">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg" alt="Siemens">
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" alt="Cisco">
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" alt="Accenture" style="height:30px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" style="height:45px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Wipro_Primary_Logo_Color_RGB.svg" alt="Wipro" style="height:40px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/14/Cognizant_logo_2022.svg" alt="Cognizant" style="height:30px;">
      
      <!-- Duplicate Set -->
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" alt="TCS">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" alt="Infosys">
      <img src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Larsen_%26_Toubro_logo.svg" alt="L&T" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Morgan_Stanley_Logo_1.svg" alt="Morgan Stanley">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg" alt="NVIDIA">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg" alt="Siemens">
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" alt="Cisco">
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" alt="Accenture" style="height:30px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" style="height:45px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Wipro_Primary_Logo_Color_RGB.svg" alt="Wipro" style="height:40px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/14/Cognizant_logo_2022.svg" alt="Cognizant" style="height:30px;">
    </div>
  </div>

  <!-- Improved Academics & Departments Section (Requested) -->
  <div style="background: white; padding: 6rem 0; position:relative; overflow:hidden;">
    <div class="container">
      <div class="text-center mb-5">
        <h2 style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;">Center of Academic Excellence</h2>
        <p style="color:var(--text-muted); font-size:1.1rem; max-width:700px; margin:0 auto;">8 Core Departments, 3 Futuristic Branches, and a Legacy of NABL Accredited Research.</p>
      </div>
      
      <div class="grid-4" style="gap:20px;">
        <div class="glass-effect hover-lift" style="padding:2rem; border-radius:20px; text-align:center; border-bottom:4px solid var(--primary);">
            <i class="fa-solid fa-building-columns" style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;"></i>
            <h3 style="font-size:1.2rem; margin-bottom:0.5rem;">Core Engg.</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">Civil, Mech, Electrical - The pillars of WCE since 1947.</p>
        </div>
        <div class="glass-effect hover-lift" style="padding:2rem; border-radius:20px; text-align:center; border-bottom:4px solid var(--secondary);">
            <i class="fa-solid fa-microchip" style="font-size:2.5rem; color:var(--secondary); margin-bottom:1rem;"></i>
            <h3 style="font-size:1.2rem; margin-bottom:0.5rem;">Circuit Tech</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">CSE, IT, Electronics - Leading the digital revolution.</p>
        </div>
        <div class="glass-effect hover-lift" style="padding:2rem; border-radius:20px; text-align:center; border-bottom:4px solid var(--accent);">
            <i class="fa-solid fa-brain" style="font-size:2.5rem; color:var(--accent); margin-bottom:1rem;"></i>
            <h3 style="font-size:1.2rem; margin-bottom:0.5rem;">AI & Robotics</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">Next-gen branches focusing on Automation and Intelligence.</p>
        </div>
        <div class="glass-effect hover-lift" style="padding:2rem; border-radius:20px; text-align:center; border-bottom:4px solid var(--primary-light);">
            <i class="fa-solid fa-atom" style="font-size:2.5rem; color:var(--primary-light); margin-bottom:1rem;"></i>
            <h3 style="font-size:1.2rem; margin-bottom:0.5rem;">Research Hub</h3>
            <p style="font-size:0.85rem; color:var(--text-muted);">Multidisciplinary CIRCLE & Applied Mechanics centers.</p>
        </div>
      </div>
      
      <div class="text-center mt-5">
         <button class="btn-primary" onclick="document.querySelector('.nav-item[data-path=\\'/academics\\']').click()">Explore All Departments &rarr;</button>
      </div>
    </div>
  </div>`;
};

HomeView.init = () => {
    // 1. Stats Counter Animation
    const stats = document.querySelectorAll('.stat-counter');
    const speed = 200;

    stats.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-count-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });

    // 2. Announcement Board Auto Scroll
    const announcementBoard = document.querySelector('.fade-in[style*="overflow-y:auto"]');
    if (announcementBoard) {
        setInterval(() => {
            const first = announcementBoard.firstElementChild;
            if (first) {
                announcementBoard.appendChild(first);
            }
        }, 4000);
    }
};

export default HomeView;
