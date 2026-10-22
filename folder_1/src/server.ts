import app, { port } from "./app"
import { MongoClient, ServerApiVersion } from 'mongodb';

let server;


const uri = "mongodb+srv://todoAdmin:todoAdmin@cluster0.blfnk.mongodb.net/todoDB?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const bootstrap = async () => {
  await client.connect();
  console.log('✅ connected to mongodb...');
  const db = client.db("todoDB");
  const collection = db.collection('todos').insertOne({
    title: 'mongodb',
    description: 'mongodb learning...'
  })
  console.log("collection", collection);


  server = app.listen(port, () => {
    console.log(`✅ Example app listening on port ${port}`)
  })
}

bootstrap();