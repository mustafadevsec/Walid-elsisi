let lang = "ar";
let scrolled = false;
let isMobileMenuOpen = false;

const translations = {
  ar: {
    nav: {
      title: "اللواء وليد السيسي",
      subtitle: "رتبة لواء - وزارة الداخلية",
      menu: [
        { name: "الملف الشخصي", href: "#about" },
        { name: "المهام", href: "#experience" },
        { name: "الأوسمة", href: "#achievements" },
        { name: "التوعية", href: "#awareness" },
      ],
      langBtn: "ENGLISH",
    },
    hero: {
      tag: "وزارة الداخلية المصرية",
      title: "قيادة. ولاء. أمان.",
      sub: "اللواء وليد السيسي",
      role: "خبير استراتيجي في مكافحة المخدرات والقيادة الأمنية",
      desc: "مسيرة مهنية مبنية على الانضباط، كُرست لحماية نسيج المجتمع المصري ومكافحة الجريمة المنظمة.",
      btn1: "الملف الرسمي",
      btn2: "غرفة الإيجاز",
      statLabel: "عاماً في الخدمة",
    },
    about: {
      tag: "نبذة شخصية",
      title:
        'مسيرة <span class="not-italic text-[#c5a059]">اللواء وليد السيسي</span>',
      p1: "اللواء وليد السيسي، قامة أمنية متميزة بوزارة الداخلية المصرية، يجسد أعلى معايير الانضباط والقيادة الاستراتيجية. بدأت مسيرته من أكاديمية الشرطة، حيث صقلت مهاراته القانونية والميدانية لخدمة الوطن في أدق التخصصات الأمنية.",
      p2: "برز دوره بشكل لافت في قطاع مكافحة المخدرات، حيث قاد العديد من العمليات النوعية لتجفيف منابع السموم وحماية الشباب. وبالتوازي مع عمله الميداني، يمتلك رؤية إعلامية واضحة تهدف إلى رفع الوعي المجتمعي وتحصين الأسر ضد المخاطر الأمنية والسلوكية.",
      stat1: "الرتبة",
      val1: "لواء (Amid)",
      stat2: "التخصص",
      val2: "مكافحة المخدرات",
      bgText: "أمان",
    },
    experience: {
      tag: "سجل الخدمة",
      title:
        'المهام <span class="not-italic text-[#c5a059]">الاستراتيجية</span>',
      items: [
        {
          role: "لواء (Amid)",
          unit: "وزارة الداخلية - القيادة العليا",
          period: "الحاضر",
          desc: "الإشراف على المبادرات الأمنية واسعة النطاق وتطوير استراتيجيات مكافحة الجريمة المنظمة.",
        },
        {
          role: "خبير مكافحة المخدرات",
          unit: "قطاع مكافحة المخدرات والجريمة المنظمة",
          period: "2015 - 2022",
          desc: "قيادة مئات العمليات الميدانية لضبط التشكيلات العصابية الدولية وتفكيك شبكات التهريب.",
        },
        {
          role: "رتب قيادية ميدانية",
          unit: "مديريات الأمن - قطاعات البحث الجنائي",
          period: "2000 - 2015",
          desc: "العمل في الخطوط الأمامية للتحقيقات الجنائية والعمليات الخاصة وتأمين المواطنين.",
        },
      ],
    },
    achievements: {
      tag: "الأوسمة",
      title:
        'التكريم <span class="not-italic text-[#c5a059]">والاستحقاق</span>',
      desc: '"شهادة على الانضباط الراسخ والسعي الدائم لتحقيق أمن الشعب المصري."',
      items: [
        {
          title: "وسام الامتياز – الدرجة الأولى",
          from: "رئيس الجمهورية",
          year: "2021",
          note: "تقديراً للقيادة الميدانية المتميزة والإخلاص في خدمة الأمن القومي.",
        },
        {
          title: "وسام الاستحقاق",
          from: "وزارة الداخلية",
          year: "2019",
          note: "تقديراً للإسهامات المبتكرة في تطوير منظومة الأمن الإداري.",
        },
        {
          title: "درع الخدمة المتميزة",
          from: "قطاع الأمن العام",
          year: "2017",
          note: "مُنح نظير الأداء الاستثنائي في العمليات الإقليمية عالية الخطورة.",
        },
        {
          title: "نوط الخدمة الطويلة",
          from: "هيئة الشرطة المصرية",
          year: "2023",
          note: "بمناسبة إتمام 25 عاماً من الخدمة المتواصلة المشرفة والولاء.",
        },
      ],
    },
    awareness: {
      tag: "مركز التوعية",
      title: 'التوعية <span class="not-italic text-[#c5a059]">المجتمعية</span>',
      desc: "حماية المجتمع تبدأ من الوعي. من واقع خبرتي الميدانية في مكافحة الإدمان، أقدم هذه التوجيهات الأساسية لتحصين أسرنا وشبابنا.",
      tips: [
        {
          title: "الدرع الأسري",
          text: "الرقابة الذكية والاحتواء العاطفي هما خط الدفاع الأول ضد رفقاء السوء.",
        },
        {
          title: "اليقظة السلوكية",
          text: "ملاحظة التغيرات المفاجئة في السلوك والأداء الدراسي قد تنقذ حياة قبل فوات الأوان.",
        },
        {
          title: "رفض السموم",
          text: 'بناء شخصية قادرة على قول "لا" هي أعظم حصانة يمكن منحها للشباب.',
        },
      ],
    },
    cases: {
      title: "قصص وقضايا",
      items: [
        {
          title: "عملية الحدود الكبرى",
          date: "2020",
          desc: "إحباط محاولة تهريب شحنة دولية عبر المسالك الصحراوية الوعرة.",
        },
        {
          title: 'تفكيك خلية "السموم"',
          date: "2018",
          desc: "ضربة قاصمة لأحد أخطر مصانع المواد المخدرة المخلقة في الضواحي.",
        },
        {
          title: "قضية الشاب العائد",
          date: "2022",
          desc: "قصة نجاح في إعادة تأهيل ضحية إدمان بفضل التدخل السريع.",
        },
      ],
    },
    gallery: {
      title: "الوسائط والمعرض",
      items: [
        {
          url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800",
          caption: "أثناء أحد اللقاءات التليفزيونية",
        },
        {
          url: "https://images.unsplash.com/photo-1454165833767-02a9e817097f?q=80&w=800",
          caption: "تكريم بوزارة الداخلية",
        },
        {
          url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800",
          caption: "ندوة توعية طلابية",
        },
        {
          url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
          caption: "لقاء مع قيادات العمل العام",
        },
      ],
    },
    contact: {
      tag: "غرفة العمليات",
      title: 'تواصل <span class="not-italic text-[#c5a059]">رسمي</span>',
      desc: "للمشاورات الأمنية، اللقاءات الإعلامية، أو التعاون الاستراتيجي.",
      id: "التعريف الشخصي",
      subj: "موضوع التواصل",
      msg: "تفاصيل الرسالة",
      btn: "إرسال إلى القيادة",
      direct: "البريد المباشر",
    },
    footer: {
      title: "اللواء وليد السيسي",
      subtitle: "بوابة أمنية رسمية",
      copy: `&copy; ${new Date().getFullYear()} اللواء وليد السيسي. بروتوكول محفوظ.`,
    },
  },
  en: {
    nav: {
      title: "Walid El Sisy",
      subtitle: "Brigadier General - MOI",
      menu: [
        { name: "Dossier", href: "#about" },
        { name: "Mission", href: "#experience" },
        { name: "Honors", href: "#achievements" },
        { name: "Awareness", href: "#awareness" },
      ],
      langBtn: "العربية",
    },
    hero: {
      tag: "Egyptian Ministry of Interior",
      title: "COMMAND. LOYALTY. SECURITY.",
      sub: "Brigadier General Walid El Sisy",
      role: "Strategic Anti-Narcotics & Law Enforcement Expert",
      desc: "A career built on discipline, dedicated to protecting the fabric of Egyptian society and combating organized crime.",
      btn1: "Official Dossier",
      btn2: "Briefing Room",
      statLabel: "Years Active Duty",
    },
    about: {
      tag: "Official Profile",
      title:
        'The Legacy of <span class="not-italic text-[#c5a059]">Walid El Sisy</span>',
      p1: "Brigadier General Walid El Sisy, a distinguished security figure in the Egyptian Ministry of Interior, embodies the highest standards of strategic leadership. His journey began at the Police Academy, where he honed the legal and tactical skills necessary to serve in the most critical security sectors.",
      p2: "His role became particularly prominent in the Anti-Narcotics sector, leading specialized operations to neutralize trafficking syndicates and protect Egypt's youth. Alongside his field work, he possesses a clear media vision aimed at raising social awareness and fortifying families against security and behavioral risks.",
      stat1: "Rank",
      val1: "Brigadier General",
      stat2: "Specialty",
      val2: "Anti-Narcotics",
      bgText: "SEC",
    },
    experience: {
      tag: "Service Record",
      title: 'Strategic <span class="not-italic text-[#c5a059]">Mission</span>',
      items: [
        {
          role: "Brigadier General",
          unit: "Ministry of Interior - High Command",
          period: "Current",
          desc: "Overseeing large-scale security initiatives and developing strategies to combat organized crime.",
        },
        {
          role: "Anti-Narcotics Expert",
          unit: "Anti-Narcotics & Organized Crime Sector",
          period: "2015 - 2022",
          desc: "Leading hundreds of field operations to seize international gangs and dismantle smuggling networks.",
        },
        {
          role: "Field Command Ranks",
          unit: "Security Directorates - Criminal Investigation",
          period: "2000 - 2015",
          desc: "Working on the front lines of criminal investigations, special operations, and public safety.",
        },
      ],
    },
    achievements: {
      tag: "Decorations",
      title: 'Honors & <span class="not-italic text-[#c5a059]">Merit</span>',
      desc: '"A testament to unwavering discipline and the pursuit of security for the Egyptian people."',
      items: [
        {
          title: "Excellence Medal - 1st Class",
          from: "The President of the Republic",
          year: "2021",
          note: "For outstanding operational leadership and dedication to national security.",
        },
        {
          title: "Order of Merit",
          from: "Ministry of Interior",
          year: "2019",
          note: "In recognition of innovative contributions to administrative security development.",
        },
        {
          title: "Distinguished Service Shield",
          from: "Public Security Sector",
          year: "2017",
          note: "Awarded for exceptional performance in high-stakes regional operations.",
        },
        {
          title: "Long Service Medal",
          from: "The Egyptian Police Force",
          year: "2023",
          note: "Marking 25 years of continuous honorable service and loyalty.",
        },
      ],
    },
    awareness: {
      tag: "Awareness Hub",
      title: 'Public <span class="not-italic text-[#c5a059]">Vigilance</span>',
      desc: "Community protection begins with awareness. From my field experience in anti-narcotics, I provide these essential guidelines to fortify our families and youth.",
      tips: [
        {
          title: "Family Shield",
          text: "Smart monitoring and emotional support are the first line of defense against negative peer pressure.",
        },
        {
          title: "Behavioral Vigilance",
          text: "Noticing sudden changes in behavior and academic performance can save a life before it's too late.",
        },
        {
          title: "Rejecting Toxins",
          text: 'Building a character capable of saying "No" is the greatest immunity we can give our youth.',
        },
      ],
    },
    cases: {
      title: "Field Stories & Cases",
      items: [
        {
          title: "Operation Great Border",
          date: "2020",
          desc: "Thwarting a major international smuggling attempt across rugged desert routes.",
        },
        {
          title: 'Dismantling "Toxic" Cell',
          date: "2018",
          desc: "A decisive blow against one of the most dangerous synthetic drug labs.",
        },
        {
          title: "The Returned Youth Case",
          date: "2022",
          desc: "A success story in rehabilitating an addiction victim through swift intervention.",
        },
      ],
    },
    gallery: {
      title: "Media & Gallery",
      items: [
        {
          url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800",
          caption: "During a Television Interview",
        },
        {
          url: "https://images.unsplash.com/photo-1454165833767-02a9e817097f?q=80&w=800",
          caption: "Ministry Honors Ceremony",
        },
        {
          url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800",
          caption: "Student Awareness Seminar",
        },
        {
          url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
          caption: "Meeting Public Leaders",
        },
      ],
    },
    contact: {
      tag: "Operation Room",
      title:
        'Strategic <span class="not-italic text-[#c5a059]">Briefing</span>',
      desc: "For security consultations, media inquiries, or strategic collaboration.",
      id: "Identification",
      subj: "Subject",
      msg: "Briefing Details",
      btn: "Transmit to Command",
      direct: "Direct Channel",
    },
    footer: {
      title: "Walid El Sisy",
      subtitle: "Official Security Portal",
      copy: `&copy; ${new Date().getFullYear()} Brigadier General Walid El Sisy. Protocol Reserved.`,
    },
  },
};

