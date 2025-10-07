// what is const, let, var in js context
// what is env in os context
//db client server
// what is trigger in db context

// const { Client } = require('pg');
// const readline = require('readline');
require('dotenv').config();

const db = require('./cli/db');
const ui = require('./cli/input');

const dbConfig = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
};

async function handleAddEmployeeFlow(rl, client) {
  const employeeData = await ui.askEmployeeData(rl);
  const saved = await db.addEmployee(client, employeeData);

  if (saved) {
    ui.showMessage(`Employee ${employeeData.id} added successfully!`);
  } else {
    ui.showError('Could not add employee.');
  }
}

async function handleSearchEmployeeFlow(rl, client) {
  const employeeId = await ui.askEmployeeId(rl);
  const employee = await db.findEmployeeById(client, employeeId);

  if (employee) {
    ui.showEmployee(employee);
  } else {
    ui.showMessage('Employee not found.');
  }
}

async function run() {
  const client = db.createClient(dbConfig);
  const rl = ui.createConsole();

  try {
    const connected = await db.ensureDatabaseConnection(client, {
      onSuccess: () => ui.showMessage('Connected to PostgreSQL database.'),
      onFailure: () => ui.showError('Could not connect to the database.'),
    });

    if (!connected) {
      return;
    }

    let continueRunning = true;

    while (continueRunning) {
      const choice = await ui.showMenu(rl);

      switch (choice) {
        case '1':
          await handleAddEmployeeFlow(rl, client);
          break;
        case '2':
          await handleSearchEmployeeFlow(rl, client);
          break;
        case '3':
          continueRunning = false;
          break;
        default:
          ui.showError('Invalid option!');
      }

      if (continueRunning) {
        ui.showMenuHint();
      }
    }
  } catch (error) {
    ui.showError(`Application error: ${error.message}`);
  } finally {
    ui.showMessage('Exiting application...');
    ui.closeConsole(rl);

    try {
      await db.disconnectClient(client);
    } catch (disconnectError) {
      ui.showError(`Error closing database connection: ${disconnectError.message}`);
    }
  }
}

run();
