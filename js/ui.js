import { characters, genderClass } from '../data/characters.js';

const body = document.body;

function el(html) {
  const d = document.createElement('div');
  d.innerHTML = html.trim();
  return d.firstElementChild;
}

export function openOverlay(modalEl) {
  const ov = document.createElement('div');
  ov.className = 'modal-overlay open';
  ov.appendChild(modalEl);
  ov.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(ov); });
  body.appendChild(ov);
  return ov;
}
export function closeOverlay(ov) { if (ov && ov.parentNode) ov.remove(); }

export function renderVictory({ xp, streak, onNext, onNotes }) {
  const modal = el(`
    <div class="modal victory">
      <span class="badge">उत्तमम्! 🏆</span>
      <h2>स्तरम् १ पूर्णम्</h2>
      <div class="xp">+50 XP</div>
      <div class="streak">क्रमः ${streak} 🔥</div>
      <div class="actions">
        <button class="btn primary" data-next>अग्रे</button>
        <button class="btn ghost" data-notes>विवरणम् 📖</button>
      </div>
    </div>
  `);
  const ov = openOverlay(modal);
  modal.querySelector('[data-next]').addEventListener('click', () => { closeOverlay(ov); onNext && onNext(); });
  modal.querySelector('[data-notes]').addEventListener('click', () => { closeOverlay(ov); onNotes && onNotes(); });
  return ov;
}

export function renderNotesBottomSheet(onClose) {
  const sheet = el(`
    <div class="bottom-sheet open">
      <div class="sheet-backdrop"></div>
      <div class="sheet-handle"></div>
      <button class="close-sheet">&times;</button>
      <div class="panel notes">
        <h2>विवरणम् 📖</h2>
        <div class="note">
          <div class="g m">अहम्</div>
          <div class="iast">aham̐</div>
          <div class="mean">लिङ्गम्: नपुंसकलिङ्गम्। अर्थ: अहम् (I)</div>
        </div>
        <div class="note">
          <div class="g m">त्वम्</div>
          <div class="iast">tvam</div>
          <div class="mean">लिङ्गम्: पुल्लिङ्गम् / स्त्रीलिङ्गम्। अर्थ: त्वम् (you)</div>
        </div>
        <div class="note">
          <div class="g m">कः</div>
          <div class="iast">kaḥ</div>
          <div class="mean">लिङ्गम्: पुल्लिङ्गम्। अर्थ: कः? (who? masculine)</div>
        </div>
        <div class="note">
          <div class="g f">का</div>
          <div class="iast">kā</div>
          <div class="mean">लिङ्गम्: स्त्रीलिङ्गम्। अर्थ: का? (who? feminine)</div>
        </div>
      </div>
    </div>
  `);
  sheet.querySelector('.sheet-backdrop').addEventListener('click', () => closeSheet(sheet));
  sheet.querySelector('.close-sheet').addEventListener('click', () => closeSheet(sheet));
  body.appendChild(sheet);
  return sheet;
}
function closeSheet(sheet) {
  sheet.classList.remove('open');
  setTimeout(() => { if (sheet.parentNode) sheet.remove(); }, 350);
}

export function renderProfileModal(onComplete, onSkip) {
  let avatarId = 'rama';
  const gridHtml = Object.values(characters).map(c => `
    <div class="av-btn ${c.id === avatarId ? 'selected' : ''}" data-av="${c.id}">
      <div class="av-img">${c.avatar}</div>
      <div class="av-name">${c.name}</div>
    </div>
  `).join('');
  const modal = el(`
    <div class="modal profile-modal">
      <h2>नाम किम्?</h2>
      <p class="sub">अवतारं च वरणतुः</p>
      <input type="text" class="name-input" placeholder="नामं लिखतु" maxlength="20">
      <div class="avatar-grid">${gridHtml}</div>
      <div class="actions">
        <button class="btn ghost" data-skip>पश्चात्</button>
        <button class="btn primary" data-save>संग्रहय</button>
      </div>
    </div>
  `);
  const ov = openOverlay(modal);
  const input = modal.querySelector('.name-input');
  modal.querySelectorAll('.av-btn').forEach(b => {
    b.addEventListener('click', () => {
      modal.querySelectorAll('.av-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      avatarId = b.dataset.av;
    });
  });
  modal.querySelector('[data-skip]').addEventListener('click', () => { closeOverlay(ov); onSkip && onSkip(); });
  modal.querySelector('[data-save]').addEventListener('click', () => {
    const name = input.value.trim() || 'साधकः';
    closeOverlay(ov);
    onComplete && onComplete({ name, avatar: avatarId });
  });
  return ov;
}
