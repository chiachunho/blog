export const SITE = {
  title: "Jeffery's Blog",
  description: 'Every accomplishment starts with the decision to try.',
  author: 'Jeffery Ho',
  lang: 'zh-Hant-TW',
  since: 2019,
  postsPerPage: 5,
  license: 'Licensed under CC BY-NC-SA 4.0',
  googleAnalyticsId: 'G-L2WL9D18N6',
  utterances: {
    repo: 'chiachunho/blog',
    issueTerm: 'pathname',
    label: 'comments',
  },
};

// Top bar navigation.
export const MENU = [
  { name: 'Posts', href: '/' },
  { name: 'Archives', href: '/archives/' },
  { name: 'Search', href: '/search/' },
  { name: 'About', href: 'https://jefferyho.cc/', external: true },
];

// Sidebar links (all external, shown with ↗).
export const LINKS = [
  { name: 'github.com/chiachunho', href: 'https://github.com/chiachunho' },
  { name: 'slides.jefferyho.cc', href: 'https://slides.jefferyho.cc/' },
  { name: 'jefferyho.cc', href: 'https://jefferyho.cc/' },
];
