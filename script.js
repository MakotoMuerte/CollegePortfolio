(() => {
  'use strict';

  /* ==================== 10 LIVE DEMO PROJECTS ==================== */
  const PROJECTS = [
    {
      id: 'domenta',
      num: '01',
      filter: 'service',
      category: 'Умный дом',
      title: 'DOMENTA — умный дом',
      desc: 'Сайт интегратора проводного умного дома: сценарии света, климата, штор и безопасности собраны в одном решении.',
      stack: ['Next.js', 'React', 'TypeScript'],
      preview: 'assets/project-previews/domenta.webp',
      alt: 'Современный дом DOMENTA днём',
      url: 'https://domenta-smart-home.vercel.app',
      cta: 'Открыть сайт'
    },
    {
      id: 'ivy',
      num: '02',
      filter: 'ai',
      category: 'ИИ-помощник',
      title: 'АЙВИ',
      desc: 'Прототип сайта ИИ-помощника: интерактивный ассистент отвечает на вопросы по продукту и собирает обращение.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/ivy.jpg',
      alt: 'ИИ-помощник АЙВИ',
      url: 'projects/ivy/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'meridian',
      num: '03',
      filter: 'travel',
      category: 'Путешествия',
      title: 'МЕРИДИАН Тревел',
      desc: 'Сайт пеших маршрутов по Швейцарским Альпам с программой походов, карточками направлений и адаптивной сеткой.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/meridian.jpg',
      alt: 'Маттерхорн над тропой в Швейцарских Альпах',
      url: 'projects/meridian/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'taiga',
      num: '04',
      filter: 'travel',
      category: 'Экспедиция',
      title: 'ТРОПА СЕВЕРА',
      desc: 'Сайт экспедиции по тайге: шестидневный маршрут, видеофоны, подготовленная техника и программа поездки.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/taiga.jpg',
      alt: 'Экспедиция по сибирской тайге',
      url: 'projects/taiga/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'belogorye',
      num: '05',
      filter: 'travel',
      category: 'Курорт',
      title: 'БЕЛОГОРЬЕ',
      desc: 'Сайт горнолыжного курорта со школой катания, трассами, прокатом снаряжения и программами обучения.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/belogorye.jpg',
      alt: 'Горнолыжный курорт БЕЛОГОРЬЕ',
      url: 'projects/belogorye/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'svetlo',
      num: '06',
      filter: 'service',
      category: 'Онлайн-сервис',
      title: 'СВЕТЛО',
      desc: 'Веб-сервис подбора специалиста онлайн: пошаговая анкета, фильтрация и запись на первую консультацию.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/svetlo.webp',
      alt: 'Сервис СВЕТЛО',
      url: 'projects/svetlo/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'lead-pipeline',
      num: '07',
      filter: 'ai',
      category: 'Автоматизация',
      title: 'Лид-конвейер',
      desc: 'Интерактивное демо обработки обращений: ИИ классифицирует запрос, распределяет его и создаёт карточку.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/lead-pipeline.jpg',
      alt: 'Демо автоматизации Лид-конвейер',
      url: 'projects/lead-pipeline/index.html',
      cta: 'Открыть демо'
    },
    {
      id: 'nimbus',
      num: '08',
      filter: 'ai',
      category: 'Облачный AI',
      title: 'NIMBUS',
      desc: 'ИИ-помощник для облачной инфраструктуры: управление виртуальными машинами, метрики и поиск в документации.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/nimbus.svg',
      alt: 'Превью сайта NIMBUS',
      url: 'projects/nimbus/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'sozvon',
      num: '09',
      filter: 'ai',
      category: 'AI для встреч',
      title: 'СОЗВОН',
      desc: 'Концепт сервиса для онлайн-встреч: запись разговора, подготовка транскрипта, фиксация итогов и задач.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/sozvon.svg',
      alt: 'Превью сайта СОЗВОН',
      url: 'projects/sozvon/index.html',
      cta: 'Открыть проект'
    },
    {
      id: 'nastavnik',
      num: '10',
      filter: 'ai',
      category: 'ИИ-обучение',
      title: 'НАСТАВНИК',
      desc: 'Персональный ИИ-наставник, который помогает планировать учёбу, формировать привычки и двигаться к целям.',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      preview: 'assets/project-previews/nastavnik.png',
      alt: 'Мира — ИИ-наставник',
      url: 'projects/nastavnik/index.html',
      cta: 'Открыть проект'
    }
  ];

  /* ==================== ACADEMIC SKILL INSPECTOR DATA ==================== */
  const INSPECTOR_DATA = [
    {
      name: 'Web / Сайты',
      type: 'Frontend & Interactive UI',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'WebGL / Shaders', 'Next.js'],
      inside: [
        'Семантическая разметка, адаптивная сетка и доступность',
        'Интерактивные элементы: фильтры, модальные окна, галереи',
        'WebGL-эффекты и плавная анимация без тяжёлых библиотек',
        'Сборка статических и React/Next.js интерфейсов'
      ],
      metrics: [
        ['Адаптив', '320 – 1920 px'],
        ['Живых демо в портфолио', '10 проектов'],
        ['Уровень', 'Учебная и проектная практика']
      ]
    },
    {
      name: 'Telegram-боты',
      type: 'Python & Automation Logic',
      stack: ['Python', 'Telegram Bot API', 'Telethon', 'REST API'],
      inside: [
        'Пошаговые сценарии диалога и inline-меню',
        'Обработка и маршрутизация входящих данных',
        'Интеграция с внешними API и таблицами',
        'Логирование событий и уведомления'
      ],
      metrics: [
        ['Язык', 'Python 3'],
        ['Платформа', 'Telegram'],
        ['Направление', 'Автоматизация и прототипы']
      ]
    },
    {
      name: 'AI-интеграции',
      type: 'LLM API & Assistant Prototypes',
      stack: ['LLM API', 'Промпт-инжиниринг', 'Базы знаний', 'JS'],
      inside: [
        'Проектирование диалоговых сценариев для ассистентов',
        'Подбор ответов по контексту и ключевым словам',
        'Визуализация статусов мышления и карточек действий',
        'Интеграция чат-виджетов в веб-интерфейсы'
      ],
      metrics: [
        ['Формат', 'Веб-ассистенты и боты'],
        ['Примеры в архиве', 'АЙВИ, NIMBUS, СОЗВОН, НАСТАВНИК'],
        ['Статус', 'Интерактивные прототипы']
      ]
    },
    {
      name: 'Геймдизайн и лор',
      type: 'Worldbuilding & Game Concepts',
      stack: ['Unreal Engine 5', 'Worldbuilding', 'Game Design', 'Photoshop'],
      inside: [
        'Проработка вселенных, фракций и лор-документации',
        'Проектирование базового игрового цикла и механик',
        'Концепты персонажей, интерфейсов и визуального стиля',
        'Подготовка структурированных дизайн-досье'
      ],
      metrics: [
        ['Концептов в архиве', '3 (IronShift, Iron Horizon, CapyHarmony)'],
        ['Инструменты', 'UE5 / Документация / Photoshop'],
        ['Статус', 'Концепты и документация']
      ]
    }
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ==================== ELEMENTS ==================== */
  const stageViewport = $('#stageViewport');
  const zoomRig = $('#zoomRig');
  const sceneAspect = $('#sceneAspect');
  const doorway = $('#doorway');
  const heroCopy = $('#heroCopy');
  const controlDock = $('#controlDock');
  const portalFlash = $('#portalFlash');
  const portfolioShell = $('#portfolioShell');
  const portfolioScroll = $('#portfolioScroll');
  const hazeStage = $('#hazeStage');
  const hazeCanvas = $('#hazeCanvas');
  const btnEnter = $('#btnEnter');
  const btnDoors = $('#btnDoors');
  const btnExit = $('#btnExit');
  const btnSound = $('#btnSound');
  const boothAudio = $('#boothAudio');
  const doorOpenAudio = $('#doorOpenAudio');
  const doorCloseAudio = $('#doorCloseAudio');
  const portalNebulaCanvas = $('#portalNebulaCanvas');
  const btnPortalPopover = $('#btnPortalPopover');
  const portalPopover = $('#portalPopover');
  const portalPicker = $('#portalPicker');
  const btnThemeToggle = $('#btnThemeToggle');
  const toast = $('#toast');

  const BOOTH_VOL = 0.15;
  const DOOR_SFX_VOL = 0.275;
  const THEME_STORAGE_KEY = 'haze-color-scheme';
  const colorSchemeMeta = $('meta[name="color-scheme"]');
  const darkMql = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotionMql = window.matchMedia('(prefers-reduced-motion: reduce)');

  let activeTab = 0;
  let isAnimating = false;
  let isInside = false;
  let doorsOpen = false;
  let isHoveringDoors = false;
  let currentPortalTheme = 'gold';
  let toastTimer = null;
  let dustRaf = 0;
  let audioMutedByUser = false;
  let audioPlaying = false;
  let audioFadeRaf = 0;

  /* ==================== COLOR SCHEME (DARK / LIGHT) ==================== */
  function getSystemScheme() {
    return darkMql.matches ? 'dark' : 'light';
  }

  function getResolvedScheme() {
    const content = colorSchemeMeta?.getAttribute('content');
    if (content === 'dark' || content === 'light') return content;
    return getSystemScheme();
  }

  function applyMetaScheme(value) {
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute('content', value);
    }
    syncHazeThemeTarget();
  }

  function toggleColorScheme() {
    const current = getResolvedScheme();
    const target = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    if (target === system) {
      try { localStorage.removeItem(THEME_STORAGE_KEY); } catch (_) {}
      applyMetaScheme('light dark');
    } else {
      try { localStorage.setItem(THEME_STORAGE_KEY, target); } catch (_) {}
      applyMetaScheme(target);
    }
  }

  /* ==================== BACKDROP HAZE WEBGL2 ENGINE ==================== */
  const HAZE_VS = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;

  const HAZE_FS = `#version 300 es
precision highp float;
uniform vec2 R; uniform float T; uniform vec2 M; uniform vec2 MS; uniform vec2 MV; uniform vec3 TR[10]; uniform vec2 TD[10]; uniform vec2 MC; uniform vec2 MCV; uniform float L; uniform float S;
out vec4 o;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float nz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; mat2 m=mat2(1.6,1.2,-1.2,1.6); for(int i=0;i<5;i++){ s+=a*nz(p); p=m*p; a*=.5; } return s; }
vec3 th(vec3 d,vec3 l){ return mix(d,l,L); }
float fog(vec2 uv,float t){
  vec2 q=vec2(fbm(uv*1.2+vec2(0.,t*.02)),fbm(uv*1.2+vec2(5.2,1.3)-t*.016));
  return fbm(uv*1.8+1.6*q+vec2(t*.022,0.));
}
void main(){
  vec2 p=gl_FragCoord.xy/S;
  vec2 off=vec2(0.); float thin=0.;
  for(int i=4;i<10;i++){ vec3 t=TR[i]; vec2 dir=TD[i]; vec2 d=p-t.xy; float rr=120.+t.z*90.;
    float w=exp(-dot(d,d)/(rr*rr))*exp(-t.z*.8)*smoothstep(0.,.35,t.z);
    vec2 perp=vec2(-d.y,d.x)/(length(d)+1.);
    off+=(dir*90.+perp*length(dir)*40.)*w; thin+=w*.18; }
  vec2 dm=p-MC; float mw=exp(-dot(dm,dm)/(150.*150.)); vec2 vv=MCV/(1.+length(MCV)/900.); off+=vv*mw*.09+vec2(-dm.y,dm.x)/(length(dm)+1.)*length(vv)*mw*.03;
  vec2 uv=(p-off)/R.y;
  float f=fog(uv,T);
  float back=nz(uv*1.3+vec2(T*.008,7.));
  float dens=smoothstep(mix(.35,.28,L),mix(.95,.85,L),f)*(1.-clamp(thin,0.,.35));
  vec2 cc=(p-R*vec2(.5,.52))/R.y; dens*=1.-(1.-L)*.42*exp(-dot(cc,cc)/(.42*.42));
  float lit=clamp((dFdy(f)-dFdx(f))/S*42.+.5,0.,1.); lit=smoothstep(0.,1.,lit);
  float y=p.y/R.y;
  vec3 skyD=mix(vec3(.025,.032,.042),vec3(.07,.085,.10),y), skyL=mix(vec3(.66,.72,.76),vec3(.86,.88,.89),y);
  vec3 sky=th(skyD,skyL);
  sky=mix(sky,th(vec3(.05,.06,.075),vec3(.74,.79,.82)),smoothstep(.35,.75,back)*.6);
  vec3 shade=th(vec3(.10,.12,.15),vec3(.80,.84,.87));
  vec3 hi=th(vec3(.44,.49,.55),vec3(1.,1.,1.));
  vec3 fogc=mix(shade,hi,lit);
  vec3 col=mix(sky,fogc,dens*th(vec3(.85),vec3(.95)).x);
  col=mix(col,hi,pow(dens,3.)*mix(.08,.15,L));
  col+=(h1(p+fract(T)*91.)-.5)/255.*3.;
  o=vec4(col,1.);
}`;

  const hazeState = {
    initAttempted: false,
    ready: false,
    gl: null,
    prog: null,
    u: null,
    raf: 0,
    W: window.innerWidth,
    H: window.innerHeight,
    scale: 0.5,
    lightTarget: getResolvedScheme() === 'light' ? 1 : 0,
    Lv: getResolvedScheme() === 'light' ? 1 : 0,
    raw: [window.innerWidth * 0.5, window.innerHeight * 0.5],
    m: [window.innerWidth * 0.5, window.innerHeight * 0.5],
    ms: [window.innerWidth * 0.5, window.innerHeight * 0.5],
    mv: [0, 0],
    mc: [window.innerWidth * 0.5, window.innerHeight * 0.5],
    mcv: [0, 0],
    lastMove: -9,
    trail: [],
    lastTr: [-999, -999],
    tAcc: 0,
    prev: 0
  };

  function syncHazeThemeTarget() {
    hazeState.lightTarget = getResolvedScheme() === 'light' ? 1 : 0;
  }

  function resizeHaze() {
    if (!hazeCanvas || !hazeState.ready) return;
    hazeState.W = window.innerWidth || 1;
    hazeState.H = window.innerHeight || 1;
    hazeCanvas.width = Math.max(1, Math.round(hazeState.W * hazeState.scale));
    hazeCanvas.height = Math.max(1, Math.round(hazeState.H * hazeState.scale));
  }

  function setHazePointer(x, y) {
    if (!isInside) return;
    hazeState.raw = [x, hazeState.H - y];
    hazeState.lastMove = performance.now() / 1000;
  }

  function initHazeEngine() {
    if (hazeState.initAttempted) return hazeState.ready;
    hazeState.initAttempted = true;

    if (!hazeCanvas) {
      hazeStage?.classList.add('is-no-webgl');
      return false;
    }

    let gl = null;
    try {
      gl = hazeCanvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    } catch (_) {
      gl = null;
    }

    if (!gl) {
      hazeStage?.classList.add('is-no-webgl');
      return false;
    }

    try {
      const compile = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(shader) || 'Shader compile error');
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, HAZE_VS);
      const fs = compile(gl.FRAGMENT_SHADER, HAZE_FS);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.bindAttribLocation(prog, 0, 'a');
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || 'Program link error');
      }

      const u = {};
      ['R', 'T', 'M', 'MS', 'MV', 'TR', 'TD', 'MC', 'MCV', 'L', 'S'].forEach((name) => {
        u[name] = gl.getUniformLocation(prog, name);
      });

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      hazeState.gl = gl;
      hazeState.prog = prog;
      hazeState.u = u;
      hazeState.ready = true;
      hazeState.Lv = hazeState.lightTarget;
      resizeHaze();
      drawHaze();
      return true;
    } catch (_) {
      hazeStage?.classList.add('is-no-webgl');
      return false;
    }
  }

  function stepHaze(dt) {
    const s = hazeState;
    s.tAcc += dt;
    const px = s.m[0];
    const py = s.m[1];
    s.m[0] += (s.raw[0] - s.m[0]) * Math.min(1, dt * 9);
    s.m[1] += (s.raw[1] - s.m[1]) * Math.min(1, dt * 9);
    s.ms[0] += (s.raw[0] - s.ms[0]) * Math.min(1, dt * 1.6);
    s.ms[1] += (s.raw[1] - s.ms[1]) * Math.min(1, dt * 1.6);
    s.mv[0] += ((s.m[0] - px) - s.mv[0]) * 0.2;
    s.mv[1] += ((s.m[1] - py) - s.mv[1]) * 0.2;

    for (let j = 0; j < 2; j++) {
      const a = (s.raw[j] - s.mc[j]) * 38 * dt;
      s.mcv[j] = (s.mcv[j] + a) * Math.exp(-11 * dt);
      s.mc[j] += s.mcv[j] * dt;
    }

    const dTr = Math.hypot(s.m[0] - s.lastTr[0], s.m[1] - s.lastTr[1]);
    if (dTr > 28) {
      const dx = (s.m[0] - s.lastTr[0]) / dTr;
      const dy = (s.m[1] - s.lastTr[1]) / dTr;
      const sp = Math.min(1.5, dTr / 60);
      s.trail.push([s.m[0], s.m[1], s.tAcc, dTr > 500 ? 0 : dx * sp, dTr > 500 ? 0 : dy * sp]);
      s.lastTr = [s.m[0], s.m[1]];
      if (s.trail.length > 10) s.trail.shift();
    }

    s.Lv += (s.lightTarget - s.Lv) * Math.min(1, dt * 4);
  }

  function drawHaze() {
    const s = hazeState;
    const gl = s.gl;
    if (!gl || !s.prog) return;
    const scaleRatio = hazeCanvas.width / Math.max(1, s.W);
    gl.viewport(0, 0, hazeCanvas.width, hazeCanvas.height);
    gl.useProgram(s.prog);
    gl.uniform2f(s.u.R, s.W, s.H);
    gl.uniform1f(s.u.T, s.tAcc);
    gl.uniform2f(s.u.M, s.m[0], s.m[1]);
    gl.uniform2f(s.u.MS, s.ms[0], s.ms[1]);
    gl.uniform2f(s.u.MV, s.mv[0], s.mv[1]);

    const tr = new Float32Array(30);
    const td = new Float32Array(20);
    for (let i = 0; i < 10; i++) {
      const t = s.trail[i];
      tr[i * 3] = t ? t[0] : -9999;
      tr[i * 3 + 1] = t ? t[1] : -9999;
      tr[i * 3 + 2] = t ? s.tAcc - t[2] : 99;
      td[i * 2] = t ? t[3] : 0;
      td[i * 2 + 1] = t ? t[4] : 0;
    }

    gl.uniform3fv(s.u.TR, tr);
    gl.uniform2fv(s.u.TD, td);
    gl.uniform2f(s.u.MC, s.mc[0], s.mc[1]);
    gl.uniform2f(s.u.MCV, s.mcv[0], s.mcv[1]);
    gl.uniform1f(s.u.L, s.Lv);
    gl.uniform1f(s.u.S, scaleRatio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function hazeFrame(now) {
    if (!isInside || !hazeState.ready) {
      hazeState.raf = 0;
      return;
    }
    hazeState.raf = requestAnimationFrame(hazeFrame);
    if (document.hidden) {
      hazeState.prev = now;
      return;
    }
    const dt = Math.min(0.05, (now - hazeState.prev) / 1000) * (reducedMotionMql.matches ? 0.3 : 1);
    hazeState.prev = now;
    if (now / 1000 - hazeState.lastMove > 2.5) {
      const k = hazeState.tAcc * 0.35;
      hazeState.raw = [
        hazeState.W * (0.5 + 0.3 * Math.sin(k * 1.1)),
        hazeState.H * (0.5 + 0.25 * Math.sin(k * 1.7 + 1))
      ];
    }
    stepHaze(dt);
    drawHaze();
  }

  function startHaze() {
    if (!initHazeEngine()) return;
    resizeHaze();
    if (!hazeState.raf) {
      hazeState.prev = performance.now();
      hazeState.raf = requestAnimationFrame(hazeFrame);
    }
  }

  function stopHaze() {
    if (hazeState.raf) {
      cancelAnimationFrame(hazeState.raf);
      hazeState.raf = 0;
    }
  }

  /* ==================== BOOTH AMBIENCE AUDIO (15%) ==================== */
  function updateSoundBtn() {
    if (!btnSound) return;
    const active = audioPlaying && !audioMutedByUser;
    btnSound.classList.toggle('is-playing', active);
    btnSound.setAttribute('aria-pressed', String(active));
  }

  function fadeAudioTo(targetVol, durationMs = 750, onDone) {
    if (!boothAudio) return;
    cancelAnimationFrame(audioFadeRaf);
    const startVol = boothAudio.volume;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / durationMs);
      boothAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * k));
      if (k < 1) {
        audioFadeRaf = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    };
    audioFadeRaf = requestAnimationFrame(step);
  }

  function startBoothAudio() {
    if (!boothAudio || audioMutedByUser || isInside) return;
    boothAudio.volume = 0;
    const p = boothAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        audioPlaying = true;
        updateSoundBtn();
        fadeAudioTo(BOOTH_VOL, 900);
      }).catch(() => {
        audioPlaying = false;
        updateSoundBtn();
      });
    }
  }

  function stopBoothAudio(durationMs = 1100) {
    if (!boothAudio || !audioPlaying) return;
    fadeAudioTo(0, durationMs, () => {
      boothAudio.pause();
      audioPlaying = false;
      updateSoundBtn();
    });
  }

  function unlockAudioOnGesture() {
    if (audioPlaying || audioMutedByUser || isInside || isAnimating) return;
    startBoothAudio();
  }

  function stopDoorSfx() {
    [doorOpenAudio, doorCloseAudio].forEach((el) => {
      if (!el) return;
      el.pause();
      try { el.currentTime = 0; } catch (_) {}
    });
  }

  function playDoorSfx(kind) {
    if (audioMutedByUser) return;
    const target = kind === 'close' ? doorCloseAudio : doorOpenAudio;
    const other = kind === 'close' ? doorOpenAudio : doorCloseAudio;
    if (!target) return;
    if (other) {
      other.pause();
      try { other.currentTime = 0; } catch (_) {}
    }
    target.volume = DOOR_SFX_VOL;
    try { target.currentTime = 0; } catch (_) {}
    const p = target.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  function toggleSound(e) {
    e?.stopPropagation();
    if (!boothAudio) return;
    if (audioPlaying && !audioMutedByUser) {
      audioMutedByUser = true;
      stopDoorSfx();
      stopBoothAudio(350);
    } else {
      audioMutedByUser = false;
      startBoothAudio();
    }
  }

  /* ==================== BOOTH PORTAL THEME, POPOVER & ARTRON NEBULA ==================== */
  const PORTAL_PALETTES = {
    gold: {
      core: [1.0, 0.96, 0.80],
      mid: [0.98, 0.69, 0.16],
      outer: [0.56, 0.20, 0.025],
      spark: [1.0, 0.86, 0.44],
      dust: [255, 214, 130]
    },
    violet: {
      core: [0.96, 0.93, 1.0],
      mid: [0.56, 0.42, 1.0],
      outer: [0.18, 0.07, 0.42],
      spark: [0.78, 0.68, 1.0],
      dust: [185, 165, 255]
    },
    white: {
      core: [1.0, 1.0, 1.0],
      mid: [0.68, 0.83, 1.0],
      outer: [0.13, 0.24, 0.46],
      spark: [0.88, 0.95, 1.0],
      dust: [220, 236, 255]
    }
  };

  const NEBULA_VS = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

  const NEBULA_FS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uEnergy;
uniform vec2 uPointer;
uniform vec3 uColCore;
uniform vec3 uColMid;
uniform vec3 uColOuter;
out vec4 oColor;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash13(i + vec3(0.0, 0.0, 0.0)), hash13(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm3(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * noise3(p);
    p = p * 2.03 + vec3(13.1, 7.7, 5.3);
    amp *= 0.5;
  }
  return sum;
}

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - uRes * vec2(0.5, 0.54)) / uRes.x;
  float t = uTime;
  float e = uEnergy;

  vec3 bg = vec3(0.008, 0.008, 0.02);
  float r2 = dot(uv, uv);
  float coreGlow = exp(-r2 * 11.5) * (0.28 + 0.34 * e) * (0.92 + 0.08 * sin(t * 2.3));
  float outerAura = exp(-r2 * 3.2) * (0.14 + 0.20 * e);

  vec3 ro = vec3(0.0, 0.0, 2.2);
  vec3 rd = normalize(vec3(uv, -1.55));

  float boundR = 0.68;
  float b = dot(ro, rd);
  float c = dot(ro, ro) - boundR * boundR;
  float disc = b * b - c;

  vec3 accum = vec3(0.0);
  float trans = 1.0;

  if (disc > 0.0) {
    float sDisc = sqrt(disc);
    float tNear = max(0.0, -b - sDisc);
    float tFar = -b + sDisc;
    const int STEPS = 20;
    float stepLen = (tFar - tNear) / float(STEPS);
    float jitter = hash12(gl_FragCoord.xy + fract(t) * 61.0);

    mat2 rYaw = rot2(uPointer.x * 0.42 + t * 0.16);
    mat2 rPitch = rot2(uPointer.y * 0.28 + sin(t * 0.21) * 0.10);

    for (int i = 0; i < STEPS; i++) {
      float rayT = tNear + (float(i) + jitter) * stepLen;
      vec3 p = ro + rd * rayT;
      p.xz = rYaw * p.xz;
      p.yz = rPitch * p.yz;

      float dist = length(p * vec3(1.04, 0.96, 1.0));
      float falloff = smoothstep(0.66, 0.10, dist);
      if (falloff > 0.002) {
        float swirl = (0.68 - dist) * 2.6 + t * 0.45;
        vec3 sp = p;
        sp.xz = rot2(swirl * 0.55) * sp.xz;
        sp.xy = rot2(swirl * 0.35) * sp.xy;

        vec3 flow = sp * 3.2 - vec3(0.0, t * 0.24, 0.0);
        vec3 q = vec3(
          fbm3(flow + vec3(0.0, 1.7, 2.3)),
          fbm3(flow + vec3(4.1, 0.5, 3.8)),
          fbm3(flow + vec3(2.6, 5.2, 1.1))
        );
        float n1 = fbm3(flow + 1.45 * q);
        float n2 = fbm3(flow * 2.15 + 1.1 * q - vec3(t * 0.15));
        float ridge = pow(max(0.0, 1.0 - abs(n2 * 2.0 - 1.0)), 2.8);

        float dens = smoothstep(0.28, 0.78, n1) * falloff;
        dens += ridge * falloff * 0.42;
        dens *= (0.58 + 0.58 * e);

        float coreHeat = smoothstep(0.46, 0.04, dist) * (0.55 + 0.45 * n1);
        vec3 sampleCol = mix(uColOuter, uColMid, smoothstep(0.16, 0.66, n1 + ridge * 0.35));
        sampleCol = mix(sampleCol, uColCore, clamp(coreHeat * 0.9 + ridge * 0.45, 0.0, 1.0));

        float alpha = 1.0 - exp(-dens * stepLen * 4.6);
        accum += trans * sampleCol * alpha * (1.25 + 0.6 * e);
        trans *= 1.0 - alpha * 0.78;
        if (trans < 0.02) break;
      }
    }
  }

  vec3 col = bg + uColOuter * outerAura + mix(uColMid, uColCore, 0.7) * coreGlow + accum;
  col = 1.0 - exp(-col * 1.35);
  col = pow(max(col, 0.0), vec3(0.95));
  col += (hash12(gl_FragCoord.xy + fract(t) * 97.0) - 0.5) / 255.0;
  oColor = vec4(col, 1.0);
}`;

  const PARTICLES_VS = `#version 300 es
