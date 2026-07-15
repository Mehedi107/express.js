import express, { Application, Request, Response } from 'express';
import fs, { readFileSync } from 'fs'
import { json } from 'stream/consumers';

const app : Application = express()
export const port = 5000

app.use(express.json())

const todosRoute = express.Router()

app.use('/', todosRoute)

todosRoute.get('/todos', (req: Request, res: Response) => {
  const allTodo = readFileSync("./db/todosData.json", "utf-8");
  console.log('console from todos route');
  res.json(allTodo)
})

// ✅ root route
app.get('/', (req: Request, res: Response) => {
  res.send('Hi, I am learning Express.js')
})

// ✅ get all todo
app.get('/todos', (req: Request, res: Response) => {
  const allTodo = readFileSync("./db/todosData.json", "utf-8");
  console.log(allTodo);
  res.json(allTodo)
})
// ✅ create todo
app.post('/todo/create', (req: Request, res: Response) => {
  const data = req.body
  console.log(data)
  res.send('Todo created!')
})

// ✅ get single todo
app.get('/todo/:id', (req: Request, res: Response) => {
  console.log("From param: ", req.params);
  console.log("From query: ", req.query);
  res.send('Todo created!')
})

app.listen(port, () => {
  console.log(`✅ Example app listening on port ${port}`)
})

export default app;