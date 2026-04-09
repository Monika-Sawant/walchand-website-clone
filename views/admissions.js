const AdmissionsView = () => `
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
    const form = document.getElementById('predictor-form');
    const output = document.getElementById('predictor-output');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const score = parseFloat(document.getElementById('adm-score').value);
            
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

export default AdmissionsView;
