/**
 * app.js — Portfolio Mariane Thiam
 * Auteur  : Mariane Thiam
 * Cours   : Technologie Web 1 — L2 Géomatique
 * Université Iba Der Thiam de Thiès
 */
'use strict';

/* ══════════════════════════════════════════════════════════════
   1. DONNÉES — PROJETS
══════════════════════════════════════════════════════════════ */
const projects = [
  { id:1, title:"Méthodes de Collecte de Données",
    description:"Étude approfondie des différentes méthodes de collecte de données géographiques : enquêtes terrain, GPS, télédétection et levés topographiques.",
    image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1569336415962-a4bd9f69c8bf?w=800&h=500&fit=crop"
    ],
    technologies:["Méthodologie","GPS","Enquêtes","Terrain"],
    category:"data", link:"https://github.com/marianethiam64", document:null },
  { id:2, title:"Qualité de l'air, bruit et microclimat à Thiès",
    description:"Analyse statistique complète sur 144 observations de capteurs environnementaux : nettoyage, détection d'outliers, tests Chi², Mann-Whitney, ANOVA/Kruskal-Wallis.",
    image:"https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=300&fit=crop",
    images:["./images/img1.png","./images/img2.png","./images/img3.png","./images/img4.png","./images/img5.png","./images/img6.png"],
    technologies:["R Studio","ggplot2","dplyr","corrplot","lubridate"],
    category:"data", link:"https://github.com/marianethiam64", document:null },
  { id:3, title:"ACP_Foncier_Thies",
    description:"Analyse en Composantes Principales sur des données foncières de Thiès : prix au m², attractivité, risques d'inondation, accessibilité.",
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
    images:["./images/img1.png","./images/img2.png","./images/img3.png","./images/img4.png","./images/img5.png","./images/img6.png"],
    technologies:["R Studio","FactoMineR","factoextra","ggplot2","ACP"],
    category:"data", link:"https://github.com/marianethiam64", document:null },
  { id:4, title:"Gestion des Matériels — UFR SI",
    description:"Application Python orientée objet pour la gestion des équipements de l'UFR Sciences de l'Ingénieur : inventaire, emprunts, maintenance.",
    image:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&h=500&fit=crop"
    ],
    technologies:["Python","POO"],
    category:"web", link:"https://github.com/marianethiam64", document:null },
  { id:5, title:"Cartographie Web Interactive",
    description:"Développement d'une carte interactive avec Leaflet.js pour visualiser les infrastructures universitaires de Thiès avec popups et légende.",
    image:"https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1476973422084-e0fa66ff9456?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1508599589920-14cfa1d1e1d9?w=800&h=500&fit=crop"
    ],
    technologies:["HTML","CSS","JavaScript","Leaflet.js"],
    category:"sig", link:"https://github.com/marianethiam64", document:null },
  { id:6, title:"Portfolio Personnel",
    description:"Ce portfolio interactif développé en HTML, CSS et JavaScript pur : mode sombre, animations avancées, système bilingue FR/EN.",
    image:"https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1581276879432-15e50529f34b?w=800&h=500&fit=crop"
    ],
    technologies:["HTML5","CSS3","JavaScript ES6+"],
    category:"web", link:"https://github.com/marianethiam64", document:null },
  { id:7, title:"SIG — Occupation des Sols",
    description:"Analyse de l'occupation des sols de la région de Thiès par télédétection et classification supervisée avec QGIS.",
    image:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1569336415962-a4bd9f69c8bf?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=500&fit=crop"
    ],
    technologies:["QGIS","Télédétection","Classification","Raster"],
    category:"sig", link:"https://github.com/marianethiam64", document:null },
  { id:8, title:"Base de Données Spatiales",
    description:"Conception et implémentation d'une base de données spatiale PostgreSQL/PostGIS pour la gestion des ressources en eau.",
    image:"https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&h=300&fit=crop",
    images:[
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
    ],
    technologies:["PostgreSQL","PostGIS","SQL","QGIS"],
    category:"sig", link:"https://github.com/marianethiam64", document:null }
];

/* ══════════════════════════════════════════════════════════════
   2. COMPÉTENCES
══════════════════════════════════════════════════════════════ */
const skillsData = [
  { category:"Développement Web", skills:[
    {name:"HTML5",level:90,label:"Avancé"},{name:"CSS3",level:82,label:"Avancé"},
    {name:"JavaScript",level:75,label:"Intermédiaire"},{name:"Git / GitHub",level:68,label:"Intermédiaire"}]},
  { category:"Géomatique & SIG", skills:[
    {name:"QGIS",level:85,label:"Avancé"},{name:"ArcGIS",level:65,label:"Intermédiaire"},
    {name:"Leaflet.js",level:72,label:"Intermédiaire"},{name:"PostGIS",level:55,label:"Débutant"}]},
  { category:"Langages & Data", skills:[
    {name:"Python",level:70,label:"Intermédiaire"},{name:"SQL",level:65,label:"Intermédiaire"},
    {name:"R",level:45,label:"Débutant"},{name:"Pandas",level:58,label:"Débutant"}]},
  { category:"Outils & Méthodes", skills:[
    {name:"VS Code",level:88,label:"Avancé"},{name:"Figma",level:60,label:"Intermédiaire"},
    {name:"Linux / Bash",level:55,label:"Débutant"},{name:"Google Earth",level:78,label:"Avancé"}]}
];

/* ══════════════════════════════════════════════════════════════
   3. TRADUCTIONS FR / EN
══════════════════════════════════════════════════════════════ */
const i18n = {
  fr: {
    nav:{accueil:"Accueil",projets:"Projets",competences:"Compétences",about:"À propos",formation:"Formation",contact:"Contact"},
    hero:{badge:"Disponible pour collaboration",
      dynamicTexts:["Développeuse Web & Géomaticienne","Étudiante en L2 Géomatique","Passionnée par la cartographie","Créatrice d'interfaces modernes"],
      desc:"Étudiante en Licence 2 Géomatique à l'Université Iba Der Thiam de Thiès.<br/>Je conçois des interfaces web modernes et des outils SIG pour visualiser<br/>et analyser le territoire.",
      ctaProjets:"Voir mes projets",ctaContact:"Me contacter",downloadCv:"Télécharger mon CV"},
    projects:{title:"Mes Projets",desc:"Une sélection de travaux alliant cartographie, développement web et analyse spatiale.",
      filters:{all:"Tous",web:"Web",sig:"SIG",data:"Data"},
      voirPlus:"Voir le projet",galerie:"Galerie",telecharger:"Télécharger",imprimer:"Imprimer",
      search:"Rechercher un projet…",noResult:"Aucun projet trouvé"},
    skills:{title:"Compétences",desc:"Des technologies web aux outils SIG, voici mon arsenal technique."},
    about:{title:"À Propos",desc:"Découvrez ma passion pour la géomatique et le développement web.",
      text1:"Étudiante en géomatique, je combine ma passion pour les cartes et les données spatiales avec les technologies web modernes.",
      text2:"De la visualisation de données géographiques à la création d'interfaces interactives, je m'efforce de rendre la complexité accessible et belle."},
    contact:{title:"Me Contacter",desc:"Un projet, une question, une collaboration ? Écrivez-moi.",
      nameLabel:"Nom complet",namePlaceholder:"Votre nom et prénom",
      emailLabel:"Adresse email",emailPlaceholder:"votre@email.com",
      messageLabel:"Message",messagePlaceholder:"Décrivez votre projet ou votre demande… (min. 20 caractères)",
      submit:"Envoyer le message",successTitle:"Message envoyé !",
      successDesc:"Merci de m'avoir contacté. Je vous répondrai dans les plus brefs délais.",
      charCount:"caractères",
      errors:{
        nameEmpty:"Veuillez entrer votre nom.",nameShort:"Le nom doit avoir au moins 2 caractères.",
        nameLong:"Le nom ne peut pas dépasser 60 caractères.",emailEmpty:"Veuillez entrer votre adresse email.",
        emailInvalid:"Email invalide. Format attendu : nom@domaine.com",emailDomain:"Le domaine de l'email semble invalide.",
        messageEmpty:"Veuillez écrire un message.",messageTooShort:"Le message doit faire au moins 20 caractères.",
        messageTooLong:"Le message ne peut pas dépasser 1000 caractères."}},
    footer:{desc:"Développeuse Web & Géomaticienne",copy:"Tous droits réservés"},
    gallery:{title:"Galerie — "},
    welcome:"Bienvenue sur mon portfolio — Géomatique & Développement Web !",
    nav_extra:{reseau:"Réseau",certifs:"Réalisations",interests:"Intérêts",blog:"Blog",avis:"Avis",outils:"Outils",timeline:"Motivations",langues:"Langues"},
    sections:{
      formation:{tag:"Éducation",title:"Formation",desc:"Mon parcours académique de la terminale à l'université."},
      timeline:{tag:"Ce qui me passionne",title:"Motivations",desc:"Les valeurs et passions qui guident mon parcours."},
      langues:{tag:"Communication",title:"Langues",desc:"Les langues que je parle et leur niveau de maîtrise."},
      certifs:{tag:"Parcours",title:"Réalisations & Objectifs",desc:"Mes accomplissements académiques et mes objectifs professionnels."},
      interests:{tag:"Qui suis-je vraiment",title:"Centres d'intérêt",desc:"Ce qui me passionne en dehors des cours et des projets."},
      blog:{tag:"Veille & Actualités",title:"Blog & Veille Géomatique",desc:"Articles et ressources sur la géomatique, le SIG et le développement numérique en Afrique."},
      temoignages:{tag:"Avis visiteurs",title:"Témoignages & Commentaires",desc:"Ce que pensent les visiteurs de mon portfolio et de mon travail."},
      outils:{tag:"Arsenal technique",title:"Outils & Logiciels",desc:"Les outils que j'utilise au quotidien pour mes projets SIG, data et web."},
      reseau:{tag:"Connexions & Disponibilités",title:"Réseau & Créneaux",desc:"Retrouvez-moi sur mes réseaux et proposez une collaboration selon mes disponibilités."},
      about:{tag:"Qui suis-je",title:"À Propos",desc:"Découvrez ma passion pour la géomatique et le développement web."},
      skills:{tag:"Savoir-faire",title:"Compétences",desc:"Des technologies web aux outils SIG, voici mon arsenal technique."},
      stats:{title:"Statistiques"},
      projects:{tag:"Réalisations",title:"Mes Projets",desc:"Une sélection de travaux alliant cartographie, développement web et analyse spatiale."}
    },
    footer:{desc:"Développeuse Web & Géomaticienne",copy:"Tous droits réservés",qr:"Mon GitHub"},
    toasts:{copied:"✅ Lien copié !",printed:"🖨️ Impression lancée",readMode:"📖 Mode lecture activé",normalMode:"👁️ Mode normal"}
  },
  en: {
    nav:{accueil:"Home",projets:"Projects",competences:"Skills",about:"About",formation:"Education",contact:"Contact"},
    hero:{badge:"Available for collaboration",
      dynamicTexts:["Web Developer & Geomatics Specialist","L2 Geomatics Student","Passionate about cartography","Creator of modern interfaces"],
      desc:"Student in 2nd year Geomatics at Iba Der Thiam University of Thiès.<br/>I design modern web interfaces and GIS tools to visualize and analyze the territory.",
      ctaProjets:"View my projects",ctaContact:"Contact me",downloadCv:"Download CV"},
    projects:{title:"My Projects",desc:"A selection of works combining cartography, web development and spatial analysis.",
      filters:{all:"All",web:"Web",sig:"GIS",data:"Data"},
      voirPlus:"View project",galerie:"Gallery",telecharger:"Download",imprimer:"Print",
      search:"Search a project…",noResult:"No project found"},
    skills:{title:"Skills",desc:"From web technologies to GIS tools, here is my technical arsenal."},
    about:{title:"About",desc:"Discover my passion for geomatics and web development.",
      text1:"Geomatics student, I combine my passion for maps and spatial data with modern web technologies.",
      text2:"From geographic data visualization to creating interactive interfaces, I strive to make complexity accessible and beautiful."},
    contact:{title:"Contact Me",desc:"A project, a question, a collaboration? Write to me.",
      nameLabel:"Full name",namePlaceholder:"Your full name",
      emailLabel:"Email address",emailPlaceholder:"your@email.com",
      messageLabel:"Message",messagePlaceholder:"Describe your project or request… (min. 20 characters)",
      submit:"Send message",successTitle:"Message sent!",
      successDesc:"Thank you for contacting me. I will respond as soon as possible.",
      charCount:"characters",
      errors:{
        nameEmpty:"Please enter your name.",nameShort:"Name must be at least 2 characters.",
        nameLong:"Name cannot exceed 60 characters.",emailEmpty:"Please enter your email address.",
        emailInvalid:"Invalid email. Expected format: name@domain.com",emailDomain:"The email domain seems invalid.",
        messageEmpty:"Please write a message.",messageTooShort:"Message must be at least 20 characters.",
        messageTooLong:"Message cannot exceed 1000 characters."}},
    footer:{desc:"Web Developer & Geomatics Specialist",copy:"All rights reserved"},
    gallery:{title:"Gallery — "},
    welcome:"Welcome to my portfolio — Geomatics & Web Development!",
    nav_extra:{reseau:"Network",certifs:"Achievements",interests:"Interests",blog:"Blog",avis:"Reviews",outils:"Tools",timeline:"Motivations",langues:"Languages"},
    sections:{
      formation:{tag:"Education",title:"Education",desc:"My academic journey from high school to university."},
      timeline:{tag:"What I'm passionate about",title:"Motivations",desc:"The values and passions that guide my journey."},
      langues:{tag:"Communication",title:"Languages",desc:"The languages I speak and their proficiency level."},
      certifs:{tag:"Journey",title:"Achievements & Goals",desc:"My academic accomplishments and professional goals."},
      interests:{tag:"Who I really am",title:"Interests",desc:"What I'm passionate about outside of courses and projects."},
      blog:{tag:"News & Updates",title:"Blog & Geomatics Watch",desc:"Articles and resources on geomatics, GIS and digital development in Africa."},
      temoignages:{tag:"Visitor reviews",title:"Testimonials & Comments",desc:"What visitors think about my portfolio and my work."},
      outils:{tag:"Technical arsenal",title:"Tools & Software",desc:"The tools I use daily for my GIS, data and web projects."},
      reseau:{tag:"Connections & Availability",title:"Network & Schedule",desc:"Find me on my networks and propose a collaboration based on my availability."},
      about:{tag:"Who I am",title:"About",desc:"Discover my passion for geomatics and web development."},
      skills:{tag:"Know-how",title:"Skills",desc:"From web technologies to GIS tools, here is my technical arsenal."},
      stats:{title:"Statistics"},
      projects:{tag:"Achievements",title:"My Projects",desc:"A selection of works combining cartography, web development and spatial analysis."}
    },
    footer:{desc:"Web Developer & Geomatics Specialist",copy:"All rights reserved",qr:"My GitHub"},
    toasts:{copied:"✅ Link copied!",printed:"🖨️ Print launched",readMode:"📖 Reading mode on",normalMode:"👁️ Normal mode"}
  }
};

