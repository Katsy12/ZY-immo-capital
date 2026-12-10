# Сайт ZY IMMO (EN / RU / DE)

Статический многоязычный сайт. Без фреймворков и внешних зависимостей: нужен только Node.js 18+.
Результат сборки: обычные HTML-файлы, которые работают на любом хостинге (cPanel/Apache, Nginx, Netlify, Vercel, Cloudflare Pages).

## Быстрый старт

```bash
node build.js            # production-сборка в dist/
node build.js --preview  # версия с относительными ссылками в preview/ (открывается локально)
npx serve dist           # или любой статический сервер, чтобы посмотреть dist/
```

## Где что менять

| Что | Файл |
|---|---|
| Домен, email, телефон, Telegram, адрес, номер HE, форма, аналитика, фото | `src/config.js` |
| Все тексты на английском | `src/content/en.js` |
| Все тексты на русском | `src/content/ru.js` |
| Все тексты на немецком | `src/content/de.js` |
| Дизайн (цвета, шрифты, отступы) | `src/assets/css/site.css` |
| Меню, формы, cookie-баннер | `src/assets/js/site.js` |
| Шаблоны страниц | `src/templates/index.js` |

Все три языковых файла имеют одинаковую структуру. Если в одном языке что-то добавить, а в другом забыть, сборка остановится и покажет, чего не хватает.
Пустые поля в `config.js` на сайте просто не показываются, вымышленные данные никогда не выводятся.

## Структура URL

- `/en/`, `/ru/`, `/de/` и одинаковые адреса страниц во всех языках (`/ru/services/company-formation/` и т. д.)
- `/` определяет язык: сохранённый выбор посетителя, затем язык браузера, иначе английский
- hreflang, canonical, Open Graph, JSON-LD (Organization, Service, FAQPage, Article, BreadcrumbList), `sitemap.xml`, `robots.txt` генерируются автоматически

## Формы

По умолчанию `formEndpoint: ''`. Тогда сайт честно сообщает, что онлайн-отправка не подключена, и предлагает открыть готовое письмо на info@zyimmo.com. Ничего не имитируется.

Чтобы включить отправку, выберите один вариант:

1. **PHP-хостинг (cPanel):** заполните настройки в `server/contact.php`, в `config.js` укажите `formEndpoint: '/api/contact.php'`, пересоберите. Файл попадёт в `dist/api/`.
2. **Сервис форм** (Formspree, Getform и т. п.): укажите URL сервиса в `formEndpoint`. Отправляется JSON.

Защита от спама: скрытое поле-ловушка, минимальное время заполнения, лимит запросов по IP (PHP). Опционально Cloudflare Turnstile: `turnstileSiteKey` в `config.js` и секретный ключ в `contact.php`.
Формы не принимают файлы и прямо просят не присылать паспорта и финансовые данные.

## Cookie и аналитика

Аналитика не подключена. Если указать `plausibleDomain` или `googleAnalyticsId` в `config.js`, автоматически появится баннер согласия, а скрипт аналитики загрузится только после согласия. Шрифты размещены на своём сервере (без Google Fonts), это важно для посетителей из Германии.

## Фотографии

Сейчас вместо фото используются собственные линейные иллюстрации (арка с видом на Лимассол). Чтобы поставить фото:
положите лицензированный файл в `src/assets/img/photos/` и укажите имя в `config.js → photos` (например, `hero: 'limassol.jpg'`). Рекомендуется JPG/WebP, ширина около 1600 px, вес до 300 KB.

## Публикация

**Apache / cPanel:** загрузите содержимое `dist/` в `public_html/`. Файл `.htaccess` уже включён (HTTPS, 404, кэш, заголовки безопасности). Проверьте в нём домен (`zyimmo.com` без www).

**Nginx:**
```nginx
root /var/www/zyimmo/dist;
index index.html;
error_page 404 /404.html;
location / { try_files $uri $uri/ =404; }
location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
```

**Netlify / Cloudflare Pages / Vercel:** команда сборки `node build.js`, папка публикации `dist`.

После запуска: добавьте `https://zyimmo.com/sitemap.xml` в Google Search Console и Bing Webmaster Tools.
