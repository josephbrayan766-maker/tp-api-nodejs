import db from '../db.js'

// recuperer tous les auteurs
export const getAll = (req, res) => {
    const authors = db.prepare('SELECT * FROM authors').all()
    res.json(authors)
}

// creer un auteur
export const create = (req, res) => {
    const name = req.body.name

    // vérification que le nom est bien la
    if (!name) {
        return res.status(400).json({ error: 'le nom est obligatoire' })
    }

    const result = db.prepare('INSERT INTO authors (name) VALUES (?)').run(name)

    // je recupere l'auteur qu'on vient de creer
    const newAuthor = db.prepare('SELECT * FROM authors WHERE id = ?').get(result.lastInsertRowid)

    res.status(201).json(newAuthor)
}
