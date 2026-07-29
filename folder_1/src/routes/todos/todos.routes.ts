import express, { Request, Response } from 'express';
import { readFileSync } from 'fs';

export const todosRoute = express.Router()

// ✅ get all todo
todosRoute.get('/', (req: Request, res: Response) => {
  const allTodo = readFileSync("./db/todosData.json", "utf-8");
  console.log('🎉 Congrats you have hit todos route...');
  res.json(JSON.parse(allTodo));
})

// ✅ create todo
todosRoute.post('/create', (req: Request, res: Response) => {
  const data = req.body
  console.log(data);
  res.send('Todo created!')
})

// ✅ get single todo
todosRoute.get('/:id', (req: Request, res: Response) => {
  console.log("From param: ", req.params);
  console.log("From query: ", req.query);
  res.send('Todo created!')
})