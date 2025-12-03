const express = require('express')
const bodyParser = require('body-parser')
const app = express()
app.use(bodyParser.json())

let todos = []
let id = 1

app.get('/api/todos', (req, res) => res.json(todos))
app.post('/api/todos', (req, res) => {
  const { text } = req.body
  if (!text) return res.status(400).json({ error: 'text required' })
  const todo = { id: id++, text, done: false }
  todos.push(todo)
  res.status(201).json(todo)
})
app.put('/api/todos/:id', (req, res) => {
  const t = todos.find(x => x.id == req.params.id)
  if (!t) return res.status(404).json({ error: 'not found' })
  Object.assign(t, req.body)
  res.json(t)
})
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(x => x.id != req.params.id)
  res.status(204).send()
})

app.get('/', (req, res) => res.send('Todo API running'))

const port = process.env.PORT || 3000
app.listen(port, () => console.log('listening on', port))
