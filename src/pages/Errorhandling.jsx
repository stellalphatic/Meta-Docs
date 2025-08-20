import CodeBlock from "../components/CodeBlock"

const ErrorHandling = () => {
  const errorResponseExample = `{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters",
    "details": {
      "field": "text",
      "issue": "Text exceeds maximum length of 5000 characters"
    },
    "request_id": "req_abc123def456"
  }
}`

  const jsErrorHandling = `const handleAPIError = (error, response) => {
  if (!response.ok) {
    switch (response.status) {
      case 400:
        console.error('Bad Request:', error.message);
        // Handle validation errors
        if (error.details) {
          console.error('Field error:', error.details.field, error.details.issue);
        }
        break;
        
      case 401:
        console.error('Authentication failed:', error.message);
        // Redirect to login or refresh token
        break;
        
      case 403:
        console.error('Insufficient permissions:', error.message);
        // Show permission error to user
        break;
        
      case 429:
        console.error('Rate limit exceeded:', error.message);
        // Implement retry logic with backoff
        break;
        
      case 500:
        console.error('Server error:', error.message);
        // Show generic error message to user
        break;
        
      default:
        console.error('Unexpected error:', error.message);
    }
  }
};`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Error Handling</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Learn how to handle errors gracefully and implement robust error recovery in your applications.
        </p>
      </div>

      {/* Error Response Format */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Error Response Format</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            All API errors follow a consistent format to help you handle them programmatically:
          </p>

          <CodeBlock code={errorResponseExample} language="json" title="Standard Error Response" />

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Field</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Description</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">success</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">boolean</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Always false for error responses</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">error.code</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Machine-readable error code</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">error.message</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Human-readable error description</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">error.details</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">object</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Additional error context (optional)</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">request_id</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Unique identifier for debugging</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* HTTP Status Codes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">HTTP Status Codes</h2>

        <div className="space-y-4">
          {[
            { code: "200", title: "OK", description: "Request successful", color: "green" },
            {
              code: "400",
              title: "Bad Request",
              description: "Invalid request parameters or malformed JSON",
              color: "red",
            },
            { code: "401", title: "Unauthorized", description: "Invalid or missing API key", color: "red" },
            { code: "403", title: "Forbidden", description: "API key lacks required permissions", color: "red" },
            { code: "404", title: "Not Found", description: "Endpoint or resource not found", color: "red" },
            { code: "429", title: "Too Many Requests", description: "Rate limit exceeded", color: "orange" },
            { code: "500", title: "Internal Server Error", description: "Unexpected server error", color: "red" },
            { code: "503", title: "Service Unavailable", description: "Temporary service outage", color: "red" },
          ].map((status) => (
            <div
              key={status.code}
              className={`border border-${status.color}-200 dark:border-${status.color}-800 rounded-lg p-4`}
            >
              <div className="flex items-start space-x-4">
                <span
                  className={`font-mono text-sm bg-${status.color}-100 dark:bg-${status.color}-900/20 text-${status.color}-800 dark:text-${status.color}-200 px-3 py-1 rounded`}
                >
                  {status.code}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{status.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{status.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Common Error Codes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Common Error Codes</h2>

        <div className="space-y-4">
          {[
            { code: "INVALID_API_KEY", description: "API key is malformed, invalid, or revoked" },
            { code: "MISSING_AUTHORIZATION", description: "Authorization header is missing" },
            { code: "INSUFFICIENT_PERMISSIONS", description: "API key lacks permission for this endpoint" },
            { code: "VALIDATION_ERROR", description: "Request parameters failed validation" },
            { code: "RATE_LIMIT_EXCEEDED", description: "Too many requests in the time window" },
            { code: "QUOTA_EXCEEDED", description: "Monthly usage quota has been exceeded" },
            { code: "RESOURCE_NOT_FOUND", description: "Requested resource does not exist" },
            { code: "PROCESSING_ERROR", description: "Error occurred during content generation" },
            { code: "SERVICE_UNAVAILABLE", description: "Service is temporarily unavailable" },
          ].map((error) => (
            <div key={error.code} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <code className="font-mono text-sm bg-gray-100 dark:bg-gray-800 text-pink-600 dark:text-pink-400 px-3 py-1 rounded">
                  {error.code}
                </code>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{error.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Error Handling Implementation */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Implementation Examples</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">JavaScript Error Handling</h3>
            <CodeBlock code={jsErrorHandling} language="javascript" title="Comprehensive Error Handler" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Best Practices</h4>
              <ul className="text-green-700 dark:text-green-300 text-sm space-y-1">
                <li>• Always check HTTP status codes</li>
                <li>• Parse error responses for details</li>
                <li>• Implement retry logic for transient errors</li>
                <li>• Log request_id for debugging</li>
                <li>• Show user-friendly error messages</li>
              </ul>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">❌ Common Mistakes</h4>
              <ul className="text-red-700 dark:text-red-300 text-sm space-y-1">
                <li>• Ignoring error response details</li>
                <li>• Not implementing exponential backoff</li>
                <li>• Exposing technical errors to users</li>
                <li>• Missing error logging</li>
                <li>• Not handling network timeouts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ErrorHandling
