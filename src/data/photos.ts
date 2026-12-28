import manifest from './photos.json';
import type { Localized, PhotoId } from './types.ts';

/** Alt texts describe what is visible: they never present a photo as the studio's work. */
export const alts: Record<PhotoId, Localized> = {
  hero: { fr: 'Cour d’un riad à Fès avec fontaine et arcades sculptées', ar: 'فناء رياض بفاس به نافورة وأقواس منقوشة', en: 'Riad courtyard in Fez with a fountain and carved arches' },
  'riad-court': { fr: 'Patio de riad à galeries et boiseries', ar: 'فناء رياض بأروقة وأعمال خشبية', en: 'Riad patio with galleries and woodwork' },
  'riad-fountain': { fr: 'Cour intérieure de riad vue depuis la galerie', ar: 'الفناء الداخلي لرياض كما يظهر من الرواق', en: 'Riad courtyard seen from the gallery' },
  zellige: { fr: 'Détail d’un panneau de zellige circulaire', ar: 'تفصيل من لوحة زليج دائرية', en: 'Detail of a circular zellige panel' },
  'riad-door': { fr: 'Porte en bois entre deux colonnes à la kasbah des Oudayas', ar: 'باب خشبي بين عمودين بقصبة الأوداية', en: 'Wooden door between two columns at the Oudayas kasbah' },
  oudayas: { fr: 'Remparts de la kasbah des Oudayas à Rabat', ar: 'أسوار قصبة الأوداية بالرباط', en: 'Ramparts of the Oudayas kasbah in Rabat' },
  'medina-door': { fr: 'Porte bleue à encadrement de pierre aux Oudayas', ar: 'باب أزرق بإطار حجري بالأوداية', en: 'Blue door with a stone frame in the Oudayas' },
  arches: { fr: 'Façade claire rythmée de portes en arc', ar: 'واجهة فاتحة تتوالى فيها أبواب مقوسة', en: 'Pale facade with a rhythm of arched doors' },
  render: { fr: 'Image 3D d’une villa contemporaine avec piscine', ar: 'صورة ثلاثية الأبعاد لفيلا معاصرة بمسبح', en: '3D render of a contemporary villa with a pool' },
  'coast-house': { fr: 'Maison blanche, piscine, palmiers et escalier hélicoïdal', ar: 'منزل أبيض ومسبح ونخيل ودرج حلزوني', en: 'White house with pool, palms and a spiral stair' },
  'coast-pool': { fr: 'Terrasse et piscine devant une maison blanche', ar: 'شرفة ومسبح أمام منزل أبيض', en: 'Terrace and pool in front of a white house' },
  'villa-terrace': { fr: 'Terrasse et bassin d’une villa moderne', ar: 'شرفة وحوض ماء لفيلا حديثة', en: 'Terrace and pool of a modern villa' },
  'living-window': { fr: 'Séjour face à une grande baie ouverte sur les arbres', ar: 'غرفة جلوس أمام نافذة كبيرة تطل على الأشجار', en: 'Living room facing a large window onto trees' },
  dining: { fr: 'Salle à manger avec grande table en bois', ar: 'غرفة طعام بطاولة خشبية كبيرة', en: 'Dining room with a large wooden table' },
  'living-warm': { fr: 'Séjour clair avec meuble mural en bois', ar: 'غرفة جلوس مضيئة بخزانة حائط خشبية', en: 'Bright living room with a wooden wall unit' },
  'double-height': { fr: 'Séjour en double hauteur baigné de lumière', ar: 'غرفة جلوس بارتفاع مزدوج يغمرها الضوء', en: 'Double-height living room full of light' },
  salon: { fr: 'Coin salon devant des rideaux clairs', ar: 'ركن جلوس أمام ستائر فاتحة', en: 'Seating area in front of pale curtains' },
  table: { fr: 'Table basse en bois et feuillage', ar: 'طاولة خشبية منخفضة وأوراق نباتية', en: 'Wooden side table with foliage' },
  'office-meeting': { fr: 'Petite salle de réunion lumineuse', ar: 'قاعة اجتماعات صغيرة ومضيئة', en: 'Small, bright meeting room' },
  'office-desk': { fr: 'Bureau simple face à une fenêtre', ar: 'مكتب بسيط أمام نافذة', en: 'Simple desk by a window' },
  site: { fr: 'Contrôle sur chantier, document à la main', ar: 'مراقبة في الورش مع تدوين الملاحظات', en: 'Site inspection with a checklist' },
};

export const photos = manifest;
export const photoUrl = (id: PhotoId, width: number) => `/images/${id}-${width}.webp`;
