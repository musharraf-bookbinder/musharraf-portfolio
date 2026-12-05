using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using MusharrafPortfolio.API.Data;
using MusharrafPortfolio.API.DTOs;
using MusharrafPortfolio.API.Models;
using MusharrafPortfolio.API.Services;

namespace MusharrafPortfolio.API.Controllers
{
    public abstract class PortfolioControllerBase : ControllerBase
    {
        protected static ApiResponse<T> SuccessResponse<T>(T data, string message, Stopwatch sw) =>
            new()
            {
                Success = true,
                Message = message,
                Data = data,
                ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
            };
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class HealthController : PortfolioControllerBase
    {
        private readonly AppDbContext _dbContext;

        public HealthController(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<object>>> GetHealth()
        {
            var sw = Stopwatch.StartNew();
            var canConnect = await _dbContext.Database.CanConnectAsync();
            var payload = new
            {
                status = canConnect ? "Healthy" : "Degraded",
                database = canConnect ? "Connected" : "Unavailable",
                environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production"
            };

            if (!canConnect)
            {
                return StatusCode(StatusCodes.Status503ServiceUnavailable, new ApiResponse<object>
                {
                    Success = false,
                    Message = "Database connectivity check failed",
                    Data = payload,
                    ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
                });
            }

            return Ok(SuccessResponse<object>(payload, "ASP.NET Core Portfolio API is healthy", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class ProfileController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public ProfileController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<ProfileInfo>>> GetProfile()
        {
            var sw = Stopwatch.StartNew();
            var profile = await _service.GetProfileAsync();
            if (profile == null) return NotFound(new ApiResponse<ProfileInfo> { Success = false, Message = "Profile not found", ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds) });

            return Ok(SuccessResponse(profile, "Profile retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class ExperienceController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public ExperienceController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<ExperienceItem>>>> GetExperiences()
        {
            var sw = Stopwatch.StartNew();
            var experiences = await _service.GetExperiencesAsync();
            return Ok(SuccessResponse(experiences, "Career experiences retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class ProjectsController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public ProjectsController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<ProjectItem>>>> GetProjects()
        {
            var sw = Stopwatch.StartNew();
            var projects = await _service.GetProjectsAsync();
            return Ok(SuccessResponse(projects, "Projects retrieved successfully", sw));
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<ApiResponse<ProjectItem>>> GetProjectById(int id)
        {
            var sw = Stopwatch.StartNew();
            var project = await _service.GetProjectByIdAsync(id);
            if (project == null)
            {
                return NotFound(new ApiResponse<ProjectItem>
                {
                    Success = false,
                    Message = $"Project with ID {id} not found",
                    ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
                });
            }

            return Ok(SuccessResponse(project, "Project details retrieved successfully", sw));
        }

        [HttpGet("{slug}")]
        public async Task<ActionResult<ApiResponse<ProjectItem>>> GetProjectBySlug(string slug)
        {
            var sw = Stopwatch.StartNew();
            var project = await _service.GetProjectBySlugAsync(slug);
            if (project == null)
            {
                return NotFound(new ApiResponse<ProjectItem>
                {
                    Success = false,
                    Message = $"Project '{slug}' not found",
                    ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
                });
            }

            return Ok(SuccessResponse(project, "Project details retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class SkillsController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public SkillsController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<SkillCategory>>>> GetSkills()
        {
            var sw = Stopwatch.StartNew();
            var skills = await _service.GetSkillsAsync();
            return Ok(SuccessResponse(skills, "Skills matrix retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class AchievementsController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public AchievementsController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<AchievementItem>>>> GetAchievements()
        {
            var sw = Stopwatch.StartNew();
            var achievements = await _service.GetAchievementsAsync();
            return Ok(SuccessResponse(achievements, "Achievements retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class EducationController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;

        public EducationController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<EducationItem>>>> GetEducation()
        {
            var sw = Stopwatch.StartNew();
            var education = await _service.GetEducationAsync();
            return Ok(SuccessResponse(education, "Education history retrieved successfully", sw));
        }
    }

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class ContactController : PortfolioControllerBase
    {
        private readonly IPortfolioService _service;
        private readonly IConfiguration _configuration;

        public ContactController(IPortfolioService service, IConfiguration configuration)
        {
            _service = service;
            _configuration = configuration;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<List<ContactMessage>>>> GetContactMessages(
            [FromHeader(Name = "X-Admin-Key")] string? headerKey,
            [FromQuery] string? key)
        {
            var sw = Stopwatch.StartNew();
            var configuredKey = _configuration["ADMIN_API_KEY"] ?? Environment.GetEnvironmentVariable("ADMIN_API_KEY");
            if (string.IsNullOrWhiteSpace(configuredKey))
            {
                return StatusCode(StatusCodes.Status503ServiceUnavailable, new ApiResponse<List<ContactMessage>>
                {
                    Success = false,
                    Message = "ADMIN_API_KEY is not configured on the server.",
                    ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
                });
            }

            var providedKey = headerKey ?? key;
            if (!string.Equals(providedKey, configuredKey, StringComparison.Ordinal))
            {
                return Unauthorized(new ApiResponse<List<ContactMessage>>
                {
                    Success = false,
                    Message = "Invalid or missing admin key.",
                    ExecutionTimeMs = Math.Max(1, sw.ElapsedMilliseconds)
                });
            }

            var messages = await _service.GetContactMessagesAsync();
            return Ok(SuccessResponse(messages, "Contact inquiries retrieved successfully", sw));
        }

        [HttpPost]
        public async Task<ActionResult<ContactResponseDto>> SubmitContact([FromBody] ContactRequestDto request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new ContactResponseDto
                {
                    Success = false,
                    Message = "Validation failed for submitted contact request.",
                    TransactionId = "N/A",
                    Timestamp = DateTime.UtcNow
                });
            }

            var response = await _service.ProcessContactRequestAsync(request);
            return StatusCode(StatusCodes.Status201Created, response);
        }
    }
}
