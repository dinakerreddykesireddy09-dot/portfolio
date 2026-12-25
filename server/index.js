import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const PORT = process.env.PORT || 3001

app.use(cors())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/projects', async (req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
  })
  res.json(projects)
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
