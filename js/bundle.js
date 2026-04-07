const alumniData = [
  {
    name: "Alhad Apte",
    branch: "Mechanical",
    role: "Ex Chief, NTRO & Advisor to PM",
    image: "https://walchandsangli.ac.in/wp-content/uploads/Alhad-Apte-1.png",
    story: "Instrumental in strengthening India's technical intelligence and national security framework."
  },
  {
    name: "Suumit Shah",
    branch: "Computer Science",
    role: "CEO, Dukaan",
    image: "https://walchandsangli.ac.in/wp-content/uploads/suumit-shah-v1.jpg",
    story: "Revolutionized e-commerce by enabling local merchants to set up online stores in seconds."
  },
  {
    name: "Leena Nair",
    branch: "Electronics",
    role: "Global CEO, Chanel",
    image: "https://walchandsangli.ac.in/wp-content/uploads/leena-nair-scaled-e1752047102312.jpg",
    story: "First female, first Asian, youngest ever CHRO of Unilever and now heading luxury powerhouse Chanel."
  }
];

const AlumniView = () => `
  <div class="container section-py">
    
    <!-- Hero Video Section -->
    <div class="grid-2 mb-4 align-items-center" style="gap:3rem;">
      <div class="fade-in hover-lift" style="border-radius:16px; overflow:hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <iframe width="100%" height="350" src="https://www.youtube.com/embed/qc_rNjCSVx8?si=4OKf_9yZXtW0g7l8&autoplay=1&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="fade-in" style="animation-delay: 0.2s;">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Legacy of Excellence</h2>
        <ul style="list-style: none; padding: 0; display:flex; flex-direction:column; gap:1.5rem;">
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">1</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Top Tier Rankings</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">Consistently ranked among the best in Maharashtra and India.</p>
            </div>
          </li>
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">2</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Autonomous Status</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">Offering industry-relevant, cutting edge curriculum.</p>
            </div>
          </li>
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">3</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Strong Alumni Network</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">10,000+ alumni shaping the globe in various sectors.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Filter Section -->
    <div class="fade-in" style="margin-top: 5rem; text-align: center;">
      <h2 style="font-size: 2.5rem; color: var(--primary);">Discover Our Alumni</h2>
      <p style="color: var(--text-muted); margin-bottom: 2rem;">Filter by engineering domain</p>
      
      <div style="display:flex; justify-content:center; gap:1rem; margin-bottom: 3rem; flex-wrap:wrap;">
        <button class="btn-secondary active filter-btn" data-filter="All" style="background:var(--primary); color:white;">All</button>
        <button class="btn-secondary filter-btn" data-filter="Computer Science">Computer Science</button>
        <button class="btn-secondary filter-btn" data-filter="Mechanical">Mechanical</button>
        <button class="btn-secondary filter-btn" data-filter="Electronics">Electronics</button>
      </div>
    </div>

    <!-- Alumni Slideshow -->
    <div id="alumni-slideshow" class="fade-in" style="background: white; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.08); overflow: hidden; max-width: 900px; margin: 0 auto; min-height: 400px; display:flex; position:relative;">
      
      <!-- Content Area -->
      <div style="flex:1; padding: 4rem 3rem; display:flex; flex-direction:column; justify-content:center;">
        <p id="alumni-branch" style="color: var(--secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; font-size: 0.9rem; margin-bottom: 0.5rem;"></p>
        <h3 id="alumni-name" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 0.5rem;" class="word-reveal-container"></h3>
        <p id="alumni-role" style="font-size: 1.2rem; color: var(--text-dark); font-weight: 600; margin-bottom: 1.5rem;"></p>
        <p id="alumni-story" style="color: var(--text-muted); line-height: 1.8; font-size: 1.05rem;" class="word-reveal-container"></p>
        
        <div style="margin-top: auto; display:flex; gap:1rem; padding-top:2rem;">
          <button id="prev-btn" class="btn-primary" style="padding: 0.5rem 1rem;">&larr; Prev</button>
          <button id="next-btn" class="btn-primary" style="padding: 0.5rem 1rem;">Next &rarr;</button>
        </div>
      </div>

      <!-- Image Area -->
      <div style="width: 40%; background: var(--bg-light); display:flex; justify-content:center; align-items:center; padding: 2rem;">
        <img id="alumni-img" src="" alt="Alumni" style="max-width: 100%; max-height: 300px; border-radius: 12px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); transition: opacity 0.5s ease;">
      </div>
    </div>

  </div>
`;