/* ══════════════════════════════════════════════════════════════
   4. ÉTAT & SÉLECTEURS DOM
══════════════════════════════════════════════════════════════ */
let loader,cursor,cursorTrail,navbar,hamburger,mobileMenu;
let navLinks,mobileLinks,projectsGrid,filterBar,skillsContainer;
let contactForm,submitBtn,formSuccess,backToTopBtn,themeToggleBtn;
let footerYear,langToggleBtn;

const browserLang = (navigator.language||'fr').startsWith('fr') ? 'fr' : 'en';
let currentLang   = localStorage.getItem('lang') || browserLang;
let readModeOn    = false;

function initSelectors(){
  loader=document.getElementById('loader');
  cursor=document.getElementById('cursor');
  cursorTrail=document.getElementById('cursor-trail');
  navbar=document.getElementById('navbar');
  hamburger=document.getElementById('hamburger');
  mobileMenu=document.getElementById('mobile-menu');
  navLinks=document.querySelectorAll('.nav-link');
  mobileLinks=document.querySelectorAll('.mobile-link');
  projectsGrid=document.getElementById('projects-grid');
  filterBar=document.getElementById('filter-bar');
  skillsContainer=document.getElementById('skills-container');
  contactForm=document.getElementById('contact-form');
  submitBtn=document.getElementById('submit-btn');
  formSuccess=document.getElementById('form-success');
  backToTopBtn=document.getElementById('back-to-top');
  themeToggleBtn=document.getElementById('theme-toggle');
  footerYear=document.getElementById('footer-year');
  langToggleBtn=document.getElementById('lang-toggle');
}

/* ══════════════════════════════════════════════════════════════
   5. TOAST NOTIFICATIONS
══════════════════════════════════════════════════════════════ */
function showToast(message, type='success', duration=2800){
  document.querySelector('.portfolio-toast')?.remove();
  const toast=document.createElement('div');
  toast.className='portfolio-toast portfolio-toast--'+type;
  toast.textContent=message;
  toast.setAttribute('role','status');
  document.body.appendChild(toast);
  requestAnimationFrame(()=>requestAnimationFrame(()=>toast.classList.add('portfolio-toast--visible')));
  setTimeout(()=>{toast.classList.remove('portfolio-toast--visible');setTimeout(()=>toast.remove(),400);},duration);
}

/* ══════════════════════════════════════════════════════════════
   6. LOADER
══════════════════════════════════════════════════════════════ */
function hideLoader(){
  setTimeout(()=>{
    if(loader)loader.classList.add('hidden');
    document.querySelectorAll('#hero .reveal-up').forEach(el=>el.classList.add('visible'));
    setTimeout(showWelcomeMessage,600);
  },800);
}
function showWelcomeMessage(){
  const msg=document.getElementById('welcome-message'),text=document.getElementById('welcome-text');
  if(!msg||!text)return;
  text.textContent=i18n[currentLang].welcome;
  msg.classList.add('show');
  setTimeout(()=>msg.classList.remove('show'),4000);
}

/* ══════════════════════════════════════════════════════════════
   7. CURSEUR PERSONNALISÉ
══════════════════════════════════════════════════════════════ */
function onMouseMove(e){
  if(!cursor||!cursorTrail)return;
  cursor.style.left=cursorTrail.style.left=e.clientX+'px';
  cursor.style.top=cursorTrail.style.top=e.clientY+'px';
}
function initCursorHover(){
  document.querySelectorAll('a,button,.project-card,.filter-btn,.social-link,input,textarea')
    .forEach(el=>{
      el.addEventListener('mouseenter',()=>document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave',()=>document.body.classList.remove('cursor-hover'));
    });
}

/* ══════════════════════════════════════════════════════════════
   8. NAVBAR
══════════════════════════════════════════════════════════════ */
function handleNavbarScroll(){if(navbar)navbar.classList.toggle('scrolled',window.scrollY>20);}
function toggleMobileMenu(){
  if(!mobileMenu||!hamburger)return;
  const o=mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open',o);
  hamburger.setAttribute('aria-expanded',String(o));
}

/* ══════════════════════════════════════════════════════════════
   9. DARK MODE
══════════════════════════════════════════════════════════════ */
function getInitialTheme(){return localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');}
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);localStorage.setItem('theme',t);}
function toggleTheme(){applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');}

/* ══════════════════════════════════════════════════════════════
   10. MODE LECTURE ★
══════════════════════════════════════════════════════════════ */
function toggleReadMode(){
  readModeOn=!readModeOn;
  document.body.classList.toggle('read-mode',readModeOn);
  const btn=document.getElementById('read-mode-btn');
  if(btn)btn.setAttribute('aria-pressed',String(readModeOn));
  showToast(i18n[currentLang].toasts[readModeOn?'readMode':'normalMode']);
}

/* ══════════════════════════════════════════════════════════════
   11. SYSTÈME BILINGUE
══════════════════════════════════════════════════════════════ */
function updateLanguage(){
  var lang = i18n[currentLang];
  var L = lang; // raccourci

  // Fonction helper
  function set(sel, val, isHtml){
    var el = document.querySelector(sel);
    if(!el) return;
    if(isHtml) el.innerHTML = val;
    else el.textContent = val;
  }
  function setAll(sel, val){
    document.querySelectorAll(sel).forEach(function(el){ el.textContent = val; });
  }

  // ── NAVBAR ──
  set('.nav-link[data-section="hero"]',      L.nav.accueil);
  set('.nav-link[data-section="projects"]',  L.nav.projets);
  set('.nav-link[data-section="skills"]',    L.nav.competences);
  set('.nav-link[data-section="about"]',     L.nav.about);
  set('.nav-link[data-section="formation"]', L.nav.formation);
  set('.nav-link[data-section="contact"]',   L.nav.contact);
  if(L.nav_extra){
    set('.nav-link[data-section="reseau"]',    L.nav_extra.reseau);
    set('.nav-link[data-section="certifs"]',   L.nav_extra.certifs);
    set('.nav-link[data-section="interests"]', L.nav_extra.interests);
    set('.nav-link[data-section="blog"]',      L.nav_extra.blog);
    set('.nav-link[data-section="temoignages"]',L.nav_extra.avis);
    set('.nav-link[data-section="outils"]',    L.nav_extra.outils);
    set('.nav-link[data-section="timeline"]',  L.nav_extra.timeline);
    set('.nav-link[data-section="langues"]',   L.nav_extra.langues);
  }

  // ── MENU MOBILE ──
  set('.mobile-link[href="#hero"]',         L.nav.accueil);
  set('.mobile-link[href="#projects"]',     L.nav.projets);
  set('.mobile-link[href="#skills"]',       L.nav.competences);
  set('.mobile-link[href="#about"]',        L.nav.about);
  set('.mobile-link[href="#formation"]',    L.nav.formation);
  set('.mobile-link[href="#contact"]',      L.nav.contact);
  if(L.nav_extra){
    set('.mobile-link[href="#reseau"]',     L.nav_extra.reseau);
    set('.mobile-link[href="#certifs"]',    L.nav_extra.certifs);
    set('.mobile-link[href="#interests"]',  L.nav_extra.interests);
    set('.mobile-link[href="#blog"]',       L.nav_extra.blog);
    set('.mobile-link[href="#temoignages"]',L.nav_extra.avis);
    set('.mobile-link[href="#outils"]',     L.nav_extra.outils);
    set('.mobile-link[href="#timeline"]',   L.nav_extra.timeline);
    set('.mobile-link[href="#langues"]',    L.nav_extra.langues);
  }

  // ── HERO ──
  set('.hero-badge', '<span class="badge-dot" aria-hidden="true"></span>' + L.hero.badge, true);
  set('.hero-desc', L.hero.desc, true);
  set('.hero-cta .btn-primary span', L.hero.ctaProjets);
  set('.hero-cta .btn-ghost', L.hero.ctaContact);
  set('#download-cv span', L.hero.downloadCv);

  // ── SECTIONS (tag + titre + desc) ──
  var S = L.sections || {};

  // Projets
  set('#projects .section-tag',   S.projects ? S.projects.tag : '');
  set('#projects .section-title', S.projects ? S.projects.title : L.projects.title);
  set('#projects .section-desc',  S.projects ? S.projects.desc  : L.projects.desc);
  set('.filter-btn[data-filter="all"]',  L.projects.filters.all);
  set('.filter-btn[data-filter="web"]',  L.projects.filters.web);
  set('.filter-btn[data-filter="sig"]',  L.projects.filters.sig);
  set('.filter-btn[data-filter="data"]', L.projects.filters.data);

  // Compétences
  set('#skills .section-tag',   S.skills ? S.skills.tag : '');
  set('#skills .section-title', S.skills ? S.skills.title : L.skills.title);
  set('#skills .section-desc',  S.skills ? S.skills.desc  : L.skills.desc);

  // À propos
  set('#about .section-tag',   S.about ? S.about.tag : '');
  set('#about .section-title', S.about ? S.about.title : L.about.title);
  set('#about .section-desc',  S.about ? S.about.desc  : L.about.desc);
  set('.about-text p:first-child', L.about.text1);
  set('.about-text p:last-child',  L.about.text2);

  // Formation
  if(S.formation){
    set('#formation .section-tag',   S.formation.tag);
    set('#formation .section-title', S.formation.title);
    set('#formation .section-desc',  S.formation.desc);
  }

  // Motivations (timeline)
  if(S.timeline){
    set('#timeline .section-tag',   S.timeline.tag);
    set('#timeline .section-title', S.timeline.title);
    set('#timeline .section-desc',  S.timeline.desc);
  }

  // Langues
  if(S.langues){
    set('#langues .section-tag',   S.langues.tag);
    set('#langues .section-title', S.langues.title);
    set('#langues .section-desc',  S.langues.desc);
  }

  // Réalisations
  if(S.certifs){
    set('#certifs .section-tag',   S.certifs.tag);
    set('#certifs .section-title', S.certifs.title);
    set('#certifs .section-desc',  S.certifs.desc);
  }

  // Centres d'intérêt
  if(S.interests){
    set('#interests .section-tag',   S.interests.tag);
    set('#interests .section-title', S.interests.title);
    set('#interests .section-desc',  S.interests.desc);
  }

  // Blog
  if(S.blog){
    set('#blog .section-tag',   S.blog.tag);
    set('#blog .section-title', S.blog.title);
    set('#blog .section-desc',  S.blog.desc);
  }

  // Témoignages
  if(S.temoignages){
    set('#temoignages .section-tag',   S.temoignages.tag);
    set('#temoignages .section-title', S.temoignages.title);
    set('#temoignages .section-desc',  S.temoignages.desc);
  }

  // Outils
  if(S.outils){
    set('#outils .section-tag',   S.outils.tag);
    set('#outils .section-title', S.outils.title);
    set('#outils .section-desc',  S.outils.desc);
  }

  // Réseau
  if(S.reseau){
    set('#reseau .section-tag',   S.reseau.tag);
    set('#reseau .section-title', S.reseau.title);
    set('#reseau .section-desc',  S.reseau.desc);
  }

  // ── CONTACT ──
  set('#contact .section-title', L.contact.title);
  set('#contact .section-desc',  L.contact.desc);
  set('label[for="contact-name"]',    L.contact.nameLabel + ' *');
  set('label[for="contact-email"]',   L.contact.emailLabel + ' *');
  set('label[for="contact-message"]', L.contact.messageLabel + ' *');
  set('.btn-submit .btn-text',  L.contact.submit);
  set('.form-success strong',   L.contact.successTitle);
  set('.form-success p',        L.contact.successDesc);
  var nf = document.getElementById('contact-name');
  var ef = document.getElementById('contact-email');
  var mf = document.getElementById('contact-message');
  if(nf) nf.placeholder = L.contact.namePlaceholder;
  if(ef) ef.placeholder = L.contact.emailPlaceholder;
  if(mf) mf.placeholder = L.contact.messagePlaceholder;

  // ── FOOTER ──
  var FL = L.footer || {};
  set('.footer-brand p', FL.desc || '');
  set('.footer-copy',
    '&copy; <time id="footer-year">' + new Date().getFullYear() + '</time> — Mariane Thiam · ' + (FL.copy || ''),
    true);
  if(FL.qr) set('.footer-qr-label', '📱 ' + FL.qr);

  // ── LANGUE TOGGLE ──
  set('#lang-text', currentLang.toUpperCase());

  // ── RECHERCHE PROJETS ──
  var si = document.getElementById('project-search');
  if(si) si.placeholder = L.projects.search;

  // ── RE-RENDU PROJETS (pour les labels FR/EN) ──
  var af = (filterBar && filterBar.querySelector('.filter-btn.active')) ?
    filterBar.querySelector('.filter-btn.active').dataset.filter : 'all';
  var sv = document.getElementById('project-search');
  renderProjects(af, sv ? sv.value : '');
}

function toggleLanguage(){currentLang=currentLang==='fr'?'en':'fr';localStorage.setItem('lang',currentLang);updateLanguage();}

/* ══════════════════════════════════════════════════════════════
   12. MACHINE À ÉCRIRE
══════════════════════════════════════════════════════════════ */
function initDynamicText(){
  const el=document.getElementById('dynamic-text');if(!el)return;
  let tIdx=0,cIdx=0,isDel=false;
  function type(){
    const texts=i18n[currentLang].hero.dynamicTexts,cur=texts[tIdx%texts.length];
    el.textContent=isDel?cur.substring(0,cIdx-1):cur.substring(0,cIdx+1);
    isDel?cIdx--:cIdx++;
    if(!isDel&&cIdx===cur.length)setTimeout(()=>{isDel=true;},2200);
    else if(isDel&&cIdx===0){isDel=false;tIdx++;}
    setTimeout(type,isDel?45:110);
  }
  type();
}

/* ══════════════════════════════════════════════════════════════
   13. SCROLL REVEAL
══════════════════════════════════════════════════════════════ */
function initScrollReveal(){
  const items=document.querySelectorAll('.reveal-up:not(#hero .reveal-up)');
  if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('visible'));return;}
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});},{threshold:0.05});
  items.forEach(el=>obs.observe(el));
  setTimeout(()=>document.querySelectorAll('.reveal-up:not(.visible)').forEach(el=>el.classList.add('visible')),3000);
}
function initSectionObserver(){
  const sections=document.querySelectorAll('section[id]');
  const obs=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(!visible.length)return;
    const id=visible[0].target.id;
    navLinks.forEach(l=>l.classList.toggle('active',l.dataset.section===id));
    mobileLinks.forEach(l=>l.classList.toggle('active',l.getAttribute('href')===`#${id}`));
  },{threshold:Array.from({length:21},(_,i)=>i*0.05),rootMargin:'-30% 0px -60% 0px'});
  sections.forEach(s=>obs.observe(s));
}

