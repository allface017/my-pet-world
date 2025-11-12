import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Loading...')
  const apiUrl = import.meta.env.VITE_API_URL; // 環境変数を読み込む

  useEffect(() => {
    fetch(`${apiUrl}/api/hello`)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage(`Error: ${err.message}`));
  }, [apiUrl])

  return (
    <div className="App">
      <h1>Vite + React</h1>
      <p>Message from API: <strong>{message}</strong></p>
    </div>
  )
}

export default App
