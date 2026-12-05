using System.ComponentModel.DataAnnotations;

namespace MusharrafPortfolio.API.DTOs
{
    public class ContactRequestDto
    {
        [Required(ErrorMessage = "Sender name is required.")]
        [StringLength(100, MinimumLength = 2)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email address is required.")]
        [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
        public string Email { get; set; } = string.Empty;

        [StringLength(150)]
        public string Subject { get; set; } = "Portfolio Inquiry";

        [Required(ErrorMessage = "Message content is required.")]
        [StringLength(2000, MinimumLength = 10, ErrorMessage = "Message must be at least 10 characters long.")]
        public string Message { get; set; } = string.Empty;
    }

    public class ContactResponseDto
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public string TransactionId { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; }
        public string ApiVersion { get; set; } = "v1.0.9";
        public string ProcessedBy { get; set; } = "ASP.NET Core Web API Pipeline";
    }

    public class ApiResponse<T>
    {
        public bool Success { get; set; } = true;
        public string Message { get; set; } = "Request executed successfully";
        public T? Data { get; set; }
        public DateTime ServerTime { get; set; } = DateTime.UtcNow;
        public string Framework { get; set; } = ".NET 9.0 Web API";
        public long ExecutionTimeMs { get; set; } = 4;
    }
}
