import {
  BiStudyItem,
  Language,
  ProjectCategory,
  ProjectId,
  ProjectScreenshot,
  ServiceKey,
} from '../types';

export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export const FOUNDER_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDE2of62kKjoFQGcU3p4mbN62nWOXrJ9R3rXoih6ZKPcIrqkQOyxveIguCfuyKtkpH3lSr_av3d5piqFMHdFUgpzZSU--IxhnOljMuHXSxSA6frElD0g-vyoVXe785XFO_C91fNIeTuTykCB4YOFMnnOZ6yAK_lhlSM-UFyurVhlCOO8_ohGcwJH4un0fEae89fDKMUv8idLRyzblVI_l_-I9Lh_Es3daq3g0IV7Ey0Ux_fiLpUBz02Mnqe';

export const STUDIO_CONTACT = {
  email: 'malakkharbech9@gmail.com',
  phoneDisplay: '+216 24 085 210',
  phoneHref: 'tel:+21624085210',
  whatsappBase: 'https://wa.me/21624085210',
  linkedinHref: 'https://www.linkedin.com/in/malak-kharbech-0a44b2166/',
  linkedinLabel: 'LinkedIn — Malak Kharbech',
  githubHref: 'https://github.com/malak-kh-afk',
  githubLabel: 'GitHub — malak-kh-afk',
};

export interface StudioTranslations {
  seoTitle: string;
  seoDescription: string;
  seoLocale: string;
  primaryNavLabel: string;
  languageSelectorLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  brandLocation: string;
  navHome: string;
  navServices: string;
  navWork: string;
  navAbout: string;
  navContact: string;
  ctaStart: string;
  ctaExplore: string;
  heroLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDesc: string;
  heroTagline: string;
  heroSupport: string;
  heroFeaturedWork: string;
  servicesEyebrow: string;
  servicesTitle: string;
  servicesIntro: string;
  servicesDiscuss: string;
  workEyebrow: string;
  workTitle: string;
  workDesc: string;
  workNote: string;
  workViewCase: string;
  workViewAll: string;
  liveSiteLabel: string;
  liveAppLabel: string;
  openImageHint: string;
  advantageEyebrow: string;
  advantageTitle: string;
  advantageIntro: string;
  processEyebrow: string;
  processTitle: string;
  aboutEyebrow: string;
  founderName: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  aboutEduLabel: string;
  aboutEduVal: string;
  aboutFocusLabel: string;
  aboutFocusVal: string;
  aboutCertsLabel: string;
  aboutCertsVal: string;
  bandTitleHome: string;
  bandTitlePortfolio: string;
  contactEyebrow: string;
  contactTitle: string;
  contactDesc: string;
  contactChannels: string;
  copiedLabel: string;
  copyLabel: string;
  copyFailed: string;
  formName: string;
  formNamePlaceholder: string;
  formEmail: string;
  formEmailPlaceholder: string;
  formCompany: string;
  formCompanyPlaceholder: string;
  formCountry: string;
  formCountryPlaceholder: string;
  formService: string;
  formServicePlaceholder: string;
  formBudget: string;
  formBudgetPlaceholder: string;
  formTimeline: string;
  formTimelinePlaceholder: string;
  formDesc: string;
  formDescPlaceholder: string;
  formReady: string;
  formProviderNotice: string;
  formSubmit: string;
  formNote: string;
  formSuccessTitle: string;
  formErrorMessage: string;
  formNotConfigured: string;
  formSubmitting: string;
  formSendEmail: string;
  formSendWhatsApp: string;
  formSendAnother: string;
  portfolioEyebrow: string;
  portfolioTitle: string;
  portfolioDesc: string;
  portfolioNote: string;
  filterAll: (count: number) => string;
  filterPlatform: string;
  filterAi: string;
  filterData: string;
  filterAllShort: (count: number) => string;
  filterPlatformShort: string;
  filterAiShort: string;
  filterDataShort: string;
  showingLabel: (visible: number, total: number) => string;
  statusLive: string;
  statusCompleted: string;
  statusInDevelopment: string;
  originClient: string;
  originFounder: string;
  originAcademic: string;
  originCollaborative: string;
  demoVideoLabel: string;
  caseChallenge: string;
  caseSolution: string;
  caseArchitecture: string;
  caseCta: string;
  caseInspect: string;
  caseClose: string;
  footerDesc: string;
  footerQuote: string;
  footerServices: string;
  footerProjects: string;
  footerConnect: string;
  footerCopy: string;
  serviceOptions: string[];
  budgetOptions: string[];
}

