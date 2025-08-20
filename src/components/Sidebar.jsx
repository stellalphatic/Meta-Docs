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

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      {navSections.map((section, index) => (
        <div key={index} className="nav-section">
          <div className="nav-section-title">{section.title}</div>
          {section.items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={18} className="mr-3" />
              <span className="flex-1">{item.label}</span>
              {item.comingSoon && <span className="coming-soon">Coming Soon</span>}
            </Link>
          ))}
        </div>
      ))}
    </aside>
  )
}

export default Sidebar