AlumniView.init = () => {
  let currentIndex = 0;
  let filteredData = [...alumniData];
  let timer;

  const nameEl = document.getElementById('alumni-name');
  const roleEl = document.getElementById('alumni-role');
  const branchEl = document.getElementById('alumni-branch');
  const storyEl = document.getElementById('alumni-story');
  const imgEl = document.getElementById('alumni-img');

  function wrapWords(text) {
    return text.split(' ').map((word, i) => `<span style="animation-delay: ${i * 0.1}s">${word}</span>`).join(' ');
  }

  function renderSlide(index) {
    if (filteredData.length === 0) return;
    const item = filteredData[index];

    // reset content to re-trigger animations
    nameEl.innerHTML = '';
    storyEl.innerHTML = '';
    imgEl.style.opacity = 0;

    setTimeout(() => {
      branchEl.innerText = item.branch;
      roleEl.innerText = item.role;
      nameEl.innerHTML = wrapWords(item.name);
      storyEl.innerHTML = wrapWords(item.story);
      imgEl.src = item.image;
      imgEl.style.opacity = 1;
    }, 50);
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % filteredData.length;
    renderSlide(currentIndex);
    resetTimer();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + filteredData.length) % filteredData.length;
    renderSlide(currentIndex);
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 5000);
  }

  document.getElementById('next-btn').addEventListener('click', nextSlide);
  document.getElementById('prev-btn').addEventListener('click', prevSlide);

  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--primary)';
        b.classList.remove('active');
      });
      e.target.style.background = 'var(--primary)';
      e.target.style.color = 'white';
      e.target.classList.add('active');

      const filter = e.target.getAttribute('data-filter');
      if (filter === 'All') {
        filteredData = [...alumniData];
      } else {
        filteredData = alumniData.filter(d => d.branch === filter);
      }
      currentIndex = 0;
      renderSlide(currentIndex);
      resetTimer();
    });
  });

  renderSlide(0);
  resetTimer();
};



