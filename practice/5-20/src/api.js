import express from 'express'
import {
  getFilms,
  getFilm,
  getDirectors,
  searchFilms,
  addFilm,
  updateFilm,
  deleteFilm,
} from './film.js'

const router = express.Router()

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}

router.get('/films', async (req, res) => {
  if (req.query.search !== undefined) {
    res.json(await searchFilms(req.query.search))
  } else {
    res.json(await getFilms())
  }
})

router.get('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const film = await getFilm(id)
  if (!film) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(film)
})

router.get('/directors', async (req, res) => {
  res.json(await getDirectors())
})

router.post('/films', async (req, res) => {
  const id = await addFilm(req.body)
  res.location(`/api/films/${id}`)
  res.status(201).json(await getFilm(id))
})

router.put('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const found = await updateFilm(id, req.body)
  if (found === 0) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json(await getFilm(id))
})

router.delete('/films/:id', async (req, res) => {
  const id = toId(req.params.id)
  if (id === undefined) {
    return res.status(400).json({ error: 'The id must be a whole number' })
  }
  const delFilm = await deleteFilm(id)
  if (delFilm === 0) {
    return res.status(404).json({ error: `Film ${id} not found` })
  }
  res.json({ message: `Film ${id} deleted` })
})

export default router
