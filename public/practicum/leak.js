// leak.js — «сервер», который подписывается на общий emitter на каждый запрос
// и никогда не отписывается. Классический источник утечки.
//
// Запуск:            node leak.js
// С трассировкой GC: node --trace-gc leak.js
const { EventEmitter } = require('events');
const bus = new EventEmitter();

const RUN_SECONDS = Number(process.env.RUN_SECONDS || 30);
const start = Date.now();

let handled = 0;
setInterval(() => {
  handled++;
  // контекст «запроса»: ~512 КБ живых данных на V8-куче
  const request = { id: handled, payload: new Array(65536).fill(42) };
  // слушатель замыкается на request и живёт, пока живёт bus, — то есть вечно
  bus.on('report:done', function onDone() {
    console.log('отчёт готов:', request.id); // никогда не вызовется, но ДЕРЖИТ request
  });
}, 50);

setInterval(() => {
  const m = process.memoryUsage();
  console.log(
    `heapUsed: ${(m.heapUsed / 1048576).toFixed(1).padStart(9)} MB   ` +
    `rss: ${(m.rss / 1048576).toFixed(1).padStart(9)} MB`
  );
  if ((Date.now() - start) / 1000 >= RUN_SECONDS) process.exit(0);
}, 1000);
