import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'language';

export type Language = 'es' | 'en';

const translations = {
  es: {
    'nav.home': 'Inicio',
    'nav.projects': 'Proyectos',
    'nav.about': 'Sobre Mí',
    'nav.contact': 'Contacto',
    'lang.spanish': 'Español',
    'lang.english': 'Inglés',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'theme.switchToLight': 'Cambiar a modo claro',
    'theme.switchToDark': 'Cambiar a modo oscuro',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'footer.role': 'Desarrollador Full-Stack',
    'footer.rights': 'Todos los derechos reservados.',
    'home.hero.available': 'Disponible para nuevos proyectos',
    'home.hero.title.start': 'Ingeniero',
    'home.hero.title.data': 'Full-Stack',
    'home.hero.title.middle': '· Datos &',
    'home.hero.title.solutions': 'IA Aplicada',
    'home.hero.description':
      'Diseño y llevo a producción plataformas multi-tenant, APIs de alta disponibilidad y visualizaciones en tiempo real. Experiencia en producto sanitario (OcularIA / VIGIA), banca (BBVA) y ERP (CONTPAQi) con Python, FastAPI, Java, TypeScript y PostgreSQL.',

    'home.hero.viewProjects': 'Ver Proyectos',
    'home.hero.contact': 'Contactar',
    'home.about.photoAlt': 'Foto de Jose Gellida',
    'home.about.title': 'Sobre Mí',
    'home.about.description':
      'Ingeniero de software full-stack y estudiante de 2.º año de Ciencia de Datos en la Universidad Europea. Actualmente diseño y mantengo OcularIA / VIGIA, una plataforma clínica multi-tenant con FastAPI, Next.js y PostgreSQL, y he desarrollado Via3D para visualizar Cercanías Madrid en 3D en tiempo real. Antes trabajé en BBVA (vía Abai Group), CONTPAQi y MW Consultores.',
    'home.about.metric1Label': 'Trayectoria',
    'home.about.metric2Label': 'Experiencia',
    'home.about.experience': 'Años en ingeniería y datos',
    'home.about.roles': 'Etapas profesionales',
    'home.about.more': 'Ver más',
    'home.tech.title': 'Tecnologías',
    'home.tech.subtitle': 'Stack principal en producción',
    'home.tech.description.start': 'Herramientas con las que ',
    'home.tech.description.highlight1': 'construyo y despliego',
    'home.tech.description.middle': ' sistemas reales en ',
    'home.tech.description.highlight2': 'backend, frontend y datos',
    'home.tech.description.end': ':',
    'home.tech.category.frontend': 'Frontend',
    'home.tech.category.backend': 'Backend',
    'home.tech.category.tools': 'Herramientas',
    'home.tech.category.learning': 'Especializándome',
    'home.projects.title': 'Proyectos',
    'home.projects.subtitle': 'Una selección rápida',
    'home.projects.description': 'Explora algunos proyectos destacados y luego entra a verlos todos.',
    'home.projects.viewAll': 'Ver todos',
    'home.cta.title': '¿Hablamos?',
    'home.cta.description': 'Abierto a oportunidades en ingeniería full-stack, backend, datos o IA aplicada.',
    'home.cta.button': 'Contactar',
    'about.header.title': 'Sobre Mí',
    'about.header.subtitle': 'Conoce más sobre mi trayectoria y experiencia profesional',
    'about.story.title': 'Mi Historia',
    'about.story.who': '¿Quién soy?',

    'about.experience.title': 'Experiencia',
    'about.education.title': 'Formación',
    'about.courses': 'Asignaturas clave',
    'about.skills.title': 'Skills',

    'contact.header.title': 'Contacto',
    'contact.header.subtitle': '¿Tienes un proyecto en mente? ¡Hablemos!',
    'contact.section.title': 'Ponte en Contacto',
    'contact.info.title': 'Información de Contacto',
    'contact.info.phone': 'Teléfono',
    'contact.form.title': 'Envíame un Mensaje',
    'contact.form.success': '¡Mensaje enviado correctamente! Te responderé pronto.',
    'contact.form.name': 'Nombre *',
    'contact.form.email': 'Email *',
    'contact.form.mobile': 'Móvil *',
    'contact.form.message': 'Mensaje *',
    'contact.form.placeholder.name': 'Tu nombre',
    'contact.form.placeholder.email': 'tu@email.com',
    'contact.form.placeholder.mobile': 'tu móvil',
    'contact.form.placeholder.message': 'Cuéntame sobre tu proyecto...',
    'contact.form.button.send': 'Enviar Mensaje',
    'contact.form.button.sending': 'Enviando...',
    'contact.form.error.config': 'El formulario no está configurado. Define VITE_WEB3FORMS_ACCESS_KEY antes de desplegar.',
    'contact.form.error.required': 'Por favor completa todos los campos',
    'contact.form.error.submit': 'Error al enviar el mensaje. Por favor, intenta de nuevo.',
    'contact.form.error.api': 'Error al enviar el mensaje',
    'contact.form.subject': 'Nuevo mensaje de {{name}} desde Portfolio',
  },
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'lang.spanish': 'Spanish',
    'lang.english': 'English',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.switchToLight': 'Switch to light mode',
    'theme.switchToDark': 'Switch to dark mode',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'footer.role': 'Full-Stack Developer',
    'footer.rights': 'All rights reserved.',
    'home.hero.available': 'Available for new projects',
    'home.hero.title.start': 'Full-Stack',
    'home.hero.title.data': 'Software Engineer',
    'home.hero.title.middle': '· Data &',
    'home.hero.title.solutions': 'Applied AI',
    'home.hero.description':
      'I design and ship multi-tenant platforms, high-availability APIs and real-time visualisations. Experience across healthcare (OcularIA / VIGIA), banking (BBVA) and ERP (CONTPAQi) with Python, FastAPI, Java, TypeScript and PostgreSQL.',

    'home.hero.viewProjects': 'View Projects',
    'home.hero.contact': 'Contact',
    'home.about.photoAlt': 'Photo of Jose Gellida',
    'home.about.title': 'About Me',
    'home.about.description':
      'Full-stack software engineer and second-year Data Science student at Universidad Europea. I currently design and maintain OcularIA / VIGIA, a multi-tenant clinical platform built with FastAPI, Next.js and PostgreSQL, and built Via3D to visualise Madrid commuter trains in 3D in real time. Previously at BBVA (via Abai Group), CONTPAQi and MW Consultores.',
    'home.about.metric1Label': 'Track record',
    'home.about.metric2Label': 'Experience',
    'home.about.experience': 'Years in engineering & data',
    'home.about.roles': 'Professional roles',
    'home.about.more': 'See more',
    'home.tech.title': 'Technologies',
    'home.tech.subtitle': 'Production stack',
    'home.tech.description.start': 'Tools I use to ',
    'home.tech.description.highlight1': 'build and ship',
    'home.tech.description.middle': ' real systems across ',
    'home.tech.description.highlight2': 'backend, frontend and data',
    'home.tech.description.end': ':',
    'home.tech.category.frontend': 'Frontend',
    'home.tech.category.backend': 'Backend',
    'home.tech.category.tools': 'Tools',
    'home.tech.category.learning': 'Specializing',
    'home.projects.title': 'Projects',
    'home.projects.subtitle': 'A quick selection',
    'home.projects.description': 'Explore some featured projects and then dive into all of them.',
    'home.projects.viewAll': 'View all',
    'home.cta.title': 'Let’s talk',
    'home.cta.description': 'Open to opportunities in full-stack engineering, backend, data or applied AI.',
    'home.cta.button': 'Get in touch',
    'about.header.title': 'About Me',
    'about.header.subtitle': 'Learn more about my journey and professional experience',
    'about.story.title': 'My Story',
    'about.story.who': 'Who am I?',

    'about.experience.title': 'Experience',
    'about.education.title': 'Education',
    'about.courses': 'Key courses',
    'about.skills.title': 'Skills',

    'contact.header.title': 'Contact',
    'contact.header.subtitle': 'Do you have a project in mind? Let us talk!',
    'contact.section.title': 'Get in Touch',
    'contact.info.title': 'Contact Information',
    'contact.info.phone': 'Phone',
    'contact.form.title': 'Send me a Message',
    'contact.form.success': 'Message sent successfully! I will get back to you soon.',
    'contact.form.name': 'Name *',
    'contact.form.email': 'Email *',
    'contact.form.mobile': 'Mobile *',
    'contact.form.message': 'Message *',
    'contact.form.placeholder.name': 'Your name',
    'contact.form.placeholder.email': 'you@email.com',
    'contact.form.placeholder.mobile': 'your mobile',
    'contact.form.placeholder.message': 'Tell me about your project...',
    'contact.form.button.send': 'Send Message',
    'contact.form.button.sending': 'Sending...',
    'contact.form.error.config': 'The form is not configured. Define VITE_WEB3FORMS_ACCESS_KEY before deploying.',
    'contact.form.error.required': 'Please complete all fields',
    'contact.form.error.submit': 'Error sending the message. Please try again.',
    'contact.form.error.api': 'Error sending message',
    'contact.form.subject': 'New message from {{name}} from Portfolio',
  },
} as const;

type TranslationKey = keyof (typeof translations)['es'];

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';

  try {
    const storedLanguage = localStorage.getItem(STORAGE_KEY);
    if (storedLanguage === 'es' || storedLanguage === 'en') {
      return storedLanguage;
    }
  } catch {
    // ignore
  }

  return 'es';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  }, []);

  const t = useCallback(
    (key: TranslationKey) => {
      return translations[language][key];
    },
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, toggleLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
