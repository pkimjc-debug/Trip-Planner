import { useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'

export default function TripResult({ text, onReset }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [text])

  return (
    <div className="trip-result">
      <div className="result-content">
        <ReactMarkdown>{text}</ReactMarkdown>
        <div ref={bottomRef} />
      </div>
      <button className="reset-btn" onClick={onReset}>
        다시 계획하기
      </button>
    </div>
  )
}
