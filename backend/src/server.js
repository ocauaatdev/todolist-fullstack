//arquivo para iniciar o servidor, para organizar melhor o código, evitando que o app.js fique muito grande e difícil de ler

const app = require('./app');

require('dotenv').config();

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => console.log(`Servidor running on port ${PORT}`));