export const TRANSLATIONS: Record<Language, StudioTranslations> = {
  en: {
    seoTitle: 'MK Digital Studio — Web, Data & Digital Solutions',
    seoDescription:
      'Independent digital studio founded by Malak Kharbech in Tunisia. Web development, business intelligence, custom business tools, and practical automation.',
    seoLocale: 'en_US',
    primaryNavLabel: 'Primary navigation',
    languageSelectorLabel: 'Language selector',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    brandLocation: 'Tunisia & Worldwide',
    navHome: 'Home',
    navServices: 'Services',
    navWork: 'Our Work',
    navAbout: 'About',
    navContact: 'Contact',
    ctaStart: 'Start a Project',
    ctaExplore: 'Explore Our Work',
    heroLabel: 'Independent Digital Solutions Studio · Tunisia & Worldwide',
    heroTitle: 'Your ideas deserve more than just an idea.',
    heroSubtitle:
      'We design, build and deliver websites, dashboards, and practical digital tools that help businesses work smarter and grow.',
    heroDesc:
      'From live client websites like Moon Architecte to business platforms like Souqi, Power BI dashboards, and AI automation—real work built to ship.',
    heroTagline: 'We turn ideas into digital solutions.',
    heroSupport:
      'Web development, business intelligence, and custom software built around measurable business needs.',
    heroFeaturedWork: 'Featured project · Client work',
    servicesEyebrow: 'Studio Capabilities',
    servicesTitle: 'What can we build for you?',
    servicesIntro:
      'Every project starts with a clear goal, realistic timeline, and direct collaboration from first sketch to launch.',
    servicesDiscuss: 'Discuss Your Project',
    workEyebrow: 'Selected Work · Live Sites, Apps & Dashboards',
    workTitle: 'Selected work. Clear details.',
    workDesc:
      'Live websites, deployed web applications, real UI screenshots, and documented Power BI & AI projects.',
    workNote:
      'Click any screenshot to zoom in, or jump directly to the live website and GitHub README.',
    workViewCase: 'View Case Study',
    workViewAll: 'View Full Portfolio',
    liveSiteLabel: 'Live Website',
    liveAppLabel: 'Live App',
    openImageHint: 'Click to enlarge',
    advantageEyebrow: 'Studio Advantage',
    advantageTitle: 'Small studio. Thoughtful solutions.',
    advantageIntro:
      'Working directly with the founder means clear answers, realistic timelines, and no agency handoff friction.',
    processEyebrow: 'Process',
    processTitle: 'How we work',
    aboutEyebrow: 'About the Founder · Malak Kharbech',
    founderName: 'Malak Kharbech',
    aboutTitle: 'Technology with purpose. Solutions with intention.',
    aboutP1:
      'Malak is the founder of MK Digital Studio, a technology and data-focused independent studio based in Tunisia.',
    aboutP2:
      'A Big Data & Data Analysis graduate from Université Centrale, Tunis (2023–2026) with ongoing studies in Artificial Intelligence, she combines analytical clarity with reliable web and product engineering.',
    aboutP3:
      'Her focus is straightforward: understand the business problem, pick the right tool, and deliver something clean that actually gets used.',
    aboutEduLabel: 'Academic Background',
    aboutEduVal: "Bachelor's in Big Data & Data Analysis · Université Centrale (2023–2026)",
    aboutFocusLabel: 'Technical Focus',
    aboutFocusVal: 'Full-Stack Web, Business Intelligence & Applied AI',
    aboutCertsLabel: 'Certifications',
    aboutCertsVal: 'AWS Cloud Foundations · Coding & Data Analytics (Honoris)',
    bandTitleHome: 'Every project starts with a conversation.',
    bandTitlePortfolio: "Have a challenge like one of these? Let's build your solution.",
    contactEyebrow: 'Project Inquiry',
    contactTitle: "Have a project in mind? Let's make it happen.",
    contactDesc:
      'Share what you want to launch, automate, or understand. Send the brief directly via WhatsApp or email in one click.',
    contactChannels: 'Direct Channels',
    copiedLabel: 'Copied',
    copyLabel: 'Copy',
    copyFailed: 'Could not copy. Select the text to copy it manually.',
    formName: 'Full name *',
    formNamePlaceholder: 'Amira Ben Salem',
    formEmail: 'Email *',
    formEmailPlaceholder: 'name@company.com',
    formCompany: 'Company / Business (Optional)',
    formCompanyPlaceholder: 'Studio or organization name',
    formCountry: 'Country *',
    formCountryPlaceholder: 'Tunisia, France, Canada...',
    formService: 'Type of service *',
    formServicePlaceholder: 'Select a service',
    formBudget: 'Approximate budget *',
    formBudgetPlaceholder: 'Select budget range',
    formTimeline: 'Expected timeline',
    formTimelinePlaceholder: 'e.g. 2–4 weeks, or flexible',
    formDesc: 'Project description *',
    formDescPlaceholder: 'Tell us your goal, what you need built, or the problem you want to solve...',
    formReady: 'Your details are not saved in this browser. Choose a send option to contact the studio.',
    formProviderNotice: 'When submitted, your inquiry is sent through Formspree to the studio. It is not saved in this browser.',
    formSubmit: 'Send Project Inquiry',
    formNote: 'Your project inquiry has been sent. We’ll be in touch soon.',
    formSuccessTitle: 'Inquiry sent',
    formErrorMessage: 'We could not send your inquiry. Please try again or contact us directly.',
    formNotConfigured: 'The online form is not connected yet. Send your prepared brief by email or WhatsApp instead.',
    formSubmitting: 'Sending…',
    formSendEmail: 'Send via Email',
    formSendWhatsApp: 'Send via WhatsApp',
    formSendAnother: 'Send Another Inquiry',
    portfolioEyebrow: 'Case Studies & Live Work · Tunisia & Worldwide',
    portfolioTitle: 'Selected work. Clear details.',
    portfolioDesc:
      'Live client and founder-built websites, real Power BI screenshots, and full product UI captures from CloudForge, Souqi, and more.',
    portfolioNote:
      'Click any screenshot inside a case study to view it full screen.',
    filterAll: (count) => `All Projects (${count})`,
    filterPlatform: 'Websites & Business Apps',
    filterAi: 'AI & Automation',
    filterData: 'Data & Business Intelligence',
    filterAllShort: (count) => `All (${count})`,
    filterPlatformShort: 'Web & Apps',
    filterAiShort: 'AI',
    filterDataShort: 'Data & BI',
    showingLabel: (visible, total) => `Showing ${visible} of ${total} projects`,
    statusLive: 'Live',
    statusCompleted: 'Completed',
    statusInDevelopment: 'In development',
    originClient: 'Client project',
    originFounder: 'Founder-built',
    originAcademic: 'Academic study',
    originCollaborative: 'Collaborative project',
    demoVideoLabel: 'Project demonstration',
    caseChallenge: 'Challenge',
    caseSolution: 'Solution',
    caseArchitecture: 'Highlights & Architecture',
    caseCta: 'Build Something Similar',
    caseInspect: 'Inspect Details',
    caseClose: 'Close',
    footerDesc:
      'Independent digital solutions studio founded by Malak Kharbech in Tunisia, serving local and international businesses.',
    footerQuote: '"Built with purpose. Powered by ideas."',
    footerServices: 'Services',
    footerProjects: 'Projects',
    footerConnect: 'Connect',
    footerCopy: '© 2026 MK Digital Studio. All rights reserved.',
    serviceOptions: [
      'Website Development',
      'E-commerce',
      'Data Analytics & BI',
      'Custom Business Software',
      'Automation & AI',
      'Other',
    ],
    budgetOptions: [
      'Under $250',
      '$250–$500',
      '$500–$1,000',
      '$1,000–$3,000',
      'Above $3,000',
      'Not sure yet',
    ],
  },
  fr: {
    seoTitle: 'MK Digital Studio — Web, Data & Solutions Numériques',
    seoDescription:
      'Studio numérique indépendant fondé par Malak Kharbech en Tunisie. Développement web, business intelligence, outils métier et automatisation.',
    seoLocale: 'fr_FR',
    primaryNavLabel: 'Navigation principale',
    languageSelectorLabel: 'Choix de la langue',
    openMenuLabel: 'Ouvrir le menu de navigation',
    closeMenuLabel: 'Fermer le menu de navigation',
    brandLocation: 'Tunisie & International',
    navHome: 'Accueil',
    navServices: 'Services',
    navWork: 'Projets',
    navAbout: 'À propos',
    navContact: 'Contact',
    ctaStart: 'Démarrer un projet',
    ctaExplore: 'Découvrir nos projets',
    heroLabel: 'Studio Indépendant de Solutions Digitales · Tunisie & International',
    heroTitle: "Vos idées méritent plus qu'une simple idée.",
    heroSubtitle:
      'Nous concevons et livrons des sites web, tableaux de bord et outils digitaux qui aident les entreprises à grandir.',
    heroDesc:
      "Du site vitrine en ligne pour Moon Architecte à la plateforme Souqi, nos tableaux de bord Power BI et l'automatisation IA — du concret prêt à l'emploi.",
    heroTagline: 'Nous transformons les idées en solutions digitales.',
    heroSupport:
      'Développement web, business intelligence et logiciels métier pensés pour vos objectifs réels.',
    heroFeaturedWork: 'Projet à la une · Projet client',
    servicesEyebrow: 'Expertises du Studio',
    servicesTitle: 'Que pouvons-nous construire pour vous ?',
    servicesIntro:
      'Chaque projet démarre avec un objectif précis, un délai réaliste et un échange direct jusqu’à la mise en ligne.',
    servicesDiscuss: 'Discuter de votre projet',
    workEyebrow: 'Réalisations · Sites en ligne, Apps & Dashboards',
    workTitle: 'Des produits réels. Une exécution concrète.',
    workDesc:
      'Sites livrés, applications déployées, vraies captures d’interface et études Power BI & IA documentées.',
    workNote:
      'Cliquez sur une capture pour l’agrandir ou ouvrez directement le site en ligne et le dépôt GitHub.',
    workViewCase: "Voir l'étude de cas",
    workViewAll: 'Voir tout le portfolio',
    liveSiteLabel: 'Site en ligne',
    liveAppLabel: 'App en ligne',
    openImageHint: 'Cliquer pour agrandir',
    advantageEyebrow: 'Atout du Studio',
    advantageTitle: 'Petit studio. Solutions réfléchies.',
    advantageIntro:
      'Travailler directement avec la fondatrice garantit des réponses claires, des délais réalistes et un suivi sans intermédiaire.',
    processEyebrow: 'Processus',
    processTitle: 'Notre méthode',
    aboutEyebrow: 'À propos de la fondatrice · Malak Kharbech',
    founderName: 'Malak Kharbech',
    aboutTitle: 'La technologie avec du sens. Des solutions avec intention.',
    aboutP1:
      'Malak est la fondatrice de MK Digital Studio, un studio indépendant basé en Tunisie spécialisé dans la technologie et la donnée.',
    aboutP2:
      "Diplômée en Big Data et Analyse de Données à l'Université Centrale de Tunis (2023–2026) et poursuivant des études en Intelligence Artificielle, elle allie rigueur analytique et développement web fiable.",
    aboutP3:
      'Son approche est simple : comprendre le besoin métier, choisir le bon outil et livrer un produit soigné qui sert vraiment.',
    aboutEduLabel: 'Parcours académique',
    aboutEduVal: 'Licence Big Data & Analyse de Données · Université Centrale (2023–2026)',
    aboutFocusLabel: 'Expertise technique',
    aboutFocusVal: 'Web Full-Stack, Business Intelligence & IA Appliquée',
    aboutCertsLabel: 'Certifications',
    aboutCertsVal: 'AWS Cloud Foundations · Coding & Data Analytics (Honoris)',
    bandTitleHome: 'Chaque projet commence par une conversation.',
    bandTitlePortfolio: 'Un défi similaire en tête ? Construisons votre solution.',
    contactEyebrow: 'Demande de Projet',
    contactTitle: 'Un projet en tête ? Concrétisons-le ensemble.',
    contactDesc:
      'Décrivez ce que vous souhaitez lancer, automatiser ou analyser. Envoyez votre brief en un clic sur WhatsApp ou par e-mail.',
    contactChannels: 'Canaux Directs',
    copiedLabel: 'Copié',
    copyLabel: 'Copier',
    copyFailed: 'Copie impossible. Sélectionnez le texte pour le copier manuellement.',
    formName: 'Nom complet *',
    formNamePlaceholder: 'Amira Ben Salem',
    formEmail: 'E-mail *',
    formEmailPlaceholder: 'nom@entreprise.com',
    formCompany: 'Entreprise / Organisation (Optionnel)',
    formCompanyPlaceholder: 'Nom du studio ou de la société',
    formCountry: 'Pays *',
    formCountryPlaceholder: 'Tunisie, France, Canada...',
    formService: 'Type de service *',
    formServicePlaceholder: 'Choisir un service',
    formBudget: 'Budget approximatif *',
    formBudgetPlaceholder: 'Choisir une fourchette',
    formTimeline: 'Délai souhaité',
    formTimelinePlaceholder: 'ex. 2–4 semaines, ou flexible',
    formDesc: 'Description du projet *',
    formDescPlaceholder: 'Expliquez votre objectif, le besoin ou le problème à résoudre...',
    formReady: 'Vos informations ne sont pas enregistrées dans ce navigateur. Choisissez un moyen pour contacter le studio.',
    formProviderNotice: 'À l’envoi, votre demande passe par Formspree pour parvenir au studio. Elle n’est pas enregistrée dans ce navigateur.',
    formSubmit: 'Envoyer la demande',
    formNote: 'Votre demande a été envoyée. Nous vous répondrons prochainement.',
    formSuccessTitle: 'Demande envoyée',
    formErrorMessage: 'Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous directement.',
    formNotConfigured: 'Le formulaire en ligne n’est pas encore connecté. Envoyez votre brief par e-mail ou WhatsApp.',
    formSubmitting: 'Envoi en cours…',
    formSendEmail: 'Envoyer par e-mail',
    formSendWhatsApp: 'Envoyer sur WhatsApp',
    formSendAnother: 'Envoyer une autre demande',
    portfolioEyebrow: 'Études de Cas & Projets en Ligne · Tunisie & International',
    portfolioTitle: 'Projets sélectionnés. Détails transparents.',
    portfolioDesc:
      "Sites en ligne, vraies captures Power BI et écrans produits complets issus de CloudForge, Souqi et Moon Architecte.",
    portfolioNote:
      'Cliquez sur n’importe quelle capture pour l’afficher en plein écran.',
    filterAll: (count) => `Tous les projets (${count})`,
    filterPlatform: 'Sites Web & Apps Métier',
    filterAi: 'IA & Automatisation',
    filterData: 'Data & Business Intelligence',
    filterAllShort: (count) => `Tous (${count})`,
    filterPlatformShort: 'Web & Apps',
    filterAiShort: 'IA',
    filterDataShort: 'Data & BI',
    showingLabel: (visible, total) => `Affichage de ${visible} sur ${total} projets`,
    statusLive: 'En ligne',
    statusCompleted: 'Terminé',
    statusInDevelopment: 'En développement',
    originClient: 'Projet client',
    originFounder: 'Créé par la fondatrice',
    originAcademic: 'Projet académique',
    originCollaborative: 'Projet collaboratif',
    demoVideoLabel: 'Démonstration du projet',
    caseChallenge: 'Défi',
    caseSolution: 'Solution',
    caseArchitecture: 'Points clés & Architecture',
    caseCta: 'Créer une solution similaire',
    caseInspect: 'Voir les détails',
    caseClose: 'Fermer',
    footerDesc:
      'Studio indépendant de solutions digitales fondé par Malak Kharbech en Tunisie, au service des entreprises locales et internationales.',
    footerQuote: '« Construit avec sens. Propulsé par les idées. »',
    footerServices: 'Services',
    footerProjects: 'Projets',
    footerConnect: 'Contact',
    footerCopy: '© 2026 MK Digital Studio. Tous droits réservés.',
    serviceOptions: [
      'Développement Web',
      'E-commerce',
      'Data Analytics & BI',
      'Logiciel métier sur mesure',
      'Automatisation & IA',
      'Autre',
    ],
    budgetOptions: [
      'Moins de 250 $',
      '250–500 $',
      '500–1 000 $',
      '1 000–3 000 $',
      'Plus de 3 000 $',
      'Pas encore défini',
    ],
  },
  ar: {
    seoTitle: 'MK Digital Studio — الويب والبيانات والحلول الرقمية',
    seoDescription:
      'استوديو رقمي مستقل أسسته ملاك خرباش في تونس. تطوير الويب وذكاء الأعمال وأدوات الشركات والأتمتة العملية.',
    seoLocale: 'ar_TN',
    primaryNavLabel: 'التنقل الرئيسي',
    languageSelectorLabel: 'اختيار اللغة',
    openMenuLabel: 'فتح قائمة التنقل',
    closeMenuLabel: 'إغلاق قائمة التنقل',
    brandLocation: 'تونس والعالم',
    navHome: 'الرئيسية',
    navServices: 'الخدمات',
    navWork: 'أعمالنا',
    navAbout: 'من نحن',
    navContact: 'تواصل معنا',
    ctaStart: 'ابدأ مشروعك',
    ctaExplore: 'استكشف أعمالنا',
    heroLabel: 'استوديو مستقل للحلول الرقمية · تونس والعالم',
    heroTitle: 'أفكارك تستحق أكثر من مجرد فكرة.',
    heroSubtitle:
      'نصمم ونبني مواقع ولوحات تحكم وأدوات رقمية عملية تساعد الشركات على العمل بذكاء والنمو.',
    heroDesc:
      'من موقع مكتب الهندسة المعمارية Moon Architecte المباشر إلى تطبيق Souqi ولوحات Power BI وأتمتة الذكاء الاصطناعي — أعمال حقيقية منجزة.',
    heroTagline: 'نحوّل الأفكار إلى حلول رقمية.',
    heroSupport:
      'تطوير الويب وذكاء الأعمال والبرمجيات المخصصة المصممة حول احتياجات عملك الفعلية.',
    heroFeaturedWork: 'مشروع مميز · مشروع لعميل',
    servicesEyebrow: 'قدرات الاستوديو',
    servicesTitle: 'ماذا يمكننا أن نبني لك؟',
    servicesIntro:
      'يبدأ كل مشروع بهدف واضح وجدول زمني واقعي وتواصل مباشر حتى الإطلاق.',
    servicesDiscuss: 'ناقش مشروعك',
    workEyebrow: 'أعمال مختارة · مواقع وتطبيقات ولوحات حقيقية',
    workTitle: 'أعمال مختارة. تفاصيل واضحة.',
    workDesc:
      'مواقع منشورة وتطبيقات ويب عاملة ولقطات شاشة حقيقية ومشاريع Power BI وذكاء اصطناعي موثقة.',
    workNote:
      'اضغط على أي صورة لتكبيرها، أو افتح الموقع المباشر وملف README على GitHub مباشرة.',
    workViewCase: 'عرض دراسة الحالة',
    workViewAll: 'عرض كامل الأعمال',
    liveSiteLabel: 'الموقع المباشر',
    liveAppLabel: 'التطبيق المباشر',
    openImageHint: 'اضغط للتكبير',
    advantageEyebrow: 'مميزات الاستوديو',
    advantageTitle: 'استوديو صغير. حلول مدروسة.',
    advantageIntro:
      'العمل المباشر مع المؤسِّسة يعني إجابات واضحة ومواعيد واقعية دون تعقيدات الوسطاء.',
    processEyebrow: 'منهجية العمل',
    processTitle: 'كيف نعمل',
    aboutEyebrow: 'عن المؤسِّسة · ملاك خرباش',
    founderName: 'ملاك خرباش',
    aboutTitle: 'تقنية هادفة. حلول مدروسة.',
    aboutP1:
      'ملاك هي مؤسِّسة MK Digital Studio، استوديو مستقل مقره تونس يركز على التكنولوجيا والبيانات.',
    aboutP2:
      'خريجة البيانات الضخمة وتحليل البيانات من الجامعة المركزية بتونس (2023–2026) مع دراسات مستمرة في الذكاء الاصطناعي، تجمع بين التفكير التحليلي وهندسة الويب الموثوقة.',
    aboutP3:
      'منهجها بسيط: فهم مشكلة العمل، اختيار الأداة المناسبة، وتسليم منتج نظيف يُستخدم فعلياً.',
    aboutEduLabel: 'المسار الأكاديمي',
    aboutEduVal: 'إجازة في البيانات الضخمة وتحليل البيانات · الجامعة المركزية (2023–2026)',
    aboutFocusLabel: 'التركيز التقني',
    aboutFocusVal: 'تطوير الويب المتكامل، ذكاء الأعمال والذكاء الاصطناعي التطبيقي',
    aboutCertsLabel: 'الشهادات',
    aboutCertsVal: 'AWS Cloud Foundations · البرمجة وتحليل البيانات (Honoris)',
    bandTitleHome: 'كل مشروع يبدأ بمحادثة.',
    bandTitlePortfolio: 'هل لديك تحدٍ مشابه؟ لنبنِ حلك الرقمي.',
    contactEyebrow: 'استفسار عن مشروع',
    contactTitle: 'هل لديك فكرة مشروع؟ لنحوّلها إلى واقع.',
    contactDesc:
      'شاركنا ما ترغب في إطلاقه أو أتمتته أو فهمه، وأرسل ملخصك مباشرة عبر واتساب أو البريد الإلكتروني.',
    contactChannels: 'قنوات التواصل المباشر',
    copiedLabel: 'تم النسخ',
    copyLabel: 'نسخ',
    copyFailed: 'تعذر النسخ. حدد النص لنسخه يدوياً.',
    formName: 'الاسم الكامل *',
    formNamePlaceholder: 'أميرة بن سالم',
    formEmail: 'البريد الإلكتروني *',
    formEmailPlaceholder: 'name@company.com',
    formCompany: 'الشركة / المؤسسة (اختياري)',
    formCompanyPlaceholder: 'اسم الشركة أو المؤسسة',
    formCountry: 'البلد *',
    formCountryPlaceholder: 'تونس، فرنسا، كندا...',
    formService: 'نوع الخدمة *',
    formServicePlaceholder: 'اختر خدمة',
    formBudget: 'الميزانية التقريبية *',
    formBudgetPlaceholder: 'اختر نطاق الميزانية',
    formTimeline: 'الإطار الزمني المتوقع',
    formTimelinePlaceholder: 'مثال: 2–4 أسابيع أو مرن',
    formDesc: 'وصف المشروع *',
    formDescPlaceholder: 'اشرح هدفك وما تحتاج إلى بنائه أو المشكلة التي تريد حلها...',
    formReady: 'لا تُحفظ بياناتك في هذا المتصفح. اختر وسيلة لإرسال استفسارك إلى الاستوديو.',
    formProviderNotice: 'عند الإرسال، يمر استفسارك عبر Formspree إلى الاستوديو. ولا يُحفظ في هذا المتصفح.',
    formSubmit: 'إرسال استفسار المشروع',
    formNote: 'تم إرسال استفسارك. سنتواصل معك قريباً.',
    formSuccessTitle: 'تم إرسال الاستفسار',
    formErrorMessage: 'تعذر إرسال الاستفسار. حاول مجدداً أو تواصل معنا مباشرة.',
    formNotConfigured: 'لم يتم ربط النموذج الإلكتروني بعد. أرسل ملخصك عبر البريد أو واتساب.',
    formSubmitting: 'جارٍ الإرسال…',
    formSendEmail: 'إرسال عبر البريد',
    formSendWhatsApp: 'إرسال عبر واتساب',
    formSendAnother: 'إرسال استفسار آخر',
    portfolioEyebrow: 'دراسات حالة وأعمال حية · تونس والعالم',
    portfolioTitle: 'أعمال مختارة. تفاصيل واضحة.',
    portfolioDesc:
      'مواقع منشورة، لقطات Power BI حقيقية، وواجهات فعلية من CloudForge وSouqi وMoon Architecte.',
    portfolioNote:
      'اضغط على أي صورة داخل دراسة الحالة لعرضها بحجم كامل.',
    filterAll: (count) => `جميع المشاريع (${count})`,
    filterPlatform: 'مواقع وتطبيقات الأعمال',
    filterAi: 'الذكاء الاصطناعي والأتمتة',
    filterData: 'البيانات وذكاء الأعمال',
    filterAllShort: (count) => `الكل (${count})`,
    filterPlatformShort: 'الويب والتطبيقات',
    filterAiShort: 'الذكاء الاصطناعي',
    filterDataShort: 'البيانات',
    showingLabel: (visible, total) => `عرض ${visible} من ${total} مشاريع`,
    statusLive: 'مباشر',
    statusCompleted: 'مكتمل',
    statusInDevelopment: 'قيد التطوير',
    originClient: 'مشروع لعميل',
    originFounder: 'من تنفيذ المؤسِّسة',
    originAcademic: 'مشروع أكاديمي',
    originCollaborative: 'مشروع تعاوني',
    demoVideoLabel: 'عرض توضيحي للمشروع',
    caseChallenge: 'التحدي',
    caseSolution: 'الحل',
    caseArchitecture: 'أبرز المزايا والبنية',
    caseCta: 'ابنِ حلاً مشابهاً',
    caseInspect: 'استعراض التفاصيل',
    caseClose: 'إغلاق',
    footerDesc:
      'استوديو مستقل للحلول الرقمية أسسته ملاك خرباش في تونس، لخدمة الشركات المحلية والدولية.',
    footerQuote: '« صُمم بهدف. ويقوده الإبداع. »',
    footerServices: 'الخدمات',
    footerProjects: 'المشاريع',
    footerConnect: 'تواصل معنا',
    footerCopy: '© 2026 MK Digital Studio. جميع الحقوق محفوظة.',
    serviceOptions: [
      'تطوير المواقع الإلكترونية',
      'التجارة الإلكترونية',
      'تحليل البيانات وذكاء الأعمال',
      'برمجيات أعمال مخصصة',
      'الأتمتة والذكاء الاصطناعي',
      'أخرى',
    ],
    budgetOptions: [
      'أقل من 250$',
      '250–500$',
      '500–1,000$',
      '1,000–3,000$',
      'أكثر من 3,000$',
      'غير محدد بعد',
    ],
  },
};

