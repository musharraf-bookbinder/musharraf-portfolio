namespace MusharrafPortfolio.API.Models
{
    public class ProfileInfo
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Subtitle { get; set; } = string.Empty;
        public string Summary { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string LinkedInUrl { get; set; } = string.Empty;
        public string GitHubUrl { get; set; } = string.Empty;
        public int YearsOfExperience { get; set; }
        public List<string> HighlightTags { get; set; } = new();
    }

    public class ExperienceItem
    {
        public int Id { get; set; }
        public string Role { get; set; } = string.Empty;
        public string Company { get; set; } = string.Empty;
        public string Period { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public bool IsCurrent { get; set; }
        public List<string> Responsibilities { get; set; } = new();
        public List<string> Technologies { get; set; } = new();
    }

    public class ArchitectureNode
    {
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty; // Client, API, Service, Repository, Database
        public string Description { get; set; } = string.Empty;
    }

    public class ProjectItem
    {
        public int Id { get; set; }
        public string Slug { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Tagline { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Problem { get; set; } = string.Empty;
        public string Solution { get; set; } = string.Empty;
        public string KeyImpact { get; set; } = string.Empty;
        public string IconName { get; set; } = string.Empty; // e.g., "Package", "Ship", "Building", "Car"
        public List<string> Technologies { get; set; } = new();
        public List<string> Highlights { get; set; } = new();
        public List<ArchitectureNode> ArchitectureFlow { get; set; } = new();
        public bool IsFeatured { get; set; }
    }

    public class SkillCategory
    {
        public int Id { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public string IconName { get; set; } = string.Empty;
        public List<SkillDetail> Skills { get; set; } = new();
    }

    public class SkillDetail
    {
        public string Name { get; set; } = string.Empty;
        public string Context { get; set; } = string.Empty;
        public string Level { get; set; } = "Senior"; // Senior / Advanced / Core
        public List<string> UsedInProjects { get; set; } = new();
    }

    public class AchievementItem
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Organization { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string BadgeText { get; set; } = string.Empty;
    }

    public class EducationItem
    {
        public int Id { get; set; }
        public string Degree { get; set; } = string.Empty;
        public string Institution { get; set; } = string.Empty;
        public string Grade { get; set; } = string.Empty;
        public string Details { get; set; } = string.Empty;
    }

    public class ContactMessage
    {
        public int Id { get; set; }
        public string TransactionId { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Subject { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;
        public string Status { get; set; } = "PROCESSED";
    }
}
