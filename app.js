const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  const apples = 5;
  res.send(`<h1>Hello World</h1><p>There are ${apples} apples</p>`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});