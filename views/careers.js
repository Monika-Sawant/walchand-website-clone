const CareersView = () => `
  <div class="container section-py">
    <!-- Header -->
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(252, 185, 0, 0.2); color: var(--secondary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Career Development Cell
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Placement & Career Overview</h2>
      <p style="font-size: 1.2rem; color: var(--text-muted); max-width: 900px; margin: 0 auto; line-height:1.6;">
        WCE maintains a legacy of near 100% placement trajectories for core branches. Driven by the Career Development Cell (CDC), our students go on to redefine product infrastructure globally.
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid-3 fade-in" style="animation-delay:0.1s; margin-bottom:4rem;">
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">₹1.5 CR</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Highest Package</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Global Tech Tier-1</p>
       </div>
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">12.5 LPA</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Average Package</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Across all IT/Non-IT clusters</p>
       </div>
       <div style="background:linear-gradient(135deg, var(--bg-light) 0%, white 100%); padding:2rem; border-radius:16px; border:1px solid var(--border-muted); text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
          <div style="font-size:3rem; margin-bottom:0.5rem; color:var(--secondary);">150+</div>
          <h4 style="color:var(--text-dark); margin-bottom:0.2rem;">Global Recruiters</h4>
          <p style="color:var(--text-muted); font-size:0.85rem;">Visiting campus annually</p>
       </div>
    </div>

    <!-- Chart Visualizations -->
    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:3rem; margin-bottom:4rem;">
        
        <!-- Pie Chart -->
        <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
            <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1.5rem; text-align:center;">Department Wise Placement Offers</h3>
            <div style="position:relative; width:100%; max-width:400px; margin:0 auto;">
                <canvas id="placementPieChart"></canvas>
            </div>
            <p style="text-align:center; color:var(--text-muted); font-size:0.85rem; margin-top:1.5rem;">Note: Excludes students pursuing purely Higher Education & Entrepreneurship.</p>
        </div>

        <!-- Bar Graph -->
        <div style="background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid var(--border-muted);">
            <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:1.5rem; text-align:center;">Average Package Trajectory (LPA)</h3>
            <div style="position:relative; width:100%; height:300px;">
                <canvas id="packageBarChart"></canvas>
            </div>
        </div>

    </div>

    <!-- Bottom CDC Breakdown -->
    <div class="fade-in" style="background:linear-gradient(to right, rgba(2,3,129,0.05), transparent); border-left:4px solid var(--primary); padding:2rem; border-radius:8px; margin-bottom:4rem;">
       <h3 style="color:var(--primary); margin-bottom:1rem;">The CDC Architecture</h3>
       <p style="color:var(--text-dark); line-height:1.6;">
          Our Career Development Cell operates in multiple phases ensuring every pre-final year student acquires robust industrial training algorithms. The Cell functions distinctly into: <b>Internship Tracking</b> (allowing students 6-Months industrial stints), <b>Higher Education Prep</b> (facilitating GATE/GRE environments), and immense <b>Corporate Trainings</b> focusing on aptitude, coding culture, and deep emotional intelligence algorithms.
       </p>
    </div>

    <!-- Recruiters Section (Requested 30+ Brands) -->
    <div class="fade-in" style="margin-top:2rem;">
        <h3 style="text-align:center; margin-bottom:2rem; color:var(--primary); font-size:1.8rem;">Global Recruiting Partners</h3>
        <div class="recruiters-scroller" style="overflow:hidden; white-space:nowrap; padding:20px 0; background:white; border-radius:20px; box-shadow:0 5px 15px rgba(0,0,0,0.05);">
            <div class="recruiters-track" style="display:inline-block; animation: scroll 60s linear infinite;">
                <!-- 30+ Brands - Each repeated for seamless loop -->
                ${['google', 'amazon', 'microsoft', 'nvidia', 'goldmansachs', 'hsbc', 'ibm', 'servicenow', 'seagate', 'deloitte', 'accenture', 'tata', 'wipro', 'infosys', 'salesforce', 'schneiderelectric', 'siemens', 'cadence', 'adani', 'pubmatic', 'snowflake', 'veritas', 'citibank', 'whirlpool', 'bajaj', 'mahindra', 'jll', 'bentley', 'semtech', 'druva'].map(brand => `
                    <div style="display:inline-flex; align-items:center; justify-content:center; width:150px; height:80px; margin:0 25px; vertical-align:middle;">
                        <img src="https://cdn.simpleicons.org/${brand}" style="max-width:100%; max-height:40px; filter: grayscale(1) opacity(0.6); transition: all 0.3s;" onmouseover="this.style.filter='grayscale(0) opacity(1)'; this.style.transform='scale(1.1)';" onmouseout="this.style.filter='grayscale(1) opacity(0.6)'; this.style.transform='scale(1)';">
                    </div>
                `).join('')}
                <!-- Duplicate for seamless loop -->
                ${['google', 'amazon', 'microsoft', 'nvidia', 'goldmansachs', 'hsbc', 'ibm', 'servicenow', 'seagate', 'deloitte', 'accenture', 'tata', 'wipro', 'infosys', 'salesforce', 'schneiderelectric', 'siemens', 'cadence', 'adani', 'pubmatic', 'snowflake', 'veritas', 'citibank', 'whirlpool', 'bajaj', 'mahindra', 'jll', 'bentley', 'semtech', 'druva'].map(brand => `
                    <div style="display:inline-flex; align-items:center; justify-content:center; width:150px; height:80px; margin:0 25px; vertical-align:middle;">
                        <img src="https://cdn.simpleicons.org/${brand}" style="max-width:100%; max-height:40px; filter: grayscale(1) opacity(0.6);">
                    </div>
                `).join('')}
            </div>
        </div>
    </div>

    <style>
        @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
    </style>

  </div>
`;

CareersView.init = () => {
    // We are sure Chart JS is appended in index.html
    const pieCanvas = document.getElementById('placementPieChart');
    const barCanvas = document.getElementById('packageBarChart');

    if (pieCanvas && window.Chart) {
        new Chart(pieCanvas, {
            type: 'doughnut',
            data: {
                labels: ['CSE', 'IT', 'Electronics', 'Electrical', 'Mechanical', 'Civil'],
                datasets: [{
                    data: [130, 75, 70, 55, 60, 45],
                    backgroundColor: [
                        '#020381',  // Primary Deep Blue
                        '#FCB900',  // Secondary Gold
                        '#2A9D8F',
                        '#E76F51',
                        '#F4A261',
                        '#264653'
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    if (barCanvas && window.Chart) {
        new Chart(barCanvas, {
            type: 'bar',
            data: {
                labels: ['CSE', 'IT', 'Electronics', 'Electrical', 'Mechanical', 'Civil', 'R&A', 'AI/ML'],
                datasets: [{
                    label: 'Avg Package (LPA)',
                    data: [18.2, 16.5, 12.8, 9.4, 8.8, 7.2, 11.5, 14.8],
                    backgroundColor: '#020381',
                    borderRadius: 8
                }, {
                    label: 'Highest (LPA)',
                    data: [52.0, 48.0, 32.0, 24.0, 18.0, 15.0, 28.0, 35.0],
                    backgroundColor: '#FCB900',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'LPA (In Lakhs)' } }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
    }
};

export default CareersView;
