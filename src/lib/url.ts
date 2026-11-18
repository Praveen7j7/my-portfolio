// Prefix a site path with the deploy base ('/my-portfolio' on GitHub Pages, '/' elsewhere).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path}`;
