"use client"

import { useState, useEffect } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Introduction from "./pages/Introduction"
import QuickStart from "./pages/QuickStart"
import Authentication from "./pages/Authentication"
import AudioGeneration from "./pages/AudioGeneration"
import VideoGeneration from "./pages/VideoGeneration"
import AvatarManagement from "./pages/AvatarManagement"
// import ConversationAPI from "./pages/ConversationAPI"
import RateLimits from "./pages/RateLimits"
import ErrorHandling from "./pages/Errorhandling"
import GettingStarted from "./pages/GettingStarted"
import SDKs from "./pages/SDKs"
import Webhooks from "./pages/Webhooks"
import "./App.css"


const ConversationAPI = () => <div className="p-8 text-center text-xl dark:text-gray-200">Public Gallery Coming Soon!</div>;


function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("docs-theme")
    return saved || "dark"
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem("docs-theme", theme)
    document.documentElement.className = theme
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <Router>
      <div className={`app ${theme}`}>
        <Header theme={theme} toggleTheme={toggleTheme} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="app-content">
          <Sidebar theme={theme} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Introduction theme={theme} />} />
              <Route path="/getting-started" element={<GettingStarted theme={theme} />} />
              <Route path="/quickstart" element={<QuickStart theme={theme} />} />
              <Route path="/authentication" element={<Authentication theme={theme} />} />
              <Route path="/audio-generation" element={<AudioGeneration theme={theme} />} />
              <Route path="/video-generation" element={<VideoGeneration theme={theme} />} />
              <Route path="/avatar-management" element={<AvatarManagement theme={theme} />} />
              <Route path="/conversation-api" element={<ConversationAPI theme={theme} />} />
              <Route path="/rate-limits" element={<RateLimits theme={theme} />} />
              <Route path="/error-handling" element={<ErrorHandling theme={theme} />} />
              <Route path="/sdks" element={<SDKs theme={theme} />} />
              <Route path="/webhooks" element={<Webhooks theme={theme} />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
