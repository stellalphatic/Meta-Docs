"use client"

import { useState } from "react"
import CodeBlock from "../components/CodeBlock"

const QuickStart = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("curl")

  const codeExamples = {
    curl: `# Generate Audio
curl -X POST "https://api.metapresence.my/v1/audio/generate" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Hello, this is a test message",
    "voice_id": "voice_123",
    "language": "en"
  }'`,
    javascript: `// Install the MetaPresence SDK
// npm install @metapresence/sdk

import { MetaPresence } from '@metapresence/sdk'

const client = new MetaPresence({
  apiKey: 'YOUR_API_KEY'
})

// Generate Audio
const audio = await client.audio.generate({
  text: 'Hello, this is a test message',
  voiceId: 'voice_123',
  language: 'en'
})

console.log('Audio URL:', audio.url)`,
    python: `# Install the MetaPresence SDK
# pip install metapresence

import metapresence

client = metapresence.Client(api_key="YOUR_API_KEY")

# Generate Audio
audio = client.audio.generate(
    text="Hello, this is a test message",
    voice_id="voice_123",
    language="en"
)

print(f"Audio URL: {audio.url}")`,
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Quick Start Guide</h1>
        <p className="text-xl text-gray-300">Get up and running with MetaPresence API in minutes</p>
      </div>

      {/* Step 1 */}
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
            1
          </div>
          <h2 className="text-2xl font-bold text-white">Get Your API Key</h2>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <p className="text-gray-300 mb-4">First, you'll need to create an API key from your dashboard:</p>
          <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4">
            <li>Log in to your MetaPresence account</li>
            <li>Navigate to the API Management section</li>
            <li>Click "Create API Key"</li>
            <li>Give your key a name and select the endpoints you need</li>
            <li>Copy and securely store your API key</li>
          </ol>
        </div>
      </div>

      {/* Step 2 */}
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
            2
          </div>
          <h2 className="text-2xl font-bold text-white">Make Your First Request</h2>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <p className="text-gray-300 mb-4">Choose your preferred language and make your first API call:</p>

          {/* Language Selector */}
          <div className="flex space-x-2 mb-4">
            {Object.keys(codeExamples).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedLanguage === lang
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {lang === "curl" ? "cURL" : lang.charAt(0).toUpperCase() + lang.slice(1)}
              </button>
            ))}
          </div>

          <CodeBlock
            code={codeExamples[selectedLanguage]}
            language={selectedLanguage === "curl" ? "bash" : selectedLanguage}
          />
        </div>
      </div>

      {/* Step 3 */}
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
            3
          </div>
          <h2 className="text-2xl font-bold text-white">Handle the Response</h2>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <p className="text-gray-300 mb-4">All API responses follow a consistent format:</p>
          <CodeBlock
            code={`{
  "success": true,
  "data": {
    "id": "audio_123456",
    "url": "https://storage.metapresence.my/audio/generated_audio.mp3",
    "duration": 5.2,
    "status": "completed",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "usage": {
    "credits_used": 1,
    "remaining_credits": 99
  }
}`}
            language="json"
          />
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-pink-500/10 to-purple-600/10 rounded-lg p-6 border border-pink-500/20">
        <h3 className="text-xl font-bold text-white mb-4">🎉 You're Ready!</h3>
        <p className="text-gray-300 mb-4">
          Congratulations! You've successfully made your first API call. Here's what to explore next:
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
          <li>
            Explore our comprehensive{" "}
            <a href="#" className="text-pink-400 hover:text-pink-300">
              API Reference
            </a>
          </li>
          <li>
            Check out{" "}
            <a href="#" className="text-pink-400 hover:text-pink-300">
              Code Examples
            </a>{" "}
            for more advanced use cases
          </li>
          <li>
            Learn about{" "}
            <a href="#" className="text-pink-400 hover:text-pink-300">
              Rate Limits
            </a>{" "}
            and best practices
          </li>
          <li>
            Join our{" "}
            <a href="#" className="text-pink-400 hover:text-pink-300">
              Developer Community
            </a>{" "}
            for support
          </li>
        </ul>
      </div>
    </div>
  )
}

export default QuickStart