const CampusView = () => `
  <div class="container section-py">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Explore Our Campus</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
        From the serene Ganpati Mandir to the bustling IT Hut, WCE is a world in itself.
      </p>
    </div>

    <!-- Subpage overlay (hidden by default) -->
    <div id="location-subpage" style="position:fixed; top:0; left:0; width:100vw; height:100vh; background:white; z-index:9000; overflow-y:auto; display:none; opacity:0; transition: opacity 0.3s ease;">
      <div class="container section-py" style="position:relative; margin-top: 50px;">
        <button id="close-location" class="btn-primary" style="position:absolute; top:20px; left:20px; border-radius:50%; width:40px; height:40px; padding:0; display:flex; align-items:center; justify-content:center;">&times;</button>
        <div id="location-content"></div>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="fade-in" style="max-width: 600px; margin: 0 auto 3rem auto; position:relative;">
      <input type="text" id="campus-search" placeholder="Search locations (e.g., Hostel, Canteen, Tilak Hall)..." style="width:100%; padding: 1.2rem 1.5rem; border-radius: 30px; border: 2px solid #eee; outline: none; font-size: 1.1rem; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
      <span style="position:absolute; right: 20px; top: 50%; transform: translateY(-50%); font-size: 1.2rem;">🔍</span>
    </div>

    <!-- Image Grid -->
    <div class="grid-3 fade-in" id="campus-grid" style="animation-delay: 0.2s;">
      
      <!-- Card 1 -->
      <div class="campus-card hover-lift" data-name="ganpati mandir" data-id="mandir" style="border-radius: 16px; overflow:hidden; background:white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); cursor:pointer;">
        <div style="height: 200px; background: url('https://images.unsplash.com/photo-1548625361-ec85741006eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60') center/cover;"></div>
        <div style="padding: 1.5rem;">
          <h3 style="color:var(--primary); margin-bottom: 0.5rem;">Ganpati Mandir</h3>
          <p style="color:var(--text-muted); font-size: 0.9rem;">The serene spiritual heart of our campus.</p>
        </div>
      </div>

      <!-- Card 2 -->
      <div class="campus-card hover-lift" data-name="cyber hostel" data-id="hostel" style="border-radius: 16px; overflow:hidden; background:white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); cursor:pointer;">
        <div style="height: 200px; background: url('https://image-static.collegedunia.com/public/college_data/images/campusimage/15513_cyber%20hostel.webp') center/cover;"></div>
        <div style="padding: 1.5rem;">
          <h3 style="color:var(--primary); margin-bottom: 0.5rem;">Hostels (D1-D8, Cyber)</h3>
          <p style="color:var(--text-muted); font-size: 0.9rem;">Modern residential facilities for students.</p>
        </div>
      </div>

      <!-- Card 3 -->
      <div class="campus-card hover-lift" data-name="tilak hall" data-id="tilak" style="border-radius: 16px; overflow:hidden; background:white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); cursor:pointer;">
        <div style="height: 200px; background: url('https://static.toiimg.com/thumb/msid-64468390,width-1280,height-720,resizemode-4/64468390.jpg') center/cover;"></div>
        <div style="padding: 1.5rem;">
          <h3 style="color:var(--primary); margin-bottom: 0.5rem;">Tilak Hall</h3>
          <p style="color:var(--text-muted); font-size: 0.9rem;">The iconic auditorium hosting major events.</p>
        </div>
      </div>

      <!-- Card 4 -->
      <div class="campus-card hover-lift" data-name="it hut" data-id="ithut" style="border-radius: 16px; overflow:hidden; background:white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); cursor:pointer;">
        <div style="height: 200px; background: url('https://images.unsplash.com/photo-1497215848122-330110d3e14c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60') center/cover;"></div>
        <div style="padding: 1.5rem;">
          <h3 style="color:var(--primary); margin-bottom: 0.5rem;">IT Hut</h3>
          <p style="color:var(--text-muted); font-size: 0.9rem;">A coder's paradise for late-night hackathons.</p>
        </div>
      </div>

      <!-- Card 5 -->
      <div class="campus-card hover-lift" data-name="canteen mess" data-id="canteen" style="border-radius: 16px; overflow:hidden; background:white; box-shadow: 0 10px 20px rgba(0,0,0,0.05); cursor:pointer;">
        <div style="height: 200px; background: url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60') center/cover;"></div>
        <div style="padding: 1.5rem;">
          <h3 style="color:var(--primary); margin-bottom: 0.5rem;">Canteen & Mess</h3>
          <p style="color:var(--text-muted); font-size: 0.9rem;">Where the best campus conversations happen.</p>
        </div>
      </div>

    </div>

  </div>
`;