/* ══════════════════════════════════════════════════════════════
   14. PROJETS — RENDU DYNAMIQUE ★ AVEC RECHERCHE
══════════════════════════════════════════════════════════════ */
function getIllustration(id){
  const m={
    1:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="20" y="20" width="60" height="80" rx="6" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="55" r="28" fill="currentColor" opacity=".07" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="55" r="5" fill="currentColor" opacity=".7"/></svg>`,
    2:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><circle cx="60" cy="90" r="5" fill="currentColor" opacity=".5"/><circle cx="100" cy="65" r="5" fill="currentColor" opacity=".5"/><circle cx="140" cy="45" r="5" fill="currentColor" opacity=".5"/><path d="M55 90 Q100 65 145 45" stroke="currentColor" stroke-width="1.5" fill="none" opacity=".4" stroke-dasharray="4 2"/></svg>`,
    3:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><line x1="100" y1="10" x2="100" y2="120" stroke="currentColor" stroke-width="1.2" opacity=".3"/><line x1="10" y1="65" x2="190" y2="65" stroke="currentColor" stroke-width="1.2" opacity=".3"/><circle cx="70" cy="80" r="4" fill="currentColor" opacity=".5"/><circle cx="105" cy="52" r="4" fill="currentColor" opacity=".5"/><path d="M55 95 L145 35" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" opacity=".35"/></svg>`,
    4:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="60" y="8" width="80" height="38" rx="5" fill="currentColor" opacity=".1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="56" width="72" height="36" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><rect x="118" y="56" width="72" height="36" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="46" x2="100" y2="56" stroke="currentColor" stroke-width="1.2" opacity=".4"/></svg>`,
    5:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="10" y="10" width="180" height="110" rx="6" fill="currentColor" opacity=".06" stroke="currentColor" stroke-width="1.5"/><circle cx="90" cy="62" r="10" fill="currentColor" opacity=".7"/></svg>`,
    6:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="15" y="10" width="170" height="110" rx="7" fill="currentColor" opacity=".06" stroke="currentColor" stroke-width="1.5"/><line x1="15" y1="28" x2="185" y2="28" stroke="currentColor" stroke-width="1.2" opacity=".3"/></svg>`,
    7:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="15" y="10" width="120" height="110" rx="4" fill="currentColor" opacity=".05" stroke="currentColor" stroke-width="1.2"/><path d="M15 10 Q75 18 135 10L135 45 Q75 55 15 45Z" fill="currentColor" opacity=".2"/></svg>`,
    8:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="10" y="12" width="78" height="50" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><rect x="112" y="12" width="78" height="50" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><line x1="88" y1="37" x2="112" y2="37" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2" opacity=".5"/></svg>`
  };
  return m[id]||`<svg viewBox="0 0 200 130" fill="none"><rect x="20" y="20" width="160" height="90" rx="8" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.5"/></svg>`;
}

function createProjectCard(project){
  const card=document.createElement('article');
  card.className='project-card reveal-up';
  card.setAttribute('role','listitem');
  card.dataset.category=project.category;
  const imgHTML=project.image
    ?`<img src="${project.image}" alt="${project.title}" loading="lazy"/>`
    :`<div class="card-image-placeholder" aria-hidden="true">${getIllustration(project.id)}</div>`;
  const techsHTML=project.technologies.map(t=>`<span class="tech-tag">${t}</span>`).join('');
  const cats={web:'Web',sig:'SIG',data:'Data'};
  const lang=i18n[currentLang];
  const galleryBtn=project.images?.length
    ?`<button class="card-link card-btn-gallery" data-project-id="${project.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>${lang.projects.galerie}</button>`:'';
  const viewBtn=`<a href="${project.document||project.link}" class="card-link card-link-primary" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>${lang.projects.voirPlus}</a>`;
  const printBtn=`<button class="card-link card-btn-print" data-project-id="${project.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${lang.projects.imprimer}</button>`;
  card.innerHTML=`
    <div class="card-image-wrap">${imgHTML}<span class="card-category">${cats[project.category]||project.category}</span></div>
    <div class="card-body">
      <h3 class="card-title">${project.title}</h3>
      <p class="card-desc">${project.description}</p>
      <div class="card-techs">${techsHTML}</div>
    </div>
    <div class="card-footer">${galleryBtn}${viewBtn}${printBtn}</div>`;
  return card;
}

function renderProjects(filter='all', searchTerm=''){
  if(!projectsGrid)return;
  projectsGrid.innerHTML='';
  const query=searchTerm.toLowerCase().trim();
  let list=filter==='all'?projects:projects.filter(p=>p.category===filter);
  if(query)list=list.filter(p=>p.title.toLowerCase().includes(query)||p.description.toLowerCase().includes(query)||p.technologies.some(t=>t.toLowerCase().includes(query)));
  if(list.length===0){const msg=document.createElement('p');msg.className='projects-no-result';msg.textContent=i18n[currentLang].projects.noResult;projectsGrid.appendChild(msg);return;}
  list.forEach((p,i)=>{const c=createProjectCard(p);c.style.animationDelay=`${i*70}ms`;projectsGrid.appendChild(c);});
  initScrollReveal();initCursorHover();
}

function initProjectFilters(){
  if(!filterBar)return;
  filterBar.addEventListener('click',e=>{
    const btn=e.target.closest('.filter-btn');if(!btn)return;
    filterBar.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
    btn.classList.add('active');btn.setAttribute('aria-pressed','true');
    renderProjects(btn.dataset.filter,document.getElementById('project-search')?.value||'');
  });
}

// ★ Recherche projets
function initProjectSearch(){
  const input=document.getElementById('project-search');if(!input)return;
  input.addEventListener('input',()=>{
    const af=filterBar?.querySelector('.filter-btn.active')?.dataset.filter||'all';
    renderProjects(af,input.value);
  });
}

// ★ Boutons Imprimer par délégation
function initCardPrintButtons(){
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.card-btn-print');if(!btn)return;
    const project=projects.find(p=>p.id===+btn.dataset.projectId);if(!project)return;
    const win=window.open('','_blank');
    win.document.write(`<html><head><title>${project.title}</title>
      <style>body{font-family:sans-serif;padding:32px;color:#111;max-width:700px;margin:auto}
      h1{font-size:22px;color:#1a6b4a}p{line-height:1.7;color:#555}
      .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .tag{background:#e8f5ef;color:#1a6b4a;padding:3px 12px;border-radius:20px;font-size:13px;font-weight:600}
      img{max-width:100%;border-radius:8px;margin-top:16px}</style></head><body>
      <h1>${project.title}</h1><p>${project.description}</p>
      <div class="tags">${project.technologies.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      ${project.image?`<img src="${project.image}" alt="${project.title}"/>`:''}
      </body></html>`);
    win.document.close();win.print();
    showToast(i18n[currentLang].toasts.printed);
  });
}

/* ══════════════════════════════════════════════════════════════
   15. COMPÉTENCES
══════════════════════════════════════════════════════════════ */
function renderSkills(){
  if(!skillsContainer)return;
  const wrapper=document.createElement('div');wrapper.className='skills-categories';
  skillsData.forEach((group,gIdx)=>{
    const groupEl=document.createElement('div');groupEl.className='skills-group reveal-up';groupEl.style.setProperty('--delay',`${gIdx*0.1}s`);
    const titleEl=document.createElement('h3');titleEl.className='skills-group-title';titleEl.textContent=group.category;groupEl.appendChild(titleEl);
    group.skills.forEach(skill=>{
      const item=document.createElement('div');item.className='skill-item';
      item.innerHTML=`<div class="skill-meta"><span class="skill-name">${skill.name}</span><span class="skill-level">${skill.label}</span></div>
        <div class="skill-bar" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
          <div class="skill-fill" data-level="${skill.level}"></div></div>`;
      groupEl.appendChild(item);
    });
    wrapper.appendChild(groupEl);
  });
  skillsContainer.appendChild(wrapper);
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){requestAnimationFrame(()=>{e.target.style.width=e.target.dataset.level+'%';});obs.unobserve(e.target);}});},{threshold:0.3});
  wrapper.querySelectorAll('.skill-fill').forEach(b=>obs.observe(b));
}

/* ══════════════════════════════════════════════════════════════
   16. FORMULAIRE — VALIDATION COMPLÈTE ★
══════════════════════════════════════════════════════════════ */
function isValidEmail(email){return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email.trim());}
function hasValidDomain(email){const parts=email.trim().split('@');if(parts.length!==2)return false;const domain=parts[1];return domain.includes('.')&&domain.split('.').pop().length>=2;}

function setError(field,errorId,msg){
  const errEl=document.getElementById(errorId);if(!errEl)return;
  if(msg){field.classList.add('invalid');field.classList.remove('valid');field.setAttribute('aria-invalid','true');errEl.textContent=msg;}
  else{field.classList.remove('invalid');field.classList.add('valid');field.setAttribute('aria-invalid','false');errEl.textContent='';}
}

function validateField(fieldId){
  const err=i18n[currentLang].contact.errors;
  if(fieldId==='contact-name'){const f=document.getElementById('contact-name');if(!f)return false;const v=f.value.trim();if(!v){setError(f,'error-name',err.nameEmpty);return false;}if(v.length<2){setError(f,'error-name',err.nameShort);return false;}if(v.length>60){setError(f,'error-name',err.nameLong);return false;}setError(f,'error-name',null);return true;}
  if(fieldId==='contact-email'){const f=document.getElementById('contact-email');if(!f)return false;const v=f.value.trim();if(!v){setError(f,'error-email',err.emailEmpty);return false;}if(!isValidEmail(v)){setError(f,'error-email',err.emailInvalid);return false;}if(!hasValidDomain(v)){setError(f,'error-email',err.emailDomain);return false;}setError(f,'error-email',null);return true;}
  if(fieldId==='contact-message'){const f=document.getElementById('contact-message');if(!f)return false;const v=f.value.trim();if(!v){setError(f,'error-message',err.messageEmpty);return false;}if(v.length<20){setError(f,'error-message',err.messageTooShort);return false;}if(v.length>1000){setError(f,'error-message',err.messageTooLong);return false;}setError(f,'error-message',null);return true;}
  return false;
}
function validateForm(){return validateField('contact-name')&&validateField('contact-email')&&validateField('contact-message');}

// ★ Compteur de caractères
function initCharCounter(){
  const mf=document.getElementById('contact-message'),counter=document.getElementById('char-counter');
  if(!mf||!counter)return;
  function updateCounter(){
    const len=mf.value.length;
    counter.textContent=`${len}/1000 ${i18n[currentLang].contact.charCount}`;
    counter.classList.toggle('char-counter--warn',len>800);
    counter.classList.toggle('char-counter--danger',len>950);
  }
  mf.addEventListener('input',updateCounter);updateCounter();
}

function handleFormSubmit(e){
  e.preventDefault();
  if(!validateForm()){contactForm.querySelector('.invalid')?.focus();return;}
  if(formSuccess)formSuccess.classList.add('visible');
  contactForm.reset();
  const counter=document.getElementById('char-counter');
  if(counter)counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
  ['contact-name','contact-email','contact-message'].forEach(id=>{const f=document.getElementById(id);if(f){f.classList.remove('valid','invalid');f.removeAttribute('aria-invalid');}});
  launchConfetti();
  setTimeout(()=>formSuccess?.classList.remove('visible'),6000);
}

function initContactForm(){
  if(!contactForm)return;
  contactForm.addEventListener('submit',handleFormSubmit);
  document.getElementById('reset-btn')?.addEventListener('click',()=>{
    contactForm.reset();
    ['contact-name','contact-email','contact-message'].forEach(id=>{const f=document.getElementById(id);if(f){setError(f,`error-${id.replace('contact-','')}`,null);f.classList.remove('valid','invalid');}});
    const counter=document.getElementById('char-counter');
    if(counter)counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
    formSuccess?.classList.remove('visible');
  });
  ['contact-name','contact-email','contact-message'].forEach(id=>{
    document.getElementById(id)?.addEventListener('blur',()=>validateField(id));
    document.getElementById(id)?.addEventListener('input',()=>{
      const f=document.getElementById(id);
      if(f&&f.classList.contains('invalid'))f.classList.remove('invalid');
      const errEl=document.getElementById(`error-${id.replace('contact-','')}`);
      if(errEl)errEl.textContent='';
    });
  });
  initCharCounter();
}

/* ══════════════════════════════════════════════════════════════
   17-22. UTILITAIRES
══════════════════════════════════════════════════════════════ */
function initBackToTop(){if(!backToTopBtn)return;window.addEventListener('scroll',()=>backToTopBtn.classList.toggle('visible',window.scrollY>400),{passive:true});backToTopBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
function initSmoothScroll(){document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#')return;const target=document.querySelector(id);if(!target)return;e.preventDefault();const navH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))||68;window.scrollTo({top:target.offsetTop-navH+1,behavior:'smooth'});});});}
function initParallax(){const orbs=document.querySelectorAll('.hero-orb'),speeds=[0.04,-0.03,0.06];if(!orbs.length)return;window.addEventListener('scroll',()=>orbs.forEach((o,i)=>{o.style.transform=`translateY(${window.scrollY*speeds[i]}px)`;}),{passive:true});}
function initCarousel(){const slides=document.querySelectorAll('.carousel-slide'),dots=document.querySelectorAll('.indicator');if(!slides.length)return;let cur=0;function show(idx){slides.forEach((s,i)=>{s.classList.toggle('active',i===idx);s.setAttribute('aria-hidden',String(i!==idx));});dots.forEach((d,i)=>{d.classList.toggle('active',i===idx);d.setAttribute('aria-selected',String(i===idx));});cur=idx;}setInterval(()=>show((cur+1)%slides.length),4000);dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));}
function initStatsCounter(){const nums=document.querySelectorAll('.stat-number');if(!nums.length)return;const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.target;let current=0;const t=setInterval(()=>{current+=target/(1500/16);if(current>=target){current=target;clearInterval(t);}el.textContent=Math.floor(current);},16);obs.unobserve(el);});},{threshold:0.5});nums.forEach(n=>obs.observe(n));}
function initProgressBar(){const bar=document.getElementById('progress-bar');if(!bar)return;window.addEventListener('scroll',()=>{const p=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(p>0?Math.min(window.scrollY/p*100,100):0)+'%';},{passive:true});}
function initShareBtn(){const btn=document.getElementById('share-btn'),toast=document.getElementById('share-toast');if(!btn)return;btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(window.location.href);}catch{}showToast(i18n[currentLang].toasts.copied);if(toast){toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),2500);}});}
function initLangueBars(){const bars=document.querySelectorAll('.langue-fill');if(!bars.length)return;const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const w=e.target.style.width;e.target.style.width='0';requestAnimationFrame(()=>setTimeout(()=>{e.target.style.width=w;},100));obs.unobserve(e.target);});},{threshold:0.3});bars.forEach(b=>obs.observe(b));}

