"use client"
import { Link, useLocation } from "react-router-dom"
import { BookOpen, Zap, Key, Mic, Video, User, Shield, AlertTriangle, Package, Webhook } from "lucide-react"

const Sidebar = ({ theme, sidebarOpen, setSidebarOpen }) => {
  const location = useLocation()

  const navSections = [
    {
      title: "Getting Started",
      items: [
        { path: "/", label: "Introduction", icon: BookOpen },
        { path: "/getting-started", label: "Quick Start", icon: Zap },
        { path: "/authentication", label: "Authentication", icon: Key },
      ],
    },
    {
      title: "API Reference",
      items: [
        { path: "/audio-generation", label: "Audio Generation", icon: Mic },
        { path: "/video-generation", label: "Video Generation", icon: Video },
        { path: "/avatar-management", label: "Avatar Management", icon: User, comingSoon: true },
      ],
    },
    {
      title: "Advanced",
      items: [
        { path: "/rate-limits", label: "Rate Limits", icon: Shield },
        { path: "/error-handling", label: "Error Handling", icon: AlertTriangle },
        { path: "/webhooks", label: "Webhooks", icon: Webhook, comingSoon: true },
        { path: "/sdks", label: "SDKs & Libraries", icon: Package, comingSoon: true },
      ],
    },
  ]

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && sidebarOpen) {
      setSidebarOpen(false)
    }
  }

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden backdrop-blur-sm"
          onClick={handleOverlayClick}
          aria-label="Close sidebar"
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {navSections.map((section, index) => (
          <div key={index} className="nav-section">
            <div className="nav-section-title">{section.title}</div>
            {section.items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? "active" : ""} ${item.comingSoon ? "coming-soon-item" : ""}`}
                onClick={() => setSidebarOpen(false)}
                aria-current={location.pathname === item.path ? "page" : undefined}
              >
                <item.icon size={18} className="nav-icon" />
                <span className="nav-label">{item.label}</span>
                {item.comingSoon && <span className="coming-soon-badge">Coming Soon</span>}
              </Link>
            ))}
          </div>
        ))}
      </aside>
    </>
  )
}

export default Sidebar
