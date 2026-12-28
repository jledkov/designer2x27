(function () {
  'use strict';

  const KEY = 'designer2x27';
  const VERSION = '1.0.7';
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
      ru: 'Можете объяснить, почему дизайн работает, без фразы «что-то не чувствуется»?',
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
      name: { en: 'Figma Fossil', ru: 'Ископаемое из Figma' },
      move: {
        en: 'Stop owning mockups — pick one feature and own its real user outcome end-to-end.',
        ru: 'Перестаньте владеть макетами: возьмите одну фичу и отвечайте за реальный результат у пользователя.'
      },
      roasts: {
        en: [
          'Still guarding auto-layout frames while the PM ships from Cursor.',
          'Your week is rectangles. 2027 pays for outcomes.',
          'Figma is a waiting room. The product already left.'
        ],
        ru: [
          'Охраняете автолейаут, пока PM шипит из Cursor.',
          'Ваша неделя — прямоугольники. В 2027 платят за результат.',
          'Figma стала залом ожидания. Продукт уже ушёл.'
        ]
      }
    },
    {
      id: 'vibe-only-art-director', min: 4, max: 6, hi: 82, lo: 68,
      name: { en: 'Vibe-Only Art Director', ru: 'Арт-директор на ощущениях' },
      move: {
        en: 'Write down 5–7 taste principles with annotated good/bad examples and test if an agent gets them.',
        ru: 'Запишите 5–7 принципов вкуса с разборами «хорошо / плохо» и проверьте, понимает ли их агент.'
      },
      roasts: {
        en: [
          'You have taste. You just cannot put it into words.',
          'If the critique is "it feels off", the agent learns nothing.',
          'Vibes do not survive a handoff. Write the bar down.'
        ],
        ru: [
          'Вкус есть. Сформулировать его вы пока не можете.',
          'Если критика — «что-то не то», агент ничему не учится.',
          'Ощущения не переживают передачу. Запишите планку.'
        ]
      }
    },
    {
      id: 'slop-janitor', min: 7, max: 9, hi: 66, lo: 52,
      name: { en: 'Slop Janitor', ru: 'Уборщик ИИ-слопа' },
      move: {
        en: 'Build a minimal AGENTS.md + rubric so agents follow your bar before you even open the file.',
        ru: 'Соберите минимальный AGENTS.md и рубрику, чтобы агенты держали вашу планку ещё до открытия файла.'
      },
      roasts: {
        en: [
          'You mop AI slop by hand instead of teaching the system.',
          'The first draft is not a personality. Stop shipping it.',
          'Janitor work scales. Taste infrastructure does not, until you write it.'
        ],
        ru: [
          'Вы вручную вытираете ИИ-слоп вместо того, чтобы учить систему.',
          'Первый драфт — не характер. Хватит его катить.',
          'Уборка масштабируется. Инфраструктура вкуса — нет, пока её не запишешь.'
        ]
      }
    },
    {
      id: 'component-monk', min: 10, max: 12, hi: 49, lo: 34,
      name: { en: 'Component Monk', ru: 'Монах дизайн-системы' },
      move: {
        en: 'Separate what linters/agents catch automatically from the 2–3 craft areas where your eye raises the bar.',
        ru: 'Отделите то, что ловят линтеры и агенты, от 2–3 зон крафта, где ваш глаз поднимает планку.'
      },
      roasts: {
        en: [
          'Immaculate tokens. Automation already owns the floor.',
          'A perfect library is table stakes. Character is the job.',
          'You maintain the system. 2027 asks who raises the ceiling.'
        ],
        ru: [
          'Токены безупречны. Пол уже принадлежит автоматизации.',
          'Идеальная библиотека — гигиена. Работа — характер продукта.',
          'Вы обслуживаете систему. 2027 спрашивает, кто поднимает потолок.'
        ]
      }
    },
    {
      id: 'taste-infrastructure-architect', min: 13, max: 15, hi: 29, lo: 16,
      name: { en: 'Taste Infrastructure Architect', ru: 'Архитектор вкуса и правил' },
      move: {
        en: 'Close the loop after every launch — feed 1–2 real production lessons back into your principles.',
        ru: 'Замыкайте цикл после каждого запуска: возвращайте 1–2 урока из продакшена обратно в принципы.'
      },
      roasts: {
        en: [
          'You turned taste into rules. Annoying to replace.',
          'Agents can follow your bar. Keep feeding it production truth.',
          'The CFO cannot automate a written point of view.'
        ],
        ru: [
          'Вы превратили вкус в правила. Заменить вас уже неприятно.',
          'Агенты держат вашу планку. Кормите её правдой из продакшена.',
          'Финдиректор не автоматизирует записанную позицию.'
        ]
      }
    },
    {
      id: '2027-design-engineer', min: 16, max: 18, hi: 14, lo: 6,
      name: { en: '2027 Design Engineer', ru: 'Дизайн-инженер 2027' },
      move: {
        en: 'Position yourself explicitly around keeping product character intact at 10x shipping speed.',
        ru: 'Прямо позиционируйте себя вокруг сохранения характера продукта при скорости в 10 раз выше.'
      },
      roasts: {
        en: [
          'Direction, craft, agents, production. The CFO noticed.',
          'You ship the future and keep the product\'s character.',
          'Replaceable designers move rectangles. You own the outcome.'
        ],
        ru: [
          'Направление, крафт, агенты, прод. Финдиректор это заметил.',
          'Вы шипите будущее и сохраняете характер продукта.',
          'Заменяемые дизайнеры двигают прямоугольники. Вы отвечаете за результат.'
        ]
      }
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
    en: {
      findOut: 'Find out',
      welcome: 'Will you still be a designer in 2027?',
      langTitle: 'Choose your language',
      langHint: 'You can change this in settings.',
      back: 'Back',
      skip: 'Skip',
      reveal: 'Reveal my 2027 fate',
      who: 'Who is this 2027 forecast for?',
      placeholder: 'Name or @handle (optional)',
      share: 'Share',
      download: 'Download PNG',
      reroast: 'Re-roast',
      retake: 'Retake',
      prediction: '2027 key prediction',
      moveLabel: '2027 Survival Move',
      promo: 'Want to see how much of your work AI already does without you?',
      promoCta: 'Try How Many Agents',
      settings: 'Settings',
      language: 'Language',
      theme: 'Theme',
      light: 'Light',
      dark: 'Dark',
      auto: 'Auto',
      install: 'Install app',
      installCta: 'Install',
      installIos: 'Share, then Add to Home Screen.',
      installHint: 'Use the browser menu to install this app.',
      del: 'Delete my data',
      delConfirm: 'Sure? Tap again to delete',
      delSub: 'Language, theme and the last result stay only in this browser.',
      about: 'Made by Ivan Ledkov. Your answers stay in your browser. Page views are counted with Vercel Web Analytics.',
      saved: 'PNG saved',
      copied: 'Card copied',
      cardQ: 'Will I still be a designer in 2027?',
      post: 'My 2027 designer forecast: {name} ({chance}% chance of still being a designer). Will you still be a designer in 2027? {url}',
      chanceHidden: '{name}, {chance}% chance of still being a designer',
      cardAlt: 'Share card: {name}, {chance}% chance of still being a designer',
      updated: 'Updated. Reload for the latest version.'
    },
    ru: {
      findOut: 'Узнать',
      welcome: 'Вы всё ещё будете дизайнером в 2027?',
      langTitle: 'Выберите язык',
      langHint: 'Язык можно поменять в настройках.',
      back: 'Назад',
      skip: 'Пропустить',
      reveal: 'Показать прогноз',
      who: 'Для кого этот прогноз на 2027?',
      placeholder: 'Имя или @ник — необязательно',
      share: 'Поделиться',
      download: 'Скачать PNG',
      reroast: 'Перегадать',
      retake: 'Пройти заново',
      prediction: 'Ключевой прогноз на 2027',
      moveLabel: 'Ход для выживания в 2027',
      promo: 'Хотите проверить, какую часть вашей работы ИИ уже делает без вас?',
      promoCta: 'Попробовать How Many Agents',
      settings: 'Настройки',
      language: 'Язык',
      theme: 'Тема',
      light: 'Светлая',
      dark: 'Тёмная',
      auto: 'Авто',
      install: 'Установить приложение',
      installCta: 'Установить',
      installIos: 'Нажмите «Поделиться», затем «На экран Домой».',
      installHint: 'Установите приложение из меню браузера.',
      del: 'Удалить мои данные',
      delConfirm: 'Точно? Нажмите ещё раз',
      delSub: 'Язык, тема и последний результат хранятся только в этом браузере.',
      about: 'Сделал Иван Ледков. Ответы остаются в браузере. Просмотры страниц считает Vercel Web Analytics.',
      saved: 'PNG сохранён',
      copied: 'Карточка скопирована',
      cardQ: 'Останусь ли я дизайнером в 2027?',
      post: 'Мой прогноз на 2027: {name} ({chance}% шанс остаться дизайнером). Вы всё ещё будете дизайнером в 2027? {url}',
      chanceHidden: '{name}, {chance}% шанс остаться дизайнером',
      cardAlt: 'Карточка: {name}, {chance}% шанс остаться дизайнером',
      updated: 'Обновлено. Перезагрузите страницу.'
    }
  };

  function detectLang() {
    const saved = store.get('lang', null);
    if (saved === 'ru' || saved === 'en') return saved;
    return (navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en';
  }

  let lang = detectLang();
  let deferredInstall = null;
  const S = {
    screen: 'welcome',
    qi: store.get('qi', 0, true) || 0,
    ans: store.get('ans', {}, true) || {},
    order: store.get('order', null, true),
    handle: store.get('handle', '', true) || '',
    roast: store.get('roast', 0) || 0,
    confirmDelete: false,
    card: null,
    cardBlob: null,
    cardUrl: null
  };

  const welcome = document.getElementById('welcome');
  const app = document.getElementById('app');

  function t(key, vars) {
    let s = (UI[lang] && UI[lang][key]) || UI.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function loc(pair) { return pair[lang] || pair.en; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function saveProgress() {
    store.set('qi', S.qi, true);
    store.set('ans', S.ans, true);
    store.set('order', S.order, true);
    store.set('handle', S.handle, true);
  }
  function clearProgress() {
    ['qi', 'ans', 'order', 'handle'].forEach(function (k) { store.del(k, true); });
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function ensureOrder() {
    if (S.order && S.order.length === 6) return;
    S.order = QUESTIONS.map(function (q) {
      return shuffle(q.options.map(function (_, i) { return i; }));
    });
    saveProgress();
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
    const x = (total - arch.min) / (arch.max - arch.min);
    return Math.round(arch.hi + (arch.lo - arch.hi) * x);
  }

  function weakestIndex(pts) {
    let idx = 0;
    for (let i = 1; i < pts.length; i++) if (pts[i] < pts[idx]) idx = i;
    return idx;
  }

  function sentenceCase(name) {
    if (lang === 'ru') return name;
    return name.charAt(0) + name.slice(1).toLowerCase();
  }

  function optionLabel(text) {
    return esc(text).replace(/(\S+)$/, '<span class="opt-tail ds-arrow">$1</span>');
  }

  function forecast() {
    const ans = [0, 1, 2, 3, 4, 5].map(function (i) { return S.ans[i]; });
    const sc = scoreOf(ans);
    const arch = archetypeOf(sc.total);
    const risk = riskOf(sc.total, arch);
    const seed = ((S.roast % 3) + 3) % 3;
    const flag = FLAGS.find(function (f) { return S.ans[f.q] === f.a; });
    const roast = flag && seed === 0 ? loc(flag) : loc(arch.roasts)[seed];
    const prediction = flag ? loc(flag) : loc(WEAK[weakestIndex(sc.pts)]);
    const handle = (S.handle || '').trim();
    return {
      total: sc.total,
      arch: arch,
      name: loc(arch.name),
      move: loc(arch.move),
      risk: risk,
      chance: 100 - risk,
      roast: roast,
      prediction: prediction,
      handle: handle
    };
  }

  function applyChrome() {
    document.documentElement.lang = lang;
    const title = document.getElementById('welcomeTitle');
    const cta = document.getElementById('welcomeNext');
    if (title) title.textContent = t('welcome');
    if (cta) cta.childNodes[0].textContent = t('findOut') + ' ';
    const update = document.getElementById('updateToast');
    if (update) update.textContent = t('updated');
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

  function socialLinks() {
    const text = postText();
    const url = SITE;
    const items = [
      ['Telegram', 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text)],
      ['X', 'https://x.com/intent/tweet?text=' + encodeURIComponent(text)],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)],
      ['WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(text)],
      ['VK', 'https://vk.com/share.php?url=' + encodeURIComponent(url) + '&title=' + encodeURIComponent(text)]
    ];
    return '<div class="share-nets">' + items.map(function (it) {
      return '<a class="ds-textbutton ds-arrow" href="' + it[1] + '" target="_blank" rel="noopener">' + it[0] + '</a>';
    }).join('') + '</div>';
  }

  const screens = {
    lang: function () {
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="back" type="button">' + t('back') + '</button></div>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('langTitle') + '</h1>' +
        '<div class="stack-actions block">' +
        '<button class="ds-action ds-arrow" data-a="set-lang" data-v="en" lang="en" type="button">English</button>' +
        '<button class="ds-action ds-arrow" data-a="set-lang" data-v="ru" lang="ru" type="button">Русский</button>' +
        '</div>' +
        '<p class="ds-t-caption ds-muted block">' + t('langHint') + '</p>' +
        '</section>';
    },
    question: function () {
      const q = QUESTIONS[S.qi];
      const order = (S.order && S.order[S.qi]) || q.options.map(function (_, i) { return i; });
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="back" type="button">' + t('back') + '</button></div>' +
        '<h1 class="ds-t-question q-block">' + loc(q) + '</h1>' +
        '<div class="options" role="radiogroup" aria-label="' + esc(loc(q)) + '">' +
        order.map(function (i) {
          const on = S.ans[S.qi] === i;
          return '<button class="ds-option" type="button" role="radio" data-a="answer" data-v="' + i + '" aria-checked="' + on + '">' +
            optionLabel(loc(q.options[i])) + '</button>';
        }).join('') +
        '</div></section>';
    },
    handle: function () {
      return '<section>' +
        '<div class="topbar"><button class="ds-textbutton ds-arrow-start" data-a="back" type="button">' + t('back') + '</button></div>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('who') + '</h1>' +
        '<input class="ds-field handle-field" id="handleInput" maxlength="24" autocomplete="nickname" placeholder="' + esc(t('placeholder')) + '" value="' + esc(S.handle) + '">' +
        '<div class="stack-actions block">' +
        '<button class="ds-action ds-arrow" data-a="reveal" type="button">' + t('reveal') + '</button>' +
        '<button class="ds-textbutton" data-a="skip" type="button">' + t('skip') + '</button>' +
        '</div></section>';
    },
    result: function () {
      const f = forecast();
      return '<section class="result-screen">' +
        '<h1 class="ds-sr-only">' + esc(t('chanceHidden', { name: f.name, chance: f.chance })) + '</h1>' +
        '<img class="card-preview" id="cardPreview" alt="' + esc(t('cardAlt', { name: f.name, chance: f.chance })) + '" width="1080" height="1080">' +
        '<div class="share-block stack-actions">' +
        '<button class="ds-action ds-arrow" data-a="share" type="button">' + t('share') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="download" type="button">' + t('download') + '</button>' +
        '<button class="ds-action ds-arrow" data-a="reroast" type="button">' + t('reroast') + '</button>' +
        '<button class="ds-textbutton" data-a="retake" type="button">' + t('retake') + '</button>' +
        '</div>' +
        socialLinks() +
        '<div class="block"><div class="ds-t-label ds-muted">' + t('prediction') + '</div>' +
        '<p class="ds-t-body-l">' + f.prediction + '</p></div>' +
        '<div class="block"><div class="ds-t-label ds-muted">' + t('moveLabel') + '</div>' +
        '<p class="ds-t-body-l-strong">' + f.move + '</p></div>' +
        '<div class="cross-promo"><p class="promo-lead">' + t('promo') + '</p>' +
        '<p class="block"><a class="ds-action ds-arrow" href="https://how-many-agents.ledkov.design/" target="_blank" rel="noopener">' + t('promoCta') + '</a></p></div>' +
        installBlock() +
        '<div class="block"><button class="ds-textbutton" data-a="settings" type="button">' + t('settings') + '</button></div>' +
        '</section>';
    },
    settings: function () {
      const theme = store.get('theme', 'auto');
      const themeBtn = function (code, label) {
        return '<button type="button" role="radio" data-a="theme" data-v="' + code + '" aria-checked="' + (theme === code) + '">' + label + '</button>';
      };
      const langBtn = function (code, label) {
        return '<button type="button" role="radio" data-a="set-lang" data-v="' + code + '" lang="' + code + '" aria-checked="' + (lang === code) + '">' + label + '</button>';
      };
      return '<section>' +
        '<button class="ds-textbutton ds-arrow-start screen-back" data-a="result" type="button">' + t('back') + '</button>' +
        '<h1 class="ds-t-heading-l screen-title">' + t('settings') + '</h1>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('language') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('language') + '">' +
        langBtn('en', 'English') + langBtn('ru', 'Русский') + '</span></div>' +
        '<div class="ds-row"><span class="ds-row__label">' + t('theme') + '</span><span class="ds-toggle" role="radiogroup" aria-label="' + t('theme') + '">' +
        themeBtn('light', t('light')) + themeBtn('dark', t('dark')) + themeBtn('auto', t('auto')) + '</span></div>' +
        installSettings() +
        '<div class="block"><button class="ds-textbutton" data-a="delete" type="button">' + (S.confirmDelete ? t('delConfirm') : t('del')) + '</button>' +
        '<p class="ds-t-caption ds-muted">' + t('delSub') + '</p></div>' +
        '<div class="about"><p class="ds-t-body-l">' + t('about') + '</p>' +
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
    if (deferredInstall) return '<div class="block"><button class="ds-textbutton" data-a="install" type="button">' + t('install') + '</button></div>';
    if (isIos()) return '<div class="block"><p class="install-steps">' + t('installIos') + '</p></div>';
    return '';
  }
  function installSettings() {
    if (standalone()) return '';
    return '<div class="ds-row"><span class="ds-row__label">' + t('install') + '</span><button class="ds-textbutton ds-arrow" data-a="install" type="button">' + t('installCta') + '</button></div>' +
      (isIos() ? '<p class="install-steps">' + t('installIos') + '</p>' : '');
  }

  function render() {
    applyChrome();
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

    const maxW = 936;
    let y = 332;

    function drawLines(text, font, size, gap, tracking) {
      x.fillStyle = onAccent;
      x.font = font;
      if ('letterSpacing' in x) x.letterSpacing = tracking || '0px';
      wrap(x, text, maxW).forEach(function (line) {
        x.fillText(line, 72, y + size);
        y += size + gap;
      });
    }

    drawLines(t('cardQ'), F(800, 44), 44, 10, '-1.4px');
    y += 18;
    drawLines(f.chance + '%', F(900, 120), 120, 12, '-4px');
    y += 8;
    drawLines(sentenceCase(f.name), F(800, 48), 48, 10, '-1.4px');
    y += 16;
    drawLines(f.roast, F(600, 28), 28, 8, '-0.3px');

    x.fillStyle = onAccent;
    x.font = F(600, 22);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillText('designer2X27.ledkov.design', 72, 980);

    return new Promise(function (res) { c.toBlob(res, 'image/png'); });
  }

  function prepareCard() {
    const prev = S.cardUrl;
    S.card = drawCard();
    S.card.then(function (b) {
      S.cardBlob = b;
      if (!b) return;
      const next = URL.createObjectURL(b);
      const img = document.getElementById('cardPreview');
      if (img) img.src = next;
      if (prev && prev !== next) URL.revokeObjectURL(prev);
      S.cardUrl = next;
    });
  }

  function fileName() {
    return 'designer2x27-' + forecast().arch.id + '.png';
  }
  function postText() {
    const f = forecast();
    return t('post', { name: f.name, chance: f.chance, url: SITE });
  }
  function saveImage(blob) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  async function shareCard() {
    const blob = S.cardBlob || await S.card;
    if (!blob) return;
    const file = new File([blob], fileName(), { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: postText(), url: SITE, title: 'Designer2X27' }); } catch (e) {}
      return;
    }
    if (navigator.share) {
      try { await navigator.share({ text: postText(), url: SITE, title: 'Designer2X27' }); } catch (e) {}
      return;
    }
    if (navigator.clipboard && window.ClipboardItem) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        toast(t('copied'));
        return;
      } catch (e) {}
    }
    saveImage(blob);
    toast(t('saved'));
  }

  function setTheme(v) {
    store.set('theme', v);
    if (v === 'light' || v === 'dark') document.documentElement.setAttribute('data-theme', v);
    else document.documentElement.removeAttribute('data-theme');
  }

  function setLang(v) {
    if (v !== 'en' && v !== 'ru') return;
    lang = v;
    store.set('lang', v);
    if (S.screen === 'lang') {
      S.qi = 0;
      S.ans = {};
      S.order = null;
      ensureOrder();
      go('question');
    } else render();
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
    if (S.screen === 'lang') go('welcome');
    else if (S.screen === 'question') {
      if (S.qi === 0) go('lang');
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
    store.set('last', { ans: S.ans, handle: S.handle, roast: S.roast, order: S.order });
    go('result');
  }

  document.getElementById('welcomeNext').addEventListener('click', function () {
    go('lang');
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
        if (blob) { saveImage(blob); toast(t('saved')); }
      });
    } else if (a === 'share') {
      shareCard();
    } else if (a === 'reroast') {
      S.roast = (S.roast + 1) % 3;
      store.set('roast', S.roast);
      render();
    } else if (a === 'retake') {
      clearProgress();
      S.ans = {}; S.qi = 0; S.handle = ''; S.roast = 0; S.order = null;
      store.set('roast', 0);
      go('welcome');
    } else if (a === 'settings') { S.confirmDelete = false; go('settings'); }
    else if (a === 'result') go('result');
    else if (a === 'theme') { setTheme(v); render(); }
    else if (a === 'set-lang') setLang(v);
    else if (a === 'install') {
      if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; render(); }
      else toast(isIos() ? t('installIos') : t('installHint'));
    } else if (a === 'delete') {
      if (!S.confirmDelete) { S.confirmDelete = true; render(); return; }
      ['lang', 'theme', 'roast', 'done', 'last'].forEach(function (k) { store.del(k); });
      clearProgress();
      S.confirmDelete = false; S.ans = {}; S.qi = 0; S.handle = ''; S.roast = 0; S.order = null;
      lang = detectLang();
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
      go('lang');
      return;
    }
    if (S.screen === 'question') {
      if (e.key >= '1' && e.key <= '4') {
        e.preventDefault();
        const order = (S.order && S.order[S.qi]) || [0, 1, 2, 3];
        pick(order[Number(e.key) - 1]);
      } else if (e.key === 'Enter' && S.ans[S.qi] != null) {
        e.preventDefault();
        if (S.qi < 5) { S.qi++; saveProgress(); go('question'); }
        else go('handle');
      } else if ((e.key === 'Backspace' || e.key === 'Escape') && !typing) {
        e.preventDefault(); goBack();
      }
    } else if (S.screen === 'handle') {
      if (e.key === 'Enter') { e.preventDefault(); reveal(); }
      else if ((e.key === 'Backspace' && !typing) || e.key === 'Escape') { e.preventDefault(); goBack(); }
    } else if ((e.key === 'Backspace' || e.key === 'Escape') && !typing && (S.screen === 'settings' || S.screen === 'lang')) {
      e.preventDefault();
      if (S.screen === 'settings') go('result');
      else go('welcome');
    }
  });

  addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (S.screen === 'result' || S.screen === 'settings') render();
  });

  if (store.get('theme', 'auto') === 'light' || store.get('theme', 'auto') === 'dark') setTheme(store.get('theme', 'auto'));
  applyChrome();
})();
