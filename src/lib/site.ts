export const site = {
  name: 'Amit Asher',
  role: 'backend and full-stack engineer',
  description: 'Amit Asher, backend / full-stack engineer based in Israel. Projects, CV and contact.',
  email: 'asherproc@gmail.com',
  github: 'https://github.com/aamitSoftware',
  linkedin: 'https://www.linkedin.com/in/amit-asher-dev/',
  repo: 'https://github.com/aamitSoftware/portfolio',
  /** The deployed origin, from `site` in astro.config.mjs. */
  url: import.meta.env.SITE as string,
  /** Set to a /public path (e.g. '/amit-asher-cv.pdf') once the CV exists. */
  cv: '/amit-asher-cv.pdf' as string | null,
};
