const HomeView = (lang = 'en') => {
  const t = translations[lang] || translations.en;
  
  return `
  <!-- PAGE 1: Cinematic Hero Section -->
  <section id="hero-page" style="position:relative; height:calc(100vh - 80px); display:flex; align-items:center; justify-content:center; overflow:hidden; background: #000;">
    <video autoplay muted loop playsinline style="position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; opacity:0.6; filter: brightness(0.5) contrast(1.1);">
        <source src="https://walchandsangli.ac.in/wp-content/uploads/2024/02/Campus-Video.mp4" type="video/mp4">
    </video>
    <div class="container" style="position:relative; z-index:2; text-align:center; color:white;">
       <div class="fade-in">
          <div style="display:inline-block; padding:8px 18px; background:rgba(252,185,0,0.25); border:1px solid var(--secondary); color:var(--secondary); font-weight:800; border-radius:30px; font-size:0.9rem; margin-bottom:1.5rem; letter-spacing:2px; text-transform:uppercase; backdrop-filter:blur(5px);">
             Autonomous Legacy Since 1947
          </div>
          <h1 style="font-size: 5rem; font-weight:900; line-height:0.95; margin-bottom:1.5rem; text-shadow:0 15px 40px rgba(0,0,0,0.5); letter-spacing:-3px;">
            ${t.hero_title}
          </h1>
          <p style="font-size: 1.5rem; max-width:800px; margin:0 auto 2.5rem auto; font-weight:400; opacity:0.9; line-height:1.6;">
            ${t.hero_subtitle}
          </p>
          <div style="display:flex; gap:1.5rem; justify-content:center; flex-wrap:wrap;">
            <button class="btn-primary" style="padding:1.2rem 3rem; font-size:1.2rem; border-radius:40px; background:var(--secondary); color:var(--primary); font-weight:900; box-shadow:0 15px 35px rgba(252,185,0,0.3);" onclick="document.querySelector('.nav-item[data-path=\\'/admissions\\']').click()">Admissions 2026</button>
            <button class="btn-secondary" style="padding:1.2rem 3rem; font-size:1.2rem; border-radius:40px; background:rgba(255,255,255,0.1); border:2px solid #fff; color:#fff; font-weight:bold; backdrop-filter:blur(10px);" onclick="window.scrollTo({top: window.innerHeight, behavior: 'smooth'})">Understand Our Edge &darr;</button>
          </div>
       </div>
    </div>
    <div style="position:absolute; bottom:30px; left:50%; transform:translateX(-50%); color:white; font-size:2rem; animation: float 2s infinite;">
       <i class="fa-solid fa-chevron-down"></i>
    </div>
  </section>

  <!-- PAGE 2: The WCE Edge (Split Layout: Highlights & Updates) -->
  <section id="edge-page" style="background:#fff; padding:6rem 0; border-top:1px solid #eee;">
    <div class="container">
       <div class="grid-2" style="gap:5rem; align-items:start;">
          
          <!-- Left Component: Highlight Points for Students -->
          <div class="fade-in">
             <h2 style="font-size:3rem; color:var(--primary); margin-bottom:2.5rem; font-weight:800; line-height:1.1;">Why Students <br><span style="color:var(--secondary);">Choose WCE?</span></h2>
             
             <div style="display:flex; flex-direction:column; gap:2.5rem;">
                <div style="display:flex; gap:20px; align-items:start;">
                   <div style="background:var(--bg-light); color:var(--primary); width:60px; height:60px; border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.5rem; flex-shrink:0;">
                      <i class="fa-solid fa-trophy"></i>
                   </div>
                   <div>
                      <h4 style="font-size:1.3rem; color:var(--primary); margin-bottom:5px;">${t.placement_rate} Success</h4>
                      <p style="color:var(--text-muted); line-height:1.6;">Unmatched placement records with 95%+ core branches placement and ${t.highest_pkg} highest package.</p>
                   </div>
                </div>

                <div style="display:flex; gap:20px; align-items:start;">
                   <div style="background:var(--bg-light); color:var(--secondary); width:60px; height:60px; border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.5rem; flex-shrink:0;">
                      <i class="fa-solid fa-flask-vial"></i>
                   </div>
                   <div>
                      <h4 style="font-size:1.3rem; color:var(--primary); margin-bottom:5px;">NABL Accredited Research</h4>
                      <p style="color:var(--text-muted); line-height:1.6;">Only regional institute with multiple NABL accredited structural and material testing labs.</p>
                   </div>
                </div>

                <div style="display:flex; gap:20px; align-items:start;">
                   <div style="background:var(--bg-light); color:var(--accent); width:60px; height:60px; border-radius:15px; display:flex; align-items:center; justify-content:center; font-size:1.5rem; flex-shrink:0;">
                      <i class="fa-solid fa-graduation-cap"></i>
                   </div>
                   <div>
                      <h4 style="font-size:1.3rem; color:var(--primary); margin-bottom:5px;">Complete Autonomy</h4>
                      <p style="color:var(--text-muted); line-height:1.6;">Academic freedom to design industry-relevant curricula with credits for internships and projects.</p>
                   </div>
                </div>
             </div>

             <div class="glass-effect" style="margin-top:4rem; padding:2rem; border-radius:20px; border-left:5px solid var(--secondary);">
                <i class="fa-solid fa-quote-left" style="font-size:2rem; color:rgba(0,0,0,0.1); display:block; margin-bottom:10px;"></i>
                <p style="font-style:italic; font-size:1.1rem; color:var(--text-dark);">"WCE is not just an institute; it is a 100-acre legacy where heritage meets futuristic innovation."</p>
                <div style="margin-top:10px; font-weight:bold; color:var(--primary);">— Dr. Surendra Singh Rathod, Director</div>
             </div>
          </div>

          <!-- Right Component: Current Updates & News -->
          <div class="fade-in" style="animation-delay:0.3s; background:var(--bg-light); border-radius:30px; padding:3rem; border:1px solid #eee;">
             <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2rem;">
                <h3 style="font-size:1.8rem; color:var(--primary); margin:0;">Current Updates</h3>
                <span style="background:var(--primary); color:white; padding:5px 12px; border-radius:10px; font-size:0.75rem; font-weight:bold; text-transform:uppercase;">Live Feed</span>
             </div>

             <div id="updates-feed" style="display:flex; flex-direction:column; gap:1.5rem; max-height:600px; overflow-y:auto; padding-right:10px;">
                <!-- Update 1 -->
                <div class="hover-lift" style="background:white; padding:1.5rem; border-radius:18px; box-shadow:0 10px 20px rgba(0,0,0,0.03); border:1px solid #eee;">
                   <small style="color:var(--secondary); font-weight:800; text-transform:uppercase; letter-spacing:1px;">Campus News • Apr 09, 2026</small>
                   <h5 style="font-size:1.1rem; margin:10px 0; color:var(--primary);">Academic Year 2026-27 Admission portal is now open for UG applicants.</h5>
                   <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">Candidates can apply via the portal using MHT-CET scores.</p>
                </div>
                <!-- Update 2 -->
                <div class="hover-lift" style="background:white; padding:1.5rem; border-radius:18px; box-shadow:0 10px 20px rgba(0,0,0,0.03); border:1px solid #eee;">
                   <small style="color:var(--primary); font-weight:800; text-transform:uppercase; letter-spacing:1px;">Placements • Apr 07, 2026</small>
                   <h5 style="font-size:1.1rem; margin:10px 0; color:var(--primary);">Recruitment Drive: Google, Amazon, and NVIDIA to visit campus next week.</h5>
                   <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">Mandatory training session for final year students on Apr 12.</p>
                </div>
                <!-- Update 3 -->
                <div class="hover-lift" style="background:white; padding:1.5rem; border-radius:18px; box-shadow:0 10px 20px rgba(0,0,0,0.03); border:1px solid #eee;">
                   <small style="color:var(--accent); font-weight:800; text-transform:uppercase; letter-spacing:1px;">Events • Apr 05, 2026</small>
                   <h5 style="font-size:1.1rem; margin:10px 0; color:var(--primary);">Annual Tech-Fiesta 2026: Registration begins for national level hackathon.</h5>
                   <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">Prizes worth ₹5 Lakhs to be won across 10 categories.</p>
                </div>
                <!-- Update 4 -->
                <div class="hover-lift" style="background:white; padding:1.5rem; border-radius:18px; box-shadow:0 10px 20px rgba(0,0,0,0.03); border:1px solid #eee;">
                   <small style="color:var(--secondary); font-weight:800; text-transform:uppercase; letter-spacing:1px;">Infrastructure • Apr 02, 2026</small>
                   <h5 style="font-size:1.1rem; margin:10px 0; color:var(--primary);">Waitlist for Hostels released. Please check the notice board for details.</h5>
                   <p style="font-size:0.9rem; color:var(--text-muted); margin:0;">Fee payment deadline for confirmed seats is Apr 15.</p>
                </div>
             </div>
             
             <button class="btn-primary" style="width:100%; margin-top:2rem; padding:1rem; border-radius:15px; background:var(--primary); color:#white; font-weight:bold;">View All Announcements &rarr;</button>
          </div>

       </div>
    </div>
  </section>

  <!-- RECRUITER SECTION: Fix Visibility & Professional Layout -->
  <section style="background: white; border-top: 1px solid #eee; padding: 4rem 0;">
    <div class="container text-center mb-4">
      <h3 style="color:var(--primary); font-size:1.5rem; font-weight:800; margin-bottom:1rem;">Top Global Recruiters</h3>
      <p style="color:var(--text-muted);">Trusted by 500+ global brands for excellence in engineering talent.</p>
    </div>
    <div class="logos-slider" style="background: white; overflow:hidden; position:relative;">
      <div class="logos-track" style="display: flex; gap:80px; align-items:center; animation: slideLogos 40s linear infinite;">
        <!-- SVGs/High-res Logos -->
        ${['google','amazon','microsoft','nvidia','apple','goldmansachs','hsbc','ibm','meta','seagate','deloitte','accenture','tata','infosys','salesforce','bosch','siemens','cadence','pubmatic','snowflake'].map(brand => `
          <div style="flex-shrink:0;">
             <img src="https://cdn.simpleicons.org/${brand}/${brand === 'google' ? '4285F4' : (brand === 'amazon' ? 'FF9900' : '0A0B5B')}" alt="${brand}" style="height:45px; width:auto; filter: grayscale(0.2) opacity(0.85); transition: 0.3s; cursor: pointer; display:block;" onerror="this.src='https://placehold.co/120x45/0a0b5b/ffffff?text=${brand.toUpperCase()}'" onmouseover="this.style.filter='grayscale(0) opacity(1)'" onmouseout="this.style.filter='grayscale(0.2) opacity(0.85)'">
          </div>
        `).join('')}
        <!-- Duplicate for loop -->
        ${['google','amazon','microsoft','nvidia','apple','goldmansachs','hsbc','ibm','meta','seagate','deloitte','accenture','tata','infosys','salesforce','bosch','siemens','cadence','pubmatic','snowflake'].map(brand => `
          <div style="flex-shrink:0;">
             <img src="https://cdn.simpleicons.org/${brand}/0A0B5B" alt="${brand}" style="height:45px; width:auto; filter: grayscale(0.2) opacity(0.85);" onerror="this.src='https://placehold.co/120x45/0a0b5b/ffffff?text=${brand.toUpperCase()}'">
          </div>
        `).join('')}
      </div>
    </div>
  </section>
  `;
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