in vec4 aSeed;
in vec2 aExtra;
uniform vec2 uRes;
uniform float uTime;
uniform float uEnergy;
uniform vec2 uPointer;
uniform float uPxRatio;
out float vAlpha;
out float vHeat;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float t = uTime;
  float e = uEnergy;
  float isEmber = step(0.65, aSeed.z);
  vec3 p;
  float lifeFade = 1.0;

  if (isEmber < 0.5) {
    float r = 0.14 + pow(aSeed.z / 0.65, 0.72) * 0.48;
    float ang = aSeed.x + t * (0.28 + (1.0 - r) * 0.55) * aExtra.x;
    float phi = aSeed.y + sin(t * 0.42 + aSeed.w * 6.2831) * 0.24;
    float sinPhi = sin(phi);
    p = vec3(
      r * sinPhi * cos(ang),
      r * cos(phi),
      r * sinPhi * sin(ang)
    );
    p += vec3(
      sin(t * 1.1 + aSeed.y * 5.0),
      cos(t * 0.9 + aSeed.x * 4.0),
      sin(t * 1.3 + aSeed.z * 9.0)
    ) * 0.028;
    float surge = max(0.0, e - 1.25);
    p.xy *= 1.0 + surge * 0.34;
    p.z += surge * 0.45 * (0.4 + aSeed.w);
    vHeat = clamp(0.28 + (1.0 - r / 0.62) * 0.62 + 0.14 * sin(t * 2.2 + aSeed.w * 12.0), 0.0, 1.0);
    lifeFade = 0.75 + 0.25 * sin(t * 1.8 + aSeed.w * 6.2831);
  } else {
    float life = fract(aSeed.w + t * (0.09 + aExtra.y * 0.08));
    float ang = aSeed.x + life * 2.8 * aExtra.x + t * 0.32;
    float rad = 0.06 + life * (0.58 + max(0.0, e - 1.2) * 0.35);
    p = vec3(
      cos(ang) * rad * 0.88,
      (life - 0.38) * 0.85 + cos(aSeed.y) * 0.18,
      sin(ang) * rad * 0.88
    );
    p.z += max(0.0, e - 1.25) * 0.55 * life;
    lifeFade = sin(life * 3.14159265);
    vHeat = clamp(0.52 + (1.0 - life) * 0.48, 0.0, 1.0);
  }

  p.xz = rot2(uPointer.x * 0.42) * p.xz;
  p.yz = rot2(uPointer.y * 0.28) * p.yz;

  float invZ = 1.55 / max(0.35, 2.2 - p.z);
  vec2 projUv = p.xy * invZ;
  vec2 ndc = vec2(projUv.x * 2.0, projUv.y * (uRes.x / uRes.y) * 2.0 + 0.08);
  gl_Position = vec4(ndc, 0.0, 1.0);

  float depthFade = smoothstep(-0.75, 0.55, p.z);
  gl_PointSize = (1.35 + aSeed.w * 2.35 + isEmber * 0.7) * uPxRatio * (0.72 + depthFade * 0.58);
  vAlpha = clamp(lifeFade * (0.28 + 0.65 * e) * (0.45 + 0.55 * depthFade), 0.0, 1.0);
}`;

  const PARTICLES_FS = `#version 300 es
