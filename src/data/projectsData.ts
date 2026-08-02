export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  gradient: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "jobsphere",
    title: "JobSphere",
    category: "Distributed Systems",
    tagline: "Distributed Background Job Scheduler",
    description: "Full-stack job scheduler with JWT auth, multi-tenant workspaces, atomic PostgreSQL job claiming using SELECT ... FOR UPDATE SKIP LOCKED, worker heartbeats, and live latency percentiles.",
    technologies: ["Python", "Flask", "PostgreSQL", "React", "Vite", "JWT", "WebSockets"],
    githubUrl: "https://github.com/Neha-0019/Jobsphere-Distributed-Job-Scheduler",
    gradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(34, 211, 238, 0.05) 100%)"
  },
  {
    id: "phishnet",
    title: "PhishNet",
    category: "AI / Machine Learning",
    tagline: "AI-Based Phishing Detection System",
    description: "Machine learning web app detecting phishing websites using soft-voting ensembles (Random Forest, XGBoost, SVM) with SHAP TreeExplainer feature attributions and a Manifest V3 Chrome extension.",
    technologies: ["Python", "Scikit-learn", "XGBoost", "Flask", "React 19", "Recharts", "Chrome Extension"],
    githubUrl: "https://github.com/Neha-0019/PhishNet",
    liveDemoUrl: "https://phishnet-dashboard.onrender.com",
    gradient: "linear-gradient(135deg, rgba(34, 211, 238, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%)"
  },
  {
    id: "wastevision-ai",
    title: "WasteVision-AI",
    category: "Computer Vision",
    tagline: "Automated Waste Sorting Classifier",
    description: "Computer vision waste classifier built with an EfficientNetV2B0 transfer-learning backbone, Test-Time Augmentation (TTA), OpenCV live webcam stream, and 9-category disposal routing.",
    technologies: ["Python", "PyTorch", "EfficientNetV2", "Flask", "OpenCV", "SQLite", "Chart.js"],
    githubUrl: "https://github.com/Neha-0019/WasteVision-AI",
    gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(34, 211, 238, 0.05) 100%)"
  },
  {
    id: "transaction-validator",
    title: "Transaction Validator",
    category: "Full-Stack Web",
    tagline: "Internal Operations Portal & Data Cleaner",
    description: "Corporate admin console for ingesting, validating, and cleaning large transaction CSVs with dynamic country phone validation rules, automatic 5k-row zip splitting, and audit logs.",
    technologies: ["Python", "Flask", "SQLite", "React 19", "Vite", "JavaScript", "REST APIs"],
    githubUrl: "https://github.com/Neha-0019/Transaction-Validator",
    liveDemoUrl: "https://transaction-validator-frontend.onrender.com",
    gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%)"
  },
  {
    id: "visionspeaks",
    title: "VisionSpeaks",
    category: "Research / Deep Learning",
    tagline: "AI Image Caption Generation (CNN-LSTM)",
    description: "Deep learning image captioning system combining a ResNet-50 encoder with an LSTM decoder on Flickr8k, presented as a published research paper at ICSTAICE 2026.",
    technologies: ["Python", "PyTorch", "ResNet-50", "LSTM", "Flickr8k", "Streamlit", "NLP"],
    githubUrl: "https://github.com/Neha-0019/VisionSpeaks",
    gradient: "linear-gradient(135deg, rgba(192, 132, 252, 0.15) 0%, rgba(34, 211, 238, 0.05) 100%)"
  },
  {
    id: "talentflow-designer",
    title: "TalentFlow Designer",
    category: "Frontend & Tooling",
    tagline: "Visual HR Workflow Builder & Simulator",
    description: "Interactive drag-and-drop workflow canvas built on @xyflow/react with Zustand state management, Zod validation, MSW API mocks, path execution simulator, and Vitest test suite.",
    technologies: ["React 18", "TypeScript", "Vite", "@xyflow/react", "Zustand", "Zod", "Vitest"],
    githubUrl: "https://github.com/Neha-0019/TalentFlow-Designer",
    gradient: "linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%)"
  },
  {
    id: "fintrack",
    title: "FinTrack",
    category: "Full-Stack Web",
    tagline: "Personal Finance & Expense Tracker",
    description: "Lightweight personal finance engine tracking income, expense categorization, monthly budget limits, and spending trends with Flask and SQLite.",
    technologies: ["Python", "Flask", "SQLite", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/Neha-0019/FinTrack-project",
    gradient: "linear-gradient(135deg, rgba(236, 72, 153, 0.15) 0%, rgba(34, 211, 238, 0.05) 100%)"
  }
];
