import { Router } from 'express'
import { streamTravelPlan } from '../services/openai.js'

const router = Router()

router.post('/', async (req, res) => {
  const { origin, destination, travelers, startDate, endDate, budget, concept } = req.body

  if (!origin || !destination || !travelers || !startDate || !endDate || !budget || !concept) {
    return res.status(400).json({ error: '모든 항목을 입력해주세요.' })
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders()

  try {
    await streamTravelPlan(req.body, res)
  } catch (err) {
    console.error('OpenAI 오류:', err.message)
    res.write('data: [ERROR]\n\n')
    res.end()
  }
})

export default router
