const next = require('next')
const routes = require('./routes')
const app = next({dev: process.env.NODE_ENV !== 'production'})
const handler = routes.getRequestHandler(app)
const fs = require('fs')
 
const {createServer} = require('https')

app.prepare().then(() => {
  createServer({
    key: fs.readFileSync('./localhost.key'),
    cert: fs.readFileSync('./localhost.crt')},
    handler).listen(3000)
})
