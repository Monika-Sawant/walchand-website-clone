

// ==========================================
// FILE: js/translations.js
// ==========================================

var translations = {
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



; // Global Scoping Guard


// ==========================================
// FILE: views/home.js
// ==========================================

var HomeView = (lang = 'en') => {
  var t = translations[lang] || translations.en;
  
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
    var stats = document.querySelectorAll('.stat-counter');
    var speed = 200;

    stats.forEach(counter => {
        var updateCount = () => {
            var target = +counter.getAttribute('data-count-target');
            var count = +counter.innerText;
            var inc = target / speed;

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
    var announcementBoard = document.querySelector('.fade-in[style*="overflow-y:auto"]');
    if (announcementBoard) {
        setInterval(() => {
            var first = announcementBoard.firstElementChild;
            if (first) {
                announcementBoard.appendChild(first);
            }
        }, 4000);
    }
};



; // Global Scoping Guard


// ==========================================
// FILE: views/alumni.js
// ==========================================

var alumniData = [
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

var notableList = "P. A. Kulkarni (1958), Sudhir Rashingkar (1963), Ramkumar Rathi (1964), Prabha Kulkarni (1967), Avinash Barve (1969), J. L. Deshmukh (1971), Alhad Apte (1971), Bipin Kamolkar (1972), Sadanand Joshi (1972), Ajit Shah (1972), Nachiket Dhavale (1972), Prakash Pokale (1972), Vivek Gupte (1973), Ravindra Deodhar (1974), Vinaya Gore (1974), Deepak Apte (1974), Col Morde (1974), Pradeep Marathe (1978), Deepakbaba Shinde (1979), Hemant Gadgil (1982), Mahadev Jankar (1982), Shrinivas Patil (1983), Shankar Deshpande (1983), Hemant Watve (1984), A. K. Raidurga (1984), Shailesh Phatak (1984), Vinay Kulkarni (1985), Arvind Deshpande (1985), Rajendra Mohite (1985), Vinay Deshpande (1985), Deepak Shikarpur (1985), Riten Choudhari (1986), Prashant Kamat (1987), Prashant Bokare (1987), Sadashiv Salunkhe (1989), Sanjay Karkhanis (1989), Gajanan Khot (1990), Sanjeev Fadnavis (1990), Vikas Bapat (1990), Bhaskar Sawant (1990), Sandeep Bhalerao (1990), Dinesh Jagdale (1991), Leena Nair (1991), Mahesh Jadhav (1991), Vishwas Sapkal (1992), Vidya Kulkarni (1992), Swaraj Kulkarni (1992), Vaibhav Agashe (1994), Abhijeet Pawar (1994), Paresh Bhagwat (1994), Niranjan Vyangankar (1994), Abhimanyu Prabhavalkar (1994), Uday Birajdar (1995), Suhas Khot (1995), Amol Homkar (1999), Subhash Nage (2001), Aparna Jadhav (2001), Prasad Khandekar (2004), Abhaysingh Mohite (2010), Niketan Kadam (2013), Ajinkya Katkar (2014), Swagat Patil (2014) Prathamesh Rajshirke (2017), Navjivanraje Pawar (2018), Subhash Awale, Vijay Bapat, Sushma Kulkarni, Sanjay Karmarkar, H. Y. Kolwale, Vivek Naik, Sanjay Kulkarni, Vinay Kulkarni, Shivaji Upase, Eknath Patil.. & Many More";

var AlumniView = () => `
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


; // Global Scoping Guard


// ==========================================
// FILE: views/clubs.js
// ==========================================

var clubData = [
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

var ClubsView = () => `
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
  var filters = document.querySelectorAll('.club-filter');
  var cards = document.querySelectorAll('.club-card');

  filters.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filters.forEach(f => {
        f.classList.remove('active');
        f.style.background = 'transparent';
        f.style.color = 'var(--primary)';
        f.style.border = '2px solid var(--primary)';
      });

      var target = e.target;
      target.classList.add('active');
      target.style.background = 'var(--primary)';
      target.style.color = 'white';
      target.style.border = 'none';

      var type = target.getAttribute('data-filter');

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



; // Global Scoping Guard


// ==========================================
// FILE: views/coders.js
// ==========================================

var CodersView = () => `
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
  var btns = document.querySelectorAll('.btn-game');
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



; // Global Scoping Guard


// ==========================================
// FILE: views/lostfound.js
// ==========================================

var LostFoundView = () => `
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
  var btnLost = document.getElementById('btn-lost');
  var btnFound = document.getElementById('btn-found');
  var slider = document.getElementById('lf-slider');
  var dyn1 = document.getElementById('dyn-action');
  var dyn2 = document.getElementById('dyn-action-2');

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



; // Global Scoping Guard


// ==========================================
// FILE: views/history.js
// ==========================================

var HistoryView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size: 4.5rem; font-weight: 900; background: linear-gradient(135deg, #0a0b5b, #ffb800); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing:-2px;">The WCE Legacy</h2>
        <p style="font-size: 1.4rem; color: var(--text-muted); max-width: 850px; margin: 1.5rem auto; line-height:1.8;">
            Step through nearly eight decades of pioneering excellence. From the vision of 1947 to the global innovation hub of today.
        </p>
    </div>

    <!-- Timeline Wrapper -->
    <div style="position:relative; max-width:1100px; margin: 6rem auto; padding: 0 20px;">
        
        <!-- Central Line -->
        <div style="position:absolute; left:50%; transform:translateX(-50%); width:4px; height:100%; background:rgba(0,0,51,0.1); border-radius:10px;">
            <div id="prog-line" style="width:100%; height:0; background:var(--primary); transition:height 0.1s linear;"></div>
        </div>

        <!-- 1947 -->
        <div class="timeline-row left fade-in">
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge">1947</span>
                <h3>The Inception</h3>
                <p>Founded by Dhondumama Sathe as "New Engineering College" in the historic year of Indian Independence. Starting with Civil Engineering, it laid the foundation for technical prowess in Maharashtra.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Main-Building.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
            <div class="timeline-dot"></div>
        </div>

        <!-- 1955 -->
        <div class="timeline-row right fade-in">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge" style="background:var(--secondary);">1955</span>
                <h3>Walchand Hirachand Legacy</h3>
                <p>Renamed to "Walchand College of Engineering" in honor of the industrial pioneer Seth Walchand Hirachand. This marked the beginning of a deep industry-academia synergy that defines us today.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Diploma-Wing.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
        </div>

        <!-- 2007 -->
        <div class="timeline-row left fade-in">
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge">2007</span>
                <h3>UGC Autonomy</h3>
                <p>WCE became one of the first institutes in the state to be granted autonomous status by the University Grants Commission, empowering it to design futuristic, industry-aligned curricula.</p>
            </div>
            <div class="timeline-dot"></div>
        </div>

        <!-- 2022 -->
        <div class="timeline-row right fade-in">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge" style="background:#2ecc71;">2022</span>
                <h3>Platinum Jubilee</h3>
                <p>Celebrating 75 years of transforming lives. WCE stands tall with NIRF rankings, NAAC A+ accreditation, and a global network of 30,000+ alumni leading tech giants.</p>
                <div style="background:var(--primary); color:white; padding:1rem; border-radius:12px; margin-top:1rem; font-size:0.9rem;">
                    "75 Years of Grit, Glory, and Growth."
                </div>
            </div>
        </div>
    </div>
  </div>

  <style>
    .timeline-row { display: flex; width: 100%; justify-content: space-between; align-items: center; margin-bottom: 5rem; position: relative; }
    .timeline-row.left { justify-content: flex-start; }
    .timeline-row.right { justify-content: flex-end; }
    
    .timeline-card { width: 44%; padding: 2.5rem; border-radius: 30px; position: relative; border: 1px solid rgba(0,0,0,0.05); }
    .year-badge { position: absolute; top: -15px; padding: 6px 20px; border-radius: 20px; background: var(--primary); color: white; font-weight: 800; font-size: 1.1rem; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
    
    .timeline-dot { position: absolute; left: 50%; width: 24px; height: 24px; background: white; border: 5px solid var(--primary); border-radius: 50%; transform: translateX(-50%); z-index: 10; box-shadow: 0 0 15px rgba(0,0,0,0.1); }
    
    .timeline-row.right .year-badge { right: 2rem; left: auto; }
    .timeline-row.left .year-badge { left: 2rem; }

    @media (max-width: 768px) {
        .timeline-card { width: 85%; }
        .timeline-dot { left: 0; }
        .timeline-row { justify-content: flex-end; }
        .timeline-row.left { justify-content: flex-end; }
    }
  </style>
`;

HistoryView.init = () => {
    var prog = document.getElementById('prog-line');
    window.addEventListener('scroll', () => {
        if(!prog) return;
        var scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        prog.style.height = scrolled + '%';
    });
};



; // Global Scoping Guard


// ==========================================
// FILE: views/academics.js
// ==========================================

var academicsData = [
  { id: 'civil', name: 'Dept. of Civil Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Civil-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-civil-engineering/overview-ce/', desc: 'The bedrock of infrastructure studies since 1947. Specializes in structural, environmental, and geotech excellence.' },
  { id: 'appmech', name: 'Dept. of Applied Mechanics', est: 1947, img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/department-of-applied-mechanics/overview-am/', desc: 'Leading research in structural engineering, materials, and earthquake resistant design.' },
  { id: 'mech', name: 'Dept. of Mechanical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Mechanical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-mechanical-engineering/', desc: 'Driving innovation in automotive, robotics, and thermal sciences with advanced tool rooms and design labs.' },
  { id: 'elec', name: 'Dept. of Electrical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electrical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electrical-engineering/', desc: 'Powering the future through core electrical research, smart grids, and renewable energy integration.' },
  { id: 'eln', name: 'Dept. of Electronics Engineering', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electronics-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electronics-engineering/', desc: 'Pioneering in VLSI, embedded systems, and telecommunications for the digital age.' },
  { id: 'cse', name: 'Dept. of Computer Science & Engg', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/CSE.jpg', link: 'https://walchandsangli.ac.in/department-of-computer-science-and-engineering/', desc: 'The hub of software innovation, competitive coding, and high-tier placements in global giants.' },
  { id: 'it', name: 'Dept. of Information Technology', est: 2001, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/IT.jpg', link: 'https://walchandsangli.ac.in/department-of-information-technology/', desc: 'Focusing on cloud computing, cybersecurity, and data science for the evolving software landscape.' },
  { id: 'humanities', name: 'Dept. of Humanities & Sciences', est: 1947, img: 'https://images.unsplash.com/photo-1523050335102-c3250c85b309?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/department-of-humanities-and-sciences/', desc: 'Foundational sciences and professional communication for all engineering disciplines.' },
  { id: 'aiml', name: 'Dept. of AI & Machine Learning', est: 2021, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/AIML.jpg', link: 'https://walchandsangli.ac.in/department-of-artificial-intelligence/', desc: 'Nurturing future AI architects through deep learning and intelligent systems research.' },
  { id: 'robotics', name: 'Dept. of Robotics & Automation', est: 2020, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Robotics.jpg', link: 'https://walchandsangli.ac.in/department-of-robotics-and-automation/', desc: 'Bridging the gap between manual and machine through advanced automation protocols.' },
  { id: 'circ', name: 'Center of CIRCLE', est: 2021, img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/circle/overview-circle/', desc: 'Center of Inter & Multidisciplinary Research Collaboration and Learning Excellence.' }
];

var AcademicsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size:3.5rem; font-weight:900; color:var(--primary); letter-spacing:-1px;">Departments at WCE</h2>
        <p style="font-size:1.25rem; color:var(--text-muted); max-width:850px; margin:1rem auto; line-height:1.7;">
            Walchand College of Engineering offers a diverse array of programs across foundational, core, and futuristic engineering disciplines.
        </p>
    </div>

    <!-- Department Grid -->
    <div class="grid-3" style="gap:2rem;">
        ${academicsData.map(dept => `
            <div class="hover-lift glass-effect" style="border-radius:25px; overflow:hidden; border:1px solid rgba(0,0,0,0.05); background:#fff;">
                <div style="height:230px; overflow:hidden; position:relative;">
                    <img src="${dept.img}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
                    <div style="position:absolute; top:15px; right:15px; background:rgba(0,0,51,0.7); backdrop-filter:blur(5px); color:white; padding:5px 12px; border-radius:10px; font-weight:bold; font-size:0.8rem;">Estd: ${dept.est}</div>
                </div>
                <div style="padding:1.8rem;">
                    <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.8rem; font-weight:800;">${dept.name}</h3>
                    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6; height:75px; overflow:hidden;">${dept.desc}</p>
                    <a href="${dept.link}" target="_blank" style="margin-top:1.2rem; color:var(--primary); font-weight:bold; text-decoration:none; display:flex; align-items:center; gap:8px;" class="hover-lift">
                        View Department Portal <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.8rem;"></i>
                    </a>
                </div>
            </div>
        `).join('')}
    </div>

    <!-- Programmes and Intake Capacity Table -->
    <div class="fade-in" style="margin-top:7rem; background:white; padding:4rem; border-radius:40px; box-shadow:0 30px 60px rgba(0,0,0,0.05); border:1px solid #eee;">
        <div class="text-center mb-5">
            <h2 style="font-size:2.8rem; color:var(--primary); font-weight:800;">Programmes & Intake Capacity</h2>
            <p style="color:var(--text-muted); font-size:1.1rem; margin-top:10px;">Official intake figures for the current academic session.</p>
        </div>
        
        <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse: collapse; min-width:800px;">
                <thead>
                    <tr style="background:var(--primary); color:white;">
                        <th style="padding:1.2rem 1.5rem; text-align:left; border-radius:15px 0 0 0;">Department</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">UG (B.Tech)</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">PG (M.Tech)</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">Diploma</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center; border-radius:0 15px 0 0;">Research (PhD)</th>
                    </tr>
                </thead>
                <tbody style="font-size:1rem;">
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Civil Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">30</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Mechanical Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">36</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Electrical Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">18</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Electronics Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">18</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Computer Science & Engg</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">120</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">30</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Information Technology</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Robotics & Automation</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div style="margin-top:2rem; padding:1.5rem; background:rgba(252,185,0,0.05); border-radius:15px; border-left:4px solid var(--secondary); font-size:0.9rem; color:var(--text-dark);">
            <i class="fa-solid fa-circle-info" style="margin-right:8px; color:var(--secondary);"></i> 
            <b>Note:</b> WCE is an autonomous institute affiliated with Shivaji University. All UG programs are NBA accredited.
        </div>
    </div>
  </div>
`;

AcademicsView.init = () => {};


; // Global Scoping Guard


// ==========================================
// FILE: views/admissions.js
// ==========================================

var AdmissionsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
      <h2 style="font-size: 4rem; font-weight: 900; background: linear-gradient(135deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing:-2px;">Admissions Predictor V3</h2>
      <p style="font-size: 1.3rem; color: var(--text-muted); max-width: 850px; margin: 1.5rem auto; line-height:1.8;">
        Walchand College of Engineering (Autonomous) legacy meets machine learning. Get high-fidelity branch projections based on thousands of historic CAP round data points.
      </p>
    </div>

    <div class="grid-2 fade-in" style="gap:4rem; align-items: flex-start;">
        
        <!-- Left Side: Predictor Engine -->
        <div class="glass-effect" style="border-radius:40px; padding:3.5rem; border:1px solid rgba(255,255,255,0.4); box-shadow:0 30px 60px rgba(0,0,0,0.1); position:relative; overflow:hidden;">
            <div style="position:absolute; top:-20px; right:-20px; font-size:12rem; color:rgba(10,11,91,0.03); font-weight:900; pointer-events:none;">AI</div>
            
            <div style="display:flex; align-items:center; gap:20px; margin-bottom:2.5rem;">
               <div style="background:var(--primary); color:white; width:60px; height:60px; border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:2rem; box-shadow:0 10px 25px rgba(10,11,91,0.25);">
                  <i class="fa-solid fa-wand-magic-sparkles"></i>
               </div>
               <div>
                  <h3 style="color:var(--primary); font-size:1.8rem; margin:0; font-weight:800;">Probability Engine</h3>
                  <p style="margin:0; color:var(--text-muted); font-size:0.9rem;">v3.0.2 Stable Release</p>
               </div>
            </div>
            
            <form id="predictor-form" style="display:flex; flex-direction:column; gap:2rem;">
                <div class="form-group">
                   <label style="font-weight:700; color:var(--text-dark); display:block; margin-bottom:0.8rem; font-size:0.95rem;">Admission Category <span style="color:var(--secondary);">*</span></label>
                   <select id="adm-level" style="width:100%; padding:16px 20px; border-radius:18px; border:2px solid #eee; background:white; font-size:1rem; outline:none; transition:all 0.3s; appearance:none;">
                      <option value="ug_fy">UG First Year (MHT-CET / JEE)</option>
                      <option value="ug_dsy">Direct Second Year (Diploma)</option>
                      <option value="pg_mtech">PG M.Tech (GATE)</option>
                      <option value="phd">Doctorate (PhD)</option>
                   </select>
                </div>

                <div class="form-group">
                   <label style="font-weight:700; color:var(--text-dark); display:block; margin-bottom:0.8rem; font-size:0.95rem;">Predicted Percentile / Rank</label>
                   <div style="position:relative;">
                      <input type="number" id="adm-score" placeholder="e.g. 99.45" step="0.01" style="width:100%; padding:16px 24px; border-radius:18px; border:2px solid #eee; background:white; font-size:1.2rem; outline:none; transition:all 0.3s;" required>
                      <div style="position:absolute; right:20px; top:50%; transform:translateY(-50%); background:var(--bg-light); padding:5px 12px; border-radius:10px; font-weight:800; color:var(--primary); font-size:0.9rem;">Score</div>
                   </div>
                </div>

                <button type="submit" class="btn-primary hover-lift" style="width:100%; padding:1.4rem; font-size:1.3rem; border-radius:20px; font-weight:900; box-shadow:0 15px 35px rgba(10,11,91,0.2); border:none; color:white; background:var(--primary); cursor:pointer;">
                   Analyze My Future <i class="fa-solid fa-arrow-right" style="margin-left:10px;"></i>
                </button>
            </form>

            <!-- Sophisticated Results Output -->
            <div id="predictor-output" style="display:none; margin-top:3.5rem; transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);">
               <!-- Results injected dynamically -->
            </div>
        </div>

        <!-- Right Side: Institutional Trust -->
        <div style="display:flex; flex-direction:column; gap:2.5rem;">
            
            <div class="glass-effect" style="padding:3rem; border-radius:40px; border:1px solid rgba(0,0,0,0.05); background:linear-gradient(135deg, white 0%, rgba(255,255,255,0.5) 100%);">
               <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:2rem; display:flex; align-items:center; gap:15px; font-weight:800;">
                  <i class="fa-solid fa-shield-halved" style="color:var(--secondary);"></i> Admission Pillars
               </h3>
               <div style="display:flex; flex-direction:column; gap:1.5rem;">
                  <div style="display:flex; align-items:flex-start; gap:20px; padding:1.5rem; background:white; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.03); border:1px solid rgba(10,11,91,0.05);">
                     <div style="font-size:2rem; background:rgba(46, 204, 113, 0.1); padding:10px; border-radius:15px;">📜</div>
                     <div>
                        <b style="display:block; font-size:1.1rem; color:var(--primary);">100% Transparency</b>
                        <p style="margin:5px 0 0; color:var(--text-muted); font-size:0.9rem; line-height:1.5;">Strict adherence to DTE & State Common Entrance Cell regulations.</p>
                     </div>
                  </div>
                  <div style="display:flex; align-items:flex-start; gap:20px; padding:1.5rem; background:white; border-radius:20px; box-shadow:0 10px 30px rgba(0,0,0,0.03); border:1px solid rgba(10,11,91,0.05);">
                     <div style="font-size:2rem; background:rgba(252, 184, 0, 0.1); padding:10px; border-radius:15px;">💎</div>
                     <div>
                        <b style="display:block; font-size:1.1rem; color:var(--primary);">Merit Only</b>
                        <p style="margin:5px 0 0; color:var(--text-muted); font-size:0.9rem; line-height:1.5;">Zero-tolerance policy for capitation fees. All seats filled via meritocracy.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div style="background:linear-gradient(135deg, var(--primary) 0%, #000033 100%); color:white; border-radius:40px; padding:3.5rem; position:relative; overflow:hidden; box-shadow:0 25px 50px rgba(10,11,91,0.25);">
               <div style="position:absolute; top:-30px; right:-30px; font-size:10rem; opacity:0.05;"><i class="fa-solid fa-graduation-cap"></i></div>
               <h3 style="font-size:2rem; margin-bottom:1.2rem; color:var(--secondary); font-weight:800;">Consult Our Experts</h3>
               <p style="margin-bottom:2.5rem; opacity:0.85; line-height:1.8; font-size:1.1rem;">Waitlisting in CAP rounds can be stressful. Contact our dedicated admission cell for guidance on spot rounds and branch changes.</p>
               <div style="display:flex; gap:1.2rem; flex-wrap:wrap;">
                  <button class="btn-secondary hover-lift" style="border-radius:20px; padding:14px 30px; font-size:1rem; border:none; font-weight:900;">Call Helpline</button>
                  <button style="background:rgba(255,255,255,0.1); backdrop-filter:blur(10px); color:white; border:1px solid rgba(255,255,255,0.3); padding:14px 30px; border-radius:20px; font-weight:bold; cursor:pointer;" class="hover-lift">Visit Admission Portal</button>
               </div>
            </div>

        </div>
    </div>
  </div>

  <style>
    @keyframes slideUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .branch-row {
        display: flex; justify-content: space-between; align-items: center; 
        background: white; padding: 1.2rem 1.5rem; border-radius: 18px; 
        box-shadow: 0 5px 15px rgba(0,0,0,0.02); margin-bottom: 0.8rem;
        transition: all 0.3s ease;
        border: 1px solid transparent;
    }
    .branch-row:hover { transform: scale(1.02); box-shadow: 0 8px 25px rgba(10,11,91,0.08); border-color: rgba(10,11,91,0.1); }
    
    #adm-level:focus, #adm-score:focus { border-color: var(--primary) !important; box-shadow: 0 0 0 4px rgba(10,11,91,0.05); }
    
    .spinner {
        width: 40px; height: 40px; border: 4px solid rgba(10,11,91,0.1); border-top: 4px solid var(--primary);
        border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  </style>
`;

AdmissionsView.init = () => {
    var form = document.getElementById('predictor-form');
    var output = document.getElementById('predictor-output');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            var score = parseFloat(document.getElementById('adm-score').value);
            
            output.innerHTML = '<div style="text-align:center; padding:3rem;"><div class="spinner"></div><p style="margin-top:1rem; color:var(--text-muted); font-weight:bold;">Calculating probabilistic outcomes...</p></div>';
            output.style.display = 'block';
            output.scrollIntoView({ behavior: 'smooth', block: 'center' });

            setTimeout(function() {
                var html = '<div style="animation: slideUp 0.6s ease forwards;">' +
                           '<h4 style="margin-bottom:2rem; color:var(--primary); text-align:center; font-size:1.5rem; font-weight:800;">Branch Success Probability</h4>' +
                           '<div style="display:flex; flex-direction:column; gap:5px;">';
                
                var branches = [
                    { name: 'CS (Aided)', cutoff: 99.1 },
                    { name: 'CS (Un-Aided)', cutoff: 98.8 },
                    { name: 'Information Technology', cutoff: 98.4 },
                    { name: 'Electronics Engineering', cutoff: 97.2 },
                    { name: 'Electrical Engineering', cutoff: 95.8 },
                    { name: 'Mechanical Engineering', cutoff: 94.2 },
                    { name: 'Civil Engineering', cutoff: 92.5 }
                ];

                branches.forEach(function(b, idx) {
                    var prob = "Low";
                    var color = "#e74c3c";
                    var bg = "rgba(231, 76, 60, 0.1)";
                    
                    if(score > b.cutoff + 0.6) { prob = "Confident"; color = "#27ae60"; bg = "rgba(39, 174, 96, 0.1)"; }
                    else if(score >= b.cutoff) { prob = "Strong"; color = "#2ecc71"; bg = "rgba(46, 204, 113, 0.1)"; }
                    else if(score > b.cutoff - 1.2) { prob = "Feasible"; color = "#f1c40f"; bg = "rgba(241, 196, 15, 0.1)"; }

                    html += '<div class="branch-row" style="animation-delay: ' + (idx * 0.1) + 's;">' +
                            '<span style="font-weight:700; color:var(--text-dark); font-size:1.05rem;">' + b.name + '</span>' +
                            '<span style="background:' + bg + '; color:' + color + '; padding:6px 16px; border-radius:12px; font-size:0.85rem; font-weight:900; text-transform:uppercase; letter-spacing:1px;">' + prob + '</span>' +
                            '</div>';
                });

                html += '</div>' +
                        '<div style="margin-top:2.5rem; padding:1.5rem; background:rgba(0,0,0,0.03); border-radius:20px; font-size:0.85rem; color:var(--text-muted); line-height:1.6; text-align:center;">' +
                        '<i class="fa-solid fa-circle-exclamation" style="margin-right:5px;"></i>' +
                        '<b>Legal Disclaimer:</b> Predictions are simulated via archival seat-allotment matrices. Real round results depend on annual applicant pool density and DTE seat matrix shifts.' +
                        '</div>' +
                        '</div>';
                output.innerHTML = html;
            }, 800);
        });
    }
};



; // Global Scoping Guard


// ==========================================
// FILE: views/officials.js
// ==========================================

var OfficialsView = () => `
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



; // Global Scoping Guard


// ==========================================
// FILE: views/sports.js
// ==========================================

var SportsView = () => `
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


; // Global Scoping Guard


// ==========================================
// FILE: views/careers.js
// ==========================================

var CareersView = () => `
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
    <div class="fade-in" style="background:linear-gradient(to right, rgba(2,3,129,0.05), transparent); border-left:4px solid var(--primary); padding:2rem; border-radius:8px; margin-bottom:4rem;">
       <h3 style="color:var(--primary); margin-bottom:1rem;">The CDC Architecture</h3>
       <p style="color:var(--text-dark); line-height:1.6;">
          Our Career Development Cell operates in multiple phases ensuring every pre-final year student acquires robust industrial training algorithms. The Cell functions distinctly into: <b>Internship Tracking</b> (allowing students 6-Months industrial stints), <b>Higher Education Prep</b> (facilitating GATE/GRE environments), and immense <b>Corporate Trainings</b> focusing on aptitude, coding culture, and deep emotional intelligence algorithms.
       </p>
    </div>

    <!-- Recruiters Section (Requested 30+ Brands) -->
    <div class="fade-in" style="margin-top:2rem;">
        <h3 style="text-align:center; margin-bottom:2rem; color:var(--primary); font-size:1.8rem;">Global Recruiting Partners</h3>
        <div class="recruiters-scroller" style="overflow:hidden; white-space:nowrap; padding:20px 0; background:white; border-radius:20px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
            <div class="recruiters-track" style="display:inline-block; animation: scroll 60s linear infinite;">
                <!-- 30+ Brands - Each repeated for seamless loop -->
                ${['google', 'amazon', 'microsoft', 'nvidia', 'goldmansachs', 'hsbc', 'ibm', 'servicenow', 'seagate', 'deloitte', 'accenture', 'tata', 'wipro', 'infosys', 'salesforce', 'schneiderelectric', 'siemens', 'cadence', 'adani', 'pubmatic', 'snowflake', 'veritas', 'citibank', 'whirlpool', 'bajaj', 'mahindra', 'jll', 'bentley', 'semtech', 'druva'].map(brand => `
                    <div style="display:inline-flex; align-items:center; justify-content:center; width:150px; height:80px; margin:0 25px; vertical-align:middle;">
                        <img src="https://cdn.simpleicons.org/${brand}" style="max-width:100%; max-height:40px; filter: grayscale(1) opacity(0.6); transition: all 0.3s;" onmouseover="this.style.filter='grayscale(0) opacity(1)'; this.style.transform='scale(1.1)';" onmouseout="this.style.filter='grayscale(1) opacity(0.6)'; this.style.transform='scale(1)';">
                    </div>
                `).join('')}
                <!-- Duplicate for seamless loop -->
                ${['google', 'amazon', 'microsoft', 'nvidia', 'goldmansachs', 'hsbc', 'ibm', 'servicenow', 'seagate', 'deloitte', 'accenture', 'tata', 'wipro', 'infosys', 'salesforce', 'schneiderelectric', 'siemens', 'cadence', 'adani', 'pubmatic', 'snowflake', 'veritas', 'citibank', 'whirlpool', 'bajaj', 'mahindra', 'jll', 'bentley', 'semtech', 'druva'].map(brand => `
                    <div style="display:inline-flex; align-items:center; justify-content:center; width:150px; height:80px; margin:0 25px; vertical-align:middle;">
                        <img src="https://cdn.simpleicons.org/${brand}" style="max-width:100%; max-height:40px; filter: grayscale(1) opacity(0.6);">
                    </div>
                `).join('')}
            </div>
        </div>
    </div>

    <style>
        @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
    </style>

  </div>
`;

CareersView.init = () => {
    // We are sure Chart JS is appended in index.html
    var pieCanvas = document.getElementById('placementPieChart');
    var barCanvas = document.getElementById('packageBarChart');

    if (pieCanvas && window.Chart) {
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

    if (barCanvas && window.Chart) {
        new Chart(barCanvas, {
            type: 'bar',
            data: {
                labels: ['CSE', 'IT', 'Electronics', 'Electrical', 'Mechanical', 'Civil', 'R&A', 'AI/ML'],
                datasets: [{
                    label: 'Avg Package (LPA)',
                    data: [18.2, 16.5, 12.8, 9.4, 8.8, 7.2, 11.5, 14.8],
                    backgroundColor: '#020381',
                    borderRadius: 8
                }, {
                    label: 'Highest (LPA)',
                    data: [52.0, 48.0, 32.0, 24.0, 18.0, 15.0, 28.0, 35.0],
                    backgroundColor: '#FCB900',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'LPA (In Lakhs)' } }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
    }
};



; // Global Scoping Guard


// ==========================================
// FILE: views/administration.js
// ==========================================

var AdministrationView = () => `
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
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Director-PKB.jpg" alt="Dr. Surendra Singh Rathod" style="width:300px; height:400px; object-fit:cover; border-radius:20px; box-shadow: -20px 20px 0 var(--primary);">
            <div style="position:absolute; bottom:-20px; left:-20px; background:var(--secondary); color:var(--primary); padding:15px 25px; border-radius:15px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.2);">Director</div>
        </div>
      </div>
      <div style="flex:2;">
        <h3 style="font-size:2.4rem; color:var(--primary); margin-bottom:0.5rem; font-weight:800;">Dr. Surendra Singh Rathod</h3>
        <h4 style="color:var(--text-muted); margin-bottom:1.5rem; font-weight:400; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">Director, WCE Sangli</h4>
        <p style="color:var(--text-dark); line-height:1.8; font-size:1.05rem; margin-bottom:1.5rem;">
           A distinguished academician and administrator, Dr. Rathod brings decades of expertise in technical education. His focus on research-driven learning and community impact ensures that WCE students are equipped for the challenges of the 21st century.
        </p>
        <blockquote style="font-style:italic; border-left:4px solid var(--secondary); padding-left:1.5rem; color:var(--text-muted); font-size:1.1rem; margin-bottom:1.5rem;">
          "Our mission is to empower youth through high-quality technical education and provide an environment conducive to holistic development."
        </blockquote>
      </div>
    </div>

    <!-- Administrative Cells & Deans -->
    <div style="margin-top:5rem; background:rgba(255,255,255,0.5); padding:4rem; border-radius:40px;">
       <h2 style="text-align:center; margin-bottom:3rem; font-size:2.5rem; color:var(--primary);">Administrative Cells & Deans</h2>
       <div class="grid-3" style="gap:25px;">
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean Academics</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. A. K. Kokane</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean R&D</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. A. J. Umbarkar</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean Student Activities</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. M. M. Khot</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">TPO & Dean CR</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. Smt. M. A. Shah</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Registrar</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. S. G. Tamhankar</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean QA / IQAC</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. Smt. A. A. Agashe</p>
          </div>
       </div>
    </div>

    <!-- Council Members Grid -->
    <div style="margin-top:5rem;">
       <h2 style="text-align:center; margin-bottom:3rem; font-size:2.5rem; color:var(--primary);">Administrative Council</h2>
       <div class="grid-3" style="gap:25px;">
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--secondary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Ajit Gulabchand</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Chairman</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--primary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Dr. Surendra Singh Rathod</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Director</p>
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


; // Global Scoping Guard


// ==========================================
// FILE: views/campus.js
// ==========================================

var CampusView = () => `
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
    <!-- Infrastructure Video Section (Requested) -->
    <div class="fade-in" style="margin-bottom:6rem; background:white; padding:3rem; border-radius:30px; box-shadow:0 20px 50px rgba(0,0,0,0.1);">
        <div class="text-center mb-4">
            <h2 style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;">Campus Overview & Infrastructure</h2>
            <p style="color:var(--text-muted); font-size:1.1rem;">Take a cinematic tour of our 100+ acre autonomous campus legacy.</p>
        </div>
        <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:20px; box-shadow:0 15px 35px rgba(0,0,0,0.2);">
            <iframe 
                src="https://www.youtube.com/embed/FOf6W9f76aY?autoplay=0&mute=1&loop=1&playlist=FOf6W9f76aY" 
                style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        </div>
    </div>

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
        <div class="grid-3" style="margin-top:2rem;">
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Civil-Engg.jpg" style="width:100%; height:200px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="font-size:1.1rem; margin-bottom:0.5rem;">Dept. of Civil Engg</h3>
                    <p style="font-size:0.85rem; color:var(--text-muted);">The oldest dept at WCE with state-of-the-art testing labs.</p>
                </div>
            </div>
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Mechanical-Engg.jpg" style="width:100%; height:200px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="font-size:1.1rem; margin-bottom:0.5rem;">Mechanical Workshops</h3>
                    <p style="font-size:0.85rem; color:var(--text-muted);">Advanced tool rooms, CAD labs, and automotive research units.</p>
                </div>
            </div>
            <div class="hover-lift glass-effect" style="border-radius:20px; overflow:hidden;">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/CSE.jpg" style="width:100%; height:200px; object-fit:cover;">
                <div style="padding:1.5rem;">
                    <h3 style="font-size:1.1rem; margin-bottom:0.5rem;">Cyber Security Lab</h3>
                    <p style="font-size:0.85rem; color:var(--text-muted);">Nurturing cyber security specialists in the CSE/IT wing.</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Infrastructure -->
    <div id="tab-infra" class="campus-content-section">
        <h2 style="font-size:2.5rem; margin-bottom:2rem; text-align:center;">Modern Infrastructure</h2>
        <div class="grid-3" style="margin-bottom:3rem;">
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
                <h3>NABL Testing Labs</h3>
                <p>NABL accredited labs for material testing and structural audit research.</p>
             </div>
        </div>
        <div class="grid-2">
            <div class="hover-lift" style="display:flex; background:white; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Playground-WCE.jpg" style="width:250px; height:auto; object-fit:cover;">
                <div style="padding:2rem;">
                    <h3 style="color:var(--primary);">Sports Gymkhana</h3>
                    <p style="color:var(--text-muted);">Massive playing fields for Cricket, Football, and a dedicated indoor sports facility.</p>
                </div>
            </div>
            <div class="hover-lift" style="display:flex; background:white; border-radius:20px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
                <div style="padding:2rem;">
                    <h3 style="color:var(--primary);">Boy's & Girl's Hostels</h3>
                    <p style="color:var(--text-muted);">Safe, well-maintained residential complexes with all essential amenities and mess services.</p>
                </div>
                <img src="https://images.unsplash.com/photo-1555854817-5b2260d1bd6e?auto=format&fit=crop&q=80&w=400" style="width:250px; height:auto; object-fit:cover;">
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
        background: white;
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
        
        var targetSection = document.getElementById('tab-' + tabId);
        if (targetSection) targetSection.classList.add('active');
        
        if (event && event.target) {
            event.target.classList.add('active');
        }
    };
};



; // Global Scoping Guard


// ==========================================
// FILE: views/services.js
// ==========================================

var ServicesView = () => `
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


; // Global Scoping Guard


// ==========================================
// FILE: js/router.js
// ==========================================

// App routing and loading















// Map paths to functions that return HTML strings
var routes = {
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
var NotFoundView = () => `
  <div class="container section-py text-center">
    <h2>Page in Development</h2>
    <p class="mb-4">This section is currently being constructed with the best UI possible.</p>
    <button class="btn-primary" onclick="window.history.pushState({}, '', '/'); window.dispatchEvent(new Event('popstate'));">Go Home</button>
  </div>
`;

window.addEventListener('hashchange', () => {
    var path = window.location.hash.slice(1) || '/';
    navigateTo(path, false);
});

async function navigateTo(path, updateHash = true) {
  var root = document.getElementById('app-root');
  var loading = document.getElementById('loading-screen');

  if (!root) return;

  // Show loading screen
  loading.classList.add('active');

  // Update Hash or History
  if (updateHash) {
    window.location.hash = path;
  }

  // Minimal delay for smooth view swap
  await new Promise(resolve => setTimeout(resolve, 150));

  // Change view
  var lang = localStorage.getItem('selectedLanguage') || 'en';
  var View = routes[path] || routes['/'] || NotFoundView;
  
  try {
      root.innerHTML = View(lang);
      
      // Update Sidebar active state
      document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
        if (el.dataset.path === path) el.classList.add('active');
      });

      // Execute view-specific scripts
      if (View.init) View.init();
      
      window.scrollTo(0, 0);
  } catch (err) {
      console.error("Render Error:", err);
      root.innerHTML = `<div class='container section-py'><h2>Experience Loading Error</h2><p>\${err.message}</p></div>`;
  }

  // Hide loading screen
  loading.classList.remove('active');
}

; // Global Scoping Guard


// ==========================================
// FILE: js/main.js
// ==========================================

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

; // Global Scoping Guard
