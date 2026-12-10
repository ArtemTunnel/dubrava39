# Dubrava39 — сайт столярной мастерской

> 🇷🇺 Русский | [🇬🇧 English below](#english)

Сайт-визитка для столярной мастерской [dubrava39.ru](https://dubrava39.ru) в Калининграде — премиальный редизайн в стиле темного музейного editorial (Walnut / Warm Cream / Amber Rim Light).

## Что реализовано

- **Интерактивная 3D-модель изделия (Three.js / WebGL):**
  - Процедурная точеная чаша из дуба с бесшовной текстурой годичных колец и волокон
  - Атмосферное освещение: янтарный контровой луч (rim light), теплый фронтальный свет и мягкий студийный рассеянный спот
  - Интерактивный наклон за курсором мыши на ПК и плавная автономная анимация парения на смартфонах
  - Глубокая оптимизация производительности: ограничение до 60 FPS, сшивание нормалей на шве замыкания геометрии, авто-пауза при скролле и переключении вкладок
- **Адаптивная верстка под все устройства:**
  - Динамический расчет пирамиды видимости камеры (Frustum): идеальное позиционирование на смартфонах (iPhone, Galaxy), планшетах (iPad Pro) и широкоформатных мониторах
- **Полноэкранная галерея (Lightbox):**
  - Поддержка тач-свайпов для перелистывания фото
  - Жесткая блокировка фонового скролла на iOS Safari и Android (`position: fixed`)
  - 100% глухой темный фон без просветов при скрытии панелей мобильного браузера
- **Форма обратной связи:**
  - Rate limiting (3 попытки / 10 мин с одного IP) + honeypot защита от спам-ботов
  - Отправка заявок через вебхук
- **SEO и микроразметка:**
  - Полная разметка Schema.org (`CarpentryBusiness`), Open Graph теги, адаптивные WebP изображения

## Стек

- **Frontend:** HTML5, CSS3 (Modern Flexbox/Grid, Custom Properties), Vanilla JavaScript
- **3D & Графика:** Three.js (WebGL, LatheGeometry, MeshStandardMaterial, CanvasTexture)
- **Backend:** PHP (валидация, rate limiting, cURL)

## Ссылка на сайт

[dubrava39.ru](https://dubrava39.ru)

---

<a name="english"></a>

# Dubrava39 — Woodworking Craft Website

Commercial website for a custom woodworking workshop in Kaliningrad — [dubrava39.ru](https://dubrava39.ru). Redesigned in a dark museum editorial style (Walnut / Warm Cream / Amber Rim Light).

## Features

- **Interactive 3D Craft Model (Three.js / WebGL):**
  - Lathe-turned oak bowl with procedural seamless wood grain and annual rings
  - Studio lighting: amber rim light, warm front fill, and atmospheric ambient spot
  - Smooth 60 FPS cap, normal seam welding, auto-pause on scroll/blur
  - Camera frustum math for responsive layouts across iPhone, Galaxy, iPad Pro, and desktop displays
- **Fullscreen Gallery (Lightbox):**
  - Touch swipe navigation
  - Bulletproof iOS/Android background scroll lock
  - Dynamic 100dvh viewport coverage without browser chrome gaps
- **Contact Form Backend:**
  - Rate limiting (3 requests per 10 min per IP) + honeypot anti-spam
  - Webhook delivery
- **SEO & Structured Data:**
  - Schema.org (`CarpentryBusiness`), Open Graph, WebP image optimization

## Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **3D & WebGL:** Three.js
- **Backend:** PHP

## Live

[dubrava39.ru](https://dubrava39.ru)
