export interface SkillProgress {
  name: string;
  percentage: number;
  category: 'Languages' | 'Frameworks & Web' | 'Data & AI' | 'Tools & Databases' | 'Core CS & Concepts';
}

export const skillsData: SkillProgress[] = [
  // Languages
  { name: "Python", percentage: 95, category: "Languages" },
  { name: "C++", percentage: 85, category: "Languages" },
  { name: "JavaScript", percentage: 90, category: "Languages" },
  { name: "SQL", percentage: 90, category: "Languages" },
  { name: "HTML / CSS", percentage: 92, category: "Languages" },

  // Libraries & Frameworks
  { name: "React.js", percentage: 90, category: "Frameworks & Web" },
  { name: "Flask", percentage: 90, category: "Frameworks & Web" },
  { name: "Spring Boot", percentage: 80, category: "Frameworks & Web" },
  { name: "Vite", percentage: 88, category: "Frameworks & Web" },
  { name: "Pandas", percentage: 92, category: "Frameworks & Web" },
  { name: "NumPy", percentage: 90, category: "Frameworks & Web" },
  { name: "Scikit-learn", percentage: 88, category: "Frameworks & Web" },

  // Data & AI
  { name: "Machine Learning", percentage: 90, category: "Data & AI" },
  { name: "Computer Vision", percentage: 88, category: "Data & AI" },
  { name: "Power BI", percentage: 85, category: "Data & AI" },
  { name: "Tableau", percentage: 80, category: "Data & AI" },
  { name: "Excel", percentage: 85, category: "Data & AI" },

  // Tools & Databases
  { name: "Git / GitHub", percentage: 92, category: "Tools & Databases" },
  { name: "PostgreSQL", percentage: 88, category: "Tools & Databases" },
  { name: "SQLite", percentage: 88, category: "Tools & Databases" },
  { name: "VS Code", percentage: 95, category: "Tools & Databases" },
  { name: "Jupyter Notebook", percentage: 92, category: "Tools & Databases" },

  // Core CS & Concepts
  { name: "DSA (Data Structures & Algorithms)", percentage: 88, category: "Core CS & Concepts" },
  { name: "OOP (Object-Oriented Programming)", percentage: 90, category: "Core CS & Concepts" },
  { name: "DBMS", percentage: 88, category: "Core CS & Concepts" },
  { name: "Operating Systems", percentage: 85, category: "Core CS & Concepts" },
  { name: "Computer Networks", percentage: 85, category: "Core CS & Concepts" },
  { name: "REST API Design", percentage: 92, category: "Core CS & Concepts" },
  { name: "JWT Authentication", percentage: 88, category: "Core CS & Concepts" },
  { name: "Distributed Systems", percentage: 85, category: "Core CS & Concepts" },
  { name: "Multi-threading", percentage: 85, category: "Core CS & Concepts" }
];
