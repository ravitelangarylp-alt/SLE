/* =====================================================================
   SWAYAM-SHIKSHAKA v2 • RAMA MASCOT CONTROLLER (js/mascot.js)
   Supports: full, welcome, happy, encourage, explain
   ===================================================================== */

(function (global) {
  const POSES = {
    full: 'assets/mascot/rama-full.png',
    welcome: 'assets/mascot/rama-welcome.png',
    happy: 'assets/mascot/rama-happy.png',
    encourage: 'assets/mascot/rama-encourage.png',
    explain: 'assets/mascot/rama-explain.png'
  };

  /* 1. Inject lightweight CSS once */
  function injectStyles() {
    if (document.getElementById('rama-mascot-styles')) return;
    const style = document.createElement('style');
    style.id = 'rama-mascot-styles';
    style.textContent = `
      .rama-host {
        display: flex; align-items: center; gap: 12px;
        margin: 6px 0;
      }
      .rama-host.rama-vertical {
        flex-direction: column; text-align: center; gap: 8px;
      }
      .rama-img {
        object-fit: contain; flex-shrink: 0; display: block;
        filter: drop-shadow(0 5px 10px rgba(28, 25, 23, 0.14));
        transform-origin: bottom center;
      }
      .rama-sm { width: 72px; height: 72px; }
      .rama-md { width: 104px; height: 104px; }
      .rama-lg { width: 156px; height: 156px; }

      /* Expression Animations */
      .rama-anim-idle { animation: ramaFloat 3.2s ease-in-out infinite; }
      .rama-anim-happy { animation: ramaBounce 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) 2; }
      .rama-anim-encourage { animation: ramaNod 0.7s ease-in-out 2; }
      .rama-anim-talking { animation: ramaTalk 0.42s ease-in-out infinite alternate; }

      @keyframes ramaFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-4px); }
      }
      @keyframes ramaBounce {
        0%, 100% { transform: translateY(0) scale(1); }
        45% { transform: translateY(-10px) scale(1.06); }
      }
      @keyframes ramaNod {
        0%, 100% { transform: rotate(0deg); }
        35% { transform: rotate(-4deg); }
        70% { transform: rotate(4deg); }
      }
      @keyframes ramaTalk {
        from { transform: scaleY(1) translateY(0); }
        to { transform: scaleY(1.03) translateY(-2px); }
      }

      /* Speech Bubble */
      .rama-bubble {
        flex: 1; background: #FFFFFF; border: 2px solid #FDE68A;
        border-radius: 18px; padding: 10px 14px;
        box-shadow: 0 3px 0 #FDE68A; position: relative;
      }
      .rama-name-tag {
        display: inline-block; font-size: 0.7rem; font-weight: 800;
        color: #800000; background: #FEF9E7; border: 1px solid #FDE68A;
        padding: 1px 8px; border-radius: 999px; margin-bottom: 4px;
        font-family: 'Tiro Devanagari Sanskrit', serif;
      }
      .rama-sa {
        font-family: 'Tiro Devanagari Sanskrit', serif;
        font-size: 1.18rem; font-weight: 700; color: #800000;
        margin: 0; line-height: 1.35;
      }
      .rama-en {
        font-family: 'Outfit', system-ui, sans-serif;
        font-size: 0.84rem; color: #57534E; font-weight: 600;
        margin: 3px 0 0; line-height: 1.35;
      }

      /* Study Notes Card hosted by Rama */
      .rama-notes-wrap {
        background: #FFFFFF; border: 2px solid #FDE68A; border-radius: 20px;
        padding: 14px; box-shadow: 0 4px 0 #FDE68A; text-align: left;
      }
      .rama-notes-list {
        display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px;
        margin-top: 10px; padding-top: 10px; border-top: 1.5px solid #FEF3C7;
        font-size: 0.84rem;
      }
      .rama-notes-sa {
        font-family: 'Tiro Devanagari Sanskrit', serif;
        font-weight: 700; color: #800000; font-size: 1rem;
      }

      /* Floating Feedback Toast */
      .rama-toast {
        position: fixed; bottom: 86px; left: 50%;
        transform: translateX(-50%) translateY(20px);
        width: calc(100% - 32px); max-width: 420px;
        background: #FFFFFF; border: 2.5px solid #D4AF37;
        border-radius: 20px; padding: 10px 14px;
        display: flex; align-items: center; gap: 10px;
        box-shadow: 0 12px 30px rgba(28, 25, 23, 0.22);
        opacity: 0; pointer-events: none; z-index: 999;
        transition: opacity 0.25s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .rama-toast.show {
        opacity: 1; transform: translateX(-50%) translateY(0); pointer-events: auto;
      }
      .rama-toast.good { border-color: #16A34A; background: #F0FDF4; }
      .rama-toast.encourage { border-color: #D97706; background: #FFFBEB; }
    `;
    document.head.appendChild(style);
  }

  /* 2. Helper: Speech + Talking Animation */
  function speakWithAnim(text, imgEl) {
    try {
      if (!text || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'hi-IN';
      u.rate = 0.85;
      if (imgEl) {
        u.onstart = () => imgEl.classList.add('rama-anim-talking');
        u.onend = () => imgEl.classList.remove('rama-anim-talking');
        u.onerror = () => imgEl.classList.remove('rama-anim-talking');
      }
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function animClassFor(pose) {
    if (pose === 'happy') return 'rama-anim-happy';
    if (pose === 'encourage') return 'rama-anim-encourage';
    return 'rama-anim-idle';
  }

  let toastTimer = null;

  const RamaMascot = {
    /* Inline host (Welcome, Coach Bubble, Victory) */
    renderHTML({ pose = 'explain', sa = '', en = '', size = 'md', vertical = false, showName = true } = {}) {
      injectStyles();
      const src = POSES[pose] || POSES.explain;
      const anim = animClassFor(pose);
      return `
        <div class="rama-host ${vertical ? 'rama-vertical' : ''}">
          <img src="${src}" alt="रामः" class="rama-img rama-${size} ${anim}" />
          ${(sa || en) ? `
            <div class="rama-bubble">
              ${showName ? '<div class="rama-name-tag">रामः • मार्गदर्शकः</div>' : ''}
              ${sa ? `<p class="rama-sa">${sa}</p>` : ''}
              ${en ? `<p class="rama-en">${en}</p>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    },

    /* Mount into an element & optionally speak */
    mount(container, opts = {}) {
      injectStyles();
      const el = typeof container === 'string' ? document.getElementById(container) : container;
      if (!el) return;
      el.innerHTML = this.renderHTML(opts);
      if (opts.speakText) {
        speakWithAnim(opts.speakText, el.querySelector('.rama-img'));
      }
    },

    /* Study Notes Card hosted by Rama (explain pose) */
    noteCardHTML({ title = 'पाठ-टिप्पणी', intro = '', items = [] } = {}) {
      injectStyles();
      return `
        <div class="rama-notes-wrap">
          ${this.renderHTML({ pose: 'explain', sa: title, en: intro, size: 'sm', showName: true })}
          <div class="rama-notes-list">
            ${items.map(it => `<div><span class="rama-notes-sa">${it.sa}</span> — ${it.en}</div>`).join('')}
          </div>
        </div>
      `;
    },

    /* Pop-up Toast for instant feedback */
    toast({ pose = 'happy', sa = 'साधु! उत्तमम्!', en = '', tone = 'good', duration = 2600, speakText = '' } = {}) {
      injectStyles();
      let box = document.getElementById('ramaToastBox');
      if (!box) {
        box = document.createElement('div');
        box.id = 'ramaToastBox';
        box.className = 'rama-toast';
        document.body.appendChild(box);
      }
      clearTimeout(toastTimer);
      const src = POSES[pose] || POSES.happy;
      box.className = `rama-toast ${tone}`;
      box.innerHTML = `
        <img src="${src}" alt="रामः" class="rama-img rama-sm ${animClassFor(pose)}" />
        <div>
          <p class="rama-sa" style="font-size:1.1rem;">${sa}</p>
          ${en ? `<p class="rama-en" style="margin-top:2px;">${en}</p>` : ''}
        </div>
      `;
      requestAnimationFrame(() => box.classList.add('show'));
      if (speakText) speakWithAnim(speakText, box.querySelector('.rama-img'));
      toastTimer = setTimeout(() => box.classList.remove('show'), duration);
    }
  };

  global.RamaMascot = RamaMascot;
})(window);