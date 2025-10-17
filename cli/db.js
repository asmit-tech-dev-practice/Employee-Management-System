const { Client } = require('pg');

function createClient(config) {
  return new Client(config);
}

async function connectClient(client) {
  try {
    await client.connect();
    return true;
  } catch (error) {
    console.error('Could not connect to the database. Error:', error);
    return false;
  }
}

async function disconnectClient(client) {
  try {
    await client.end();
  } catch (error) {
    console.error('Could not close the database connection. Error:', error);
  }
}

async function ensureDatabaseConnection(client, { onSuccess, onFailure } = {}) {
  const connected = await connectClient(client);

  if (!connected) {
    if (typeof onFailure === 'function') {
      onFailure();
    }
    return false;
  }

  if (typeof onSuccess === 'function') {
    onSuccess();
  }

  return true;
}

async function findEmployeeById(client, id) {
  const ID = String(id || '').trim();

  if (!ID) {
    console.log('Employee id is missing.');
  }

  try {
    const query = 'SELECT id, name, dept FROM employees WHERE id = $1';
    const result = await client.query(query, [ID]);

    return result.rows[0];
  } catch (error) {
    console.error('Could not search for employee. Error:', error);
  }
}

async function addEmployee(client, employee) {

  if (!employee) {
    console.log('Employee data is missing.');
    return false;
  }

  const id = String(employee.id || '').trim();
  const name = String(employee.name || '').trim();
  const dept = String(employee.dept || '').trim();

  if (!id || !name || !dept) {
    console.log('Employee data is incomplete.');
    return false;
  }

  const existingEmployee = await findEmployeeById(client, id);

  if (existingEmployee) {
    console.log('Employee ID already exists.');
    return false;
  }
  

  const insertCommand = 'INSERT INTO employees (id, name, dept) VALUES ($1, $2, $3)';

  try {
    await client.query(insertCommand, [id, name, dept]);
    return true;
  } catch (error) {
    console.log('Could not add employee to the database.');
    console.error(error);
    return false;
  }
}

async function listEmployees(client) {
  try {
    const result = await client.query('SELECT id, name, dept FROM employees ORDER BY id');
    return result.rows;
  } catch (error) {
    console.error('Could not list employees. Error:', error);
    return [];
  }
}

async function deleteEmployee(client, id) {
  const ID = String(id || '').trim();

  if (!ID) {
    console.log('Employee id is missing.');
    return false;
  }

  try {
    const result = await client.query('DELETE FROM employees WHERE id = $1', [ID]);
    return result.rowCount > 0;
  } catch (error) {
    console.error('Could not delete employee. Error:', error);
    return false;
  }
}

module.exports = {
  createClient,
  connectClient,
  disconnectClient,
  ensureDatabaseConnection,
  findEmployeeById,
  addEmployee,
  listEmployees,
  deleteEmployee,
};
