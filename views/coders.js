const CodersView = () => `
  <div class="container section-py">
    
    <div style="background: #0f172a; border-radius: 24px; padding: 4rem; color: white; text-align: center; position: relative; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5);" class="fade-in">
      
      <!-- Cyberpunk Grid Background -->
      <div style="position:absolute; top:0; left:0; width:100%; height:100%; background-image: linear-gradient(rgba(2, 3, 129, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(2, 3, 129, 0.3) 1px, transparent 1px); background-size: 30px 30px; opacity: 0.5; z-index: 1;"></div>
      
      <div style="position:relative; z-index: 2;">
        <h2 style="font-size: 4rem; font-family: 'Courier New', monospace; color: #00ffcc; text-shadow: 0 0 20px rgba(0,255,204,0.5); margin-bottom: 0.5rem; font-weight:800; text-transform:uppercase;">
          WCE Coders Arena
        </h2>
        <p style="font-size: 1.2rem; color: #94a3b8; max-width: 600px; margin: 0 auto 3rem auto;">
          The ultimate leaderboard. Updated after every contest. Exclusively for accounts linked with <span style="color:#fcb900;">@walchandsangli.ac.in</span>
        </p>

        <!-- Platform Toggle -->
        <div style="display:flex; justify-content:center; gap: 1rem; margin-bottom: 3rem;">
          <button class="btn-game active" style="background:#00ffcc; color:#0f172a;">LeetCode</button>
          <button class="btn-game" style="background:transparent; color:#00ffcc; border: 1px solid #00ffcc;">Codeforces</button>
          <button class="btn-game" style="background:transparent; color:#00ffcc; border: 1px solid #00ffcc;">CodeChef</button>
        </div>

        <!-- Leaderboard Table -->
        <div style="background: rgba(255,255,255,0.05); border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 2rem; max-width: 800px; margin: 0 auto;">
          
          <div style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; padding-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); color: #94a3b8; font-family:'Courier New', monospace;">
            <div>RANK</div>
            <div>CODER</div>
            <div style="text-align:right;">RATING / SOLVED</div>
          </div>

          <!-- Ranks -->
          <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1rem;">
            
            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: linear-gradient(90deg, rgba(252,185,0,0.2) 0%, transparent 100%); border-left: 4px solid #fcb900; padding: 1rem; align-items:center; border-radius:4px; transform: scale(1.02); transition: transform 0.2s;">
              <div style="font-size: 1.5rem; font-weight:bold; color: #fcb900;">#1</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:40px; height:40px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=Alex');"></div>
                <div>
                  <div style="font-weight:bold; font-size:1.1rem; color:white;">Rohan_Codes</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">rohan.patil@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#00ffcc; font-family:'Courier New'; text-shadow:0 0 10px rgba(0,255,204,0.5);">🌟 2415</div>
            </div>

            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: rgba(255,255,255,0.02); padding: 1rem; align-items:center; border-radius:4px;">
              <div style="font-size: 1.2rem; font-weight:bold; color: #cbd5e1;">#2</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:35px; height:35px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah');"></div>
                <div>
                  <div style="font-weight:bold; color:white;">Sneha_WCE</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">sneha.j@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#cbd5e1; font-family:'Courier New';">2240</div>
            </div>

            <div class="rank-row" style="display:grid; grid-template-columns: 50px 1fr 150px; text-align:left; background: rgba(255,255,255,0.02); padding: 1rem; align-items:center; border-radius:4px;">
              <div style="font-size: 1.2rem; font-weight:bold; color: #cd7f32;">#3</div>
              <div style="display:flex; align-items:center; gap: 1rem;">
                <div style="width:35px; height:35px; background:white; border-radius:50%; background-image:url('https://api.dicebear.com/7.x/avataaars/svg?seed=John');"></div>
                <div>
                  <div style="font-weight:bold; color:white;">Alpha_Coder</div>
                  <div style="font-size:0.8rem; color:#94a3b8;">amit.k@walchandsangli.ac.in</div>
                </div>
              </div>
              <div style="text-align:right; font-weight:bold; color:#cbd5e1; font-family:'Courier New';">2105</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
`;

CodersView.init = () => {
  const btns = document.querySelectorAll('.btn-game');
  btns.forEach(btn => {
    btn.style.padding = '0.5rem 2rem';
    btn.style.borderRadius = '30px';
    btn.style.fontWeight = 'bold';
    btn.style.textTransform = 'uppercase';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all 0.3s';

    btn.addEventListener('click', (e) => {
      btns.forEach(b => {
        b.style.background = 'transparent';
        b.style.color = '#00ffcc';
      });
      e.target.style.background = '#00ffcc';
      e.target.style.color = '#0f172a';
    });
  });
};

export default CodersView;
