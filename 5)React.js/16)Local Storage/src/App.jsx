import { useState } from 'react'
import './App.css'

const STORAGE_KEY = 'name'

function App() {
  const [name, setName] = useState('')
  const [savedName, setSavedName] = useState(
    () => localStorage.getItem(STORAGE_KEY) || '',
  )

  function saveName() {
    localStorage.setItem(STORAGE_KEY, name)
    setSavedName(name)
  }

  function clearName() {
    localStorage.removeItem(STORAGE_KEY)
    setName('')
    setSavedName('')
  }

  return (
    <main className="example">
      <h1>Local Storage Example</h1>

      <label htmlFor="name">Your name</label>
      <input
        id="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <div className="buttons">
        <button type="button" onClick={saveName}>
          Save name
        </button>
        <button type="button" onClick={clearName}>
          Clear saved name
        </button>
      </div>

      <p aria-live="polite">
        Saved name: <strong>{savedName || 'Nothing saved yet'}</strong>
      </p>
    </main>
  )
}

export default App
