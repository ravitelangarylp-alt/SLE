(function () {
  if (window.__SSS_PROFILE_INIT__) return;
  window.__SSS_PROFILE_INIT__ = true;

  const PROFILE_KEY = 'sss_v2_profile';
  const STATE_KEY = 'sss_v2_state';
  const BOOKMARK_KEY = 'sss_vocab_bookmarks';

  const AVATARS = [
    {
      label: 'छात्रः',
      svg: `<svg viewBox="0 0 48 48" width="32" height="32"><circle cx="24" cy="24" r="22" fill="#DBEAFE"/><path d="M12 40c2-8 22-8 24 0" fill="#1E40AF"/><circle cx="24" cy="18" r="8" fill="#FDE68A" stroke="#800000" stroke-width="1.5"/><path d="M16 17c1-6 15-6 16 0-3-3-13-3-16 0z" fill="#1C1917"/></svg>`
    },
    {
      label: 'छात्रा',
      svg: `<svg viewBox="0 0 48 48" width="32" height="32"><circle cx="24" cy="24" r="22" fill="#FCE7F3"/><path d="M12 40c2-8 22-8 24 0" fill="#BE185D"/><circle cx="24" cy="18" r="8" fill="#FDE68A" stroke="#800000" stroke-width="1.5"/><path d="M15 19c0-8 18-8 18 0l2 7h-4l-1-6c-3-2-9-2-12 0l-1 6h-4z" fill="#1C1917"/><circle cx="24" cy="15" r="1.4" fill="#DC2626"/></svg>`
    },
    {
      label: 'आचार्यः',
      svg: `<svg viewBox="0 0 48 48" width="32" height="32"><circle cx="24" cy="24" r="22" fill="#FEF3C7"/><path d="M10 40c2-9 26-9 28 0" fill="#800000"/><path d="M18 32l6 6 6-6" fill="#D4AF37"/><circle cx="24" cy="18" r="8" fill="#FDE68A" stroke="#5C0000" stroke-width="1.5"/><path d="M16 16c2-5 14-5 16 0z" fill="#44403C"/></svg>`
    },
    {
      label: 'आचार्या',
      svg: `<svg viewBox="0 0 48 48" width="32" height="32"><circle cx="24" cy="24" r="22" fill="#EDE9FE"/><path d="M10 40c2-9 26-9 28 0" fill="#6D28D9"/><circle cx="24" cy="18" r="8" fill="#FDE68A" stroke="#5C0000" stroke-width="1.5"/><path d="M15 18c1-7 17-7 18 0l1 5h-3l-1-4c-3-2-9-2-12 0l-1 4h-3z" fill="#1C1917"/><circle cx="24" cy="15" r="1.5" fill="#DC2626"/></svg>`
    },
    {
      label: 'पुस्तकम्',
      svg: `<svg viewBox="0 0 48 48" width="32" height="32"><circle cx="24" cy="24" r="22" fill="#CCFBF1"/><rect x="13" y="12" width="22" height="24" rx="3" fill="#800000"/><rect x="17" y="15" width="16" height="18" rx="1.5" fill="#FEF3C7"/><path d="M20 20h10M20 24h10M20 28h7" stroke="#800000" stroke-width="2" stroke-linecap="round"/></svg>`
    }
  ];

  const VOCAB = [
    {
      title: 'सर्वनामानि (Pronouns)',
      words: [
        ['सः', 'he / that (m)'], ['सा', 'she / that (f)'], ['तत्', 'it / that (n)'],
        ['त्वम्', 'you (sg)'], ['यूयम्', 'you all (pl)'], ['अहम्', 'I'], ['वयम्', 'we'],
        ['एषः', 'this (m)'], ['एषा', 'this (f)'], ['एतत्', 'this (n)']
      ]
    },
    {
      title: 'पुंलिङ्गम् (a-ending)',
      words: [
        ['बालकः', 'boy'], ['छात्रः', 'student (m)'], ['रामः', 'Rama'],
        ['विद्यालयः', 'school'], ['देवालयः', 'temple'], ['पाठः', 'lesson']
      ]
    },
    {
      title: 'स्त्रीलिङ्गम् (ā-ending)',
      words: [
        ['बालिका', 'girl'], ['सीता', 'Sita'], ['पाठशाला', 'school'],
        ['लता', 'creeper'], ['माला', 'garland'], ['कथा', 'story']
      ]
    },
    {
      title: 'नपुंसकलिङ्गम् (m-ending)',
      words: [
        ['फलम्', 'fruit'], ['पत्रम्', 'letter'], ['पुस्तकम्', 'book'],
        ['सत्यम्', 'truth'], ['जलम्', 'water'], ['गृहम्', 'house']
      ]
    }
  ];

  const VERB_DATA = {
    'पठ्': {
      meaning: 'to read / study',
      lat:  [['पठति','पठतः','पठन्ति'], ['पठसि','पठथः','पठथ'], ['पठामि','पठावः','पठामः']],
      lang: [['अपठत्','अपठताम्','अपठन्'], ['अपठः','अपठतम्','अपठत'], ['अपठम्','अपठाव','अपठाम']],
      lrit: [['पठिष्यति','पठिष्यतः','पठिष्यन्ति'], ['पठिष्यसि','पठिष्यथः','पठिष्यथ'], ['पठिष्यामि','पठिष्यावः','पठिष्यामः']],
      lot:  [['पठतु','पठताम्','पठन्तु'], ['पठ','पठतम्','पठत'], ['पठानि','पठाव','पठाम']]
    },
    'गम्': {
      meaning: 'to go',
      lat:  [['गच्छति','गच्छतः','गच्छन्ति'], ['गच्छसि','गच्छथः','गच्छथ'], ['गच्छामि','गच्छावः','गच्छामः']],
      lang: [['अगच्छत्','अगच्छताम्','अगच्छन्'], ['अगच्छः','अगच्छतम्','अगच्छत'], ['अगच्छम्','अगच्छाव','अगच्छाम']],
      lrit: [['गमिष्यति','गमिष्यतः','गमिष्यन्ति'], ['गमिष्यसि','गमिष्यथः','गमिष्यथ'], ['गमिष्यामि','गमिष्यावः','गमिष्यामः']],
      lot:  [['गच्छतु','गच्छताम्','गच्छन्तु'], ['गच्छ','गच्छतम्','गच्छत'], ['गच्छानि','गच्छाव','गच्छाम']]
    },
    'लिख्': {
      meaning: 'to write',
      lat:  [['लिखति','लिखतः','लिखन्ति'], ['लिखसि','लिखथः','लिखथ'], ['लिखामि','लिखावः','लिखामः']],
      lang: [['अलिखत्','अलिखताम्','अलिखन्'], ['अलिखः','अलिखतम्','अलिखत'], ['अलिखम्','अलिखाव','अलिखाम']],
      lrit: [['लेखिष्यति','लेखिष्यतः','लेखिष्यन्ति'], ['लेखिष्यसि','लेखिष्यथः','लेखिष्यथ'], ['लेखिष्यामि','लेखिष्यावः','लेखिष्यामः']],
      lot:  [['लिखतु','लिखताम्','लिखन्तु'], ['लिख','लिखतम्','लिखत'], ['लिखानि','लिखाव','लिखाम']]
    },
    'खाद्': {
      meaning: 'to eat',
      lat:  [['खादति','खादतः','खादन्ति'], ['खादसि','खादथः','खादथ'], ['खादामि','खादावः','खादामः']],
      lang: [['अखादत्','अखादताम्','अखादन्'], ['अखादः','अखादतम्','अखादत'], ['अखादम्','अखादाव','अखादाम']],
      lrit: [['खादिष्यति','खादिष्यतः','खादिष्यन्ति'], ['खादिष्यसि','खादिष्यथः','खादिष्यथ'], ['खादिष्यामि','खादिष्यावः','खादिष्यामः']],
      lot:  [['खादतु','खादताम्','खादन्तु'], ['खाद','खादतम्','खादत'], ['खादानि','खादाव','खादाम']]
    },
    'वद्': {
      meaning: 'to speak',
      lat:  [['वदति','वदतः','वदन्ति'], ['वदसि','वदथः','वदथ'], ['वदामि','वदावः','वदामः']],
      lang: [['अवदत्','अवदताम्','अवदन्'], ['अवदः','अवदतम्','अवदत'], ['अवदम्','अवदाव','अवदाम']],
      lrit: [['वदिष्यति','वदिष्यतः','वदिष्यन्ति'], ['वदिष्यसि','वदिष्यथः','वदिष्यथ'], ['वदिष्यामि','वदिष्यावः','वदिष्यामः']],
      lot:  [['वदतु','वदताम्','वदन्तु'], ['वद','वदतम्','वदत'], ['वदानि','वदाव','वदाम']]
    },
    'दृश्': {
      meaning: 'to see',
      lat:  [['पश्यति','पश्यतः','पश्यन्ति'], ['पश्यसि','पश्यथः','पश्यथ'], ['पश्यामि','पश्यावः','पश्यामः']],
      lang: [['अपश्यत्','अपश्यताम्','अपश्यन्'], ['अपश्यः','अपश्यतम्','अपश्यत'], ['अपश्यम्','अपश्याव','अपश्याम']],
      lrit: [['द्रक्ष्यति','द्रक्ष्यतः','द्रक्ष्यन्ति'], ['द्रक्ष्यसि','द्रक्ष्यथः','द्रक्ष्यथ'], ['द्रक्ष्यामि','द्रक्ष्यावः','द्रक्ष्यामः']],
      lot:  [['पश्यतु','पश्यताम्','पश्यन्तु'], ['पश्य','पश्यतम्','पश्यत'], ['पश्यानि','पश्याव','पश्याम']]
    },
    'स्था': {
      meaning: 'to stand / stay',
      lat:  [['तिष्ठति','तिष्ठतः','तिष्ठन्ति'], ['तिष्ठसि','तिष्ठथः','तिष्ठथ'], ['तिष्ठामि','तिष्ठावः','तिष्ठामः']],
      lang: [['अतिष्ठत्','अतिष्ठताम्','अतिष्ठन्'], ['अतिष्ठः','अतिष्ठतम्','अतिष्ठत'], ['अतिष्ठम्','अतिष्ठाव','अतिष्ठाम']],
      lrit: [['स्थास्यति','स्थास्यतः','स्थास्यन्ति'], ['स्थास्यसि','स्थास्यथः','स्थास्यथ'], ['स्थास्यामि','स्थास्यावः','स्थास्यामः']],
      lot:  [['तिष्ठतु','तिष्ठताम्','तिष्ठन्तु'], ['तिष्ठ','तिष्ठतम्','तिष्ठत'], ['तिष्ठानि','तिष्ठाव','तिष्ठाम']]
    }
  };

  function getProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || null; } catch { return null; }
  }
  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch {}
  }
  function getAppState() {
    try { return JSON.parse(localStorage.getItem(STATE_KEY)) || { xp: 0, streak: 1, completed: [], u2Completed: [], u3Completed: [], u4Completed: [], u5Completed: [], u6Completed: [] }; }
    catch { return { xp: 0, streak: 1, completed: [], u2Completed: [], u3Completed: [], u4Completed: [], u5Completed: [], u6Completed: [] }; }
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }
  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || []; } catch { return []; }
  }
  function removeBookmark(index) {
    try {
      const list = getBookmarks();
      if (!list[index]) return;
      list.splice(index, 1);
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(list));
    } catch {}
  }

  function showToast(msg) {
    let t = document.getElementById('sss-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'sss-toast';
      t.className = 'sss-toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  }

  function buildModal() {
    if (document.getElementById('sss-profile-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'sss-profile-overlay';
    overlay.innerHTML = `
      <div id="sss-profile-modal" role="dialog" aria-modal="true">
        <div class="sss-p-header">
          <h3 class="sss-p-title">प्रोफाइलः • Profile</h3>
          <button type="button" class="sss-p-close" id="sss-p-close-btn" aria-label="Close">✕</button>
        </div>
        <div class="sss-p-tabs">
          <button type="button" class="sss-p-tab active" data-tab="profile">स्वरूपं प्रगति च</button>
          <button type="button" class="sss-p-tab" data-tab="vocab">शब्द-शेवधिः</button>
          <button type="button" class="sss-p-tab" data-tab="verbs">धातु-धारा</button>
          <button type="button" class="sss-p-tab" data-tab="bookmarks">🔖 मम शब्दकोशः</button>
        </div>
        <div class="sss-p-body">
          <div class="sss-p-pane active" id="sss-pane-profile"></div>
          <div class="sss-p-pane" id="sss-pane-vocab"></div>
          <div class="sss-p-pane" id="sss-pane-verbs"></div>
          <div class="sss-p-pane" id="sss-pane-bookmarks"></div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.getElementById('sss-p-close-btn').addEventListener('click', close);

    overlay.querySelectorAll('.sss-p-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        overlay.querySelectorAll('.sss-p-tab').forEach((b) => b.classList.remove('active'));
        overlay.querySelectorAll('.sss-p-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById('sss-pane-' + btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });

    renderVocab();
    renderVerbsOverview();
    renderProfile();
  }

  let selectedAvatar = 0;
  let editMode = false;

  function renderProfile() {
    const pane = document.getElementById('sss-pane-profile');
    if (!pane) return;

    const profile = getProfile();
    const st = getAppState();
    const u1Done = (st.completed || []).length;
    const u2Done = (st.u2Completed || []).length;
    const u3Done = (st.u3Completed || []).length;
    const u4Done = (st.u4Completed || []).length;
    const u5Done = (st.u5Completed || []).length;
    const u6Done = (st.u6Completed || []).length;
    const totalDone = u1Done + u2Done + u3Done + u4Done + u5Done + u6Done;

    if (!profile || editMode) {
      selectedAvatar = profile ? (profile.avatar || 0) : 0;
      const curName = profile ? (profile.name || '') : '';
      pane.innerHTML = `
        <div class="sss-card">
          <h4>${profile ? 'प्रोफाइल-सम्पादनम् (Edit Profile)' : 'नूतनं प्रोफाइलम् (Create Profile)'}</h4>
          <label class="sss-label" for="sss-name-input">Your Name (नाम)</label>
          <input type="text" id="sss-name-input" class="sss-input" placeholder="Enter your name..." value="${curName.replace(/"/g, '&quot;')}" />
          <div class="sss-label">Choose Avatar (चिह्नम्)</div>
          <div class="sss-avatar-grid">
            ${AVATARS.map((a, i) => `
              <button type="button" class="sss-avatar-opt ${i === selectedAvatar ? 'selected' : ''}" data-av="${i}">
                ${a.svg}
                <span>${a.label}</span>
              </button>
            `).join('')}
          </div>
          <button type="button" class="sss-btn-pri" id="sss-save-prof-btn">Save Profile / प्रारभताम्</button>
        </div>
      `;

      pane.querySelectorAll('.sss-avatar-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedAvatar = Number(btn.dataset.av);
          pane.querySelectorAll('.sss-avatar-opt').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });

      document.getElementById('sss-save-prof-btn').addEventListener('click', () => {
        const nameEl = document.getElementById('sss-name-input');
        const name = (nameEl.value || '').trim();
        if (!name) { nameEl.focus(); showToast('Please enter your name'); return; }
        saveProfile({ name, avatar: selectedAvatar, updatedAt: Date.now() });
        editMode = false;
        renderProfile();
        showToast('Profile saved!');
      });
      return;
    }

    const avObj = AVATARS[profile.avatar || 0] || AVATARS[0];
    pane.innerHTML = `
      <div class="sss-card">
        <div class="sss-user-head">
          <div class="sss-user-avatar">${avObj.svg}</div>
          <div>
            <p class="sss-user-name">${profile.name}</p>
            <p class="sss-user-sub">${avObj.label} • स्वयं-शिक्षकः</p>
          </div>
        </div>
        <div class="sss-stats-grid">
          <div class="sss-stat-box"><div class="sss-stat-val">${st.xp || 0}</div><div class="sss-stat-lbl">XP</div></div>
          <div class="sss-stat-box"><div class="sss-stat-val">${st.streak || 1}</div><div class="sss-stat-lbl">Streak</div></div>
          <div class="sss-stat-box"><div class="sss-stat-val">${totalDone}</div><div class="sss-stat-lbl">Levels</div></div>
        </div>
        <button type="button" class="sss-btn-sec" id="sss-edit-prof-btn" style="width:100%;">Edit Name / Avatar</button>
      </div>
      <div class="sss-card">
        <h4>प्रगति-विवरणम् (Progress)</h4>
        <div style="font-size:0.84rem; line-height:1.6;">
          <div>Unit 1 (परिचयः): <strong>${u1Done}</strong> levels done</div>
          <div>Unit 2 (सः सा तत्): <strong>${u2Done}</strong> levels done</div>
          <div>Unit 3 (तञ्जावूरम्): <strong>${u3Done}</strong> levels done</div>
          <div>Unit 4 (अकथितं): <strong>${u4Done}</strong> levels done</div>
          <div>Unit 5 (अवश्यम्): <strong>${u5Done}</strong> levels done</div>
          <div>Unit 6 (स्वयं-शिक्षकः): <strong>${u6Done}</strong> levels done</div>
        </div>
        <div class="sss-btn-row">
          <button type="button" class="sss-btn-sec" id="sss-copy-btn">Copy Summary</button>
          <button type="button" class="sss-btn-danger" id="sss-reset-btn">Reset Progress</button>
        </div>
      </div>
    `;

    document.getElementById('sss-edit-prof-btn').addEventListener('click', () => { editMode = true; renderProfile(); });
    document.getElementById('sss-copy-btn').addEventListener('click', () => {
      const summary = `Samskrita Swayam-Shikshaka\nName: ${profile.name}\nXP: ${st.xp || 0} | Streak: ${st.streak || 1}\nCompleted: U1(${u1Done}), U2(${u2Done}), U3(${u3Done}), U4(${u4Done}), U5(${u5Done}), U6(${u6Done})`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(() => showToast('Summary copied!')).catch(() => showToast('Copy failed'));
      }
    });
    document.getElementById('sss-reset-btn').addEventListener('click', () => {
      if (confirm('Reset all XP and completed level progress?')) {
        localStorage.removeItem(STATE_KEY);
        renderProfile();
        showToast('Progress reset');
      }
    });
  }

  function renderVocab() {
    const pane = document.getElementById('sss-pane-vocab');
    if (!pane) return;
    pane.innerHTML = VOCAB.map((g, gi) => `
      <div class="sss-card">
        <h4>${g.title}</h4>
        <div class="sss-chip-group">
          ${g.words.map(([sa, en]) => `<button type="button" class="sss-chip" data-gi="${gi}" data-sa="${sa}" data-en="${en}" title="${en}">${sa}</button>`).join('')}
        </div>
        <div class="sss-vocab-hint" id="sss-vh-${gi}">Tap any word for its short meaning</div>
      </div>
    `).join('');

    pane.querySelectorAll('.sss-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const gi = btn.dataset.gi;
        pane.querySelectorAll(`.sss-chip[data-gi="${gi}"]`).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const hint = document.getElementById(`sss-vh-${gi}`);
        if (hint) hint.innerHTML = `<strong>${btn.dataset.sa}</strong> &nbsp;—&nbsp; ${btn.dataset.en}`;
      });
    });
  }

  function renderBookmarks() {
    const pane = document.getElementById('sss-pane-bookmarks');
    if (!pane) return;
    const list = getBookmarks();
    if (!list || list.length === 0) {
      pane.innerHTML = `
        <div class="sss-card sss-empty-card">
          <p class="sss-empty-msg">अद्यापि किमपि न रक्षितम्। (No bookmarks yet)</p>
        </div>`;
      return;
    }
    pane.innerHTML = list.map((entry, bi) => `
      <div class="sss-card sss-bookmark-card" data-bi="${bi}">
        <div class="sss-bookmark-head">
          <h4>${esc(entry.category)}</h4>
          <button type="button" class="sss-bookmark-remove" data-bi="${bi}" aria-label="Remove bookmark">✕</button>
        </div>
        <div class="sss-chip-group">
          ${(entry.items || []).map((it) => `
            <button type="button" class="sss-chip sss-bm-chip" data-sa="${esc(it.sa)}" title="${esc(it.en)}">${esc(it.emoji)} ${esc(it.sa)}</button>
          `).join('')}
        </div>
        ${entry.savedAt ? `<div class="sss-bookmark-meta">Saved ${new Date(entry.savedAt).toLocaleDateString()}</div>` : ''}
      </div>
    `).join('');

    pane.querySelectorAll('.sss-bm-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sa = btn.dataset.sa;
        if (window.AudioEngine && typeof window.AudioEngine.speak === 'function') {
          try { window.AudioEngine.speak(sa); } catch {}
        }
      });
    });

    pane.querySelectorAll('.sss-bookmark-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeBookmark(Number(btn.dataset.bi));
        renderBookmarks();
        showToast('Bookmark removed!');
      });
    });
  }

  function renderVerbsOverview() {
    const pane = document.getElementById('sss-pane-verbs');
    if (!pane) return;
    const roots = Object.keys(VERB_DATA);
    pane.innerHTML = `
      <div class="sss-card">
        <h4>धातु-धारा (Tap a verb for 9-Box Chart)</h4>
        <table class="sss-verb-table">
          <thead>
            <tr><th>धातुः</th><th>लट्</th><th>लङ्</th><th>लृट्</th><th>द्विवचनम्</th></tr>
          </thead>
          <tbody>
            ${roots.map((r) => {
              const v = VERB_DATA[r];
              return `
                <tr class="sss-verb-row" data-root="${r}">
                  <td class="sa" style="color:#800000;">${r}</td>
                  <td class="sa">${v.lat[0][0]}</td>
                  <td class="sa">${v.lang[0][0]}</td>
                  <td class="sa">${v.lrit[0][0]}</td>
                  <td class="sa sss-dual-blur">${v.lat[0][1]}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
        <div class="sss-note">Tap any row above to open its full 3×3 (9-Box) table!</div>
      </div>
    `;
    pane.querySelectorAll('.sss-verb-row').forEach((row) => {
      row.addEventListener('click', () => renderVerb9Box(row.dataset.root, 'lat'));
    });
  }

  function renderVerb9Box(root, lakara) {
    const pane = document.getElementById('sss-pane-verbs');
    const v = VERB_DATA[root];
    if (!pane || !v) return;
    const grid = v[lakara] || v.lat;
    const purushas = ['प्रथमः', 'मध्यमः', 'उत्तमः'];
    const lakNames = { lat: 'लट्', lang: 'लङ्', lrit: 'लृट्', lot: 'लोट्' };

    pane.innerHTML = `
      <div class="sss-card">
        <button type="button" class="sss-back-link" id="sss-verb-back">← Back to all verbs</button>
        <h4>${root} धातुः (${v.meaning}) — ${lakNames[lakara]}</h4>
        <div class="sss-lakara-pills">
          ${['lat', 'lang', 'lrit', 'lot'].map((k) => `<button type="button" class="sss-lak-btn ${k === lakara ? 'active' : ''}" data-lak="${k}">${lakNames[k]}</button>`).join('')}
        </div>
        <table class="sss-verb-table">
          <thead>
            <tr><th>पुरुषः</th><th>एकवचनम्</th><th>द्विवचनम्</th><th>बहुवचनम्</th></tr>
          </thead>
          <tbody>
            ${grid.map((row, i) => `
              <tr>
                <td class="sa" style="color:#5C0000; background:#FDF8EE;">${purushas[i]}</td>
                <td class="sa">${row[0]}</td>
                <td class="sa sss-dual-blur">${row[1]}</td>
                <td class="sa">${row[2]}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="sss-note">द्विवचनम् (Dual) unlocks in a later level.</div>
      </div>
    `;
    document.getElementById('sss-verb-back').addEventListener('click', renderVerbsOverview);
    pane.querySelectorAll('.sss-lak-btn').forEach((btn) => {
      btn.addEventListener('click', () => renderVerb9Box(root, btn.dataset.lak));
    });
  }

  function injectTriggerButton() {
    if (document.querySelector('.sss-profile-trigger')) return;
    const host = document.querySelector('.top-pills') || document.querySelector('.top-bar') || document.querySelector('.hud');
    if (!host) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sss-profile-trigger';
    btn.title = 'Profile';
    btn.setAttribute('aria-label', 'Open Profile');
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 20c1.5-4 12.5-4 14 0"/></svg>`;
    btn.addEventListener('click', open);
    host.appendChild(btn);
  }

  function open() {
    buildModal();
    editMode = false;
    renderProfile();
    renderVerbsOverview();
    renderBookmarks();
    document.getElementById('sss-profile-overlay').classList.add('open');
  }
  function close() {
    const ov = document.getElementById('sss-profile-overlay');
    if (ov) ov.classList.remove('open');
  }

  window.ProfileDrawer = { open, close };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectTriggerButton);
  } else {
    injectTriggerButton();
  }
})();
