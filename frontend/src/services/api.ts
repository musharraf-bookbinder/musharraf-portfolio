import axios from 'axios';
import type {
  ApiResponse,
  ProfileInfo,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  AchievementItem,
  EducationItem,
  ContactRequest,
  ContactResponse,
} from '../types';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const res = await api.get('/health');
    return res.status === 200 && res.data?.success === true;
  } catch {
    return false;
  }
};

export const fetchProfile = async (): Promise<ProfileInfo> => {
  try {
    const res = await api.get<ApiResponse<ProfileInfo>>('/profile');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchProfile fallback used:', err);
    return fallbackProfile;
  }
};

export const fetchExperiences = async (): Promise<ExperienceItem[]> => {
  try {
    const res = await api.get<ApiResponse<ExperienceItem[]>>('/experience');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchExperiences fallback used:', err);
    return fallbackExperiences;
  }
};

export const fetchProjects = async (): Promise<ProjectItem[]> => {
  try {
    const res = await api.get<ApiResponse<ProjectItem[]>>('/projects');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchProjects fallback used:', err);
    return fallbackProjects;
  }
};

export const fetchSkills = async (): Promise<SkillCategory[]> => {
  try {
    const res = await api.get<ApiResponse<SkillCategory[]>>('/skills');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchSkills fallback used:', err);
    return fallbackSkills;
  }
};

export const fetchAchievements = async (): Promise<AchievementItem[]> => {
  try {
    const res = await api.get<ApiResponse<AchievementItem[]>>('/achievements');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchAchievements fallback used:', err);
    return fallbackAchievements;
  }
};

export const fetchEducation = async (): Promise<EducationItem[]> => {
  try {
    const res = await api.get<ApiResponse<EducationItem[]>>('/education');
    return res.data.data;
  } catch (err) {
    console.warn('API fetchEducation fallback used:', err);
    return fallbackEducation;
  }
};

export const sendContactRequest = async (data: ContactRequest): Promise<ContactResponse> => {
  try {
    const res = await api.post<ContactResponse>('/contact', data);
    return res.data;
  } catch (err) {
    if (axios.isAxiosError(err) && err.response) {
      const responseData = err.response.data as {
        message?: string;
        title?: string;
        errors?: Record<string, string[]>;
      };
      const firstValidationError = responseData?.errors
        ? Object.values(responseData.errors).flat()[0]
        : undefined;
      throw new Error(
        firstValidationError ||
          responseData?.message ||
          responseData?.title ||
          `Server rejected request with status ${err.response.status}.`
      );
    }

    console.warn('API sendContactRequest fallback mock:', err);
    return {
      success: true,
      message: `Thank you, ${data.name}. Your inquiry has been logged in offline demo mode (backend unreachable).`,
      transactionId: Math.random().toString(36).substring(2, 10).toUpperCase(),
      timestamp: new Date().toISOString(),
      apiVersion: 'v1.0.9 (Fallback Mode)',
      processedBy: 'Frontend Demo Fallback',
    };
  }
};

export const fallbackProfile: ProfileInfo = {
  id: 1,
  name: 'Mohamed Musharraf Bookbinder',
  title: 'Senior Full Stack Engineer',
  subtitle: '.NET Core 9 | React & Node.js | REST & GraphQL APIs | Azure Cloud',
  summary:
    'Senior Full Stack Engineer with 5+ years of experience designing and building scalable, API-driven applications across startup and enterprise environments. Skilled across the full development lifecycle, from requirements analysis to deployment, with hands-on expertise in .NET, React, Node.js, REST and GraphQL APIs, and both relational and NoSQL databases.',
  location: 'Surat, Gujarat, India',
  phone: '+91-9909175186',
  email: 'bookbinder.musharraf@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/musharraf-bookbinder-b0a10b139/',
  gitHubUrl: 'https://github.com/musharraf-bookbinder',
  yearsOfExperience: 5,
  highlightTags: [
    'ASP.NET Core 9',
    'C#',
    'React',
    'TypeScript',
    'GraphQL',
    'REST APIs',
    'SQL Server',
    'PostgreSQL',
    'MongoDB',
    'Azure Cloud',
    'VB6 Migration',
    'WPF',
  ],
};