CampusView.init = () => {
  const searchInput = document.getElementById('campus-search');
  const cards = document.querySelectorAll('.campus-card');

  // Search functionality
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    cards.forEach(card => {
      const name = card.getAttribute('data-name');
      if (name.includes(val)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Modal Functionality for Subpage
  const modal = document.getElementById('location-subpage');
  const modalContent = document.getElementById('location-content');
  const closeModal = document.getElementById('close-location');

  const locationData = {
    'hostel': `
      <div style="max-width:800px; margin:0 auto; animation: slideUp 0.5s ease;">
        <img src="https://image-static.collegedunia.com/public/college_data/images/campusimage/15513_cyber%20hostel.webp" style="width:100%; height:400px; object-fit:cover; border-radius:16px; margin-bottom:2rem;">
        <h2 style="font-size: 2.5rem; color:var(--primary); margin-bottom:1rem;">Cyber & D-Block Hostels</h2>
        <p style="font-size:1.1rem; color:var(--text-muted); margin-bottom:2rem;">WCE provides excellent residential facilities for both boys and girls. The cyber hostel is known for its high-speed connectivity and modern amenities.</p>
        
        <div class="grid-2">
          <div style="background:var(--bg-light); padding:2rem; border-radius:12px; border-left: 4px solid var(--secondary);">
            <h4 style="margin-bottom:1rem;">Fee Structure (Approx per year)</h4>
            <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:0.5rem;">
              <li><strong>Rent:</strong> ₹15,000</li>
              <li><strong>Electricity:</strong> ₹2,000</li>
              <li><strong>Deposit:</strong> ₹5,000 (Refundable)</li>
              <li style="border-top:1px solid #ddd; margin-top:0.5rem; padding-top:0.5rem;"><strong>Total:</strong> ₹22,000</li>
            </ul>
          </div>
          <div style="background:var(--bg-light); padding:2rem; border-radius:12px; border-left: 4px solid var(--primary);">
            <h4 style="margin-bottom:1rem;">Key Features</h4>
            <ul style="padding-left:1.5rem; display:flex; flex-direction:column; gap:0.5rem;">
              <li>24/7 Wi-Fi Connectivity (1GBps backbone)</li>
              <li>Solar Water Heaters</li>
              <li>Reading Rooms & Gymkhana</li>
              <li>Strict Anti-ragging committee</li>
            </ul>
          </div>
        </div>
      </div>
    `,
    'tilak': `
      <div style="max-width:800px; margin:0 auto;">
        <h2 style="font-size: 2.5rem; color:var(--primary); margin-bottom:1rem;">Tilak Hall</h2>
        <p style="font-size:1.1rem; color:var(--text-muted);">The historic auditorium where inductions, alumni meets, and technical symposiums are held. A symbol of WCE's grand legacy.</p>
      </div>
    `
  };

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      modalContent.innerHTML = locationData[id] || `
        <div style="text-align:center; padding: 4rem;">
          <h2>${card.querySelector('h3').innerText}</h2>
          <p>Detailed information for this location is being updated.</p>
        </div>
      `;
      modal.style.display = 'block';
      setTimeout(() => modal.style.opacity = '1', 50);
    });
  });

  closeModal.addEventListener('click', () => {
    modal.style.opacity = '0';
    setTimeout(() => modal.style.display = 'none', 300);
  });

};



const ClubsView = () => `
  <div class="container section-py">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Club Culture @ WCE</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto; line-height: 1.8;">
        Our clubs are the heartbeat of the campus. 
        <br><br>
        <span style="display:inline-block; background:rgba(252, 185, 0, 0.2); padding: 0.5rem 1rem; border-radius:8px; border-left: 4px solid var(--secondary); color: var(--primary); font-weight:600;">
          Highlight: WCE boasts the strongest Senior-Junior bonding, creating a collaborative environment where seniors mentor juniors to achieve greatness.
        </span>
      </p>
    </div>

    <!-- Club Domains -->
    <div class="grid-3 fade-in" style="animation-delay: 0.3s; margin-top:3rem;">
      
      <!-- Tech Clubs -->
      <div class="hover-lift" style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align:center;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">💻</div>
        <h3 style="margin-bottom: 1rem; color:var(--primary);">Technical Clubs</h3>
        <p style="color:var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">WCE ACM, ACSES, SAIT, Elecsa, WLUG, PACE.</p>
        <button class="btn-secondary" style="width:100%; border-radius:20px;" onclick="alert('Navigating to official WLUG site over new tab (placeholder)')">Visit WLUG Website</button>
        <button class="btn-secondary" style="width:100%; border-radius:20px; margin-top:0.5rem;" onclick="alert('Navigating to official WCE ACM site over new tab (placeholder)')">Visit WCE ACM</button>
      </div>

      <!-- Cultural Clubs -->
      <div class="hover-lift" style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align:center;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎭</div>
        <h3 style="margin-bottom: 1rem; color:var(--primary);">Cultural & Arts</h3>
        <p style="color:var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">Art Circle, Music Club, Drama Club, Rotaract.</p>
        <div style="padding: 1rem; background: var(--bg-light); border-radius: 8px; font-size: 0.85rem; color: var(--text-dark); text-align:left;">
          <strong>Art Circle Info:</strong> A place for creatives to paint, sketch, and design the campus decor! Official website is under construction.
        </div>
      </div>

      <!-- Specialized / Non-Tech -->
      <div class="hover-lift" style="background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align:center;">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🚀</div>
        <h3 style="margin-bottom: 1rem; color:var(--primary);">Innovation & Strategy</h3>
        <p style="color:var(--text-muted); margin-bottom: 1.5rem; font-size: 0.95rem;">E-Cell, SOFTA, CESA, MESA.</p>
        <button class="btn-secondary" style="width:100%; border-radius:20px;" onclick="alert('Navigating to Official E-Cell site..')">Visit E-Cell Website</button>
      </div>

    </div>

  </div>
`;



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



