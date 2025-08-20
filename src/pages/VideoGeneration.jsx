import CodeBlock from "../components/CodeBlock"

const VideoGeneration = () => {
  const basicExample = `curl -X POST "https://api.metapresence.my/v1/video/generate" \\
  -H "Authorization: Bearer mp_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Welcome to our product! Let me show you the amazing features.",
    "avatar_id": "default_presenter",
    "background": "office",
    "duration": "auto"
  }'`

  const advancedExample = `{
  "text": "Hello! I'm excited to present our quarterly results and future roadmap.",
  "avatar_id": "sarah_professional",
  "background": "corporate_boardroom",
  "duration": "auto",
  "voice_settings": {
    "speed": 1.1,
    "emotion": "confident",
    "pitch": 1.0
  },
  "video_settings": {
    "resolution": "1080p",
    "fps": 30,
    "format": "mp4",
    "quality": "high"
  },
  "avatar_settings": {
    "position": "center",
    "size": "medium",
    "gestures": true,
    "eye_contact": true
  },
  "callback_url": "https://your-app.com/webhooks/video-complete"
}`

  const responseExample = `{
  "success": true,
  "data": {
    "id": "video_xyz789abc123",
    "status": "processing",
    "estimated_completion": "2024-01-15T10:35:00Z",
    "text": "Welcome to our product! Let me show you the amazing features.",
    "avatar_id": "default_presenter",
    "background": "office",
    "duration_estimate": 12.5,
    "video_settings": {
      "resolution": "1080p",
      "fps": 30,
      "format": "mp4"
    },
    "created_at": "2024-01-15T10:30:00Z"
  },
  "usage": {
    "characters": 58,
    "estimated_duration": 12.5,
    "credits_used": 2.5
  }
}`

  const completedExample = `{
  "success": true,
  "data": {
    "id": "video_xyz789abc123",
    "status": "completed",
    "video_url": "https://cdn.metapresence.my/videos/xyz789abc123.mp4",
    "thumbnail_url": "https://cdn.metapresence.my/thumbnails/xyz789abc123.jpg",
    "duration": 12.3,
    "file_size": 15728640,
    "resolution": "1920x1080",
    "created_at": "2024-01-15T10:30:00Z",
    "completed_at": "2024-01-15T10:34:30Z",
    "expires_at": "2024-01-22T10:30:00Z"
  }
}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Video Generation</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Create engaging videos with AI avatars that speak your content naturally.
        </p>
      </div>

      {/* Basic Usage */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Basic Usage</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Generate videos with AI avatars using a simple POST request:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📡 Endpoint</h4>
            <code className="text-blue-800 dark:text-blue-200">POST https://api.metapresence.my/v1/video/generate</code>
          </div>

          <CodeBlock code={basicExample} language="bash" title="Basic Video Generation" />

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-yellow-600 dark:text-yellow-400 text-xl">⏱️</span>
              <div>
                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Processing Time</h4>
                <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                  Video generation is asynchronous and typically takes 2-5 minutes depending on length and complexity.
                  Use webhooks or polling to check completion status.
                </p>
              </div>
            </div>
          </div>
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
                  Script for the avatar to speak (max 2000 characters)
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">avatar_id</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 px-2 py-1 rounded text-xs">
                    Required
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">ID of the avatar to use</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">background</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Background scene (default: "neutral")</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">duration</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">string</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">"auto" or specific duration in seconds</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">voice_settings</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">object</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Voice customization options</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-3 px-4 font-mono text-pink-600 dark:text-pink-400">video_settings</td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">object</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs">
                    Optional
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-300">Video quality and format options</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Advanced Configuration */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Advanced Configuration</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">Customize every aspect of your video generation:</p>

          <CodeBlock code={advancedExample} language="json" title="Advanced Request Configuration" />

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">🎭 Avatar Settings</h4>
              <ul className="text-purple-700 dark:text-purple-300 text-sm space-y-1">
                <li>• Position: center, left, right</li>
                <li>• Size: small, medium, large</li>
                <li>• Gestures: natural hand movements</li>
                <li>• Eye contact: direct gaze</li>
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">🎬 Video Quality</h4>
              <ul className="text-blue-700 dark:text-blue-300 text-sm space-y-1">
                <li>• 720p: Good quality, faster</li>
                <li>• 1080p: High quality, standard</li>
                <li>• 4K: Ultra quality, premium</li>
                <li>• 30/60 FPS options</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">🎵 Voice Control</h4>
              <ul className="text-green-700 dark:text-green-300 text-sm space-y-1">
                <li>• Speed: 0.5x to 2.0x</li>
                <li>• Emotions: 5+ options</li>
                <li>• Pitch adjustment</li>
                <li>• Pause control</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Response Formats */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Response Formats</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Initial Response (Processing)</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              When you submit a video generation request, you'll receive an immediate response with processing status:
            </p>
            <CodeBlock code={responseExample} language="json" title="Processing Response" />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Completed Response</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Once processing is complete, you can retrieve the final video:
            </p>
            <CodeBlock code={completedExample} language="json" title="Completed Response" />
          </div>
        </div>
      </div>

      {/* Status Checking */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Checking Video Status</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Use the video ID to check processing status and retrieve the completed video:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📡 Status Endpoint</h4>
            <code className="text-blue-800 dark:text-blue-200">
              GET https://api.metapresence.my/v1/video/{`{video_id}`}
            </code>
          </div>

          <CodeBlock
            code={`curl -X GET "https://api.metapresence.my/v1/video/video_xyz789abc123" \\
  -H "Authorization: Bearer mp_your_api_key_here"`}
            language="bash"
            title="Check Video Status"
          />

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { status: "queued", color: "gray", description: "Waiting in processing queue" },
              { status: "processing", color: "blue", description: "Video is being generated" },
              { status: "completed", color: "green", description: "Video is ready for download" },
              { status: "failed", color: "red", description: "Generation failed, check error details" },
            ].map((item) => (
              <div
                key={item.status}
                className={`bg-${item.color}-50 dark:bg-${item.color}-900/20 border border-${item.color}-200 dark:border-${item.color}-800 rounded-lg p-4`}
              >
                <h4 className={`font-semibold text-${item.color}-800 dark:text-${item.color}-200 capitalize mb-2`}>
                  {item.status}
                </h4>
                <p className={`text-${item.color}-700 dark:text-${item.color}-300 text-sm`}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Available Avatars */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Available Avatars</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: "default_presenter", name: "Default Presenter", style: "Professional", gender: "Neutral" },
            { id: "sarah_professional", name: "Sarah Professional", style: "Business", gender: "Female" },
            { id: "john_casual", name: "John Casual", style: "Friendly", gender: "Male" },
            { id: "emma_teacher", name: "Emma Teacher", style: "Educational", gender: "Female" },
            { id: "alex_tech", name: "Alex Tech", style: "Technical", gender: "Male" },
            { id: "custom_avatars", name: "Custom Avatars", style: "Your Design", gender: "Any" },
          ].map((avatar) => (
            <div key={avatar.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">{avatar.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {avatar.style} • {avatar.gender}
              </p>
              {avatar.id !== "custom_avatars" && (
                <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded mt-2 inline-block">
                  {avatar.id}
                </code>
              )}
              {avatar.id === "custom_avatars" && (
                <span className="text-xs bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 px-2 py-1 rounded mt-2 inline-block">
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Background Options */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Background Options</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "neutral",
            "office",
            "corporate_boardroom",
            "home_studio",
            "classroom",
            "tech_background",
            "nature",
            "custom",
          ].map((bg) => (
            <div key={bg} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 text-center">
              <div className="w-full h-20 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded mb-3"></div>
              <h3 className="font-medium text-gray-900 dark:text-white capitalize">{bg.replace("_", " ")}</h3>
              <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded mt-1 inline-block">{bg}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VideoGeneration
