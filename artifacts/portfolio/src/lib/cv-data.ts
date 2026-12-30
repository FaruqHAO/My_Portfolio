export const projects = [
  {
    title: "Baosat Dual-Mode 3D Tower Showcase",
    description: "Interactive 3D tower showcase with residential viewing mode. Built as a React and TypeScript experience with Vite and Three.js / React Three Fiber, then packaged for deployment with Docker and a lightweight Node.js static server.",
    tech: ["React", "TypeScript", "Vite", "Three.js", "React Three Fiber", "Node.js", "Docker"],
    liveUrl: "https://baosat3dtower.baosat.dpdns.org/?mode=residential",
    githubUrl: "",
    image: "images/baosat-3d-tower.svg",
    type: "web" as const,
  },
  {
    title: "Taasees",
    description: "Consultancy platform with an Arabic right-to-left interface, service requests, an administration dashboard and SADAD payments.",
    tech: ["React", "ASP.NET Core", "Vite", "Supabase", "SADAD"],
    liveUrl: "https://taasees.qa",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
  {
    title: "The Jadwa",
    description: "Arabic RTL client portal for project submissions, progress tracking, reviews, file delivery and administration.",
    tech: ["Next.js", "React", "ASP.NET Core", "MongoDB"],
    liveUrl: "https://the-jadwa34.com",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
  {
    title: "EHJZ Healthcare Platform",
    description: "Healthcare booking platform with separate medical-centre, hospital and administration dashboards, mobile apps and payment workflows.",
    tech: ["ASP.NET Core", "React", "React Native", "Expo", "DIBSY"],
    liveUrl: "https://ehjz.qa",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
  {
    title: "Kafu Tender",
    description: "Business services marketplace with supplier offers, negotiation, agreements and an administration dashboard.",
    tech: ["Next.js"],
    liveUrl: "https://kafutender.com",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
  {
    title: "Ticketing System",
    description: "Helpdesk workflow system built with Clean Architecture, role-based access control and automated tests.",
    tech: [".NET", "Angular", "PostgreSQL", ".NET Aspire"],
    liveUrl: "",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
  {
    title: "OCRSystem",
    description: "Document-processing system with a web interface, API and unit tests.",
    tech: ["React", "ASP.NET Core", "Python", "FastAPI", "MongoDB"],
    liveUrl: "",
    githubUrl: "",
    image: "",
    type: "web" as const,
  },
];

export const personalInfo = {
  name: "Faruq Akintunde Odetola",
  role: "Full Stack Developer",
  title: "Full Stack Developer | C# / ASP.NET Core | React / Next.js / TypeScript | EF Core & SQL | Azure",
  location: "Doha, Qatar",
  phone: "+974 3319 7354",
  summary:
    "Full stack developer with around seven years of software development experience, including over three years with C#, ASP.NET Core and Entity Framework Core, and front-end work in React, Next.js and TypeScript. Has built business systems, admin portals and dashboards for companies in Qatar, including Arabic right-to-left web interfaces. Currently at a construction and building-materials company, where I designed and delivered the system that manages its stock, procurement, sales, orders and deliveries. Previously built healthcare booking dashboards, an administration portal and mobile applications at EHJZ. Works across the whole product: data model, REST APIs, user interface, deployment and production support.",
  email: "faruqodetola1@gmail.com",
  github: "https://github.com/FaruqHAO",
  linkedin: "https://linkedin.com/in/odetola-faruq-595b26194",
};

export const experiences = [
  {
    id: "sarh-alqema",
    title: "Senior Full Stack Developer",
    company: "Sarh Alqema Services and General Contracting",
    period: "Feb 2026 – Present",
    location: "Qatar",
    bullets: [
      "Responsible for the design, development, deployment and support of the company’s internal business software.",
      "Designed and developed an inventory management system tracking stock, incoming purchases, sales, customer orders and deliveries.",
      "Developed backend services and RESTful APIs using C# and ASP.NET Core, and built the administrative web application using Blazor.",
      "Designed database structures and business workflows to improve inventory visibility, stock tracking and operational record-keeping.",
      "Integrated the Medusa platform and its administration capabilities to support product management, customer orders and procurement records.",
      "Implemented Redis caching to support application performance and integrated barcode scanning for product identification and inventory operations.",
      "Containerised and deployed the application with Docker for on-premises company hosting.",
    ],
    tech: ["C#", "ASP.NET Core", "Blazor", "Medusa", "Redis", "Barcode Scanning", "Docker"],
  },
  {
    id: "ehjz",
    title: "Senior Full Stack Developer",
    company: "EHJZ Trading & Services",
    period: "May 2025 – Feb 2026",
    location: "Doha, Qatar",
    bullets: [
      "Responsible for the company website, medical-centre and hospital dashboards, administration portal and mobile applications.",
      "Developed backend services and REST APIs using ASP.NET Core; built web interfaces and administrative dashboards using React.",
      "Developed and maintained healthcare booking workflows for medical centres and hospitals.",
      "Built cross-platform Android and iOS applications using React Native and Expo; managed mobile testing, releases and API integration across web and mobile.",
      "Set up Azure DevOps pipelines to deploy applications to Azure and other hosting environments.",
      "Configured server infrastructure and Docker deployments; handled production troubleshooting, maintenance, backups and access controls.",
      "Integrated DIBSY payment services and implemented an AI-assisted nearby medical-centre discovery feature.",
    ],
    tech: ["ASP.NET Core", "React", "React Native", "Expo", "Azure DevOps", "Docker", "DIBSY"],
  },
  {
    id: "nasser",
    title: "Backend Software Engineer",
    company: "Nasser Technology & Services",
    period: "Oct 2023 – Dec 2024",
    location: "Doha, Qatar",
    bullets: [
      "Developed backend services and REST APIs using ASP.NET Core and built a Blazor administration platform for a social media application.",
      "Managed API integrations through Azure API Management.",
      "Integrated Firebase and ZEGO Cloud services; developed Android chat and video-meeting features using Kotlin and Jetpack Compose.",
      "Implemented OCR functionality to extract information from submitted images and Qatar IDs, integrating Google Cloud OCR and Video Intelligence services.",
    ],
    tech: ["ASP.NET Core", "Blazor", "Azure API Management", "Firebase", "ZEGO Cloud", "Kotlin", "Jetpack Compose", "Google Cloud OCR"],
  },
  {
    id: "scholar",
    title: "Full Stack Developer",
    company: "Scholar Indexing Society",
    period: "Jan 2021 – Jun 2023",
    location: "Sunyani, Ghana",
    bullets: [
      "Developed and maintained three websites, including backend functionality for an academic journal collection platform serving educational institutions.",
      "Developed event-management and payment workflows using Paystack, along with website features and backend integrations.",
    ],
    tech: ["PHP", "JavaScript", "AJAX", "Paystack", "REST APIs"],
  },
  {
    id: "teamapt",
    title: "Backend Developer (Remote)",
    company: "TeamApt Limited",
    period: "Sep 2019 – Dec 2020",
    location: "Lagos, Nigeria (Remote)",
    bullets: [
      "Developed PHP backend APIs and application functionality (PHP, JavaScript, AJAX) for an inventory management application, supporting integration between backend services and frontend interfaces.",
    ],
    tech: ["PHP", "JavaScript", "AJAX", "Backend APIs"],
  },
  {
    id: "acme",
    title: "Computer Engineer and IT Support",
    company: "ACME Computer Solution",
    period: "Jul 2016 – Jan 2018",
    location: "Lagos, Nigeria",
    bullets: [
      "Diagnosed and resolved hardware, operating-system and network issues; installed and configured systems and applications; provided IT support and basic network administration.",
    ],
    tech: ["IT Support", "Hardware", "Operating Systems", "Networking"],
  },
];

export const skills = [
  {
    category: ".NET & Backend",
    items: ["C#", ".NET", "ASP.NET Core Web API", "Entity Framework Core", "LINQ", "REST APIs", "Blazor", ".NET Aspire"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "Angular", "HTML5", "CSS3", "Admin Portals", "Dashboards", "Arabic RTL Interfaces"],
  },
  {
    category: "SQL & Data",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Database Design", "Query Writing", "MongoDB", "Redis", "Supabase"],
  },
  {
    category: "Azure & DevOps",
    items: ["Azure App Service", "Azure API Management", "Microsoft Entra ID", "Azure DevOps Pipelines", "CI/CD", "GitHub Actions", "Git", "Docker", "Linux"],
  },
  {
    category: "Security & Integration",
    items: ["Role-Based Access Control", "JWT", "OAuth2", "OpenID Connect", "DIBSY", "SADAD", "Paystack", "Webhooks"],
  },
  {
    category: "Practices",
    items: ["Clean Architecture", "SOLID", "Automated Testing", "Code Reviews", "Swagger/OpenAPI", "Technical Documentation", "Agile/Scrum"],
  },
];

export const education = [
  {
    degree: "Master of Information Technology (Online – In Progress)",
    institution: "Miva Open University",
    period: "Feb 2026 – Jun 2027 (expected)",
    description: "Online master's programme.",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Ghana",
    period: "2017 – 2021",
    description: "",
  },
];

export const certifications = [
  "Nintex Certified Expert: K2 Cloud for SharePoint – Practitioner (2026)",
  "K2 IT Developer",
  "Nintex for SharePoint",
];

export const training = [
  "Microsoft AZ-204 (Azure Developer) – training certificate; certification exam not yet taken",
  "Microsoft AZ-305 (Azure Solutions Architect) – training certificate; certification exam not yet taken",
  "Additional training: AWS DevOps, Advanced SQL, Oracle SQL, Cybersecurity, PHP and Kotlin development",
];
