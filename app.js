/**
 * app.js  Portfolio Mariane Thiam
 * Auteur  : Mariane Thiam
 * Cours   : Technologie Web 1  L2 Géomatique
 * Université Iba Der Thiam de Thiès
 */
'use strict';

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   1. DONNÉES  PROJETS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const projects = [
  { id:1,
    title_fr:"Méthodes de Collecte de Données",          title_en:"Data Collection Methods",
    description_fr:"Étude approfondie des différentes méthodes de collecte de données géographiques : enquêtes terrain, GPS, télédétection et levés topographiques.",
    description_en:"In-depth study of geographic data collection methods: field surveys, GPS, remote sensing and topographic surveys.",
    image:"./images/IM4.png",
    images:["./images/IM1.png","./images/IM3.png","./images/IM4.png"],
    technologies:["Méthodologie","GPS","Enquêtes","Terrain"],
    category:"data", link:"https://github.com/marianethiam64/methode-de-collecte-et-analyse-de-donn-s", document:null },
  { id:2,
    title_fr:"Qualité de l'air, bruit et microclimat à Thiès", title_en:"Air Quality, Noise & Microclimate in Thiès",
    description_fr:"Analyse statistique complète sur 144 observations de capteurs environnementaux : nettoyage, détection d'outliers, tests ChiÂ², Mann-Whitney, ANOVA/Kruskal-Wallis.",
    description_en:"Full statistical analysis on 144 environmental sensor observations: data cleaning, outlier detection, ChiÂ², Mann-Whitney, ANOVA/Kruskal-Wallis tests.",
    image:"https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=300&fit=crop",
    images:["./images/PH1.png","./images/PH2.png","./images/PH3.png","./images/PH4.png","./images/PH5.png","./images/PH6.png"],
    technologies:["R Studio","ggplot2","dplyr","corrplot","lubridate"],
    category:"data", link:"https://github.com/marianethiam64/Qualit-de-l-air-bruit-et-microclimat-Thi-s", document:null },
  { id:3,
    title_fr:"ACP_Foncier_Thies",                          title_en:"PCA_Land_Thiès",
    description_fr:"Analyse en Composantes Principales sur des données foncières de Thiès : prix au mÂ², attractivité, risques d'inondation, accessibilité.",
    description_en:"Principal Component Analysis on Thiès land data: price per mÂ², attractiveness, flood risk and accessibility.",
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
    images:["./images/img1.png","./images/img2.png","./images/img3.png","./images/img4.png","./images/img5.png","./images/img6.png"],
    technologies:["R Studio","FactoMineR","factoextra","ggplot2","ACP"],
    category:"data", link:"https://github.com/marianethiam64/ACP_Foncier_Thies", document:null },
  { id:4,
    title_fr:"Gestion des Matériels  UFR SI",             title_en:"Equipment Management  UFR SI",
    description_fr:"Application Python orientée objet pour la gestion des équipements de l'UFR Sciences de l'Ingénieur : inventaire, emprunts, maintenance.",
    description_en:"Object-oriented Python application for managing UFR Engineering Sciences equipment: inventory, loans, and maintenance tracking.",
    image:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=300&fit=crop",
    images:["./images/T%201.png","./images/T%202.png","./images/T%203.png","./images/T%204.png"],
    technologies:["Python","POO"],
    category:"web", link:"https://github.com/marianethiam64/Gestion-des-Mat-riels-UFR-SI", document:null },
  { id:5,
    title_fr:"Cartographie Web Interactive",               title_en:"Interactive Web Mapping",
    description_fr:"Développement d'une carte interactive avec Leaflet.js pour visualiser les infrastructures universitaires de Thiès avec popups et légende.",
    description_en:"Development of an interactive map with Leaflet.js to visualize university infrastructure in Thiès with popups and legend.",
    image:"https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop",
    images:["./images/P1.png","./images/P2.png","./images/P3.png"],
    technologies:["HTML","CSS","JavaScript","Leaflet.js"],
    category:"sig", link:"https://github.com/marianethiam64/Cartographie-Web-Interactive", document:null },
  { id:6,
    title_fr:"Portfolio Personnel",                        title_en:"Personal Portfolio",
    description_fr:"Ce portfolio interactif développé en HTML, CSS et JavaScript pur : mode sombre, animations avancées, système bilingue FR/EN.",
    description_en:"This interactive portfolio built with pure HTML, CSS and JavaScript: dark mode, advanced animations, FR/EN bilingual system.",
    image:"./images/B2.png",
    images:["./images/B1.png","./images/B2.png","./images/B3.png"],
    technologies:["HTML5","CSS3","JavaScript ES6+"],
    category:"web", link:"https://github.com/marianethiam64/portofolio", document:null },
  { id:7,
    title_fr:"SIG  Occupation des Sols",                 title_en:"GIS  Land Cover Analysis",
    description_fr:"Analyse de l'occupation des sols de la région de Thiès par télédétection et classification supervisée avec QGIS.",
    description_en:"Land cover analysis of the Thiès region using remote sensing and supervised classification with QGIS.",
    image:"./images/C2.png",
    images:["./images/C1.png","./images/C2.png","./images/C3.png"],
    technologies:["QGIS","Télédétection","Classification","Raster"],
    category:"sig", link:"https://github.com/marianethiam64/SIG-Occupation-des-Sols", document:null },
  { id:8,
    title_fr:"Base de Données Spatiales",                 title_en:"Spatial Database",
    description_fr:"Conception et implémentation d'une base de données spatiale PostgreSQL/PostGIS pour la gestion des ressources en eau.",
    description_en:"Design and implementation of a PostgreSQL/PostGIS spatial database for water resource management.",
    image:"./images/D1.png",
    images:["./images/D1.png","./images/D2.png","./images/D3.png"],
    technologies:["PostgreSQL","PostGIS","SQL","QGIS"],
    category:"sig", link:"https://github.com/marianethiam64/Base-de-Donn-es-Spatiales", document:null }
];
// Helper to get project title/description in current language
function projectTitle(p){ return (currentLang==='en' ? p.title_en : p.title_fr) || p.title_fr || ''; }
function projectDesc(p){ return (currentLang==='en' ? p.description_en : p.description_fr) || p.description_fr || ''; }

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   2. COMPÉTENCES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const skillsData = [
  { category_fr:"Développement Web",     category_en:"Web Development", skills:[
    {name:"HTML5",    level:90, label_fr:"Avancé",        label_en:"Advanced"},
    {name:"CSS3",     level:82, label_fr:"Avancé",        label_en:"Advanced"},
    {name:"JavaScript",level:75,label_fr:"Intermédiaire", label_en:"Intermediate"},
    {name:"Git / GitHub",level:68,label_fr:"Intermédiaire",label_en:"Intermediate"}]},
  { category_fr:"Géomatique & SIG",      category_en:"Geomatics & GIS", skills:[
    {name:"QGIS",     level:85, label_fr:"Avancé",        label_en:"Advanced"},
    {name:"ArcGIS",   level:65, label_fr:"Intermédiaire", label_en:"Intermediate"},
    {name:"GeoDa",    level:50, label_fr:"Débutant",      label_en:"Beginner"},
    {name:"Philcarto",level:45, label_fr:"Débutant",      label_en:"Beginner"},
    {name:"PostGIS",  level:55, label_fr:"Débutant",      label_en:"Beginner"}]},
  { category_fr:"Langages & Data",       category_en:"Languages & Data", skills:[
    {name:"Python",   level:70, label_fr:"Intermédiaire", label_en:"Intermediate"},
    {name:"SQL",      level:65, label_fr:"Intermédiaire", label_en:"Intermediate"},
    {name:"R",        level:45, label_fr:"Débutant",      label_en:"Beginner"},
    {name:"RStudio",  level:65, label_fr:"Intermédiaire", label_en:"Intermediate"}]},
  { category_fr:"Outils & Méthodes",     category_en:"Tools & Methods", skills:[
    {name:"VS Code",  level:88, label_fr:"Avancé",        label_en:"Advanced"},
    {name:"Excel",    level:60, label_fr:"Intermédiaire", label_en:"Intermediate"},
    {name:"Google Earth",level:78,label_fr:"Avancé",     label_en:"Advanced"}]}
];

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   3. TRADUCTIONS FR / EN
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
      search:"Rechercher un projetâ€¦",noResult:"Aucun projet trouvé"},
    skills:{title:"Compétences",desc:"Des technologies web aux outils SIG, voici mon arsenal technique."},
    about:{title:"À Propos",desc:"Découvrez ma passion pour la géomatique et le développement web.",
      text1:"Étudiante en géomatique, je combine ma passion pour les cartes et les données spatiales avec les technologies web modernes.",
      text2:"De la visualisation de données géographiques à la création d'interfaces interactives, je m'efforce de rendre la complexité accessible et belle."},
    contact:{title:"Me Contacter",desc:"Un projet, une question, une collaboration ? Écrivez-moi.",
      nameLabel:"Nom complet",namePlaceholder:"Votre nom et prénom",
      emailLabel:"Adresse email",emailPlaceholder:"votre@email.com",
      messageLabel:"Message",messagePlaceholder:"Décrivez votre projet ou votre demandeâ€¦ (min. 20 caractères)",
      submit:"Envoyer le message",successTitle:"Messagerie ouverte !",
      successDesc:"Votre client mail s'ouvre avec le message pré-rempli. Cliquez sur Envoyer dans votre messagerie pour finaliser l'envoi.",
      charCount:"caractères",
      errors:{
        nameEmpty:"Veuillez entrer votre nom.",nameShort:"Le nom doit avoir au moins 2 caractères.",
        nameLong:"Le nom ne peut pas dépasser 60 caractères.",emailEmpty:"Veuillez entrer votre adresse email.",
        emailInvalid:"Email invalide. Format attendu : nom@domaine.com",emailDomain:"Le domaine de l'email semble invalide.",
        messageEmpty:"Veuillez écrire un message.",messageTooShort:"Le message doit faire au moins 20 caractères.",
        messageTooLong:"Le message ne peut pas dépasser 1000 caractères."}},
    footer:{desc:"Développeuse Web & Géomaticienne",copy:"Tous droits réservés"},
    gallery:{title:"Galerie  "},
    welcome:"Bienvenue sur mon portfolio  Géomatique & Développement Web !",
    sectionTags:{
      projects:"Réalisations", skills:"Savoir-faire", about:"Qui suis-je",
      formation:"Éducation", timeline:"Ce qui me passionne", langues:"Communication",
      certifs:"Parcours", interests:"Qui suis-je vraiment",
      blog:"Veille & Actualités", temoignages:"Avis visiteurs",
      outils:"Arsenal technique", reseau:"Connexions & Disponibilités",
      contact:"Travaillons ensemble", map:"Géolocalisation", stats:"Statistiques"
    },
    sectionTitles:{
      projects:"Mes Projets", skills:"Compétences", about:"À Propos",
      formation:"Formation", timeline:"Motivations", langues:"Langues",
      certifs:"Réalisations & Objectifs", interests:"Centres d'intérêt",
      blog:"Blog & Veille Géomatique", temoignages:"Témoignages & Commentaires",
      outils:"Outils & Logiciels", reseau:"Réseau & Créneaux",
      map:"Carte Interactive", contact:"Me Contacter"
    },
    sectionDescs:{
      projects:"Une sélection de travaux alliant cartographie, développement web et analyse spatiale.",
      skills:"Des technologies web aux outils SIG, voici mon arsenal technique.",
      about:"Découvrez ma passion pour la géomatique et le développement web.",
      formation:"Mon parcours académique de la terminale à l'université.",
      timeline:"Les valeurs et passions qui guident mon parcours.",
      langues:"Les langues que je parle et leur niveau de maîtrise.",
      certifs:"Mes accomplissements académiques et mes objectifs professionnels.",
      interests:"Ce qui me passionne en dehors des cours et des projets.",
      blog:"Articles et ressources sur la géomatique, le SIG et le développement numérique en Afrique.",
      temoignages:"Ce que pensent les visiteurs de mon portfolio et de mon travail.",
      outils:"Les outils que j'utilise au quotidien pour mes projets SIG, data et web.",
      reseau:"Retrouvez-moi sur mes réseaux et proposez une collaboration selon mes disponibilités.",
      map:"Explorez les lieux clés de mon parcours à Thiès.",
      contact:"Un projet, une question, une collaboration ? Écrivez-moi."
    },
    toasts:{copied:"âœ… Lien copié !"}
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
      search:"Search a projectâ€¦",noResult:"No project found"},
    skills:{title:"Skills",desc:"From web technologies to GIS tools, here is my technical arsenal."},
    about:{title:"About",desc:"Discover my passion for geomatics and web development.",
      text1:"Geomatics student, I combine my passion for maps and spatial data with modern web technologies.",
      text2:"From geographic data visualization to creating interactive interfaces, I strive to make complexity accessible and beautiful."},
    contact:{title:"Contact Me",desc:"A project, a question, a collaboration? Write to me.",
      nameLabel:"Full name",namePlaceholder:"Your full name",
      emailLabel:"Email address",emailPlaceholder:"your@email.com",
      messageLabel:"Message",messagePlaceholder:"Describe your project or requestâ€¦ (min. 20 characters)",
      submit:"Send message",successTitle:"Mail client opened!",
      successDesc:"Your email client has opened with the message pre-filled. Click Send in your mail app to complete the submission.",
      charCount:"characters",
      errors:{
        nameEmpty:"Please enter your name.",nameShort:"Name must be at least 2 characters.",
        nameLong:"Name cannot exceed 60 characters.",emailEmpty:"Please enter your email address.",
        emailInvalid:"Invalid email. Expected format: name@domain.com",emailDomain:"The email domain seems invalid.",
        messageEmpty:"Please write a message.",messageTooShort:"Message must be at least 20 characters.",
        messageTooLong:"Message cannot exceed 1000 characters."}},
    footer:{desc:"Web Developer & Geomatics Specialist",copy:"All rights reserved"},
    gallery:{title:"Gallery  "},
    welcome:"Welcome to my portfolio  Geomatics & Web Development!",
    sectionTags:{
      projects:"Achievements", skills:"Know-how", about:"Who I am",
      formation:"Education", timeline:"What drives me", langues:"Communication",
      certifs:"Journey", interests:"Who I really am",
      blog:"News & Updates", temoignages:"Visitor reviews",
      outils:"Technical arsenal", reseau:"Connections & Availability",
      contact:"Let's work together", map:"Geolocation", stats:"Statistics"
    },
    sectionTitles:{
      projects:"My Projects", skills:"Skills", about:"About",
      formation:"Education", timeline:"Motivations", langues:"Languages",
      certifs:"Achievements & Goals", interests:"Interests",
      blog:"Blog & Geomatics Watch", temoignages:"Testimonials & Comments",
      outils:"Tools & Software", reseau:"Network & Schedule",
      map:"Interactive Map", contact:"Contact Me"
    },
    sectionDescs:{
      projects:"A selection of works combining cartography, web development and spatial analysis.",
      skills:"From web technologies to GIS tools, here is my technical arsenal.",
      about:"Discover my passion for geomatics and web development.",
      formation:"My academic journey from high school to university.",
      timeline:"The values and passions that guide my journey.",
      langues:"The languages I speak and their proficiency level.",
      certifs:"My academic accomplishments and professional goals.",
      interests:"What I'm passionate about outside of courses and projects.",
      blog:"Articles and resources on geomatics, GIS and digital development in Africa.",
      temoignages:"What visitors think about my portfolio and my work.",
      outils:"The tools I use daily for my GIS, data and web projects.",
      reseau:"Find me on my networks and propose a collaboration based on my availability.",
      map:"Explore the key places of my journey in Thiès.",
      contact:"A project, a question, a collaboration? Write to me."
    },
    toasts:{copied:"âœ… Link copied!"}
  }
};

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   4. ÉTAT & SÉLECTEURS DOM
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
let loader,navbar,hamburger,mobileMenu;
let navLinks,mobileLinks,projectsGrid,filterBar,skillsContainer;
let contactForm,submitBtn,formSuccess,backToTopBtn,themeToggleBtn;
let footerYear,langToggleBtn;

