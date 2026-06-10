# Abhay Praveen Hegde | Portfolio

A modern, premium, interactive personal portfolio website built with React, Tailwind CSS, Framer Motion, and Three.js. Features 3D backgrounds, particle effects, smooth animations, and a responsive design.

## Features

- **3D Interactive Background** – Floating animated orbs with Three.js / React Three Fiber
- **Particle System** – Interactive canvas particles on the Tech Stack section
- **Smooth Animations** – Framer Motion powered scroll reveals, fade-ins, and transitions
- **Dynamic Data** – Projects and certifications rendered from separate data files
- **Multi-step Contact Form** – Interactive step-by-step contact form with validation
- **Fully Responsive** – Optimized for all screen sizes
- **Loading Screen** – Animated boot sequence with spinner
- **Glassmorphism UI** – Premium glass cards with neon accents
- **Dark Theme** – Modern dark theme with mint and slate accent colors

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | Frontend framework |
| JavaScript (ESNext) | Language |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Three.js / React Three Fiber | 3D graphics |
| React Three Drei | 3D helpers |
| Lucide React | Icons |
| Vite | Build tool |

## Installation

### Prerequisites

- Node.js 18+
- npm 9+

### Local Setup

```bash
# Clone the repository
git clone https://github.com/abhayhegde/abhay-portfolio-v2.git

# Navigate to project directory
cd abhay-portfolio-v2

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
abhay-portfolio-v2/
├── public/
│   └── vite.svg
├── src/
│   ├── animations/          # Animation configs (extensible)
│   ├── assets/
│   │   ├── certificates/    # Certificate images
│   │   ├── images/          # Project/section images
│   │   └── resume/          # Resume PDF
│   ├── components/          # Reusable UI components
│   │   ├── Background3D.tsx # Three.js 3D background
│   │   ├── Button.tsx       # Styled button component
│   │   ├── GlassCard.tsx    # Glassmorphism card
│   │   ├── Navbar.tsx       # Navigation bar
│   │   └── SectionHeader.tsx
│   ├── data/
│   │   ├── projects.js      # Project data
│   │   ├── certifications.js# Certification data
│   │   └── skills.js        # Skills data
│   ├── hooks/               # Custom hooks (extensible)
│   ├── layouts/             # Layout components (extensible)
│   ├── pages/               # Route pages (extensible)
│   ├── sections/            # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── TechStack.jsx
│   │   ├── Projects.jsx
│   │   ├── Certifications.jsx
│   │   ├── Leadership.jsx
│   │   ├── Achievements.jsx
│   │   ├── Resume.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── utils/               # Utility functions (extensible)
│   ├── App.jsx              # Root application component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Deployment

### Prerequisites

Push the repository to GitHub first:

```bash
git remote add origin https://github.com/AbhayHegde05/abhay-portfolio-v2.git
git push -u origin main
```

### Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and import the GitHub repository.
2. Vercel auto-detects Vite — no configuration needed.
3. Click **Deploy**.
4. Your site will be live at `https://abhay-portfolio-v2.vercel.app`.

### Deploy to Render

1. Go to [render.com](https://render.com) and click **New +** > **Static Site**.
2. Connect your GitHub repository.
3. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Click **Create Static Site**.
5. Your site will be live at `https://abhay-portfolio-v2.onrender.com`.

### Custom Domain

Both platforms support custom domains via the dashboard settings.

## Customization

### Adding Projects

Edit `src/data/projects.js`:

```js
{
  id: 4,
  title: "Your Project",
  description: "Project description",
  techStack: ["React", "Node.js"],
  github: "https://github.com/yourusername/project",
  liveDemo: "https://project-demo.vercel.app",
  image: "https://images.unsplash.com/photo-...",
  category: "Category"
}
```

### Adding Certifications

Edit `src/data/certifications.js`:

```js
{
  id: 5,
  title: "Certification Title",
  issuer: "Issuing Organization",
  date: "2025",
  image: "/assets/certificates/cert.png",
  verificationLink: "https://verify.example.com/...",
  skills: ["Skill 1", "Skill 2"]
}
```

### Updating Resume

Replace `src/assets/resume/resume.pdf` with your actual resume PDF.

### Adding Certificate Images

Place certificate images in `src/assets/certificates/` and update paths in `src/data/certifications.js`.

## Future Improvements

- Blog section with markdown support
- Dark/light theme toggle
- Internationalization (i18n)
- CMS integration for dynamic content
- Blog/Articles section

## Contact

- **Email**: abhay.hegde@nie.ac.in
- **GitHub**: [github.com/AbhayHegde05](https://github.com/AbhayHegde05)
- **LinkedIn**: [linkedin.com/in/abhayhegde](https://linkedin.com/in/abhayhegde)
- **LeetCode**: [leetcode.com/AbhayHegde05](https://leetcode.com/AbhayHegde05)

---

Built with passion by Abhay Praveen Hegde.
