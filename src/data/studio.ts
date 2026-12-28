import type { Localized, PhotoId } from './types.ts';

export const approach: { title: Localized; text: Localized; photo: PhotoId }[] = [
  {
    title: { fr: 'La lumière comme matière', ar: 'الضوء بوصفه مادة', en: 'Light as a material' },
    text: {
      fr: 'Avant de dessiner des murs, nous observons la course du soleil. Elle décide de l’orientation, de la taille des ouvertures et de la place des ombres.',
      ar: 'قبل رسم الجدران نتتبع مسار الشمس، فهو الذي يحدد التوجيه وحجم الفتحات ومواضع الظل.',
      en: 'Before drawing walls we follow the path of the sun. It decides orientation, the size of openings and where shade falls.',
    },
    photo: 'double-height',
  },
  {
    title: { fr: 'Un héritage vivant', ar: 'إرث حي', en: 'A living heritage' },
    text: {
      fr: 'Le patio, la chaux, le zellige et le bois sculpté ne sont pas des décors. Ce sont des réponses au climat et à l’intimité, que nous réinterprétons avec retenue.',
      ar: 'الفناء والجير والزليج والخشب المنقوش ليست مجرد زينة، بل أجوبة على المناخ والخصوصية نعيد قراءتها باعتدال.',
      en: 'Patio, lime, zellige and carved wood are not decoration. They answer climate and privacy, and we reinterpret them with restraint.',
    },
    photo: 'arches',
  },
  {
    title: { fr: 'La justesse sur le chantier', ar: 'الدقة في الورش', en: 'Care on site' },
    text: {
      fr: 'Un dessin ne vaut que bien construit. Nous détaillons, chiffrons et suivons les travaux pour que le résultat reste fidèle à l’intention.',
      ar: 'لا قيمة للتصميم إلا بحسن تنفيذه، لذلك نفصّل ونقدّر التكلفة ونتتبع الأشغال ليبقى الإنجاز وفياً للفكرة.',
      en: 'A drawing is only as good as its building. We detail, cost and follow the works so the result stays true to the idea.',
    },
    photo: 'site',
  },
];
