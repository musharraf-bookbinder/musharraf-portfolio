using Microsoft.EntityFrameworkCore;
using MusharrafPortfolio.API.Data;
using MusharrafPortfolio.API.Models;

namespace MusharrafPortfolio.API.Repositories
{
    public interface IPortfolioRepository
    {
        Task<ProfileInfo?> GetProfileAsync();
        Task<List<ExperienceItem>> GetExperiencesAsync();
        Task<List<ProjectItem>> GetProjectsAsync();
        Task<ProjectItem?> GetProjectByIdAsync(int id);
        Task<ProjectItem?> GetProjectBySlugAsync(string slug);
        Task<List<SkillCategory>> GetSkillsAsync();
        Task<List<AchievementItem>> GetAchievementsAsync();
        Task<List<EducationItem>> GetEducationAsync();
        Task<ContactMessage> SaveContactMessageAsync(ContactMessage message);
        Task<List<ContactMessage>> GetContactMessagesAsync();
    }

    public class PortfolioRepository : IPortfolioRepository
    {
        private readonly AppDbContext _context;

        public PortfolioRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ProfileInfo?> GetProfileAsync()
        {
            return await _context.Profile.FirstOrDefaultAsync();
        }

        public async Task<List<ExperienceItem>> GetExperiencesAsync()
        {
            return await _context.Experiences.OrderBy(e => e.Id).ToListAsync();
        }

        public async Task<List<ProjectItem>> GetProjectsAsync()
        {
            return await _context.Projects.OrderBy(p => p.Id).ToListAsync();
        }

        public async Task<ProjectItem?> GetProjectByIdAsync(int id)
        {
            return await _context.Projects.FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<ProjectItem?> GetProjectBySlugAsync(string slug)
        {
            return await _context.Projects.FirstOrDefaultAsync(p => p.Slug.ToLower() == slug.ToLower());
        }

        public async Task<List<SkillCategory>> GetSkillsAsync()
        {
            return await _context.SkillCategories.OrderBy(s => s.Id).ToListAsync();
        }

        public async Task<List<AchievementItem>> GetAchievementsAsync()
        {
            return await _context.Achievements.OrderBy(a => a.Id).ToListAsync();
        }

        public async Task<List<EducationItem>> GetEducationAsync()
        {
            return await _context.Education.OrderBy(e => e.Id).ToListAsync();
        }

        public async Task<ContactMessage> SaveContactMessageAsync(ContactMessage message)
        {
            _context.ContactMessages.Add(message);
            await _context.SaveChangesAsync();
            return message;
        }

        public async Task<List<ContactMessage>> GetContactMessagesAsync()
        {
            return await _context.ContactMessages.OrderByDescending(c => c.SubmittedAt).ToListAsync();
        }
    }
}
