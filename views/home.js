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

export default HomeView;
