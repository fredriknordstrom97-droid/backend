import express from 'express'
import { getProducts, getProduct, getSuppByProd, getSuppliers } from './sql.js'

const router = express.Router()

router.get('/products', async (req, res) => {
  res.json(await getProducts())
})

router.get('/products/:id', async (req, res) => {
  const prod_id = req.params.id
  const prodInArray = await getProduct(prod_id)
  res.json(prodInArray[0])
})

router.get('/products/:id/supplier', async (req, res) => {
  const prod_id = req.params.id
  const suppInArray = await getSuppByProd(prod_id)
  res.json(suppInArray[0])
})

router.get('/suppliers', async (req, res) => {
  res.json(await getSuppliers())
})

export default router
