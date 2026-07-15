"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.port = void 0;
const express_1 = __importDefault(require("express"));
const fs_1 = require("fs");
const app = (0, express_1.default)();
exports.port = 5000;
app.use(express_1.default.json());
const todosRoute = express_1.default.Router();
app.use('/', todosRoute);
todosRoute.get('/todos', (req, res) => {
    const allTodo = (0, fs_1.readFileSync)("./db/todosData.json", "utf-8");
    console.log('console from todos route');
    res.json(allTodo);
});
// ✅ root route
app.get('/', (req, res) => {
    res.send('Hi, I am learning Express.js');
});
// ✅ get all todo
app.get('/todos', (req, res) => {
    const allTodo = (0, fs_1.readFileSync)("./db/todosData.json", "utf-8");
    console.log(allTodo);
    res.json(allTodo);
});
// ✅ create todo
app.post('/todo/create', (req, res) => {
    const data = req.body;
    console.log(data);
    res.send('Todo created!');
});
// ✅ get single todo
app.get('/todo/:id', (req, res) => {
    console.log("From param: ", req.params);
    console.log("From query: ", req.query);
    res.send('Todo created!');
});
app.listen(exports.port, () => {
    console.log(`✅ Example app listening on port ${exports.port}`);
});
exports.default = app;
