export const navLinks = [
  { id: 1, name: "Home", href: "#home" },
  { id: 2, name: "Skills", href: "#skills" },
  { id: 3, name: "Experience", href: "#experience" },
  { id: 4, name: "Education", href: "#education" },
  { id: 5, name: "Projects", href: "#projects" },
  { id: 6, name: "Contact", href: "#contact" },
];

export const myProjects = [
  {
    title: "High-Availability Microservices Platform",
    desc: "Designed and delivered resilient microservices with 99.9% availability for web-based applications at scale.",
    subdesc:
      "Focused on low-latency APIs, automated deployments, and reliability improvements across cloud and on-prem environments.",
    href: "https://linkedin.com/in/junjiefeng84/",
    hrefLabel: "Details",
    source: "",
    sourceLabel: "",
    logo: "projects/microservices.svg",
    logoStyle: {
      backgroundColor: "#b18eff",
      background:
        "linear-gradient(0deg, #B18EFF50, #B18EFF50), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(177, 142, 255, 1)",
      boxShadow: "0px 0px 60px 0px rgba(177, 142, 255, 0.3)",
    },
    tags: [
      { id: 1, name: "React", path: "icons/react.svg" },
      { id: 2, name: "Node.js", path: "icons/nodejs.svg" },
      { id: 3, name: "Go", path: "icons/go.svg" },
      { id: 4, name: "AWS", path: "icons/aws.svg" },
      { id: 5, name: "Docker", path: "icons/docker.svg" },
      { id: 6, name: "GitHub", path: "icons/github-icon.svg" },
    ],
  },
  {
    title: "CI/CD, Testing, and Release Automation",
    desc: "Implemented CI/CD pipelines with automated testing and streamlined release workflows for faster and safer delivery.",
    subdesc:
      "Reduced deployment risk through automation, performance optimization, and consistent DevOps practices.",
    href: "https://linkedin.com/in/junjiefeng84/",
    hrefLabel: "Details",
    source: "",
    sourceLabel: "",
    logo: "projects/cicd.svg",
    logoStyle: {
      backgroundColor: "#4FC3F7",
      background:
        "linear-gradient(0deg, #4FC3F750, #4FC3F750), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(79, 195, 247, 1)",
      boxShadow: "0px 0px 60px 0px rgba(79, 195, 247, 0.3)",
    },
    tags: [
      { id: 1, name: "TypeScript", path: "icons/typescript-icon.svg" },
      { id: 2, name: "Node.js", path: "icons/nodejs.svg" },
      { id: 3, name: "GitHub", path: "icons/github-icon.svg" },
      { id: 4, name: "Docker", path: "icons/docker.svg" },
      { id: 5, name: "AWS", path: "icons/aws.svg" },
    ],
  },
  {
    title: "Legacy Modernization to Cloud Microservices",
    desc: "Migrated legacy applications to decoupled web apps and cloud-based microservices to improve maintainability and scalability.",
    subdesc:
      "Improved API performance and caching by 25%, while mentoring engineers and interns within Agile teams.",
    href: "https://linkedin.com/in/junjiefeng84/",
    hrefLabel: "Details",
    source: "",
    sourceLabel: "",
    logo: "projects/legacy-migration.svg",
    logoStyle: {
      backgroundColor: "#A0F0BC",
      background:
        "linear-gradient(0deg, #A0F0BC50, #A0F0BC50), linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(208, 213, 221, 0.85) 100%)",
      border: "0.2px solid rgba(160, 240, 188, 1)",
      boxShadow: "0px 0px 60px 0px rgba(135, 234, 174, 0.4)",
    },
    tags: [
      { id: 1, name: "Go", path: "icons/go.svg" },
      { id: 2, name: "Node.js", path: "icons/nodejs.svg" },
      { id: 3, name: "PostgreSQL", path: "icons/postgresql.svg" },
      { id: 4, name: "AWS", path: "icons/aws.svg" },
      { id: 5, name: "Docker", path: "icons/docker.svg" },
    ],
  },
];

export const workExperiences = [
  {
    id: 1,
    company: "Pacific Technology Solutions",
    position: "Full Stack Developer",
    duration: "01/2023 - Present · Irvine, California, USA",
    icon: "logo.svg",
    duties: [
      "Built React.js, Node.js, and Go applications for 100K+ users, increasing engagement by 35%.",
      "Designed high-availability microservices (99.9%) and implemented CI/CD, automated testing, and cloud/on-prem deployments.",
      "Optimized API performance and asset loading, improving speed by 40%.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Go (Golang)",
      "REST & GraphQL APIs",
      "CI/CD",
      "Docker",
      "AWS (EKS, EC2, S3, SQS)",
      "GitHub",
    ],
  },
  {
    id: 2,
    company: "NorthStar Cloud Solutions",
    position: "Senior Full Stack Engineer",
    duration: "03/2019 - 12/2021 · Los Angeles, CA, USA",
    icon: "logo.svg",
    duties: [
      "Developed web apps with React.js, Node.js, Go, and TypeScript for 50K+ daily users.",
      "Built REST APIs and microservices for scalable systems.",
      "Deployed to cloud/on-prem and maintained DevOps workflows.",
      "Led projects and supported Agile delivery.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Go (Golang)",
      "REST & GraphQL APIs",
    ],
  },
  {
    id: 3,
    company: "West Coast Fulfillment",
    position: "Senior Full Stack Engineer",
    duration: "01/2016 - 02/2019 · Los Angeles, CA, USA",
    icon: "logo.svg",
    duties: [
      "Developed high-volume Node.js and Go systems with relational databases, applying SOLID principles and design patterns while reviewing architecture.",
      "Delivered enterprise solutions with CRM/ECM integration and mentored engineers within Agile teams.",
    ],
    technologies: [
      "Node.js",
      "Go (Golang)",
      "PostgreSQL",
      "MySQL",
      "GitHub",
    ],
  },
  {
    id: 4,
    company: "ProCore Productions",
    position: "Full Stack Engineer",
    duration: "07/2015 - 12/2016 · Gardena, CA, USA",
    icon: "logo.svg",
    duties: [
      "Migrated legacy apps to cloud microservices and built decoupled web apps.",
      "Optimized APIs and caching by 25% and mentored interns in Agile teams.",
    ],
    technologies: [
      "Node.js",
      "Go (Golang)",
      "REST & GraphQL APIs",
      "AWS (EKS, EC2, S3, SQS)",
      "Docker",
      "CI/CD",
      "GitHub",
    ],
  },
];

export const socialLinks = [
  { url: "mailto:julian.feng.us26@outlook.com" },
  { url: "https://linkedin.com/in/junjiefeng84/" },
  { url: "https://github.com/ldev2026" },
];

export const skills = [
  "React",
  "React Native",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "HTML5",
  "CSS3",
  "Redux",
  "Responsive Design",
  "Go (Golang)",
  "Node.js",
  "REST & GraphQL APIs",
  "WebSockets",
  "AWS (EKS, EC2, S3, SQS)",
  "Docker",
  "CI/CD",
  "GitHub",
  "PostgreSQL",
  "MySQL",
  "OpenAI Copilot",
  "Codex",
];

export const education = [
  {
    school: "California Lutheran University",
    degree: "Bachelor of Science in Computer Science",
    duration: "09/2012 - 06/2015",
  },
];

export const certifications = [
  "AWS Certified Developer – Associate",
  "Certified Shopify Developer",
];
