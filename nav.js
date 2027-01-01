/* The "All sites" tab on every site. Its styles live in a shadow root, so it cannot change a site or be changed by one. */
(() => {
  const base = new URL('.', document.currentScript.src);
  const sites = /*sites*/[["noon","Noon"],["lull","Lull"],["dent","Dent"],["aphelion","Aphelion"],["gullet","Gullet"],["geode","Vug"],["ninefold","Ninefold"],["fenwake","Fenwake"],["loomhouse","Loomhouse"],["loom-and-lane","Loom & Lane"],["neon-harbor","Neon Harbor"],["sunlit-atrium","Sunlit Atrium"],["emberwick","Emberwick"],["tidepool-match","Tidepool"],["lantern-drift","Lantern Drift"],["vistara","Vistara"],["tarnhold","Tarnhold"],["overshoot","Overshoot"],["mordant","Mordant"],["orbit","Orbit"],["tidewick","Tidewick"]]/*end*/;
  const here = location.pathname.slice(base.pathname.length).split('/')[0];
  const at = sites.findIndex(s => s[0] === here);
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const link = (path, text, cls = '') => make('a', { href: base.href + (path ? path + '/' : ''), textContent: text, className: cls });

  const start = () => {
    const host = make('div'); host.id = 'all-sites';
    host.style.cssText = 'all:initial;position:fixed;left:0;top:50%;z-index:2147483647;';
    const root = host.attachShadow({ mode: 'open' });
    root.append(make('style', { textContent: `
      *{box-sizing:border-box;margin:0;font:500 15px/1.3 system-ui,sans-serif}
      button,a{color:inherit;cursor:pointer;text-decoration:none}
      :focus-visible{outline:3px solid #fff;outline-offset:-4px}
      .tab{position:absolute;left:0;top:0;transform:translateY(-50%);writing-mode:vertical-rl;border:0;border-radius:0 6px 6px 0;
        background:#111b;color:#fff;padding:14px 5px;font-size:13px;white-space:nowrap;transition:padding .18s,background .18s}
      .tab:hover,.tab:focus-visible{background:#111;padding-left:11px}
      nav{position:fixed;left:0;top:0;height:100%;width:min(300px,86vw);overflow:auto;overscroll-behavior:contain;background:#111;color:#fff;
        padding:18px 10px 24px;display:flex;flex-direction:column}
      nav[hidden]{display:none}
      nav a,.shut{display:block;padding:7px 12px;border-radius:4px}
      nav a:hover,.shut:hover{background:#333}
      nav a[aria-current]{background:#fff;color:#111}
      .home{font-weight:700;font-size:18px}
      .turn{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 14px}
      .turn a{background:#2b2b2b;padding:9px 12px}
      .turn small{display:block;font-size:13px;color:#c4c4c4}
      .shut{border:0;background:none;text-align:left;margin-top:12px;color:#fff}
      @media (prefers-reduced-motion:reduce){.tab{transition:none}}
      @media print{:host{display:none}}` }));
    const tab = make('button', { className: 'tab', textContent: 'All sites', type: 'button' });
    const nav = make('nav', { hidden: true }); nav.setAttribute('aria-label', 'All sites'); tab.setAttribute('aria-expanded', 'false');
    nav.append(link('', 'Portfolio home', 'home'));
    if (at >= 0) {
      const step = (by, word) => { const s = sites[(at + by + sites.length) % sites.length], a = link(s[0], ''); a.append(make('small', { textContent: word }), s[1]); return a; };
      nav.append(make('div', { className: 'turn' }, step(-1, 'Previous'), step(1, 'Next')));
    }
    for (const s of sites) { const a = link(s[0], s[1]); if (s[0] === here) a.setAttribute('aria-current', 'true'); nav.append(a); }
    const shut = make('button', { className: 'shut', textContent: 'Close', type: 'button' }); nav.append(shut);
    const show = on => { nav.hidden = !on; tab.setAttribute('aria-expanded', on); on ? nav.querySelector('a').focus() : tab.focus(); };
    tab.onclick = () => show(true); shut.onclick = () => show(false);
    root.append(tab, nav);
    /* What is done in here stays in here: many of these sites listen for keys, presses and scrolling on the whole page. */
    for (const type of ['keydown', 'keyup', 'keypress', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'wheel', 'touchmove'])
      host.addEventListener(type, e => { if (type === 'keydown' && e.key === 'Escape' && !nav.hidden) show(false); e.stopPropagation(); }, { passive: true });
    addEventListener('pointerdown', e => { if (!nav.hidden && e.target !== host) { nav.hidden = true; tab.setAttribute('aria-expanded', 'false'); } }, true);
    document.documentElement.append(host);
  };
  /* After load, so a page that builds itself on arrival is finished first. */
  document.readyState === 'complete' ? start() : addEventListener('load', start, { once: true });
})();
