/* ============================================================
   Resume Editor — app.js
   Live editing → preview → PDF export
   ============================================================ */

const App = (() => {

  // ── DEFAULT DATA ─────────────────────────────────────────
  const DEFAULT = {
    contact: {
      firstName: 'Alexa',
      lastName:  'Kozub',
      location:  'New Castle, PA 16101',
      email:     'Puppers1318@gmail.com',
      phone:     '+1 (412) 435-7236',
    },
    summary: 'Versatile hospitality and food service professional with 8+ years of experience spanning full-service restaurants, fast-casual kitchens, and retail operations. Proven ability to thrive in high-volume environments while maintaining quality and guest satisfaction. Brings a broad skill set from front-of-house guest relations to back-of-house prep and line cooking, and is seeking a role with a clear path into kitchen supervision or restaurant management.',
    skillGroups: [
      { label: 'Kitchen & Food Service',    tags: ['Line & Prep Cook','Pizza Production','Food Safety','Baking','Menu Knowledge','Kitchen Sanitation'] },
      { label: 'Guest & Team Relations',    tags: ['Table Service','POS Systems','Cash Handling','Conflict Resolution','Teamwork'] },
      { label: 'Leadership & Operations',   tags: ['Shift Coordination','Stock & Inventory','Scheduling Adherence','Training Support'] },
    ],
    jobs: [
      { title: 'Kitchen Associate & Cashier', company: 'Citgo',            location: 'Laurel, PA',   dates: 'Sept 2025 - Present',   bullets: ['Manages dual responsibilities across front-counter cashiering and a full kitchen/pizza operation simultaneously','Maintains consistent quality and food safety standards across all prepared items during peak shift hours'] },
      { title: 'Pizza Cook',                  company: 'Vocelli Pizza',     location: 'Verona, PA',   dates: 'Jan 2025 - Apr 2025',   bullets: ['Executed full menu production including dough tossing, stretching, topping, and baking to brand standards','Supported store operations through cleanliness, box prep, and dish rotation'] },
      { title: 'Prep Cook / Line Cook',       company: "Vinny's Tavern",    location: 'Oakmont, PA',  dates: 'Aug 2024 - Jan 2025',   bullets: ['Completed full daily prep for a Mon-Fri lunch-open kitchen: salads, soups, sandwiches, house dressings, and protein butchering','Managed fryer oil changes, stocking, and sanitation to keep the kitchen service-ready by 11 AM'] },
      { title: 'Server (Full-Service)',        company: 'Golden Goblet',     location: 'Golden, CO',   dates: 'Jan 2019 - Feb 2024',   bullets: ['Delivered attentive table service over a 5-year tenure, building strong repeat guest relationships','Handled POS order entry, food running, station cleanliness, and proactive guest check-ins each shift'] },
      { title: 'Server / Dining Room Assoc.', company: "John Anthony's",    location: 'Plum, PA',     dates: 'Apr 2020 - Feb 2021',   bullets: ['Provided full table service from order-taking through payment; maintained dining room cleanliness and station prep throughout service'] },
      { title: 'Early Childhood Educator',    company: 'Love Learn and Play',location: 'Plum, PA',    dates: 'Aug 2017 - May 2019',   bullets: ['Developed and delivered age-appropriate lesson plans for infant through school-age groups across all developmental stages','Held CDA certification and completed 4 years of formal ECE coursework concurrently with employment'] },
    ],
    appendix: [
      { title: 'Cashier / Cook',   company: "Dunkin' Donuts",         location: 'Penn Hills, PA',          dates: 'Oct 2019 - Jan 2020' },
      { title: 'Cashier',          company: 'BP Gas Station',          location: 'Penn Hills, PA',          dates: 'Jul 2019 - Oct 2019' },
      { title: 'Dog Care Worker',  company: 'Airy Pines Boarding Kennel', location: 'Plum, PA',            dates: 'May 2019 - Sept 2019' },
      { title: 'Cashier',          company: 'Community Supermarket',   location: 'Verona & Penn Hills, PA', dates: 'Jan 2017 - Dec 2019' },
    ],
    certs: [
      { name: 'Child Development Associate', detail: 'Issued Aug 2017 · Active' },
      { name: 'First Aid Certified',          detail: 'Current' },
    ],
    education: [
      { degree: 'GED',                       school: 'Plum Senior High School',               dates: '' },
      { degree: 'Early Childhood Education', school: 'Forbes Road Career & Technology Center', dates: '2017-2019' },
    ],
  };

  // CSS string for the PDF export — kept as a plain string, NO template literal
  const PDF_CSS = [
    '*{margin:0;padding:0;box-sizing:border-box;}',
    ':root{--resume-accent:#3d6b84;--accent-light:#e8f0f5;--resume-ink:#1a1a1a;--resume-mid:#555;--resume-rule:#d0dce4;}',
    "body{font-family:'DM Sans',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;}",
    '#resume{width:8.5in;min-height:11in;background:#fff;display:grid;grid-template-columns:2.15in 1fr;}',
    '.r-sidebar{background:var(--resume-accent);padding:.48in .36in;display:flex;flex-direction:column;gap:.26in;}',
    '.r-sidebar-name{border-bottom:1px solid rgba(255,255,255,.25);padding-bottom:.2in;}',
    ".r-name-first{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:28pt;color:#fff;line-height:1;display:block;}",
    ".r-name-last{font-family:'Cormorant Garamond',serif;font-weight:400;font-size:28pt;color:rgba(255,255,255,.72);line-height:1;display:block;}",
    '.r-section-title{font-weight:500;font-size:6.5pt;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.52);margin-bottom:.08in;}',
    '.r-contact-item{font-size:7.8pt;color:rgba(255,255,255,.88);line-height:1.6;font-weight:300;display:block;}',
    '.r-skill-group-label{font-size:7pt;font-weight:500;color:rgba(255,255,255,.52);letter-spacing:.05em;margin-top:.09in;margin-bottom:.04in;text-transform:uppercase;}',
    '.r-skill-tag{display:inline-block;background:rgba(255,255,255,.12);color:rgba(255,255,255,.9);font-size:7.2pt;font-weight:400;padding:2px 6px;margin:2px 2px 2px 0;border-radius:2px;line-height:1.5;}',
    '.r-cert-item{font-size:7.5pt;color:rgba(255,255,255,.86);line-height:1.55;font-weight:300;margin-bottom:.06in;}',
    '.r-cert-item strong{display:block;font-weight:500;color:#fff;font-size:7.8pt;}',
    '.r-edu-item{font-size:7.5pt;color:rgba(255,255,255,.86);line-height:1.55;font-weight:300;margin-bottom:.06in;}',
    '.r-edu-item strong{display:block;font-weight:500;color:#fff;font-size:7.8pt;}',
    '.r-main{padding:.46in .5in;display:flex;flex-direction:column;gap:.15in;}',
    '.r-summary{background:var(--accent-light);border-left:3px solid var(--resume-accent);padding:.1in .13in;}',
    '.r-summary p{font-size:7.8pt;line-height:1.65;color:var(--resume-ink);font-weight:300;}',
    '.r-section-header{display:flex;align-items:center;gap:.1in;margin-bottom:.08in;}',
    ".r-section-header h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:12.5pt;color:var(--resume-accent);letter-spacing:.02em;white-space:nowrap;}",
    '.r-rule{flex:1;height:1px;background:var(--resume-rule);}',
    '.r-job{margin-bottom:.1in;}',
    '.r-job-header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.02in;}',
    '.r-job-title{font-weight:500;font-size:8.3pt;color:var(--resume-ink);}',
    '.r-job-date{font-size:7pt;color:var(--resume-mid);font-weight:300;white-space:nowrap;}',
    '.r-job-company{font-size:7.2pt;color:var(--resume-accent);font-weight:400;margin-bottom:.03in;}',
    '.r-job ul{list-style:none;padding:0;}',
    '.r-job ul li{font-size:7.4pt;color:var(--resume-mid);line-height:1.5;font-weight:300;position:relative;padding-left:.1in;}',
    '.r-job ul li::before{content:"\\2013";position:absolute;left:0;color:var(--resume-accent);}',
    '.r-appendix-grid{display:grid;grid-template-columns:1fr 1fr;gap:.07in .18in;}',
    '.r-appendix-item .r-app-title{font-size:7.5pt;font-weight:500;color:var(--resume-ink);}',
    '.r-appendix-item .r-app-company{font-size:7pt;color:var(--resume-accent);font-weight:400;}',
    '.r-appendix-item .r-app-date{font-size:6.8pt;color:var(--resume-mid);font-weight:300;}',
  ].join('\n');

  // ── STATE ────────────────────────────────────────────────
  let state = JSON.parse(JSON.stringify(DEFAULT));

  // ── INIT ─────────────────────────────────────────────────
  function init() {
    populateContactFields();
    populateSummaryField();
    renderSkillsEditor();
    renderJobsEditor();
    renderAppendixEditor();
    renderCertsEditor();
    renderEduEditor();
    renderPreview();
    scalePreview();
    window.addEventListener('resize', scalePreview);
  }

  // ── SECTION TOGGLE ───────────────────────────────────────
  function toggleSection(id) {
    const header = document.querySelector('#sec-' + id + ' .editor-section-header');
    const body   = document.getElementById('body-' + id);
    header.classList.toggle('open');
    body.classList.toggle('open');
  }

  // ── POPULATE FIELDS ──────────────────────────────────────
  function populateContactFields() {
    document.getElementById('f-firstName').value = state.contact.firstName;
    document.getElementById('f-lastName').value  = state.contact.lastName;
    document.getElementById('f-location').value  = state.contact.location;
    document.getElementById('f-email').value     = state.contact.email;
    document.getElementById('f-phone').value     = state.contact.phone;
  }

  function populateSummaryField() {
    document.getElementById('f-summary').value = state.summary;
  }

  function readContact() {
    state.contact.firstName = document.getElementById('f-firstName').value;
    state.contact.lastName  = document.getElementById('f-lastName').value;
    state.contact.location  = document.getElementById('f-location').value;
    state.contact.email     = document.getElementById('f-email').value;
    state.contact.phone     = document.getElementById('f-phone').value;
    state.summary           = document.getElementById('f-summary').value;
  }

  // ── SKILLS EDITOR ────────────────────────────────────────
  function renderSkillsEditor() {
    const c = document.getElementById('skills-editor-container');
    c.innerHTML = '';
    state.skillGroups.forEach(function(grp, gi) {
      const div = document.createElement('div');
      div.className = 'skill-group-editor';
      const lbl = document.createElement('div');
      lbl.className = 'skill-group-name';
      lbl.textContent = grp.label;
      const inp = document.createElement('input');
      inp.className = 'skill-tags-input';
      inp.type = 'text';
      inp.value = grp.tags.join(', ');
      inp.placeholder = 'Tag 1, Tag 2, Tag 3';
      inp.setAttribute('data-gi', gi);
      inp.addEventListener('input', function() {
        state.skillGroups[parseInt(this.getAttribute('data-gi'))].tags = this.value.split(',').map(function(t){ return t.trim(); }).filter(Boolean);
        renderPreview();
      });
      const hint = document.createElement('div');
      hint.className = 'skill-hint';
      hint.textContent = 'Separate skills with commas';
      div.appendChild(lbl);
      div.appendChild(inp);
      div.appendChild(hint);
      c.appendChild(div);
    });
  }

  // ── JOBS EDITOR ──────────────────────────────────────────
  function renderJobsEditor() {
    const c = document.getElementById('jobs-editor-container');
    c.innerHTML = '';
    state.jobs.forEach(function(job, ji) {
      c.appendChild(buildJobCard(job, ji));
    });
  }

  function buildJobCard(job, ji) {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.id = 'job-card-' + ji;

    // header
    const header = document.createElement('div');
    header.className = 'job-card-header';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'job-card-title';
    titleSpan.textContent = job.title || 'Untitled Position';
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-danger';
    removeBtn.textContent = 'x Remove';
    removeBtn.setAttribute('data-ji', ji);
    removeBtn.addEventListener('click', function() {
      state.jobs.splice(parseInt(this.getAttribute('data-ji')), 1);
      renderJobsEditor();
      renderPreview();
    });
    header.appendChild(titleSpan);
    header.appendChild(removeBtn);

    // body
    const body = document.createElement('div');
    body.className = 'job-card-body';

    body.appendChild(makeField('Job Title',     job.title,    'text',     ji, 'title',    titleSpan));
    body.appendChild(makeFieldRow(
      makeField('Company',  job.company,  'text', ji, 'company'),
      makeField('Location', job.location, 'text', ji, 'location')
    ));
    body.appendChild(makeField('Date Range', job.dates, 'text', ji, 'dates'));

    // bullets textarea
    const bulletsGroup = document.createElement('div');
    bulletsGroup.className = 'field-group';
    const bulletsLabel = document.createElement('label');
    bulletsLabel.textContent = 'Bullet Points (one per line)';
    const bulletsTA = document.createElement('textarea');
    bulletsTA.rows = Math.max(3, job.bullets.length + 1);
    bulletsTA.value = job.bullets.join('\n');
    bulletsTA.setAttribute('data-ji', ji);
    bulletsTA.addEventListener('input', function() {
      const idx = parseInt(this.getAttribute('data-ji'));
      state.jobs[idx].bullets = this.value.split('\n').map(function(l){ return l.trim(); }).filter(Boolean);
      renderPreview();
    });
    bulletsGroup.appendChild(bulletsLabel);
    bulletsGroup.appendChild(bulletsTA);
    body.appendChild(bulletsGroup);

    card.appendChild(header);
    card.appendChild(body);
    return card;
  }

  function makeField(labelText, value, type, idx, field, liveSpan) {
    const group = document.createElement('div');
    group.className = 'field-group';
    const lbl = document.createElement('label');
    lbl.textContent = labelText;
    const inp = document.createElement('input');
    inp.type = type;
    inp.value = value || '';
    inp.setAttribute('data-idx', idx);
    inp.setAttribute('data-field', field);
    inp.addEventListener('input', function() {
      const i = parseInt(this.getAttribute('data-idx'));
      const f = this.getAttribute('data-field');
      state.jobs[i][f] = this.value;
      if (liveSpan && f === 'title') liveSpan.textContent = this.value || 'Untitled Position';
      renderPreview();
    });
    group.appendChild(lbl);
    group.appendChild(inp);
    return group;
  }

  function makeFieldRow(a, b) {
    const row = document.createElement('div');
    row.className = 'field-row';
    row.appendChild(a);
    row.appendChild(b);
    return row;
  }

  function addJob() {
    state.jobs.push({ title: '', company: '', location: '', dates: '', bullets: [] });
    renderJobsEditor();
    renderPreview();
    const ep = document.getElementById('editor-panel');
    ep.scrollTop = ep.scrollHeight;
  }

  // ── APPENDIX EDITOR ──────────────────────────────────────
  function renderAppendixEditor() {
    const c = document.getElementById('appendix-editor-container');
    c.innerHTML = '';
    state.appendix.forEach(function(item, ai) {
      c.appendChild(buildAppendixCard(item, ai, state.appendix, renderAppendixEditor));
    });
  }

  // ── CERTS EDITOR ─────────────────────────────────────────
  function renderCertsEditor() {
    const c = document.getElementById('certs-editor-container');
    c.innerHTML = '';
    state.certs.forEach(function(cert, ci) {
      const card = buildSimpleCard(
        [{ label: 'Certification Name', field: 'name', value: cert.name },
         { label: 'Details',            field: 'detail', value: cert.detail }],
        ci, state.certs, renderCertsEditor
      );
      c.appendChild(card);
    });
  }

  // ── EDUCATION EDITOR ─────────────────────────────────────
  function renderEduEditor() {
    const c = document.getElementById('edu-editor-container');
    c.innerHTML = '';
    state.education.forEach(function(edu, ei) {
      const card = buildSimpleCard(
        [{ label: 'Degree / Program', field: 'degree', value: edu.degree },
         { label: 'School',           field: 'school',  value: edu.school },
         { label: 'Years',            field: 'dates',   value: edu.dates }],
        ei, state.education, renderEduEditor
      );
      c.appendChild(card);
    });
  }

  function buildAppendixCard(item, ai, arr, rerenderFn) {
    const card = document.createElement('div');
    card.className = 'appendix-card';
    const fields = document.createElement('div');
    fields.className = 'appendix-fields';

    [['Job Title','title'],['Company','company'],['Location','location'],['Date Range','dates']].forEach(function(pair) {
      const inp = document.createElement('input');
      inp.className = 'skill-tags-input';
      inp.type = 'text';
      inp.placeholder = pair[0];
      inp.value = item[pair[1]] || '';
      inp.setAttribute('data-ai', ai);
      inp.setAttribute('data-field', pair[1]);
      inp.addEventListener('input', function() {
        state.appendix[parseInt(this.getAttribute('data-ai'))][this.getAttribute('data-field')] = this.value;
        renderPreview();
      });
      fields.appendChild(inp);
    });

    const btn = document.createElement('button');
    btn.className = 'btn btn-danger';
    btn.textContent = 'x';
    btn.setAttribute('data-ai', ai);
    btn.addEventListener('click', function() {
      state.appendix.splice(parseInt(this.getAttribute('data-ai')), 1);
      renderAppendixEditor();
      renderPreview();
    });

    card.appendChild(fields);
    card.appendChild(btn);
    return card;
  }

  function buildSimpleCard(fieldDefs, idx, arr, rerenderFn) {
    const card = document.createElement('div');
    card.className = 'appendix-card';
    const fields = document.createElement('div');
    fields.className = 'appendix-fields';

    fieldDefs.forEach(function(def) {
      const inp = document.createElement('input');
      inp.className = 'skill-tags-input';
      inp.type = 'text';
      inp.placeholder = def.label;
      inp.value = def.value || '';
      inp.setAttribute('data-idx', idx);
      inp.setAttribute('data-field', def.field);
      inp.setAttribute('data-arr', arr === state.certs ? 'certs' : 'education');
      inp.addEventListener('input', function() {
        const i = parseInt(this.getAttribute('data-idx'));
        const f = this.getAttribute('data-field');
        const a = this.getAttribute('data-arr');
        state[a][i][f] = this.value;
        renderPreview();
      });
      fields.appendChild(inp);
    });

    const btn = document.createElement('button');
    btn.className = 'btn btn-danger';
    btn.textContent = 'x';
    btn.setAttribute('data-idx', idx);
    btn.setAttribute('data-arr', arr === state.certs ? 'certs' : 'education');
    btn.addEventListener('click', function() {
      const i = parseInt(this.getAttribute('data-idx'));
      const a = this.getAttribute('data-arr');
      state[a].splice(i, 1);
      if (a === 'certs') renderCertsEditor();
      else renderEduEditor();
      renderPreview();
    });

    card.appendChild(fields);
    card.appendChild(btn);
    return card;
  }

  function addAppendixItem() {
    state.appendix.push({ title: '', company: '', location: '', dates: '' });
    renderAppendixEditor();
    renderPreview();
  }

  function addCert() {
    state.certs.push({ name: '', detail: '' });
    renderCertsEditor();
    renderPreview();
  }

  function addEdu() {
    state.education.push({ degree: '', school: '', dates: '' });
    renderEduEditor();
    renderPreview();
  }

  // ── MASTER UPDATE ────────────────────────────────────────
  function update() {
    readContact();
    renderPreview();
  }

  // ── RENDER PREVIEW ───────────────────────────────────────
  function renderPreview() {
    document.getElementById('resume-preview').innerHTML = buildResumeHTML();
    const now = new Date();
    document.getElementById('stat-time').textContent =
      now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    scalePreview();
  }

  function buildResumeHTML() {
    const c = state.contact;
    const first = esc(c.firstName);
    const last  = esc(c.lastName);

    var html = '';

    // ── SIDEBAR ──
    html += '<div class="r-sidebar">';
    html += '<div class="r-sidebar-name">';
    html += '<span class="r-name-first">' + first + '</span>';
    html += '<span class="r-name-last">'  + last  + '</span>';
    html += '</div>';

    html += '<div>';
    html += '<div class="r-section-title">Contact</div>';
    if (c.location) html += '<span class="r-contact-item">' + esc(c.location) + '</span>';
    if (c.email)    html += '<span class="r-contact-item">' + esc(c.email)    + '</span>';
    if (c.phone)    html += '<span class="r-contact-item">' + esc(c.phone)    + '</span>';
    html += '</div>';

    html += '<div>';
    html += '<div class="r-section-title">Core Skills</div>';
    state.skillGroups.forEach(function(grp) {
      html += '<div class="r-skill-group-label">' + esc(grp.label) + '</div>';
      grp.tags.forEach(function(t) {
        html += '<span class="r-skill-tag">' + esc(t) + '</span>';
      });
    });
    html += '</div>';

    if (state.certs.length) {
      html += '<div><div class="r-section-title">Certifications</div>';
      state.certs.forEach(function(cert) {
        html += '<div class="r-cert-item"><strong>' + esc(cert.name) + '</strong>' + esc(cert.detail) + '</div>';
      });
      html += '</div>';
    }

    if (state.education.length) {
      html += '<div><div class="r-section-title">Education</div>';
      state.education.forEach(function(edu) {
        html += '<div class="r-edu-item"><strong>' + esc(edu.degree) + '</strong>';
        html += esc(edu.school) + (edu.dates ? ', ' + esc(edu.dates) : '');
        html += '</div>';
      });
      html += '</div>';
    }

    html += '</div>'; // /r-sidebar

    // ── MAIN ──
    html += '<div class="r-main">';

    if (state.summary) {
      html += '<div class="r-summary"><p>' + esc(state.summary) + '</p></div>';
    }

    if (state.jobs.length) {
      html += '<div>';
      html += '<div class="r-section-header"><h2>Professional Experience</h2><div class="r-rule"></div></div>';
      state.jobs.forEach(function(job) {
        html += '<div class="r-job">';
        html += '<div class="r-job-header">';
        html += '<span class="r-job-title">' + esc(job.title) + '</span>';
        html += '<span class="r-job-date">'  + esc(job.dates) + '</span>';
        html += '</div>';
        html += '<div class="r-job-company">' + esc(job.company);
        if (job.location) html += ' &middot; ' + esc(job.location);
        html += '</div>';
        if (job.bullets.length) {
          html += '<ul>';
          job.bullets.forEach(function(b) { html += '<li>' + esc(b) + '</li>'; });
          html += '</ul>';
        }
        html += '</div>';
      });
      html += '</div>';
    }

    if (state.appendix.length) {
      html += '<div>';
      html += '<div class="r-section-header"><h2>Additional Employment History</h2><div class="r-rule"></div></div>';
      html += '<div class="r-appendix-grid">';
      state.appendix.forEach(function(item) {
        html += '<div class="r-appendix-item">';
        html += '<div class="r-app-title">'   + esc(item.title)   + '</div>';
        html += '<div class="r-app-company">' + esc(item.company);
        if (item.location) html += ' &middot; ' + esc(item.location);
        html += '</div>';
        html += '<div class="r-app-date">'    + esc(item.dates)   + '</div>';
        html += '</div>';
      });
      html += '</div></div>';
    }

    html += '</div>'; // /r-main

    return html;
  }

  // ── SCALE PREVIEW ────────────────────────────────────────
  function scalePreview() {
    var panel   = document.getElementById('preview-panel');
    var wrapper = document.getElementById('preview-wrapper');
    var preview = document.getElementById('resume-preview');
    var panelW  = panel.clientWidth - 48;
    var resumeW = 816; // 8.5in at 96dpi
    var scale   = Math.min(1, panelW / resumeW);
    wrapper.style.transform       = 'scale(' + scale + ')';
    wrapper.style.transformOrigin = 'top center';
    wrapper.style.width           = resumeW + 'px';
    var resumeH = preview.scrollHeight || 1056;
    wrapper.style.height          = (resumeH * scale) + 'px';
    document.getElementById('stat-scale').textContent = Math.round(scale * 100) + '%';
  }

  // ── EXPORT PDF ───────────────────────────────────────────
  function exportPDF() {
    var btn = document.querySelector('.btn-primary');
    btn.textContent = 'Generating...';
    btn.disabled = true;

    var resumeHTML = buildResumeHTML();

    // Build the full document using DOM, not template literals
    var doc = document.implementation.createHTMLDocument('resume');
    var meta = doc.createElement('meta');
    meta.setAttribute('charset', 'UTF-8');
    doc.head.appendChild(meta);

    var gfont = doc.createElement('link');
    gfont.rel = 'stylesheet';
    gfont.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap';
    doc.head.appendChild(gfont);

    var style = doc.createElement('style');
    style.textContent = PDF_CSS;
    doc.head.appendChild(style);

    var container = document.createElement('div');
    container.id = 'resume';
    container.innerHTML = resumeHTML;
    doc.body.appendChild(container);

    // Clone into a hidden div in the current document for html2pdf
    var wrapper = document.createElement('div');
    wrapper.style.cssText = 'position:fixed;left:-9999px;top:0;width:8.5in;background:#fff;';
    var clone = document.createElement('div');
    clone.id = 'resume';
    clone.innerHTML = resumeHTML;

    // Inline the styles so html2pdf picks them up
    var styleEl = document.createElement('style');
    styleEl.textContent = PDF_CSS;
    wrapper.appendChild(styleEl);
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    var name = [state.contact.firstName, state.contact.lastName].filter(Boolean).join('_') || 'Resume';

    var opt = {
      margin:      0,
      filename:    'Resume_' + name + '.pdf',
      image:       { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF:       { unit: 'in', format: 'letter', orientation: 'portrait' },
    };

    html2pdf().set(opt).from(clone).save().then(function() {
      document.body.removeChild(wrapper);
      btn.textContent = 'Export PDF';
      btn.disabled = false;
      showToast('PDF exported successfully!');
    }).catch(function(err) {
      console.error(err);
      document.body.removeChild(wrapper);
      btn.textContent = 'Export PDF';
      btn.disabled = false;
    });
  }

  // ── RESET ────────────────────────────────────────────────
  function resetToDefault() {
    if (!confirm('Reset all fields to the default resume? This cannot be undone.')) return;
    state = JSON.parse(JSON.stringify(DEFAULT));
    populateContactFields();
    populateSummaryField();
    renderSkillsEditor();
    renderJobsEditor();
    renderAppendixEditor();
    renderCertsEditor();
    renderEduEditor();
    renderPreview();
    showToast('Reset to default resume.');
  }

  // ── TOAST ────────────────────────────────────────────────
  function showToast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(function(){ t.classList.remove('show'); }, 2800);
  }

  // ── HELPERS ──────────────────────────────────────────────
  function esc(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g,  '&amp;')
      .replace(/</g,  '&lt;')
      .replace(/>/g,  '&gt;')
      .replace(/"/g,  '&quot;');
  }

  // ── PUBLIC API ───────────────────────────────────────────
  return {
    init: init,
    toggleSection: toggleSection,
    update: update,
    addJob: addJob,
    addAppendixItem: addAppendixItem,
    addCert: addCert,
    addEdu: addEdu,
    exportPDF: exportPDF,
    resetToDefault: resetToDefault,
  };

})();

document.addEventListener('DOMContentLoaded', App.init);
