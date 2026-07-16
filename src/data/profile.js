/**
 * STATIC IDENTITY — intentionally lives in the frontend.
 *
 * This is the only personal/identity data that stays client-side even after the
 * backend split (name, photo, college, DOB). Everything else moves to the API.
 * Keeping identity in the frontend is fine and expected; the goal of the split is
 * to move the *content* (projects, skills, certs...) server-side so the portfolio
 * reads as a real full-stack application, not a static brochure.
 */

export const profile = {
  name: 'Abhay Praveen Hegde',
  // Short rotating taglines shown in the hero
  roles: [
    'Full-Stack Developer',
    'Information Science Engineer',
    'Scalable Web App Builder',
    'Digital Platform Creator',
  ],
  // One-line positioning statement
  tagline:
    'I build end-to-end digital platforms — from intuitive interfaces to the backend systems and databases that power them.',
  // Long bio (used in About)
  bio: [
    'I am a third-year Information Science & Engineering student at The National Institute of Engineering, Mysuru, who treats software as a craft. My work spans the full stack: reactive frontends, resilient Node.js backends, and the databases that tie them together.',
    'I care about architecture as much as usability — clean REST APIs, thoughtful data models, and interfaces people actually enjoy. This portfolio itself is a small demonstration: a WebGL-driven frontend backed by a data layer designed to be served from a real API.',
  ],
  // Real photo placed at public/assets/images/abhay.jpg
  photo: '/assets/images/abhay.jpg',
  college: 'The National Institute of Engineering, Mysuru',
  degree: 'B.E. in Information Science and Engineering',
  // Confirm/adjust this date — kept in frontend by design.
  dob: '2005-09-15',
  location: 'Mysuru, Karnataka, India',
  email: 'abhayhegde.05@gmail.com',
  phone: '+91 8792117628',
  socials: {
    github: 'https://github.com/AbhayHegde05',
    linkedin: 'https://www.linkedin.com/in/abhay-hegde-6b2b26298/',
    leetcode: 'https://leetcode.com/u/ABHAY_HEGDE/',
  },
  // Quick stats shown in the hero / about
  stats: [
    { label: 'Projects Shipped', value: '7+' },
    { label: 'Technologies', value: '12+' },
    { label: 'CGPA', value: '8.90' },
    { label: 'Certifications', value: '2+' },
  ],
};
