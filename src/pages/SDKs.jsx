import CodeBlock from "../components/CodeBlock"

const SDKs = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">SDKs & Libraries</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Official and community SDKs to integrate MetaPresence API into your favorite programming languages.
        </p>
      </div>

      {/* Coming Soon */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">📦</div>
          <div>
            <h2 className="text-2xl font-bold mb-2">SDKs Coming Soon!</h2>
            <p className="text-lg opacity-90">
              We're working on official SDKs for popular programming languages. In the meantime, you can use our REST
              API directly with any HTTP client.
            </p>
          </div>
        </div>
      </div>

      {/* Planned SDKs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Planned SDKs</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "JavaScript/Node.js", icon: "🟨", status: "In Development" },
            { name: "Python", icon: "🐍", status: "In Development" },
            { name: "PHP", icon: "🐘", status: "Planned" },
            { name: "Ruby", icon: "💎", status: "Planned" },
            { name: "Go", icon: "🐹", status: "Planned" },
            { name: "Java", icon: "☕", status: "Planned" },
          ].map((sdk) => (
            <div key={sdk.name} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="text-center">
                <div className="text-4xl mb-3">{sdk.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{sdk.name}</h3>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    sdk.status === "In Development"
                      ? "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  {sdk.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HTTP Client Examples */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">HTTP Client Examples</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            While we develop official SDKs, here are examples using popular HTTP clients:
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">JavaScript (Fetch API)</h3>
              <CodeBlock
                code={`class MetaPresenceClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.metapresence.my/v1';
  }

  async request(endpoint, options = {}) {
    const url = \`\${this.baseURL}\${endpoint}\`;
    const config = {
      ...options,
      headers: {
        'Authorization': \`Bearer \${this.apiKey}\`,
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(\`API Error: \${error.error.message}\`);
    }

    return await response.json();
  }

  async generateAudio(text, options = {}) {
    return this.request('/audio/generate', {
      method: 'POST',
      body: JSON.stringify({ text, ...options })
    });
  }

  async generateVideo(text, avatarId, options = {}) {
    return this.request('/video/generate', {
      method: 'POST',
      body: JSON.stringify({ 
        text, 
        avatar_id: avatarId, 
        ...options 
      })
    });
  }
}

// Usage
const client = new MetaPresenceClient('mp_your_api_key_here');
const audio = await client.generateAudio('Hello, world!');`}
                language="javascript"
                title="JavaScript Client"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Python (Requests)</h3>
              <CodeBlock
                code={`import requests
from typing import Dict, Any, Optional

class MetaPresenceClient:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.metapresence.my/v1"
        self.session = requests.Session()
        self.session.headers.update({
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        })
    
    def _request(self, endpoint: str, method: str = "GET", **kwargs) -> Dict[Any, Any]:
        url = f"{self.base_url}{endpoint}"
        response = self.session.request(method, url, **kwargs)
        
        if not response.ok:
            error_data = response.json()
            raise Exception(f"API Error: {error_data['error']['message']}")
        
        return response.json()
    
    def generate_audio(self, text: str, **options) -> Dict[Any, Any]:
        return self._request(
            "/audio/generate",
            method="POST",
            json={"text": text, **options}
        )
    
    def generate_video(self, text: str, avatar_id: str, **options) -> Dict[Any, Any]:
        return self._request(
            "/video/generate",
            method="POST",
            json={"text": text, "avatar_id": avatar_id, **options}
        )

# Usage
client = MetaPresenceClient("mp_your_api_key_here")
audio = client.generate_audio("Hello, world!")`}
                language="python"
                title="Python Client"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Get Notified */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">🔔 Get Notified</h2>
        <p className="text-lg opacity-90 mb-6">
          Want to be the first to know when official SDKs are released? Sign up for updates and we'll notify you as soon
          as they're available!
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://metapresence.my/sdk-updates"
            className="inline-flex items-center px-6 py-3 bg-white text-pink-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Notify Me About SDKs
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            </svg>
          </a>
          <a
            href="/getting-started"
            className="inline-flex items-center px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors"
          >
            Start with REST API
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

export default SDKs
