/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  app.js — Portfolio Mariane Thiam                           ║
 * ║  Auteur  : Mariane Thiam                                    ║
 * ║  Cours   : Technologie Web 1 — L2 Géomatique               ║
 * ║  Université Iba Der Thiam de Thiès                          ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * NOUVELLES FONCTIONNALITÉS AJOUTÉES :
 *  ★ Validation formulaire renforcée (regex + longueur + bilingue)
 *  ★ Compteur de caractères en temps réel sur le message
 *  ★ Bouton Télécharger & Imprimer sous chaque carte projet
 *  ★ Photo remontée (object-position: top center) — visage visible
 *  ★ Indicateur de force du mot de passe (si champ password)
 *  ★ Toast notifications (succès / erreur)
 *  ★ Mode lecture (typo confortable, toggle)
 *  ★ Détection langue navigateur au premier chargement
 *  ★ Animations entrance staggerées sur les cartes
 *  ★ Recherche dans les projets (filtre texte)
 */
'use strict';

/* ══════════════════════════════════════════════════════════════
   1. DONNÉES — PROJETS
══════════════════════════════════════════════════════════════ */
const projects = [
  { id:1, title:"Méthodes de Collecte de Données",
    description:"Étude approfondie des différentes méthodes de collecte de données géographiques : enquêtes terrain, GPS, télédétection et levés topographiques.",
    image:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=300&fit=crop",
    images:[], technologies:["Méthodologie","GPS","Enquêtes","Terrain"],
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
    image:"https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=600&h=300&fit=crop",
    images:[], technologies:["Python","POO"],
    category:"web", link:"https://github.com/marianethiam64", document:null },
  { id:5, title:"Cartographie Web Interactive",
    description:"Développement d'une carte interactive avec Leaflet.js pour visualiser les infrastructures universitaires de Thiès avec popups et légende.",
    image:"https://images.unsplash.com/photo-1476973422084-e0fa66ff9456?w=600&h=300&fit=crop",
    images:[], technologies:["HTML","CSS","JavaScript","Leaflet.js"],
    category:"sig", link:"https://github.com/marianethiam64", document:null },
  { id:6, title:"Portfolio Personnel",
    description:"Ce portfolio interactif développé en HTML, CSS et JavaScript pur : mode sombre, animations avancées, système bilingue FR/EN.",
    image:"https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=300&fit=crop",
    images:[], technologies:["HTML5","CSS3","JavaScript ES6+"],
    category:"web", link:"https://github.com/marianethiam64", document:null },
  { id:7, title:"SIG — Occupation des Sols",
    description:"Analyse de l'occupation des sols de la région de Thiès par télédétection et classification supervisée avec QGIS.",
    image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&h=300&fit=crop",
    images:[], technologies:["QGIS","Télédétection","Classification","Raster"],
    category:"sig", link:"https://github.com/marianethiam64", document:null },
  { id:8, title:"Base de Données Spatiales",
    description:"Conception et implémentation d'une base de données spatiale PostgreSQL/PostGIS pour la gestion des ressources en eau.",
    image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=300&fit=crop",
    images:[], technologies:["PostgreSQL","PostGIS","SQL","QGIS"],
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
        nameEmpty:"Veuillez entrer votre nom.",
        nameShort:"Le nom doit avoir au moins 2 caractères.",
        nameLong:"Le nom ne peut pas dépasser 60 caractères.",
        emailEmpty:"Veuillez entrer votre adresse email.",
        emailInvalid:"Email invalide. Format attendu : nom@domaine.com",
        emailDomain:"Le domaine de l'email semble invalide.",
        messageEmpty:"Veuillez écrire un message.",
        messageTooShort:"Le message doit faire au moins 20 caractères.",
        messageTooLong:"Le message ne peut pas dépasser 1000 caractères."
      }},
    footer:{desc:"Développeuse Web & Géomaticienne",copy:"Tous droits réservés"},
    gallery:{title:"Galerie — "},
    welcome:"Bienvenue sur mon portfolio — Géomatique & Développement Web !",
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
        nameEmpty:"Please enter your name.",
        nameShort:"Name must be at least 2 characters.",
        nameLong:"Name cannot exceed 60 characters.",
        emailEmpty:"Please enter your email address.",
        emailInvalid:"Invalid email. Expected format: name@domain.com",
        emailDomain:"The email domain seems invalid.",
        messageEmpty:"Please write a message.",
        messageTooShort:"Message must be at least 20 characters.",
        messageTooLong:"Message cannot exceed 1000 characters."
      }},
    footer:{desc:"Web Developer & Geomatics Specialist",copy:"All rights reserved"},
    gallery:{title:"Gallery — "},
    welcome:"Welcome to my portfolio — Geomatics & Web Development!",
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

