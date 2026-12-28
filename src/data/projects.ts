/**
 * Concept projects: invented studies, not built work and not real clients.
 * Photos are illustrative (see CREDITS.md).
 */
import type { Category, Project } from './types.ts';

export const categories: Category[] = ['house', 'apartment', 'office', 'riad'];

export const projects: Project[] = [
  {
    slug: 'villa-souissi',
    title: { fr: 'Villa à Souissi', ar: 'فيلا في السويسي', en: 'Villa in Souissi' },
    category: 'house',
    district: { fr: 'Souissi, Rabat', ar: 'السويسي، الرباط', en: 'Souissi, Rabat' },
    surface: 450,
    scope: { fr: 'Architecture, intérieur, visualisation 3D', ar: 'العمارة والتصميم الداخلي والتصور ثلاثي الأبعاد', en: 'Architecture, interiors, 3D visualization' },
    summary: { fr: 'Des volumes horizontaux tournés vers le jardin.', ar: 'أحجام أفقية منفتحة على الحديقة.', en: 'Horizontal volumes turned towards the garden.' },
    description: [
      {
        fr: 'Étude de concept : la maison se ferme sur la rue et s’ouvre largement au sud, sur la terrasse et le bassin. De profonds débords protègent les pièces de vie du soleil d’été.',
        ar: 'دراسة تصورية: ينغلق المنزل على الشارع وينفتح جنوباً على الشرفة والحوض. وتحمي بروزات عميقة فضاءات المعيشة من شمس الصيف.',
        en: 'Concept study: the house closes to the street and opens wide to the south, onto terrace and pool. Deep overhangs shade the living spaces in summer.',
      },
      {
        fr: 'À l’intérieur, une palette courte : enduit ivoire, bois et pierre, pour laisser la lumière dessiner les espaces.',
        ar: 'في الداخل، مواد قليلة: طلاء عاجي وخشب وحجر، لتترك للضوء رسم الفضاءات.',
        en: 'Inside, a short palette of ivory render, wood and stone lets light shape the rooms.',
      },
    ],
    cover: 'render',
    gallery: ['render', 'villa-terrace', 'living-window', 'dining'],
  },
  {
    slug: 'appartement-agdal',
    title: { fr: 'Appartement à l’Agdal', ar: 'شقة في أكدال', en: 'Apartment in Agdal' },
    category: 'apartment',
    district: { fr: 'Agdal, Rabat', ar: 'أكدال، الرباط', en: 'Agdal, Rabat' },
    surface: 140,
    scope: { fr: 'Architecture d’intérieur', ar: 'التصميم الداخلي', en: 'Interior design' },
    summary: { fr: 'Une seule grande pièce à vivre, claire et calme.', ar: 'فضاء معيشة واحد واسع ومضيء وهادئ.', en: 'One generous, calm and bright living space.' },
    description: [
      {
        fr: 'Étude de concept : la cloison entre cuisine et séjour disparaît, un meuble mural continu réunit rangements et bibliothèque.',
        ar: 'دراسة تصورية: يُزال الحاجز بين المطبخ وغرفة الجلوس، وتجمع خزانة حائط ممتدة بين التخزين والمكتبة.',
        en: 'Concept study: the wall between kitchen and living room goes, and one continuous unit holds storage and books.',
      },
      {
        fr: 'Des rideaux légers filtrent la lumière, des sols clairs la prolongent jusqu’au fond du plan.',
        ar: 'ترشح ستائر خفيفة الضوء، وتمدّه أرضيات فاتحة إلى عمق الشقة.',
        en: 'Light curtains filter the sun and pale floors carry it to the back of the plan.',
      },
    ],
    cover: 'living-warm',
    gallery: ['living-warm', 'salon', 'double-height', 'table'],
  },
  {
    slug: 'maison-harhoura',
    title: { fr: 'Maison à Harhoura', ar: 'منزل في الهرهورة', en: 'House in Harhoura' },
    category: 'house',
    district: { fr: 'Harhoura, côte de Rabat-Témara', ar: 'الهرهورة، ساحل الرباط تمارة', en: 'Harhoura, Rabat–Témara coast' },
    surface: 280,
    scope: { fr: 'Architecture et suivi de chantier', ar: 'العمارة وتتبع الأشغال', en: 'Architecture and site supervision' },
    summary: { fr: 'Une maison blanche pensée pour le dehors.', ar: 'منزل أبيض مصمم للعيش في الهواء الطلق.', en: 'A white house made for living outdoors.' },
    description: [
      {
        fr: 'Étude de concept : les chambres se répartissent à l’étage, le séjour se prolonge de plain-pied vers la terrasse. Un escalier extérieur mène au toit.',
        ar: 'دراسة تصورية: تتوزع غرف النوم في الطابق العلوي، ويمتد فضاء الجلوس إلى الشرفة على المستوى نفسه، ويقود درج خارجي إلى السطح.',
        en: 'Concept study: bedrooms sit upstairs while the living room runs level onto the terrace. An outside stair leads to the roof.',
      },
      {
        fr: 'Près de l’océan, le choix des menuiseries et des enduits tient compte du sel et de l’humidité.',
        ar: 'بالقرب من المحيط، تراعي اختيارات النوافذ والطلاء أثر الملوحة والرطوبة.',
        en: 'Close to the ocean, joinery and render are chosen with salt and humidity in mind.',
      },
    ],
    cover: 'coast-house',
    gallery: ['coast-house', 'coast-pool', 'double-height', 'table'],
  },
  {
    slug: 'bureaux-hay-riad',
    title: { fr: 'Bureaux à Hay Riad', ar: 'مكاتب في حي الرياض', en: 'Office in Hay Riad' },
    category: 'office',
    district: { fr: 'Hay Riad, Rabat', ar: 'حي الرياض، الرباط', en: 'Hay Riad, Rabat' },
    surface: 320,
    scope: { fr: 'Aménagement intérieur et suivi', ar: 'التهيئة الداخلية وتتبع الأشغال', en: 'Fit-out and supervision' },
    summary: { fr: 'Des postes de travail sobres, près de la lumière.', ar: 'فضاءات عمل بسيطة وقريبة من الضوء.', en: 'Quiet workplaces close to daylight.' },
    description: [
      {
        fr: 'Étude de concept : les postes se placent le long des fenêtres, les salles de réunion et les rangements occupent le centre du plateau.',
        ar: 'دراسة تصورية: توضع المكاتب على طول النوافذ، وتشغل قاعات الاجتماع والتخزين وسط الطابق.',
        en: 'Concept study: desks line the windows while meeting rooms and storage take the middle of the floor.',
      },
    ],
    cover: 'office-meeting',
    gallery: ['office-meeting', 'office-desk', 'salon'],
  },
  {
    slug: 'riad-medina',
    title: { fr: 'Riad dans la médina', ar: 'رياض بالمدينة العتيقة', en: 'Riad in the medina' },
    category: 'riad',
    district: { fr: 'Médina de Rabat', ar: 'المدينة العتيقة بالرباط', en: 'Rabat medina' },
    surface: 260,
    scope: { fr: 'Rénovation et suivi de chantier', ar: 'الترميم وتتبع الأشغال', en: 'Renovation and site supervision' },
    summary: { fr: 'Rendre au patio son rôle de cœur de la maison.', ar: 'إعادة الفناء إلى دوره كقلب للدار.', en: 'Giving the patio back its place at the heart of the house.' },
    description: [
      {
        fr: 'Étude de concept : relevé et diagnostic de la structure, reprise des enduits à la chaux, restauration des boiseries et du zellige.',
        ar: 'دراسة تصورية: رفع معماري وتشخيص للبنية، وتجديد الطلاء بالجير، وترميم الأعمال الخشبية والزليج.',
        en: 'Concept study: survey and assessment of the structure, new lime plaster, restoration of woodwork and zellige.',
      },
      {
        fr: 'Les pièces d’eau et les réseaux sont refaits discrètement, sans rompre l’ordonnance de la cour.',
        ar: 'تُجدَّد المرافق الصحية والشبكات بتكتم دون الإخلال بنظام الفناء.',
        en: 'Bathrooms and services are renewed discreetly, without disturbing the order of the courtyard.',
      },
    ],
    cover: 'riad-fountain',
    gallery: ['riad-fountain', 'riad-door', 'riad-court', 'zellige'],
  },
];
