module.exports = (req, res, next) => {
    // Ajouter des headers CORS
    res.header('Access-Control-Allow-Origin', '*')
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS')
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200)
    }

    if (process.env.API_DELAY) {
        setTimeout(() => next(), parseInt(process.env.API_DELAY))
    } else {
        next()
    }

    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
}