const browserLang = (navigator.language||'fr').startsWith('fr') ? 'fr' : 'en';
let currentLang   = (function(){try{return localStorage.getItem('lang');}catch(e){return null;}})() || browserLang;

function initSelectors(){
  loader=document.getElementById('loader');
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   5. TOAST NOTIFICATIONS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   6. LOADER
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   7. CURSEUR PERSONNALISÉ
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   8. NAVBAR
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function handleNavbarScroll(){if(navbar)navbar.classList.toggle('scrolled',window.scrollY>20);}
function toggleMobileMenu(){
  if(!mobileMenu||!hamburger)return;
  const o=mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open',o);
  hamburger.setAttribute('aria-expanded',String(o));
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   9. DARK MODE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function getInitialTheme(){try{var t=localStorage.getItem('theme');if(t)return t;}catch(e){}return(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');}
function applyTheme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('theme',t);}catch(e){}}
function toggleTheme(){applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   10. MODE LECTURE â˜…
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   11. SYSTÈME BILINGUE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function updateLanguage(){
  var L = i18n[currentLang];

  function set(sel,val,html){
    var el=document.querySelector(sel);
    if(!el)return;
    if(html)el.innerHTML=val; else el.textContent=val;
  }
  function setAll(sel,val){
    document.querySelectorAll(sel).forEach(function(e){e.textContent=val;});
  }

  /* â”€â”€ NAVBAR & MOBILE â”€â”€ */
  set('.nav-link[data-section="hero"]',      L.nav.accueil);
  set('.nav-link[data-section="projects"]',  L.nav.projets);
  set('.nav-link[data-section="skills"]',    L.nav.competences);
  set('.nav-link[data-section="about"]',     L.nav.about);
  set('.nav-link[data-section="formation"]', L.nav.formation);
  set('.nav-link[data-section="contact"]',   L.nav.contact);
  var navExtra={certifs:'certifs',interests:'interests',
    outils:'outils',
    timeline:'timeline',langues:'langues'};
  if(L.sectionTitles){
    Object.keys(navExtra).forEach(function(id){
      var navKey={certifs:'Réalisations',interests:'Intérêts',
        blog:'Blog',temoignages:'Avis',outils:'Outils',
        timeline:'Motivations',langues:'Langues'};
      var enKey={certifs:'Achievements',interests:'Interests',
        blog:'Blog',temoignages:'Reviews',outils:'Tools',
        timeline:'Motivations',langues:'Languages'};
      var val = currentLang==='fr' ? navKey[id] : enKey[id];
      set('.nav-link[data-section="'+id+'"]', val);
      set('.mobile-link[href="#'+id+'"]', val);
    });
  }
  set('.mobile-link[href="#hero"]',       L.nav.accueil);
  set('.mobile-link[href="#projects"]',   L.nav.projets);
  set('.mobile-link[href="#skills"]',     L.nav.competences);
  set('.mobile-link[href="#about"]',      L.nav.about);
  set('.mobile-link[href="#formation"]',  L.nav.formation);
  set('.mobile-link[href="#contact"]',    L.nav.contact);

  /* â”€â”€ HERO â”€â”€ */
  set('.hero-badge','<span class="badge-dot" aria-hidden="true"></span>'+L.hero.badge,true);
  set('.hero-desc', L.hero.desc, true);
  set('.hero-cta .btn-primary span', L.hero.ctaProjets);
  set('.hero-cta .btn-ghost',        L.hero.ctaContact);
  set('#download-cv span',           L.hero.downloadCv);

  /* â”€â”€ TOUTES LES SECTIONS â”€â”€ */
  var T = L.sectionTitles || {};
  var D = L.sectionDescs  || {};
  var G = L.sectionTags   || {};
  var allSections=['projects','skills','about','formation','timeline','langues',
    'certifs','interests','blog','temoignages','outils','reseau','map','contact'];
  allSections.forEach(function(id){
    var sec=document.getElementById(id);
    if(!sec)return;
    var tag=sec.querySelector('.section-tag');
    var tit=sec.querySelector('.section-title');
    var dsc=sec.querySelector('.section-desc');
    if(tag&&G[id])tag.textContent=G[id];
    if(tit&&T[id])tit.textContent=T[id];
    if(dsc&&D[id])dsc.textContent=D[id];
  });

  /* â”€â”€ FILTRES PROJETS â”€â”€ */
  set('.filter-btn[data-filter="all"]',  L.projects.filters.all);
  set('.filter-btn[data-filter="web"]',  L.projects.filters.web);
  set('.filter-btn[data-filter="sig"]',  L.projects.filters.sig);
  set('.filter-btn[data-filter="data"]', L.projects.filters.data);

  /* â”€â”€ À PROPOS â”€â”€ */
  set('.about-text p:first-child', L.about.text1);
  set('.about-text p:last-child',  L.about.text2);

  /* â”€â”€ CONTACT FORMULAIRE â”€â”€ */
  set('#contact .section-title', L.contact.title);
  set('#contact .section-desc',  L.contact.desc);
  set('label[for="contact-name"]',    L.contact.nameLabel+' *');
  set('label[for="contact-email"]',   L.contact.emailLabel+' *');
  set('label[for="contact-message"]', L.contact.messageLabel+' *');
  set('.btn-submit .btn-text',  L.contact.submit);
  set('.form-success strong',   L.contact.successTitle);
  set('.form-success p',        L.contact.successDesc);
  var nf=document.getElementById('contact-name');
  var ef=document.getElementById('contact-email');
  var mf=document.getElementById('contact-message');
  if(nf)nf.placeholder=L.contact.namePlaceholder;
  if(ef)ef.placeholder=L.contact.emailPlaceholder;
  if(mf)mf.placeholder=L.contact.messagePlaceholder;

  /* â”€â”€ FOOTER â”€â”€ */
  set('.footer-brand p', (L.footer||{}).desc||'');
  set('.footer-copy',
    '&copy; <time id="footer-year">'+new Date().getFullYear()+'</time>  Mariane Thiam Â· '+((L.footer||{}).copy||''),
    true);

  /* â”€â”€ LANG TOGGLE â”€â”€ */
  set('#lang-text', currentLang.toUpperCase());

  /* â”€â”€ BARRE RECHERCHE PROJETS â”€â”€ */
  var si=document.getElementById('project-search');
  if(si)si.placeholder=L.projects.search;

  /* â”€â”€ SCROLL INDICATOR â”€â”€ */
  var scrollSpan=document.querySelector('.scroll-indicator span');
  if(scrollSpan)scrollSpan.textContent=currentLang==='en'?'Scroll':'Défiler';

  /* â”€â”€ FORMATION â”€â”€ */
  var formTitles=document.querySelectorAll('.formation-title');
  var formSchools=document.querySelectorAll('.formation-school');
  var formDescs=document.querySelectorAll('.formation-desc');
  var formBadge=document.querySelector('.formation-badge');
  if(currentLang==='en'){
    if(formTitles[0])formTitles[0].textContent='Scientific Baccalaureate (S Series)';
    if(formTitles[1])formTitles[1].textContent='Bachelor 1 Geomatics';
    if(formTitles[2])formTitles[2].textContent='Bachelor 2 Geomatics';
    if(formSchools[0])formSchools[0].textContent='High School  Thiès, Senegal';
    if(formSchools[1])formSchools[1].textContent='Iba Der Thiam University  Thiès';
    if(formSchools[2])formSchools[2].textContent='Iba Der Thiam University  UFR Engineering Sciences';
    if(formDescs[0])formDescs[0].textContent='Scientific baccalaureate specializing in mathematics and physical sciences.';
    if(formDescs[1])formDescs[1].textContent='Introduction to GIS, digital cartography, spatial databases and programming.';
    if(formDescs[2])formDescs[2].textContent='Spatial analysis, remote sensing, web development, advanced statistics and professional GIS tools.';
    if(formBadge)formBadge.textContent='In progress';
    /* Formation tags */
    var ftags=document.querySelectorAll('.formation-tags');
    if(ftags[2])ftags[2].innerHTML='<li class="formation-tag">Remote Sensing</li><li class="formation-tag">Spatial Analysis</li><li class="formation-tag">Web Dev</li><li class="formation-tag">R Studio</li><li class="formation-tag">Python</li>';
  } else {
    if(formTitles[0])formTitles[0].textContent='Baccalauréat Série S';
    if(formTitles[1])formTitles[1].textContent='Licence 1 Géomatique';
    if(formTitles[2])formTitles[2].textContent='Licence 2 Géomatique';
    if(formSchools[0])formSchools[0].textContent='Lycée  Thiès, Sénégal';
    if(formSchools[1])formSchools[1].textContent='Université Iba Der Thiam  Thiès';
    if(formSchools[2])formSchools[2].textContent='Université Iba Der Thiam  UFR Sciences de l\'Ingénieur';
    if(formDescs[0])formDescs[0].textContent='Baccalauréat scientifique avec spécialité en mathématiques et sciences physiques.';
    if(formDescs[1])formDescs[1].textContent='Introduction aux SIG, cartographie numérique, bases de données spatiales et initiation à la programmation.';
    if(formDescs[2])formDescs[2].textContent='Analyse spatiale, télédétection, développement web, statistiques avancées et outils SIG professionnels.';
    if(formBadge)formBadge.textContent='En cours';
    var ftags=document.querySelectorAll('.formation-tags');
    if(ftags[2])ftags[2].innerHTML='<li class="formation-tag">Télédétection</li><li class="formation-tag">Analyse spatiale</li><li class="formation-tag">Développement web</li><li class="formation-tag">R Studio</li><li class="formation-tag">Python</li>';
  }

  /* â”€â”€ LANGUES â”€â”€ */
  var langueNiveaux=document.querySelectorAll('.langue-niveau');
  var langueLabels=document.querySelectorAll('.langue-label');
  if(currentLang==='en'){
    var niveauxEN=['Fluent','Intermediate','Native language','Basic'];
    var labelsEN=['Language of instruction  Read, written, spoken','Technical & academic  Read, written','Daily communication  Spoken','Basic understanding  Spoken'];
    langueNiveaux.forEach(function(el,i){if(niveauxEN[i])el.textContent=niveauxEN[i];});
    langueLabels.forEach(function(el,i){if(labelsEN[i])el.textContent=labelsEN[i];});
  } else {
    var niveauxFR=['Courant','Intermédiaire','Langue maternelle','Notions'];
    var labelsFR=['Langue d\'enseignement  Lu, écrit, parlé','Technique & académique  Lu, écrit','Communication quotidienne  Parlé','Compréhension de base  Parlé'];
    langueNiveaux.forEach(function(el,i){if(niveauxFR[i])el.textContent=niveauxFR[i];});
    langueLabels.forEach(function(el,i){if(labelsFR[i])el.textContent=labelsFR[i];});
  }

  /* â”€â”€ CERTIFS â”€â”€ */
  var certifBadges=document.querySelectorAll('.certif-badge');
  if(currentLang==='en'){
    var cbEN=['Validated','Validated','In progress','Goal','Goal','Goal'];
    certifBadges.forEach(function(el,i){if(cbEN[i])el.textContent=cbEN[i];});
  } else {
    var cbFR=['Validé','Validé','En cours','Objectif','Objectif','Objectif'];
    certifBadges.forEach(function(el,i){if(cbFR[i])el.textContent=cbFR[i];});
  }

  /* â”€â”€ INTÉRÊTS â”€â”€ */
  var interestTitles=document.querySelectorAll('.interest-title');
  var interestDescs=document.querySelectorAll('.interest-desc');
  if(currentLang==='en'){
    var itEN=['Cartography','Web Development','Data Science','African Development','Academic Research','Collaboration'];
    var idEN=[
      'Explore the world through maps and understand territories through geospatial data.',
      'Creating beautiful and functional interfaces that make data accessible to everyone.',
      'Transforming raw data into clear visualizations to support decision-making.',
      'Contributing to the territorial development of Senegal and Africa through digital tools.',
      'Deepening my knowledge in geomatics, remote sensing and spatial analysis.',
      'Working in teams on innovative projects that have a positive impact on society.'
    ];
    interestTitles.forEach(function(el,i){if(itEN[i])el.textContent=itEN[i];});
    interestDescs.forEach(function(el,i){if(idEN[i])el.textContent=idEN[i];});
  } else {
    var itFR=['Cartographie','Développement Web','Data Science','Développement Africain','Recherche Académique','Collaboration'];
    var idFR=[
      'Explorer le monde à travers les cartes et comprendre les territoires grâce aux données géospatiales.',
      'Créer des interfaces belles et fonctionnelles qui rendent les données accessibles à tous.',
      'Transformer des données brutes en visualisations claires pour aider à la prise de décision.',
      'Contribuer au développement territorial du Sénégal et de l\'Afrique grâce aux outils numériques.',
      'Approfondir mes connaissances en géomatique, télédétection et analyse spatiale.',
      'Travailler en équipe sur des projets innovants qui ont un impact positif sur la société.'
    ];
    interestTitles.forEach(function(el,i){if(itFR[i])el.textContent=itFR[i];});
    interestDescs.forEach(function(el,i){if(idFR[i])el.textContent=idFR[i];});
  }

  /* â”€â”€ MOTIVATIONS â”€â”€ */
  var motTitles=document.querySelectorAll('.motivation-title');
  var motDescs=document.querySelectorAll('.motivation-desc');
  if(currentLang==='en'){
    var mtEN=['Cartography as a universal language','Making data accessible','Africa at the heart of my projects','Technology & environment alliance','Goal: Geomatics Engineer'];
    var mdEN=[
      'A map speaks to everyone. Visualizing space is one of the most powerful ways to understand and act on the world.',
      'Transforming complex data into clear and beautiful interfaces, so everyone understands territorial issues.',
      'Contributing to the development of the Senegalese and African territory through digital and geospatial tools.',
      'Remote sensing, spatial analysis and data science: powerful levers to monitor and protect our natural resources.',
      'Becoming a professional combining cartography, web development and data intelligence for a more just and sustainable future.'
    ];
    motTitles.forEach(function(el,i){if(mtEN[i])el.textContent=mtEN[i];});
    motDescs.forEach(function(el,i){if(mdEN[i])el.textContent=mdEN[i];});
  } else {
    var mtFR=['La cartographie comme langage universel','Rendre les données accessibles','L\'Afrique au cÅ“ur de mes projets','Alliance technologie & environnement','Objectif : Ingénieure Géomaticienne'];
    var mdFR=[
      'Une carte parle à tout le monde. Visualiser l\'espace est l\'une des façons les plus puissantes de comprendre et d\'agir sur le monde.',
      'Transformer des données complexes en interfaces claires et belles, pour que chacun comprende les enjeux du territoire.',
      'Contribuer à l\'aménagement et au développement du territoire sénégalais et africain à travers les outils numériques et géospatiaux.',
      'La télédétection, l\'analyse spatiale et la data science : des leviers puissants pour surveiller et protéger nos ressources naturelles.',
      'Devenir une professionnelle qui allie cartographie, développement web et intelligence des données pour un avenir plus juste et durable.'
    ];
    motTitles.forEach(function(el,i){if(mtFR[i])el.textContent=mtFR[i];});
    motDescs.forEach(function(el,i){if(mdFR[i])el.textContent=mdFR[i];});
  }

  /* â”€â”€ ASSISTANT IA â”€â”€ */
  var aiStatusEl=document.querySelector('.ai-status');
  if(aiStatusEl)aiStatusEl.innerHTML='<span class="ai-dot"></span>&nbsp;'+(currentLang==='en'?'Online':'En ligne');
  var aiWelcomeEl=document.querySelector('#ai-messages .ai-msg--bot .ai-msg-text');
  if(aiWelcomeEl)aiWelcomeEl.textContent=currentLang==='en'
    ?"Hello! I'm Mariane's assistant. Ask about her skills, projects or education!"
    :"Bonjour ! Je suis l'assistant de Mariane. Posez vos questions sur ses compétences, projets ou formation !";

  /* â”€â”€ TÉMOIGNAGES â”€â”€ */
  set('.comment-form-title', currentLang==='en'?'ðŸ’¬ Leave a comment':'ðŸ’¬ Laisser un commentaire');
  set('.comment-form-sub', currentLang==='en'?'Share your opinion about this portfolio!':'Partagez votre avis sur ce portfolio  votre commentaire apparaîtra ici !');
  var csBtn=document.getElementById('comment-submit');
  if(csBtn){var csSpan=csBtn.querySelector('span');if(csSpan)csSpan.textContent=currentLang==='en'?'Post my comment':'Publier mon commentaire';}

  /* â”€â”€ BLOG â”€â”€ */
  document.querySelectorAll('.blog-read-btn').forEach(function(b){b.textContent=currentLang==='en'?'Read â†’':'Lire â†’';});

  /* â”€â”€ WELCOME MESSAGE â”€â”€ */
  var wt=document.getElementById('welcome-text');
  if(wt)wt.textContent=currentLang==='en'
    ?'Welcome to my portfolio  Geomatics & Web Development!'
    :'Bienvenue sur mon portfolio  Géomatique & Développement Web !';

  /* â”€â”€ RE-RENDU PROJETS & COMPÉTENCES â”€â”€ */
  var af=filterBar&&filterBar.querySelector('.filter-btn.active') ?
    filterBar.querySelector('.filter-btn.active').dataset.filter : 'all';
  var sv=document.getElementById('project-search');
  renderProjects(af, sv?sv.value:'');
  renderSkills();
}

function toggleLanguage(){currentLang=currentLang==='fr'?'en':'fr';try{localStorage.setItem('lang',currentLang);}catch(e){}updateLanguage();}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   12. MACHINE À ÉCRIRE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   13. SCROLL REVEAL
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
  },{threshold:Array.from({length:21},(_,i)=>i*0.05),rootMargin:'-10% 0px -10% 0px'});
  sections.forEach(s=>obs.observe(s));
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   14. PROJETS  RENDU DYNAMIQUE â˜… AVEC RECHERCHE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
  const title=projectTitle(project);
  const desc=projectDesc(project);
  const imgHTML=project.image
    ?`<img src="${project.image}" alt="${title}" loading="lazy"/>`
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
      <h3 class="card-title">${title}</h3>
      <p class="card-desc">${desc}</p>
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
  if(query)list=list.filter(p=>projectTitle(p).toLowerCase().includes(query)||projectDesc(p).toLowerCase().includes(query)||p.technologies.some(t=>t.toLowerCase().includes(query)));
  if(list.length===0){const msg=document.createElement('p');msg.className='projects-no-result';msg.textContent=i18n[currentLang].projects.noResult;projectsGrid.appendChild(msg);return;}
  list.forEach((p,i)=>{const c=createProjectCard(p);c.style.animationDelay=`${i*70}ms`;projectsGrid.appendChild(c);});
  initScrollReveal();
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

// â˜… Recherche projets
// â˜… Boutons Imprimer par délégation
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   15. COMPÉTENCES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function renderSkills(){
  if(!skillsContainer)return;
  skillsContainer.innerHTML='';
  const wrapper=document.createElement('div');wrapper.className='skills-categories';
  skillsData.forEach((group,gIdx)=>{
    const groupEl=document.createElement('div');groupEl.className='skills-group reveal-up';groupEl.style.setProperty('--delay',`${gIdx*0.1}s`);
    const catLabel=(currentLang==='en'?group.category_en:group.category_fr)||group.category_fr||'';
    const titleEl=document.createElement('h3');titleEl.className='skills-group-title';titleEl.textContent=catLabel;groupEl.appendChild(titleEl);
    group.skills.forEach(skill=>{
      const lbl=(currentLang==='en'?skill.label_en:skill.label_fr)||skill.label_fr||'';
      const item=document.createElement('div');item.className='skill-item';
      item.innerHTML=`<div class="skill-meta"><span class="skill-name">${skill.name}</span><span class="skill-level">${lbl}</span></div>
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   16. FORMULAIRE  VALIDATION COMPLÈTE â˜…
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

function sanitizeInput(str){
  var div=document.createElement('div');
  div.textContent=str;
  return div.textContent;
}

// â˜… Compteur de caractères
function handleFormSubmit(e){
  e.preventDefault();
  if(!validateForm()){contactForm.querySelector('.invalid')?.focus();return;}
  var name    = sanitizeInput((document.getElementById('contact-name')?.value||'').trim());
  var email   = sanitizeInput((document.getElementById('contact-email')?.value||'').trim());
  var message = sanitizeInput((document.getElementById('contact-message')?.value||'').trim());
  var subject = sanitizeInput((document.getElementById('contact-subject')?.value||'Portfolio Contact'));
  var mailtoBody = 'Bonjour Mariane,\n\n' + message + '\n\n---\nNom : ' + name + '\nEmail : ' + email;
  var mailtoLink = 'mailto:marianethiam64@gmail.com'
    + '?subject=' + encodeURIComponent('[Portfolio] ' + subject + '  ' + name)
    + '&body=' + encodeURIComponent(mailtoBody);
  window.location.href = mailtoLink;
  if(formSuccess)formSuccess.classList.add('visible');
  contactForm.reset();
  const counter=document.getElementById('char-counter');
  if(counter)counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
  ['contact-name','contact-email','contact-message'].forEach(id=>{const f=document.getElementById(id);if(f){f.classList.remove('valid','invalid');f.removeAttribute('aria-invalid');}});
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
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   17-22. UTILITAIRES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initBackToTop(){if(!backToTopBtn)return;window.addEventListener('scroll',()=>backToTopBtn.classList.toggle('visible',window.scrollY>400),{passive:true});backToTopBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
function initSmoothScroll(){document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id==='#')return;const target=document.querySelector(id);if(!target)return;e.preventDefault();const navH=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))||68;window.scrollTo({top:target.offsetTop-navH+1,behavior:'smooth'});});});}
function initParallax(){const orbs=document.querySelectorAll('.hero-orb'),speeds=[0.04,-0.03,0.06];if(!orbs.length)return;window.addEventListener('scroll',()=>orbs.forEach((o,i)=>{o.style.transform=`translateY(${window.scrollY*speeds[i]}px)`;}),{passive:true});}
function initCarousel(){const slides=document.querySelectorAll('.carousel-slide'),dots=document.querySelectorAll('.indicator');if(!slides.length)return;let cur=0;function show(idx){slides.forEach((s,i)=>{s.classList.toggle('active',i===idx);s.setAttribute('aria-hidden',String(i!==idx));});dots.forEach((d,i)=>{d.classList.toggle('active',i===idx);d.setAttribute('aria-selected',String(i===idx));});cur=idx;}setInterval(()=>show((cur+1)%slides.length),4000);dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));}
function initProgressBar(){const bar=document.getElementById('progress-bar');if(!bar)return;window.addEventListener('scroll',()=>{const p=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(p>0?Math.min(window.scrollY/p*100,100):0)+'%';},{passive:true});}
function initShareBtn(){const btn=document.getElementById('share-btn'),toast=document.getElementById('share-toast');if(!btn)return;btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(window.location.href);}catch{}showToast(i18n[currentLang].toasts.copied);if(toast){toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),2500);}});}
function initLangueBars(){const bars=document.querySelectorAll('.langue-fill');if(!bars.length)return;const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const w=e.target.style.width;e.target.style.width='0';requestAnimationFrame(()=>setTimeout(()=>{e.target.style.width=w;},100));obs.unobserve(e.target);});},{threshold:0.3});bars.forEach(b=>obs.observe(b));}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   23. GALERIE MODALE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function openModal(projectId){const project=projects.find(p=>p.id===projectId);if(!project?.images?.length)return;const modal=document.getElementById('gallery-modal');if(!modal)return;modal.dataset.projectId=projectId;modal.dataset.currentIndex=0;document.getElementById('modal-title').textContent=`${i18n[currentLang].gallery.title}${projectTitle(project)}`;updateModalImg();updateModalArrows();modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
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



/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   25. CONFETTI
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   26. POURCENTAGE COMPÉTENCES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   27. WIDGETS HERO  CITATION TOURNANTE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   28. â˜… PHOTO AVATAR  RECADRER EN HAUT
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   29. â˜… MODE LECTURE  bouton flottant
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   30. â˜… BARRE DE RECHERCHE PROJETS  injecter dans le HTML
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   31. â˜… COMPTEUR DE CARACTÈRES  injecter dans le HTML
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   32. CARTE LEAFLET
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initLeafletMap(){
  var mapEl=document.getElementById('leaflet-map');
  if(!mapEl||typeof L==='undefined')return;
  var map=L.map(mapEl,{zoomControl:true,scrollWheelZoom:true}).setView([14.788,-16.923],13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom:19
  }).addTo(map);
  var greenIcon=L.divIcon({
    className:'',
    html:'<svg viewBox="0 0 32 48" width="28" height="42"><path d="M16 0C7.2 0 0 7.2 0 16c0 12 16 32 16 32s16-20 16-32C32 7.2 24.8 0 16 0z" fill="#1a6b4a" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="16" r="6" fill="#fff"/></svg>',
    iconSize:[28,42],
    iconAnchor:[14,42],
    popupAnchor:[0,-40]
  });
  var goldIcon=L.divIcon({
    className:'',
    html:'<svg viewBox="0 0 32 48" width="28" height="42"><path d="M16 0C7.2 0 0 7.2 0 16c0 12 16 32 16 32s16-20 16-32C32 7.2 24.8 0 16 0z" fill="#c9a84c" stroke="#fff" stroke-width="1.5"/><circle cx="16" cy="16" r="6" fill="#fff"/></svg>',
    iconSize:[28,42],
    iconAnchor:[14,42],
    popupAnchor:[0,-40]
  });
  var places=[
    {coords:[14.7911,-16.9259],icon:greenIcon,title:'Thiès',desc:'Capitale du département de Thiès'},
    {coords:[14.7846,-16.9182],icon:goldIcon,title:'UFR Sciences de l\'Ingénieur',desc:'L2 Géomatique — Université Iba Der Thiam'},
    {coords:[14.7933,-16.9327],icon:greenIcon,title:'Gare de Thiès',desc:'Pôle ferroviaire de la région'},
    {coords:[14.79,-16.914],icon:greenIcon,title:'Marché central',desc:'Cœur économique et culturel de Thiès'}
  ];
  places.forEach(function(p){
    L.marker(p.coords,{icon:p.icon}).addTo(map)
      .bindPopup('<strong>'+p.title+'</strong><br>'+p.desc);
  });
}
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   33. INITIALISATION GLOBALE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function init(){
  initSelectors();
  applyTheme(getInitialTheme());
  themeToggleBtn?.addEventListener('click',toggleTheme);
  hideLoader();
  hamburger?.addEventListener('click',toggleMobileMenu);
  window.addEventListener('scroll',handleNavbarScroll,{passive:true});
  mobileLinks.forEach(l=>l.addEventListener('click',()=>{mobileMenu?.classList.remove('open');if(hamburger){hamburger.classList.remove('open');hamburger.setAttribute('aria-expanded','false');}}));
  langToggleBtn?.addEventListener('click',toggleLanguage);
  renderProjects('all');
  renderSkills();
  updateLanguage();
  initProjectFilters();
  initContactForm();
  initSmoothScroll();
  initBackToTop();
  initScrollReveal();
  initSectionObserver();
  initParallax();
  initGalleryModal();
  initCarousel();
  initDynamicText();
  initProgressBar();
  initShareBtn();
  initLangueBars();
  initLeafletMap();
  navLinks[0]?.classList.add('active');
  if(footerYear)footerYear.textContent=new Date().getFullYear();

  // â˜… Nouvelles fonctionnalités


  // Réinitialiser compteur visiteurs si demandé
  // localStorage.removeItem('vc_count'); // Décommenter pour remettre à 0
}

document.addEventListener('DOMContentLoaded',init);


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON RETOUR EN HAUT AVEC PROGRESSION CIRCULAIRE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… COPIER EMAIL AU CLIC
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… MODE PRÉSENTATION  DÉFILEMENT AUTO SECTION PAR SECTION
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… COMPTEUR DE VISITEURS SIMULÉ
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… TIMER TEMPS PASSÉ SUR LE SITE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON TÉLÉCHARGER EN PDF
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… PARTICULES SUR LE CURSEUR
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… INDICATEUR SECTION ACTUELLE DANS NAVBAR (déjà géré par .active)
   + amélioration : point clignotant plus visible
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTONS FLOTTANTS PROFESSIONNELS SUPPLÉMENTAIRES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… NOTIFICATION SIGNAL VISITEUR
   Envoie une notification (ou son) quand quelqu'un visite
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BADGE ONLINE  indique que la géomaticienne est en ligne
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BARRE DE RECHERCHE GLOBALE (Ctrl+K)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… PUSH NOTIFICATION VISITEUR
   Demande permission + envoie notification au chargement
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… DÉTECTION HEURE LOCALE  Bonjour/Bonsoir
   Modifie le badge hero selon l'heure
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… CARTE MONDE VISITEURS (via ipapi.co  gratuit)
   Affiche pays et drapeau du visiteur
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON RECOMMANDER LE PORTFOLIO
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   NOTIFICATION EMAIL + FORMULAIRE AMELIORE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… CONFETTIS AUTOMATIQUES À L'OUVERTURE DU SITE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