export interface ServiceDef {
  key: ServiceKey;
  indexLabel: string;
  inquiryServiceIndex: number;
  timeline: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  shortStack: Record<Language, string>;
  items: Record<Language, string[]>;
}

export const SERVICES: ServiceDef[] = [
  {
    key: 'web-dev',
    indexLabel: 'Service 01',
    inquiryServiceIndex: 0,
    timeline: {
      en: 'Typical delivery: 1–3 weeks',
      fr: 'Délai moyen : 1–3 semaines',
      ar: 'المدة المعتادة: 1–3 أسابيع',
    },
    title: {
      en: 'Web Development',
      fr: 'Développement Web',
      ar: 'تطوير الويب',
    },
    description: {
      en: 'Fast, responsive websites and portfolios that help your business look credible and turn visitors into inquiries.',
      fr: 'Des sites rapides et soignés qui renforcent votre crédibilité et transforment vos visiteurs en demandes.',
      ar: 'مواقع سريعة ومتجاوبة تعزز مصداقية نشاطك وتحوّل الزوار إلى عملاء محتملين.',
    },
    shortStack: {
      en: 'Business websites · Portfolios · E-commerce · Custom web apps',
      fr: 'Sites vitrines · Portfolios · E-commerce · Applications web',
      ar: 'مواقع شركات · محافظ أعمال · متاجر إلكترونية · تطبيقات مخصصة',
    },
    items: {
      en: [
        'Business & studio websites',
        'Landing pages',
        'E-commerce storefronts',
        'Custom web applications',
        'Mobile-first responsive builds',
      ],
      fr: [
        'Sites d’entreprise & cabinets',
        'Pages de destination',
        'Boutiques e-commerce',
        'Applications web sur mesure',
        'Design responsive mobile-first',
      ],
      ar: [
        'مواقع الشركات والمكاتب',
        'صفحات الهبوط',
        'المتاجر الإلكترونية',
        'تطبيقات ويب مخصصة',
        'تصميم متجاوب مع الهواتف',
      ],
    },
  },
  {
    key: 'data-bi',
    indexLabel: 'Service 02',
    inquiryServiceIndex: 2,
    timeline: {
      en: 'Typical delivery: 1–2 weeks',
      fr: 'Délai moyen : 1–2 semaines',
      ar: 'المدة المعتادة: 1–2 أسبوع',
    },
    title: {
      en: 'Data & Business Intelligence',
      fr: 'Data & Business Intelligence',
      ar: 'البيانات وذكاء الأعمال',
    },
    description: {
      en: 'Turn messy spreadsheets and raw databases into clear Power BI dashboards you can read in seconds.',
      fr: 'Transformez vos fichiers Excel et bases brutes en tableaux de bord Power BI clairs et actionnables.',
      ar: 'حوّل جداول Excel والبيانات الخام إلى لوحات Power BI واضحة تُفهم خلال ثوانٍ.',
    },
    shortStack: {
      en: 'Power BI · Data cleaning · Business reporting · SQL analysis',
      fr: 'Power BI · Nettoyage · Reporting · Analyse SQL',
      ar: 'Power BI · تنظيف البيانات · تقارير الأعمال · تحليل SQL',
    },
    items: {
      en: [
        'Power BI & DAX dashboards',
        'Data cleaning & preparation',
        'Executive KPI reporting',
        'Data visualization',
        'SQL & warehouse modeling',
      ],
      fr: [
        'Tableaux de bord Power BI & DAX',
        'Nettoyage & préparation',
        'Reporting KPI exécutif',
        'Visualisation de données',
        'Modélisation SQL & entrepôt',
      ],
      ar: [
        'لوحات تحكم Power BI وDAX',
        'تنظيف وتجهيز البيانات',
        'تقارير مؤشرات الأداء',
        'تصوير البيانات',
        'نمذجة SQL ومستودعات البيانات',
      ],
    },
  },
  {
    key: 'business-solutions',
    indexLabel: 'Service 03',
    inquiryServiceIndex: 3,
    timeline: {
      en: 'Typical delivery: 2–4 weeks',
      fr: 'Délai moyen : 2–4 semaines',
      ar: 'المدة المعتادة: 2–4 أسابيع',
    },
    title: {
      en: 'Digital Business Solutions',
      fr: 'Solutions Digitales Métier',
      ar: 'الحلول الرقمية للأعمال',
    },
    description: {
      en: 'Replace scattered notebooks and manual tracking with one simple tool for orders, stock, customers, and profit.',
      fr: 'Remplacez cahiers et tableurs dispersés par un outil simple pour vos commandes, stocks, clients et marges.',
      ar: 'استبدل الدفاتر والجداول المتفرقة بأداة واحدة سهلة للطلبات والمخزون والعملاء والأرباح.',
    },
    shortStack: {
      en: 'Inventory · Sales & orders · Expenses · Admin consoles',
      fr: 'Stocks · Ventes & commandes · Dépenses · Administration',
      ar: 'المخزون · المبيعات والطلبات · المصاريف · لوحات الإدارة',
    },
    items: {
      en: [
        'Inventory & SKU tracking',
        'Orders & customer management',
        'Expense & profit summaries',
        'Database-driven consoles',
        'Process digitalization',
      ],
      fr: [
        'Suivi des stocks & SKU',
        'Gestion commandes & clients',
        'Suivi des dépenses & marges',
        'Consoles pilotées par données',
        'Digitalisation des processus',
      ],
      ar: [
        'تتبع المخزون والمنتجات',
        'إدارة الطلبات والعملاء',
        'ملخصات المصاريف والأرباح',
        'أنظمة معتمدة على قواعد البيانات',
        'رقمنة العمليات اليومية',
      ],
    },
  },
  {
    key: 'automation-ai',
    indexLabel: 'Service 04',
    inquiryServiceIndex: 4,
    timeline: {
      en: 'Typical delivery: 2–4 weeks',
      fr: 'Délai moyen : 2–4 semaines',
      ar: 'المدة المعتادة: 2–4 أسابيع',
    },
    title: {
      en: 'Automation & AI',
      fr: 'Automatisation & IA',
      ar: 'الأتمتة والذكاء الاصطناعي',
    },
    description: {
      en: 'Cut repetitive manual work with practical automation pipelines, API integrations, and approval-safe AI assistants.',
      fr: 'Réduisez les tâches répétitives grâce à des flux automatisés, des API intégrées et des assistants IA contrôlés.',
      ar: 'قلّل المهام اليدوية المتكررة عبر مسارات أتمتة عملية وربط API ومساعدين أذكياء بمراجعة بشرية.',
    },
    shortStack: {
      en: 'Workflow automation · API integrations · AI assistants',
      fr: 'Automatisation · Intégrations API · Assistants IA',
      ar: 'أتمتة المهام · تكامل API · مساعدون بالذكاء الاصطناعي',
    },
    items: {
      en: [
        'Workflow automation',
        'API & webhook integrations',
        'Human-in-the-loop AI tools',
        'Custom internal assistants',
      ],
      fr: [
        'Automatisation des flux',
        'Intégrations API & webhooks',
        'Outils IA avec validation humaine',
        'Assistants internes sur mesure',
      ],
      ar: [
        'أتمتة سير العمل',
        'تكامل واجهات API',
        'أدوات ذكاء اصطناعي بمراجعة بشرية',
        'مساعدون داخليون مخصصون',
      ],
    },
  },
];

