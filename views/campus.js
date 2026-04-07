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

export default CampusView;
