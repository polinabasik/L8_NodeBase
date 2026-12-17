const withoutSpaces = (str) => str.replace(/\s+/g, '');

// Сортирует строки, не учитывая пробелы. getKey — необязательно: как достать строку из элемента
function sortStrings(items, getKey = (x) => x) {
  return [...items].sort((a, b) =>
    withoutSpaces(getKey(a)).localeCompare(withoutSpaces(getKey(b)))
  );
}

module.exports = { sortStrings };
