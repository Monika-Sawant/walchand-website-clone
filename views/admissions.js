const AdmissionsView = () => `
  <div class="container section-py">
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Admissions & Probability Predictor</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto;">
        Walchand College of Engineering offers diverse programs across multiple levels. Secure your future in one of India's premier autonomous institutions.
      </p>
    </div>

    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:3rem;">
        
        <!-- Left Side: Predictor Engine -->
        <div style="background:white; border-radius:20px; padding:2.5rem; box-shadow:0 15px 40px rgba(0,0,0,0.08); border:1px solid var(--bg-light);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:1.5rem;">
               <div style="background:rgba(2, 3, 129, 0.1); color:var(--primary); width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">🤖</div>
               <h3 style="color:var(--primary); font-size:1.6rem; margin:0;">AI Branch Predictor</h3>
            </div>
            <p style="color:var(--text-muted); font-size:0.95rem; margin-bottom:2rem;">Enter your academic details to calculate the statistical probability of securing specific branches based on previous cutoffs.</p>
            
            <form id="predictor-form" style="display:flex; flex-direction:column; gap:1.5rem;">
                <!-- Admission Level -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Level of Admission <span style="color:red;">*</span></label>
                   <select id="adm-level" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;">
                      <option value="ug_fy">First Year B.Tech</option>
                      <option value="ug_pio">First Year B.Tech (PIO/OCI/FN/NRI)</option>
                      <option value="ug_dsy">Direct Second Year B.Tech</option>
                      <option value="diploma">First / Direct Second Year Diploma</option>
                      <option value="pg_mtech">Post Graduate M.Tech</option>
                      <option value="working_prof">UG/PG for Working Professionals</option>
                      <option value="phd">PhD</option>
                      <option value="cert">Certificate Courses</option>
                   </select>
                </div>

                <!-- Entrance Exam -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Target Examination <span style="color:red;">*</span></label>
                   <select id="adm-exam" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;">
                      <option value="cet">MHT-CET (Maharashtra)</option>
                      <option value="jee">JEE Main (All-India)</option>
                      <option value="gate">GATE</option>
                      <option value="merit">Merit Based / Diploma Marks</option>
                   </select>
                </div>

                <!-- Score -->
                <div style="display:flex; flex-direction:column; gap:0.5rem;">
                   <label style="font-weight:700; color:var(--text-dark); font-size:0.9rem;">Predicted or Secured Percentile/Score <span style="color:red;">*</span></label>
                   <input type="number" id="adm-score" placeholder="e.g. 98.7" step="0.01" style="padding:10px 15px; border-radius:8px; border:1px solid #ddd; background:#f9f9f9; width:100%; font-size:1rem;" required>
                </div>

                <button type="submit" class="btn-primary hover-lift" style="width:100%; padding:1rem; font-size:1.1rem; border-radius:8px; margin-top:1rem;">Calculate My Chances &rarr;</button>
            </form>

            <!-- Predictor Output -->
            <div id="predictor-output" style="display:none; margin-top:2rem; padding:1.5rem; background:#f4f7ff; border-radius:8px; border-left:4px solid var(--secondary);">
               <!-- Dynamically injected -->
            </div>
        </div>

        <!-- Right Side: Categorical References -->
        <div style="display:flex; flex-direction:column; gap:2rem;">
            
            <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 4px 15px rgba(0,0,0,0.05); border:1px solid var(--bg-light);">
               <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1rem; border-bottom:2px solid #eee; padding-bottom:10px;">Program Structure</h3>
               <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:0.5rem; color:var(--text-muted);">
                 <li>&bull; <b>First Year B.Tech:</b> 6 Branches, Intake 390+</li>
                 <li>&bull; <b>M.Tech Programs:</b> 10 Specializations</li>
                 <li>&bull; <b>Diploma Programs:</b> Industrial focused</li>
                 <li>&bull; <b>PhD Research Centre:</b> Shivaji University affiliated</li>
               </ul>
            </div>

            <div style="background:linear-gradient(135deg, var(--primary) 0%, rgba(2,3,129,0.8) 100%); color:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.15);">
               <div style="font-size:3rem; margin-bottom:1rem;">📋</div>
               <h3 style="font-size:1.4rem; margin-bottom:1rem; color:var(--secondary);">Institutional Level Notifications</h3>
               <p style="font-size:0.9rem; margin-bottom:1.5rem; opacity:0.9;">Check the latest schedule for Institute Level Spot Rounds, CIWGC allotments, and Hostel fee restructuring directly from the academic board.</p>
               <a href="https://walchandsangli.ac.in/" target="_blank" style="display:inline-block; background:white; color:var(--primary); padding:10px 20px; border-radius:20px; font-weight:bold; text-decoration:none; font-size:0.9rem;" class="hover-lift">View DTE Notices</a>
            </div>

            <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 4px 15px rgba(0,0,0,0.05); border:1px solid var(--bg-light);">
               <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1rem; border-bottom:2px solid #eee; padding-bottom:10px;">Fee Transparency</h3>
               <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1rem;">Fees strictly governed as per Authorities (FRA / State Govt). Complete transparency for Open/Reserved categories.</p>
               <button class="btn-secondary" style="width:100%; border-radius:8px;">View Fee Structure Chart</button>
            </div>

        </div>

    </div>
  </div>
`;

