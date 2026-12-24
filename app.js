const express = require('express');
const { MongoClient } = require('mongodb');
const app = express();
const port = 3000;
const url = process.env.MONGO_URL;
const client = new MongoClient(url);
const db = client.db('store');
const collection = db.collection('fruits');

app.get('/', async (req, res) => {
  const fruit = await collection.findOne({ name: 'apples' });
  const apples = fruit.qty;
  
  res.send(`<h1>Hello World</h1><p>There are ${apples} apples</p>`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});