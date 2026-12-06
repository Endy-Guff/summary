# Конспект: SQL-запросы с нуля

> Для того, кто разбирает существующую базу данных и хочет научиться писать запросы.
> Все примеры — на учебных таблицах `users` (пользователи) и `orders` (заказы).

---

## 1. Как устроена база данных

База данных (БД) — это набор **таблиц**. Таблица похожа на лист Excel:

- **столбцы (колонки)** — какие данные хранятся (например: `id`, `name`, `email`)
- **строки (записи)** — конкретные объекты (одна строка = один пользователь)

Пример таблицы `users`:

| id | name  | email             | age | city     |
|----|-------|-------------------|-----|----------|
| 1  | Анна  | anna@mail.ru      | 25  | Москва   |
| 2  | Борис | boris@gmail.com   | 34  | Казань   |
| 3  | Вика  | vika@yandex.ru    | 28  | Москва   |

**SQL** (Structured Query Language) — язык, на котором «разговаривают» с базой: просят показать данные, добавить, изменить, удалить.

Важно: SQL — это *декларативный* язык. Ты пишешь **ЧТО хочешь получить**, а не КАК это получить. БД сама решает, как найти данные.

---

## 2. Сначала изучаем структуру чужой БД

Когда открываешь незнакомую базу, действуй по шагам:

**Список всех таблиц в базе:**

```sql
-- MySQL
SHOW TABLES;

-- PostgreSQL
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';

-- PostgreSQL (в консоли psql)
\dt
```

**Структура конкретной таблицы** (какие в ней столбцы и типы):

```sql
-- MySQL
DESCRIBE users;

-- PostgreSQL (в консоли psql)
\d users

-- Универсально (и MySQL, и PostgreSQL)
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'users';
```

**Первые 10 строк, чтобы понять, что за данные лежат:**

```sql
SELECT * FROM users LIMIT 10;
```

С этого начинается разбор любой незнакомой таблицы: структура → первые строки → дальше уже осознанные запросы.

---

## 3. SELECT — главный запрос

`SELECT` = «покажи данные». Это 90% работы с БД.

### 3.1. Базовый синтаксис

```sql
SELECT столбцы FROM таблица;
```

Все строки, все столбцы (`*` = «всё»):

```sql
SELECT * FROM users;
```

Только нужные столбцы (порядок = как перечислишь):

```sql
SELECT name, city FROM users;
```

Переименовать столбец в результате (`AS` — псевдоним, необязательное слово):

```sql
SELECT name AS имя, city AS город FROM users;
```

### 3.2. Уникальные значения — DISTINCT

Показать города без повторов:

```sql
SELECT DISTINCT city FROM users;
-- результат: Москва, Казань (один раз каждый)
```

### 3.3. Ограничить количество строк — LIMIT

```sql
SELECT * FROM users LIMIT 10;      -- первые 10 строк
```

> Привычка писать `LIMIT` при изучении чужой БД спасёт тебя от ситуации, когда таблица с миллионом строк «подвешивает» твой инструмент.

---

## 4. WHERE — фильтрация строк

`WHERE` = «только те строки, где выполняется условие».

```sql
SELECT * FROM users WHERE city = 'Москва';
```

| Оператор | Значение | Пример |
|----------|----------|--------|
| `=` | равно | `age = 25` |
| `<>` или `!=` | не равно | `city <> 'Москва'` |
| `>` `<` `>=` `<=` | сравнение | `age > 25` |
| `AND` | и (оба условия) | `age > 20 AND city = 'Москва'` |
| `OR` | или (хотя бы одно) | `city = 'Москва' OR city = 'Казань'` |
| `NOT` | отрицание | `NOT (age > 25)` |

```sql
SELECT * FROM users
WHERE age >= 25 AND city = 'Москва';
```

### 4.1. Специальные условия

**IN** — значение из списка (короче, чем цепочка OR):

```sql
SELECT * FROM users WHERE city IN ('Москва', 'Казань');
-- эквивалент: WHERE city = 'Москва' OR city = 'Казань'
```