const HistoryView = () => `
  <div class="container section-py">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Walchand Legacy</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto;">
        From Foundation to Excellence: A timeline of shaping engineers.
      </p>
    </div>

    <!-- Timeline Layout -->
    <div style="position:relative; max-width: 800px; margin: 4rem auto;" class="fade-in">
      
      <!-- Center Line -->
      <div style="position:absolute; left:50%; top:0; bottom:0; width:4px; background:var(--secondary); transform:translateX(-50%); border-radius:4px;"></div>

      <!-- Item 1 -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4rem; position:relative; width:100%;">
        <div style="width:45%; text-align:right; padding-right:2rem;" class="slide-up visible">
          <h3 style="color:var(--primary); font-size:1.5rem;">The Foundation</h3>
          <p style="color:var(--text-muted);">Established in 1947 by the Late Seth Walchand Hirachand, initially named New Engineering College.</p>
        </div>
        <div style="position:absolute; left:50%; width:20px; height:20px; background:white; border:4px solid var(--primary); border-radius:50%; transform:translate(-50%, 0); z-index:2;"></div>
        <div style="width:45%; padding-left:2rem; font-size:2rem; font-weight:800; color:#e2e8f0; opacity:0.5;">
          1947
        </div>
      </div>

      <!-- Item 2 -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4rem; position:relative; width:100%;">
        <div style="width:45%; text-align:right; padding-right:2rem; font-size:2rem; font-weight:800; color:#e2e8f0; opacity:0.5;">
          1955
        </div>
        <div style="position:absolute; left:50%; width:20px; height:20px; background:var(--primary); border:4px solid white; border-radius:50%; transform:translate(-50%, 0); z-index:2; box-shadow:0 0 0 4px var(--primary);"></div>
        <div style="width:45%; padding-left:2rem;" class="slide-up visible">
          <h3 style="color:var(--primary); font-size:1.5rem;">Renamed to WCE</h3>
          <p style="color:var(--text-muted);">Renamed to Walchand College of Engineering in honor of its founder. Infrastructure expanded massively.</p>
        </div>
      </div>

      <!-- Item 3 -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4rem; position:relative; width:100%;">
        <div style="width:45%; text-align:right; padding-right:2rem;" class="slide-up visible">
          <h3 style="color:var(--primary); font-size:1.5rem;">Autonomous Status</h3>
          <p style="color:var(--text-muted);">Granted academic autonomy by UGC, enabling modern curricula and cutting-edge research.</p>
        </div>
        <div style="position:absolute; left:50%; width:20px; height:20px; background:white; border:4px solid var(--primary); border-radius:50%; transform:translate(-50%, 0); z-index:2;"></div>
        <div style="width:45%; padding-left:2rem; font-size:2rem; font-weight:800; color:#e2e8f0; opacity:0.5;">
          2007
        </div>
      </div>

      <!-- Item 4 -->
      <div style="display:flex; justify-content:space-between; align-items:center; position:relative; width:100%;">
        <div style="width:45%; text-align:right; padding-right:2rem; font-size:2rem; font-weight:800; color:#e2e8f0; opacity:0.5;">
          Present
        </div>
        <div style="position:absolute; left:50%; width:24px; height:24px; background:var(--secondary); border:4px solid white; border-radius:50%; transform:translate(-50%, 0); z-index:2; box-shadow: 0 0 15px rgba(252,185,0,0.8);"></div>
        <div style="width:45%; padding-left:2rem;" class="slide-up visible">
          <h3 style="color:var(--secondary); font-size:1.5rem;">Global Excellence</h3>
          <p style="color:var(--text-muted);">One of the most sought-after institutes in India with a 95% placement record and NAAC accredited excellence.</p>
        </div>
      </div>

    </div>

  </div>
`;



