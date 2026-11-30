(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const menu = $('.menu-toggle');
  const nav = $('.main-nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  $$('.main-nav a').forEach(a => a.addEventListener('click', () => {
    nav?.classList.remove('is-open'); menu?.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
  }));

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('is-visible'));

  // Persist the first-15-days checklist locally on the visitor's device.
  const tasks = $$('[data-task]');
  if (tasks.length) {
    const key = 'welcomePointJourneyV1';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch { saved = {}; }
    tasks.forEach(input => {
      input.checked = Boolean(saved[input.dataset.task]);
      input.addEventListener('change', () => { saved[input.dataset.task] = input.checked; persist(); });
    });
    function persist() { try { localStorage.setItem(key, JSON.stringify(saved)); } catch {} updateProgress(); }
    function updateProgress() {
      const total = tasks.length, done = tasks.filter(t => t.checked).length, pct = total ? Math.round(done / total * 100) : 0;
      $('[data-progress-count]').textContent = `${pct}%`;
      $('[data-done-count]').textContent = done;
      $('[data-total-count]').textContent = total;
      $('[data-progress-ring]').style.setProperty('--progress', `${pct * 3.6}deg`);
    }
    $('[data-reset-checklist]')?.addEventListener('click', () => {
      if (!confirm('Reset all your saved checklist progress?')) return;
      saved = {}; tasks.forEach(t => t.checked = false); persist();
    });
    updateProgress();
  }

  // Interactive campus locator. The pin is intentionally a general campus marker;
  // named building searches are sent to Google Maps rather than inventing coordinates.
  const mapEl = $('#campus-map');
  if (mapEl && window.L) {
    const campus = [31.2559, 75.7033];
    const map = L.map(mapEl, { scrollWheelZoom: false }).setView(campus, 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    const pin = L.marker(campus).addTo(map);
    pin.bindPopup('<b>Lovely Professional University</b><br>General campus location · Phagwara, Punjab').openPopup();
    map.on('focus', () => map.scrollWheelZoom.enable()); map.on('blur', () => map.scrollWheelZoom.disable());
    setTimeout(() => map.invalidateSize(), 250);
  } else if (mapEl) mapEl.innerHTML = '<div class="map-fallback">Map could not load. <a href="https://www.google.com/maps/search/?api=1&query=Lovely+Professional+University+Phagwara+Punjab" target="_blank" rel="noopener">Open the campus in Google Maps ↗</a></div>';

  const placeInput = $('#place-search');
  const openPlace = value => {
    const query = (value || '').trim();
    if (!query) { placeInput?.focus(); return; }
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query + ', Lovely Professional University, Phagwara, Punjab')}`, '_blank', 'noopener');
  };
  $('#place-search-btn')?.addEventListener('click', () => openPlace(placeInput?.value));
  placeInput?.addEventListener('keydown', e => { if (e.key === 'Enter') openPlace(placeInput.value); });
  $$('[data-place]').forEach(btn => btn.addEventListener('click', () => openPlace(btn.dataset.place)));

  // Contact form creates a pre-addressed email draft; it does not pretend to submit to LPU.
  $('#help-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `[Welcome Point enquiry] ${data.get('topic')}`;
    const body = `Name: ${data.get('name')}\nReply email: ${data.get('email')}\nTopic: ${data.get('topic')}\n\nMessage:\n${data.get('message')}\n\nSent via the independent Welcome Point student project.`;
    const mailto = `mailto:info@lpu.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#form-status').textContent = 'Your email app should open with a draft addressed to the official LPU general contact. Please review before sending.';
    window.location.href = mailto;
  });
})();
