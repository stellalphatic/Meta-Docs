import CodeBlock from "../components/CodeBlock"

const GettingStarted = () => {
  const curlExample = `curl -X POST "https://api.metapresence.my/v1/audio/generate" \\
  -H "Authorization: Bearer mp_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Hello, this is my first MetaPresence API call!",
    "voice_id": "default",
    "speed": 1.0,
    "emotion": "neutral"
  }'`

  const jsExample = `const response = await fetch('https://api.metapresence.my/v1/audio/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer mp_your_api_key_here',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    text: 'Hello, this is my first MetaPresence API call!',
    voice_id: 'default',
    speed: 1.0,
    emotion: 'neutral'
  })
});

const data = await response.json();
console.log('Audio URL:', data.audio_url);`

  const pythonExample = `import requests

url = "https://api.metapresence.my/v1/audio/generate"
headers = {
    "Authorization": "Bearer mp_your_api_key_here",
    "Content-Type": "application/json"
}
data = {
    "text": "Hello, this is my first MetaPresence API call!",
    "voice_id": "default",
    "speed": 1.0,
    "emotion": "neutral"
}

response = requests.post(url, headers=headers, json=data)
result = response.json()
print(f"Audio URL: {result['audio_url']}")`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Quick Start Guide</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Get up and running with MetaPresence API in just a few minutes.
        </p>
      </div>

      {/* Step 1 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            1
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Get Your API Key</h2>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            First, you'll need to create an account and generate an API key:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 ml-4">
            <li>
              Sign up at{" "}
              <a href="https://metapresence.my" className="text-pink-600 hover:underline">
                metapresence.my
              </a>
            </li>
            <li>Navigate to your dashboard</li>
            <li>Go to "API Management" section</li>
            <li>Click "Create API Key" and configure your settings</li>
            <li>Copy your API key (you'll only see it once!)</li>
          </ol>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-yellow-600 dark:text-yellow-400 text-xl">⚠️</span>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Keep your API key secure</h4>
                <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                  Never expose your API key in client-side code or public repositories. Store it securely as an
                  environment variable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            2
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Make Your First API Call</h2>
        </div>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Let's start with a simple audio generation request. Here are examples in different languages:
          </p>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">cURL</h3>
            <CodeBlock code={curlExample} language="bash" />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">JavaScript</h3>
            <CodeBlock code={jsExample} language="javascript" />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Python</h3>
            <CodeBlock code={pythonExample} language="python" />
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
            3
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Understanding the Response</h2>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            A successful audio generation request will return a JSON response like this:
          </p>

          <CodeBlock
            code={`{
  "success": true,
  "data": {
    "id": "audio_12345",
    "status": "completed",
    "audio_url": "https://cdn.metapresence.my/audio/12345.mp3",
    "duration": 3.2,
    "text": "Hello, this is my first MetaPresence API call!",
    "voice_id": "default",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "usage": {
    "characters": 45,
    "duration_seconds": 3.2
  }
}`}
            language="json"
            title="Response"
          />

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">✅ Success Response</h4>
              <p className="text-green-700 dark:text-green-300 text-sm">
                When successful, you'll receive the audio URL and metadata about the generated content.
              </p>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">❌ Error Response</h4>
              <p className="text-red-700 dark:text-red-300 text-sm">
                Errors include a descriptive message and error code to help you troubleshoot.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">🎉 Congratulations!</h2>
        <p className="text-lg opacity-90 mb-6">
          You've successfully made your first API call. Here's what to explore next:
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          <a
            href="/video-generation"
            className="bg-white/10 backdrop-blur rounded-lg p-4 hover:bg-white/20 transition-colors"
          >
            <h3 className="font-semibold mb-2">🎬 Video Generation</h3>
            <p className="text-sm opacity-90">Create AI avatar videos with your content</p>
          </a>

          <a
            href="/avatar-management"
            className="bg-white/10 backdrop-blur rounded-lg p-4 hover:bg-white/20 transition-colors"
          >
            <h3 className="font-semibold mb-2">👤 Custom Avatars</h3>
            <p className="text-sm opacity-90">Build and manage your own AI avatars</p>
          </a>

          <a
            href="/rate-limits"
            className="bg-white/10 backdrop-blur rounded-lg p-4 hover:bg-white/20 transition-colors"
          >
            <h3 className="font-semibold mb-2">⚡ Rate Limits</h3>
            <p className="text-sm opacity-90">Understand usage limits and optimization</p>
          </a>
        </div>
      </div>
    </div>
  )
}

export default GettingStarted