const HomeView = () => `
  <!-- Sliding Logos -->
  <div class="logos-slider">
    <div class="logos-track fade-in">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft">
      <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon">
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg" alt="TCS">
      <img src="https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" alt="Infosys">
      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google">
      <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft">
    </div>
  </div>

  <div class="container py-4" style="margin-top: 2rem;">
    <div class="grid-3" style="grid-template-columns: 2fr 1fr;">
      
      <!-- Main Content Left -->
      <div class="fade-in" style="display:flex; flex-direction:column; gap:2rem;">
        
        <!-- Hero Placement Banner -->
        <div style="background: linear-gradient(135deg, var(--primary) 0%, #2874fc 100%); color: white; padding: 3rem; border-radius: 16px; position:relative; overflow:hidden;" class="hover-lift">
          <div style="position:relative; z-index:2;">
            <h1 style="color:white; font-size: 2.5rem; margin-bottom: 1rem;">Shaping Global Engineers</h1>
            <p style="font-size: 1.1rem; margin-bottom: 2rem; opacity: 0.9;">Join the legacy of innovators. 95% Placement Rate with an average package of ₹12 LPA.</p>
            <div style="display:flex; gap:1rem;">
              <button class="btn-primary" style="background: var(--secondary); color: var(--primary);">Apply Now</button>
              <button class="btn-secondary" style="border-color:white; color:white;">Virtual Tour</button>
            </div>
          </div>
          <!-- Background accent -->
          <svg style="position:absolute; right:-50px; bottom:-50px; opacity:0.1; width:300px;" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#ffffff" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,80.6,-46.1C89.4,-33.1,94,-16.5,91.8,-1.2C89.6,14.1,80.7,28.2,71.1,41.2C61.4,54.2,51,66.1,37.6,73.5C24.3,80.9,8,83.9,-7.7,85.4C-23.4,86.9,-38.5,86.9,-51.7,80.3C-64.9,73.7,-76.2,60.5,-83.4,45.5C-90.6,30.5,-93.6,13.7,-91.9,-2.4C-90.2,-18.5,-83.8,-33.8,-74.6,-47.3C-65.4,-60.8,-53.4,-72.5,-39.6,-79.8C-25.8,-87.1,-10.1,-90,5.1,-92.9C20.3,-95.8,40.6,-98.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div class="grid-2">
          <!-- Stats Cards -->
          <div class="hover-lift" style="background: white; padding: 2rem; border-radius: 16px; text-align:center; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <h2 style="font-size: 2.5rem; color: var(--secondary); margin-bottom: 0.5rem;">₹1.5 CR</h2>
            <p>Highest Off-Campus Package</p>
          </div>
          <div class="hover-lift" style="background: white; padding: 2rem; border-radius: 16px; text-align:center; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
            <h2 style="font-size: 2.5rem; color: var(--secondary); margin-bottom: 0.5rem;">300+</h2>
            <p>Recruiters Visited</p>
          </div>
        </div>

      </div>

      <!-- Right Side: LinkedIn Highlights -->
      <div class="fade-in" style="animation-delay: 0.2s; background: white; border-radius: 16px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); padding: 1.5rem; display: flex; flex-direction: column;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom: 1px solid #eee; padding-bottom: 1rem;">
          <h3 style="font-size: 1.2rem;">Trending on Campus</h3>
          <span style="background:#0077b5; color:white; padding: 3px 8px; border-radius: 4px; font-size: 0.8rem;">in Updates</span>
        </div>
        
        <div style="flex:1; overflow-y:auto; display:flex; flex-direction:column; gap:1rem;">
          <!-- Feed Item 1 -->
          <div style="display:flex; gap:1rem; align-items:flex-start;">
            <div style="width:40px; height:40px; background:var(--primary); border-radius:50%; flex-shrink:0;"></div>
            <div>
              <p style="font-size:0.9rem; font-weight:600;">WCE Placement Cell</p>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;">2h ago</p>
              <p style="font-size:0.85rem;">Huge congratulations to Rohan from IT for bagging a 45 LPA offer at Microsoft! 🚀 #WalchandPride</p>
            </div>
          </div>
          <!-- Feed Item 2 -->
          <div style="display:flex; gap:1rem; align-items:flex-start;">
            <div style="width:40px; height:40px; background:#fcb900; border-radius:50%; flex-shrink:0;"></div>
            <div>
              <p style="font-size:0.9rem; font-weight:600;">Elecsa Club</p>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;">5h ago</p>
              <p style="font-size:0.85rem;">Tech symposium starts tomorrow at Tilak Hall. Don't miss out on the drone making workshop. 🚁</p>
            </div>
          </div>
          <!-- Feed Item 3 -->
          <div style="display:flex; gap:1rem; align-items:flex-start;">
            <div style="width:40px; height:40px; background:var(--primary); border-radius:50%; flex-shrink:0;"></div>
            <div>
              <p style="font-size:0.9rem; font-weight:600;">WCE TPO</p>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.5rem;">1d ago</p>
              <p style="font-size:0.85rem;">Google has successfully concluded its recruitment drive. Thanks to the 2024 batch!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Premium Footer -->
  <footer style="background: var(--nav-bg); color: white; padding: 4rem 0 2rem 0; margin-top: 4rem;">
    <div class="container grid-4 mb-4">
      <div>
        <h3 style="color:var(--secondary); margin-bottom:1rem;">About WCE</h3>
        <p style="color:#a0aec0; font-size:0.9rem; line-height:1.6;">Established in 1947, Walchand College of Engineering is a premier institute offering excellence in technical education and research.</p>
      </div>
      <div>
        <h3 style="color:var(--secondary); margin-bottom:1rem;">Quick Links</h3>
        <ul style="list-style:none; padding:0; color:#a0aec0; font-size:0.9rem; line-height:2;">
          <li><a href="#" style="transition: color 0.2s;" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='#a0aec0'">Admissions</a></li>
          <li><a href="#" style="transition: color 0.2s;" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='#a0aec0'">Placements</a></li>
          <li><a href="#" style="transition: color 0.2s;" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='#a0aec0'">Alumni Network</a></li>
          <li><a href="#" style="transition: color 0.2s;" onmouseover="this.style.color='var(--secondary)'" onmouseout="this.style.color='#a0aec0'">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h3 style="color:var(--secondary); margin-bottom:1rem;">Contact Info</h3>
        <p style="color:#a0aec0; font-size:0.9rem; line-height:1.6; margin-bottom:0.5rem;">📍 Vishrambag, Sangli, Maharashtra 416415</p>
        <p style="color:#a0aec0; font-size:0.9rem; line-height:1.6; margin-bottom:0.5rem;">📞 +91 233 2300383</p>
        <p style="color:#a0aec0; font-size:0.9rem; line-height:1.6;">✉️ info@walchandsangli.ac.in</p>
      </div>
      <div>
        <h3 style="color:var(--secondary); margin-bottom:1rem;">Follow Us</h3>
        <div style="display:flex; gap:1rem;">
          <div style="width:35px; height:35px; background:#a0aec0; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;" class="hover-lift">in</div>
          <div style="width:35px; height:35px; background:#a0aec0; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;" class="hover-lift">tw</div>
          <div style="width:35px; height:35px; background:#a0aec0; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;" class="hover-lift">fb</div>
        </div>
      </div>
    </div>
    <div style="text-align:center; border-top:1px solid rgba(255,255,255,0.1); padding-top:2rem; color:#a0aec0; font-size:0.8rem;">
      © 2026 Walchand College of Engineering (Clone Demo). All rights reserved.
    </div>
  </footer>
`;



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