/* ══════════════════════════════════════════════════════════════
   23. GALERIE MODALE
══════════════════════════════════════════════════════════════ */
function openModal(projectId){const project=projects.find(p=>p.id===projectId);if(!project?.images?.length)return;const modal=document.getElementById('gallery-modal');if(!modal)return;modal.dataset.projectId=projectId;modal.dataset.currentIndex=0;document.getElementById('modal-title').textContent=`${i18n[currentLang].gallery.title}${project.title}`;updateModalImg();updateModalArrows();modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function updateModalImg(){const modal=document.getElementById('gallery-modal'),gallery=document.getElementById('modal-gallery');const project=projects.find(p=>p.id===+modal.dataset.projectId);if(!project||!gallery)return;const idx=+modal.dataset.currentIndex;gallery.innerHTML=`<img src="${project.images[idx]}" alt="Capture ${idx+1}" loading="lazy">`;}
function updateModalArrows(){const modal=document.getElementById('gallery-modal'),project=projects.find(p=>p.id===+modal.dataset.projectId);if(!project)return;const idx=+modal.dataset.currentIndex;const prev=document.getElementById('modal-prev'),next=document.getElementById('modal-next');if(prev){prev.disabled=idx===0;prev.style.opacity=idx===0?'.4':'1';}if(next){next.disabled=idx===project.images.length-1;next.style.opacity=idx===project.images.length-1?'.4':'1';}}
function closeModal(){const modal=document.getElementById('gallery-modal');if(!modal)return;modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function prevImg(){const m=document.getElementById('gallery-modal'),i=+m.dataset.currentIndex;if(i>0){m.dataset.currentIndex=i-1;updateModalImg();updateModalArrows();}}
function nextImg(){const m=document.getElementById('gallery-modal'),p=projects.find(x=>x.id===+m.dataset.projectId),i=+m.dataset.currentIndex;if(p&&i<p.images.length-1){m.dataset.currentIndex=i+1;updateModalImg();updateModalArrows();}}
function initGalleryModal(){
  if(!document.getElementById('gallery-modal'))return;
  document.addEventListener('click',e=>{const btn=e.target.closest('.card-btn-gallery');if(btn)openModal(+btn.dataset.projectId);});
  document.getElementById('modal-prev')?.addEventListener('click',prevImg);
  document.getElementById('modal-next')?.addEventListener('click',nextImg);
  document.getElementById('modal-close')?.addEventListener('click',closeModal);
  document.getElementById('modal-backdrop')?.addEventListener('click',closeModal);
  document.addEventListener('keydown',e=>{const modal=document.getElementById('gallery-modal');if(modal?.getAttribute('aria-hidden')!=='false')return;if(e.key==='Escape')closeModal();if(e.key==='ArrowLeft')prevImg();if(e.key==='ArrowRight')nextImg();});
}

/* ══════════════════════════════════════════════════════════════
   24. BOUTON SURPRISE
══════════════════════════════════════════════════════════════ */
function initSurpriseBtn(){
  const btn=document.getElementById('surprise-btn'),modal=document.getElementById('surprise-modal');
  if(!btn||!modal)return;

  const open=()=>{
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    document.body.classList.add('surprise-open');
    document.body.style.cursor='auto';
    const c=document.getElementById('cursor'),t=document.getElementById('cursor-trail');
    if(c){c.style.display='none';}
    if(t){t.style.display='none';}
  };

  const close=()=>{
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    document.body.classList.remove('surprise-open');
    document.body.style.cursor='none';
    const c=document.getElementById('cursor'),t=document.getElementById('cursor-trail');
    if(c){c.style.display='block';}
    if(t){t.style.display='block';}
  };

  btn.addEventListener('click',open);
  document.getElementById('surprise-close')?.addEventListener('click',close);
  document.getElementById('surprise-ok')?.addEventListener('click',close);
  modal.addEventListener('click',function(e){if(e.target===modal)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('open'))close();});
}

/* ══════════════════════════════════════════════════════════════
   25. CONFETTI
══════════════════════════════════════════════════════════════ */
function launchConfetti(){
  const colors=['#1a6b4a','#c9a84c','#22c55e','#ffffff','#2ed186'];
  for(let i=0;i<80;i++){
    const el=document.createElement('div');
    el.style.cssText=`position:fixed;top:-10px;left:${Math.random()*100}vw;width:${Math.random()*8+4}px;height:${Math.random()*8+4}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;z-index:99999;animation:confettiFall ${Math.random()*2+1.5}s ease-in forwards;animation-delay:${Math.random()*.8}s;`;
    document.body.appendChild(el);setTimeout(()=>el.remove(),3500);
  }
}

/* ══════════════════════════════════════════════════════════════
   26. POURCENTAGE COMPÉTENCES
══════════════════════════════════════════════════════════════ */
function initSkillPercent(){
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const bar=e.target,level=+bar.dataset.level,meta=bar.closest('.skill-item')?.querySelector('.skill-meta');if(!meta)return;let pct=meta.querySelector('.skill-percent');if(!pct){pct=document.createElement('span');pct.className='skill-percent';meta.appendChild(pct);}let cur=0;const timer=setInterval(()=>{cur+=level/50;if(cur>=level){cur=level;clearInterval(timer);}pct.textContent=Math.floor(cur)+'%';},20);obs.unobserve(bar);});},{threshold:0.3});
  document.querySelectorAll('.skill-fill').forEach(b=>obs.observe(b));
}

/* ══════════════════════════════════════════════════════════════
   27. WIDGETS HERO — CITATION TOURNANTE
══════════════════════════════════════════════════════════════ */
function initHeroWidgets(){
  const quotes=["La géomatique, c'est l'art de lire la Terre.","Les cartes ne mentent pas — elles révèlent ce que les mots ne peuvent pas dire.","Chaque donnée spatiale raconte une histoire du territoire.","Visualiser le monde pour mieux le comprendre et l'améliorer.","L'avenir de l'Afrique se construit aussi avec des outils numériques.","La cartographie est le langage universel de notre planète."];
  let qi=0;const el=document.getElementById('rotating-quote');
  if(el){setInterval(()=>{el.style.opacity='0';setTimeout(()=>{qi=(qi+1)%quotes.length;el.textContent=quotes[qi];el.style.opacity='1';},500);},4000);}
}

/* ══════════════════════════════════════════════════════════════
   28. ★ PHOTO AVATAR — RECADRER EN HAUT
══════════════════════════════════════════════════════════════ */
function fixAvatarPosition(){
  // Photo grande (hero-avatar-large)
  const imgLarge=document.querySelector('.avatar-inner-large img');
  if(imgLarge){imgLarge.style.objectFit='cover';imgLarge.style.objectPosition='top center';}
  // Photo petite (hero-avatar classique si présente)
  const imgSmall=document.querySelector('.avatar-inner img');
  if(imgSmall){imgSmall.style.objectFit='cover';imgSmall.style.objectPosition='top center';}
}

/* ══════════════════════════════════════════════════════════════
   29. ★ MODE LECTURE — bouton flottant
══════════════════════════════════════════════════════════════ */
function injectReadModeBtn(){
  if(document.getElementById('read-mode-btn'))return;
  const btn=document.createElement('button');
  btn.id='read-mode-btn';
  btn.setAttribute('aria-label','Mode lecture');
  btn.setAttribute('aria-pressed','false');
  btn.setAttribute('title','Mode lecture (typo confortable)');
  btn.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>`;
  btn.addEventListener('click',toggleReadMode);
  document.body.appendChild(btn);
}

/* ══════════════════════════════════════════════════════════════
   30. ★ BARRE DE RECHERCHE PROJETS — injecter dans le HTML
══════════════════════════════════════════════════════════════ */
function injectProjectSearch(){
  if(document.getElementById('project-search'))return;
  const filterBarEl=document.getElementById('filter-bar');if(!filterBarEl)return;
  const wrap=document.createElement('div');wrap.className='project-search-wrap';
  wrap.innerHTML=`
    <svg class="project-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
    <input type="search" id="project-search" placeholder="${i18n[currentLang].projects.search}" autocomplete="off" aria-label="Rechercher un projet"/>`;
  filterBarEl.parentNode.insertBefore(wrap,filterBarEl);
}

/* ══════════════════════════════════════════════════════════════
   31. ★ COMPTEUR DE CARACTÈRES — injecter dans le HTML
══════════════════════════════════════════════════════════════ */
function injectCharCounter(){
  if(document.getElementById('char-counter'))return;
  const mf=document.getElementById('contact-message');if(!mf)return;
  const counter=document.createElement('span');
  counter.id='char-counter';
  counter.className='';
  counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
  mf.parentNode.appendChild(counter);
}

/* ══════════════════════════════════════════════════════════════
   32. INITIALISATION GLOBALE
══════════════════════════════════════════════════════════════ */
function init(){
  initSelectors();
  applyTheme(getInitialTheme());
  themeToggleBtn?.addEventListener('click',toggleTheme);
  hideLoader();
  document.addEventListener('mousemove',onMouseMove);
  document.addEventListener('mouseleave',()=>{if(cursor)cursor.style.opacity='0';});
  document.addEventListener('mouseenter',()=>{if(cursor)cursor.style.opacity='1';});
  hamburger?.addEventListener('click',toggleMobileMenu);
  window.addEventListener('scroll',handleNavbarScroll,{passive:true});
  mobileLinks.forEach(l=>l.addEventListener('click',()=>{mobileMenu?.classList.remove('open');if(hamburger){hamburger.classList.remove('open');hamburger.setAttribute('aria-expanded','false');}}));
  langToggleBtn?.addEventListener('click',toggleLanguage);
  renderProjects('all');
  renderSkills();
  injectProjectSearch();      // ★ Barre recherche
  injectCharCounter();        // ★ Compteur caractères
  injectReadModeBtn();        // ★ Bouton mode lecture
  updateLanguage();
  initProjectFilters();
  initProjectSearch();
  initCardPrintButtons();
  initContactForm();
  initSmoothScroll();
  initBackToTop();
  initScrollReveal();
  initSectionObserver();
  initCursorHover();
  initParallax();
  initGalleryModal();
  initCarousel();
  initStatsCounter();
  initDynamicText();
  initProgressBar();
  initShareBtn();
  initLangueBars();
  initSurpriseBtn();
  initSkillPercent();
  initHeroWidgets();
  fixAvatarPosition();        // ★ Photo recadrée
  navLinks[0]?.classList.add('active');
  if(footerYear)footerYear.textContent=new Date().getFullYear();

  // ★ Nouvelles fonctionnalités
  initBackToTopPro();
  initCopyEmail();
  initPresentationMode();
  initGiftBtn();
  // initVisitorCounter(); // Désactivé
  // initSiteTimer(); // Désactivé
  initPdfBtn();
  initCursorParticles();
  initNavIndicator();
  initExtraButtons();
  // initVisitorSignal(); // Désactivé
  // initOnlineBadge(); // Désactivé
  initQuickSearch();

  // initVisitorMap(); // Désactivé
  initRecommendBtn();
  initEmailNotification();
  enhanceContactForm();


  // Réinitialiser compteur visiteurs si demandé
  // localStorage.removeItem('vc_count'); // Décommenter pour remettre à 0
}

document.addEventListener('DOMContentLoaded',init);


/* ══════════════════════════════════════════════════════════════
   ★ BOUTON RETOUR EN HAUT AVEC PROGRESSION CIRCULAIRE
══════════════════════════════════════════════════════════════ */
function initBackToTopPro(){
  const btn = document.getElementById('back-to-top');
  if(!btn) return;

  // Remplacer le contenu du bouton par un anneau de progression
  btn.innerHTML = `
    <div class="back-top-ring" id="back-top-ring"></div>
    <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
      <path d="M18 15l-6-6-6 6"/>
    </svg>`;

  const ring = document.getElementById('back-top-ring');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;

    btn.classList.toggle('visible', scrollTop > 300);
    if(ring) ring.style.setProperty('--prog', Math.round(pct) + '%');
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════════════════════════
   ★ COPIER EMAIL AU CLIC
══════════════════════════════════════════════════════════════ */
function initCopyEmail(){
  // Trouver la carte email dans contact-info
  const contactInfo = document.querySelector('.contact-info');
  if(!contactInfo) return;

  // Chercher le lien email existant
  const emailLinks = contactInfo.querySelectorAll('a[href^="mailto:"]');
  emailLinks.forEach(link => {
    const email = link.getAttribute('href').replace('mailto:', '');
    const btn = document.createElement('button');
    btn.className = 'copy-email-btn';
    btn.title = "Copier l'email";
    btn.innerHTML = `${email} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`;
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(email); } catch(e) {}
      showToast('📋 Email copié : ' + email);
      btn.innerHTML = `✅ Copié ! <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`;
      setTimeout(() => {
        btn.innerHTML = `${email} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`;
      }, 2000);
    });
    link.parentNode.replaceChild(btn, link);
  });
}

/* ══════════════════════════════════════════════════════════════
   ★ MODE PRÉSENTATION — DÉFILEMENT AUTO SECTION PAR SECTION
══════════════════════════════════════════════════════════════ */
function initPresentationMode(){
  let presentationOn = false;
  let presentationTimer = null;
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function injectPresentationBtn(){
    if(document.getElementById('presentation-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'presentation-btn';
    btn.setAttribute('aria-label', 'Mode présentation');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('title', 'Mode présentation automatique');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>`;
    btn.addEventListener('click', togglePresentation);
    document.body.appendChild(btn);
  }

  function togglePresentation(){
    presentationOn = !presentationOn;
    const btn = document.getElementById('presentation-btn');
    if(btn) btn.setAttribute('aria-pressed', String(presentationOn));

    if(presentationOn){
      showToast('▶️ Mode présentation activé — défilement auto', 'success', 3000);
      let idx = 0;
      // Aller à la première section
      scrollToSection(idx);
      presentationTimer = setInterval(() => {
        idx++;
        if(idx >= sections.length){
          // Fin — arrêter
          clearInterval(presentationTimer);
          presentationOn = false;
          if(btn) btn.setAttribute('aria-pressed', 'false');
          showToast('⏹️ Présentation terminée');
          return;
        }
        scrollToSection(idx);
      }, 5000); // 5 secondes par section
    } else {
      clearInterval(presentationTimer);
      showToast('⏹️ Mode présentation arrêté');
    }
  }

  function scrollToSection(idx){
    if(!sections[idx]) return;
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 68;
    window.scrollTo({ top: sections[idx].offsetTop - navH, behavior: 'smooth' });
  }

  injectPresentationBtn();
}

/* ══════════════════════════════════════════════════════════════
   ★ BOUTON CADEAU (SURPRISE) AMÉLIORÉ
══════════════════════════════════════════════════════════════ */
function initGiftBtn(){
  // Le bouton surprise existant est déjà le cadeau 🎁
  // On améliore juste le contenu de la modal
  const title = document.querySelector('.surprise-title');
  const text  = document.querySelector('.surprise-text');
  if(title) title.textContent = '🎁 Merci de visiter mon portfolio !';
  if(text) text.innerHTML = `
    Je suis <strong>Mariane Thiam</strong>, étudiante passionnée en Géomatique.<br/>
    Mon rêve : contribuer au développement du territoire africain<br/>
    grâce aux outils numériques et géospatiaux. 🇸🇳<br/><br/>
    <em style="color:var(--accent);">« Les cartes ne mentent pas — elles révèlent ce que les mots ne peuvent pas dire. »</em>
  `;
}


