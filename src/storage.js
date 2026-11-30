const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'transactions.json');

// Lire les transactions depuis le fichier JSON
function readTransactions() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, '[]', 'utf8');
        return [];
    }
    const rawData = fs.readFileSync(DATA_FILE, 'utf8');
    if (!rawData.trim()) {
        return [];
    }
    return JSON.parse(rawData);
}

// Sauvegarder la liste des transactions dans le fichier JSON
function writeTransactions(transactions) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(transactions, null, 2), 'utf8');
}

module.exports = {
    readTransactions,
    writeTransactions
};