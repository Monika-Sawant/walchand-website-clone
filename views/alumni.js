const alumniData = [
  { 
      name: "Leena Nair", batch: "1991", role: "Global CEO - Chanel", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200", 
      desc: "A global business leader, Leena Nair is a distinguished alumnus of Walchand College of Engineering. She is the chief executive officer (CEO) of Chanel. Nair previously was the CHRO of Unilever and member of the Unilever leadership executive. Under her leadership, Unilever was named the number one FMCG graduate employer of choice in 54 countries. She is a globally recognized advocate for human-centered workplaces."
  },
  { 
      name: "Abhijeet Pawar", batch: "1994", role: "MD - Sakal Media Group & APG", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200", 
      desc: "Abhijit Pawar is the Chairman of AP Globale (APG) and Managing Director of Sakal Media Group as well as the Founder and Chairman of Delivering Change Foundation (DCF). He famously launched Agrowon, the first ever daily devoted to Agriculture in 2005 (a massive 16-page tabloid in Marathi)."
  },
  { 
      name: "Suumit Shah", batch: "New Age", role: "Founder & CEO, Dukaan", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200", 
      desc: "Suumit Shah is the founder and CEO of Dukaan, a DIY platform that helps merchants and retailers set up their own e-commerce stores. Launched in June 2020 with Subhash Choudhary (CTO), the platform revolutionized merchant spaces. An engineer turned product designer, he previously led initiatives at McDonald's, Cred, Housing.com, TinyOwl, Risemetric, and Rankz."
  },
  { 
      name: "P. A. Kulkarni", batch: "1958", role: "Former Principal, WCE", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200", 
      desc: "A renowned educator and administrator, P. A. Kulkarni served as the Principal of Walchand College of Engineering. His absolute leadership and vision played a crucial role in shaping the institution’s early growth and infrastructural development."
  },
  { 
      name: "Late Subhash Awale", batch: "1971", role: "First VC of BATU", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200", 
      desc: "A dedicated educationist, Late Subhash Awale made highly significant contributions to the field of education. He founded 3 IITs, played an instrumental role in the formation of AICTE, and was the First Vice Chancellor of BATU."
  },
  { 
      name: "Late Ramkumar Rathi", batch: "1964", role: "Founder - Rathi Behre Builders", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=200", 
      desc: "An infrastructure and real estate titan. A successful entrepreneur and builder, Late Ramkumar Rathi was the founder of Rathi Behre Builders. His contributions to the construction industry and commitment to quality continue to inspire young engineers."
  },
  { 
      name: "Alhad Apte", batch: "1971", role: "Former Chief of NTRO", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200", 
      desc: "A seasoned technocrat, Alhad Apte has made massive contributions to the field of technology and innovation. He served as the Outstanding Scientist BARC, Former Chairman NTRO at BARC, and Advisor to the PM, heavily shaping the country's technology landscape."
  },
  { 
      name: "Sadanand Joshi", batch: "1972", role: "Founder - Joshi Technologies", img: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=200", 
      desc: "A successful entrepreneur and technologist, Sadanand Joshi is a key figure in the global petrochemicals industry. His innovative approach to energy technology and business has inspired countless young entrepreneurs."
  },
  { 
      name: "Pradeep Marathe", batch: "1978", role: "Founder - Cottonking", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200", 
      desc: "A renowned entrepreneur and industry leader, Pradeep Marathe is the man behind the brand Cottonking in Garments. His stellar contributions to the textile industry and commitment to innovation and quality continue to set benchmarks."
  }
];

