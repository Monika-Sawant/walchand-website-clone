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

export default CampusView;
