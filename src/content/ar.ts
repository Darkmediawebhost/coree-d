import { enContent } from './en';
import type { SiteContent } from './types';

// RTL-ready structural translation mirror. Full Arabic copy review is tracked in TODOs.
export const arContent: SiteContent = {
  ...enContent,
  meta: {
    ...enContent.meta,
    tagline: 'CONNECT. COMPUTE. SECURE.',
    cityCountry: 'الخبر، المملكة العربية السعودية',
    logoTodoDark: 'TODO: استبدال بالشعار الرسمي الأبيض SVG لـ CORE-D',
    logoTodoLight: 'TODO: استبدال بالشعار الرسمي الأسود SVG لـ CORE-D',
  },
  nav: {
    services: 'الخدمات',
    about: 'عن الشركة',
    industries: 'القطاعات',
    qualitySafety: 'الجودة والسلامة',
    contact: 'تواصل معنا',
    discussProject: 'ناقش مشروعك',
    downloadProfile: 'تحميل الملف التعريفي',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    breadcrumbHome: 'الرئيسية',
    languageToggleLabel: 'English',
  },
  servicesMenu: [
    {
      ...enContent.servicesMenu[0],
      label: 'Connect — الربط',
      shortTitle: 'البنية التحتية للاتصال الرقمي',
      summary: 'الشبكات الخارجية والداخلية، الكوابل المهيكلة، وخدمات الألياف البصرية.',
    },
    {
      ...enContent.servicesMenu[1],
      label: 'Compute — الحوسبة',
      shortTitle: 'البنية التحتية لمراكز البيانات',
      summary: 'تجهيز المساحات البيضاء، التمديدات، تركيب الخزائن، وجاهزية الكثافة العالية.',
    },
    {
      ...enContent.servicesMenu[2],
      label: 'Secure — الأمن',
      shortTitle: 'البنية التحتية للأمن المادي',
      summary: 'المراقبة بالكاميرات، التحكم بالدخول، حماية المحيط، وكشف التسلل.',
    },
  ],
  home: {
    ...enContent.home,
    hero: {
      eyebrow: 'CONNECT. COMPUTE. SECURE.',
      headlinePrefix: 'بناء البنية التحتية',
      headlineAccent: 'الرقمية.',
      subhead: 'ننفذ الأنظمة المادية التي تمكّن المؤسسات من الاتصال والحوسبة والعمل بأمان.',
      primaryCta: 'ناقش مشروعك',
      secondaryCta: 'تحميل الملف التعريفي',
    },
    capabilitiesHeading: 'شريك واحد، ثلاث قدرات.',
    lifecycleHeading: 'دورة التنفيذ',
    whyHeading: 'لماذا CORE-D',
    outcomeLabel: 'النتيجة',
    whoHeading: 'الجهات التي نعمل معها',
    contactBandHeading: 'شراكة نحو مستقبل أكثر ذكاءً وأماناً واتصالاً.',
    contactBandSub: 'الخبر، المملكة العربية السعودية · +966 13 811 1150 (تحويلة 1152)',
  },
  about: {
    ...enContent.about,
    title: 'عن CORE-D',
    visionTitle: 'الرؤية',
    missionTitle: 'الرسالة',
    valuesTitle: 'القيم',
  },
  industries: {
    ...enContent.industries,
    title: 'القطاعات',
    filterAll: 'جميع القطاعات',
  },
  qualitySafety: {
    ...enContent.qualitySafety,
    title: 'الجودة والسلامة',
    qualityTitle: 'الجودة',
    ehsTitle: 'الصحة والسلامة والبيئة',
  },
  contact: {
    ...enContent.contact,
    title: 'ناقش مشروعك',
    officeHeading: 'المكتب والتواصل المباشر',
  },
  footer: {
    servicesHeading: 'القدرات',
    companyHeading: 'الشركة',
    officeHeading: 'مقر الخبر',
    profileLink: 'الملف التعريفي (PDF)',
    rights: 'CORE-D. جميع الحقوق محفوظة.',
  },
  notFound: {
    code: '404',
    title: 'الصفحة غير موجودة',
    body: 'هذا المسار غير متاح. يمكنك العودة إلى الصفحة الرئيسية أو اختيار إحدى الخدمات.',
    backHome: 'العودة للرئيسية',
  },
};
