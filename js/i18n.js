// 7-Language Dictionary (matching likeit.cat: CA, ES, EN, FR, DE, IT, PT) + Crisp Inline SVG Flags

window.PORTFOLIO_LANGUAGES = [
  {
    code: 'ca',
    label: 'Català',
    short: 'CA',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="19" fill="#FCDD09"/><rect y="2.11" width="28" height="2.11" fill="#DA121A"/><rect y="6.33" width="28" height="2.11" fill="#DA121A"/><rect y="10.55" width="28" height="2.11" fill="#DA121A"/><rect y="14.77" width="28" height="2.11" fill="#DA121A"/></svg>`
  },
  {
    code: 'es',
    label: 'Español',
    short: 'ES',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="19" fill="#AA151B"/><rect y="4.75" width="28" height="9.5" fill="#F1BF00"/></svg>`
  },
  {
    code: 'en',
    label: 'English',
    short: 'EN',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="19" fill="#012169"/><path d="M0 0L28 19M28 0L0 19" stroke="#FFF" stroke-width="3.4"/><path d="M0 0L28 19M28 0L0 19" stroke="#C8102E" stroke-width="1.8"/><path d="M14 0V19M0 9.5H28" stroke="#FFF" stroke-width="5.2"/><path d="M14 0V19M0 9.5H28" stroke="#C8102E" stroke-width="3"/></svg>`
  },
  {
    code: 'fr',
    label: 'Français',
    short: 'FR',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="9.34" height="19" fill="#002395"/><rect x="9.33" width="9.34" height="19" fill="#FFF"/><rect x="18.66" width="9.34" height="19" fill="#ED2939"/></svg>`
  },
  {
    code: 'de',
    label: 'Deutsch',
    short: 'DE',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="6.34" fill="#111"/><rect y="6.33" width="28" height="6.34" fill="#DD0000"/><rect y="12.66" width="28" height="6.34" fill="#FFCE00"/></svg>`
  },
  {
    code: 'it',
    label: 'Italiano',
    short: 'IT',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="9.34" height="19" fill="#009246"/><rect x="9.33" width="9.34" height="19" fill="#FFF"/><rect x="18.66" width="9.34" height="19" fill="#CE2B37"/></svg>`
  },
  {
    code: 'pt',
    label: 'Português',
    short: 'PT',
    flagSvg: `<svg viewBox="0 0 28 19" xmlns="http://www.w3.org/2000/svg"><rect width="11.2" height="19" fill="#006600"/><rect x="11.2" width="16.8" height="19" fill="#FF0000"/><circle cx="11.2" cy="9.5" r="3.6" fill="#FFCC00"/></svg>`
  }
];

