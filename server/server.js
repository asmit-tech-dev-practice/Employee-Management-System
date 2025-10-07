const { connectDb } = require('./db');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

//routes

async function startServer() {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Cannot start server:', error.message);
    process.exit(1);
  }
}

startServer();