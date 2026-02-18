// const WebSocket = require('ws');

// const ws = new WebSocket('ws://localhost:3000');

// ws.on('open', () => {
//   console.log('Connected to server.');
//   console.log('Guess a number between 1 and 10.');

//   process.stdin.on('data', (data) => {
//     const guess = parseInt(data.toString());
//     if (!isNaN(guess)) {
//       ws.send(guess);
//     } else {
//       console.log('Please enter a valid number.');
//     }
//   });
// });

// ws.on('message', (message) => {
//   console.log(message.toString());
// });

// ws.on('close', () => {
//   console.log('Connection to server closed.');
// });


























// const WebSocket = require('ws');

// const ws = new WebSocket('ws://localhost:3000');

// ws.on('open', () => {
//   console.log('Connected to server.');
// });

// ws.on('message', (message) => {
//   console.log(message.toString());
//   if (message.toString() === 'Please enter a valid number.\n') {
//     console.log('Guess a number between 1 and 10.');
//   }
// });

// ws.on('close', () => {
//   console.log('Connection to server closed.');
// });

// process.stdin.on('data', (data) => {
//   const guess = parseInt(data.toString());
//   if (!isNaN(guess)) {
//     ws.send(guess);
//   } else {
//     console.log('Please enter a valid number.');
//   }
// });




















const WebSocket = require('ws');

const ws = new WebSocket('ws://localhost:3000');

ws.onopen = () => {
  console.log('Connected to server.');
};

ws.onmessage = (event) => {
  console.log(event.data);
};

ws.onclose = () => {
  console.log('Connection to server closed.');
};

process.stdin.on('data', (data) => {
  const guess = parseInt(data.toString());
  if (!isNaN(guess)) {
    ws.send(guess.toString());
  } else {
    console.log('Please enter a valid number.');
  }
});

