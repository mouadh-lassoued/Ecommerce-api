import express from 'express'
import { prisma } from '../lib/prisma'

const app = express()
const PORT = process.env.PORT || 3000


app.use(express.json())


app.get('/products', async (req, res) => {
  const products = await prisma.products.findMany()
  res.json(products)
})

app.get('/products/id/:id', async (req, res) => {
  const { id } = req.params
  const product = await prisma.products.findUnique({
    where: { id: parseInt(id) }
  })
  if (!product) {
    return res.status(404).json({ error: 'Product not found' })
  }
  res.json(product)
})

app.get('/products/title/:title', async (req, res) => {
  const { title } = req.params
  const product = await prisma.products.findFirst({
    where: { title: title }
  })
  if (!product) {
    return res.status(404).json({ error: 'Product not found' })
  }
  res.json(product)
})

app.get('/products/search/:title', async (req, res) => {
  const { title } = req.params
  const products = await prisma.products.findMany({
    where: { 
      title: {
        contains: title,
        mode: 'insensitive'
      }
    }
  })
  if (products.length === 0) {
    return res.status(404).json({ error: 'No products found' })
  }
  res.json(products)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})