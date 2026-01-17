import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [msg, setMsg] = useState('loading...')

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.text())
      .then(setMsg)
      .catch(() => setMsg('backend not reachable'))
  }, [])

  return (
    <div style={{ padding: 24 }}>
      <h1>Mini Jira</h1>
      <p>Health: {msg}</p>
    </div>
  )
}
