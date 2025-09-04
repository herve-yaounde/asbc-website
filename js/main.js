document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // language switcher
  const switcher = document.getElementById('langSwitcher');
  function applyLang(lang) {
    document.querySelectorAll('[data-fr]').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
        // placeholder handling
        if (el.hasAttribute('data-' + lang + '-placeholder')) {
          el.placeholder = el.getAttribute('data-' + lang + '-placeholder');
        } else if (el.hasAttribute('data-' + lang)) {
          el.placeholder = el.getAttribute('data-' + lang);
        }
      } else {
        if (val) el.textContent = val;
      }
    });
    // buttons placeholders
    document.querySelectorAll('[data-fr-placeholder]').forEach(el => {
      const ph = el.getAttribute('data-' + lang + '-placeholder');
      if (ph) el.placeholder = ph;
    });
    // store choice
    localStorage.setItem('asbc_lang', lang);
  }
  // init language from storage or default
  const saved = localStorage.getItem('asbc_lang') || 'fr';
  switcher.value = saved;
  applyLang(saved);
  switcher.addEventListener('change', (e) => applyLang(e.target.value));

  // mobile menu
  const hamb = document.querySelector('.hamb');
  const mobile = document.getElementById('mobileMenu');
  if (hamb) {
    hamb.addEventListener('click', () => {
      const open = mobile.style.display === 'block';
      mobile.style.display = open ? 'none' : 'block';
      mobile.setAttribute('aria-hidden', open ? 'true' : 'false');
    });
  }

  // sample data for results & news
  const results = [
    { date:'2025-09-14', cat:'Seniors', match:'ASBC vs Rivaux City', score:'78 - 72' },
    { date:'2025-09-20', cat:'U17', match:'ASBC vs Tigers U17', score:'65 - 60' },
    { date:'2025-09-28', cat:'U13', match:'ASBC vs Panthers U13', score:'—' }
  ];
  const resultsBody = document.getElementById('resultsBody');
  results.forEach(r => {
    const tr = document.createElement('tr');
    const d = new Date(r.date);
    const dateFr = d.toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit', year:'numeric' });
    tr.innerHTML = `<td>${dateFr}</td><td>${r.cat}</td><td>${r.match}</td><td><strong>${r.score}</strong></td>`;
    resultsBody.appendChild(tr);
  });

  const news = [
    { id:'article1', title_fr:'Lancement de la saison', title_en:'Season kickoff', tag:'Club', date:'2025-09-01', excerpt_fr:'La saison redémarre ! Inscriptions ouvertes.', excerpt_en:'Season restarts! Registrations open.', cover:'assets/news1.jpg' },
    { id:'article2', title_fr:'Stage U13 • Vacances', title_en:'U13 Training Camp', tag:'Jeunes', date:'2025-10-21', excerpt_fr:'Stage intensif U13 pendant les vacances.', excerpt_en:'Intensive U13 camp during holidays.', cover:'assets/news2.jpg' },
    { id:'article3', title_fr:'Victoire des Seniors', title_en:'Seniors Victory', tag:'Match', date:'2025-09-07', excerpt_fr:'Belle victoire à domicile : 78-72.', excerpt_en:'Great home win: 78-72.', cover:'assets/news3.jpg' }
  ];
  const grid = document.getElementById('newsGrid');
  news.forEach(n => {
    const a = document.createElement('article');
    a.className = 'card';
    a.innerHTML = `
      <img src="${n.cover}" alt="${n.title_fr}" style="border-radius:.6rem;border:1px solid #e5e7eb;margin-bottom:.6rem;height:160px;object-fit:cover;width:100%" />
      <span class="tag">${n.tag}</span>
      <h3 data-fr="${n.title_fr}" data-en="${n.title_en}">${n.title_fr}</h3>
      <p style="opacity:.8;margin:.2rem 0 .6rem">${new Date(n.date).toLocaleDateString('fr-FR')}</p>
      <p data-fr="${n.excerpt_fr}" data-en="${n.excerpt_en}">${n.excerpt_fr}</p>
      <a class="btn" href="articles/${n.id}.html" data-fr="Lire l'article" data-en="Read article">Lire l'article</a>
    `;
    grid.appendChild(a);
  });

  // apply language again to injected content
  applyLang(switcher.value);
});
