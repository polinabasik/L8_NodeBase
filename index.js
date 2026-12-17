
require('dotenv').config();

require('./mode');
const { printOsInfo, isFreeMemoryMoreThan, runIfAllowed } = require('./os');

console.log('--- Студент ---');
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP_NUMBER);
console.log('Номер по списку:', process.env.LIST_NUMBER);

console.log('--- ОС ---');
runIfAllowed(printOsInfo);
console.log('Свободной памяти больше 4 ГБ?', isFreeMemoryMoreThan(4));
console.log('test')