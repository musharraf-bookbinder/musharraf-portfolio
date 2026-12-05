using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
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
        Task<List<ContactMessage>> GetContactMessagesAsync();
    }

    public class PortfolioService : IPortfolioService
    {
        private readonly IPortfolioRepository _repository;
        private readonly ILogger<PortfolioService> _logger;
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IConfiguration _configuration;

        public PortfolioService(
            IPortfolioRepository repository,
            ILogger<PortfolioService> logger,
            IHttpClientFactory httpClientFactory,
            IConfiguration configuration)
        {
            _repository = repository;
            _logger = logger;
            _httpClientFactory = httpClientFactory;
            _configuration = configuration;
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
            await SendNotificationsAsync(messageEntity);

            return new ContactResponseDto
            {
                Success = true,
                Message = $"Thank you, {request.Name}. Your inquiry has been logged into Mohamed Musharraf's .NET Web API system.",
                TransactionId = messageEntity.TransactionId,
                Timestamp = messageEntity.SubmittedAt
            };
        }

        public async Task<List<ContactMessage>> GetContactMessagesAsync()
        {
            return await _repository.GetContactMessagesAsync();
        }

        private async Task SendNotificationsAsync(ContactMessage msg)
        {
            var client = _httpClientFactory.CreateClient();
            client.Timeout = TimeSpan.FromSeconds(5);

            // 1. Optional Resend HTTPS email notification (https://resend.com - free tier)
            var resendKey = _configuration["RESEND_API_KEY"] ?? Environment.GetEnvironmentVariable("RESEND_API_KEY");
            var recipientEmail = _configuration["NOTIFICATION_EMAIL"]
                ?? Environment.GetEnvironmentVariable("NOTIFICATION_EMAIL")
                ?? "bookbinder.musharraf@gmail.com";

            if (!string.IsNullOrWhiteSpace(resendKey))
            {
                try
                {
                    using var req = new HttpRequestMessage(HttpMethod.Post, "https://api.resend.com/emails");
                    req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", resendKey);
                    var emailPayload = new
                    {
                        from = "Portfolio <onboarding@resend.dev>",
                        to = new[] { recipientEmail },
                        reply_to = msg.Email,
                        subject = $"[Portfolio Inquiry #{msg.TransactionId}] {msg.Subject}",
                        text = $"From: {msg.Name} ({msg.Email})\nSubject: {msg.Subject}\nTxID: {msg.TransactionId}\nTime (UTC): {msg.SubmittedAt:O}\n\nMessage:\n{msg.Message}"
                    };
                    req.Content = new StringContent(JsonSerializer.Serialize(emailPayload), Encoding.UTF8, "application/json");
                    var res = await client.SendAsync(req);
                    if (!res.IsSuccessStatusCode)
                    {
                        _logger.LogWarning("Resend notification returned {StatusCode}", res.StatusCode);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "Failed to send Resend email notification for TxID {TxId}", msg.TransactionId);
                }
            }

            // 2. Optional Discord/Slack-compatible HTTPS webhook notification
            var webhookUrl = _configuration["WEBHOOK_URL"] ?? Environment.GetEnvironmentVariable("WEBHOOK_URL");
            if (!string.IsNullOrWhiteSpace(webhookUrl))
            {
                try
                {
                    var text = $"**New Portfolio Inquiry (`#{msg.TransactionId}`)**\n**From:** {msg.Name} ({msg.Email})\n**Subject:** {msg.Subject}\n**Message:** {msg.Message}";
                    var webhookPayload = new { content = text, text };
                    using var content = new StringContent(JsonSerializer.Serialize(webhookPayload), Encoding.UTF8, "application/json");
                    var res = await client.PostAsync(webhookUrl, content);
                    if (!res.IsSuccessStatusCode)
                    {
                        _logger.LogWarning("Webhook notification returned {StatusCode}", res.StatusCode);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "Failed to send webhook notification for TxID {TxId}", msg.TransactionId);
                }
            }
        }
    }
}
