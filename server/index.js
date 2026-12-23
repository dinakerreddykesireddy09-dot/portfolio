import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { projects } from './data/projects.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/projects', (req, res) => {
  res.json(projects)
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
