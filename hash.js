const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;
const passwords = Array.from({ length: 13 }, (_, i) => `password_${i + 1}`);

async function hashWithTiming(password, index) {
  const start = performance.now();
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const ms = (performance.now() - start).toFixed(0);
  console.log(`Пароль #${index + 1}: ${ms} мс  ${hash}`);
  return { password, hash, ms: Number(ms) };
}

async function main() {
  const total = performance.now();
  // Promise.all запускает все 13 хеширований "одновременно"
  await Promise.all(passwords.map(hashWithTiming));
  console.log(`Всего: ${(performance.now() - total).toFixed(0)} мс`);
}

main();

/*
 * ВЫВОД О ВРЕМЕНИ:
 * bcrypt намеренно медленный: чем больше salt rounds, тем дороже хеш (2^rounds итераций).
 * bcryptjs — чистый JavaScript, он выполняется в одном потоке (в отличие от нативного bcrypt,
 * который уходит в пул потоков libuv). Хеширования запущены "одновременно", но процессор один,
 * поэтому они делят время между собой по очереди (event loop), и каждое завершается лишь
 * когда доходит очередь. Поэтому время у каждого пароля примерно одинаково и близко к
 * ОБЩЕМУ времени (≈ 13 × время одного хеша), а не к времени одного хеша.
 */
