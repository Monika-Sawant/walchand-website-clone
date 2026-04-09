const HomeView = (lang = 'en') => {
  const t = translations[lang] || translations.en;
  
  return `
  <!-- SECTION 1: Original Data-Dense Hero (Restored) -->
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

  <!-- SECTION 2: Original Sliding Logos (Restored) -->
  <div class="logos-slider" style="background: white; border-bottom: 1px solid #eee; padding: 3rem 0; overflow:hidden;">
    <div class="container text-center mb-3">
      <h3 style="color:var(--text-muted); font-size: 1rem; text-transform: uppercase; letter-spacing:2px; margin-bottom:1rem;">Top 30+ Global Recruiters Network</h3>
    </div>
    <div class="logos-track fade-in" style="width: max-content; animation: slideLogos 40s linear infinite; display:flex; gap:80px; align-items:center;">
      <!-- Original Set -->
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" alt="TCS" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" alt="Infosys" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Larsen_%26_Toubro_logo.svg" alt="L&T" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Morgan_Stanley_Logo_1.svg" alt="Morgan Stanley" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg" alt="NVIDIA" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg" alt="Siemens" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" alt="Cisco" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" alt="Accenture" style="height:30px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" style="height:45px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Wipro_Primary_Logo_Color_RGB.svg" alt="Wipro" style="height:40px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/14/Cognizant_logo_2022.svg" alt="Cognizant" style="height:30px;">
      
      <!-- Duplicate Set -->
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" alt="TCS" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" alt="Infosys" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Larsen_%26_Toubro_logo.svg" alt="L&T" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/Morgan_Stanley_Logo_1.svg" alt="Morgan Stanley" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg" alt="NVIDIA" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Siemens-logo.svg" alt="Siemens" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" alt="Cisco" style="height:35px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg" alt="Accenture" style="height:30px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" style="height:45px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Wipro_Primary_Logo_Color_RGB.svg" alt="Wipro" style="height:40px;">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/14/Cognizant_logo_2022.svg" alt="Cognizant" style="height:30px;">
    </div>
  </div>

  <!-- SECTION 3: The WCE Edge (Split Layout: Highlights & Updates) -->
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
             </div>
             
             <button class="btn-primary" style="width:100%; margin-top:2rem; padding:1rem; border-radius:15px; background:var(--primary); color:white; font-weight:bold;">View All Announcements &rarr;</button>
          </div>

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
