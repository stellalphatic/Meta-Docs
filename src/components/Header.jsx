"use client"
import { Search, Sun, Moon, Menu, X } from "lucide-react"

const Header = ({ theme, toggleTheme, sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="header">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <div>
            <h1 className="font-bold text-lg gradient-text">MetaPresence</h1>
            <p className="text-xs opacity-70">API Documentation</p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 opacity-50" />
          <input
            type="text"
            placeholder="Search docs..."
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <a href="https://metapresence.my" className="gradient-button text-sm">
          Get Started
        </a>
      </div>
    </header>
  )
}

export default Header
