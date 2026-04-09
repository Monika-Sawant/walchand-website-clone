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
export default SportsView;
