const AdministrationView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
      <h2 style="font-size: 3.5rem; font-weight: 800; background: linear-gradient(90deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Leadership & Governance</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 800px; margin: 1rem auto;">
        Guided by visionary leadership and a legacy of excellence, WCE continues to scale new heights in technical education.
      </p>
    </div>

    <!-- Chairman Section -->
    <div class="glass-effect hover-lift fade-in" style="display:flex; align-items:center; gap:3rem; padding:3rem; border-radius:30px; margin-bottom:4rem; border:1px solid rgba(255,255,255,0.4);">
      <div style="flex:1;">
        <div style="position:relative; display:inline-block;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Ajit-Gulabchand-3.jpg" alt="Shri. Ajit Gulabchand" style="width:300px; height:400px; object-fit:cover; border-radius:20px; box-shadow: 20px 20px 0 var(--secondary);">
            <div style="position:absolute; bottom:-20px; right:-20px; background:var(--primary); color:white; padding:15px 25px; border-radius:15px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.2);">Chairman</div>
        </div>
      </div>
      <div style="flex:2;">
        <h3 style="font-size:2.4rem; color:var(--primary); margin-bottom:0.5rem; font-weight:800;">Shri. Ajit Gulabchand</h3>
        <h4 style="color:var(--text-muted); margin-bottom:1.5rem; font-weight:400; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">Chairman, Administrative Council</h4>
        <p style="color:var(--text-dark); line-height:1.8; font-size:1.05rem; margin-bottom:1.5rem;">
           Shri. Ajit Gulabchand is the visionary Chairman of the Administrative Council of WCE Sangli. As the Chairman and Managing Director of HCC, he has been a pillar of Indian infrastructure development. 
           His leadership has transformed WCE into a center of excellence, fostering innovation and industry-ready talent.
        </p>
        <div style="display:flex; gap:1.5rem;">
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">40+</b><p style="font-size:0.8rem; color:var(--text-muted);">Years Experience</p></div>
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">Global</b><p style="font-size:0.8rem; color:var(--text-muted);">Business Icon</p></div>
           <div style="text-align:center;"><b style="font-size:1.5rem; color:var(--primary);">Visionary</b><p style="font-size:0.8rem; color:var(--text-muted);">Leader</p></div>
        </div>
      </div>
    </div>

    <!-- Director Section -->
    <div class="glass-effect hover-lift fade-in" style="display:flex; align-items:center; gap:3rem; padding:3rem; border-radius:30px; margin-bottom:4rem; border:1px solid rgba(255,255,255,0.4); flex-direction:row-reverse;">
      <div style="flex:1;">
        <div style="position:relative; display:inline-block;">
            <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Director-PKB.jpg" alt="Dr. Surendra Singh Rathod" style="width:300px; height:400px; object-fit:cover; border-radius:20px; box-shadow: -20px 20px 0 var(--primary);">
            <div style="position:absolute; bottom:-20px; left:-20px; background:var(--secondary); color:var(--primary); padding:15px 25px; border-radius:15px; font-weight:bold; box-shadow:0 10px 20px rgba(0,0,0,0.2);">Director</div>
        </div>
      </div>
      <div style="flex:2;">
        <h3 style="font-size:2.4rem; color:var(--primary); margin-bottom:0.5rem; font-weight:800;">Dr. Surendra Singh Rathod</h3>
        <h4 style="color:var(--text-muted); margin-bottom:1.5rem; font-weight:400; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">Director, WCE Sangli</h4>
        <p style="color:var(--text-dark); line-height:1.8; font-size:1.05rem; margin-bottom:1.5rem;">
           A distinguished academician and administrator, Dr. Rathod brings decades of expertise in technical education. His focus on research-driven learning and community impact ensures that WCE students are equipped for the challenges of the 21st century.
        </p>
        <blockquote style="font-style:italic; border-left:4px solid var(--secondary); padding-left:1.5rem; color:var(--text-muted); font-size:1.1rem; margin-bottom:1.5rem;">
          "Our mission is to empower youth through high-quality technical education and provide an environment conducive to holistic development."
        </blockquote>
      </div>
    </div>

    <!-- Administrative Cells & Deans -->
    <div style="margin-top:5rem; background:rgba(255,255,255,0.5); padding:4rem; border-radius:40px;">
       <h2 style="text-align:center; margin-bottom:3rem; font-size:2.5rem; color:var(--primary);">Administrative Cells & Deans</h2>
       <div class="grid-3" style="gap:25px;">
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean Academics</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. A. K. Kokane</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean R&D</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. A. J. Umbarkar</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean Student Activities</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. M. M. Khot</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">TPO & Dean CR</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. Smt. M. A. Shah</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Registrar</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. S. G. Tamhankar</p>
          </div>
          <div class="glass-effect hover-lift" style="padding:1.5rem; border-radius:15px; text-align:center;">
             <h4 style="color:var(--primary);">Dean QA / IQAC</h4>
             <p style="font-size:0.9rem; color:var(--text-muted);">Dr. Smt. A. A. Agashe</p>
          </div>
       </div>
    </div>

    <!-- Council Members Grid -->
    <div style="margin-top:5rem;">
       <h2 style="text-align:center; margin-bottom:3rem; font-size:2.5rem; color:var(--primary);">Administrative Council</h2>
       <div class="grid-3" style="gap:25px;">
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--secondary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Ajit Gulabchand</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Chairman</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--primary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Dr. Surendra Singh Rathod</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Director</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05); border-bottom:5px solid var(--secondary);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Chakor L. Gandhi</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (MTE Society)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Justice (Retd.) V.C. Daga</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Walchand Trust)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Shri. Rajas R. Dosher</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Walchand Trust)</p>
          </div>
          <div class="hover-lift" style="background:white; padding:2rem; border-radius:20px; text-align:center; box-shadow:0 10px 25px rgba(0,0,0,0.05);">
             <h4 style="font-size:1.2rem; color:var(--primary); margin-bottom:0.5rem;">Dr. H. P. Sudarsanam</h4>
             <p style="color:var(--text-muted); font-size:0.9rem;">Council Member (Nominated by Shivaji University)</p>
          </div>
       </div>
    </div>
  </div>
`;

AdministrationView.init = () => {};
export default AdministrationView;
