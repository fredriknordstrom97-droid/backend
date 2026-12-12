import pool from './db.js'

export async function getProducts() {
  const [rows] = await pool.query(`SELECT * FROM product;`)
  return rows
}

export async function getProduct(id) {
  const [row] = await pool.query('SELECT * FROM product WHERE id = ?', [id])
  return row
}

export async function getSuppByProd(id) {
  const [row] = await pool.query(
    'SELECT supplier.* FROM product, supplier WHERE product.id = ? AND product.supplier_id = supplier.id;',
    [id]
  )
  return row
}

export async function getSuppliers() {
  const [rows] = await pool.query(`SELECT * FROM supplier;`)
  return rows
}

export async function getSupplier(id) {
  const [row] = await pool.query('SELECT * FROM supplier WHERE id = ?', [id])
  return row
}

export async function addProduct({ name, desc, price, quant, supp_id }) {
  const [addedProd] = await pool.query(
    'INSERT INTO product (name, description, price, quantity, supplier_id) VALUES (?, ?, ?, ?, ?);',
    [name, desc, price, quant, supp_id]
  )
  return addedProd.insertId
}
