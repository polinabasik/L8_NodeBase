const os = require('os');
require('dotenv').config(); // чтобы модуль работал и при запуске отдельно (ACCESS_MODE из .env)

const BYTES_IN_GB = 1024 ** 3;

function getOsInfo() {
  return {
    platform: os.platform(),
    freeMemoryGB: +(os.freemem() / BYTES_IN_GB).toFixed(2),
    homeDir: os.homedir(),
    userName: os.userInfo().username,
    networkInterfaces: Object.keys(os.networkInterfaces()),
  };
}

function printOsInfo() {
  console.log(getOsInfo());
}

function isFreeMemoryMoreThan(gb = 4) {
  return os.freemem() / BYTES_IN_GB > gb;
}

// Вызывает переданную функцию только если ACCESS_MODE=admin
function runIfAllowed(fn) {
  if (process.env.ACCESS_MODE === 'admin') {
    return fn();
  }
  console.log('Доступ запрещён: нужен режим admin (ACCESS_MODE в .env)');
}

module.exports = { getOsInfo, printOsInfo, isFreeMemoryMoreThan, runIfAllowed };

if (require.main === module) {
  runIfAllowed(printOsInfo);
  console.log('Свободно > 4 ГБ:', isFreeMemoryMoreThan(4));
}
