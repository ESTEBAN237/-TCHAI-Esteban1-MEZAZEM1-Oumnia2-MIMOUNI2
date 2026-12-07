const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'transactions.json');

//Lecture directe du fichier de données
const rawData = fs.readFileSync(DATA_FILE, 'utf8');
const transactions = JSON.parse(rawData);

if (transactions.length === 0) {
    console.log("Aucune transaction à attaquer. Ajoutez d'abord une transaction via l'API.");
    process.exit(1);
}

//Falsification du montant de la première transaction
const cible = transactions[0];
const ancienMontant = cible.a;
cible.a = 5000; // Montant frauduleux

//Sauvegarde directe dans le registre
fs.writeFileSync(DATA_FILE, JSON.stringify(transactions, null, 2), 'utf8');

console.log(`Attaque réussie sur la transaction de ${cible.p1} vers ${cible.p2} :`);
console.log(`Montant modifié directement dans le fichier : ${ancienMontant} -> ${cible.a}`);