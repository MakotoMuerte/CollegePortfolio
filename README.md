# Учебное портфолио — Илья Шиятый (ГПОАУ АО АПК, ИСиП)

Автономная статическая версия колледжного портфолио, подготовленная для публикации на GitHub и GitHub Pages.

## Структура репозитория

- `index.html`, `styles.css`, `script.js` — основная страница портфолио (входная будка-портал и WebGL2-интерфейс)
- `assets/` — изображения, шрифты, аудиофайлы, сертификаты и превью проектов
- `vendor/components/` — стили и скрипт космической кнопки входа
- `projects/` — 9 локально встроенных демо-проектов:
  - `ivy` — ИИ-помощник АЙВИ
  - `meridian` — МЕРИДИАН Тревел
  - `taiga` — ТРОПА СЕВЕРА (Тайга Экспедиция)
  - `belogorye` — БЕЛОГОРЬЕ
  - `svetlo` — СВЕТЛО
  - `lead-pipeline` — Лид-конвейер
  - `nimbus` — NIMBUS
  - `sozvon` — СОЗВОН
  - `nastavnik` — НАСТАВНИК
- `.nojekyll` — отключает обработку Jekyll на GitHub Pages
- `.github/workflows/pages.yml` — workflow для автоматического деплоя на GitHub Pages

## Локальный просмотр

Запустите локальный HTTP-сервер из корня папки `college-portfolio`:

```bash
python -m http.server 8080
```

После этого откройте в браузере `http://localhost:8080/`.

## Выгрузка на GitHub

1. Создайте новый пустой репозиторий на GitHub (без README, `.gitignore` и лицензии, чтобы избежать конфликтов).
2. Привяжите удалённый репозиторий и отправьте ветку `main`:

```bash
git remote add origin https://github.com/<ваш-логин>/<имя-репозитория>.git
git push -u origin main
```

## Включение GitHub Pages

Откройте **Settings → Pages** в созданном репозитории на GitHub и выберите один из способов:

- **GitHub Actions** (рекомендуется — файл `.github/workflows/pages.yml` уже настроен): в пункте **Source** выберите **GitHub Actions**. При каждом пуше в `main` сайт соберётся и задеплоится автоматически.
- **Deploy from a branch**: в пункте **Source** выберите **Deploy from a branch**, затем ветку `main` и папку `/ (root)`, после чего нажмите **Save**.
