"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todosRoute = void 0;
const express_1 = __importDefault(require("express"));
const fs_1 = require("fs");
exports.todosRoute = express_1.default.Router();
// ✅ get all todo
exports.todosRoute.get('/', (req, res) => {
    const allTodo = (0, fs_1.readFileSync)("./db/todosData.json", "utf-8");
    console.log('🎉 Congrats you have hit todos route...');
    res.json(JSON.parse(allTodo));
});
// ✅ create todo
exports.todosRoute.post('/create', (req, res) => {
    const data = req.body;
    console.log(data);
    res.send('Todo created!');
});
// ✅ get single todo
exports.todosRoute.get('/:id', (req, res) => {
    console.log("From param: ", req.params);
    console.log("From query: ", req.query);
    res.send('Todo created!');
});
