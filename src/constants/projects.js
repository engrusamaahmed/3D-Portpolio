// Image files live in /public/projects and are referenced by URL, so opening
// the site does not download them. Works.jsx waits until the grid is near
// the viewport before setting these as img src.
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
    image: "/projects/almoosa.webp",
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
    image: "/projects/redpocket.webp",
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
    image: "/projects/freedompop.webp",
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
    image: "/projects/unrealmobile.webp",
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
    image: "/projects/hrm.webp",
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
    image: "/projects/admin-dashboard.webp",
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
    image: "/projects/v2f.webp",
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
    image: "/projects/liboex.webp",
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
    image: "/projects/nynx.webp",
    source_code_link: "",
  },
];

export default projects;
