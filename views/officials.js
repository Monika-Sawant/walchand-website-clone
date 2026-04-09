const OfficialsView = () => `
  <div class="container section-py">
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(252, 185, 0, 0.2); color: var(--secondary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Institutional Boards
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Administrative Cells & Boards</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 0 auto;">
        Walchand College ensures holistic growth through specialized development cells, heavy research funding, and industrial training partnerships.
      </p>
    </div>

    <!-- 1: Career Development Cell -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; margin-bottom:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           💼 Career Development Cell (CDC)
        </h2>
        
        <div class="grid-4" style="gap:1rem;">
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Overview</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Career Counselling</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Placements</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Internship</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Higher Education</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Industry Partnerships</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Trainings</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; background:var(--bg-light); border-radius:8px; border-left:4px solid var(--primary); font-weight:600;">Entrepreneurship</div>
        </div>
    </div>

    <!-- 2: Innovation & Incubation (IIE) -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; margin-bottom:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted); animation-delay:0.1s;">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           🚀 Innovation, Incubation & Enterprise (IIE)
        </h2>
        <p style="color:var(--text-muted); margin-bottom:2rem; line-height:1.7;">
            The IIE Cell at WCE acts as an umbrella for nurturing entrepreneurship. Through the <b>Walchand Entrepreneurship and Incubation Centre (WEIC)</b>, we provide physical workspace, seed funding advice, and mentorship from a vast alumni network. Our mission is to transform students from job seekers to job creators.
        </p>
        
        <div class="grid-3" style="gap:1rem;">
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>IIE Cell Overview</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>Incubation and WEIC</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center;"><b>Alumni Engagement</b></div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Distinguished Alumni</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Alumni Meets</div>
           <div class="hover-lift cursor-pointer" style="padding:1rem; border:1px solid #ddd; border-radius:8px; text-align:center; background:linear-gradient(45deg, var(--bg-light), white);">Alumni Network Database</div>
        </div>
    </div>

    <!-- 3: R&D Grid -->
    <div class="fade-in" style="background:white; border-radius:16px; padding:2.5rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted); animation-delay:0.2s;">
        <h2 style="color:var(--primary); font-size:1.8rem; border-bottom:2px solid var(--secondary); padding-bottom:10px; margin-bottom:1.5rem; display:flex; align-items:center; gap:10px;">
           🔬 Research & Development (R&D) Cell
        </h2>
        <p style="color:var(--text-muted); margin-bottom:2rem; line-height:1.7;">
            WCE is a major hub for technical research in Western Maharashtra. The R&D cell facilitates faculty and student publications, manages patents, and secures substantial government grants. With a focus on <b>Industrial Testing and Consultancy</b>, we bridge the gap between theoretical research and industrial utility.
        </p>
        
        <div class="grid-3" style="gap:2rem;">
            
           <!-- Academic Research -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Academic Research</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">IPR Cell</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Institute Research Indicators</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Scientific Indexing Performance</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Industrial Testing & Consultancy</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Faculty & Student Publications</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Patents Database</a></li>
              </ul>
           </div>

           <!-- Projects & Grants -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Projects and Grants</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Sponsored Research</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Government Projects & Grants Received</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">National Air Monitoring Program</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">DST funded Heavy Structures Lab</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Industry Sponsored Projects</a></li>
              </ul>
           </div>

           <!-- Labs & Funding -->
           <div>
              <h4 style="color:var(--text-dark); margin-bottom:1rem; display:flex; align-items:center; gap:5px;"><span style="color:var(--secondary);">▶</span> Centre of Excellences / Funds</h4>
              <ul style="list-style:none; padding:0; display:flex; flex-direction:column; gap:8px;">
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">NSM Nodal Centre for HPC & AI Setup</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">RGSTC-MSME Internship Prog</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Rubiscape Centre of Excellence</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Dassault Product Innovation Lab</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Siemens Automation & Drives</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Seth Gulabchand Research (SGRF)</a></li>
                 <li><a href="#" style="color:var(--primary); text-decoration:none;" class="hover-lift d-block">Sakal Research Fund (SRF)</a></li>
              </ul>
           </div>

        </div>
    </div>
  </div>
`;

OfficialsView.init = () => { };

export default OfficialsView;