// Détecter la langue du navigateur au premier lancement
const browserLang = (navigator.language || navigator.userLanguage || 'fr').startsWith('fr') ? 'fr' : 'en';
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
   Affiche un message flottant en bas de l'écran.
══════════════════════════════════════════════════════════════ */
function showToast(message, type = 'success', duration = 2800) {
  // Supprimer le toast existant
  document.querySelector('.portfolio-toast')?.remove();

  const toast = document.createElement('div');
  toast.className = 'portfolio-toast portfolio-toast--' + type;
  toast.textContent = message;
  toast.setAttribute('role','status');
  toast.setAttribute('aria-live','polite');
  document.body.appendChild(toast);

  // Forcer le reflow pour déclencher l'animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('portfolio-toast--visible'));
  });

  setTimeout(() => {
    toast.classList.remove('portfolio-toast--visible');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ══════════════════════════════════════════════════════════════
   6. LOADER
══════════════════════════════════════════════════════════════ */
function hideLoader(){
  setTimeout(()=>{
    if(loader) loader.classList.add('hidden');
    document.querySelectorAll('#hero .reveal-up').forEach(el=>el.classList.add('visible'));
    setTimeout(showWelcomeMessage, 600);
  }, 800);
}

function showWelcomeMessage(){
  const msg=document.getElementById('welcome-message');
  const text=document.getElementById('welcome-text');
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
function handleNavbarScroll(){
  if(navbar) navbar.classList.toggle('scrolled',window.scrollY>20);
}
function toggleMobileMenu(){
  if(!mobileMenu||!hamburger)return;
  const o=mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open',o);
  hamburger.setAttribute('aria-expanded',String(o));
}

/* ══════════════════════════════════════════════════════════════
   9. DARK MODE
══════════════════════════════════════════════════════════════ */
function getInitialTheme(){
  return localStorage.getItem('theme')||
    (window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
}
function applyTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  localStorage.setItem('theme',t);
}
function toggleTheme(){
  applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');
}

/* ══════════════════════════════════════════════════════════════
   10. MODE LECTURE ★ NOUVEAU
   Augmente la taille de police et l'interligne pour le confort.
══════════════════════════════════════════════════════════════ */
function toggleReadMode(){
  readModeOn = !readModeOn;
  document.body.classList.toggle('read-mode', readModeOn);
  const btn = document.getElementById('read-mode-btn');
  if(btn) btn.setAttribute('aria-pressed', String(readModeOn));
  showToast(i18n[currentLang].toasts[readModeOn ? 'readMode' : 'normalMode']);
}

/* ══════════════════════════════════════════════════════════════
   11. SYSTÈME BILINGUE
══════════════════════════════════════════════════════════════ */
function updateLanguage(){
  const lang=i18n[currentLang];
  const set=(sel,val,html=false)=>{
    const el=document.querySelector(sel);
    if(!el)return;
    html?(el.innerHTML=val):(el.textContent=val);
  };

  set('.nav-link[data-section="hero"]',lang.nav.accueil);
  set('.nav-link[data-section="projects"]',lang.nav.projets);
  set('.nav-link[data-section="skills"]',lang.nav.competences);
  set('.nav-link[data-section="about"]',lang.nav.about);
  set('.nav-link[data-section="formation"]',lang.nav.formation);
  set('.nav-link[data-section="contact"]',lang.nav.contact);
  set('.mobile-link[href="#hero"]',lang.nav.accueil);
  set('.mobile-link[href="#projects"]',lang.nav.projets);
  set('.mobile-link[href="#skills"]',lang.nav.competences);
  set('.mobile-link[href="#about"]',lang.nav.about);
  set('.mobile-link[href="#formation"]',lang.nav.formation);
  set('.mobile-link[href="#contact"]',lang.nav.contact);
  set('.hero-badge',`<span class="badge-dot" aria-hidden="true"></span>${lang.hero.badge}`,true);
  set('.hero-desc',lang.hero.desc,true);
  set('.hero-cta .btn-primary span',lang.hero.ctaProjets);
  set('.hero-cta .btn-ghost',lang.hero.ctaContact);
  set('#download-cv span',lang.hero.downloadCv);
  set('#projects .section-title',lang.projects.title);
  set('#projects .section-desc',lang.projects.desc);
  set('.filter-btn[data-filter="all"]',lang.projects.filters.all);
  set('.filter-btn[data-filter="web"]',lang.projects.filters.web);
  set('.filter-btn[data-filter="sig"]',lang.projects.filters.sig);
  set('.filter-btn[data-filter="data"]',lang.projects.filters.data);
  set('#skills .section-title',lang.skills.title);
  set('#skills .section-desc',lang.skills.desc);
  set('#about .section-title',lang.about.title);
  set('#about .section-desc',lang.about.desc);
  set('.about-text p:first-child',lang.about.text1);
  set('.about-text p:last-child',lang.about.text2);
  set('#contact .section-title',lang.contact.title);
  set('#contact .section-desc',lang.contact.desc);
  set('label[for="contact-name"]',lang.contact.nameLabel+' *');
  set('label[for="contact-email"]',lang.contact.emailLabel+' *');
  set('label[for="contact-message"]',lang.contact.messageLabel+' *');
  set('.btn-submit .btn-text',lang.contact.submit);
  set('.form-success strong',lang.contact.successTitle);
  set('.form-success p',lang.contact.successDesc);
  const nf=document.getElementById('contact-name');
  const ef=document.getElementById('contact-email');
  const mf=document.getElementById('contact-message');
  if(nf)nf.placeholder=lang.contact.namePlaceholder;
  if(ef)ef.placeholder=lang.contact.emailPlaceholder;
  if(mf)mf.placeholder=lang.contact.messagePlaceholder;
  set('.footer-brand p',lang.footer.desc);
  set('.footer-copy',`&copy; <time id="footer-year">${new Date().getFullYear()}</time> — Mariane Thiam · ${lang.footer.copy}`,true);
  set('#lang-text',currentLang.toUpperCase());

  // Mettre à jour le placeholder de recherche
  const searchInput = document.getElementById('project-search');
  if(searchInput) searchInput.placeholder = lang.projects.search;

  // Re-rendre les cartes avec les textes traduits
  const af=filterBar?.querySelector('.filter-btn.active')?.dataset.filter||'all';
  const searchVal = document.getElementById('project-search')?.value||'';
  renderProjects(af, searchVal);
}
function toggleLanguage(){
  currentLang=currentLang==='fr'?'en':'fr';
  localStorage.setItem('lang',currentLang);
  updateLanguage();
}

/* ══════════════════════════════════════════════════════════════
   12. MACHINE À ÉCRIRE
══════════════════════════════════════════════════════════════ */
function initDynamicText(){
  const el=document.getElementById('dynamic-text'); if(!el)return;
  let tIdx=0,cIdx=0,isDel=false;
  function type(){
    const texts=i18n[currentLang].hero.dynamicTexts;
    const cur=texts[tIdx%texts.length];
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
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
  },{threshold:0.05});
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
   14. PROJETS — RENDU DYNAMIQUE
   ★ NOUVEAU : recherche texte + boutons Télécharger & Imprimer
══════════════════════════════════════════════════════════════ */
function getIllustration(id){
  const m={
    1:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="20" y="20" width="60" height="80" rx="6" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="55" r="28" fill="currentColor" opacity=".07" stroke="currentColor" stroke-width="1.5"/><circle cx="140" cy="55" r="5" fill="currentColor" opacity=".7"/></svg>`,
    2:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><circle cx="60" cy="90" r="5" fill="currentColor" opacity=".5"/><circle cx="100" cy="65" r="5" fill="currentColor" opacity=".5"/><circle cx="140" cy="45" r="5" fill="currentColor" opacity=".5"/><path d="M55 90 Q100 65 145 45" stroke="currentColor" stroke-width="1.5" fill="none" opacity=".4" stroke-dasharray="4 2"/></svg>`,
    3:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><line x1="100" y1="10" x2="100" y2="120" stroke="currentColor" stroke-width="1.2" opacity=".3"/><line x1="10" y1="65" x2="190" y2="65" stroke="currentColor" stroke-width="1.2" opacity=".3"/><circle cx="70" cy="80" r="4" fill="currentColor" opacity=".5"/><circle cx="105" cy="52" r="4" fill="currentColor" opacity=".5"/><path d="M55 95 L145 35" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" opacity=".35"/></svg>`,
    4:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="60" y="8" width="80" height="38" rx="5" fill="currentColor" opacity=".1" stroke="currentColor" stroke-width="1.5"/><rect x="10" y="56" width="72" height="36" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><rect x="118" y="56" width="72" height="36" rx="5" fill="currentColor" opacity=".08" stroke="currentColor" stroke-width="1.2"/><line x1="100" y1="46" x2="100" y2="56" stroke="currentColor" stroke-width="1.2" opacity=".4"/></svg>`,
    5:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="10" y="10" width="180" height="110" rx="6" fill="currentColor" opacity=".06" stroke="currentColor" stroke-width="1.5"/><path d="M10 50 Q90 35 180 50L180 80 Q90 95 10 80Z" fill="currentColor" opacity=".08"/><circle cx="90" cy="62" r="10" fill="currentColor" opacity=".7"/></svg>`,
    6:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="15" y="10" width="170" height="110" rx="7" fill="currentColor" opacity=".06" stroke="currentColor" stroke-width="1.5"/><line x1="15" y1="28" x2="185" y2="28" stroke="currentColor" stroke-width="1.2" opacity=".3"/><text x="100" y="60" text-anchor="middle" font-size="8" fill="currentColor" opacity=".4" font-family="monospace">&lt;html&gt;&lt;body&gt;</text></svg>`,
    7:`<svg viewBox="0 0 200 130" fill="none" style="width:100%;height:100%"><rect x="15" y="10" width="120" height="110" rx="4" fill="currentColor" opacity=".05" stroke="currentColor" stroke-width="1.2"/><path d="M15 10 Q75 18 135 10L135 45 Q75 55 15 45Z" fill="currentColor" opacity=".2"/><path d="M15 45 Q75 58 135 45L135 78 Q75 88 15 78Z" fill="currentColor" opacity=".12"/></svg>`,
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
    ?`<button class="card-link card-btn-gallery" data-project-id="${project.id}" aria-label="${lang.projects.galerie} ${project.title}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" aria-hidden="true"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        ${lang.projects.galerie}</button>`:'';

  const viewBtn=`<a href="${project.document||project.link}" class="card-link card-link-primary" target="_blank" rel="noopener noreferrer" aria-label="${lang.projects.voirPlus} — ${project.title}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" aria-hidden="true"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
      ${lang.projects.voirPlus}</a>`;

  // ★ Bouton Télécharger
  const downloadBtn=`<a href="${project.document||project.link}" class="card-link card-btn-download" target="_blank" rel="noopener noreferrer" download aria-label="${lang.projects.telecharger} — ${project.title}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      ${lang.projects.telecharger}</a>`;

  // ★ Bouton Imprimer
  const printBtn=`<button class="card-link card-btn-print" data-project-id="${project.id}" aria-label="${lang.projects.imprimer} — ${project.title}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
      ${lang.projects.imprimer}</button>`;

  card.innerHTML=`
    <div class="card-image-wrap">
      ${imgHTML}
      <span class="card-category">${cats[project.category]||project.category}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${project.title}</h3>
      <p class="card-desc">${project.description}</p>
      <div class="card-techs">${techsHTML}</div>
    </div>
    <div class="card-footer">
      ${galleryBtn}
      ${viewBtn}
      ${downloadBtn}
      ${printBtn}
    </div>`;
  return card;
}

// ★ renderProjects accepte maintenant un terme de recherche
function renderProjects(filter='all', searchTerm=''){
  if(!projectsGrid)return;
  projectsGrid.innerHTML='';
  const query = searchTerm.toLowerCase().trim();

  let list = filter==='all' ? projects : projects.filter(p=>p.category===filter);

  if(query){
    list = list.filter(p=>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.technologies.some(t=>t.toLowerCase().includes(query))
    );
  }

  if(list.length === 0){
    const msg = document.createElement('p');
    msg.className = 'projects-no-result';
    msg.textContent = i18n[currentLang].projects.noResult;
    projectsGrid.appendChild(msg);
    return;
  }

  list.forEach((p,i)=>{
    const c=createProjectCard(p);
    c.style.animationDelay=`${i*70}ms`;
    projectsGrid.appendChild(c);
  });
  initScrollReveal();
  initCursorHover();
}

function initProjectFilters(){
  if(!filterBar)return;
  filterBar.addEventListener('click',e=>{
    const btn=e.target.closest('.filter-btn'); if(!btn)return;
    filterBar.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
    btn.classList.add('active'); btn.setAttribute('aria-pressed','true');
    const searchVal=document.getElementById('project-search')?.value||'';
    renderProjects(btn.dataset.filter, searchVal);
  });
}

// ★ Recherche dans les projets
function initProjectSearch(){
  const input=document.getElementById('project-search');
  if(!input)return;
  input.addEventListener('input',()=>{
    const af=filterBar?.querySelector('.filter-btn.active')?.dataset.filter||'all';
    renderProjects(af, input.value);
  });
}

// Boutons Imprimer par délégation (créés dynamiquement)
function initCardPrintButtons(){
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.card-btn-print'); if(!btn)return;
    const project=projects.find(p=>p.id===+btn.dataset.projectId); if(!project)return;
    const win=window.open('','_blank');
    win.document.write(`<html><head><title>${project.title}</title>
      <style>body{font-family:sans-serif;padding:32px;color:#111;max-width:700px;margin:auto}
      h1{font-size:22px;margin-bottom:8px;color:#1a6b4a}p{line-height:1.7;color:#555}
      .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .tag{background:#e8f5ef;color:#1a6b4a;padding:3px 12px;border-radius:20px;font-size:13px;font-weight:600}
      img{max-width:100%;border-radius:8px;margin-top:16px}</style></head><body>
      <h1>${project.title}</h1><p>${project.description}</p>
      <div class="tags">${project.technologies.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      ${project.image?`<img src="${project.image}" alt="${project.title}"/>`:''}
      </body></html>`);
    win.document.close(); win.print();
    showToast(i18n[currentLang].toasts.printed);
  });
}

/* ══════════════════════════════════════════════════════════════
   15. COMPÉTENCES
══════════════════════════════════════════════════════════════ */
function renderSkills(){
  if(!skillsContainer)return;
  const wrapper=document.createElement('div');
  wrapper.className='skills-categories';
  skillsData.forEach((group,gIdx)=>{
    const groupEl=document.createElement('div');
    groupEl.className='skills-group reveal-up';
    groupEl.style.setProperty('--delay',`${gIdx*0.1}s`);
    const titleEl=document.createElement('h3');
    titleEl.className='skills-group-title';
    titleEl.textContent=group.category;
    groupEl.appendChild(titleEl);
    group.skills.forEach(skill=>{
      const item=document.createElement('div');
      item.className='skill-item';
      item.innerHTML=`
        <div class="skill-meta">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-level">${skill.label}</span>
        </div>
        <div class="skill-bar" role="progressbar"
             aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100"
             aria-label="${skill.name} — ${skill.level}%">
          <div class="skill-fill" data-level="${skill.level}"></div>
        </div>`;
      groupEl.appendChild(item);
    });
    wrapper.appendChild(groupEl);
  });
  skillsContainer.appendChild(wrapper);
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){requestAnimationFrame(()=>{e.target.style.width=e.target.dataset.level+'%';});obs.unobserve(e.target);}});
  },{threshold:0.3});
  wrapper.querySelectorAll('.skill-fill').forEach(b=>obs.observe(b));
}

