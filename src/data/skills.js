// Skill categories power the Skills section grid.
// `level` (0-100) drives the hover progress indicator.

export const skillCategories = [
  {
    id: "programming",
    label: "Programming",
    icon: "Code2",
    skills: [
      { name: "PHP", level: 90 },
      { name: "JavaScript ES6+", level: 88 },
      { name: "C++", level: 70 },
      { name: "Python (Basic)", level: 55 },
      { name: "Java (Basic)", level: 50 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "XML", level: 75 },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    icon: "Layers",
    skills: [
      { name: "React.js", level: 88 },
      { name: "CodeIgniter", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "React Router", level: 82 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "Database Design", level: 82 },
      { name: "Query Optimization", level: 75 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "GitHub Copilot", level: 80 },
      { name: "Postman", level: 82 },
      { name: "VS Code", level: 92 },
      { name: "Figma", level: 78 },
    ],
  },
  {
    id: "core",
    label: "Core Competencies",
    icon: "Sparkles",
    skills: [
      { name: "REST API Development", level: 86 },
      { name: "Responsive UI", level: 90 },
      { name: "Cross-Browser Compatibility", level: 84 },
      { name: "Debugging", level: 88 },
      { name: "Agile / Sprint Collaboration", level: 80 },
      { name: "Production Deployment", level: 78 },
      { name: "MVC Architecture", level: 85 },
      { name: "Admin Panel Development", level: 87 },
      { name: "UI/UX Design", level: 76 },
    ],
  },
];
