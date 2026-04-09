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

export default CampusView;
