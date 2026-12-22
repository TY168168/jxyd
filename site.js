/* Shared language state and navigation for independent pages.
   The current index.html is intentionally untouched during the pilot. */
(() => {
  'use strict';
  const DEFAULT_LANG = 'zh-TW';
  const STORAGE_KEY = 'jxyd-language';
  const translations = {
    'zh-TW': {
      'site-brand':'金仙羊豆｜佛學讀書會平台','nav-home':'首頁','nav-clubs':'讀書會','nav-articles':'文章','nav-publications':'學術研究成果','nav-videos':'影片','nav-fieldwork':'佛教田野地圖','nav-materials':'學習資源','nav-about':'關於','sec-about':'關於主理人','bio-research':'研究方向：漢傳佛教寺院制度、清規與戒律，並關注佛教思想史與佛典詮釋。','about-title':'關於｜金仙羊豆'
    },
    'zh-CN': {
      'site-brand':'金仙羊豆｜佛学读书会平台','nav-home':'首页','nav-clubs':'读书会','nav-articles':'文章','nav-publications':'学术研究成果','nav-videos':'视频','nav-fieldwork':'佛教田野地图','nav-materials':'学习资源','nav-about':'关于','sec-about':'关于主理人','bio-research':'研究方向：汉传佛教寺院制度、清规与戒律，并关注佛教思想史与佛典诠释。','about-title':'关于｜金仙羊豆',
      'bio-name':'姜登云 TY Chiang','bio-role':'佛学研究生・领导力教练・组织文化顾问',
      'bio-1':'从安全帽工地到禅堂案桌，我的生命是一场持续的转化旅程。',
      'bio-2':'职业起点是「建设」——土木工程出身，早年在菲律宾、印尼、马来西亚主持跨国工程项目；后加入喜利得（Hilti）逾十年，从销售前线转至大中华区人才发展。我发现，「建设人」远比「建设楼」更具挑战，也更有意义。',
      'bio-3':'2012年创办道穷企业咨询，担任中欧国际工商学院（CEIBS）领导力教练，服务福特汽车、中国银行等企业高管。然而愈深入教练实践，愈意识到绩效背后有更幽微的力量在运作——那不是工具能触及的，而是人对生命本身的理解。',
      'bio-4':'这份追问，把我带向了佛学。目前于台湾佛光大学从事佛教学研究，系统探究佛教思想与制度的历史脉络。我逐渐看见：佛学的缘起观与管理学的系统思考，在本质上是同一种洞见——万象皆因缘交织，改变必须从根本动机处着手。',
      'bio-6':'这也重塑了我的教练哲学：与其直线追求目标，不如「伴随」客户辨别行为背后的动因。成长常是「进三步、退两步」，里程碑不是终点。在喧嚣的商业世界里，我试图保有一份清明——用文字与读书会，将晦涩的义理还原成现代人能读懂的语言。',
      'bio-video':'自我介绍短视频','bio-overseas':'境外用户｜YouTube 观看','bio-mainland':'境内用户｜百度网盘观看','bio-code':'提取码 tyeg →','bio-frame':'姜登云自我介绍'
    },
    ja: {
      'site-brand':'金仙羊豆｜仏教を共に学ぶ読書会','nav-home':'ホーム','nav-clubs':'読書会','nav-articles':'記事','nav-publications':'研究業績','nav-videos':'動画','nav-fieldwork':'フィールドマップ','nav-materials':'学習資料','nav-about':'プロフィール','sec-about':'主宰者について','bio-research':'研究分野：漢伝仏教の寺院制度、清規と戒律、仏教思想史および仏典解釈。','about-title':'プロフィール｜金仙羊豆',
      'bio-name':'姜登雲 TY Chiang','bio-role':'仏教学の大学院生・リーダーシップコーチ・組織文化コンサルタント',
      'bio-1':'ヘルメットをかぶる工事現場から禅堂の机へ。私の人生は絶え間ない変容の旅です。',
      'bio-2':'私のキャリアの出発点は「建設」でした。土木工学を学び、若い頃はフィリピン、インドネシア、マレーシアで国際的な建設プロジェクトを指揮しました。その後、ヒルティ（Hilti）に十年以上勤務し、営業の最前線から中華圏の人材開発へと移りました。「建物を造る」よりも「人を育てる」ほうがはるかに難しく、また意義深いと気づいたのです。',
      'bio-3':'2012年に道窮企業諮詢を設立し、中国欧州国際工商学院（CEIBS）のリーダーシップコーチとして、フォードや中国銀行などの企業幹部を支援してきました。しかし、コーチングの実践を深めるほど、業績の背後により微妙な力が働いていることに気づきました。それはツールで届くものではなく、人が生命そのものをどう理解するかということです。',
      'bio-4':'この問いが私を仏教学へと導きました。現在は台湾の仏光大学で仏教学の研究に携わり、仏教思想と制度の歴史的な文脈を体系的に探究しています。仏教の縁起の見方と経営学のシステム思考は、本質的に同じ洞察であると次第に見えてきました。あらゆる現象は因縁によって織り成され、変化は根本的な動機から始めなければならないのです。',
      'bio-6':'これは私のコーチング哲学も変えました。目標を一直線に追うよりも、クライアントに「伴走」し、行動の背後にある動機を見極めるほうが大切です。成長はしばしば「三歩進んで二歩下がる」もので、マイルストーンは終点ではありません。喧騒に満ちたビジネスの世界で、私は明晰さを保とうとしています。文章と読書会を通じ、難解な教義を現代の人々にも理解できる言葉へと戻すのです。',
      'bio-video':'自己紹介の短い動画','bio-overseas':'中国国外の方｜YouTubeで視聴','bio-mainland':'中国国内の方｜百度網盤で視聴','bio-code':'アクセスコード tyeg →','bio-frame':'姜登雲の自己紹介'
    },
    en: {
      'site-brand':'Jin Xian Yang Dou | Buddhist Study Community','nav-home':'Home','nav-clubs':'Study Groups','nav-articles':'Articles','nav-publications':'Research','nav-videos':'Videos','nav-fieldwork':'Fieldwork Map','nav-materials':'Resources','nav-about':'About','sec-about':'About the Host','bio-research':'Research interests: Chinese Buddhist monastic institutions, monastic regulations and Vinaya, Buddhist intellectual history, and textual interpretation.','about-title':'About | Jin Xian Yang Dou',
      'bio-name':'姜登雲 TY Chiang','bio-role':'Doctoral Student in Buddhist Studies · Leadership Coach · Organizational Culture Consultant',
      'bio-1':'From hard hats on construction sites to desks in meditation halls, my life has been a journey of continual transformation.',
      'bio-2':'My career began in “construction.” With a background in civil engineering, I led multinational engineering projects in the Philippines, Indonesia and Malaysia early in my career. I then spent over a decade at Hilti, moving from frontline sales to talent development in Greater China. I discovered that developing people is far more challenging, and more meaningful, than constructing buildings.',
      'bio-3':'In 2012, I founded Daoqiong Enterprise Consulting and became a leadership coach at China Europe International Business School (CEIBS), serving executives at companies including Ford and Bank of China. Yet the deeper I went into coaching practice, the more I became aware of subtler forces behind performance—something tools cannot reach, namely how people understand life itself.',
      'bio-4':'This inquiry led me to Buddhist studies. I am currently engaged in Buddhist studies research at Fo Guang University in Taiwan, systematically exploring the historical development of Buddhist thought and institutions. I gradually came to see that the Buddhist understanding of dependent origination and systems thinking in management share essentially the same insight: all phenomena are interwoven through causes and conditions, and change must begin with underlying motivations.',
      'bio-6':'This has also reshaped my coaching philosophy: rather than pursuing goals in a straight line, I prefer to accompany clients in discerning the motivations behind their actions. Growth often means “three steps forward, two steps back”; milestones are not the destination. Amid the noise of the business world, I try to preserve clarity—using writing and study groups to render difficult teachings in language that people today can understand.',
      'bio-video':'Short Self-Introduction Video','bio-overseas':'Viewers outside mainland China | Watch on YouTube','bio-mainland':'Mainland China viewers | Watch on Baidu Netdisk','bio-code':'Access code tyeg →','bio-frame':'TY Chiang Self-Introduction'
    }
  };

  // Shared header, navigation and breadcrumb. Only this route list changes as
  // independent pages are completed; the old homepage is untouched.
  const siteRoutes = [
    {page:'home',key:'nav-home',href:'/'},
    {page:'community',key:'nav-clubs',href:'/#clubs'},
    {page:'articles',key:'nav-articles',href:'/#linkedin'},
    {page:'research',key:'nav-publications',href:'/#publications'},
    {page:'videos',key:'nav-videos',href:'/#videos'},
    {page:'fieldwork',key:'nav-fieldwork',href:'/#fieldwork'},
    {page:'resources',key:'nav-materials',href:'/#materials',section:'materials'},
    {page:'about',key:'nav-about',href:'/about.html',section:'about-me'}
  ];
  function mountChrome() {
    const mount = document.querySelector('[data-site-chrome]');
    if (!mount) return;
    const page = document.body.dataset.page;
    const current = siteRoutes.find(route => route.page === page);
    const dictionary = translations[DEFAULT_LANG];
    const make = (tag, className, key) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (key) {
        el.dataset.i18n = key;
        el.textContent = dictionary[key];
      }
      return el;
    };
    const header = make('header','site-header');
    const brand = make('a','site-brand','site-brand');
    brand.href = '/';
    const langBar = make('div','lang-bar');
    langBar.setAttribute('aria-label','Language');
    for (const [lang,label] of [['zh-TW','繁體'],['zh-CN','简体'],['ja','日本語'],['en','EN']]) {
      const btn = make('button','lang-btn');
      btn.type = 'button';
      btn.dataset.lang = lang;
      btn.textContent = label;
      btn.classList.toggle('active',lang === DEFAULT_LANG);
      btn.setAttribute('aria-pressed',String(lang === DEFAULT_LANG));
      langBar.append(btn);
    }
    header.append(brand,langBar);
    const nav = make('nav','site-nav');
    nav.setAttribute('aria-label','主導覽');
    for (const route of siteRoutes) {
      const active = route.page === page;
      const item = make(active ? 'button' : 'a',active ? 'active' : '',route.key);
      if (active) {
        item.type = 'button';
        item.setAttribute('aria-current','page');
        item.dataset.currentSection = route.section;
      } else {
        item.href = route.href;
      }
      nav.append(item);
    }
    const breadcrumb = make('div','breadcrumb');
    breadcrumb.setAttribute('aria-label','Breadcrumb');
    const home = make('a','','nav-home');
    home.href = '/';
    const separator = make('span');
    separator.setAttribute('aria-hidden','true');
    separator.textContent = '/';
    breadcrumb.append(home,separator);
    if (current) {
      const crumb = make('span','',current.key);
      crumb.setAttribute('aria-current','page');
      breadcrumb.append(crumb);
    }
    mount.replaceWith(header,nav,breadcrumb);
  }
  mountChrome();

  // Shared footer: every independent page includes only a data-site-footer mount.
  // All text and asset paths are fixed local constants, never fetched HTML.
  const footerTranslations = {
    "zh-TW": {
      "qr-official": "微信公眾號",
      "qr-video": "視頻號",
      "footer-desc": "以文字探問佛法，以讀書會共修學習",
      "footer-vid-id": "視頻號ID：sphmcM0Azle92QX",
      "footer-clubs": "印度佛教史讀書會 ｜ 維摩詰經解經班 ｜ 大智度論共讀",
      "footer-name": "金仙羊豆",
      "qr-official-alt": "微信公眾號二維碼",
      "qr-video-alt": "微信視頻號二維碼"
    },
    "zh-CN": {
      "qr-official": "微信公众号",
      "qr-video": "视频号",
      "footer-desc": "以文字探问佛法，以读书会共修学习",
      "footer-vid-id": "视频号ID：sphmcM0Azle92QX",
      "footer-clubs": "印度佛教史读书会 ｜ 维摩诘经解经班 ｜ 大智度论共读",
      "footer-name": "金仙羊豆",
      "qr-official-alt": "微信公众号二维码",
      "qr-video-alt": "微信视频号二维码"
    },
    "ja": {
      "qr-official": "WeChat公式",
      "qr-video": "動画チャンネル",
      "footer-desc": "文字で仏法を探究し、読書会で共に学ぶ",
      "footer-vid-id": "動画チャンネルID：sphmcM0Azle92QX",
      "footer-clubs": "インド仏教史読書会 ｜ 維摩経解経クラス ｜ 大智度論輪読会",
      "footer-name": "金仙羊豆",
      "qr-official-alt": "WeChat公式アカウントのQRコード",
      "qr-video-alt": "WeChat動画チャンネルのQRコード"
    },
    "en": {
      "qr-official": "WeChat Official",
      "qr-video": "Video Channel",
      "footer-desc": "Exploring Dharma through words, cultivating wisdom through reading",
      "footer-vid-id": "Video Channel ID: sphmcM0Azle92QX",
      "footer-clubs": "Indian Buddhism History Club | Vimalakīrti Sūtra Study Class | Mahāprajñāpāramitāśāstra Reading Group",
      "footer-name": "Jin Xian Yang Dou",
      "qr-official-alt": "WeChat Official Account QR code",
      "qr-video-alt": "WeChat Video Channel QR code"
    }
  };

  function mountFooter() {
    const mount = document.querySelector('[data-site-footer]');
    if (!mount) return;
    const node = (tag, className, key, text) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (key) el.dataset.i18n = key;
      if (text !== undefined) el.textContent = text;
      return el;
    };
    const footer = node('footer','site-footer');
    const original = footerTranslations[DEFAULT_LANG];
    footer.append(node('span','f-name','footer-name',original['footer-name']));
    const qrArea = node('div','qr-area');
    const addQR = (src,key,altKey,className) => {
      const box = node('div','qr-box');
      const img = node('img',className);
      img.src = src;
      img.alt = original[altKey];
      img.dataset.i18nAlt = altKey;
      box.append(img,node('span','qr-lbl',key,original[key]));
      qrArea.append(box);
    };
    addQR('footer-qr.jpg','qr-official','qr-official-alt','');
    addQR('video-qr.png?v=d2204056','qr-video','qr-video-alt','footer-video-qr');
    footer.append(qrArea,
      node('p','','footer-desc',original['footer-desc']),
      node('p','footer-vid','footer-vid-id',original['footer-vid-id']),
      node('p','footer-email',null,'📧 111261008@mail.fgu.edu.tw'),
      node('p','footer-clubs','footer-clubs',original['footer-clubs']));
    mount.replaceWith(footer);
  }
  mountFooter();

  const supported = lang => Object.prototype.hasOwnProperty.call(translations, lang);
  function readLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (supported(saved)) return saved;
    } catch (_) { /* Storage may be blocked; keep the default. */ }
    return DEFAULT_LANG;
  }
  function rememberLanguage(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* Switching still works. */ }
  }

  // Preserve the original about-me text apart from the two approved R4 icons. Its existing keyed
  // text is translated normally; unkeyed text uses a page-specific selector map.
  const aboutSelectors = {
    'bio-name':'#about-me .bio-grid>div:first-child>h3',
    'bio-role':'#about-me .bio-grid>div:first-child>p',
    'bio-1':'#about-me .bio-grid>div:first-child>div>p:nth-child(1)',
    'bio-2':'#about-me .bio-grid>div:first-child>div>p:nth-child(2)',
    'bio-3':'#about-me .bio-grid>div:first-child>div>p:nth-child(3)',
    'bio-4':'#about-me .bio-grid>div:first-child>div>p:nth-child(4)',
    'bio-6':'#about-me .bio-grid>div:first-child>div>p:nth-child(6)',
    'bio-video':'#about-me .bio-grid>div:last-child>p',
    'bio-overseas':'#about-me .bio-grid>div:last-child>div:nth-of-type(2)>span',
    'bio-mainland':'#about-me .bio-grid>div:last-child>div:nth-of-type(3)>span',
    'bio-code':'#about-me .bio-grid>div:last-child>div:nth-of-type(3)>a'
  };
  const originals = new Map();
  const targets = [];
  document.querySelectorAll('[data-i18n]').forEach(el => targets.push([el,el.dataset.i18n]));
  if (document.body.dataset.page === 'about') {
    Object.entries(aboutSelectors).forEach(([key,selector]) => {
      const el = document.querySelector(selector);
      if (el) targets.push([el,key]);
    });
  }
  targets.forEach(([el]) => originals.set(el,el.textContent));
  const frame = document.querySelector('#about-me iframe');
  const frameTitle = frame?.title;
  const buttons = [...document.querySelectorAll('.lang-btn[data-lang]')];

  function applyLanguage(lang) {
    if (!supported(lang)) lang = DEFAULT_LANG;
    const dictionary = {...translations[lang], ...footerTranslations[lang]};
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-ja',lang === 'ja');
    document.body.classList.toggle('lang-en',lang === 'en');
    targets.forEach(([el,key]) => {
      el.textContent = dictionary[key] ?? originals.get(el);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = dictionary[el.dataset.i18nAlt];
    });
    if (frame) frame.title = dictionary['bio-frame'] ?? frameTitle;
    if (document.body.dataset.page === 'about') document.title = dictionary['about-title'];
    buttons.forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-pressed',String(active));
    });
  }

  buttons.forEach(btn => btn.addEventListener('click',() => {
    const lang = btn.dataset.lang;
    if (supported(lang)) { applyLanguage(lang); rememberLanguage(lang); }
  }));
  document.querySelectorAll('[data-current-section]').forEach(btn => {
    btn.addEventListener('click',() => {
      document.getElementById(btn.dataset.currentSection)?.scrollIntoView({block:'start'});
    });
  });
  applyLanguage(readLanguage());
})();
