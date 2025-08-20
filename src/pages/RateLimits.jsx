import CodeBlock from "../components/CodeBlock"

const RateLimits = () => {
  const rateLimitHeaders = `HTTP/1.1 200 OK
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642694400
X-RateLimit-Window: 3600`

  const rateLimitError = `{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit exceeded for this API key",
    "details": {
      "limit": 100,
      "window": "1 hour",
      "reset_at": "2024-01-15T11:00:00Z",
      "retry_after": 1800
    }
  }
}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Rate Limits</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Understand usage limits and optimize your API usage for best performance.
        </p>
      </div>

      {/* Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Rate Limit Overview</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            MetaPresence API implements rate limiting to ensure fair usage and maintain service quality for all users.
            Rate limits are applied per API key and vary based on your subscription plan.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">⏱️ Time Windows</h3>
              <ul className="text-blue-800 dark:text-blue-200 text-sm space-y-1">
                <li>• Per minute limits</li>
                <li>• Per hour limits</li>
                <li>• Per day limits</li>
                <li>• Monthly quotas</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">📊 Usage Tracking</h3>
              <ul className="text-green-800 dark:text-green-200 text-sm space-y-1">
                <li>• Real-time monitoring</li>
                <li>• Usage analytics</li>
                <li>• Limit notifications</li>
                <li>• Historical data</li>
              </ul>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-3">🔧 Customizable</h3>
              <ul className="text-purple-800 dark:text-purple-200 text-sm space-y-1">
                <li>• Per-key configuration</li>
                <li>• Endpoint-specific limits</li>
                <li>• Environment settings</li>
                <li>• Burst allowances</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Default Limits */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Default Rate Limits</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Here are the default rate limits for new API keys. You can customize these when creating API keys:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Endpoint</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Per Minute</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Per Hour</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Per Day</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Monthly Quota</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">Audio Generation</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">10 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">200 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">1,000 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">10,000 minutes</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">Video Generation</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">5 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">50 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">200 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">500 minutes</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">Avatar Management</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">2 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">20 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">50 requests</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">10 avatars</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-yellow-600 dark:text-yellow-400 text-xl">💡</span>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Customizable Limits</h4>
                <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                  These are default limits. You can configure custom limits when creating API keys based on your needs
                  and subscription plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rate Limit Headers */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Rate Limit Headers</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Every API response includes headers that show your current rate limit status:
          </p>

          <CodeBlock code={rateLimitHeaders} language="http" title="Rate Limit Response Headers" />

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Header</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Description</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">X-RateLimit-Limit</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    Maximum requests allowed in the current window
                  </td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">X-RateLimit-Remaining</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    Requests remaining in the current window
                  </td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">X-RateLimit-Reset</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    Unix timestamp when the rate limit resets
                  </td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">X-RateLimit-Window</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Rate limit window duration in seconds</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Handling Rate Limits */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Handling Rate Limit Errors</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            When you exceed a rate limit, you'll receive a 429 status code with details about when you can retry:
          </p>

          <CodeBlock code={rateLimitError} language="json" title="Rate Limit Error Response" />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">🚫 What NOT to Do</h3>
              <ul className="text-red-800 dark:text-red-200 text-sm space-y-1">
                <li>• Don't immediately retry</li>
                <li>• Don't ignore rate limit headers</li>
                <li>• Don't create multiple API keys to bypass limits</li>
                <li>• Don't make burst requests</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">✅ Best Practices</h3>
              <ul className="text-green-800 dark:text-green-200 text-sm space-y-1">
                <li>• Implement exponential backoff</li>
                <li>• Monitor rate limit headers</li>
                <li>• Queue requests when near limits</li>
                <li>• Use webhooks for async operations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Implementation Examples</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">JavaScript Rate Limit Handling</h3>
            <CodeBlock
              code={`class MetaPresenceAPI {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.metapresence.my/v1';
  }

  async makeRequest(endpoint, options = {}) {
    const url = \`\${this.baseURL}\${endpoint}\`;
    const config = {
      ...options,
      headers: {
        'Authorization': \`Bearer \${this.apiKey}\`,
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);
      
      // Check rate limit headers
      const remaining = parseInt(response.headers.get('X-RateLimit-Remaining'));
      const reset = parseInt(response.headers.get('X-RateLimit-Reset'));
      
      if (response.status === 429) {
        const retryAfter = parseInt(response.headers.get('Retry-After')) || 60;
        console.log(\`Rate limit exceeded. Retrying after \${retryAfter} seconds\`);
        
        // Wait and retry
        await this.sleep(retryAfter * 1000);
        return this.makeRequest(endpoint, options);
      }
      
      // Warn when approaching limits
      if (remaining < 5) {
        console.warn(\`Approaching rate limit. \${remaining} requests remaining\`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async generateAudio(text, options = {}) {
    return this.makeRequest('/audio/generate', {
      method: 'POST',
      body: JSON.stringify({ text, ...options })
    });
  }
}`}
              language="javascript"
              title="Rate Limit Aware API Client"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Python Rate Limit Handling</h3>
            <CodeBlock
              code={`import time
import requests
from typing import Dict, Any

class MetaPresenceAPI:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.metapresence.my/v1"
        self.session = requests.Session()
        self.session.headers.update({
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        })
    
    def make_request(self, endpoint: str, method: str = "GET", **kwargs) -> Dict[Any, Any]:
        url = f"{self.base_url}{endpoint}"
        
        while True:
            response = self.session.request(method, url, **kwargs)
            
            # Check rate limit headers
            remaining = int(response.headers.get('X-RateLimit-Remaining', 0))
            reset_time = int(response.headers.get('X-RateLimit-Reset', 0))
            
            if response.status_code == 429:
                retry_after = int(response.headers.get('Retry-After', 60))
                print(f"Rate limit exceeded. Waiting {retry_after} seconds...")
                time.sleep(retry_after)
                continue
            
            # Warn when approaching limits
            if remaining < 5:
                print(f"Warning: Only {remaining} requests remaining")
            
            response.raise_for_status()
            return response.json()
    
    def generate_audio(self, text: str, **options) -> Dict[Any, Any]:
        return self.make_request(
            "/audio/generate",
            method="POST",
            json={"text": text, **options}
        )`}
              language="python"
              title="Python Rate Limit Handler"
            />
          </div>
        </div>
      </div>

      {/* Optimization Tips */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Optimization Tips</h2>

        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Request Optimization</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Batch multiple operations when possible</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Use webhooks for long-running operations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Cache results to avoid duplicate requests</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Implement request queuing for high-volume apps</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Monitoring & Alerts</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Monitor usage in your dashboard</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Set up alerts for approaching limits</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Track usage patterns and optimize</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>Use analytics to plan capacity</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
            <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">🚀 Need Higher Limits?</h4>
            <p className="text-purple-700 dark:text-purple-300 text-sm mb-4">
              If your application requires higher rate limits, contact our support team to discuss custom plans and
              enterprise solutions tailored to your needs.
            </p>
            <a
              href="https://metapresence.my/contact"
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
            >
              Contact Support
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RateLimits
