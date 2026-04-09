const academicsData = [
  { id: 'civil', name: 'Dept. of Civil Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Civil-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-civil-engineering/overview-ce/', desc: 'The bedrock of infrastructure studies since 1947. Specializes in structural, environmental, and geotech excellence.' },
  { id: 'appmech', name: 'Dept. of Applied Mechanics', est: 1947, img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/department-of-applied-mechanics/overview-am/', desc: 'Leading research in structural engineering, materials, and earthquake resistant design.' },
  { id: 'mech', name: 'Dept. of Mechanical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Mechanical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-mechanical-engineering/', desc: 'Driving innovation in automotive, robotics, and thermal sciences with advanced tool rooms and design labs.' },
  { id: 'elec', name: 'Dept. of Electrical Engineering', est: 1947, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electrical-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electrical-engineering/', desc: 'Powering the future through core electrical research, smart grids, and renewable energy integration.' },
  { id: 'eln', name: 'Dept. of Electronics Engineering', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Electronics-Engg.jpg', link: 'https://walchandsangli.ac.in/department-of-electronics-engineering/', desc: 'Pioneering in VLSI, embedded systems, and telecommunications for the digital age.' },
  { id: 'cse', name: 'Dept. of Computer Science & Engg', est: 1986, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/CSE.jpg', link: 'https://walchandsangli.ac.in/department-of-computer-science-and-engineering/', desc: 'The hub of software innovation, competitive coding, and high-tier placements in global giants.' },
  { id: 'it', name: 'Dept. of Information Technology', est: 2001, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/IT.jpg', link: 'https://walchandsangli.ac.in/department-of-information-technology/', desc: 'Focusing on cloud computing, cybersecurity, and data science for the evolving software landscape.' },
  { id: 'humanities', name: 'Dept. of Humanities & Sciences', est: 1947, img: 'https://images.unsplash.com/photo-1523050335102-c3250c85b309?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/department-of-humanities-and-sciences/', desc: 'Foundational sciences and professional communication for all engineering disciplines.' },
  { id: 'aiml', name: 'Dept. of AI & Machine Learning', est: 2021, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/AIML.jpg', link: 'https://walchandsangli.ac.in/department-of-artificial-intelligence/', desc: 'Nurturing future AI architects through deep learning and intelligent systems research.' },
  { id: 'robotics', name: 'Dept. of Robotics & Automation', est: 2020, img: 'https://walchandsangli.ac.in/wp-content/uploads/2023/12/Robotics.jpg', link: 'https://walchandsangli.ac.in/department-of-robotics-and-automation/', desc: 'Bridging the gap between manual and machine through advanced automation protocols.' },
  { id: 'circ', name: 'Center of CIRCLE', est: 2021, img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400', link: 'https://walchandsangli.ac.in/circle/overview-circle/', desc: 'Center of Inter & Multidisciplinary Research Collaboration and Learning Excellence.' }
];

const AcademicsView = () => `
  <div class="container section-py">
    <div class="text-center mb-5 fade-in">
        <h2 style="font-size:3.5rem; font-weight:900; color:var(--primary); letter-spacing:-1px;">Departments at WCE</h2>
        <p style="font-size:1.25rem; color:var(--text-muted); max-width:850px; margin:1rem auto; line-height:1.7;">
            Walchand College of Engineering offers a diverse array of programs across foundational, core, and futuristic engineering disciplines.
        </p>
    </div>

    <!-- Department Grid -->
    <div class="grid-3" style="gap:2rem;">
        ${academicsData.map(dept => `
            <div class="hover-lift glass-effect" style="border-radius:25px; overflow:hidden; border:1px solid rgba(0,0,0,0.05); background:#fff;">
                <div style="height:230px; overflow:hidden; position:relative;">
                    <img src="${dept.img}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
                    <div style="position:absolute; top:15px; right:15px; background:rgba(0,0,51,0.7); backdrop-filter:blur(5px); color:white; padding:5px 12px; border-radius:10px; font-weight:bold; font-size:0.8rem;">Estd: ${dept.est}</div>
                </div>
                <div style="padding:1.8rem;">
                    <h3 style="color:var(--primary); font-size:1.4rem; margin-bottom:0.8rem; font-weight:800;">${dept.name}</h3>
                    <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6; height:75px; overflow:hidden;">${dept.desc}</p>
                    <a href="${dept.link}" target="_blank" style="margin-top:1.2rem; color:var(--primary); font-weight:bold; text-decoration:none; display:flex; align-items:center; gap:8px;" class="hover-lift">
                        View Department Portal <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.8rem;"></i>
                    </a>
                </div>
            </div>
        `).join('')}
    </div>

    <!-- Programmes and Intake Capacity Table -->
    <div class="fade-in" style="margin-top:7rem; background:white; padding:4rem; border-radius:40px; box-shadow:0 30px 60px rgba(0,0,0,0.05); border:1px solid #eee;">
        <div class="text-center mb-5">
            <h2 style="font-size:2.8rem; color:var(--primary); font-weight:800;">Programmes & Intake Capacity</h2>
            <p style="color:var(--text-muted); font-size:1.1rem; margin-top:10px;">Official intake figures for the current academic session.</p>
        </div>
        
        <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse: collapse; min-width:800px;">
                <thead>
                    <tr style="background:var(--primary); color:white;">
                        <th style="padding:1.2rem 1.5rem; text-align:left; border-radius:15px 0 0 0;">Department</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">UG (B.Tech)</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">PG (M.Tech)</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center;">Diploma</th>
                        <th style="padding:1.2rem 1.5rem; text-align:center; border-radius:0 15px 0 0;">Research (PhD)</th>
                    </tr>
                </thead>
                <tbody style="font-size:1rem;">
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Civil Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">30</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Mechanical Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">36</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Electrical Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">18</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">40</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Electronics Engineering</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">18</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Computer Science & Engg</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">120</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">30</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0; background:rgba(0,0,51,0.01);">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Information Technology</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">Active</td>
                    </tr>
                    <tr style="border-bottom:1px solid #f0f0f0;">
                        <td style="padding:1.2rem 1.5rem; font-weight:700; color:var(--primary);">Robotics & Automation</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">60</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                        <td style="padding:1.2rem 1.5rem; text-align:center;">-</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div style="margin-top:2rem; padding:1.5rem; background:rgba(252,185,0,0.05); border-radius:15px; border-left:4px solid var(--secondary); font-size:0.9rem; color:var(--text-dark);">
            <i class="fa-solid fa-circle-info" style="margin-right:8px; color:var(--secondary);"></i> 
            <b>Note:</b> WCE is an autonomous institute affiliated with Shivaji University. All UG programs are NBA accredited.
        </div>
    </div>
  </div>
`;

AcademicsView.init = () => {};
export default AcademicsView;