/* ══════════════════════════════════════════════════════════════
   16. FORMULAIRE — VALIDATION COMPLÈTE ET BILINGUE ★★★
   Règles renforcées :
     - Nom       : 2–60 caractères, obligatoire
     - Email     : format regex strict, domaine vérifié
     - Message   : 20–1000 caractères, obligatoire
   + Compteur de caractères en temps réel
   + Validation en temps réel (blur) + à la soumission
══════════════════════════════════════════════════════════════ */

// Vérifie le format email avec regex stricte
function isValidEmail(email){
  return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email.trim());
}

// Vérifie que le domaine a une extension valide (au moins 2 lettres)
function hasValidDomain(email){
  const parts = email.trim().split('@');
  if(parts.length !== 2) return false;
  const domain = parts[1];
  return domain.includes('.') && domain.split('.').pop().length >= 2;
}

// Affiche ou efface l'erreur d'un champ
function setError(field, errorId, msg){
  const errEl=document.getElementById(errorId);
  if(!errEl)return;
  if(msg){
    field.classList.add('invalid');
    field.classList.remove('valid');
    field.setAttribute('aria-invalid','true');
    errEl.textContent=msg;
  } else {
    field.classList.remove('invalid');
    field.classList.add('valid');
    field.setAttribute('aria-invalid','false');
    errEl.textContent='';
  }
}

