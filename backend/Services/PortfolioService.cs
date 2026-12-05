using MusharrafPortfolio.API.DTOs;
using MusharrafPortfolio.API.Models;
using MusharrafPortfolio.API.Repositories;

namespace MusharrafPortfolio.API.Services
{
    public interface IPortfolioService
    {
        Task<ProfileInfo?> GetProfileAsync();
        Task<List<ExperienceItem>> GetExperiencesAsync();
        Task<List<ProjectItem>> GetProjectsAsync();
        Task<ProjectItem?> GetProjectByIdAsync(int id);
        Task<ProjectItem?> GetProjectBySlugAsync(string slug);
        Task<List<SkillCategory>> GetSkillsAsync();
        Task<List<AchievementItem>> GetAchievementsAsync();
        Task<List<EducationItem>> GetEducationAsync();
        Task<ContactResponseDto> ProcessContactRequestAsync(ContactRequestDto request);
    }

    public class PortfolioService : IPortfolioService
    {
        private readonly IPortfolioRepository _repository;
        private readonly ILogger<PortfolioService> _logger;

        public PortfolioService(IPortfolioRepository repository, ILogger<PortfolioService> logger)
        {
            _repository = repository;
            _logger = logger;
        }

        public async Task<ProfileInfo?> GetProfileAsync()
        {
            return await _repository.GetProfileAsync();
        }

        public async Task<List<ExperienceItem>> GetExperiencesAsync()
        {
            return await _repository.GetExperiencesAsync();
        }

        public async Task<List<ProjectItem>> GetProjectsAsync()
        {
            return await _repository.GetProjectsAsync();
        }

        public async Task<ProjectItem?> GetProjectByIdAsync(int id)
        {
            return await _repository.GetProjectByIdAsync(id);
        }

        public async Task<ProjectItem?> GetProjectBySlugAsync(string slug)
        {
            return await _repository.GetProjectBySlugAsync(slug);
        }

        public async Task<List<SkillCategory>> GetSkillsAsync()
        {
            return await _repository.GetSkillsAsync();
        }

        public async Task<List<AchievementItem>> GetAchievementsAsync()
        {
            return await _repository.GetAchievementsAsync();
        }

        public async Task<List<EducationItem>> GetEducationAsync()
        {
            return await _repository.GetEducationAsync();
        }

        public async Task<ContactResponseDto> ProcessContactRequestAsync(ContactRequestDto request)
        {
            _logger.LogInformation("Processing new contact submission from {Email}", request.Email);

            var messageEntity = new ContactMessage
            {
                Name = request.Name,
                Email = request.Email,
                Subject = string.IsNullOrWhiteSpace(request.Subject) ? "Portfolio Inquiry" : request.Subject,
                Message = request.Message,
                SubmittedAt = DateTime.UtcNow,
                TransactionId = Guid.NewGuid().ToString("N")[..8].ToUpper(),
                Status = "PERSISTED_TO_DB"
            };

            await _repository.SaveContactMessageAsync(messageEntity);

            return new ContactResponseDto
            {
                Success = true,
                Message = $"Thank you, {request.Name}. Your inquiry has been logged into Mohamed Musharraf's .NET Web API system.",
                TransactionId = messageEntity.TransactionId,
                Timestamp = messageEntity.SubmittedAt
            };
        }
    }
}
