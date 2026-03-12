import { useState } from 'react'
import Header from './components/Header'
import TripForm from './components/TripForm'
import TripResult from './components/TripResult'
import LoadingSpinner from './components/LoadingSpinner'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function App() {
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(formData) {
    setIsLoading(true)
    setResult('')
    setError(null)

    try {
      const response = await fetch(`${API_URL}/api/plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || '서버 오류가 발생했습니다.')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder('utf-8')

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const text = decoder.decode(value)
        const lines = text.split('\n').filter(l => l.startsWith('data: '))

        for (const line of lines) {
          const raw = line.replace('data: ', '')
          if (raw === '[DONE]') return
          if (raw === '[ERROR]') throw new Error('AI 응답 중 오류가 발생했습니다.')
          try {
            const chunk = JSON.parse(raw)
            setResult(prev => prev + chunk)
          } catch {
            setResult(prev => prev + raw)
          }
          setIsLoading(false)
        }
      }
    } catch (err) {
      setError(err.message)
      setIsLoading(false)
    }
  }

  function handleReset() {
    setResult('')
    setError(null)
  }

  return (
    <div className="app">
      <Header />
      <main className="main">
        {!result && !isLoading && (
          <TripForm onSubmit={handleSubmit} />
        )}
        {isLoading && <LoadingSpinner />}
        {error && (
          <div className="error-box">
            <p>{error}</p>
            <button onClick={handleReset}>다시 시도</button>
          </div>
        )}
        {result && !isLoading && (
          <TripResult text={result} onReset={handleReset} />
        )}
      </main>
    </div>
  )
}

export default App
