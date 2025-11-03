const jsonServer = require('json-server')
const path = require('path')
const customMiddlewares = require('./middlewares.cjs')

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, 'db.json'))
const middlewares = jsonServer.defaults({
    static: path.join(__dirname, '../public'),
})

// Port
const PORT = process.env.JSON_SERVER_PORT || 3001

// Utiliser les middlewares par défaut (logger, static, cors, no-cache)
server.use(middlewares)

// Utiliser les middlewares personnalisés
server.use(customMiddlewares)

// Parser le body JSON
server.use(jsonServer.bodyParser)

// Utiliser le router avec le préfixe /api
server.use('/api', router)

// Démarrer le serveur
server.listen(PORT, () => {
    console.log(`🚀 JSON Server is running on http://localhost:${PORT}`)
    console.log(`📊 Resources available at http://localhost:${PORT}/api`)
})

