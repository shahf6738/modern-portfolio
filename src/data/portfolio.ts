export type Project = {
  id: string;
  title: string;
  description: string;
  link: string;
};
export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

const data = {
  name: "Shah Faisal Ahmad",
  location: "Srinagar, Jammu & Kashmir, India",
  phone: "+91 7780-846120",
  email: "shahfaisal3867@gmail.com",
  github: "https://github.com/shahf6738",
  linkedin: "https://www.linkedin.com/in/shah-faisal-ba4a71212/",
  summary:
    "Software Engineer with 3.5+ years of experience building scalable, high-performance web applications with React.js, Next.js, and TypeScript. Experienced in frontend architecture, reusable component libraries, performance optimisation, Node.js, C#, ASP.NET Core, REST APIs, GraphQL, SQL Server, and enterprise SaaS products.",
  skills: [
    {
      category: "Frontend",
      items: [
        {
          name: "React.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        },
        {
          name: "Next.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        },
        {
          name: "TypeScript",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        },
        {
          name: "JavaScript (ES6+)",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        },
        {
          name: "HTML5",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        },
        {
          name: "CSS3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        },
        {
          name: "Redux Toolkit",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
        },
        // {
        //   name: "Tailwind CSS",
        //   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        // },
        {
          name: "Material UI",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
        },
      ],
    },
    {
      category: "Backend",
      items: [
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "Express",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
        },
        {
          name: "C# / .NET",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
        },
        {
          name: "ASP.NET Core",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg",
        },
        {
          name: "REST APIs",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
        },
        // {
        //   name: "GraphQL",
        //   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
        // },
      ],
    },
    {
      category: "Databases",
      items: [
        {
          name: "SQL Server",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
        },
        {
          name: "SQL",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        },
        // {
        //   name: "MongoDB",
        //   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
        // },
        // {
        //   name: "Firebase",
        //   icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
        // },
      ],
    },
    {
      category: "Testing & Tools",
      items: [
        {
          name: "Cypress",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypressio/cypressio-original.svg",
        },
        {
          name: "Git",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        },
        {
          name: "Docker",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        },
        {
          name: "Figma",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
        },
      ],
    },
    {
      category: "Platforms & Engineering",
      items: [
        {
          name: "OpenSearch Dashboards (OSD)",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elasticsearch/elasticsearch-original.svg",
        },
        {
          name: "Performance Optimization",
          icon: "https://www.svgrepo.com/show/409878/rocket.svg",
        },
      ],
    },
  ],
  topSkills: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "C# / .NET",
    "Redux Toolkit",
    // "GraphQL",
    "SQL Server",
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Horizon Dream Vision",
      period: "September 2026 – Present",
      bullets: [
        "Developed and maintained the BusTracker application with React.js and JavaScript, building responsive interfaces for live trip monitoring, bus locations, and route reports.",
        "Integrated frontend applications with RESTful APIs and C# / .NET backend services to display real-time trip and driver data.",
        "Implemented data-driven tables with search, sorting, pagination, and auto-refresh in responsive layouts.",
        "Troubleshot frontend–backend integration issues and improved existing components, API connectivity, SQL Server integration, and data rendering.",
      ],
    },
    // {
    //   role: "Software Engineer",
    //   company: "Ematrix Solutions",
    //   period: "January 2026 – September 2026",
    //   bullets: [
    //     "Built and maintained the backend API layer for an order aggregator platform using Node.js and Express.js, integrating 100+ external service providers.",
    //     "Designed and implemented an Express.js RBAC system for authentication and authorization across 1,000+ client applications.",
    //     "Automated pending-order status updates with Node.js, reducing manual effort from 3 minutes per order to processing 50 orders per second.",
    //     "Developed responsive Next.js interfaces in TypeScript with Redux for consistent order and status state.",
    //   ],
    // },
    {
      role: "Software Engineer",
      company: "Everlytics Data Science Pte Ltd",
      period: "August 2022 – January 2026",
      bullets: [
        "Designed and maintained accessible, high-performance React.js, Next.js App Router, and TypeScript applications for an AI-powered enterprise SaaS platform.",
        "Built a reusable UI component library with Elastic UI and React Hooks while enforcing design-system consistency.",
        "Created data-intensive 4Pointx interfaces with advanced tables, filtering, pagination across tens of thousands of records, expandable rows, drill-downs, dashboards, and real-time views.",
        "Integrated REST APIs and GraphQL, managed async workflows, Axios interceptors, JWT refresh, protected routes, and timezone handling.",
        "Managed state with Redux Toolkit and Context API across complex forms, modal pipelines, and validated multi-step journeys.",
        "Improved Core Web Vitals with virtualization, memoisation, React Profiler, code splitting, lazy loading, SSR, and SSG.",
        "Performed code reviews, debugging, production support, Cypress E2E testing, API and performance testing, security testing, and mentoring.",
      ],
    },
  ] as Experience[],
  education: [
    {
      degree: "Bachelor of Engineering (B.E.), Computer Engineering",
      school: "University of Kashmir",
      year: "2022",
    },
  ],
  projects: [
    {
      id: "healthcare-app",
      title: "Healthcare App",
      description:
        "Healthcare analytics dashboard built with React, TypeScript, Redux Toolkit, Firebase, and REST APIs.",
      link: "https://github.com/shahf6738/healthcare-app",
    },
    {
      id: "gallery-web-app",
      title: "Gallery Web App",
      description:
        "Responsive image gallery in React and TypeScript with browse, search, sort, select, and download features.",
      link: "https://github.com/shahf6738/gallery-web-app",
    },
    {
      id: "contact-management-app",
      title: "Contact Management App",
      description:
        "React contact manager with full CRUD: create, search, edit, and delete contacts.",
      link: "https://github.com/shahf6738/contact-management-app",
    },
  ] as Project[],
  certifications: [
    {
      title: "Software Engineer",
      issuer: "HackerRank",
      link: "https://www.hackerrank.com/certificates/52b283fb71ec",
    },
    {
      title: "Frontend Developer (React)",
      issuer: "HackerRank",
      link: "https://www.hackerrank.com/certificates/3b16208b3620",
    },
    {
      title: "Node.js",
      issuer: "HackerRank",
      link: "https://www.hackerrank.com/certificates/70893016279f",
    },
    {
      title: "REST API",
      issuer: "HackerRank",
      link: "https://www.hackerrank.com/certificates/d8c936230b18",
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      link: "https://www.freecodecamp.org/certification/shahf6738/javascript-algorithms-and-data-structures",
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      link: "https://www.freecodecamp.org/certification/shahf6738/responsive-web-design",
    },
  ],
};

export default data;
