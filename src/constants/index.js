import {
  mobile,
  backend,
  creator,
  web,
  typescript,
  reactjs,
  nodejs,
  mongodb,
  docker,
  aws,
  kubernetes,
  terraform,
  nestjs,
  nextjs,
  vuejs,
  postgresql,
  huawei,
  meta,
} from "../assets";
import almoosaProject from "../assets/almoosaProject.jpg";
import awardCard from "../assets/award-card.webp";
import awardFull from "../assets/award-full.webp";
import dashboard from "../assets/dashboard.jpg";
import nynxProject from "../assets/nynxProject.jpg";
import dashboardProject from "../assets/dashboardProject.jpg";
import v2fExchangeProject from "../assets/v2fExchangeProject.jpg";
import liboexProject from "../assets/liboexProject.PNG";
import redpocket from "../assets/redpocket.jpg";
import freedompop from "../assets/freedompop.jpg";
import unrealmobile from "../assets/unrealmobile.jpg";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  // { id: "resume", title: "CV" },
  { id: "contact", title: "Contact" },
];

export const resume = {
  pdf: "/resume/Muhammad_Usama_Ahmed_CV.pdf",
  pdfName: "Muhammad_Usama_Ahmed_CV.pdf",
};

export const profile = {
  name: "Muhammad Usama Ahmed",
  role: "DevOps & Full-Stack Software Engineer",
  email: "engrusama.dev@gmail.com",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/engr-usama-ahmed-890862241",
  github: "https://github.com/engrusamaahmed",
  // Contact form delivery: get a free access key at https://web3forms.com
  // (enter your email; the key arrives in your inbox) and paste it here.
  // It is safe to keep in the site's code; it can only send mail to you.
  web3formsAccessKey: "68784589-c58b-48a6-9fb6-31d4ab2f3943",
  // Rotated in the hero's typing line.
  roles: [
    "DevOps Engineer",
    "Full-Stack Developer",
    "Cloud Engineer",
    "AI & Automation Builder",
  ],
  openToWork: true,
};

export const stats = [
  { value: "4", label: "Years of experience" },
  { value: "2", label: "Cloud certifications" },
  { value: "10+", label: "Production projects" },
  { value: "3", label: "Countries served" },
];

const services = [
  {
    title: "Cloud & DevOps Engineer",
    icon: web,
  },
  {
    title: "Full-Stack Developer",
    icon: mobile,
  },
  {
    title: "Backend & API Engineer",
    icon: backend,
  },
  {
    title: "AI & Automation",
    icon: creator,
  },
];

// verifyUrl: paste your Credly / AWS verification link to show a "Verify" button.
const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    level: "Associate",
    issuer: "Amazon Web Services",
    logo: aws,
    accent: "#FF9900",
    verifyUrl: "",
  },
  {
    title: "Huawei Cloud Developer Associate",
    level: "HCCDA - Tech Essentials",
    issuer: "Huawei",
    logo: huawei,
    accent: "#FF0000",
    verifyUrl: "",
  },
];

const achievements = [
  {
    title: "Performance Excellence Award",
    year: "2026",
    issuer: "DevBatch Group of Companies",
    description:
      "Recognised company-wide for outstanding achievement and exceptional dedication as a Software Engineer.",
    presentedAt: "Presented by the Chairman at the DevBatch annual awards ceremony.",
    image: awardCard,
    fullImage: awardFull,
  },
];

