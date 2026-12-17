/* ==========================================================================
   Trash Timeline — application logic (vanilla JS, no dependencies)
   ========================================================================== */
(() => {
  'use strict';

  const YEAR_DAYS = 365.25;
  const SCALE_MIN_DAYS = 7; // 1 week
  const SCALE_MAX_DAYS = 1_600_000 * YEAR_DAYS; // headroom beyond 1,000,000 years
  const LOG_MIN = Math.log10(SCALE_MIN_DAYS);
  const LOG_SPAN = Math.log10(SCALE_MAX_DAYS) - LOG_MIN;

  const currentYear = new Date().getFullYear();

  /**
   * Decomposition estimates are indicative ranges (see methodology).
   * Comparisons deliberately use `minDays` — the conservative low end of each range.
   */
  const MATERIALS = [
    {
      id: 'banana',
      index: '01',
      name: 'Μπανανόφλουδα',
      nom: 'η μπανανόφλουδα',
      nomCap: 'Η μπανανόφλουδα',
      acc: 'τη μπανανόφλουδα',
      category: 'Τροφικά υπολείμματα',
      range: '2–4 εβδομάδες',
      big: '2–4',
      unit: 'εβδομάδες',
      minDays: 14,
      maxDays: 28,
      accent: '#FFD447',
      icon: 'icon-banana',
      text: 'Νερό, σάκχαρα και μικρόβια κάνουν γρήγορα τη δουλειά τους. Σε υγρό έδαφος μπορεί να χαθεί ακόμη πιο γρήγορα.',
      fact: 'Δεν είναι «σκουπίδι» με την αυστηρή έννοια: είναι τροφή για μικροοργανισμούς — και λίπασμα, αν μπει στον σωστό κάδο ή στο κομπόστ.',
    },
    {
      id: 'bag',
      index: '02',
      name: 'Χάρτινη σακούλα',
      nom: 'η χάρτινη σακούλα',
      nomCap: 'Η χάρτινη σακούλα',
      acc: 'τη χάρτινη σακούλα',
      category: 'Χαρτί',
      range: '1–2 μήνες',
      big: '1–2',
      unit: 'μήνες',
      minDays: 30,
      maxDays: 60,
      accent: '#E3A45F',
      icon: 'icon-bag',
      text: 'Το χαρτί αποσυντίθεται σχετικά εύκολα, αρκεί να μην είναι επικαλυμμένο με πλαστικό ή πατημένο σε ξηρό, ασφυκτικό περιβάλλον.',
      fact: 'Η υγρασία είναι ο καταλύτης. Στεγνή και συμπιεσμένη σε χωματερή μπορεί να αντέξει πολύ περισσότερο από ό,τι περιμένεις.',
    },
    {
      id: 'cigarette',
      index: '03',
      name: 'Αποτσίγαρο',
      nom: 'το αποτσίγαρο',
      nomCap: 'Το αποτσίγαρο',
      acc: 'το αποτσίγαρο',
      category: 'Φίλτρο οξικής κυτταρίνης',
      range: '10–15 χρόνια',
      big: '10–15',
      unit: 'χρόνια',
      minDays: 10 * YEAR_DAYS,
      maxDays: 15 * YEAR_DAYS,
      accent: '#FF7A59',
      icon: 'icon-cigarette',
      text: 'Το φίλτρο μοιάζει με χαρτί, αλλά είναι πλαστικό. Αργεί να διαλυθεί και απελευθερώνει νικοτίνη και άλλες ουσίες στο νερό και στο έδαφος.',
      fact: 'Είναι από τα πιο διαδεδομένα σκουπίδια στις παραλίες παγκοσμίως. Ένα αποτσίγαρο στον δρόμο δεν «χάνεται» — απλώς μετακομίζει.',
    },
    {
      id: 'can',
      index: '04',
      name: 'Αλουμινένιο κουτάκι',
      nom: 'το αλουμινένιο κουτάκι',
      nomCap: 'Το αλουμινένιο κουτάκι',
      acc: 'το αλουμινένιο κουτάκι',
      category: 'Μέταλλο',
      range: '200–500 χρόνια',
      big: '200–500',
      unit: 'χρόνια',
      minDays: 200 * YEAR_DAYS,
      maxDays: 500 * YEAR_DAYS,
      accent: '#C7D4E3',
      icon: 'icon-can',
      text: 'Το αλουμίνιο διαβρώνεται αργά. Η καλή είδηση: ανακυκλώνεται ξανά και ξανά χωρίς να χάσει την ποιότητά του.',
      fact: 'Η ανακύκλωση αλουμινίου χρειάζεται περίπου 95% λιγότερη ενέργεια από την παραγωγή του από το μηδέν.',
    },
    {
      id: 'bottle',
      index: '05',
      name: 'Πλαστικό μπουκάλι',
      nom: 'το πλαστικό μπουκάλι',
      nomCap: 'Το πλαστικό μπουκάλι',
      acc: 'το πλαστικό μπουκάλι',
      category: 'PET / πλαστικό',
      range: '450 χρόνια',
      big: '450',
      unit: 'χρόνια',
      minDays: 450 * YEAR_DAYS,
      maxDays: 450 * YEAR_DAYS,
      accent: '#6EDBFF',
      icon: 'icon-bottle',
      text: 'Το πλαστικό δεν «εξαφανίζεται»· θρυμματίζεται σε μικροπλαστικά που μένουν στο έδαφος, στα ποτάμια και στη θάλασσα.',
      fact: `Ένα μπουκάλι που πετάς φέτος μπορεί να υπάρχει ακόμη το ${currentYear + 450}. Πάνω από πέντε ανθρώπινες γενιές αργότερα.`,
    },
    {
      id: 'glass',
      index: '06',
      name: 'Γυάλινο μπουκάλι',
      nom: 'το γυάλινο μπουκάλι',
      nomCap: 'Το γυάλινο μπουκάλι',
      acc: 'το γυάλινο μπουκάλι',
      category: 'Γυαλί',
      range: '1.000.000 χρόνια',
      big: '1.000.000',
      unit: 'χρόνια',
      minDays: 1_000_000 * YEAR_DAYS,
      maxDays: 1_000_000 * YEAR_DAYS,
      accent: '#8DF5B5',
      icon: 'icon-glass',
      long: true,
      text: 'Το γυαλί δεν αποσυντίθεται βιολογικά. Σπάει σε κομμάτια, που τρίβονται σιγά σιγά σε άμμο — μια διαδικασία που κρατά εκατομμύρια χρόνια.',
      fact: 'Η φύση το φτιάχνει από άμμο· επιστρέφει κι αυτό σε άμμο. Απλώς όχι στη δική σου ζωή — και όχι αν το ανακυκλώσεις σωστά.',
    },
  ];

  const materialById = new Map(MATERIALS.map((material) => [material.id, material]));
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 900px)');
  const numberFormatter = new Intl.NumberFormat('el-GR');

  const $ = (selector, root = document) => root.querySelector(selector);

  /** Map a duration in days onto the shared logarithmic axis (0–100). */
  function positionForDays(days) {
    const raw = ((Math.log10(days) - LOG_MIN) / LOG_SPAN) * 100;
    return Math.min(100, Math.max(0, raw));
  }

  function formatNumber(value, maximumFractionDigits) {
    return numberFormatter.format(Number(value.toFixed(maximumFractionDigits)));
  }

  function formatRatio(value) {
    if (Math.abs(value - 1) < 1e-9) return '1';
    if (value >= 100) return formatNumber(value, 0);
    if (value >= 10) return formatNumber(value, 1);
    return formatNumber(value, 2);
  }

  /** Turn a seconds ratio into a human-friendly Greek duration. */
  function formatScaledDuration(totalSeconds) {
    if (totalSeconds < 60) {
      const rounded = totalSeconds === 1 ? 1 : Math.round(totalSeconds);
      return `${formatNumber(rounded, totalSeconds < 10 ? 1 : 0)} ${rounded === 1 ? 'δευτερόλεπτο' : 'δευτερόλεπτα'}`;
    }
    if (totalSeconds < 3600) {
      const minutes = totalSeconds / 60;
      const text = formatNumber(minutes, minutes < 10 ? 1 : 0);
      return `${text} ${text === '1' ? 'λεπτό' : 'λεπτά'}`;
    }
    if (totalSeconds < 86400) {
      const hours = totalSeconds / 3600;
      const text = formatNumber(hours, hours < 10 ? 1 : 0);
      return `${text} ${text === '1' ? 'ώρα' : 'ώρες'}`;
    }
    const days = totalSeconds / 86400;
    if (days < 60) {
      const rounded = Math.round(days);
      return `${formatNumber(rounded, 0)} ${rounded === 1 ? 'ημέρα' : 'ημέρες'}`;
    }
    const months = days / 30.4375;
    const text = formatNumber(months, 1);
    return `${text} ${text === '1' ? 'μήνας' : 'μήνες'}`;
  }

  function setUseHref(useEl, iconId) {
    useEl.setAttribute('href', `#${iconId}`);
  }

  /* ======================================================================
     Hero — cycling snapshot
     ====================================================================== */
  const heroSequence = ['banana', 'bottle', 'glass'].map((id) => materialById.get(id));
  const heroOrbit = $('.orbit');
  const heroCore = $('#heroCore');
  const heroIconUse = $('#heroIconUse');
  const heroTag = $('#heroTag');
  const heroBig = $('#heroBig');
  const heroUnit = $('#heroUnit');
  const heroPause = $('#heroPause');

  let heroStep = 0;
  let heroTimer = 0;
  let heroInView = true;
  let heroPaused = motionQuery.matches;

  function renderHero(material, animate) {
    heroOrbit.style.setProperty('--core-accent', material.accent);
    setUseHref(heroIconUse, material.icon);
    heroTag.textContent = material.name;
    heroBig.textContent = material.big;
    heroUnit.textContent = material.unit;
    heroCore.classList.toggle('is-long', Boolean(material.long));

    if (animate && !motionQuery.matches) {
      const timing = { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' };
      heroCore.querySelectorAll('.orbit__icon, .orbit__tag, .orbit__value').forEach((child, index) => {
        child.animate(
          [
            { opacity: 0, transform: 'translateY(12px) scale(0.94)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' },
          ],
          { ...timing, delay: index * 45 },
        );
      });
    }
  }

  function syncHeroPauseUi() {
    heroPause.setAttribute('aria-pressed', String(heroPaused));
    heroPause.setAttribute('aria-label', heroPaused ? 'Συνέχιση εναλλαγής υλικών' : 'Παύση εναλλαγής υλικών');
    heroOrbit.classList.toggle('is-paused', heroPaused);
  }

  function refreshHeroTimer() {
    window.clearInterval(heroTimer);
    heroTimer = 0;
    if (heroPaused || !heroInView || document.hidden) return;
    heroTimer = window.setInterval(() => {
      heroStep = (heroStep + 1) % heroSequence.length;
      renderHero(heroSequence[heroStep], true);
    }, 3600);
  }

  function initHero() {
    if (!heroOrbit || !heroPause) return;
    syncHeroPauseUi();
    refreshHeroTimer();

    heroPause.addEventListener('click', () => {
      heroPaused = !heroPaused;
      syncHeroPauseUi();
      refreshHeroTimer();
    });

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        heroInView = entries[0].isIntersecting;
        refreshHeroTimer();
      }, { threshold: 0.12 });
      heroObserver.observe($('.hero'));
    }

    document.addEventListener('visibilitychange', refreshHeroTimer);
  }

  /* ======================================================================
     Timeline — sticky stage, log ruler and scroll-driven needle
     ====================================================================== */
  const timeline = {
    stage: null,
    stepsHost: null,
    stepEls: [],
    els: {},
    dots: new Map(),
    activeIndex: -1,
    rafId: 0,
  };

  function rulerTicksMarkup() {
    const ticks = [
      { days: 7, label: '1 εβδ.', major: true, start: true },
      { days: 30, major: false },
      { days: YEAR_DAYS, label: '1 έτος', major: true },
      { days: 10 * YEAR_DAYS, label: '10 έτη', major: true, hideSm: true },
      { days: 100 * YEAR_DAYS, label: '100 έτη', major: true },
      { days: 1000 * YEAR_DAYS, label: '1.000 έτη', major: true, hideSm: true },
      { days: 1_000_000 * YEAR_DAYS, label: '1.000.000 έτη', major: true, end: true },
    ];

    const minor = [];
    [1, 10, 100, 1000, 10000, 100000].forEach((years) => {
      [2, 5].forEach((factor) => {
        const days = years * factor * YEAR_DAYS;
        if (days < SCALE_MAX_DAYS * 0.985) minor.push(days);
      });
    });

    const tickHtml = minor
      .map((days) => `<span class="ruler__tick" style="left:${positionForDays(days).toFixed(2)}%"></span>`)
      .join('');
    const majorAndLabels = ticks
      .map((tick) => {
        const pos = positionForDays(tick.days).toFixed(2);
        const tickClass = `ruler__tick${tick.major ? ' ruler__tick--major' : ''}`;
        const tickEl = `<span class="${tickClass}" style="left:${pos}%"></span>`;
        if (!tick.label) return tickEl;
        const labelClass = [
          'ruler__label',
          tick.start ? 'ruler__label--start' : '',
          tick.end ? 'ruler__label--end' : '',
          tick.hideSm ? 'ruler__label--sm-hide' : '',
        ].filter(Boolean).join(' ');
        return `${tickEl}<span class="${labelClass}" style="left:${pos}%">${tick.label}</span>`;
      })
      .join('');

    return tickHtml + majorAndLabels;
  }

  function buildStage() {
    const stage = timeline.stage;
    stage.innerHTML = `
      <div class="stage__top">
        <span class="stage__kicker">Χρονολόγιο</span>
        <span class="stage__count"><b id="stageIndex">01</b><span>/ ${String(MATERIALS.length).padStart(2, '0')}</span></span>
      </div>
      <div class="stage__body">
        <div class="stage__visual">
          <span class="stage__ring"></span>
          <div class="stage__disc">
            <svg viewBox="0 0 240 240" aria-hidden="true"><use id="stageIconUse" href="#${MATERIALS[0].icon}"/></svg>
          </div>
        </div>
        <div class="stage__info">
          <span class="stage__name" id="stageName"></span>
          <div class="stage__value">
            <span class="stage__big" id="stageBig"></span>
            <span class="stage__unit" id="stageUnit"></span>
          </div>
        </div>
      </div>
      <div class="stage__ruler">
        <div class="ruler">
          <div class="ruler__line"></div>
          <div class="ruler__fill"></div>
          <div class="ruler__ticks">${rulerTicksMarkup()}</div>
          <div class="ruler__dots"></div>
          <div class="ruler__needle"></div>
        </div>
      </div>
      <span class="stage__ghost" id="stageGhost" aria-hidden="true">01</span>
    `;

    timeline.els = {
      index: $('#stageIndex', stage),
      iconUse: $('#stageIconUse', stage),
      discSvg: $('.stage__disc svg', stage),
      name: $('#stageName', stage),
      big: $('#stageBig', stage),
      unit: $('#stageUnit', stage),
      ghost: $('#stageGhost', stage),
    };

    const dotsHost = $('.ruler__dots', stage);
    MATERIALS.forEach((material) => {
      const dot = document.createElement('span');
      dot.className = 'ruler__dot';
      dot.style.left = `${positionForDays(material.minDays).toFixed(2)}%`;
      dot.style.setProperty('--dot', material.accent);
      dotsHost.appendChild(dot);
      timeline.dots.set(material.id, dot);
    });
  }

  function buildSteps() {
    const fragment = document.createDocumentFragment();
    MATERIALS.forEach((material) => {
      const article = document.createElement('article');
      article.className = 'step';
      article.dataset.material = material.id;
      article.setAttribute('aria-labelledby', `step-title-${material.id}`);
      article.style.setProperty('--accent', material.accent);
      article.innerHTML = `
        <div class="step__meta">
          <span class="step__index">${material.index}</span>
          <span class="step__cat">${material.category}</span>
        </div>
        <h3 class="step__name" id="step-title-${material.id}">${material.name}</h3>
        <span class="step__range">${material.range}</span>
        <p class="step__text">${material.text}</p>
        <p class="step__fact"><strong>Γιατί έχει σημασία</strong>${material.fact}</p>
      `;
      fragment.appendChild(article);
    });
    timeline.stepsHost.appendChild(fragment);
    timeline.stepEls = Array.from(timeline.stepsHost.querySelectorAll('.step'));
  }

  function applyActiveMaterial(index) {
    const material = MATERIALS[index];
    const { stage, els, dots, stepEls } = timeline;

    stage.style.setProperty('--accent', material.accent);
    stage.classList.toggle('is-long', Boolean(material.long));
    els.index.textContent = material.index;
    els.ghost.textContent = material.index;
    els.name.textContent = material.name;
    els.big.textContent = material.big;
    els.unit.textContent = material.unit;
    setUseHref(els.iconUse, material.icon);

    dots.forEach((dot, id) => dot.classList.toggle('is-active', id === material.id));
    stepEls.forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index));

    if (!motionQuery.matches) {
      const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';
      els.discSvg.animate(
        [
          { opacity: 0, transform: 'translateY(18px) rotate(-9deg) scale(0.84)' },
          { opacity: 1, transform: 'translateY(0) rotate(0deg) scale(1)' },
        ],
        { duration: 560, easing },
      );
      [els.name, els.big].forEach((el) => {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 480, easing },
        );
      });
    }
  }

  function updateTimelineOnScroll() {
    timeline.rafId = 0;
    const { stage, stepEls } = timeline;
    if (!stage || stepEls.length === 0) return;

    // Mobile: focus on the centre of the reading area below the sticky stage
    const focusY = window.innerHeight * (mobileQuery.matches ? 0.73 : 0.5);
    const centers = stepEls.map((step) => {
      const rect = step.getBoundingClientRect();
      return rect.top + rect.height / 2;
    });

    const logs = MATERIALS.map((material) => Math.log10(material.minDays));
    let currentLog = logs[0];

    if (focusY >= centers[centers.length - 1]) {
      currentLog = logs[logs.length - 1];
    } else if (focusY > centers[0]) {
      let segment = 0;
      while (segment < centers.length - 2 && focusY > centers[segment + 1]) segment += 1;
      const rawT = (focusY - centers[segment]) / (centers[segment + 1] - centers[segment]);
      const t = Math.min(1, Math.max(0, rawT));
      currentLog = logs[segment] + (logs[segment + 1] - logs[segment]) * t;
    }

    const percent = Math.min(100, Math.max(0, ((currentLog - LOG_MIN) / LOG_SPAN) * 100));
    stage.style.setProperty('--needle', `${percent.toFixed(2)}%`);

    let nearest = 0;
    let bestDistance = Infinity;
    centers.forEach((center, index) => {
      const distance = Math.abs(center - focusY);
      if (distance < bestDistance) {
        bestDistance = distance;
        nearest = index;
      }
    });

    if (nearest !== timeline.activeIndex) {
      timeline.activeIndex = nearest;
      applyActiveMaterial(nearest);
    }
  }

  function requestTimelineUpdate() {
    if (timeline.rafId) return;
    timeline.rafId = window.requestAnimationFrame(updateTimelineOnScroll);
  }

  function initTimeline() {
    timeline.stage = $('#stage');
    timeline.stepsHost = $('#steps');
    if (!timeline.stage || !timeline.stepsHost) return;

    buildStage();
    buildSteps();
    applyActiveMaterial(0);
    updateTimelineOnScroll();

    window.addEventListener('scroll', requestTimelineUpdate, { passive: true });
    window.addEventListener('resize', requestTimelineUpdate, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(requestTimelineUpdate).catch(() => {});
    }
    mobileQuery.addEventListener('change', requestTimelineUpdate);
  }

  /* ======================================================================
     Comparison — picker, duel track and log-scaled chart
     ====================================================================== */
  const duel = {
    selectA: null,
    selectB: null,
    pickA: null,
    pickB: null,
    iconUseA: null,
    iconUseB: null,
    stage: null,
    track: null,
    segment: null,
    ratio: null,
    kicker: null,
    sentence: null,
    fun: null,
    live: null,
    rows: new Map(),
  };

  function logTicksMarkup(ticksClass, labelClass) {
    const labels = new Map([
      [YEAR_DAYS, '1 έτος'],
      [100 * YEAR_DAYS, '100 έτη'],
    ]);

    const parts = [];
    [1, 10, 100, 1000, 10000, 100000, 1_000_000].forEach((years) => {
      const days = years * YEAR_DAYS;
      const pos = positionForDays(days).toFixed(2);
      parts.push(`<span class="${ticksClass} ${ticksClass}--major" style="left:${pos}%"></span>`);
      const label = labels.get(days);
      if (label) {
        parts.push(`<span class="${labelClass}" style="left:${pos}%">${label}</span>`);
      }
    });

    [1, 10, 100, 1000, 10000, 100000].forEach((years) => {
      [2, 5].forEach((factor) => {
        const days = years * factor * YEAR_DAYS;
        if (days < SCALE_MAX_DAYS * 0.985) {
          parts.push(`<span class="${ticksClass}" style="left:${positionForDays(days).toFixed(2)}%"></span>`);
        }
      });
    });

    return parts.join('');
  }

  function buildDuelAxis() {
    const axis = $('#duelAxis');
    if (!axis) return;
    const monthPosition = positionForDays(30).toFixed(2);
    axis.innerHTML =
      `<span class="duel__tick" style="left:${monthPosition}%"></span>` +
      logTicksMarkup('duel__tick', 'duel__axis-label');
  }

  function buildChart() {
    const plot = $('#chartPlot');
    if (!plot) return;

    const ticks = ['<span class="chart__tick chart__tick--major" style="left:0%"></span>'];
    ticks.push('<span class="chart__tick-label chart__tick-label--start" style="left:0%">1 εβδ.</span>');

    const labelConfig = new Map([
      [YEAR_DAYS, { text: '1 έτος', hideSm: true }],
      [100 * YEAR_DAYS, { text: '100 έτη', hideSm: true }],
      [1_000_000 * YEAR_DAYS, { text: '1.000.000 έτη', end: true }],
    ]);

    [1, 10, 100, 1000, 10000, 100000, 1_000_000].forEach((years) => {
      const days = years * YEAR_DAYS;
      const pos = positionForDays(days).toFixed(2);
      ticks.push(`<span class="chart__tick chart__tick--major" style="left:${pos}%"></span>`);
      const label = labelConfig.get(days);
      if (label) {
        const classes = [
          'chart__tick-label',
          label.end ? 'chart__tick-label--end' : '',
          label.hideSm ? 'chart__tick-label--hide-sm' : '',
        ].filter(Boolean).join(' ');
        ticks.push(`<span class="${classes}" style="left:${pos}%">${label.text}</span>`);
      }
    });

    [1, 10, 100, 1000, 10000, 100000].forEach((years) => {
      [2, 5].forEach((factor) => {
        const days = years * factor * YEAR_DAYS;
        if (days < SCALE_MAX_DAYS * 0.985) {
          ticks.push(`<span class="chart__tick" style="left:${positionForDays(days).toFixed(2)}%"></span>`);
        }
      });
    });

    const rowsMarkup = MATERIALS.map((material) => `
      <div class="chart__row" data-id="${material.id}" style="--accent:${material.accent}; --w:${positionForDays(material.minDays).toFixed(2)}%">
        <div class="chart__label">
          <span class="chart__icon" aria-hidden="true"><svg viewBox="0 0 240 240"><use href="#${material.icon}"/></svg></span>
          <span>
            <span class="chart__name">${material.name}</span>
            <span class="chart__range">${material.range}</span>
          </span>
        </div>
        <div class="chart__track" aria-hidden="true"><span class="chart__bar"></span></div>
      </div>
    `).join('');

    plot.innerHTML = `
      <div class="chart__axis" aria-hidden="true">
        <span class="chart__axis-spacer"></span>
        <div class="chart__axis-track">${ticks.join('')}</div>
      </div>
      <div class="chart__rows">${rowsMarkup}</div>
    `;

    plot.querySelectorAll('.chart__row').forEach((row) => {
      duel.rows.set(row.dataset.id, row);
    });
  }

  function initDuelControls() {
    duel.selectA = $('#selectA');
    duel.selectB = $('#selectB');
    duel.pickA = $('#pickA');
    duel.pickB = $('#pickB');
    duel.iconUseA = $('#iconUseA');
    duel.iconUseB = $('#iconUseB');
    duel.stage = $('#duelStage');
    duel.track = $('#duelTrack');
    duel.segment = $('#duelSegment');
    duel.ratio = $('#duelRatio');
    duel.kicker = $('#duelKicker');
    duel.sentence = $('#duelSentence');
    duel.fun = $('#duelFun');
    duel.live = $('#duelLive');
    if (!duel.selectA || !duel.selectB) return;

    const options = MATERIALS.map((material) => `<option value="${material.id}">${material.name}</option>`).join('');
    duel.selectA.innerHTML = options;
    duel.selectB.innerHTML = options;
    duel.selectA.value = 'bottle';
    duel.selectB.value = 'glass';
  }

  function updatePickCard(pick, iconUse, material) {
    if (pick) pick.style.setProperty('--pick-accent', material.accent);
    if (iconUse) setUseHref(iconUse, material.icon);
  }

  function updateDuel(options = {}) {
    const { announce = false } = options;
    if (!duel.selectA || !duel.selectB) return;

    const a = materialById.get(duel.selectA.value) || MATERIALS[0];
    const b = materialById.get(duel.selectB.value) || MATERIALS[MATERIALS.length - 1];
    const posA = positionForDays(a.minDays);
    const posB = positionForDays(b.minDays);

    updatePickCard(duel.pickA, duel.iconUseA, a);
    updatePickCard(duel.pickB, duel.iconUseB, b);

    duel.stage.style.setProperty('--accent-a', a.accent);
    duel.stage.style.setProperty('--accent-b', b.accent);
    duel.track.style.setProperty('--pos-a', `${posA.toFixed(2)}%`);
    duel.track.style.setProperty('--pos-b', `${posB.toFixed(2)}%`);

    const left = Math.min(posA, posB);
    const right = Math.max(posA, posB);
    const [leftMaterial, rightMaterial] = posA <= posB ? [a, b] : [b, a];
    duel.segment.style.left = `${left.toFixed(2)}%`;
    duel.segment.style.width = `${(right - left).toFixed(2)}%`;
    duel.segment.style.background = `linear-gradient(90deg, ${leftMaterial.accent}, ${rightMaterial.accent})`;

    duel.rows.forEach((row, id) => {
      row.classList.toggle('is-picked', id === a.id || id === b.id);
    });

    let spokenSummary = '';
    const isTie = a.id === b.id;

    if (isTie) {
      duel.kicker.textContent = 'Ισοπαλία';
      duel.ratio.textContent = '1';
      duel.sentence.innerHTML = 'Ίδιο υλικό και στις δύο θέσεις. Διάλεξε δύο διαφορετικά για να δεις τη διαφορά.';
      duel.fun.innerHTML = 'Ίδιος χρόνος, ίδια αφετηρία. Δοκίμασε π.χ. <strong>μπανανόφλουδα</strong> απέναντι σε <strong>πλαστικό μπουκάλι</strong>.';
      if (announce) spokenSummary = 'Ίδιο υλικό και στις δύο θέσεις.';
    } else {
      const aDays = a.minDays;
      const bDays = b.minDays;
      const winner = aDays > bDays ? a : b;
      const loser = aDays > bDays ? b : a;
      const ratioRaw = Math.max(aDays, bDays) / Math.min(aDays, bDays);
      const ratioText = formatRatio(ratioRaw);

      duel.kicker.textContent = 'Η διαφορά';
      duel.ratio.textContent = ratioText;
      duel.sentence.innerHTML =
        `<strong>${winner.nomCap}</strong> ζει <strong>${ratioText} φορές</strong> περισσότερο από ${loser.acc}.`;

      const scaledDuration = formatScaledDuration(ratioRaw);
      duel.fun.innerHTML =
        `Αν ${loser.nom} διαρκούσε <strong>1 δευτερόλεπτο</strong>, ${winner.nom} θα διαρκούσε <strong>${scaledDuration}</strong>.`;

      if (announce) {
        spokenSummary = `${winner.nomCap} ζει ${ratioText} φορές περισσότερο από ${loser.acc}.`;
      }
    }

    if (announce && duel.live) {
      duel.live.textContent = spokenSummary;
    }
  }

  function initCompare() {
    buildDuelAxis();
    buildChart();
    initDuelControls();
    if (!duel.selectA || !duel.selectB) return;

    duel.selectA.addEventListener('change', () => updateDuel({ announce: true }));
    duel.selectB.addEventListener('change', () => updateDuel({ announce: true }));

    const swapBtn = $('#swapBtn');
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const previousA = duel.selectA.value;
        duel.selectA.value = duel.selectB.value;
        duel.selectB.value = previousA;
        updateDuel({ announce: true });
        if (!motionQuery.matches) {
          swapBtn.animate(
            [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(180deg) scale(1.08)' }, { transform: 'rotate(180deg) scale(1)' }],
            { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
          );
        }
      });
    }

    updateDuel();
  }

  /* ======================================================================
     Page chrome — header state, reveal animations, share button
     ====================================================================== */
  function initHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  function initReveal() {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (elements.length === 0) return;

    if (motionQuery.matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    elements.forEach((element) => observer.observe(element));
  }

  function copyWithFallback(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '0';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    if (!copied) throw new Error('copy-failed');
  }

  function initShare() {
    const button = $('#shareBtn');
    const label = $('#shareLabel');
    const status = $('#shareStatus');
    if (!button || !label || !status) return;

    let resetTimer = 0;
    button.addEventListener('click', async () => {
      const url = `${window.location.origin}${window.location.pathname}`;
      try {
        let copied = false;
        if (navigator.clipboard && window.isSecureContext) {
          copied = await navigator.clipboard.writeText(url).then(() => true, () => false);
        }
        if (!copied) copyWithFallback(url);
        label.textContent = 'Αντιγράφηκε ✓';
        status.textContent = 'Το link αντιγράφηκε! Στείλ’ το σε κάποιον που νομίζει ότι το πλαστικό «εξαφανίζεται».';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          label.textContent = 'Αντιγραφή link';
        }, 2600);
      } catch {
        status.textContent = `Η αυτόματη αντιγραφή δεν επιτράπηκε. Το link είναι: ${url}`;
      }
    });
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  function init() {
    document.documentElement.classList.add('js');
    initHero();
    initTimeline();
    initCompare();
    initHeader();
    initReveal();
    initShare();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