// --- ROUTER ---
// App routing and loading

// Map paths to functions that return HTML strings
const routes = {
  '/': HomeView,
  '/alumni': AlumniView,
  '/clubs': ClubsView,
  '/campus': CampusView,
  '/coders': CodersView,
  '/lostfound': LostFoundView,
  '/history': HistoryView,
};

// Simple Fallback View
const NotFoundView = () => `
  <div class="container section-py text-center">
    <h2>Page in Development</h2>
    <p class="mb-4">This section is currently being constructed with the best UI possible.</p>
    <button class="btn-primary" onclick="window.history.pushState({}, '', '/'); window.dispatchEvent(new Event('popstate'));">Go Home</button>
  </div>
`;

const root = document.getElementById('app-root');
const loading = document.getElementById('loading-screen');

// Show loading screen
loading.classList.add('active');

// Update browser history
window.history.pushState({}, path, window.location.origin + path);

// Wait small delay to simulate smooth transition and show idol
await new Promise(resolve => setTimeout(resolve, 800));

// Change view
const View = routes[path] || NotFoundView;
root.innerHTML = View();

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


// --- MAIN ---

document.addEventListener('DOMContentLoaded', () => {

  // Initial load transition override
  setTimeout(() => {
    document.getElementById('loading-screen').classList.remove('active');
  }, 1000);

  // Router override for back/forward browser buttons
  window.addEventListener('popstate', () => {
    navigateTo(window.location.pathname);
  });

  // Attach navigation events to sidebar items and logo
  document.querySelectorAll('.nav-item, .brand-section').forEach(el => {
    el.addEventListener('click', (e) => {
      // Don't trigger if it's already active to save loading time
      if (el.classList.contains('active')) return;

      const path = el.getAttribute('data-path') || '/';
      navigateTo(path);

      // Close sidebar if on mobile or after click
      closeSidebar();
    });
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


  // Chatbot Logic
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const closeChat = document.getElementById('close-chat');
  const chatSendBtn = document.getElementById('chat-send');
  const chatInput = document.getElementById('chat-input-msg');
  const chatMessages = document.getElementById('chat-messages');

  function addMessage(msg, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerText = msg;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
  });

  closeChat.addEventListener('click', () => {
    chatWindow.classList.remove('open');
  });

  const responses = [
    "Walchand College of Engineering provides a 95% placement rate!",
    "You can find the lost and found section in the sidebar menu.",
    "Our campus features a beautiful Ganpati mandir and an IT Hut.",
    "Are you looking for admissions? Visit the online services tab."
  ];

  function handleSend() {
    const val = chatInput.value.trim();
    if (val) {
      addMessage(val, 'user');
      chatInput.value = '';

      // Simulate bot typing
      setTimeout(() => {
        const randomReply = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomReply, 'bot');
      }, 600);
    }
  }

  chatSendBtn.addEventListener('click', handleSend);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // Initial Route Check
  const initialPath = window.location.pathname === '/' || window.location.pathname === '/index.html' ? '/' : window.location.pathname;
  if (initialPath !== '/') {
    navigateTo(initialPath);
  } else {
    navigateTo('/');
  }

});
