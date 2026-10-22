"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.port = void 0;
const express_1 = __importDefault(require("express"));
const todos_routes_1 = require("./routes/todos/todos.routes");
const app = (0, express_1.default)();
exports.port = 5000;
app.use(express_1.default.json());
app.use('/todos', todos_routes_1.todosRoute);
app.listen(exports.port, () => {
    console.log(`✅ Example app listening on port ${exports.port}`);
});
exports.default = app;
