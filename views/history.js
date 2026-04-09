const HistoryView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size: 4.5rem; font-weight: 900; background: linear-gradient(135deg, #0a0b5b, #ffb800); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing:-2px;">The WCE Legacy</h2>
        <p style="font-size: 1.4rem; color: var(--text-muted); max-width: 850px; margin: 1.5rem auto; line-height:1.8;">
            Step through nearly eight decades of pioneering excellence. From the vision of 1947 to the global innovation hub of today.
        </p>
    </div>

    <!-- Timeline Wrapper -->
    <div style="position:relative; max-width:1100px; margin: 6rem auto; padding: 0 20px;">
        
        <!-- Central Line -->
        <div style="position:absolute; left:50%; transform:translateX(-50%); width:4px; height:100%; background:rgba(0,0,51,0.1); border-radius:10px;">
            <div id="prog-line" style="width:100%; height:0; background:var(--primary); transition:height 0.1s linear;"></div>
        </div>

        <!-- 1947 -->
        <div class="timeline-row left fade-in">
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge">1947</span>
                <h3>The Inception</h3>
                <p>Founded by Dhondumama Sathe as "New Engineering College" in the historic year of Indian Independence. Starting with Civil Engineering, it laid the foundation for technical prowess in Maharashtra.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Main-Building.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
            <div class="timeline-dot"></div>
        </div>

        <!-- 1955 -->
        <div class="timeline-row right fade-in">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge" style="background:var(--secondary);">1955</span>
                <h3>Walchand Hirachand Legacy</h3>
                <p>Renamed to "Walchand College of Engineering" in honor of the industrial pioneer Seth Walchand Hirachand. This marked the beginning of a deep industry-academia synergy that defines us today.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Diploma-Wing.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
        </div>

        <!-- 2007 -->
        <div class="timeline-row left fade-in">
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge">2007</span>
                <h3>UGC Autonomy</h3>
                <p>WCE became one of the first institutes in the state to be granted autonomous status by the University Grants Commission, empowering it to design futuristic, industry-aligned curricula.</p>
            </div>
            <div class="timeline-dot"></div>
        </div>

        <!-- 2022 -->
        <div class="timeline-row right fade-in">
            <div class="timeline-dot"></div>
            <div class="timeline-card glass-effect hover-lift">
                <span class="year-badge" style="background:#2ecc71;">2022</span>
                <h3>Platinum Jubilee</h3>
                <p>Celebrating 75 years of transforming lives. WCE stands tall with NIRF rankings, NAAC A+ accreditation, and a global network of 30,000+ alumni leading tech giants.</p>
                <div style="background:var(--primary); color:white; padding:1rem; border-radius:12px; margin-top:1rem; font-size:0.9rem;">
                    "75 Years of Grit, Glory, and Growth."
                </div>
            </div>
        </div>
    </div>
  </div>

  <style>
    .timeline-row { display: flex; width: 100%; justify-content: space-between; align-items: center; margin-bottom: 5rem; position: relative; }
    .timeline-row.left { justify-content: flex-start; }
    .timeline-row.right { justify-content: flex-end; }
    
    .timeline-card { width: 44%; padding: 2.5rem; border-radius: 30px; position: relative; border: 1px solid rgba(0,0,0,0.05); }
    .year-badge { position: absolute; top: -15px; padding: 6px 20px; border-radius: 20px; background: var(--primary); color: white; font-weight: 800; font-size: 1.1rem; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
    
    .timeline-dot { position: absolute; left: 50%; width: 24px; height: 24px; background: white; border: 5px solid var(--primary); border-radius: 50%; transform: translateX(-50%); z-index: 10; box-shadow: 0 0 15px rgba(0,0,0,0.1); }
    
    .timeline-row.right .year-badge { right: 2rem; left: auto; }
    .timeline-row.left .year-badge { left: 2rem; }

    @media (max-width: 768px) {
        .timeline-card { width: 85%; }
        .timeline-dot { left: 0; }
        .timeline-row { justify-content: flex-end; }
        .timeline-row.left { justify-content: flex-end; }
    }
  </style>
`;

HistoryView.init = () => {
    const prog = document.getElementById('prog-line');
    window.addEventListener('scroll', () => {
        if(!prog) return;
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        prog.style.height = scrolled + '%';
    });
};

export default HistoryView;
