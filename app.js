/**
 * app.js â€” Portfolio Mariane Thiam
 * Auteur  : Mariane Thiam
 * Cours   : Technologie Web 1 â€” L2 GÃ©omatique
 * UniversitÃ© Iba Der Thiam de ThiÃ¨s
 */
'use strict';

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   1. DONNÃ‰ES â€” PROJETS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const projects = [
  { id:1,
    title_fr:"MÃ©thodes de Collecte de DonnÃ©es",          title_en:"Data Collection Methods",
    description_fr:"Ã‰tude approfondie des diffÃ©rentes mÃ©thodes de collecte de donnÃ©es gÃ©ographiques : enquÃªtes terrain, GPS, tÃ©lÃ©dÃ©tection et levÃ©s topographiques.",
    description_en:"In-depth study of geographic data collection methods: field surveys, GPS, remote sensing and topographic surveys.",
    image:"./images/IM4.png",
    images:["./images/IM1.png","./images/IM3.png","./images/IM4.png"],
    technologies:["MÃ©thodologie","GPS","EnquÃªtes","Terrain"],
    category:"data", link:"https://github.com/marianethiam64/methode-de-collecte-et-analyse-de-donn-s", document:null },
  { id:2,
    title_fr:"QualitÃ© de l'air, bruit et microclimat Ã  ThiÃ¨s", title_en:"Air Quality, Noise & Microclimate in ThiÃ¨s",
    description_fr:"Analyse statistique complÃ¨te sur 144 observations de capteurs environnementaux : nettoyage, dÃ©tection d'outliers, tests ChiÂ², Mann-Whitney, ANOVA/Kruskal-Wallis.",
    description_en:"Full statistical analysis on 144 environmental sensor observations: data cleaning, outlier detection, ChiÂ², Mann-Whitney, ANOVA/Kruskal-Wallis tests.",
    image:"https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=300&fit=crop",
    images:["./images/PH1.png","./images/PH2.png","./images/PH3.png","./images/PH4.png","./images/PH5.png","./images/PH6.png"],
    technologies:["R Studio","ggplot2","dplyr","corrplot","lubridate"],
    category:"data", link:"https://github.com/marianethiam64/Qualit-de-l-air-bruit-et-microclimat-Thi-s", document:null },
  { id:3,
    title_fr:"ACP_Foncier_Thies",                          title_en:"PCA_Land_ThiÃ¨s",
    description_fr:"Analyse en Composantes Principales sur des donnÃ©es fonciÃ¨res de ThiÃ¨s : prix au mÂ², attractivitÃ©, risques d'inondation, accessibilitÃ©.",
    description_en:"Principal Component Analysis on ThiÃ¨s land data: price per mÂ², attractiveness, flood risk and accessibility.",
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=300&fit=crop",
    images:["./images/img1.png","./images/img2.png","./images/img3.png","./images/img4.png","./images/img5.png","./images/img6.png"],
    technologies:["R Studio","FactoMineR","factoextra","ggplot2","ACP"],
    category:"data", link:"https://github.com/marianethiam64/ACP_Foncier_Thies", document:null },
  { id:4,
    title_fr:"Gestion des MatÃ©riels â€” UFR SI",             title_en:"Equipment Management â€” UFR SI",
    description_fr:"Application Python orientÃ©e objet pour la gestion des Ã©quipements de l'UFR Sciences de l'IngÃ©nieur : inventaire, emprunts, maintenance.",
    description_en:"Object-oriented Python application for managing UFR Engineering Sciences equipment: inventory, loans, and maintenance tracking.",
    image:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&h=300&fit=crop",
    images:["./images/T%201.png","./images/T%202.png","./images/T%203.png","./images/T%204.png"],
    technologies:["Python","POO"],
    category:"web", link:"https://github.com/marianethiam64/Gestion-des-Mat-riels-UFR-SI", document:null },
  { id:5,
    title_fr:"Cartographie Web Interactive",               title_en:"Interactive Web Mapping",
    description_fr:"DÃ©veloppement d'une carte interactive avec Leaflet.js pour visualiser les infrastructures universitaires de ThiÃ¨s avec popups et lÃ©gende.",
    description_en:"Development of an interactive map with Leaflet.js to visualize university infrastructure in ThiÃ¨s with popups and legend.",
    image:"https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=300&fit=crop",
    images:["./images/P1.png","./images/P2.png","./images/P3.png"],
    technologies:["HTML","CSS","JavaScript","Leaflet.js"],
    category:"sig", link:"https://github.com/marianethiam64/Cartographie-Web-Interactive", document:null },
  { id:6,
    title_fr:"Portfolio Personnel",                        title_en:"Personal Portfolio",
    description_fr:"Ce portfolio interactif dÃ©veloppÃ© en HTML, CSS et JavaScript pur : mode sombre, animations avancÃ©es, systÃ¨me bilingue FR/EN.",
    description_en:"This interactive portfolio built with pure HTML, CSS and JavaScript: dark mode, advanced animations, FR/EN bilingual system.",
    image:"./images/B2.png",
    images:["./images/B1.png","./images/B2.png","./images/B3.png"],
    technologies:["HTML5","CSS3","JavaScript ES6+"],
    category:"web", link:"https://github.com/marianethiam64/portofolio", document:null },
  { id:7,
    title_fr:"SIG â€” Occupation des Sols",                 title_en:"GIS â€” Land Cover Analysis",
    description_fr:"Analyse de l'occupation des sols de la rÃ©gion de ThiÃ¨s par tÃ©lÃ©dÃ©tection et classification supervisÃ©e avec QGIS.",
    description_en:"Land cover analysis of the ThiÃ¨s region using remote sensing and supervised classification with QGIS.",
    image:"./images/C2.png",
    images:["./images/C1.png","./images/C2.png","./images/C3.png"],
    technologies:["QGIS","TÃ©lÃ©dÃ©tection","Classification","Raster"],
    category:"sig", link:"https://github.com/marianethiam64/SIG-Occupation-des-Sols", document:null },
  { id:8,
    title_fr:"Base de DonnÃ©es Spatiales",                 title_en:"Spatial Database",
    description_fr:"Conception et implÃ©mentation d'une base de donnÃ©es spatiale PostgreSQL/PostGIS pour la gestion des ressources en eau.",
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
   2. COMPÃ‰TENCES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const skillsData = [
  { category_fr:"DÃ©veloppement Web",     category_en:"Web Development", skills:[
    {name:"HTML5",    level:90, label_fr:"AvancÃ©",        label_en:"Advanced"},
    {name:"CSS3",     level:82, label_fr:"AvancÃ©",        label_en:"Advanced"},
    {name:"JavaScript",level:75,label_fr:"IntermÃ©diaire", label_en:"Intermediate"},
    {name:"Git / GitHub",level:68,label_fr:"IntermÃ©diaire",label_en:"Intermediate"}]},
  { category_fr:"GÃ©omatique & SIG",      category_en:"Geomatics & GIS", skills:[
    {name:"QGIS",     level:85, label_fr:"AvancÃ©",        label_en:"Advanced"},
    {name:"ArcGIS",   level:65, label_fr:"IntermÃ©diaire", label_en:"Intermediate"},
    {name:"GeoDa",    level:50, label_fr:"DÃ©butant",      label_en:"Beginner"},
    {name:"Philcarto",level:45, label_fr:"DÃ©butant",      label_en:"Beginner"},
    {name:"PostGIS",  level:55, label_fr:"DÃ©butant",      label_en:"Beginner"}]},
  { category_fr:"Langages & Data",       category_en:"Languages & Data", skills:[
    {name:"Python",   level:70, label_fr:"IntermÃ©diaire", label_en:"Intermediate"},
    {name:"SQL",      level:65, label_fr:"IntermÃ©diaire", label_en:"Intermediate"},
    {name:"R",        level:45, label_fr:"DÃ©butant",      label_en:"Beginner"},
    {name:"RStudio",  level:65, label_fr:"IntermÃ©diaire", label_en:"Intermediate"}]},
  { category_fr:"Outils & MÃ©thodes",     category_en:"Tools & Methods", skills:[
    {name:"VS Code",  level:88, label_fr:"AvancÃ©",        label_en:"Advanced"},
    {name:"Excel",    level:60, label_fr:"IntermÃ©diaire", label_en:"Intermediate"},
    {name:"Google Earth",level:78,label_fr:"AvancÃ©",     label_en:"Advanced"}]}
];

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   3. TRADUCTIONS FR / EN
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
const i18n = {
  fr: {
    nav:{accueil:"Accueil",projets:"Projets",competences:"CompÃ©tences",about:"Ã€ propos",formation:"Formation",contact:"Contact"},
    hero:{badge:"Disponible pour collaboration",
      dynamicTexts:["DÃ©veloppeuse Web & GÃ©omaticienne","Ã‰tudiante en L2 GÃ©omatique","PassionnÃ©e par la cartographie","CrÃ©atrice d'interfaces modernes"],
      desc:"Ã‰tudiante en Licence 2 GÃ©omatique Ã  l'UniversitÃ© Iba Der Thiam de ThiÃ¨s.<br/>Je conÃ§ois des interfaces web modernes et des outils SIG pour visualiser<br/>et analyser le territoire.",
      ctaProjets:"Voir mes projets",ctaContact:"Me contacter",downloadCv:"TÃ©lÃ©charger mon CV"},
    projects:{title:"Mes Projets",desc:"Une sÃ©lection de travaux alliant cartographie, dÃ©veloppement web et analyse spatiale.",
      filters:{all:"Tous",web:"Web",sig:"SIG",data:"Data"},
      voirPlus:"Voir le projet",galerie:"Galerie",telecharger:"TÃ©lÃ©charger",imprimer:"Imprimer",
      search:"Rechercher un projetâ€¦",noResult:"Aucun projet trouvÃ©"},
    skills:{title:"CompÃ©tences",desc:"Des technologies web aux outils SIG, voici mon arsenal technique."},
    about:{title:"Ã€ Propos",desc:"DÃ©couvrez ma passion pour la gÃ©omatique et le dÃ©veloppement web.",
      text1:"Ã‰tudiante en gÃ©omatique, je combine ma passion pour les cartes et les donnÃ©es spatiales avec les technologies web modernes.",
      text2:"De la visualisation de donnÃ©es gÃ©ographiques Ã  la crÃ©ation d'interfaces interactives, je m'efforce de rendre la complexitÃ© accessible et belle."},
    contact:{title:"Me Contacter",desc:"Un projet, une question, une collaboration ? Ã‰crivez-moi.",
      nameLabel:"Nom complet",namePlaceholder:"Votre nom et prÃ©nom",
      emailLabel:"Adresse email",emailPlaceholder:"votre@email.com",
      messageLabel:"Message",messagePlaceholder:"DÃ©crivez votre projet ou votre demandeâ€¦ (min. 20 caractÃ¨res)",
      submit:"Envoyer le message",successTitle:"Messagerie ouverte !",
      successDesc:"Votre client mail s'ouvre avec le message prÃ©-rempli. Cliquez sur Envoyer dans votre messagerie pour finaliser l'envoi.",
      charCount:"caractÃ¨res",
      errors:{
        nameEmpty:"Veuillez entrer votre nom.",nameShort:"Le nom doit avoir au moins 2 caractÃ¨res.",
        nameLong:"Le nom ne peut pas dÃ©passer 60 caractÃ¨res.",emailEmpty:"Veuillez entrer votre adresse email.",
        emailInvalid:"Email invalide. Format attendu : nom@domaine.com",emailDomain:"Le domaine de l'email semble invalide.",
        messageEmpty:"Veuillez Ã©crire un message.",messageTooShort:"Le message doit faire au moins 20 caractÃ¨res.",
        messageTooLong:"Le message ne peut pas dÃ©passer 1000 caractÃ¨res."}},
    footer:{desc:"DÃ©veloppeuse Web & GÃ©omaticienne",copy:"Tous droits rÃ©servÃ©s"},
    gallery:{title:"Galerie â€” "},
    welcome:"Bienvenue sur mon portfolio â€” GÃ©omatique & DÃ©veloppement Web !",
    sectionTags:{
      projects:"RÃ©alisations", skills:"Savoir-faire", about:"Qui suis-je",
      formation:"Ã‰ducation", timeline:"Ce qui me passionne", langues:"Communication",
      certifs:"Parcours", interests:"Qui suis-je vraiment",
      blog:"Veille & ActualitÃ©s", temoignages:"Avis visiteurs",
      outils:"Arsenal technique", reseau:"Connexions & DisponibilitÃ©s",
      contact:"Travaillons ensemble", stats:"Statistiques"
    },
    sectionTitles:{
      projects:"Mes Projets", skills:"CompÃ©tences", about:"Ã€ Propos",
      formation:"Formation", timeline:"Motivations", langues:"Langues",
      certifs:"RÃ©alisations & Objectifs", interests:"Centres d'intÃ©rÃªt",
      blog:"Blog & Veille GÃ©omatique", temoignages:"TÃ©moignages & Commentaires",
      outils:"Outils & Logiciels", reseau:"RÃ©seau & CrÃ©neaux",
      contact:"Me Contacter"
    },
    sectionDescs:{
      projects:"Une sÃ©lection de travaux alliant cartographie, dÃ©veloppement web et analyse spatiale.",
      skills:"Des technologies web aux outils SIG, voici mon arsenal technique.",
      about:"DÃ©couvrez ma passion pour la gÃ©omatique et le dÃ©veloppement web.",
      formation:"Mon parcours acadÃ©mique de la terminale Ã  l'universitÃ©.",
      timeline:"Les valeurs et passions qui guident mon parcours.",
      langues:"Les langues que je parle et leur niveau de maÃ®trise.",
      certifs:"Mes accomplissements acadÃ©miques et mes objectifs professionnels.",
      interests:"Ce qui me passionne en dehors des cours et des projets.",
      blog:"Articles et ressources sur la gÃ©omatique, le SIG et le dÃ©veloppement numÃ©rique en Afrique.",
      temoignages:"Ce que pensent les visiteurs de mon portfolio et de mon travail.",
      outils:"Les outils que j'utilise au quotidien pour mes projets SIG, data et web.",
      reseau:"Retrouvez-moi sur mes rÃ©seaux et proposez une collaboration selon mes disponibilitÃ©s.",
      contact:"Un projet, une question, une collaboration ? Ã‰crivez-moi."
    },
    toasts:{copied:"âœ… Lien copiÃ© !",printed:"ðŸ–¨ï¸ Impression lancÃ©e",readMode:"ðŸ“– Mode lecture activÃ©",normalMode:"ðŸ‘ï¸ Mode normal"}
  },
  en: {
    nav:{accueil:"Home",projets:"Projects",competences:"Skills",about:"About",formation:"Education",contact:"Contact"},
    hero:{badge:"Available for collaboration",
      dynamicTexts:["Web Developer & Geomatics Specialist","L2 Geomatics Student","Passionate about cartography","Creator of modern interfaces"],
      desc:"Student in 2nd year Geomatics at Iba Der Thiam University of ThiÃ¨s.<br/>I design modern web interfaces and GIS tools to visualize and analyze the territory.",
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
    gallery:{title:"Gallery â€” "},
    welcome:"Welcome to my portfolio â€” Geomatics & Web Development!",
    sectionTags:{
      projects:"Achievements", skills:"Know-how", about:"Who I am",
      formation:"Education", timeline:"What drives me", langues:"Communication",
      certifs:"Journey", interests:"Who I really am",
      blog:"News & Updates", temoignages:"Visitor reviews",
      outils:"Technical arsenal", reseau:"Connections & Availability",
      contact:"Let's work together", stats:"Statistics"
    },
    sectionTitles:{
      projects:"My Projects", skills:"Skills", about:"About",
      formation:"Education", timeline:"Motivations", langues:"Languages",
      certifs:"Achievements & Goals", interests:"Interests",
      blog:"Blog & Geomatics Watch", temoignages:"Testimonials & Comments",
      outils:"Tools & Software", reseau:"Network & Schedule",
      contact:"Contact Me"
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
      contact:"A project, a question, a collaboration? Write to me."
    },
    toasts:{copied:"âœ… Link copied!",printed:"ðŸ–¨ï¸ Print launched",readMode:"ðŸ“– Reading mode on",normalMode:"ðŸ‘ï¸ Normal mode"}
  }
};

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   4. Ã‰TAT & SÃ‰LECTEURS DOM
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
let loader,cursor,cursorTrail,navbar,hamburger,mobileMenu;
let navLinks,mobileLinks,projectsGrid,filterBar,skillsContainer;
let contactForm,submitBtn,formSuccess,backToTopBtn,themeToggleBtn;
let footerYear,langToggleBtn;

const browserLang = (navigator.language||'fr').startsWith('fr') ? 'fr' : 'en';
let currentLang   = (function(){try{return localStorage.getItem('lang');}catch(e){return null;}})() || browserLang;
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
   7. CURSEUR PERSONNALISÃ‰
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
function toggleReadMode(){
  readModeOn=!readModeOn;
  document.body.classList.toggle('read-mode',readModeOn);
  const btn=document.getElementById('read-mode-btn');
  if(btn)btn.setAttribute('aria-pressed',String(readModeOn));
  showToast(i18n[currentLang].toasts[readModeOn?'readMode':'normalMode']);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   11. SYSTÃˆME BILINGUE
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
  var navExtra={reseau:'reseau',certifs:'certifs',interests:'interests',
    blog:'blog',temoignages:'temoignages',outils:'outils',
    timeline:'timeline',langues:'langues'};
  if(L.sectionTitles){
    Object.keys(navExtra).forEach(function(id){
      var navKey={reseau:'RÃ©seau',certifs:'RÃ©alisations',interests:'IntÃ©rÃªts',
        blog:'Blog',temoignages:'Avis',outils:'Outils',
        timeline:'Motivations',langues:'Langues'};
      var enKey={reseau:'Network',certifs:'Achievements',interests:'Interests',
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
    'certifs','interests','blog','temoignages','outils','reseau','contact'];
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

  /* â”€â”€ Ã€ PROPOS â”€â”€ */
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
    '&copy; <time id="footer-year">'+new Date().getFullYear()+'</time> â€” Mariane Thiam Â· '+((L.footer||{}).copy||''),
    true);

  /* â”€â”€ LANG TOGGLE â”€â”€ */
  set('#lang-text', currentLang.toUpperCase());

  /* â”€â”€ BARRE RECHERCHE PROJETS â”€â”€ */
  var si=document.getElementById('project-search');
  if(si)si.placeholder=L.projects.search;

  /* â”€â”€ SCROLL INDICATOR â”€â”€ */
  var scrollSpan=document.querySelector('.scroll-indicator span');
  if(scrollSpan)scrollSpan.textContent=currentLang==='en'?'Scroll':'DÃ©filer';

  /* â”€â”€ FORMATION â”€â”€ */
  var formTitles=document.querySelectorAll('.formation-title');
  var formSchools=document.querySelectorAll('.formation-school');
  var formDescs=document.querySelectorAll('.formation-desc');
  var formBadge=document.querySelector('.formation-badge');
  if(currentLang==='en'){
    if(formTitles[0])formTitles[0].textContent='Scientific Baccalaureate (S Series)';
    if(formTitles[1])formTitles[1].textContent='Bachelor 1 Geomatics';
    if(formTitles[2])formTitles[2].textContent='Bachelor 2 Geomatics';
    if(formSchools[0])formSchools[0].textContent='High School â€” ThiÃ¨s, Senegal';
    if(formSchools[1])formSchools[1].textContent='Iba Der Thiam University â€” ThiÃ¨s';
    if(formSchools[2])formSchools[2].textContent='Iba Der Thiam University â€” UFR Engineering Sciences';
    if(formDescs[0])formDescs[0].textContent='Scientific baccalaureate specializing in mathematics and physical sciences.';
    if(formDescs[1])formDescs[1].textContent='Introduction to GIS, digital cartography, spatial databases and programming.';
    if(formDescs[2])formDescs[2].textContent='Spatial analysis, remote sensing, web development, advanced statistics and professional GIS tools.';
    if(formBadge)formBadge.textContent='In progress';
    /* Formation tags */
    var ftags=document.querySelectorAll('.formation-tags');
    if(ftags[2])ftags[2].innerHTML='<li class="formation-tag">Remote Sensing</li><li class="formation-tag">Spatial Analysis</li><li class="formation-tag">Web Dev</li><li class="formation-tag">R Studio</li><li class="formation-tag">Python</li>';
  } else {
    if(formTitles[0])formTitles[0].textContent='BaccalaurÃ©at SÃ©rie S';
    if(formTitles[1])formTitles[1].textContent='Licence 1 GÃ©omatique';
    if(formTitles[2])formTitles[2].textContent='Licence 2 GÃ©omatique';
    if(formSchools[0])formSchools[0].textContent='LycÃ©e â€” ThiÃ¨s, SÃ©nÃ©gal';
    if(formSchools[1])formSchools[1].textContent='UniversitÃ© Iba Der Thiam â€” ThiÃ¨s';
    if(formSchools[2])formSchools[2].textContent='UniversitÃ© Iba Der Thiam â€” UFR Sciences de l\'IngÃ©nieur';
    if(formDescs[0])formDescs[0].textContent='BaccalaurÃ©at scientifique avec spÃ©cialitÃ© en mathÃ©matiques et sciences physiques.';
    if(formDescs[1])formDescs[1].textContent='Introduction aux SIG, cartographie numÃ©rique, bases de donnÃ©es spatiales et initiation Ã  la programmation.';
    if(formDescs[2])formDescs[2].textContent='Analyse spatiale, tÃ©lÃ©dÃ©tection, dÃ©veloppement web, statistiques avancÃ©es et outils SIG professionnels.';
    if(formBadge)formBadge.textContent='En cours';
    var ftags=document.querySelectorAll('.formation-tags');
    if(ftags[2])ftags[2].innerHTML='<li class="formation-tag">TÃ©lÃ©dÃ©tection</li><li class="formation-tag">Analyse spatiale</li><li class="formation-tag">DÃ©veloppement web</li><li class="formation-tag">R Studio</li><li class="formation-tag">Python</li>';
  }

  /* â”€â”€ LANGUES â”€â”€ */
  var langueNiveaux=document.querySelectorAll('.langue-niveau');
  var langueLabels=document.querySelectorAll('.langue-label');
  if(currentLang==='en'){
    var niveauxEN=['Fluent','Intermediate','Native language','Basic'];
    var labelsEN=['Language of instruction â€” Read, written, spoken','Technical & academic â€” Read, written','Daily communication â€” Spoken','Basic understanding â€” Spoken'];
    langueNiveaux.forEach(function(el,i){if(niveauxEN[i])el.textContent=niveauxEN[i];});
    langueLabels.forEach(function(el,i){if(labelsEN[i])el.textContent=labelsEN[i];});
  } else {
    var niveauxFR=['Courant','IntermÃ©diaire','Langue maternelle','Notions'];
    var labelsFR=['Langue d\'enseignement â€” Lu, Ã©crit, parlÃ©','Technique & acadÃ©mique â€” Lu, Ã©crit','Communication quotidienne â€” ParlÃ©','ComprÃ©hension de base â€” ParlÃ©'];
    langueNiveaux.forEach(function(el,i){if(niveauxFR[i])el.textContent=niveauxFR[i];});
    langueLabels.forEach(function(el,i){if(labelsFR[i])el.textContent=labelsFR[i];});
  }

  /* â”€â”€ CERTIFS â”€â”€ */
  var certifBadges=document.querySelectorAll('.certif-badge');
  if(currentLang==='en'){
    var cbEN=['Validated','Validated','In progress','Goal','Goal','Goal'];
    certifBadges.forEach(function(el,i){if(cbEN[i])el.textContent=cbEN[i];});
  } else {
    var cbFR=['ValidÃ©','ValidÃ©','En cours','Objectif','Objectif','Objectif'];
    certifBadges.forEach(function(el,i){if(cbFR[i])el.textContent=cbFR[i];});
  }

  /* â”€â”€ INTÃ‰RÃŠTS â”€â”€ */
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
    var itFR=['Cartographie','DÃ©veloppement Web','Data Science','DÃ©veloppement Africain','Recherche AcadÃ©mique','Collaboration'];
    var idFR=[
      'Explorer le monde Ã  travers les cartes et comprendre les territoires grÃ¢ce aux donnÃ©es gÃ©ospatiales.',
      'CrÃ©er des interfaces belles et fonctionnelles qui rendent les donnÃ©es accessibles Ã  tous.',
      'Transformer des donnÃ©es brutes en visualisations claires pour aider Ã  la prise de dÃ©cision.',
      'Contribuer au dÃ©veloppement territorial du SÃ©nÃ©gal et de l\'Afrique grÃ¢ce aux outils numÃ©riques.',
      'Approfondir mes connaissances en gÃ©omatique, tÃ©lÃ©dÃ©tection et analyse spatiale.',
      'Travailler en Ã©quipe sur des projets innovants qui ont un impact positif sur la sociÃ©tÃ©.'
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
    var mtFR=['La cartographie comme langage universel','Rendre les donnÃ©es accessibles','L\'Afrique au cÅ“ur de mes projets','Alliance technologie & environnement','Objectif : IngÃ©nieure GÃ©omaticienne'];
    var mdFR=[
      'Une carte parle Ã  tout le monde. Visualiser l\'espace est l\'une des faÃ§ons les plus puissantes de comprendre et d\'agir sur le monde.',
      'Transformer des donnÃ©es complexes en interfaces claires et belles, pour que chacun comprende les enjeux du territoire.',
      'Contribuer Ã  l\'amÃ©nagement et au dÃ©veloppement du territoire sÃ©nÃ©galais et africain Ã  travers les outils numÃ©riques et gÃ©ospatiaux.',
      'La tÃ©lÃ©dÃ©tection, l\'analyse spatiale et la data science : des leviers puissants pour surveiller et protÃ©ger nos ressources naturelles.',
      'Devenir une professionnelle qui allie cartographie, dÃ©veloppement web et intelligence des donnÃ©es pour un avenir plus juste et durable.'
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
    :"Bonjour ! Je suis l'assistant de Mariane. Posez vos questions sur ses compÃ©tences, projets ou formation !";

  /* â”€â”€ TÃ‰MOIGNAGES â”€â”€ */
  set('.comment-form-title', currentLang==='en'?'ðŸ’¬ Leave a comment':'ðŸ’¬ Laisser un commentaire');
  set('.comment-form-sub', currentLang==='en'?'Share your opinion about this portfolio!':'Partagez votre avis sur ce portfolio â€” votre commentaire apparaÃ®tra ici !');
  var csBtn=document.getElementById('comment-submit');
  if(csBtn){var csSpan=csBtn.querySelector('span');if(csSpan)csSpan.textContent=currentLang==='en'?'Post my comment':'Publier mon commentaire';}

  /* â”€â”€ BLOG â”€â”€ */
  document.querySelectorAll('.blog-read-btn').forEach(function(b){b.textContent=currentLang==='en'?'Read â†’':'Lire â†’';});

  /* â”€â”€ WELCOME MESSAGE â”€â”€ */
  var wt=document.getElementById('welcome-text');
  if(wt)wt.textContent=currentLang==='en'
    ?'Welcome to my portfolio â€” Geomatics & Web Development!'
    :'Bienvenue sur mon portfolio â€” GÃ©omatique & DÃ©veloppement Web !';

  /* â”€â”€ RE-RENDU PROJETS & COMPÃ‰TENCES â”€â”€ */
  var af=filterBar&&filterBar.querySelector('.filter-btn.active') ?
    filterBar.querySelector('.filter-btn.active').dataset.filter : 'all';
  var sv=document.getElementById('project-search');
  renderProjects(af, sv?sv.value:'');
  renderSkills();
}

function toggleLanguage(){currentLang=currentLang==='fr'?'en':'fr';try{localStorage.setItem('lang',currentLang);}catch(e){}updateLanguage();}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   12. MACHINE Ã€ Ã‰CRIRE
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
  },{threshold:Array.from({length:21},(_,i)=>i*0.05),rootMargin:'-30% 0px -60% 0px'});
  sections.forEach(s=>obs.observe(s));
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   14. PROJETS â€” RENDU DYNAMIQUE â˜… AVEC RECHERCHE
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

// â˜… Recherche projets
function initProjectSearch(){
  const input=document.getElementById('project-search');if(!input)return;
  input.addEventListener('input',()=>{
    const af=filterBar?.querySelector('.filter-btn.active')?.dataset.filter||'all';
    renderProjects(af,input.value);
  });
}

// â˜… Boutons Imprimer par dÃ©lÃ©gation
function initCardPrintButtons(){
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.card-btn-print');if(!btn)return;
    const project=projects.find(p=>p.id===+btn.dataset.projectId);if(!project)return;
    const win=window.open('','_blank');
    win.document.write(`<html><head><title>${projectTitle(project)}</title>
      <style>body{font-family:sans-serif;padding:32px;color:#111;max-width:700px;margin:auto}
      h1{font-size:22px;color:#1a6b4a}p{line-height:1.7;color:#555}
      .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .tag{background:#e8f5ef;color:#1a6b4a;padding:3px 12px;border-radius:20px;font-size:13px;font-weight:600}
      img{max-width:100%;border-radius:8px;margin-top:16px}</style></head><body>
      <h1>${projectTitle(project)}</h1><p>${projectDesc(project)}</p>
      <div class="tags">${project.technologies.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      ${project.image?`<img src="${project.image}" alt="${projectTitle(project)}"/>`:''}
      </body></html>`);
    win.document.close();win.print();
    showToast(i18n[currentLang].toasts.printed);
  });
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   15. COMPÃ‰TENCES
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
   16. FORMULAIRE â€” VALIDATION COMPLÃˆTE â˜…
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

// â˜… Compteur de caractÃ¨res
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
  var name    = (document.getElementById('contact-name')?.value||'').trim();
  var email   = (document.getElementById('contact-email')?.value||'').trim();
  var message = (document.getElementById('contact-message')?.value||'').trim();
  var subject = (document.getElementById('contact-subject')?.value||'Portfolio Contact');
  var mailtoBody = 'Bonjour Mariane,\n\n' + message + '\n\n---\nNom : ' + name + '\nEmail : ' + email;
  var mailtoLink = 'mailto:marianethiam64@gmail.com'
    + '?subject=' + encodeURIComponent('[Portfolio] ' + subject + ' â€” ' + name)
    + '&body=' + encodeURIComponent(mailtoBody);
  window.location.href = mailtoLink;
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
function launchConfetti(){
  const colors=['#1a6b4a','#c9a84c','#22c55e','#ffffff','#2ed186'];
  for(let i=0;i<80;i++){
    const el=document.createElement('div');
    el.style.cssText=`position:fixed;top:-10px;left:${Math.random()*100}vw;width:${Math.random()*8+4}px;height:${Math.random()*8+4}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'2px'};pointer-events:none;z-index:99999;animation:confettiFall ${Math.random()*2+1.5}s ease-in forwards;animation-delay:${Math.random()*.8}s;`;
    document.body.appendChild(el);setTimeout(()=>el.remove(),3500);
  }
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   26. POURCENTAGE COMPÃ‰TENCES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initSkillPercent(){
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const bar=e.target,level=+bar.dataset.level,meta=bar.closest('.skill-item')?.querySelector('.skill-meta');if(!meta)return;let pct=meta.querySelector('.skill-percent');if(!pct){pct=document.createElement('span');pct.className='skill-percent';meta.appendChild(pct);}let cur=0;const timer=setInterval(()=>{cur+=level/50;if(cur>=level){cur=level;clearInterval(timer);}pct.textContent=Math.floor(cur)+'%';},20);obs.unobserve(bar);});},{threshold:0.3});
  document.querySelectorAll('.skill-fill').forEach(b=>obs.observe(b));
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   27. WIDGETS HERO â€” CITATION TOURNANTE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initHeroWidgets(){
  const quotes=["La gÃ©omatique, c'est l'art de lire la Terre.","Les cartes ne mentent pas â€” elles rÃ©vÃ¨lent ce que les mots ne peuvent pas dire.","Chaque donnÃ©e spatiale raconte une histoire du territoire.","Visualiser le monde pour mieux le comprendre et l'amÃ©liorer.","L'avenir de l'Afrique se construit aussi avec des outils numÃ©riques.","La cartographie est le langage universel de notre planÃ¨te."];
  let qi=0;const el=document.getElementById('rotating-quote');
  if(el){setInterval(()=>{el.style.opacity='0';setTimeout(()=>{qi=(qi+1)%quotes.length;el.textContent=quotes[qi];el.style.opacity='1';},500);},4000);}
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   28. â˜… PHOTO AVATAR â€” RECADRER EN HAUT
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function fixAvatarPosition(){
  // Photo grande (hero-avatar-large)
  const imgLarge=document.querySelector('.avatar-inner-large img');
  if(imgLarge){imgLarge.style.objectFit='cover';imgLarge.style.objectPosition='top center';}
  // Photo petite (hero-avatar classique si prÃ©sente)
  const imgSmall=document.querySelector('.avatar-inner img');
  if(imgSmall){imgSmall.style.objectFit='cover';imgSmall.style.objectPosition='top center';}
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   29. â˜… MODE LECTURE â€” bouton flottant
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   30. â˜… BARRE DE RECHERCHE PROJETS â€” injecter dans le HTML
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function injectProjectSearch(){
  if(document.getElementById('project-search'))return;
  const filterBarEl=document.getElementById('filter-bar');if(!filterBarEl)return;
  const wrap=document.createElement('div');wrap.className='project-search-wrap';
  wrap.innerHTML=`
    <svg class="project-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
    <input type="search" id="project-search" placeholder="${i18n[currentLang].projects.search}" autocomplete="off" aria-label="Rechercher un projet"/>`;
  filterBarEl.parentNode.insertBefore(wrap,filterBarEl);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   31. â˜… COMPTEUR DE CARACTÃˆRES â€” injecter dans le HTML
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function injectCharCounter(){
  if(document.getElementById('char-counter'))return;
  const mf=document.getElementById('contact-message');if(!mf)return;
  const counter=document.createElement('span');
  counter.id='char-counter';
  counter.className='';
  counter.textContent=`0/1000 ${i18n[currentLang].contact.charCount}`;
  mf.parentNode.appendChild(counter);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   32. INITIALISATION GLOBALE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
  injectProjectSearch();      // â˜… Barre recherche
  injectCharCounter();        // â˜… Compteur caractÃ¨res
  injectReadModeBtn();        // â˜… Bouton mode lecture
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
  initDynamicText();
  initProgressBar();
  initShareBtn();
  initLangueBars();
  initSkillPercent();
  initHeroWidgets();
  fixAvatarPosition();        // â˜… Photo recadrÃ©e
  navLinks[0]?.classList.add('active');
  if(footerYear)footerYear.textContent=new Date().getFullYear();

  // â˜… Nouvelles fonctionnalitÃ©s
  initBackToTopPro();
  initCopyEmail();
  initCursorParticles();
  initNavIndicator();
  initQuickSearch();
  enhanceContactForm();


  // RÃ©initialiser compteur visiteurs si demandÃ©
  // localStorage.removeItem('vc_count'); // DÃ©commenter pour remettre Ã  0
}

document.addEventListener('DOMContentLoaded',init);


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON RETOUR EN HAUT AVEC PROGRESSION CIRCULAIRE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… COPIER EMAIL AU CLIC
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
      showToast('ðŸ“‹ Email copiÃ© : ' + email);
      btn.innerHTML = `âœ… CopiÃ© ! <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>`;
      setTimeout(() => {
        btn.innerHTML = `${email} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`;
      }, 2000);
    });
    link.parentNode.replaceChild(btn, link);
  });
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… MODE PRÃ‰SENTATION â€” DÃ‰FILEMENT AUTO SECTION PAR SECTION
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initPresentationMode(){
  let presentationOn = false;
  let presentationTimer = null;
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function injectPresentationBtn(){
    if(document.getElementById('presentation-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'presentation-btn';
    btn.setAttribute('aria-label', 'Mode prÃ©sentation');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('title', 'Mode prÃ©sentation automatique');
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
      showToast('â–¶ï¸ Mode prÃ©sentation activÃ© â€” dÃ©filement auto', 'success', 3000);
      let idx = 0;
      // Aller Ã  la premiÃ¨re section
      scrollToSection(idx);
      presentationTimer = setInterval(() => {
        idx++;
        if(idx >= sections.length){
          // Fin â€” arrÃªter
          clearInterval(presentationTimer);
          presentationOn = false;
          if(btn) btn.setAttribute('aria-pressed', 'false');
          showToast('â¹ï¸ PrÃ©sentation terminÃ©e');
          return;
        }
        scrollToSection(idx);
      }, 5000); // 5 secondes par section
    } else {
      clearInterval(presentationTimer);
      showToast('â¹ï¸ Mode prÃ©sentation arrÃªtÃ©');
    }
  }

  function scrollToSection(idx){
    if(!sections[idx]) return;
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 68;
    window.scrollTo({ top: sections[idx].offsetTop - navH, behavior: 'smooth' });
  }

  injectPresentationBtn();
}




/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… COMPTEUR DE VISITEURS SIMULÃ‰
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initVisitorCounter(){
  const el = document.createElement('div');
  el.id = 'visitor-counter';

  // GÃ©nÃ©rer un nombre simulÃ© rÃ©aliste (entre 1200 et 2500)
  // Compteur repart de 0, s'incrÃ©mente Ã  chaque visite
  const stored = (function(){ try{return localStorage.getItem('vc_count');}catch(e){return null;} })();
  let count = stored ? parseInt(stored) + 1 : 1;
  try{localStorage.setItem('vc_count', count);}catch(e){}
  const formatted = count.toLocaleString('fr-FR');

  el.innerHTML = `<span class="vc-dot"></span><span>ðŸ‘ï¸ <span class="vc-num">${formatted}</span> visiteurs</span>`;
  document.body.appendChild(el);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… TIMER TEMPS PASSÃ‰ SUR LE SITE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON TÃ‰LÃ‰CHARGER EN PDF
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initPdfBtn(){
  const btn = document.createElement('button');
  btn.id = 'pdf-btn';
  btn.setAttribute('aria-label', 'TÃ©lÃ©charger en PDF');
  btn.setAttribute('title', 'TÃ©lÃ©charger le portfolio en PDF');
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <path d="M14 2v6h6M9 13h6M9 17h6M9 9h1"/>
  </svg>`;
  btn.addEventListener('click', () => {
    showToast('ðŸ–¨ï¸ GÃ©nÃ©ration du PDF en coursâ€¦', 'success', 2000);
    setTimeout(() => window.print(), 500);
  });
  document.body.appendChild(btn);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… PARTICULES SUR LE CURSEUR
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initCursorParticles(){
  const colors = ['#1a6b4a','#c9a84c','#22c55e','#2ed186','#e4b84e'];
  let lastX = 0, lastY = 0;

  document.addEventListener('mousemove', (e) => {
    // CrÃ©er particule seulement si le curseur a bougÃ© assez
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… INDICATEUR SECTION ACTUELLE DANS NAVBAR (dÃ©jÃ  gÃ©rÃ© par .active)
   + amÃ©lioration : point clignotant plus visible
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initNavIndicator(){
  // DÃ©jÃ  gÃ©rÃ© par initSectionObserver + CSS .nav-link.active::after
  // On ajoute juste un smooth scroll highlight
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTONS FLOTTANTS PROFESSIONNELS SUPPLÃ‰MENTAIRES
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function initExtraButtons(){

  // â”€â”€ Bouton Scroll vers le bas â”€â”€
  if(!document.getElementById('scroll-down-btn')){
    const btn = document.createElement('button');
    btn.id = 'scroll-down-btn';
    btn.setAttribute('aria-label', 'DÃ©filer vers le bas');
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

  // â”€â”€ Bouton Copier lien â”€â”€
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
      showToast('ðŸ”— Lien copiÃ© dans le presse-papier !');
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M20 6L9 17l-5-5"/></svg>`;
      setTimeout(() => {
        btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`;
      }, 2000);
    });
    document.body.appendChild(btn);
  }

  // â”€â”€ Bouton Haut de page (gauche bas) â”€â”€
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

  // â•â• FORCER BOUTON SURPRISE VISIBLE â•â•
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


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… NOTIFICATION SIGNAL VISITEUR
   Envoie une notification (ou son) quand quelqu'un visite
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initVisitorSignal(){
  // Notification visuelle + sonore simulÃ©e
  const visits = parseInt((function(){try{return localStorage.getItem('vc_count');}catch(e){return null;}})() || '1');

  // CrÃ©er une notification toast spÃ©ciale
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
      <span style="font-size:1.5rem;">ðŸ‘‹</span>
      <div>
        <div style="font-weight:700;color:var(--accent);margin-bottom:2px;">Nouveau visiteur !</div>
        <div style="color:var(--text-secondary);font-size:0.82rem;">Visite nÂ°<strong style="color:var(--accent)">${visits}</strong> â€” Bienvenue sur mon portfolio ðŸ‡¸ðŸ‡³</div>
      </div>
      <button onclick="this.parentElement.remove()" style="margin-left:auto;background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:1rem;padding:2px;">âœ•</button>
    `;
    document.body.appendChild(notif);
    setTimeout(() => { notif.style.transform = 'translateX(0)'; }, 100);
    setTimeout(() => {
      notif.style.transform = 'translateX(120%)';
      setTimeout(() => notif.remove(), 400);
    }, 5000);
  }, 2500);

  // Son supprimÃ© â€” AudioContext nÃ©cessite un geste utilisateur
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BADGE ONLINE â€” indique que la gÃ©omaticienne est en ligne
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BARRE DE RECHERCHE GLOBALE (Ctrl+K)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initQuickSearch(){
  // Raccourci clavier Ctrl+K
  document.addEventListener('keydown', (e) => {
    if((e.ctrlKey || e.metaKey) && e.key === 'k'){
      e.preventDefault();
      const searchInput = document.getElementById('project-search');
      if(searchInput){
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('ðŸ” Rechercher dans les projetsâ€¦', 'success', 2000);
      }
    }
  });
}


/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… PUSH NOTIFICATION VISITEUR
   Demande permission + envoie notification au chargement
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initPushNotification(){
  if(!('Notification' in window)) return;

  // Demander permission si pas encore accordÃ©e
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
  const visits = parseInt((function(){try{return localStorage.getItem('vc_count');}catch(e){return null;}})() || '1');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon aprÃ¨s-midi' : 'Bonsoir';
  const country = Intl.DateTimeFormat().resolvedOptions().timeZone || 'monde';

  try {
    const notif = new Notification('ðŸ‡¸ðŸ‡³ Nouveau visiteur sur votre portfolio !', {
      body: `${greeting} ! Visite nÂ°${visits} â€” fuseau : ${country}`,
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231a6b4a"/><text y=".9em" font-size="65" x="10" font-weight="bold" fill="white">MT</text></svg>',
      badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="%231a6b4a"/></svg>',
      tag: 'visitor-notif',
      requireInteraction: false
    });
    notif.onclick = () => { window.focus(); notif.close(); };
    setTimeout(() => notif.close(), 6000);
  } catch(e) {}
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… DÃ‰TECTION HEURE LOCALE â€” Bonjour/Bonsoir
   Modifie le badge hero selon l'heure
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initTimeGreeting(){
  const hour = new Date().getHours();
  let greeting, emoji;

  if(hour >= 5 && hour < 12){
    greeting = 'Bonjour'; emoji = 'ðŸŒ…';
  } else if(hour >= 12 && hour < 17){
    greeting = 'Bon aprÃ¨s-midi'; emoji = 'â˜€ï¸';
  } else if(hour >= 17 && hour < 21){
    greeting = 'Bonsoir'; emoji = 'ðŸŒ†';
  } else {
    greeting = 'Bonne nuit'; emoji = 'ðŸŒ™';
  }

  // Ajouter salutation sous le badge hero
  const badge = document.querySelector('.hero-badge');
  if(badge){
    const greetEl = document.createElement('span');
    greetEl.style.cssText = `
      display:block; font-size:0.78rem; color:var(--text-muted);
      margin-top:8px; font-style:italic;
    `;
    greetEl.textContent = `${emoji} ${greeting} â€” Il est ${String(hour).padStart(2,'0')}h${String(new Date().getMinutes()).padStart(2,'0')} Ã  ThiÃ¨s`;
    badge.insertAdjacentElement('afterend', greetEl);
  }

  // Toast de bienvenue selon l'heure
  setTimeout(() => {
    showToast(`${emoji} ${greeting} ! Bienvenue sur mon portfolio ðŸ‡¸ðŸ‡³`, 'success', 4000);
  }, 2000);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… CARTE MONDE VISITEURS (via ipapi.co â€” gratuit)
   Affiche pays et drapeau du visiteur
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function initVisitorMap(){
  fetch('https://ipapi.co/json/')
    .then(r => r.json())
    .then(data => {
      const country = data.country_name || 'Monde';
      const city    = data.city || '';
      const flag    = data.country_code
        ? String.fromCodePoint(...[...data.country_code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65))
        : 'ðŸŒ';

      // Mettre Ã  jour le compteur visiteurs
      const vc = document.getElementById('visitor-counter');
      if(vc){
        const num = vc.querySelector('.vc-num');
        if(num){
          vc.innerHTML = `
            <span class="vc-dot"></span>
            <span>${flag} <span class="vc-num">${num ? num.textContent : ''}</span> visiteurs Â· ${city || country}</span>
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
      mapBadge.innerHTML = `<span style="font-size:1rem;">${flag}</span> <span>Vous Ãªtes Ã  <strong style="color:var(--accent)">${city || country}</strong></span>`;
      document.body.appendChild(mapBadge);

      // DisparaÃ®t aprÃ¨s 8 secondes
      setTimeout(() => {
        mapBadge.style.opacity = '0';
        mapBadge.style.transition = 'opacity 0.5s';
        setTimeout(() => mapBadge.remove(), 500);
      }, 8000);
    })
    .catch(() => {}); // Silencieux si API indisponible
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… BOUTON RECOMMANDER LE PORTFOLIO
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
  btn.textContent = 'â­';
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
        <div style="font-size:2.5rem;margin-bottom:12px;">â­</div>
        <h3 style="font-size:1.3rem;font-weight:800;color:var(--accent);margin-bottom:8px;">Recommander ce portfolio</h3>
        <p style="color:var(--text-secondary);font-size:0.95rem;margin-bottom:24px;">
          Vous avez aimÃ© ce portfolio ? Partagez-le avec vos contacts !
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button onclick="navigator.clipboard.writeText(window.location.href);this.textContent='âœ… CopiÃ© !'" 
            style="background:var(--accent);color:#fff;border:none;border-radius:50px;padding:10px 20px;font-weight:600;cursor:pointer;font-size:0.9rem;">
            ðŸ”— Copier le lien
          </button>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(window.location.href) 
            target="_blank"
            style="background:#0077b5;color:#fff;border-radius:50px;padding:10px 20px;font-weight:600;font-size:0.9rem;text-decoration:none;">
            ðŸ’¼ LinkedIn
          </a>
          <a href="https://wa.me/?text=DÃ©couvrez le portfolio de Mariane Thiam : "+encodeURIComponent(window.location.href)
            target="_blank"
            style="background:#25d366;color:#fff;border-radius:50px;padding:10px 20px;font-weight:600;font-size:0.9rem;text-decoration:none;">
            ðŸ“± WhatsApp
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





/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   NOTIFICATION EMAIL + FORMULAIRE AMELIORE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function initEmailNotification(){
  if(sessionStorage.getItem('notif_sent')) return;
  sessionStorage.setItem('notif_sent', '1');

  fetch('https://ipapi.co/json/')
    .then(function(r){ return r.json(); })
    .then(function(geo){
      var country = geo.country_name || 'Inconnu';
      var city    = geo.city || 'Inconnue';
      var visits  = (function(){try{return localStorage.getItem('vc_count');}catch(e){return null;}})() || '1';
      var time    = new Date().toLocaleString('fr-FR');

  // console.log('Visiteur: ' + city + ', ' + country + ' - Visite nÂ°' + visits + ' - ' + time);

      // Pour activer l'email rÃ©el: configurez EmailJS sur emailjs.com
      // et dÃ©commentez le code dans le README
    })
    .catch(function(){
      // toast visiteur dÃ©sactivÃ©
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
    label.textContent = currentLang==='en' ? 'Subject of your message' : 'Sujet de votre message';
    label.style.cssText = 'display:block;font-size:0.96rem;font-weight:600;color:var(--text-secondary);margin-bottom:8px;';
    subjectDiv.appendChild(label);

    var chipsWrap = document.createElement('div');
    chipsWrap.className = 'form-subject-wrap';
    var subjects = currentLang==='en' ? [
      {val:'Collaboration', label:'ðŸ¤ Collaboration'},
      {val:'Stage', label:'ðŸŽ“ Internship / Job'},
      {val:'Projet SIG', label:'ðŸ—ºï¸ GIS Project'},
      {val:'Dev Web', label:'ðŸ’» Web Dev'},
      {val:'Autre', label:'ðŸ’¬ Other'}
    ] : [
      {val:'Collaboration', label:'ðŸ¤ Collaboration'},
      {val:'Stage', label:'ðŸŽ“ Stage / Emploi'},
      {val:'Projet SIG', label:'ðŸ—ºï¸ Projet SIG'},
      {val:'Dev Web', label:'ðŸ’» Dev Web'},
      {val:'Autre', label:'ðŸ’¬ Autre'}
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

  // Ã‰toiles de satisfaction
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
    var ratingLabels = ['','Pas convaincu','Correct','Bien','TrÃ¨s bien','Excellent !'];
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
        star.textContent = 'â­';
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




/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   â˜… CONFETTIS AUTOMATIQUES Ã€ L'OUVERTURE DU SITE
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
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
    showToast('ðŸŽ‰ Bienvenue sur le portfolio de Mariane Thiam ! ðŸ‡¸ðŸ‡³', 'success', 4000);

  }, 1800); // AprÃ¨s le loader
}

