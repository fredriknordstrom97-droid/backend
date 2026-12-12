import os from 'node:os'
import path from 'node:path'
import { CommandRegistry, TuiShell } from '@dbwebb/tui'
import { ProductComm } from './src/prodcomm.js'
import { SupplierComm } from './src/suppcomm.js'

const registry = new CommandRegistry()
registry.register('product', new ProductComm())
registry.register('supplier', new SupplierComm())

new TuiShell(registry, {
  welcomeMessage: 'The a1 product database',
  historyFile: path.join(os.homedir(), '.dbwtui', 'a1'),
}).start()
