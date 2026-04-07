const LostFoundView = () => `
  <div class="container section-py" style="max-width: 700px; margin: 0 auto;">
    
    <div class="text-center mb-4 fade-in">
      <h2 style="font-size: 3rem; margin-bottom: 1rem;">Lost & Found</h2>
      <p style="font-size: 1.1rem; color: var(--text-muted);">
        Did you lose something on campus or find an item that belongs to someone else? Report it here.
      </p>
    </div>

    <!-- Toggle Section -->
    <div class="fade-in" style="background: white; border-radius: 20px; box-shadow: 0 15px 40px rgba(0,0,0,0.08); padding: 3rem; animation-delay: 0.2s;">
      
      <!-- Custom Toggle UI -->
      <div style="display:flex; background:var(--bg-light); border-radius:30px; padding: 0.5rem; position:relative; margin-bottom: 3rem;">
        <div id="lf-slider" style="position:absolute; left:0.5rem; top:0.5rem; bottom:0.5rem; width:calc(50% - 0.5rem); background:var(--primary); border-radius:25px; transition:all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index:1;"></div>
        
        <button id="btn-lost" style="flex:1; border:none; background:transparent; padding:0.8rem; font-weight:bold; font-size:1.1rem; color:white; position:relative; z-index:2; cursor:pointer;" class="lf-btn">Lost an Item</button>
        <button id="btn-found" style="flex:1; border:none; background:transparent; padding:0.8rem; font-weight:bold; font-size:1.1rem; color:var(--text-dark); position:relative; z-index:2; cursor:pointer;" class="lf-btn">Found an Item</button>
      </div>

      <form id="lf-form" style="display:flex; flex-direction:column; gap: 1.5rem;">
        
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);" id="lbl-item">What did you <span id="dyn-action">lose</span>?</label>
          <input type="text" placeholder="e.g. Blue Dell Laptop Charger" style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem;">
        </div>

        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);" id="lbl-loc">Where did you <span id="dyn-action-2">lose</span> it?</label>
          <select style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem; background:white;">
            <option>IT Hut</option>
            <option>Tilak Hall</option>
            <option>Central Library</option>
            <option>Cyber Hostel</option>
            <option>Main Canteen</option>
          </select>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          <label style="font-weight:600; color:var(--text-dark);">Additional Description</label>
          <textarea rows="4" placeholder="Any specific marks?" style="padding:1rem; border-radius:8px; border:1px solid #ddd; outline:none; font-size:1rem; resize:vertical;"></textarea>
        </div>

        <button type="button" onclick="alert('Submission is being processed over secure connection.');" class="btn-primary" style="font-size:1.1rem; padding: 1rem; margin-top:1rem; border-radius:12px;">Submit Report</button>
      </form>

    </div>

  </div>
`;

LostFoundView.init = () => {
  const btnLost = document.getElementById('btn-lost');
  const btnFound = document.getElementById('btn-found');
  const slider = document.getElementById('lf-slider');
  const dyn1 = document.getElementById('dyn-action');
  const dyn2 = document.getElementById('dyn-action-2');

  btnLost.addEventListener('click', () => {
    slider.style.left = '0.5rem';
    slider.style.background = 'var(--primary)';

    btnLost.style.color = 'white';
    btnFound.style.color = 'var(--text-dark)';

    dyn1.innerText = 'lose';
    dyn2.innerText = 'lose';
  });

  btnFound.addEventListener('click', () => {
    slider.style.left = '50%';
    slider.style.background = 'var(--secondary)';

    btnFound.style.color = 'var(--primary)';
    btnLost.style.color = 'var(--text-dark)';

    dyn1.innerText = 'find';
    dyn2.innerText = 'find';
  });
};

export default LostFoundView;
