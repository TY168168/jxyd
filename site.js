/* Shared language state and navigation for all eight published pages. */
(() => {
  'use strict';
  if (document.body.dataset.page === 'home') {
    const legacyRoutes = {
      clubs:'/community.html', 'club-signup':'/community.html',
      linkedin:'/articles.html', articles:'/articles.html', 'official-account':'/articles.html',
      publications:'/research.html',
      videos:'/videos.html', 'youtube-videos':'/videos.html', 'wechat-videos':'/videos.html', 'bilibili-videos':'/videos.html',
      fieldwork:'/fieldwork.html',
      materials:'/resources.html', resources:'/resources.html',
      'about-me':'/about.html'
    };
    const anchor = location.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(legacyRoutes, anchor)) {
      location.replace(legacyRoutes[anchor] + location.hash);
      return;
    }
  }
  const DEFAULT_LANG = 'zh-TW';
  const STORAGE_KEY = 'jxyd-language';
  const translations = {
    'zh-TW': {
      'site-brand':'金仙羊豆','nav-home':'首頁','nav-clubs':'讀書會','nav-articles':'文章','nav-publications':'學術研究成果','nav-videos':'影片','nav-fieldwork':'佛教田野地圖','nav-materials':'學習資源','nav-about':'關於','sec-about':'關於主理人','bio-research':'研究方向：漢傳佛教寺院制度、清規與戒律，並關注佛教思想史與佛典詮釋。','about-title':'金仙羊豆｜關於'
    },
    'zh-CN': {
      'site-brand':'金仙羊豆','nav-home':'首页','nav-clubs':'读书会','nav-articles':'文章','nav-publications':'学术研究成果','nav-videos':'视频','nav-fieldwork':'佛教田野地图','nav-materials':'学习资源','nav-about':'关于','sec-about':'关于主理人','bio-research':'研究方向：汉传佛教寺院制度、清规与戒律，并关注佛教思想史与佛典诠释。','about-title':'金仙羊豆｜关于',
      'bio-name':'姜登云 TY Chiang','bio-role':'佛学研究生・领导力教练・组织文化顾问',
      'bio-1':'从安全帽工地到禅堂案桌，我的生命是一场持续的转化旅程。',
      'bio-2':'职业起点是「建设」——土木工程出身，早年在菲律宾、印尼、马来西亚主持跨国工程项目；后加入喜利得（Hilti）逾十年，从销售前线转至大中华区人才发展。我发现，「建设人」远比「建设楼」更具挑战，也更有意义。',
      'bio-3':'2012年创办道穷企业咨询，担任中欧国际工商学院（CEIBS）领导力教练，服务福特汽车、中国银行等企业高管。然而愈深入教练实践，愈意识到绩效背后有更幽微的力量在运作——那不是工具能触及的，而是人对生命本身的理解。',
      'bio-4':'这份追问，把我带向了佛学。目前于台湾佛光大学从事佛教学研究，系统探究佛教思想与制度的历史脉络。我逐渐看见：佛学的缘起观与管理学的系统思考，在本质上是同一种洞见——万象皆因缘交织，改变必须从根本动机处着手。',
      'bio-6':'这也重塑了我的教练哲学：与其直线追求目标，不如「伴随」客户辨别行为背后的动因。成长常是「进三步、退两步」，里程碑不是终点。在喧嚣的商业世界里，我试图保有一份清明——用文字与读书会，将晦涩的义理还原成现代人能读懂的语言。',
      'bio-video':'自我介绍短视频','bio-overseas':'境外用户｜YouTube 观看','bio-mainland':'境内用户｜百度网盘观看','bio-code':'提取码 tyeg →','bio-frame':'姜登云自我介绍'
    },
    ja: {
      'site-brand':'金仙羊豆','nav-home':'ホーム','nav-clubs':'読書会','nav-articles':'記事','nav-publications':'研究成果','nav-videos':'動画','nav-fieldwork':'フィールドマップ','nav-materials':'学習資料','nav-about':'プロフィール','sec-about':'主宰者について','bio-research':'研究分野：漢伝仏教の寺院制度、清規と戒律、仏教思想史および仏典解釈。','about-title':'金仙羊豆｜プロフィール',
      'bio-name':'姜登雲 TY Chiang','bio-role':'仏教学の大学院生・リーダーシップコーチ・組織文化コンサルタント',
      'bio-1':'ヘルメットをかぶる工事現場から禅堂の机へ。私の人生は絶え間ない変容の旅です。',
      'bio-2':'私のキャリアの出発点は「建設」でした。土木工学を学び、若い頃はフィリピン、インドネシア、マレーシアで国際的な建設プロジェクトを指揮しました。その後、ヒルティ（Hilti）に十年以上勤務し、営業の最前線から中華圏の人材開発へと移りました。「建物を造る」よりも「人を育てる」ほうがはるかに難しく、また意義深いと気づいたのです。',
      'bio-3':'2012年に道窮企業諮詢を設立し、中国欧州国際工商学院（CEIBS）のリーダーシップコーチとして、フォードや中国銀行などの企業幹部を支援してきました。しかし、コーチングの実践を深めるほど、業績の背後により微妙な力が働いていることに気づきました。それはツールで届くものではなく、人が生命そのものをどう理解するかということです。',
      'bio-4':'この問いが私を仏教学へと導きました。現在は台湾の仏光大学で仏教学の研究に携わり、仏教思想と制度の歴史的な文脈を体系的に探究しています。仏教の縁起の見方と経営学のシステム思考は、本質的に同じ洞察であると次第に見えてきました。あらゆる現象は因縁によって織り成され、変化は根本的な動機から始めなければならないのです。',
      'bio-6':'これは私のコーチング哲学も変えました。目標を一直線に追うよりも、クライアントに「伴走」し、行動の背後にある動機を見極めるほうが大切です。成長はしばしば「三歩進んで二歩下がる」もので、マイルストーンは終点ではありません。喧騒に満ちたビジネスの世界で、私は明晰さを保とうとしています。文章と読書会を通じ、難解な教義を現代の人々にも理解できる言葉へと戻すのです。',
      'bio-video':'自己紹介の短い動画','bio-overseas':'中国国外の方｜YouTubeで視聴','bio-mainland':'中国国内の方｜百度網盤で視聴','bio-code':'アクセスコード tyeg →','bio-frame':'姜登雲の自己紹介'
    },
    en: {
      'site-brand':'Jin Xian Yang Dou','nav-home':'Home','nav-clubs':'Study Groups','nav-articles':'Articles','nav-publications':'Academic Research','nav-videos':'Videos','nav-fieldwork':'Fieldwork Map','nav-materials':'Resources','nav-about':'About','sec-about':'About the Founder','bio-research':'Research interests: Chinese Buddhist monastic institutions, monastic regulations and Vinaya, Buddhist intellectual history, and textual interpretation.','about-title':'Jin Xian Yang Dou | About',
      'bio-name':'姜登雲 TY Chiang','bio-role':'Doctoral Student in Buddhist Studies · Leadership Coach · Organizational Culture Consultant',
      'bio-1':'From hard hats on construction sites to desks in meditation halls, my life has been a journey of continual transformation.',
      'bio-2':'My career began in “construction.” With a background in civil engineering, I led multinational engineering projects in the Philippines, Indonesia and Malaysia early in my career. I then spent over a decade at Hilti, moving from frontline sales to talent development in Greater China. I discovered that developing people is far more challenging, and more meaningful, than constructing buildings.',
      'bio-3':'In 2012, I founded Daoqiong Enterprise Consulting and became a leadership coach at China Europe International Business School (CEIBS), serving executives at companies including Ford and Bank of China. Yet the deeper I went into coaching practice, the more I became aware of subtler forces behind performance—something tools cannot reach, namely how people understand life itself.',
      'bio-4':'This inquiry led me to Buddhist studies. I am currently engaged in Buddhist studies research at Fo Guang University in Taiwan, systematically exploring the historical development of Buddhist thought and institutions. I gradually came to see that the Buddhist understanding of dependent origination and systems thinking in management share essentially the same insight: all phenomena are interwoven through causes and conditions, and change must begin with underlying motivations.',
      'bio-6':'This has also reshaped my coaching philosophy: rather than pursuing goals in a straight line, I prefer to accompany clients in discerning the motivations behind their actions. Growth often means “three steps forward, two steps back”; milestones are not the destination. Amid the noise of the business world, I try to preserve clarity—using writing and study groups to render difficult teachings in language that people today can understand.',
      'bio-video':'Short Self-Introduction Video','bio-overseas':'Viewers outside mainland China | Watch on YouTube','bio-mainland':'Mainland China viewers | Watch on Baidu Netdisk','bio-code':'Access code tyeg →','bio-frame':'TY Chiang Self-Introduction'
    }
  };

  // Shared header, navigation and breadcrumb for all eight published pages.
  const siteRoutes = [
    {page:'home',key:'nav-home',href:'/'},
    {page:'community',key:'nav-clubs',href:'/community.html',section:'clubs'},
    {page:'articles',key:'nav-articles',href:'/articles.html',section:'linkedin'},
    {page:'research',key:'nav-publications',href:'/research.html',section:'publications'},
    {page:'videos',key:'nav-videos',href:'/videos.html',section:'videos'},
    {page:'fieldwork',key:'nav-fieldwork',href:'/fieldwork.html',section:'fieldwork'},
    {page:'resources',key:'nav-materials',href:'/resources.html',section:'materials'},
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
    const pageContent = mount.querySelector('[data-page-content]');
    const header = make('header','site-header');
    const brand = make('a','site-brand','site-brand');
    brand.href = '/';
    if (page !== 'home' && current) brand.textContent = dictionary['site-brand'] + '｜' + dictionary[current.key];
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
      const inPage = active && route.section;
      const item = make(inPage ? 'button' : 'a',active ? 'active' : '',route.key);
      if (active) item.setAttribute('aria-current','page');
      if (inPage) {
        item.type = 'button';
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
    // A supplied page-content block replaces the compact brand header; the same language controls and nav are reused.
    const chrome = pageContent ? [langBar,pageContent,nav] : [header,nav];
    if (current?.section) chrome.push(breadcrumb);
    mount.replaceWith(...chrome);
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
    qrArea.id = 'official-account';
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
    addQR('video-qr-code.png','qr-video','qr-video-alt','footer-video-qr');
    footer.append(qrArea,
      node('p','','footer-desc',original['footer-desc']),
      node('p','footer-vid','footer-vid-id',original['footer-vid-id']),
      node('p','footer-email',null,'111261008@mail.fgu.edu.tw'),
      node('p','footer-clubs','footer-clubs',original['footer-clubs']));
    mount.replaceWith(footer);
  }
  mountFooter();

  // Learning resources page translations, including notes and page title.
  const resourceTranslations = {
    "zh-TW": {
      "sec-materials": "學習材料下載",
      "materials-sub": "百度網盤",
      "mat1": "印度佛教史讀書會",
      "mat1-meta": "閱讀材料｜討論問題｜會後短文",
      "mat2": "維摩詰經解經班",
      "mat2-meta": "閱讀材料｜會次記錄",
      "mat3": "讀書會短文合集",
      "mat3-meta": "歷期生成短文｜PDF格式",
      "mat4": "推薦書單",
      "mat4-meta": "印度佛教史・般若思想・佛教發展史",
      "research-title": "原典與典籍檢索",
      "research-desc": "《大智度論》T1509｜CBETA 線上閱讀",
      "sec-resources": "推薦學習資源",
      "resources-sub": "精選外部連結",
      "res1": "B站｜佛學精選視頻",
      "res1-desc": "優質佛學課程與講座合集",
      "res2": "CBETA 漢文佛典",
      "res2-desc": "中華電子佛典協會線上查經",
      "res3": "佛教藝術",
      "res3-desc": "佛像佛畫・寺院・石窟石刻・梵文古跡",
      "art-icon": "藝",
      "art-g1": "佛像・佛畫",
      "art-g2": "寺院",
      "art-g3": "石窟・石刻",
      "art-g4": "梵文古跡（貝葉經・寫本）",
      "art-1-name": "SAT 大正藏圖像DB",
      "art-1-desc": "東京大學｜《大正藏》圖像部全 12 卷，可依尊像檢索（日／英）",
      "art-2-name": "Huntington Archive of Buddhist and Asian Art",
      "art-2-desc": "芝加哥大學｜亞洲各地佛教藝術的實地攝影檔案（英）",
      "art-3-name": "e國寶 e-Museum",
      "art-3-desc": "日本國立文化財機構｜四座國立博物館所藏國寶與重要文化財的高解析影像（中／日／英／韓）",
      "art-4-name": "奈良國立博物館 畫像資料庫",
      "art-4-desc": "奈良國立博物館｜日本佛教美術文化財照片，含曼荼羅與佛畫（日）",
      "art-5-name": "DiGA — Digitization of Gandharan Artefacts",
      "art-5-desc": "德國波鴻魯爾大學｜巴基斯坦斯瓦特河谷出土的犍陀羅佛教雕刻（英）",
      "art-6-name": "Gandhara Connections",
      "art-6-desc": "牛津大學古典藝術研究中心｜犍陀羅藝術研究資源入口（英）",
      "art-7-name": "Dispersed Chinese Art Digitization Project",
      "art-7-desc": "芝加哥大學東亞藝術中心｜北京智化寺、山西廣勝寺等流散文物的數位復原（英）",
      "art-8-name": "響堂山石窟項目 Xiangtangshan Caves Project",
      "art-8-desc": "芝加哥大學東亞藝術中心｜北齊響堂山石窟與流散造像的影像及 3D 模型（英）",
      "art-9-name": "天龍山石窟項目 Tianlongshan Caves Project",
      "art-9-desc": "芝加哥大學東亞藝術中心｜山西天龍山石窟與流散造像的影像及 3D 模型（英／簡中）",
      "art-10-name": "數字敦煌 Digital Dunhuang",
      "art-10-desc": "敦煌研究院｜敦煌石窟數位資源庫與數字藏經洞（中／英）",
      "art-11-name": "International Dunhuang Programme (IDP)",
      "art-11-desc": "大英圖書館等｜各國所藏敦煌與絲路寫本、繪畫、文物（英）",
      "art-12-name": "《雲岡石窟》第三卷（第六洞）",
      "art-12-desc": "京都大學人文科學研究所｜水野清一、長廣敏雄調查報告；全 16 卷可在同站查閱（日／英）",
      "art-13-name": "AIIS Image Collection",
      "art-13-desc": "美國印度研究所・賓州大學圖書館｜印度寺院建築與雕刻攝影，含阿旃陀、埃洛拉石窟（英）",
      "art-14-name": "Cambridge Digital Library — Sanskrit Manuscripts",
      "art-14-desc": "劍橋大學圖書館｜南亞梵文等寫本，含貝葉與樺皮（英）",
      "art-15-name": "Digital Library of Lao Manuscripts",
      "art-15-desc": "寮國國家圖書館｜寮國寺院所藏貝葉寫本影像（英）",
      "art-16-name": "Digital Library of Northern Thai Manuscripts",
      "art-16-desc": "賓州大學・寮國國家圖書館｜泰北蘭納貝葉與紙本寫本影像（英）",
      "art-17-name": "BDRC 佛教數位資源中心（BUDA）",
      "art-17-desc": "Buddhist Digital Resource Center｜藏文典籍為主，兼收梵文、巴利文與東南亞貝葉經掃描（多語）",
      "art-18-name": "京都大學貴重資料數位典藏",
      "art-18-desc": "京都大學圖書館｜藏經書院文庫等佛教古寫本與梵文寫本（日／英）",
      "art-19-name": "Bibliotheca Polyglotta — Thesaurus Literaturae Buddhicae",
      "art-19-desc": "奧斯陸大學｜佛典梵、漢、藏、英逐句對照（英）",
      "art-20-name": "The Schøyen Collection — Buddhism",
      "art-20-desc": "Schøyen 收藏（挪威，私人）｜阿富汗巴米揚所出佛教寫本殘片（英）",
      "res4": "佛教發展史學習資源",
      "res4-desc": "印度・中國・藏傳・日本佛教史",
      "resource-baidu": "↗ 百度網盤（境內外可用）",
      "resource-baidu-code": "↗ 百度網盤（境內外可用）・提取碼 1111",
      "resource-bili-note": "↗ bilibili.com（境內外可用）",
      "resource-art-note": "精選圖像與影音連結",
      "resource-pending": "（連結待更新）",
      "resources-title": "金仙羊豆｜學習資源"
    },
    "zh-CN": {
      "sec-materials": "学习材料下载",
      "materials-sub": "百度网盘",
      "mat1": "印度佛教史读书会",
      "mat1-meta": "阅读材料｜讨论问题｜会后短文",
      "mat2": "维摩诘经解经班",
      "mat2-meta": "阅读材料｜会次记录",
      "mat3": "读书会短文合集",
      "mat3-meta": "历期生成短文｜PDF格式",
      "mat4": "推荐书单",
      "mat4-meta": "印度佛教史・般若思想・佛教发展史",
      "research-title": "原典与典籍检索",
      "research-desc": "《大智度论》T1509｜CBETA 在线阅读",
      "sec-resources": "推荐学习资源",
      "resources-sub": "精选外部链接",
      "res1": "B站｜佛学精选视频",
      "res1-desc": "优质佛学课程与讲座合集",
      "res2": "CBETA 汉文佛典",
      "res2-desc": "中华电子佛典协会线上查经",
      "res3": "佛教艺术",
      "res3-desc": "佛像佛画・寺院・石窟石刻・梵文古迹",
      "art-icon": "艺",
      "art-g1": "佛像・佛画",
      "art-g2": "寺院",
      "art-g3": "石窟・石刻",
      "art-g4": "梵文古迹（贝叶经・写本）",
      "art-1-name": "SAT 大正藏圖像DB",
      "art-1-desc": "东京大学｜《大正藏》图像部全 12 卷，可按尊像检索（日／英）",
      "art-2-name": "Huntington Archive of Buddhist and Asian Art",
      "art-2-desc": "芝加哥大学｜亚洲各地佛教艺术的实地摄影档案（英）",
      "art-3-name": "e國寶 e-Museum",
      "art-3-desc": "日本国立文化财机构｜四座国立博物馆所藏国宝与重要文化财的高清图像（中／日／英／韩）",
      "art-4-name": "奈良国立博物馆 画像数据库",
      "art-4-desc": "奈良国立博物馆｜日本佛教美术文化财照片，含曼荼罗与佛画（日）",
      "art-5-name": "DiGA — Digitization of Gandharan Artefacts",
      "art-5-desc": "德国波鸿鲁尔大学｜巴基斯坦斯瓦特河谷出土的犍陀罗佛教雕刻（英）",
      "art-6-name": "Gandhara Connections",
      "art-6-desc": "牛津大学古典艺术研究中心｜犍陀罗艺术研究资源入口（英）",
      "art-7-name": "Dispersed Chinese Art Digitization Project",
      "art-7-desc": "芝加哥大学东亚艺术中心｜北京智化寺、山西广胜寺等流散文物的数字复原（英）",
      "art-8-name": "響堂山石窟項目 Xiangtangshan Caves Project",
      "art-8-desc": "芝加哥大学东亚艺术中心｜北齐响堂山石窟与流散造像的图像及 3D 模型（英）",
      "art-9-name": "天龍山石窟項目 Tianlongshan Caves Project",
      "art-9-desc": "芝加哥大学东亚艺术中心｜山西天龙山石窟与流散造像的图像及 3D 模型（英／简中）",
      "art-10-name": "數字敦煌 Digital Dunhuang",
      "art-10-desc": "敦煌研究院｜敦煌石窟数字资源库与数字藏经洞（中／英）",
      "art-11-name": "International Dunhuang Programme (IDP)",
      "art-11-desc": "大英图书馆等｜各国所藏敦煌与丝路写本、绘画、文物（英）",
      "art-12-name": "《云冈石窟》第三卷（第六洞）",
      "art-12-desc": "京都大学人文科学研究所｜水野清一、长广敏雄调查报告；全 16 卷可在同站查阅（日／英）",
      "art-13-name": "AIIS Image Collection",
      "art-13-desc": "美国印度研究所・宾夕法尼亚大学图书馆｜印度寺院建筑与雕刻摄影，含阿旃陀、埃洛拉石窟（英）",
      "art-14-name": "Cambridge Digital Library — Sanskrit Manuscripts",
      "art-14-desc": "剑桥大学图书馆｜南亚梵文等写本，含贝叶与桦皮（英）",
      "art-15-name": "Digital Library of Lao Manuscripts",
      "art-15-desc": "老挝国家图书馆｜老挝寺院所藏贝叶写本图像（英）",
      "art-16-name": "Digital Library of Northern Thai Manuscripts",
      "art-16-desc": "宾夕法尼亚大学・老挝国家图书馆｜泰北兰纳贝叶与纸本写本图像（英）",
      "art-17-name": "BDRC 佛教数字资源中心（BUDA）",
      "art-17-desc": "Buddhist Digital Resource Center｜以藏文典籍为主，兼收梵文、巴利文与东南亚贝叶经扫描（多语）",
      "art-18-name": "京都大学贵重资料数字典藏",
      "art-18-desc": "京都大学图书馆｜藏经书院文库等佛教古写本与梵文写本（日／英）",
      "art-19-name": "Bibliotheca Polyglotta — Thesaurus Literaturae Buddhicae",
      "art-19-desc": "奥斯陆大学｜佛典梵、汉、藏、英逐句对照（英）",
      "art-20-name": "The Schøyen Collection — Buddhism",
      "art-20-desc": "Schøyen 收藏（挪威，私人）｜阿富汗巴米扬所出佛教写本残片（英）",
      "res4": "佛教发展史学习资源",
      "res4-desc": "印度・中国・藏传・日本佛教史",
      "resource-baidu": "↗ 百度网盘（境内外可用）",
      "resource-baidu-code": "↗ 百度网盘（境内外可用）・提取码 1111",
      "resource-bili-note": "↗ bilibili.com（境内外可用）",
      "resource-art-note": "精选图像与影音链接",
      "resource-pending": "（链接待更新）",
      "resources-title": "金仙羊豆｜学习资源"
    },
    "ja": {
      "sec-materials": "学習資料ダウンロード",
      "materials-sub": "百度網盤",
      "mat1": "インド仏教史読書会",
      "mat1-meta": "読書資料｜討論テーマ｜読後レポート",
      "mat2": "維摩経 解経クラス",
      "mat2-meta": "読書資料｜各回記録",
      "mat3": "読書会レポート集",
      "mat3-meta": "各期生成レポート｜PDF形式",
      "mat4": "推薦図書リスト",
      "mat4-meta": "インド仏教史・般若思想・アビダルマ",
      "research-title": "原典・文献検索",
      "research-desc": "『大智度論』T1509｜CBETA オンライン閲覧",
      "sec-resources": "おすすめ学習リソース",
      "resources-sub": "厳選外部リンク",
      "res1": "Bilibili｜仏教動画精選",
      "res1-desc": "優良な仏教講座・講義集",
      "res2": "CBETA 漢文仏典",
      "res2-desc": "中華電子仏典協会オンライン検索",
      "res3": "仏教美術",
      "res3-desc": "仏像・仏画・寺院・石窟・碑刻",
      "art-icon": "藝",
      "art-g1": "仏像・仏画",
      "art-g2": "寺院",
      "art-g3": "石窟・石刻",
      "art-g4": "梵文写本（貝葉経・写本）",
      "art-1-name": "SAT 大正藏圖像DB",
      "art-1-desc": "東京大学｜『大正蔵』図像部全12巻、尊像から検索可（日・英）",
      "art-2-name": "Huntington Archive of Buddhist and Asian Art",
      "art-2-desc": "シカゴ大学｜アジア各地の仏教美術の現地撮影アーカイブ（英）",
      "art-3-name": "e國寶 e-Museum",
      "art-3-desc": "国立文化財機構｜国立博物館4館所蔵の国宝・重要文化財の高精細画像（日・英・中・韓）",
      "art-4-name": "奈良国立博物館 画像データベース",
      "art-4-desc": "奈良国立博物館｜仏教美術を中心とする文化財写真、曼荼羅・仏画を含む（日）",
      "art-5-name": "DiGA — Digitization of Gandharan Artefacts",
      "art-5-desc": "ルール大学ボーフム｜パキスタン・スワート渓谷出土のガンダーラ仏教彫刻（英）",
      "art-6-name": "Gandhara Connections",
      "art-6-desc": "オックスフォード大学古典美術研究センター｜ガンダーラ美術研究のリソース集（英）",
      "art-7-name": "Dispersed Chinese Art Digitization Project",
      "art-7-desc": "シカゴ大学東アジア美術センター｜北京智化寺・山西広勝寺などの流出文物のデジタル復元（英）",
      "art-8-name": "響堂山石窟項目 Xiangtangshan Caves Project",
      "art-8-desc": "シカゴ大学東アジア美術センター｜北斉・響堂山石窟と流出彫像の画像・3Dモデル（英）",
      "art-9-name": "天龍山石窟項目 Tianlongshan Caves Project",
      "art-9-desc": "シカゴ大学東アジア美術センター｜山西・天龍山石窟と流出彫像の画像・3Dモデル（英・中）",
      "art-10-name": "數字敦煌 Digital Dunhuang",
      "art-10-desc": "敦煌研究院｜敦煌石窟のデジタル資源庫と「数字蔵経洞」（中・英）",
      "art-11-name": "International Dunhuang Programme (IDP)",
      "art-11-desc": "大英図書館ほか｜各国所蔵の敦煌・シルクロード写本・絵画・文物（英）",
      "art-12-name": "『雲岡石窟』第三巻（第六洞）",
      "art-12-desc": "京都大学人文科学研究所｜水野清一・長廣敏雄による調査報告。全16巻を同サイトで閲覧可（日・英）",
      "art-13-name": "AIIS Image Collection",
      "art-13-desc": "米国インド研究所・ペンシルベニア大学図書館｜インド寺院建築・彫刻の写真、アジャンター・エローラ石窟を含む（英）",
      "art-14-name": "Cambridge Digital Library — Sanskrit Manuscripts",
      "art-14-desc": "ケンブリッジ大学図書館｜南アジアのサンスクリット語等の写本、貝葉・樺皮を含む（英）",
      "art-15-name": "Digital Library of Lao Manuscripts",
      "art-15-desc": "ラオス国立図書館｜ラオスの寺院に伝わる貝葉写本の画像（英）",
      "art-16-name": "Digital Library of Northern Thai Manuscripts",
      "art-16-desc": "ペンシルベニア大学・ラオス国立図書館｜北タイ（ラーンナー）の貝葉・紙写本の画像（英）",
      "art-17-name": "BDRC — Buddhist Digital Archives (BUDA)",
      "art-17-desc": "Buddhist Digital Resource Center｜チベット語典籍を中心に、サンスクリット語・パーリ語・東南アジア貝葉経の画像も収録（多言語）",
      "art-18-name": "京都大学貴重資料デジタルアーカイブ",
      "art-18-desc": "京都大学図書館機構｜蔵経書院文庫などの仏教古写本・サンスクリット写本（日・英）",
      "art-19-name": "Bibliotheca Polyglotta — Thesaurus Literaturae Buddhicae",
      "art-19-desc": "オスロ大学｜仏典の梵・漢・蔵・英の逐文対照（英）",
      "art-20-name": "The Schøyen Collection — Buddhism",
      "art-20-desc": "ショイエン・コレクション（ノルウェー、個人蔵）｜アフガニスタン・バーミヤーン出土の仏教写本断簡（英）",
      "res4": "仏教史学習リソース",
      "res4-desc": "インド・中国・チベット・日本の仏教史",
      "resource-baidu": "↗ 百度網盤（中国国内外で利用可）",
      "resource-baidu-code": "↗ 百度網盤（中国国内外で利用可）・アクセスコード 1111",
      "resource-bili-note": "↗ bilibili.com（中国国内外で利用可）",
      "resource-art-note": "厳選画像・映像リンク",
      "resource-pending": "（リンク更新待ち）",
      "resources-title": "金仙羊豆｜学習資料"
    },
    "en": {
      "sec-materials": "Study Materials",
      "materials-sub": "Baidu Netdisk",
      "mat1": "Indian Buddhism History Club",
      "mat1-meta": "Reading Materials｜Discussion Questions｜Session Essays",
      "mat2": "Vimalakirti Sutra Study Class",
      "mat2-meta": "Reading materials｜Session records",
      "mat3": "Essay Collection",
      "mat3-meta": "Session essays in PDF format",
      "mat4": "Recommended Reading List",
      "mat4-meta": "Indian Buddhism · Prajnaparamita · Abhidharma",
      "research-title": "Primary Texts and Research",
      "research-desc": "Mahāprajñāpāramitāśāstra T1509 | CBETA",
      "sec-resources": "Recommended Resources",
      "resources-sub": "Curated External Links",
      "res1": "Bilibili｜Buddhist Videos",
      "res1-desc": "Quality lectures and courses on Buddhism",
      "res2": "CBETA Chinese Buddhist Canon",
      "res2-desc": "Online Tripitaka database (Chinese)",
      "res3": "Buddhist Art",
      "res3-desc": "Buddhist sculpture and paintings, temples, caves, and inscriptions",
      "art-icon": "Art",
      "art-g1": "Buddhist Images & Paintings",
      "art-g2": "Temples",
      "art-g3": "Cave Temples & Stone Carvings",
      "art-g4": "Sanskrit & Palm-leaf Manuscripts",
      "art-1-name": "SAT 大正藏圖像DB",
      "art-1-desc": "University of Tokyo｜All 12 iconography volumes of the Taishō canon, searchable by deity (JA/EN)",
      "art-2-name": "Huntington Archive of Buddhist and Asian Art",
      "art-2-desc": "University of Chicago｜Field photography of Buddhist art across Asia (EN)",
      "art-3-name": "e國寶 e-Museum",
      "art-3-desc": "National Institutes for Cultural Heritage, Japan｜High-resolution images of National Treasures and Important Cultural Properties (JA/EN/ZH/KO)",
      "art-4-name": "Nara National Museum Image Database",
      "art-4-desc": "Nara National Museum｜Photographs of Buddhist art in Japan, including mandalas and paintings (JA)",
      "art-5-name": "DiGA — Digitization of Gandharan Artefacts",
      "art-5-desc": "Ruhr University Bochum｜Gandharan Buddhist sculptures excavated in the Swat valley, Pakistan (EN)",
      "art-6-name": "Gandhara Connections",
      "art-6-desc": "Classical Art Research Centre, University of Oxford｜Resource hub for the study of Gandharan art (EN)",
      "art-7-name": "Dispersed Chinese Art Digitization Project",
      "art-7-desc": "Center for the Art of East Asia, University of Chicago｜Digital reconstruction of dispersed art from Zhihua Temple, Guangsheng Temple and other sites (EN)",
      "art-8-name": "響堂山石窟項目 Xiangtangshan Caves Project",
      "art-8-desc": "Center for the Art of East Asia, University of Chicago｜Images and 3D models of the Northern Qi caves and their dispersed sculptures (EN)",
      "art-9-name": "天龍山石窟項目 Tianlongshan Caves Project",
      "art-9-desc": "Center for the Art of East Asia, University of Chicago｜Images and 3D models of the Tianlongshan caves and their dispersed sculptures (EN/ZH)",
      "art-10-name": "數字敦煌 Digital Dunhuang",
      "art-10-desc": "Dunhuang Academy｜Digital resource library of the Dunhuang caves and the Digital Library Cave (ZH/EN)",
      "art-11-name": "International Dunhuang Programme (IDP)",
      "art-11-desc": "British Library and partners｜Manuscripts, paintings and artefacts from Dunhuang and the Eastern Silk Roads (EN)",
      "art-12-name": "Yun-kang, Vol. III (Cave 6)",
      "art-12-desc": "Institute for Research in Humanities, Kyoto University｜Survey report by Mizuno Seiichi and Nagahiro Toshio; all 16 volumes are on the same site (JA/EN)",
      "art-13-name": "AIIS Image Collection",
      "art-13-desc": "American Institute of Indian Studies / Penn Libraries｜Photographs of Indian temple architecture and sculpture, including the Ajanta and Ellora caves (EN)",
      "art-14-name": "Cambridge Digital Library — Sanskrit Manuscripts",
      "art-14-desc": "Cambridge University Library｜South Asian manuscripts in Sanskrit and other languages, on palm leaf and birch bark (EN)",
      "art-15-name": "Digital Library of Lao Manuscripts",
      "art-15-desc": "National Library of Laos｜Images of palm-leaf manuscripts from monasteries in Laos (EN)",
      "art-16-name": "Digital Library of Northern Thai Manuscripts",
      "art-16-desc": "University of Pennsylvania / National Library of Laos｜Images of Lanna palm-leaf and paper manuscripts from northern Thailand (EN)",
      "art-17-name": "BDRC — Buddhist Digital Archives (BUDA)",
      "art-17-desc": "Buddhist Digital Resource Center｜Mainly Tibetan texts, with Sanskrit, Pali and Southeast Asian palm-leaf scans (multilingual)",
      "art-18-name": "Kyoto University Rare Materials Digital Archive",
      "art-18-desc": "Kyoto University Library｜Buddhist manuscripts including the Zōkyō Shoin collection and Sanskrit manuscripts (JA/EN)",
      "art-19-name": "Bibliotheca Polyglotta — Thesaurus Literaturae Buddhicae",
      "art-19-desc": "University of Oslo｜Buddhist texts aligned sentence by sentence in Sanskrit, Chinese, Tibetan and English (EN)",
      "art-20-name": "The Schøyen Collection — Buddhism",
      "art-20-desc": "The Schøyen Collection (Norway, private)｜Buddhist manuscript fragments from Bamiyan, Afghanistan (EN)",
      "res4": "Buddhist History Resources",
      "res4-desc": "Indian, Chinese, Tibetan and Japanese Buddhism",
      "resource-baidu": "↗ Baidu Netdisk (available inside and outside mainland China)",
      "resource-baidu-code": "↗ Baidu Netdisk (available inside and outside mainland China) · Access code 1111",
      "resource-bili-note": "↗ bilibili.com (available inside and outside mainland China)",
      "resource-art-note": "Curated image and audiovisual links",
      "resource-pending": "(Link pending update)",
      "resources-title": "Jin Xian Yang Dou | Resources"
    }
  };

  // Research page labels are separate from the shared navigation (including nav-publications).
  const researchTranslations = {
    "zh-TW": {
      "nav-publications": "學術研究成果",
      "pub-verified": "已核實公開紀錄",
      "pub-type0": "研討會發表",
      "pub-source0": "發表會報導 ↗",
      "pub-type1": "會議研究計畫",
      "pub-source1": "會議手冊 ↗",
      "pub-type2": "共同編寫著作",
      "pub-source2": "出版社資訊 ↗",
      "pub-disclaimer": "目前僅列可查證的公開發表與出版紀錄；未經確認的全文、未發表稿件不公開。",
      "research-page-title": "金仙羊豆｜學術研究成果"
    },
    "zh-CN": {
      "nav-publications": "学术研究成果",
      "pub-verified": "已核实公开记录",
      "pub-type0": "研讨会发表",
      "pub-source0": "发表会报道 ↗",
      "pub-type1": "会议研究计划",
      "pub-source1": "会议手册 ↗",
      "pub-type2": "共同编写著作",
      "pub-source2": "出版社信息 ↗",
      "pub-disclaimer": "目前仅列可查证的公开发表与出版记录；未经确认的全文、未发表稿件不公开。",
      "research-page-title": "金仙羊豆｜学术研究成果"
    },
    "en": {
      "nav-publications": "Academic Research",
      "pub-verified": "Verified public records",
      "pub-type0": "Conference presentation",
      "pub-source0": "Conference report ↗",
      "pub-type1": "Conference research proposal",
      "pub-source1": "Conference programme ↗",
      "pub-type2": "Co-authored compilation",
      "pub-source2": "Publisher information ↗",
      "pub-disclaimer": "Only verifiable public publication and presentation records are listed. Unapproved full texts and unpublished drafts are not displayed.",
      "research-page-title": "Jin Xian Yang Dou | Academic Research"
    },
    "ja": {
      "nav-publications": "学術研究成果",
      "pub-verified": "確認済み公開記録",
      "pub-type0": "研究発表",
      "pub-source0": "発表会報告 ↗",
      "pub-type1": "会議研究計画",
      "pub-source1": "会議資料 ↗",
      "pub-type2": "共同編纂",
      "pub-source2": "出版社情報 ↗",
      "pub-disclaimer": "公開記録のみ掲載。未確認の全文・未発表原稿は公開しません。",
      "research-page-title": "金仙羊豆｜研究成果"
    }
  };

  const communityTranslations = {
    "zh-TW": {
      "sec-clubs": "讀書會",
      "clubs-count": "3 個讀書會",
      "club1-tag": "第二輪進行中",
      "club1-name": "印度佛教史讀書會",
      "club1-desc": "2026 年 7 月起進入第二輪，雙週線上共讀平川彰《印度佛教史》，成員輪流領讀。系統梳理從原始佛教到大乘興起的歷史脈絡，探討部派分裂與佛陀觀的演變。",
      "online": "線上進行中",
      "download-materials": "下載本期材料 →",
      "club-active": "進行中",
      "club2-name": "維摩詰經解經班",
      "club2-desc": "2026 年 9 月 9 日開辦，雙週一次線上共讀。以鳩摩羅什譯本為底，演培法師《講記》為主要參考；成員認領品目、逐段解經，會後整理白話說明。",
      "club2-note": "雙週一次｜線上形式｜境內外皆可參加",
      "club-signup-link": "掃碼報名 →",
      "club3-name": "《大智度論》共讀",
      "club3-desc": "2026 年 9 月起，從《大智度論》出發，與《摩訶般若波羅蜜經》對讀，逐段探討文義、論證、空義與菩薩道。",
      "club3-source": "CBETA 原典（T1509）",
      "signup": "報名方式：微信視頻號「金仙羊豆」留言即可",
      "signup-qr-note": "掃碼關注視頻號 · 留言報名",
      "community-page-title": "金仙羊豆｜讀書會"
    },
    "zh-CN": {
      "sec-clubs": "读书会",
      "clubs-count": "3 个读书会",
      "club1-tag": "第二轮进行中",
      "club1-name": "印度佛教史读书会",
      "club1-desc": "2026 年 7 月起进入第二轮，双周线上共读平川彰《印度佛教史》，成员轮流领读。系统梳理从原始佛教到大乘兴起的历史脉络，探讨部派分裂与佛陀观的演变。",
      "online": "线上进行中",
      "download-materials": "下载本期材料 →",
      "club-active": "进行中",
      "club2-name": "维摩诘经解经班",
      "club2-desc": "2026 年 9 月 9 日开办，双周一次线上共读。以鸠摩罗什译本为底，演培法师《讲记》为主要参考；成员认领品目、逐段解经，会后整理白话说明。",
      "club2-note": "双周一次｜线上形式｜境内外皆可参加",
      "club-signup-link": "扫码报名 →",
      "club3-name": "《大智度论》共读",
      "club3-desc": "2026 年 9 月起，从《大智度论》出发，与《摩诃般若波罗蜜经》对读，逐段探讨文义、论证、空义与菩萨道。",
      "club3-source": "CBETA 原典（T1509）",
      "signup": "报名方式：微信视频号「金仙羊豆」留言即可",
      "signup-qr-note": "扫码关注视频号 · 留言报名",
      "community-page-title": "金仙羊豆｜读书会"
    },
    "ja": {
      "sec-clubs": "読書会",
      "clubs-count": "3つの読書会",
      "club1-tag": "第2期開催中",
      "club1-name": "インド仏教史読書会",
      "club1-desc": "2026年7月より第2期。隔週オンラインで平川彰『インド仏教史』を輪読し、メンバーが交代で導読を担当。原始仏教から大乗成立までの歴史的脈絡を体系的に整理します。",
      "online": "オンライン開催中",
      "download-materials": "今期の資料をダウンロード →",
      "club-active": "開催中",
      "club2-name": "維摩経 解経クラス",
      "club2-desc": "2026年9月9日開講、隔週オンライン。鳩摩羅什訳を底本とし、演培法師『講記』を主要参考書として、メンバーが章を分担し逐段解読、会後に現代語による説明をまとめます。",
      "club2-note": "隔週開催｜オンライン形式｜国内外参加可",
      "club-signup-link": "QRコードで申込 →",
      "club3-name": "『大智度論』輪読会",
      "club3-desc": "2026年9月から『大智度論』と『摩訶般若波羅蜜経』を対読し、文意、論証、空の思想、菩薩道を学びます。",
      "club3-source": "CBETA 原典（T1509）",
      "signup": "参加申込：WeChat動画チャンネル「金仙羊豆」へメッセージ",
      "signup-qr-note": "QRコードで動画チャンネルをフォローし、メッセージで申込",
      "community-page-title": "金仙羊豆｜読書会"
    },
    "en": {
      "sec-clubs": "Study Groups",
      "clubs-count": "3 Study Groups",
      "club1-tag": "Round 2 in Progress",
      "club1-name": "History of Indian Buddhism",
      "club1-desc": "Round 2 since July 2026: a biweekly online reading of Hirakawa Akira's History of Indian Buddhism, with members taking turns to lead. A systematic survey from early Buddhism to the rise of Mahayana, covering sectarian divisions and evolving views of the Buddha.",
      "online": "Online Session",
      "download-materials": "Download This Session →",
      "club-active": "Active",
      "club2-name": "Vimalakirti Sutra Study Class",
      "club2-desc": "Launched 9 Sept 2026, biweekly online. Based on Kumarajiva's translation with Ven. Yanpei's commentary as the main reference; members claim chapters, read passage by passage, and compile plain-language notes after each session.",
      "club2-note": "Biweekly｜Online｜Open to all regions",
      "club-signup-link": "Scan to register →",
      "club3-name": "Mahāprajñāpāramitāśāstra Reading Group",
      "club3-desc": "Since September 2026, reading the Mahāprajñāpāramitāśāstra alongside the Larger Prajñāpāramitā Sūtra, examining textual meaning, argumentation, emptiness, and the bodhisattva path.",
      "club3-source": "CBETA source text (T1509)",
      "signup": "To join: leave a message on the WeChat Video Channel \"金仙羊豆\"",
      "signup-qr-note": "Scan to follow the Video Channel, then message to register",
      "community-page-title": "Jin Xian Yang Dou | Study Groups"
    }
  };

  const articlesTranslations = {
    "zh-TW": {
      "nav-linkedin": "LinkedIn 文章",
      "pub-date": "按發表日期",
      "pub-profile": "領導力、教練與佛學｜LinkedIn 個人頁",
      "pub-read": "閱讀原文 ↗",
      "linkedin-archive": "較早文章（48 篇）",
      "pub-more": "前往 LinkedIn 個人頁瀏覽更多文章 →",
      "wechat-article-title": "微信公眾號｜原創文章",
      "view-all-articles": "掃碼關注微信公眾號，閱讀更多文章 →",
      "article-more": "查看更多文章",
      "articles-page-title": "金仙羊豆｜文章"
    },
    "zh-CN": {
      "nav-linkedin": "LinkedIn 文章",
      "pub-date": "按发表日期",
      "pub-profile": "领导力、教练与佛学｜LinkedIn 个人页",
      "pub-read": "阅读原文 ↗",
      "linkedin-archive": "较早文章（48 篇）",
      "pub-more": "前往 LinkedIn 个人页浏览更多文章 →",
      "wechat-article-title": "微信公众号｜原创文章",
      "view-all-articles": "扫码关注微信公众号，阅读更多文章 →",
      "article-more": "查看更多文章",
      "articles-page-title": "金仙羊豆｜文章"
    },
    "ja": {
      "nav-linkedin": "LinkedIn 記事",
      "pub-date": "発表日順",
      "pub-profile": "リーダーシップ・コーチング・仏教学｜プロフィール",
      "pub-read": "原文を読む ↗",
      "linkedin-archive": "過去の記事（48 件）",
      "pub-more": "LinkedInで他の記事を読む →",
      "wechat-article-title": "WeChat公式｜オリジナル記事",
      "view-all-articles": "WeChat公式アカウントをフォローして記事を読む →",
      "article-more": "他の記事を見る",
      "articles-page-title": "金仙羊豆｜記事"
    },
    "en": {
      "nav-linkedin": "LinkedIn Articles",
      "pub-date": "By publication date",
      "pub-profile": "Leadership, coaching & Buddhism | LinkedIn profile",
      "pub-read": "Read article ↗",
      "linkedin-archive": "Earlier articles (48)",
      "pub-more": "Browse more articles on LinkedIn →",
      "wechat-article-title": "WeChat Official | Original Articles",
      "view-all-articles": "Scan to follow our WeChat official account and read more →",
      "article-more": "More articles",
      "articles-page-title": "Jin Xian Yang Dou | Articles"
    }
  };

  // Main content uses its own page dictionary; shared chrome keeps its approved vocabulary.
  const videosTranslations = {
    "zh-TW": {
      "sec-videos": "影片",
      "vid-series": "系列：漢傳佛教史｜唯識系列｜寺院與石窟｜印度佛教發展史",
      "youtube-highlights": "YouTube｜佛學影片精選",
      "youtube-playlist": "唯識思想｜完整播放清單 →",
      "youtube-playlist-indian": "印度佛教史｜完整播放清單 →",
      "youtube-playlist-chinese": "漢傳佛教史｜完整播放清單 →",
      "youtube-playlist-temples": "寺院與石窟／石刻｜完整播放清單 →",
      "youtube-channel": "前往 TY Chiang 的 YouTube 頻道 →",
      "wechat-highlights": "微信視頻號精選",
      "video-note": "視頻號連結只能在微信App內打開。請在手機微信搜尋「金仙羊豆」或掃描下方二維碼，直接在視頻號觀看。",
      "scan-watch": "掃碼觀看",
      "bilibili-title": "B站｜佛學影片",
      "bili-more": "查看其餘 13 部影片",
      "bilibili-channel": "前往金仙羊豆 B站主頁 →",
      "catalog-more": "查看更多影片",
      "platform-channels": "微信視頻號",
      "platform-wechat": "微信公眾號",
      "wc-title": "在微信中觀看",
      "wc-desc": "視頻號只能在微信App內觀看。\n請掃描二維碼關注「金仙羊豆」視頻號，或在微信搜尋「金仙羊豆」。",
      "wc-close": "關閉",
      "videos-page-title": "金仙羊豆｜影片"
    },
    "zh-CN": {
      "sec-videos": "视频",
      "vid-series": "系列：汉传佛教史｜唯识系列｜寺院与石窟｜印度佛教发展史",
      "youtube-highlights": "YouTube｜佛学视频精选",
      "youtube-playlist": "唯识思想｜完整播放列表 →",
      "youtube-playlist-indian": "印度佛教史｜完整播放列表 →",
      "youtube-playlist-chinese": "汉传佛教史｜完整播放列表 →",
      "youtube-playlist-temples": "寺院与石窟／石刻｜完整播放列表 →",
      "youtube-channel": "前往 TY Chiang 的 YouTube 频道 →",
      "wechat-highlights": "微信视频号精选",
      "video-note": "视频号链接只能在微信App内打开。请在手机微信搜索「金仙羊豆」或扫描下方二维码，直接在视频号观看。",
      "scan-watch": "扫码观看",
      "bilibili-title": "B站｜佛学视频",
      "bili-more": "查看其余 13 部视频",
      "bilibili-channel": "前往金仙羊豆 B站主页 →",
      "catalog-more": "查看更多影片",
      "platform-channels": "微信视频号",
      "platform-wechat": "微信公众号",
      "wc-title": "在微信中观看",
      "wc-desc": "视频号只能在微信App内观看。\n请扫描二维码关注「金仙羊豆」视频号，或在微信搜索「金仙羊豆」。",
      "wc-close": "关闭",
      "videos-page-title": "金仙羊豆｜视频"
    },
    "ja": {
      "sec-videos": "動画",
      "vid-series": "シリーズ：漢伝仏教史｜唯識シリーズ｜寺院と石窟｜インド仏教発展史",
      "youtube-highlights": "YouTube｜仏教動画特選",
      "youtube-playlist": "唯識思想｜再生リスト →",
      "youtube-playlist-indian": "インド仏教史｜再生リスト →",
      "youtube-playlist-chinese": "漢伝仏教史｜再生リスト →",
      "youtube-playlist-temples": "寺院と石窟・石刻｜再生リスト →",
      "youtube-channel": "TY Chiang の YouTube チャンネルへ →",
      "wechat-highlights": "WeChat動画チャンネル特選",
      "video-note": "動画はWeChatアプリ内でのみ視聴可能です。WeChatで「金仙羊豆」を検索するか、QRコードをスキャンしてください。",
      "scan-watch": "QRコードで視聴",
      "bilibili-title": "Bilibili｜仏教動画",
      "bili-more": "残り13本の動画を見る",
      "bilibili-channel": "金仙羊豆のBilibiliページへ →",
      "catalog-more": "もっと見る",
      "platform-channels": "WeChat動画",
      "platform-wechat": "WeChat公式",
      "wc-title": "WeChatで視聴",
      "wc-desc": "動画チャンネルはWeChatアプリ内でのみ視聴可能です。\nQRコードをスキャンして「金仙羊豆」をフォローしてください。",
      "wc-close": "閉じる",
      "videos-page-title": "金仙羊豆｜動画"
    },
    "en": {
      "sec-videos": "Videos",
      "vid-series": "Series: Chinese Buddhist History｜Yogacara Series｜Temples and Grottoes｜Development of Indian Buddhism",
      "youtube-highlights": "YouTube | Buddhist Video Highlights",
      "youtube-playlist": "Yogācāra Thought | Playlist →",
      "youtube-playlist-indian": "History of Indian Buddhism | Playlist →",
      "youtube-playlist-chinese": "Chinese Buddhist History | Playlist →",
      "youtube-playlist-temples": "Temples, Grottoes and Stone Carvings | Playlist →",
      "youtube-channel": "Visit TY Chiang’s YouTube channel →",
      "wechat-highlights": "WeChat Video Channel Highlights",
      "video-note": "Video Channel links can only be opened within the WeChat app. Search \"金仙羊豆\" on WeChat or scan the QR code below.",
      "scan-watch": "Scan to watch",
      "bilibili-title": "Bilibili | Buddhist Videos",
      "bili-more": "View 13 more videos",
      "bilibili-channel": "Visit Jin Xian Yang Dou on Bilibili →",
      "catalog-more": "More videos",
      "platform-channels": "WeChat Video Channel",
      "platform-wechat": "WeChat Official",
      "wc-title": "Watch on WeChat",
      "wc-desc": "Video Channel is only accessible within WeChat.\nScan the QR code or search \"金仙羊豆\" on WeChat.",
      "wc-close": "Close",
      "videos-page-title": "Jin Xian Yang Dou | Videos"
    }
  };
  const homeTranslations = {
    "zh-TW": {
      "tagline": "以文字探問，以讀書會共修",
      "stat-articles": "原創文章",
      "stat-videos": "短視頻",
      "stat-clubs": "讀書會",
      "stat-followers": "關注者",
      "site-brand": "金仙羊豆",
      "nav-clubs": "讀書會",
      "nav-articles": "文章",
      "nav-publications": "學術研究成果",
      "nav-videos": "影片",
      "nav-fieldwork": "佛教田野地圖",
      "nav-materials": "學習資源",
      "sec-about": "關於主理人",
      "bio-name": "姜登雲 TY Chiang",
      "bio-role": "佛學研究生・領導力教練・組織文化顧問",
      "club1-name": "印度佛教史讀書會",
      "club2-name": "維摩詰經解經班",
      "club3-name": "《大智度論》共讀",
      "nav-linkedin": "LinkedIn 文章",
      "wechat-article-title": "微信公眾號｜原創文章",
      "sec-materials": "學習材料下載",
      "sec-resources": "推薦學習資源",
      "home-series-1": "漢傳佛教史",
      "home-series-2": "唯識系列",
      "home-series-3": "寺院與石窟",
      "home-series-4": "印度佛教發展史",
      "home-start": "從這裡開始",
      "home-note": "七個欄目，各自一頁",
      "home-clubs-desc": "三個線上共讀班進行中，雙週一次。",
      "home-clubs-link": "進入讀書會 →",
      "home-articles-desc": "領導力與佛學的長文寫作。",
      "home-articles-link": "進入文章 →",
      "home-research-desc": "已核實的公開發表與出版紀錄。",
      "home-research-link": "進入學術研究成果 →",
      "home-videos-desc": "微信視頻號、B站、YouTube 三個平台。",
      "home-videos-link": "進入影片 →",
      "home-fieldwork-desc": "走訪過的寺院與石窟，在地圖上逐點查看。",
      "home-fieldwork-1": "佛教寺院",
      "home-fieldwork-2": "石窟石刻",
      "home-fieldwork-3": "博物館與文化遺址",
      "home-fieldwork-link": "進入田野地圖 →",
      "home-resources-desc": "讀書會講義與延伸閱讀，一處找齊。",
      "home-resources-link": "進入學習資源 →",
      "home-about-link": "認識主理人 →"
    },
    "zh-CN": {
      "tagline": "以文字探问，以读书会共修",
      "stat-articles": "原创文章",
      "stat-videos": "短视频",
      "stat-clubs": "读书会",
      "stat-followers": "关注者",
      "site-brand": "金仙羊豆",
      "nav-clubs": "读书会",
      "nav-articles": "文章",
      "nav-publications": "学术研究成果",
      "nav-videos": "视频",
      "nav-fieldwork": "佛教田野地图",
      "nav-materials": "学习资源",
      "sec-about": "关于主理人",
      "bio-name": "姜登云 TY Chiang",
      "bio-role": "佛学研究生・领导力教练・组织文化顾问",
      "club1-name": "印度佛教史读书会",
      "club2-name": "维摩诘经解经班",
      "club3-name": "《大智度论》共读",
      "nav-linkedin": "LinkedIn 文章",
      "wechat-article-title": "微信公众号｜原创文章",
      "sec-materials": "学习材料下载",
      "sec-resources": "推荐学习资源",
      "home-series-1": "汉传佛教史",
      "home-series-2": "唯识系列",
      "home-series-3": "寺院与石窟",
      "home-series-4": "印度佛教发展史",
      "home-start": "从这里开始",
      "home-note": "七个栏目，各自一页",
      "home-clubs-desc": "三个线上共读班进行中，双周一次。",
      "home-clubs-link": "进入读书会 →",
      "home-articles-desc": "领导力与佛学的长文写作。",
      "home-articles-link": "进入文章 →",
      "home-research-desc": "已核实的公开发表与出版记录。",
      "home-research-link": "进入学术研究成果 →",
      "home-videos-desc": "微信视频号、B站、YouTube 三个平台。",
      "home-videos-link": "进入视频 →",
      "home-fieldwork-desc": "走访过的寺院与石窟，在地图上逐点查看。",
      "home-fieldwork-1": "佛教寺院",
      "home-fieldwork-2": "石窟石刻",
      "home-fieldwork-3": "博物馆与文化遗址",
      "home-fieldwork-link": "进入田野地图 →",
      "home-resources-desc": "读书会讲义与延伸阅读，一处找齐。",
      "home-resources-link": "进入学习资源 →",
      "home-about-link": "认识主理人 →"
    },
    "ja": {
      "tagline": "文字で探究し、読書会で共修する",
      "stat-articles": "オリジナル記事",
      "stat-videos": "動画",
      "stat-clubs": "読書会",
      "stat-followers": "フォロワー",
      "site-brand": "金仙羊豆",
      "nav-clubs": "読書会",
      "nav-articles": "記事",
      "nav-publications": "研究成果",
      "nav-videos": "動画",
      "nav-fieldwork": "フィールドマップ",
      "nav-materials": "学習資料",
      "sec-about": "主宰者について",
      "bio-name": "姜登雲 TY Chiang",
      "bio-role": "仏教学の大学院生・リーダーシップコーチ・組織文化コンサルタント",
      "club1-name": "インド仏教史読書会",
      "club2-name": "維摩経 解経クラス",
      "club3-name": "『大智度論』輪読会",
      "nav-linkedin": "LinkedIn 記事",
      "wechat-article-title": "WeChat公式｜オリジナル記事",
      "sec-materials": "学習資料ダウンロード",
      "sec-resources": "おすすめ学習リソース",
      "home-series-1": "漢伝仏教史",
      "home-series-2": "唯識シリーズ",
      "home-series-3": "寺院と石窟",
      "home-series-4": "インド仏教発展史",
      "home-start": "ここから始める",
      "home-note": "7つのセクション",
      "home-clubs-desc": "3つのオンライン読書会を隔週で開催中。",
      "home-clubs-link": "読書会へ →",
      "home-articles-desc": "リーダーシップと仏教学の長文記事。",
      "home-articles-link": "記事へ →",
      "home-research-desc": "確認済みの学会発表・出版記録。",
      "home-research-link": "研究成果へ →",
      "home-videos-desc": "WeChat動画チャンネル・Bilibili・YouTube の3プラットフォーム。",
      "home-videos-link": "動画へ →",
      "home-fieldwork-desc": "訪れた寺院と石窟を地図で一つずつ確認できます。",
      "home-fieldwork-1": "仏教寺院",
      "home-fieldwork-2": "石窟・石刻",
      "home-fieldwork-3": "博物館・文化遺産",
      "home-fieldwork-link": "フィールドマップへ →",
      "home-resources-desc": "読書会の資料と参考リソースをまとめて。",
      "home-resources-link": "学習資料へ →",
      "home-about-link": "主宰者について →"
    },
    "en": {
      "tagline": "Explore through words, cultivate through reading",
      "stat-articles": "Articles",
      "stat-videos": "Videos",
      "stat-clubs": "Study Groups",
      "stat-followers": "Followers",
      "site-brand": "Jin Xian Yang Dou",
      "nav-clubs": "Study Groups",
      "nav-articles": "Articles",
      "nav-publications": "Academic Research",
      "nav-videos": "Videos",
      "nav-fieldwork": "Fieldwork Map",
      "nav-materials": "Resources",
      "sec-about": "About the Founder",
      "bio-name": "姜登雲 TY Chiang",
      "bio-role": "Doctoral Student in Buddhist Studies · Leadership Coach · Organizational Culture Consultant",
      "club1-name": "History of Indian Buddhism",
      "club2-name": "Vimalakirti Sutra Study Class",
      "club3-name": "Mahāprajñāpāramitāśāstra Reading Group",
      "nav-linkedin": "LinkedIn Articles",
      "wechat-article-title": "WeChat Official | Original Articles",
      "sec-materials": "Study Materials",
      "sec-resources": "Recommended Resources",
      "home-series-1": "Chinese Buddhist History",
      "home-series-2": "Yogacara Series",
      "home-series-3": "Temples and Grottoes",
      "home-series-4": "Development of Indian Buddhism",
      "home-start": "Start Here",
      "home-note": "Seven sections, one page each",
      "home-clubs-desc": "Three online study groups, meeting biweekly.",
      "home-clubs-link": "Go to Study Groups →",
      "home-articles-desc": "Long-form writing on leadership and Buddhist studies.",
      "home-articles-link": "Go to Articles →",
      "home-research-desc": "Verified presentations and publications.",
      "home-research-link": "Go to Research →",
      "home-videos-desc": "On WeChat Video Channel, Bilibili and YouTube.",
      "home-videos-link": "Go to Videos →",
      "home-fieldwork-desc": "Temples and grottoes visited, shown point by point on a map.",
      "home-fieldwork-1": "Buddhist temples",
      "home-fieldwork-2": "Grottoes and rock carvings",
      "home-fieldwork-3": "Museums and heritage sites",
      "home-fieldwork-link": "Go to Fieldwork Map →",
      "home-resources-desc": "Study group handouts and further reading in one place.",
      "home-resources-link": "Go to Resources →",
      "home-about-link": "About the Founder →"
    }
  };
  const fieldworkTranslations = {
    "zh-TW": {
      "nav-fieldwork": "佛教田野地圖",
      "fw-intro": "從佛教寺院、石窟石刻到博物館與文化遺址，探索歷年田野考察的地理分布。點選地區、拖曳地圖、使用＋／−縮放或搜尋地名，即可查看個別地點。",
      "fw-search": "搜尋寺院或地名",
      "fw-region": "地區",
      "fw-category": "分類",
      "fw-index": "田野地點索引",
      "fw-visited-total": "2014–2026 · 已到訪 329 處",
      "fw-r-cn": "中國大陸",
      "fw-r-tw": "台灣",
      "fw-r-jp": "日本",
      "fw-r-th": "泰國",
      "fw-r-all": "全部地區",
      "fw-plan-title": "新疆佛教田野計畫 · 2027 年春季（4–5 月暫定）",
      "fw-plan-desc": "尚未到訪。23 組研究地點（22 組已標示約略位置，1 組座標待核）。不計入已到訪統計。",
      "fw-plan-button": "查看新疆田野計畫 →",
      "fw-c-core": "寺院與石窟石刻",
      "fw-c-all": "全部地點",
      "fw-c-temple": "寺院",
      "fw-c-grotto": "石窟石刻",
      "fw-c-museum": "博物館",
      "fw-c-other": "其他文化遺址",
      "fw-status": "考察狀態",
      "fw-s-visited": "已到訪",
      "fw-s-planned": "計畫中",
      "fw-s-all": "全部狀態",
      "fw-map-title": "東亞與絲綢之路｜真實地貌",
      "fw-b-terrain": "地形全覽",
      "fw-b-satellite": "衛星全覽",
      "fw-b-detail": "詳細地圖",
      "fw-reset": "全覽",
      "fw-report": "回報地圖問題",
      "fw-l-temple": "寺院",
      "fw-l-grotto": "石窟石刻",
      "fw-l-museum": "博物館",
      "fw-l-other": "其他",
      "fw-l-planned": "計畫中（藍色）",
      "fw-credit-pre": "底圖：",
      "fw-credit-post": "（地貌概覽）",
      "fw-index-help": "依中國大陸、台灣、日本、泰國及新疆田野計畫分組，展開地區後可按省市瀏覽個別寺院與遺址。",
      "fw-more": "顯示更多",
      "fw-note": "資料：TY 田野考察紀錄（截至 2026 年 11 月，339 筆到訪紀錄整合為 329 處地點）；新疆研究地點另列為 2027 年春季（4–5 月暫定）計畫，不列入考察成果；座標來源包括公開地理資料及文化遺產資料，為約略位置，不作導航用途。",
      "fw-load-wait": "接近本區時將自動載入田野地圖及索引。",
      "fw-load-active": "正在載入田野地圖及地點索引…",
      "fw-load-fail": "田野地圖載入失敗。",
      "fw-load-retry": "重新載入田野地圖",
      "fw-load-overview": "放大時自動切換詳細地圖",
      "fw-aria-region": "按地區瀏覽",
      "fw-aria-base": "底圖類型",
      "fw-aria-map": "佛教田野互動地圖，可使用方向鍵、加號及減號操作",
      "fw-aria-north": "指北方向",
      "fw-aria-plus": "放大",
      "fw-aria-minus": "縮小",
      "fw-aria-reset": "重設視野",
      "fw-placeholder-search": "例：京都、五臺山、靈隱寺",
      "fieldwork-page-title": "金仙羊豆｜佛教田野地圖"
    },
    "zh-CN": {
      "nav-fieldwork": "佛教田野地图",
      "fw-intro": "探索历年佛教寺院、石窟石刻、博物馆与文化遗址的地理分布。点击地区、缩放地图或搜索地名。",
      "fw-search": "搜索寺院或地名",
      "fw-region": "地区",
      "fw-category": "分类",
      "fw-index": "田野地点索引",
      "fw-visited-total": "2014–2026 · 已到访 329 处",
      "fw-r-cn": "中国大陆",
      "fw-r-tw": "台湾",
      "fw-r-jp": "日本",
      "fw-r-th": "泰国",
      "fw-r-all": "全部地区",
      "fw-plan-title": "新疆佛教田野计划 · 2027 年春季（4–5 月暂定）",
      "fw-plan-desc": "尚未到访。23 组研究地点（22 组已标示大致位置，1 组坐标待核）。不计入已到访统计。",
      "fw-plan-button": "查看新疆田野计划 →",
      "fw-c-core": "寺院与石窟石刻",
      "fw-c-all": "全部地点",
      "fw-c-temple": "寺院",
      "fw-c-grotto": "石窟石刻",
      "fw-c-museum": "博物馆",
      "fw-c-other": "其他文化遗址",
      "fw-status": "考察状态",
      "fw-s-visited": "已到访",
      "fw-s-planned": "计划中",
      "fw-s-all": "全部状态",
      "fw-map-title": "东亚与丝绸之路｜真实地貌",
      "fw-b-terrain": "地形全览",
      "fw-b-satellite": "卫星全览",
      "fw-b-detail": "详细地图",
      "fw-reset": "全览",
      "fw-report": "报告地图问题",
      "fw-l-temple": "寺院",
      "fw-l-grotto": "石窟石刻",
      "fw-l-museum": "博物馆",
      "fw-l-other": "其他",
      "fw-l-planned": "计划中（蓝色）",
      "fw-credit-pre": "底图：",
      "fw-credit-post": "（地貌概览）",
      "fw-index-help": "依中国大陆、台湾、日本、泰国及新疆田野计划分组，展开地区后可按省市浏览各寺院与遗址。",
      "fw-more": "显示更多",
      "fw-note": "资料：TY 田野考察记录（截至 2026 年 11 月，339 笔到访记录整合为 329 处地点）；新疆研究地点另列为 2027 年春季（4–5 月暂定）计划，不列入考察成果；坐标来源包括公开地理资料及文化遗产资料，为大致位置，不作导航用途。",
      "fw-load-wait": "接近本区时将自动加载田野地图及索引。",
      "fw-load-active": "正在加载田野地图及地点索引…",
      "fw-load-fail": "田野地图加载失败。",
      "fw-load-retry": "重新加载田野地图",
      "fw-load-overview": "放大时自动切换详细地图",
      "fw-aria-region": "按地区浏览",
      "fw-aria-base": "底图类型",
      "fw-aria-map": "佛教田野互动地图，可使用方向键、加号及减号操作",
      "fw-aria-north": "指北方向",
      "fw-aria-plus": "放大",
      "fw-aria-minus": "缩小",
      "fw-aria-reset": "重置视野",
      "fw-placeholder-search": "例：京都、五臺山、靈隱寺",
      "fieldwork-page-title": "金仙羊豆｜佛教田野地图"
    },
    "ja": {
      "nav-fieldwork": "仏教フィールドマップ",
      "fw-intro": "寺院・石窟・博物館・文化遺産の分布をご覧ください。地域選択、拡大縮小、地名検索が可能です。",
      "fw-search": "寺院・地名検索",
      "fw-region": "地域",
      "fw-category": "分類",
      "fw-index": "調査地点一覧",
      "fw-visited-total": "2014–2026 · 訪問済み 329 か所",
      "fw-r-cn": "中国大陸",
      "fw-r-tw": "台湾",
      "fw-r-jp": "日本",
      "fw-r-th": "タイ",
      "fw-r-all": "すべての地域",
      "fw-plan-title": "新疆仏教フィールド調査計画 · 2027年春（4〜5月予定）",
      "fw-plan-desc": "未訪問。調査予定地 23 件（22 件はおおよその位置を表示、1 件は座標確認中）。訪問済みの統計には含みません。",
      "fw-plan-button": "新疆調査計画を見る →",
      "fw-c-core": "寺院・石窟石刻",
      "fw-c-all": "すべての地点",
      "fw-c-temple": "寺院",
      "fw-c-grotto": "石窟・石刻",
      "fw-c-museum": "博物館",
      "fw-c-other": "その他の文化遺産",
      "fw-status": "調査状況",
      "fw-s-visited": "訪問済み",
      "fw-s-planned": "計画中",
      "fw-s-all": "すべて",
      "fw-map-title": "東アジアとシルクロード｜地形図",
      "fw-b-terrain": "地形（全体）",
      "fw-b-satellite": "衛星（全体）",
      "fw-b-detail": "詳細地図",
      "fw-reset": "全体",
      "fw-report": "地図の問題を報告",
      "fw-l-temple": "寺院",
      "fw-l-grotto": "石窟・石刻",
      "fw-l-museum": "博物館",
      "fw-l-other": "その他",
      "fw-l-planned": "計画中（青）",
      "fw-credit-pre": "基図：",
      "fw-credit-post": "（地形概観）",
      "fw-index-help": "中国大陸・台湾・日本・タイ・新疆調査計画ごとにまとめています。地域を開くと、省・市別に寺院や遺跡を確認できます。",
      "fw-more": "もっと見る",
      "fw-note": "データ：TY のフィールド調査記録（2026年11月現在、339件の訪問記録を329か所に整理）。新疆の調査予定地は2027年春（4〜5月予定）の計画として別に掲げ、調査実績には含みません。座標は公開の地理情報および文化遺産資料に基づくおおよその位置で、ナビゲーション用ではありません。",
      "fw-load-wait": "この付近までスクロールすると、地図と一覧を自動で読み込みます。",
      "fw-load-active": "地図と地点一覧を読み込み中…",
      "fw-load-fail": "地図を読み込めませんでした。",
      "fw-load-retry": "地図を再読み込み",
      "fw-load-overview": "拡大すると詳細地図に切り替わります",
      "fw-aria-region": "地域別に見る",
      "fw-aria-base": "地図の種類",
      "fw-aria-map": "仏教フィールド調査のインタラクティブ地図。矢印キーと＋／−キーで操作できます",
      "fw-aria-north": "北の方角",
      "fw-aria-plus": "拡大",
      "fw-aria-minus": "縮小",
      "fw-aria-reset": "表示をリセット",
      "fw-placeholder-search": "例：京都、五臺山、靈隱寺",
      "fieldwork-page-title": "金仙羊豆｜フィールドマップ"
    },
    "en": {
      "nav-fieldwork": "Fieldwork Map",
      "fw-intro": "Explore Buddhist temples, grottoes, museums and heritage sites from past field research. Filter by region, zoom or search by name.",
      "fw-search": "Search temple or place",
      "fw-region": "Region",
      "fw-category": "Category",
      "fw-index": "Fieldwork site index",
      "fw-visited-total": "2014–2026 · 329 sites visited",
      "fw-r-cn": "Mainland China",
      "fw-r-tw": "Taiwan",
      "fw-r-jp": "Japan",
      "fw-r-th": "Thailand",
      "fw-r-all": "All regions",
      "fw-plan-title": "Xinjiang Buddhist Fieldwork Plan · Spring 2027 (April–May, tentative)",
      "fw-plan-desc": "Not yet visited. 23 planned research sites (22 shown at approximate locations; 1 with coordinates to be verified). Not counted among visited sites.",
      "fw-plan-button": "View the Xinjiang plan →",
      "fw-c-core": "Temples & grottoes",
      "fw-c-all": "All sites",
      "fw-c-temple": "Temples",
      "fw-c-grotto": "Grottoes and rock carvings",
      "fw-c-museum": "Museums",
      "fw-c-other": "Other heritage sites",
      "fw-status": "Status",
      "fw-s-visited": "Visited",
      "fw-s-planned": "Planned",
      "fw-s-all": "All",
      "fw-map-title": "East Asia and the Silk Road | Physical relief",
      "fw-b-terrain": "Terrain overview",
      "fw-b-satellite": "Satellite overview",
      "fw-b-detail": "Detailed map",
      "fw-reset": "Reset",
      "fw-report": "Report a map issue",
      "fw-l-temple": "Temple",
      "fw-l-grotto": "Grotto / rock carving",
      "fw-l-museum": "Museum",
      "fw-l-other": "Other",
      "fw-l-planned": "Planned (blue)",
      "fw-credit-pre": "Base map: ",
      "fw-credit-post": " (relief overview)",
      "fw-index-help": "Grouped by Mainland China, Taiwan, Japan, Thailand and the Xinjiang fieldwork plan. Open a region to browse individual temples and sites by province or city.",
      "fw-more": "Show more",
      "fw-note": "Data: TY's fieldwork records (as of November 2026; 339 visit records consolidated into 329 sites). The Xinjiang research sites are listed separately as a plan for spring 2027 (April–May, tentative) and are not counted as completed fieldwork. Coordinates draw on public geographic and cultural-heritage sources, are approximate, and are not intended for navigation.",
      "fw-load-wait": "The map and index load automatically as you scroll here.",
      "fw-load-active": "Loading the map and site index…",
      "fw-load-fail": "The map failed to load.",
      "fw-load-retry": "Reload the map",
      "fw-load-overview": "Zoom in to switch to the detailed map",
      "fw-aria-region": "Browse by region",
      "fw-aria-base": "Base map type",
      "fw-aria-map": "Interactive Buddhist fieldwork map. Use the arrow keys and the plus and minus keys to navigate",
      "fw-aria-north": "North",
      "fw-aria-plus": "Zoom in",
      "fw-aria-minus": "Zoom out",
      "fw-aria-reset": "Reset view",
      "fw-placeholder-search": "e.g. 京都, 五臺山, 靈隱寺",
      "fieldwork-page-title": "Jin Xian Yang Dou | Fieldwork Map"
    }
  };
  const pageTranslations = {resources:resourceTranslations,research:researchTranslations,community:communityTranslations,articles:articlesTranslations,videos:videosTranslations,home:homeTranslations,fieldwork:fieldworkTranslations};
  const pageTitleKeys = {about:"about-title",resources:"resources-title",research:"research-page-title",community:"community-page-title",articles:"articles-page-title",videos:"videos-page-title",home:"site-brand",fieldwork:"fieldwork-page-title"};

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
  if (document.body.dataset.page === 'resources') {
    const noteKeys = {"↗ 百度網盤（境內外可用）":"resource-baidu","↗ 百度網盤（境內外可用）・提取碼 1111":"resource-baidu-code","↗ bilibili.com（境內外可用）":"resource-bili-note","精選圖像與影音連結":"resource-art-note","（連結待更新）":"resource-pending"};
    document.querySelectorAll('#materials .ext-note, #resources .ext-tag').forEach(el => {
      const key = noteKeys[el.textContent.trim()];
      if (key) targets.push([el,key]);
    });
  }
  targets.forEach(([el]) => originals.set(el,el.textContent));
  const frame = document.querySelector('#about-me iframe');
  const frameTitle = frame?.title;
  const buttons = [...document.querySelectorAll('.lang-btn[data-lang]')];

  function applyLanguage(lang) {
    if (!supported(lang)) lang = DEFAULT_LANG;
    const dictionary = {...translations[lang], ...footerTranslations[lang]};
    const page = document.body.dataset.page;
    const pageDictionary = {...dictionary, ...pageTranslations[page]?.[lang]};
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-ja',lang === 'ja');
    document.body.classList.toggle('lang-en',lang === 'en');
    targets.forEach(([el,key]) => {
      const localDictionary = el.closest('main, [data-page-content]') ? pageDictionary : dictionary;
      el.textContent = localDictionary[key] ?? originals.get(el);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      el.alt = dictionary[el.dataset.i18nAlt];
    });
    for (const attr of ['aria-label','placeholder']) {
      document.querySelectorAll('[data-i18n-'+attr+']').forEach(el => {
        const key=el.getAttribute('data-i18n-'+attr);
        if (pageDictionary[key] != null) el.setAttribute(attr,pageDictionary[key]);
      });
    }
    if (frame) frame.title = dictionary['bio-frame'] ?? frameTitle;
    const title = pageDictionary[pageTitleKeys[page]];
    if (title) {
      document.title = title;
      const brand = document.querySelector('.site-brand');
      if (brand && page !== 'home') brand.textContent = title;
    }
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
  // One accessible disclosure handler for the three original resource cards.
  document.querySelectorAll('.res-card-hdr[aria-controls]').forEach(header => {
    const panel = document.getElementById(header.getAttribute('aria-controls'));
    if (!panel) return;
    const toggle = () => {
      const opened = header.getAttribute('aria-expanded') === 'true';
      header.setAttribute('aria-expanded',String(!opened));
      panel.style.display = opened ? 'none' : 'grid';
      header.querySelector('.expand-arrow')?.classList.toggle('open',!opened);
    };
    header.addEventListener('click',toggle);
    header.addEventListener('keydown',event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!event.repeat) toggle();
      }
    });
  });
  function textNode(tag, text, style, cls){
    var el=document.createElement(tag);
    if(text!=null)el.textContent=text;
    if(style)el.style.cssText=style;
    if(cls)el.className=cls;
    return el;
  }
  function trNode(tag,key,style,cls){
    var el=textNode(tag,'',style,cls);
    el.setAttribute('data-i18n',key);
    targets.push([el,key]);
    originals.set(el,el.textContent);
    return el;
  }
  function publicLink(url,label,style,cls,key){
    try{var u=new URL(url);if(u.protocol!=='https:')return null;}catch(e){return null;}
    var a=key?trNode('a',key,style,cls):textNode('a',label,style,cls);
    a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function addCover(el,item){
    if(!item.cover||!/^[-a-zA-Z0-9_]+\.(?:png|jpe?g|webp)$/i.test(item.cover))return;
    var img=document.createElement('img');
    // Small local copies keep the original article images and metadata intact.
    var thumbs={'art-001.png':'thumb-art-001.jpg','art-004.jpg':'thumb-art-004.jpg','art-005.jpg':'thumb-art-005.jpg'};
    img.className='catalog-cover';img.alt='';img.loading='lazy';
    var coverVersions={"cover-2Y4jDSjTYo0.jpg":"4c6367e6","cover-TLkvuOOsgR0.jpg":"3bc992cc","cover-UB4I6h38SBw.jpg":"0aac50c5","wc-20261202-dilun.jpg":"7a1e1619","wc-20261207-nanyi.jpg":"dd2d56fc","wc-20261212-suiwen.jpg":"f98d0dd1","wc-20261217-jinwang.jpg":"585c014f","wc-20261222-tiantai.jpg":"bde525d2"};
    var coverPath=thumbs[item.cover]||item.cover;
    var videoCoverDimensions={"cover-BpIaiYR9p30.jpg":[342,193],"cover-6hCLKk5z23k.jpg":[342,193],"cover-KMqJ1ZkzUU0.jpg":[342,193],"cover-YHbR7GO8eN8.jpg":[342,193],"cover-BV19EUqzvEBV.jpg":[205,115],"cover-BV1aWUqzwE9Q.jpg":[205,115],"cover-BV1EkUYzYEkg.jpg":[205,115],"wc-20261223-kenninji.jpg":[106,123]};
    if(videoCoverDimensions[coverPath]){img.width=videoCoverDimensions[coverPath][0];img.height=videoCoverDimensions[coverPath][1];}
    img.src=coverPath+(coverVersions[coverPath]?'?v='+coverVersions[coverPath]:'');
    el.appendChild(img);
  }

  function renderArticles(artEl,data) {
    if(!Array.isArray(data.articles))return;
    artEl.replaceChildren();
    var artMore=textNode('details',null,'margin:12px 0');
    if(data.articles.length>4)artMore.appendChild(trNode('summary','article-more','cursor:pointer;color:var(--gold);font-size:14px;padding:8px 0'));
    data.articles.slice().sort(function(a,b){return String(b.date).localeCompare(String(a.date));}).forEach(function(a,i){
      var row=publicLink(a.links&&a.links.wechat,'','padding:12px 0;border-bottom:1px solid rgba(0,0,0,.08);display:flex;align-items:center;gap:16px;color:inherit;text-decoration:none')||textNode('div');
      var d=a.date||'';
      var date=textNode('div',d.slice(8,10),'min-width:44px;text-align:center;font-size:22px;font-weight:700;color:var(--gold,#b8963e)');
      date.appendChild(document.createElement('br'));date.appendChild(textNode('span',d.slice(5,7)+'月','font-size:11px;font-weight:400;color:#514d43'));
      var body=textNode('div',null,'flex:1;font-size:14px');body.appendChild(textNode('span',a.title||''));
      row.appendChild(date);addCover(row,a);row.appendChild(body);(i<4?artEl:artMore).appendChild(row);
    });
    if(data.articles.length>4)artEl.appendChild(artMore);
  }

  // Both static and generated scan buttons use the same dialog controller.
  const wcPopup = document.getElementById('wcPopup');
  const wcClose = wcPopup?.querySelector('.wc-close');
  let wcOpener = null;
  function showWcPopup(event) {
    if (!wcPopup || !wcClose) return;
    wcOpener = event.currentTarget;
    wcPopup.classList.add('open');
    wcClose.focus();
  }
  function hideWcPopup() {
    if (!wcPopup?.classList.contains('open')) return;
    wcPopup.classList.remove('open');
    wcOpener?.focus();
    wcOpener = null;
  }
  if (wcPopup && wcClose) {
    document.querySelectorAll('#videos button[data-i18n="scan-watch"]').forEach(btn => btn.addEventListener('click',showWcPopup));
    wcClose.addEventListener('click',hideWcPopup);
    wcPopup.addEventListener('click',event => {
      if (event.target === wcPopup) hideWcPopup();
    });
    document.addEventListener('keydown',event => {
      if (event.key === 'Escape' && wcPopup.classList.contains('open')) {
        event.preventDefault();
        hideWcPopup();
      }
    });
  }

  function platformLink(link){
    var labels={youtube:'YouTube',bilibili:'Bilibili',wechat:'WeChat',channels:'WeChat'};
    if(!labels[link.platform])return null;
    return publicLink(link.url,labels[link.platform]+' ↗','display:inline-block;margin:4px 12px 0 0;color:var(--gold);font-size:13px;text-decoration:underline',null,link.platform==='channels'?'platform-channels':link.platform==='wechat'?'platform-wechat':null);
  }
  function renderCatalog(data){
    if(!Array.isArray(data.published))return;
    var priority=['youtube','channels','bilibili'];
    var groups={youtube:[],channels:[],bilibili:[]};
    data.published.forEach(function(item){
      var links=Array.isArray(item.links)?item.links:[];
      priority.forEach(function(p){
        var link=links.find(function(l){return l.platform===p;});
        if(link)groups[p].push(Object.assign({},item,{date:link.date||item.date,title:link.title||item.title,cover:link.cover||item.cover}));
      });
    });
    // Combine verified channel highlights and catalog records before applying the four-card limit.
    (Array.isArray(data.videos)?data.videos:[]).forEach(function(item){
      var url=item.links&&item.links.wechat;
      var duplicate=groups.channels.find(function(v){
        return v.id===item.id||(v.date===item.date&&v.title===item.title)||(url&&v.links.some(function(l){return l.platform==='channels'&&l.url===url;}));
      });
      if(duplicate){if(!duplicate.cover&&item.cover)duplicate.cover=item.cover;return;}
      groups.channels.push(Object.assign({},item,{links:url?[{platform:'channels',url:url,date:item.date}]:[]}));
    });
    priority.forEach(function(p){groups[p].sort(function(a,b){return String(b.date).localeCompare(String(a.date));});});
    function fill(el,items,limit,platform){
      var list=textNode('div');
      var more=textNode('details',null,'margin:12px 0');
      more.appendChild(trNode('summary',platform==='bilibili'?'bili-more':'catalog-more','cursor:pointer;color:var(--gold);font-size:14px;padding:8px 0'));
      items.forEach(function(item,i){
        var card=textNode('div',null,null,'hist-item platform-card');
        addCover(card,item);
        var copy=textNode('div',null,null,'platform-copy');
        copy.appendChild(textNode('div',item.date||'','color:var(--sage);font-size:12px'));
        copy.appendChild(textNode('div',item.title||''));
        var links=textNode('div',null,null,'platform-links');
        item.links.slice().sort(function(a,b){return (a.platform===platform?-1:priority.indexOf(a.platform))-(b.platform===platform?-1:priority.indexOf(b.platform));}).forEach(function(link){var a=platformLink(link);if(a)links.appendChild(a);});
        if(platform==='channels'&&!item.links.some(function(l){return l.platform==='channels'&&publicLink(l.url,'');})){
          var btn=trNode('button','scan-watch','cursor:pointer;border:0;background:none;padding:0;color:var(--gold);font-size:13px');btn.type='button';btn.addEventListener('click',showWcPopup);links.appendChild(btn);
        }
        copy.appendChild(links);card.appendChild(copy);
        (i<limit?list:more).appendChild(card);
      });
      if(items.length>limit)list.appendChild(more);
      el.appendChild(list);
    }
    var yt=document.getElementById('youtube-videos');
    if(yt){
      yt.replaceChildren(trNode('h3','youtube-highlights',null,'club-name'));
      fill(yt,groups.youtube,4,'youtube');
      yt.appendChild(publicLink('https://www.youtube.com/playlist?list=PLPQEtkFtZTiM','','margin:10px 0;padding:12px','hist-item','youtube-playlist'));
      yt.appendChild(publicLink('https://www.youtube.com/playlist?list=PLSZLzGnKCoqs','','margin:10px 0;padding:12px','hist-item','youtube-playlist-indian'));
      yt.appendChild(publicLink('https://www.youtube.com/playlist?list=PLOGJQ5q-fk0o','','margin:10px 0;padding:12px','hist-item','youtube-playlist-chinese'));
      yt.appendChild(publicLink('https://www.youtube.com/playlist?list=PLOyHU3bEL2NI','','margin:10px 0;padding:12px','hist-item','youtube-playlist-temples'));
      yt.appendChild(publicLink('https://www.youtube.com/channel/UCgW1MX14TboPAfY0lKBLNFg','',null,'view-more','youtube-channel'));
    }
    var wc=document.getElementById('channel-catalog');
    if(wc)wc.replaceChildren();
    var vidEl=document.getElementById('video-grid-dynamic');
    if(vidEl){vidEl.replaceChildren();fill(vidEl,groups.channels,4,'channels');}
    var bili=document.getElementById('bilibili-videos');
    if(bili){
      bili.replaceChildren(trNode('h3','bilibili-title',null,'club-name'));
      fill(bili,groups.bilibili,4,'bilibili');
      bili.appendChild(publicLink('https://space.bilibili.com/1749988213','',null,'view-more','bilibili-channel'));
    }
  }

  // A single content loader, gated by the page's data mount.
  function loadContent() {
    const artEl = document.getElementById('article-list-dynamic');
    const videoEl = document.getElementById('video-grid-dynamic');
    if (!artEl && !videoEl) return;
    let restoreOfficial = !!artEl && location.hash === '#official-account';
    const officialInput = new AbortController();
    if (restoreOfficial) {
      const cancel = () => { restoreOfficial = false; officialInput.abort(); };
      ['wheel','touchmove','pointerdown'].forEach(type => window.addEventListener(type,cancel,{passive:true,signal:officialInput.signal}));
      window.addEventListener('keydown',e=>{if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)) cancel();},{signal:officialInput.signal});
    }
    fetch('content.json',{cache:'no-cache'}).then(function(r){
      if(!r.ok)throw Error('content');return r.json();
    }).then(function(data){
      if (artEl && Array.isArray(data.articles)) renderArticles(artEl,data);
      if (videoEl) renderCatalog(data);
      // Use the active language, including a switch while fetch was pending.
      applyLanguage(document.documentElement.lang);
      if (restoreOfficial && location.hash === '#official-account' && Array.isArray(data.articles)) document.getElementById('official-account')?.scrollIntoView({block:'start'});
    }).catch(function(){/* Keep static sections when the data file is unavailable. */}).finally(()=>officialInput.abort());
  }

  applyLanguage(readLanguage());
  loadContent();

  // Original deferred fieldwork loader; only runs when its section exists.
