"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todoRouter = void 0;
const express_1 = __importDefault(require("express"));
const mongodb_1 = require("../config/mongodb");
const mongodb_2 = require("mongodb");
exports.todoRouter = express_1.default.Router();
// Save todo
exports.todoRouter.post('/create', async (req, res) => {
    const newTodo = req.body;
    try {
        const db = (0, mongodb_1.getDB)();
        const result = await db.collection('todos').insertOne(newTodo);
        res.status(201).json({ ...result, message: 'Todo created' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create todo' });
    }
});
// Get all todos
exports.todoRouter.get('/', async (req, res) => {
    try {
        const db = (0, mongodb_1.getDB)();
        const todoCollection = db.collection('todos');
        const result = await todoCollection.find().toArray();
        res.status(201).json(result);
    }
    catch (error) {
        res.status(500).json(error);
    }
});
// Get todo by id
exports.todoRouter.get('/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const db = (0, mongodb_1.getDB)();
        const todoCollection = db.collection('todos');
        const filter = { _id: new mongodb_2.ObjectId(id) };
        const result = await todoCollection.findOne(filter);
        res.status(201).json(result);
    }
    catch (error) {
        res.status(500).json(error);
    }
});
// Delete todo by id
exports.todoRouter.delete('/delete/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const db = (0, mongodb_1.getDB)();
        const todoCollection = db.collection('todos');
        const filter = { _id: new mongodb_2.ObjectId(id) };
        const result = await todoCollection.deleteOne(filter);
        res.status(201).json({ ...result, message: 'Successfully deleted todo' });
    }
    catch (error) {
        res.status(500).json(error);
    }
});
// Update todo
exports.todoRouter.patch('/update/:id', async (req, res) => {
    const id = req.params.id;
    const { title, description, priority, isComplete } = req.body;
    try {
        const db = (0, mongodb_1.getDB)();
        const todoCollection = db.collection('todos');
        const filter = { _id: new mongodb_2.ObjectId(id) };
        const updateDoc = {
            $set: {
                title,
                description,
                priority,
                isComplete,
            },
        };
        const result = await todoCollection.updateOne(filter, updateDoc);
        res.status(201).json({ ...result, message: 'Successfully updated todo' });
    }
    catch (error) {
        res.status(500).json(error);
    }
});
