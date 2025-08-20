import CodeBlock from "../components/CodeBlock"

const AvatarManagement = () => {
  const listAvatarsExample = `curl -X GET "https://api.metapresence.my/v1/avatars" \\
  -H "Authorization: Bearer mp_your_api_key_here"`

  const createAvatarExample = `curl -X POST "https://api.metapresence.my/v1/avatars" \\
  -H "Authorization: Bearer mp_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "My Custom Avatar",
    "description": "Professional presenter for company videos",
    "base_avatar": "sarah_professional",
    "customizations": {
      "hair_color": "#8B4513",
      "eye_color": "#4169E1",
      "skin_tone": "medium",
      "clothing": "business_suit_blue"
    }
  }'`

  const avatarResponseExample = `{
  "success": true,
  "data": {
    "id": "avatar_custom_abc123",
    "name": "My Custom Avatar",
    "description": "Professional presenter for company videos",
    "status": "training",
    "base_avatar": "sarah_professional",
    "customizations": {
      "hair_color": "#8B4513",
      "eye_color": "#4169E1",
      "skin_tone": "medium",
      "clothing": "business_suit_blue"
    },
    "preview_url": "https://cdn.metapresence.my/avatars/previews/abc123.jpg",
    "created_at": "2024-01-15T10:30:00Z",
    "estimated_completion": "2024-01-15T11:00:00Z"
  },
  "usage": {
    "credits_used": 10
  }
}`

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Avatar Management</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Create and manage custom AI avatars with unique personalities and appearances.
        </p>
      </div>

      {/* Coming Soon Notice */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">🚀</div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Coming Soon!</h2>
            <p className="text-lg opacity-90">
              Custom avatar creation is currently in development. You can use our pre-built avatars for video generation
              while we prepare this exciting feature.
            </p>
          </div>
        </div>
      </div>

      {/* List Avatars */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">List Available Avatars</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Retrieve all avatars available to your account, including pre-built and custom avatars:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📡 Endpoint</h4>
            <code className="text-blue-800 dark:text-blue-200">GET https://api.metapresence.my/v1/avatars</code>
          </div>

          <CodeBlock code={listAvatarsExample} language="bash" title="List All Avatars" />
        </div>
      </div>

      {/* Create Custom Avatar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Create Custom Avatar</h2>

        <div className="space-y-6">
          <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <span className="text-purple-600 dark:text-purple-400 text-xl">🎭</span>
              <div>
                <h4 className="font-semibold text-purple-800 dark:text-purple-200">Custom Avatar Creation</h4>
                <p className="text-purple-700 dark:text-purple-300 text-sm">
                  This feature is coming soon! The API structure below shows what will be available.
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300">
            Create a personalized avatar by customizing appearance and characteristics:
          </p>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📡 Endpoint (Coming Soon)</h4>
            <code className="text-blue-800 dark:text-blue-200">POST https://api.metapresence.my/v1/avatars</code>
          </div>

          <CodeBlock code={createAvatarExample} language="bash" title="Create Custom Avatar (Preview)" />
        </div>
      </div>

      {/* Customization Options */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Customization Options</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            When custom avatars become available, you'll be able to customize these aspects:
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="mr-2">👤</span>
                Physical Appearance
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Hair color and style</li>
                <li>• Eye color</li>
                <li>• Skin tone</li>
                <li>• Facial features</li>
                <li>• Body type</li>
              </ul>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="mr-2">👔</span>
                Clothing & Style
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Business attire</li>
                <li>• Casual wear</li>
                <li>• Formal wear</li>
                <li>• Industry-specific uniforms</li>
                <li>• Color preferences</li>
              </ul>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <span className="mr-2">🎭</span>
                Personality Traits
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li>• Speaking style</li>
                <li>• Gesture patterns</li>
                <li>• Facial expressions</li>
                <li>• Energy level</li>
                <li>• Professional demeanor</li>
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
            When you create a custom avatar, you'll receive a response with training status:
          </p>

          <CodeBlock code={avatarResponseExample} language="json" title="Avatar Creation Response (Preview)" />

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { status: "training", color: "blue", description: "Avatar is being trained" },
              { status: "ready", color: "green", description: "Avatar is ready for use" },
              { status: "failed", color: "red", description: "Training failed" },
              { status: "updating", color: "yellow", description: "Applying modifications" },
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

      {/* Current Pre-built Avatars */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Currently Available Avatars</h2>

        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            While custom avatar creation is in development, you can use these pre-built avatars:
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                id: "default_presenter",
                name: "Default Presenter",
                description: "Professional, neutral presenter suitable for any content",
                style: "Professional",
                gender: "Neutral",
              },
              {
                id: "sarah_professional",
                name: "Sarah Professional",
                description: "Business-focused female presenter with confident demeanor",
                style: "Business",
                gender: "Female",
              },
              {
                id: "john_casual",
                name: "John Casual",
                description: "Friendly male presenter perfect for informal content",
                style: "Casual",
                gender: "Male",
              },
              {
                id: "emma_teacher",
                name: "Emma Teacher",
                description: "Educational presenter ideal for training and tutorials",
                style: "Educational",
                gender: "Female",
              },
              {
                id: "alex_tech",
                name: "Alex Tech",
                description: "Technical presenter for software and tech content",
                style: "Technical",
                gender: "Male",
              },
              {
                id: "coming_soon",
                name: "Your Custom Avatar",
                description: "Create personalized avatars with unique characteristics",
                style: "Custom",
                gender: "Any",
              },
            ].map((avatar) => (
              <div key={avatar.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <div className="w-full h-32 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">{avatar.id === "coming_soon" ? "🎭" : "👤"}</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{avatar.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{avatar.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {avatar.style} • {avatar.gender}
                  </div>
                  {avatar.id !== "coming_soon" ? (
                    <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">{avatar.id}</code>
                  ) : (
                    <span className="text-xs bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 px-2 py-1 rounded">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Get Notified */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">🔔 Get Notified</h2>
        <p className="text-lg opacity-90 mb-6">
          Want to be the first to know when custom avatar creation is available? We'll notify you as soon as this
          feature launches!
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://metapresence.my/notify"
            className="inline-flex items-center px-6 py-3 bg-white text-pink-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Notify Me
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            </svg>
          </a>
          <a
            href="/video-generation"
            className="inline-flex items-center px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors"
          >
            Use Pre-built Avatars
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

export default AvatarManagement