/* ══════════════════════════════════════════════════════════════
   ★ COMPTEUR DE VISITEURS SIMULÉ
══════════════════════════════════════════════════════════════ */
function initVisitorCounter(){
  const el = document.createElement('div');
  el.id = 'visitor-counter';

  // Générer un nombre simulé réaliste (entre 1200 et 2500)
  // Compteur repart de 0, s'incrémente à chaque visite
  // Compteur remis à 0 — s'incrémente après déploiement
  localStorage.removeItem('vc_count');
  const stored = localStorage.getItem('vc_count');
  let count = stored ? parseInt(stored) + 1 : 1;
  localStorage.setItem('vc_count', count);
  const formatted = count.toLocaleString('fr-FR');

  el.innerHTML = `<span class="vc-dot"></span><span>👁️ <span class="vc-num">${formatted}</span> visiteurs</span>`;
  document.body.appendChild(el);
}

/* ══════════════════════════════════════════════════════════════
   ★ TIMER TEMPS PASSÉ SUR LE SITE
══════════════════════════════════════════════════════════════ */
function initSiteTimer(){
  const el = document.createElement('div');
  el.id = 'site-timer';
  el.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
    </svg>
    <span id="timer-display">0:00</span>`;
  document.body.appendChild(el);

  let seconds = 0;
  const display = document.getElementById('timer-display');
  setInterval(() => {
    seconds++;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if(display) display.textContent = `${m}:${String(s).padStart(2,'0')}`;
  }, 1000);
}

/* ══════════════════════════════════════════════════════════════
   ★ BOUTON TÉLÉCHARGER EN PDF
══════════════════════════════════════════════════════════════ */
function initPdfBtn(){
  const btn = document.createElement('button');
  btn.id = 'pdf-btn';
  btn.setAttribute('aria-label', 'Télécharger en PDF');
  btn.setAttribute('title', 'Télécharger le portfolio en PDF');
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <path d="M14 2v6h6M9 13h6M9 17h6M9 9h1"/>
  </svg>`;
  btn.addEventListener('click', () => {
    showToast('🖨️ Génération du PDF en cours…', 'success', 2000);
    setTimeout(() => window.print(), 500);
  });
  document.body.appendChild(btn);
}

/* ══════════════════════════════════════════════════════════════
   ★ PARTICULES SUR LE CURSEUR
══════════════════════════════════════════════════════════════ */
function initCursorParticles(){
  const colors = ['#1a6b4a','#c9a84c','#22c55e','#2ed186','#e4b84e'];
  let lastX = 0, lastY = 0;

  document.addEventListener('mousemove', (e) => {
    // Créer particule seulement si le curseur a bougé assez
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if(Math.abs(dx) + Math.abs(dy) < 8) return;
    lastX = e.clientX; lastY = e.clientY;

    const p = document.createElement('div');
    p.className = 'cursor-particle';
    const size = Math.random() * 6 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      left: ${e.clientX}px; top: ${e.clientY}px;
      width: ${size}px; height: ${size}px;
      background: ${color};
      margin-left: -${size/2}px; margin-top: -${size/2}px;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }, { passive: true });
}

/* ══════════════════════════════════════════════════════════════
   ★ INDICATEUR SECTION ACTUELLE DANS NAVBAR (déjà géré par .active)
   + amélioration : point clignotant plus visible
══════════════════════════════════════════════════════════════ */
function initNavIndicator(){
  // Déjà géré par initSectionObserver + CSS .nav-link.active::after
  // On ajoute juste un smooth scroll highlight
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}


/* ══════════════════════════════════════════════════════════════
   ★ BOUTONS FLOTTANTS PROFESSIONNELS SUPPLÉMENTAIRES
══════════════════════════════════════════════════════════════ */

function initExtraButtons(){

  // ── Bouton Scroll vers le bas ──
  if(!document.getElementById('scroll-down-btn')){
    const btn = document.createElement('button');
    btn.id = 'scroll-down-btn';
    btn.setAttribute('aria-label', 'Défiler vers le bas');
    btn.setAttribute('title', 'Section suivante');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M6 9l6 6 6-6"/></svg>`;
    btn.style.cssText = `position:fixed;bottom:144px;left:28px;width:40px;height:40px;border-radius:50%;
      background:var(--surface);border:1px solid var(--border);backdrop-filter:blur(12px);
      display:flex;align-items:center;justify-content:center;color:var(--text-secondary);
      box-shadow:var(--shadow-md);cursor:pointer;z-index:900;transition:all 0.3s ease;`;
    btn.addEventListener('mouseenter', () => { btn.style.color='var(--accent)'; btn.style.borderColor='var(--accent)'; btn.style.transform='translateY(-3px)'; });
    btn.addEventListener('mouseleave', () => { btn.style.color=''; btn.style.borderColor=''; btn.style.transform=''; });
    btn.addEventListener('click', () => {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      const scrollY = window.scrollY + window.innerHeight / 2;
      const next = sections.find(s => s.offsetTop > scrollY);
      if(next) window.scrollTo({ top: next.offsetTop - 68, behavior: 'smooth' });
    });
    document.body.appendChild(btn);
  }

  // ── Bouton Copier lien ──
  if(!document.getElementById('copy-link-btn')){
    const btn = document.createElement('button');
    btn.id = 'copy-link-btn';
    btn.setAttribute('aria-label', 'Copier le lien');
    btn.setAttribute('title', 'Copier le lien du portfolio');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`;
    btn.style.cssText = `position:fixed;bottom:96px;left:28px;width:40px;height:40px;border-radius:50%;
      background:var(--surface);border:1px solid var(--border);backdrop-filter:blur(12px);
      display:flex;align-items:center;justify-content:center;color:var(--text-secondary);
      box-shadow:var(--shadow-md);cursor:pointer;z-index:900;transition:all 0.3s ease;`;
    btn.addEventListener('mouseenter', () => { btn.style.color='var(--accent)'; btn.style.borderColor='var(--accent)'; btn.style.transform='translateY(-3px)'; });
    btn.addEventListener('mouseleave', () => { btn.style.color=''; btn.style.borderColor=''; btn.style.transform=''; });
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(window.location.href); } catch(e){}
      showToast('🔗 Lien copié dans le presse-papier !');
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M20 6L9 17l-5-5"/></svg>`;
      setTimeout(() => {
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`;
      }, 2000);
    });
    document.body.appendChild(btn);
  }

  // ── Bouton Haut de page (gauche bas) ──
  if(!document.getElementById('go-top-left')){
    const btn = document.createElement('button');
    btn.id = 'go-top-left';
    btn.setAttribute('aria-label', 'Retour en haut');
    btn.setAttribute('title', 'Retour en haut');
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M18 15l-6-6-6 6"/></svg>`;
    btn.style.cssText = `position:fixed;bottom:48px;left:28px;width:40px;height:40px;border-radius:50%;
      background:var(--surface);border:1px solid var(--border);backdrop-filter:blur(12px);
      display:flex;align-items:center;justify-content:center;color:var(--text-secondary);
      box-shadow:var(--shadow-md);cursor:pointer;z-index:900;transition:all 0.3s ease;
      opacity:0;pointer-events:none;`;
    window.addEventListener('scroll', () => {
      if(window.scrollY > 400){ btn.style.opacity='1'; btn.style.pointerEvents='auto'; }
      else { btn.style.opacity='0'; btn.style.pointerEvents='none'; }
    }, {passive:true});
    btn.addEventListener('mouseenter', () => { btn.style.color='var(--accent)'; btn.style.borderColor='var(--accent)'; });
    btn.addEventListener('mouseleave', () => { btn.style.color=''; btn.style.borderColor=''; });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);
  }

  // ══ FORCER BOUTON SURPRISE VISIBLE ══
  var surpriseBtn = document.getElementById('surprise-btn');
  if(surpriseBtn){
    surpriseBtn.style.cssText = `
      position:fixed !important;
      bottom:200px !important;
      right:28px !important;
      width:48px !important;
      height:48px !important;
      border-radius:50% !important;
      background:linear-gradient(135deg,var(--accent),var(--gold)) !important;
      font-size:1.4rem !important;
      box-shadow:0 4px 20px rgba(26,107,74,0.5) !important;
      display:flex !important;
      align-items:center !important;
      justify-content:center !important;
      cursor:pointer !important;
      z-index:9000 !important;
      border:none !important;
      animation:surprisePulse 2s ease-in-out infinite !important;
    `;
    surpriseBtn.style.removeProperty('display');
  }
}


/* ══════════════════════════════════════════════════════════════
   ★ NOTIFICATION SIGNAL VISITEUR
   Envoie une notification (ou son) quand quelqu'un visite
══════════════════════════════════════════════════════════════ */
function initVisitorSignal(){
  // Notification visuelle + sonore simulée
  const visits = parseInt(localStorage.getItem('vc_count') || '1');

  // Créer une notification toast spéciale
  setTimeout(() => {
    const notif = document.createElement('div');
    notif.id = 'visitor-notif';
    notif.style.cssText = `
      position:fixed; top:90px; right:20px; z-index:99999;
      background:var(--bg-alt); border:1px solid var(--accent);
      border-radius:16px; padding:14px 18px;
      box-shadow:0 8px 32px rgba(26,107,74,0.3);
      display:flex; align-items:center; gap:12px;
      max-width:300px; font-size:0.88rem;
      transform:translateX(120%); transition:transform 0.4s ease;
    `;
    notif.innerHTML = `
      <span style="font-size:1.5rem;">👋</span>
      <div>
        <div style="font-weight:700;color:var(--accent);margin-bottom:2px;">Nouveau visiteur !</div>
        <div style="color:var(--text-secondary);font-size:0.82rem;">Visite n°<strong style="color:var(--accent)">${visits}</strong> — Bienvenue sur mon portfolio 🇸🇳</div>
      </div>
      <button onclick="this.parentElement.remove()" style="margin-left:auto;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1rem;padding:2px;">✕</button>
    `;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.transform = 'translateX(0)'; }, 100);
    setTimeout(() => {
      notif.style.transform = 'translateX(120%)';
      setTimeout(() => notif.remove(), 400);
    }, 5000);
  }, 2500);

  // Son supprimé — AudioContext nécessite un geste utilisateur
}

/* ══════════════════════════════════════════════════════════════
   ★ BADGE ONLINE — indique que la géomaticienne est en ligne
══════════════════════════════════════════════════════════════ */
function initOnlineBadge(){
  const badge = document.createElement('div');
  badge.style.cssText = `
    position:fixed; bottom:28px; left:80px;
    background:var(--surface); border:1px solid var(--border);
    border-radius:20px; padding:5px 12px;
    font-size:0.75rem; font-weight:600; color:var(--text-muted);
    backdrop-filter:blur(12px); z-index:900;
    display:flex; align-items:center; gap:6px;
  `;
  badge.innerHTML = `
    <span style="width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block;animation:pulseBadge 2s ease-in-out infinite;"></span>
    <span style="color:#22c55e;font-weight:700;">En ligne</span>
  `;
  document.body.appendChild(badge);
}

/* ══════════════════════════════════════════════════════════════
   ★ BARRE DE RECHERCHE GLOBALE (Ctrl+K)
══════════════════════════════════════════════════════════════ */
function initQuickSearch(){
  // Raccourci clavier Ctrl+K
  document.addEventListener('keydown', (e) => {
    if((e.ctrlKey || e.metaKey) && e.key === 'k'){
      e.preventDefault();
      const searchInput = document.getElementById('project-search');
      if(searchInput){
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('🔍 Rechercher dans les projets…', 'success', 2000);
      }
    }
  });
}


/* ══════════════════════════════════════════════════════════════
   ★ PUSH NOTIFICATION VISITEUR
   Demande permission + envoie notification au chargement
══════════════════════════════════════════════════════════════ */
function initPushNotification(){
  if(!('Notification' in window)) return;

  // Demander permission si pas encore accordée
  if(Notification.permission === 'default'){
    setTimeout(() => {
      Notification.requestPermission().then(perm => {
        if(perm === 'granted') sendVisitorNotif();
      });
    }, 3000);
  } else if(Notification.permission === 'granted'){
    sendVisitorNotif();
  }
}

function sendVisitorNotif(){
  const visits = parseInt(localStorage.getItem('vc_count') || '1');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';
  const country = Intl.DateTimeFormat().resolvedOptions().timeZone || 'monde';

  try {
    const notif = new Notification('🇸🇳 Nouveau visiteur sur votre portfolio !', {
      body: `${greeting} ! Visite n°${visits} — fuseau : ${country}`,
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231a6b4a"/><text y=".9em" font-size="65" x="10" font-weight="bold" fill="white">MT</text></svg>',
      badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231a6b4a"/></svg>',
      tag: 'visitor-notif',
      requireInteraction: false
    });
    notif.onclick = () => { window.focus(); notif.close(); };
    setTimeout(() => notif.close(), 6000);
  } catch(e) {}
}

/* ══════════════════════════════════════════════════════════════
   ★ DÉTECTION HEURE LOCALE — Bonjour/Bonsoir
   Modifie le badge hero selon l'heure
══════════════════════════════════════════════════════════════ */
function initTimeGreeting(){
  const hour = new Date().getHours();
  let greeting, emoji;

  if(hour >= 5 && hour < 12){
    greeting = 'Bonjour'; emoji = '🌅';
  } else if(hour >= 12 && hour < 17){
    greeting = 'Bon après-midi'; emoji = '☀️';
  } else if(hour >= 17 && hour < 21){
    greeting = 'Bonsoir'; emoji = '🌆';
  } else {
    greeting = 'Bonne nuit'; emoji = '🌙';
  }

  // Ajouter salutation sous le badge hero
  const badge = document.querySelector('.hero-badge');
  if(badge){
    const greetEl = document.createElement('span');
    greetEl.style.cssText = `
      display:block; font-size:0.78rem; color:var(--text-muted);
      margin-top:8px; font-style:italic;
    `;
    greetEl.textContent = `${emoji} ${greeting} — Il est ${String(hour).padStart(2,'0')}h${String(new Date().getMinutes()).padStart(2,'0')} à Thiès`;
    badge.insertAdjacentElement('afterend', greetEl);
  }

  // Toast de bienvenue selon l'heure
  setTimeout(() => {
    showToast(`${emoji} ${greeting} ! Bienvenue sur mon portfolio 🇸🇳`, 'success', 4000);
  }, 2000);
}

