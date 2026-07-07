"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDB = exports.connectDB = exports.client = void 0;
require("dotenv/config");
const mongodb_1 = require("mongodb");
const uri = 'mongodb+srv://demoTodo:baVuzued1HIK31dj@cluster0.blfnk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
exports.client = new mongodb_1.MongoClient(uri, {
    serverApi: {
        version: mongodb_1.ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});
let db;
const connectDB = async () => {
    await exports.client.connect();
    db = exports.client.db('demoTodoDB');
    console.log('✅ Connected to MongoDB');
};
exports.connectDB = connectDB;
const getDB = () => {
    if (!db)
        throw new Error('❌ DB not connected');
    return db;
};
exports.getDB = getDB;