const technologies = [
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "Kubernetes",
    icon: kubernetes,
  },
  {
    name: "Terraform",
    icon: terraform,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "NestJS",
    icon: nestjs,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextjs,
  },
  {
    name: "Vue JS",
    icon: vuejs,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "DevBatch · Lahore, Pakistan",
    icon: meta,
    iconBg: "#383E56",
    date: "May 2023 - Present",
    points: [
      "Full-stack and DevOps engineering across Saudi healthcare, US telecom and in-house enterprise products, from architecture and development through cloud deployment, CI/CD, security audits and production support.",
      "Almoosa Health Group (flagship): core full-stack engineer on the hospital management system's patient and admin portals, working across Vue.js, NestJS and PostgreSQL.",
      "Built an AI-powered chatbot that books patient appointments and gives personalised suggestions, and set up the CI/CD pipelines that build, test and deploy the portals.",
      "Ran security audits and enforced role-based access control to protect sensitive patient data.",
      "US Telecom (RedPocket, FreedomPop, Unreal Mobile): full-stack development with Node.js, React and REST APIs; containerized apps with Docker and deployed them to Kubernetes with Helm.",
      "Provisioned AWS infrastructure as code with Terraform, kept dev, staging and production consistent, and ran performance and security audits across all three platforms.",
      "NOAH ERP: building a complete ERP solution from scratch with React and NestJS, covering the full order lifecycle across Pakistan and China, with AI email replies and in-app AI agents.",
      "Developed DevBatch HRM and an admin dashboard, and automated business and engineering workflows with n8n and AI integrations.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Magnus Mage · Lahore, Pakistan",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jan 2022 - Apr 2023",
    points: [
      "Developed responsive frontends for the V2F and Liboex cryptocurrency exchanges and the Nynx web project.",
      "Turned designs into reusable, responsive UI components and integrated them with REST APIs.",
    ],
  },
];

const testimonials = [];

const TELECOM_CASE_STUDY = {
      client: "US telecom (RedPocket, FreedomPop, Unreal Mobile)",
      role: "Full-stack & DevOps engineer",
      challenge:
        "Three customer-facing telecom platforms needed new features shipped often, with consistent environments and releases that were safe to roll back.",
      built: [
        "Full-stack features across all three brands with Node.js, React and REST APIs.",
        "Containerized the applications with Docker and deployed them to Kubernetes with Helm charts for repeatable, versioned releases with easy rollbacks.",
        "Provisioned and managed AWS infrastructure as code with Terraform, keeping development, staging and production consistent.",
        "CI/CD pipelines and monitoring of Linux-based environments.",
        "Performance and security audits across the platforms.",
      ],
      outcome:
        "Less manual release work, fewer deployment errors, faster resolution of production issues, and faster, more stable and more secure platforms.",
      stack: ["Node.js", "React", "Docker", "Kubernetes", "Helm", "Terraform", "AWS", "CI/CD", "Linux"],
    };

