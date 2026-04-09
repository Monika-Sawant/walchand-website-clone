// --- views/home.js ---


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




// --- views/alumni.js ---
const alumniData = [
  { 
      name: "Leena Nair", batch: "1991", role: "Global CEO - Chanel", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200", 
      desc: "A global business leader, Leena Nair is a distinguished alumnus of Walchand College of Engineering. She is the chief executive officer (CEO) of Chanel. Nair previously was the CHRO of Unilever and member of the Unilever leadership executive. Under her leadership, Unilever was named the number one FMCG graduate employer of choice in 54 countries. She is a globally recognized advocate for human-centered workplaces."
  },
  { 
      name: "Abhijeet Pawar", batch: "1994", role: "MD - Sakal Media Group & APG", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200", 
      desc: "Abhijit Pawar is the Chairman of AP Globale (APG) and Managing Director of Sakal Media Group as well as the Founder and Chairman of Delivering Change Foundation (DCF). He famously launched Agrowon, the first ever daily devoted to Agriculture in 2005 (a massive 16-page tabloid in Marathi)."
  },
  { 
      name: "Suumit Shah", batch: "New Age", role: "Founder & CEO, Dukaan", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200", 
      desc: "Suumit Shah is the founder and CEO of Dukaan, a DIY platform that helps merchants and retailers set up their own e-commerce stores. Launched in June 2020 with Subhash Choudhary (CTO), the platform revolutionized merchant spaces. An engineer turned product designer, he previously led initiatives at McDonald's, Cred, Housing.com, TinyOwl, Risemetric, and Rankz."
  },
  { 
      name: "P. A. Kulkarni", batch: "1958", role: "Former Principal, WCE", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200", 
      desc: "A renowned educator and administrator, P. A. Kulkarni served as the Principal of Walchand College of Engineering. His absolute leadership and vision played a crucial role in shaping the institution’s early growth and infrastructural development."
  },
  { 
      name: "Late Subhash Awale", batch: "1971", role: "First VC of BATU", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200", 
      desc: "A dedicated educationist, Late Subhash Awale made highly significant contributions to the field of education. He founded 3 IITs, played an instrumental role in the formation of AICTE, and was the First Vice Chancellor of BATU."
  },
  { 
      name: "Late Ramkumar Rathi", batch: "1964", role: "Founder - Rathi Behre Builders", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=200", 
      desc: "An infrastructure and real estate titan. A successful entrepreneur and builder, Late Ramkumar Rathi was the founder of Rathi Behre Builders. His contributions to the construction industry and commitment to quality continue to inspire young engineers."
  },
  { 
      name: "Alhad Apte", batch: "1971", role: "Former Chief of NTRO", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200", 
      desc: "A seasoned technocrat, Alhad Apte has made massive contributions to the field of technology and innovation. He served as the Outstanding Scientist BARC, Former Chairman NTRO at BARC, and Advisor to the PM, heavily shaping the country's technology landscape."
  },
  { 
      name: "Sadanand Joshi", batch: "1972", role: "Founder - Joshi Technologies", img: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=200", 
      desc: "A successful entrepreneur and technologist, Sadanand Joshi is a key figure in the global petrochemicals industry. His innovative approach to energy technology and business has inspired countless young entrepreneurs."
  },
  { 
      name: "Pradeep Marathe", batch: "1978", role: "Founder - Cottonking", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200", 
      desc: "A renowned entrepreneur and industry leader, Pradeep Marathe is the man behind the brand Cottonking in Garments. His stellar contributions to the textile industry and commitment to innovation and quality continue to set benchmarks."
  }
];

const notableList = "P. A. Kulkarni (1958), Sudhir Rashingkar (1963), Ramkumar Rathi (1964), Prabha Kulkarni (1967), Avinash Barve (1969), J. L. Deshmukh (1971), Alhad Apte (1971), Bipin Kamolkar (1972), Sadanand Joshi (1972), Ajit Shah (1972), Nachiket Dhavale (1972), Prakash Pokale (1972), Vivek Gupte (1973), Ravindra Deodhar (1974), Vinaya Gore (1974), Deepak Apte (1974), Col Morde (1974), Pradeep Marathe (1978), Deepakbaba Shinde (1979), Hemant Gadgil (1982), Mahadev Jankar (1982), Shrinivas Patil (1983), Shankar Deshpande (1983), Hemant Watve (1984), A. K. Raidurga (1984), Shailesh Phatak (1984), Vinay Kulkarni (1985), Arvind Deshpande (1985), Rajendra Mohite (1985), Vinay Deshpande (1985), Deepak Shikarpur (1985), Riten Choudhari (1986), Prashant Kamat (1987), Prashant Bokare (1987), Sadashiv Salunkhe (1989), Sanjay Karkhanis (1989), Gajanan Khot (1990), Sanjeev Fadnavis (1990), Vikas Bapat (1990), Bhaskar Sawant (1990), Sandeep Bhalerao (1990), Dinesh Jagdale (1991), Leena Nair (1991), Mahesh Jadhav (1991), Vishwas Sapkal (1992), Vidya Kulkarni (1992), Swaraj Kulkarni (1992), Vaibhav Agashe (1994), Abhijeet Pawar (1994), Paresh Bhagwat (1994), Niranjan Vyangankar (1994), Abhimanyu Prabhavalkar (1994), Uday Birajdar (1995), Suhas Khot (1995), Amol Homkar (1999), Subhash Nage (2001), Aparna Jadhav (2001), Prasad Khandekar (2004), Abhaysingh Mohite (2010), Niketan Kadam (2013), Ajinkya Katkar (2014), Swagat Patil (2014) Prathamesh Rajshirke (2017), Navjivanraje Pawar (2018), Subhash Awale, Vijay Bapat, Sushma Kulkarni, Sanjay Karmarkar, H. Y. Kolwale, Vivek Naik, Sanjay Kulkarni, Vinay Kulkarni, Shivaji Upase, Eknath Patil.. & Many More";

const AlumniView = () => `
  <div class="container section-py">
    
    <!-- Top Text Banner -->
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(2, 3, 129, 0.1); color: var(--primary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Our Legacy
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Distinguished Alumni</h2>
      <p style="font-size: 1.15rem; color: var(--text-muted); max-width: 900px; margin: 0 auto; line-height:1.6;">
        Our alumni have received numerous accolades and recognition for their outstanding contributions. We take pride in their achievements.
        These individuals have demonstrated exceptional leadership, innovation, and commitment to excellence, inspiring future generations of engineers and entrepreneurs.
      </p>
    </div>

    <!-- Highlighted Deep Profiles -->
    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:2.5rem; margin-bottom:4rem;">
      ${alumniData.map(alum => `
         <div class="hover-lift" style="display:flex; gap:1.5rem; background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid #eee;">
            <div style="width:100px; height:100px; border-radius:50%; flex-shrink:0; overflow:hidden; border:3px solid var(--secondary); padding:2px;">
               <img src="${alum.img}" loading="lazy" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
            </div>
            <div>
               <h3 style="color:var(--primary); font-size:1.3rem; margin-bottom:0.2rem;">${alum.name} <span style="font-size:0.9rem; color:#aaa; font-weight:normal;">(Batch: ${alum.batch})</span></h3>
               <div style="font-weight:700; color:var(--text-dark); background:var(--bg-light); display:inline-block; padding:3px 8px; border-radius:4px; font-size:0.85rem; margin-bottom:0.8rem;">${alum.role}</div>
               <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.5;">${alum.desc}</p>
            </div>
         </div>
      `).join('')}
    </div>

    <!-- Notable List Output -->
    <div class="fade-in" style="background: linear-gradient(135deg, var(--bg-light) 0%, white 100%); border-radius:16px; padding:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); text-align:center;">
       <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1.5rem;">Notable Alumni Network</h3>
       <p style="color:var(--text-dark); font-size:1.1rem; line-height:1.6; margin-bottom:2rem;">
          These are just a few of our Distinguished alumni, and we have many more promising individuals. Regrettably, we couldn’t mention everyone, but their achievements collectively illuminate the success of our alumni community.
       </p>
       <div style="background:white; padding:2rem; border-radius:12px; border:1px solid #ddd; max-height: 250px; overflow-y:auto; font-size:0.95rem; color:var(--text-muted); line-height:1.8; text-align:justify;">
          ${notableList}
       </div>
    </div>
  </div>
`;

AlumniView.init = () => {};