const notableList = "P. A. Kulkarni (1958), Sudhir Rashingkar (1963), Ramkumar Rathi (1964), Prabha Kulkarni (1967), Avinash Barve (1969), J. L. Deshmukh (1971), Alhad Apte (1971), Bipin Kamolkar (1972), Sadanand Joshi (1972), Ajit Shah (1972), Nachiket Dhavale (1972), Prakash Pokale (1972), Vivek Gupte (1973), Ravindra Deodhar (1974), Vinaya Gore (1974), Deepak Apte (1974), Col Morde (1974), Pradeep Marathe (1978), Deepakbaba Shinde (1979), Hemant Gadgil (1982), Mahadev Jankar (1982), Shrinivas Patil (1983), Shankar Deshpande (1983), Hemant Watve (1984), A. K. Raidurga (1984), Shailesh Phatak (1984), Vinay Kulkarni (1985), Arvind Deshpande (1985), Rajendra Mohite (1985), Vinay Deshpande (1985), Deepak Shikarpur (1985), Riten Choudhari (1986), Prashant Kamat (1987), Prashant Bokare (1987), Sadashiv Salunkhe (1989), Sanjay Karkhanis (1989), Gajanan Khot (1990), Sanjeev Fadnavis (1990), Vikas Bapat (1990), Bhaskar Sawant (1990), Sandeep Bhalerao (1990), Dinesh Jagdale (1991), Leena Nair (1991), Mahesh Jadhav (1991), Vishwas Sapkal (1992), Vidya Kulkarni (1992), Swaraj Kulkarni (1992), Vaibhav Agashe (1994), Abhijeet Pawar (1994), Paresh Bhagwat (1994), Niranjan Vyangankar (1994), Abhimanyu Prabhavalkar (1994), Uday Birajdar (1995), Suhas Khot (1995), Amol Homkar (1999), Subhash Nage (2001), Aparna Jadhav (2001), Prasad Khandekar (2004), Abhaysingh Mohite (2010), Niketan Kadam (2013), Ajinkya Katkar (2014), Swagat Patil (2014) Prathamesh Rajshirke (2017), Navjivanraje Pawar (2018), Subhash Awale, Vijay Bapat, Sushma Kulkarni, Sanjay Karmarkar, H. Y. Kolwale, Vivek Naik, Sanjay Kulkarni, Vinay Kulkarni, Shivaji Upase, Eknath Patil.. & Many More";

const AlumniView = () => `
  <div class="container section-py">
    
    <!-- Top Text Banner -->
    <div class="text-center mb-4 fade-in">
      <div style="display:inline-block; padding: 5px 12px; background: rgba(2, 3, 129, 0.1); color: var(--primary); font-weight:800; border-radius:20px; font-size:0.85rem; margin-bottom:1rem; letter-spacing:1px; text-transform:uppercase;">
        Our Legacy
      </div>
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Distinguished Alumni</h2>
      <p style="font-size: 1.15rem; color: var(--text-muted); max-width: 900px; margin: 0 auto; line-height:1.6;">
        Our alumni have received numerous accolades and recognition for their outstanding contributions. We take pride in their achievements.
        These individuals have demonstrated exceptional leadership, innovation, and commitment to excellence, inspiring future generations of engineers and entrepreneurs.
      </p>
    </div>

    <!-- Highlighted Deep Profiles -->
    <div class="grid-2 fade-in" style="animation-delay:0.2s; gap:2.5rem; margin-bottom:4rem;">
      ${alumniData.map(alum => `
         <div class="hover-lift" style="display:flex; gap:1.5rem; background:white; border-radius:16px; padding:2rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); border:1px solid #eee;">
            <div style="width:100px; height:100px; border-radius:50%; flex-shrink:0; overflow:hidden; border:3px solid var(--secondary); padding:2px;">
               <img src="${alum.img}" loading="lazy" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">
            </div>
            <div>
               <h3 style="color:var(--primary); font-size:1.3rem; margin-bottom:0.2rem;">${alum.name} <span style="font-size:0.9rem; color:#aaa; font-weight:normal;">(Batch: ${alum.batch})</span></h3>
               <div style="font-weight:700; color:var(--text-dark); background:var(--bg-light); display:inline-block; padding:3px 8px; border-radius:4px; font-size:0.85rem; margin-bottom:0.8rem;">${alum.role}</div>
               <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.5;">${alum.desc}</p>
            </div>
         </div>
      `).join('')}
    </div>

    <!-- Notable List Output -->
    <div class="fade-in" style="background: linear-gradient(135deg, var(--bg-light) 0%, white 100%); border-radius:16px; padding:3rem; box-shadow:0 10px 30px rgba(0,0,0,0.05); text-align:center;">
       <h3 style="color:var(--primary); font-size:1.8rem; margin-bottom:1.5rem;">Notable Alumni Network</h3>
       <p style="color:var(--text-dark); font-size:1.1rem; line-height:1.6; margin-bottom:2rem;">
          These are just a few of our Distinguished alumni, and we have many more promising individuals. Regrettably, we couldn’t mention everyone, but their achievements collectively illuminate the success of our alumni community.
       </p>
       <div style="background:white; padding:2rem; border-radius:12px; border:1px solid #ddd; max-height: 250px; overflow-y:auto; font-size:0.95rem; color:var(--text-muted); line-height:1.8; text-align:justify;">
          ${notableList}
       </div>
    </div>
  </div>
`;

AlumniView.init = () => {};
export default AlumniView;
