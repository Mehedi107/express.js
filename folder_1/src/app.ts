import express, { Application } from 'express';
import { todosRoute } from './routes/todos/todos.routes';

const app : Application = express()
export const port = 5000

app.use(express.json())

app.use('/todos', todosRoute)

app.listen(port, () => {
  console.log(`✅ Example app listening on port ${port}`)
})

export default app;