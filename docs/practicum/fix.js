// fix.js — тот же сценарий, но слушатель ОДИН и подписан один раз.
// Замыкание больше не держит контексты запросов.
//
// Запуск: node fix.js
const { EventEmitter } = require('events');
const bus = new EventEmitter();

const RUN_SECONDS = Number(process.env.RUN_SECONDS || 30);
const start = Date.now();

let handled = 0;

// один слушатель на всё время жизни приложения
bus.on('report:done', (id) => {
  if (id % 100 === 0) console.log('отчёт готов:', id);
});

setInterval(() => {
  handled++;
  const request = { id: handled, payload: new Array(65536).fill(42) };
  // обработали и отпустили: ссылка умирает вместе с итерацией
  bus.emit('report:done', request.id);
}, 50);

setInterval(() => {
  const m = process.memoryUsage();
  console.log(
    `heapUsed: ${(m.heapUsed / 1048576).toFixed(1).padStart(9)} MB   ` +
    `rss: ${(m.rss / 1048576).toFixed(1).padStart(9)} MB`
  );
  if ((Date.now() - start) / 1000 >= RUN_SECONDS) process.exit(0);
}, 1000);
