const courses = [
  { id: 1, title: 'JavaScript for Beginners', desc: 'Fundamentals + projects', hours: 18, level: 'Beginner', img: 'js-img.png', video: 'https://www.youtube.com/watch?v=poo0BXryffI' }, 
  { id: 2, title: 'React Zero to Hero', desc: 'Modern front-ends with React', hours: 24, level: 'Intermediate', img: 'react-img.png', video: 'https://www.youtube.com/watch?v=aHE2sxPrfoc' }, 
  { id: 3, title: 'Intro to Machine Learning', desc: 'ML basics with hands-on', hours: 30, level: 'Intermediate', img: 'ml-img.jpg', video: 'https://www.youtube.com/watch?v=ukzFI9rgwfU' }, 
  { id: 4, title: 'Data Analysis with Python', desc: 'Pandas, NumPy and charts', hours: 22, level: 'Beginner', img: 'python-img.jpg', video: 'https://www.youtube.com/watch?v=m67-bOpOoPU' }, 
  { id: 5, title: 'Cloud Fundamentals', desc: 'AWS basics & cloud concepts', hours: 15, level: 'Beginner', img: 'cloud-img.jpg', video: 'https://www.youtube.com/watch?v=IodkW9XTch4' }, 
  { id: 6, title: 'Advanced CSS & UI', desc: 'Modern layouts and responsive UI', hours: 20, level: 'Advanced', img: 'css-img.jpg', video: 'https://www.youtube.com/watch?v=vfs1wBDoqBY'} 
];

// HELPER: create course card HTML

function makeCourseCard(c) {
  const imgSrc = c.img || 'images/placeholder.jpg';
  const videoUrl = c.video || 'https://www.youtube.com/watch?v=poo0BXryffI'; 
  return `
    <div class="course-card" data-id="${c.id}">
      <img src="${imgSrc}" alt="${escapeHtml(c.title)}" onerror="this.src='images/placeholder.jpg'">
      <h3>${escapeHtml(c.title)}</h3>
      <p class="muted">${escapeHtml(c.desc)}</p>
      <div class="meta">
        <div>${c.level} • ${c.hours}h</div>
        <div>
          <a href="${videoUrl}" target="_blank" class="btn">View</a>
        </div>
      </div>
    </div>
  `;
}


// RENDER: Featured courses on index.html

function renderFeatured() {
  const el = document.getElementById('featuredCourses') || document.getElementById('coursesGrid');
  if (!el) return;
  const first = courses.slice(0, 3);
  el.innerHTML = first.map(c => makeCourseCard(c)).join('');
}

// RENDER: All courses on courses.html

function renderAllCourses(list = courses) {
  const el = document.getElementById('coursesGridAll') || document.getElementById('featuredCourses');
  if (!el) return;
  el.innerHTML = list.map(c => makeCourseCard(c)).join('');
}

// FILTER (courses page)

function initFilter() {
  const input = document.getElementById('filterInput');
  if (!input) return;
  input.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const filtered = courses.filter(c => c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q));
    renderAllCourses(filtered);
  });
}

// MENU TOGGLE (mobile)
// toggles class "open" on .nav

function initMenuToggle() {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('navMenu') || document.querySelector('.nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
    // swap icon (optional)
    btn.innerHTML = nav.classList.contains('open') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // close menu when link clicked (mobile)
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });
}

// CONTACT FORM: save to localStorage + show success

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const msgEl = document.getElementById('formMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name') || form.querySelector('input[type="text"]')?.value || '';
    const email = fd.get('email') || form.querySelector('input[type="email"]')?.value || '';
    const message = fd.get('message') || form.querySelector('textarea')?.value || '';

    // read existing
    const stored = JSON.parse(localStorage.getItem('educa_messages') || '[]');
    stored.push({ id: Date.now(), name, email, message });
    localStorage.setItem('educa_messages', JSON.stringify(stored));

    // show success (on contact.html we have #formMessage)
    if (msgEl) {
      msgEl.textContent = 'Saved Successfully! Thanks — we received your message.';
      msgEl.classList.add('success-msg');
      setTimeout(() => { msgEl.textContent = ''; msgEl.classList.remove('success-msg'); }, 4000);
    } else {
      // fallback: show modal
      showModal('Saved Successfully!', `Thanks ${name || ''}, we received your message.`);
    }
    form.reset();
  });
}

// MODAL helpers

function showModal(title, message) {
  let modal = document.getElementById('modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal';
    modal.className = 'modal';
    modal.innerHTML = `<div class="modal-card"><button class="close" onclick="closeModal()">✕</button><div id="modalContent"></div></div>`;
    document.body.appendChild(modal);
  }
  const content = document.getElementById('modalContent');
  content.innerHTML = `<h3>${escapeHtml(title)}</h3><p class="muted">${escapeHtml(message)}</p><div style="margin-top:12px"><button class="btn" onclick="closeModal()">OK</button></div>`;
  modal.classList.add('show');
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.remove('show');
}

// OPEN COURSE (modal view)

function openCourse(id) {
  const c = courses.find(x => x.id === id);
  if (!c) return;
  const html = `
    <h3>${escapeHtml(c.title)}</h3>
    <img src="${c.img || 'images/placeholder.jpg'}" alt="${escapeHtml(c.title)}" style="width:100%;margin:10px 0;border-radius:8px" onerror="this.src='images/placeholder.jpg'">
    <p class="muted">${escapeHtml(c.desc)}</p>
    <p style="margin-top:8px">${c.level} • ${c.hours} hours</p>
    <div style="margin-top:12px"><button class="btn" onclick="enroll(${c.id})">Enroll</button></div>
  `;
  showModal(c.title, ''); // create modal if needed
  document.getElementById('modalContent').innerHTML = html;
}

// ENROLL (demo)

function enroll(id) {
  closeModal();
  alert('Enrollment demo — course id: ' + id);
}

// UTILS

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/[&<>"'`=\/]/g, function(s) {
    return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','/':'&#x2F;','`':'&#x60;','=':'&#x3D;' })[s];
  });
}

// INIT (on load)

document.addEventListener('DOMContentLoaded', () => {
  // render
  renderFeatured();
  renderAllCourses();
  initFilter();
  initMenuToggle();
  initContactForm();

  // set years
  document.getElementById('year')?.append(new Date().getFullYear());
  document.getElementById('year2')?.append(new Date().getFullYear());

  // click outside modal to close
  document.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (!modal || !modal.classList.contains('show')) return;
    const card = modal.querySelector('.modal-card');
    if (card && !card.contains(e.target)) closeModal();
  });
});
