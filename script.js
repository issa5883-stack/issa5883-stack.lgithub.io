(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;

  /* ---------- Languages: English lives in the HTML, Arabic lives here ---------- */
  const ar = {
    skip: 'انتقل إلى المشاريع', first: 'عيسى', name: '<span>عيسى</span> <span>الشريف</span>',
    navProjects: 'المشاريع', navBackground: 'نبذة عني', navContact: 'تواصل',
    intro: 'طالب هندسة برمجيات في الجامعة الليبية الدولية (LIMU) في بنغازي، ليبيا. أبني تطبيقات ويب بـ Laravel ولوحات بيانات بـ Python وخدمات تعمل على Docker وKubernetes.',
    seeProjects: 'شاهد مشاريعي', getCv: 'حمّل السيرة الذاتية',
    gymH: 'VORTEX، موقع نادٍ رياضي',
    gymP: 'يختار العضو تمرينه، ويحسب مؤشر كتلة جسمه، ويحجز مدرباً ويتابع تقدمه. بنيناه ونحن ستة، وعملت أنا الصفحة الرئيسية برسومها البيانية والتنسيقات المشتركة.',
    gymL: 'شاهد كود VORTEX',
    booksH: 'BooksWeb، مكتبة رقمية',
    booksP: 'موقع لقراءة كتب PDF ومشاركتها وتقييمها، بالعربية والإنجليزية. يرسل العضو الكتاب، ويراجعه المشرف، ثم يظهر للجميع.',
    booksL: 'شاهد كود BooksWeb',
    cloudH: 'مشاريع Docker والسحابة',
    clP: 'تطبيق Node.js ينتقل من رفع الكود إلى مجموعة خوادم Kubernetes على Azure. في فريق من ثلاثة، كتبت ملفات Terraform للمجموعة وأعددت موزّع الأحمال.',
    clL: 'شاهد كود CloudScale',
    hubP: 'تطبيقا ويب يتشاركان قاعدة بيانات Redis واحدة: الأول يجمع الرسائل والثاني يعدّها. في فريق من اثنين، كتبت التطبيق الذي يجمع الرسائل.',
    hubL: 'شاهد كود DevOpsHub',
    moreH: 'مشاريع أخرى على GitHub', allRepos: 'شاهد كل المستودعات',
    bgH: 'الخبرة والدراسة والمهارات',
    jobT: 'متدرب في Tatweer Research', jobW: 'أغسطس إلى سبتمبر 2025',
    job1: 'بناء لوحة بيانات لمبيعات أمازون', job2: 'تطوير روبوت محادثة لمصرف الوحدة',
    job3: 'بناء صفحة لتنظيف البيانات بـ Streamlit',
    eduT: 'هندسة البرمجيات في LIMU', eduW: 'الجامعة الليبية الدولية للعلوم الطبية، 2023 إلى 2027',
    skWeb: 'الويب', skData: 'البيانات', skDb: 'قواعد البيانات', skTools: 'الأدوات', skLang: 'أيضاً',
    ctH: 'السيرة الذاتية والتواصل', ctP: 'راسلني بخصوص مشروع أو تدريب أو وظيفة.', lbMail: 'البريد', lbPhone: 'الهاتف',
    footName: '© 2026 عيسى الشريف', footPlace: 'بنغازي، ليبيا',
    altHero: 'عيسى جالس على مقعد حجري في حدائق قصر تحت سماء زرقاء صافية',
    altPortrait: 'صورة لعيسى بنظارة شمسية وقميص أزرق بجانب بركة في حديقة',
    altBooks1: 'الصفحة الرئيسية لموقع BooksWeb مع مربع البحث والكتب الشائعة',
    altBooks2: 'صفحة كتاب عربي في BooksWeb مع التقييم وأزرار التحميل والقراءة',
    altGym1: 'الصفحة الرئيسية لموقع VORTEX بعنوان ترحيبي فوق صورة رافع أثقال',
    altGym2: 'رسوم VORTEX للسعرات الأسبوعية والعضلات وشعبية البرامج',
    altGym3: 'صفحة برامج التمارين في VORTEX'
  };
  const en = {};
  const slots = [['[data-t]', 't', e => e.innerHTML, (e, v) => { e.innerHTML = v; }],
    ['[data-alt]', 'alt', e => e.alt, (e, v) => { e.alt = v; }]];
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

  /* ---------- Repositories: written below, then refreshed from GitHub ---------- */
  const known = {
    'web-practice': { en: ['Student and course system', 'Laravel practice project with separate student and admin sign-in, course groups, schedules and grades.'], ar: ['نظام الطلبة والمقررات', 'مشروع تدريبي بـ Laravel فيه دخول منفصل للطالب والمشرف، ومجموعات للمقررات وجداول ودرجات.'] },
    'nodejs-ci-example': { en: ['Node.js CI/CD pipeline', 'GitHub Actions lab: tests on every push, then simulated staging and production deployments.'], ar: ['خط CI/CD لتطبيق Node.js', 'معمل GitHub Actions: اختبارات مع كل رفع للكود، ثم محاكاة للنشر التجريبي والنهائي.'] },
    'university-portal-starter': { en: ['University Portal', 'Laravel system for departments, students, courses and enrollments. I led the team and built the shared interface components.'], ar: ['بوابة الجامعة', 'نظام بـ Laravel للأقسام والطلبة والمقررات والتسجيل. قدت الفريق وبنيت مكونات الواجهة المشتركة.'] }
  };
  // Shown above, or not projects worth a row of their own.
  const skip = new Set(['issa5883-stack', 'issa5883-stack.lgithub.io', 'book-store-web-app', 'DevOpsHub', 'streamlit-project-titanic', 'week5-git-lab-', 'Issa-ramy-5883']);
  const user = 'https://github.com/issa5883-stack';
  let repos = [['web-practice', '2026-12-20'], ['nodejs-ci-example', '2026-11-21'], ['university-portal-starter', '2026-07-03']]
    .map(([name, date]) => ({ name, date }));

  function renderRepos() {
    const month = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-LY-u-nu-latn' : 'en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    $('#repos').replaceChildren(...repos.map(repo => {
      const [title, about] = known[repo.name]?.[lang] ?? [repo.name.replace(/[-_]+/g, ' ').trim(), repo.about];
      const li = document.createElement('li'), a = document.createElement('a');
      const h = document.createElement('h3'), p = document.createElement('p'), t = document.createElement('time');
      a.href = `${user}/${encodeURIComponent(repo.name)}`;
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
      if (fresh.length) { repos = fresh; renderRepos(); }
    })
    .catch(() => { /* offline or rate limited: the written list stays */ });

  let saved = new URLSearchParams(location.search).get('lang');
  try { saved ??= localStorage.getItem('lang'); } catch { /* storage blocked */ }
  if (saved === 'ar') setLang('ar');
})();
