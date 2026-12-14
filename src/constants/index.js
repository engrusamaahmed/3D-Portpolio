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
  helm,
  terraform,
  nestjs,
  nextjs,
  vuejs,
  postgresql,
  huawei,
  azure,
  tailwind,
  javascript,
  ai,
  cicd,
  githubMark,
  postman,
  devbatch,
  magnus,
} from "../assets";
import awardCard from "../assets/award-card.webp";
import awardFull from "../assets/award-full.webp";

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
  linkedin: "https://www.linkedin.com/in/engrusamaahmed/",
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
  { name: "AWS", icon: aws },
  { name: "Azure", icon: azure },
  { name: "Huawei", icon: huawei },
  { name: "Docker", icon: docker },
  { name: "Kubernetes", icon: kubernetes },
  { name: "Helm", icon: helm },
  { name: "Terraform", icon: terraform },
  { name: "CI/CD", icon: cicd },
  { name: "GitHub", icon: githubMark },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "Node JS", icon: nodejs },
  { name: "NestJS", icon: nestjs },
  { name: "Postman", icon: postman },
  { name: "React JS", icon: reactjs },
  { name: "Next JS", icon: nextjs },
  { name: "Vue JS", icon: vuejs },
  { name: "Tailwind", icon: tailwind },
  { name: "PostgreSQL", icon: postgresql },
  { name: "MongoDB", icon: mongodb },
  { name: "AI", icon: ai },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "DevBatch · Lahore, Pakistan",
    icon: devbatch,
    iconBg: "#0057D8",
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
    icon: magnus,
    iconBg: "#2E9BFF",
    date: "Jan 2022 - Apr 2023",
    points: [
      "Developed responsive frontends for the V2F and Liboex cryptocurrency exchanges and the Nynx web project.",
      "Turned designs into reusable, responsive UI components and integrated them with REST APIs.",
    ],
  },
];

const testimonials = [];

export {
  services,
  technologies,
  experiences,
  testimonials,
  certifications,
  achievements,
};
