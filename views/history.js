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

export default HistoryView;
