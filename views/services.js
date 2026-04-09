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
export default ServicesView;
