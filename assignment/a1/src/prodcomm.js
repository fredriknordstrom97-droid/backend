import { BaseCommand } from '@dbwebb/tui'
import { getProducts, getProduct, getSupplier, getSuppByProd, addProduct } from './sql.js'

function toId(value) {
  return /^\d+$/.test(value ?? '') ? Number(value) : undefined
}

export class ProductComm extends BaseCommand {
  static descriptions = {
    list: 'list        Lists all products with their supplier',
    show: 'show <id>   Shows the product with given id',
    add: 'add <name> <description> <price> <quantity> <supplier_id> adds a product',
  }

  async list() {
    const products = await getProducts()
    let output = ''
    for (let prod of products) {
      const supp = await getSuppByProd(prod.id)
      output += `${prod.name}, ${supp[0].name}\n`
    }
    return output.trimEnd()
  }

  async show(givenId) {
    const id = toId(givenId)
    if (id == undefined) {
      return this.fail('Error, give input as: product show <id>, id is a whole number')
    }
    const product = await getProduct(id)
    if (product[0] === undefined) {
      return this.fail(`Product with id=${id} not found`)
    } else {
      const supplier = await getSuppByProd(product[0].id)
      return `${product[0].name}, ${supplier[0].name}`
    }
  }

  async add(name, desc, price, quant, supp_id) {
    const supp = await getSupplier(supp_id)
    if (!name || !desc || !price || !quant || !supp_id) {
      return this.fail(
        'Must provide all inputs name, description, price, quantity and supplier id.'
      )
    } else if (supp[0] === undefined) {
      return this.fail('No supplier with the provided id')
    } else {
      const addedProdId = await addProduct({
        name,
        desc,
        price: Number(price),
        quant: Number(quant),
        supp_id: Number(supp_id),
      })
      return `${addedProdId}`
    }
  }
}
