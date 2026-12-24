export type Locale = 'en' | 'ar';

export type RouteId =
  | 'home'
  | 'about'
  | 'connect'
  | 'compute'
  | 'secure'
  | 'industries'
  | 'quality-safety'
  | 'contact'
  | 'not-found';

export type ServiceId = 'connect' | 'compute' | 'secure';

export interface NavServiceItem {
  id: ServiceId;
  path: string;
  label: string;
  shortTitle: string;
  siteTags: string;
  accentToken: 'sky' | 'indigo' | 'violet';
  summary: string;
}

export interface DisciplineGroup {
  code: string;
  title: string;
  items: string[];
  note?: string;
}

export interface IndustryEntry {
  id: string;
  index: string;
  title: string;
  services: ServiceId[];
  scopes: string[];
  photoTodo: string;
}

export interface LifecycleStep {
  index: string;
  id: string;
  label: string;
  summary: string;
}

export interface SiteContent {
  meta: {
    siteName: string;
    domain: string;
    tagline: string;
    profilePdfUrl: string;
    phoneDisplay: string;
    phoneHref: string;
    extension: string;
    email: string;
    address: string;
    cityCountry: string;
    logoTodoDark: string;
    logoTodoLight: string;
  };
  nav: {
    services: string;
    about: string;
    industries: string;
    qualitySafety: string;
    contact: string;
    discussProject: string;
    downloadProfile: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
    breadcrumbHome: string;
    languageToggleLabel: string;
  };
  servicesMenu: NavServiceItem[];
  home: {
    hero: {
      eyebrow: string;
      headlinePrefix: string;
      headlineAccent: string;
      subhead: string;
      primaryCta: string;
      secondaryCta: string;
    };
    capabilitiesHeading: string;
    capabilitiesSub: string;
    lifecycleHeading: string;
    lifecycleSteps: LifecycleStep[];
    whyHeading: string;
    whyLead: string;
    whyPoints: { index: string; title: string }[];
    outcomeLabel: string;
    outcomes: string[];
    whoHeading: string;
    whoLead: string;
    audiences: { index: string; label: string }[];
    contactBandHeading: string;
    contactBandSub: string;
  };
  about: {
    title: string;
    lead: string;
    body: string;
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: string;
    valuesTitle: string;
    values: { index: string; title: string; statement: string }[];
    todos: string[];
  };
  connect: {
    title: string;
    eyebrow: string;
    lead: string;
    disciplines: DisciplineGroup[];
    fiberHeading: string;
    fiberSteps: { step: string; label: string; detail: string }[];
    flowHeading: string;
    flowSteps: { step: string; label: string; detail: string }[];
    photoTodo: string;
  };
  compute: {
    title: string;
    eyebrow: string;
    lead: string;
    line: string;
    disciplines: DisciplineGroup[];
    aiHeading: string;
    aiQualifier: string;
    aiItems: string[];
    rackUnits: {
      id: string;
      units: string;
      label: string;
      detail: string;
      tag: string;
    }[];
    photoTodo: string;
  };
  secure: {
    title: string;
    eyebrow: string;
    lead: string;
    disciplines: DisciplineGroup[];
    layersHeading: string;
    layers: {
      id: string;
      index: string;
      name: string;
      tag: string;
      items: string[];
    }[];
    photoTodo: string;
  };
  industries: {
    title: string;
    lead: string;
    filterAll: string;
    entries: IndustryEntry[];
  };
  qualitySafety: {
    title: string;
    line: string;
    lead: string;
    qualityTitle: string;
    qualityItems: string[];
    ehsTitle: string;
    ehsItems: string[];
    certTodo: string;
  };
  contact: {
    title: string;
    lead: string;
    officeHeading: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    profileLabel: string;
    form: {
      name: string;
      company: string;
      email: string;
      phone: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      errorFallback: string;
    };
  };
  footer: {
    servicesHeading: string;
    companyHeading: string;
    officeHeading: string;
    profileLink: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    backHome: string;
  };
  todos: {
    title: string;
    items: string[];
  };
}
