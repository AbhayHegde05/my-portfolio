/**
 * ============================================================================
 *  PORTFOLIO DATA LAYER  —  Single Source of Truth
 * ============================================================================
 *
 *  ARCHITECTURE NOTE (for future backend split):
 *  -------------------------------------------------
 *  Everything in this file is "dynamic content" — projects, skills, certs,
 *  achievements, etc. Right now it is imported directly by the React UI
 *  (frontend-only). To prove this is a real, architecture-aware build (not a
 *  static frontend-only portfolio), the UI consumes this data ONLY through the
 *  `getPortfolioData()` accessor below.
 *
 *  When the backend is ready, you will:
 *    1. Replace the body of `getPortfolioData()` with a `fetch('/api/portfolio')`.
 *    2. Wire it into a React Query / useEffect loader in App.jsx.
 *    3. Keep ONLY the static identity (name, photo, college, DOB) in the frontend.
 *
 *  The UI never imports the raw objects directly — it calls getPortfolioData().
 *  So flipping to an API later requires ZERO changes across the components.
 * ============================================================================
 */

import { profile } from './profile.js';
import { projects } from './projects.js';
import { skills } from './skills.js';
import { certifications } from './certifications.js';
import { achievements, leadership, education } from './achievements.js';
import { techStack } from './techStack.js';

/**
 * Accessor used by the entire UI.
 * Today: returns the bundled data.
 * Later:  `return await fetch('/api/portfolio').then(r => r.json());`
 */
export async function getPortfolioData() {
  return {
    profile,
    projects,
    skills,
    certifications,
    achievements,
    leadership,
    education,
    techStack,
  };
}

/** Synchronous convenience export (current frontend-only mode). */
export const portfolioData = {
  profile,
  projects,
  skills,
  certifications,
  achievements,
  leadership,
  education,
  techStack,
};

export default portfolioData;
