using Connectify.Application.Common.Models.ApiResponse;
using Connectify.Infrastructure.Data.Connection;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Connectify.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TestController : ControllerBase
    {
        private readonly DbConnectionFactory _ConnectionFactory;

        public TestController(DbConnectionFactory dbConnectionFactory)
        {
            _ConnectionFactory= dbConnectionFactory;
        }

        [HttpGet("test")]
        public async Task<IActionResult> TestConnection()
        {
            using var connection = _ConnectionFactory.CreateConection();
            await connection.OpenAsync();

            return Ok(ApiResponse<string>.SuccessResponse(data: "SQL Server connected successfully.",message: "Database connection successful."));
        }
    }
}   
