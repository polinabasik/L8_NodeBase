const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

// Служебные файлы и папки проекта — их не трогаем в listAllFiles / clearProject
const SERVICE = new Set(['node_modules', '.git', '.gitignore', 'package.json', 'package-lock.json']);
const isService = (name) => SERVICE.has(name) || name.startsWith('.env');

// Чистая функция: убирает цифры и приводит текст к нижнему регистру
const cleanNoiseText = (text) => text.replace(/\d/g, '').toLowerCase();

// Не даём модулю зависеть от того, откуда его импортировали: относительные пути считаем от process.cwd()
const abs = (p) => path.resolve(p);

/* ======================= СИНХРОННЫЕ ======================= */

function writeFileSync(file, data) {
  fs.mkdirSync(path.dirname(abs(file)), { recursive: true });
  fs.writeFileSync(abs(file), data, 'utf8');
}

function readFileSync(file) {
  return fs.readFileSync(abs(file), 'utf8');
}

// Полная замена содержимого
function updateFileSync(file, newData) {
  fs.writeFileSync(abs(file), newData, 'utf8');
}

// Удаляет из файла фрагмент text; если text не передан — очищает файл целиком
function deleteFromFileSync(file, text) {
  const content = text === undefined ? '' : readFileSync(file).split(text).join('');
  fs.writeFileSync(abs(file), content, 'utf8');
}

function cleanNoiseSync(file) {
  fs.writeFileSync(abs(file), cleanNoiseText(readFileSync(file)), 'utf8');
}

function copyFileSync(src, dest) {
  fs.mkdirSync(path.dirname(abs(dest)), { recursive: true });
  fs.copyFileSync(abs(src), abs(dest));
}

function createDirSync(dir) {
  fs.mkdirSync(abs(dir), { recursive: true });
}

function removeDirSync(dir) {
  fs.rmSync(abs(dir), { recursive: true, force: true });
}

function listAllFilesSync(root = process.cwd()) {
  const result = [];
  for (const entry of fs.readdirSync(abs(root), { withFileTypes: true })) {
    if (isService(entry.name)) continue;
    const full = path.join(abs(root), entry.name);
    if (entry.isDirectory()) result.push(...listAllFilesSync(full));
    else result.push(full);
  }
  return result;
}

// ОСТОРОЖНО: удаляет всё в root, кроме служебных файлов
function clearProjectSync(root) {
  for (const entry of fs.readdirSync(abs(root))) {
    if (isService(entry)) continue;
    fs.rmSync(path.join(abs(root), entry), { recursive: true, force: true });
  }
}

/* ======================= АСИНХРОННЫЕ ======================= */

async function writeFile(file, data) {
  await fsp.mkdir(path.dirname(abs(file)), { recursive: true });
  await fsp.writeFile(abs(file), data, 'utf8');
}

function readFile(file) {
  return fsp.readFile(abs(file), 'utf8');
}

function updateFile(file, newData) {
  return fsp.writeFile(abs(file), newData, 'utf8');
}

async function deleteFromFile(file, text) {
  const content = text === undefined ? '' : (await readFile(file)).split(text).join('');
  await fsp.writeFile(abs(file), content, 'utf8');
}

async function cleanNoise(file) {
  await fsp.writeFile(abs(file), cleanNoiseText(await readFile(file)), 'utf8');
}

async function copyFile(src, dest) {
  await fsp.mkdir(path.dirname(abs(dest)), { recursive: true });
  await fsp.copyFile(abs(src), abs(dest));
}

function createDir(dir) {
  return fsp.mkdir(abs(dir), { recursive: true });
}

function removeDir(dir) {
  return fsp.rm(abs(dir), { recursive: true, force: true });
}

async function listAllFiles(root = process.cwd()) {
  const result = [];
  for (const entry of await fsp.readdir(abs(root), { withFileTypes: true })) {
    if (isService(entry.name)) continue;
    const full = path.join(abs(root), entry.name);
    if (entry.isDirectory()) result.push(...(await listAllFiles(full)));
    else result.push(full);
  }
  return result;
}

async function clearProject(root) {
  for (const entry of await fsp.readdir(abs(root))) {
    if (isService(entry)) continue;
    await fsp.rm(path.join(abs(root), entry), { recursive: true, force: true });
  }
}

module.exports = {
  // sync
  writeFileSync, readFileSync, updateFileSync, deleteFromFileSync, cleanNoiseSync,
  copyFileSync, createDirSync, removeDirSync, listAllFilesSync, clearProjectSync,
  // async
  writeFile, readFile, updateFile, deleteFromFile, cleanNoise,
  copyFile, createDir, removeDir, listAllFiles, clearProject,
};