export const ADVANTAGE_ITEMS: {
  num: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
}[] = [
  {
    num: '01',
    title: {
      en: 'Direct Communication',
      fr: 'Communication directe',
      ar: 'تواصل مباشر',
    },
    body: {
      en: 'You talk straight to the person designing and building your product—no layers or delays.',
      fr: 'Vous échangez directement avec la personne qui conçoit et réalise votre projet.',
      ar: 'تتواصل مباشرة مع الشخص الذي يصمم ويبني مشروعك دون وسطاء أو تأخير.',
    },
  },
  {
    num: '02',
    title: {
      en: 'Built Around Your Goal',
      fr: 'Conçu pour votre objectif',
      ar: 'مصمم حول هدفك',
    },
    body: {
      en: 'Every layout, dashboard, and feature serves a clear business purpose.',
      fr: 'Chaque écran, tableau de bord et fonctionnalité répond à un besoin métier concret.',
      ar: 'كل واجهة ولوحة تحكم وميزة تخدم غرضاً عملياً واضحاً.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Practical Technology',
      fr: 'Technologie pragmatique',
      ar: 'تقنيات عملية',
    },
    body: {
      en: 'Reliable tools that are easy to host, maintain, and hand over—never over-engineered.',
      fr: 'Des outils fiables, faciles à héberger et à maintenir, sans complexité inutile.',
      ar: 'أدوات موثوقة وسهلة الاستضافة والصيانة والتسليم دون تعقيد غير ضروري.',
    },
  },
  {
    num: '04',
    title: {
      en: 'Transparent Delivery',
      fr: 'Livraison transparente',
      ar: 'تسليم شفاف',
    },
    body: {
      en: 'Clear milestones, live previews during development, and straightforward handover.',
      fr: 'Des étapes claires, des aperçus en ligne pendant le projet et une passation nette.',
      ar: 'مراحل واضحة ومعاينات مباشرة أثناء العمل وتسليم منظم.',
    },
  },
];

