const http = require('node:http');
const fs = require('node:fs');

// 1. Lê os arquivos do disco na inicialização
const html = fs.readFileSync('./src/index.html');
const css = fs.readFileSync('./src/index.css');

const server = http.createServer((req, res) => {
  console.log('URL solicitada:', req.url);

  // 2. Roteamento: decide qual arquivo e cabeçalho entregar para cada URL
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
  } else if (req.url === '/index.css') {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.end(css);
  } else {
    res.statusCode = 404;
    res.end('Página não encontrada');
  }
});

server.listen(3333, () => {
  console.log('Servidor rodando em http://localhost:3333');
});