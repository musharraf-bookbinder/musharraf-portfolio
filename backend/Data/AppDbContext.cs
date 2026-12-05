using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using MusharrafPortfolio.API.Models;

namespace MusharrafPortfolio.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<ProfileInfo> Profile => Set<ProfileInfo>();
        public DbSet<ExperienceItem> Experiences => Set<ExperienceItem>();
        public DbSet<ProjectItem> Projects => Set<ProjectItem>();
        public DbSet<SkillCategory> SkillCategories => Set<SkillCategory>();
        public DbSet<AchievementItem> Achievements => Set<AchievementItem>();
        public DbSet<EducationItem> Education => Set<EducationItem>();
        public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure JSON conversion for List<string> properties in EF Core Sqlite
            var jsonOptions = new JsonSerializerOptions();

            modelBuilder.Entity<ProfileInfo>()
                .Property(p => p.HighlightTags)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<string>>(v, jsonOptions) ?? new List<string>()
                );

            modelBuilder.Entity<ExperienceItem>()
                .Property(e => e.Responsibilities)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<string>>(v, jsonOptions) ?? new List<string>()
                );

            modelBuilder.Entity<ExperienceItem>()
                .Property(e => e.Technologies)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<string>>(v, jsonOptions) ?? new List<string>()
                );

            modelBuilder.Entity<ProjectItem>()
                .Property(p => p.Technologies)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<string>>(v, jsonOptions) ?? new List<string>()
                );

            modelBuilder.Entity<ProjectItem>()
                .Property(p => p.Highlights)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<string>>(v, jsonOptions) ?? new List<string>()
                );

            modelBuilder.Entity<ProjectItem>()
                .Property(p => p.ArchitectureFlow)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<ArchitectureNode>>(v, jsonOptions) ?? new List<ArchitectureNode>()
                );

            modelBuilder.Entity<SkillCategory>()
                .Property(s => s.Skills)
                .HasConversion(
                    v => JsonSerializer.Serialize(v, jsonOptions),
                    v => JsonSerializer.Deserialize<List<SkillDetail>>(v, jsonOptions) ?? new List<SkillDetail>()
                );
        }

        public static void SeedData(AppDbContext context)
        {
            if (!context.Profile.Any())
            {
                context.Profile.Add(new ProfileInfo
                {
                    Id = 1,
                    Name = "Mohamed Musharraf Bookbinder",
                    Title = "Senior Full Stack Engineer",
                    Subtitle = ".NET Core 9 | React & Node.js | REST & GraphQL APIs | Azure Cloud",
                    Summary = "Senior Full Stack Engineer with 5+ years of experience designing and building scalable, API-driven applications across startup and enterprise environments. Skilled across the full development lifecycle, from requirements analysis to deployment, with hands-on expertise in .NET, React, Node.js, REST and GraphQL APIs, and both relational and NoSQL databases. Proven track record modernizing legacy systems into maintainable, cloud-based web applications on Microsoft Azure.",
                    Location = "Surat, Gujarat, India",
                    Phone = "+91-9909175186",
                    Email = "bookbinder.musharraf@gmail.com",
                    LinkedInUrl = "https://www.linkedin.com/in/musharraf-bookbinder-b0a10b139/",
                    GitHubUrl = "https://github.com/musharraf-bookbinder",
                    YearsOfExperience = 5,
                    HighlightTags = new List<string>
                    {
                        "ASP.NET Core 9", "C#", "React", "TypeScript", "GraphQL", "REST APIs",
                        "SQL Server", "PostgreSQL", "MongoDB", "Azure Cloud", "VB6 Migration", "WPF"
                    }
                });
            }

            if (!context.Experiences.Any())
            {
                context.Experiences.AddRange(
                    new ExperienceItem
                    {
                        Id = 1,
                        Role = "Senior Full Stack Engineer (.NET & Cloud)",
                        Company = "Codes Technology",
                        Period = "May 2025 – Present",
                        Location = "Surat, Gujarat, India",
                        IsCurrent = true,
                        Responsibilities = new List<string>
                        {
                            "Design and develop REST and GraphQL APIs using ASP.NET Core, supporting core platform functionality.",
                            "Implement secure authentication and authorization using JWT and custom middleware.",
                            "Optimize database queries and improve data handling across SQL Server and PostgreSQL.",
                            "Contribute to backend architecture decisions and Azure-based deployment setups.",
                            "Improve API efficiency by minimizing over-fetching through GraphQL implementation.",
                            "Own feature development end-to-end, from requirement analysis through production deployment.",
                            "Support and guide junior engineers on technical delivery, architecture standards, and code reviews."
                        },
                        Technologies = new List<string> { "ASP.NET Core", "C#", "GraphQL", "REST APIs", "SQL Server", "PostgreSQL", "Azure", "JWT" }
                    },
                    new ExperienceItem
                    {
                        Id = 2,
                        Role = "Full Stack Developer (MERN Stack)",
                        Company = "Vortex Bizlink",
                        Period = "Dec 2023 – Apr 2025",
                        Location = "Surat, Gujarat, India",
                        IsCurrent = false,
                        Responsibilities = new List<string>
                        {
                            "Developed full-stack web applications using MongoDB, Express.js, React, and Node.js.",
                            "Built responsive, modular frontend components using React and TypeScript.",
                            "Designed backend APIs and managed third-party system integrations.",
                            "Maintained clean, scalable code structure to support long-term maintainability.",
                            "Supported deployment activities and resolved production-level performance bottlenecks."
                        },
                        Technologies = new List<string> { "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs" }
                    },
                    new ExperienceItem
                    {
                        Id = 3,
                        Role = "Full Stack Engineer (.NET & Web Technologies)",
                        Company = "Zenix Tech Consultancy",
                        Period = "Jun 2021 – Nov 2023",
                        Location = "Surat, Gujarat, India",
                        IsCurrent = false,
                        Responsibilities = new List<string>
                        {
                            "Developed enterprise applications using .NET, ASP.NET Web API, and SQL Server.",
                            "Migrated legacy VB6 desktop applications to modern, web-based systems using React and Node.js.",
                            "Built robust backend services and implemented complex business logic across multiple client systems.",
                            "Developed desktop applications using WPF and Entity Framework.",
                            "Improved database performance through query optimization, indexing, and schema redesign.",
                            "Delivered end-to-end solutions from initial requirement analysis through cloud deployment in a fast-paced startup environment."
                        },
                        Technologies = new List<string> { ".NET", "C#", "ASP.NET Web API", "SQL Server", "React", "Node.js", "WPF", "Entity Framework", "VB6 Migration" }
                    }
                );
            }

            if (!context.Projects.Any())
            {
                context.Projects.AddRange(
                    new ProjectItem
                    {
                        Id = 1,
                        Slug = "inventory-management-system",
                        Title = "Inventory Management System",
                        Tagline = "Legacy VB6 to Modern Web Platform Transformation",
                        Description = "Led complete end-to-end migration of a legacy VB6 desktop inventory platform into a high-performance web architecture.",
                        Problem = "Legacy VB6 desktop application had high maintenance overhead, lacked cross-platform accessibility, suffered performance degradation on large datasets, and was unscalable for web users.",
                        Solution = "Architected a modern React + TypeScript frontend coupled with ASP.NET Core REST APIs. Replaced monolithic desktop database access with clean repository patterns, query optimization, and responsive Web UI.",
                        KeyImpact = "Eliminated desktop deployment friction, improved query execution times by 40%, and enabled multi-user concurrent access.",
                        IconName = "Package",
                        IsFeatured = true,
                        Technologies = new List<string> { "ASP.NET Core", "C#", "React", "TypeScript", "SQL Server", "REST APIs", "Legacy Migration" },
                        Highlights = new List<string>
                        {
                            "Led migration of legacy VB6-based inventory system to a modern web platform.",
                            "Designed and developed full-stack architecture covering React UI and backend Web APIs.",
                            "Built modular components to improve maintainability and extensibility."
                        },
                        ArchitectureFlow = new List<ArchitectureNode>
                        {
                            new ArchitectureNode { Name = "React SPA Client", Type = "Client", Description = "Renders real-time inventory tables and stock alerts" },
                            new ArchitectureNode { Name = "ASP.NET Core Web API", Type = "API", Description = "Handles JWT auth, routing, payload validation" },
                            new ArchitectureNode { Name = "Inventory Service", Type = "Service", Description = "Executes stock calculation & business rules" },
                            new ArchitectureNode { Name = "EF Core Repository", Type = "Repository", Description = "Data access layer with parameterized queries" },
                            new ArchitectureNode { Name = "SQL Server Database", Type = "Database", Description = "Relational database with optimized indexing" }
                        }
                    },
                    new ProjectItem
                    {
                        Id = 2,
                        Slug = "vessel-chartering-invoice-system",
                        Title = "Vessel Chartering & Invoice System",
                        Tagline = "High-Performance GraphQL Invoicing Platform",
                        Description = "Designed and developed GraphQL APIs and invoicing modules for vessel chartering and maritime operational workflows.",
                        Problem = "Traditional REST endpoints suffered severe over-fetching and payload bloating when querying complex maritime vessel schedules, charter rates, and invoice line items.",
                        Solution = "Engineered flexible GraphQL APIs using ASP.NET Core, allowing frontend clients to query precise nested data structures, operational milestones, and dynamic billing fields.",
                        KeyImpact = "Reduced over-fetching by over 60%, drastically accelerating invoice processing and mobile operational viewing.",
                        IconName = "Ship",
                        IsFeatured = true,
                        Technologies = new List<string> { "ASP.NET Core", "GraphQL", "C#", "PostgreSQL", "Azure Cloud", "REST APIs" },
                        Highlights = new List<string>
                        {
                            "Designed and implemented GraphQL APIs for invoicing and operational workflows.",
                            "Improved API data-handling efficiency by eliminating payload over-fetching.",
                            "Integrated backend workflows with Azure cloud services."
                        },
                        ArchitectureFlow = new List<ArchitectureNode>
                        {
                            new ArchitectureNode { Name = "React Operations Dashboard", Type = "Client", Description = "Displays live vessel tracking and invoicing UI" },
                            new ArchitectureNode { Name = "ASP.NET Core GraphQL Server", Type = "API", Description = "Processes precise data queries and mutations" },
                            new ArchitectureNode { Name = "Invoicing Engine Service", Type = "Service", Description = "Calculates charter fees, demurrage & tax rules" },
                            new ArchitectureNode { Name = "Dapper / EF Core Repo", Type = "Repository", Description = "High-speed database retrieval layer" },
                            new ArchitectureNode { Name = "PostgreSQL Database", Type = "Database", Description = "Stores charter agreements and transaction ledgers" }
                        }
                    },
                    new ProjectItem
                    {
                        Id = 3,
                        Slug = "trust-fund-management-system",
                        Title = "Trust Fund Management System (TFMS)",
                        Tagline = "Desktop Financial Management Platform",
                        Description = "Desktop-based financial management system engineered for high-precision trust operations, transaction logging, and financial auditing.",
                        Problem = "Financial managers needed desktop speed, offline capability, precise ledger auditability, and rapid transaction reporting without web latency.",
                        Solution = "Built a WPF desktop app using WPF, C#, Entity Framework Core, and SQL Server. Designed structured data schemas for double-entry ledger records and automated PDF reporting.",
                        KeyImpact = "Streamlined trust fund accounting, ensured 100% data integrity across multi-currency operations, and accelerated report generation.",
                        IconName = "Building",
                        IsFeatured = false,
                        Technologies = new List<string> { "WPF", "C#", ".NET", "Entity Framework", "SQL Server", "Desktop Architecture" },
                        Highlights = new List<string>
                        {
                            "Built a desktop-based financial management system for trust operations.",
                            "Implemented structured data handling for transactions, auditing, and reporting.",
                            "Optimized desktop UI rendering using XAML and WPF data binding patterns."
                        },
                        ArchitectureFlow = new List<ArchitectureNode>
                        {
                            new ArchitectureNode { Name = "WPF Desktop UI", Type = "Client", Description = "XAML responsive desktop interface with data bindings" },
                            new ArchitectureNode { Name = "C# Business Logic Layer", Type = "Service", Description = "Validates financial calculations and fund rules" },
                            new ArchitectureNode { Name = "EF Core Repository", Type = "Repository", Description = "Handles local database context and transactions" },
                            new ArchitectureNode { Name = "SQL Server Instance", Type = "Database", Description = "Stores encrypted ledger records and audit histories" }
                        }
                    },
                    new ProjectItem
                    {
                        Id = 4,
                        Slug = "car-washing-mobile-app-api",
                        Title = "Car Washing Mobile App Backend",
                        Tagline = "High-Concurrency Mobile REST APIs & Query Optimization",
                        Description = "Engineered high-concurrency REST APIs for a mobile app platform managing slot bookings, service scheduling, and real-time status updates.",
                        Problem = "Peak booking hours generated heavy concurrent requests, causing SQL queries to lock tables and delay response times.",
                        Solution = "Designed optimized REST APIs in ASP.NET Core with custom SQL stored procedures, indexed database views, and efficient caching patterns.",
                        KeyImpact = "Decreased average API latency to under 35ms during peak booking windows.",
                        IconName = "Car",
                        IsFeatured = false,
                        Technologies = new List<string> { "ASP.NET Core", "REST APIs", "C#", "SQL Server", "Stored Procedures", "Query Optimization" },
                        Highlights = new List<string>
                        {
                            "Developed REST APIs supporting high-volume mobile application functionality.",
                            "Optimized database queries using stored procedures to maximize performance under concurrency.",
                            "Implemented structured error handling and API request payload validation."
                        },
                        ArchitectureFlow = new List<ArchitectureNode>
                        {
                            new ArchitectureNode { Name = "Mobile Client (iOS/Android)", Type = "Client", Description = "Sends slot reservation and service requests" },
                            new ArchitectureNode { Name = "ASP.NET Core REST API", Type = "API", Description = "Routes HTTP requests and validates authorization tokens" },
                            new ArchitectureNode { Name = "Booking Manager Service", Type = "Service", Description = "Coordinates worker schedules & slot locks" },
                            new ArchitectureNode { Name = "Stored Procedure Layer", Type = "Repository", Description = "Executes compiled SQL procedures for fast execution" },
                            new ArchitectureNode { Name = "SQL Server DB", Type = "Database", Description = "Handles transactional locks and status tables" }
                        }
                    }
                );
            }

            if (!context.SkillCategories.Any())
            {
                context.SkillCategories.AddRange(
                    new SkillCategory
                    {
                        Id = 1,
                        CategoryName = "Languages & Frameworks",
                        IconName = "Code2",
                        Skills = new List<SkillDetail>
                        {
                            new SkillDetail { Name = "C#", Context = "Core language for backend enterprise logic, WPF, & Web APIs", Level = "Senior", UsedInProjects = new List<string> { "Inventory System", "Vessel Chartering", "TFMS", "Car Washing App" } },
                            new SkillDetail { Name = "ASP.NET Core", Context = "Building REST & GraphQL APIs, middleware, JWT auth", Level = "Senior", UsedInProjects = new List<string> { "Inventory System", "Vessel Chartering", "Car Washing App" } },
                            new SkillDetail { Name = "TypeScript", Context = "Strictly typed frontend development in React and Node.js", Level = "Senior", UsedInProjects = new List<string> { "Inventory System", "Vortex Bizlink Applications" } },
                            new SkillDetail { Name = "React", Context = "Building modern, interactive single-page web applications", Level = "Senior", UsedInProjects = new List<string> { "Inventory System", "MERN Platform", "Vessel Chartering" } },
                            new SkillDetail { Name = "Node.js & Express", Context = "Full-stack backend services, microservices, REST integrations", Level = "Advanced", UsedInProjects = new List<string> { "Vortex Bizlink Platform", "VB6 Web Modernization" } },
                            new SkillDetail { Name = "WPF & .NET Desktop", Context = "Desktop applications with XAML, data binding, EF Core", Level = "Advanced", UsedInProjects = new List<string> { "Trust Fund Management System (TFMS)" } }
                        }
                    },
                    new SkillCategory
                    {
                        Id = 2,
                        CategoryName = "APIs, Auth & Data",
                        IconName = "Server",
                        Skills = new List<SkillDetail>
                        {
                            new SkillDetail { Name = "REST APIs", Context = "Designing scalable, versioned REST endpoints & JSON DTOs", Level = "Senior", UsedInProjects = new List<string> { "Inventory System", "Car Washing App", "Codes Technology Platform" } },
                            new SkillDetail { Name = "GraphQL APIs", Context = "Designing schema fields, resolvers, & reducing payload over-fetching", Level = "Senior", UsedInProjects = new List<string> { "Vessel Chartering & Invoice System", "Codes Technology" } },
                            new SkillDetail { Name = "SQL Server", Context = "Schema design, stored procedures, indexing, query execution tuning", Level = "Senior", UsedInProjects = new List<string> { "Zenix Tech", "TFMS", "Car Washing App" } },
                            new SkillDetail { Name = "PostgreSQL", Context = "Relational database modeling, query tuning, EF Core mapping", Level = "Senior", UsedInProjects = new List<string> { "Codes Technology Platform", "Vessel Chartering" } },
                            new SkillDetail { Name = "MongoDB", Context = "NoSQL collections, aggregation pipelines, document indexing", Level = "Advanced", UsedInProjects = new List<string> { "Vortex Bizlink MERN Applications" } },
                            new SkillDetail { Name = "JWT Auth & Middleware", Context = "Custom middleware pipelines, token validation, role claims", Level = "Senior", UsedInProjects = new List<string> { "Codes Technology Platform" } }
                        }
                    },
                    new SkillCategory
                    {
                        Id = 3,
                        CategoryName = "Cloud, DevOps & Practices",
                        IconName = "Cloud",
                        Skills = new List<SkillDetail>
                        {
                            new SkillDetail { Name = "Microsoft Azure", Context = "App Services, cloud deployment, environment configurations", Level = "Advanced", UsedInProjects = new List<string> { "Codes Technology", "Web Modernization" } },
                            new SkillDetail { Name = "VB6-to-Web Migration", Context = "Modernizing legacy desktop architectures into scalable web APIs", Level = "Senior", UsedInProjects = new List<string> { "Inventory Management System", "Zenix Tech Consultancy" } },
                            new SkillDetail { Name = "Code Reviews & Mentoring", Context = "Guiding junior engineers, enforcing clean architecture & standards", Level = "Senior", UsedInProjects = new List<string> { "Codes Technology" } }
                        }
                    }
                );
            }

            if (!context.Achievements.Any())
            {
                context.Achievements.AddRange(
                    new AchievementItem
                    {
                        Id = 1,
                        Title = "2nd Prize - College Programming Competition",
                        Organization = "University Tech Fest",
                        Description = "Secured 2nd Prize in a competitive algorithms & backend programming competition among top computer science students.",
                        BadgeText = "2nd Prize Winner"
                    },
                    new AchievementItem
                    {
                        Id = 2,
                        Title = "Academic & Seminar Speaker",
                        Organization = "VNSGU & SGVU",
                        Description = "Participated actively in technical seminars, paper presentations, and debates on emerging software engineering trends.",
                        BadgeText = "Presenter & Delegate"
                    }
                );
            }

            if (!context.Education.Any())
            {
                context.Education.AddRange(
                    new EducationItem
                    {
                        Id = 1,
                        Degree = "Master of Computer Applications (MCA)",
                        Institution = "SGVU University",
                        Grade = "Distinction | SGPA: 8.00",
                        Details = "Specialized in Enterprise Software Engineering, Advanced Database Systems, and Cloud Architectures."
                    },
                    new EducationItem
                    {
                        Id = 2,
                        Degree = "Bachelor of Computer Applications (BCA)",
                        Institution = "C. B. Patel Computer College (VNSGU)",
                        Grade = "First Class | SGPA: 6.63",
                        Details = "Core Computer Science foundation: Data Structures, OOP, C++, Web Development, and Relational Databases."
                    }
                );
            }

            context.SaveChanges();
        }
    }
}