precision highp float;
in float vAlpha;
in float vHeat;
uniform vec3 uColOuter;
uniform vec3 uColMid;
uniform vec3 uColSpark;
uniform vec3 uColCore;
out vec4 oColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c);
  if (d > 0.25) discard;
  float glow = exp(-d * 18.0) + 0.7 * exp(-d * 56.0);
  vec3 col = mix(uColOuter, uColMid, smoothstep(0.0, 0.45, vHeat));
  col = mix(col, uColSpark, smoothstep(0.35, 0.78, vHeat));
  col = mix(col, uColCore, smoothstep(0.72, 1.0, vHeat));
  oColor = vec4(col, glow * vAlpha);
}`;

  const nebulaState = {
    initAttempted: false,
    ready: false,
    gl: null,
    nebulaProg: null,
    nebulaU: null,
    nebulaVao: null,
    partProg: null,
    partU: null,
    partVao: null,
    partCount: 1800,
    raf: 0,
    running: false,
    prevNow: 0,
    tAcc: 0,
    energy: 0.42,
    pointer: [0, 0],
    pointerTarget: [0, 0],
    colCore: [...PORTAL_PALETTES.gold.core],
    colMid: [...PORTAL_PALETTES.gold.mid],
    colOuter: [...PORTAL_PALETTES.gold.outer],
    colSpark: [...PORTAL_PALETTES.gold.spark],
    dustRgb: [...PORTAL_PALETTES.gold.dust],
    pxRatio: 1
  };

  function compileGlShader(gl, type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader) || 'Shader compile error';
      gl.deleteShader(shader);
      throw new Error(log);
    }
    return shader;
  }

  function createGlProgram(gl, vsSrc, fsSrc) {
    const vs = compileGlShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileGlShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog) || 'Program link error';
      gl.deleteProgram(prog);
      throw new Error(log);
    }
    return prog;
  }

  function resizePortalNebula() {
    if (!portalNebulaCanvas || !nebulaState.ready) return;
    const rect = doorway?.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 480;
    let h = 950;
    if (rect && rect.width > 10 && rect.height > 10) {
      const clampedW = Math.min(560, Math.max(400, Math.round(rect.width * dpr * 1.45)));
      const aspect = rect.height / rect.width;
      w = clampedW;
      h = Math.max(400, Math.round(clampedW * aspect));
      nebulaState.pxRatio = Math.max(1, clampedW / 320);
    } else {
      nebulaState.pxRatio = 1.4;
    }
    if (portalNebulaCanvas.width !== w || portalNebulaCanvas.height !== h) {
      portalNebulaCanvas.width = w;
      portalNebulaCanvas.height = h;
    }
  }

  function initPortalNebula() {
    if (nebulaState.initAttempted) return nebulaState.ready;
    nebulaState.initAttempted = true;
    if (!portalNebulaCanvas) return false;

    let gl = null;
    try {
      gl = portalNebulaCanvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      gl = null;
    }

    if (!gl) {
      doorway?.classList.remove('has-nebula-webgl');
      return false;
    }

    try {
      const nebulaProg = createGlProgram(gl, NEBULA_VS, NEBULA_FS);
      const nebulaVao = gl.createVertexArray();
      gl.bindVertexArray(nebulaVao);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPosLoc = gl.getAttribLocation(nebulaProg, 'aPos');
      gl.enableVertexAttribArray(aPosLoc);
      gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);

      const partProg = createGlProgram(gl, PARTICLES_VS, PARTICLES_FS);
      const partVao = gl.createVertexArray();
      gl.bindVertexArray(partVao);
      const count = nebulaState.partCount;
      const seedData = new Float32Array(count * 4);
      const extraData = new Float32Array(count * 2);
      for (let i = 0; i < count; i++) {
        seedData[i * 4] = Math.random() * Math.PI * 2;
        seedData[i * 4 + 1] = Math.acos(2 * Math.random() - 1);
        seedData[i * 4 + 2] = Math.random();
        seedData[i * 4 + 3] = Math.random();
        extraData[i * 2] = Math.random() < 0.5 ? 1 : -1;
        extraData[i * 2 + 1] = Math.random();
      }

      const seedBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.bufferData(gl.ARRAY_BUFFER, seedData, gl.STATIC_DRAW);
      const aSeedLoc = gl.getAttribLocation(partProg, 'aSeed');
      gl.enableVertexAttribArray(aSeedLoc);
      gl.vertexAttribPointer(aSeedLoc, 4, gl.FLOAT, false, 0, 0);

      const extraBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, extraBuf);
      gl.bufferData(gl.ARRAY_BUFFER, extraData, gl.STATIC_DRAW);
      const aExtraLoc = gl.getAttribLocation(partProg, 'aExtra');
      gl.enableVertexAttribArray(aExtraLoc);
      gl.vertexAttribPointer(aExtraLoc, 2, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);

      nebulaState.gl = gl;
      nebulaState.nebulaProg = nebulaProg;
      nebulaState.nebulaU = {
        uRes: gl.getUniformLocation(nebulaProg, 'uRes'),
        uTime: gl.getUniformLocation(nebulaProg, 'uTime'),
        uEnergy: gl.getUniformLocation(nebulaProg, 'uEnergy'),
        uPointer: gl.getUniformLocation(nebulaProg, 'uPointer'),
        uColCore: gl.getUniformLocation(nebulaProg, 'uColCore'),
        uColMid: gl.getUniformLocation(nebulaProg, 'uColMid'),
        uColOuter: gl.getUniformLocation(nebulaProg, 'uColOuter')
      };
      nebulaState.nebulaVao = nebulaVao;

      nebulaState.partProg = partProg;
      nebulaState.partU = {
        uRes: gl.getUniformLocation(partProg, 'uRes'),
        uTime: gl.getUniformLocation(partProg, 'uTime'),
        uEnergy: gl.getUniformLocation(partProg, 'uEnergy'),
        uPointer: gl.getUniformLocation(partProg, 'uPointer'),
        uPxRatio: gl.getUniformLocation(partProg, 'uPxRatio'),
        uColOuter: gl.getUniformLocation(partProg, 'uColOuter'),
        uColMid: gl.getUniformLocation(partProg, 'uColMid'),
        uColSpark: gl.getUniformLocation(partProg, 'uColSpark'),
        uColCore: gl.getUniformLocation(partProg, 'uColCore')
      };
      nebulaState.partVao = partVao;

      portalNebulaCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        stopPortalNebula();
        nebulaState.ready = false;
        doorway?.classList.remove('has-nebula-webgl');
      });

      nebulaState.ready = true;
      doorway?.classList.add('has-nebula-webgl');
      resizePortalNebula();
      return true;
    } catch (_) {
      nebulaState.ready = false;
      doorway?.classList.remove('has-nebula-webgl');
      return false;
    }
  }

  function lerpTriplet(cur, target, alpha) {
    cur[0] += (target[0] - cur[0]) * alpha;
    cur[1] += (target[1] - cur[1]) * alpha;
    cur[2] += (target[2] - cur[2]) * alpha;
  }

  function renderPortalNebulaFrame(dt) {
    const s = nebulaState;
    const gl = s.gl;
    if (!gl || !s.ready) return;

    const palette = PORTAL_PALETTES[currentPortalTheme] || PORTAL_PALETTES.gold;
    const colorAlpha = reducedMotionMql.matches ? 1 : Math.min(1, dt * 5.2);
    lerpTriplet(s.colCore, palette.core, colorAlpha);
    lerpTriplet(s.colMid, palette.mid, colorAlpha);
    lerpTriplet(s.colOuter, palette.outer, colorAlpha);
    lerpTriplet(s.colSpark, palette.spark, colorAlpha);
    lerpTriplet(s.dustRgb, palette.dust, colorAlpha);

    const targetEnergy = isAnimating && !isInside ? 2.15 : doorsOpen ? 1.12 : isHoveringDoors ? 0.72 : 0.42;
    const smoothK = reducedMotionMql.matches ? 1 : Math.min(1, dt * 4.5);
    s.energy += (targetEnergy - s.energy) * smoothK;

    s.pointer[0] += (s.pointerTarget[0] - s.pointer[0]) * Math.min(1, dt * 4.0);
    s.pointer[1] += (s.pointerTarget[1] - s.pointer[1]) * Math.min(1, dt * 4.0);
    s.tAcc += dt;

    const w = portalNebulaCanvas.width;
    const h = portalNebulaCanvas.height;
    gl.viewport(0, 0, w, h);

    gl.disable(gl.BLEND);
    gl.useProgram(s.nebulaProg);
    gl.bindVertexArray(s.nebulaVao);
    gl.uniform2f(s.nebulaU.uRes, w, h);
    gl.uniform1f(s.nebulaU.uTime, s.tAcc);
    gl.uniform1f(s.nebulaU.uEnergy, s.energy);
    gl.uniform2f(s.nebulaU.uPointer, s.pointer[0], s.pointer[1]);
    gl.uniform3fv(s.nebulaU.uColCore, s.colCore);
    gl.uniform3fv(s.nebulaU.uColMid, s.colMid);
    gl.uniform3fv(s.nebulaU.uColOuter, s.colOuter);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.useProgram(s.partProg);
    gl.bindVertexArray(s.partVao);
    gl.uniform2f(s.partU.uRes, w, h);
    gl.uniform1f(s.partU.uTime, s.tAcc);
    gl.uniform1f(s.partU.uEnergy, s.energy);
    gl.uniform2f(s.partU.uPointer, s.pointer[0], s.pointer[1]);
    gl.uniform1f(s.partU.uPxRatio, s.pxRatio);
    gl.uniform3fv(s.partU.uColOuter, s.colOuter);
    gl.uniform3fv(s.partU.uColMid, s.colMid);
    gl.uniform3fv(s.partU.uColSpark, s.colSpark);
    gl.uniform3fv(s.partU.uColCore, s.colCore);
    gl.drawArrays(gl.POINTS, 0, s.partCount);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(null);
  }

  function portalNebulaTick(now) {
    if (!nebulaState.running || !nebulaState.ready) {
      nebulaState.raf = 0;
      return;
    }
    nebulaState.raf = requestAnimationFrame(portalNebulaTick);
    if (document.hidden) {
      nebulaState.prevNow = now;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - nebulaState.prevNow) / 1000));
    nebulaState.prevNow = now;
    renderPortalNebulaFrame(dt);
  }

  function startPortalNebula() {
    if (!initPortalNebula()) return;
    resizePortalNebula();
    if (reducedMotionMql.matches) {
      nebulaState.running = false;
      renderPortalNebulaFrame(0.016);
      return;
    }
    nebulaState.running = true;
    if (!nebulaState.raf) {
      nebulaState.prevNow = performance.now();
      nebulaState.raf = requestAnimationFrame(portalNebulaTick);
    }
  }

  function stopPortalNebula() {
    nebulaState.running = false;
    if (nebulaState.raf) {
      cancelAnimationFrame(nebulaState.raf);
      nebulaState.raf = 0;
    }
  }

  function setPortalTheme(theme) {
    currentPortalTheme = PORTAL_PALETTES[theme] ? theme : 'gold';
    document.body.setAttribute('data-portal', currentPortalTheme);
    $$('.portal-opt').forEach((opt) => {
      const active = opt.getAttribute('data-set') === currentPortalTheme;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-checked', String(active));
    });
    if (reducedMotionMql.matches && nebulaState.ready) {
      renderPortalNebulaFrame(0.016);
    }
  }

  const portalMenu = portalPopover?.querySelector('[focusgroup~="menu"]');
  let enterPortalMenuOnOpen = false;
  let portalPointerOpen = false;

  function isPortalPopoverOpen() {
    if (!portalPopover) return false;
    try {
      return portalPopover.matches(':popover-open') || portalPopover.classList.contains(':popover-open');
    } catch (_) {
      return portalPopover.classList.contains(':popover-open');
    }
  }

  function getPortalMenuItems() {
    if (!portalMenu) return [];
    return $$('.portal-opt', portalMenu).filter(
      (item) => !item.disabled && item.getAttribute('aria-disabled') !== 'true'
    );
  }

  function closePortalPopover() {
    if (!portalPopover || !isPortalPopoverOpen()) return;
    if (typeof portalPopover.hidePopover === 'function') {
      try {
        portalPopover.hidePopover();
        return;
      } catch (_) {}
    }
    portalPopover.classList.remove(':popover-open');
    btnPortalPopover?.setAttribute('aria-expanded', 'false');
  }

  function positionPortalPopoverFallback() {
    if (!portalPopover || !btnPortalPopover) return;
    if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('position-area: block-start')) {
      return;
    }
    const triggerRect = btnPortalPopover.getBoundingClientRect();
    const popRect = portalPopover.getBoundingClientRect();
    const gap = 12;
    const pad = 12;
    let left = triggerRect.right - popRect.width;
    left = Math.max(pad, Math.min(window.innerWidth - popRect.width - pad, left));
    let top = triggerRect.top - popRect.height - gap;
    if (top < pad) {
      top = Math.min(window.innerHeight - popRect.height - pad, triggerRect.bottom + gap);
    }
    portalPopover.style.left = `${Math.round(left)}px`;
    portalPopover.style.top = `${Math.round(top)}px`;
  }

  function syncDoorsButton() {
    if (!btnDoors) return;
    btnDoors.classList.toggle('is-open', doorsOpen);
    btnDoors.setAttribute('aria-pressed', String(doorsOpen));
    btnDoors.textContent = doorsOpen ? 'Закрыть' : 'Двери';
  }

  function toggleDoors(e) {
    e?.stopPropagation();
    if (isAnimating || isInside) return;
    unlockAudioOnGesture();
    doorsOpen = !doorsOpen;
    sceneAspect?.classList.toggle('doors-open', doorsOpen);
    syncDoorsButton();
    playDoorSfx(doorsOpen ? 'open' : 'close');
  }

  /* ==================== BOOTH DUST PARTICLES ==================== */
  const dustCanvas = $('#dustCanvas');
  const dustCtx = dustCanvas ? dustCanvas.getContext('2d') : null;
  let particles = [];

  function initDust() {
    if (!dustCanvas) return;
    dustCanvas.width = 1280;
    dustCanvas.height = 720;
    particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * dustCanvas.width,
      y: Math.random() * dustCanvas.height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -Math.random() * 0.18 - 0.04,
      a: Math.random() * 0.5 + 0.2,
      warm: Math.random() < 0.55
    }));
  }

  function drawDust() {
    if (!dCtxSafe() || isInside) {
      dustRaf = 0;
      return;
    }
    dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    const [dr, dg, db] = nebulaState.dustRgb.map((v) => Math.round(v));
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -4) { p.y = dustCanvas.height + 4; p.x = Math.random() * dustCanvas.width; }
      if (p.x < -4) p.x = dustCanvas.width + 4;
      if (p.x > dustCanvas.width + 4) p.x = -4;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      dustCtx.fillStyle = p.warm ? `rgba(${dr}, ${dg}, ${db}, ${p.a})` : `rgba(210, 215, 255, ${p.a * 0.8})`;
      dustCtx.fill();
    }
    dustRaf = requestAnimationFrame(drawDust);
  }

  function dCtxSafe() {
    return Boolean(dustCtx);
  }

  function startDust() {
    if (!dustRaf && dustCtx && !reducedMotionMql.matches) {
      dustRaf = requestAnimationFrame(drawDust);
    }
  }

  function stopDust() {
    if (dustRaf) {
      cancelAnimationFrame(dustRaf);
      dustRaf = 0;
    }
  }

  /* ==================== LAYER 1 <-> LAYER 2 TRANSITIONS ==================== */
  function revealInsideImmediate() {
    isInside = true;
    isAnimating = false;
    stopDust();
    stopPortalNebula();
    stageViewport.classList.add('hidden');
    stageViewport.setAttribute('inert', '');
    portfolioShell.classList.add('visible');
    portfolioShell.setAttribute('aria-hidden', 'false');
    portfolioShell.removeAttribute('inert');
    startHaze();
  }

  function enterPortal() {
    if (isAnimating || isInside) return;
    isAnimating = true;
    closePortalPopover();
    stopBoothAudio(1200);

    const wasClosed = !doorsOpen;
    doorsOpen = true;
    if (btnDoors) {
      btnDoors.classList.remove('is-open');
      btnDoors.setAttribute('aria-pressed', 'false');
      btnDoors.textContent = 'Двери';
    }

    sceneAspect.style.transform = 'translate3d(0, 0, 0)';
    heroCopy.classList.add('fade-out');
    controlDock.classList.add('fade-out');
    sceneAspect.classList.add('doors-open');
    if (wasClosed) playDoorSfx('open');

    if (reducedMotionMql.matches) {
      revealInsideImmediate();
      return;
    }

    setTimeout(() => zoomRig.classList.add('zooming'), 620);
    setTimeout(() => portalFlash.classList.add('active'), 1220);
    setTimeout(() => {
      revealInsideImmediate();
      portalFlash.classList.remove('active');
    }, 1720);
  }

  function exitPortal() {
    if (isAnimating || !isInside) return;
    isAnimating = true;

    portalFlash.classList.add('active');

    setTimeout(() => {
      stopHaze();
      portfolioShell.classList.remove('visible');
      portfolioShell.setAttribute('aria-hidden', 'true');
      portfolioShell.setAttribute('inert', '');

      stageViewport.classList.remove('hidden');
      stageViewport.removeAttribute('inert');
      portalFlash.classList.remove('active');

      startPortalNebula();
      requestAnimationFrame(() => zoomRig.classList.remove('zooming'));
    }, 420);

    setTimeout(() => {
      doorsOpen = false;
      sceneAspect.classList.remove('doors-open');
      syncDoorsButton();
      playDoorSfx('close');
      heroCopy.classList.remove('fade-out');
      controlDock.classList.remove('fade-out');
      isInside = false;
      isAnimating = false;
      startDust();
      if (!audioMutedByUser) startBoothAudio();
    }, 1220);
  }

  /* ==================== PROJECTS GRID, CONCEPTS & MODALS ==================== */
  const projectsGrid = $('#projectsGrid');
  const conceptsBlock = $('#conceptsBlock');
  const projectModal = $('#projectModal');
  const modalImg = $('#modalImg');
  const modalTag = $('#modalTag');
  const modalTitle = $('#modalTitle');
  const modalDesc = $('#modalDesc');
  const modalStack = $('#modalStack');
  const modalOpenLink = $('#modalOpenLink');

  function renderProjects(filter = 'all') {
    if (!projectsGrid || !conceptsBlock) return;
    if (filter === 'concepts') {
      projectsGrid.hidden = true;
      conceptsBlock.hidden = false;
      return;
    }

    projectsGrid.hidden = false;
    conceptsBlock.hidden = filter !== 'all';
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filter === filter);

    projectsGrid.innerHTML = list.map((p, index) => {
      const isFeatured = filter === 'all' && index === 0;
      const bodyMarkup = `
        <div class="hz-project-body">
          <div class="hz-project-meta">
            <span class="hz-mono">Проект ${p.num}</span>
            <span class="hz-mono hz-project-tag">${p.category}</span>
          </div>
          <h3 class="hz-project-title">${p.title}</h3>
          <p class="hz-project-desc">${p.desc}</p>
          <div class="hz-chip-row">${p.stack.map((s) => `<span class="hz-chip">${s}</span>`).join('')}</div>
          <div class="hz-project-actions">
            <a class="hz-link-inline" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.cta} ↗</a>
            <button class="hz-btn-subtle" type="button" data-project-id="${p.id}">Подробнее</button>
          </div>
        </div>
      `;

      return `
        <article class="hz-glass hz-project-card${isFeatured ? ' hz-project-card--featured' : ''}">
          <a class="hz-project-shot" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.cta}: ${p.title}">
            <img src="${p.preview}" alt="${p.alt}" loading="lazy" decoding="async" />
          </a>
          ${bodyMarkup}
        </article>
      `;
    }).join('');
  }

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p || !projectModal) return;
    modalImg.src = p.preview;
    modalImg.alt = p.alt;
    modalTag.textContent = `Проект ${p.num} · ${p.category}`;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalStack.innerHTML = p.stack.map((s) => `<span class="hz-chip">${s}</span>`).join('');
    modalOpenLink.href = p.url;
    modalOpenLink.textContent = `${p.cta} ↗`;
    if (typeof projectModal.showModal === 'function') projectModal.showModal();
    else projectModal.setAttribute('open', '');
  }

  function closeProjectModal() {
    if (!projectModal) return;
    if (typeof projectModal.close === 'function') projectModal.close();
    else projectModal.removeAttribute('open');
  }

  /* ==================== GALLERY / CERTIFICATE LIGHTBOX ==================== */
  const galleryModal = $('#galleryModal');
  const galleryModalImg = $('#galleryModalImg');
  const galleryCaption = $('#galleryCaption');
  const galleryCount = $('#galleryCount');
  const galleryPrev = $('#galleryPrev');
  const galleryNext = $('#galleryNext');
  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderLightboxItem(index) {
    if (!lightboxItems.length || !galleryModalImg) return;
    lightboxIndex = ((index % lightboxItems.length) + lightboxItems.length) % lightboxItems.length;
    const img = lightboxItems[lightboxIndex];
    galleryModalImg.src = img.currentSrc || img.src;
    galleryModalImg.alt = img.alt || 'Увеличенное изображение';
    if (galleryCaption) {
      galleryCaption.textContent = img.dataset.caption || img.alt || '';
    }
    if (galleryCount) {
      galleryCount.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
    }
  }

  function openGalleryLightbox(img) {
    if (!galleryModal || !galleryModalImg) return;
    lightboxItems = $$('[data-lightbox]');
    const idx = lightboxItems.indexOf(img);
    renderLightboxItem(idx >= 0 ? idx : 0);
    if (typeof galleryModal.showModal === 'function') galleryModal.showModal();
    else galleryModal.setAttribute('open', '');
  }

  function closeGalleryLightbox() {
    if (!galleryModal) return;
    if (typeof galleryModal.close === 'function') galleryModal.close();
    else galleryModal.removeAttribute('open');
    galleryModalImg?.removeAttribute('src');
  }

  function bindDialogLightDismissFallback(dialog) {
    if (!dialog || ('closedBy' in HTMLDialogElement.prototype)) return;
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isDialogContent) dialog.close();
    });
  }

  /* ==================== 4TH YEAR EASTER EGG & DOCTOR LOCK ==================== */
  const fourthYearBlock = $('#fourth-year-certificates');
  const btnToggleFourth = $('#btnToggleFourthYear');
  const btnCloseFourth = $('#btnCloseFourthYear');
  const easterLock = $('.easter-lock');
  const quoteArchive = $('.quote-archive');
  const doctorProgress = $('#doctorProgress');
  const doctorLetters = ['D', 'o', 'c', 't', 'o', 'r'];
  let doctorIndex = 0;

  function setFourthYearOpen(open) {
    if (!fourthYearBlock || !btnToggleFourth) return;
    fourthYearBlock.hidden = !open;
    btnToggleFourth.setAttribute('aria-expanded', String(open));
    btnToggleFourth.textContent = open ? 'Скрыть 5 курс' : 'Сертификаты 5 курса';
    if (open) {
      fourthYearBlock.scrollIntoView({ behavior: reducedMotionMql.matches ? 'auto' : 'smooth', block: 'start' });
    } else {
      $('#archive')?.scrollIntoView({ behavior: reducedMotionMql.matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function resetDoctorLock() {
    doctorIndex = 0;
    if (doctorProgress) doctorProgress.textContent = '_ _ _ _ _ _';
    $$('.letter-chip.is-selected').forEach((chip) => chip.classList.remove('is-selected'));
  }

  function unlockDoctorQuote() {
    quoteArchive?.setAttribute('aria-hidden', 'false');
    easterLock?.classList.add('is-unlocked');
    if (doctorProgress) doctorProgress.textContent = 'Doctor';
    $$('.letter-chip').forEach((chip) => { chip.disabled = true; });
  }

  /* ==================== SKILL EXPLORER ==================== */
  function renderInspector() {
    const current = INSPECTOR_DATA[activeTab];
    $$('.insp-tab').forEach((btn, i) => {
      const active = i === activeTab;
      btn.classList.toggle('is-on', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const nameEl = $('.insp-name');
    const typeEl = $('.insp-type');
    if (nameEl) nameEl.textContent = current.name;
    if (typeEl) typeEl.textContent = current.type;

    const chips = $('#inspChips');
    if (chips) chips.innerHTML = current.stack.map((s) => `<span class="hz-chip">${s}</span>`).join('');

    const inside = $('#inspInside');
    if (inside) {
      inside.innerHTML = current.inside.map((item) => `
        <div class="inside-item">
          <span class="tick-sq" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>
          </span>
          <span>${item}</span>
        </div>
      `).join('');
    }

    const metrics = $('#inspMetrics');
    if (metrics) {
      metrics.innerHTML = current.metrics.map(([k, v]) => `
        <div class="m-row"><span>${k}</span><span class="f-mono">${v}</span></div>
      `).join('');
    }
  }

  /* ==================== TOAST, CLIPBOARD & NAV SPY ==================== */
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function copyEmail() {
    const email = 'Gyakustsu@yandex.ru';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Скопировано: ${email}`),
        () => fallbackCopy(email)
      );
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    showToast(`Скопировано: ${text}`);
  }

  function scrollToSection(hash) {
    if (!hash || hash === '#') return;
    const target = $(hash);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotionMql.matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function setupScrollSpy() {
    if (!('IntersectionObserver' in window) || !portfolioScroll) return;
    const navLinks = $$('.hz-nav-pill a, .hz-mobile-bar a');
    const sections = $$('.hz-section[id]');
    if (!sections.length || !navLinks.length) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      }
    }, {
      root: portfolioScroll,
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ==================== INIT ==================== */
  function init() {
    setPortalTheme(document.body.getAttribute('data-portal') || 'gold');
    initDust();
    if (location.hash !== '#inside') {
      startDust();
      startPortalNebula();
    }
    renderProjects('all');
    renderInspector();
    setupScrollSpy();
    syncHazeThemeTarget();

    btnSound?.addEventListener('click', toggleSound);
    btnDoors?.addEventListener('click', toggleDoors);
    doorway?.addEventListener('click', enterPortal);
    doorway?.addEventListener('mouseenter', () => { isHoveringDoors = true; });
    doorway?.addEventListener('mouseleave', () => { isHoveringDoors = false; });
    doorway?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        enterPortal();
      }
    });
    btnEnter?.addEventListener('click', enterPortal);
    btnExit?.addEventListener('click', exitPortal);
    btnThemeToggle?.addEventListener('click', toggleColorScheme);

    if (location.hash !== '#inside') {
      startBoothAudio();
      window.addEventListener('pointerdown', unlockAudioOnGesture, { once: true });
      window.addEventListener('keydown', unlockAudioOnGesture, { once: true });
    }

    // Portal color popover menu (native popover="auto" + commandfor + focusgroup)
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
    }

    if (
      portalPopover &&
      btnPortalPopover &&
      typeof CSS !== 'undefined' &&
      CSS.supports &&
      CSS.supports('position-area: block-start') &&
      (!('ToggleEvent' in window) || !('source' in ToggleEvent.prototype))
    ) {
      btnPortalPopover.style.anchorName = '--portal-trigger';
      portalPopover.style.positionAnchor = '--portal-trigger';
    }

    if (portalMenu && !('focusGroup' in HTMLElement.prototype)) {
      portalMenu.setAttribute('role', 'menu');
      portalMenu.addEventListener('keydown', (e) => {
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
        const items = getPortalMenuItems();
        if (!items.length) return;
        const current = items.indexOf(document.activeElement);
        if (current < 0) return;
        const next =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? items.length - 1
              : (current + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
        e.preventDefault();
        e.stopImmediatePropagation();
        items[next].focus({ preventScroll: true });
      }, true);
    }

    if (btnPortalPopover && portalPopover) {
      if (!('commandForElement' in HTMLButtonElement.prototype)) {
        btnPortalPopover.addEventListener('click', () => {
          if (isPortalPopoverOpen()) {
            closePortalPopover();
          } else if (typeof portalPopover.showPopover === 'function') {
            try {
              portalPopover.showPopover({ source: btnPortalPopover });
            } catch (_) {
              portalPopover.showPopover();
            }
          } else {
            portalPopover.classList.add(':popover-open');
            btnPortalPopover.setAttribute('aria-expanded', 'true');
            positionPortalPopoverFallback();
            if (enterPortalMenuOnOpen) {
              enterPortalMenuOnOpen = false;
              const items = getPortalMenuItems();
              const target = items.find((item) => item.getAttribute('aria-checked') === 'true') || items[0];
              target?.focus({ preventScroll: true });
            }
          }
        });
      }

      btnPortalPopover.addEventListener('pointerdown', () => {
        portalPointerOpen = true;
      });

      btnPortalPopover.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (isPortalPopoverOpen()) {
            const items = getPortalMenuItems();
            const target = items.find((item) => item.getAttribute('aria-checked') === 'true') || items[0];
            target?.focus({ preventScroll: true });
          } else {
            enterPortalMenuOnOpen = true;
            portalPointerOpen = false;
            btnPortalPopover.click();
          }
        } else if ((e.key === 'Enter' || e.key === ' ') && !isPortalPopoverOpen()) {
          enterPortalMenuOnOpen = true;
          portalPointerOpen = false;
        }
      });

      portalPopover.addEventListener('toggle', (e) => {
        const open = e.newState === 'open';
        btnPortalPopover.setAttribute('aria-expanded', String(open));
        if (open) {
          positionPortalPopoverFallback();
          if (enterPortalMenuOnOpen) {
            enterPortalMenuOnOpen = false;
            portalPointerOpen = false;
            const items = getPortalMenuItems();
            const target = items.find((item) => item.getAttribute('aria-checked') === 'true') || items[0];
            target?.focus({ preventScroll: true });
          } else if (portalPointerOpen) {
            portalPointerOpen = false;
          }
        } else {
          enterPortalMenuOnOpen = false;
          portalPointerOpen = false;
        }
      });

      portalPopover.addEventListener('keydown', (e) => {
        if (e.key === 'Home' || e.key === 'End') {
          const items = getPortalMenuItems();
          if (!items.length) return;
          e.preventDefault();
          (e.key === 'Home' ? items[0] : items[items.length - 1]).focus({ preventScroll: true });
        } else if (e.key === 'Tab') {
          closePortalPopover();
        }
      });

      portalPopover.addEventListener('pointermove', (e) => {
        const opt = e.target.closest('.portal-opt');
        if (opt && document.activeElement !== opt) {
          opt.focus({ preventScroll: true });
        }
      });
    }

    $$('.portal-opt').forEach((opt) => {
      opt.addEventListener('click', () => {
        const theme = opt.getAttribute('data-set');
        if (theme) setPortalTheme(theme);
      });
    });

    document.addEventListener('focusin', (e) => {
      if (
        portalPopover &&
        isPortalPopoverOpen() &&
        !portalPopover.contains(e.target) &&
        e.target !== btnPortalPopover
      ) {
        closePortalPopover();
      }
    });

    // Mouse parallax & nebula tilt outside booth
    window.addEventListener('pointermove', (e) => {
      if (isInside) {
        setHazePointer(e.clientX, e.clientY);
        return;
      }
      if (isAnimating) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (sceneAspect) {
        sceneAspect.style.transform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
      }
      if (doorway) {
        const rect = doorway.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const px = Math.max(-1.4, Math.min(1.4, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
          const py = Math.max(-1.4, Math.min(1.4, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
          nebulaState.pointerTarget[0] = px;
          nebulaState.pointerTarget[1] = py;
        }
      }
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (t) setHazePointer(t.clientX, t.clientY);
    }, { passive: true });
    window.addEventListener('resize', () => {
      resizeHaze();
      resizePortalNebula();
    });
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_STORAGE_KEY) {
        const val = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
        applyMetaScheme(val);
      }
    });
    darkMql.addEventListener('change', () => syncHazeThemeTarget());

    window.addEventListener('keydown', (e) => {
      if (!isInside || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
      if ((e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') && !galleryModal?.open && !projectModal?.open) {
        toggleColorScheme();
      }
      if (galleryModal?.open) {
        if (e.key === 'ArrowLeft') renderLightboxItem(lightboxIndex - 1);
        if (e.key === 'ArrowRight') renderLightboxItem(lightboxIndex + 1);
      }
    });

    // Smooth anchor navigation inside portfolioScroll
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && href.length > 1 && $(href)) {
        e.preventDefault();
        scrollToSection(href);
      }
    });

    // Category filter buttons
    $$('.hz-filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        $$('.hz-filter-pill').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProjects(filter);
      });
    });

    // Project preview modal + light-dismiss fallback
    projectsGrid?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-project-id]');
      if (btn) openProjectModal(btn.dataset.projectId);
    });
    $('#modalClose')?.addEventListener('click', closeProjectModal);
    $('#modalOk')?.addEventListener('click', closeProjectModal);
    bindDialogLightDismissFallback(projectModal);

    // Certificate & gallery lightbox + light-dismiss fallback
    $$('[data-lightbox]').forEach((img) => {
      img.addEventListener('click', () => openGalleryLightbox(img));
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGalleryLightbox(img);
        }
      });
    });
    $('#galleryClose')?.addEventListener('click', closeGalleryLightbox);
    galleryPrev?.addEventListener('click', () => renderLightboxItem(lightboxIndex - 1));
    galleryNext?.addEventListener('click', () => renderLightboxItem(lightboxIndex + 1));
    galleryModalImg?.addEventListener('click', closeGalleryLightbox);
    bindDialogLightDismissFallback(galleryModal);

    // 4th year Easter Egg & Doctor lock
    btnToggleFourth?.addEventListener('click', () => setFourthYearOpen(fourthYearBlock.hidden));
    btnCloseFourth?.addEventListener('click', () => setFourthYearOpen(false));

    $$('.letter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.classList.contains('is-selected')) return;
        const letter = chip.dataset.letter;
        if (letter !== doctorLetters[doctorIndex]) {
          resetDoctorLock();
          return;
        }
        chip.classList.add('is-selected');
        doctorIndex += 1;
        if (doctorProgress) {
          doctorProgress.textContent = doctorLetters.map((l, i) => (i < doctorIndex ? l : '_')).join(' ');
        }
        if (doctorIndex === doctorLetters.length) {
          unlockDoctorQuote();
        }
      });
    });

    // Skill Explorer tabs
    $$('.insp-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = Number(btn.dataset.tab);
        renderInspector();
      });
    });

    // Copy Email
    $('#btnCopyEmail')?.addEventListener('click', copyEmail);

    if (location.hash === '#inside') {
      revealInsideImmediate();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