/* ══════════════════════════════════════════════════════════════
   ★ CARTE MONDE VISITEURS (via ipapi.co — gratuit)
   Affiche pays et drapeau du visiteur
══════════════════════════════════════════════════════════════ */
function initVisitorMap(){
  fetch('https://ipapi.co/json/')
    .then(r => r.json())
    .then(data => {
      const country = data.country_name || 'Monde';
      const city    = data.city || '';
      const flag    = data.country_code
        ? String.fromCodePoint(...[...data.country_code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65))
        : '🌍';

      // Mettre à jour le compteur visiteurs
      const vc = document.getElementById('visitor-counter');
      if(vc){
        const num = vc.querySelector('.vc-num');
        if(num){
          vc.innerHTML = `
            <span class="vc-dot"></span>
            <span>${flag} <span class="vc-num">${num ? num.textContent : ''}</span> visiteurs · ${city || country}</span>
          `;
        }
      }

      // Mini carte flottante avec pays
      const mapBadge = document.createElement('div');
      mapBadge.style.cssText = `
        position:fixed; bottom:68px; left:28px;
        background:var(--surface); border:1px solid var(--border);
        border-radius:12px; padding:6px 12px;
        font-size:0.75rem; color:var(--text-muted);
        backdrop-filter:blur(12px); z-index:900;
        display:flex; align-items:center; gap:6px;
        box-shadow:var(--shadow-sm);
      `;
      mapBadge.innerHTML = `<span style="font-size:1rem;">${flag}</span> <span>Vous êtes à <strong style="color:var(--accent)">${city || country}</strong></span>`;
      document.body.appendChild(mapBadge);

      // Disparaît après 8 secondes
      setTimeout(() => {
        mapBadge.style.opacity = '0';
        mapBadge.style.transition = 'opacity 0.5s';
        setTimeout(() => mapBadge.remove(), 500);
      }, 8000);
    })
    .catch(() => {}); // Silencieux si API indisponible
}

