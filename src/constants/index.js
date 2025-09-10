import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
} from "../assets";

// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
  {
    id: "github",
    title: "GitHub",
    icon: "github",
    url: "https://github.com/ajazn",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "AI/ML",
    icon: creator, // You can replace this with a specific AI/ML icon if available
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material Ui",
    icon: mui,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "github",
    icon: github,
  },
  {
    name: ".NET",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg",
  },
  {
    name: "C#",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "MS SQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
];

const projects = [
  {
    name: "KeyNest",
    description:
      "KeyNest is a web-based password manager built with a React frontend and Node.js backend. It securely stores and manages credentials, allowing users to add, edit, and delete entries with site URL, username, and password.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
  {
    name: "ICU E-Fund",
    description:
      "An online portal allowing users to donate directly to ICU patients in need. Features include donor-patient interaction, human-centered storytelling, and a streamlined donation process.",
    tags: [
      { name: ".net framework", color: "blue-text-gradient" },
      { name: "bootstrap", color: "green-text-gradient" },
      { name: "javascript", color: "red-text-gradient" },
      { name: "mssql", color: "red-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
  {
    name: "Weather App",
    description:
      "A simple weather app that fetches and displays weather data for any city using a public API.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "CSS", color: "blue-text-gradient" },
      { name: "Vanilla JS", color: "blue-text-gradient" },
      { name: "api", color: "green-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
  {
    name: "Spotify Clone",
    description:
      "A frontend clone of Spotify with music browsing and playback UI.",
    tags: [
      { name: "HTML", color: "blue-text-gradient" },
      { name: "css", color: "white-text-gradient" },
      { name: "javascript", color: "white-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
  {
    name: "Tic Tac Toe",
    description: "A classic tic tac toe game playable in the browser.",
    tags: [
      { name: "Javascript", color: "blue-text-gradient" },
      { name: "Tailwindcss", color: "white-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
  {
    name: "Quiz App",
    description: "A quiz application with multiple categories and scoring.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwindCSS", color: "green-text-gradient" },
    ],
    source_code_link: "https://github.com/", // Replace with actual link
  },
];

export { services, technologies, projects };
