(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  /* ---------- Languages: English lives in the HTML, Arabic lives here ---------- */
  const ar = {
    skip: 'انتقل إلى المشاريع', first: 'عيسى', name: '<span>عيسى</span> <span>الشريف</span>',
    navProjects: 'المشاريع', navBackground: 'الخبرة', navContact: 'تواصل',
    intro: 'طالب هندسة برمجيات في الجامعة الليبية الدولية (LIMU) في بنغازي، ليبيا. أبني تطبيقات ويب بـ Laravel وأدوات لمعالجة الصور بـ Python وخدمات تعمل على Docker وKubernetes.',
    seeProjects: 'شاهد مشاريعي', getCv: 'حمّل السيرة الذاتية',
    booksH: 'BooksWeb، مكتبة رقمية',
    booksP: 'موقع لقراءة كتب PDF ومشاركتها وتقييمها. يرسل العضو الكتاب، ويراجعه المشرف، ثم يظهر للجميع.',
    books1: 'واجهة كاملة بالعربية والإنجليزية، مع دعم الكتابة من اليمين إلى اليسار',
    books2: 'تقييمات وتعليقات وتسجيل دخول بحساب Google',
    books3: 'لوحة إدارة للطلبات والمستخدمين والإحصائيات',
    books4: 'اختبارات للميزات مكتوبة بـ PHPUnit',
    booksL: 'شاهد كود BooksWeb',
    hubH: 'DevOpsHub، تطبيقان وقاعدة Redis واحدة',
    hubP: 'تطبيق يجمع الرسائل وآخر يعدّها، وDocker Compose يشغّل كل شيء. بنيته مع زميل، وكتبت فيه تطبيق جمع الرسائل. أرسل رسالة لترى كيف يعمل.',
    hubL: 'شاهد كود DevOpsHub', app1: 'جامع الرسائل', app2: 'لوحة المتابعة',
    msgLabel: 'رسالتك', send: 'أرسل الرسالة', visit: 'أضف زيارة',
    totalM: 'إجمالي الرسائل', totalV: 'إجمالي الزيارات',
    ceH: 'تعداد 1954، من الورق إلى البيانات',
    ceP: 'مشروع جماعي لرقمنة صفحات تعداد مكتوبة بخط اليد بالعربية. كتبت فيه كشف الجداول: يعدّل ميلان الصفحة، ويجد الخطوط المطبوعة، ويحدد كل خلية تمهيداً لقراءة النص.',
    ceL: 'شاهد كود التعداد', segLabel: 'خطوة الكشف', stLines: 'إيجاد الخطوط', stCells: 'تحديد الخلايا',
    ceNote: 'نتيجة حقيقية لصفحة واحدة، من دون بيانات العائلات.',
    clH: 'CloudScale، تطبيق على Azure Kubernetes',
    clP: 'نقلنا، ونحن ثلاثة، تطبيق Node.js من رفع الكود إلى مجموعة خوادم Kubernetes. كتبت ملفات Terraform لسجل الصور والمجموعة، وموزّع الأحمال الذي يستقبل الزوار.',
    clL: 'شاهد كود CloudScale', cl1: 'بناء الصورة واختبارها', cl2: 'رفعها إلى السجل', cl3: 'انتظار موافقة شخص', cl4: 'النشر على المجموعة',
    clLb: 'موزّع الأحمال', pod1: 'نسخة 1', pod2: 'نسخة 2', pod3: 'نسخة 3',
    clPods: 'ثلاث نسخ من التطبيق تتقاسم الزوار، ويعيد Kubernetes تشغيل أي نسخة تتوقف عن الرد.',
    moreH: 'مشاريع أخرى على GitHub', allRepos: 'شاهد كل المستودعات',
    bgH: 'الخبرة والدراسة والمهارات',
    jobT: 'متدرب في تطوير للأبحاث (Tatweer Research)', jobW: 'أغسطس إلى سبتمبر 2025',
    job1: 'بناء لوحة بيانات لمبيعات أمازون', job2: 'تطوير روبوت محادثة لمصرف الوحدة',
    job3: 'بناء صفحة لتنظيف البيانات بـ Streamlit',
    eduT: 'هندسة البرمجيات في LIMU', eduW: 'الجامعة الليبية الدولية للعلوم الطبية، 2023 إلى 2027',
    skWeb: 'الويب', skData: 'البيانات', skDb: 'قواعد البيانات', skTools: 'الأدوات', skLang: 'أيضاً',
    ctH: 'تواصل معي بخصوص مشروع أو وظيفة', copy: 'انسخ البريد الإلكتروني',
    footName: '© 2026 عيسى الشريف', footPlace: 'بنغازي، ليبيا',
    altHero: 'عيسى جالس على مقعد حجري في حدائق قصر تحت سماء زرقاء صافية',
    altPortrait: 'صورة لعيسى بنظارة شمسية وقميص أزرق بجانب بركة في حديقة',
    altBooks1: 'الصفحة الرئيسية لموقع BooksWeb مع مربع البحث والكتب الشائعة',
    altBooks2: 'صفحة كتاب عربي في BooksWeb مع التقييم وأزرار التحميل والقراءة',
    altCensus: 'خطوط الجدول المكتشفة في صفحة من تعداد 1954 مقسمة إلى خلايا'
  };
  const text = { // strings that scripts write
    en: { empty: 'Write a message first.', copied: 'Email address copied', noCopy: 'Copy it from the address above' },
    ar: { empty: 'اكتب رسالة أولاً.', copied: 'تم نسخ البريد', noCopy: 'انسخه من العنوان أعلاه' }
  };
  const en = {};
  const slots = [['[data-t]', 't', e => e.innerHTML, (e, v) => { e.innerHTML = v; }],
    ['[data-alt]', 'alt', e => e.alt, (e, v) => { e.alt = v; }],
    ['[data-label]', 'label', e => e.getAttribute('aria-label'), (e, v) => e.setAttribute('aria-label', v)]];
  slots.forEach(([sel, key, get]) => $$(sel).forEach(e => { en[e.dataset[key]] = get(e); }));

  let lang = 'en';
  const langBtn = $('#lang');
  function setLang(next) {
    lang = next;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const dict = lang === 'ar' ? ar : en;
    slots.forEach(([sel, key, , set]) => $$(sel).forEach(e => set(e, dict[e.dataset[key]] ?? en[e.dataset[key]])));
    langBtn.textContent = lang === 'ar' ? 'English' : 'عربي';
    langBtn.lang = lang === 'ar' ? 'en' : 'ar';
    $('#msgErr').textContent = '';
    renderRepos();
  }
  langBtn.addEventListener('click', () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
    try { localStorage.setItem('lang', lang); } catch { /* storage blocked */ }
  });

  /* ---------- Header turns solid once the page moves ---------- */
  const top = $('#top');
  const solid = () => top.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', solid, { passive: true });
  solid();

  /* ---------- DevOpsHub model: same keys and commands as the real apps ---------- */
  let messages = 1, visits = 1;
  const queue = $('#queue'), input = $('#msg');
  const pulse = id => { const w = $(id); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); };
  function flow(cmd, inRedis, inDash) {
    const step = calm.matches ? 0 : 520;
    if (step) pulse('#w1');
    setTimeout(() => {
      $('#cmd').textContent = cmd;
      inRedis();
      if (step) pulse('#w2');
      setTimeout(inDash, step);
    }, step);
  }
  $('#hubForm').addEventListener('submit', e => {
    e.preventDefault();
    const m = input.value.trim();
    $('#msgErr').textContent = m ? '' : text[lang].empty;
    input.setAttribute('aria-invalid', String(!m));
    if (!m) { input.focus(); return; }
    input.value = '';
    flow(`RPUSH messages ${JSON.stringify(m)}`, () => {
      const li = document.createElement('li');
      li.textContent = m; li.dir = 'auto'; li.className = 'new';
      queue.append(li);
      while (queue.children.length > 4) queue.firstElementChild.remove();
    }, () => { $('#nM').textContent = ++messages; });
  });
  $('#visit').addEventListener('click', () => flow('INCR visits', () => {}, () => { $('#nV').textContent = ++visits; }));

  /* ---------- Census: line positions the detection script found on one page ---------- */
  const xs = [141, 182, 248, 325, 361, 446, 546, 717, 754, 864, 988, 1024, 1118, 1159, 1345, 1385, 1533, 1660, 1832, 1882, 1957, 2048, 2155, 2253, 2351, 2366, 2448, 2463, 2553, 2569, 2658, 2711, 2932, 3103, 3124, 3144, 3251];
  const ys = [10, 30, 480, 559, 1002, 1035, 1081, 1115, 1529, 1574, 1614];
  const scan = $('#scan'), svg = $('#cells');
  ys.slice(1).forEach((y2, row) => xs.slice(1).forEach((x2, col) => {
    const w = x2 - xs[col], h = y2 - ys[row];
    if (w < 20 || h < 20) return; // the script skips these too
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    Object.entries({ x: xs[col] + 4, y: ys[row] + 4, width: w - 8, height: h - 8 }).forEach(([k, v]) => c.setAttribute(k, v));
    c.style.transitionDelay = `${(xs.length - col) * 16 + row * 45}ms`; // right to left, like the page
    svg.append(c);
  }));
  const showStep = step => {
    scan.classList.toggle('has-cells', step === 'cells');
    $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.step === step)));
  };
  $$('.seg button').forEach(b => b.addEventListener('click', () => showStep(b.dataset.step)));
  new IntersectionObserver((seen, io) => {
    if (seen[0].isIntersecting) { io.disconnect(); showStep('cells'); }
  }, { threshold: .35 }).observe(scan);

  /* ---------- Repositories: written below, then refreshed from GitHub ---------- */
  const known = {
    'web-practice': { en: ['Student and course system', 'Laravel practice project with separate student and admin sign-in, course groups, schedules and grades.'], ar: ['نظام الطلبة والمقررات', 'مشروع تدريبي بـ Laravel فيه دخول منفصل للطالب والمشرف، ومجموعات للمقررات وجداول ودرجات.'] },
    'nodejs-ci-example': { en: ['Node.js CI/CD pipeline', 'GitHub Actions lab: tests on every push, then simulated staging and production deployments.'], ar: ['خط CI/CD لتطبيق Node.js', 'معمل GitHub Actions: اختبارات مع كل رفع للكود، ثم محاكاة للنشر التجريبي والنهائي.'] },
    'FitPulse': { en: ['VORTEX gym website', 'Built by a team of six with Bootstrap and JavaScript. I made the home page and the shared styles.'], ar: ['موقع نادي VORTEX الرياضي', 'بناه فريق من ستة أشخاص بـ Bootstrap وJavaScript. صممت الصفحة الرئيسية والتنسيقات المشتركة.'] },
    'university-portal-starter': { en: ['University Portal', 'Laravel system for departments, students, courses and enrollments. I led the team and built the shared interface components.'], ar: ['بوابة الجامعة', 'نظام بـ Laravel للأقسام والطلبة والمقررات والتسجيل. قدت الفريق وبنيت مكونات الواجهة المشتركة.'] }
  };
  // Shown above, or not projects worth a row of their own.
  const skip = new Set(['issa5883-stack', 'issa5883-stack.lgithub.io', 'book-store-web-app', 'DevOpsHub', 'streamlit-project-titanic', 'week5-git-lab-', 'Issa-ramy-5883']);
  const user = 'https://github.com/issa5883-stack';
  // Team projects kept in a teammate's account, so the GitHub request below does not return them.
  const team = [{ name: 'FitPulse', date: '2026-08-14', owner: 'https://github.com/mohamedelsherife' }];
  const byDate = list => [...list, ...team].sort((a, b) => b.date.localeCompare(a.date));
  let repos = byDate([['web-practice', '2026-12-20'], ['nodejs-ci-example', '2026-11-21'], ['university-portal-starter', '2026-07-03']]
    .map(([name, date]) => ({ name, date })));

  function renderRepos() {
    const month = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-LY-u-nu-latn' : 'en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    $('#repos').replaceChildren(...repos.map(repo => {
      const [title, about] = known[repo.name]?.[lang] ?? [repo.name.replace(/[-_]+/g, ' ').trim(), repo.about];
      const li = document.createElement('li'), a = document.createElement('a');
      const h = document.createElement('h3'), p = document.createElement('p'), t = document.createElement('time');
      a.href = `${repo.owner ?? user}/${encodeURIComponent(repo.name)}`;
      h.textContent = title; h.dir = 'auto';
      p.textContent = about; p.dir = 'auto';
      t.dateTime = repo.date; t.textContent = month.format(new Date(repo.date));
      a.append(h, p, t); li.append(a);
      return li;
    }));
  }
  fetch('https://api.github.com/users/issa5883-stack/repos?per_page=100&sort=pushed')
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(all => {
      const fresh = all.filter(r => !skip.has(r.name) && (known[r.name] || (r.description && !r.fork)))
        .slice(0, 6).map(r => ({ name: r.name, date: r.pushed_at.slice(0, 10), about: r.description }));
      if (fresh.length) { repos = byDate(fresh); renderRepos(); }
    })
    .catch(() => { /* offline or rate limited: the written list stays */ });

  /* ---------- Copy email ---------- */
  const copy = $('#copy');
  let back;
  copy.addEventListener('click', async () => {
    let msg = text[lang].copied;
    try { await navigator.clipboard.writeText('issaalsherife@gmail.com'); } catch { msg = text[lang].noCopy; }
    copy.textContent = $('#copied').textContent = msg;
    clearTimeout(back);
    back = setTimeout(() => { copy.innerHTML = (lang === 'ar' ? ar : en).copy; $('#copied').textContent = ''; }, 2200);
  });

  let saved = new URLSearchParams(location.search).get('lang');
  try { saved ??= localStorage.getItem('lang'); } catch { /* storage blocked */ }
  if (saved === 'ar') setLang('ar');
})();
