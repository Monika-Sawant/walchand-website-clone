const clubData = [
  { id: "codechef", name: "CodeChef WCE", type: "Technical", icon: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Codechef_logo.svg/1200px-Codechef_logo.svg.png", desc: "Building competitive programming culture.", link: "https://codechef-wce-chapter.vercel.app/" },
  { id: "wlug", name: "WLUG", type: "Technical", icon: "https://www.wcewlug.org/favicon.ico", desc: "Walchand Linux Users Group - Spreading Open Source.", link: "https://www.wcewlug.org/" },
  { id: "acses", name: "ACSES", type: "Technical", icon: "https://wceacses.in/favicon.ico", desc: "Association of Computer Science & Engg Students.", link: "https://wceacses.in/" },
  { id: "softa", name: "SOFTA", type: "Technical", icon: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=100", desc: "Students' Organization For Technical Activities.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "mesa", name: "MESA", type: "Technical", icon: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=100", desc: "Mechanical Engineering Students Association.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "eesa", name: "EESA", type: "Technical", icon: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=100", desc: "Electrical Engineering Students Association.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "elesa", name: "ELESA", type: "Technical", icon: "https://www.wceelesa.org.in/favicon.ico", desc: "Electronics Engineering Student Association.", link: "https://www.wceelesa.org.in/" },
  { id: "pace", name: "PACE", type: "Technical", icon: "https://wcepace.org.in/static/media/Logo_pace.e3e236353d25b15ce808.png", desc: "Professional Association of Civil Engineers.", link: "https://wcepace.org.in/" },
  { id: "artcircle", name: "Art Circle", type: "Cultural", icon: "https://www.wceartcircle.in/static/media/ac_logo.6e300185e4ea759fa308.png", desc: "The soul of WCE creativity and cultural heritage.", link: "https://www.wceartcircle.in/" },
  { id: "rotaract", name: "Rotaract WCE", type: "Social", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Rotaract_logo.svg/1200px-Rotaract_logo.svg.png", desc: "Dedicated to social service and outreach.", link: "https://www.rotaractwce.org/" },
  { id: "nss", name: "NSS WCE", type: "Social", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Logo_of_the_National_Service_Scheme.svg/1200px-Logo_of_the_National_Service_Scheme.svg.png", desc: "National Service Scheme - Not Me, But You.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" }
];

const ClubsView = () => `
  <div class="container section-py">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Club Culture @ WCE</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto; line-height: 1.8;">
        Our clubs are the heartbeat of the campus. Click on any club to visit their official website!
        <br><br>
        <span style="display:inline-block; background:rgba(252, 185, 0, 0.2); padding: 0.5rem 1rem; border-radius:8px; border-left: 4px solid var(--secondary); color: var(--primary); font-weight:600;">
          Highlight: WCE boasts the strongest Senior-Junior bonding, creating a collaborative environment.
        </span>
      </p>
    </div>

    <!-- Filter Buttons -->
    <div class="fade-in" style="display:flex; justify-content:center; gap:1rem; margin-bottom:3rem; flex-wrap:wrap;">
      <button class="club-filter active" data-filter="All" style="padding: 0.5rem 1.5rem; border-radius:20px; border:none; background:var(--primary); color:white; font-weight:bold; cursor:pointer; transition:all 0.3s;">All Groups</button>
      <button class="club-filter" data-filter="Technical" style="padding: 0.5rem 1.5rem; border-radius:20px; border:2px solid var(--primary); background:transparent; color:var(--primary); font-weight:bold; cursor:pointer; transition:all 0.3s;">Technical</button>
      <button class="club-filter" data-filter="Cultural" style="padding: 0.5rem 1.5rem; border-radius:20px; border:2px solid var(--primary); background:transparent; color:var(--primary); font-weight:bold; cursor:pointer; transition:all 0.3s;">Cultural</button>
      <button class="club-filter" data-filter="Strategy" style="padding: 0.5rem 1.5rem; border-radius:20px; border:2px solid var(--primary); background:transparent; color:var(--primary); font-weight:bold; cursor:pointer; transition:all 0.3s;">Social & Strategy</button>
    </div>

    <!-- Clubs Grid -->
    <div id="clubs-grid" class="grid-3 fade-in" style="animation-delay: 0.2s;">
      ${clubData.map(c => `
        <a href="${c.link}" target="_blank" class="club-card hover-lift" data-type="${c.type}" style="text-decoration:none; display:flex; flex-direction:column; align-items:center; background: white; border-radius: 16px; padding: 2.5rem 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align:center; cursor:pointer; position:relative; overflow:hidden; border-top: 4px solid var(--primary);">
          <div style="height: 80px; margin-bottom: 1.5rem; display:flex; align-items:center; justify-content:center;">
             <img src="${c.icon}" style="max-height:100%; max-width:150px; object-fit:contain;" onerror="this.outerHTML='<div style=\\'font-size:3rem;\\'>✨</div>'">
          </div>
          <h3 style="margin-bottom: 0.5rem; color:var(--primary); font-size:1.3rem;">${c.name}</h3>
          <span style="display:inline-block; font-size:0.8rem; background:var(--bg-light); color:var(--text-muted); padding:4px 12px; border-radius:20px; margin-bottom:1rem; font-weight:bold;">${c.type}</span>
          <p style="color:var(--text-muted); font-size: 0.95rem; flex:1;">${c.desc}</p>
          <div style="margin-top:1.5rem; color:var(--secondary); font-weight:bold; font-size:0.9rem; text-transform:uppercase;">Visit Website &rarr;</div>
        </a>
      `).join('')}
    </div>

  </div>
`;

ClubsView.init = () => {
  // Filters
  const filters = document.querySelectorAll('.club-filter');
  const cards = document.querySelectorAll('.club-card');

  filters.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filters.forEach(f => {
        f.classList.remove('active');
        f.style.background = 'transparent';
        f.style.color = 'var(--primary)';
        f.style.border = '2px solid var(--primary)';
      });

      const target = e.target;
      target.classList.add('active');
      target.style.background = 'var(--primary)';
      target.style.color = 'white';
      target.style.border = 'none';

      const type = target.getAttribute('data-filter');

      cards.forEach(card => {
        if (type === 'All' || card.getAttribute('data-type').includes(type) || (type === "Strategy" && card.getAttribute('data-type') === "Social")) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
};

export default ClubsView;