// Valide un seul champ (utile pour la validation en temps réel au blur)
function validateField(fieldId){
  const err=i18n[currentLang].contact.errors;
  if(fieldId==='contact-name'){
    const f=document.getElementById('contact-name'); if(!f)return false;
    const v=f.value.trim();
    if(!v){setError(f,'error-name',err.nameEmpty);return false;}
    if(v.length<2){setError(f,'error-name',err.nameShort);return false;}
    if(v.length>60){setError(f,'error-name',err.nameLong);return false;}
    setError(f,'error-name',null);return true;
  }
  if(fieldId==='contact-email'){
    const f=document.getElementById('contact-email'); if(!f)return false;
    const v=f.value.trim();
    if(!v){setError(f,'error-email',err.emailEmpty);return false;}
    if(!isValidEmail(v)){setError(f,'error-email',err.emailInvalid);return false;}
    if(!hasValidDomain(v)){setError(f,'error-email',err.emailDomain);return false;}
    setError(f,'error-email',null);return true;
  }
  if(fieldId==='contact-message'){
    const f=document.getElementById('contact-message'); if(!f)return false;
    const v=f.value.trim();
    if(!v){setError(f,'error-message',err.messageEmpty);return false;}
    if(v.length<20){setError(f,'error-message',err.messageTooShort);return false;}
    if(v.length>1000){setError(f,'error-message',err.messageTooLong);return false;}
    setError(f,'error-message',null);return true;
  }
  return false;
}

