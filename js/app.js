import { play, playDing, playBump } from './audio.js';
import {
  getXP, addXP, getStreak, isLevelCompleted, markLevelCompleted,
  getProfile, setProfile, hasProfile
} from './storage.js';
import { renderVictory, renderNotesBottomSheet, renderProfileModal, closeOverlay } from './ui.js';
import { renderStep } from './steps.js';
import { characters } from '../data/characters.js';

const app = document.getElementById('app');
let map = null;
let current = { unitId: null, levelId: null, stepIndex: 0 };

function $$(sel, root) { return (root || app).querySelector(sel); }

function setProgress(pct) {
  const f = $$('#fill');
  if (f) f.style.width = pct + '%';
}

function renderHome() {
  app.innerHTML = `
    <header class="header">
      <div class="app-title">स्वयम्-शिक्षकः</div>
      <div class="stat">XP: ${getXP()}</div>
      <div class="stat">क्रमः ${getStreak()}</div>
    </header>
    <div class="progress-track"><div class="progress-fill" id="fill"></div></div>
    <div class="screen active" id="home">
      <h1 style="text-align:center; font-size: 1.5rem; font-weight: 800; margin: 1rem 0 0.5rem;">परिचयः</h1>
      <div class="map-list">
        ${(map.units || []).map(u => `
          <div class="card">
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 0.7rem;">
              <div class="title">${u.title}</div>
            </div>
            <div class="map-list">
              ${u.levels.map(lv => `
                <div class="map-item ${lv.unlocked ? '' : 'locked'}" data-lv="${lv.id}">
                  <div>
                    <div class="title">${lv.title}</div>
                    <div class="sub">${lv.unlocked ? 'उपलब्धम्' : 'आगन्तुके'}</div>
                  </div>
                  <div class="tag ${lv.unlocked ? '' : 'locked'}">${lv.unlocked ? 'आरभत' : 'आगन्तुके'}</div>
                  <div class="chevron">›</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      ${!map.units || map.units.length === 0 ? '<div class="empty-state">इदानेन स्तरानि न सन्ति</div>' : ''}
    </div>
  `;
}

app.addEventListener('click', (e) => {
  const item = e.target.closest('.map-item:not(.locked)');
  if (item && item.dataset.lv) startLevel(item.dataset.lv);
});

function startLevel(levelId) {
  current.levelId = levelId;
  current.stepIndex = 0;
  current.unitId = 'unit_1';
  fetch(`./data/levels/${levelId}.json`)
    .then(r => r.json())
    .then(data => {
      current.levelData = data;
      runLevel(data);
    });
}

function renderRunner() {
  app.innerHTML = `
    <header class="header">
      <div class="app-title">स्वयम्-शिक्षकः</div>
      <div class="stat">XP: ${getXP()}</div>
      <div class="stat">क्रमः ${getStreak()}</div>
    </header>
    <div class="progress-track"><div class="progress-fill" id="fill"></div></div>
    <div class="screen active" id="runner"></div>
  `;
}

function runLevel(data) {
  renderRunner();
  showStep();
}

function showStep() {
  const runner = $$('#runner');
  const data = current.levelData;
  const step = data.steps[current.stepIndex];
  setProgress(((current.stepIndex) / data.steps.length) * 100);
  renderStep(runner, step, {
    onCorrect: () => handleCorrect()
  });
}

function handleCorrect() {
  const data = current.levelData;
  if (current.stepIndex === data.steps.length - 1) {
    finishLevel();
  } else {
    current.stepIndex++;
    setProgress(((current.stepIndex) / data.steps.length) * 100);
    showStep();
  }
}

function afterProfile() {
  const xp = addXP(50);
  const streak = markLevelCompleted(current.levelId);
  renderVictory({
    xp, streak,
    onNext: () => { current = { unitId: null, levelId: null, stepIndex: 0 }; renderHome(); },
    onNotes: () => renderNotesBottomSheet()
  });
}

function finishLevel() {
  if (!hasProfile()) {
    renderProfileModal(
      (p) => { setProfile(p); afterProfile(); },
      () => { afterProfile(); }
    );
  } else {
    afterProfile();
  }
}

fetch('./data/map.json')
  .then(r => r.json())
  .then(m => { map = m; renderHome(); })
  .catch(e => { console.error(e); });
