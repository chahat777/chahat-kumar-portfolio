/**
 * Central editable site configuration.
 * Update domain, resume filename, optional profile photo, or form endpoint here.
 */
export const siteConfig = {
  name: 'Chahat Kumar',
  initials: 'CK',
  shortRole: 'AI/ML & Full Stack Developer',
  roleHeadline: 'AI/ML Developer | Full Stack Developer | Cloud Enthusiast',
  heroHeading: 'Building Intelligent Solutions for a Smarter Digital World.',
  location: 'Muzaffarnagar, Uttar Pradesh, India',
  email: 'chahatkumar0101@gmail.com',

  // Live custom domain canonical URL
  canonicalUrl: 'https://chahatkumar.cv',

  // Place your exact supplied resume PDF in /public/resume.pdf
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Chahat_Kumar_Resume.pdf',

  // Profile portrait image located in /public/profile.jpg
  profileImageUrl: '/profile.jpg' as string | null,

  // Optional: add a Formspree/Web3Forms endpoint here later (no secrets or private API keys in frontend code).
  // Leave null to use the zero-backend mailto + copy summary submission flow.
  contactFormEndpoint: null as string | null,

  social: {
    github: 'https://github.com/chahat777',
    linkedin: 'https://www.linkedin.com/in/chahat-kumar-0134b2255/',
    googleDeveloper: 'https://me.developers.google.com/u/116594539916646404616',
    nexora: 'https://nexora-career-hub.xyz',
    email: 'mailto:chahatkumar0101@gmail.com',
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'cloud', label: 'Cloud' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;