export const PROCESS_STEPS: {
  num: string;
  eyebrow: Record<Language, string>;
  title: Record<Language, string>;
  body: Record<Language, string>;
  highlight?: boolean;
}[] = [
  {
    num: '01',
    eyebrow: { en: '01 — Discover', fr: '01 — Découvrir', ar: '01 — استكشاف' },
    title: { en: 'Discover', fr: 'Découvrir', ar: 'استكشاف' },
    body: {
      en: 'A focused conversation about your goals, audience, references, budget, and constraints.',
      fr: 'Un échange ciblé sur vos objectifs, votre public, vos références, votre budget et vos contraintes.',
      ar: 'محادثة مركزة حول أهدافك وجمهورك والأمثلة والميزانية والقيود.',
    },
  },
  {
    num: '02',
    eyebrow: { en: '02 — Plan', fr: '02 — Planifier', ar: '02 — تخطيط' },
    title: { en: 'Plan', fr: 'Planifier', ar: 'تخطيط' },
    body: {
      en: 'Agree on written scope, deliverables, estimate, and schedule before work begins.',
      fr: 'Validez le périmètre, les livrables, l’estimation et le calendrier avant le démarrage.',
      ar: 'اتفق على نطاق العمل والمخرجات والتكلفة التقديرية والجدول قبل بدء التنفيذ.',
    },
  },
  {
    num: '03',
    eyebrow: { en: '03 — Build', fr: '03 — Construire', ar: '03 — بناء' },
    title: { en: 'Build', fr: 'Construire', ar: 'بناء' },
    body: {
      en: 'Design and build in agreed milestones, with previews and feedback along the way.',
      fr: 'Conception et réalisation par étapes convenues, avec aperçus et retours réguliers.',
      ar: 'تصميم وتنفيذ وفق مراحل متفق عليها، مع معاينات وملاحظات خلال العمل.',
    },
  },
  {
    num: '04',
    eyebrow: { en: '04 — Deliver', fr: '04 — Livrer', ar: '04 — تسليم' },
    title: { en: 'Deliver', fr: 'Livrer', ar: 'تسليم' },
    body: {
      en: 'Test, launch, and hand over access and documentation with any support agreed in the plan.',
      fr: 'Testez, mettez en ligne et transmettez les accès et la documentation selon le suivi convenu.',
      ar: 'اختبر وأطلق وسلّم صلاحيات الوصول والتوثيق وفق الدعم المتفق عليه في الخطة.',
    },
    highlight: true,
  },
];

export interface ProjectDef {
  id: ProjectId;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: Record<Language, string>;
  status: 'live' | 'completed' | 'in-development';
  origin: 'client' | 'founder' | 'academic' | 'collaborative';
  demoVideoUrl?: string;
  inquiryServiceIndex: number;
  title: Record<Language, string>;
  shortSummary: Record<Language, string>;
  fullSummary: Record<Language, string>;
  challenge: Record<Language, string>;
  solution: Record<Language, string>;
  architectureNotes: Record<Language, string[]>;
  stack: string[];
  liveUrl?: string;
  liveLabel?: 'site' | 'app';
  repoUrl?: string;
  gallery?: ProjectScreenshot[];
}

export const CLOUDFORGE_GALLERY: ProjectScreenshot[] = [
  {
    src: assetUrl('aistudio/draft_proposals_eccd821c.png'),
    label: 'Proposals',
    caption: 'Plan → Approval → Execution proposals queue with Approve & Deploy gates',
  },
  {
    src: assetUrl('aistudio/ressource_fleet_a27b96a5.png'),
    label: 'Fleet Operations',
    caption: 'Live resource fleet cards across OpenShift, Kubernetes, and VMware',
  },
  {
    src: assetUrl('aistudio/forge_assistant_8c8b492b.png'),
    label: 'Forge Assistant',
    caption: 'Natural-language AI request workspace with quick provisioning templates',
    trimTopBar: true,
  },
  {
    src: assetUrl('aistudio/inspect_resoources__1efef38f.png'),
    label: 'Inspector',
    caption: 'Container audit modal displaying generated OpenShift/Terraform specs & parameters',
    trimTopBar: true,
  },
  {
    src: assetUrl('aistudio/ressource_registry_87f1c420.png'),
    label: 'Registry',
    caption: 'Multi-provider resource registry filtering VMware, OpenShift, AWS & OpenStack',
    trimTopBar: true,
  },
];

export const SHOPNA_GALLERY: ProjectScreenshot[] = [
  {
    src: assetUrl('github/shopna_storefront.png'),
    label: 'Storefront',
    caption: 'ShopNa customer storefront hero with product browsing, cart, login & registration',
  },
  {
    src: assetUrl('github/shopna_admin.png'),
    label: 'Admin Dashboard',
    caption: 'ShopNa admin panel with user & product KPIs, recent sign-ups, and low stock alerts',
  },
];

