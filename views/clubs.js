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

export default ClubsView;
