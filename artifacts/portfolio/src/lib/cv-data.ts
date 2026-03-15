export const projects = [
  {
    title: "EHJZ Platform",
    description: "Core platform including mobile apps, admin dashboards, and partner portals. Features JWT auth, payment workflows, order management, and medical center integrations.",
    tech: ["React Native", "Next.js", ".NET 8", "MongoDB", "PostgreSQL", "Docker"],
    liveUrl: "",
    githubUrl: "",
    type: "mobile" as const,
  },
  {
    title: "Real-time Chat App",
    description: "Mobile chat application with real-time messaging features built using ZegoCloud. Supports multi-user rooms and instant message delivery.",
    tech: ["Kotlin", "Java", "ZegoCloud", "Firebase"],
    liveUrl: "",
    githubUrl: "",
    type: "mobile" as const,
  },
  {
    title: "Enterprise Web Application",
    description: "Secure, scalable web app with multi-role access control, Azure AD integration, and CI/CD pipelines. Achieved 45% faster loading speed.",
    tech: [".NET Core", "Blazor", "Azure", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "",
    type: "web" as const,
  },
  {
    title: "Scholar Indexing Portal",
    description: "Dynamic web application with REST API integrations, payment gateway processing, social login, and multi-platform support.",
    tech: ["PHP", "Laravel", "Python", "Django", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "",
    type: "web" as const,
  },
];

export const personalInfo = {
  name: "Your Name",
  title: "Senior Full Stack Developer",
  location: "Doha, Qatar (valid work visa)",
  summary:
    "Results-driven Full Stack Developer with over 7 years of experience developing secure, scalable, and user-friendly web and mobile applications. Specialized in .NET technologies including ASP.NET, C#, .NET MAUI, and SQL Server. Proven experience with AI integration, REST APIs, secure coding practices, and enterprise-level development. Adept at delivering full-cycle software solutions from architecture to deployment. Passionate about clean code, agile collaboration, and delivering high-performance enterprise solutions.",
  email: "hello@yourdomain.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
};

export const experiences = [
  {
    id: "ehjz",
    title: "Senior Full-Stack Developer",
    company: "Ehjz for Services and Trading",
    period: "2025 – Present",
    location: "Doha, Qatar",
    bullets: [
      "Developed and maintained EHJZ's core platforms, including mobile apps, admin dashboards, and partner portals using React Native, Next.js, .NET 8, MongoDB, and PostgreSQL.",
      "Built scalable backend APIs with JWT authentication, payment workflows, order management, and medical center integrations.",
      "Deployed and managed applications using Docker, Nginx, and Azure Linux servers, including domain routing and SSL.",
      "Implemented UI/UX improvements and responsive designs using Tailwind CSS, MudBlazor, and custom shared components.",
      "Led troubleshooting, performance optimization, and cross-team coordination with designers, operations, and management.",
      "Integrated third-party services such as Google Maps, FilePond upload service, universal deep linking, and internal media APIs.",
    ],
    tech: ["React Native", "Next.js", ".NET 8", "MongoDB", "PostgreSQL", "Docker", "Azure"],
  },
  {
    id: "nasser",
    title: "Backend Developer | Programmer",
    company: "Nasser Technology and Services",
    period: "01/2023 – 12/2024",
    location: "Doha, Qatar",
    bullets: [
      "Built a mobile chat application using Kotlin, Java, and ZegoCloud with real-time messaging features.",
      "Developed and delivered web applications using .NET Core and Blazor, including secure, scalable backend systems.",
      "Implemented JWT-based authentication, ASP.NET Core Identity, and multi-role access control.",
      "Integrated and managed Azure cloud services (App Services, Blob Storage, Functions, Logic Apps) for deployment and automation.",
      "Developed and optimized RESTful APIs, securing them with OAuth2, JWT, and Azure AD.",
      "Led Agile processes, including sprint planning, code reviews, and project documentation.",
      "Improved performance and security, achieving 45% faster loading speed and higher SEO results.",
      "Ensured full responsiveness using Bootstrap and modern frontend practices.",
      "Managed CI/CD pipelines using Azure DevOps and GitHub Actions, enabling smooth deployments.",
      "Optimized databases across PostgreSQL, MySQL, and MongoDB, ensuring high performance and reliability.",
      "Implemented real-time monitoring and logging using Azure Application Insights and Log Analytics.",
    ],
    tech: [".NET Core", "Blazor", "Kotlin", "Java", "Azure", "CI/CD", "SQL/NoSQL"],
  },
  {
    id: "scholar",
    title: "Full-stack Developer",
    company: "Scholar Indexing Society",
    period: "2021 – 09/2022",
    location: "Sunyani, Ghana",
    bullets: [
      "Built dynamic web applications using PHP (Laravel, CodeIgniter, Symfony) and integrated REST APIs for mobile and web clients.",
      "Developed scalable APIs using Python (Django), Firebase, and third-party integrations including payment gateways.",
      "Optimized PostgreSQL and MySQL databases for performance, uptime, and efficient query handling.",
      "Implemented secure authentication flows and created responsive front-end interfaces using JavaScript and modern CSS.",
      "Designed UI/UX layouts and prototypes using Figma.",
      "Maintained enterprise applications and developed new modules to improve business workflows.",
      "Participated in testing, debugging, and documentation across full development cycles.",
      "Integrated external services such as social logins and payment systems through robust RESTful APIs.",
    ],
    tech: ["PHP", "Laravel", "Python", "Django", "MySQL", "JavaScript", "Figma"],
  },
  {
    id: "teamapt",
    title: "Backend Developer",
    company: "TeamApt Limited",
    period: "09/2019 – 12/2020",
    location: "Lagos, Nigeria",
    bullets: [
      "Built modern, responsive user interfaces using ReactJS, JavaScript, and Tailwind CSS.",
      "Designed APIs with PHP and integrated third-party services.",
      "Created optimized database queries and structures with MySQL.",
      "Implemented frontend optimizations for improved page load times.",
      "Worked with version control systems (Git) for collaborative development.",
    ],
    tech: ["ReactJS", "JavaScript", "PHP", "MySQL", "Tailwind CSS"],
  },
  {
    id: "acme",
    title: "Computer Engineer | IT Support",
    company: "ACME Computer Solution",
    period: "07/2016 – 01/2018",
    location: "Lagos, Nigeria",
    bullets: [
      "Diagnosed and resolved complex PC hardware issues.",
      "Provided comprehensive IT support and technical consultation.",
      "Advised customers on technology solutions tailored to their specific needs and budgets.",
    ],
    tech: ["IT Support", "Hardware", "Consulting", "Troubleshooting"],
  },
];

export const skills = [
  {
    category: "Frontend",
    proficiency: 90,
    items: ["React", "Next.js", "Blazor", "JavaScript/TypeScript", "Tailwind CSS", "Bootstrap", "HTML5/CSS3", "MudBlazor"],
  },
  {
    category: "Backend",
    proficiency: 95,
    items: ["ASP.NET Core", "C#", ".NET 8", "Node.js", "PHP (Laravel/Symfony)", "Python (Django)", "REST APIs", "GraphQL"],
  },
  {
    category: "Mobile",
    proficiency: 80,
    items: ["React Native", ".NET MAUI", "Kotlin", "Java"],
  },
  {
    category: "Cloud & DevOps",
    proficiency: 85,
    items: ["Azure", "Docker", "Nginx", "CI/CD", "GitHub Actions", "SSL/Domain Management"],
  },
  {
    category: "Databases",
    proficiency: 90,
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "Firebase"],
  },
  {
    category: "Tools & Practices",
    proficiency: 95,
    items: ["Git", "Agile/Scrum", "Figma", "JWT/OAuth2", "Azure AD", "Application Insights"],
  },
];
