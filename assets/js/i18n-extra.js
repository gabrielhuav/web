/* Multi-language switcher & runtime translation overlay (ES / EN native + FR primary, DE / ZH under "More languages").
   Progressive enhancement: leaves original static HTML anchors, IDs, PROJECT_DATA, and <canvas> photos untouched. */
(function () {
    'use strict';

    var SUPPORTED = {
        es: { code: 'ES', native: 'Español', htmlLang: 'es' },
        en: { code: 'EN', native: 'English', htmlLang: 'en' },
        fr: { code: 'FR', native: 'Français', htmlLang: 'fr' },
        de: { code: 'DE', native: 'Deutsch', htmlLang: 'de' },
        zh: { code: 'ZH', native: '中文 (简体)', htmlLang: 'zh-CN' }
    };
    var MORE_LABEL = {
        es: 'Más idiomas',
        en: 'More languages',
        fr: 'Plus de langues',
        de: 'Weitere Sprachen',
        zh: '更多语言'
    };
    var EXTRA_LANGS = ['fr', 'de', 'zh'];

    function detectBaseLang() {
        var hl = (document.documentElement.lang || '').toLowerCase();
        return hl.indexOf('en') === 0 ? 'en' : 'es';
    }

    function detectPagePair() {
        var path = (window.location.pathname || '').split('/').pop() || 'android-es.html';
        if (path === 'android-es.html' || path === 'android.html') {
            return { es: 'android-es.html', en: 'android.html', kind: 'android' };
        }
        if (path === 'index-es-fullstack.html' || path === 'index-fullstack.html') {
            return { es: 'index-es-fullstack.html', en: 'index-fullstack.html', kind: 'fullstack' };
        }
        return { es: 'android-es.html', en: 'android.html', kind: 'android' };
    }

    function getInitialLang(baseLang) {
        try {
            var sp = new URLSearchParams(window.location.search);
            var q = (sp.get('lang') || '').toLowerCase();
            if (SUPPORTED[q]) return q;
        } catch (e) {}
        try {
            var saved = (localStorage.getItem('ea-lang') || '').toLowerCase();
            if (EXTRA_LANGS.indexOf(saved) !== -1) return saved;
        } catch (e) {}
        return baseLang;
    }

    // Concise phrase lookup: [es, en] -> { fr, de, zh }
    var PAIRS = [
        // Navbar & view switching
        [['Apps móviles', 'Mobile Apps'], { fr: 'Apps mobiles', de: 'Mobile Apps', zh: '移动应用' }],
        [['Tiendas', 'Stores'], { fr: 'Boutiques', de: 'Stores', zh: '应用商店' }],
        [['Alumnos', 'Students'], { fr: 'Étudiants', de: 'Studierende', zh: '学生作品' }],
        [['Web', 'Web'], { fr: 'Web', de: 'Web', zh: 'Web项目' }],
        [['Experiencia', 'Experience'], { fr: 'Expérience', de: 'Erfahrung', zh: '工作经历' }],
        [['Educación', 'Education'], { fr: 'Formation', de: 'Ausbildung', zh: '教育背景' }],
        [['Publicaciones', 'Publications'], { fr: 'Publications', de: 'Publikationen', zh: '学术发表' }],
        [['Contacto', 'Contact'], { fr: 'Contact', de: 'Kontakt', zh: '联系' }],
        [['Inicio', 'Home'], { fr: 'Accueil', de: 'Start', zh: '首页' }],
        [['Sobre Mí', 'About Me'], { fr: 'À propos', de: 'Über mich', zh: '关于我' }],
        [['Proyectos', 'Projects'], { fr: 'Projets', de: 'Projekte', zh: '项目' }],
        [['Habilidades', 'Skills'], { fr: 'Compétences', de: 'Fähigkeiten', zh: '技能' }],
        [['Docencia', 'Teaching'], { fr: 'Enseignement', de: 'Lehre', zh: '教学' }],
        [['Sitio clásico', 'Classic site'], { fr: 'Site classique', de: 'Klassische Seite', zh: '经典版本' }],
        [['Android', 'Android'], { fr: 'Android', de: 'Android', zh: 'Android版' }],

        // Titles
        [['Gabriel Hurtado Avilés · Apps Móviles (Android & iOS) y Docencia', 'Gabriel Hurtado Avilés · Mobile Apps (Android & iOS) & Teaching'],
         { fr: 'Gabriel Hurtado Avilés · Apps mobiles (Android & iOS) et Enseignement',
           de: 'Gabriel Hurtado Avilés · Mobile Apps (Android & iOS) & Lehre',
           zh: 'Gabriel Hurtado Avilés · 移动应用 (Android & iOS) 与教学' }],
        [['Gabriel Hurtado Avilés · M. en C. en Computación, Apps Móviles y Full-Stack', 'Gabriel Hurtado Avilés · M.Sc. Computer Science, Mobile Apps & Full-Stack'],
         { fr: 'Gabriel Hurtado Avilés · M.Sc. Informatique, Apps mobiles et Full-Stack',
           de: 'Gabriel Hurtado Avilés · M.Sc. Informatik, Mobile Apps & Full-Stack',
           zh: 'Gabriel Hurtado Avilés · 计算机科学硕士 · 移动应用与全栈开发' }],

        // Hero & Profile Card
        [['Android & iOS · Docente UAM / IPN', 'Android & iOS · UAM / IPN Faculty'],
         { fr: 'Android & iOS · Enseignant UAM / IPN', de: 'Android & iOS · Dozent UAM / IPN', zh: 'Android & iOS · UAM / IPN 教师' }],
        [['Hola, soy Gabriel: creo apps Android e iOS, juegos y herramientas para aprender',
          "Hi, I'm Gabriel: I build Android & iOS apps, games and learning tools"],
         { fr: 'Bonjour, je suis Gabriel : je crée des apps Android & iOS, des jeux et des outils pédagogiques',
           de: 'Hallo, ich bin Gabriel: Ich entwickle Android- & iOS-Apps, Spiele und Lernwerkzeuge',
           zh: '你好，我是 Gabriel：开发 Android 与 iOS 应用、游戏和教学工具' }],
        [['Maestro en Ciencias de la Computación y profesor en UAM Azcapotzalco e IPN ESCOM. Diseño y publico apps nativas (Kotlin, Jetpack y Swift), simuladores educativos y videojuegos con identidad universitaria: 7 títulos ya viven en Google Play y App Store, además de mis proyectos web e investigación.',
          'M.Sc. in Computer Science and lecturer at UAM Azcapotzalco and IPN ESCOM. I design and ship native apps (Kotlin, Jetpack, and Swift), educational simulators, and university-themed games: 7 titles are live on Google Play and the App Store alongside my web and research work.'],
         { fr: "Titulaire d'un master en informatique et enseignant à l'UAM Azcapotzalco et à l'IPN ESCOM. Je conçois et publie des applications natives (Kotlin, Jetpack et Swift), des simulateurs éducatifs et des jeux universitaires : 7 titres sont disponibles sur Google Play et l'App Store, en plus de mes projets web et de recherche.",
           de: 'M.Sc. in Informatik und Dozent an der UAM Azcapotzalco und dem IPN ESCOM. Ich entwickle und veröffentliche native Apps (Kotlin, Jetpack und Swift), Lernsimulatoren und Spiele: 7 Titel sind bei Google Play und im App Store live, ergänzt durch meine Web- und Forschungsprojekte.',
           zh: '计算机科学硕士，现于 UAM Azcapotzalco 和 IPN ESCOM 任教。设计并发布原生应用（Kotlin、Jetpack 与 Swift）、教学模拟器与校园主题游戏：已有 7 款上线 Google Play 和 App Store，并开展多项 Web 与科研项目。' }],
        [['M. en C. en Ciencias de la Computación · Profesor y Desarrollador Móvil / Full-Stack',
          'M.Sc. in Computer Science · Faculty & Mobile / Full-Stack Developer'],
         { fr: 'M.Sc. en Informatique · Enseignant et Développeur Mobile / Full-Stack',
           de: 'M.Sc. Informatik · Dozent & Mobile- / Full-Stack-Entwickler',
           zh: '计算机科学硕士 · 高校教师与移动/全栈开发者' }],
        [['Ver mis apps', 'See my apps'], { fr: 'Voir mes apps', de: 'Meine Apps', zh: '查看应用' }],
        [['Descargar POW en Google Play', 'Get POW on Google Play'],
         { fr: 'Télécharger POW sur Google Play', de: 'POW bei Google Play', zh: '在 Google Play 下载 POW' }],
        [['Titulación por Combate en el App Store', 'Titulación por Combate on the App Store'],
         { fr: "Titulación por Combate sur l'App Store", de: 'Titulación por Combate im App Store', zh: 'App Store 上的 Titulación por Combate' }],
        [['AUTECH en el App Store', 'AUTECH on the App Store'],
         { fr: "AUTECH sur l'App Store", de: 'AUTECH im App Store', zh: 'App Store 上的 AUTECH' }],
        [['Ciudad de México, MX', 'Mexico City, MX'],
         { fr: 'Mexico, Mexique', de: 'Mexiko-Stadt, MX', zh: '墨西哥 · 墨西哥城' }],
        [['Apps en tiendas', 'Store apps'], { fr: 'Apps publiées', de: 'Store-Apps', zh: '上架应用' }],
        [['(clic para ver)', '(click to view)'], { fr: '(cliquer pour voir)', de: '(zum Ansehen klicken)', zh: '（点击查看）' }],
        [['Proyectos móviles', 'Mobile projects'], { fr: 'Projets mobiles', de: 'Mobile Projekte', zh: '移动项目' }],
        [['Proyectos web', 'Web projects'], { fr: 'Projets web', de: 'Webprojekte', zh: 'Web 项目' }],

        // Bento strip
        [['Apps Android & iOS', 'Android & iOS Apps'], { fr: 'Apps Android & iOS', de: 'Android- & iOS-Apps', zh: 'Android 与 iOS 应用' }],
        [['Sistemas web e investigación', 'Web & Research Systems'], { fr: 'Systèmes web et recherche', de: 'Web- & Forschungssysteme', zh: 'Web 与科研系统' }],
        [['Publicaciones y ponencias', 'Publications & Talks'], { fr: 'Publications et conférences', de: 'Publikationen & Vorträge', zh: '发表论文与报告' }],
        [['Proyectos en 5 cursos', 'Projects · 5 Courses'], { fr: 'Projets · 5 cours', de: 'Projekte · 5 Kurse', zh: '5 门课程项目' }],

        // Section headings & subtitles
        [['Apps móviles (Android e iOS)', 'Mobile Apps (Android & iOS)'], { fr: 'Apps mobiles (Android et iOS)', de: 'Mobile Apps (Android & iOS)', zh: '移动应用（Android 与 iOS）' }],
        [['Aportes de estudiantes', 'Student Contributions'], { fr: 'Contributions étudiantes', de: 'Beiträge von Studierenden', zh: '学生项目成果' }],
        [['Proyectos Web', 'Web Projects'], { fr: 'Projets Web', de: 'Webprojekte', zh: 'Web 项目' }],
        [['Experiencia Profesional', 'Professional Experience'], { fr: 'Expérience professionnelle', de: 'Berufserfahrung', zh: '工作经历' }],
        [['Habilidades Técnicas', 'Technical Skills'], { fr: 'Compétences techniques', de: 'Technische Fähigkeiten', zh: '技术技能' }],
        [['Logros, Becas y Certificaciones', 'Awards, Scholarships & Certifications'],
         { fr: 'Distinctions, Bourses et Certifications', de: 'Auszeichnungen, Stipendien & Zertifikate', zh: '荣誉、奖学金与证书' }],
        [['Mis Proyectos', 'My Projects'], { fr: 'Mes projets', de: 'Meine Projekte', zh: '我的项目' }],
        [['Mis apps en las tiendas', 'My Apps on the Stores'], { fr: 'Mes apps sur les boutiques', de: 'Meine Apps in den Stores', zh: '商店上架应用' }],
        [['Mi trabajo web e investigación', 'My Web & Research Systems'], { fr: 'Mes systèmes web et recherche', de: 'Meine Web- & Forschungssysteme', zh: 'Web 与科研系统' }],
        [['Contribuciones académicas y de investigación', 'Academic and research contributions'],
         { fr: 'Contributions académiques et de recherche', de: 'Akademische und wissenschaftliche Beiträge', zh: '学术与研究成果' }],
        [['Docencia y desarrollo de software', 'Teaching and software development'],
         { fr: 'Enseignement et développement logiciel', de: 'Lehre und Softwareentwicklung', zh: '教学与软件开发' }],
        [['Tecnologías y herramientas que domino', 'Technologies and tools I master'],
         { fr: 'Technologies et outils que je maîtrise', de: 'Technologien und Werkzeuge, die ich beherrsche', zh: '掌握的技术与工具' }],
        [['Mi trayectoria profesional y proyectos', 'My professional journey and projects'],
         { fr: 'Mon parcours professionnel et mes projets', de: 'Mein beruflicher Werdegang und Projekte', zh: '职业经历与项目' }],
        [['Formación académica y certificaciones', 'Academic background and certifications'],
         { fr: 'Formation académique et certifications', de: 'Akademischer Werdegang und Zertifikate', zh: '教育背景与证书' }],
        [['¿Quieres colaborar en una app móvil, un proyecto educativo, investigación o docencia? Escríbeme.',
          'Want to collaborate on a mobile app, educational project, research, or teaching? Write to me.'],
         { fr: 'Vous souhaitez collaborer sur une app mobile, un projet éducatif, de la recherche ou de l’enseignement ? Écrivez-moi.',
           de: 'Möchten Sie bei einer mobilen App, einem Bildungsprojekt, Forschung oder Lehre zusammenarbeiten? Schreiben Sie mir.',
           zh: '欢迎就移动应用、教学项目、科研或授课展开合作，请联系我。' }],
        [['¿Interesado en colaborar? ¡Pongámonos en contacto!', "Interested in collaborating? Let's get in touch!"],
         { fr: 'Intéressé par une collaboration ? Contactons-nous !', de: 'Interesse an einer Zusammenarbeit? Kontaktieren Sie mich!', zh: '有意合作？欢迎联系！' }],

        // #web-research cards & pills
        [['Capturas claro / oscuro', 'Light / Dark previews'],
         { fr: 'Captures clair / sombre', de: 'Hell-/Dunkel-Ansichten', zh: '浅色/深色预览' }],
        [['Agua en la ZMVM — Data Warehouse Extendido (IJCOPI)', 'Water in MCMA — Extended Data Warehouse (IJCOPI)'],
         { fr: 'Eau dans la ZMVM — Entrepôt de données étendu (IJCOPI)', de: 'Wasser im Großraum Mexiko-Stadt — Erweitertes DWH (IJCOPI)', zh: '墨西哥城都市区水资源 — 扩展数据仓库 (IJCOPI)' }],
        [['Consumo de Agua en CDMX — Data Warehouse (Springer / ICOKG 2026)', 'CDMX Water Consumption — Data Warehouse (Springer / ICOKG 2026)'],
         { fr: 'Consommation d’eau à CDMX — Entrepôt de données (Springer / ICOKG 2026)', de: 'Wasserverbrauch in CDMX — Data Warehouse (Springer / ICOKG 2026)', zh: '墨西哥城用水量 — 数据仓库 (Springer / ICOKG 2026)' }],
        [['Obras Públicas Federales — Lakehouse (IJCOPI)', 'Federal Public Works — Lakehouse (IJCOPI)'],
         { fr: 'Travaux publics fédéraux — Lakehouse (IJCOPI)', de: 'Öffentliche Bundesbauten — Lakehouse (IJCOPI)', zh: '联邦公共工程 — 湖仓一体 (IJCOPI)' }],
        [['Obras Públicas Municipales — DWH (Springer / ICOKG 2026)', 'Municipal Public Works — DWH (Springer / ICOKG 2026)'],
         { fr: 'Travaux publics municipaux — DWH (Springer / ICOKG 2026)', de: 'Kommunale Bauprojekte — DWH (Springer / ICOKG 2026)', zh: '市政公共工程 — 数据仓库 (Springer / ICOKG 2026)' }],
        [['Observatorio Sísmico — Seismic Data Geosciences', 'Seismic Observatory — Seismic Data Geosciences'],
         { fr: 'Observatoire sismique — Seismic Data Geosciences', de: 'Seismisches Observatorium — Seismic Data Geosciences', zh: '地震观测平台 — Seismic Data Geosciences' }],
        [['Cuando México tiembla — Atlas Sísmico (AZCATL)', 'When Mexico Shakes — Seismic Atlas (AZCATL)'],
         { fr: 'Quand le Mexique tremble — Atlas sismique (AZCATL)', de: 'Wenn Mexiko bebt — Seismischer Atlas (AZCATL)', zh: '当墨西哥地震时 — 地震图集 (AZCATL)' }],
        [['Mapa ZMVM', 'MCMA Map'], { fr: 'Carte ZMVM', de: 'ZMVM-Karte', zh: '都市区地图' }],
        [['Mirror ZMVM', 'MCMA Mirror'], { fr: 'Miroir ZMVM', de: 'ZMVM-Spiegel', zh: '镜像站点' }],
        [['Mapa CDMX', 'CDMX Map'], { fr: 'Carte CDMX', de: 'CDMX-Karte', zh: 'CDMX 地图' }],
        [['Portal', 'Portal'], { fr: 'Portail', de: 'Portal', zh: '门户' }],
        [['Portal en vivo', 'Live Portal'], { fr: 'Portail en ligne', de: 'Live-Portal', zh: '在线门户' }],
        [['Mapa Temascaltepec', 'Temascaltepec Map'], { fr: 'Carte Temascaltepec', de: 'Temascaltepec-Karte', zh: 'Temascaltepec 地图' }],
        [['Observatorio', 'Observatory'], { fr: 'Observatoire', de: 'Observatorium', zh: '观测平台' }],
        [['Atlas en vivo', 'Live Atlas'], { fr: 'Atlas en ligne', de: 'Live-Atlas', zh: '在线图集' }],
        [['Código', 'Code'], { fr: 'Code', de: 'Code', zh: '源码' }],

        // Skills categories & legend
        [['Android e iOS', 'Android & iOS'], { fr: 'Android et iOS', de: 'Android & iOS', zh: 'Android 与 iOS' }],
        [['Multiplataforma y juegos', 'Cross-platform & Games'], { fr: 'Multiplateforme et jeux', de: 'Plattformübergreifend & Spiele', zh: '跨平台与游戏' }],
        [['IA, Datos e Investigación', 'AI, Data & Research'], { fr: 'IA, Données et Recherche', de: 'KI, Daten & Forschung', zh: '人工智能、数据与科研' }],
        [['Web y otros lenguajes', 'Web & Other Languages'], { fr: 'Web et autres langages', de: 'Web & weitere Sprachen', zh: 'Web 与其他语言' }],
        [['Herramientas e Ingeniería', 'Tools & Engineering'], { fr: 'Outils et Ingénierie', de: 'Werkzeuge & Engineering', zh: '工具与工程' }],
        [['Lenguajes de Programación', 'Programming Languages'], { fr: 'Langages de programmation', de: 'Programmiersprachen', zh: '编程语言' }],
        [['Frameworks, Móvil y Herramientas', 'Frameworks, Mobile & Tools'], { fr: 'Frameworks, Mobile et Outils', de: 'Frameworks, Mobil & Werkzeuge', zh: '框架、移动与工具' }],
        [['Tecnologías que uso', 'Technologies I use'], { fr: 'Technologies utilisées', de: 'Verwendete Technologien', zh: '常用技术' }],
        [['Especialidades', 'Specialties'], { fr: 'Spécialités', de: 'Schwerpunkte', zh: '专业方向' }],
        [['Borde sólido', 'Solid border'], { fr: 'Bordure pleine', de: 'Durchgehender Rand', zh: '实线边框' }],
        [['Borde punteado', 'Dashed border'], { fr: 'Bordure pointillée', de: 'Gestrichelter Rand', zh: '虚线边框' }],

        // Awards & Education
        [['Becas y distinciones', 'Scholarships & Honors'], { fr: 'Bourses et distinctions', de: 'Stipendien & Auszeichnungen', zh: '奖学金与荣誉' }],
        [['Becas y distinciones', 'Scholarships & honors'], { fr: 'Bourses et distinctions', de: 'Stipendien & Auszeichnungen', zh: '奖学金与荣誉' }],
        [['Certificaciones e idiomas', 'Certifications & languages'], { fr: 'Certifications et langues', de: 'Zertifikate & Sprachen', zh: '证书与语言' }],
        [['Certificaciones y Formación Complementaria', 'Certifications and Complementary Training'],
         { fr: 'Certifications et formation complémentaire', de: 'Zertifikate & Weiterbildung', zh: '证书与补充培训' }],

        // Publications & filters
        [['Todas', 'All'], { fr: 'Toutes', de: 'Alle', zh: '全部' }],
        [['Revistas', 'Journals'], { fr: 'Revues', de: 'Zeitschriften', zh: '期刊论文' }],
        [['Congresos', 'Conferences'], { fr: 'Conférences', de: 'Konferenzen', zh: '会议论文' }],
        [['Capítulos', 'Chapters'], { fr: 'Chapitres', de: 'Kapitel', zh: '书籍章节' }],
        [['Tesis', 'Theses'], { fr: 'Thèses', de: 'Abschlussarbeiten', zh: '学位论文' }],
        [['Ponencias y conferencias', 'Talks and conference presentations'],
         { fr: 'Présentations et conférences', de: 'Vorträge & Konferenzbeiträge', zh: '学术报告与会议演讲' }],
        [['Descargar PDF', 'Download PDF'], { fr: 'Télécharger PDF', de: 'PDF herunterladen', zh: '下载 PDF' }],
        [['Leer / PDF (MDPI)', 'Read / PDF (MDPI)'], { fr: 'Lire / PDF (MDPI)', de: 'Lesen / PDF (MDPI)', zh: '阅读 / PDF (MDPI)' }],
        [['Ficha Zaloamati UAM', 'UAM Zaloamati Record'], { fr: 'Fiche Zaloamati UAM', de: 'Zaloamati-Eintrag UAM', zh: 'UAM Zaloamati 记录' }],
        [['Tesis / ICR (PDF)', 'M.Sc. Thesis / ICR (PDF)'], { fr: 'Mémoire / ICR (PDF)', de: 'Masterarbeit / ICR (PDF)', zh: '硕士论文 / ICR (PDF)' }],
        [['Tesis / Proyecto Terminal (PDF)', 'B.Sc. Thesis / Capstone (PDF)'], { fr: 'Projet de fin d’études (PDF)', de: 'Bachelorarbeit (PDF)', zh: '本科毕业论文 (PDF)' }],

        // Course tabs
        [['Apps Móviles · 2027-1', 'Mobile Apps · 2027-1'], { fr: 'Apps mobiles · 2027-1', de: 'Mobile Apps · 2027-1', zh: '移动应用 · 2027-1' }],
        [['Bases de Datos · 2027-1', 'Databases · 2027-1'], { fr: 'Bases de données · 2027-1', de: 'Datenbanken · 2027-1', zh: '数据库 · 2027-1' }],
        [['Bases de Datos · 2026-2', 'Databases · 2026-2'], { fr: 'Bases de données · 2026-2', de: 'Datenbanken · 2026-2', zh: '数据库 · 2026-2' }],
        [['Bases de Datos · 2026-1', 'Databases · 2026-1'], { fr: 'Bases de données · 2026-1', de: 'Datenbanken · 2026-1', zh: '数据库 · 2026-1' }],
        [['Apps Móviles · 2026-1', 'Mobile Apps · 2026-1'], { fr: 'Apps mobiles · 2026-1', de: 'Mobile Apps · 2026-1', zh: '移动应用 · 2026-1' }],
        [['Fotos con alumnos', 'Student Photos'], { fr: 'Photos avec étudiants', de: 'Fotos mit Studierenden', zh: '师生合影' }],

        // Specialties
        [['Aprendizaje Automático', 'Machine Learning'], { fr: 'Apprentissage automatique', de: 'Maschinelles Lernen', zh: '机器学习' }],
        [['Análisis de Datos', 'Data Analysis'], { fr: 'Analyse de données', de: 'Datenanalyse', zh: '数据分析' }],
        [['Internet de las Cosas', 'Internet of Things'], { fr: 'Internet des objets', de: 'Internet der Dinge', zh: '物联网' }],
        [['Desarrollo de Software', 'Software Development'], { fr: 'Développement logiciel', de: 'Softwareentwicklung', zh: '软件开发' }],
        [['Metodologías Ágiles', 'Agile Methodologies'], { fr: 'Méthodologies agiles', de: 'Agile Methoden', zh: '敏捷开发' }],
        [['Grandes Modelos de Lenguaje', 'Large Language Models'], { fr: 'Grands modèles de langage', de: 'Große Sprachmodelle', zh: '大语言模型' }],

        // Academic supervision, committee service, teaching materials & open packages
        [['Dirección de Trabajos Terminales (ESCOM, IPN)', 'Undergraduate Thesis Supervision (ESCOM, IPN)'],
         { fr: 'Direction de mémoires de fin d’études (ESCOM, IPN)', de: 'Betreuung von Abschlussarbeiten (ESCOM, IPN)', zh: '本科毕业设计指导（ESCOM, IPN）' }],
        [['Sinodalías, Jurado y Gestión Académica (ESCOM, IPN · 2025–2026)', 'Thesis Committee Service & Academic Coordination (ESCOM, IPN · 2025–2026)'],
         { fr: 'Jury de mémoires et coordination académique (ESCOM, IPN · 2025–2026)', de: 'Prüfungsausschuss & akademische Koordination (ESCOM, IPN · 2025–2026)', zh: '答辩评审与教学协调（ESCOM, IPN · 2025–2026）' }],
        [['Materiales Didácticos y Recursos Abiertos (UAM Azcapotzalco · IPN ESCOM)', 'Teaching Materials & Open Resources (UAM Azcapotzalco · IPN ESCOM)'],
         { fr: 'Supports pédagogiques et ressources libres (UAM Azcapotzalco · IPN ESCOM)', de: 'Lehrmaterialien & offene Ressourcen (UAM Azcapotzalco · IPN ESCOM)', zh: '教学资料与开源资源（UAM Azcapotzalco · IPN ESCOM）' }],
        [['Paquetes computacionales y prototipos abiertos', 'Open Computational Packages & Prototypes'],
         { fr: 'Paquets logiciels et prototypes ouverts', de: 'Offene Softwarepakete & Prototypen', zh: '开源计算包与原型项目' }],
        [['Ver trabajos representativos evaluados como sinodal', 'View representative committee-evaluated theses'],
         { fr: 'Voir des mémoires représentatifs évalués en jury', de: 'Repräsentative begutachtete Abschlussarbeiten anzeigen', zh: '查看代表性评审毕业设计' }],
        [['TT2 concluidos y aprobados (9 · mayo–noviembre 2026)', 'TT2 completed & approved (9 · May–Nov 2026)'],
         { fr: 'TT2 achevés et approuvés (9 · mai–nov. 2026)', de: 'TT2 abgeschlossen & genehmigt (9 · Mai–Nov. 2026)', zh: 'TT2 已完成并通过（9 · 2026年5–11月）' }],
        [['En curso · TT1 aprobado (2 · nov.–dic. 2026)', 'In progress · TT1 approved (2 · Nov–Dec 2026)'],
         { fr: 'En cours · TT1 approuvé (2 · nov.–déc. 2026)', de: 'Laufend · TT1 genehmigt (2 · Nov.–Dez. 2026)', zh: '进行中 · TT1 已通过（2 · 2026年11–12月）' }],
        [['Corpus (Hugging Face)', 'Dataset (Hugging Face)'],
         { fr: 'Jeu de données (Hugging Face)', de: 'Datensatz (Hugging Face)', zh: '数据集 (Hugging Face)' }],
        [['Referencias Ford / Weldmation (LinkedIn)', 'Ford / Weldmation posts (LinkedIn)'],
         { fr: 'Publications Ford / Weldmation (LinkedIn)', de: 'Ford / Weldmation Beiträge (LinkedIn)', zh: 'Ford / Weldmation 动态（LinkedIn）' }],
        [['Weldmation de México (Prezi)', 'Weldmation de México (Prezi)'],
         { fr: 'Weldmation de México (Prezi)', de: 'Weldmation de México (Prezi)', zh: 'Weldmation de México（Prezi）' }],
        [['Caso de estudio TTEC (equipo en México)', 'TTEC Client Story (Mexico team)'],
         { fr: 'Étude de cas TTEC (équipe au Mexique)', de: 'TTEC-Fallstudie (Team in Mexiko)', zh: 'TTEC 客户案例（墨西哥团队）' }],

        // Contact / misc
        [['Copiar correo', 'Copy email'], { fr: 'Copier l’e-mail', de: 'E-Mail kopieren', zh: '复制邮箱' }],
        [['Traducir', 'Translate'], { fr: 'Traduire', de: 'Übersetzen', zh: '翻译' }],
        [['Saltar al contenido', 'Skip to content'], { fr: 'Aller au contenu', de: 'Zum Inhalt springen', zh: '跳至正文' }],
        [['Todos los derechos reservados.', 'All rights reserved.'], { fr: 'Tous droits réservés.', de: 'Alle Rechte vorbehalten.', zh: '保留所有权利。' }]
    ];

    // Build fast lookup map normalized by whitespace
    function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
    var DICT = {};
    PAIRS.forEach(function (entry) {
        var keys = entry[0], vals = entry[1];
        keys.forEach(function (k) {
            DICT[norm(k)] = vals;
        });
    });

    function translateTextNode(node, lang) {
        var raw = node.nodeValue;
        if (!raw) return;
        var trimmed = norm(raw);
        if (!trimmed) return;
        if (!node._origText) node._origText = raw;
        var origTrim = norm(node._origText);
        if (lang === detectBaseLang()) {
            node.nodeValue = node._origText;
            return;
        }
        var hit = DICT[origTrim];
        if (hit && hit[lang]) {
            var lead = (node._origText.match(/^\s*/) || [''])[0];
            var trail = (node._origText.match(/\s*$/) || [''])[0];
            node.nodeValue = lead + hit[lang] + trail;
        }
    }

    var SELECTORS = [
        '.a-nav a', '.navbar-nav .nav-link', '.language-switch a',
        '.a-chip', '.a-hero-title', '.a-hero-sub', '.a-btn',
        '.hero-subtitle', '.hero-description', '.a-stat .lbl', '.a-stat .lbl small', '.a-stat-l', '.a-stat-label',
        '.ea-bento-lbl', '.ea-pc-loc',
        '.a-section-title', '.section-title', '.a-section-sub', '.section-subtitle',
        '.stores-title', '.web-theme-pill', '.web-paper-card h4', '.web-paper-link',
        '.cv-skill h4', '.legend-pill', '.category-header h4', '.tech-icons-title', '.spec-title', '.spec-item span',
        '#extra .cv-item h4', '#scholarships-honors .certifications-title', '.certifications-title',
        '.pub-filter', '.pub-doi', '.pub-cite-btn', '.pub-translate-btn', '.talks-title',
        '.academic-cv-head h3', '.academic-cv-head h4', '.academic-tt-sub', '.academic-details summary', '.open-packages-title', '.academic-link-pill',
        '.contrib-tab', '.copy-email-btn', '.ea-skip-link', 'footer p'
    ].join(',');

    function applyTranslations(lang) {
        var isExtra = EXTRA_LANGS.indexOf(lang) !== -1;
        document.documentElement.lang = SUPPORTED[lang] ? SUPPORTED[lang].htmlLang : 'es';

        if (!document._origTitle) document._origTitle = document.title;
        if (isExtra && DICT[norm(document._origTitle)] && DICT[norm(document._origTitle)][lang]) {
            document.title = DICT[norm(document._origTitle)][lang];
        } else if (!isExtra) {
            document.title = document._origTitle;
        }

        document.querySelectorAll(SELECTORS).forEach(function (el) {
            if (el.closest('.ea-lang-picker')) return;
            el.childNodes.forEach(function (child) {
                if (child.nodeType === 3) translateTextNode(child, lang);
            });
        });

        // Rich-HTML Hero H1 (preserves <span class="hl"> highlight)
        var HERO_H1_HTML = {
            fr: 'Bonjour, je suis Gabriel : je crée des apps <span class="hl">Android &amp; iOS</span>, des jeux et des outils pédagogiques',
            de: 'Hallo, ich bin Gabriel: Ich entwickle <span class="hl">Android- &amp; iOS-Apps</span>, Spiele und Lernwerkzeuge',
            zh: '你好，我是 Gabriel：开发 <span class="hl">Android 与 iOS</span> 应用、游戏与教学工具'
        };
        document.querySelectorAll('.a-hero-title').forEach(function (h1) {
            if (!h1.dataset.origHtml) h1.dataset.origHtml = h1.innerHTML;
            if (isExtra && HERO_H1_HTML[lang]) h1.innerHTML = HERO_H1_HTML[lang];
            else h1.innerHTML = h1.dataset.origHtml;
        });

        // Search input placeholders
        document.querySelectorAll('.contrib-search').forEach(function (inp) {
            if (!inp.dataset.origPh) inp.dataset.origPh = inp.placeholder || '';
            if (lang === 'fr') inp.placeholder = 'Rechercher projet, @auteur ou technologie…';
            else if (lang === 'de') inp.placeholder = 'Projekt, @Autor oder Technologie suchen…';
            else if (lang === 'zh') inp.placeholder = '搜索项目、@作者或技术…';
            else inp.placeholder = inp.dataset.origPh;
        });

        // Preserve ?lang=fr|de|zh when switching between Android and Full-Stack views
        document.querySelectorAll('a.a-switch, .language-switch a[href^="android"]').forEach(function (a) {
            if (!a.dataset.origHref) a.dataset.origHref = a.getAttribute('href') || '';
            var base = a.dataset.origHref.split('?')[0];
            a.setAttribute('href', isExtra ? (base + '?lang=' + lang) : base);
        });
    }

    function mountPicker(initialLang, baseLang, pair) {
        var legacyLink = document.querySelector('.a-nav a.a-lang')
            || document.querySelector('.language-switch a[href="index-fullstack.html"], .language-switch a[href="index-es-fullstack.html"]');
        if (!legacyLink || document.querySelector('.ea-lang-picker')) return;

        legacyLink.hidden = true;
        legacyLink.setAttribute('aria-hidden', 'true');

        var picker = document.createElement('div');
        picker.className = 'ea-lang-picker';

        var trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'ea-lang-trigger';
        trigger.setAttribute('aria-haspopup', 'menu');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.innerHTML =
            '<i class="fas fa-globe" aria-hidden="true"></i> ' +
            '<span class="ea-lang-code">' + SUPPORTED[initialLang].code + '</span> ' +
            '<i class="fas fa-chevron-down ea-lang-caret" aria-hidden="true"></i>';

        var menu = document.createElement('div');
        menu.className = 'ea-lang-menu';
        menu.setAttribute('role', 'menu');
        menu.hidden = true;

        function makeOption(code) {
            var info = SUPPORTED[code];
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ea-lang-opt' + (code === initialLang ? ' active' : '');
            btn.setAttribute('role', 'menuitem');
            btn.setAttribute('data-lang-opt', code);
            btn.innerHTML =
                '<span class="ea-lang-opt-code">' + info.code + '</span>' +
                '<span class="ea-lang-opt-name">' + info.native + '</span>' +
                '<i class="fas fa-check ea-lang-check" aria-hidden="true"></i>';
            btn.addEventListener('click', function () { selectLang(code); });
            return btn;
        }

        ['es', 'en', 'fr'].forEach(function (c) { menu.appendChild(makeOption(c)); });

        var moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'ea-lang-more-btn';
        moreBtn.setAttribute('aria-expanded', 'false');
        moreBtn.innerHTML =
            '<span class="ea-lang-more-lbl">' + (MORE_LABEL[initialLang] || MORE_LABEL.es) + '</span> ' +
            '<i class="fas fa-chevron-down" aria-hidden="true"></i>';

        var extraBox = document.createElement('div');
        extraBox.className = 'ea-lang-extra';
        extraBox.hidden = true;
        ['de', 'zh'].forEach(function (c) { extraBox.appendChild(makeOption(c)); });

        moreBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var open = extraBox.hidden;
            extraBox.hidden = !open;
            moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            moreBtn.classList.toggle('open', open);
        });

        menu.appendChild(moreBtn);
        menu.appendChild(extraBox);
        picker.appendChild(trigger);
        picker.appendChild(menu);

        legacyLink.parentNode.insertBefore(picker, legacyLink.nextSibling);

        function setOpen(open) {
            menu.hidden = !open;
            trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
            picker.classList.toggle('open', open);
        }

        function syncPickerUI(lang) {
            trigger.querySelector('.ea-lang-code').textContent = SUPPORTED[lang].code;
            moreBtn.querySelector('.ea-lang-more-lbl').textContent = MORE_LABEL[lang] || MORE_LABEL.es;
            menu.querySelectorAll('.ea-lang-opt').forEach(function (o) {
                o.classList.toggle('active', o.getAttribute('data-lang-opt') === lang);
            });
            if (lang === 'de' || lang === 'zh') {
                extraBox.hidden = false;
                moreBtn.setAttribute('aria-expanded', 'true');
                moreBtn.classList.add('open');
            }
        }

        function selectLang(code) {
            setOpen(false);
            if (code === 'es' || code === 'en') {
                try { localStorage.removeItem('ea-lang'); } catch (e) {}
                var target = pair[code];
                var current = (window.location.pathname || '').split('/').pop() || pair.es;
                if (current === target) {
                    if (window.location.search.indexOf('lang=') !== -1) {
                        window.location.href = target;
                    } else {
                        syncPickerUI(code);
                        applyTranslations(code);
                    }
                } else {
                    window.location.href = target;
                }
                return;
            }
            try { localStorage.setItem('ea-lang', code); } catch (e) {}
            try {
                var u = new URL(window.location.href);
                u.searchParams.set('lang', code);
                window.history.replaceState({}, '', u.toString());
            } catch (e) {}
            syncPickerUI(code);
            applyTranslations(code);
        }

        trigger.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(menu.hidden);
        });
        document.addEventListener('click', function (e) {
            if (!picker.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });

        syncPickerUI(initialLang);
    }

    document.addEventListener('DOMContentLoaded', function () {
        var baseLang = detectBaseLang();
        var pair = detectPagePair();
        var initialLang = getInitialLang(baseLang);
        mountPicker(initialLang, baseLang, pair);
        if (EXTRA_LANGS.indexOf(initialLang) !== -1) {
            // Defer slightly so main.js has mounted Bento strip, print/cite buttons & tabs
            setTimeout(function () { applyTranslations(initialLang); }, 60);
        }
    });
})();
