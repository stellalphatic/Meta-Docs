"use client"
import { Search, Sun, Moon, Menu, X } from "lucide-react"

const Header = ({ theme, toggleTheme, sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden theme-toggle"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="logo-section">
          <div className="logo-icon">
            <img
              src="/MetaPresence.png"
              alt="MetaPresence"
              width="35"
              height="35"
              onError={(e) => {
                e.target.style.display = "none"
                e.target.nextSibling.style.display = "block"
              }}
            />
            <span style={{ display: "none" }}>M</span>
          </div>
          <div className="logo-text">
            <h1 className="logo-title gradient-text">MetaPresence</h1>
            <p className="logo-subtitle">API Documentation</p>
          </div>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search docs..." className="search-input" aria-label="Search documentation" />
        </div>
      </div>

      <div className="header-right">
        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <a
          href="https://metapresence.my"
          className="gradient-button get-started-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Started
        </a>
      </div>
    </header>
  )
}

export default Header