export const BI_STUDIES: BiStudyItem[] = [
  {
    id: 'baby-dashboard',
    title: 'Baby Screen Exposure Survey BI',
    subtitle: 'Tunisian parents survey · Power BI, DAX & Power Query',
    tag: 'Power BI',
    detail:
      'Interactive Power BI dashboard analyzing Tunisian parents’ survey responses on early screen exposure — age of first exposure, daily screen time, parental usage, sleep disturbances, and reduced eye contact.',
    tools: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Python'],
    repoUrl: 'https://github.com/malak-kh-afk/baby-dashboard-',
    image: {
      src: assetUrl('github/baby_overview.png'),
      label: 'Dashboard Overview',
      caption: 'Full Power BI overview — KPIs, age of first exposure, parent usage & sleep impact',
    },
  },
  {
    id: 'heart-clustering',
    title: 'Heart Disease Clustering',
    subtitle: 'K-Means, K-Medoids & Hierarchical segmentation',
    tag: 'ML Clustering',
    detail:
      'Unsupervised segmentation of heart patients comparing K-Means (Elbow Method), K-Medoids, and Hierarchical Clustering with Seaborn and Matplotlib visualizations.',
    tools: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/malak-kh-afk/heart-disease-clustering',
    image: {
      src: assetUrl('github/heart_kmeans.png'),
      label: 'K-Means Clusters',
      caption: 'Heart patient cluster visualization generated in Python (age vs. cholesterol)',
    },
  },
  {
    id: 'heart-dendrogram',
    title: 'Hierarchical Dendrogram Analysis',
    subtitle: 'Visual cluster linkage comparison',
    tag: 'Clustering',
    detail:
      'Companion dendrogram chart comparing hierarchical linkage structure against K-Means results on the same heart patient dataset.',
    tools: ['Python', 'Scikit-learn', 'Matplotlib'],
    repoUrl: 'https://github.com/malak-kh-afk/heart-disease-clustering',
    image: {
      src: assetUrl('github/heart_dendrogram.png'),
      label: 'Dendrogram',
      caption: 'Hierarchical clustering dendrogram showing patient similarity distances',
    },
  },
  {
    id: 'student-dwh',
    title: 'Student Wellbeing Analytics DWH',
    subtitle: 'Simulated dataset · Star schema · Power BI & ML',
    tag: 'DWH · BI',
    detail:
      'A simulated 4-semester dataset was cleaned with Pandas/NumPy and modeled into fact_student_wellbeing plus four dimensions. The project includes Power BI dashboards, Logistic Regression, Random Forest, and K-Means clustering.',
    tools: ['Python', 'SQL', 'Power BI', 'Scikit-learn'],
    repoUrl: 'https://github.com/malak-kh-afk/student-wellbeing-analytics-dwh',
  },
  {
    id: 'bizerte-traffic',
    title: 'Bizerte Bridge Traffic Prediction',
    subtitle: 'Time-series congestion & schedule forecasting',
    tag: 'Forecasting',
    detail:
      'Time-series forecasting exploring historical traffic patterns to support bridge-opening and scheduling decisions in Bizerte (featured on GitHub profile README).',
    tools: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
  },
];

