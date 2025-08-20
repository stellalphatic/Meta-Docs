import CodeBlock from "../components/CodeBlock"

const Webhooks = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Webhooks</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Receive real-time notifications when your content generation is complete.
        </p>
      </div>

      {/* Coming Soon */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">🔗</div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Webhooks Coming Soon!</h2>
            <p className="text-lg opacity-90">
              We're implementing webhook support to notify your application when audio and video generation is complete.
              This will eliminate the need for polling.
            </p>
          </div>
        </div>
      </div>

      {/* How Webhooks Will Work */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">How Webhooks Will Work</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            When webhooks are available, you'll be able to specify a callback URL in your generation requests. We'll
            send a POST request to your endpoint when processing is complete.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Submit Request</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Include callback_url in your generation request
              </p>
            </div>

            <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Processing</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Your content is generated in the background</p>
            </div>

            <div className="text-center p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Webhook Sent</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">We POST the results to your callback URL</p>
            </div>
          </div>
        </div>
      </div>

      {/* Planned Features */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Planned Webhook Features</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Event Types</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>audio.generation.completed</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>audio.generation.failed</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>video.generation.completed</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>video.generation.failed</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>avatar.creation.completed</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security Features</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span>HMAC signature verification</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span>Retry mechanism with exponential backoff</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span>Webhook endpoint validation</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span>Delivery status tracking</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Example Webhook Payload */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Example Webhook Payload</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Here's what a webhook payload will look like when the feature is available:
          </p>

          <CodeBlock
            code={`{
  "event": "audio.generation.completed",
  "timestamp": "2024-01-15T10:34:30Z",
  "data": {
    "id": "audio_abc123def456",
    "status": "completed",
    "audio_url": "https://cdn.metapresence.my/audio/abc123def456.mp3",
    "duration": 5.2,
    "text": "Hello, this is a webhook test!",
    "voice_id": "sarah_professional",
    "created_at": "2024-01-15T10:30:00Z",
    "completed_at": "2024-01-15T10:34:30Z"
  },
  "webhook": {
    "id": "webhook_xyz789",
    "attempt": 1,
    "max_attempts": 3
  }
}`}
            language="json"
            title="Webhook Payload (Preview)"
          />

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📝 Webhook Endpoint Requirements</h4>
            <ul className="text-blue-800 dark:text-blue-200 text-sm space-y-1">
              <li>• Must respond with HTTP 200 status code</li>
              <li>• Should respond within 10 seconds</li>
              <li>• Must be accessible via HTTPS</li>
              <li>• Should verify webhook signature</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Current Alternative */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Current Alternative: Polling</h2>

        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-300">
            Until webhooks are available, you can poll the status endpoint to check when generation is complete:
          </p>

          <CodeBlock
            code={`const pollForCompletion = async (resourceId, resourceType = 'audio') => {
  const maxAttempts = 60; // 5 minutes with 5-second intervals
  let attempts = 0;
  
  while (attempts < maxAttempts) {
    try {
      const response = await fetch(
        \`https://api.metapresence.my/v1/\${resourceType}/\${resourceId}\`,
        {
          headers: {
            'Authorization': 'Bearer ' + process.env.METAPRESENCE_API_KEY
          }
        }
      );
      
      const data = await response.json();
      
      if (data.data.status === 'completed') {
        console.log('Generation completed!', data.data);
        return data.data;
      } else if (data.data.status === 'failed') {
        throw new Error('Generation failed');
      }
      
      // Wait 5 seconds before next poll
      await new Promise(resolve => setTimeout(resolve, 5000));
      attempts++;
      
    } catch (error) {
      console.error('Polling error:', error);
      break;
    }
  }
  
  throw new Error('Polling timeout - generation took too long');
};

// Usage
const audioResult = await pollForCompletion('audio_abc123def456', 'audio');`}
            language="javascript"
            title="Polling Implementation"
          />
        </div>
      </div>

      {/* Get Notified */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">🔔 Get Notified</h2>
        <p className="text-lg opacity-90 mb-6">
          Want to be the first to know when webhooks are available? We'll notify you as soon as this feature launches!
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://metapresence.my/webhook-updates"
            className="inline-flex items-center px-6 py-3 bg-white text-pink-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Notify Me About Webhooks
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            </svg>
          </a>
          <a
            href="/getting-started"
            className="inline-flex items-center px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors"
          >
            Start Building Now
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Webhooks
