export interface CertificationItem {
  title: string;
  issuer: string;
  category: 'Cloud & AI' | 'Data & Analytics' | 'Industry Simulations' | 'NPTEL Core CS';
  date?: string;
  credentialUrl?: string;
}

export const certificationsData: CertificationItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    category: "Cloud & AI"
  },
  {
    title: "Oracle Fusion AI Agent Studio (Rel 1)",
    issuer: "Oracle",
    category: "Cloud & AI"
  },
  {
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    category: "Industry Simulations"
  },
  {
    title: "AWS Data Engineering Foundations",
    issuer: "Amazon Web Services",
    category: "Cloud & AI"
  },
  {
    title: "Amazon Q Introduction",
    issuer: "Amazon Web Services",
    category: "Cloud & AI"
  },
  {
    title: "Accenture Developer and Technology Job Simulation",
    issuer: "Accenture (Forage)",
    category: "Industry Simulations"
  },
  {
    title: "NPTEL: Introduction to Machine Learning",
    issuer: "IIT / NPTEL",
    category: "NPTEL Core CS"
  },
  {
    title: "NPTEL: Database Management Systems",
    issuer: "IIT / NPTEL",
    category: "NPTEL Core CS"
  },
  {
    title: "NPTEL: Python for Data Science",
    issuer: "IIT / NPTEL",
    category: "NPTEL Core CS"
  }
];