**BETWEEN** — диапазон (границы включаются):

```sql
SELECT * FROM users WHERE age BETWEEN 25 AND 30;
-- эквивалент: WHERE age >= 25 AND age <= 30
```

**LIKE** — поиск по шаблону (для текста):
- `%` — любое количество любых символов (в т.ч. ноль)
- `_` — ровно один любой символ

```sql
SELECT * FROM users WHERE email LIKE '%gmail%';   -- содержит "gmail" где угодно
SELECT * FROM users WHERE name LIKE 'А%';        -- начинается на "А"
```

**IS NULL / IS NOT NULL** — проверка на пустое значение.

> ⚠️ Для NULL нельзя писать `= NULL` — такое сравнение всегда «неизвестно». Только `IS NULL`!

```sql
SELECT * FROM users WHERE city IS NULL;         -- город не указан
SELECT * FROM users WHERE city IS NOT NULL;     -- город указан
```

### 4.2. Порядок логики

`AND` сильнее `OR` (как умножение сильнее сложения). Скобки — твой друг:

```sql
WHERE (city = 'Москва' OR city = 'Казань') AND age > 25
```

---

## 5. ORDER BY — сортировка

```sql
SELECT * FROM users ORDER BY age;          -- по возрастанию (ASC — по умолчанию)
SELECT * FROM users ORDER BY age DESC;     -- по убыванию
SELECT * FROM users ORDER BY city, age DESC;  -- сначала по городу, внутри — по возрасту
```

Можно комбинировать с WHERE (и это обычная практика):

```sql
SELECT name, age FROM users
WHERE city = 'Москва'
ORDER BY age DESC
LIMIT 5;    -- 5 старших москвичей
```

---

## 6. Агрегатные функции — считаем итоги

Функция принимает много строк → возвращает одно число:

| Функция | Что делает |
|---------|------------|
| `COUNT(*)` | количество строк |
| `COUNT(city)` | количество НЕпустых значений в столбце |
| `SUM(x)` | сумма |
| `AVG(x)` | среднее |
| `MIN(x)` / `MAX(x)` | минимум / максимум |

```sql
SELECT COUNT(*) FROM users;         -- сколько всего пользователей
SELECT AVG(age) FROM users;         -- средний возраст
SELECT MAX(age) FROM users;         -- самый старший
```

### 6.1. GROUP BY — итоги по группам

«Сколько пользователей в каждом городе?» — разбей строки на группы и посчитай каждую:

```sql
SELECT city, COUNT(*) AS total
FROM users
GROUP BY city;
```

| city   | total |
|--------|-------|
| Москва | 2     |
| Казань | 1     |

Логика: `GROUP BY city` сгруппировал строки по городу, `COUNT(*)` посчитал строки внутри каждой группы.

### 6.2. HAVING — фильтр ПОСЛЕ группировки

