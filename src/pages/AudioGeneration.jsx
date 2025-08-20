import CodeBlock from "../components/CodeBlock"

const AudioGeneration = () => {
  const basicExample = `curl -X POST "https://api.metapresence.my/v1/audio/generate" \\
  -H "Authorization: Bearer mp_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Welcome to MetaPresence! This is a sample audio generation.",
    "voice_id": "default",
    "speed": 1.0,
    "emotion": "neutral"
  }'`

  const advancedExample = `{
  "text": "Hello! I'm excited to demonstrate the advanced features of our voice synthesis.",
  "voice_id": "sarah_professional",
  "speed": 1.2,
  "emotion": "excited",
  "pitch": 1.1,
  "volume": 0.8,
  "format": "mp3",
  "sample_rate": 44100,
  "ssml_enabled": true,
  "callback_url": "https://your-app.com/webhooks/audio-complete"
}`

  const responseExample = `{
  "success": true,
  "data": {
    "id": "audio_abc123def456",
    "status": "completed",
    "audio_url": "https://cdn.metapresence.my/audio/abc123def456.mp3",
    "duration": 5.2,
    "text": "Welcome to MetaPresence! This is a sample audio generation.",
    "voice_id": "default",
    "speed": 1.0,
    "emotion": "neutral",
    "format": "mp3",
    "sample_rate": 22050,
    "file_size": 83456,
    "created_at": "2024-01-15T10:30:00Z",
    "expires_at": "2024-01-22T10:30:00Z"
  },
  "usage": {
    "characters": 65,
    "duration_seconds": 5.2,
    "credits_used": 1.3
  }
}`

  const jsExample = `const generateAudio = async (text, options = {}) => {
  const response = await fetch('https://api.metapresence.my/v1/audio/generate', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + process.env.METAPRESENCE_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text,
      voice_id: options.voiceId || 'default',
      speed: options.speed || 1.0,
      emotion: options.emotion || 'neutral',
      ...options
    })
  });

  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }

  return await response.json();
};

// Usage
try {
  const result = await generateAudio(
    "Hello, this is a test of our audio generation API!",
    { 
      voiceId: 'sarah_professional', 
      emotion: 'friendly',
      speed: 1.1 
    }
  );
  
  console.log('Audio generated:', result.data.audio_url);
} catch (error) {
  console.error('Error generating audio:', error);
}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Audio Generation</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Generate natural-sounding speech from text with customizable voices and emotions.
        </p>
      </div>

      {/* Basic Usage */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Basic Usage</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Generate audio from text with a simple POST request to the audio generation endpoint:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📡 Endpoint</h4>
            <code className="text-blue-800 dark:text-blue-200">POST https://api.metapresence.my/v1/audio/generate</code>
          </div>

          <CodeBlock code={basicExample} language="bash" title="Basic Audio Generation" />
        </div>
      </div>

      {/* Request Parameters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Request Parameters</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Parameter</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Required</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Description</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">text</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 px-2 py-1 rounded text-xs">
                    Required
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                  The text to convert to speech (max 5000 characters)
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">voice_id</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Voice to use (default: "default")</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">speed</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">float</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Speech speed (0.5 - 2.0, default: 1.0)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">emotion</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                  Emotion: neutral, happy, sad, excited, calm
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">pitch</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">float</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Voice pitch (0.5 - 2.0, default: 1.0)</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">format</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                  Output format: mp3, wav, ogg (default: mp3)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Advanced Example */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Advanced Configuration</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            For more control over the audio generation, you can use additional parameters:
          </p>

          <CodeBlock code={advancedExample} language="json" title="Advanced Request Body" />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">🎯 Pro Tips</h4>
              <ul className="text-green-700 dark:text-green-300 text-sm space-y-1">
                <li>• Use SSML for advanced speech control</li>
                <li>• Set callback_url for async processing</li>
                <li>• Choose appropriate sample rates for quality vs file size</li>
                <li>• Test different emotions for your use case</li>
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">📊 Quality Settings</h4>
              <ul className="text-blue-700 dark:text-blue-300 text-sm space-y-1">
                <li>• 22050 Hz: Good quality, smaller files</li>
                <li>• 44100 Hz: High quality, larger files</li>
                <li>• MP3: Best compression</li>
                <li>• WAV: Uncompressed, highest quality</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Response Format */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Response Format</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Successful audio generation returns detailed information about the generated audio:
          </p>

          <CodeBlock code={responseExample} language="json" title="Success Response" />

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-yellow-600 dark:text-yellow-400 text-xl">⏰</span>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Audio File Expiration</h4>
                <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                  Generated audio files are available for 7 days. Download or save them to your own storage for
                  permanent access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* JavaScript SDK Example */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">JavaScript Implementation</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">Here's a complete JavaScript example with error handling:</p>

          <CodeBlock code={jsExample} language="javascript" title="Complete JavaScript Example" />
        </div>
      </div>

      {/* Available Voices */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Available Voices</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: "default", name: "Default", gender: "Neutral", accent: "American" },
            { id: "sarah_professional", name: "Sarah Professional", gender: "Female", accent: "American" },
            { id: "john_casual", name: "John Casual", gender: "Male", accent: "American" },
            { id: "emma_british", name: "Emma British", gender: "Female", accent: "British" },
            { id: "alex_narrator", name: "Alex Narrator", gender: "Male", accent: "American" },
            { id: "coming_soon", name: "More voices...", gender: "Coming Soon", accent: "Various" },
          ].map((voice) => (
            <div key={voice.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">{voice.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {voice.gender} • {voice.accent}
              </p>
              {voice.id !== "coming_soon" && (
                <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded mt-2 inline-block">
                  {voice.id}
                </code>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AudioGeneration
