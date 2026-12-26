(function () {
  'use strict';

  const KEY = 'designer2x27';
  const VERSION = '1.0.1';
  const SITE = 'https://designer2x27.ledkov.design/';
  const POINTS = [
    [0, 1, 1, 3],
    [0, 1, 1, 3],
    [0, 1, 0, 3],
    [0, 1, 2, 3],
    [0, 1, 1, 3],
    [0, 1, 0, 3]
  ];

  const store = {
    get(k, d, session) {
      try {
        const v = (session ? sessionStorage : localStorage).getItem(KEY + '.' + k);
        return v === null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set(k, v, session) {
      try { (session ? sessionStorage : localStorage).setItem(KEY + '.' + k, JSON.stringify(v)); } catch (e) {}
    },
    del(k, session) {
      try { (session ? sessionStorage : localStorage).removeItem(KEY + '.' + k); } catch (e) {}
    }
  };

  const QUESTIONS = [
    {
      q: 'What does your average week actually look like?',
      options: [
        'Moving rectangles in Figma and waiting for PM specs',
        'Polishing mockups and praying engineers match them',
        'Debating 4px padding while the product roadmap burns',
        'Deciding what we build and owning the user outcome'
      ]
    },
    {
      q: 'Can you explain why a design works without saying "it feels off"?',
      options: [
        '"I just know it when I see it" — pure vibes',
        'Mostly Slack screenshots covered in red arrows',
        'I copy Linear or Stripe and call it craft',
        'Written taste principles + annotated good/bad examples'
      ]
    },
    {
      q: 'How do AI agents interact with your design standards?',
      options: [
        'Refusing to touch AI out of pure artistic principle',
        'Prompting in chat and manually cleaning up AI slop',
        'Shipping the first AI draft and hoping nobody notices',
        'Built AGENTS.md, rules, and rubrics that agents actually follow'
      ]
    },
    {
      q: 'How close are you to real code and production states?',
      options: [
        '"Code is engineering\'s job — here\'s my Figma link"',
        'Inspecting DevTools and filing passive-aggressive tickets',
        'Vibe-coding prototypes at 2 AM that nobody can deploy',
        'Shipping or pairing in code, checking real states & edge cases'
      ]
    },
    {
      q: 'What happens after your design ships to production?',
      options: [
        'Never look back — already deep in the next Figma file',
        'Screenshot it for my portfolio, ignore real metrics',
        'Rebuild the design system from scratch every 6 months',
        'Review real user behavior and update system rules'
      ]
    },
    {
      q: 'The CFO asks why we still need designers in 2027. Your answer?',
      options: [
        '"I make the logo pop and keep the UI clean"',
        '"Someone has to maintain the Figma component library"',
        'Quietly update LinkedIn and hope they forget my name',
        '"I protect product quality & character while shipping gets 10x faster"'
      ]
    }
  ];

  const ARCHETYPES = [
    {
      id: 'figma-fossil', min: 0, max: 3, hi: 94, lo: 86,
      name: 'Figma Fossil',
      move: 'Stop owning mockups — pick one feature and own its real user outcome end-to-end.',
      roasts: [
        'Still guarding auto-layout frames while the PM ships from Cursor.',
        'Your week is rectangles. 2027 pays for outcomes.',
        'Figma is a waiting room. The product already left.'
      ],
      notes: [
        'your PM is already testing Cursor',
        'execution got cheap. Direction did not.',
        'the mockup is no longer the job'
      ]
    },
    {
      id: 'vibe-only-art-director', min: 4, max: 6, hi: 82, lo: 68,
      name: 'Vibe-Only Art Director',
      move: 'Write down 5–7 taste principles with annotated good/bad examples and test if an agent gets them.',
      roasts: [
        'You have taste. You just cannot put it into words.',
        'If the critique is "it feels off", the agent learns nothing.',
        'Vibes do not survive a handoff. Write the bar down.'
      ],
      notes: [
        'taste you cannot name is taste nobody can reuse',
        'Linear is a reference, not a personality',
        'red arrows are not a critique'
      ]
    },
    {
      id: 'slop-janitor', min: 7, max: 9, hi: 66, lo: 52,
      name: 'Slop Janitor',
      move: 'Build a minimal AGENTS.md + rubric so agents follow your bar before you even open the file.',
      roasts: [
        'You mop AI slop by hand instead of teaching the system.',
        'The first draft is not a personality. Stop shipping it.',
        'Janitor work scales. Taste infrastructure does not, until you write it.'
      ],
      notes: [
        'cleaning drafts is not a 2027 career',
        'the agent will keep making the same mess',
        'your bar lives in Slack, not in the system'
      ]
    },
    {
      id: 'component-monk', min: 10, max: 12, hi: 49, lo: 34,
      name: 'Component Monk',
      move: 'Separate what linters/agents catch automatically from the 2–3 craft areas where your eye raises the bar.',
      roasts: [
        'Immaculate tokens. Automation already owns the floor.',
        'A perfect library is table stakes. Character is the job.',
        'You maintain the system. 2027 asks who raises the ceiling.'
      ],
      notes: [
        'the library will not save a generic product',
        'linters already catch the easy mistakes',
        'craft is what is left after the tokens compile'
      ]
    },
    {
      id: 'taste-infrastructure-architect', min: 13, max: 15, hi: 29, lo: 16,
      name: 'Taste Infrastructure Architect',
      move: 'Close the loop after every launch — feed 1–2 real production lessons back into your principles.',
      roasts: [
        'You turned taste into rules. Annoying to replace.',
        'Agents can follow your bar. Keep feeding it production truth.',
        'The CFO cannot automate a written point of view.'
      ],
      notes: [
        'hard to replace is the compliment',
        'your rules only stay sharp if production talks back',
        'taste infrastructure beats another mockup pass'
      ]
    },
    {
      id: '2027-design-engineer', min: 16, max: 18, hi: 14, lo: 6,
      name: '2027 Design Engineer',
      move: 'Position yourself explicitly around keeping product character intact at 10x shipping speed.',
      roasts: [
        'Direction, craft, agents, production. The CFO noticed.',
        'You ship the future and keep the product\'s character.',
        'Replaceable designers move rectangles. You own the outcome.'
      ],
      notes: [
        'the rare designer the CFO wants to keep',
        'speed without character is just cheaper slop',
        'you are the bar, not the bottleneck'
      ]
    }
  ];

  const WEAK = [
    'You still wait for specs. Direction is the job now.',
    'If you cannot name the taste, an agent cannot keep it.',
    'Cleaning AI drafts by hand is a 2026 hobby, not a 2027 role.',
    'A Figma link is not a production state.',
    'Shipping without looking back is how systems rot.',
    'If the pitch is "make it pop", the CFO already has a cheaper answer.'
  ];

  const FLAGS = [
    { q: 0, a: 2, line: 'You spent the sprint on 4px padding. The roadmap did not wait.' },
    { q: 3, a: 2, line: 'A 2 AM prototype nobody can deploy is not design engineering.' },
    { q: 4, a: 2, line: 'Rebuilding the system every six months is motion, not progress.' },
    { q: 5, a: 0, line: 'The CFO heard "make it pop". That is not a 2027 pitch.' }
  ];

  let deferredInstall = null;
  const S = {
    screen: 'welcome',
    qi: store.get('qi', 0, true) || 0,
    ans: store.get('ans', {}, true) || {},
    handle: store.get('handle', '', true) || '',
    roast: store.get('roast', 0) || 0,
    confirmDelete: false,
    card: null,
    cardBlob: null,
    cardUrl: null
  };

  const welcome = document.getElementById('welcome');
  const app = document.getElementById('app');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function saveProgress() {
    store.set('qi', S.qi, true);
    store.set('ans', S.ans, true);
    store.set('handle', S.handle, true);
  }
  function clearProgress() {
    ['qi', 'ans', 'handle'].forEach(function (k) { store.del(k, true); });
  }

  function scoreOf(ans) {
    let total = 0;
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const p = POINTS[i][ans[i]] || 0;
      pts.push(p);
      total += p;
    }
    return { total: total, pts: pts };
  }

  function archetypeOf(total) {
    return ARCHETYPES.find(function (a) { return total >= a.min && total <= a.max; }) || ARCHETYPES[0];
  }

  function riskOf(total, arch) {
    if (arch.max === arch.min) return arch.lo;
    const t = (total - arch.min) / (arch.max - arch.min);
    return Math.round(arch.hi + (arch.lo - arch.hi) * t);
  }

  function weakestIndex(pts) {
    let idx = 0;
    for (let i = 1; i < pts.length; i++) if (pts[i] < pts[idx]) idx = i;
    return idx;
  }

  function forecast() {
    const ans = [0, 1, 2, 3, 4, 5].map(function (i) { return S.ans[i]; });
    const sc = scoreOf(ans);
    const arch = archetypeOf(sc.total);
    const risk = riskOf(sc.total, arch);
    const seed = ((S.roast % 3) + 3) % 3;
    const flag = FLAGS.find(function (f) { return S.ans[f.q] === f.a; });
    const roast = flag && seed === 0 ? flag.line : arch.roasts[seed];
    const prediction = flag ? flag.line : WEAK[weakestIndex(sc.pts)];
    const handle = (S.handle || '').trim();
    return {
      total: sc.total,
      arch: arch,
      risk: risk,
      roast: roast,
      note: arch.notes[seed],
      prediction: prediction,
      handle: handle,
      displayName: handle || 'ANONYMOUS DESIGNER'
    };
  }

  function go(screen) {
    S.screen = screen;
    render();
    window.scrollTo(0, 0);
    const h = document.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  const screens = {
    question: function () {
      const q = QUESTIONS[S.qi];
      const n = String(S.qi + 1).padStart(2, '0');
      const pct = Math.round(((S.qi + 1) / 6) * 100);
      return '<section>' +
        '<div class="topbar">' +
        (S.qi > 0 ? '<button class="ds-textbutton ds-arrow-start" data-a="back" type="button">Back</button>' : '<span class="ds-t-label ds-muted">Designer2X27</span>') +
        '<div class="ds-t-label ds-muted">' + n + ' / 06</div>' +
        '</div>' +
        '<div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="' + (S.qi + 1) + '"><div class="progress__fill" style="width:' + pct + '%"></div></div>' +
        '<h1 class="ds-t-question q-block">' + q.q + '</h1>' +
        '<div class="options" role="radiogroup" aria-label="' + esc(q.q) + '">' +
        q.options.map(function (o, i) {
          const on = S.ans[S.qi] === i;
          return '<button class="ds-option" type="button" role="radio" data-a="answer" data-v="' + i + '" aria-checked="' + on + '">' +
            (i + 1) + '  ' + o + '</button>';
        }).join('') +
        '</div>' +
        '<p class="ds-t-caption ds-muted block">Keys: 1–4 pick, Enter continues, Backspace goes back.</p>' +
        '</section>';
    },
    handle: function () {
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="back" type="button">Back</button></div>' +
        '<h1 class="ds-t-heading-l screen-title">Who is this 2027 forecast for?</h1>' +
        '<input class="ds-field handle-field" id="handleInput" maxlength="24" autocomplete="nickname" placeholder="Name or @handle (optional)" value="' + esc(S.handle) + '">' +
        '<div class="stack-actions block">' +
        '<button class="ds-action ds-arrow" data-a="reveal" type="button">Reveal my 2027 fate</button>' +
        '<button class="ds-textbutton" data-a="skip" type="button">Skip</button>' +
        '</div></section>';
    },
    result: function () {
      const f = forecast();
      return '<section class="result-screen">' +
        '<h1 class="ds-sr-only">' + esc(f.arch.name) + ', ' + f.risk + '% AI replacement risk</h1>' +
        '<img class="card-preview" id="cardPreview" alt="Share card: ' + esc(f.arch.name) + ', ' + f.risk + '% AI replacement risk" width="1080" height="1080">' +
        '<div class="share-block stack-actions">' +
        '<button class="ds-action ds-arrow" data-a="download" type="button">Download PNG</button>' +
        '<button class="ds-action ds-arrow" data-a="share" type="button">Share on X</button>' +
        '<button class="ds-action ds-arrow" data-a="reroast" type="button">Re-roast</button>' +
        '<button class="ds-textbutton" data-a="retake" type="button">Retake</button>' +
        '</div>' +
        '<div class="block"><div class="ds-t-label ds-muted">2027 key prediction</div>' +
        '<p class="ds-t-body-l">' + f.prediction + '</p></div>' +
        '<div class="block"><div class="ds-t-label ds-muted">2027 Survival Move</div>' +
        '<p class="ds-t-body-l-strong">' + f.arch.move + '</p></div>' +
        '<div class="cross-promo"><p class="ds-action promo-lead">Want to see how much of your work AI already does without you?</p>' +
        '<p class="block"><a class="ds-action ds-arrow" href="https://how-many-agents.ledkov.design/" target="_blank" rel="noopener">Try How Many Agents</a></p></div>' +
        installBlock() +
        '<div class="block"><button class="ds-textbutton" data-a="settings" type="button">Settings</button></div>' +
        '</section>';
    },
    settings: function () {
      const theme = store.get('theme', 'auto');
      const themeBtn = function (code, label) {
        return '<button type="button" role="radio" data-a="theme" data-v="' + code + '" aria-checked="' + (theme === code) + '">' + label + '</button>';
      };
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result" type="button">Back</button>' +
        '<h1 class="ds-t-heading-l screen-title">Settings</h1>' +
        '<div class="ds-row"><span class="ds-row__label">Theme</span><span class="ds-toggle" role="radiogroup" aria-label="Theme">' +
        themeBtn('light', 'Light') + themeBtn('dark', 'Dark') + themeBtn('auto', 'Auto') + '</span></div>' +
        installSettings() +
        '<div class="block"><button class="ds-textbutton" data-a="delete" type="button">' + (S.confirmDelete ? 'Sure? Tap again to delete' : 'Delete my data') + '</button>' +
        '<p class="ds-t-caption ds-muted">Theme and the last result stay only in this browser.</p></div>' +
        '<div class="about"><p class="ds-t-body-l">Made by Ivan Ledkov. Your answers never leave your browser.</p>' +
        '<div class="about-links"><a class="ds-link" href="https://ledkov.design" target="_blank" rel="noopener">ledkov.design</a>' +
        '<a class="ds-link" href="https://github.com/jledkov/designer2x27" target="_blank" rel="noopener">GitHub</a></div>' +
        '<div class="about-ver ds-tnum">v' + VERSION + '</div></div></section>';
    }
  };

  function standalone() {
    return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }
  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }
  function installBlock() {
    if (standalone() || !store.get('done', false)) return '';
    if (deferredInstall) return '<div class="block"><button class="ds-textbutton" data-a="install" type="button">Install app</button></div>';
    if (isIos()) return '<div class="block"><p class="install-steps">Share, then Add to Home Screen.</p></div>';
    return '';
  }
  function installSettings() {
    if (standalone()) return '';
    return '<div class="ds-row"><span class="ds-row__label">Install app</span><button class="ds-textbutton ds-arrow" data-a="install" type="button">Install</button></div>' +
      (isIos() ? '<p class="install-steps">Share, then Add to Home Screen.</p>' : '');
  }

  function render() {
    if (S.screen === 'welcome') {
      welcome.hidden = false;
      app.hidden = true;
      return;
    }
    welcome.hidden = true;
    app.hidden = false;
    app.innerHTML = screens[S.screen]();
    if (S.screen === 'handle') {
      const input = document.getElementById('handleInput');
      if (input) input.focus();
    }
    if (S.screen === 'result') prepareCard();
  }

  function resolvedColor(cssValue, fallback) {
    const probe = document.createElement('span');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = 'position:absolute;left:-9999px;top:0;background:' + cssValue + ';color:' + cssValue;
    document.body.appendChild(probe);
    const style = getComputedStyle(probe);
    const bg = style.backgroundColor;
    const fg = style.color;
    probe.remove();
    const pick = function (v) { return v && v !== 'transparent' && v !== 'rgba(0, 0, 0, 0)' && v.indexOf('light-dark') === -1; };
    if (pick(bg) && bg !== 'rgba(0, 0, 0, 0)') return bg;
    if (pick(fg)) return fg;
    return fallback;
  }
  function themeDark() {
    const forced = document.documentElement.getAttribute('data-theme');
    if (forced === 'dark') return true;
    if (forced === 'light') return false;
    return matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function wrap(ctx, text, maxW) {
    const lines = [];
    let cur = '';
    String(text).split(' ').forEach(function (w) {
      const s = cur ? cur + ' ' + w : w;
      if (ctx.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = s;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  async function drawCard() {
    try { await document.fonts.ready; } catch (e) {}
    const f = forecast();
    const dark = themeDark();
    const accent = resolvedColor('var(--accent)', dark ? '#f23a26' : '#e12d1b');
    const onAccent = resolvedColor('var(--on-accent)', '#000000');
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    const x = c.getContext('2d');
    const F = function (w, s) { return w + ' ' + s + 'px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif'; };
    x.fillStyle = accent; x.fillRect(0, 0, 1080, 1080);
    x.textBaseline = 'alphabetic';
    x.fillStyle = onAccent;
    if ('letterSpacing' in x) x.letterSpacing = '2.6px';
    x.font = F(700, 22);
    x.fillText('DESIGNER2X27', 72, 96);
    x.textAlign = 'right';
    x.fillText('2027 FORECAST', 1008, 96);
    x.textAlign = 'left';
    x.strokeStyle = onAccent;
    x.lineWidth = 2;
    x.beginPath(); x.moveTo(72, 128); x.lineTo(1008, 128); x.stroke();
    x.font = F(600, 20);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillText('SCORE  ' + f.total + ' / 18', 72, 176);

    const maxW = 936;
    let y = 348;

    function drawLines(text, font, size, gap, tracking) {
      x.fillStyle = onAccent;
      x.font = font;
      if ('letterSpacing' in x) x.letterSpacing = tracking || '0px';
      wrap(x, text, maxW).forEach(function (line) {
        x.fillText(line, 72, y + size);
        y += size + gap;
      });
    }

    drawLines(f.displayName.toUpperCase(), F(700, 22), 22, 10, '2.2px');
    y += 8;
    const nameSize = f.arch.name.length > 22 ? 48 : 56;
    drawLines(f.arch.name, F(800, nameSize), nameSize, 8, '-1.6px');
    y += 10;
    drawLines(f.risk + '%', F(900, 84), 84, 18, '-3px');
    drawLines(f.risk + '% — ' + f.note, F(600, 24), 24, 8, '0px');
    y += 6;
    drawLines(f.roast, F(700, 28), 28, 8, '-0.4px');

    x.strokeStyle = onAccent;
    x.beginPath(); x.moveTo(72, 812); x.lineTo(1008, 812); x.stroke();
    x.fillStyle = onAccent;
    x.font = F(600, 20);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillText('designer2x27  ·  ledkov.design', 72, 868);
    x.fillText('Share the middle. The feed will crop the rest.', 72, 908);

    return new Promise(function (res) { c.toBlob(res, 'image/png'); });
  }

  function prepareCard() {
    if (S.cardUrl) { URL.revokeObjectURL(S.cardUrl); S.cardUrl = null; }
    S.card = drawCard();
    S.card.then(function (b) {
      S.cardBlob = b;
      if (!b) return;
      S.cardUrl = URL.createObjectURL(b);
      const img = document.getElementById('cardPreview');
      if (img) img.src = S.cardUrl;
    });
  }

  function fileName() {
    return 'designer2x27-' + forecast().arch.id + '.png';
  }
  function postText() {
    const f = forecast();
    return 'My 2027 designer forecast: ' + f.arch.name + ' (' + f.risk + '% AI-replaceable). Will you still be a designer in 2027?';
  }
  function saveImage(blob) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function setTheme(v) {
    store.set('theme', v);
    if (v === 'light' || v === 'dark') document.documentElement.setAttribute('data-theme', v);
    else document.documentElement.removeAttribute('data-theme');
  }

  function pick(i) {
    if (S.screen !== 'question') return;
    S.ans[S.qi] = i;
    saveProgress();
    render();
    setTimeout(function () {
      if (S.qi < 5) { S.qi++; saveProgress(); go('question'); }
      else go('handle');
    }, 250);
  }

  function goBack() {
    if (S.screen === 'question') {
      if (S.qi === 0) go('welcome');
      else { S.qi--; saveProgress(); go('question'); }
    } else if (S.screen === 'handle') {
      S.qi = 5; go('question');
    } else if (S.screen === 'settings') {
      go('result');
    }
  }

  function reveal() {
    const input = document.getElementById('handleInput');
    S.handle = input ? input.value.trim().slice(0, 24) : S.handle;
    saveProgress();
    store.set('done', true);
    store.set('last', { ans: S.ans, handle: S.handle, roast: S.roast });
    go('result');
  }

  document.getElementById('welcomeNext').addEventListener('click', function () {
    S.qi = 0;
    go('question');
  });

  document.body.addEventListener('click', function (e) {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a, v = b.dataset.v;
    if (a === 'back') goBack();
    else if (a === 'answer') pick(Number(v));
    else if (a === 'reveal') reveal();
    else if (a === 'skip') { S.handle = ''; reveal(); }
    else if (a === 'download') {
      Promise.resolve(S.cardBlob || S.card).then(function (blob) {
        if (blob) { saveImage(blob); toast('PNG saved'); }
      });
    } else if (a === 'share') {
      const url = 'https://x.com/intent/tweet?text=' + encodeURIComponent(postText()) + '&url=' + encodeURIComponent(SITE);
      window.open(url, '_blank', 'noopener');
    } else if (a === 'reroast') {
      S.roast = (S.roast + 1) % 3;
      store.set('roast', S.roast);
      render();
    } else if (a === 'retake') {
      clearProgress();
      S.ans = {}; S.qi = 0; S.handle = ''; S.roast = 0;
      store.set('roast', 0);
      go('welcome');
    } else if (a === 'settings') { S.confirmDelete = false; go('settings'); }
    else if (a === 'result') go('result');
    else if (a === 'theme') { setTheme(v); render(); }
    else if (a === 'install') {
      if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; render(); }
      else toast(isIos() ? 'Share, then Add to Home Screen.' : 'Use the browser menu to install this app.');
    } else if (a === 'delete') {
      if (!S.confirmDelete) { S.confirmDelete = true; render(); return; }
      ['hints', 'theme', 'roast', 'done', 'last'].forEach(function (k) { store.del(k); });
      clearProgress();
      S.confirmDelete = false; S.ans = {}; S.qi = 0; S.handle = ''; S.roast = 0;
      document.documentElement.removeAttribute('data-theme');
      go('welcome');
    }
  });

  document.body.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'handleInput') {
      S.handle = e.target.value.slice(0, 24);
      saveProgress();
    }
  });

  document.addEventListener('keydown', function (e) {
    const typing = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
    if (S.screen === 'welcome' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      S.qi = 0; go('question');
      return;
    }
    if (S.screen === 'question') {
      if (e.key >= '1' && e.key <= '4') { e.preventDefault(); pick(Number(e.key) - 1); }
      else if (e.key === 'Enter' && S.ans[S.qi] != null) {
        e.preventDefault();
        if (S.qi < 5) { S.qi++; saveProgress(); go('question'); }
        else go('handle');
      } else if ((e.key === 'Backspace' || e.key === 'Escape') && !typing) {
        e.preventDefault(); goBack();
      }
    } else if (S.screen === 'handle') {
      if (e.key === 'Enter') { e.preventDefault(); reveal(); }
      else if ((e.key === 'Backspace' && !typing) || e.key === 'Escape') { e.preventDefault(); goBack(); }
    } else if ((e.key === 'Backspace' || e.key === 'Escape') && !typing && S.screen === 'settings') {
      e.preventDefault(); go('result');
    }
  });

  addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (S.screen === 'result' || S.screen === 'settings') render();
  });

  if (store.get('theme', 'auto') === 'light' || store.get('theme', 'auto') === 'dark') setTheme(store.get('theme', 'auto'));
})();