// --- views/clubs.js ---
const clubData = [
  { id: "codechef", name: "CodeChef WCE Chapter", type: "Technical", icon: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Codechef_logo.svg/1200px-Codechef_logo.svg.png", desc: "Building competitive programming culture.", link: "https://codechef-wce-chapter.vercel.app/" },
  { id: "acm", name: "WCE ACM Student Chapter", type: "Technical", icon: "https://upload.wikimedia.org/wikipedia/commons/1/1d/ACM_logo.svg", desc: "Global association for computing machinery.", link: "https://wce.acm.org/" },
  { id: "wlug", name: "Walchand Linux Users Group", type: "Technical", icon: "https://www.wcewlug.org/favicon.ico", desc: "Spreading the ideology of Open Source.", link: "https://www.wcewlug.org/" },
  { id: "acses", name: "ACSES", type: "Technical", icon: "https://wceacses.in/favicon.ico", desc: "Association of Computer Science & Engg Students.", link: "https://wceacses.in/" },
  { id: "sait", name: "SAIT", type: "Technical", icon: "https://wcesait.in/static/media/logo.f053e144a95a4f66453f.png", desc: "Student Association for Information Technology.", link: "https://wcesait.in/" },
  { id: "elecsa", name: "ELESA", type: "Technical", icon: "https://www.wceelesa.org.in/favicon.ico", desc: "Electronics Engineering Student Association.", link: "https://www.wceelesa.org.in/" },
  { id: "pace", name: "PACE", type: "Technical", icon: "https://wcepace.org.in/static/media/Logo_pace.e3e236353d25b15ce808.png", desc: "Mechanical and Civil engineering association.", link: "https://wcepace.org.in/" },
  { id: "tedx", name: "TEDx WCESangli", type: "Strategy", icon: "https://upload.wikimedia.org/wikipedia/commons/2/29/Ted_x_logo.png", desc: "Independent TED events sharing ideas.", link: "https://www.tedxwcesangli.com/" },
  { id: "artcircle", name: "Art Circle", type: "Cultural", icon: "https://www.wceartcircle.in/static/media/ac_logo.6e300185e4ea759fa308.png", desc: "The soul of WCE creativity.", link: "https://www.wceartcircle.in/" },
  { id: "rotaract", name: "Rotaract Club of WCE", type: "Social", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Rotaract_logo.svg/1200px-Rotaract_logo.svg.png", desc: "Dedicated to social service and outreach.", link: "https://www.rotaractwce.org/" }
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




// --- views/coders.js ---
const CodersView = () => `
  <div class="container section-py">
    
    <div style="background: #0f172a; border-radius: 24px; padding: 4rem; color: white; text-align: center; position: relative; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5);" class="fade-in">
      
      <!-- Cyberpunk Grid Background -->
      <div style="position:absolute; top:0; left:0; width:100%; height:100%; background-image: linear-gradient(rgba(2, 3, 129, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(2, 3, 129, 0.3) 1px, transparent 1px); background-size: 30px 30px; opacity: 0.5; z-index: 1;"></div>
      
      <div style="position:relative; z-index: 2;">
        <h2 style="font-size: 4rem; font-family: 'Courier New', monospace; color: #00ffcc; text-shadow: 0 0 20px rgba(0,255,204,0.5); margin-bottom: 0.5rem; font-weight:800; text-transform:uppercase;">
          WCE Coders Arena
        </h2>
        <p style="font-size: 1.2rem; color: #94a3b8; max-width: 600px; margin: 0 auto 3rem auto;">
          The ultimate leaderboard. Updated after every contest. Exclusively for accounts linked with <span style="color:#fcb900;">@walchandsangli.ac.in</span>
        </p>

        <!-- Platform Toggle -->
        <div style="display:flex; justify-content:center; gap: 1rem; margin-bottom: 3rem;">
          <button class="btn-game active" style="background:#00ffcc; color:#0f172a;">LeetCode</button>
          <button class="btn-game" style="background:transparent; color:#00ffcc; border: 1px solid #00ffcc;">Codeforces</button>
          <button class="btn-game" style="background:transparent; color:#00ffcc; border: 1px solid #00ffcc;">CodeChef</button>
        </div>

        <!-- Leaderboard Table -->
        <div style="background: rgba(255,255,255,0.05); border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 2rem; max-width: 800px; margin: 0 auto;">
          
          <div style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; padding-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); color: #94a3b8; font-family:'Courier New', monospace;">
            <div>RANK</div>
            <div>CODER</div>
            <div style="text-align:right;">RATING / SOLVED</div>
          </div>

          <!-- Ranks -->
          <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1rem;">
            
            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: linear-gradient(90deg, rgba(252,185,0,0.2) 0%, transparent 100%); border-left: 4px solid #fcb900; padding: 1rem; align-items:center; border-radius:4px; transform: scale(1.02); transition: transform 0.2s;">
              <div style="font-size: 1.5rem; font-weight:bold; color: #fcb900;">#1</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:40px; height:40px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=Alex');"></div>
                <div>
                  <div style="font-weight:bold; font-size:1.1rem; color:white;">Rohan_Codes</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">rohan.patil@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#00ffcc; font-family:'Courier New'; text-shadow:0 0 10px rgba(0,255,204,0.5);">🌟 2415</div>
            </div>

            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: rgba(255,255,255,0.02); padding: 1rem; align-items:center; border-radius:4px;">
              <div style="font-size: 1.2rem; font-weight:bold; color: #cbd5e1;">#2</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:35px; height:35px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah');"></div>
                <div>
                  <div style="font-weight:bold; color:white;">Sneha_WCE</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">sneha.j@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#cbd5e1; font-family:'Courier New';">2240</div>
            </div>

            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: rgba(255,255,255,0.02); padding: 1rem; align-items:center; border-radius:4px;">
              <div style="font-size: 1.2rem; font-weight:bold; color: #cd7f32;">#3</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:35px; height:35px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=John');"></div>
                <div>
                  <div style="font-weight:bold; color:white;">Alpha_Coder</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">amit.k@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#cbd5e1; font-family:'Courier New';">2105</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
`;

CodersView.init = () => {
  const btns = document.querySelectorAll('.btn-game');
  btns.forEach(btn => {
    btn.style.padding = '0.5rem 2rem';
    btn.style.borderRadius = '30px';
    btn.style.fontWeight = 'bold';
    btn.style.textTransform = 'uppercase';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all 0.3s';

    btn.addEventListener('click', (e) => {
      btns.forEach(b => {
        b.style.background = 'transparent';
        b.style.color = '#00ffcc';
      });
      e.target.style.background = '#00ffcc';
      e.target.style.color = '#0f172a';
    });
  });
};




// --- views/lostfound.js ---
const LostFoundView = () => `
  <div class="container section-py" style="max-width: 700px; margin: 0 auto;">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Lost & Found</h2>
      <p style="font-size: 1.1rem; color: var(--text-muted);">
        Did you lose something on campus or find an item that belongs to someone else? Report it here.
      </p>
    </div>

    <!-- Toggle Section -->
    <div class="fade-in" style="background: white; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.08); padding: 3rem; animation-delay: 0.2s;">
      
      <!-- Custom Toggle UI -->
      <div style="display:flex; background:var(--bg-light); border-radius:30px; padding: 0.5rem; position:relative; margin-bottom: 3rem;">
        <div id="lf-slider" style="position:absolute; left:0.5rem; top:0.5rem; bottom:0.5rem; width:calc(50% - 0.5rem); background:var(--primary); border-radius:25px; transition:all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index:1;"></div>
        
        <button id="btn-lost" style="flex:1; border:none; background:transparent; padding:0.8rem; font-weight:bold; font-size:1.1rem; color:white; position:relative; z-index:2; cursor:pointer;" class="lf-btn">Lost an Item</button>
        <button id="btn-found" style="flex:1; border:none; background:transparent; padding:0.8rem; font-weight:bold; font-size:1.1rem; color:var(--text-dark); position:relative; z-index:2; cursor:pointer;" class="lf-btn">Found an Item</button>
      </div>

      <form id="lf-form" style="display:flex; flex-direction:column; gap: 1.5rem;">
        
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);" id="lbl-item">What did you <span id="dyn-action">lose</span>?</label>
          <input type="text" placeholder="e.g. Blue Dell Laptop Charger" style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem;">
        </div>

        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);" id="lbl-loc">Where did you <span id="dyn-action-2">lose</span> it?</label>
          <select style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem; background:white;">
            <option>IT Hut</option>
            <option>Tilak Hall</option>
            <option>Central Library</option>
            <option>Cyber Hostel</option>
            <option>Main Canteen</option>
          </select>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);">Additional Description</label>
          <textarea rows="4" placeholder="Any specific marks?" style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem; resize:vertical;"></textarea>
        </div>

        <button type="button" onclick="alert('Submission is being processed over secure connection.');" class="btn-primary" style="font-size:1.1rem; padding: 1rem; margin-top:1rem; border-radius:12px;">Submit Report</button>
      </form>

    </div>

  </div>
`;

LostFoundView.init = () => {
  const btnLost = document.getElementById('btn-lost');
  const btnFound = document.getElementById('btn-found');
  const slider = document.getElementById('lf-slider');
  const dyn1 = document.getElementById('dyn-action');
  const dyn2 = document.getElementById('dyn-action-2');

  btnLost.addEventListener('click', () => {
    slider.style.left = '0.5rem';
    slider.style.background = 'var(--primary)';

    btnLost.style.color = 'white';
    btnFound.style.color = 'var(--text-dark)';

    dyn1.innerText = 'lose';
    dyn2.innerText = 'lose';
  });

  btnFound.addEventListener('click', () => {
    slider.style.left = '50%';
    slider.style.background = 'var(--secondary)';

    btnFound.style.color = 'var(--primary)';
    btnLost.style.color = 'var(--text-dark)';

    dyn1.innerText = 'find';
    dyn2.innerText = 'find';
  });
};




// --- views/history.js ---
const HistoryView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size: 4rem; font-weight: 900; background: linear-gradient(135deg, #0a0b5b, #ffb800); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">The Saga of WCE</h2>
        <p style="font-size: 1.3rem; color: var(--text-muted); max-width: 800px; margin: 1rem auto; line-height:1.7;">
            Since 1947, WCE has been a sanctuary of knowledge, a witness to India's progress, and a cradle for visionary engineers. Step into our timeline of excellence.
        </p>
    </div>

    <div class="timeline-container" style="position:relative; max-width:1000px; margin: 5rem auto; padding: 2rem 0;">
        <!-- Enchanted Timeline Central Line -->
        <div style="position:absolute; top:0; bottom:0; left:50%; width:6px; background:rgba(10, 11, 91, 0.1); border-radius:10px; transform:translateX(-50%); overflow:hidden;">
            <div id="timeline-progress" style="width:100%; height:0%; background:linear-gradient(180deg, var(--primary), var(--secondary)); transition: height 1.5s ease; border-radius:10px;"></div>
        </div>

        <!-- 1947: The Inception -->
        <div class="timeline-item left fade-in hover-lift" style="display:flex; justify-content:flex-start; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--primary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(10, 11, 91, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; right:0; padding:1rem; font-size:3.5rem; color:rgba(10, 11, 91, 0.05); font-weight:900;">1947</div>
                <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1rem;">The Foundation</h3>
                <p style="color:var(--text-muted); line-height:1.7;">In the year of India's independence, "New Engineering College" was born, envisioned by courageous industrialists to fuel the nation's technical appetite.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Main-Building.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:200px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
        </div>

        <!-- 1955: Seth Walchand's Legacy -->
        <div class="timeline-item right fade-in-right hover-lift" style="display:flex; justify-content:flex-end; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--secondary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(255, 184, 0, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; left:0; padding:1rem; font-size:3.5rem; color:rgba(255, 184, 0, 0.05); font-weight:900;">1955</div>
                <h3 style="color:var(--secondary); font-size:1.8rem; margin-bottom:1rem;">Renaming to WCE</h3>
                <p style="color:var(--text-muted); line-height:1.7;">A tribute toSeth Walchand Hirachand, an industrial pioneer. The college was renamed, embracing a legacy of grit and innovation.</p>
                <div style="display:flex; gap:10px; margin-top:1.5rem;">
                    <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Diploma-Wing.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:150px; object-fit:cover; border-radius:12px;">
                </div>
            </div>
        </div>

        <!-- 2007: Autonomy & Beyond -->
        <div class="timeline-item left fade-in hover-lift" style="display:flex; justify-content:flex-start; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--primary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(10, 11, 91, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; right:0; padding:1rem; font-size:3.5rem; color:rgba(10, 11, 91, 0.05); font-weight:900;">2007</div>
                <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1rem;">The Path of Autonomy</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Achieving autonomous status by UGC, granting the freedom to craft a world-class curriculum that adapts to the modern engineering landscape.</p>
            </div>
        </div>

        <!-- 2022: Platinum Jubilee -->
        <div class="timeline-item right fade-in-right hover-lift" style="display:flex; justify-content:flex-end; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--accent); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(0, 184, 148, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; left:0; padding:1rem; font-size:3.5rem; color:rgba(0, 184, 148, 0.05); font-weight:900;">2022</div>
                <h3 style="color:var(--accent); font-size:1.8rem; margin-bottom:1rem;">75 Years of Glory</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Celebrating the Platinum Jubilee, honoring thousands of alumni whose footprints are scattered globally in top technological domains.</p>
            </div>
        </div>
    </div>
  </div>

  <style>
    .history-card { border: 1px solid rgba(0,0,0,0.05); transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
    .history-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(10,11,91,0.1); }
    .fade-in-right { animation: fadeInRight 1s ease both; }
    @keyframes fadeInRight {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
    }
  </style>
`;

HistoryView.init = () => {
    // Scroll handling for timeline progress
    window.addEventListener('scroll', () => {
        const progress = document.getElementById('timeline-progress');
        if (progress) {
            const val = Math.min((window.scrollY / 2000) * 100, 100);
            progress.style.height = val + '%';
        }
    });
};




// --- views/academics.js ---
const academicsData = [
  { id: 'civil', name: 'Civil Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Civil-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-civil-engineering/overview-ce/', desc: 'The bedrock of infrastructure studies since 1947. Specializes in structural, environmental, and geotech excellence.' },
  { id: 'mech', name: 'Mechanical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Mechanical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-mechanical-engineering/', desc: 'Driving innovation in automotive, robotics, and thermal sciences with advanced tool rooms and design labs.' },
  { id: 'elec', name: 'Electrical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electrical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electrical-engineering/', desc: 'Powering the future through core electrical research, smart grids, and renewable energy integration.' },
  { id: 'eln', name: 'Electronics Engineering', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electronics-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electronics-engineering/', desc: 'Pioneering in VLSI, embedded systems, and telecommunications for the digital age.' },
  { id: 'cse', name: 'Computer Science & Engg', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/CSE.jpg', link: 'https://walchandsangli.ac.in/department-of-computer-science-and-engineering/', desc: 'The hub of software innovation, competitive coding, and high-tier placements in global giants.' },
  { id: 'it', name: 'Information Technology', est: 2001, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/IT.jpg', link: 'https://walchandsangli.ac.in/department-of-information-technology/', desc: 'Focusing on cloud computing, cybersecurity, and data science for the evolving software landscape.' },
  { id: 'aiml', name: 'AI & Machine Learning', est: 2021, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/AIML.jpg', link: 'https://walchandsangli.ac.in/department-of-artificial-intelligence/', desc: 'Nurturing future AI architects through deep learning and intelligent systems research.' },
  { id: 'robotics', name: 'Robotics & Automation', est: 2020, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Robotics.jpg', link: 'https://walchandsangli.ac.in/department-of-robotics-and-automation/', desc: 'Bridging the gap between manual and machine through advanced automation protocols.' }
];

const AcademicsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size:3.5rem; font-weight:800; color:var(--primary);">Academic Departments</h2>
        <p style="font-size:1.2rem; color:var(--text-muted); max-width:800px; margin:0 auto;">
            Our academic portfolio spans core, circuit, and futuristic engineering disciplines, each boasting NABL accredited labs and a legacy of research.
        </p>
    </div>

    <div class="grid-3">
        ${academicsData.map(dept => `
            <a href="${dept.link}" target="_blank" class="hover-lift glass-effect" style="display:block; border-radius:25px; overflow:hidden; border:1px solid rgba(0,0,0,0.05); text-decoration:none;">
                <div style="height:220px; overflow:hidden; position:relative;">
                    <img src="${dept.img}?auto=format,compress&w=600&q=70" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400'" style="width:100%; height:100%; object-fit:cover;">
                    <span style="position:absolute; bottom:15px; left:15px; background:var(--secondary); color:var(--primary); padding:5px 15px; border-radius:10px; font-weight:bold; font-size:0.8rem;">Estd: ${dept.est}</span>
                </div>
                <div style="padding:1.5rem;">
                    <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.75rem;">${dept.name}</h3>
                    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">${dept.desc}</p>
                    <div style="margin-top:1rem; color:var(--primary); font-weight:bold; display:flex; align-items:center; gap:8px;">
                        Explore Portal <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            </a>
        `).join('')}
    </div>

    <!-- Programmes & Intake Capacity Table -->
    <div class="fade-in" style="margin-top:6rem;">
        <div class="text-center mb-5">
            <h2 style="font-size:2.5rem; color:var(--primary);">Programmes & Intake Capacity</h2>
            <p style="color:var(--text-muted);">Current capacity for UG and PG programs as per AICTE/DTE norms.</p>
        </div>
        
        <div class="glass-effect" style="border-radius:20px; overflow:hidden; border:1px solid rgba(0,0,0,0.05);">
            <table style="width:100%; border-collapse: collapse; text-align:left;">
                <thead>
                    <tr style="background:var(--primary); color:white;">
                        <th style="padding:1.5rem;">Department / Discipline</th>
                        <th style="padding:1.5rem;">UG (B.Tech)</th>
                        <th style="padding:1.5rem;">PG (M.Tech)</th>
                        <th style="padding:1.5rem;">Diploma</th>
                        <th style="padding:1.5rem;">PhD</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Civil Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">30 (2 Specs)</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Mechanical Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">36 (2 Specs)</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Electrical Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">18</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Electronics Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">18</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Computer Science & Engg</b></td>
                        <td style="padding:1.2rem;">120</td>
                        <td style="padding:1.2rem;">30</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Information Technology</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr>
                        <td style="padding:1.2rem;"><b>Futuristic (AIML/Robotics)</b></td>
                        <td style="padding:1.2rem;">60+</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p style="margin-top:1.5rem; color:var(--text-muted); font-size:0.85rem; text-align:center;">
            * All UG programs are NBA Accredited. M.Tech intake varies by specialization year.
        </p>
    </div>

    <!-- Additional Programs -->
    <div style="margin-top:6rem; border-top:1px solid var(--border-muted); padding-top:4rem;">
        <div class="grid-2" style="align-items:center;">
            <div>
                <h2 style="font-size:2.5rem; color:var(--primary); margin-bottom:1.5rem;">Research & Multidisciplinary</h2>
                <p style="color:var(--text-muted); font-size:1.1rem; line-height:1.8; margin-bottom:2rem;">
                    Beyond standard departments, WCE hosts the <b>CIRCLE</b> initiative for multidisciplinary learning and the <b>Applied Mechanics</b> department for core structural research.
                </p>
                <div style="display:flex; gap:1rem;">
                    <button class="btn-primary hover-lift" onclick="window.open('https://walchandsangli.ac.in/circle/overview-circle/', '_blank')">CIRCLE Overview</button>
                    <button class="btn-secondary hover-lift" onclick="window.open('https://walchandsangli.ac.in/department-of-applied-mechanics/overview-am/', '_blank')">Applied Mechanics</button>
                </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-microscope" style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;"></i>
                    <h4>NABL Labs</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-certificate" style="font-size:2.5rem; color:var(--secondary); margin-bottom:1rem;"></i>
                    <h4>NBA Accredited</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-brain" style="font-size:2.5rem; color:var(--accent); margin-bottom:1rem;"></i>
                    <h4>AICTE IDEA Lab</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-graduation-cap" style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;"></i>
                    <h4>PG & PhD Hub</h4>
                </div>
            </div>
        </div>
    </div>
  </div>
`;

AcademicsView.init = () => {};



// --- views/admissions.js ---
const AdmissionsView = () => `
  <div class="container section-py">
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Admissions & Probability Predictor</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto;">
        Walchand College of Engineering offers diverse programs across multiple levels. Secure your future in one of India's premier autonomous institutions.
      </p>
    </div>

    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:3rem;">
        
        <!-- Left Side: Predictor Engine -->
        <div style="background:white; border-radius:20px; padding:2.5rem; box-shadow:0 15px 40px rgba(0,0,0,0.08); border:1px solid var(--bg-light);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:1.5rem;">
               <div style="background:rgba(2, 3, 129, 0.1); color:var(--primary); width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">🤖</div>
               <h3 style="color:var(--primary); font-size:1.6rem; margin:0;">AI Branch Predictor</h3>
            </div>
            <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom:2rem;">Enter your academic details to calculate the statistical probability of securing specific branches based on previous cutoffs.</p>
            
            <form id="predictor-form" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Admission Level -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Level of Admission <span style="color:red;">*</span></label>
                   <select id="adm-level" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;">
                      <option value="ug_fy">First Year B.Tech</option>
                      <option value="ug_pio">First Year B.Tech (PIO/OCI/FN/NRI)</option>
                      <option value="ug_dsy">Direct Second Year B.Tech</option>
                      <option value="diploma">First / Direct Second Year Diploma</option>
                      <option value="pg_mtech">Post Graduate M.Tech</option>
                      <option value="working_prof">UG/PG for Working Professionals</option>
                      <option value="phd">PhD</option>
                      <option value="cert">Certificate Courses</option>
                   </select>
                </div>

                <!-- Entrance Exam -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Target Examination <span style="color:red;">*</span></label>
                   <select id="adm-exam" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;">
                      <option value="cet">MHT-CET (Maharashtra)</option>
                      <option value="jee">JEE Main (All-India)</option>
                      <option value="gate">GATE</option>
                      <option value="merit">Merit Based / Diploma Marks</option>
                   </select>
                </div>

                <!-- Score -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Predicted or Secured Percentile/Score <span style="color:red;">*</span></label>
                   <input type="number" id="adm-score" placeholder="e.g. 98.7" step="0.01" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;" required>
                </div>

                <button type="submit" class="btn-primary hover-lift" style="width:100%; padding:1rem; font-size:1.1rem; border-radius:8px; margin-top:1rem;">Calculate My Chances &rarr;</button>
            </form>

            <!-- Predictor Output -->
            <div id="predictor-output" style="display:none; margin-top:2rem; padding:1.5rem; background:#f4f7ff; border-radius:8px; border-left:4px solid var(--secondary);">
               <!-- Dynamically injected -->
            </div>
        </div>

        <!-- Right Side: Categorical References -->
        <div style="display:flex; flex-direction:column; gap:2rem;">
            
            <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 4px 15px rgba(0,0,0,0.05); border:1px solid var(--bg-light);">
               <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1rem; border-bottom:2px solid #eee; padding-bottom:10px;">Program Structure</h3>
               <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:0.5rem; color:var(--text-muted);">
                 <li>&bull; <b>First Year B.Tech:</b> 6 Branches, Intake 390+</li>
                 <li>&bull; <b>M.Tech Programs:</b> 10 Specializations</li>
                 <li>&bull; <b>Diploma Programs:</b> Industrial focused</li>
                 <li>&bull; <b>PhD Research Centre:</b> Shivaji University affiliated</li>
               </ul>
            </div>

            <div style="background:linear-gradient(135deg, var(--primary) 0%, rgba(2,3,129,0.8) 100%); color:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.15);">
               <div style="font-size:3rem; margin-bottom:1rem;">📋</div>
               <h3 style="font-size:1.4rem; margin-bottom:1rem; color:var(--secondary);">Institutional Level Notifications</h3>
               <p style="font-size:0.9rem; margin-bottom:1.5rem; opacity:0.9;">Check the latest schedule for Institute Level Spot Rounds, CIWGC allotments, and Hostel fee restructuring directly from the academic board.</p>
               <a href="https://walchandsangli.ac.in/" target="_blank" style="display:inline-block; background:white; color:var(--primary); padding:10px 20px; border-radius:20px; font-weight:bold; text-decoration:none; font-size:0.9rem;" class="hover-lift">View DTE Notices</a>
            </div>

            <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 4px 15px rgba(0,0,0,0.05); border:1px solid var(--bg-light);">
               <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1rem; border-bottom:2px solid #eee; padding-bottom:10px;">Fee Transparency</h3>
               <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1rem;">Fees strictly governed as per Authorities (FRA / State Govt). Complete transparency for Open/Reserved categories.</p>
               <button class="btn-secondary" style="width:100%; border-radius:8px;">View Fee Structure Chart</button>
            </div>

        </div>

    </div>
  </div>
`;

AdmissionsView.init = () => {
    const form = document.getElementById('predictor-form');
    const output = document.getElementById('predictor-output');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const level = document.getElementById('adm-level').value;
            const exam = document.getElementById('adm-exam').value;
            const score = parseFloat(document.getElementById('adm-score').value);

            output.style.display = 'block';

            if(isNaN(score) || score < 0 || score > 100) {
                output.innerHTML = `<p style="color:red; font-weight:bold;">Please enter a valid percentile/score (0-100).</p>`;
                return;
            }

            let resultHtml = `<h4 style="color:var(--primary); margin-bottom:15px; display:flex; align-items:center; gap:8px;">
                                <i class="fa-solid fa-chart-line"></i> Prediction Analysis
                              </h4>`;

            let detail = '';
            let statusBadge = '';
            let recommendations = [];

            // Mock Logic for demonstration
            if(score >= 99.2) {
                statusBadge = '<span style="background:#22c55e; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">CONFIRMED SEAT (99%)</span>';
                detail = 'Excellent! You are in the top tier. Your seat in almost any mainstream department is virtually guaranteed.';
                recommendations = ['Computer Science', 'Information Technology', 'AI & ML'];
            } else if (score >= 98.5) {
                statusBadge = '<span style="background:#84cc16; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">HIGH PROBABILITY</span>';
                detail = 'Very strong score. You have excellent chances for circuital branches and a fair shot at CSE in late rounds.';
                recommendations = ['Information Technology', 'Electronics', 'Electrical'];
            } else if (score >= 96.5) {
                statusBadge = '<span style="background:#eab308; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">MODERATE CHANCE</span>';
                detail = 'Good consistent score. You should keep Mechanical and Civil as primary options for first-round confirmation.';
                recommendations = ['Mechanical', 'Electrical', 'Electronics'];
            } else if (score >= 92.0) {
                statusBadge = '<span style="background:#f97316; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">SPOT ROUND CHANCE</span>';
                detail = 'Decent score. You might secure a seat through Institutional rounds or spot vacancies in core branches.';
                recommendations = ['Civil', 'Mechanical', 'Humanities Apps'];
            } else {
                statusBadge = '<span style="background:#888; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">WAITLISTED</span>';
                detail = 'Score is lower than historic cutoffs for the Open category. Consider looking at reserved quotas or polytechnic options.';
                recommendations = ['Management Quota', 'Other Institutes'];
            }

            resultHtml += `
                <div style="margin-bottom:1rem;">${statusBadge}</div>
                <p style="color:var(--text-dark); font-size:1rem; margin-bottom:1.5rem;">${detail}</p>
                <div style="margin-bottom:1rem; font-weight:bold; font-size:0.9rem;">Recommended Branches:</div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${recommendations.map(r => `<span style="background:#fff; border:1px solid var(--primary); color:var(--primary); padding:4px 12px; border-radius:4px; font-size:0.8rem;">${r}</span>`).join('')}
                </div>
            `;

            // Disclaimer
            resultHtml += `<p style="font-size:0.75rem; color:#888; margin-top:2rem; padding-top:1rem; border-top:1px solid #ddd; line-height:1.4;">
                * This prediction is generated by an unofficial mock algorithm based on historic 2024-2025 CAP round data. Official cutoffs will be released by DTE Maharashtra.
            </p>`;

            output.innerHTML = resultHtml;
            
            // Animation reset
            output.style.animation = 'none';
            output.offsetHeight; /* trigger reflow */
            output.style.animation = 'fadeIn 0.5s ease forwards';
        });
    }
};




// --- views/officials.js ---
const OfficialsView = () => `
  <div class="container section-py">
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(252, 185, 0, 0.2); color: var(--secondary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Institutional Boards
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Administrative Cells & Boards</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto;">
        Walchand College ensures holistic growth through specialized development cells, heavy research funding, and industrial training partnerships.
      </p>
    </div>

    <!-- 1: Career Development Cell -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; margin-bottom:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           💼 Career Development Cell (CDC)
        </h2>
        
        <div class="grid-4" style="gap:1rem;">
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Overview</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Career Counselling</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Placements</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Internship</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Higher Education</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Industry Partnerships</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Trainings</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Entrepreneurship</div>
        </div>
    </div>

    <!-- 2: Innovation & Incubation (IIE) -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; margin-bottom:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted); animation-delay:0.1s;">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           🚀 Innovation, Incubation & Enterprise (IIE)
        </h2>
        <p style="color:var(--text-muted); margin-bottom:2rem; line-height:1.7;">
            The IIE Cell at WCE acts as an umbrella for nurturing entrepreneurship. Through the <b>Walchand Entrepreneurship and Incubation Centre (WEIC)</b>, we provide physical workspace, seed funding advice, and mentorship from a vast alumni network. Our mission is to transform students from job seekers to job creators.
        </p>
        
        <div class="grid-3" style="gap:1rem;">
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>IIE Cell Overview</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>Incubation and WEIC</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>Alumni Engagement</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Distinguished Alumni</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Alumni Meets</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Alumni Network Database</div>
        </div>
    </div>

    <!-- 3: R&D Grid -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted); animation-delay:0.2s;">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           🔬 Research & Development (R&D) Cell
        </h2>
        <p style="color:var(--text-muted); margin-bottom:2rem; line-height:1.7;">
            WCE is a major hub for technical research in Western Maharashtra. The R&D cell facilitates faculty and student publications, manages patents, and secures substantial government grants. With a focus on <b>Industrial Testing and Consultancy</b>, we bridge the gap between theoretical research and industrial utility.
        </p>
        
        <div class="grid-3" style="gap:2rem;">
            
           <!-- Academic Research -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Academic Research</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">IPR Cell</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Institute Research Indicators</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Scientific Indexing Performance</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Industrial Testing & Consultancy</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Faculty & Student Publications</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Patents Database</a></li>
              </ul>
           </div>

           <!-- Projects & Grants -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Projects and Grants</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Sponsored Research</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Government Projects & Grants Received</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">National Air Monitoring Program</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">DST funded Heavy Structures Lab</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Industry Sponsored Projects</a></li>
              </ul>
           </div>

           <!-- Labs & Funding -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Centre of Excellences / Funds</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">NSM Nodal Centre for HPC & AI Setup</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">RGSTC-MSME Internship Prog</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Rubiscape Centre of Excellence</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Dassault Product Innovation Lab</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Siemens Automation & Drives</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Seth Gulabchand Research (SGRF)</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Sakal Research Fund (SRF)</a></li>
              </ul>
           </div>

        </div>
    </div>
  </div>
`;

OfficialsView.init = () => {};




// --- views/sports.js ---
const SportsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size:3.5rem; font-weight:800; color:var(--primary);">Sports & Gymkhana</h2>
        <p style="font-size:1.2rem; color:var(--text-muted); max-width:800px; margin:0 auto;">
            A healthy mind resides in a healthy body. WCE provides state-of-the-art sports facilities and a vibrant gymkhana culture to foster athletic excellence.
        </p>
    </div>

    <!-- Sports Infrastructure Grid -->
    <div class="grid-3 mb-5">
        <div class="hover-lift glass-effect" style="border-radius:25px; overflow:hidden;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Playground-WCE.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:250px; object-fit:cover;">
            <div style="padding:1.5rem;">
                <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.75rem;">Main Playground</h3>
                <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.6;">A massive open ground for Cricket, Football, and Athletics with standard dimensions.</p>
            </div>
        </div>
        <div class="hover-lift glass-effect" style="border-radius:25px; overflow:hidden;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Gymkhana-Building.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:250px; object-fit:cover;">
            <div style="padding:1.5rem;">
                <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.75rem;">Indoor Gymkhana</h3>
                <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.6;">Equipped with Table Tennis, Badminton courts, and modern gym facilities for students.</p>
            </div>
        </div>
        <div class="hover-lift glass-effect" style="border-radius:25px; overflow:hidden;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/BasketBall-Court.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:250px; object-fit:cover;">
            <div style="padding:1.5rem;">
                <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.75rem;">Basketball Court</h3>
                <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.6;">Advanced flood-lit court for evening practices and inter-collegiate tournaments.</p>
            </div>
        </div>
    </div>

    <!-- Official Website Integration Callout -->
    <div style="background:var(--primary); color:white; padding:4rem; border-radius:30px; display:flex; align-items:center; gap:3rem; margin-bottom:5rem;">
        <div style="flex:1;">
            <h2 style="font-size:2.5rem; color:var(--secondary); margin-bottom:1.5rem;">Official Sports Portal</h2>
            <p style="font-size:1.1rem; line-height:1.8; color:rgba(255,255,255,0.8); margin-bottom:2rem;">
                For the latest match schedules, tournament brackets, and achievement galleries, visit the official WCE Sports Activities page.
            </p>
            <div style="display:flex; gap:1rem; flex-wrap:wrap;">
              <a href="https://walchandsangli.ac.in/campus-life/sports-activities/" target="_blank" class="btn-primary" style="background:var(--secondary); color:var(--primary); border:none; padding:12px 24px; border-radius:30px; text-decoration:none; font-weight:bold;">Official Portal</a>
              <a href="https://www.instagram.com/wce.sports.club/" target="_blank" class="btn-secondary" style="border-color:white; color:white; padding:12px 24px; border-radius:30px; text-decoration:none; font-weight:bold;"><i class="fa-brands fa-instagram"></i> Sports Club Insta</a>
            </div>
        </div>
        <div style="flex:1; display:grid; grid-template-columns:1fr 1fr; gap:15px;">
             <div style="background:rgba(255,255,255,0.1); padding:1.5rem; border-radius:15px; text-align:center;">
                <i class="fa-solid fa-trophy" style="font-size:2rem; color:var(--secondary); margin-bottom:0.5rem;"></i>
                <p style="font-weight:bold;">Inter-Collegiate</p>
             </div>
             <div style="background:rgba(255,255,255,0.1); padding:1.5rem; border-radius:15px; text-align:center;">
                <i class="fa-solid fa-medal" style="font-size:2rem; color:var(--secondary); margin-bottom:0.5rem;"></i>
                <p style="font-weight:bold;">Zonal Winner</p>
             </div>
             <div style="background:rgba(255,255,255,0.1); padding:1.5rem; border-radius:15px; text-align:center;">
                <i class="fa-solid fa-running" style="font-size:2rem; color:var(--secondary); margin-bottom:0.5rem;"></i>
                <p style="font-weight:bold;">Athletics</p>
             </div>
             <div style="background:rgba(255,255,255,0.1); padding:1.5rem; border-radius:15px; text-align:center;">
                <i class="fa-solid fa-table-tennis" style="font-size:2rem; color:var(--secondary); margin-bottom:0.5rem;"></i>
                <p style="font-weight:bold;">Indoor Sports</p>
             </div>
        </div>
    </div>

    <!-- Social Activities Expansion (Requested) -->
    <div id="social-activities">
        <h2 style="font-size:2.5rem; color:var(--primary); border-bottom:3px solid var(--secondary); display:inline-block; padding-bottom:0.5rem; margin-bottom:3rem;">Social & Outreach</h2>
        <div class="grid-2">
            <div class="glass-effect" style="padding:2.5rem; border-radius:25px; border-left:10px solid var(--primary);">
                <h3 style="margin-bottom:1rem; color:var(--primary);">NSS (National Service Scheme)</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Our NSS cell actively participates in village adoption programs, blood donation camps, and social awareness drives across the Sangli region.</p>
            </div>
            <div class="glass-effect" style="padding:2.5rem; border-radius:25px; border-left:10px solid var(--accent);">
                <h3 style="margin-bottom:1rem; color:var(--accent);">Walchand Green Campus</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Sustainability initatives including rainwater harvesting, solar integration, and extensive waste management protocols lead by student volunteers.</p>
            </div>
        </div>
    </div>
  </div>
`;

SportsView.init = () => {};



// --- views/careers.js ---
const CareersView = () => `
  <div class="container section-py">
    <!-- Header -->
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(252, 185, 0, 0.2); color: var(--secondary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Career Development Cell
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Placement & Career Overview</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 900px; margin: 0 auto; line-height:1.6;">
        WCE maintains a legacy of near 100% placement trajectories for core branches. Driven by the Career Development Cell (CDC), our students go on to redefine product infrastructure globally.
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid-3 fade-in" style="animation-delay:0.1s; margin-bottom:4rem;">
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">₹1.5 CR</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Highest Package</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Global Tech Tier-1</p>
       </div>
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">12.5 LPA</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Average Package</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Across all IT/Non-IT clusters</p>
       </div>
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">150+</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Global Recruiters</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Visiting campus annually</p>
       </div>
    </div>

    <!-- Chart Visualizations -->
    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:3rem; margin-bottom:4rem;">
        
        <!-- Pie Chart -->
        <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
            <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1.5rem; text-align:center;">Department Wise Placement Offers</h3>
            <div style="position:relative; width:100%; max-width:400px; margin:0 auto;">
                <canvas id="placementPieChart"></canvas>
            </div>
            <p style="text-align:center; color:var(--text-muted); font-size:0.85rem; margin-top:1.5rem;">Note: Excludes students pursuing purely Higher Education & Entrepreneurship.</p>
        </div>

        <!-- Bar Graph -->
        <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
            <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1.5rem; text-align:center;">Average Package Trajectory (LPA)</h3>
            <div style="position:relative; width:100%; height:300px;">
                <canvas id="packageBarChart"></canvas>
            </div>
        </div>

    </div>

    <!-- Bottom CDC Breakdown -->
    <div class="fade-in" style="background:linear-gradient(to right, rgba(2,3,129,0.05), transparent); border-left:4px solid var(--primary); padding:2rem; border-radius:8px;">
       <h3 style="color:var(--primary); margin-bottom:1rem;">The CDC Architecture</h3>
       <p style="color:var(--text-dark); line-height:1.6;">
          Our Career Development Cell operates in multiple phases ensuring every pre-final year student acquires robust industrial training algorithms. The Cell functions distinctly into: <b>Internship Tracking</b> (allowing students 6-Months industrial stints), <b>Higher Education Prep</b> (facilitating GATE/GRE environments), and immense <b>Corporate Trainings</b> focusing on aptitude, coding culture, and deep emotional intelligence algorithms.
       </p>
    </div>

  </div>
`;

CareersView.init = () => {
    // We are sure Chart JS is appended in index.html
    const pieCanvas = document.getElementById('placementPieChart');
    const barCanvas = document.getElementById('packageBarChart');

    if(pieCanvas && window.Chart) {
        new Chart(pieCanvas, {
            type: 'doughnut',
            data: {
                labels: ['CSE', 'IT', 'Electronics', 'Electrical', 'Mechanical', 'Civil'],
                datasets: [{
                    data: [130, 75, 70, 55, 60, 45],
                    backgroundColor: [
                        '#020381',  // Primary Deep Blue
                        '#FCB900',  // Secondary Gold
                        '#2A9D8F',
                        '#E76F51',
                        '#F4A261',
                        '#264653'
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    if(barCanvas && window.Chart) {
        new Chart(barCanvas, {
            type: 'bar',
            data: {
                labels: ['CSE', 'IT', 'Electronics', 'Electrical', 'Mechanical', 'Civil'],
                datasets: [{
                    label: 'Avg Package (LPA)',
                    data: [16.5, 14.2, 10.5, 8.2, 7.5, 6.8],
                    backgroundColor: '#020381',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
};




// --- views/administration.js ---
const AdministrationView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
      <h2 style="font-size: 3.5rem; font-weight: 800; background: linear-gradient(90deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Leadership & Governance</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 1rem auto;">
        Guided by visionary leadership and a legacy of excellence, WCE continues to scale new heights in technical education.
      </p>
    </div>

    <!-- Chairman Section -->
    <div class="glass-effect hover-lift fade-in" style="display:flex; align-items:center; gap:3rem; padding:3rem; border-radius:30px; margin-bottom:4rem; border:1px solid rgba(255,255,255,0.4);">
      <div style="flex:1;">
        <div style="position:relative; display:inline-block;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Ajit-Gulabchand-3.jpg" alt="Shri. Ajit Gulabchand" style="width:300px; height:400px; object-fit:cover; border-radius:20px; box-shadow: 20px 20px 0 var(--secondary);">
            <div style="position:absolute; bottom:-20px; right:-20px; background:var(--primary); color:white; padding:15px 25px; border-radius:15px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.2);">Chairman</div>
        </div>
      </div>
      <div style="flex:2;">
        <h3 style="font-size:2.4rem; color:var(--primary); margin-bottom:0.5rem; font-weight:800;">Shri. Ajit Gulabchand</h3>
        <h4 style="color:var(--text-muted); margin-bottom:1.5rem; font-weight:400; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">Chairman, Administrative Council</h4>
        <p style="color:var(--text-dark); line-height:1.8; font-size:1.05rem; margin-bottom:1.5rem;">
           Shri. Ajit Gulabchand is the visionary Chairman of the Administrative Council of WCE Sangli. As the Chairman and Managing Director of HCC, he has been a pillar of Indian infrastructure development. 
           His leadership has transformed WCE into a center of excellence, fostering innovation and industry-ready talent.
        </p>
        <div style="display:flex; gap:1.5rem;">
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">40+</b><p style="font-size:0.8rem; color:var(--text-muted);">Years Experience</p></div>
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">Global</b><p style="font-size:0.8rem; color:var(--text-muted);">Business Icon</p></div>
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">Visionary</b><p style="font-size:0.8rem; color:var(--text-muted);">Leader</p></div>
        </div>
      </div>
    </div>

    <!-- Director Section -->
    <div class="glass-effect hover-lift fade-in" style="display:flex; align-items:center; gap:3rem; padding:3rem; border-radius:30px; margin-bottom:4rem; border:1px solid rgba(255,255,255,0.4); flex-direction:row-reverse;">
      <div style="flex:1;">
        <div style="position:relative; display:inline-block;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Director-PKB.jpg" alt="Dr. Suresh K. Ukarande" style="width:300px; height:400px; object-fit:cover; border-radius:20px; box-shadow: -20px 20px 0 var(--primary);">
            <div style="position:absolute; bottom:-20px; left:-20px; background:var(--secondary); color:var(--primary); padding:15px 25px; border-radius:15px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.2);">Director</div>
        </div>
      </div>
      <div style="flex:2;">
        <h3 style="font-size:2.4rem; color:var(--primary); margin-bottom:0.5rem; font-weight:800;">Dr. Suresh K. Ukarande</h3>
        <h4 style="color:var(--text-muted); margin-bottom:1.5rem; font-weight:400; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">In-charge Director, WCE Sangli</h4>
        <p style="color:var(--text-dark); line-height:1.8; font-size:1.05rem; margin-bottom:1.5rem;">
           A distinguished academician and administrator, Dr. Ukarande brings decades of expertise in technical education. His focus on research-driven learning and community impact ensures that WCE students are equipped for the challenges of the 21st century.
        </p>
        <blockquote style="font-style:italic; border-left:4px solid var(--secondary); padding-left:1.5rem; color:var(--text-muted); font-size:1.1rem; margin-bottom:1.5rem;">
          "Our mission is to empower youth through high-quality technical education and provide an environment conducive to holistic development."
        </blockquote>
      </div>
    </div>

    <!-- Council Members Grid -->
    <div style="margin-top:5rem;">
       <h2 style="text-align:center; margin-bottom:3rem; font-size:2.5rem;">Administrative Council</h2>
       <div class="grid-3">
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--secondary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Ajit Gulabchand</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Chairman</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--primary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Dr. Suresh K. Ukarande</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Director (In-charge)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--secondary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Chakor L. Gandhi</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (MTE Society)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Justice (Retd.) V.C. Daga</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Walchand Trust)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Rajas R. Dosher</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Walchand Trust)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Dr. H. P. Sudarsanam</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Nominated by Shivaji University)</p>
          </div>
       </div>
    </div>
  </div>
`;

AdministrationView.init = () => {};



// --- views/campus.js ---
const CampusView = () => `
  <div style="position:relative; width:100%; height:60vh; overflow:hidden; display:flex; align-items:center; justify-content:center;">
    <video autoplay muted loop id="bg-video" style="position:absolute; min-width:100%; min-height:100%; z-index:-1; object-fit:cover; filter: brightness(0.6);">
      <source src="videoplayback.mp4" type="video/mp4">
    </video>
    <div class="text-center fade-in" style="z-index:1; color:white;">
      <h1 style="font-size:4.5rem; color:white; font-weight:900; letter-spacing:-2px; text-shadow:0 10px 30px rgba(0,0,0,0.5);">Campus Heritage</h1>
      <p style="font-size:1.5rem; font-weight:300; max-width:700px; margin:0 auto; color:rgba(255,255,255,0.9);">Explore the 100+ acre legacy of Walchand College of Engineering</p>
    </div>
  </div>

  <div class="container section-py">
    <!-- Navigation Tabs -->
    <div style="display:flex; justify-content:center; gap:10px; margin-bottom:4rem; flex-wrap:wrap;">
        <button class="campus-tab active" onclick="showCampusTab('historical')">📜 Historical Places</button>
        <button class="campus-tab" onclick="showCampusTab('academic')">🏛️ Academic Buildings</button>
        <button class="campus-tab" onclick="showCampusTab('infra')">🏗️ Infrastructure</button>
        <button class="campus-tab" onclick="showCampusTab('diploma')">🎓 Diploma Wing</button>
    </div>

    <!-- Historical Places Section -->
    <div id="tab-historical" class="campus-content-section active">
        <h2 style="font-size:2.5rem; margin-bottom:2rem; text-align:center;">Iconic Heritage Sites</h2>
        <div class="grid-3">
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Main-Building.jpg" style="width:100%; height:250px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="margin-bottom:0.5rem;">Main Building (1947)</h3>
                    <p style="font-size:0.9rem; color:var(--text-muted);">The architectural soul of WCE, symbolizing our foundation and academic rigor since independence.</p>
                </div>
            </div>
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Tilak-Hall.jpg" style="width:100%; height:250px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="margin-bottom:0.5rem;">Tilak Hall</h3>
                    <p style="font-size:0.9rem; color:var(--text-muted);">A historic auditorium that has hosted noble thinkers, visionary leaders, and legendary cultural events.</p>
                </div>
            </div>
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/Ganesh-Temple.jpeg" style="width:100%; height:250px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="margin-bottom:0.5rem;">Ganpati Mandir</h3>
                    <p style="font-size:0.9rem; color:var(--text-muted);">A serene landmark within the campus, offering spiritual solace to students and faculty alike.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Academic Buildings -->
    <div id="tab-academic" class="campus-content-section">
        <h2 style="font-size:2.5rem; margin-bottom:2rem; text-align:center;">Centers of Learning</h2>
        <div class="grid-2">
            <div class="hover-lift" style="display:flex; background:white; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Library.jpg" style="width:250px; height:auto; object-fit:cover;">
                <div style="padding:2rem;">
                    <h3 style="color:var(--primary);">Ajit Gulabchand Central Library</h3>
                    <p style="color:var(--text-muted);">One of the largest technical libraries in Asia, housing over 1,00,000+ volumes and digital resources.</p>
                </div>
            </div>
            <div class="hover-lift" style="display:flex; background:white; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/IT-Hut.jpg" style="width:250px; height:auto; object-fit:cover;">
                <div style="padding:2rem;">
                    <h3 style="color:var(--primary);">IT Hut & Computing Centers</h3>
                    <p style="color:var(--text-muted);">Cutting-edge labs equipped with high-speed computing and research facilities for IT excellence.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Infrastructure -->
    <div id="tab-infra" class="campus-content-section">
        <h2 style="font-size:2.5rem; margin-bottom:2rem; text-align:center;">Modern Infrastructure</h2>
        <div class="grid-3">
             <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                <i class="fa-solid fa-wifi" style="font-size:3rem; color:var(--primary); margin-bottom:1rem;"></i>
                <h3>Campus-wide WiFi</h3>
                <p>Seamless connectivity across 100+ acres for research and learning.</p>
             </div>
             <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                <i class="fa-solid fa-bolt" style="font-size:3rem; color:var(--secondary); margin-bottom:1rem;"></i>
                <h3>24/7 Power Backup</h3>
                <p>Continuous power supply ensuring no interruption in research and labs.</p>
             </div>
             <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                <i class="fa-solid fa-flask" style="font-size:3rem; color:var(--accent); margin-bottom:1rem;"></i>
                <h3>Specialized Labs</h3>
                <p>NABL accredited labs for testing and multidisciplinary research.</p>
             </div>
        </div>
    </div>

    <!-- Diploma Wing -->
    <div id="tab-diploma" class="campus-content-section">
        <div class="glass-effect" style="padding:4rem; border-radius:30px; display:flex; align-items:center; gap:3rem;">
            <div style="flex:1;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Diploma-Wing.jpg" style="width:100%; border-radius:20px; box-shadow:0 20px 40px rgba(0,0,0,0.1);">
            </div>
            <div style="flex:1;">
                <h2 style="font-size:2.5rem; color:var(--primary); margin-bottom:1.5rem;">The Diploma Wing</h2>
                <p style="font-size:1.1rem; line-height:1.8; color:var(--text-muted); margin-bottom:2rem;">
                    The Diploma Wing of WCE is the oldest polytechnic institute in Maharashtra, established with the vision of providing skilled technical manpower to the nation. 
                    It operates within the same 100-acre campus, benefiting from all central facilities and legacy.
                </p>
                <div style="display:flex; gap:1.5rem;">
                    <div style="background:var(--primary); color:white; padding:1rem 2rem; border-radius:15px; text-align:center;">
                        <b style="font-size:1.5rem;">1955</b>
                        <p style="font-size:0.8rem; margin:0;">Estd. Year</p>
                    </div>
                    <div style="background:var(--secondary); color:var(--primary); padding:1rem 2rem; border-radius:15px; text-align:center;">
                        <b style="font-size:1.5rem;">5+</b>
                        <p style="font-size:0.8rem; margin:0;">Departments</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </div>

  <style>
    .campus-tab {
        padding: 12px 25px;
        border: 2px solid var(--border-muted);
        background: transparent;
        border-radius: 30px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s;
        color: var(--text-muted);
    }
    .campus-tab:hover, .campus-tab.active {
        background: var(--primary);
        color: white;
        border-color: var(--primary);
        box-shadow: 0 10px 20px rgba(10, 11, 91, 0.2);
    }
    .campus-content-section {
        display: none;
        animation: fadeIn 0.5s ease;
    }
    .campus-content-section.active {
        display: block;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
  </style>
`;

CampusView.init = () => {
    window.showCampusTab = (tabId) => {
        document.querySelectorAll('.campus-content-section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.campus-tab').forEach(t => t.classList.remove('active'));
        
        document.getElementById('tab-' + tabId).classList.add('active');
        event.target.classList.add('active');
    };
};




// --- views/services.js ---
const ServicesView = () => `
  <div class="container section-py text-center">
    
    <div class="fade-in mb-4">
      <div style="display:inline-block; font-size:4rem; margin-bottom:1rem; color:var(--primary);">🌐</div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Online Platforms</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto 3rem auto;">
        You are navigating away from the main website to access secure online portals. Please select the service you are looking for.
      </p>
    </div>

    <!-- Portal Cards -->
    <div class="fade-in" style="display:flex; justify-content:center; flex-wrap:wrap; gap:2rem; max-width:900px; margin:0 auto; animation-delay:0.2s;">
      
      <a href="http://moodle.walchandsangli.ac.in/" target="_blank" class="hover-lift" style="flex:1; min-width:250px; background:linear-gradient(135deg, var(--primary), #1a365d); padding:3rem 2rem; border-radius:16px; color:white; text-decoration:none; display:flex; flex-direction:column; align-items:center; box-shadow:0 15px 30px rgba(0,0,0,0.15);">
         <div style="background:white; color:var(--primary); width:70px; height:70px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:2rem; margin-bottom:1.5rem;">📖</div>
         <h3 style="font-size:1.5rem; margin-bottom:0.5rem;">Moodle Portal</h3>
         <p style="font-size:0.9rem; opacity:0.8; margin-bottom:1.5rem;">Access course materials and assignments</p>
         <span style="font-weight:bold; font-size:1rem; padding-bottom:2px; border-bottom:2px solid var(--secondary);">Login to Moodle &rarr;</span>
      </a>

      <a href="https://wce.digitaluniversity.ac/" target="_blank" class="hover-lift" style="flex:1; min-width:250px; background:linear-gradient(135deg, var(--secondary), #e67e22); padding:3rem 2rem; border-radius:16px; color:white; text-decoration:none; display:flex; flex-direction:column; align-items:center; box-shadow:0 15px 30px rgba(0,0,0,0.15);">
         <div style="background:white; color:var(--secondary); width:70px; height:70px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:2rem; margin-bottom:1.5rem;">🎓</div>
         <h3 style="font-size:1.5rem; margin-bottom:0.5rem;">MIS / Results</h3>
         <p style="font-size:0.9rem; opacity:0.8; margin-bottom:1.5rem;">Check academic results and registrations</p>
         <span style="font-weight:bold; font-size:1rem; padding-bottom:2px; border-bottom:2px solid white;">Go to Webportal &rarr;</span>
      </a>

    </div>
    
  </div>
`;

ServicesView.init = () => { };



// --- js/router.js ---
// App routing and loading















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

async function navigateTo(path) {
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


// --- js/translations.js ---
const translations = {
  en: {
    home: "Home",
    academics: "Academics",
    admissions: "Admissions Predictor",
    careers: "Placements & Career",
    clubs: "Club Culture",
    history: "History (Legacy)",
    alumni: "Alumni",
    sports: "Sports & Social",
    coders: "Coders Leaderboard",
    lostfound: "Lost & Found",
    officials: "Officials (R&D/Cells)",
    administration: "Administration",
    campus: "Campus Heritage",
    connect_title: "Connect With Walchand College",
    quick_links: "Quick Links",
    campus_life: "Campus Life",
    campus_env: "Campus Environment",
    search: "Search",
    events: "Events",
    notifications: "Notifications",
    map: "Campus Map",
    virtual_tour: "Virtual Tour",
    online_services: "Online Platforms",
    hero_title: "Engineering The Future of India.",
    hero_subtitle: "Autonomous Institute. Unparalleled Pedagogy. Empowering the brightest minds with the absolute best campus opportunities.",
    predict_btn: "🎯 Predict Your Branch",
    placements_btn: "📈 Placements Grid",
    highlights_title: "Institutional Highlights",
    placement_rate: "Overall Placement",
    highest_pkg: "Highest Package",
    avg_pkg: "Average Package",
    active_mous: "Active MoUs"
  },
  mr: {
    home: "मुख्य पान",
    academics: "शैक्षणिक विभाग",
    admissions: "प्रवेश अंदाज",
    careers: "प्लेसमेंट आणि करिअर",
    clubs: "क्लब संस्कृती",
    history: "इतिहास (वारसा)",
    alumni: "माजी विद्यार्थी",
    sports: "क्रीडा आणि सामाजिक",
    coders: "कोडर्स लीडरबोर्ड",
    lostfound: "हरवलेले आणि सापडलेले",
    officials: "अधिकारी (R&D/सेल्स)",
    administration: "प्रशासन",
    campus: "कॅम्पस वारसा",
    connect_title: "वालचंद कॉलेजशी कनेक्ट व्हा",
    quick_links: "द्रुत दुवे",
    campus_life: "कॅम्पस जीवन",
    campus_env: "कॅम्पस वातावरण",
    search: "शोधा",
    events: "कार्यक्रम",
    notifications: "सूचना",
    map: "कॅम्पस नकाशा",
    virtual_tour: "व्हर्च्युअल टूर",
    online_services: "ऑनलाइन प्लॅटफॉर्म",
    hero_title: "भारताचे भविष्य घडवणारे अभियांत्रिकी.",
    hero_subtitle: "स्वायत्त संस्था. अतुलनीय शिक्षणशास्त्र. सर्वोत्तम कॅम्पस संधींसह तेजस्वी मनांना सक्षम करणे.",
    predict_btn: "🎯 तुमची शाखा भाकीत करा",
    placements_btn: "📈 प्लेसमेंट ग्रिड",
    highlights_title: "संस्थात्मक ठळक वैशिष्ट्ये",
    placement_rate: "एकूण प्लेसमेंट",
    highest_pkg: "सर्वोच्च पॅकेज",
    avg_pkg: "सरासरी पॅकेज",
    active_mous: "सक्रिय सामंजस्य करार"
  },
  hi: {
    home: "होम",
    academics: "अकादमिक",
    admissions: "प्रवेश भविष्यवक्ता",
    careers: "प्लेसमेंट और करियर",
    clubs: "क्लब संस्कृति",
    history: "इतिहास (विरासत)",
    alumni: "पूर्व छात्र",
    sports: "खेल और सामाजिक",
    coders: "कोडर्स लीडरबोर्ड",
    lostfound: "खोया और पाया",
    officials: "अधिकारी (आर एंड डी)",
    administration: "प्रशासन",
    campus: "कैंपस विरासत",
    connect_title: "वालचंद कॉलेज से जुड़ें",
    quick_links: "त्वरित लिंक",
    campus_life: "कैंपस जीवन",
    campus_env: "कैंपस पर्यावरण",
    search: "खोजें",
    events: "कार्यक्रम",
    notifications: "सूचनाएं",
    map: "कैंपस मानचित्र",
    virtual_tour: "वर्चुअल टूर",
    online_services: "ऑनलाइन प्लेटफॉर्म",
    hero_title: "भारत के भविष्य का इंजीनियरिंग।",
    hero_subtitle: "स्वायत्त संस्थान। अद्वितीय शिक्षाशास्त्र। सर्वोत्तम परिसर के अवसरों के साथ उज्ज्वल दिमागों को सशक्त बनाना।",
    predict_btn: "🎯 अपनी शाखा का अनुमान लगाएं",
    placements_btn: "📈 प्लेसमेंट ग्रिड",
    highlights_title: "संस्थात्मक मुख्य बातें",
    placement_rate: "कुल प्लेसमेंट",
    highest_pkg: "उच्चतम पैकेज",
    avg_pkg: "औसत पैकेज",
    active_mous: "सक्रिय समझौता ज्ञापन"
  }
};




// --- js/main.js ---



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


