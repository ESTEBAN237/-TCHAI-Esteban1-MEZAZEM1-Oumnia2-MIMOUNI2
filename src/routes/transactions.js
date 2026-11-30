const express = require('express');
const router = express.Router();
const { readTransactions, writeTransactions } = require('../storage');

// POST /transactions
router.post('/transactions', (req, res) => {
    const { p1, p2, a } = req.body;

    // Validation des entrées
    if (!p1 || !p2 || typeof a !== 'number' || a <= 0) {
        return res.status(400).json({
            erreur: 'Paramètres invalides. Attendu : { p1: string, p2: string, a: nombre > 0 }'
        });
    }

    const newTransaction = {
        p1: p1.trim(),
        p2: p2.trim(),
        t: Date.now(),
        a: a
    };

    const transactions = readTransactions();
    transactions.push(newTransaction);
    writeTransactions(transactions);

    res.status(201).json({
        message: 'Transaction enregistrée',
        transaction: newTransaction
    });
});

//  GET /transactions dans l'ordre chronologique
router.get('/transactions', (req, res) => {
    const transactions = readTransactions();
    const sorted = transactions.sort((tx1, tx2) => tx1.t - tx2.t);
    res.json(sorted);
});

//  GET /transactions/:personne
router.get('/transactions/:personne', (req, res) => {
    const personne = req.params.personne;
    const transactions = readTransactions();

    const filtered = transactions
        .filter((tx) => tx.p1 === personne || tx.p2 === personne)
        .sort((tx1, tx2) => tx1.t - tx2.t);

    res.json(filtered);
});

//  GET /solde/:personne
router.get('/solde/:personne', (req, res) => {
    const personne = req.params.personne;
    const transactions = readTransactions();

    let solde = 0;
    for (const tx of transactions) {
        if (tx.p2 === personne) {
            solde += tx.a; // La personne reçoit de l'argent
        }
        if (tx.p1 === personne) {
            solde -= tx.a; // La personne envoie de l'argent
        }
    }

    res.json({
        personne: personne,
        solde: solde
    });
});

module.exports = router;