const alumniData = [
  {
    name: "Alhad Apte",
    branch: "Mechanical",
    role: "Ex Chief, NTRO & Advisor to PM",
    image: "https://walchandsangli.ac.in/wp-content/uploads/Alhad-Apte-1.png",
    story: "Instrumental in strengthening India's technical intelligence and national security framework."
  },
  {
    name: "Suumit Shah",
    branch: "Computer Science",
    role: "CEO, Dukaan",
    image: "https://walchandsangli.ac.in/wp-content/uploads/suumit-shah-v1.jpg",
    story: "Revolutionized e-commerce by enabling local merchants to set up online stores in seconds."
  },
  {
    name: "Leena Nair",
    branch: "Electronics",
    role: "Global CEO, Chanel",
    image: "https://walchandsangli.ac.in/wp-content/uploads/leena-nair-scaled-e1752047102312.jpg",
    story: "First female, first Asian, youngest ever CHRO of Unilever and now heading luxury powerhouse Chanel."
  }
];

const AlumniView = () => `
  <div class="container section-py">
    
    <!-- Hero Video Section -->
    <div class="grid-2 mb-4 align-items-center" style="gap:3rem;">
      <div class="fade-in hover-lift" style="border-radius:16px; overflow:hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <iframe width="100%" height="350" src="https://www.youtube.com/embed/qc_rNjCSVx8?si=4OKf_9yZXtW0g7l8&autoplay=1&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="fade-in" style="animation-delay: 0.2s;">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Legacy of Excellence</h2>
        <ul style="list-style: none; padding: 0; display:flex; flex-direction:column; gap:1.5rem;">
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">1</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Top Tier Rankings</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">Consistently ranked among the best in Maharashtra and India.</p>
            </div>
          </li>
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">2</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Autonomous Status</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">Offering industry-relevant, cutting edge curriculum.</p>
            </div>
          </li>
          <li style="display:flex; align-items:center; gap:1rem;">
            <div style="width:50px; height:50px; background:var(--secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; color:var(--primary); font-size:1.2rem;">3</div>
            <div>
              <h4 style="margin:0; font-size:1.1rem;">Strong Alumni Network</h4>
              <p style="margin:0; font-size:0.9rem; color:var(--text-muted);">10,000+ alumni shaping the globe in various sectors.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Filter Section -->
    <div class="fade-in" style="margin-top: 5rem; text-align: center;">
      <h2 style="font-size: 2.5rem; color: var(--primary);">Discover Our Alumni</h2>
      <p style="color: var(--text-muted); margin-bottom: 2rem;">Filter by engineering domain</p>
      
      <div style="display:flex; justify-content:center; gap:1rem; margin-bottom: 3rem; flex-wrap:wrap;">
        <button class="btn-secondary active filter-btn" data-filter="All" style="background:var(--primary); color:white;">All</button>
        <button class="btn-secondary filter-btn" data-filter="Computer Science">Computer Science</button>
        <button class="btn-secondary filter-btn" data-filter="Mechanical">Mechanical</button>
        <button class="btn-secondary filter-btn" data-filter="Electronics">Electronics</button>
      </div>
    </div>

    <!-- Alumni Slideshow -->
    <div id="alumni-slideshow" class="fade-in" style="background: white; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.08); overflow: hidden; max-width: 900px; margin: 0 auto; min-height: 400px; display:flex; position:relative;">
      
      <!-- Content Area -->
      <div style="flex:1; padding: 4rem 3rem; display:flex; flex-direction:column; justify-content:center;">
        <p id="alumni-branch" style="color: var(--secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; font-size: 0.9rem; margin-bottom: 0.5rem;"></p>
        <h3 id="alumni-name" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 0.5rem;" class="word-reveal-container"></h3>
        <p id="alumni-role" style="font-size: 1.2rem; color: var(--text-dark); font-weight: 600; margin-bottom: 1.5rem;"></p>
        <p id="alumni-story" style="color: var(--text-muted); line-height: 1.8; font-size: 1.05rem;" class="word-reveal-container"></p>
        
        <div style="margin-top: auto; display:flex; gap:1rem; padding-top:2rem;">
          <button id="prev-btn" class="btn-primary" style="padding: 0.5rem 1rem;">&larr; Prev</button>
          <button id="next-btn" class="btn-primary" style="padding: 0.5rem 1rem;">Next &rarr;</button>
        </div>
      </div>

      <!-- Image Area -->
      <div style="width: 40%; background: var(--bg-light); display:flex; justify-content:center; align-items:center; padding: 2rem;">
        <img id="alumni-img" src="" alt="Alumni" style="max-width: 100%; max-height: 300px; border-radius: 12px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); transition: opacity 0.5s ease;">
      </div>
    </div>

  </div>
`;

AlumniView.init = () => {
  let currentIndex = 0;
  let filteredData = [...alumniData];
  let timer;

  const nameEl = document.getElementById('alumni-name');
  const roleEl = document.getElementById('alumni-role');
  const branchEl = document.getElementById('alumni-branch');
  const storyEl = document.getElementById('alumni-story');
  const imgEl = document.getElementById('alumni-img');

  function wrapWords(text) {
    return text.split(' ').map((word, i) => `<span style="animation-delay: ${i * 0.1}s">${word}</span>`).join(' ');
  }

  function renderSlide(index) {
    if (filteredData.length === 0) return;
    const item = filteredData[index];

    // reset content to re-trigger animations
    nameEl.innerHTML = '';
    storyEl.innerHTML = '';
    imgEl.style.opacity = 0;

    setTimeout(() => {
      branchEl.innerText = item.branch;
      roleEl.innerText = item.role;
      nameEl.innerHTML = wrapWords(item.name);
      storyEl.innerHTML = wrapWords(item.story);
      imgEl.src = item.image;
      imgEl.style.opacity = 1;
    }, 50);
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % filteredData.length;
    renderSlide(currentIndex);
    resetTimer();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + filteredData.length) % filteredData.length;
    renderSlide(currentIndex);
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 5000);
  }

  document.getElementById('next-btn').addEventListener('click', nextSlide);
  document.getElementById('prev-btn').addEventListener('click', prevSlide);

  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--primary)';
        b.classList.remove('active');
      });
      e.target.style.background = 'var(--primary)';
      e.target.style.color = 'white';
      e.target.classList.add('active');

      const filter = e.target.getAttribute('data-filter');
      if (filter === 'All') {
        filteredData = [...alumniData];
      } else {
        filteredData = alumniData.filter(d => d.branch === filter);
      }
      currentIndex = 0;
      renderSlide(currentIndex);
      resetTimer();
    });
  });

  renderSlide(0);
  resetTimer();
};

export default AlumniView;
