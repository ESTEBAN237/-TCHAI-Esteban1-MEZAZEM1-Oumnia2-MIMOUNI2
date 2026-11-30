const express = require('express');
const transactionsRouter = require('./src/routes/transactions');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/', transactionsRouter);

app.listen(PORT, () => {
    console.log(`Serveur Tchaî v1 démarré sur http://localhost:${PORT}`);
});