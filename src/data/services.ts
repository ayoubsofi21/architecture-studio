import type { Localized, PhotoId } from './types.ts';

export const services: { id: string; title: Localized; text: Localized; photo: PhotoId }[] = [
  {
    id: 'villas',
    title: { fr: 'Villas', ar: 'الفيلات', en: 'Villas' },
    text: { fr: 'De l’implantation sur le terrain aux plans d’exécution.', ar: 'من تموضع المبنى على الأرض إلى تصاميم التنفيذ.', en: 'From siting on the plot to construction drawings.' },
    photo: 'villa-terrace',
  },
  {
    id: 'apartments',
    title: { fr: 'Appartements', ar: 'الشقق', en: 'Apartments' },
    text: { fr: 'Redistribuer les pièces et gagner en lumière.', ar: 'إعادة توزيع الغرف وكسب المزيد من الضوء.', en: 'A better layout and more daylight.' },
    photo: 'living-warm',
  },
  {
    id: 'interiors',
    title: { fr: 'Architecture d’intérieur', ar: 'التصميم الداخلي', en: 'Interior design' },
    text: { fr: 'Matières, éclairage et mobilier sur mesure.', ar: 'المواد والإضاءة والأثاث المفصَّل.', en: 'Materials, lighting and made-to-measure furniture.' },
    photo: 'dining',
  },
  {
    id: 'riads',
    title: { fr: 'Rénovation de riads', ar: 'ترميم الرياضات', en: 'Riad renovation' },
    text: { fr: 'Restaurer avec respect, adapter à la vie d’aujourd’hui.', ar: 'ترميم يحترم الأصل ويلائم عيش اليوم.', en: 'Careful restoration, adapted to life today.' },
    photo: 'riad-fountain',
  },
  {
    id: '3d',
    title: { fr: 'Visualisation 3D', ar: 'التصور ثلاثي الأبعاد', en: '3D visualization' },
    text: { fr: 'Voir et ajuster le projet avant le premier coup de pioche.', ar: 'رؤية المشروع وتعديله قبل انطلاق الأشغال.', en: 'See and adjust the project before work starts.' },
    photo: 'render',
  },
  {
    id: 'supervision',
    title: { fr: 'Suivi de chantier', ar: 'تتبع الأشغال', en: 'Site supervision' },
    text: { fr: 'Visites, coordination des entreprises et réception.', ar: 'الزيارات وتنسيق المقاولين واستلام الأشغال.', en: 'Visits, contractor coordination and handover.' },
    photo: 'site',
  },
];

export const process: { title: Localized; text: Localized }[] = [
  {
    title: { fr: 'Écouter', ar: 'الإنصات', en: 'Listen' },
    text: { fr: 'Votre mode de vie, le lieu, le budget et le calendrier.', ar: 'أسلوب عيشكم والمكان والميزانية والجدول الزمني.', en: 'Your way of living, the site, budget and timing.' },
  },
  {
    title: { fr: 'Esquisser', ar: 'الرسم الأولي', en: 'Sketch' },
    text: { fr: 'Des intentions claires, en plans et en volumes.', ar: 'أفكار واضحة في تصاميم وأحجام.', en: 'Clear ideas, in plans and volumes.' },
  },
  {
    title: { fr: 'Préciser', ar: 'التدقيق', en: 'Develop' },
    text: { fr: 'Matériaux, visuels 3D, estimation et autorisations.', ar: 'المواد والصور ثلاثية الأبعاد وتقدير التكلفة والتراخيص.', en: 'Materials, 3D views, estimate and permits.' },
  },
  {
    title: { fr: 'Construire', ar: 'البناء', en: 'Build' },
    text: { fr: 'Un chantier suivi jusqu’à la remise des clés.', ar: 'تتبع الورش حتى تسليم المفاتيح.', en: 'The site followed through to handover.' },
  },
];
