const readline = require('readline');

function createConsole() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function closeConsole(rl) {
  if (rl && typeof rl.close === 'function') {
    rl.close();
  }
}

function askQuestion(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

async function askMenuChoice(rl) {
  const answer = await askQuestion(rl, 'Choose an option: ');
  return answer.trim();
}

async function askNonEmpty(rl, prompt) {
  let value = '';

  do {
    value = (await askQuestion(rl, prompt)).trim();

    if (!value) {
      showError('This field cannot be empty. Please try again.');
    }
  } while (!value);

  return value;
}

async function askEmployeeId(rl) {
  return askNonEmpty(rl, 'Enter Employee ID: ');
}

async function askEmployeeData(rl) {
  const id = await askEmployeeId(rl);
  const name = await askNonEmpty(rl, 'Enter Employee Name: ');
  const dept = await askNonEmpty(rl, 'Enter Employee Department: ');

  return { id, name, dept };
}

async function showMenu(rl) {
  console.log('Employee Management');
  console.log('1. Add Employee');
  console.log('2. Search Employee');
  console.log('3. Exit');

  return askMenuChoice(rl);
}

function showMenuHint() {
  console.log('Select an option: 1 = Add Employee, 2 = Search Employee, 3 = Exit');
}

function showMessage(message) {
  console.log(message);
}

function showError(message) {
  console.error(message);
}

function showEmployee(employee) {
  console.log(`Employee Found: ID=${employee.id}, Name=${employee.name}, Dept=${employee.dept}`);
}

const consoleUI = {
  createConsole,
  closeConsole,
  showMenu,
  showMenuHint,
  askEmployeeId,
  askEmployeeData,
  showMessage,
  showError,
  showEmployee,
};

module.exports = consoleUI;







