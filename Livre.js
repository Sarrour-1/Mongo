const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Livre = require('./models/Livre');
require('./database'); // Importer la connexion MongoDB

const app = express();
const port = 3000;

// Middleware pour analyser le corps des requêtes en JSON
app.use(bodyParser.json());

// Route pour ajouter un livre
app.post('/livres', async (req, res) => {
    try {

        const autoLivre = new Livre({
            titre: "Le Petit Prince",
            auteur: "Antoine de Saint-Exupéry",
            date_publication: new Date("1943-04-06"),
            genre: "Fiction",
            disponible: true
        });
        await autoLivre.save();



        res.status(201).json({
            autoLivre
        });

    } catch (err) {
        res.status(500).json({
            message: 'Erreur lors de l\'ajout du livre',
            error: err
        });
    }
});

app.get('/livres', async (req, res) => {
    try {
        const livres = await Livre.find();
        res.status(200).json(livres);
    } catch (err) {
        res.status(500).json({
            message: 'Erreur lors de la récupération des livres',
            error: err.message
        });
    }
});

// Route pour mettre à jour un livre
app.put('/livres/:id', async (req, res) => {
    try {
        const { titre, auteur, date_publication, genre, disponible } = req.body;

        const livre = await Livre.findByIdAndUpdate(
            req.params.id,
            { titre, auteur, date_publication, genre, disponible },
            { new: true }  // renvoie le livre mis à jour
        );

        if (!livre) {
            return res.status(404).json({ message: 'Livre non trouvé' });
        }

        res.status(200).json({
            message: 'Livre mis à jour',
            livre
        });

    } catch (err) {
        res.status(500).json({
            message: 'Erreur lors de la mise à jour du livre',
            error: err.message
        });
    }
});

// Route pour supprimer un livre
app.delete('/livres/:id', async (req, res) => {
    try {
        const livre = await Livre.findByIdAndDelete(req.params.id);

        if (!livre) {
            return res.status(404).json({ message: 'Livre non trouvé' });
        }

        res.status(200).json({
            message: 'Livre supprimé',
            livre
        });
    } catch (err) {
        res.status(500).json({
            message: 'Erreur lors de la suppression du livre',
            error: err.message
        });
    }
});

