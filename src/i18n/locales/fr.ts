import { site } from '../../data/site.ts';

const name = site.name.fr;

const fr = {
  tagline: 'Des espaces pensés pour la lumière.',
  discipline: 'Architecture & architecture d’intérieur — Rabat',
  nav: { home: 'Accueil', projects: 'Projets', studio: 'Studio', contact: 'Contact', menu: 'Menu', open: 'Ouvrir le menu', close: 'Fermer le menu', main: 'Navigation principale', skip: 'Aller au contenu' },
  common: { language: 'Langue', loading: 'Chargement', concept: 'Concept', newTab: '(nouvel onglet)', whatsapp: 'Écrire sur WhatsApp', whatsappMessage: `Bonjour ${name}, je souhaite discuter d’un projet.`, illustrative: 'Photos d’illustration : elles ne montrent pas des réalisations du studio.', credits: 'Crédits photos' },
  categories: { all: 'Tous', house: 'Maisons', apartment: 'Appartements', office: 'Bureaux', riad: 'Riads' },
  home: {
    seoTitle: 'Architecte à Rabat',
    seoDescription: `${name}, studio d’architecture et d’intérieur à Rabat : villas, appartements, rénovation de riads, visualisation 3D et suivi de chantier.`,
    intro: `${name} conçoit des maisons et des intérieurs à Rabat. Nous partons du lieu, de vos usages et de la lumière pour dessiner une architecture calme, durable et ancrée au Maroc.`,
    introLink: 'Notre approche',
    explore: 'Voir les projets',
    featured: 'Projets concept',
    all: 'Tous les projets',
    services: 'Ce que nous faisons',
    process: 'Quatre temps, un fil',
    scroll: 'Défiler',
  },
  cta: { title: 'Commençons par une conversation.', text: 'Un terrain à Harhoura, un appartement à l’Agdal, un riad à restaurer : racontez-nous.', button: 'Parler de votre projet' },
  projects: { seoTitle: 'Projets', seoDescription: `Études de concept de ${name} à Rabat : villa, appartement, maison, bureaux et riad.`, title: 'Projets', intro: 'Des études de concept qui montrent notre manière de travailler.', filter: 'Filtrer les projets', count_one: '{{count}} projet', count_other: '{{count}} projets' },
  project: { district: 'Lieu', surface: 'Surface indicative', scope: 'Mission', type: 'Type', squareMetres: 'm²', gallery: 'Galerie', next: 'Projet suivant', back: 'Tous les projets', enlarge: 'Agrandir : {{alt}}', disclaimer: 'Projet concept : étude fictive illustrée par des photos d’ambiance, non une réalisation.' },
  lightbox: { label: 'Visionneuse d’images', close: 'Fermer', previous: 'Image précédente', next: 'Image suivante', counter: '{{current}} sur {{total}}' },
  studio: { seoTitle: 'Studio', seoDescription: `La philosophie et la méthode de ${name}, architecture et intérieur à Rabat.`, title: 'Le studio', intro: 'La lumière. C’est notre point de départ.', statement: 'Nous cherchons une architecture qui ne crie pas : des proportions justes, des matières qui vieillissent bien et des pièces où l’on a envie de rester.', approach: 'Notre approche' },
  contact: {
    seoTitle: 'Contact', seoDescription: `Contactez ${name}, architecte à Rabat, pour votre villa, appartement, riad ou bureau.`, title: 'Parlez-nous de votre projet', intro: 'Quelques repères suffisent pour préparer une première réponse.',
    name: 'Nom complet', email: 'E-mail', phone: 'Téléphone', optional: 'facultatif', projectType: 'Type de projet', choose: 'Choisir…', surface: 'Surface (m²)', budget: 'Budget (MAD)', message: 'Votre message', messageHint: 'Lieu, besoins, délais…',
    types: { villa: 'Villa', apartment: 'Appartement', interior: 'Architecture d’intérieur', riad: 'Rénovation de riad', visualization: 'Visualisation 3D', supervision: 'Suivi de chantier', other: 'Autre' },
    sendWhatsapp: 'Envoyer via WhatsApp', sendEmail: 'Envoyer par e-mail',
    openedWhatsapp: 'WhatsApp doit s’ouvrir avec le message prérempli. Il reste à l’envoyer.',
    openedEmail: 'Votre messagerie doit s’ouvrir avec le message prérempli. Il reste à l’envoyer.',
    subject: 'Demande de projet — {{type}}',
    details: 'Coordonnées', city: 'Ville', cityName: 'Rabat, Maroc', mapTitle: 'Carte de Rabat',
  },
  errors: { required: 'Ce champ est obligatoire.', name: 'Indiquez votre nom (2 caractères minimum).', email: 'Adresse e-mail invalide.', phone: 'Numéro de téléphone invalide.', number: 'Indiquez un nombre positif.', message: 'Décrivez votre projet en 20 caractères minimum.', tooLong: 'Texte trop long.' },
  credits: { seoDescription: 'Auteurs et licences des photos d’illustration.', title: 'Crédits photos', intro: 'Images d’illustration sous licences libres, recadrées et retouchées en tonalité chaude. Elles ne sont pas des réalisations du studio.', by: 'par' },
  notFound: { seoTitle: 'Page introuvable', title: 'Cette porte ne mène nulle part.', text: 'L’adresse est erronée ou la page a été déplacée.', home: 'Retour à l’accueil' },
  footer: { navigation: 'Navigation', contact: 'Contact', rights: 'Tous droits réservés.' },
};

export type Messages = typeof fr;
export default fr;
