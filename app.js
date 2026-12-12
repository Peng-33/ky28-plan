(() => {
  const STORAGE_KEY = 'ky28_cust_ai_study_v1';
  const EXAM_DATE = new Date('2027-12-25T08:30:00');
  const DAYS = ['全部', '周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const SUBJECT_META = {
    math: { name: '数学二', cls: 'subj-math' },
    english: { name: '英语二', cls: 'subj-english' },
    control: { name: '自控原理', cls: 'subj-control' },
    politics: { name: '政治', cls: 'subj-politics' },
    other: { name: '测验/复盘', cls: 'subj-other' }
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

  function createDefaultData() {
    return {
      theme: 'light',
      currentWeekId: 'w1',
      weeks: [
        {
          id: 'w1',
          title: '第 1 周',
          subtitle: '12.14–12.20 · 启动适应 + 工具打底',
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

            { id: 't19', day: 7, subject: 'other', hours: 2, text: '上午9:00闭卷完成《第01周达标测验卷》并核对解析；下午彻底休息！', done: false }
          ]
        },
        {
          id: 'w2',
          title: '第 2 周',
          subtitle: '12.21–12.27 · 极限深化 + 连续 + 结构图化简',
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
          subtitle: '12.28–01.03 · 求导计算 + 从句入门 + 时域分析(上)',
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
          subtitle: '01.04–01.10 · 微分应用 + 定状从句 + 劳斯判据与稳态误差',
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
      books: [
        { id: 'b1', name: '数学二：张宇《基础30讲》（蓝开·高数+线代）', stage: '基础必备 · 已选蓝开', bought: true },
        { id: 'b2', name: '英语二：《考研词汇闪过》', stage: '筑基必备 · 已拥有', bought: true },
        { id: 'b3', name: '英语二：田静《句句真研》（英语二版）', stage: '本周必买 · 初中底子语法救星', bought: false },
        { id: 'b4', name: '数学二：《张宇基础300题》（数二版）', stage: '本周核对/补买', bought: false },
        { id: 'b5', name: '专业课：《自动控制原理》（第二版）程鹏 高教社', stage: '本周必买 · 官方指定教材', bought: false },
        { id: 'b6', name: '专业课：《自动控制原理学习辅导与习题解答》程鹏', stage: '本周必买 · 官方课后题详解', bought: false },
        { id: 'b7', name: '英语二：《考研圣经》（英语二基础薄弱版）', stage: '2027年3月购买 · 逐词逐句精读', bought: false },
        { id: 'b8', name: '专业课：长春理工 839 自动控制原理历年真题', stage: '2027年5月前向学长/群搜集', bought: false },
        { id: 'b9', name: '政治：肖秀荣《1000题》+ 徐涛《核心考案》', stage: '2027年7月买28新版', bought: false }
      ]
    };
  }

  const WEEK1_QUIZ = [
    {
      tag: '数学二 · 10分',
      q: '1. 求极限：lim(x→0) (sinx - x·cosx) / x³',
      a: '答案：1/3\n解析：用洛必达法则求导一次得 (x·sinx)/(3x²) = sinx/(3x) → 1/3；或用泰勒展开 sinx = x - x³/6，x·cosx = x - x³/2，相减得 (1/3)x³。'
    },
    {
      tag: '数学二 · 10分',
      q: '2. 求极限：lim(x→∞) (1 + 2/x)^(3x)',
      a: '答案：e⁶\n解析：凑重要极限 [(1 + 2/x)^(x/2)]⁶ → e⁶。'
    },
    {
      tag: '数学二 · 10分',
      q: '3. 已知 lim(x→0) [√(1+ax) - 1] / ln(1+2x) = 2，求常数 a。',
      a: '答案：a = 8\n解析：分子等价于 (1/2)ax，分母等价于 2x，比值 a/4 = 2 ⇒ a = 8。'
    },
    {
      tag: '数学二 · 10分',
      q: '4. 求 f(x) = (x² - 1) / (x² - 3x + 2) 的间断点并判断类型。',
      a: '答案：x=1 为第一类可去间断点（极限=-2）；x=2 为第二类无穷间断点（极限=∞）。'
    },
    {
      tag: '数学二 · 10分',
      q: '5. 用夹逼准则求：lim(n→∞) [n/(n²+1) + n/(n²+2) + ... + n/(n²+n)]',
      a: '答案：1\n解析：放缩得 n²/(n²+n) ≤ 原式 ≤ n²/(n²+1)，两端极限均为 1。'
    },
    {
      tag: '英语二 · 10分',
      q: '6. 英译汉高频词：achieve / require / available / indicate / affect',
      a: '答案：achieve(v.实现) / require(v.需要) / available(adj.可获得的) / indicate(v.表明) / affect(v.影响)。完整10词见《第01周达标测验卷与解析.md》。'
    },
    {
      tag: '英语二 · 10分',
      q: '7. 判断句型并翻译：My advisor gave me some valuable advice.',
      a: '答案：主谓双宾（SVOO）。翻译：我的导师给了我一些宝贵的建议。（其余4句见完整测验文档）'
    },
    {
      tag: '自控原理 · 6分',
      q: '8. 开环与闭环控制最本质的区别是什么？控制系统的三项基本性能要求是什么？',
      a: '答案：① 最本质区别在于是否存在反馈通道；② 三项基本要求：稳定性（稳）、快速性（快）、准确性（准）。'
    },
    {
      tag: '自控原理 · 8分',
      q: '9. 求 F(s) = (s+5) / [s(s+2)(s+3)] 的拉普拉斯反变换 f(t) (t≥0)。',
      a: '答案：f(t) = 5/6 - (3/2)e^(-2t) + (2/3)e^(-3t)\n解析：部分分式展开 A/s + B/(s+2) + C/(s+3)，留数法得 A=5/6, B=-3/2, C=2/3。'
    },
    {
      tag: '自控原理 · 16分',
      q: '10. 零初始条件下 d²c/dt² + 5dc/dt + 6c = 2dr/dt + 3r，求传递函数 G(s)、零极点及单位阶跃稳态输出 c(∞)。',
      a: '答案：① G(s) = (2s+3)/(s²+5s+6) = (2s+3)/[(s+2)(s+3)]；\n② 零点 z=-1.5，极点 p1=-2, p2=-3；\n③ sC(s)极点均在左半平面，满足终值定理，c(∞) = lim(s→0) (2s+3)/[(s+2)(s+3)] = 0.5。'
    }
  ];

  // 状态管理
  let state = loadState();
  let selectedDay = 0; // 0 = 全部, 1..7 = 周一..周日

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultData();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.weeks) || parsed.weeks.length === 0) {
        return createDefaultData();
      }
      return Object.assign(createDefaultData(), parsed);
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

  // 倒计时
  function renderCountdown() {
    const diffMs = EXAM_DATE - new Date();
    const days = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    document.getElementById('countdownBadge').textContent = `距 28 考研初试还有 ${days} 天`;
  }

  // 主题
  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    document.getElementById('themeToggleBtn').textContent = isDark ? '☀️' : '🌙';
  }

  // 渲染周选择器 + 周进度 + 任务列表
  function renderPlan() {
    const week = getCurrentWeek();
    state.currentWeekId = week.id;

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
        saveState();
        renderPlan();
      };
      strip.appendChild(btn);
    });

    // 周标题与进度
    document.getElementById('currentWeekTitle').textContent = week.title;
    document.getElementById('currentWeekSubtitle').textContent = week.subtitle || '点击右上角编辑本周目标';

    const total = week.tasks.length;
    const done = week.tasks.filter(t => t.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('weekProgressPct').textContent = `${pct}%`;
    document.getElementById('weekProgressCount').textContent = `${done}/${total} 项`;
    document.getElementById('weekProgressBar').style.width = `${pct}%`;

    // 科目统计
    const chipWrap = document.getElementById('subjectSummaryChips');
    chipWrap.innerHTML = '';
    Object.entries(SUBJECT_META).forEach(([key, meta]) => {
      const items = week.tasks.filter(t => t.subject === key);
      if (!items.length) return;
      const doneCnt = items.filter(t => t.done).length;
      const span = document.createElement('span');
      span.className = `subject-chip ${meta.cls}`;
      span.textContent = `${meta.name} ${doneCnt}/${items.length}`;
      chipWrap.appendChild(span);
    });

    // 星期筛选
    const dayBar = document.getElementById('dayFilterBar');
    dayBar.innerHTML = '';
    DAYS.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.className = 'day-btn' + (selectedDay === idx ? ' active' : '');
      btn.textContent = label;
      btn.onclick = () => {
        selectedDay = idx;
        renderPlan();
      };
      dayBar.appendChild(btn);
    });

    // 任务列表
    const listEl = document.getElementById('taskList');
    listEl.innerHTML = '';
    const filtered = selectedDay === 0
      ? week.tasks
      : week.tasks.filter(t => Number(t.day) === selectedDay);

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">这一天还没有安排任务，点右下角「＋」实时添加！</div>`;
    } else {
      const groups = {};
      filtered.forEach(t => {
        const d = Number(t.day) || 1;
        if (!groups[d]) groups[d] = [];
        groups[d].push(t);
      });

      Object.keys(groups).sort((a, b) => Number(a) - Number(b)).forEach(dayNum => {
        const dayTasks = groups[dayNum];
        const totalHrs = dayTasks.reduce((acc, t) => acc + (Number(t.hours) || 0), 0);
        const header = document.createElement('div');
        header.className = 'day-group-title';
        header.innerHTML = `<span>${DAYS[dayNum]}</span><span>预计 ${totalHrs.toFixed(1)}h</span>`;
        listEl.appendChild(header);

        dayTasks.forEach(task => {
          const meta = SUBJECT_META[task.subject] || SUBJECT_META.other;
          const card = document.createElement('div');
          card.className = 'task-item' + (task.done ? ' done' : '');

          const checkBtn = document.createElement('button');
          checkBtn.className = 'task-check';
          checkBtn.innerHTML = task.done ? '✓' : '';
          checkBtn.onclick = () => {
            task.done = !task.done;
            saveState();
            renderPlan();
          };

          const body = document.createElement('div');
          body.className = 'task-body';
          body.innerHTML = `
            <div class="task-meta">
              <span class="subj-tag ${meta.cls}">${meta.name}</span>
              <span class="task-hours">${task.hours || 1}h</span>
            </div>
            <div class="task-text"></div>
          `;
          body.querySelector('.task-text').textContent = task.text;
          body.onclick = () => openTaskModal(task);

          card.appendChild(checkBtn);
          card.appendChild(body);
          listEl.appendChild(card);
        });
      });
    }

    // 复盘文本
    const reviewInput = document.getElementById('weekReviewInput');
    reviewInput.value = week.review || '';
  }

  // 任务弹窗
  const taskModal = document.getElementById('taskModal');
  function openTaskModal(task = null) {
    document.getElementById('taskModalTitle').textContent = task ? '编辑任务' : '新增周任务';
    document.getElementById('taskIdInput').value = task ? task.id : '';
    document.getElementById('taskSubjectInput').value = task ? task.subject : 'math';
    document.getElementById('taskDayInput').value = task ? String(task.day) : String(selectedDay || 1);
    document.getElementById('taskHoursInput').value = task ? task.hours : 1.5;
    document.getElementById('taskTextInput').value = task ? task.text : '';
    document.getElementById('deleteTaskBtn').style.display = task ? 'inline-block' : 'none';
    taskModal.classList.add('open');
  }

  function closeTaskModal() {
    taskModal.classList.remove('open');
  }

  document.getElementById('fabAddTask').onclick = () => openTaskModal(null);
  document.getElementById('closeTaskModal').onclick = closeTaskModal;
  taskModal.onclick = (e) => { if (e.target === taskModal) closeTaskModal(); };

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
      showToast('已添加到本周计划');
    }
    saveState();
    closeTaskModal();
    renderPlan();
  };

  document.getElementById('deleteTaskBtn').onclick = () => {
    const id = document.getElementById('taskIdInput').value;
    const week = getCurrentWeek();
    week.tasks = week.tasks.filter(t => t.id !== id);
    saveState();
    closeTaskModal();
    renderPlan();
    showToast('已删除任务');
  };

  // 新建周 & 编辑周标题
  document.getElementById('addWeekBtn').onclick = () => {
    const nextNum = state.weeks.length + 1;
    const title = prompt('输入新周名称：', `第 ${nextNum} 周`);
    if (!title) return;
    const subtitle = prompt('输入本周核心目标（可留空）：', '按阶段稳步推进') || '';
    const newWeek = { id: uid(), title: title.trim(), subtitle: subtitle.trim(), review: '', tasks: [] };
    state.weeks.push(newWeek);
    state.currentWeekId = newWeek.id;
    selectedDay = 0;
    saveState();
    renderPlan();
    showToast(`已创建 ${newWeek.title}`);
  };

  document.getElementById('editWeekMetaBtn').onclick = () => {
    const week = getCurrentWeek();
    const title = prompt('修改周名称：', week.title);
    if (!title) return;
    const subtitle = prompt('修改本周核心目标：', week.subtitle || '');
    week.title = title.trim();
    if (subtitle !== null) week.subtitle = subtitle.trim();
    saveState();
    renderPlan();
    showToast('已更新周目标');
  };

  document.getElementById('weekReviewInput').addEventListener('input', (e) => {
    const week = getCurrentWeek();
    week.review = e.target.value;
    saveState();
    document.getElementById('reviewSavedHint').textContent = '已自动保存';
  });

  // ========== 专注计时器 ==========
  let timerMins = 45;
  let timerSeconds = 45 * 60;
  let elapsedSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerDisplay() {
    const showSec = timerMins === 0 ? elapsedSeconds : timerSeconds;
    document.getElementById('timerDisplay').textContent = formatMMSS(showSec);
  }

  function addStudyMinutes(mins) {
    if (mins <= 0) return;
    const key = todayStr(0);
    state.studyLogs[key] = (state.studyLogs[key] || 0) + mins;
    saveState();
    renderFocusStats();
    showToast(`已记录 ${mins} 分钟学习时长！`);
  }

  document.querySelectorAll('#timerSubjectRow .pill-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('#timerSubjectRow .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  document.querySelectorAll('.mode-chip').forEach(chip => {
    chip.onclick = () => {
      if (timerRunning) return showToast('请先暂停计时再切换模式');
      document.querySelectorAll('.mode-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      timerMins = Number(chip.dataset.mins);
      timerSeconds = timerMins * 60;
      elapsedSeconds = 0;
      updateTimerDisplay();
    };
  });

  document.getElementById('timerStartBtn').onclick = () => {
    const btn = document.getElementById('timerStartBtn');
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      btn.textContent = '继续专注';
      return;
    }
    timerRunning = true;
    btn.textContent = '暂停';
    timerInterval = setInterval(() => {
      elapsedSeconds += 1;
      if (timerMins > 0) {
        timerSeconds -= 1;
        if (timerSeconds <= 0) {
          clearInterval(timerInterval);
          timerRunning = false;
          btn.textContent = '开始专注';
          addStudyMinutes(timerMins);
          timerSeconds = timerMins * 60;
          elapsedSeconds = 0;
        }
      }
      updateTimerDisplay();
    }, 1000);
  };

  document.getElementById('timerResetBtn').onclick = () => {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerStartBtn').textContent = '开始专注';
    timerSeconds = timerMins * 60;
    elapsedSeconds = 0;
    updateTimerDisplay();
  };

  document.getElementById('timerSaveBtn').onclick = () => {
    const mins = Math.round(elapsedSeconds / 60);
    if (mins < 1) return showToast('当前计时不足 1 分钟');
    addStudyMinutes(mins);
    elapsedSeconds = 0;
    if (timerMins === 0) updateTimerDisplay();
  };

  document.querySelectorAll('[data-add-min]').forEach(btn => {
    btn.onclick = () => addStudyMinutes(Number(btn.dataset.addMin));
  });

  function renderFocusStats() {
    const todayMins = state.studyLogs[todayStr(0)] || 0;
    const hrs = todayMins / 60;
    document.getElementById('todayHoursBig').textContent = `${hrs.toFixed(1)} 小时`;
    const pct = Math.min(100, Math.round((hrs / 7) * 100));
    document.getElementById('todayGoalBar').style.width = `${pct}%`;

    const chart = document.getElementById('weeklyChart');
    chart.innerHTML = '';
    const daysData = [];
    for (let i = -6; i <= 0; i++) {
      const k = todayStr(i);
      const val = (state.studyLogs[k] || 0) / 60;
      daysData.push({ label: k.slice(5), hrs: val });
    }
    const maxHrs = Math.max(7, ...daysData.map(d => d.hrs));
    daysData.forEach(d => {
      const col = document.createElement('div');
      col.className = 'bar-col';
      const hPct = Math.max(4, Math.round((d.hrs / maxHrs) * 100));
      col.innerHTML = `
        <span class="bar-val">${d.hrs > 0 ? d.hrs.toFixed(1) : ''}</span>
        <div class="bar-rect" style="height:${hPct}%"></div>
        <span class="bar-label">${d.label}</span>
      `;
      chart.appendChild(col);
    });
  }

  // ========== 测验与成绩 ==========
  function renderQuiz() {
    const scoreList = document.getElementById('scoreList');
    if (!state.scores.length) {
      scoreList.innerHTML = `<div class="empty-state">还没有周测记录，周日上午考完点右上角「+ 记录成绩」打卡！</div>`;
    } else {
      scoreList.innerHTML = '';
      state.scores.slice().reverse().forEach(s => {
        const total = Number(s.math) + Number(s.eng) + Number(s.ctrl);
        const div = document.createElement('div');
        div.className = 'score-item';
        div.innerHTML = `
          <div class="score-top">
            <span>${s.title} (${s.date})</span>
            <span class="score-total">${total} 分</span>
          </div>
          <div class="score-breakdown">数学 ${s.math} ｜ 英语 ${s.eng} ｜ 自控 ${s.ctrl}</div>
          ${s.note ? `<div class="score-note">错题备忘：${s.note}</div>` : ''}
        `;
        scoreList.appendChild(div);
      });
    }

    const quizEl = document.getElementById('quizContainer');
    if (!quizEl.children.length) {
      WEEK1_QUIZ.forEach(item => {
        const card = document.createElement('div');
        card.className = 'quiz-q';
        card.innerHTML = `
          <div class="task-meta"><span class="badge-soft">${item.tag}</span></div>
          <div class="quiz-q-title"></div>
          <button class="text-btn toggle-ans-btn">查看解析</button>
          <div class="quiz-answer"></div>
        `;
        card.querySelector('.quiz-q-title').textContent = item.q;
        const ansEl = card.querySelector('.quiz-answer');
        ansEl.textContent = item.a;
        const btn = card.querySelector('.toggle-ans-btn');
        btn.onclick = () => {
          const open = ansEl.classList.toggle('open');
          btn.textContent = open ? '收起解析' : '查看解析';
        };
        quizEl.appendChild(card);
      });
    }
  }

  const scoreModal = document.getElementById('scoreModal');
  document.getElementById('addScoreBtn').onclick = () => scoreModal.classList.add('open');
  document.getElementById('closeScoreModal').onclick = () => scoreModal.classList.remove('open');
  scoreModal.onclick = (e) => { if (e.target === scoreModal) scoreModal.classList.remove('open'); };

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
    scoreModal.classList.remove('open');
    document.getElementById('scoreForm').reset();
    renderQuiz();
    showToast('成绩已入档！');
  };

  // ========== 资料清单与同步 ==========
  function renderBooks() {
    const list = document.getElementById('bookList');
    list.innerHTML = '';
    state.books.forEach(b => {
      const row = document.createElement('div');
      row.className = 'book-item' + (b.bought ? ' bought' : '');
      const check = document.createElement('button');
      check.className = 'task-check';
      check.innerHTML = b.bought ? '✓' : '';
      check.onclick = () => {
        b.bought = !b.bought;
        saveState();
        renderBooks();
      };
      const info = document.createElement('div');
      info.className = 'book-info';
      info.innerHTML = `<div class="book-name"></div><div class="book-stage"></div>`;
      info.querySelector('.book-name').textContent = b.name;
      info.querySelector('.book-stage').textContent = b.stage;
      row.appendChild(check);
      row.appendChild(info);
      list.appendChild(row);
    });
  }

  document.getElementById('addBookBtn').onclick = () => {
    const name = prompt('输入资料/网课名称：');
    if (!name) return;
    const stage = prompt('备注（如购买阶段/渠道）：', '备考补充') || '';
    state.books.push({ id: uid(), name: name.trim(), stage: stage.trim(), bought: false });
    saveState();
    renderBooks();
    showToast('已添加到清单');
  };

  function encodeSyncCode(obj) {
    const json = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(json)));
  }

  function decodeSyncCode(code) {
    const json = decodeURIComponent(escape(atob(code.trim())));
    return JSON.parse(json);
  }

  async function copySyncCode() {
    const code = encodeSyncCode(state);
    try {
      await navigator.clipboard.writeText(code);
      showToast('同步码已复制！发到另一部手机粘贴即可');
    } catch {
      prompt('请手动全选复制以下同步码：', code);
    }
  }

  function pasteSyncCode() {
    const code = prompt('请粘贴从另一部手机复制的同步码：');
    if (!code) return;
    try {
      const imported = decodeSyncCode(code);
      if (!imported || !Array.isArray(imported.weeks)) throw new Error('bad');
      state = Object.assign(createDefaultData(), imported);
      saveState();
      renderAll();
      showToast('跨设备同步成功！');
    } catch {
      showToast('同步码格式有误，请检查是否复制完整');
    }
  }

  document.getElementById('copySyncCodeBtn').onclick = copySyncCode;
  document.getElementById('pasteSyncCodeBtn').onclick = pasteSyncCode;
  document.getElementById('quickSyncBtn').onclick = () => switchTab('tools');

  document.getElementById('exportJsonBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `28考研计划备份_${todayStr(0)}.json`;
    a.click();
    showToast('已导出 JSON 备份');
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
        showToast('备份导入成功！');
      } catch {
        showToast('备份文件格式错误');
      }
    };
    reader.readAsText(file);
  };

  document.getElementById('resetAllBtn').onclick = () => {
    if (!confirm('确定要恢复初始默认计划吗？你手动修改的任务与打卡记录会被清空。')) return;
    state = createDefaultData();
    saveState();
    renderAll();
    showToast('已恢复初始默认计划');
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

  // 注册 Service Worker (支持离线访问)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  function renderAll() {
    applyTheme();
    renderCountdown();
    renderPlan();
    renderFocusStats();
    renderQuiz();
    renderBooks();
    updateTimerDisplay();
  }

  renderAll();
})();