const elements = {
  appRoot: document.getElementById("app-root"),
  navbar: document.getElementById("navbar"),
  navLogoText: document.getElementById("nav-logo-text"),
  navTitle: document.getElementById("nav-title"),
  navSubtitle: document.getElementById("nav-subtitle"),
  navMenu: document.getElementById("nav-menu"),
  mobileNavMenu: document.getElementById("mobile-nav-menu"),
  mobileMenu: document.getElementById("mobile-menu"),
  mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
  mobileMenuIcon: document.getElementById("mobile-menu-icon"),

  heroTag: document.getElementById("hero-tag"),
  heroTitle: document.getElementById("hero-title"),
  heroSub: document.getElementById("hero-sub"),
  heroRole: document.getElementById("hero-role"),
  heroDesc: document.getElementById("hero-desc"),
  heroBtn1: document.getElementById("hero-btn1"),
  heroBtn2: document.getElementById("hero-btn2"),
  heroGradient: document.getElementById("hero-gradient"),
  heroStatBox: document.getElementById("hero-stat-box"),
  heroStatLabel: document.getElementById("hero-stat-label"),

  aboutTag: document.getElementById("about-tag"),
  aboutTitle: document.getElementById("about-title"),
  aboutContent: document.getElementById("about-content"),
  aboutVal1: document.getElementById("about-val1"),
  aboutStat1: document.getElementById("about-stat1"),
  aboutVal2: document.getElementById("about-val2"),
  aboutStat2: document.getElementById("about-stat2"),
  aboutBgText: document.getElementById("about-bg-text"),

  expTag: document.getElementById("exp-tag"),
  expTitle: document.getElementById("exp-title"),
  experienceList: document.getElementById("experience-list"),

  achTag: document.getElementById("ach-tag"),
  achTitle: document.getElementById("ach-title"),
  achDesc: document.getElementById("ach-desc"),
  achievementsList: document.getElementById("achievements-list"),

  awareTag: document.getElementById("aware-tag"),
  awareTitle: document.getElementById("aware-title"),
  awareDesc: document.getElementById("aware-desc"),
  awarenessList: document.getElementById("awareness-list"),

  casesTitle: document.getElementById("cases-title"),
  // casesList: document.getElementById("cases-list"),

  galleryTitle: document.getElementById("gallery-title"),
  galleryList: document.getElementById("gallery-list"),

  contactTag: document.getElementById("contact-tag"),
  contactTitle: document.getElementById("contact-title"),
  contactDesc: document.getElementById("contact-desc"),
  labelId: document.getElementById("label-id"),
  labelSubj: document.getElementById("label-subj"),
  labelDirect: document.getElementById("label-direct"),
  labelMsg: document.getElementById("label-msg"),
  contactBtn: document.getElementById("contact-btn"),

  footerLogoText: document.getElementById("footer-logo-text"),
  footerTitle: document.getElementById("footer-title"),
  footerSubtitle: document.getElementById("footer-subtitle"),
  footerCopy: document.getElementById("footer-copy"),
};