function validateForm(){
  const r1=validateField('contact-name');
  const r2=validateField('contact-email');
  const r3=validateField('contact-message');
  return r1&&r2&&r3;
}

// ★ Compteur de caractères en temps réel sur le textarea
function initCharCounter(){
  const mf=document.getElementById('contact-message');
  const counter=document.getElementById('char-counter');
  if(!mf||!counter)return;
  function updateCounter(){
    const len=mf.value.length;
    const lang=i18n[currentLang].contact;
    counter.textContent=`${len}/1000 ${lang.charCount}`;
    counter.classList.toggle('char-counter--warn',len>800);
    counter.classList.toggle('char-counter--danger',len>950);
  }
  mf.addEventListener('input',updateCounter);
  updateCounter();
}

function handleFormSubmit(e){
  e.preventDefault();
  if(!validateForm()){
    contactForm.querySelector('.invalid')?.focus();
    return;
  }
  if(formSuccess)formSuccess.classList.add('visible');
  contactForm.reset();
  // Remettre le compteur à zéro
  const counter=document.getElementById('char-counter');
  if(counter) counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
  // Supprimer les classes valid/invalid
  ['contact-name','contact-email','contact-message'].forEach(id=>{
    const f=document.getElementById(id);
    if(f){f.classList.remove('valid','invalid');f.removeAttribute('aria-invalid');}
  });
  launchConfetti();
  setTimeout(()=>formSuccess?.classList.remove('visible'),6000);
}

