/**
 * data.js — Sowmiya Sivakumar's Portfolio Content
 * 
 * All static portfolio content lives here.
 * Edit this file to update info before Supabase is connected.
 * Once Supabase is set up, projects are fetched dynamically from the backend.
 */

const PORTFOLIO = {
  // ── Personal Info ──
  name: "Sowmiya Sivakumar",
  firstName: "Sowmiya",
  greeting: "Hello, I'm",
  title: "Building AI-powered and user-focused digital experiences",
  tagline: "CSE student specializing in UI/UX, web development, and cybersecurity with hands-on experience in AI-integrated applications.",

  // ── Hero Buttons ──
  heroButtons: [
    { text: "View Projects", href: "#projects", style: "btn-primary" },
    { text: "Download Resume", href: "#", style: "btn-outline", id: "resume-btn" }
  ],

  // ── About ──
  about: {
    paragraphs: [
      "I'm a Computer Science Engineering student (Class of 2027) with a strong foundation in full-stack web development, UI/UX design thinking, and cybersecurity fundamentals.",
      "I'm passionate about solving real-world problems through technology — from building AI-powered applications that understand human emotion, to designing civic platforms that improve community engagement. I believe great software begins with empathy and ends with impact."
    ],
    stats: [
      { number: "2+", label: "Real Projects" },
      { number: "4+", label: "Certifications" },
      { number: "1", label: "Internship" }
    ]
  },

  // ── Skills ──
  skills: [
    {
      category: "Programming",
      icon: "💻",
      items: ["Python", "HTML5", "CSS3", "JavaScript"]
    },
    {
      category: "Tools & Platforms",
      icon: "🛠️",
      items: ["GitHub", "Docker", "Figma", "Ollama"]
    },
    {
      category: "Domains",
      icon: "🎯",
      items: ["UI/UX Design", "Cybersecurity", "AI Applications", "Web Development"]
    }
  ],

  // ── Projects (static fallback — overridden by Supabase data) ──
  projects: [
    {
      id: 1,
      title: "Reflect AI",
      description: "An AI-powered reflection system that generates personalized insights by combining conversational AI with facial emotion detection. Users receive context-aware, empathetic feedback based on both what they type and how they feel.",
      tech_stack: "OpenAI API, face-api.js, Supabase, JavaScript",
      link: "#",
      highlights: ["AI + UX + Emotion Detection", "OpenAI Integration", "Facial Emotion Detection (face-api.js)", "Secure Data Storage (Supabase)"]
    },
    {
      id: 2,
      title: "Civic Issue Reporting System",
      description: "A web platform enabling citizens to report civic issues like road damage, water supply problems, and sanitation concerns. Features complaint submission with status tracking and a responsive, accessible UI.",
      tech_stack: "HTML, CSS, JavaScript, Backend API",
      link: "#",
      highlights: ["Real-world Problem Solving", "Complaint Submission & Tracking", "Status Updates", "Responsive UI Design"]
    }
  ],

  // ── Experience ──
  experience: [
    {
      role: "Cybersecurity Intern",
      company: "iNerdix",
      date: "2025",
      description: "Gained practical exposure to network security, vulnerability assessment, and web application testing. Worked on identifying and documenting security risks in real-world web applications, strengthening both analytical skills and security awareness."
    }
  ],

  // ── Certifications ──
  certifications: [
    {
      title: "Cybersecurity Essentials",
      issuer: "CISCO",
      date: "2024",
      icon: "🔐"
    },
    {
      title: "Figma UI/UX Design",
      issuer: "Simplilearn",
      date: "2024",
      icon: "🎨"
    },
    {
      title: "Generative AI",
      issuer: "ICT Academy",
      date: "2025",
      icon: "🤖"
    },
    {
      title: "AI Training Program",
      issuer: "KSR College",
      date: "2025",
      icon: "🧠"
    }
  ],

  // ── Achievements ──
  achievements: [
    {
      title: "Anna University Zone Sports",
      description: "Badminton & Basketball — 3rd Place",
      icon: "🏅"
    }
  ],

  // ── Social / Contact Info ──
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    email: "your.email@example.com",
    phone: "+91-XXXXXXXXXX"
  }
};