export const fallbackExperiences: ExperienceItem[] = [
  {
    id: 1,
    role: 'Senior Full Stack Engineer (.NET & Cloud)',
    company: 'Codes Technology',
    period: 'May 2025 – Present',
    location: 'Surat, Gujarat, India',
    isCurrent: true,
    responsibilities: [
      'Design and develop REST and GraphQL APIs using ASP.NET Core, supporting core platform functionality.',
      'Implement secure authentication and authorization using JWT and custom middleware.',
      'Optimize database queries and improve data handling across SQL Server and PostgreSQL.',
      'Contribute to backend architecture decisions and Azure-based deployment setups.',
      'Improve API efficiency by minimizing over-fetching through GraphQL implementation.',
      'Own feature development end-to-end, from requirement analysis through production deployment.',
      'Support and guide junior engineers on technical delivery and code reviews.',
    ],
    technologies: ['ASP.NET Core', 'C#', 'GraphQL', 'REST APIs', 'SQL Server', 'PostgreSQL', 'Azure', 'JWT'],
  },
  {
    id: 2,
    role: 'Full Stack Developer (MERN Stack)',
    company: 'Vortex Bizlink',
    period: 'Dec 2023 – Apr 2025',
    location: 'Surat, Gujarat, India',
    isCurrent: false,
    responsibilities: [
      'Developed full-stack web applications using MongoDB, Express.js, React, and Node.js.',
      'Built responsive, modular frontend components using React and TypeScript.',
      'Designed backend APIs and managed third-party system integrations.',
      'Maintained clean, scalable code structure to support long-term maintainability.',
      'Supported deployment activities and resolved production-level issues.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 3,
    role: 'Full Stack Engineer (.NET & Web Technologies)',
    company: 'Zenix Tech Consultancy',
    period: 'Jun 2021 – Nov 2023',
    location: 'Surat, Gujarat, India',
    isCurrent: false,
    responsibilities: [
      'Developed enterprise applications using .NET, ASP.NET Web API, and SQL Server.',
      'Migrated legacy VB6 desktop applications to modern, web-based systems using React and Node.js.',
      'Built robust backend services and implemented complex business logic across multiple applications.',
      'Developed desktop applications using WPF and Entity Framework.',
      'Improved database performance through query optimization and schema redesign.',
      'Delivered end-to-end solutions from development through deployment in a startup environment.',
    ],
    technologies: ['.NET', 'C#', 'ASP.NET Web API', 'SQL Server', 'React', 'Node.js', 'WPF', 'Entity Framework', 'VB6 Migration'],
  },
];

export const fallbackProjects: ProjectItem[] = [
  {
    id: 1,
    slug: 'inventory-management-system',
    title: 'Inventory Management System',
    tagline: 'Legacy VB6 to Modern Web Platform Transformation',
    description: 'Led complete migration of a legacy VB6 desktop inventory application to a modern web architecture.',
    problem: 'Monolithic VB6 application was limited to local machines, suffered performance issues on multi-thousand product catalog lookups, and lacked API access.',
    solution: 'Engineered a modern React + TypeScript frontend backed by high-performance ASP.NET Core REST APIs and optimized SQL database queries.',
    keyImpact: 'Eliminated desktop dependency, reduced database query load by 40%, and enabled concurrent web access across branch offices.',
    iconName: 'Package',
    isFeatured: true,
    technologies: ['ASP.NET Core', 'C#', 'React', 'TypeScript', 'SQL Server', 'REST APIs', 'VB6 Migration'],
    highlights: [
      'Led migration of legacy VB6-based inventory system to a modern web platform.',
      'Designed and developed full-stack architecture covering frontend UI and Web APIs.',
      'Built modular components to improve maintainability and extensibility.',
    ],
    architectureFlow: [
      { name: 'React SPA Client', type: 'Client', description: 'Renders inventory tables and stock alerts' },
      { name: 'ASP.NET Core Web API', type: 'API', description: 'Handles JWT auth, payload validation, routing' },
      { name: 'Inventory Business Service', type: 'Service', description: 'Calculates stock adjustments & validation' },
      { name: 'EF Core Repository', type: 'Repository', description: 'Executes parameterized queries' },
      { name: 'SQL Server Instance', type: 'Database', description: 'Stores relational product schemas' },
    ],
  },
  {
    id: 2,
    slug: 'vessel-chartering-invoice-system',
    title: 'Vessel Chartering & Invoice System',
    tagline: 'High-Performance GraphQL Invoicing Platform',
    description: 'Designed and implemented GraphQL APIs for maritime vessel chartering and operational invoicing workflows.',
    problem: 'REST endpoints caused massive over-fetching when retrieving nested vessel trip logs, port fees, and custom charter billing rates.',
    solution: 'Implemented GraphQL schema resolvers using ASP.NET Core, allowing client apps to fetch exact field selection per query.',
    keyImpact: 'Reduced payload sizes by >60% and vastly accelerated real-time invoice calculations.',
    iconName: 'Ship',
    isFeatured: true,
    technologies: ['ASP.NET Core', 'GraphQL', 'C#', 'PostgreSQL', 'Azure Cloud'],
    highlights: [
      'Designed and implemented GraphQL APIs for invoicing and operational workflows.',
      'Improved API data-handling efficiency by reducing payload over-fetching.',
      'Integrated backend workflows with Azure cloud deployments.',
    ],
    architectureFlow: [
      { name: 'React Operations Dashboard', type: 'Client', description: 'Interactive vessel management UI' },
      { name: 'ASP.NET Core GraphQL Server', type: 'API', description: 'Resolves complex query trees' },
      { name: 'Invoicing Engine Service', type: 'Service', description: 'Calculates charter fees & tax breakdown' },
      { name: 'PostgreSQL DB Repository', type: 'Repository', description: 'Data access for trip ledgers' },
      { name: 'PostgreSQL Relational DB', type: 'Database', description: 'Stores vessel charters & invoices' },
    ],
  },
  {
    id: 3,
    slug: 'trust-fund-management-system',
    title: 'Trust Fund Management System (TFMS)',
    tagline: 'Desktop Financial Management & Reporting',
    description: 'Built a desktop financial management system engineered for trust fund operations, ledger accounting, and auditing.',
    problem: 'Financial officers required high-speed desktop response times, offline transaction caching, and multi-currency auditing.',
    solution: 'Engineered a C# WPF application utilizing Entity Framework Core, structured data binding, and SQL Server.',
    keyImpact: 'Ensured accurate financial ledger audit trails and simplified complex report generation.',
    iconName: 'Building',
    isFeatured: false,
    technologies: ['WPF', 'C#', '.NET', 'Entity Framework', 'SQL Server'],
    highlights: [
      'Built a desktop-based financial management system for trust operations.',
      'Implemented structured data handling for transactions and reporting.',
      'Designed WPF desktop interfaces with clean MVVM data binding.',
    ],
    architectureFlow: [
      { name: 'WPF Desktop UI', type: 'Client', description: 'XAML desktop UI with real-time grid binding' },
      { name: 'C# Business Logic', type: 'Service', description: 'Validates ledger transactions' },
      { name: 'EF Core Data Access', type: 'Repository', description: 'Manages DbContext & transactions' },
      { name: 'SQL Server DB', type: 'Database', description: 'Stores encrypted trust fund ledgers' },
    ],
  },
  {
    id: 4,
    slug: 'car-washing-mobile-app',
    title: 'Car Washing Mobile App Backend',
    tagline: 'High-Concurrency REST APIs & Query Optimization',
    description: 'Developed REST APIs supporting a mobile booking platform for car detailing and wash slot scheduling.',
    problem: 'High concurrency during peak weekend booking windows resulted in slow database queries and slot contention.',
    solution: 'Architected ASP.NET Core REST APIs and optimized database stored procedures for slot reservations.',
    keyImpact: 'Delivered sub-35ms API response times during peak concurrent user spikes.',
    iconName: 'Car',
    isFeatured: false,
    technologies: ['ASP.NET Core', 'REST APIs', 'C#', 'SQL Server', 'Stored Procedures'],
    highlights: [
      'Developed REST APIs supporting mobile application functionality.',
      'Optimized database queries using stored procedures to improve performance.',
      'Implemented API validation middleware for robust error handling.',
    ],
    architectureFlow: [
      { name: 'Mobile App Client', type: 'Client', description: 'Sends booking and slot queries' },
      { name: 'ASP.NET Core API', type: 'API', description: 'Routes requests & validates JWT tokens' },
      { name: 'Booking Manager Service', type: 'Service', description: 'Coordinates slot locks & worker schedules' },
      { name: 'Stored Procedure Layer', type: 'Repository', description: 'Executes optimized SQL procedures' },
      { name: 'SQL Server DB', type: 'Database', description: 'Transactional booking database' },
    ],
  },
];

export const fallbackSkills: SkillCategory[] = [
  {
    id: 1,
    categoryName: 'Languages & Frameworks',
    iconName: 'Code2',
    skills: [
      { name: 'C#', context: 'Core language for enterprise APIs, business logic, WPF', level: 'Senior', usedInProjects: ['Inventory System', 'Vessel Chartering', 'TFMS', 'Car Washing App'] },
      { name: 'ASP.NET Core', context: 'REST & GraphQL APIs, middleware, DI, JWT auth', level: 'Senior', usedInProjects: ['Inventory System', 'Vessel Chartering', 'Car Washing App'] },
      { name: 'TypeScript', context: 'Typed application development across React and Node.js', level: 'Senior', usedInProjects: ['Inventory System', 'Vortex Bizlink Applications'] },
      { name: 'React', context: 'Interactive SPAs, state management, modular components', level: 'Senior', usedInProjects: ['Inventory System', 'Vortex MERN Apps', 'Vessel Chartering'] },
      { name: 'Node.js & Express', context: 'Backend API services, microservices, system integrations', level: 'Advanced', usedInProjects: ['Vortex Bizlink Platform'] },
      { name: 'WPF & .NET Desktop', context: 'Desktop UI development with XAML and EF Core', level: 'Advanced', usedInProjects: ['Trust Fund Management System (TFMS)'] },
    ],
  },
  {
    id: 2,
    categoryName: 'APIs, Data & Databases',
    iconName: 'Server',
    skills: [
      { name: 'REST APIs', context: 'Designing scalable REST controllers, JSON DTOs, Swagger', level: 'Senior', usedInProjects: ['Inventory System', 'Car Washing App'] },
      { name: 'GraphQL APIs', context: 'Reducing over-fetching, schema design, field resolvers', level: 'Senior', usedInProjects: ['Vessel Chartering & Invoice System'] },
      { name: 'SQL Server', context: 'Database design, indexing, stored procedures, query tuning', level: 'Senior', usedInProjects: ['Zenix Tech', 'TFMS', 'Car Washing App'] },
      { name: 'PostgreSQL', context: 'Relational database schema modeling, EF Core mapping', level: 'Senior', usedInProjects: ['Codes Technology', 'Vessel Chartering'] },
      { name: 'MongoDB', context: 'Document collections, NoSQL indexing, aggregation pipelines', level: 'Advanced', usedInProjects: ['Vortex MERN Platform'] },
      { name: 'JWT & Middleware', context: 'Token authentication, authorization policies, custom pipelines', level: 'Senior', usedInProjects: ['Codes Technology Platform'] },
    ],
  },
  {
    id: 3,
    categoryName: 'Cloud & Architecture',
    iconName: 'Cloud',
    skills: [
      { name: 'Microsoft Azure', context: 'Azure App Services, cloud API hosting, configuration', level: 'Advanced', usedInProjects: ['Codes Technology', 'Web Modernization'] },
      { name: 'VB6-to-Web Migration', context: 'Legacy desktop app transformation into scalable web services', level: 'Senior', usedInProjects: ['Inventory Management System', 'Zenix Tech'] },
      { name: 'Mentoring & Code Reviews', context: 'Guiding junior developers, code quality standards', level: 'Senior', usedInProjects: ['Codes Technology'] },
    ],
  },
];

export const fallbackAchievements: AchievementItem[] = [
  {
    id: 1,
    title: '2nd Prize - College Programming Competition',
    organization: 'University Tech Fest',
    description: 'Secured 2nd Prize in a competitive programming and algorithms contest.',
    badgeText: '2nd Prize Winner',
  },
  {
    id: 2,
    title: 'Academic & Technical Speaker',
    organization: 'VNSGU & SGVU',
    description: 'Participated in seminars, paper presentations, and tech debates on modern web engineering.',
    badgeText: 'Presenter & Delegate',
  },
];

export const fallbackEducation: EducationItem[] = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'SGVU University',
    grade: 'Distinction | SGPA: 8.00',
    details: 'Specialized in Software Engineering, Enterprise Architecture, and Cloud Systems.',
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'C. B. Patel Computer College (VNSGU)',
    grade: 'First Class | SGPA: 6.63',
    details: 'Core foundation in Data Structures, Object-Oriented Programming, and Databases.',
  },
];
