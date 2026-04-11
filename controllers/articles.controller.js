import db from '../db.js'

// recuperer tous les articles
// j'ai ajouté une jointure pour avoir le nom de l'auteur aussi
export const getAll = (req, res) => {
    const articles = db.prepare(`
        SELECT articles.id, articles.title, articles.content, authors.name as author
        FROM articles
        JOIN authors ON articles.author_id = authors.id
    `).all()

    res.json(articles)
}

// recuperer un seul article par son id
export const getOne = (req, res) => {
    const id = req.params.id

    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id)

    // si l'article existe pas
    if (!article) {
        return res.status(404).json({ error: 'article non trouvé' })
    }

    res.json(article)
}

// creer un article
export const create = (req, res) => {
    const title = req.body.title
    const content = req.body.content
    const author_id = req.body.author_id

    // je vérifie que tout est bien rempli
    if (!title) {
        return res.status(400).json({ error: 'le titre est obligatoire' })
    }
    if (!content) {
        return res.status(400).json({ error: 'le contenu est obligatoire' })
    }
    if (!author_id) {
        return res.status(400).json({ error: 'author_id est obligatoire' })
    }

    // je vérifie que l'auteur existe vraiment dans la base
    const author = db.prepare('SELECT * FROM authors WHERE id = ?').get(author_id)
    if (!author) {
        return res.status(404).json({ error: "cet auteur n'existe pas" })
    }

    const result = db.prepare(
        'INSERT INTO articles (title, content, author_id) VALUES (?, ?, ?)'
    ).run(title, content, author_id)

    const newArticle = db.prepare('SELECT * FROM articles WHERE id = ?').get(result.lastInsertRowid)

    res.status(201).json(newArticle)
}

// modifier un article
export const update = (req, res) => {
    const id = req.params.id

    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id)
    if (!article) {
        return res.status(404).json({ error: 'article non trouvé' })
    }

    const title = req.body.title
    const content = req.body.content
    const author_id = req.body.author_id

    // si les champs sont pas envoyés je garde les anciennes valeurs
    const newTitle = title || article.title
    const newContent = content || article.content
    const newAuthorId = author_id || article.author_id

    db.prepare(
        'UPDATE articles SET title = ?, content = ?, author_id = ? WHERE id = ?'
    ).run(newTitle, newContent, newAuthorId, id)

    const updated = db.prepare('SELECT * FROM articles WHERE id = ?').get(id)
    res.json(updated)
}

// supprimer un article
export const remove = (req, res) => {
    const id = req.params.id

    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id)
    if (!article) {
        return res.status(404).json({ error: 'article non trouvé' })
    }

    db.prepare('DELETE FROM articles WHERE id = ?').run(id)

    res.json({ message: 'article supprimé' })
}
