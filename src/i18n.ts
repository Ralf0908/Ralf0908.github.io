// Alle festen Texte der Seite in beiden Sprachen.
// Neue Texte: hier in "de" UND "en" eintragen, dann mit t('schluessel') verwenden.

export type Lang = 'de' | 'en';

export const ui = {
  de: {
    'nav.about': 'Über mich',
    'nav.projects': 'Projekte',
    'nav.contact': 'Kontakt',
    'theme.toggle': 'Hell/Dunkel umschalten',
    'hero.kicker': 'Maschinenbau · Mechatronik · Robotik',
    'hero.hello': 'Hallo, ich bin',
    'hero.text':
      'Maschinenbau-Student an der TH Augsburg mit großem Interesse an Mechatronik. Mich begeistert das Zusammenspiel aus Mechanik, Elektronik und Software!',
    'hero.photo': 'Porträt von Ralf Becker',
    'hero.cta.projects': 'Zu den Projekten',
    'hero.cta.github': 'GitHub',
    'about.title': 'Über mich',
    'about.p1':
      'Ich arbeite mich gerne eigenständig in neue Themen ein und beschäftige mich mit technischen Zusammenhängen.',
    'about.thesis.label': 'Aktuell',
    'about.thesis':
      'In meiner Bachelorarbeit arbeite ich mit einem Cobot und einem KI-gestützten Bildverarbeitungssystem: Blechplatinen aus einer Kiste greifen und sortieren (Bin-Picking).',
    'projects.title': 'Projekte',
    'projects.intro': 'Was ich gebaut habe und woran ich gerade arbeite.',
    'projects.more': 'Details',
    'status.planned': 'Geplant',
    'status.in-progress': 'In Arbeit',
    'status.done': 'Fertig',
    'soon.title': 'Mehr kommt bald',
    'soon.text': 'Das nächste Projekt ist schon auf dem Schreibtisch. Diese Seite wächst mit.',
    'contact.title': 'Kontakt',
    'contact.text': 'Am einfachsten erreichst du mich über GitHub.',
    'footer.built': 'Gebaut mit Astro · Quellcode auf',
    'project.back': '← Alle Projekte',
    'project.started': 'Gestartet',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'theme.toggle': 'Toggle light/dark mode',
    'hero.kicker': 'Mechanical Engineering · Mechatronics · Robotics',
    'hero.hello': "Hi, I'm",
    'hero.text':
      'Mechanical engineering student at TH Augsburg with a strong interest in mechatronics. I love the interplay of mechanics, electronics and software!',
    'hero.photo': 'Portrait of Ralf Becker',
    'hero.cta.projects': 'See projects',
    'hero.cta.github': 'GitHub',
    'about.title': 'About me',
    'about.p1':
      'I enjoy getting into new topics on my own and digging into how technical systems work.',
    'about.thesis.label': 'Currently',
    'about.thesis':
      'For my bachelor thesis I work with a cobot and an AI-based vision system: picking sheet-metal blanks out of a bin and sorting them (bin picking).',
    'projects.title': 'Projects',
    'projects.intro': "What I've built and what I'm working on.",
    'projects.more': 'Details',
    'status.planned': 'Planned',
    'status.in-progress': 'In progress',
    'status.done': 'Done',
    'soon.title': 'More coming soon',
    'soon.text': 'The next project is already on my desk. This site grows along with it.',
    'contact.title': 'Contact',
    'contact.text': 'The easiest way to reach me is via GitHub.',
    'footer.built': 'Built with Astro · Source code on',
    'project.back': '← All projects',
    'project.started': 'Started',
  },
} as const;

export type UiKey = keyof (typeof ui)['de'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

// Pfad mit Sprach-Präfix: Deutsch liegt unter "/", Englisch unter "/en/"
export function localePath(lang: Lang, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'de' ? clean : `/en${clean}`;
}