export const PROJECTS: ProjectDef[] = [
  {
    id: 'moon-architecte',
    index: '01',
    category: 'platform',
    categoryLabel: {
      en: 'Architecture Studio Website',
      fr: "Site de Cabinet d'Architecture",
      ar: 'موقع مكتب هندسة معمارية',
    },
    status: 'live',
    origin: 'client',
    inquiryServiceIndex: 0,
    title: {
      en: 'Moon Architecte',
      fr: 'Moon Architecte',
      ar: 'Moon Architecte',
    },
    shortSummary: {
      en: "A live portfolio website for Cabinet d'architecture Nour Kharbech in Bizerte — presenting residential builds, buildings, and interior spaces from first sketch to construction.",
      fr: "Site portfolio en ligne pour le cabinet d'architecture Nour Kharbech à Bizerte — maisons, immeubles et espaces intérieurs, de l'esquisse au chantier.",
      ar: 'موقع تعريفي مباشر لمكتب الهندسة المعمارية نور خرباش في بنزرت — يعرض المنازل والمباني والتصاميم الداخلية من الفكرة الأولى حتى التنفيذ.',
    },
    fullSummary: {
      en: "A refined, live French-language portfolio website built for Cabinet d'architecture Nour Kharbech in Bizerte, designed to showcase residential villas, multi-unit buildings, and interior projects with editorial clarity.",
      fr: "Un site portfolio élégant et en ligne réalisé pour le cabinet d'architecture Nour Kharbech à Bizerte, mettant en valeur maisons, immeubles et espaces intérieurs avec une mise en page éditoriale sobre.",
      ar: 'موقع إلكتروني أنيق ومنشور لمكتب الهندسة المعمارية نور خرباش في بنزرت، يعرض المشاريع السكنية والمباني والتصاميم الداخلية بأسلوب بصري هادئ وواضح.',
    },
    challenge: {
      en: 'Architecture practices need their project photography and design philosophy to take center stage without cluttered navigation slowing down prospective clients.',
      fr: "Un cabinet d'architecture doit laisser ses photos et sa vision occuper tout l'espace sans surcharger le parcours client.",
      ar: 'تحتاج مكاتب الهندسة المعمارية إلى إبراز صور مشاريعها ورؤيتها التصميمية دون تشويش بصري يعيق تواصل العملاء.',
    },
    solution: {
      en: 'A fast, minimalist dark-accented web portfolio featuring curated project galleries, responsive image loading (WebP), SEO OpenGraph metadata, and direct studio contact.',
      fr: 'Un portfolio rapide et minimaliste avec galeries optimisées en WebP, métadonnées SEO/OpenGraph et accès direct aux coordonnées du cabinet.',
      ar: 'معرض أعمال سريع وبسيط يعتمد تحميل صور WebP متجاوبة وإعدادات SEO وOpenGraph مع تواصل مباشر مع المكتب.',
    },
    architectureNotes: {
      en: [
        'Live deployed website for an architecture studio in Bizerte (Tunisia)',
        'High-craft editorial framing letting architectural photography lead',
        'Optimized WebP asset delivery and responsive mobile layout',
        'Complete SEO metadata & OpenGraph cover card ready for social sharing',
      ],
      fr: [
        "Site réellement en ligne pour un cabinet d'architecture à Bizerte",
        'Mise en page éditoriale laissant la vedette aux photographies de projets',
        'Chargement rapide en WebP et ergonomie mobile soignée',
        'Balises SEO et carte OpenGraph optimisées pour le partage',
      ],
      ar: [
        'موقع منشور ويعمل فعلياً لمكتب هندسة معمارية في بنزرت',
        'تصميم تحريري يبرز صور المشاريع المعمارية بوضوح',
        'صور WebP سريعة التحميل وتوافق كامل مع شاشات الهواتف',
        'إعدادات SEO وبطاقة OpenGraph جاهزة للمشاركة',
      ],
    },
    stack: ['HTML', 'CSS', 'Responsive Design', 'WebP', 'Netlify'],
    liveUrl: 'https://meek-youtiao-6c5cb5.netlify.app/',
    liveLabel: 'site',
    gallery: [
      {
        src: assetUrl('github/moon_cover.jpg'),
        label: 'Featured Villa',
        caption: 'Residential project showcase from Moon Architecte (Bizerte)',
      },
    ],
  },
  {
    id: 'souqi',
    index: '02',
    category: 'platform',
    categoryLabel: {
      en: 'Shop Management Web App',
      fr: 'Application de Gestion Commerciale',
      ar: 'تطبيق إدارة متاجر',
    },
    status: 'live',
    origin: 'founder',
    inquiryServiceIndex: 3,
    title: {
      en: 'Souqi',
      fr: 'Souqi',
      ar: 'Souqi',
    },
    shortSummary: {
      en: 'Live web app built for shop owners: bring orders, products, customers, and expenses together to see real stock, sales, and profit clearly.',
      fr: 'Application web en ligne : réunissez commandes, produits, clients et dépenses pour connaître vos stocks, ventes et vrais bénéfices.',
      ar: 'تطبيق ويب مباشر لأصحاب المتاجر: يجمع الطلبات والمنتجات والعملاء والمصاريف لمعرفة المخزون والمبيعات والأرباح الحقيقية بوضوح.',
    },
    fullSummary: {
      en: '"Run your shop. Know your numbers." A deployed shop-management platform bringing orders, products, customers, and expenses into one focused workspace so owners track real profit instead of guessing.',
      fr: '« Gérez votre boutique. Maîtrisez vos chiffres. » Une plateforme déployée réunissant commandes, produits, clients et dépenses pour suivre stock, ventes et rentabilité réelle.',
      ar: 'منصة منشورة تجمع الطلبات والمنتجات والعملاء والمصاريف في مساحة عمل واحدة ليتمكن أصحاب المتاجر من متابعة المخزون والأرباح الحقيقية بدقة.',
    },
    challenge: {
      en: 'Small retail owners lose hours tracking orders, stock levels, and expenses across paper notebooks, WhatsApp messages, and separate spreadsheets.',
      fr: 'Les commerçants perdent un temps précieux entre carnets papier, messages WhatsApp et fichiers Excel dispersés.',
      ar: 'يضيع أصحاب المتاجر الصغيرة ساعات في متابعة الطلبات والمخزون والمصاريف عبر الدفاتر والرسائل والجداول المتفرقة.',
    },
    solution: {
      en: 'A clean, burgundy-accented live web application unifying order intake, product inventory, customer history, expense tracking, and profit summaries.',
      fr: 'Une application web épurée centralisant commandes, inventaire, historique clients, dépenses et synthèse des bénéfices.',
      ar: 'تطبيق ويب منشور يوحد إدارة الطلبات والمخزون وسجل العملاء والمصاريف وملخصات الأرباح.',
    },
    architectureNotes: {
      en: [
        'Deployed live on Vercel (souqi-red.vercel.app) with mobile-friendly responsive UI',
        'Unified workspace for orders, products, customers, and daily expenses',
        'Focused on helping Tunisian SMEs understand stock levels and real profit',
      ],
      fr: [
        'Déployé en ligne sur Vercel (souqi-red.vercel.app) avec interface responsive',
        'Espace unifié pour commandes, produits, clients et dépenses quotidiennes',
        'Pensé pour aider les commerçants à piloter stock et marge réelle',
      ],
      ar: [
        'منشور مباشرة على Vercel (souqi-red.vercel.app) بواجهة متجاوبة مع الهاتف',
        'مساحة عمل موحدة للطلبات والمنتجات والعملاء والمصاريف اليومية',
        'مصمم لمساعدة أصحاب المشاريع على فهم المخزون والربح الحقيقي',
      ],
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://souqi-red.vercel.app/',
    liveLabel: 'app',
  },
  {
    id: 'cloudforge',
    index: '03',
    category: 'ai',
    categoryLabel: {
      en: 'AI & Infrastructure Automation',
      fr: 'IA & Automatisation Infrastructure',
      ar: 'الذكاء الاصطناعي وأتمتة البنية التحتية',
    },
    status: 'completed',
    origin: 'client',
    inquiryServiceIndex: 4,
    title: {
      en: 'CloudForge',
      fr: 'CloudForge',
      ar: 'CloudForge',
    },
    shortSummary: {
      en: 'An AI infrastructure platform featuring Forge Assistant, a human-in-the-loop Plan → Approve → Execute proposals queue, live fleet monitoring, and audit logs.',
      fr: "Plateforme d'infrastructure IA dotée d'un assistant conversationnel, d'une file Plan → Approve → Execute, du suivi de flotte et de journaux d'audit.",
      ar: 'منصة بنية تحتية بالذكاء الاصطناعي تضم مساعد Forge Assistant ومسار مراجعة وموافقة قبل التنفيذ ومراقبة الأسطول وسجلات التدقيق.',
    },
    fullSummary: {
      en: 'A local infrastructure assistant built for Next Step IT that turns plain-language requests into structured deployment plans via Ollama—enforcing a strict human-in-the-loop Plan → Approve → Execute workflow across VMware, OpenShift, and Kubernetes.',
      fr: "Assistant d'infrastructure local qui transforme des requêtes en langage naturel en plans de déploiement via Ollama — avec validation humaine Plan → Approve → Execute sur VMware, OpenShift et Kubernetes.",
      ar: 'مساعد بنية تحتية محلي يحوّل الطلبات اللغوية إلى خطط نشر منظمة عبر Ollama مع مسار بشري مضبوط: تخطيط ← موافقة ← تنفيذ عبر VMware وOpenShift وKubernetes.',
    },
    challenge: {
      en: 'Provisioning VMs and containers manually slows engineering teams and risks configuration errors when infrastructure changes run without approval gates.',
      fr: 'Le provisionnement manuel des VM et conteneurs ralentit les équipes et expose à des erreurs sans validation préalable.',
      ar: 'يبطئ التجهيز اليدوي للخوادم والحاويات عمل الفرق التقنية ويزيد احتمالية الأخطاء دون بوابات مراجعة وموافقة.',
    },
    solution: {
      en: 'Full-stack dark operations platform combining Forge Assistant, Draft Proposals approval cards, a Resource Fleet view, Terraform/OpenShift YAML inspection, and SQLite + JSON audit trails.',
      fr: 'Plateforme complète combinant Forge Assistant, file d’approbation des plans, vue Resource Fleet, inspecteur YAML/Terraform et audit SQLite + JSON.',
      ar: 'منصة متكاملة تجمع بين مساعد Forge Assistant وقائمة الموافقات ومراقبة الموارد ومعاينة ملفات Terraform/OpenShift وسجلات SQLite وJSON.',
    },
    architectureNotes: {
      en: [
        'Strict Plan → Approve → Execute pipeline with Proposals review and Approve & Deploy controls',
        'Backend: Python FastAPI, SQLite tasks audit table, persistent JSON payloads, and local Ollama LLM',
        'Frontend: React, Vite, and Tailwind CSS with Forge Assistant, Fleet Operations, Resource Registry, and Container Inspector',
        'Infrastructure: Terraform & OpenShift YAML generation dispatched to target VM HTTP Agents',
      ],
      fr: [
        'Pipeline strict Plan → Approve → Execute avec file Proposals et bouton Approve & Deploy',
        'Backend : Python FastAPI, table d’audit SQLite, payloads JSON et LLM local Ollama',
        'Frontend : React, Vite et Tailwind CSS (Forge Assistant, Fleet Operations, Registry, Inspector)',
        'Infrastructure : génération Terraform/OpenShift vers des agents VM HTTP',
      ],
      ar: [
        'مسار عمل منضبط (تخطيط ← موافقة ← تنفيذ) مع قائمة مراجعة المقترحات وأزرار الموافقة والنشر',
        'الواجهة الخلفية: Python FastAPI وقاعدة SQLite للتدقيق وحفظ ملفات JSON ونموذج Ollama المحلي',
        'الواجهة الأمامية: React وVite وTailwind CSS (المساعد الذكي، الأسطول، السجل، والفاحص)',
        'البنية التحتية: توليد ملفات Terraform وOpenShift وإرسالها إلى وكلاء VM HTTP',
      ],
    },
    stack: ['Python', 'FastAPI', 'SQLite', 'Ollama', 'React', 'Vite', 'Tailwind CSS', 'Terraform', 'OpenShift'],
    repoUrl: 'https://github.com/malak-kh-afk/CLoudforge',
    gallery: CLOUDFORGE_GALLERY,
  },
  {
    id: 'bi-suite',
    index: '04',
    category: 'data',
    categoryLabel: {
      en: 'Data & Business Intelligence',
      fr: 'Data & Business Intelligence',
      ar: 'البيانات وذكاء الأعمال',
    },
    status: 'completed',
    origin: 'academic',
    inquiryServiceIndex: 2,
    title: {
      en: 'Power BI & Data Science Suite',
      fr: 'Suite Power BI & Data Science',
      ar: 'مجموعة Power BI وعلوم البيانات',
    },
    shortSummary: {
      en: 'Real Power BI dashboards and Python ML plots across a Tunisian parents screen-exposure survey, heart disease clustering, student burnout DWH, and traffic forecasting.',
      fr: 'Vrais tableaux de bord Power BI et graphiques ML Python : enquête exposition aux écrans, clustering cardiaque, entrepôt burnout et prévision trafic.',
      ar: 'لوحات Power BI حقيقية ومخططات تعلم آلي عبر استبيان تونسي لتعرض الرضّع للشاشات وتجميع أمراض القلب ومستودع صحة الطلبة وتنبؤ المرور.',
    },
    fullSummary: {
      en: 'Four documented analytics projects showing the complete data pipeline—from messy CSV cleaning and star-schema SQL warehousing to polished Power BI / DAX dashboards and Python clustering visualizations.',
      fr: 'Quatre projets documentés illustrant tout le cycle de la donnée — nettoyage, entrepôt SQL en étoile, tableaux de bord Power BI / DAX et visualisations ML Python.',
      ar: 'أربعة مشاريع موثقة تغطي دورة البيانات الكاملة — من تنظيف الملفات ونمذجة SQL النجمية إلى لوحات Power BI وDAX وتصويرات التعلم الآلي.',
    },
    challenge: {
      en: 'Survey responses, clinical tables, and traffic logs rarely answer real questions until cleaned, structured, and visualized clearly.',
      fr: 'Enquêtes, tableaux cliniques et historiques de trafic restent illisibles tant qu’ils ne sont pas nettoyés et visualisés clairement.',
      ar: 'تبقى بيانات الاستبيانات والسجلات الصحية وحركة المرور صعبة الفهم ما لم تُنظَّف وتُنمذج وتُعرض بصرياً بوضوح.',
    },
    solution: {
      en: 'Interactive Power BI reports paired with reproducible Python notebooks, SQL star schemas, and publication-ready visual insights.',
      fr: 'Rapports Power BI interactifs accompagnés de notebooks Python reproductibles, schémas SQL en étoile et visuels clairs.',
      ar: 'تقارير Power BI تفاعلية مع دفاتر Python قابلة لإعادة التشغيل ومخططات SQL نجمية ورسوم بيانية واضحة.',
    },
    architectureNotes: {
      en: [
        'Baby Screen Exposure Survey BI: interactive Tunisian parents Power BI dashboard with Power Query, DAX & Excel',
        'Heart Disease Clustering: K-Means, K-Medoids & Hierarchical Clustering with Elbow Method & dendrogram',
        'Student Wellbeing Analytics DWH: simulated records across four semesters, a star schema, and classification and clustering workflows',
        'Bizerte Bridge Traffic Prediction: time-series forecasting supporting bridge-opening schedules',
      ],
      fr: [
        'Baby Screen Exposure BI : tableau de bord Power BI interactif (enquête tunisienne, DAX, Power Query)',
        'Heart Disease Clustering : K-Means, K-Medoids et clustering hiérarchique avec dendrogramme',
        'Student Wellbeing DWH : 5 000 lignes, 4 semestres, schéma en étoile, Régression Logistique & Random Forest',
        'Bizerte Bridge Traffic : prévision de séries temporelles pour planifier les ouvertures du pont',
      ],
      ar: [
        'لوحة تعرض الرضّع للشاشات: تقرير Power BI تفاعلي لاستبيان تونسي باستخدام DAX وPower Query',
        'تجميع أمراض القلب: K-Means وK-Medoids والتجميع الهرمي مع مخطط Dendrogram',
        'مستودع صحة الطلبة: بيانات محاكاة لأربعة فصول ومخطط نجمي ومسارات للتصنيف والتجميع',
        'التنبؤ بمرور جسر بنزرت: تحليل سلاسل زمنية لدعم جدولة فتح الجسر',
      ],
    },
    stack: ['Power BI', 'DAX', 'Python', 'SQL', 'Scikit-learn', 'Pandas'],
    repoUrl: 'https://github.com/malak-kh-afk/baby-dashboard-',
    gallery: [
      {
        src: assetUrl('github/baby_overview.png'),
        label: 'Power BI Overview',
        caption: 'Baby Screen Exposure Survey — KPIs & breakdown charts',
      },
      {
        src: assetUrl('github/baby_charts.png'),
        label: 'Survey Charts',
        caption: 'Detailed donut & bar breakdowns of early screen exposure',
      },
      {
        src: assetUrl('github/heart_kmeans.png'),
        label: 'K-Means Plot',
        caption: 'Heart disease patient clusters (age vs. cholesterol)',
      },
      {
        src: assetUrl('github/heart_dendrogram.png'),
        label: 'Dendrogram',
        caption: 'Hierarchical clustering dendrogram linkage visualization',
      },
    ],
  },
  {
    id: 'shopna',
    index: '05',
    category: 'platform',
    categoryLabel: {
      en: 'E-Commerce Web Platform',
      fr: 'Plateforme E-commerce',
      ar: 'منصة تجارة إلكترونية',
    },
    status: 'completed',
    origin: 'founder',
    inquiryServiceIndex: 1,
    title: {
      en: 'Shopna',
      fr: 'Shopna',
      ar: 'Shopna',
    },
    shortSummary: {
      en: 'A PHP, MySQL & Bootstrap 5 online store with shopping cart, cash-on-delivery checkout, order tracking, and an admin panel for products and stock.',
      fr: 'Boutique en ligne PHP, MySQL et Bootstrap 5 avec panier, paiement à la livraison, suivi de commande et panneau admin pour stocks et produits.',
      ar: 'متجر إلكتروني مبني بـ PHP وMySQL وBootstrap 5 يضم سلة تسوق والدفع عند الاستلام وتتبع الطلبات ولوحة إدارة للمنتجات والمخزون.',
    },
    fullSummary: {
      en: 'A complete PHP, MySQL, and Bootstrap 5 e-commerce web application built for straightforward storefront browsing, cash-on-delivery orders, and day-to-day store administration.',
      fr: 'Une application e-commerce complète en PHP, MySQL et Bootstrap 5 dédiée à la navigation produit, aux commandes avec paiement à la livraison et à la gestion boutique.',
      ar: 'تطبيق تجارة إلكترونية متكامل بـ PHP وMySQL وBootstrap 5 لتصفح المنتجات وإتمام الطلبات بالدفع عند الاستلام وإدارة المتجر.',
    },
    challenge: {
      en: 'Small online shops need an easy-to-host storefront supporting cash-on-delivery orders and clear stock tracking without heavy platform fees.',
      fr: 'Les boutiques locales ont besoin d’une vitrine simple à héberger gérant le paiement à la livraison et les stocks sans frais lourds.',
      ar: 'تحتاج المتاجر المحلية إلى موقع سهل الاستضافة يدعم الدفع عند الاستلام وتتبع المخزون دون تكاليف مرتفعة.',
    },
    solution: {
      en: 'A clean LAMP-stack storefront with customer order tracking paired with an admin dashboard for products, orders, inventory, and basic sales analytics.',
      fr: 'Une boutique LAMP épurée offrant le suivi de commande client et un tableau de bord admin pour produits, commandes, stocks et statistiques.',
      ar: 'متجر ويب ببيئة LAMP يوفر للعملاء تتبع الطلبات وللإدارة لوحة تحكم للمنتجات والطلبات والمخزون والتحليلات.',
    },
    architectureNotes: {
      en: [
        'Customer flow: product catalog, shopping cart, checkout, order tracking, and Cash on Delivery payment',
        'Admin panel: statistics dashboard, product CRUD, order management, stock tracking, and basic analytics',
        'LAMP stack: PHP 7.4+, MySQL 5.7+ schema (`shopna_db`), Bootstrap 5 UI',
      ],
      fr: [
        'Parcours client : catalogue, panier, validation, suivi de commande et paiement à la livraison',
        'Panneau admin : statistiques, gestion produits, commandes, suivi des stocks et analytique',
        'Stack LAMP : PHP 7.4+, MySQL 5.7+ (`shopna_db`) et Bootstrap 5',
      ],
      ar: [
        'تجربة العميل: تصفح المنتجات وسلة التسوق وإتمام الطلب وتتبع الحالة والدفع عند الاستلام',
        'لوحة الإدارة: إحصائيات وإدارة المنتجات والطلبات وتتبع المخزون وتحليلات أساسية',
        'التقنيات: PHP 7.4+ وMySQL 5.7+ (`shopna_db`) وواجهة Bootstrap 5',
      ],
    },
    stack: ['PHP', 'MySQL', 'Bootstrap 5', 'Apache'],
    repoUrl: 'https://github.com/malak-kh-afk/shopna',
    gallery: SHOPNA_GALLERY,
  },
  {
    id: 'smart-library',
    index: '06',
    category: 'platform',
    categoryLabel: {
      en: 'Business Management System',
      fr: 'Système de Gestion',
      ar: 'نظام إدارة أعمال',
    },
    status: 'completed',
    origin: 'collaborative',
    inquiryServiceIndex: 3,
    title: {
      en: 'Smart Library',
      fr: 'Smart Library',
      ar: 'Smart Library',
    },
    shortSummary: {
      en: 'A Python 3 & SQLite library management system (co-built with Ahmed Kouki) featuring a 6-table schema, borrowing rules, reservation queues, and automated unit tests.',
      fr: 'Système de gestion de bibliothèque Python 3 & SQLite (avec Ahmed Kouki) avec 6 tables, règles d’emprunt, réservations et tests unitaires.',
      ar: 'نظام إدارة مكتبة بلغة Python 3 وSQLite (بالتعاون مع أحمد كوكي) يضم 6 جداول وقواعد إعارة وطابور حجوزات واختبارات آلية.',
    },
    fullSummary: {
      en: 'An OOP-structured Smart Library Management System built solely with Python 3 standard library and SQLite (co-built with Ahmed Kouki), enforcing full lending, reservation, and late-penalty rules.',
      fr: 'Un système de gestion de bibliothèque orienté objet utilisant uniquement Python 3 standard et SQLite (co-développé avec Ahmed Kouki).',
      ar: 'نظام إدارة مكتبة بتصميم كائني التوجه مبني بمكتبة Python 3 القياسية وSQLite فقط (بالتعاون مع أحمد كوكي) مع تطبيق كامل لقواعد الإعارة والغرامات.',
    },
    challenge: {
      en: 'Library lending requires consistent tracking of copy availability, role-based loan limits, reservation promotions, and overdue penalties across sessions.',
      fr: 'La gestion des prêts exige un suivi fiable des exemplaires, quotas par rôle, promotions de réservations et pénalités de retard.',
      ar: 'تتطلب إدارة الإعارة تتبعاً دقيقاً للنسخ المتاحة وحدود الاستعارة حسب الدور وترقية الحجوزات وغرامات التأخير.',
    },
    solution: {
      en: 'Modular service/repository layers backed by a 6-table SQLite database, automated `unittest` persistence tests, and clear CLI validation workflows.',
      fr: 'Architecture modulaire adossée à une base SQLite à 6 tables, tests unitaires `unittest` et interface CLI validée.',
      ar: 'هندسة برمجية مقسمة لطبقات مع قاعدة SQLite من 6 جداول واختبارات `unittest` آلية وواجهة CLI واضحة.',
    },
    architectureNotes: {
      en: [
        'Lending rules: students up to 3 loans (14 days); instructors up to 5 loans (21 days); unique ISBNs',
        'Smart reservation queue promoting the oldest eligible hold automatically',
        'Late returns incur 1 DT/day penalties with payment recording and balance calculation',
        'Pure Python 3 stdlib, SQLite 6-table schema, and automated unit tests',
      ],
      fr: [
        'Règles : étudiants 3 prêts (14 j) ; enseignants 5 prêts (21 j) ; ISBN uniques',
        'File de réservations promouvant automatiquement la demande éligible la plus ancienne',
        'Pénalités de retard de 1 DT/jour avec suivi des paiements et soldes',
        'Python 3 stdlib, SQLite (6 tables) et tests unitaires automatisés',
      ],
      ar: [
        'قواعد الإعارة: 3 كتب للطلبة (14 يوماً) و5 للأساتذة (21 يوماً)',
        'نظام حجوزات يرقّي تلقائياً أقدم طلب مؤهل عند توفر نسخة',
        'غرامات تأخير بقيمة 1 دينار تونسي لليوم مع تسجيل المدفوعات',
        'Python 3 القياسية وقاعدة SQLite من 6 جداول واختبارات آلية',
      ],
    },
    stack: ['Python 3', 'SQLite', 'SQL', 'OOP', 'unittest'],
    repoUrl: 'https://github.com/malak-kh-afk/smart_library',
  },
];
