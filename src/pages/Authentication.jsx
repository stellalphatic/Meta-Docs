import CodeBlock from "../components/CodeBlock"

const Authentication = () => {
  const authExample = `curl -X POST "https://api.metapresence.my/v1/audio/generate" \\
  -H "Authorization: Bearer mp_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Hello World"}'`

  const errorExample = `{
  "success": false,
  "error": {
    "code": "INVALID_API_KEY",
    "message": "The provided API key is invalid or has been revoked",
    "details": "Please check your API key and ensure it's active"
  }
}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Authentication</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Learn how to authenticate your requests to the MetaPresence API.
        </p>
      </div>

      {/* API Key Authentication */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">API Key Authentication</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            MetaPresence API uses API key authentication. Include your API key in the <code>Authorization</code> header
            of every request using the Bearer token format.
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📋 Header Format</h4>
            <code className="text-blue-800 dark:text-blue-200">Authorization: Bearer mp_your_api_key_here</code>
          </div>

          <CodeBlock code={authExample} language="bash" title="Example Request with Authentication" />
        </div>
      </div>

      {/* API Key Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Managing API Keys</h2>

        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Creating API Keys</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>Log into your MetaPresence dashboard</li>
                <li>Navigate to "API Management"</li>
                <li>Click "Create API Key"</li>
                <li>Configure permissions and rate limits</li>
                <li>Copy your key (shown only once)</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Properties</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>
                  <strong>Name:</strong> Descriptive identifier
                </li>
                <li>
                  <strong>Environment:</strong> Development or Production
                </li>
                <li>
                  <strong>Permissions:</strong> Allowed endpoints
                </li>
                <li>
                  <strong>Rate Limits:</strong> Usage restrictions
                </li>
                <li>
                  <strong>Expiration:</strong> Optional expiry date
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-yellow-600 dark:text-yellow-400 text-xl">🔐</span>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Security Best Practices</h4>
                <ul className="text-yellow-700 dark:text-yellow-300 text-sm mt-2 space-y-1">
                  <li>• Store API keys as environment variables</li>
                  <li>• Never commit keys to version control</li>
                  <li>• Use different keys for development and production</li>
                  <li>• Rotate keys regularly</li>
                  <li>• Revoke unused or compromised keys immediately</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Handling */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Authentication Errors</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            When authentication fails, you'll receive a 401 Unauthorized response with details about the error:
          </p>

          <CodeBlock code={errorExample} language="json" title="Authentication Error Response" />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Common Authentication Errors</h3>

            <div className="space-y-3">
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-mono text-sm bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                    401
                  </span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">INVALID_API_KEY</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      The API key is malformed, invalid, or has been revoked.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-mono text-sm bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                    401
                  </span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">MISSING_AUTHORIZATION</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      No Authorization header was provided in the request.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-mono text-sm bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                    403
                  </span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">INSUFFICIENT_PERMISSIONS</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      The API key doesn't have permission to access this endpoint.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-orange-500 font-mono text-sm bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded">
                    429
                  </span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">RATE_LIMIT_EXCEEDED</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      You've exceeded the rate limit for your API key.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Environment Variables */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Environment Variables</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">Store your API keys securely using environment variables:</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">.env File</h3>
              <CodeBlock
                code={`# MetaPresence API Configuration
METAPRESENCE_API_KEY=mp_your_api_key_here
METAPRESENCE_BASE_URL=https://api.metapresence.my/v1`}
                language="bash"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Usage in Code</h3>
              <CodeBlock
                code={`const apiKey = process.env.METAPRESENCE_API_KEY;
const baseUrl = process.env.METAPRESENCE_BASE_URL;

const headers = {
  'Authorization': \`Bearer \${apiKey}\`,
  'Content-Type': 'application/json'
};`}
                language="javascript"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Authentication
