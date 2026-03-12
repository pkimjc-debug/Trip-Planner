import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import planRouter from './routes/plan.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/plan', planRouter)

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`)
  })
}

export default app
