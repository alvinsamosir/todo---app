const http = require('http');
const fs = require('fs');
const path = require('path');
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
}).listen(3000, () => console.log('Buka http://localhost:3000'));
