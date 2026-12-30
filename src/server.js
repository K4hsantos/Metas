const http = require('node:http');
const fs = require('node:fs');

// 1. Lê os arquivos do disco na inicialização
const html = fs.readFileSync('./index.html');
const css = fs.readFileSync('./src/index.css');
const globalCss = fs.readFileSync('./style/global.css')
const headerCss = fs.readFileSync('./style/header.css')
const calendarCss = fs.readFileSync('./style/calendar.css')
const metasCss = fs.readFileSync('./style/metas.css')
const footerCss = fs.readFileSync('./style/footer.css')
const dialogCss = fs.readFileSync('./style/dialog.css')
const checkinSvg = fs.readFileSync('./assets/img/checkin.svg')

// arquivos js
const indexJs = fs.readFileSync('./src/index.js')
const calendarJs = fs.readFileSync('./src/modules/calendar.js')
const metasJs = fs.readFileSync('./src/modules/metas.js')
const saudacaoJs = fs.readFileSync('./src/modules/saudacao.js')

const server = http.createServer((req, res) => {
  console.log('URL solicitada:', req.url);

  // 2. Roteamento: decide qual arquivo e cabeçalho entregar para cada URL
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
  } else if (req.url === '/src/index.css') {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.end(css);
  } else if (req.url === '/style/global.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(globalCss);
  } else if (req.url === '/style/header.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(headerCss);
  } else if (req.url === '/style/calendar.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(calendarCss);
  } else if (req.url === '/style/metas.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(metasCss);
  } else if (req.url === '/style/footer.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(footerCss);
  } else if (req.url === '/style/dialog.css') {
    res.writeHead(200, { 'Content-Type': 'text/css' });
    res.end(dialogCss);
  } else if (req.url === '/assets/img/checkin.svg') {
    res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
    res.end(checkinSvg);
  } else if (req.url === '/src/index.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(indexJs);
  } else if (req.url === '/src/modules/calendar.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(calendarJs);
  } else if (req.url === '/src/modules/metas.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(metasJs);
  } else if (req.url === '/src/modules/saudacao.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    res.end(saudacaoJs);
  } else {
    res.statusCode = 404;
    res.end('Página não encontrada');
  }
});

server.listen(3333, () => {
  console.log('Servidor rodando em http://localhost:3333');
});