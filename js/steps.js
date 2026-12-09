import { play, playDing, playBump } from './audio.js';
import { characters, genderClass } from '../data/characters.js';

function el(html) {
  const d = document.createElement('div');
  d.innerHTML = html.trim();
  return d.firstElementChild;
}

function speakerBlock(key) {
  const c = characters[key];
  return `
    <div class="speaker">
      <div class="avatar-wrap">${c.avatar}</div>
      <div class="speaker-info">
        <div class="name">${c.name}</div>
        <div class="iast">${c.iast}</div>
      </div>
    </div>
  `;
}

function showFeedback(container, ok) {
  const existing = container.querySelector('.feedback');
  if (existing) existing.remove();
  const f = el(`<div class="feedback ${ok ? 'ok' : 'bad'}">${ok ? 'साधु! ✨' : 'पुनः प्रयतताम्'}</div>`);
  container.prepend(f);
  if (ok) playDing(); else playBump();
}

export function renderStep(container, step, cb) {
  container.innerHTML = '';
  const t = step.type;
  if (t === 'intro') return renderIntro(container, step, cb);
  if (t === 'choice') return renderChoice(container, step, cb);
  if (t === 'chat-fill') return renderChatFill(container, step, cb);
  if (t === 'audio-tap') return renderAudioTap(container, step, cb);
  if (t === 'sentence-builder') return renderSentenceBuilder(container, step, cb);
}

function renderIntro(container, step, cb) {
  container.innerHTML = `
    <div class="card">
      ${speakerBlock(step.speaker)}
      <div class="phrase">${step.text}</div>
    </div>
    <div style="flex: 1;"></div>
    <button class="btn primary" data-act disabled>अग्रे</button>
  `;
  const btn = container.querySelector('[data-act]');
  play(step.audio || step.text).then(() => { btn.disabled = false; });
  btn.addEventListener('click', () => { playDing(); cb.onCorrect && cb.onCorrect(); }, { once: true });
}

function renderChoice(container, step, cb) {
  let answered = false;
  container.innerHTML = `
    <div class="card">
      ${speakerBlock(step.speaker)}
      <div class="phrase">${step.text.split(step.highlight).join(`<span class="hl ${genderClass(step.highlightGender)}">${step.highlight}</span>`)}</div>
    </div>
    <div class="options">
      ${step.options.map(o => `
        <div class="option ${genderClass(o.gender)}" data-opt="${o.id}" data-correct="${o.correct}">
          <span class="text">${o.text}</span>
        </div>
      `).join('')}
    </div>
    <div style="flex: 1;"></div>
  `;
  container.querySelector('.options').addEventListener('click', (e) => {
    const opt = e.target.closest('.option');
    if (!opt || answered) return;
    answered = true;
    const correct = opt.dataset.correct === 'true';
    container.querySelectorAll('.option').forEach(o => {
      o.style.cursor = 'default';
      if (o.dataset.correct === 'true') o.classList.add('correct');
      else if (o === opt) o.classList.add('wrong');
    });
    showFeedback(container, correct);
    if (correct) setTimeout(() => cb.onCorrect && cb.onCorrect(), 800);
  });
}

function renderChatFill(container, step, cb) {
  let answered = false;
  container.innerHTML = `
    <div class="card">
      ${speakerBlock(step.speaker)}
      <div class="phrase">${step.text.replace('___', '<span class="blank">___</span>')}</div>
    </div>
    <div class="chip-row">
      ${step.chips.map(c => `<button class="chip ${genderClass(c.gender)}" data-chip="${c.id}">${c.text}</button>`).join('')}
    </div>
    <div style="flex: 1;"></div>
  `;
  container.querySelector('.chip-row').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b || answered) return;
    answered = true;
    const correct = b.dataset.chip === step.blank;
    container.querySelectorAll('.chip').forEach(x => {
      x.style.cursor = 'default';
      if (x.dataset.chip === step.blank) x.classList.add('selected');
      else if (x === b) x.classList.add('wrong');
    });
    showFeedback(container, correct);
    if (correct) setTimeout(() => cb.onCorrect && cb.onCorrect(), 800);
  });
}

function renderAudioTap(container, step, cb) {
  let answered = false;
  container.innerHTML = `
    <div class="card">
      <div class="phrase" style="text-align: center;">${step.prompt}</div>
    </div>
    <div class="audio-tap-cards">
      ${step.choices.map(ch => {
        const c = characters[ch.id];
        return `<div class="at-card ${genderClass(c.gender)}" data-ch="${ch.id}" data-correct="${ch.correct}">
          <div class="avatar-big">${c.avatar}</div>
          <div class="name">${c.name}</div>
        </div>`;
      }).join('')}
    </div>
    <div style="flex: 1;"></div>
  `;
  play(step.audio || step.prompt);
  container.querySelector('.audio-tap-cards').addEventListener('click', (e) => {
    const cd = e.target.closest('.at-card');
    if (!cd || answered) return;
    answered = true;
    const correct = cd.dataset.correct === 'true';
    container.querySelectorAll('.at-card').forEach(x => {
      x.style.cursor = 'default';
      if (x.dataset.correct === 'true') x.classList.add('selected');
      else if (x === cd) x.classList.add('wrong');
    });
    showFeedback(container, correct);
    if (correct) setTimeout(() => cb.onCorrect && cb.onCorrect(), 800);
  });
}

function renderSentenceBuilder(container, step, cb) {
  let answered = false;
  let tray = [];
  let bank = step.chips.map(c => c.text);

  function render() {
    container.innerHTML = `
      <div class="card">
        <div class="phrase" style="text-align: center; min-height: 2.6rem;">${tray.length ? tray.join(' ') : '<span class="blank">___</span>'}</div>
      </div>
      <div class="tray" id="tray">${tray.map(w => `<span class="chip">${w}</span>`).join('')}</div>
      <div class="chip-row" id="bank">${bank.map(w => `<button class="chip" data-w="${w}">${w}</button>`).join('')}</div>
      <div class="check-row">
        <button class="btn primary" data-act>शुद्धम्?</button>
        <button class="btn ghost" data-clear>मिटय</button>
      </div>
      <div style="flex: 1;"></div>
    `;
    wire();
  }

  function wire() {
    const bankEl = container.querySelector('#bank');
    const trayEl = container.querySelector('#tray');
    bankEl.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b || answered) return;
      const w = b.dataset.w;
      tray.push(w);
      bank = bank.filter(x => x !== w);
      render();
    });
    trayEl.addEventListener('click', (e) => {
      const s = e.target.closest('.chip');
      if (!s || answered) return;
      const w = s.textContent;
      tray = tray.filter(x => x !== w);
      bank.push(w);
      render();
    });
    container.querySelector('[data-act]').addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const correct = normalize(tray.join(' ')) === normalize(step.target);
      container.querySelectorAll('.chip').forEach(x => { x.style.cursor = 'default'; });
      showFeedback(container, correct);
      if (correct) {
        setTimeout(() => cb.onCorrect && cb.onCorrect(), 800);
      } else {
        setTimeout(() => { answered = false; tray = []; bank = step.chips.map(c => c.text); render(); }, 900);
      }
    });
    container.querySelector('[data-clear]').addEventListener('click', () => { tray = []; bank = step.chips.map(c => c.text); render(); });
  }

  render();
}

function normalize(s) {
  return s.replace(/[।॥]/g, '')
    .replace(/हं/g, 'हम्')
    .replace(/ं/g, 'म्')
    .replace(/ः/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
