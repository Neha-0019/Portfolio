export interface TimelineEvent {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Research' | 'Achievement' | 'Leadership';
  description: string;
  skills: string[];
}

export const experienceData: TimelineEvent[] = [
  {
    id: "icstaice-research",
    title: "Published Research Author",
    organization: "ICSTAICE 2026 (IRAJ International)",
    period: "2026",
    type: "Research",
    description: "Authored and presented research paper: 'AI Image Caption Generation using CNN-LSTM Encoder-Decoder Model' exploring PyTorch deep learning architectures on Flickr8k.",
    skills: ["PyTorch", "Deep Learning", "CNN-LSTM", "NLP", "Computer Vision"]
  },
  {
    id: "srm-intellects",
    title: "Content & Creative Lead",
    organization: "SRM Intellects Tech Club",
    period: "Nov 2024 – Mar 2026",
    type: "Leadership",
    description: "Led branding, content strategy, and creative initiatives for a 60+ member student tech club while coordinating workshops, hackathons, and technical events.",
    skills: ["Leadership", "Branding", "Event Strategy", "Team Coordination"]
  },
  {
    id: "internzlearn",
    title: "Data Science Intern",
    organization: "InternzLearn",
    period: "Jul 2025 – Sep 2025",
    type: "Internship",
    description: "Cleaned and transformed raw datasets using Python and Pandas, building automated pipelines. Created interactive Power BI dashboards and conducted EDA using Matplotlib and Plotly.",
    skills: ["Python", "Pandas", "Power BI", "Matplotlib", "Plotly", "EDA"]
  },
  {
    id: "vaultofcodes",
    title: "Web Developer Intern",
    organization: "VaultofCodes",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    description: "Built responsive web applications in React.js and integrated RESTful APIs. Maintained modular version-controlled codebases using Git and GitHub.",
    skills: ["React.js", "JavaScript", "REST APIs", "Git", "GitHub"]
  },
  {
    id: "community-connect",
    title: "Career Guidance & Student Mentor",
    organization: "Community Connect",
    period: "Jun 2025 – Jul 2025",
    type: "Leadership",
    description: "Guided 9th–12th grade students on career opportunities, CS specialization pathways, technical skills, and higher-education options.",
    skills: ["Mentorship", "Public Speaking", "Community Outreach"]
  },
  {
    id: "hackvega",
    title: "4th Place Finalist (₹10,000 Prize)",
    organization: "HackVega 2.0 Nationwide Hackathon",
    period: "2026",
    type: "Achievement",
    description: "Secured 4th place among 47,700+ registrations across three competitive rounds for rapid technical solution design and deployment.",
    skills: ["Problem Solving", "Rapid Prototyping", "Full-Stack Development"]
  }
];
