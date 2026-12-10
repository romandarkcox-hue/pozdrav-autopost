# Автопостинг «Своими словами»

Каждый день в 9:00 по Москве GitHub Actions публикует «пост дня» сайта [pozdrav-tut.ru](https://pozdrav-tut.ru)
в Telegram-канал и сообщество ВКонтакте: картинка-открытка с поздравлением своими словами и ссылка на раздел сайта.

- `seo/autopost.py` — выбор поста (праздник, анонс праздника, именины, поздравление дня) и публикация.
- `seo/postcard.py` — картинка 1080×1350.
- `content/`, `data/imena.json`, `assets/` — тексты и иллюстрации сайта (копия, обновляется из проекта сайта).
- `data/autopost-state.json` — журнал: что и когда опубликовано, чтобы не было повторов.

Ключи хранятся в Settings → Secrets: `TELEGRAM_TOKEN`, `TELEGRAM_CHAT`, `OWNER_CHAT`, `VK_TOKEN`, `VK_GROUP_ID`, `VK_USER_TOKEN`.
