import express from 'express'
import router from './src/router.js'

const app = express()
const port = process.env.PORT

app.use('/api', router)

app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`Server a1 listening on http://localhost:${port}`)
})

export default app
