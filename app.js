(() => {
  const STORAGE_KEY = 'ky28_cust_ai_study_v1';
  const EXAM_DATE = new Date('2027-12-25T08:30:00');
  const FOCUS_RING_CIRC = 2 * Math.PI * 94; // r=94 -> 590.62
  const DAYS_FULL = ['全周', '周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const DAYS_SHORT = ['', '一', '二', '三', '四', '五', '六', '日'];
  const SUBJECT_META = {
    math: { name: '数学二', dot: 'dot-math', seg: 'dist-seg-math' },
    english: { name: '英语二', dot: 'dot-english', seg: 'dist-seg-english' },
    control: { name: '自控原理', dot: 'dot-control', seg: 'dist-seg-control' },
    politics: { name: '政治', dot: 'dot-politics', seg: 'dist-seg-politics' },
    other: { name: '测验/复盘', dot: 'dot-other', seg: 'dist-seg-other' }
  };

  // 统一线性矢量 SVG 图标库（零 Emoji）
  const ICONS = {
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  function uid() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getTodayWeekdayNum() {
    const jsDay = new Date().getDay();
    return jsDay === 0 ? 7 : jsDay;
  }

  // 兼容旧版 studyLogs（纯数字）与新版（对象 { total, bySubject }）
  function normalizeDayLog(entry) {
    if (!entry) return { total: 0, bySubject: {} };
    if (typeof entry === 'number') {
      return { total: entry, bySubject: entry > 0 ? { other: entry } : {} };
    }
    return {
      total: Number(entry.total) || 0,
      bySubject: Object.assign({}, entry.bySubject || {})
    };
  }

  function createDefaultData() {
    return {
      theme: 'light',
      dailyGoalHours: 7,
      currentWeekId: 'w1',
      weeks: [
        {
          id: 'w1',
          title: '第 1 周',
          subtitle: '12.14–12.20 · 启动适应与工具打底',
          review: '',
          tasks: [
            { id: 't1', day: 1, subject: 'math', hours: 3, text: '划掉数二不考目录；张宇第1讲预备知识（初等函数/三角公式）', done: false },
            { id: 't2', day: 1, subject: 'english', hours: 2, text: '《闪过》高频词50个；田静《句句真研》词性与句子成分', done: false },
            { id: 't3', day: 1, subject: 'control', hours: 1.5, text: '程鹏教材第1章通读 + 石群第1章网课（开环/闭环/稳快准）', done: false },

            { id: 't4', day: 2, subject: 'math', hours: 3, text: '张宇第1讲收尾 + 刷对应《300题》/基础例题', done: false },
            { id: 't5', day: 2, subject: 'english', hours: 2, text: '《闪过》新50词+复习；田静：五大基本句型（上）', done: false },
            { id: 't6', day: 2, subject: 'control', hours: 1.5, text: '程鹏第1章课后概念题 + 复习拉普拉斯变换定义与性质', done: false },

            { id: 't7', day: 3, subject: 'math', hours: 3, text: '张宇第2讲：函数极限概念、性质、常用等价无穷小背诵', done: false },
            { id: 't8', day: 3, subject: 'english', hours: 2, text: '《闪过》新50词+复习；田静：五大基本句型（下）', done: false },
            { id: 't9', day: 3, subject: 'control', hours: 2, text: '默写常用拉氏变换表 + 练部分分式展开求拉氏反变换（5题）', done: false },

            { id: 't10', day: 4, subject: 'math', hours: 3, text: '张宇第2讲：洛必达法则、8个常用泰勒展开入门', done: false },
            { id: 't11', day: 4, subject: 'english', hours: 2, text: '《闪过》新50词+复习；手写分析10个简单句成分', done: false },
            { id: 't12', day: 4, subject: 'control', hours: 2, text: '程鹏第2章：控制系统微分方程建立（电学/力学元件）', done: false },

            { id: 't13', day: 5, subject: 'math', hours: 3, text: '张宇第2讲：数列极限（夹逼准则、单调有界）+ 刷基础题', done: false },
            { id: 't14', day: 5, subject: 'english', hours: 2, text: '《闪过》新50词+复习；巩固简单句+背高频短语', done: false },
            { id: 't15', day: 5, subject: 'control', hours: 2, text: '程鹏第2章：传递函数定义、极点零点、终值定理应用', done: false },

            { id: 't16', day: 6, subject: 'math', hours: 3.5, text: '集中刷第1–2讲《300题》+ 整理本周错题本', done: false },
            { id: 't17', day: 6, subject: 'english', hours: 1.5, text: '复习本周250词（遮住中文自测）', done: false },
            { id: 't18', day: 6, subject: 'control', hours: 2, text: '刷完第2章微分方程与传递函数课后题 + 对照辅导书订正', done: false },

            { id: 't19', day: 7, subject: 'other', hours: 2, text: '上午9:00闭卷完成《第01周达标测验卷》并核对解析；下午彻底休息', done: false }
          ]
        },
        {
          id: 'w2',
          title: '第 2 周',
          subtitle: '12.21–12.27 · 极限深化与结构图化简',
          review: '',
          tasks: [
            { id: 'w2t1', day: 1, subject: 'math', hours: 3, text: '张宇第2讲收尾：1的无穷次方型、函数连续与间断点分类', done: false },
            { id: 'w2t2', day: 1, subject: 'english', hours: 2, text: '《闪过》Unit 4-6（每天60词+复习）；田静：定语与状语扩展', done: false },
            { id: 'w2t3', day: 1, subject: 'control', hours: 2, text: '程鹏第2章：动态结构图等效变换（综合点/引出点移动）', done: false },
            { id: 'w2t4', day: 3, subject: 'math', hours: 3, text: '张宇第3讲：导数定义、可导与连续关系、基本求导法则', done: false },
            { id: 'w2t5', day: 4, subject: 'control', hours: 2, text: '信号流图与梅森增益公式（刷15道结构图与梅森互验题）', done: false },
            { id: 'w2t6', day: 7, subject: 'other', hours: 2, text: '完成第02周达标测验并复盘本周错题', done: false }
          ]
        },
        {
          id: 'w3',
          title: '第 3 周',
          subtitle: '12.28–01.03 · 求导计算与时域分析(上)',
          review: '',
          tasks: [
            { id: 'w3t1', day: 1, subject: 'math', hours: 3, text: '隐函数求导、参数方程求导、对数求导法、高阶导数', done: false },
            { id: 'w3t2', day: 1, subject: 'english', hours: 2, text: '《闪过》Unit 7-9；田静：并列句 + 名词性从句', done: false },
            { id: 'w3t3', day: 2, subject: 'control', hours: 2, text: '程鹏第3章：一阶系统与二阶系统时域响应及性能指标公式', done: false },
            { id: 'w3t4', day: 5, subject: 'control', hours: 2, text: '刷10道二阶系统欠阻尼指标互算题（tr, tp, 超调量, ts）', done: false },
            { id: 'w3t5', day: 7, subject: 'other', hours: 2, text: '完成第03周达标测验并复盘', done: false }
          ]
        },
        {
          id: 'w4',
          title: '第 4 周',
          subtitle: '01.04–01.10 · 微分应用与劳斯判据、稳态误差',
          review: '',
          tasks: [
            { id: 'w4t1', day: 1, subject: 'math', hours: 3, text: '张宇第5讲：单调性、极值、最值、凹凸性、拐点、渐近线', done: false },
            { id: 'w4t2', day: 1, subject: 'english', hours: 2, text: '《闪过》Unit 10-12；田静：定语从句 + 状语从句', done: false },
            { id: 'w4t3', day: 2, subject: 'control', hours: 2, text: '程鹏第3章：劳斯稳定性判据（含两种特殊情况）', done: false },
            { id: 'w4t4', day: 4, subject: 'control', hours: 2, text: '系统型别、静态误差系数与稳态误差计算（含扰动）', done: false },
            { id: 'w4t5', day: 7, subject: 'other', hours: 2.5, text: '完成第01月综合达标月考并规划下月任务', done: false }
          ]
        }
      ],
      studyLogs: {},
      scores: [],
      quizMarks: {},
      books: [
        { id: 'b1', name: '数学二：张宇《基础30讲》（蓝开·高数+线代）', stage: '基础必备 · 已选蓝开', bought: true },
        { id: 'b2', name: '英语二：《考研词汇闪过》', stage: '筑基必备 · 已拥有', bought: true },
        { id: 'b3', name: '英语二：田静《句句真研》（英语二版）', stage: '本周必买 · 基础语法打通', bought: false },
        { id: 'b4', name: '数学二：《张宇基础300题》（数二版）', stage: '本周核对/补买', bought: false },
        { id: 'b5', name: '专业课：《自动控制原理》（第二版）程鹏 高教社', stage: '官方指定 · 考场禁带尺规/计算器，全程手算+徒手画图', bought: false },
        { id: 'b6', name: '专业课：《自动控制原理学习辅导与习题解答》程鹏', stage: '本周必买 · 官方课后题详解', bought: false },
        { id: 'b7', name: '英语二：《考研圣经》（英语二基础薄弱版）', stage: '2027年3月购买 · 逐词逐句精读', bought: false },
        { id: 'b8', name: '专业课：长春理工 839 自动控制原理历年真题', stage: '2027年5月前向学长/群搜集', bought: false },
        { id: 'b9', name: '政治：肖秀荣《1000题》+ 徐涛《核心考案》', stage: '2027年7月买28新版', bought: false }
      ]
    };
  }

  const WEEK1_QUIZ = [
    {
      id: 'q1', subject: 'math', points: 10, tag: '数学二 · 10分',
      q: '1. 求极限：lim(x→0) (sinx - x·cosx) / x³',
      a: '答案：1/3\n解析：用洛必达法则求导一次得 (x·sinx)/(3x²) = sinx/(3x) → 1/3；或用泰勒展开 sinx = x - x³/6，x·cosx = x - x³/2，相减得 (1/3)x³。'
    },
    {
      id: 'q2', subject: 'math', points: 10, tag: '数学二 · 10分',
      q: '2. 求极限：lim(x→∞) (1 + 2/x)^(3x)',
      a: '答案：e⁶\n解析：凑重要极限 [(1 + 2/x)^(x/2)]⁶ → e⁶。'
    },
    {
      id: 'q3', subject: 'math', points: 10, tag: '数学二 · 10分',
      q: '3. 已知 lim(x→0) [√(1+ax) - 1] / ln(1+2x) = 2，求常数 a。',
      a: '答案：a = 8\n解析：分子等价于 (1/2)ax，分母等价于 2x，比值 a/4 = 2 ⇒ a = 8。'
    },
    {
      id: 'q4', subject: 'math', points: 10, tag: '数学二 · 10分',
      q: '4. 求 f(x) = (x² - 1) / (x² - 3x + 2) 的间断点并判断类型。',
      a: '答案：x=1 为第一类可去间断点（极限=-2）；x=2 为第二类无穷间断点（极限=∞）。'
    },
    {
      id: 'q5', subject: 'math', points: 10, tag: '数学二 · 10分',
      q: '5. 用夹逼准则求：lim(n→∞) [n/(n²+1) + n/(n²+2) + ... + n/(n²+n)]',
      a: '答案：1\n解析：放缩得 n²/(n²+n) ≤ 原式 ≤ n²/(n²+1)，两端极限均为 1。'
    },
    {
      id: 'q6', subject: 'english', points: 10, tag: '英语二 · 10分',
      q: '6. 英译汉高频词：achieve / require / available / indicate / affect',
      a: '答案：achieve(v.实现) / require(v.需要) / available(adj.可获得的) / indicate(v.表明) / affect(v.影响)。完整10词见《第01周达标测验卷与解析.md》。'
    },
    {
      id: 'q7', subject: 'english', points: 10, tag: '英语二 · 10分',
      q: '7. 判断句型并翻译：My advisor gave me some valuable advice.',
      a: '答案：主谓双宾（SVOO）。翻译：我的导师给了我一些宝贵的建议。（其余4句见完整测验文档）'
    },
    {
      id: 'q8', subject: 'control', points: 6, tag: '自控原理 · 6分',
      q: '8. 开环与闭环控制最本质的区别是什么？控制系统的三项基本性能要求是什么？',
      a: '答案：① 最本质区别在于是否存在反馈通道；② 三项基本要求：稳定性（稳）、快速性（快）、准确性（准）。'
    },
    {
      id: 'q9', subject: 'control', points: 8, tag: '自控原理 · 8分',
      q: '9. 求 F(s) = (s+5) / [s(s+2)(s+3)] 的拉普拉斯反变换 f(t) (t≥0)。',
      a: '答案：f(t) = 5/6 - (3/2)e^(-2t) + (2/3)e^(-3t)\n解析：部分分式展开 A/s + B/(s+2) + C/(s+3)，留数法得 A=5/6, B=-3/2, C=2/3。'
    },
    {
      id: 'q10', subject: 'control', points: 16, tag: '自控原理 · 16分',
      q: '10. 零初始条件下 d²c/dt² + 5dc/dt + 6c = 2dr/dt + 3r，求传递函数 G(s)、零极点及单位阶跃稳态输出 c(∞)。',
      a: '答案：① G(s) = (2s+3)/(s²+5s+6) = (2s+3)/[(s+2)(s+3)]；\n② 零点 z=-1.5，极点 p1=-2, p2=-3；\n③ sC(s)极点均在左半平面，满足终值定理，c(∞) = lim(s→0) (2s+3)/[(s+2)(s+3)] = 0.5。'
    }
  ];

  // 状态
  let state = loadState();
  let selectedDay = 0; // 0 = 全周, 1..7 = 周一..周日
  let selectedSubjectFilter = null;
  let hideDoneOnly = false;
  let activeFocusSubject = 'math';
  let activeFocusTaskTitle = '';
  let activeFocusTaskId = '';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultData();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.weeks) || parsed.weeks.length === 0) {
        return createDefaultData();
      }
      const merged = Object.assign(createDefaultData(), parsed);
      if (!merged.quizMarks || typeof merged.quizMarks !== 'object') merged.quizMarks = {};
      if (!merged.dailyGoalHours || merged.dailyGoalHours < 1) merged.dailyGoalHours = 7;
      return merged;
    } catch {
      return createDefaultData();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getCurrentWeek() {
    return state.weeks.find(w => w.id === state.currentWeekId) || state.weeks[0];
  }

  // 通用弹窗开关
  function openModal(id) {
    document.getElementById(id).classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.onclick = () => closeModal(btn.dataset.closeModal);
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    };
  });

  // 倒计时与连续打卡
  function hasTodayActivity() {
    const todayLog = normalizeDayLog(state.studyLogs[todayStr(0)]);
    if (todayLog.total > 0) return true;
    const todayNum = getTodayWeekdayNum();
    return state.weeks.some(w => w.tasks.some(t => Number(t.day) === todayNum && t.done));
  }

  function calcStreakDays() {
    let streak = 0;
    const activeToday = hasTodayActivity();
    if (activeToday) streak += 1;
    for (let i = -1; i >= -365; i--) {
      const log = normalizeDayLog(state.studyLogs[todayStr(i)]);
      if (log.total > 0) streak += 1;
      else break;
    }
    return { streak, activeToday };
  }

  function renderCountdownAndStreak() {
    const diffMs = EXAM_DATE - new Date();
    const days = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    document.getElementById('countdownBadge').textContent = `长理 839 · 距初试 ${days} 天`;

    const { streak, activeToday } = calcStreakDays();
    const streakVal = document.getElementById('streakBadgeText');
    const streakLbl = document.getElementById('streakLabelText');
    streakVal.textContent = `${streak} 天`;
    streakVal.classList.toggle('lit', activeToday && streak > 0);
    streakLbl.textContent = activeToday ? '连续打卡' : '今日待学';
  }

  // 主题与系统状态栏颜色同步
  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    const btn = document.getElementById('themeToggleBtn');
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    btn.setAttribute('aria-label', isDark ? '切换为浅色模式' : '切换为深色模式');
    const metaTheme = document.getElementById('themeColorMeta');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#141413' : '#F6F4EF');
  }

  // ========== 周计划渲染 ==========
  function renderPlan() {
    const week = getCurrentWeek();
    state.currentWeekId = week.id;
    const todayWeekday = getTodayWeekdayNum();

    // 周列表
    const strip = document.getElementById('weekStrip');
    strip.innerHTML = '';
    state.weeks.forEach(w => {
      const btn = document.createElement('button');
      btn.className = 'week-pill' + (w.id === week.id ? ' active' : '');
      btn.textContent = w.title;
      btn.onclick = () => {
        state.currentWeekId = w.id;
        selectedDay = 0;
        selectedSubjectFilter = null;
        saveState();
        renderPlan();
      };
      strip.appendChild(btn);
    });

    // 周概览与细进度条
    document.getElementById('currentWeekTitle').textContent = week.title;
    document.getElementById('currentWeekSubtitle').textContent = week.subtitle || '点击「管理」编辑本周目标';

    const total = week.tasks.length;
    const done = week.tasks.filter(t => t.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const totalHours = week.tasks.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);

    document.getElementById('weekProgressBar').style.width = `${pct}%`;
    document.getElementById('weekProgressPct').textContent = `${pct}%`;
    document.getElementById('weekProgressCount').textContent = `${done}/${total}`;
    document.getElementById('weekHoursSummary').textContent = `${totalHours.toFixed(1)}h`;

    // 极简学科筛选行（圆点 + 文字）
    const chipWrap = document.getElementById('subjectSummaryChips');
    chipWrap.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'subject-chip' + (selectedSubjectFilter === null ? ' selected' : '');
    allBtn.setAttribute('aria-pressed', String(selectedSubjectFilter === null));
    allBtn.textContent = `全部 ${total}`;
    allBtn.onclick = () => {
      selectedSubjectFilter = null;
      renderPlan();
    };
    chipWrap.appendChild(allBtn);

    Object.entries(SUBJECT_META).forEach(([key, meta]) => {
      const items = week.tasks.filter(t => t.subject === key);
      if (!items.length) return;
      const doneCnt = items.filter(t => t.done).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subject-chip' + (selectedSubjectFilter === key ? ' selected' : '');
      btn.setAttribute('aria-pressed', String(selectedSubjectFilter === key));
      btn.innerHTML = `<span class="subject-dot ${meta.dot}" aria-hidden="true"></span><span>${meta.name} ${doneCnt}/${items.length}</span>`;
      btn.onclick = () => {
        selectedSubjectFilter = selectedSubjectFilter === key ? null : key;
        renderPlan();
      };
      chipWrap.appendChild(btn);
    });

    // 工具栏按钮状态
    const allWeekBtn = document.getElementById('allWeekBtn');
    allWeekBtn.classList.toggle('active', selectedDay === 0);
    allWeekBtn.textContent = selectedDay === 0 ? '全周任务' : '查看全周';
    const hideBtn = document.getElementById('hideDoneToggleBtn');
    hideBtn.classList.toggle('active', hideDoneOnly);
    hideBtn.setAttribute('aria-pressed', String(hideDoneOnly));

    // 7 列原生感日历星期条
    const dayBar = document.getElementById('dayFilterBar');
    dayBar.innerHTML = '';
    for (let d = 1; d <= 7; d++) {
      const dayItems = week.tasks.filter(t => Number(t.day) === d);
      const hasPending = dayItems.some(t => !t.done);
      const allDone = dayItems.length > 0 && dayItems.every(t => t.done);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'cal-day-btn' +
        (selectedDay === d ? ' active' : '') +
        (d === todayWeekday ? ' is-today' : '') +
        (hasPending ? ' has-pending' : allDone ? ' all-done' : '');
      btn.setAttribute('aria-label', `${DAYS_FULL[d]}${d === todayWeekday ? '（今天）' : ''}`);
      btn.innerHTML = `<span class="cal-day-label">${DAYS_SHORT[d]}</span><span class="cal-day-status" aria-hidden="true"></span>`;
      btn.onclick = () => {
        selectedDay = selectedDay === d ? 0 : d;
        renderPlan();
      };
      dayBar.appendChild(btn);
    }

    // 过滤并按天分组渲染 Inset Card
    const listEl = document.getElementById('taskList');
    listEl.innerHTML = '';
    let filtered = week.tasks.slice();
    if (selectedDay !== 0) filtered = filtered.filter(t => Number(t.day) === selectedDay);
    if (selectedSubjectFilter) filtered = filtered.filter(t => t.subject === selectedSubjectFilter);
    if (hideDoneOnly) filtered = filtered.filter(t => !t.done);

    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = hideDoneOnly
        ? '当前筛选下没有未完成任务。'
        : '这一天还没有安排任务，点右下角「+」添加。';
      listEl.appendChild(empty);
    } else {
      const groups = {};
      filtered.forEach(t => {
        const d = Number(t.day) || 1;
        if (!groups[d]) groups[d] = [];
        groups[d].push(t);
      });

      Object.keys(groups).sort((a, b) => Number(a) - Number(b)).forEach(dayNumStr => {
        const dayNum = Number(dayNumStr);
        const dayTasks = groups[dayNumStr];
        const dayHrs = dayTasks.reduce((acc, t) => acc + (Number(t.hours) || 0), 0);
        const isTodayGroup = dayNum === todayWeekday;

        const groupWrap = document.createElement('div');
        groupWrap.className = 'day-group';

        const header = document.createElement('div');
        header.className = 'day-group-title';
        const heading = document.createElement('div');
        heading.className = 'day-group-heading' + (isTodayGroup ? ' is-today' : '');
        heading.innerHTML = `<span>${DAYS_FULL[dayNum]}${isTodayGroup ? ' · 今天' : ''}</span><span class="day-group-hours">${dayHrs.toFixed(1)}h</span>`;
        const quickAddBtn = document.createElement('button');
        quickAddBtn.type = 'button';
        quickAddBtn.className = 'day-quick-add';
        quickAddBtn.textContent = '+ 添加';
        quickAddBtn.onclick = () => openTaskModal(null, dayNum);
        header.appendChild(heading);
        header.appendChild(quickAddBtn);

        const groupCard = document.createElement('div');
        groupCard.className = 'day-group-card';

        dayTasks.forEach(task => {
          const meta = SUBJECT_META[task.subject] || SUBJECT_META.other;
          const row = document.createElement('div');
          row.className = 'task-item' + (task.done ? ' done' : '');

          const checkWrap = document.createElement('button');
          checkWrap.type = 'button';
          checkWrap.className = 'task-check-wrap';
          checkWrap.setAttribute('aria-label', task.done ? '取消完成' : '标记完成');
          checkWrap.setAttribute('aria-pressed', String(task.done));
          checkWrap.innerHTML = `<span class="task-check-box">${ICONS.check}</span>`;
          checkWrap.onclick = () => {
            const wasAllDone = week.tasks.length > 0 && week.tasks.every(t => t.done);
            task.done = !task.done;
            if (task.done && navigator.vibrate) navigator.vibrate(10);
            saveState();
            renderCountdownAndStreak();
            renderPlan();
            const isNowAllDone = week.tasks.length > 0 && week.tasks.every(t => t.done);
            if (!wasAllDone && isNowAllDone) {
              document.getElementById('weekProgressCard').classList.add('celebrate');
              showToast('本周全部任务已完成');
            }
          };

          const body = document.createElement('div');
          body.className = 'task-body';
          const textEl = document.createElement('div');
          textEl.className = 'task-text';
          textEl.textContent = task.text;
          const metaEl = document.createElement('div');
          metaEl.className = 'task-meta';
          metaEl.innerHTML = `<span class="subject-dot ${meta.dot}" aria-hidden="true"></span><span class="task-subj-text">${meta.name}</span><span class="task-meta-sep">·</span><span>${task.hours || 1}h</span>`;
          body.appendChild(textEl);
          body.appendChild(metaEl);
          body.onclick = () => openTaskModal(task);

          const focusBtn = document.createElement('button');
          focusBtn.type = 'button';
          focusBtn.className = 'task-focus-btn';
          focusBtn.title = '去专注计时';
          focusBtn.setAttribute('aria-label', `开始专注：${task.text}`);
          focusBtn.innerHTML = ICONS.play;
          focusBtn.onclick = () => launchFocusFromTask(task);

          row.appendChild(checkWrap);
          row.appendChild(body);
          row.appendChild(focusBtn);
          groupCard.appendChild(row);
        });

        groupWrap.appendChild(header);
        groupWrap.appendChild(groupCard);
        listEl.appendChild(groupWrap);
      });
    }

    document.getElementById('weekReviewInput').value = week.review || '';
  }

  document.getElementById('allWeekBtn').onclick = () => {
    selectedDay = 0;
    renderPlan();
  };

  document.getElementById('hideDoneToggleBtn').onclick = () => {
    hideDoneOnly = !hideDoneOnly;
    renderPlan();
  };

  // 从任务一键直达专注计时（支持完成闭环）
  function launchFocusFromTask(task) {
    const validSubj = ['math', 'english', 'control', 'politics'].includes(task.subject) ? task.subject : 'math';
    setFocusSubject(validSubj);
    activeFocusTaskTitle = task.text;
    activeFocusTaskId = task.id;
    const banner = document.getElementById('activeFocusBanner');
    document.getElementById('activeFocusTaskText').textContent = task.text;
    document.getElementById('completeFocusTaskBtn').style.display = task.done ? 'none' : 'inline-block';
    banner.style.display = 'flex';
    setStartBtnUI(timerRunning, !timerRunning && accumulatedSec > 0);
    switchTab('focus');
  }

  document.getElementById('completeFocusTaskBtn').onclick = () => {
    if (!activeFocusTaskId) return;
    const week = getCurrentWeek();
    const target = week.tasks.find(t => t.id === activeFocusTaskId);
    if (target) {
      target.done = true;
      if (navigator.vibrate) navigator.vibrate(10);
      saveState();
      renderCountdownAndStreak();
      renderPlan();
      showToast('已将该任务标记完成');
    }
    activeFocusTaskId = '';
    activeFocusTaskTitle = '';
    document.getElementById('activeFocusBanner').style.display = 'none';
    setStartBtnUI(timerRunning, !timerRunning && accumulatedSec > 0);
  };

  document.getElementById('clearFocusTaskBtn').onclick = () => {
    activeFocusTaskId = '';
    activeFocusTaskTitle = '';
    document.getElementById('activeFocusBanner').style.display = 'none';
    setStartBtnUI(timerRunning, !timerRunning && accumulatedSec > 0);
  };

  // ========== 任务弹窗（含推迟一天） ==========
  function openTaskModal(task = null, presetDay = null) {
    document.getElementById('taskModalTitle').textContent = task ? '编辑任务' : '新增任务';
    document.getElementById('taskIdInput').value = task ? task.id : '';
    document.getElementById('taskSubjectInput').value = task ? task.subject : (selectedSubjectFilter || 'math');
    const defaultDay = presetDay || selectedDay || getTodayWeekdayNum();
    document.getElementById('taskDayInput').value = task ? String(task.day) : String(defaultDay);
    document.getElementById('taskHoursInput').value = task ? task.hours : 1.5;
    document.getElementById('taskTextInput').value = task ? task.text : '';
    document.getElementById('deleteTaskBtn').style.display = task ? 'inline-block' : 'none';
    document.getElementById('postponeTaskBtn').style.display = (task && Number(task.day) < 7) ? 'inline-block' : 'none';
    openModal('taskModal');
  }

  document.getElementById('fabAddTask').onclick = () => openTaskModal(null);

  document.getElementById('taskForm').onsubmit = (e) => {
    e.preventDefault();
    const week = getCurrentWeek();
    const id = document.getElementById('taskIdInput').value;
    const payload = {
      subject: document.getElementById('taskSubjectInput').value,
      day: Number(document.getElementById('taskDayInput').value),
      hours: Number(document.getElementById('taskHoursInput').value) || 1,
      text: document.getElementById('taskTextInput').value.trim()
    };
    if (!payload.text) return;

    if (id) {
      const target = week.tasks.find(t => t.id === id);
      if (target) Object.assign(target, payload);
      showToast('已更新任务');
    } else {
      week.tasks.push({ id: uid(), ...payload, done: false });
      showToast('已添加到本周');
    }
    saveState();
    closeModal('taskModal');
    renderPlan();
  };

  document.getElementById('postponeTaskBtn').onclick = () => {
    const id = document.getElementById('taskIdInput').value;
    const week = getCurrentWeek();
    const target = week.tasks.find(t => t.id === id);
    if (!target || Number(target.day) >= 7) return;
    target.day = Number(target.day) + 1;
    saveState();
    closeModal('taskModal');
    renderPlan();
    showToast(`已推迟到${DAYS_FULL[target.day]}`);
  };

  document.getElementById('deleteTaskBtn').onclick = () => {
    const id = document.getElementById('taskIdInput').value;
    const week = getCurrentWeek();
    week.tasks = week.tasks.filter(t => t.id !== id);
    saveState();
    closeModal('taskModal');
    renderPlan();
    showToast('已删除任务');
  };

  // ========== 周管理弹窗 ==========
  document.getElementById('addWeekBtn').onclick = () => {
    const nextNum = state.weeks.length + 1;
    document.getElementById('weekModalTitle').textContent = '新建周计划';
    document.getElementById('weekModeInput').value = 'new';
    document.getElementById('weekTitleInput').value = `第 ${nextNum} 周`;
    document.getElementById('weekSubtitleInput').value = '按阶段稳步推进';
    document.getElementById('weekCloneRow').style.display = 'block';
    document.getElementById('weekCloneCheckbox').checked = false;
    document.getElementById('deleteWeekBtn').style.display = 'none';
    openModal('weekModal');
  };

  document.getElementById('editWeekMetaBtn').onclick = () => {
    const week = getCurrentWeek();
    document.getElementById('weekModalTitle').textContent = '管理当前周';
    document.getElementById('weekModeInput').value = 'edit';
    document.getElementById('weekTitleInput').value = week.title;
    document.getElementById('weekSubtitleInput').value = week.subtitle || '';
    document.getElementById('weekCloneRow').style.display = 'none';
    document.getElementById('deleteWeekBtn').style.display = state.weeks.length > 1 ? 'inline-block' : 'none';
    openModal('weekModal');
  };

  document.getElementById('weekForm').onsubmit = (e) => {
    e.preventDefault();
    const mode = document.getElementById('weekModeInput').value;
    const title = document.getElementById('weekTitleInput').value.trim();
    const subtitle = document.getElementById('weekSubtitleInput').value.trim();
    if (!title) return;

    if (mode === 'new') {
      const shouldClone = document.getElementById('weekCloneCheckbox').checked;
      const curWeek = getCurrentWeek();
      const clonedTasks = shouldClone
        ? curWeek.tasks.map(t => ({ ...t, id: uid(), done: false }))
        : [];
      const newWeek = { id: uid(), title, subtitle, review: '', tasks: clonedTasks };
      state.weeks.push(newWeek);
      state.currentWeekId = newWeek.id;
      selectedDay = 0;
      selectedSubjectFilter = null;
      showToast(shouldClone ? `已复制模板并创建 ${title}` : `已创建 ${title}`);
    } else {
      const week = getCurrentWeek();
      week.title = title;
      week.subtitle = subtitle;
      showToast('已更新周目标');
    }
    saveState();
    closeModal('weekModal');
    renderPlan();
  };

  document.getElementById('deleteWeekBtn').onclick = () => {
    if (state.weeks.length <= 1) return showToast('至少需要保留一周计划');
    const week = getCurrentWeek();
    if (!confirm(`确定删除「${week.title}」及其全部任务吗？`)) return;
    state.weeks = state.weeks.filter(w => w.id !== week.id);
    state.currentWeekId = state.weeks[0].id;
    selectedDay = 0;
    selectedSubjectFilter = null;
    saveState();
    closeModal('weekModal');
    renderPlan();
    showToast('已删除该周');
  };

  document.getElementById('weekReviewInput').addEventListener('input', (e) => {
    const week = getCurrentWeek();
    week.review = e.target.value;
    saveState();
    document.getElementById('reviewSavedHint').textContent = '已保存';
  });

  // ========== 专注计时器（博朗极简表盘 + 时间戳防锁屏飘移） ==========
  let timerMins = 45;
  let accumulatedSec = 0;
  let runStartMs = null;
  let timerRunning = false;
  let timerInterval = null;

  function getElapsedSecondsNow() {
    if (!timerRunning || !runStartMs) return accumulatedSec;
    return accumulatedSec + Math.floor((Date.now() - runStartMs) / 1000);
  }

  function formatMMSS(sec) {
    const safe = Math.max(0, sec);
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function setFocusSubject(subj) {
    activeFocusSubject = subj;
    document.querySelectorAll('#timerSubjectRow .seg-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.subject === subj);
    });
  }

  function setStartBtnUI(running, paused) {
    const btn = document.getElementById('timerStartBtn');
    const card = document.getElementById('timerCard');
    const statusPill = document.getElementById('timerStatusPill');
    card.classList.toggle('running', running);

    if (running) {
      btn.innerHTML = `${ICONS.pause}<span>暂停</span>`;
      statusPill.textContent = '专注进行中';
    } else if (paused) {
      btn.innerHTML = `${ICONS.play}<span>继续</span>`;
      statusPill.textContent = '已暂停';
    } else {
      btn.innerHTML = `${ICONS.play}<span>开始专注</span>`;
      statusPill.textContent = activeFocusTaskTitle ? '已关联任务' : '准备开始';
    }
  }

  function syncTimerTick() {
    const elapsed = getElapsedSecondsNow();
    const ringEl = document.getElementById('focusRingFg');

    if (timerMins === 0) {
      document.getElementById('timerDisplay').textContent = formatMMSS(elapsed);
      const progress = (elapsed % 3600) / 3600;
      ringEl.style.strokeDashoffset = String(FOCUS_RING_CIRC * (1 - progress));
      return;
    }

    const targetSec = timerMins * 60;
    const remain = targetSec - elapsed;
    if (remain <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      runStartMs = null;
      accumulatedSec = 0;
      setStartBtnUI(false, false);
      document.getElementById('timerDisplay').textContent = formatMMSS(targetSec);
      ringEl.style.strokeDashoffset = '0';
      if (navigator.vibrate) navigator.vibrate([20, 40, 20]);
      addStudyMinutes(timerMins, activeFocusSubject);
      return;
    }

    document.getElementById('timerDisplay').textContent = formatMMSS(remain);
    const ratio = remain / targetSec;
    ringEl.style.strokeDashoffset = String(FOCUS_RING_CIRC * (1 - ratio));
  }

  function addStudyMinutes(mins, subject = activeFocusSubject) {
    if (mins <= 0) return;
    const key = todayStr(0);
    const dayLog = normalizeDayLog(state.studyLogs[key]);
    dayLog.total += mins;
    dayLog.bySubject[subject] = (dayLog.bySubject[subject] || 0) + mins;
    state.studyLogs[key] = dayLog;
    saveState();
    renderCountdownAndStreak();
    renderFocusStats();
    const sName = (SUBJECT_META[subject] || SUBJECT_META.other).name;
    showToast(`已为「${sName}」记入 ${mins} 分钟`);
  }

  document.querySelectorAll('#timerSubjectRow .seg-btn').forEach(btn => {
    btn.onclick = () => setFocusSubject(btn.dataset.subject);
  });

  document.querySelectorAll('.mode-chip').forEach(chip => {
    chip.onclick = () => {
      if (timerRunning) return showToast('请先暂停再切换时长');
      document.querySelectorAll('.mode-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      timerMins = Number(chip.dataset.mins);
      accumulatedSec = 0;
      runStartMs = null;
      setStartBtnUI(false, false);
      syncTimerTick();
    };
  });

  document.getElementById('timerStartBtn').onclick = () => {
    if (timerRunning) {
      accumulatedSec = getElapsedSecondsNow();
      runStartMs = null;
      clearInterval(timerInterval);
      timerRunning = false;
      setStartBtnUI(false, true);
      return;
    }
    timerRunning = true;
    runStartMs = Date.now();
    setStartBtnUI(true, false);
    syncTimerTick();
    timerInterval = setInterval(syncTimerTick, 500);
  };

  document.getElementById('timerResetBtn').onclick = () => {
    clearInterval(timerInterval);
    timerRunning = false;
    runStartMs = null;
    accumulatedSec = 0;
    setStartBtnUI(false, false);
    syncTimerTick();
  };

  document.getElementById('timerSaveBtn').onclick = () => {
    const totalElapsed = getElapsedSecondsNow();
    const mins = Math.round(totalElapsed / 60);
    if (mins < 1) return showToast('当前计时不足 1 分钟');
    addStudyMinutes(mins, activeFocusSubject);
    accumulatedSec = 0;
    if (timerRunning) runStartMs = Date.now();
    syncTimerTick();
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && timerRunning) syncTimerTick();
  });

  document.querySelectorAll('[data-add-min]').forEach(btn => {
    btn.onclick = () => addStudyMinutes(Number(btn.dataset.addMin), activeFocusSubject);
  });

  document.getElementById('todayGoalTag').onclick = () => {
    const steps = [6, 6.5, 7, 7.5, 8];
    const idx = steps.indexOf(Number(state.dailyGoalHours));
    state.dailyGoalHours = steps[(idx + 1) % steps.length];
    saveState();
    renderFocusStats();
    showToast(`每日目标已设为 ${state.dailyGoalHours.toFixed(1)}h`);
  };

  function renderFocusStats() {
    const goalHrs = Number(state.dailyGoalHours) || 7;
    document.getElementById('todayGoalTag').textContent = `目标 ${goalHrs.toFixed(1)}h`;

    const todayLog = normalizeDayLog(state.studyLogs[todayStr(0)]);
    const hrs = todayLog.total / 60;
    document.getElementById('todayHoursBig').textContent = `${hrs.toFixed(1)} 小时`;
    const pct = Math.min(100, Math.round((hrs / goalHrs) * 100));
    document.getElementById('todayGoalBar').style.width = `${pct}%`;

    // 今日分科分布条
    const distBar = document.getElementById('subjectDistBar');
    const distLegend = document.getElementById('subjectDistLegend');
    distBar.innerHTML = '';
    distLegend.innerHTML = '';
    if (todayLog.total > 0) {
      Object.entries(SUBJECT_META).forEach(([key, meta]) => {
        const mins = todayLog.bySubject[key] || 0;
        if (mins <= 0) return;
        const seg = document.createElement('div');
        seg.className = meta.seg;
        seg.style.width = `${(mins / todayLog.total) * 100}%`;
        distBar.appendChild(seg);

        const leg = document.createElement('span');
        leg.className = 'legend-item';
        leg.innerHTML = `<span class="legend-dot ${meta.seg}" aria-hidden="true"></span>${meta.name} ${(mins / 60).toFixed(1)}h`;
        distLegend.appendChild(leg);
      });
    } else {
      distLegend.innerHTML = '<span>今日暂无记录</span>';
    }

    // 近 7 天柱状图 + 目标虚线
    const chart = document.getElementById('weeklyChart');
    chart.innerHTML = '';
    const daysData = [];
    for (let i = -6; i <= 0; i++) {
      const k = todayStr(i);
      const val = normalizeDayLog(state.studyLogs[k]).total / 60;
      daysData.push({ label: i === 0 ? '今天' : k.slice(8), hrs: val, isToday: i === 0 });
    }
    const maxHrs = Math.max(goalHrs * 1.15, ...daysData.map(d => d.hrs), 1);

    // 计算目标虚线距离底部的百分比位置（避开底部标签约 24px）
    const goalLine = document.getElementById('chartGoalLine');
    const usableHeight = 108;
    const goalPxFromBottom = 22 + Math.round((goalHrs / maxHrs) * usableHeight);
    goalLine.style.bottom = `${goalPxFromBottom}px`;
    goalLine.setAttribute('data-label', `目标 ${goalHrs.toFixed(0)}h`);

    daysData.forEach(d => {
      const col = document.createElement('div');
      col.className = 'bar-col' + (d.isToday ? ' is-today' : '');
      const barPx = d.hrs > 0 ? Math.max(5, Math.round((d.hrs / maxHrs) * usableHeight)) : 3;
      col.innerHTML = `
        <span class="bar-val">${d.hrs > 0 ? d.hrs.toFixed(1) : ''}</span>
        <div class="bar-rect" style="height:${barPx}px"></div>
        <span class="bar-label">${d.label}</span>
      `;
      chart.appendChild(col);
    });
  }

  // ========== 测验互动算分与成绩档案 ==========
  function calcQuizScores() {
    let math = 0, english = 0, control = 0;
    WEEK1_QUIZ.forEach(item => {
      if (state.quizMarks[item.id] === 'right') {
        if (item.subject === 'math') math += item.points;
        if (item.subject === 'english') english += item.points;
        if (item.subject === 'control') control += item.points;
      }
    });
    return { math, english, control, total: math + english + control };
  }

  function updateQuizLiveBar() {
    const s = calcQuizScores();
    document.getElementById('quizLiveTotal').textContent = String(s.total);
    document.getElementById('quizLiveBreakdown').textContent = `数${s.math} · 英${s.english} · 控${s.control}`;
  }

  function renderQuiz() {
    const scoreList = document.getElementById('scoreList');
    if (!state.scores.length) {
      scoreList.innerHTML = `<div class="muted-text" style="margin:2px 0;">暂无记录，完成自测后点下方「写入档案」。</div>`;
    } else {
      scoreList.innerHTML = '';
      state.scores.slice().reverse().forEach(s => {
        const total = Number(s.math) + Number(s.eng) + Number(s.ctrl);
        const div = document.createElement('div');
        div.className = 'score-item';

        const top = document.createElement('div');
        top.className = 'score-top';
        const titleSpan = document.createElement('span');
        titleSpan.textContent = `${s.title} (${s.date})`;

        const right = document.createElement('div');
        right.className = 'score-right';
        const totalSpan = document.createElement('span');
        totalSpan.className = 'score-total';
        totalSpan.textContent = `${total} 分`;
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'text-btn muted';
        delBtn.textContent = '删除';
        delBtn.onclick = () => {
          if (!confirm(`确定删除「${s.title}」的成绩记录？`)) return;
          state.scores = state.scores.filter(item => item.id !== s.id);
          saveState();
          renderQuiz();
          showToast('已删除');
        };
        right.appendChild(totalSpan);
        right.appendChild(delBtn);
        top.appendChild(titleSpan);
        top.appendChild(right);

        const breakdown = document.createElement('div');
        breakdown.className = 'score-breakdown';
        breakdown.textContent = `数学 ${s.math} · 英语 ${s.eng} · 自控 ${s.ctrl}`;

        div.appendChild(top);
        div.appendChild(breakdown);

        if (s.note) {
          const noteDiv = document.createElement('div');
          noteDiv.className = 'score-note';
          noteDiv.textContent = s.note;
          div.appendChild(noteDiv);
        }
        scoreList.appendChild(div);
      });
    }

    const quizEl = document.getElementById('quizContainer');
    quizEl.innerHTML = '';
    WEEK1_QUIZ.forEach(item => {
      const mark = state.quizMarks[item.id] || null;
      const meta = SUBJECT_META[item.subject] || SUBJECT_META.other;
      const card = document.createElement('div');
      card.className = 'quiz-q';

      const metaDiv = document.createElement('div');
      metaDiv.className = 'quiz-q-meta';
      metaDiv.innerHTML = `<span class="subject-dot ${meta.dot}" aria-hidden="true"></span><span>${item.tag}</span>`;

      const titleDiv = document.createElement('div');
      titleDiv.className = 'quiz-q-title';
      titleDiv.textContent = item.q;

      const ansEl = document.createElement('div');
      ansEl.className = 'quiz-answer';
      ansEl.textContent = item.a;

      const actions = document.createElement('div');
      actions.className = 'quiz-q-actions';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'text-btn';
      toggleBtn.textContent = '查看解析';
      toggleBtn.onclick = () => {
        const open = ansEl.classList.toggle('open');
        toggleBtn.textContent = open ? '收起解析' : '查看解析';
      };

      const gradeBtns = document.createElement('div');
      gradeBtns.className = 'quiz-grade-btns';

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = 'grade-btn' + (mark === 'right' ? ' active-right' : '');
      rightBtn.innerHTML = `${ICONS.check}<span>对</span>`;
      rightBtn.setAttribute('aria-label', `标记做对，得 ${item.points} 分`);
      rightBtn.onclick = () => {
        state.quizMarks[item.id] = mark === 'right' ? null : 'right';
        saveState();
        renderQuiz();
      };

      const wrongBtn = document.createElement('button');
      wrongBtn.type = 'button';
      wrongBtn.className = 'grade-btn' + (mark === 'wrong' ? ' active-wrong' : '');
      wrongBtn.innerHTML = `${ICONS.x}<span>错</span>`;
      wrongBtn.setAttribute('aria-label', '标记做错');
      wrongBtn.onclick = () => {
        state.quizMarks[item.id] = mark === 'wrong' ? null : 'wrong';
        saveState();
        renderQuiz();
      };

      gradeBtns.appendChild(rightBtn);
      gradeBtns.appendChild(wrongBtn);
      actions.appendChild(toggleBtn);
      actions.appendChild(gradeBtns);

      card.appendChild(metaDiv);
      card.appendChild(titleDiv);
      card.appendChild(actions);
      card.appendChild(ansEl);
      quizEl.appendChild(card);
    });

    updateQuizLiveBar();
  }

  document.getElementById('resetQuizMarkBtn').onclick = () => {
    state.quizMarks = {};
    saveState();
    renderQuiz();
    showToast('已清空自测标记');
  };

  document.getElementById('saveQuizScoreBtn').onclick = () => {
    const s = calcQuizScores();
    const wrongNums = WEEK1_QUIZ.filter(q => state.quizMarks[q.id] === 'wrong').map(q => q.q.split('.')[0]);
    document.getElementById('scoreTitleInput').value = '第 01 周达标测验';
    document.getElementById('scoreMathInput').value = s.math;
    document.getElementById('scoreEngInput').value = s.english;
    document.getElementById('scoreCtrlInput').value = s.control;
    document.getElementById('scoreNoteInput').value = wrongNums.length ? `错题：第 ${wrongNums.join('、')} 题` : '';
    openModal('scoreModal');
  };

  document.getElementById('addScoreBtn').onclick = () => {
    document.getElementById('scoreForm').reset();
    openModal('scoreModal');
  };

  document.getElementById('scoreForm').onsubmit = (e) => {
    e.preventDefault();
    state.scores.push({
      id: uid(),
      date: todayStr(0),
      title: document.getElementById('scoreTitleInput').value.trim(),
      math: Number(document.getElementById('scoreMathInput').value) || 0,
      eng: Number(document.getElementById('scoreEngInput').value) || 0,
      ctrl: Number(document.getElementById('scoreCtrlInput').value) || 0,
      note: document.getElementById('scoreNoteInput').value.trim()
    });
    saveState();
    closeModal('scoreModal');
    document.getElementById('scoreForm').reset();
    renderQuiz();
    showToast('已写入成绩档案');
  };

  // ========== 资料清单 ==========
  function renderBooks() {
    const list = document.getElementById('bookList');
    list.innerHTML = '';
    state.books.forEach(b => {
      const row = document.createElement('div');
      row.className = 'book-item' + (b.bought ? ' bought' : '');

      const checkWrap = document.createElement('button');
      checkWrap.type = 'button';
      checkWrap.className = 'task-check-wrap';
      checkWrap.setAttribute('aria-label', b.bought ? '取消已购标记' : '标记已购');
      checkWrap.innerHTML = `<span class="task-check-box">${ICONS.check}</span>`;
      checkWrap.onclick = () => {
        b.bought = !b.bought;
        saveState();
        renderBooks();
      };

      const info = document.createElement('div');
      info.className = 'book-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'book-name';
      nameEl.textContent = b.name;
      const stageEl = document.createElement('div');
      stageEl.className = 'book-stage';
      stageEl.textContent = b.stage;
      info.appendChild(nameEl);
      info.appendChild(stageEl);
      info.onclick = () => openBookModal(b);

      row.appendChild(checkWrap);
      row.appendChild(info);
      list.appendChild(row);
    });
  }

  function openBookModal(book = null) {
    document.getElementById('bookModalTitle').textContent = book ? '编辑资料' : '添加资料';
    document.getElementById('bookIdInput').value = book ? book.id : '';
    document.getElementById('bookNameInput').value = book ? book.name : '';
    document.getElementById('bookStageInput').value = book ? book.stage : '备考补充';
    document.getElementById('deleteBookBtn').style.display = book ? 'inline-block' : 'none';
    openModal('bookModal');
  }

  document.getElementById('addBookBtn').onclick = () => openBookModal(null);

  document.getElementById('bookForm').onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('bookIdInput').value;
    const name = document.getElementById('bookNameInput').value.trim();
    const stage = document.getElementById('bookStageInput').value.trim();
    if (!name) return;
    if (id) {
      const target = state.books.find(b => b.id === id);
      if (target) { target.name = name; target.stage = stage; }
      showToast('已更新');
    } else {
      state.books.push({ id: uid(), name, stage, bought: false });
      showToast('已添加到清单');
    }
    saveState();
    closeModal('bookModal');
    renderBooks();
  };

  document.getElementById('deleteBookBtn').onclick = () => {
    const id = document.getElementById('bookIdInput').value;
    state.books = state.books.filter(b => b.id !== id);
    saveState();
    closeModal('bookModal');
    renderBooks();
    showToast('已删除');
  };

  // ========== 跨设备同步 ==========
  let syncModalMode = 'export';

  function encodeSyncCode(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin);
  }

  function decodeSyncCode(code) {
    const bin = atob(code.trim());
    const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function openSyncModal(mode) {
    syncModalMode = mode;
    const ta = document.getElementById('syncCodeTextarea');
    const btn = document.getElementById('syncConfirmBtn');
    if (mode === 'export') {
      document.getElementById('syncModalTitle').textContent = '导出同步码';
      document.getElementById('syncModalDesc').textContent = '复制同步码发到另一部手机，粘贴导入即可同步。';
      ta.value = encodeSyncCode(state);
      ta.readOnly = true;
      btn.textContent = '复制同步码';
    } else {
      document.getElementById('syncModalTitle').textContent = '导入同步码';
      document.getElementById('syncModalDesc').textContent = '粘贴另一部手机导出的同步码，确认后覆盖同步。';
      ta.value = '';
      ta.readOnly = false;
      btn.textContent = '确认导入';
    }
    openModal('syncModal');
  }

  document.getElementById('openSyncExportBtn').onclick = () => openSyncModal('export');
  document.getElementById('openSyncImportBtn').onclick = () => openSyncModal('import');
  document.getElementById('quickSyncBtn').onclick = () => openSyncModal('export');

  document.getElementById('syncConfirmBtn').onclick = async () => {
    const ta = document.getElementById('syncCodeTextarea');
    if (syncModalMode === 'export') {
      try {
        await navigator.clipboard.writeText(ta.value);
        showToast('同步码已复制');
      } catch {
        ta.select();
        document.execCommand('copy');
        showToast('已尝试复制，若失败请长按全选');
      }
      closeModal('syncModal');
    } else {
      const code = ta.value.trim();
      if (!code) return showToast('请先粘贴同步码');
      try {
        const imported = decodeSyncCode(code);
        if (!imported || !Array.isArray(imported.weeks)) throw new Error('invalid');
        state = Object.assign(createDefaultData(), imported);
        saveState();
        closeModal('syncModal');
        renderAll();
        showToast('同步成功');
      } catch {
        showToast('同步码格式有误，请检查是否完整');
      }
    }
  };

  document.getElementById('exportJsonBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `28考研计划备份_${todayStr(0)}.json`;
    a.click();
    showToast('已导出 JSON');
  };

  document.getElementById('importJsonBtn').onclick = () => {
    document.getElementById('importFileInput').click();
  };

  document.getElementById('importFileInput').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!Array.isArray(imported.weeks)) throw new Error('invalid');
        state = Object.assign(createDefaultData(), imported);
        saveState();
        renderAll();
        showToast('备份导入成功');
      } catch {
        showToast('文件格式错误');
      }
    };
    reader.readAsText(file);
  };

  document.getElementById('resetAllBtn').onclick = () => {
    if (!confirm('确定恢复初始默认数据吗？当前记录会被清空。')) return;
    state = createDefaultData();
    saveState();
    renderAll();
    showToast('已恢复默认数据');
  };

  // ========== 底部导航切换 ==========
  function switchTab(tabName) {
    document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${tabName}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.tab === tabName);
    });
    document.getElementById('fabAddTask').style.display = tabName === 'plan' ? 'grid' : 'none';
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.getElementById('themeToggleBtn').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  };

  // 注册 Service Worker (Network-First + 离线兜底)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  function renderAll() {
    applyTheme();
    renderCountdownAndStreak();
    renderPlan();
    renderFocusStats();
    renderQuiz();
    renderBooks();
    setStartBtnUI(timerRunning, !timerRunning && accumulatedSec > 0);
    syncTimerTick();
  }

  renderAll();
})();
