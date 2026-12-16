import xssCsrfCspMd from '../notes/frontend/security/xss-csrf-csp.md?raw'
import siteSamesiteOriginMd from '../notes/frontend/security/site-samesite-origin.md?raw'
import eventLoopMd from '../notes/backend/nodejs/event-loop-thread-pool.md?raw'
import streamsMd from '../notes/backend/nodejs/streams.md?raw'
import cpuBoundMd from '../notes/backend/nodejs/cpu-bound-nodejs.md?raw'
import v8JitMd from '../notes/backend/nodejs/v8-jit-hidden-classes-deoptimization.md?raw'
import gcLeaksMd from '../notes/backend/nodejs/nodejs-gc-and-memory-leaks.md?raw'
import dbIndexesMd from '../notes/backend/databases/db-indexes.md?raw'
import sqlKonspektMd from '../notes/backend/databases/sql-konspekt.md?raw'
import protsentsMd from '../notes/math/percentages/protsenty.md?raw'
import webVitalsMd from '../notes/frontend/performance/web-vitals.md?raw'
import renderingNextjsMd from '../notes/frontend/rendering/rendering-nextjs.md?raw'
import webpackChunksMd from '../notes/frontend/bundling/webpack-chunks-runtime.md?raw'
import conditionalsMd from '../notes/english/grammar/conditionals-and-future-time-clauses.md?raw'
import { parseMarkdown, mdToSearchText, extractHeadings, type Heading } from '../lib/markdown'

// ── types ─────────────────────────────────────────────────────────────────────

export interface Topic {
  id: string
  label: string
  description: string
}

export interface Category {
  id: string
  label: string
  description: string
  icon: string
  topics: Topic[]
}

export interface Note {
  id: string
  title: string
  description: string
  categoryId: string
  topicId: string
  tags: string[]
  rawMd: string
  html: string
  searchText: string
  headings: Heading[]
}

// ── catalog ───────────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Клиентская разработка: React, JavaScript, TypeScript, браузерные API, безопасность',
    icon: '◈',
    topics: [
      {
        id: 'security',
        label: 'Безопасность',
        description: 'XSS, CSRF, CSP, CORS и другие аспекты веб-безопасности',
      },
      {
        id: 'performance',
        label: 'Производительность',
        description: 'Web Vitals, LCP, INP, CLS, оптимизация React и Next.js',
      },
      {
        id: 'rendering',
        label: 'Рендеринг',
        description: 'Стратегии рендеринга: CSR, SSR, SSG, ISR, PPR, Server Components, Next.js Pages и App Router',
      },
      {
        id: 'bundling',
        label: 'Сборка',
        description: 'Webpack, чанки, рантайм, code splitting, tree shaking, бандл-оптимизация',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Серверная разработка: Node.js, базы данных, REST, архитектура',
    icon: '◉',
    topics: [
      {
        id: 'nodejs',
        label: 'Node.js',
        description: 'Event loop, thread pool, асинхронность, worker_threads, V8, JIT, сборщик мусора, память, утечки',
      },
      {
        id: 'databases',
        label: 'Базы данных',
        description: 'Индексы, B+tree, PostgreSQL, MySQL, EXPLAIN, оптимизация запросов',
      },
    ],
  },
  {
    id: 'english',
    label: 'Английский',
    description: 'Грамматика: условные предложения, союзы времени, времена, типичные ловушки',
    icon: '✎',
    topics: [
      {
        id: 'grammar',
        label: 'Грамматика',
        description: 'Conditionals, future time clauses, союзы времени и их ловушки',
      },
    ],
  },
  {
    id: 'math',
    label: 'Математика',
    description: 'Проценты, арифметика, алгебра — базовые математические концепции',
    icon: '∑',
    topics: [
      {
        id: 'percentages',
        label: 'Проценты',
        description: 'Формулы, типовые кейсы, ловушки и быстрый устный счёт',
      },
    ],
  },
]

