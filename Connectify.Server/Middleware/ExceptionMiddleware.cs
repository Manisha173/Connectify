using System.Net;
using System.Text.Json;
using Connectify.Application.Common.Models.ApiResponse;

namespace Connectify.Api.Middleware
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;
        private readonly ILogger<ExceptionMiddleware> _logger;

        public ExceptionMiddleware(RequestDelegate next,ILogger<ExceptionMiddleware> logger)
        {
            _next = next;
            _logger = logger;
        }

        public async Task Invoke(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch(Exception ex)
            {
                _logger.LogError(ex, "Unhandled exception occured.Request : {Method} {Path}",context.Request.Method,context.Request.Path);

                await HandleExceptionAsync(context,ex);
            }
        }

        private static async Task HandleExceptionAsync(
        HttpContext context,
        Exception exception)
        {
            context.Response.ContentType = "application/json";

            var statusCode = (int)HttpStatusCode.InternalServerError;

            var response = ApiResponse<object>.FailureResponse(
                message: "An unexpected error occurred. Please try again later.",
                statusCode: statusCode,
                errorCode: "INTERNAL_SERVER_ERROR"
            );

            context.Response.StatusCode = statusCode;

            var options = new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            };

            await context.Response.WriteAsync(
                JsonSerializer.Serialize(response, options));
        }

    }
}