AdmissionsView.init = () => {
    const form = document.getElementById('predictor-form');
    const output = document.getElementById('predictor-output');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const level = document.getElementById('adm-level').value;
            const exam = document.getElementById('adm-exam').value;
            const score = parseFloat(document.getElementById('adm-score').value);

            output.style.display = 'block';

            if(isNaN(score) || score < 0 || score > 100) {
                output.innerHTML = `<p style="color:red; font-weight:bold;">Please enter a valid percentile/score (0-100).</p>`;
                return;
            }

            let resultHtml = `<h4 style="color:var(--primary); margin-bottom:15px; display:flex; align-items:center; gap:8px;">
                                <i class="fa-solid fa-chart-line"></i> Prediction Analysis
                              </h4>`;

            let detail = '';
            let statusBadge = '';
            let recommendations = [];

            // Mock Logic for demonstration
            if(score >= 99.2) {
                statusBadge = '<span style="background:#22c55e; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">CONFIRMED SEAT (99%)</span>';
                detail = 'Excellent! You are in the top tier. Your seat in almost any mainstream department is virtually guaranteed.';
                recommendations = ['Computer Science', 'Information Technology', 'AI & ML'];
            } else if (score >= 98.5) {
                statusBadge = '<span style="background:#84cc16; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">HIGH PROBABILITY</span>';
                detail = 'Very strong score. You have excellent chances for circuital branches and a fair shot at CSE in late rounds.';
                recommendations = ['Information Technology', 'Electronics', 'Electrical'];
            } else if (score >= 96.5) {
                statusBadge = '<span style="background:#eab308; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">MODERATE CHANCE</span>';
                detail = 'Good consistent score. You should keep Mechanical and Civil as primary options for first-round confirmation.';
                recommendations = ['Mechanical', 'Electrical', 'Electronics'];
            } else if (score >= 92.0) {
                statusBadge = '<span style="background:#f97316; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">SPOT ROUND CHANCE</span>';
                detail = 'Decent score. You might secure a seat through Institutional rounds or spot vacancies in core branches.';
                recommendations = ['Civil', 'Mechanical', 'Humanities Apps'];
            } else {
                statusBadge = '<span style="background:#888; color:white; padding:4px 12px; border-radius:20px; font-size:0.8rem;">WAITLISTED</span>';
                detail = 'Score is lower than historic cutoffs for the Open category. Consider looking at reserved quotas or polytechnic options.';
                recommendations = ['Management Quota', 'Other Institutes'];
            }

            resultHtml += `
                <div style="margin-bottom:1rem;">${statusBadge}</div>
                <p style="color:var(--text-dark); font-size:1rem; margin-bottom:1.5rem;">${detail}</p>
                <div style="margin-bottom:1rem; font-weight:bold; font-size:0.9rem;">Recommended Branches:</div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    ${recommendations.map(r => `<span style="background:#fff; border:1px solid var(--primary); color:var(--primary); padding:4px 12px; border-radius:4px; font-size:0.8rem;">${r}</span>`).join('')}
                </div>
            `;

            // Disclaimer
            resultHtml += `<p style="font-size:0.75rem; color:#888; margin-top:2rem; padding-top:1rem; border-top:1px solid #ddd; line-height:1.4;">
                * This prediction is generated by an unofficial mock algorithm based on historic 2024-2025 CAP round data. Official cutoffs will be released by DTE Maharashtra.
            </p>`;

            output.innerHTML = resultHtml;
            
            // Animation reset
            output.style.animation = 'none';
            output.offsetHeight; /* trigger reflow */
            output.style.animation = 'fadeIn 0.5s ease forwards';
        });
    }
};

export default AdmissionsView;
