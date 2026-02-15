//arquivo para criar a aplicação express, a função principal do app.js é configurar a aplicação, importando as rotas e middlewares necessários, e exportar a aplicação para ser utilizada em outros arquivos, como o server.js, onde a aplicação será iniciada.

const express = require('express');
const router = require('./router');

const app = express();

app.use(express.json());
app.use(router);

module.exports = app;