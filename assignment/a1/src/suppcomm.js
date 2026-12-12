import { BaseCommand } from '@dbwebb/tui'
import { getSuppliers } from './sql.js'

export class SupplierComm extends BaseCommand {
  static descriptions = {
    list: 'Lists suppliers',
  }

  async list() {
    const suppliers = await getSuppliers()
    let output = ''
    for (let supp of suppliers) {
      output += `${supp.name}\n`
    }
    return output.trimEnd()
  }
}
