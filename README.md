# AltTweaker — Official Releases & Public Catalog

Официальный публичный репозиторий релизов, криптографических манифестов (`version.json` + Ed25519 `version.json.sig`), интерактивного каталога действий и баг-трекера **AltTweaker** для Windows 10/11 x64.

## Ссылки

- **Скачать актуальный релиз (GitHub Releases)**: [Releases / Latest](https://github.com/alternosls/alttweaker-releases/releases/latest)
- **Интерактивный веб-каталог твиков и исправлений (GitHub Pages)**: https://alternosls.github.io/alttweaker-releases/
- **Резервная прямая загрузка (Cloudflare)**: https://alttweaker-download.alternosls.workers.dev/
- **Сообщить об ошибке / ложном срабатывании**: [GitHub Issues](https://github.com/alternosls/alttweaker-releases/issues/new/choose)
- **Telegram-канал и поддержка**: [@AltTweaker](https://t.me/AltTweaker)

## Публичная документация

- [Каталог твиков (RU)](docs/TWEAKS.md) · [Tweak Catalog (EN)](docs/TWEAKS.en.md)
- [Каталог исправлений (92 карточки, 186 шагов)](docs/REPAIRS.md)
- [Формат прозрачного журнала «Было → Стало» (JSONL)](docs/LOGGING.md)
- [Частые вопросы (SmartScreen, SHA-256, античиты, откат)](docs/FAQ.md)
- [История изменений (Changelog)](docs/CHANGELOG.md)

## Проверка подлинности

```powershell
Get-FileHash .\AltTweaker-1.3.29.exe -Algorithm SHA256
```

Все официальные обновления подписаны ключом Ed25519 (`version.json` + `version.json.sig` в корне ветки `main`). Встроенный обновлятор AltTweaker проверяет криптографическую подпись манифеста и SHA-256 собранного файла перед установкой.
