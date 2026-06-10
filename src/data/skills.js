import { Cpu, Layout, Database, Wrench, Palette, Search } from 'lucide-react';

export const skillCategories = [
  {
    title: "Frontend",
    icon: Layout,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    color: "var(--color-mint)"
  },
  {
    title: "Backend",
    icon: Cpu,
    skills: ["Node.js", "Express.js"],
    color: "var(--color-slate)"
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL"],
    color: "var(--color-mint)"
  },
  {
    title: "Programming",
    icon: Search,
    skills: ["Java", "Python", "C", "JavaScript"],
    color: "var(--color-slate)"
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "VS Code", "Jupyter Notebook"],
    color: "var(--color-mint)"
  },
  {
    title: "Design & Leads",
    icon: Palette,
    skills: ["Figma", "Canva", "Apollo.ai", "Seamless.ai", "Clay.ai", "HubSpot"],
    color: "var(--color-slate)"
  }
];