window.I18N = {
  ca: {
    nav: { home: 'INICI', about: 'QUI SÓC', projects: 'PROJECTES', skills: 'CAPACITATS', experience: 'TRAJECTÒRIA', contact: 'CONTACTE', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'EXPLORAR PROJECTES',
      ctaLinkedin: 'PERFIL LINKEDIN',
      scrollCue: 'SCROLL'
    },
    portals: {
      about: 'QUI SÓC · VISIÓ IA',
      projects: 'PROJECTES EN MOVIMENT',
      skills: 'CAPACITATS & STACK',
      experience: 'EXPERIÈNCIA & FORMACIÓ',
      scrollHint: 'Fes scroll per entrar-hi'
    },
    about: { kickerAccent: 'QUI SÓC', kickerRest: 'EL PERFIL' },
    projects: {
      headingLight: 'EXPLORA',
      headingAccent: 'PROJECTES & APPS',
      subtitle: 'Webs, aplicacions d\'IA, automatitzacions i idees en producció — cada targeta dotada de moviment viu.',
      motionLive: 'MOVIMENT ACTIU',
      motionPaused: 'PAUSAT',
      manageBtn: '+ AFEGIR / EDITAR',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'OBRIR PROJECTE',
      exploreCard: 'Explorar'
    },
    cap: {
      whatIDoLight: 'QUÈ',
      whatIDoAccent: 'FAIG',
      skillsLight: 'LES MEVES',
      skillsAccent: 'APTITUDS',
      techLight: 'TECNOLOGIES QUE',
      techAccent: 'UTILITZO',
      factsLight: 'DADES CLAU',
      factsAccent: 'SOBRE MI'
    },
    exp: {
      workLight: 'EXPERIÈNCIA',
      workAccent: 'PROFESSIONAL',
      eduLight: 'FORMACIÓ',
      eduAccent: 'ACADÈMICA',
      langsLight: 'IDIOMES',
      langsAccent: 'DOMINATS'
    },
    contact: {
      heading: 'Parlem del teu proper projecte, idea o automatització.',
      sub: 'Connectem per transformar processos complexos en programari intel·ligent, productes web i solucions d\'IA d\'alt impacte.'
    },
    footer: { adminLink: 'Mode Administrador' },
    admin: {
      title: 'Editor del Portafoli',
      save: 'DESAR CANVIS',
      editThis: 'EDITAR COM A ADMIN',
      tabProjects: 'Projectes',
      tabHero: 'Hero & Perfil',
      tabSkills: 'Skills & Stack',
      tabExp: 'Experiència',
      tabDesign: 'Xarxes & Estil',
      export: 'Exportar JSON',
      import: 'Importar JSON',
      reset: 'Restaurar per defecte',
      savedToast: 'Canvis desats correctament!',
      resetToast: 'Configuració restaurada per defecte.'
    }
  },
  es: {
    nav: { home: 'INICIO', about: 'SOBRE MÍ', projects: 'PROYECTOS', skills: 'CAPACIDADES', experience: 'TRAYECTORIA', contact: 'CONTACTO', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'EXPLORAR PROYECTOS',
      ctaLinkedin: 'PERFIL LINKEDIN',
      scrollCue: 'SCROLL'
    },
    portals: {
      about: 'SOBRE MÍ · VISIÓN IA',
      projects: 'PROYECTOS EN MOVIMIENTO',
      skills: 'CAPACIDADES Y STACK',
      experience: 'EXPERIENCIA Y FORMACIÓN',
      scrollHint: 'Haz scroll para entrar'
    },
    about: { kickerAccent: 'SOBRE MÍ', kickerRest: 'EL PERFIL' },
    projects: {
      headingLight: 'EXPLORA',
      headingAccent: 'PROYECTOS Y APPS',
      subtitle: 'Webs, aplicaciones de IA, automatizaciones e ideas en producción — cada tarjeta con movimiento en vivo.',
      motionLive: 'MOVIMIENTO ACTIVO',
      motionPaused: 'EN PAUSA',
      manageBtn: '+ AÑADIR / EDITAR',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'ABRIR PROYECTO',
      exploreCard: 'Explorar'
    },
    cap: {
      whatIDoLight: 'QUÉ',
      whatIDoAccent: 'HAGO',
      skillsLight: 'MIS',
      skillsAccent: 'HABILIDADES',
      techLight: 'TECNOLOGÍAS QUE',
      techAccent: 'USO',
      factsLight: 'DATOS CLAVE',
      factsAccent: 'SOBRE MÍ'
    },
    exp: {
      workLight: 'EXPERIENCIA',
      workAccent: 'PROFESIONAL',
      eduLight: 'FORMACIÓN',
      eduAccent: 'ACADÉMICA',
      langsLight: 'IDIOMAS',
      langsAccent: 'DOMINADOS'
    },
    contact: {
      heading: 'Hablemos de tu próximo proyecto, idea o automatización.',
      sub: 'Conectemos para transformar procesos complejos en software inteligente, productos web y soluciones de IA de alto impacto.'
    },
    footer: { adminLink: 'Modo Administrador' },
    admin: {
      title: 'Editor del Portafolio',
      save: 'GUARDAR CAMBIOS',
      editThis: 'EDITAR COMO ADMIN',
      tabProjects: 'Proyectos',
      tabHero: 'Hero y Perfil',
      tabSkills: 'Skills y Stack',
      tabExp: 'Experiencia',
      tabDesign: 'Redes y Estilo',
      export: 'Exportar JSON',
      import: 'Importar JSON',
      reset: 'Restaurar por defecto',
      savedToast: '¡Cambios guardados correctamente!',
      resetToast: 'Configuración restaurada por defecto.'
    }
  },
  en: {
    nav: { home: 'HOME', about: 'ABOUT', projects: 'PROJECTS', skills: 'CAPABILITIES', experience: 'EXPERIENCE', contact: 'CONTACT', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'EXPLORE PROJECTS',
      ctaLinkedin: 'LINKEDIN PROFILE',
      scrollCue: 'SCROLL'
    },
    portals: {
      about: 'ABOUT · AI VISION',
      projects: 'PROJECTS IN MOTION',
      skills: 'CAPABILITIES & STACK',
      experience: 'EXPERIENCE & EDUCATION',
      scrollHint: 'Scroll to enter'
    },
    about: { kickerAccent: 'ABOUT', kickerRest: 'THE PROFILE' },
    projects: {
      headingLight: 'EXPLORE',
      headingAccent: 'PROJECTS & APPS',
      subtitle: 'Web platforms, applied AI apps, automations and live concepts — every showcase card alive with motion.',
      motionLive: 'LIVE MOTION',
      motionPaused: 'PAUSED',
      manageBtn: '+ ADD / EDIT',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'LAUNCH PROJECT',
      exploreCard: 'Explore'
    },
    cap: {
      whatIDoLight: 'WHAT I',
      whatIDoAccent: 'DO',
      skillsLight: 'MY',
      skillsAccent: 'SKILLS',
      techLight: 'TECHNOLOGIES I',
      techAccent: 'USE',
      factsLight: 'SOME FACTS',
      factsAccent: 'ABOUT ME'
    },
    exp: {
      workLight: 'PROFESSIONAL',
      workAccent: 'EXPERIENCE',
      eduLight: 'ACADEMIC',
      eduAccent: 'EDUCATION',
      langsLight: 'SPOKEN',
      langsAccent: 'LANGUAGES'
    },
    contact: {
      heading: 'Let’s build your next product, idea or automation.',
      sub: 'Always open to collaborating on high-velocity web platforms, local & multi-model AI engineering, and radical process automation.'
    },
    footer: { adminLink: 'Admin Mode' },
    admin: {
      title: 'Portfolio Studio',
      save: 'SAVE CHANGES',
      editThis: 'EDIT AS ADMIN',
      tabProjects: 'Projects',
      tabHero: 'Hero & Bio',
      tabSkills: 'Skills & Stack',
      tabExp: 'Experience',
      tabDesign: 'Socials & Look',
      export: 'Export JSON',
      import: 'Import JSON',
      reset: 'Reset Defaults',
      savedToast: 'Changes saved successfully!',
      resetToast: 'Defaults restored.'
    }
  },
  fr: {
    nav: { home: 'ACCUEIL', about: 'À PROPOS', projects: 'PROJETS', skills: 'COMPÉTENCES', experience: 'PARCOURS', contact: 'CONTACT', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'EXPLORER LES PROJETS',
      ctaLinkedin: 'PROFIL LINKEDIN',
      scrollCue: 'DÉFILER'
    },
    portals: {
      about: 'À PROPOS · VISION IA',
      projects: 'PROJETS EN MOUVEMENT',
      skills: 'CAPACITÉS & STACK',
      experience: 'EXPÉRIENCE & FORMATION',
      scrollHint: 'Faites défiler pour entrer'
    },
    about: { kickerAccent: 'À PROPOS', kickerRest: 'LE PROFIL' },
    projects: {
      headingLight: 'EXPLORER',
      headingAccent: 'PROJETS & APPS',
      subtitle: 'Sites web, applications d\'IA, automatisations et idées en production — chaque carte animée en temps réel.',
      motionLive: 'MOUVEMENT ACTIF',
      motionPaused: 'EN PAUSE',
      manageBtn: '+ AJOUTER / ÉDITER',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'OUVRIR LE PROJET',
      exploreCard: 'Explorer'
    },
    cap: {
      whatIDoLight: 'CE QUE JE',
      whatIDoAccent: 'FAIS',
      skillsLight: 'MES',
      skillsAccent: 'COMPÉTENCES',
      techLight: 'TECHNOLOGIES',
      techAccent: 'UTILISÉES',
      factsLight: 'CHIFFRES',
      factsAccent: 'CLÉS'
    },
    exp: {
      workLight: 'EXPÉRIENCE',
      workAccent: 'PROFESSIONNELLE',
      eduLight: 'FORMATION',
      eduAccent: 'ACADÉMIQUE',
      langsLight: 'LANGUES',
      langsAccent: 'PARLÉES'
    },
    contact: {
      heading: 'Parlons de votre prochain projet, idée ou automatisation.',
      sub: 'Disponible pour collaborer sur des plateformes web, l\'IA appliquée et l\'automatisation à fort impact.'
    },
    footer: { adminLink: 'Mode Administrateur' },
    admin: {
      title: 'Éditeur du Portfolio',
      save: 'ENREGISTRER',
      editThis: 'ÉDITER EN ADMIN',
      tabProjects: 'Projets',
      tabHero: 'Hero & Profil',
      tabSkills: 'Skills & Stack',
      tabExp: 'Expérience',
      tabDesign: 'Réseaux & Style',
      export: 'Exporter JSON',
      import: 'Importer JSON',
      reset: 'Réinitialiser',
      savedToast: 'Modifications enregistrées !',
      resetToast: 'Valeurs par défaut restaurées.'
    }
  },
  de: {
    nav: { home: 'START', about: 'ÜBER MICH', projects: 'PROJEKTE', skills: 'FÄHIGKEITEN', experience: 'LAUFBAHN', contact: 'KONTAKT', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'PROJEKTE ENTDECKEN',
      ctaLinkedin: 'LINKEDIN-PROFIL',
      scrollCue: 'SCROLLEN'
    },
    portals: {
      about: 'ÜBER MICH · KI-VISION',
      projects: 'PROJEKTE IN BEWEGUNG',
      skills: 'KOMPETENZEN & STACK',
      experience: 'ERFAHRUNG & BILDUNG',
      scrollHint: 'Zum Eintreten scrollen'
    },
    about: { kickerAccent: 'ÜBER MICH', kickerRest: 'DAS PROFIL' },
    projects: {
      headingLight: 'ENTDECKE',
      headingAccent: 'PROJEKTE & APPS',
      subtitle: 'Webplattformen, KI-Anwendungen, Automatisierungen und Live-Ideen — jede Karte in lebendiger Bewegung.',
      motionLive: 'LIVE-BEWEGUNG',
      motionPaused: 'PAUSIERT',
      manageBtn: '+ BEARBEITEN',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'PROJEKT ÖFFNEN',
      exploreCard: 'Entdecken'
    },
    cap: {
      whatIDoLight: 'WAS ICH',
      whatIDoAccent: 'TUE',
      skillsLight: 'MEINE',
      skillsAccent: 'SKILLS',
      techLight: 'GENUTZTE',
      techAccent: 'TECHNOLOGIEN',
      factsLight: 'FAKTEN',
      factsAccent: 'ÜBER MICH'
    },
    exp: {
      workLight: 'BERUFS',
      workAccent: 'ERFAHRUNG',
      eduLight: 'AUSBILDUNG',
      eduAccent: '& STUDIUM',
      langsLight: 'SPRACHEN',
      langsAccent: 'KENNTNISSE'
    },
    contact: {
      heading: 'Sprechen wir über Ihr nächstes Projekt oder Ihre Automatisierung.',
      sub: 'Offen für Web-Engineering, angewandte KI-Systeme und kompromisslose Prozessautomatisierung.'
    },
    footer: { adminLink: 'Admin-Modus' },
    admin: {
      title: 'Portfolio-Editor',
      save: 'SPEICHERN',
      editThis: 'ALS ADMIN BEARBEITEN',
      tabProjects: 'Projekte',
      tabHero: 'Hero & Profil',
      tabSkills: 'Skills & Stack',
      tabExp: 'Erfahrung',
      tabDesign: 'Social & Stil',
      export: 'JSON Export',
      import: 'JSON Import',
      reset: 'Zurücksetzen',
      savedToast: 'Änderungen gespeichert!',
      resetToast: 'Standardwerte wiederhergestellt.'
    }
  },
  it: {
    nav: { home: 'HOME', about: 'CHI SONO', projects: 'PROGETTI', skills: 'COMPETENZE', experience: 'PERCORSO', contact: 'CONTATTO', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'ESPLORA PROGETTI',
      ctaLinkedin: 'PROFILO LINKEDIN',
      scrollCue: 'SCORRI'
    },
    portals: {
      about: 'CHI SONO · VISIONE IA',
      projects: 'PROGETTI IN MOVIMENTO',
      skills: 'CAPACITÀ & STACK',
      experience: 'ESPERIENZA & FORMAZIONE',
      scrollHint: 'Scorri per entrare'
    },
    about: { kickerAccent: 'CHI SONO', kickerRest: 'IL PROFILO' },
    projects: {
      headingLight: 'ESPLORA',
      headingAccent: 'PROGETTI & APP',
      subtitle: 'Piattaforme web, app di IA, automazioni e idee in produzione — ogni scheda animata dal vivo.',
      motionLive: 'MOVIMENTO ATTIVO',
      motionPaused: 'IN PAUSA',
      manageBtn: '+ AGGIUNGI / MODIFICA',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'APRI PROGETTO',
      exploreCard: 'Esplora'
    },
    cap: {
      whatIDoLight: 'COSA',
      whatIDoAccent: 'FACCIO',
      skillsLight: 'LE MIE',
      skillsAccent: 'COMPETENZE',
      techLight: 'TECNOLOGIE',
      techAccent: 'UTILIZZATE',
      factsLight: 'DATI CHIAVE',
      factsAccent: 'SU DI ME'
    },
    exp: {
      workLight: 'ESPERIENZA',
      workAccent: 'PROFESSIONALE',
      eduLight: 'FORMAZIONE',
      eduAccent: 'ACCADEMICA',
      langsLight: 'LINGUE',
      langsAccent: 'PARLATE'
    },
    contact: {
      heading: 'Parliamo del tuo prossimo progetto, idea o automazione.',
      sub: 'Connettiamoci per trasformare processi complessi in software intelligente e soluzioni IA ad alto impatto.'
    },
    footer: { adminLink: 'Modalità Admin' },
    admin: {
      title: 'Editor Portfolio',
      save: 'SALVA MODIFICHE',
      editThis: 'MODIFICA COME ADMIN',
      tabProjects: 'Progetti',
      tabHero: 'Hero & Profilo',
      tabSkills: 'Skills & Stack',
      tabExp: 'Esperienza',
      tabDesign: 'Social & Stile',
      export: 'Esporta JSON',
      import: 'Importa JSON',
      reset: 'Ripristina predefiniti',
      savedToast: 'Modifiche salvate!',
      resetToast: 'Impostazioni ripristinate.'
    }
  },
  pt: {
    nav: { home: 'INÍCIO', about: 'SOBRE MIM', projects: 'PROJETOS', skills: 'COMPETÊNCIAS', experience: 'PERCURSO', contact: 'CONTATO', admin: 'ADMIN' },
    hero: {
      ctaProjects: 'EXPLORAR PROJETOS',
      ctaLinkedin: 'PERFIL LINKEDIN',
      scrollCue: 'ROLAR'
    },
    portals: {
      about: 'SOBRE MIM · VISÃO IA',
      projects: 'PROJETOS EM MOVIMENTO',
      skills: 'CAPACIDADES & STACK',
      experience: 'EXPERIÊNCIA & FORMAÇÃO',
      scrollHint: 'Role para entrar'
    },
    about: { kickerAccent: 'SOBRE MIM', kickerRest: 'O PERFIL' },
    projects: {
      headingLight: 'EXPLORA',
      headingAccent: 'PROJETOS & APPS',
      subtitle: 'Plataformas web, aplicações de IA, automações e ideias em produção — cada cartão com movimento vivo.',
      motionLive: 'MOVIMENTO ATIVO',
      motionPaused: 'PAUSADO',
      manageBtn: '+ ADICIONAR / EDITAR',
      tagline: 'FOLLOW THE AUTOMATION',
      openLive: 'ABRIR PROJETO',
      exploreCard: 'Explorar'
    },
    cap: {
      whatIDoLight: 'O QUE',
      whatIDoAccent: 'FAÇO',
      skillsLight: 'AS MINHAS',
      skillsAccent: 'COMPETÊNCIAS',
      techLight: 'TECNOLOGIAS QUE',
      techAccent: 'USO',
      factsLight: 'FACTOS CHAVE',
      factsAccent: 'SOBRE MIM'
    },
    exp: {
      workLight: 'EXPERIÊNCIA',
      workAccent: 'PROFISSIONAL',
      eduLight: 'FORMAÇÃO',
      eduAccent: 'ACADÉMICA',
      langsLight: 'IDIOMAS',
      langsAccent: 'DOMINADOS'
    },
    contact: {
      heading: 'Vamos falar do teu próximo projeto, ideia ou automação.',
      sub: 'Vamos conectar para transformar processos complexos em software inteligente e soluções de IA de alto impacto.'
    },
    footer: { adminLink: 'Modo Administrador' },
    admin: {
      title: 'Editor do Portfólio',
      save: 'GUARDAR ALTERAÇÕES',
      editThis: 'EDITAR COMO ADMIN',
      tabProjects: 'Projetos',
      tabHero: 'Hero & Perfil',
      tabSkills: 'Skills & Stack',
      tabExp: 'Experiência',
      tabDesign: 'Redes & Estilo',
      export: 'Exportar JSON',
      import: 'Importar JSON',
      reset: 'Repor predefinições',
      savedToast: 'Alterações guardadas!',
      resetToast: 'Predefinições repostas.'
    }
  }
};
