const academicsData = [
  { id: 'civil', name: 'Civil Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Civil-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-civil-engineering/overview-ce/', desc: 'The bedrock of infrastructure studies since 1947. Specializes in structural, environmental, and geotech excellence.' },
  { id: 'mech', name: 'Mechanical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Mechanical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-mechanical-engineering/', desc: 'Driving innovation in automotive, robotics, and thermal sciences with advanced tool rooms and design labs.' },
  { id: 'elec', name: 'Electrical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electrical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electrical-engineering/', desc: 'Powering the future through core electrical research, smart grids, and renewable energy integration.' },
  { id: 'eln', name: 'Electronics Engineering', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electronics-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electronics-engineering/', desc: 'Pioneering in VLSI, embedded systems, and telecommunications for the digital age.' },
  { id: 'cse', name: 'Computer Science & Engg', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/CSE.jpg', link: 'https://walchandsangli.ac.in/department-of-computer-science-and-engineering/', desc: 'The hub of software innovation, competitive coding, and high-tier placements in global giants.' },
  { id: 'it', name: 'Information Technology', est: 2001, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/IT.jpg', link: 'https://walchandsangli.ac.in/department-of-information-technology/', desc: 'Focusing on cloud computing, cybersecurity, and data science for the evolving software landscape.' },
  { id: 'aiml', name: 'AI & Machine Learning', est: 2021, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/AIML.jpg', link: 'https://walchandsangli.ac.in/department-of-artificial-intelligence/', desc: 'Nurturing future AI architects through deep learning and intelligent systems research.' },
  { id: 'robotics', name: 'Robotics & Automation', est: 2020, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Robotics.jpg', link: 'https://walchandsangli.ac.in/department-of-robotics-and-automation/', desc: 'Bridging the gap between manual and machine through advanced automation protocols.' }
];

const AcademicsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size:3.5rem; font-weight:800; color:var(--primary);">Academic Departments</h2>
        <p style="font-size:1.2rem; color:var(--text-muted); max-width:800px; margin:0 auto;">
            Our academic portfolio spans core, circuit, and futuristic engineering disciplines, each boasting NABL accredited labs and a legacy of research.
        </p>
    </div>

    <div class="grid-3">
        ${academicsData.map(dept => `
            <a href="${dept.link}" target="_blank" class="hover-lift glass-effect" style="display:block; border-radius:25px; overflow:hidden; border:1px solid rgba(0,0,0,0.05); text-decoration:none;">
                <div style="height:220px; overflow:hidden; position:relative;">
                    <img src="${dept.img}?auto=format,compress&w=600&q=70" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400'" style="width:100%; height:100%; object-fit:cover;">
                    <span style="position:absolute; bottom:15px; left:15px; background:var(--secondary); color:var(--primary); padding:5px 15px; border-radius:10px; font-weight:bold; font-size:0.8rem;">Estd: ${dept.est}</span>
                </div>
                <div style="padding:1.5rem;">
                    <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.75rem;">${dept.name}</h3>
                    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">${dept.desc}</p>
                    <div style="margin-top:1rem; color:var(--primary); font-weight:bold; display:flex; align-items:center; gap:8px;">
                        Explore Portal <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            </a>
        `).join('')}
    </div>

    <!-- Programmes & Intake Capacity Table -->
    <div class="fade-in" style="margin-top:6rem;">
        <div class="text-center mb-5">
            <h2 style="font-size:2.5rem; color:var(--primary);">Programmes & Intake Capacity</h2>
            <p style="color:var(--text-muted);">Current capacity for UG and PG programs as per AICTE/DTE norms.</p>
        </div>
        
        <div class="glass-effect" style="border-radius:20px; overflow:hidden; border:1px solid rgba(0,0,0,0.05);">
            <table style="width:100%; border-collapse: collapse; text-align:left;">
                <thead>
                    <tr style="background:var(--primary); color:white;">
                        <th style="padding:1.5rem;">Department / Discipline</th>
                        <th style="padding:1.5rem;">UG (B.Tech)</th>
                        <th style="padding:1.5rem;">PG (M.Tech)</th>
                        <th style="padding:1.5rem;">Diploma</th>
                        <th style="padding:1.5rem;">PhD</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Civil Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">30 (2 Specs)</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Mechanical Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">36 (2 Specs)</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Electrical Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">18</td>
                        <td style="padding:1.2rem;">40</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Electronics Engineering</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">18</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
                        <td style="padding:1.2rem;"><b>Computer Science & Engg</b></td>
                        <td style="padding:1.2rem;">120</td>
                        <td style="padding:1.2rem;">30</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(0,0,0,0.05); background:rgba(0,0,0,0.02);">
                        <td style="padding:1.2rem;"><b>Information Technology</b></td>
                        <td style="padding:1.2rem;">60</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">Available</td>
                    </tr>
                    <tr>
                        <td style="padding:1.2rem;"><b>Futuristic (AIML/Robotics)</b></td>
                        <td style="padding:1.2rem;">60+</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                        <td style="padding:1.2rem;">-</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p style="margin-top:1.5rem; color:var(--text-muted); font-size:0.85rem; text-align:center;">
            * All UG programs are NBA Accredited. M.Tech intake varies by specialization year.
        </p>
    </div>

    <!-- Additional Programs -->
    <div style="margin-top:6rem; border-top:1px solid var(--border-muted); padding-top:4rem;">
        <div class="grid-2" style="align-items:center;">
            <div>
                <h2 style="font-size:2.5rem; color:var(--primary); margin-bottom:1.5rem;">Research & Multidisciplinary</h2>
                <p style="color:var(--text-muted); font-size:1.1rem; line-height:1.8; margin-bottom:2rem;">
                    Beyond standard departments, WCE hosts the <b>CIRCLE</b> initiative for multidisciplinary learning and the <b>Applied Mechanics</b> department for core structural research.
                </p>
                <div style="display:flex; gap:1rem;">
                    <button class="btn-primary hover-lift" onclick="window.open('https://walchandsangli.ac.in/circle/overview-circle/', '_blank')">CIRCLE Overview</button>
                    <button class="btn-secondary hover-lift" onclick="window.open('https://walchandsangli.ac.in/department-of-applied-mechanics/overview-am/', '_blank')">Applied Mechanics</button>
                </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-microscope" style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;"></i>
                    <h4>NABL Labs</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-certificate" style="font-size:2.5rem; color:var(--secondary); margin-bottom:1rem;"></i>
                    <h4>NBA Accredited</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-brain" style="font-size:2.5rem; color:var(--accent); margin-bottom:1rem;"></i>
                    <h4>AICTE IDEA Lab</h4>
                </div>
                <div class="glass-effect" style="padding:2rem; border-radius:20px; text-align:center;">
                    <i class="fa-solid fa-graduation-cap" style="font-size:2.5rem; color:var(--primary); margin-bottom:1rem;"></i>
                    <h4>PG & PhD Hub</h4>
                </div>
            </div>
        </div>
    </div>
  </div>
`;

AcademicsView.init = () => {};
export default AcademicsView;
