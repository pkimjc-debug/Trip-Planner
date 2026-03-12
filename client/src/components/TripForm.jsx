import { useState } from 'react'

const BUDGET_OPTIONS = [
  '50만원 이하',
  '50~100만원',
  '100~200만원',
  '200만원 이상'
]

const CONCEPT_OPTIONS = [
  '맛집투어',
  '문화탐방',
  '휴양',
  '액티비티',
  '쇼핑',
  '자연경관'
]

export default function TripForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    travelers: 2,
    startDate: '',
    endDate: '',
    budget: '100~200만원',
    concept: '맛집투어'
  })
  const [validationError, setValidationError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setValidationError('')

    if (!formData.origin.trim()) {
      return setValidationError('출발지를 입력해주세요.')
    }
    if (!formData.destination.trim()) {
      return setValidationError('여행 목적지를 입력해주세요.')
    }
    if (formData.travelers < 1) {
      return setValidationError('여행 인원은 1명 이상이어야 합니다.')
    }
    if (!formData.startDate || !formData.endDate) {
      return setValidationError('여행 기간을 입력해주세요.')
    }
    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      return setValidationError('종료일은 시작일 이후여야 합니다.')
    }

    onSubmit(formData)
  }

  return (
    <form className="trip-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="origin">출발지</label>
        <input
          id="origin"
          name="origin"
          type="text"
          placeholder="예: 서울, 부산, 인천"
          value={formData.origin}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="destination">여행 목적지</label>
        <input
          id="destination"
          name="destination"
          type="text"
          placeholder="예: 제주도, 도쿄, 파리"
          value={formData.destination}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="travelers">여행 인원</label>
        <input
          id="travelers"
          name="travelers"
          type="number"
          min="1"
          max="20"
          value={formData.travelers}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">시작일</label>
          <input
            id="startDate"
            name="startDate"
            type="date"
            value={formData.startDate}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="endDate">종료일</label>
          <input
            id="endDate"
            name="endDate"
            type="date"
            value={formData.endDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="budget">예산 범위 (1인 기준)</label>
        <select id="budget" name="budget" value={formData.budget} onChange={handleChange}>
          {BUDGET_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="concept">여행 컨셉</label>
        <select id="concept" name="concept" value={formData.concept} onChange={handleChange}>
          {CONCEPT_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {validationError && (
        <p className="validation-error">{validationError}</p>
      )}

      <button type="submit" className="submit-btn">
        여행 계획 생성하기
      </button>
    </form>
  )
}