/* ══════════════════════════════════════════════════════════════
   ★ BOUTON RECOMMANDER LE PORTFOLIO
══════════════════════════════════════════════════════════════ */
function initRecommendBtn(){
  if(document.getElementById('recommend-btn')) return;

  const btn = document.createElement('button');
  btn.id = 'recommend-btn';
  btn.setAttribute('title', 'Recommander ce portfolio');
  btn.style.cssText = `
    position:fixed; bottom:192px; left:28px;
    width:40px; height:40px; border-radius:50%;
    background:var(--surface); border:1px solid var(--border);
    backdrop-filter:blur(12px); display:flex;
    align-items:center; justify-content:center;
    color:var(--text-secondary); box-shadow:var(--shadow-md);
    cursor:pointer; z-index:900; transition:all 0.3s ease;
    font-size:1.1rem;
  `;
  btn.textContent = '⭐';
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.15)';
    btn.style.borderColor = 'var(--gold)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.borderColor = '';
  });
  btn.addEventListener('click', () => {
    // Ouvrir modal de recommandation
    const modal = document.createElement('div');
    modal.style.cssText = `
      position:fixed; inset:0; z-index:99999;
      background:rgba(0,0,0,0.7); backdrop-filter:blur(6px);
      display:flex; align-items:center; justify-content:center;
    `;
    modal.innerHTML = `
      <div style="background:var(--bg-alt);border:1px solid var(--border);border-radius:24px;
        padding:36px;max-width:440px;width:90%;text-align:center;box-shadow:var(--shadow-lg);">
        <div style="font-size:2.5rem;margin-bottom:12px;">⭐</div>
        <h3 style="font-size:1.3rem;font-weight:800;color:var(--accent);margin-bottom:8px;">Recommander ce portfolio</h3>
        <p style="color:var(--text-secondary);font-size:0.95rem;margin-bottom:24px;">
          Vous avez aimé ce portfolio ? Partagez-le avec vos contacts !
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button onclick="navigator.clipboard.writeText(window.location.href);this.textContent='✅ Copié !'" 
            style="background:var(--accent);color:#fff;border:none;border-radius:50px;padding:10px 20px;font-weight:600;cursor:pointer;font-size:0.9rem;">
            🔗 Copier le lien
          </button>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(window.location.href) 
            target="_blank"
            style="background:#0077b5;color:#fff;border-radius:50px;padding:10px 20px;font-weight:600;font-size:0.9rem;text-decoration:none;">
            💼 LinkedIn
          </a>
          <a href="https://wa.me/?text=Découvrez le portfolio de Mariane Thiam : "+encodeURIComponent(window.location.href)
            target="_blank"
            style="background:#25d366;color:#fff;border-radius:50px;padding:10px 20px;font-weight:600;font-size:0.9rem;text-decoration:none;">
            📱 WhatsApp
          </a>
        </div>
        <button onclick="this.closest('[style*=fixed]').remove()" 
          style="margin-top:20px;background:none;border:1px solid var(--border);border-radius:50px;
          padding:8px 20px;color:var(--text-muted);cursor:pointer;font-size:0.88rem;">
          Fermer
        </button>
      </div>
    `;
    modal.addEventListener('click', e => { if(e.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  });
  document.body.appendChild(btn);
}





/* ══════════════════════════════════════════════════════════════
   NOTIFICATION EMAIL + FORMULAIRE AMELIORE
══════════════════════════════════════════════════════════════ */

function initEmailNotification(){
  if(sessionStorage.getItem('notif_sent')) return;
  sessionStorage.setItem('notif_sent', '1');

  fetch('https://ipapi.co/json/')
    .then(function(r){ return r.json(); })
    .then(function(geo){
      var country = geo.country_name || 'Inconnu';
      var city    = geo.city || 'Inconnue';
      var visits  = localStorage.getItem('vc_count') || '1';
      var time    = new Date().toLocaleString('fr-FR');

      console.log('Visiteur: ' + city + ', ' + country + ' - Visite n°' + visits + ' - ' + time);
      console.log('Visiteur:', city, country);

      // Pour activer l'email réel: configurez EmailJS sur emailjs.com
      // et décommentez le code dans le README
    })
    .catch(function(){
      // toast visiteur désactivé
    });
}

function enhanceContactForm(){
  var form = document.getElementById('contact-form');
  if(!form) return;

  // Chips de sujet
  var nameGroup = form.querySelector('.form-group:first-child');
  if(nameGroup && !document.getElementById('subject-chips')){
    var subjectDiv = document.createElement('div');
    subjectDiv.className = 'form-group';
    subjectDiv.id = 'subject-chips';

    var label = document.createElement('label');
    label.textContent = 'Sujet de votre message';
    label.style.cssText = 'display:block;font-size:0.96rem;font-weight:600;color:var(--text-secondary);margin-bottom:8px;';
    subjectDiv.appendChild(label);

    var chipsWrap = document.createElement('div');
    chipsWrap.className = 'form-subject-wrap';
    var subjects = [
      {val:'Collaboration', label:'🤝 Collaboration'},
      {val:'Stage', label:'🎓 Stage / Emploi'},
      {val:'Projet SIG', label:'🗺️ Projet SIG'},
      {val:'Dev Web', label:'💻 Dev Web'},
      {val:'Autre', label:'💬 Autre'}
    ];
    var hiddenInput = document.createElement('input');
    hiddenInput.type = 'hidden';
    hiddenInput.id = 'contact-subject';
    hiddenInput.value = 'Collaboration';

    subjects.forEach(function(s, idx){
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'subject-chip' + (idx === 0 ? ' active' : '');
      chip.dataset.value = s.val;
      chip.textContent = s.label;
      chip.addEventListener('click', function(){
        chipsWrap.querySelectorAll('.subject-chip').forEach(function(c){ c.classList.remove('active'); });
        chip.classList.add('active');
        hiddenInput.value = s.val;
      });
      chipsWrap.appendChild(chip);
    });

    subjectDiv.appendChild(chipsWrap);
    subjectDiv.appendChild(hiddenInput);
    form.insertBefore(subjectDiv, nameGroup);
  }

  // Étoiles de satisfaction
  var msgEl = document.getElementById('contact-message');
  if(msgEl && !document.getElementById('star-rating')){
    var ratingDiv = document.createElement('div');
    ratingDiv.id = 'star-rating';
    ratingDiv.className = 'form-group';
    ratingDiv.style.cssText = 'margin-top:12px;';

    var rLabel = document.createElement('label');
    rLabel.textContent = 'Votre impression du portfolio';
    rLabel.style.cssText = 'display:block;font-size:0.96rem;font-weight:600;color:var(--text-secondary);margin-bottom:8px;';
    ratingDiv.appendChild(rLabel);

    var starsRow = document.createElement('div');
    starsRow.style.cssText = 'display:flex;gap:6px;align-items:center;';
    var ratingLabels = ['','Pas convaincu','Correct','Bien','Très bien','Excellent !'];
    var ratingInfo = document.createElement('span');
    ratingInfo.style.cssText = 'font-size:0.82rem;color:var(--text-muted);margin-left:8px;';
    var hiddenRating = document.createElement('input');
    hiddenRating.type = 'hidden';
    hiddenRating.id = 'contact-rating';

    for(var i=1; i<=5; i++){
      (function(val){
        var star = document.createElement('button');
        star.type = 'button';
        star.className = 'star-btn';
        star.textContent = '⭐';
        star.addEventListener('click', function(){
          hiddenRating.value = val;
          ratingInfo.textContent = ratingLabels[val];
          starsRow.querySelectorAll('.star-btn').forEach(function(s,idx){
            s.style.opacity = idx < val ? '1' : '0.35';
          });
        });
        starsRow.appendChild(star);
      })(i);
    }

    starsRow.appendChild(ratingInfo);
    ratingDiv.appendChild(starsRow);
    ratingDiv.appendChild(hiddenRating);
    msgEl.closest('.form-group').insertAdjacentElement('afterend', ratingDiv);
  }
}




/* ══════════════════════════════════════════════════════════════
   ★ CONFETTIS AUTOMATIQUES À L'OUVERTURE DU SITE
══════════════════════════════════════════════════════════════ */
function initOpeningConfetti(){
  // Ne lancer qu'une seule fois par session
  if(sessionStorage.getItem('confetti_done')) return;
  sessionStorage.setItem('confetti_done', '1');

  setTimeout(function(){
    var colors = ['#1a6b4a','#c9a84c','#22c55e','#ffffff','#2ed186','#e4b84e','#ff6b6b','#4ecdc4'];
    var count = 0;
    var maxConfetti = 120;

    function burst(){
      for(var i = 0; i < 8; i++){
        var el = document.createElement('div');
        var size = Math.random() * 10 + 4;
        var color = colors[Math.floor(Math.random() * colors.length)];
        var startX = Math.random() * 100;
        var duration = Math.random() * 2 + 1.5;
        var delay = Math.random() * 0.5;
        var shape = Math.random() > 0.5 ? '50%' : '2px';
        el.style.cssText = 'position:fixed;top:-10px;left:' + startX + 'vw;' +
          'width:' + size + 'px;height:' + size + 'px;' +
          'background:' + color + ';' +
          'border-radius:' + shape + ';' +
          'pointer-events:none;z-index:99999;' +
          'animation:confettiFall ' + duration + 's ease-in ' + delay + 's forwards;';
        document.body.appendChild(el);
        setTimeout(function(){ el.remove(); }, (duration + delay + 0.5) * 1000);
        count++;
      }
    }

    // 5 vagues de confettis
    var wave = 0;
    var interval = setInterval(function(){
      burst();
      wave++;
      if(wave >= 5 || count >= maxConfetti){
        clearInterval(interval);
      }
    }, 300);

    // Toast de bienvenue festif
    showToast('🎉 Bienvenue sur le portfolio de Mariane Thiam ! 🇸🇳', 'success', 4000);

  }, 1800); // Après le loader
}

/* ══════════════════════════════════════════════════════════════
   ★ MINI-JEU — CLIQUER SUR LES ORBES DU HERO
   Score, niveaux, timer, effets visuels
══════════════════════════════════════════════════════════════ */
function initOrbGame(){
  var score = 0;
  var highScore = parseInt(localStorage.getItem('orb_highscore') || '0');
  var gameActive = false;
  var timeLeft = 30;
  var timer = null;
  var level = 1;
  var clicks = 0;

  // Créer le panneau de jeu
  var panel = document.createElement('div');
  panel.id = 'orb-game-panel';
  panel.style.cssText = [
    'position:fixed', 'top:80px', 'left:50%',
    'transform:translateX(-50%)',
    'background:var(--bg-alt)',
    'border:2px solid var(--accent)',
    'border-radius:20px',
    'padding:14px 24px',
    'display:none',
    'align-items:center',
    'gap:20px',
    'z-index:9999',
    'box-shadow:0 8px 32px rgba(26,107,74,0.4)',
    'font-size:0.9rem',
    'font-weight:600',
    'backdrop-filter:blur(12px)',
    'min-width:320px',
    'justify-content:space-between'
  ].join(';');

  panel.innerHTML =
    '<div style="display:flex;align-items:center;gap:8px;">' +
      '<span style="font-size:1.2rem;">🎯</span>' +
      '<span style="color:var(--text-muted);font-size:0.8rem;">SCORE</span>' +
      '<span id="game-score" style="color:var(--accent);font-size:1.2rem;">0</span>' +
    '</div>' +
    '<div style="display:flex;align-items:center;gap:8px;">' +
      '<span style="font-size:1.2rem;">⏱️</span>' +
      '<span id="game-timer" style="color:var(--gold);font-size:1.2rem;">30</span>' +
      '<span style="color:var(--text-muted);font-size:0.8rem;">sec</span>' +
    '</div>' +
    '<div style="display:flex;align-items:center;gap:8px;">' +
      '<span style="font-size:1.2rem;">🏆</span>' +
      '<span id="game-high" style="color:#22c55e;font-size:1.1rem;">' + highScore + '</span>' +
    '</div>' +
    '<div style="display:flex;align-items:center;gap:8px;">' +
      '<span style="font-size:1.2rem;">⚡</span>' +
      '<span style="color:var(--text-muted);font-size:0.8rem;">NIV.</span>' +
      '<span id="game-level" style="color:var(--accent);">1</span>' +
    '</div>';

  document.body.appendChild(panel);

  // Bouton pour lancer le jeu
  var gameBtn = document.createElement('button');
  gameBtn.id = 'game-start-btn';
  gameBtn.setAttribute('title', 'Mini-jeu : clique sur les orbes !');
  gameBtn.style.cssText = [
    'position:fixed', 'bottom:240px', 'right:28px',
    'width:44px', 'height:44px',
    'border-radius:50%',
    'background:linear-gradient(135deg,var(--accent),var(--gold))',
    'border:none',
    'font-size:1.3rem',
    'box-shadow:0 4px 16px rgba(26,107,74,0.4)',
    'cursor:pointer',
    'z-index:900',
    'transition:all 0.3s ease',
    'display:flex',
    'align-items:center',
    'justify-content:center'
  ].join(';');
  gameBtn.textContent = '🎯';
  gameBtn.addEventListener('mouseenter', function(){
    gameBtn.style.transform = 'scale(1.15) rotate(10deg)';
  });
  gameBtn.addEventListener('mouseleave', function(){
    gameBtn.style.transform = '';
  });

  // Lancer / arrêter le jeu
  gameBtn.addEventListener('click', function(){
    if(!gameActive){
      startGame();
    } else {
      stopGame(true);
    }
  });
  document.body.appendChild(gameBtn);

  function startGame(){
    gameActive = true;
    score = 0;
    timeLeft = 30;
    level = 1;
    clicks = 0;
    panel.style.display = 'flex';
    updatePanel();
    showToast('🎯 Mini-jeu lancé ! Clique sur les orbes du hero !', 'success', 2500);

    // Rendre les orbes cliquables et visibles
    makeOrbsClickable();

    // Démarrer le timer
    timer = setInterval(function(){
      timeLeft--;
      var timerEl = document.getElementById('game-timer');
      if(timerEl) timerEl.textContent = timeLeft;

      // Changer couleur timer quand temps court
      if(timeLeft <= 10 && timerEl){
        timerEl.style.color = '#ef4444';
      }

      // Augmenter niveau tous les 10 points
      var newLevel = Math.floor(score / 10) + 1;
      if(newLevel > level){
        level = newLevel;
        var lvlEl = document.getElementById('game-level');
        if(lvlEl) lvlEl.textContent = level;
        showToast('⚡ Niveau ' + level + ' ! Les orbes bougent plus vite !', 'success', 1500);
        // Accélérer les orbes
        accelerateOrbs(level);
      }

      if(timeLeft <= 0){
        stopGame(false);
      }
    }, 1000);
  }

  function stopGame(manual){
    clearInterval(timer);
    gameActive = false;
    panel.style.display = 'none';

    // Restaurer les orbes
    restoreOrbs();

    if(!manual){
      // Sauvegarder high score
      if(score > highScore){
        highScore = score;
        localStorage.setItem('orb_highscore', highScore);
        showToast('🏆 Nouveau record : ' + score + ' points ! 🎉', 'success', 4000);
        launchConfetti();
      } else {
        showToast('🎯 Fin du jeu ! Score : ' + score + ' pts (Record : ' + highScore + ')', 'success', 3500);
      }
    } else {
      showToast('⏹️ Jeu arrêté — Score : ' + score + ' pts', 'success', 2000);
    }
  }

  function updatePanel(){
    var s = document.getElementById('game-score');
    var h = document.getElementById('game-high');
    var l = document.getElementById('game-level');
    if(s) s.textContent = score;
    if(h) h.textContent = highScore;
    if(l) l.textContent = level;
  }

  function makeOrbsClickable(){
    var orbs = document.querySelectorAll('.hero-orb');
    orbs.forEach(function(orb, idx){
      orb.style.cursor = 'crosshair';
      orb.style.zIndex = '10';
      orb.style.transition = 'transform 0.2s, filter 0.2s';
      orb.dataset.originalFilter = orb.style.filter || '';
      orb.style.filter = 'brightness(1.5)';
      orb.style.boxShadow = '0 0 30px rgba(26,107,74,0.6)';

      orb._gameHandler = function(e){
        if(!gameActive) return;
        e.stopPropagation();
        score += level;
        clicks++;
        updatePanel();

        // Effet visuel sur le clic
        var burst = document.createElement('div');
        burst.style.cssText = 'position:fixed;left:' + e.clientX + 'px;top:' + e.clientY + 'px;' +
          'width:60px;height:60px;border-radius:50%;' +
          'background:radial-gradient(circle,var(--accent),transparent);' +
          'pointer-events:none;z-index:99999;' +
          'transform:translate(-50%,-50%) scale(0);' +
          'animation:orbBurst 0.4s ease-out forwards;';
        document.body.appendChild(burst);
        setTimeout(function(){ burst.remove(); }, 500);

        // Points flottants
        var pts = document.createElement('div');
        pts.style.cssText = 'position:fixed;left:' + e.clientX + 'px;top:' + (e.clientY - 20) + 'px;' +
          'color:var(--gold);font-weight:900;font-size:1.2rem;' +
          'pointer-events:none;z-index:99999;' +
          'animation:floatPts 0.8s ease-out forwards;';
        pts.textContent = '+' + level;
        document.body.appendChild(pts);
        setTimeout(function(){ pts.remove(); }, 900);

        // Déplacer l'orbe aléatoirement
        var rx = (Math.random() - 0.5) * 40;
        var ry = (Math.random() - 0.5) * 40;
        orb.style.transform = 'translate(' + rx + 'px,' + ry + 'px) scale(0.8)';
        setTimeout(function(){ orb.style.transform = ''; }, 200);
      };

      orb.addEventListener('click', orb._gameHandler);
    });
  }

  function restoreOrbs(){
    var orbs = document.querySelectorAll('.hero-orb');
    orbs.forEach(function(orb){
      orb.style.cursor = '';
      orb.style.zIndex = '';
      orb.style.filter = '';
      orb.style.boxShadow = '';
      orb.style.transform = '';
      if(orb._gameHandler){
        orb.removeEventListener('click', orb._gameHandler);
        delete orb._gameHandler;
      }
    });
  }

  function accelerateOrbs(lvl){
    var orbs = document.querySelectorAll('.hero-orb');
    var speed = Math.max(2, 8 - lvl) + 's';
    orbs.forEach(function(orb){
      orb.style.animationDuration = speed;
    });
  }
}


/* ══════════════════════════════════════════════════════════════
   ★ SECTION TÉMOIGNAGES — COMMENTAIRES VISITEURS
   Sauvegarde dans localStorage, affichage dynamique
══════════════════════════════════════════════════════════════ */
function initComments(){
  var selectedStars = 0;
  var starLabels = ['','Pas convaincu','Correct','Bien','Très bien','Excellent !'];

  // Gestion étoiles
  var stars = document.querySelectorAll('.cstar');
  stars.forEach(function(star){
    star.addEventListener('click', function(){
      selectedStars = parseInt(star.dataset.v);
      stars.forEach(function(s,i){
        s.classList.toggle('selected', i < selectedStars);
        s.style.opacity = i < selectedStars ? '1' : '0.35';
      });
      var lbl = document.getElementById('cstar-label');
      if(lbl) lbl.textContent = starLabels[selectedStars];
    });
  });

  // Compteur caractères textarea
  var textarea = document.getElementById('comment-text');
  var counter  = document.getElementById('comment-count');
  if(textarea && counter){
    textarea.addEventListener('input', function(){
      var len = textarea.value.length;
      counter.textContent = len + '/300';
      counter.style.color = len > 250 ? '#ef4444' : 'var(--text-muted)';
    });
  }

  // Charger commentaires sauvegardés
  loadComments();

  // Soumettre commentaire
  var submitBtn = document.getElementById('comment-submit');
  if(submitBtn){
    submitBtn.addEventListener('click', function(){
      var name    = (document.getElementById('comment-name')?.value || '').trim();
      var role    = (document.getElementById('comment-role')?.value || '').trim();
      var text    = (document.getElementById('comment-text')?.value || '').trim();
      var rating  = selectedStars;

      // Validation
      if(!name){ showToast('⚠️ Veuillez entrer votre nom', 'error', 2500); return; }
      if(!text || text.length < 10){ showToast('⚠️ Commentaire trop court (min. 10 caractères)', 'error', 2500); return; }
      if(rating === 0){ showToast('⚠️ Veuillez donner une note', 'error', 2500); return; }

      // Créer le commentaire
      var comment = {
        id:     Date.now(),
        name:   name,
        role:   role || 'Visiteur',
        text:   text,
        rating: rating,
        date:   new Date().toLocaleDateString('fr-FR', {day:'numeric',month:'long',year:'numeric'})
      };

      // Sauvegarder
      var stored = JSON.parse(localStorage.getItem('portfolio_comments') || '[]');
      stored.unshift(comment); // Ajouter en premier
      if(stored.length > 20) stored = stored.slice(0, 20); // Max 20
      localStorage.setItem('portfolio_comments', JSON.stringify(stored));

      // Afficher
      renderComment(comment, true);

      // Reset formulaire
      document.getElementById('comment-name').value = '';
      document.getElementById('comment-role').value = '';
      document.getElementById('comment-text').value = '';
      if(counter) counter.textContent = '0/300';
      selectedStars = 0;
      stars.forEach(function(s){ s.classList.remove('selected'); s.style.opacity = '0.35'; });
      var lbl = document.getElementById('cstar-label');
      if(lbl) lbl.textContent = '';

      showToast('✅ Merci pour votre commentaire ! 💚', 'success', 3000);
      launchConfetti();

      // Scroll vers le nouveau commentaire
      setTimeout(function(){
        var container = document.getElementById('visitor-comments');
        if(container) container.firstChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 300);
    });
  }
}

function loadComments(){
  var stored = JSON.parse(localStorage.getItem('portfolio_comments') || '[]');
  stored.forEach(function(c){ renderComment(c, false); });
}

function renderComment(comment, isNew){
  var container = document.getElementById('visitor-comments');
  if(!container) return;

  var stars = '⭐'.repeat(comment.rating);
  var initial = comment.name.charAt(0).toUpperCase();

  var card = document.createElement('article');
  card.className = 'visitor-comment-card' + (isNew ? ' vc-new' : '');
  card.innerHTML =
    '<div class="vc-avatar">' + initial + '</div>' +
    '<div class="vc-body">' +
      '<div class="vc-header">' +
        '<div>' +
          '<div class="vc-name">' + escapeHtml(comment.name) + '</div>' +
          '<div class="vc-role">' + escapeHtml(comment.role) + '</div>' +
        '</div>' +
        '<div class="vc-stars">' + stars + '</div>' +
        '<div class="vc-date">' + comment.date + '</div>' +
      '</div>' +
      '<p class="vc-text">' + escapeHtml(comment.text) + '</p>' +
    '</div>';

  if(isNew){
    container.insertBefore(card, container.firstChild);
  } else {
    container.appendChild(card);
  }
}

function escapeHtml(str){
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}


/* ══════════════════════════════════════════════════════════════
   ★ LIVRE D'OR — MESSAGES VISITEURS
══════════════════════════════════════════════════════════════ */
function initLivreOr(){
  // Charger messages existants
  loadLorMessages();

  // Compteur caractères
  var textarea = document.getElementById('lor-message');
  var counter  = document.getElementById('lor-count');
  if(textarea && counter){
    textarea.addEventListener('input', function(){
      var len = textarea.value.length;
      counter.textContent = len + '/200';
      counter.style.color = len > 170 ? '#ef4444' : 'var(--text-muted)';
    });
  }

  // Emoji picker
  document.querySelectorAll('.emoji-pick').forEach(function(btn){
    btn.addEventListener('click', function(){
      var ta = document.getElementById('lor-message');
      if(ta){ ta.value += btn.textContent; ta.dispatchEvent(new Event('input')); }
    });
  });

  // Soumettre
  var submitBtn = document.getElementById('lor-submit');
  if(submitBtn){
    submitBtn.addEventListener('click', function(){
      var name    = (document.getElementById('lor-name')?.value || '').trim();
      var country = (document.getElementById('lor-country')?.value || '').trim();
      var message = (document.getElementById('lor-message')?.value || '').trim();

      if(!name){    showToast('⚠️ Entrez votre prénom', 'error', 2000); return; }
      if(!message || message.length < 5){ showToast('⚠️ Message trop court', 'error', 2000); return; }

      var msg = {
        id:      Date.now(),
        name:    name,
        country: country || '🌍 Monde',
        message: message,
        date:    new Date().toLocaleDateString('fr-FR', {day:'numeric', month:'short', year:'numeric'})
      };

      // Sauvegarder
      var stored = JSON.parse(localStorage.getItem('livreor_msgs') || '[]');
      stored.unshift(msg);
      if(stored.length > 50) stored = stored.slice(0, 50);
      localStorage.setItem('livreor_msgs', JSON.stringify(stored));

      // Afficher
      renderLorMessage(msg, true);

      // Reset
      document.getElementById('lor-name').value    = '';
      document.getElementById('lor-country').value = '';
      document.getElementById('lor-message').value = '';
      if(counter) counter.textContent = '0/200';

      showToast('✅ Message signé ! Merci de votre visite 💚', 'success', 3000);
      launchConfetti();
    });
  }
}

function loadLorMessages(){
  // Messages par défaut
  var defaults = [
    { id:1, name:"Mariane", country:"Thiès, Sénégal", message:"Bienvenue sur mon portfolio ! Contactez-moi si vous avez des questions. 💚🇸🇳", date:"01 mars 2025" },
    { id:2, name:"Fatou", country:"Dakar, Sénégal", message:"Très beau portfolio ! La géomatique combinée au web est impressionnante. Bravo ! 🌍", date:"15 mars 2025" },
    { id:3, name:"Oumar", country:"Saint-Louis, Sénégal", message:"Plein de choses découvertes sur la géomatique ici. Merci et bonne continuation ! 🗺️", date:"20 mars 2025" }
  ];

  var stored = JSON.parse(localStorage.getItem('livreor_msgs') || '[]');
  var all = stored.concat(defaults);
  all.forEach(function(msg){ renderLorMessage(msg, false); });
}

function renderLorMessage(msg, isNew){
  var container = document.getElementById('livreor-messages');
  if(!container) return;

  var initial = msg.name.charAt(0).toUpperCase();
  var card = document.createElement('div');
  card.className = 'lor-msg' + (isNew ? ' lor-new' : '');
  card.innerHTML =
    '<div class="lor-avatar">' + initial + '</div>' +
    '<div class="lor-body">' +
      '<div class="lor-header">' +
        '<div>' +
          '<span class="lor-name">' + escapeHtml(msg.name) + '</span>' +
          ' <span class="lor-country">' + escapeHtml(msg.country) + '</span>' +
        '</div>' +
        '<span class="lor-date">' + msg.date + '</span>' +
      '</div>' +
      '<p class="lor-text">' + escapeHtml(msg.message) + '</p>' +
    '</div>';

  if(isNew){ container.insertBefore(card, container.firstChild); }
  else { container.appendChild(card); }
}


/* ══════════════════════════════════════════════════════════════
   ★ BLOG — AFFICHER TEXTE HORS LIGNE AU CLIC
══════════════════════════════════════════════════════════════ */
function initBlogReader(){
  var articles = {
    0: {
      title: "L'apport de la télédétection pour l'agriculture au Sénégal",
      content: "La télédétection est une technologie qui permet d'acquérir des informations sur la surface terrestre à distance, grâce aux satellites. Au Sénégal, les images satellites Sentinel-2 de l'Agence Spatiale Européenne permettent de surveiller l'état des cultures à travers le NDVI (Normalized Difference Vegetation Index). \n\nCet indice mesure la verdure de la végétation : plus il est élevé, plus les cultures sont en bonne santé. Les agriculteurs de la région de Thiès peuvent ainsi anticiper les sécheresses et optimiser l'irrigation. \n\nDans le cadre de mes études en géomatique, j'ai appris à traiter ces images avec QGIS et Python pour générer des cartes d'occupation des sols. C'est une compétence clé pour le développement agricole durable en Afrique de l'Ouest.",
      tag: "🛰️ Télédétection", read: "5 min"
    },
    1: {
      title: "QGIS vs ArcGIS : quel outil choisir pour le contexte africain ?",
      content: "QGIS est un logiciel SIG open source gratuit, tandis qu'ArcGIS est un outil commercial d'ESRI très puissant. Dans le contexte africain, QGIS présente plusieurs avantages majeurs. \n\nPremièrement, il est gratuit — un atout considérable pour les universités et institutions africaines avec des budgets limités. Deuxièmement, sa communauté est très active et il existe de nombreux tutoriels en français. \n\nArcGIS reste supérieur pour les analyses avancées et les environnements professionnels. À l'Université Iba Der Thiam de Thiès, nous utilisons principalement QGIS pour nos projets académiques, ce qui nous prépare bien au marché du travail local.",
      tag: "🗺️ SIG", read: "4 min"
    },
    2: {
      title: "Leaflet.js : créer une carte web interactive pour le Sénégal",
      content: "Leaflet.js est une bibliothèque JavaScript légère et puissante pour créer des cartes web interactives. Pour ce projet, j'ai visualisé les infrastructures universitaires de Thiès en utilisant des données GeoJSON. \n\nLes étapes principales sont : charger la bibliothèque Leaflet, initialiser la carte centrée sur Thiès (14.79°N, 16.93°W), ajouter des marqueurs pour chaque infrastructure, et configurer des popups avec les informations détaillées. \n\nCe projet m'a permis de combiner mes compétences en géomatique et en développement web, deux domaines que je passionne.",
      tag: "💻 Web SIG", read: "8 min"
    },
    3: {
      title: "Analyse de la qualité de l'air à Thiès avec R Studio",
      content: "Dans le cadre de notre projet de L2 Géomatique, nous avons collecté 144 observations de capteurs environnementaux à Thiès : qualité de l'air, bruit et microclimat. \n\nL'analyse avec R Studio a inclus : nettoyage des données avec dplyr, détection des outliers avec des boxplots ggplot2, tests statistiques (Chi², Mann-Whitney, ANOVA, Kruskal-Wallis) et matrices de corrélation avec corrplot. \n\nLes résultats montrent une corrélation significative entre le trafic routier et les niveaux de CO2. Cette étude contribue à la compréhension de la pollution urbaine à Thiès et pourrait informer les politiques environnementales locales.",
      tag: "📊 Data Science", read: "6 min"
    },
    4: {
      title: "La géomatique au service du développement territorial en Afrique",
      content: "La géomatique — science de la collecte, du traitement et de la représentation des données géographiques — est un outil puissant pour le développement de l'Afrique. \n\nEn urbanisme, les SIG permettent de planifier l'expansion des villes de manière intelligente. Pour l'agriculture, la télédétection aide à surveiller les terres cultivables. Dans la gestion des ressources en eau, les modèles hydrologiques basés sur des données géospatiales permettent une gestion durable. \n\nEn tant que future ingénieure géomaticienne sénégalaise, mon objectif est de contribuer à ces défis. L'Afrique a besoin de professionnels formés localement qui comprennent les réalités du terrain.",
      tag: "🌍 Afrique", read: "7 min"
    },
    5: {
      title: "Python pour la géomatique : premiers pas avec GeoPandas",
      content: "GeoPandas est une extension de Pandas pour manipuler des données géospatiales en Python. Elle permet de lire des fichiers Shapefile, GeoJSON, et d'effectuer des opérations spatiales comme l'intersection, la zone tampon et les jointures spatiales. \n\nExemple concret : charger les communes du Sénégal depuis un fichier Shapefile, calculer la superficie de chaque commune, et visualiser le résultat sur une carte matplotlib. \n\nCette combinaison Python + GeoPandas + QGIS constitue un environnement de travail moderne et puissant pour tout géomaticien. Je l'utilise dans mes projets académiques à l'Université Iba Der Thiam.",
      tag: "🐍 Python", read: "10 min"
    }
  };

  var modal = document.createElement('div');
  modal.id = 'blog-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.8);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:20px;';
  modal.innerHTML =
    '<div style="background:var(--bg-alt);border:1px solid var(--border);border-radius:24px;max-width:680px;width:100%;max-height:85vh;overflow-y:auto;padding:36px;position:relative;">' +
      '<button id="blog-modal-close" style="position:absolute;top:16px;right:16px;background:var(--surface);border:1px solid var(--border);border-radius:50%;width:36px;height:36px;font-size:1rem;cursor:pointer;color:var(--text-muted);">✕</button>' +
      '<div id="blog-modal-tag" style="font-size:0.8rem;font-weight:700;color:var(--accent);margin-bottom:10px;"></div>' +
      '<h2 id="blog-modal-title" style="font-size:1.4rem;font-weight:800;margin-bottom:20px;line-height:1.3;"></h2>' +
      '<div id="blog-modal-content" style="font-size:1rem;line-height:1.9;color:var(--text-secondary);white-space:pre-line;"></div>' +
      '<div style="margin-top:24px;padding-top:16px;border-top:1px solid var(--border);font-size:0.82rem;color:var(--text-muted);">✍️ Mariane Thiam — Étudiante L2 Géomatique, Université Iba Der Thiam de Thiès 🇸🇳</div>' +
    '</div>';
  document.body.appendChild(modal);

  document.getElementById('blog-modal-close').addEventListener('click', function(){
    modal.style.display = 'none';
    document.body.style.overflow = '';
  });
  modal.addEventListener('click', function(e){ if(e.target===modal){ modal.style.display='none'; document.body.style.overflow=''; } });

  // Attacher aux boutons
  document.querySelectorAll('.blog-read-btn').forEach(function(btn, idx){
    btn.addEventListener('click', function(){
      var art = articles[idx];
      if(!art) return;
      document.getElementById('blog-modal-tag').textContent = art.tag + ' · ' + art.read + ' de lecture';
      document.getElementById('blog-modal-title').textContent = art.title;
      document.getElementById('blog-modal-content').textContent = art.content;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      modal.scrollTop = 0;
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   ★ QR CODE — CV (généré en SVG natif)
══════════════════════════════════════════════════════════════ */
function initQRCode(){
  var container = document.getElementById('qr-code-container');
  if(!container) return;

  // URL du CV — chemin relatif au portfolio
  // En local : cv.pdf dans le même dossier
  // En ligne (GitHub Pages) : URL complète automatique
  var base = window.location.href.replace(/\/[^/]*$/, '');
  var cvUrl = base + '/cv.pdf';

  // Fallback : si sur localhost, utiliser un lien de démonstration
  if(window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost'){
    cvUrl = 'https://marianethiam64.github.io/portfolio/cv.pdf';
  }

  // API QR code gratuite (api.qrserver.com — fiable)
  var img = document.createElement('img');
  img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data='
    + encodeURIComponent(cvUrl)
    + '&color=1a6b4a&bgcolor=FFFFFF&qzone=1&margin=10&format=png';
  img.alt = 'QR Code — CV Mariane Thiam';
  img.title = 'Scanner pour télécharger le CV de Mariane Thiam';
  img.loading = 'lazy';
  img.style.cssText = 'width:140px;height:140px;border-radius:12px;border:3px solid var(--accent);display:block;';

  img.onerror = function(){
    // Fallback SVG si réseau indisponible
    container.innerHTML =
      "<div style='width:140px;height:140px;background:var(--surface);"
      + "border:2px dashed var(--accent);border-radius:12px;display:flex;"
      + "align-items:center;justify-content:center;flex-direction:column;gap:8px;padding:12px;'>"
      + "<span style='font-size:2.5rem;'>📄</span>"
      + "<span style='font-size:0.72rem;color:var(--accent);text-align:center;font-weight:600;"
      + "line-height:1.4;'>Scanner quand<br/>le site est en ligne</span>"
      + "</div>";
  };
  container.appendChild(img);
}

/* ══════════════════════════════════════════════════════════════
   ★ BOUTONS FLOTTANTS ORDONNÉS
══════════════════════════════════════════════════════════════ */
function initFloatingButtons(){
  // Supprimer anciens boutons gauche s'ils existent
  ['scroll-down-btn','copy-link-btn','go-top-left'].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.remove();
  });

  var rightBtns = [
    { id:'back-to-top',     bottom:28,  right:28 },
    { id:'theme-toggle',    bottom:28,  right:84 },
    { id:'share-btn',       bottom:88,  right:28 },
    { id:'read-mode-btn',   bottom:88,  right:84 },
    { id:'surprise-btn',    bottom:148, right:28 },
    { id:'presentation-btn',bottom:148, right:84 },
    { id:'pdf-btn',         bottom:208, right:28 },
    { id:'game-start-btn',  bottom:208, right:84 },
    { id:'recommend-btn',   bottom:268, right:28 },
  ];

  rightBtns.forEach(function(cfg){
    var el = document.getElementById(cfg.id);
    if(!el) return;
    el.style.bottom = cfg.bottom + 'px';
    el.style.right  = cfg.right + 'px';
    el.style.position = 'fixed';
    el.style.zIndex = '900';
  });
}


/* ══════════════════════════════════════════════════════════════
   ★ ASSISTANT IA — CHATBOT PORTFOLIO
   Répond aux questions sur Mariane Thiam
══════════════════════════════════════════════════════════════ */
function initAIAssistant(){
  var toggle  = document.getElementById('ai-toggle');
  var bubble  = document.getElementById('ai-bubble');
  var closeBtn= document.getElementById('ai-close');
  var input   = document.getElementById('ai-input');
  var sendBtn = document.getElementById('ai-send');
  var msgs    = document.getElementById('ai-messages');
  var chips   = document.querySelectorAll('.ai-chip');

  if(!toggle || !bubble) return;

  // Ouvrir/fermer
  toggle.addEventListener('click', function(){
    bubble.classList.toggle('open');
    if(bubble.classList.contains('open')){
      input && input.focus();
      msgs && (msgs.scrollTop = msgs.scrollHeight);
    }
  });
  closeBtn && closeBtn.addEventListener('click', function(){
    bubble.classList.remove('open');
  });

  // Chips rapides
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      handleQuestion(chip.dataset.q);
    });
  });

  // Envoi message
  function sendMessage(){
    var q = (input ? input.value : '').trim();
    if(!q) return;
    handleQuestion(q);
    if(input) input.value = '';
  }
  sendBtn && sendBtn.addEventListener('click', sendMessage);
  input && input.addEventListener('keydown', function(e){
    if(e.key === 'Enter') sendMessage();
  });

  function handleQuestion(q){
    // Afficher message utilisateur
    addMsg(q, 'user');

    // Afficher "en train d'écrire..."
    var typingId = 'typing-' + Date.now();
    addTyping(typingId);

    // Simuler délai de réponse
    setTimeout(function(){
      removeTyping(typingId);
      var answer = getAnswer(q.toLowerCase());
      addMsg(answer, 'bot');
    }, 800);
  }

  function addMsg(text, who){
    var div = document.createElement('div');
    div.className = 'ai-msg ai-msg--' + who;
    var span = document.createElement('span');
    span.className = 'ai-msg-text';
    span.textContent = text;
    div.appendChild(span);
    msgs && msgs.appendChild(div);
    msgs && (msgs.scrollTop = msgs.scrollHeight);
  }

  function addTyping(id){
    var div = document.createElement('div');
    div.className = 'ai-msg ai-msg--bot ai-typing';
    div.id = id;
    var span = document.createElement('span');
    span.className = 'ai-msg-text';
    div.appendChild(span);
    msgs && msgs.appendChild(div);
    msgs && (msgs.scrollTop = msgs.scrollHeight);
  }

  function removeTyping(id){
    var el = document.getElementById(id);
    if(el) el.remove();
  }

  // Base de connaissances
  function getAnswer(q){
    if(q.match(/compétence|skill|maîtrise|sav/)){
      return "💡 Mariane maîtrise : HTML5, CSS3, JavaScript, Python, R Studio, QGIS, ArcGIS, Leaflet.js, PostGIS, SQL et Git. Elle est spécialisée en géomatique et développement web.";
    }
    if(q.match(/projet|travail|réalisat/)){
      return "🗺️ Elle a réalisé 8 projets : analyse qualité air à Thiès (R Studio), ACP foncière, cartographie web Leaflet, SIG occupation des sols QGIS, base de données PostGIS, gestion matériels Python, et ce portfolio !";
    }
    if(q.match(/contact|email|joindre|écrire/)){
      return "📧 Vous pouvez contacter Mariane via le formulaire dans la section Contact, ou directement sur LinkedIn. Elle répond dans les plus brefs délais !";
    }
    if(q.match(/formation|étude|universi|diplôm|bac/)){
      return "🎓 Mariane est étudiante en Licence 2 Géomatique à l'Université Iba Der Thiam de Thiès (UFR Sciences de l'Ingénieur). Elle a validé son Bac S et sa L1 avec succès.";
    }
    if(q.match(/qui|mariane|présent/)){
      return "👩‍🎓 Mariane Thiam est une étudiante sénégalaise passionnée de géomatique et de développement web. Son objectif : devenir ingénieure géomaticienne et contribuer au développement territorial de l'Afrique 🇸🇳";
    }
    if(q.match(/langue|parl|français|wolof|anglais/)){
      return "🗣️ Mariane parle Français (95%), Wolof (100% - langue maternelle), Anglais (60%) et Sérère (30%).";
    }
    if(q.match(/objectif|futur|rêve|ambition/)){
      return "🚀 Son objectif est de devenir Ingénieure Géomaticienne, développer des solutions SIG pour l'Afrique de l'Ouest et contribuer à l'aménagement territorial du Sénégal.";
    }
    if(q.match(/qgis|sig|carte|géomati/)){
      return "🗺️ Mariane utilise QGIS (niveau avancé 85%), ArcGIS (65%), Leaflet.js (72%) et PostGIS (55%). Elle a réalisé des projets de cartographie et d'occupation des sols à Thiès.";
    }
    if(q.match(/python|code|programm/)){
      return "🐍 Mariane programme en Python (70%), JavaScript (75%), HTML/CSS (90%), R Studio (45%) et SQL (65%). Elle a développé une application de gestion de matériels en Python POO.";
    }
    if(q.match(/thiès|sénégal|afrique|dakar/)){
      return "🇸🇳 Mariane est basée à Thiès, Sénégal — la ville du phosphate et des chemins de fer ! Elle étudie à l'Université Iba Der Thiam. Son travail est centré sur la région de Thiès.";
    }
    if(q.match(/bonjour|salut|hello|hi/)){
      var h = new Date().getHours();
      var g = h < 12 ? "Bonjour" : h < 18 ? "Bon après-midi" : "Bonsoir";
      return g + " ! 😊 Je suis l'assistant de Mariane. Je peux vous parler de ses compétences, projets, formation ou vous aider à la contacter. Que souhaitez-vous savoir ?";
    }
    if(q.match(/cv|curriculum|télécharger/)){
      return "📄 Vous pouvez télécharger le CV de Mariane en cliquant sur le bouton 'Télécharger mon CV' dans la section d'accueil, ou scanner le QR code en bas de page !";
    }
    if(q.match(/merci|thank|super|bravo/)){
      return "💚 Merci ! C'est avec plaisir. N'hésitez pas si vous avez d'autres questions sur le portfolio de Mariane 🇸🇳";
    }
    return "🤔 Je ne suis pas sûr de comprendre. Posez-moi des questions sur les compétences, projets, formation ou contact de Mariane. Vous pouvez aussi utiliser les boutons rapides ci-dessus !";
  }
}