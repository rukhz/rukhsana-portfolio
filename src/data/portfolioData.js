import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaFigma,
  FaGitAlt,
} from "react-icons/fa";
import { SiFlutter, SiFirebase, SiPython } from "react-icons/si";

const careoModules = import.meta.glob("../assets/careo/*.png", {
  eager: true,
  import: "default",
});

const careoScreens = Object.entries(careoModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true, sensitivity: "base" })
  )
  .map(([, src]) => src);

const smmgModules = import.meta.glob("../assets/smmg/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

const smmgOrder = [
  "../assets/smmg/smmg0.png",
  "../assets/smmg/smmg1.png",
  "../assets/smmg/smmg1new.png",
  "../assets/smmg/smmg2.jpg",
  "../assets/smmg/smmg3.jpg",
  "../assets/smmg/smmg4.png",
  "../assets/smmg/smmg5.png",
];

const smmgScreens = [
  ...smmgOrder.map((path) => smmgModules[path]).filter(Boolean),
  ...Object.entries(smmgModules)
    .filter(([path]) => !smmgOrder.includes(path))
    .map(([, src]) => src),
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const profileInfo = {
  name: "Rukhsana",
  role: "Developer & Designer",
  currentPosition: "Software Developer (Flutter) at Relaxplzz Technologies",
  tagline:
    "Developer & Designer crafting clean, meaningful digital experiences.",
  resumePath: "/resume.pdf",
  resumeFilename: "Rukhsana-Resume.pdf",
  email: "rukhsana7559@gmail.com",
  linkedin: "https://linkedin.com/in/rukhsana-thangal-849658258",
  github: "https://github.com/rukhz",
};

export const aboutParagraphs = [
  "I am a Developer and Designer with a strong interest in creating clean, user-focused digital experiences. I enjoy working across design and development, combining visual clarity with practical functionality.",
  "My work includes UI/UX design, mobile and web development, and experimental visual projects. I focus on simplicity, accessibility, and meaningful interaction in everything I build.",
];

export const experiences = [
  {
    id: "relaxplzz",
    role: "Software Developer (Flutter)",
    company: "Relaxplzz Technologies",
    period: "July 2026 – Present",
    current: true,
    responsibilities: [
      "Developing and enhancing Flutter application features.",
      "Integrating REST APIs.",
      "Implementing UI designs using Figma.",
      "Managing application state using Riverpod.",
      "Working with Git and collaborative development workflows.",
    ],
    technologies: ["Flutter", "Riverpod", "REST APIs", "Figma", "Git"],
  },
];

export const projects = [
  {
    id: "care-o",
    title: "Care-O – Elderly Care Mobile Application",
    status: null,
    description:
      "A mobile application designed to support elderly users through health monitoring, wellness features, social connection, and guardian support.",
    techStack: ["Flutter", "Firebase", "Node.js", "UI/UX Design"],
    githubUrl: "https://github.com/rukhz/care-o-app",
    screens: careoScreens,
    screenLabel: "Care-O",
  },
  {
    id: "smmg",
    title: "Smart Meeting Minutes Generator",
    status: null,
    description:
      "An AI-powered system that automatically generates structured meeting minutes, summaries, and action items from recorded meetings.",
    techStack: ["Flutter", "NLP", "Flask", "Machine Learning"],
    githubUrl: "https://github.com/rukhz/meeting-minutes-generator",
    screens: smmgScreens,
    screenLabel: "SMMG",
  },
];

export const skills = [
  { name: "React", icon: FaReact, accentClass: "group-hover:text-sky-400" },
  { name: "JavaScript", icon: FaJs, accentClass: "group-hover:text-amber-400" },
  { name: "Flutter", icon: SiFlutter, accentClass: "group-hover:text-sky-400" },
  { name: "HTML", icon: FaHtml5, accentClass: "group-hover:text-orange-400" },
  { name: "CSS", icon: FaCss3Alt, accentClass: "group-hover:text-blue-400" },
  { name: "Java", icon: FaJava, accentClass: "group-hover:text-red-400" },
  { name: "Firebase", icon: SiFirebase, accentClass: "group-hover:text-amber-400" },
  { name: "Figma", icon: FaFigma, accentClass: "group-hover:text-pink-400" },
  { name: "Git & GitHub", icon: FaGitAlt, accentClass: "group-hover:text-orange-400" },
  { name: "Python", icon: SiPython, accentClass: "group-hover:text-yellow-300" },
];
