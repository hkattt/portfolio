type KeyValues = {
  [key: string]: string;
}

type Constants = {
  socialUrls: KeyValues;
  collections: KeyValues;
  routes: KeyValues;
}

export const appConstants: Constants = {
  socialUrls: {
    emailAddress: 'hugo.business@gmail.com',
    github:       'https://github.com/hkattt',
    linkedin:     'https://www.linkedin.com/in/hugo-kat',
    itchio:       'https://hkattt.itch.io'
  },
  collections: {
    projects:    'projects',
    experiences: 'experiences',
    education:   'education',
    skills:      'skills',
    profile:     'profile'
  },
  routes: {
    home:     '/',
    about:    '/about',
    projects: '/projects',
    contact:  '/contact'
  }
}