const projects = [
  {
    name: "Almoosa Health Group",
    description:
      "Hospital management system for one of Saudi Arabia's leading healthcare groups: a patient portal and an admin portal, with an AI chatbot that books appointments and gives personalised suggestions. Role-based access control and security audits protect patient data.",
    tags: [
      { name: "Vue", color: "blue-text-gradient" },
      { name: "NestJS", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
      { name: "AI", color: "blue-text-gradient" },
      { name: "CI/CD", color: "green-text-gradient" },
    ],
    image: almoosaProject,
    caseStudy: {
      client: "Almoosa Health Group, Saudi Arabia",
      role: "Core full-stack engineer (flagship project)",
      challenge:
        "One of Saudi Arabia's leading healthcare groups needed a hospital management system with a patient portal and an admin portal, handling sensitive patient data and frequent releases.",
      built: [
        "Frontend (Vue.js), backend (NestJS) and database (PostgreSQL) work across both portals.",
        "An AI-powered chatbot that books patient appointments and gives personalised suggestions.",
        "CI/CD pipelines that automate build, test and deployment of the portals.",
        "PostgreSQL schemas for patient, appointment and administrative data that stay fast as data grows.",
        "Security audits and role-based access control to protect patient data.",
      ],
      outcome:
        "A faster, self-service booking journey for patients, and frequent, reliable releases that meet healthcare security expectations.",
      stack: ["Vue.js", "NestJS", "PostgreSQL", "AI Chatbot", "CI/CD", "RBAC"],
    },
    source_code_link: "https://patientportal.almoosahospital.com.sa/auth/user/dashboard",
  },
  {
    name: "NOAH ERP",
    caseStudy: {
      client: "NOAH ERP (ongoing)",
      role: "Full-stack engineer, building from scratch",
      challenge:
        "Run an organisation's whole order lifecycle, from customer orders through production to shipment, across operations in Pakistan and China, in one system.",
      built: [
        "A complete ERP solution built from scratch with React and NestJS.",
        "Order lifecycle management from customer order to production to shipment.",
        "Role-based workspaces for teams, HR, managers, team leads, developers and designers.",
        "AI that drafts email replies, and AI agents that answer user queries inside the platform.",
      ],
      outcome:
        "One platform for the whole organisation, with AI taking routine email and support questions off the team.",
      stack: ["React", "NestJS", "AI Agents", "AI Email Automation", "RBAC"],
    },
    description:
      "Complete ERP system built from scratch. It runs the full order lifecycle, from customer orders through production to shipment, across Pakistan and China, with role-based workspaces, AI email replies and AI agents that answer user queries.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "NestJS", color: "green-text-gradient" },
      { name: "AI Agents", color: "pink-text-gradient" },
    ],
    image: null,
    source_code_link: "",
  },
  {
    name: "RedPocket",
    caseStudy: TELECOM_CASE_STUDY,
    description:
      "Customer-facing platform for a US wireless carrier. Full-stack features with Node.js and React, shipped as Docker containers to Kubernetes with Helm, on AWS infrastructure managed with Terraform.",
    tags: [
      { name: "Node.js", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "Kubernetes", color: "pink-text-gradient" },
      { name: "Terraform", color: "blue-text-gradient" },
    ],
    image: redpocket,
    source_code_link: "https://www.redpocket.com/",
  },
  {
    name: "FreedomPop",
    caseStudy: TELECOM_CASE_STUDY,
    description:
      "US telecom brand's web platform. Built and maintained features, CI/CD pipelines and Linux environments, and ran performance and security audits to improve speed, stability and security.",
    tags: [
      { name: "Node.js", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "Docker", color: "pink-text-gradient" },
      { name: "AWS", color: "blue-text-gradient" },
    ],
    image: freedompop,
    source_code_link: "https://freedompop.com/",
  },
  {
    name: "Unreal Mobile",
    caseStudy: TELECOM_CASE_STUDY,
    description:
      "US telecom brand's customer site and service management. Responsive web and mobile frontend, REST API integration and repeatable, versioned releases through Helm charts.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "REST APIs", color: "green-text-gradient" },
      { name: "Helm", color: "pink-text-gradient" },
    ],
    image: unrealmobile,
    source_code_link: "https://www.unrealmobile.com/",
  },
  {
    name: "DevBatch HRM",
    description:
      "Internal HRM with user and admin dashboards: employee records, check-in and check-out attendance, leaves and employee information.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Redux", color: "green-text-gradient" },
      { name: "Material UI", color: "pink-text-gradient" },
    ],
    image: dashboard,
    source_code_link: "https://github.com/usama2333/devbatch-Hrm",
  },
  {
    name: "Admin Dashboard",
    description:
      "Admin dashboard that presents business data as tables, charts and graphs, with light and dark modes.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Charts", color: "green-text-gradient" },
      { name: "Material UI", color: "pink-text-gradient" },
    ],
    image: dashboardProject,
    source_code_link: "https://github.com/usama2333/Admin-Dash-Board",
  },
  {
    name: "V2F Crypto Exchange",
    description:
      "Responsive frontend for a cryptocurrency exchange, built from designs as reusable UI components integrated with REST APIs.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "REST APIs", color: "green-text-gradient" },
      { name: "Material UI", color: "pink-text-gradient" },
    ],
    image: v2fExchangeProject,
    source_code_link: "",
  },
  {
    name: "Liboex Exchange",
    description:
      "Cryptocurrency exchange frontend that handles API data with Redux Toolkit and shows it in tables, with loaders and error handling.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Redux", color: "green-text-gradient" },
      { name: "Material UI", color: "pink-text-gradient" },
    ],
    image: liboexProject,
    source_code_link: "",
  },
  {
    name: "Nynx",
    description:
      "Marketplace where clients hire freelancers and developers for their projects, giving both sides a place to offer and buy services.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Redux", color: "green-text-gradient" },
      { name: "Material UI", color: "pink-text-gradient" },
    ],
    image: nynxProject,
    source_code_link: "",
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  certifications,
  achievements,
};
