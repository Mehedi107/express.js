"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.port = void 0;
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
exports.port = 3000;
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(exports.port, () => {
    console.log(`✅ Example app listening on port ${exports.port}`);
});
exports.default = app;