function updateUI() {
  const t = translations[lang];
  const isAr = lang === "ar";

  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.documentElement.lang = lang;

  elements.appRoot.className = `min-h-screen ${
    isAr ? "font-tajawal" : "font-montserrat"
  }`;

  elements.navLogoText.className = `text-[#c5a059] group-hover:text-black text-xl -rotate-45 font-bold ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.navTitle.innerText = t.nav.title;
  elements.navTitle.className = `text-white text-lg tracking-widest font-black uppercase ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.navSubtitle.innerText = t.nav.subtitle;

  let menuHtml = "";
  t.nav.menu.forEach((item) => {
    menuHtml += `
            <a href="${item.href}" class="text-slate-400 hover:text-[#c5a059] text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 relative group">
                ${item.name}
                <span class="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c5a059] transition-all duration-300 group-hover:w-full"></span>
            </a>
        `;
  });
  menuHtml += `
        <button onclick="toggleLang()" class="px-5 py-1.5 border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-bold tracking-[0.3em] uppercase hover:bg-[#c5a059] hover:text-black transition-all">
            ${t.nav.langBtn}
        </button>
    `;
  elements.navMenu.innerHTML = menuHtml;

  let mobileMenuHtml = "";
  t.nav.menu.forEach((item) => {
    mobileMenuHtml += `
            <a href="${item.href}" onclick="toggleMobileMenu()" class="block text-[#c5a059] text-xs font-bold tracking-widest uppercase">
                ${item.name}
            </a>
        `;
  });
  mobileMenuHtml += `
        <button onclick="toggleLang()" class="text-white text-xs font-bold">${t.nav.langBtn}</button>
    `;
  elements.mobileNavMenu.innerHTML = mobileMenuHtml;

  elements.heroTag.innerText = t.hero.tag;
  elements.heroTitle.innerText = t.hero.title;
  elements.heroTitle.className = `text-5xl lg:text-8xl text-white leading-[0.9] font-black italic mb-6 ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.heroSub.innerText = t.hero.sub;
  elements.heroRole.innerText = t.hero.role;
  elements.heroDesc.innerText = t.hero.desc;
  elements.heroBtn1.querySelector("span").innerText = t.hero.btn1;
  elements.heroBtn2.innerText = t.hero.btn2;
  elements.heroGradient.className = `absolute inset-0 bg-gradient-to-${
    isAr ? "l" : "r"
  } from-[#000d1a] via-[#000d1a]/80 to-transparent`;
  elements.heroStatBox.className = `absolute -bottom-8 ${
    isAr ? "-left-8" : "-right-8"
  } glass-panel p-8 min-w-[200px] border-l-4 border-[#c5a059]`;
  elements.heroStatLabel.innerText = t.hero.statLabel;

  elements.aboutTag.innerText = t.about.tag;
  elements.aboutTitle.innerHTML = t.about.title;
  elements.aboutTitle.className = `text-4xl lg:text-6xl text-white mb-10 italic ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.aboutContent.innerHTML = `<p>${t.about.p1}</p><p>${t.about.p2}</p>`;
  elements.aboutVal1.innerText = t.about.val1;
  elements.aboutStat1.innerText = t.about.stat1;
  elements.aboutVal2.innerText = t.about.val2;
  elements.aboutStat2.innerText = t.about.stat2;
  elements.aboutBgText.innerText = t.about.bgText;
  elements.aboutBgText.className = `absolute -top-12 ${
    isAr ? "-right-12" : "-left-12"
  } text-[#c5a059]/10 text-9xl italic font-black -z-10 select-none ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;

  elements.expTag.innerText = t.experience.tag;
  elements.expTitle.innerHTML = t.experience.title;
  elements.expTitle.className = `text-5xl text-white italic ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;

  let expHtml = "";
  t.experience.items.forEach((exp, idx) => {
    expHtml += `
            <div class="group flex flex-col md:flex-row gap-8 items-start glass-panel p-12 hover:border-[#c5a059] transition-all duration-500 relative overflow-hidden">
               <div class="md:w-1/4">
                  <span class="text-[#c5a059] font-black text-xs tracking-widest">${
                    exp.period
                  }</span>
                  <div class="mt-2 text-white/10 font-command-en text-6xl font-black">0${
                    idx + 1
                  }</div>
               </div>
               <div class="md:w-3/4 space-y-4">
                  <h3 class="text-2xl text-white group-hover:text-[#c5a059] transition-colors italic ${
                    isAr ? "font-command-ar" : "font-command-en"
                  }">${exp.role}</h3>
                  <h4 class="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">${
                    exp.unit
                  }</h4>
                  <p class="text-slate-400 font-light leading-relaxed max-w-2xl">${
                    exp.desc
                  }</p>
               </div>
               <div class="absolute top-0 right-0 w-48 h-48 bg-[#c5a059]/5 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
        `;
  });
  elements.experienceList.innerHTML = expHtml;

  elements.achTag.innerText = t.achievements.tag;
  elements.achTitle.innerHTML = t.achievements.title;
  elements.achDesc.innerText = t.achievements.desc;

  let achHtml = "";
  t.achievements.items.forEach((honor, index) => {
    achHtml += `
            <div class="bg-[#000d1a] p-12 hover:bg-white/[0.02] transition-all group">
              <div class="flex items-start gap-8">
                <div class="w-16 h-16 border border-[#c5a059] flex items-center justify-center rotate-45 group-hover:bg-[#c5a059] transition-all duration-500 shrink-0">
                  <svg class="w-8 h-8 text-[#c5a059] group-hover:text-black -rotate-45" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 1L9 9l-8 1 6 6-2 8 7-4 7 4-2-8 6-6-8-1-3-8z" />
                  </svg>
                </div>
                <div>
                  <div class="text-[#c5a059] text-xs font-black uppercase tracking-[0.3em] mb-2">${honor.year}</div>
                  <h3 class="text-2xl font-command text-white mb-2 italic">${honor.title}</h3>
                  <div class="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">${honor.from}</div>
                  <p class="text-slate-400 font-light text-sm leading-relaxed border-t border-white/5 pt-6">${honor.note}</p>
                </div>
              </div>
            </div>
        `;
  });
  elements.achievementsList.innerHTML = achHtml;

  elements.awareTag.innerText = t.awareness.tag;
  elements.awareTitle.innerHTML = t.awareness.title;
  elements.awareTitle.className = `text-4xl lg:text-6xl text-white italic mb-8 ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.awareDesc.innerText = t.awareness.desc;

  let awareHtml = "";
  t.awareness.tips.forEach((tip, idx) => {
    awareHtml += `
            <div class="bg-[#000d1a] p-12 hover:bg-white/[0.02] transition-all group">
               <div class="w-14 h-14 border border-[#c5a059]/30 flex items-center justify-center rotate-45 group-hover:bg-[#c5a059] transition-all mb-10">
                 <svg class="w-6 h-6 text-[#c5a059] group-hover:text-black -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
               </div>
               <h4 class="text-white text-xl mb-4 italic ${
                 isAr ? "font-command-ar" : "font-command-en"
               }">${tip.title}</h4>
               <p class="text-slate-500 text-sm font-light leading-relaxed">${
                 tip.text
               }</p>
            </div>
        `;
  });
  elements.awarenessList.innerHTML = awareHtml;

  elements.casesTitle.innerText = t.cases.title;
  elements.casesTitle.className = `text-4xl text-[#000d1a] font-bold mb-16 text-center ${
    isAr ? "font-command-ar" : ""
  }`;

  let casesHtml = "";
  t.cases.items.forEach((item, idx) => {
    casesHtml += `
            <div class="group relative aspect-[4/5] bg-[#000d1a] overflow-hidden">
               <img 
                src="./img/3.jpeg" 
                alt="${item.title}"
                class="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
               />
               <div class="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-[#000d1a] to-transparent">
                  <span class="text-[#c5a059] text-xs font-bold mb-2">${item.date}</span>
                  <h4 class="text-white text-2xl font-bold mb-2 italic">${item.title}</h4>
                  <p class="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    ${item.desc}
                  </p>
               </div>
            </div>
        `;
  });
  elements.casesList.innerHTML = casesHtml;

  elements.galleryTitle.innerText = t.gallery.title;
  elements.galleryTitle.className = `text-4xl text-[#000d1a] font-bold mb-16 text-center ${
    isAr ? "font-command-ar" : ""
  }`;

  let galleryHtml = "";
  t.gallery.items.forEach((img, idx) => {
    galleryHtml += `
            <div class="group relative overflow-hidden bg-white shadow-lg">
              <img src="${img.url}" class="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div class="p-4 bg-white">
                <p class="text-xs text-[#000d1a] font-bold uppercase tracking-widest text-center">
                  ${img.caption}
                </p>
              </div>
            </div>
        `;
  });
  elements.galleryList.innerHTML = galleryHtml;

  elements.contactTag.innerText = t.contact.tag;
  elements.contactTitle.innerHTML = t.contact.title;
  elements.contactTitle.className = `text-5xl text-white italic ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.contactDesc.innerText = t.contact.desc;
  elements.labelId.innerText = t.contact.id;
  elements.labelSubj.innerText = t.contact.subj;
  elements.labelDirect.innerText = t.contact.direct;
  elements.labelMsg.innerText = t.contact.msg;
  elements.contactBtn.innerText = t.contact.btn;

  elements.footerLogoText.className = `text-[#c5a059] text-sm -rotate-45 font-bold ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.footerTitle.innerText = t.footer.title;
  elements.footerTitle.className = `text-white text-sm tracking-widest uppercase font-bold ${
    isAr ? "font-command-ar" : "font-command-en"
  }`;
  elements.footerSubtitle.innerText = t.footer.subtitle;
  elements.footerCopy.innerHTML = t.footer.copy;
}

function toggleLang() {
  lang = lang === "ar" ? "en" : "ar";
  updateUI();
}

function handleScroll() {
  const isScrolled = window.scrollY > 50;
  if (isScrolled !== scrolled) {
    scrolled = isScrolled;
    if (scrolled) {
      elements.navbar.className =
        "fixed w-full z-50 transition-all duration-500 bg-[#000d1a]/95 py-3 border-b border-[#c5a059]/20 shadow-2xl backdrop-blur-md";
    } else {
      elements.navbar.className =
        "fixed w-full z-50 transition-all duration-500 bg-transparent py-8";
    }
  }
}

function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  if (isMobileMenuOpen) {
    elements.mobileMenu.className =
      "md:hidden bg-[#000d1a] transition-all duration-300 overflow-hidden max-h-96 border-b border-[#c5a059]/20";
    elements.mobileMenuIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
  } else {
    elements.mobileMenu.className =
      "md:hidden bg-[#000d1a] transition-all duration-300 overflow-hidden max-h-0";
    elements.mobileMenuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
  }
}

window.addEventListener("scroll", handleScroll);
elements.mobileMenuToggle.addEventListener("click", toggleMobileMenu);

updateUI();