- [`WHERE`](#4-where-фильтрация-строк) фильтрует **строки до** группировки
- `HAVING` фильтрует **готовые группы** (обычно по агрегату)

```sql
SELECT city, COUNT(*) AS total
FROM users
GROUP BY city
HAVING COUNT(*) > 1;    -- только города, где больше 1 пользователя
```

---

## 7. JOIN — соединение таблиц

В нормальной БД данные разнесены по таблицам, и связаны они через **ключи**:

- **первичный ключ (primary key)** — уникальный ID строки (обычно `id`)
- **внешний ключ (foreign key)** — столбец, который указывает на `id` в другой таблице

Пример: таблица `orders` (заказы):

| id | user_id | amount |
|----|---------|--------|
| 1  | 1       | 500    |
| 2  | 1       | 1200   |
| 3  | 2       | 300    |

Здесь `orders.user_id` → `users.id`: «заказ принадлежит такому-то пользователю».

### 7.1. INNER JOIN — только совпадения

```sql
SELECT users.name, orders.amount
FROM orders
INNER JOIN users ON orders.user_id = users.id;
```

Результат: строки, где нашлась пара в обеих таблицах. Если у пользователя нет заказов — он в результат **не попадёт**.

### 7.2. LEFT JOIN — все строки слева

```sql
SELECT users.name, orders.amount
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
```

Результат: **ВСЕ пользователи**; у кого нет заказов — `amount` будет `NULL`.

Это самый частый JOIN на практике.

### 7.3. Кратко о остальных

- `RIGHT JOIN` — все строки правой таблицы (зеркально LEFT)
- `FULL JOIN` — все строки из обеих таблиц (без пары — NULL)

### 7.4. Псевдонимы таблиц — короткие имена

```sql
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

`u` и `o` — псевдонимы (`users AS u`, слово `AS` обычно опускают). Так JOIN'ы пишут почти всегда.

---

## 8. Полезное: вычисления в SELECT и NULL

Арифметика прямо в запросе:

```sql
SELECT name, age, age * 365 AS days FROM users;
```

Условное значение — `CASE` (switch/if внутри SQL):

```sql
SELECT name,
       CASE
         WHEN age < 30 THEN 'молодой'
         ELSE 'взрослый'
       END AS группа
FROM users;
```

Работа с NULL: `NULL` — «неизвестно/пусто», и любые вычисления с ним дают NULL. Есть удобные функции:

```sql
COALESCE(city, 'город не указан')   -- подставь значение, если NULL (все БД)
IFNULL(city, '—')                   -- то же в MySQL
```

---

## 9. Изменение данных: INSERT, UPDATE, DELETE

> ⚠️ **Сначала тренируйся на тестовой базе или транзакциях.** Эти запросы меняют данные, и «назад» без бэкапа не откатить.

### 9.1. INSERT — добавить строку

```sql
INSERT INTO users (name, email, age, city)
VALUES ('Гоша', 'gosha@mail.ru', 30, 'Тверь');
```

### 9.2. UPDATE — изменить строки

```sql
UPDATE users
SET city = 'Сочи'
WHERE id = 2;
```

> 🚨 **UPDATE без WHERE изменит ВСЕ строки таблицы.** Всегда сначала проверь: напиши `SELECT * FROM users WHERE ...` с тем же условием, посмотри, что затронется, и только потом запускай UPDATE с этим условием.

### 9.3. DELETE — удалить строки

```sql
DELETE FROM users WHERE id = 5;
```

> 🚨 **DELETE без WHERE удалит ВСЕ строки таблицы.** То же правило: сначала SELECT с этим WHERE.

### 9.4. Страховка — транзакция (если БД поддерживает)

```sql
BEGIN;                                -- начало
UPDATE users SET city = 'Сочи' WHERE id = 2;
SELECT * FROM users WHERE id = 2;    -- проверяем
COMMIT;                               -- всё хорошо → фиксируем
-- или ROLLBACK;                       -- что-то не так → откатили изменения
```

---

## 10. Порядок написания vs порядок выполнения

Важно понимать: SQL **пишется** в одном порядке, а **выполняется** логически в другом.

| Порядок написания | Логический порядок выполнения |
|---|---|
| 1. `SELECT` | 1. `FROM` (берём таблицу) |
| 2. `FROM` | 2. `JOIN` (склеиваем) |
| 3. `JOIN ... ON` | 3. `WHERE` (фильтруем строки) |
| 4. `WHERE` | 4. `GROUP BY` (группируем) |
| 5. `GROUP BY` | 5. `HAVING` (фильтруем группы) |
| 6. `HAVING` | 6. `SELECT` (выбираем столбцы/считаем) |
| 7. `ORDER BY` | 7. `ORDER BY` (сортируем) |
| 8. `LIMIT` | 8. `LIMIT` (обрезаем) |

Отсюда объяснение частой ошибки новичка:

```sql
-- ❌ НЕЛЬЗЯ использовать псевдоним из SELECT в WHERE:
SELECT name, age * 365 AS days FROM users WHERE days > 10000;  -- ошибка!
-- ✅ WHERE выполняется ДО SELECT, поэтому:
SELECT name, age * 365 AS days FROM users WHERE age * 365 > 10000;
```

(А вот в `ORDER BY` псевдоним использовать **можно** — сортировка выполняется после SELECT.)

---

## 11. Шаблон построения любого запроса

Когда нужно что-то достать из БД, отвечай себе на 4 вопроса и подставляй секции:

1. **Откуда данные?** → `FROM` (+ `JOIN`, если несколько таблиц)
2. **Какие строки нужны?** → `WHERE`
3. **Нужны ли итоги по группам?** → `GROUP BY` + `HAVING`
4. **Как показать?** → `SELECT`, `ORDER BY`, `LIMIT`

Пример: «10 самых крупных заказов Анны»:

```sql
SELECT o.id, o.amount, u.name          -- 4. что показываем
FROM orders o                          -- 1. откуда
JOIN users u ON u.id = o.user_id       -- 1. присоединяем пользователей
WHERE u.name = 'Анна'                  -- 2. какие строки
ORDER BY o.amount DESC                 -- 4. сортировка
LIMIT 10;                              -- 4. топ-10
```

---

## 12. Типичные ошибки новичка

| Ошибка | Как правильно |
|---|---|
| `WHERE city = NULL` | `WHERE city IS NULL` |
| `UPDATE/DELETE` без `WHERE` | Сначала SELECT с тем же условием, потом менять |
| `SELECT *` на огромной таблице | Всегда `LIMIT` при изучении |
| Псевдоним из SELECT внутри WHERE | Повтори выражение или используй подзапрос (почему — см. [порядок выполнения](#10-порядок-написания-vs-порядок-выполнения)) |
| Кавычки: числа без, строки — с одинарными | `age = 25`, `name = 'Анна'` |
| Забыл, что [LEFT JOIN](#72-left-join-все-строки-слева) даёт NULL там, где пары нет | Проверяй через `IS NULL`, если нужно «у кого нет пары» |

Классический приём «найти, у чего НЕТ пары» (анти-JOIN):

```sql
-- пользователи без заказов:
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;
```

---

## 13. Что учить дальше

1. **Подзапросы** — SELECT внутри SELECT:
   ```sql
   SELECT name FROM users
   WHERE id IN (SELECT user_id FROM orders WHERE amount > 1000);
   ```
   (`IN` — из раздела [«Специальные условия»](#41-специальные-условия))
2. **Индексы** — почему одни запросы быстрые, а другие тормозят. Разобрано в конспекте [«Индексы в базах данных»](#/backend/databases/db-indexes).
3. **Схема данных (ERD)** — как таблицы связаны; попроси у команды схему БД, это ускорит разбор в разы.
4. **EXPLAIN** — команда, показывающая, как БД выполнит твой запрос.
5. Диалекты: PostgreSQL и MySQL чуть различаются (функции, `LIMIT`), но 95% консппекта одинаково работает везде.

---

## 14. Шпаргалка

```sql
-- показать всё
SELECT * FROM users;

-- фильтр + сортировка + лимит
SELECT name, age FROM users
WHERE age BETWEEN 20 AND 30 AND city IN ('Москва', 'Казань')
ORDER BY age DESC
LIMIT 10;

-- уникальные значения
SELECT DISTINCT city FROM users;

-- группировка с подсчётом
SELECT city, COUNT(*) AS total, AVG(age) AS avg_age
FROM users
GROUP BY city
HAVING COUNT(*) > 1
ORDER BY total DESC;

-- соединение таблиц
SELECT u.name, o.amount
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.amount > 500;

-- добавить / изменить / удалить
INSERT INTO users (name, age) VALUES ('Гоша', 30);
UPDATE users SET age = 31 WHERE name = 'Гоша';
DELETE FROM users WHERE id = 5;

-- посмотреть структуру (MySQL)
SHOW TABLES;
DESCRIBE users;
```
