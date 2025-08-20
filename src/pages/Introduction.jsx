import CodeBlock from "../components/CodeBlock"

const Introduction = ({ theme }) => {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Introduction</h1>
        <p className="page-description">
          Welcome to MetaPresence API - the most advanced AI avatar platform for creating lifelike digital humans with
          real-time conversation capabilities.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">What is MetaPresence?</h2>
        <p className="mb-4">
          MetaPresence is a cutting-edge AI platform that enables developers to create, customize, and deploy
          intelligent avatars with human-like appearance and conversation abilities. Our API provides seamless
          integration for:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-6">
          <li>
            <strong>AI Avatar Creation</strong> - Generate photorealistic avatars from images
          </li>
          <li>
            <strong>Voice Synthesis</strong> - Convert text to natural-sounding speech
          </li>
          <li>
            <strong>Video Generation</strong> - Create talking avatar videos with custom scripts
          </li>
          <li>
            <strong>Real-time Conversations</strong> - Enable live interactions with AI personalities
          </li>
        </ul>
      </div>

      <div className="section">
        <h2 className="section-title">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-lg mb-2 gradient-text">🎭 Photorealistic Avatars</h3>
            <p>
              Create stunning AI avatars from a single photo with advanced facial recognition and rendering technology.
            </p>
          </div>
          <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-lg mb-2 gradient-text">🎙️ Natural Voice Synthesis</h3>
            <p>Generate human-like speech with emotion, intonation, and personality using our advanced TTS models.</p>
          </div>
          <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-lg mb-2 gradient-text">🎬 Dynamic Video Creation</h3>
            <p>Produce high-quality talking head videos with lip-sync accuracy and natural expressions.</p>
          </div>
          <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-lg mb-2 gradient-text">⚡ Real-time Processing</h3>
            <p>Experience lightning-fast generation with our optimized infrastructure and GPU acceleration.</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Quick Example</h2>
        <p className="mb-4">Here's a simple example of generating an avatar video:</p>

        <CodeBlock
          language="javascript"
          code={`// Generate a talking avatar video
const response = await fetch('https://api.metapresence.my/v1/video/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    avatar_id: 'avatar_123',
    text: 'Hello! Welcome to MetaPresence AI platform.',
    voice_id: 'voice_456',
    quality: 'high'
  })
});

const result = await response.json();
console.log('Video URL:', result.video_url);`}
        />
      </div>

      <div className="section">
        <h2 className="section-title">Getting Started</h2>
        <p className="mb-4">Ready to start building with MetaPresence? Follow these steps:</p>
        <ol className="list-decimal list-inside space-y-2">
          <li>
            Sign up for a free account at{" "}
            <a href="https://metapresence.my" className="text-pink-500 hover:text-pink-600">
              metapresence.my
            </a>
          </li>
          <li>Generate your API key from the dashboard</li>
          <li>
            Follow our{" "}
            <a href="/quickstart" className="text-pink-500 hover:text-pink-600">
              Quick Start guide
            </a>
          </li>
          <li>Explore the API endpoints and start building!</li>
        </ol>
      </div>
    </div>
  )
}

export default Introduction
