(function () {
  'use strict';

  const KEY = 'designer2x27';
  const VERSION = '1.0.0';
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
      en: 'What does your average week actually look like?',
      ru: 'Из чего на самом деле состоит ваша рабочая неделя?',
      options: [
        { en: 'Moving rectangles in Figma and waiting for PM specs', ru: 'Двигаю прямоугольники в Figma и жду ТЗ от ПМа' },
        { en: 'Polishing mockups and praying engineers match them', ru: 'Полирую макеты и молюсь, чтобы разработка их не сломала' },
        { en: 'Debating 4px padding while the product roadmap burns', ru: 'Спорю про отступ 4px, пока горит роадмап' },
        { en: 'Deciding what we build and owning the user outcome', ru: 'Определяю, что мы строим, и отвечаю за результат у пользователей' }
      ]
    },
    {
      en: 'Can you explain why a design works without saying "it feels off"?',
      ru: 'Можете объяснить, почему дизайн хорош, без фразы «что-то не чувствуется»?',
      options: [
        { en: '"I just know it when I see it" — pure vibes', ru: '«Чувствую душой, словами не объясню»' },
        { en: 'Mostly Slack screenshots covered in red arrows', ru: 'В основном скриншоты в Slack со стрелочками' },
        { en: 'I copy Linear or Stripe and call it craft', ru: 'Копирую Linear или Stripe и называю это крафтом' },
        { en: 'Written taste principles + annotated good/bad examples', ru: 'Записанные принципы вкуса и разборы «хорошо / плохо»' }
      ]
    },
    {
      en: 'How do AI agents interact with your design standards?',
      ru: 'Как ИИ-агенты работают с вашими дизайн-стандартами?',
      options: [
        { en: 'Refusing to touch AI out of pure artistic principle', ru: 'Принципиально не трогаю ИИ' },
        { en: 'Prompting in chat and manually cleaning up AI slop', ru: 'Кидаю промпты в чат и руками чищу ИИ-слоп' },
        { en: 'Shipping the first AI draft and hoping nobody notices', ru: 'Качу первый же драфт от ИИ и надеюсь, что никто не заметит' },
        { en: 'Built AGENTS.md, rules, and rubrics that agents actually follow', ru: 'Собрал AGENTS.md, правила и критерии, по которым агенты работают' }
      ]
    },
    {
      en: 'How close are you to real code and production states?',
      ru: 'Насколько вы близки к реальному коду и состояниям в продакшене?',
      options: [
        { en: '"Code is engineering\'s job — here\'s my Figma link"', ru: '«Код — дело разработчиков, вот ссылка на Figma»' },
        { en: 'Inspecting DevTools and filing passive-aggressive tickets', ru: 'Открываю DevTools и завожу пассивно-агрессивные тикеты' },
        { en: 'Vibe-coding prototypes at 2 AM that nobody can deploy', ru: 'Вайбкожу прототипы в 2 ночи, которые никто не может задеплоить' },
        { en: 'Shipping or pairing in code, checking real states & edge cases', ru: 'Правлю код или плотно веду сборку со всеми состояниями' }
      ]
    },
    {
      en: 'What happens after your design ships to production?',
      ru: 'Что происходит после того, как ваш дизайн уходит в продакшен?',
      options: [
        { en: 'Never look back — already deep in the next Figma file', ru: 'Больше не смотрю — уже в следующем файле Figma' },
        { en: 'Screenshot it for my portfolio, ignore real metrics', ru: 'Скриню в портфолио, на реальные метрики не смотрю' },
        { en: 'Rebuild the design system from scratch every 6 months', ru: 'Пересобираю дизайн-систему с нуля каждые полгода' },
        { en: 'Review real user behavior and update system rules', ru: 'Смотрю реальное поведение в проде и обновляю правила системы' }
      ]
    },
    {
      en: 'The CFO asks why we still need designers in 2027. Your answer?',
      ru: 'Финдиректор спрашивает, зачем компании дизайнеры в 2027. Ваш ответ?',
      options: [
        { en: '"I make the logo pop and keep the UI clean"', ru: '«Делаю логотип поярче и держу UI чистым»' },
        { en: '"Someone has to maintain the Figma component library"', ru: '«Кто-то же должен поддерживать библиотеку в Figma»' },
        { en: 'Quietly update LinkedIn and hope they forget my name', ru: 'Тихо обновляю LinkedIn и надеюсь, что про меня забудут' },
        { en: '"I protect product quality & character while shipping gets 10x faster"', ru: '«Держу качество и характер продукта, пока скорость растёт в 10 раз»' }
      ]
    }
  ];

  const ARCHETYPES = [
    {
      id: 'figma-fossil', min: 0, max: 3, hi: 94, lo: 86,
      name: 'Figma Fossil', ru: 'Ископаемое из Figma',
      vibe: 'Still guarding auto-layout frames while the PM ships directly from Cursor.',
      vibeRu: 'Всё ещё охраняете автолейаут, пока PM уже шипит из Cursor.',
      move: 'Stop owning mockups — pick one feature and own its real user outcome end-to-end.',
      moveRu: 'Перестаньте владеть макетами: возьмите одну фичу и отвечайте за реальный результат у пользователя.',
      roasts: [
        'Still guarding auto-layout frames while the PM ships from Cursor.',
        'Your week is rectangles. 2027 pays for outcomes.',
        'Figma is a waiting room. The product already left.'
      ],
      roastsRu: [
        'Охраняете автолейаут, пока PM шипит из Cursor.',
        'Ваша неделя — прямоугольники. В 2027 платят за результат.',
        'Figma стала залом ожидания. Продукт уже ушёл.'
      ],
      notes: [
        'your PM is already testing Cursor',
        'execution got cheap. Direction did not.',
        'the mockup is no longer the job'
      ],
      notesRu: [
        'ваш PM уже тестирует Cursor',
        'исполнение подешевело. Направление — нет.',
        'макет больше не является работой'
      ]
    },
    {
      id: 'vibe-only-art-director', min: 4, max: 6, hi: 82, lo: 68,
      name: 'Vibe-Only Art Director', ru: 'Арт-директор на ощущениях',
      vibe: 'You have taste, you just can\'t put it into words — so neither teammates nor agents can use it.',
      vibeRu: 'Вкус есть, слов нет — поэтому ни команда, ни агенты не могут им пользоваться.',
      move: 'Write down 5–7 taste principles with annotated good/bad examples and test if an agent gets them.',
      moveRu: 'Запишите 5–7 принципов вкуса с разборами «хорошо / плохо» и проверьте, понимает ли их агент.',
      roasts: [
        'You have taste. You just cannot put it into words.',
        'If the critique is "it feels off", the agent learns nothing.',
        'Vibes do not survive a handoff. Write the bar down.'
      ],
      roastsRu: [
        'Вкус есть. Сформулировать его вы пока не можете.',
        'Если критика — «что-то не то», агент ничему не учится.',
        'Ощущения не переживают передачу. Запишите планку.'
      ],
      notes: [
        'taste you cannot name is taste nobody can reuse',
        'Linear is a reference, not a personality',
        'red arrows are not a critique'
      ],
      notesRu: [
        'вкус, который нельзя назвать, нельзя переиспользовать',
        'Linear — референс, а не характер',
        'красные стрелки — ещё не критика'
      ]
    },
    {
      id: 'slop-janitor', min: 7, max: 9, hi: 66, lo: 52,
      name: 'Slop Janitor', ru: 'Уборщик ИИ-слопа',
      vibe: 'You spend 80% of your week fixing generic AI drafts by hand instead of teaching the system your rules.',
      vibeRu: '80% недели уходит на ручную уборку ИИ-черновиков вместо того, чтобы научить систему вашим правилам.',
      move: 'Build a minimal AGENTS.md + rubric so agents follow your bar before you even open the file.',
      moveRu: 'Соберите минимальный AGENTS.md и рубрику, чтобы агенты держали вашу планку ещё до открытия файла.',
      roasts: [
        'You mop AI slop by hand instead of teaching the system.',
        'The first draft is not a personality. Stop shipping it.',
        'Janitor work scales. Taste infrastructure does not, until you write it.'
      ],
      roastsRu: [
        'Вы вручную вытираете ИИ-слоп вместо того, чтобы учить систему.',
        'Первый драфт — не характер. Хватит его катить.',
        'Уборка масштабируется. Инфраструктура вкуса — нет, пока её не запишешь.'
      ],
      notes: [
        'cleaning drafts is not a 2027 career',
        'the agent will keep making the same mess',
        'your bar lives in Slack, not in the system'
      ],
      notesRu: [
        'уборка черновиков — не карьера 2027 года',
        'агент продолжит делать тот же беспорядок',
        'ваша планка живёт в Slack, а не в системе'
      ]
    },
    {
      id: 'component-monk', min: 10, max: 12, hi: 49, lo: 34,
      name: 'Component Monk', ru: 'Монах дизайн-системы',
      vibe: 'Your 400-token taxonomy is immaculate. Sadly, automation already handles the floor — humans are paid to raise the ceiling.',
      vibeRu: 'Таксономия из 400 токенов безупречна. Увы, пол уже держит автоматизация — людям платят за потолок.',
      move: 'Separate what linters/agents catch automatically from the 2–3 craft areas where your eye raises the bar.',
      moveRu: 'Отделите то, что ловят линтеры и агенты, от 2–3 зон крафта, где ваш глаз поднимает планку.',
      roasts: [
        'Immaculate tokens. Automation already owns the floor.',
        'A perfect library is table stakes. Character is the job.',
        'You maintain the system. 2027 asks who raises the ceiling.'
      ],
      roastsRu: [
        'Токены безупречны. Пол уже принадлежит автоматизации.',
        'Идеальная библиотека — гигиена. Работа — характер продукта.',
        'Вы обслуживаете систему. 2027 спрашивает, кто поднимает потолок.'
      ],
      notes: [
        'the library will not save a generic product',
        'linters already catch the easy mistakes',
        'craft is what is left after the tokens compile'
      ],
      notesRu: [
        'библиотека не спасёт безликий продукт',
        'простые ошибки уже ловят линтеры',
        'крафт — то, что остаётся после компиляции токенов'
      ]
    },
    {
      id: 'taste-infrastructure-architect', min: 13, max: 15, hi: 29, lo: 16,
      name: 'Taste Infrastructure Architect', ru: 'Архитектор вкуса и правил',
      vibe: 'You turned personal taste into rules, examples, and feedback loops. Annoyingly hard to replace.',
      vibeRu: 'Вы превратили личный вкус в правила, примеры и петли обратной связи. Заменить вас уже неприятно сложно.',
      move: 'Close the loop after every launch — feed 1–2 real production lessons back into your principles.',
      moveRu: 'Замыкайте цикл после каждого запуска: возвращайте 1–2 урока из продакшена обратно в принципы.',
      roasts: [
        'You turned taste into rules. Annoying to replace.',
        'Agents can follow your bar. Keep feeding it production truth.',
        'The CFO cannot automate a written point of view.'
      ],
      roastsRu: [
        'Вы превратили вкус в правила. Заменить вас уже неприятно.',
        'Агенты держат вашу планку. Кормите её правдой из продакшена.',
        'Финдиректор не автоматизирует записанную позицию.'
      ],
      notes: [
        'hard to replace is the compliment',
        'your rules only stay sharp if production talks back',
        'taste infrastructure beats another mockup pass'
      ],
      notesRu: [
        '«сложно заменить» — это комплимент',
        'правила остаются острыми, только если прод отвечает',
        'инфраструктура вкуса сильнее ещё одного прохода по макету'
      ]
    },
    {
      id: '2027-design-engineer', min: 16, max: 18, hi: 14, lo: 6,
      name: '2027 Design Engineer', ru: 'Дизайн-инженер 2027',
      vibe: 'You own direction, craft, agents, and production states. The CFO is quietly terrified of losing you.',
      vibeRu: 'Вы держите направление, крафт, агентов и состояния в проде. Финдиректор тихо боится вас потерять.',
      move: 'Position yourself explicitly around keeping product character intact at 10x shipping speed.',
      moveRu: 'Прямо позиционируйте себя вокруг сохранения характера продукта при скорости в 10 раз выше.',
      roasts: [
        'Direction, craft, agents, production. The CFO noticed.',
        'You ship the future and keep the product\'s character.',
        'Replaceable designers move rectangles. You own the outcome.'
      ],
      roastsRu: [
        'Направление, крафт, агенты, прод. Финдиректор это заметил.',
        'Вы шипите будущее и сохраняете характер продукта.',
        'Заменяемые дизайнеры двигают прямоугольники. Вы отвечаете за результат.'
      ],
      notes: [
        'the rare designer the CFO wants to keep',
        'speed without character is just cheaper slop',
        'you are the bar, not the bottleneck'
      ],
      notesRu: [
        'редкий дизайнер, которого финдиректор хочет оставить',
        'скорость без характера — просто более дешёвый слоп',
        'вы и есть планка, а не узкое место'
      ]
    }
  ];

  const WEAK = [
    { en: 'You still wait for specs. Direction is the job now.', ru: 'Вы всё ещё ждёте ТЗ. Работа теперь — направление.' },
    { en: 'If you cannot name the taste, an agent cannot keep it.', ru: 'Если вкус нельзя назвать, агент его не удержит.' },
    { en: 'Cleaning AI drafts by hand is a 2026 hobby, not a 2027 role.', ru: 'Ручная чистка ИИ-черновиков — хобби 2026-го, не роль 2027-го.' },
    { en: 'A Figma link is not a production state.', ru: 'Ссылка на Figma — это не состояние в продакшене.' },
    { en: 'Shipping without looking back is how systems rot.', ru: 'Релиз без взгляда назад — так гниют системы.' },
    { en: 'If the pitch is "make it pop", the CFO already has a cheaper answer.', ru: 'Если питч — «сделайте поярче», у финдиректора уже есть ответ дешевле.' }
  ];

  const FLAGS = [
    { q: 0, a: 2, en: 'You spent the sprint on 4px padding. The roadmap did not wait.', ru: 'Спринт ушёл на отступ 4px. Роадмап не ждал.' },
    { q: 3, a: 2, en: 'A 2 AM prototype nobody can deploy is not design engineering.', ru: 'Прототип в 2 ночи, который никто не задеплоит, — не дизайн-инженерия.' },
    { q: 4, a: 2, en: 'Rebuilding the system every six months is motion, not progress.', ru: 'Пересборка системы каждые полгода — движение, не прогресс.' },
    { q: 5, a: 0, en: 'The CFO heard "make it pop". That is not a 2027 pitch.', ru: 'Финдиректор услышал «сделайте поярче». Это не питч 2027 года.' }
  ];

  const UI = {
    back: ['Back', 'Назад'],
    skip: ['Skip', 'Пропустить'],
    reveal: ['Reveal my 2027 fate', 'Показать прогноз'],
    who: ['Who is this 2027 forecast for?', 'Для кого этот прогноз на 2027?'],
    placeholder: ['Name or @handle (optional)', 'Имя или @ник — необязательно'],
    download: ['Download PNG', 'Скачать PNG'],
    share: ['Share on X', 'Поделиться в X'],
    reroast: ['Re-roast', 'Перегадать'],
    retake: ['Retake', 'Пройти заново'],
    moveLabel: ['2027 Survival Move', 'Ход для выживания в 2027'],
    riskLabel: ['AI replacement risk', 'Риск замены ИИ'],
    prediction: ['2027 key prediction', 'Ключевой прогноз на 2027'],
    promo: ['Want to see how much of your work AI already does without you?', 'Хотите проверить, какую часть вашей работы ИИ уже делает без вас?'],
    promoCta: ['Try How Many Agents', 'Попробовать How Many Agents'],
    settings: ['Settings', 'Настройки'],
    theme: ['Theme', 'Тема'],
    light: ['Light', 'Светлая'],
    dark: ['Dark', 'Тёмная'],
    auto: ['Auto', 'Авто'],
    hints: ['RU hints', 'Подсказки RU'],
    on: ['On', 'Вкл'],
    off: ['Off', 'Выкл'],
    install: ['Install app', 'Установить'],
    installIos: ['Share, then Add to Home Screen.', 'Нажмите «Поделиться», затем «На экран Домой».'],
    installHint: ['Use the browser menu to install this app.', 'Установите приложение из меню браузера.'],
    del: ['Delete my data', 'Удалить мои данные'],
    delConfirm: ['Sure? Tap again to delete', 'Точно? Нажмите ещё раз'],
    delSub: ['Hints, theme and the last result stay only in this browser.', 'Подсказки, тема и последний результат хранятся только в этом браузере.'],
    about: ['Made by Ivan Ledkov. Your answers never leave your browser.', 'Сделал Иван Ледков. Ответы не покидают ваш браузер.'],
    saved: ['PNG saved', 'PNG сохранён'],
    keys: ['Keys: 1–4 pick, Enter continues, Backspace goes back.', 'Клавиши: 1–4 выбор, Enter дальше, Backspace назад.'],
    anon: ['ANONYMOUS DESIGNER', 'АНОНИМНЫЙ ДИЗАЙНЕР']
  };

  let hints = store.get('hints', false) === true;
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

  function t(pair) { return pair[0]; }
  function hintHtml(ru) { return hints ? '<span class="ru-hint">' + ru + '</span>' : ''; }
  function hintP(ru) { return hints ? '<p class="ru-hint">' + ru + '</p>' : ''; }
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

  function langToggle(id) {
    return '<div class="ds-toggle lang-toggle" id="' + id + '" role="radiogroup" aria-label="Language">' +
      '<button type="button" role="radio" data-a="hints" data-v="0" aria-checked="' + (!hints) + '">EN</button>' +
      '<button type="button" role="radio" data-a="hints" data-v="1" aria-checked="' + hints + '">EN + RU hints</button>' +
      '</div>';
  }

  function applyWelcome() {
    document.getElementById('welcomeTitleRu').hidden = !hints;
    document.getElementById('welcomeNoteRu').hidden = !hints;
    document.getElementById('welcomeAboutRu').hidden = !hints;
    document.getElementById('welcomeCtaRu').hidden = !hints;
    document.querySelectorAll('#welcomeLang [data-hints]').forEach(function (b) {
      b.setAttribute('aria-checked', (b.dataset.hints === '1') === hints ? 'true' : 'false');
    });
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
    const weak = WEAK[weakestIndex(sc.pts)];
    const roast = flag && seed === 0 ? flag.en : arch.roasts[seed];
    const roastRu = flag && seed === 0 ? flag.ru : arch.roastsRu[seed];
    const prediction = flag ? flag.en : weak.en;
    const predictionRu = flag ? flag.ru : weak.ru;
    const handle = (S.handle || '').trim();
    return {
      total: sc.total,
      arch: arch,
      risk: risk,
      roast: roast,
      roastRu: roastRu,
      note: arch.notes[seed],
      noteRu: arch.notesRu[seed],
      prediction: prediction,
      predictionRu: predictionRu,
      handle: handle,
      displayName: handle || t(UI.anon),
      displayNameRu: handle || UI.anon[1]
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
        (S.qi > 0 ? '<button class="ds-textbutton ds-arrow-start" data-a="back" type="button">' + t(UI.back) + '</button>' : '<span class="ds-t-label ds-muted">Designer2X27</span>') +
        langToggle('quizLang') +
        '</div>' +
        (S.qi > 0 && hints ? hintP('Назад') : '') +
        '<div class="ds-t-label ds-muted">' + n + ' / 06</div>' +
        '<div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="' + (S.qi + 1) + '"><div class="progress__fill" style="width:' + pct + '%"></div></div>' +
        '<h1 class="ds-t-question q-block">' + q.en + '</h1>' + hintP(q.ru) +
        '<div class="options" role="radiogroup" aria-label="' + esc(q.en) + '">' +
        q.options.map(function (o, i) {
          const on = S.ans[S.qi] === i;
          return '<button class="ds-option" type="button" role="radio" data-a="answer" data-v="' + i + '" aria-checked="' + on + '">' +
            (i + 1) + '  ' + o.en + hintHtml(o.ru) + '</button>';
        }).join('') +
        '</div>' +
        '<p class="ds-t-caption ds-muted block">' + t(UI.keys) + '</p>' + hintP(UI.keys[1]) +
        '</section>';
    },
    handle: function () {
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="back" type="button">' + t(UI.back) + '</button>' + langToggle('handleLang') + '</div>' +
        (hints ? hintP('Назад') : '') +
        '<h1 class="ds-t-heading-l screen-title">' + t(UI.who) + '</h1>' + hintP(UI.who[1]) +
        '<input class="ds-field handle-field" id="handleInput" maxlength="24" autocomplete="nickname" placeholder="' + esc(t(UI.placeholder)) + '" value="' + esc(S.handle) + '">' +
        hintP(UI.placeholder[1]) +
        '<div class="stack-actions block">' +
        '<button class="ds-action ds-arrow" data-a="reveal" type="button">' + t(UI.reveal) + '</button>' + hintP(UI.reveal[1] + ' →') +
        '<button class="ds-textbutton" data-a="skip" type="button">' + t(UI.skip) + '</button>' + hintP(UI.skip[1]) +
        '</div></section>';
    },
    result: function () {
      const f = forecast();
      return '<section>' +
        '<div class="topbar"><span class="ds-t-label ds-muted">Designer2X27</span>' + langToggle('resultLang') + '</div>' +
        '<h1 class="ds-t-heading-l screen-title">' + f.arch.name + '</h1>' + hintP(f.arch.ru) +
        '<p class="ds-t-caption ds-muted">' + esc(f.displayName) + ' · ' + f.risk + '% AI replacement risk</p>' +
        (hints ? hintP((f.handle ? f.handle : UI.anon[1]) + ' · ' + f.risk + '% риск замены ИИ') : '') +
        '<p class="ds-t-body-l roast-line">' + f.roast + '</p>' + hintP(f.roastRu) +
        '<img class="card-preview" id="cardPreview" alt="Share card: ' + esc(f.arch.name) + ', ' + f.risk + '% AI replacement risk" width="1080" height="1080">' +
        '<div class="share-block stack-actions">' +
        '<button class="ds-action ds-arrow" data-a="download" type="button">' + t(UI.download) + '</button>' + hintP(UI.download[1]) +
        '<button class="ds-action ds-arrow" data-a="share" type="button">' + t(UI.share) + '</button>' + hintP(UI.share[1]) +
        '<button class="ds-action ds-arrow" data-a="reroast" type="button">' + t(UI.reroast) + '</button>' + hintP(UI.reroast[1]) +
        '<button class="ds-textbutton" data-a="retake" type="button">' + t(UI.retake) + '</button>' + hintP(UI.retake[1]) +
        '</div>' +
        '<div class="block"><div class="ds-t-label ds-muted">' + t(UI.prediction) + '</div>' + hintP(UI.prediction[1]) +
        '<p class="ds-t-body-l">' + f.prediction + '</p>' + hintP(f.predictionRu) + '</div>' +
        '<div class="block"><div class="ds-t-label ds-muted">' + t(UI.moveLabel) + '</div>' + hintP(UI.moveLabel[1]) +
        '<p class="ds-t-body-l-strong">' + f.arch.move + '</p>' + hintP(f.arch.moveRu) + '</div>' +
        '<div class="cross-promo"><p class="ds-t-body-l">' + t(UI.promo) + '</p>' + hintP(UI.promo[1]) +
        '<p class="block"><a class="ds-action ds-arrow" href="https://how-many-agents.ledkov.design/" target="_blank" rel="noopener">' + t(UI.promoCta) + '</a></p>' +
        hintP(UI.promoCta[1] + ' →') + '</div>' +
        installBlock() +
        '<div class="block"><button class="ds-textbutton" data-a="settings" type="button">' + t(UI.settings) + '</button>' + hintP(UI.settings[1]) + '</div>' +
        '</section>';
    },
    settings: function () {
      const theme = store.get('theme', 'auto');
      const themeBtn = function (code, pair) {
        return '<button type="button" role="radio" data-a="theme" data-v="' + code + '" aria-checked="' + (theme === code) + '">' + t(pair) + '</button>';
      };
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result" type="button">' + t(UI.back) + '</button>' +
        (hints ? hintP('Назад') : '') +
        '<h1 class="ds-t-heading-l screen-title">' + t(UI.settings) + '</h1>' + hintP(UI.settings[1]) +
        '<div class="ds-row"><span class="ds-row__label">' + t(UI.hints) + '</span>' + langToggle('settingsLang') + '</div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t(UI.theme) + '</span><span class="ds-toggle" role="radiogroup" aria-label="Theme">' +
        themeBtn('light', UI.light) + themeBtn('dark', UI.dark) + themeBtn('auto', UI.auto) + '</span></div>' +
        installSettings() +
        '<div class="block"><button class="ds-textbutton" data-a="delete" type="button">' + (S.confirmDelete ? t(UI.delConfirm) : t(UI.del)) + '</button>' +
        hintP(S.confirmDelete ? UI.delConfirm[1] : UI.del[1]) +
        '<p class="ds-t-caption ds-muted">' + t(UI.delSub) + '</p>' + hintP(UI.delSub[1]) + '</div>' +
        '<div class="about"><p class="ds-t-body-l">' + t(UI.about) + '</p>' + hintP(UI.about[1]) +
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
    if (deferredInstall) return '<div class="block"><button class="ds-textbutton" data-a="install" type="button">' + t(UI.install) + '</button></div>';
    if (isIos()) return '<div class="block"><p class="install-steps">' + t(UI.installIos) + '</p>' + hintP(UI.installIos[1]) + '</div>';
    return '';
  }
  function installSettings() {
    if (standalone()) return '';
    return '<div class="ds-row"><span class="ds-row__label">' + t(UI.install) + '</span><button class="ds-textbutton ds-arrow" data-a="install" type="button">' + t(UI.install) + '</button></div>' +
      (isIos() ? '<p class="install-steps">' + t(UI.installIos) + '</p>' : '');
  }

  function render() {
    applyWelcome();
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
    const paper = resolvedColor('var(--paper)', dark ? '#121210' : '#f4f3ee');
    const ink = resolvedColor('var(--ink)', dark ? '#f1efe7' : '#16150f');
    const muted = resolvedColor('var(--muted)', dark ? '#827f75' : '#6e6c62');
    const accent = resolvedColor('var(--accent)', dark ? '#f23a26' : '#e12d1b');
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    const x = c.getContext('2d');
    const F = function (w, s) { return w + ' ' + s + 'px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif'; };
    x.fillStyle = paper; x.fillRect(0, 0, 1080, 1080);
    x.textBaseline = 'alphabetic';
    x.fillStyle = muted;
    if ('letterSpacing' in x) x.letterSpacing = '2.6px';
    x.font = F(700, 22);
    x.fillText('DESIGNER2X27', 72, 96);
    x.textAlign = 'right';
    x.fillText('2027 FORECAST', 1008, 96);
    x.textAlign = 'left';
    x.strokeStyle = ink;
    x.lineWidth = 2;
    x.beginPath(); x.moveTo(72, 128); x.lineTo(1008, 128); x.stroke();
    x.fillStyle = muted;
    x.font = F(600, 20);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillText('SCORE  ' + f.total + ' / 18', 72, 176);

    const maxW = 936;
    const SAFE_TOP = 320;
    const SAFE_BOT = 760;
    let y = 348;

    function drawLines(text, font, color, size, gap, tracking) {
      x.fillStyle = color;
      x.font = font;
      if ('letterSpacing' in x) x.letterSpacing = tracking || '0px';
      wrap(x, text, maxW).forEach(function (line) {
        x.fillText(line, 72, y + size);
        y += size + gap;
      });
    }

    drawLines(f.displayName.toUpperCase(), F(700, 22), muted, 22, 10, '2.2px');
    y += 8;
    const nameSize = f.arch.name.length > 22 ? 48 : 56;
    drawLines(f.arch.name, F(800, nameSize), ink, nameSize, 8, '-1.6px');
    if (hints) drawLines(f.arch.ru, F(500, 22), muted, 22, 8, '0px');
    y += 10;
    drawLines(f.risk + '%', F(900, 84), accent, 84, 18, '-3px');
    drawLines(f.risk + '% — ' + f.note, F(600, 24), ink, 24, 8, '0px');
    if (hints) drawLines(f.risk + '% — ' + f.noteRu, F(500, 20), muted, 20, 6, '0px');
    y += 6;
    drawLines(f.roast, F(700, 28), ink, 28, 8, '-0.4px');
    if (hints) drawLines(f.roastRu, F(500, 20), muted, 20, 6, '0px');

    if (y > SAFE_BOT - 8) {
      /* Keep core copy inside the middle third even with RU hints. */
    }
    if (y < SAFE_TOP) y = SAFE_TOP;

    x.strokeStyle = ink;
    x.beginPath(); x.moveTo(72, 812); x.lineTo(1008, 812); x.stroke();
    x.fillStyle = muted;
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

  function setHints(on) {
    hints = !!on;
    store.set('hints', hints);
    render();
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
  document.getElementById('welcomeLang').addEventListener('click', function (e) {
    const b = e.target.closest('[data-hints]');
    if (!b) return;
    setHints(b.dataset.hints === '1');
  });

  document.body.addEventListener('click', function (e) {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a, v = b.dataset.v;
    if (a === 'hints') setHints(v === '1');
    else if (a === 'back') goBack();
    else if (a === 'answer') pick(Number(v));
    else if (a === 'reveal') reveal();
    else if (a === 'skip') { S.handle = ''; reveal(); }
    else if (a === 'download') {
      Promise.resolve(S.cardBlob || S.card).then(function (blob) {
        if (blob) { saveImage(blob); toast(t(UI.saved)); }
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
      else toast(isIos() ? t(UI.installIos) : t(UI.installHint));
    } else if (a === 'delete') {
      if (!S.confirmDelete) { S.confirmDelete = true; render(); return; }
      ['hints', 'theme', 'roast', 'done', 'last'].forEach(function (k) { store.del(k); });
      clearProgress();
      hints = false; S.confirmDelete = false; S.ans = {}; S.qi = 0; S.handle = ''; S.roast = 0;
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
  applyWelcome();
})();
