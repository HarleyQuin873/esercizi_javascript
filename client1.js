// const http = require('http');

// // Dati per la richiesta
// const options = {
//   hostname: 'localhost',
//   port: 3000,
//   path: '/',
//   method: 'GET'
// };

// // Creazione della richiesta
// const req = http.request(options, (res) => {
//   // Ricezione della risposta
//   let data = '';
//   res.on('data', (chunk) => {
//     data += chunk;
//   });
//   res.on('end', () => {
//     console.log('Risposta dal server:', data);
//   });
// });

// // Gestione degli errori
// req.on('error', (error) => {
//   console.error('Errore nella richiesta:', error);
// });

// // Invio della richiesta
// req.end();