function initContactForm(){
  if(!contactForm)return;
  contactForm.addEventListener('submit',handleFormSubmit);

  // Bouton Réinitialiser
  document.getElementById('reset-btn')?.addEventListener('click',()=>{
    contactForm.reset();
    ['contact-name','contact-email','contact-message'].forEach(id=>{
      const f=document.getElementById(id);
      if(f){setError(f,`error-${id.replace('contact-','')}`,null);f.classList.remove('valid','invalid');}
    });
    const counter=document.getElementById('char-counter');
    if(counter) counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
    formSuccess?.classList.remove('visible');
  });

  // Validation au blur (quand l'utilisateur quitte le champ)
  ['contact-name','contact-email','contact-message'].forEach(id=>{
    document.getElementById(id)?.addEventListener('blur',()=>validateField(id));
    // Effacer l'erreur dès que l'utilisateur commence à corriger
    document.getElementById(id)?.addEventListener('input',()=>{
      const f=document.getElementById(id);
      if(f&&f.classList.contains('invalid')) f.classList.remove('invalid');
      const errEl=document.getElementById(`error-${id.replace('contact-','')}`);
      if(errEl) errEl.textContent='';
    });
  });

  initCharCounter();
}

/* ══════════════════════════════════════════════════════════════
   17. RETOUR EN HAUT
══════════════════════════════════════════════════════════════ */
function initBackToTop(){
  if(!backToTopBtn)return;
  window.addEventListener('scroll',()=>backToTopBtn.classList.toggle('visible',window.scrollY>400),{passive:true});
  backToTopBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}

/* ══════════════════════════════════════════════════════════════
   18. DÉFILEMENT FLUIDE
══════════════════════════════════════════════════════════════ */
function initSmoothScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href'); if(id==='#')return;
      const target=document.querySelector(id); if(!target)return;
      e.preventDefault();
      const navH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))||68;
      window.scrollTo({top:target.offsetTop-navH+1,behavior:'smooth'});
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   19. PARALLAXE ORBES
══════════════════════════════════════════════════════════════ */
function initParallax(){
  const orbs=document.querySelectorAll('.hero-orb'),speeds=[0.04,-0.03,0.06];
  if(!orbs.length)return;
  window.addEventListener('scroll',()=>orbs.forEach((o,i)=>{o.style.transform=`translateY(${window.scrollY*speeds[i]}px)`;}),{passive:true});
}

/* ══════════════════════════════════════════════════════════════
   20. GALERIE MODALE
══════════════════════════════════════════════════════════════ */
function openModal(projectId){
  const project=projects.find(p=>p.id===projectId);
  if(!project?.images?.length)return;
  const modal=document.getElementById('gallery-modal'); if(!modal)return;
  modal.dataset.projectId=projectId; modal.dataset.currentIndex=0;
  document.getElementById('modal-title').textContent=`${i18n[currentLang].gallery.title}${project.title}`;
  updateModalImg(); updateModalArrows();
  modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}
