# Rhine Media — React Clone

Точна копія сайту https://rhine-media.com, зроблена на React (Vite) + React Router.

## Технології
- React 19 + Vite
- React Router DOM (маршрутизація між сторінками)
- Чистий CSS (CSS Custom Properties — точні кольори/шрифти/відступи зі зразка)
- Шрифти: Manrope (заголовки) + Inter (текст), Google Fonts

## Структура
```
src/
  components/   Navbar, Footer
  pages/        Home, Contact, Terms, PrivacyPolicy
  styles/       global.css — всі дизайн-токени (кольори, типографіка, відступи)
  hooks/        useScrollReveal — scroll-reveal анімації
```

## Запуск локально
```bash
npm install
npm run dev
```

## Збірка для продакшну
```bash
npm run build
```
Результат — у папці `dist/`. Саме її потрібно завантажити на хостинг.

## Деплой на безкоштовний хостинг

### Варіант 1 — Netlify Drop (найпростіший)
1. Виконайте `npm run build`.
2. Відкрийте https://app.netlify.com/drop
3. Перетягніть папку `dist` у вікно браузера.
4. Готово — отримаєте посилання типу `https://random-name.netlify.app`.

Файл `public/_redirects` вже налаштований для коректної роботи маршрутів
(`/contact`, `/terms`, `/privacy-policy`) на Netlify.

### Варіант 2 — Vercel
1. `npm i -g vercel`
2. У папці проєкту: `vercel --prod`
3. Слідуйте інструкціям CLI (Framework Preset: Vite).

### Варіант 3 — GitHub Pages
1. Запуште проєкт у репозиторій на GitHub.
2. Встановіть `gh-pages`: `npm i -D gh-pages`
3. У `package.json` додайте `"deploy": "vite build && gh-pages -d dist"`
4. Виконайте `npm run deploy`.

## Сторінки
- `/` — головна (Hero, Verticals, Traffic Sources, Partners, Why Us, CTA)
- `/contact` — контакти (форма, FAQ-акордеон)
- `/terms` — Terms of Service
- `/privacy-policy` — Privacy Policy
