const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from Xeo-Project-Template Node.js API!');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});