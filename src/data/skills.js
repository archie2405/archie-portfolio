// =========================================================
// SKILLS DATA — edit this file to update your skills
// Positions (x, y) are % of the SVG viewBox (0-100)
// =========================================================

export const skills = [
  // Frontend
  { id: "react", label: "React", category: "frontend", x: 20, y: 20 },
  { id: "nextjs", label: "Next.js", category: "frontend", x: 35, y: 10 },
  { id: "typescript", label: "TypeScript", category: "frontend", x: 10, y: 38 },
  { id: "tailwind", label: "Tailwind", category: "frontend", x: 28, y: 42 },

  // Backend
  { id: "nodejs", label: "Node.js", category: "backend", x: 55, y: 18 },
  { id: "python", label: "Python", category: "backend", x: 70, y: 10 },
  { id: "express", label: "Express", category: "backend", x: 65, y: 30 },
  { id: "mongodb", label: "MongoDB", category: "backend", x: 80, y: 22 },
  { id: "postgresql", label: "PostgreSQL", category: "backend", x: 88, y: 38 },

  // Security
  { id: "pentesting", label: "Pen Testing", category: "security", x: 50, y: 55 },
  { id: "burpsuite", label: "Burp Suite", category: "security", x: 38, y: 68 },
  { id: "kali", label: "Kali Linux", category: "security", x: 62, y: 65 },
  { id: "nmap", label: "Nmap", category: "security", x: 75, y: 55 },

  // Creative
  { id: "premiere", label: "Premiere Pro", category: "creative", x: 18, y: 72 },
  { id: "aftereffects", label: "After Effects", category: "creative", x: 30, y: 85 },
  { id: "figma", label: "Figma", category: "creative", x: 10, y: 58 },

  // DevOps
  { id: "docker", label: "Docker", category: "devops", x: 82, y: 72 },
  { id: "git", label: "Git", category: "devops", x: 50, y: 80 },
  { id: "linux", label: "Linux", category: "devops", x: 65, y: 80 },
];

export const skillConnections = [
  ["react", "nextjs"],
  ["react", "typescript"],
  ["react", "tailwind"],
  ["nodejs", "express"],
  ["nodejs", "mongodb"],
  ["nodejs", "postgresql"],
  ["python", "pentesting"],
  ["pentesting", "burpsuite"],
  ["pentesting", "nmap"],
  ["kali", "burpsuite"],
  ["kali", "nmap"],
  ["docker", "linux"],
  ["git", "linux"],
  ["figma", "react"],
  ["premiere", "aftereffects"],
];

export const categoryColors = {
  frontend: "#8B5CF6",   // violet
  backend: "#22D3EE",    // cyan
  security: "#F59E0B",   // amber
  creative: "#EC4899",   // pink
  devops: "#10B981",     // emerald
};
