import type { Messages } from './fr.ts';
import { site } from '../../data/site.ts';

const name = site.name.ar;

const ar: Messages & { projects: Record<'count_zero' | 'count_two' | 'count_few' | 'count_many', string> } = {
  tagline: 'فضاءات صُممت من أجل الضوء.',
  discipline: 'العمارة والتصميم الداخلي — الرباط',
  nav: { home: 'الرئيسية', projects: 'المشاريع', studio: 'الاستوديو', contact: 'اتصل بنا', menu: 'القائمة', open: 'فتح القائمة', close: 'إغلاق القائمة', main: 'التنقل الرئيسي', skip: 'الانتقال إلى المحتوى' },
  common: { language: 'اللغة', loading: 'جارٍ التحميل', concept: 'تصور', newTab: '(نافذة جديدة)', whatsapp: 'راسلنا على واتساب', whatsappMessage: `السلام عليكم ${name}، أود مناقشة مشروع.`, illustrative: 'صور توضيحية، وليست من إنجازات المكتب.', credits: 'حقوق الصور' },
  categories: { all: 'الكل', house: 'المنازل', apartment: 'الشقق', office: 'المكاتب', riad: 'الرياضات' },
  home: {
    seoTitle: 'مهندس معماري بالرباط',
    seoDescription: `${name}، مكتب للعمارة والتصميم الداخلي بالرباط: فيلات وشقق وترميم الرياضات والتصور ثلاثي الأبعاد وتتبع الأشغال.`,
    intro: `يصمم ${name} المنازل والفضاءات الداخلية بالرباط. ننطلق من المكان وطريقة عيشكم والضوء لنرسم عمارة هادئة ومستدامة ومتجذرة في المغرب.`,
    introLink: 'مقاربتنا',
    explore: 'عرض المشاريع',
    featured: 'مشاريع تصورية',
    all: 'كل المشاريع',
    services: 'ماذا نقدّم',
    process: 'أربع مراحل وخيط واحد',
    scroll: 'مرّر',
  },
  cta: { title: 'لنبدأ بحديث.', text: 'أرض في الهرهورة، شقة في أكدال، رياض للترميم: حدثونا عنه.', button: 'ناقشوا مشروعكم' },
  projects: { seoTitle: 'المشاريع', seoDescription: `دراسات تصورية ل${name} بالرباط: فيلا وشقة ومنزل ومكاتب ورياض.`, title: 'المشاريع', intro: 'دراسات تصورية تبين طريقة اشتغالنا.', filter: 'تصفية المشاريع', count_zero: 'لا مشاريع', count_one: 'مشروع واحد', count_two: 'مشروعان', count_few: '{{count}} مشاريع', count_many: '{{count}} مشروعاً', count_other: '{{count}} مشروع' },
  project: { district: 'المكان', surface: 'المساحة التقريبية', scope: 'المهمة', type: 'النوع', squareMetres: 'م²', gallery: 'معرض الصور', next: 'المشروع التالي', back: 'كل المشاريع', enlarge: 'تكبير: {{alt}}', disclaimer: 'مشروع تصوري: دراسة افتراضية مرفقة بصور للأجواء، وليست إنجازاً فعلياً.' },
  lightbox: { label: 'عارض الصور', close: 'إغلاق', previous: 'الصورة السابقة', next: 'الصورة التالية', counter: '{{current}} من {{total}}' },
  studio: { seoTitle: 'الاستوديو', seoDescription: `فلسفة ومنهجية ${name} للعمارة والتصميم الداخلي بالرباط.`, title: 'الاستوديو', intro: 'من النور نبدأ.', statement: 'نبحث عن عمارة لا ترفع صوتها: نسب متوازنة، ومواد يزيدها الزمن جمالاً، وغرف يطيب المكوث فيها.', approach: 'مقاربتنا' },
  contact: {
    seoTitle: 'اتصل بنا', seoDescription: `تواصلوا مع ${name}، مهندس معماري بالرباط، بخصوص فيلا أو شقة أو رياض أو مكتب.`, title: 'حدثونا عن مشروعكم', intro: 'تكفي بعض المعلومات لإعداد جواب أولي.',
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف', optional: 'اختياري', projectType: 'نوع المشروع', choose: 'اختر…', surface: 'المساحة (م²)', budget: 'الميزانية (درهم)', message: 'رسالتكم', messageHint: 'المكان والحاجيات والآجال…',
    types: { villa: 'فيلا', apartment: 'شقة', interior: 'تصميم داخلي', riad: 'ترميم رياض', visualization: 'تصور ثلاثي الأبعاد', supervision: 'تتبع الأشغال', other: 'آخر' },
    sendWhatsapp: 'إرسال عبر واتساب', sendEmail: 'إرسال بالبريد الإلكتروني',
    openedWhatsapp: 'سيفتح واتساب والرسالة جاهزة. يبقى عليكم إرسالها.',
    openedEmail: 'سيفتح برنامج البريد والرسالة جاهزة. يبقى عليكم إرسالها.',
    subject: 'طلب مشروع — {{type}}',
    details: 'معلومات الاتصال', city: 'المدينة', cityName: 'الرباط، المغرب', mapTitle: 'خريطة الرباط',
  },
  errors: { required: 'هذا الحقل إلزامي.', name: 'أدخلوا اسمكم (حرفان على الأقل).', email: 'عنوان البريد الإلكتروني غير صحيح.', phone: 'رقم الهاتف غير صحيح.', number: 'أدخلوا عدداً موجباً.', message: 'صفوا مشروعكم في 20 حرفاً على الأقل.', tooLong: 'النص طويل جداً.' },
  credits: { seoDescription: 'أصحاب الصور التوضيحية ورخصها.', title: 'حقوق الصور', intro: 'صور توضيحية برخص حرة، تم قصها وتعديل ألوانها نحو الدفء. وهي ليست من إنجازات المكتب.', by: 'تصوير' },
  notFound: { seoTitle: 'الصفحة غير موجودة', title: 'هذا الباب لا يقود إلى أي مكان.', text: 'العنوان غير صحيح أو أن الصفحة نُقلت.', home: 'العودة إلى الرئيسية' },
  footer: { navigation: 'التنقل', contact: 'الاتصال', rights: 'جميع الحقوق محفوظة.' },
};

export default ar;
