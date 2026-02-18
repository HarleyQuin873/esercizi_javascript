// const http = require('http');
// const WebSocket = require('ws');

// const server = http.createServer((req, res) => {
//   res.writeHead(200, {'Content-Type': 'text/plain'});
//   res.end('WebSocket server is running.');
// });

// const wss = new WebSocket.Server({ server });

// wss.on('connection', (ws) => {
//   console.log('Client connected.');

//   const secretNumber = Math.floor(Math.random() * 10) + 1;

//   ws.on('message', (message) => {
//     const guess = parseInt(message);

//     if (guess === secretNumber) {
//       ws.send('Congratulations! You guessed the number.');
//       ws.close();
//     } else {
//       ws.send(guess < secretNumber ? 'Too low, try again.' : 'Too high, try again.');
//     }
//   });

//   ws.on('close', () => {
//     console.log('Client disconnected.');
//   });
// });

// server.listen(3000, () => {
//   console.log('Server is listening on port 3000.');
// });

































const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  // Ottieni il percorso del file richiesto
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  // Determina il tipo di contenuto in base all'estensione del file
  const contentType = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
  };

  const extname = path.extname(filePath);
  const contentTypeHeader = contentType[extname] || 'text/html';

  // Leggi il file richiesto
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Se il file non esiste, invia una risposta 404 Not Found
        res.writeHead(404);
        res.end('404 Not Found');
      } else {
        // Altrimenti, invia una risposta con errore interno del server 500
        res.writeHead(500);
        res.end('500 Internal Server Error');
      }
    } else {
      // Se il file viene letto correttamente, invia il contenuto con il tipo di contenuto appropriato
      res.writeHead(200, { 'Content-Type': contentTypeHeader });
      res.end(content, 'utf-8');
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});






















// const http = require('http');
// const WebSocket = require('ws');

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('WebSocket server is running.');
// });

// const wss = new WebSocket.Server({ server });

// wss.on('connection', (ws) => {
//   console.log('Client connected.');

//   const secretNumber = Math.floor(Math.random() * 10) + 1;

//   ws.on('message', (message) => {
//     const guess = parseInt(message);
//     if (!isNaN(guess)) {
//       if (guess === secretNumber) {
//         ws.send('Congratulations! You guessed the number.');
//         ws.close();
//       } else {
//         ws.send(guess < secretNumber ? 'Too low, try again.' : 'Too high, try again.');
//       }
//     } else {
//       ws.send('Please enter a valid number.');
//     }
//   });

//   ws.on('close', () => {
//     console.log('Client disconnected.');
//   });
// });

// const PORT = process.env.PORT || 3000;

// server.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
