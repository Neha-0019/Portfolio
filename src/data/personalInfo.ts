export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  about: string;
  institution: string;
  degree: string;
  cgpa: string;
  graduationYears: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    github: string;
    leetcode: string;
    linkedin: string;
    driveResume: string;
  };
  metrics: {
    cgpa: string;
    hackathonRank: string;
    publicationsCount: string;
    projectsLabel: string;
    internshipsCount: string;
    techCount: string;
  };
}

export const personalInfo: PersonalInfo = {
  name: "Panbude Neha Kiran",
  role: "AI Engineer & Software Developer",
  tagline: "Developing AI-driven applications and modern software solutions for real-world impact.",
  about: "Final-year Computer Science student with experience in machine learning, computer vision, full-stack development, and research. Passionate about building scalable, user-centric applications and continuously expanding my technical expertise.",
  institution: "SRM Institute of Science and Technology",
  degree: "B.Tech Computer Science Engineering",
  cgpa: "9.34",
  graduationYears: "2023–2027",
  contact: {
    email: "nehapanbude1904@gmail.com",
    phone: "+91 9699278449",
    location: "Chennai, Tamil Nadu, India",
    github: "https://github.com/Neha-0019",
    leetcode: "https://leetcode.com/u/nehapanbude",
    linkedin: "https://linkedin.com/in/neha-panbude-792017294",
    driveResume: "https://drive.google.com/file/d/1-UrxtFUCkms7YVCYbOMFiGjHES28tGhZ/view"
  },
  metrics: {
    cgpa: "9.34 CGPA",
    hackathonRank: "4th Place HackVega 2.0",
    publicationsCount: "1 Research Publication",
    projectsLabel: "AI & Web Projects",
    internshipsCount: "2 Internships",
    techCount: "10+ Technologies"
  }
};
