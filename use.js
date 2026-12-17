const { loadData } = require('./modules/loadData');
const { sortStrings } = require('./modules/sortStrings');
const { createDir, writeFile } = require('./modules/fileSystem');

async function main() {
  // 1. Загружаем пользователей
  const { data: users, isLoading, error } = await loadData(
    'https://jsonplaceholder.typicode.com/users',
    (state) => console.log('isLoading:', state.isLoading)
  );
  if (error) {
    console.error('Ошибка загрузки:', error.message);
    return;
  }

  // 2. Сортируем по именам (пробелы не учитываются)
  const sorted = sortStrings(users, (u) => u.name);

  // 3. Создаём users/names.txt и users/emails.txt
  await createDir('users');
  await writeFile('users/names.txt', sorted.map((u) => u.name).join('\n'));
  await writeFile('users/emails.txt', sorted.map((u) => u.email).join('\n'));

  console.log(`Готово: записано ${sorted.length} пользователей в папку users`);
}

main();
