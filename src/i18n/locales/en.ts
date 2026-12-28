import type { Messages } from './fr.ts';
import { site } from '../../data/site.ts';

const name = site.name.en;

const en: Messages = {
  tagline: 'Spaces designed for light.',
  discipline: 'Architecture & interior design — Rabat',
  nav: { home: 'Home', projects: 'Projects', studio: 'Studio', contact: 'Contact', menu: 'Menu', open: 'Open menu', close: 'Close menu', main: 'Main navigation', skip: 'Skip to content' },
  common: { language: 'Language', loading: 'Loading', concept: 'Concept', newTab: '(new tab)', whatsapp: 'Message us on WhatsApp', whatsappMessage: `Hello ${name}, I would like to discuss a project.`, illustrative: 'Illustrative photos: they do not show work by the studio.', credits: 'Photo credits' },
  categories: { all: 'All', house: 'Houses', apartment: 'Apartments', office: 'Offices', riad: 'Riads' },
  home: {
    seoTitle: 'Architect in Rabat',
    seoDescription: `${name}, architecture and interior design studio in Rabat: villas, apartments, riad renovation, 3D visualization and site supervision.`,
    intro: `${name} designs houses and interiors in Rabat. We start from the place, the way you live and the light, to draw calm, lasting architecture rooted in Morocco.`,
    introLink: 'Our approach',
    explore: 'View projects',
    featured: 'Concept projects',
    all: 'All projects',
    services: 'What we do',
    process: 'Four stages, one thread',
    scroll: 'Scroll',
  },
  cta: { title: 'Let us begin with a conversation.', text: 'A plot in Harhoura, an apartment in Agdal, a riad to restore: tell us about it.', button: 'Discuss your project' },
  projects: { seoTitle: 'Projects', seoDescription: `Concept studies by ${name} in Rabat: villa, apartment, house, office and riad.`, title: 'Projects', intro: 'Concept studies that show how we work.', filter: 'Filter projects', count_one: '{{count}} project', count_other: '{{count}} projects' },
  project: { district: 'Location', surface: 'Indicative surface', scope: 'Scope', type: 'Type', squareMetres: 'm²', gallery: 'Gallery', next: 'Next project', back: 'All projects', enlarge: 'Enlarge: {{alt}}', disclaimer: 'Concept project: a fictional study illustrated with mood photography, not completed work.' },
  lightbox: { label: 'Image viewer', close: 'Close', previous: 'Previous image', next: 'Next image', counter: '{{current}} of {{total}}' },
  studio: { seoTitle: 'Studio', seoDescription: `Philosophy and method of ${name}, architecture and interiors in Rabat.`, title: 'The studio', intro: 'Light. That is where we start.', statement: 'We look for architecture that does not shout: right proportions, materials that age well and rooms you want to stay in.', approach: 'Our approach' },
  contact: {
    seoTitle: 'Contact', seoDescription: `Contact ${name}, architect in Rabat, about your villa, apartment, riad or office.`, title: 'Tell us about your project', intro: 'A few details are enough to prepare a first answer.',
    name: 'Full name', email: 'Email', phone: 'Phone', optional: 'optional', projectType: 'Project type', choose: 'Choose…', surface: 'Surface (m²)', budget: 'Budget (MAD)', message: 'Your message', messageHint: 'Location, needs, timing…',
    types: { villa: 'Villa', apartment: 'Apartment', interior: 'Interior design', riad: 'Riad renovation', visualization: '3D visualization', supervision: 'Site supervision', other: 'Other' },
    sendWhatsapp: 'Send via WhatsApp', sendEmail: 'Send by email',
    openedWhatsapp: 'WhatsApp should open with the message filled in. You still need to send it.',
    openedEmail: 'Your email app should open with the message filled in. You still need to send it.',
    subject: 'Project enquiry — {{type}}',
    details: 'Details', city: 'City', cityName: 'Rabat, Morocco', mapTitle: 'Map of Rabat',
  },
  errors: { required: 'This field is required.', name: 'Enter your name (at least 2 characters).', email: 'Invalid email address.', phone: 'Invalid phone number.', number: 'Enter a positive number.', message: 'Describe your project in at least 20 characters.', tooLong: 'Text is too long.' },
  credits: { seoDescription: 'Authors and licences of the illustrative photos.', title: 'Photo credits', intro: 'Freely licensed illustrative images, cropped and warm-graded. They are not work by the studio.', by: 'by' },
  notFound: { seoTitle: 'Page not found', title: 'This door leads nowhere.', text: 'The address is wrong or the page has moved.', home: 'Back to home' },
  footer: { navigation: 'Navigation', contact: 'Contact', rights: 'All rights reserved.' },
};

export default en;