export const notes: Note[] = [
  {
    id: 'site-samesite-origin',
    title: 'Site, Same-site, Origin, Referer, Top-level navigation',
    description: 'Чем отличаются origin и site, как работает SameSite у cookie, что такое top-level navigation и зачем нужен Referer',
    categoryId: 'frontend',
    topicId: 'security',
    tags: ['origin', 'site', 'same-site', 'samesite', 'cookie', 'referer', 'cors', 'csrf', 'top-level navigation', 'sec-fetch-site', 'браузер', 'безопасность', 'etld', 'public suffix list'],
    rawMd: siteSamesiteOriginMd,
    html: parseMarkdown(siteSamesiteOriginMd),
    searchText: mdToSearchText(siteSamesiteOriginMd),
    headings: extractHeadings(siteSamesiteOriginMd),
  },
  {
    id: 'xss-csrf-csp',
    title: 'XSS · CSRF · CSP',
    description: 'Три ключевые темы веб-безопасности: как работают атаки, чем опасны и как защищаться',
    categoryId: 'frontend',
    topicId: 'security',
    tags: ['xss', 'csrf', 'csp', 'безопасность', 'атаки', 'браузер', 'cookies', 'dom'],
    rawMd: xssCsrfCspMd,
    html: parseMarkdown(xssCsrfCspMd),
    searchText: mdToSearchText(xssCsrfCspMd),
    headings: extractHeadings(xssCsrfCspMd),
  },
  {
    id: 'web-vitals',
    title: 'Web Vitals',
    description: 'LCP, INP, CLS — Core Web Vitals для senior frontend. Как измерять, что чинить, мониторинг в проде',
    categoryId: 'frontend',
    topicId: 'performance',
    tags: ['web vitals', 'cwv', 'lcp', 'inp', 'cls', 'производительность', 'react', 'next.js', 'lighthouse', 'rum', 'crux'],
    rawMd: webVitalsMd,
    html: parseMarkdown(webVitalsMd),
    searchText: mdToSearchText(webVitalsMd),
    headings: extractHeadings(webVitalsMd),
  },
  {
    id: 'rendering-nextjs',
    title: 'Стратегии рендеринга и Next.js',
    description: 'CSR, SSR, SSG, ISR, PPR, Streaming, Server Components. Pages Router vs App Router. next/dynamic. Ловушки гидратации',
    categoryId: 'frontend',
    topicId: 'rendering',
    tags: ['ssr', 'ssg', 'isr', 'ppr', 'csr', 'streaming', 'server components', 'next.js', 'app router', 'pages router', 'гидратация', 'рендеринг', 'next/dynamic', 'cache components'],
    rawMd: renderingNextjsMd,
    html: parseMarkdown(renderingNextjsMd),
    searchText: mdToSearchText(renderingNextjsMd),
    headings: extractHeadings(renderingNextjsMd),
  },
  {
    id: 'event-loop-thread-pool',
    title: 'Event Loop и Thread Pool в Node.js',
    description: 'Как устроен event loop, фазы libuv, микрозадачи, thread pool, сетевой I/O, блокировки, worker_threads',
    categoryId: 'backend',
    topicId: 'nodejs',
    tags: ['event loop', 'thread pool', 'libuv', 'node.js', 'nodejs', 'микрозадачи', 'nexttick', 'promise', 'setimmediate', 'settimeout', 'worker_threads', 'async', 'асинхронность', 'производительность'],
    rawMd: eventLoopMd,
    html: parseMarkdown(eventLoopMd),
    searchText: mdToSearchText(eventLoopMd),
    headings: extractHeadings(eventLoopMd),
  },
  {
    id: 'streams',
    title: 'Streams в Node.js',
    description: 'Readable, Writable, Transform, Duplex. Backpressure, pipe, pipeline, for await, objectMode',
    categoryId: 'backend',
    topicId: 'nodejs',
    tags: ['streams', 'стримы', 'node.js', 'nodejs', 'readable', 'writable', 'transform', 'duplex', 'pipe', 'pipeline', 'backpressure', 'buffer', 'chunk', 'objectmode', 'for await', 'fs'],
    rawMd: streamsMd,
    html: parseMarkdown(streamsMd),
    searchText: mdToSearchText(streamsMd),
    headings: extractHeadings(streamsMd),
  },
  {
    id: 'cpu-bound-nodejs',
    title: 'CPU-bound в Node.js: Worker Threads и Child Process',
    description: 'Процесс vs поток, I/O-bound vs CPU-bound, worker_threads, child_process, cluster, пул воркеров piscina, продакшн-паттерны в NestJS',
    categoryId: 'backend',
    topicId: 'nodejs',
    tags: ['cpu-bound', 'worker threads', 'worker_threads', 'child process', 'child_process', 'node.js', 'nodejs', 'процесс', 'поток', 'process', 'thread', 'пул', 'piscina', 'spawn', 'exec', 'execfile', 'fork', 'cluster', 'sharedarraybuffer', 'очередь задач', 'bullmq', 'nestjs', 'производительность'],
    rawMd: cpuBoundMd,
    html: parseMarkdown(cpuBoundMd),
    searchText: mdToSearchText(cpuBoundMd),
    headings: extractHeadings(cpuBoundMd),
  },
  {
    id: 'v8-jit-hidden-classes',
    title: 'V8: JIT-компиляция, hidden classes, деоптимизация',
    description: 'Тиры V8 (Ignition, Sparkplug, Maglev, TurboFan), inline caches, hidden classes, element kinds массивов, деопт и чек-лист быстрого кода',
    categoryId: 'backend',
    topicId: 'nodejs',
    tags: ['v8', 'jit', 'turbofan', 'maglev', 'ignition', 'sparkplug', 'hidden classes', 'map', 'shapes', 'деоптимизация', 'deopt', 'деопт', 'inline caches', 'ic', 'мономорфизм', 'полиморфизм', 'мегаморфизм', 'element kinds', 'feedback', 'osr', 'инлайнинг', 'node.js', 'nodejs', 'движок', 'оптимизация', 'производительность', 'dictionary mode'],
    rawMd: v8JitMd,
    html: parseMarkdown(v8JitMd),
    searchText: mdToSearchText(v8JitMd),
    headings: extractHeadings(v8JitMd),
  },
  {
    id: 'nodejs-gc-and-memory-leaks',
    title: 'Сборщик мусора в Node.js и утечки памяти',
    description: 'Куча V8 и её зоны, Scavenge и Mark-Compact, Orinoco и паузы GC, источники утечек, WeakMap/WeakRef, диагностика: --trace-gc, heap-снапшоты, Retainers, кейсы NestJS',
    categoryId: 'backend',
    topicId: 'nodejs',
    tags: ['gc', 'сборщик мусора', 'garbage collector', 'утечки памяти', 'memory leaks', 'v8', 'heap', 'куча', 'new space', 'old space', 'scavenge', 'mark-compact', 'orinoco', 'stop-the-world', 'write barrier', 'tri-color', 'промоушн', 'promotion', 'live set', 'weakmap', 'weakset', 'weakref', 'finalizationregistry', 'ephemeron', 'eventemitter', 'maxlistenersexceededwarning', 'setinterval', 'cleartimeout', 'замыкание', 'closure', 'кэш', 'lru', 'ttl', 'oom', 'oomkilled', 'rss', 'heapused', 'external', 'arraybuffers', 'trace-gc', 'max-old-space-size', 'heap snapshot', 'снапшот', 'retainers', 'retained size', 'shallow size', 'nestjs', 'singleton', 'onevent', 'schedulerregistry', 'websocket gateway', 'multer', 'node.js', 'nodejs', 'память', 'производительность'],
    rawMd: gcLeaksMd,
    html: parseMarkdown(gcLeaksMd),
    searchText: mdToSearchText(gcLeaksMd),
    headings: extractHeadings(gcLeaksMd),
  },
  {
    id: 'db-indexes',
    title: 'Индексы в базах данных',
    description: 'B+tree, кластерный vs некластерный, составные и покрывающие индексы, когда индекс не работает, EXPLAIN',
    categoryId: 'backend',
    topicId: 'databases',
    tags: ['базы данных', 'database', 'db', 'индексы', 'index', 'indexes', 'b-tree', 'b+tree', 'postgres', 'postgresql', 'mysql', 'innodb', 'sql', 'explain', 'seq scan', 'index scan', 'join', 'unique', 'primary key', 'внешний ключ', 'foreign key', 'gin', 'gist', 'brin', 'covering index', 'селективность', 'оптимизация', 'prisma', 'typeorm'],
    rawMd: dbIndexesMd,
    html: parseMarkdown(dbIndexesMd),
    searchText: mdToSearchText(dbIndexesMd),
    headings: extractHeadings(dbIndexesMd),
  },
  {
    id: 'sql-konspekt',
    title: 'SQL-запросы с нуля',
    description: 'SELECT, WHERE, ORDER BY, GROUP BY, JOIN, INSERT/UPDATE/DELETE. Как разобрать чужую БД, порядок выполнения запроса и типичные ошибки новичка',
    categoryId: 'backend',
    topicId: 'databases',
    tags: ['sql', 'select', 'where', 'join', 'left join', 'inner join', 'group by', 'having', 'order by', 'limit', 'distinct', 'агрегатные функции', 'count', 'avg', 'подзапросы', 'insert', 'update', 'delete', 'транзакции', 'commit', 'rollback', 'null', 'coalesce', 'case', 'primary key', 'foreign key', 'postgres', 'postgresql', 'mysql', 'базы данных', 'для новичков', 'шпаргалка'],
    rawMd: sqlKonspektMd,
    html: parseMarkdown(sqlKonspektMd),
    searchText: mdToSearchText(sqlKonspektMd),
    headings: extractHeadings(sqlKonspektMd),
  },
  {
    id: 'webpack-chunks-runtime',
    title: 'Webpack: чанки, рантайм, реестр модулей и синглтоны',
    description: 'Модули vs чанки, рантайм и кэш, splitChunks, синглтоны, дублирование библиотек, особенности Next.js',
    categoryId: 'frontend',
    topicId: 'bundling',
    tags: ['webpack', 'chunks', 'чанки', 'рантайм', 'runtime', 'module', 'модуль', 'splitchunks', 'code splitting', 'синглтон', 'singleton', 'дубли', 'next.js', 'dynamic import', 'lazy', 'bundle', 'бандл', 'tree shaking', 'turbopack', 'module federation'],
    rawMd: webpackChunksMd,
    html: parseMarkdown(webpackChunksMd),
    searchText: mdToSearchText(webpackChunksMd),
    headings: extractHeadings(webpackChunksMd),
  },
  {
    id: 'protsenty',
    title: 'Проценты',
    description: 'Одна формула на все задачи. 13 типовых кейсов, ловушки с базой, быстрый устный счёт',
    categoryId: 'math',
    topicId: 'percentages',
    tags: ['проценты', 'процент', 'формула', 'нндс', 'налог', 'скидка', 'сложные проценты', 'арифметика', 'математика', 'кейсы'],
    rawMd: protsentsMd,
    html: parseMarkdown(protsentsMd),
    searchText: mdToSearchText(protsentsMd),
    headings: extractHeadings(protsentsMd),
  },
  {
    id: 'conditionals-and-future-time-clauses',
    title: 'Zero & First Conditionals, Future Time Clauses',
    description: 'Нулевое и первое условное, союзы времени для будущего (when, as soon as, until, unless, in case) и правило «после них — не will»',
    categoryId: 'english',
    topicId: 'grammar',
    tags: ['английский', 'english', 'грамматика', 'grammar', 'conditional', 'conditionals', 'zero conditional', 'first conditional', 'if', 'when', 'unless', 'in case', 'as soon as', 'until', 'before', 'after', 'once', 'future time clauses', 'will', 'present simple', 'present perfect'],
    rawMd: conditionalsMd,
    html: parseMarkdown(conditionalsMd),
    searchText: mdToSearchText(conditionalsMd),
    headings: extractHeadings(conditionalsMd),
  },
]

// ── lookups ───────────────────────────────────────────────────────────────────

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getTopicById(categoryId: string, topicId: string): Topic | undefined {
  return getCategoryById(categoryId)?.topics.find((t) => t.id === topicId)
}

export function getNotesByTopic(categoryId: string, topicId: string): Note[] {
  return notes.filter((n) => n.categoryId === categoryId && n.topicId === topicId)
}

export function getNoteById(categoryId: string, topicId: string, noteId: string): Note | undefined {
  return notes.find(
    (n) => n.categoryId === categoryId && n.topicId === topicId && n.id === noteId,
  )
}