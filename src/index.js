const http = require('node:http');
const fs = require('node:fs');

// Lê o arquivo HTML uma única vez quando a aplicação é iniciada
const html = fs.readFileSync('./src/index.html');

const server = http.createServer((req, res) => {
  // 1. Etiqueta a resposta informando que é uma página HTML em UTF-8
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  // 2. Envia o conteúdo do HTML lido e finaliza a conexão
  res.end(html);
});

// Inicia o servidor escutando na porta 3333
server.listen(3333, () => {
  console.log('Servidor rodando em http://localhost:3333');
});