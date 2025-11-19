(function globalPanicScope(){
  const defaultOptions = {
    panicKeyCombo: { ctrl: false, alt: false, shift: false, key: '`' }, // backtick
    restoreKeyCombo: { ctrl: false, alt: false, shift: false, key: 'Escape' }, // Esc
    // If redirectOnPanic is true, the page will navigate to redirectUrl on panic.
    // NOTE: navigation = no DOM restore possible afterwards.
    redirectOnPanic: true,
    redirectUrl: 'https://clever.com',
    safeTitle: 'News • Local Updates',
    animationDuration: 180 // ms
  };

  function matchCombo(e, combo){
    if (!!combo.ctrl !== !!e.ctrlKey) return false;
    if (!!combo.alt !== !!e.altKey) return false;
    if (!!combo.shift !== !!e.shiftKey) return false;
    if (combo.key.length === 1) {
      return e.key && e.key.toLowerCase() === combo.key.toLowerCase();
    }
    return e.key === combo.key || (e.key && e.key.toLowerCase() === combo.key.toLowerCase());
  }

  let isPanicked = false;
  let savedSnapshot = null;
  let options = Object.assign({}, defaultOptions);

  function initPanic(userOptions = {}) {
    options = Object.assign({}, options, userOptions || {});
    window.addEventListener('keydown', keyHandler, {capture: true});
    document.addEventListener('click', (ev) => {
      if (ev.target && ev.target.id === 'panic-restore-btn') {
        restoreFromPanic();
      }
    });
  }

  function keyHandler(e) {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
      // allow explicit restore even while typing
      if (matchCombo(e, options.restoreKeyCombo)) {
        e.preventDefault();
        restoreFromPanic();
      }
      return;
    }

    if (!isPanicked && matchCombo(e, options.panicKeyCombo)) {
      e.preventDefault();
      triggerPanic();
      return;
    }
    if (isPanicked && matchCombo(e, options.restoreKeyCombo)) {
      e.preventDefault();
      restoreFromPanic();
      return;
    }
  }

  function triggerPanic() {
    if (isPanicked) return;

    // If configured to redirect, do that immediately and return.
    if (options.redirectOnPanic && options.redirectUrl) {
      // small visual hint before navigating (optional, quick fade)
      try {
        const dur = Math.max(0, options.animationDuration || 120);
        document.documentElement.style.transition = `opacity ${dur}ms ease`;
        document.documentElement.style.opacity = '0';
        setTimeout(() => {
          // Navigate in the same tab
          window.location.href = options.redirectUrl;
        }, dur);
      } catch (err) {
        // fallback navigation
        window.location.href = options.redirectUrl;
      }
      return;
    }

    // Otherwise, use the safe-screen replacement behavior (can be restored)
    savedSnapshot = {
      title: document.title,
      bodyHTML: document.body.innerHTML,
      scrollTop: document.documentElement.scrollTop || document.body.scrollTop || 0,
      scrollLeft: document.documentElement.scrollLeft || document.body.scrollLeft || 0
    };

    const dur = options.animationDuration;
    document.documentElement.style.transition = `opacity ${dur}ms ease`;
    document.documentElement.style.opacity = '0';
    setTimeout(() => {
      document.title = options.safeTitle || ' ';
      document.body.innerHTML = options.safeHTML || '';
      const style = document.createElement('style');
      style.id = 'panic-safe-style';
      style.textContent = `
        html,body{height:100%;margin:0;background:#f8fafc;color:#0f1724}
        *{box-sizing:border-box}
      `;
      document.head.appendChild(style);
      const restoreBtn = document.getElementById('panic-restore-btn');
      if (restoreBtn) restoreBtn.focus();
      requestAnimationFrame(() => {
        document.documentElement.style.opacity = '1';
      });

      // pause/mute any media elements that might keep playing
      try {
        const mediaEls = document.querySelectorAll('audio,video');
        mediaEls.forEach(m => { try { m.pause(); m.muted = true; } catch(_){} });
      } c
