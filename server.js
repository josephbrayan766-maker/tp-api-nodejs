import express from 'express'
import authorsRoutes from './routes/authors.routes.js'
import articlesRoutes from './routes/articles.routes.js'

const app = express()

// pour lire le JSON dans les requetes
app.use(express.json())

app.use('/authors', authorsRoutes)
app.use('/articles', articlesRoutes)

// je lance le serveur
app.listen(3000, () => {
    console.log('serveur lancé sur le port 3000')
})
