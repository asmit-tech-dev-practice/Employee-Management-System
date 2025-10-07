const cliDb = require('../cli/db');

const config = {
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
};

const client = cliDb.createClient(config);

async function connectDb() {
  const connected = await cliDb.ensureDatabaseConnection(client, {
    onSuccess: () => console.log('Server connected to PostgreSQL.'),
    onFailure: () => console.error('Server failed to connect to PostgreSQL.'),
  });

  if (!connected) {
    throw new Error('Database connection failed');
  }
}

module.exports = { client, connectDb, db: cliDb };