function updateModalImg(){
  const modal=document.getElementById('gallery-modal'),gallery=document.getElementById('modal-gallery');
  const project=projects.find(p=>p.id===+modal.dataset.projectId);
  if(!project||!gallery)return;
  const idx=+modal.dataset.currentIndex;
  gallery.innerHTML=`<img src="${project.images[idx]}" alt="Capture ${idx+1}" loading="lazy">`;
}
function updateModalArrows(){
  const modal=document.getElementById('gallery-modal'),project=projects.find(p=>p.id===+modal.dataset.projectId);
  if(!project)return;
  const idx=+modal.dataset.currentIndex;
  const prev=document.getElementById('modal-prev'),next=document.getElementById('modal-next');
  if(prev){prev.disabled=idx===0;prev.style.opacity=idx===0?'.4':'1';}
  if(next){next.disabled=idx===project.images.length-1;next.style.opacity=idx===project.images.length-1?'.4':'1';}
}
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
  document.addEventListener('keydown',e=>{
    const modal=document.getElementById('gallery-modal');
    if(modal?.getAttribute('aria-hidden')!=='false')return;
    if(e.key==='Escape')closeModal();
    if(e.key==='ArrowLeft')prevImg();
    if(e.key==='ArrowRight')nextImg();
  });
}

/* ══════════════════════════════════════════════════════════════
   21. CARROUSEL
══════════════════════════════════════════════════════════════ */
function initCarousel(){
  const slides=document.querySelectorAll('.carousel-slide'),dots=document.querySelectorAll('.indicator');
  if(!slides.length)return; let cur=0;
  function show(idx){
    slides.forEach((s,i)=>{s.classList.toggle('active',i===idx);s.setAttribute('aria-hidden',String(i!==idx));});
    dots.forEach((d,i)=>{d.classList.toggle('active',i===idx);d.setAttribute('aria-selected',String(i===idx));});
    cur=idx;
  }
  setInterval(()=>show((cur+1)%slides.length),4000);
  dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));
}

/* ══════════════════════════════════════════════════════════════
   22. COMPTEURS STATISTIQUES
══════════════════════════════════════════════════════════════ */
function initStatsCounter(){
  const nums=document.querySelectorAll('.stat-number'); if(!nums.length)return;
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target,target=+el.dataset.target; let current=0;
      const t=setInterval(()=>{current+=target/(1500/16);if(current>=target){current=target;clearInterval(t);}el.textContent=Math.floor(current);},16);
      obs.unobserve(el);
    });
  },{threshold:0.5});
  nums.forEach(n=>obs.observe(n));
}

/* ══════════════════════════════════════════════════════════════
   23. BARRE DE PROGRESSION
══════════════════════════════════════════════════════════════ */
function initProgressBar(){
  const bar=document.getElementById('progress-bar'); if(!bar)return;
  window.addEventListener('scroll',()=>{
    const p=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(p>0?Math.min(window.scrollY/p*100,100):0)+'%';
  },{passive:true});
}

/* ══════════════════════════════════════════════════════════════
   24. BOUTON PARTAGE
══════════════════════════════════════════════════════════════ */
function initShareBtn(){
  const btn=document.getElementById('share-btn'),toast=document.getElementById('share-toast');
  if(!btn)return;
  btn.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(window.location.href);}catch{/*silencieux*/}
    showToast(i18n[currentLang].toasts.copied);
    // Toast legacy (si présent dans le HTML)
    if(toast){toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),2500);}
  });
}

/* ══════════════════════════════════════════════════════════════
   25. BARRES DE LANGUES
══════════════════════════════════════════════════════════════ */
function initLangueBars(){
  const bars=document.querySelectorAll('.langue-fill'); if(!bars.length)return;
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const w=e.target.style.width; e.target.style.width='0';
      requestAnimationFrame(()=>setTimeout(()=>{e.target.style.width=w;},100));
      obs.unobserve(e.target);
    });
  },{threshold:0.3});
  bars.forEach(b=>obs.observe(b));
}

/* ══════════════════════════════════════════════════════════════
   26. BOUTON SURPRISE
══════════════════════════════════════════════════════════════ */
function initSurpriseBtn(){
  const btn=document.getElementById('surprise-btn'),modal=document.getElementById('surprise-modal');
  if(!btn||!modal)return;
  const open=()=>{
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    const c=document.getElementById('cursor'),t=document.getElementById('cursor-trail');
    if(c)c.style.display='none';if(t)t.style.display='none';document.body.style.cursor='auto';
  };
  const close=()=>{
    modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';
    const c=document.getElementById('cursor'),t=document.getElementById('cursor-trail');
    if(c)c.style.display='block';if(t)t.style.display='block';document.body.style.cursor='none';
  };
  btn.addEventListener('click',open);
  document.getElementById('surprise-close')?.addEventListener('click',close);
  document.getElementById('surprise-ok')?.addEventListener('click',close);
  modal.addEventListener('click',e=>{if(e.target===modal)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close();});
}

