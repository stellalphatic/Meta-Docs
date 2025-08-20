"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

const CodeBlock = ({ language, code, title }) => {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy code:", err)
    }
  }

  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-language">{title || language}</span>
        <button onClick={copyToClipboard} className="copy-button">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default CodeBlock
