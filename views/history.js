const HistoryView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size: 4rem; font-weight: 900; background: linear-gradient(135deg, #0a0b5b, #ffb800); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">The Saga of WCE</h2>
        <p style="font-size: 1.3rem; color: var(--text-muted); max-width: 800px; margin: 1rem auto; line-height:1.7;">
            Since 1947, WCE has been a sanctuary of knowledge, a witness to India's progress, and a cradle for visionary engineers. Step into our timeline of excellence.
        </p>
    </div>

    <div class="timeline-container" style="position:relative; max-width:1000px; margin: 5rem auto; padding: 2rem 0;">
        <!-- Enchanted Timeline Central Line -->
        <div style="position:absolute; top:0; bottom:0; left:50%; width:6px; background:rgba(10, 11, 91, 0.1); border-radius:10px; transform:translateX(-50%); overflow:hidden;">
            <div id="timeline-progress" style="width:100%; height:0%; background:linear-gradient(180deg, var(--primary), var(--secondary)); transition: height 1.5s ease; border-radius:10px;"></div>
        </div>

        <!-- 1947: The Inception -->
        <div class="timeline-item left fade-in hover-lift" style="display:flex; justify-content:flex-start; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--primary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(10, 11, 91, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; right:0; padding:1rem; font-size:3.5rem; color:rgba(10, 11, 91, 0.05); font-weight:900;">1947</div>
                <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1rem;">The Foundation</h3>
                <p style="color:var(--text-muted); line-height:1.7;">In the year of India's independence, "New Engineering College" was born, envisioned by courageous industrialists to fuel the nation's technical appetite.</p>
                <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Main-Building.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:200px; object-fit:cover; border-radius:15px; margin-top:1.5rem;">
            </div>
        </div>

        <!-- 1955: Seth Walchand's Legacy -->
        <div class="timeline-item right fade-in-right hover-lift" style="display:flex; justify-content:flex-end; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--secondary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(255, 184, 0, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; left:0; padding:1rem; font-size:3.5rem; color:rgba(255, 184, 0, 0.05); font-weight:900;">1955</div>
                <h3 style="color:var(--secondary); font-size:1.8rem; margin-bottom:1rem;">Renaming to WCE</h3>
                <p style="color:var(--text-muted); line-height:1.7;">A tribute toSeth Walchand Hirachand, an industrial pioneer. The college was renamed, embracing a legacy of grit and innovation.</p>
                <div style="display:flex; gap:10px; margin-top:1.5rem;">
                    <img src="https://walchandsangli.ac.in/wp-content/uploads/2023/12/Diploma-Wing.jpg?auto=format,compress&q=70" loading="lazy" style="width:100%; height:150px; object-fit:cover; border-radius:12px;">
                </div>
            </div>
        </div>

        <!-- 2007: Autonomy & Beyond -->
        <div class="timeline-item left fade-in hover-lift" style="display:flex; justify-content:flex-start; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--primary); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(10, 11, 91, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; right:0; padding:1rem; font-size:3.5rem; color:rgba(10, 11, 91, 0.05); font-weight:900;">2007</div>
                <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1rem;">The Path of Autonomy</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Achieving autonomous status by UGC, granting the freedom to craft a world-class curriculum that adapts to the modern engineering landscape.</p>
            </div>
        </div>

        <!-- 2022: Platinum Jubilee -->
        <div class="timeline-item right fade-in-right hover-lift" style="display:flex; justify-content:flex-end; align-items:center; width:100%; margin-bottom: 6rem; position:relative;">
            <div class="timeline-dot" style="position:absolute; left:50%; transform:translateX(-50%); width:30px; height:30px; background:var(--accent); border:6px solid #fff; border-radius:50%; z-index:5; box-shadow:0 0 15px rgba(0, 184, 148, 0.3);"></div>
            <div class="history-card" style="width:42%; background:white; padding:2rem; border-radius:25px; box-shadow:0 15px 40px rgba(0,0,0,0.06); position:relative; overflow:hidden;">
                <div style="position:absolute; top:0; left:0; padding:1rem; font-size:3.5rem; color:rgba(0, 184, 148, 0.05); font-weight:900;">2022</div>
                <h3 style="color:var(--accent); font-size:1.8rem; margin-bottom:1rem;">75 Years of Glory</h3>
                <p style="color:var(--text-muted); line-height:1.7;">Celebrating the Platinum Jubilee, honoring thousands of alumni whose footprints are scattered globally in top technological domains.</p>
            </div>
        </div>
    </div>
  </div>

  <style>
    .history-card { border: 1px solid rgba(0,0,0,0.05); transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
    .history-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(10,11,91,0.1); }
    .fade-in-right { animation: fadeInRight 1s ease both; }
    @keyframes fadeInRight {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
    }
  </style>
`;

HistoryView.init = () => {
    // Scroll handling for timeline progress
    window.addEventListener('scroll', () => {
        const progress = document.getElementById('timeline-progress');
        if (progress) {
            const val = Math.min((window.scrollY / 2000) * 100, 100);
            progress.style.height = val + '%';
        }
    });
};

export default HistoryView;