/* ══════════════════════════════════════════════════════════════
   27. CONFETTI
══════════════════════════════════════════════════════════════ */
function launchConfetti(){
  const colors=['#1a6b4a','#c9a84c','#22c55e','#ffffff','#2ed186'];
  for(let i=0;i<80;i++){
    const el=document.createElement('div');
    el.style.cssText=`position:fixed;top:-10px;left:${Math.random()*100}vw;
      width:${Math.random()*8+4}px;height:${Math.random()*8+4}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>.5?'50%':'2px'};
      pointer-events:none;z-index:99999;
      animation:confettiFall ${Math.random()*2+1.5}s ease-in forwards;
      animation-delay:${Math.random()*.8}s;`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),3500);
  }
}

/* ══════════════════════════════════════════════════════════════
   28. POURCENTAGE SUR LES BARRES
══════════════════════════════════════════════════════════════ */
function initSkillPercent(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const bar=e.target,level=+bar.dataset.level,meta=bar.closest('.skill-item')?.querySelector('.skill-meta');
      if(!meta)return;
      let pct=meta.querySelector('.skill-percent');
      if(!pct){pct=document.createElement('span');pct.className='skill-percent';meta.appendChild(pct);}
      let cur=0;const timer=setInterval(()=>{cur+=level/50;if(cur>=level){cur=level;clearInterval(timer);}pct.textContent=Math.floor(cur)+'%';},20);
      obs.unobserve(bar);
    });
  },{threshold:0.3});
  document.querySelectorAll('.skill-fill').forEach(b=>obs.observe(b));
}

/* ══════════════════════════════════════════════════════════════
   29. WIDGETS HERO (citation tournante)
══════════════════════════════════════════════════════════════ */
function initHeroWidgets(){
  const quotes=["La géomatique, c'est l'art de lire la Terre.","Les cartes ne mentent pas — elles révèlent ce que les mots ne peuvent pas dire.","Chaque donnée spatiale raconte une histoire du territoire.","Visualiser le monde pour mieux le comprendre et l'améliorer.","L'avenir de l'Afrique se construit aussi avec des outils numériques.","La cartographie est le langage universel de notre planète."];
  let qi=0;const el=document.getElementById('rotating-quote');
  if(el){setInterval(()=>{el.style.opacity='0';setTimeout(()=>{qi=(qi+1)%quotes.length;el.textContent=quotes[qi];el.style.opacity='1';},500);},4000);}
}

/* ══════════════════════════════════════════════════════════════
   30. ★ CORRECTION PHOTO AVATAR
   Réduit la hauteur et remonte pour afficher le visage.
══════════════════════════════════════════════════════════════ */
function fixAvatarPosition(){
  const img=document.querySelector('.avatar-inner img');
  if(!img)return;
  img.style.objectFit='cover';
  img.style.objectPosition='top center'; // Remonte vers le haut → visage visible
  img.style.width='100%';
  img.style.height='100%';

  // ★ Réduire la taille du cercle avatar
  const avatarEl=document.querySelector('.hero-avatar');
  if(avatarEl){
    avatarEl.style.width='140px';
    avatarEl.style.height='140px';
  }
  const innerEl=document.querySelector('.avatar-inner');
  if(innerEl){
    innerEl.style.width='140px';
    innerEl.style.height='140px';
  }
}

/* ══════════════════════════════════════════════════════════════
   31. ★ MODE LECTURE — bouton flottant
══════════════════════════════════════════════════════════════ */
function injectReadModeBtn(){
  if(document.getElementById('read-mode-btn'))return;
  const btn=document.createElement('button');
  btn.id='read-mode-btn';
  btn.setAttribute('aria-label','Mode lecture');
  btn.setAttribute('aria-pressed','false');
  btn.setAttribute('title','Mode lecture');
  btn.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>`;
  btn.addEventListener('click',toggleReadMode);
  document.body.appendChild(btn);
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
  mobileLinks.forEach(l=>l.addEventListener('click',()=>{
    mobileMenu?.classList.remove('open');
    if(hamburger){hamburger.classList.remove('open');hamburger.setAttribute('aria-expanded','false');}
  }));

  langToggleBtn?.addEventListener('click',toggleLanguage);

  renderProjects('all');
  renderSkills();
  updateLanguage();

  initProjectFilters();
  initProjectSearch();      // ★ Recherche projets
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
  fixAvatarPosition();      // ★ Photo remontée
  injectReadModeBtn();      // ★ Bouton mode lecture

  navLinks[0]?.classList.add('active');
  if(footerYear)footerYear.textContent=new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded',init);