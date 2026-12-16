// measure.js — «живой набор»: heapUsed сразу после принудительной полной сборки.
//
// Запуск: node --expose-gc measure.js
function measure(tag) {
  global.gc(); // полная сборка перед замером; без неё цифры — шум
  const m = process.memoryUsage();
  console.log(
    `${tag.padEnd(22)} heapUsed: ${(m.heapUsed / 1048576).toFixed(1).padStart(7)} MB | ` +
    `rss: ${(m.rss / 1048576).toFixed(1).padStart(7)} MB`
  );
}

measure('старт');
const retained = [];
for (let i = 0; i < 100; i++) {
  retained.push({ i, payload: new Array(65536).fill(42) }); // 100 × 512 КБ ≈ 50 МБ
}
measure('после аллокаций');
retained.length = 0; // отпускаем ВСЕ ссылки: массив больше ничего не держит
measure('после release + gc()');