(function(){
  'use strict';
  const root=document.getElementById('fieldwork');
  if(!root)return;
  const detail=document.getElementById('fw-detail');
  const map=document.getElementById('fw-map');
  const controls=Array.from(root.querySelectorAll('button,input,select')).filter(el=>!el.disabled);
  let started=false,observer=null,mapReady=false,terrainStarted=false,terrainResult='';
  controls.forEach(el=>{el.disabled=true});
  const tileStatus=document.getElementById('fw-tile-status');
  const tr=key=>(fieldworkTranslations[document.documentElement.lang]||fieldworkTranslations['zh-TW'])[key];
  let loadMessage='fw-load-wait',failureText=null,retryButton=null;
  function translateLoader(){
    if(mapReady)return;
    if(loadMessage==='fw-load-fail'){failureText.nodeValue=tr(loadMessage);retryButton.textContent=tr('fw-load-retry')}
    else detail.textContent=tr(loadMessage);
    tileStatus.textContent=tr('fw-load-overview');
  }
  translateLoader();
  new MutationObserver(translateLoader).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function signalTerrain(){
    if(mapReady&&terrainResult)window.dispatchEvent(new Event('fw-terrain-'+terrainResult));
  }
  function loadTerrain(){
    if(terrainStarted)return;
    terrainStarted=true;
    const script=document.createElement('script');
    script.src='fieldwork-terrain.js?v=1';
    script.onload=()=>{terrainResult='ready';signalTerrain()};
    script.onerror=()=>{terrainResult='error';signalTerrain()};
    document.head.append(script);
  }
  function start(){
    if(started)return;
    started=true;
    if(observer)observer.disconnect();
    map.setAttribute('aria-busy','true');
    loadMessage='fw-load-active';translateLoader();
    const script=document.createElement('script');
    script.src='fieldwork-map.js?v=10';
    script.onload=()=>{
      mapReady=true;
      controls.forEach(el=>{el.disabled=false});
      map.removeAttribute('aria-busy');
      signalTerrain();
    };
    script.onerror=()=>{
      started=false;
      map.removeAttribute('aria-busy');
      const retry=document.createElement('button');
      retry.type='button';
      retry.textContent=tr('fw-load-retry');
      retry.addEventListener('click',start,{once:true});
      loadMessage='fw-load-fail';failureText=document.createTextNode(tr(loadMessage));retryButton=retry;
      detail.replaceChildren(failureText,retry);
      script.remove();
    };
    document.head.append(script);
    loadTerrain();
  }
  function jump(){if(location.hash==='#fieldwork')start()}
  window.addEventListener('hashchange',jump);
  document.querySelectorAll('a[href="#fieldwork"]').forEach(a=>a.addEventListener('click',start));
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))start()},{rootMargin:'750px 0px'});
    observer.observe(root);
    jump();
  }else start();
})();
})();
