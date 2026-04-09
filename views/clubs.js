const clubData = [
  { id: "codechef", name: "CodeChef WCE", type: "Technical", icon: "img/clubs/codechef.png", desc: "Building competitive programming culture and hosting contests.", link: "https://codechef-wce-chapter.vercel.app/" },
  { id: "acm", name: "ACM Chapter", type: "Technical", icon: "img/clubs/acm.png", desc: "World's largest computing society, advancing computing as a science and profession.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "wlug", name: "WLUG", type: "Technical", icon: "https://www.wcewlug.org/favicon.ico", desc: "Walchand Linux Users Group - Spreading Open Source culture.", link: "https://www.wcewlug.org/" },
  { id: "acses", name: "ACSES", type: "Technical", icon: "img/clubs/acses.png", desc: "Association of Computer Science & Engineering Students.", link: "https://wceacses.in/" },
  { id: "softa", name: "SOFTA", type: "Technical", icon: "img/clubs/softa.png", desc: "Students' Organization For Technical Activities (IT Dept).", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "mesa", name: "MESA", type: "Technical", icon: "img/clubs/mesa.png", desc: "Mechanical Engineering Students Association.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "eesa", name: "EESA", type: "Technical", icon: "img/clubs/eesa.png", desc: "Electrical Engineering Students Association.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "elesa", name: "ELESA", type: "Technical", icon: "img/clubs/elesa.png", desc: "Electronics Engineering Student Association.", link: "https://www.wceelesa.org.in/" },
  { id: "pace", name: "PACE", type: "Technical", icon: "img/clubs/pace.png", desc: "Professional Association of Civil Engineers.", link: "https://wcepace.org.in/" },
  { id: "tedx", name: "TEDxWCE", type: "Strategy", icon: "img/clubs/tedx.png", desc: "Ideas worth spreading - Bringing global perspectives to Sangli.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" },
  { id: "artcircle", name: "Art Circle", type: "Cultural", icon: "img/clubs/art.png", desc: "The soul of WCE creativity and cultural heritage.", link: "https://www.wceartcircle.in/" },
  { id: "rotaract", name: "Rotaract WCE", type: "Social", icon: "img/clubs/rotaract.png", desc: "Dedicated to social service, leadership, and outreach.", link: "https://www.rotaractwce.org/" },
  { id: "nss", name: "NSS WCE", type: "Social", icon: "img/clubs/nss.png", desc: "National Service Scheme - Not Me, But You.", link: "https://walchandsangli.ac.in/campus-life/student-clubs/" }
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
          <div style="height: 100px; margin-bottom: 1.5rem; display:flex; align-items:center; justify-content:center;">
             <img src="${c.icon}" style="max-height:100%; max-width:180px; object-fit:contain;" onerror="this.src='https://via.placeholder.com/150?text=${c.name.split(' ')[0]}'">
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
