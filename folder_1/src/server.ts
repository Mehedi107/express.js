import app, { port } from "./app"

let server

const bootstrap = async () => {
  server = app.listen(port, () => {
    console.log(`✅ Example app listening on port ${port}`)
  })
}

bootstrap();