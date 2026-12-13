# Telegram-бот із фото лише за згодою

## Що потрібно
- GitHub-акаунт і Vercel
- Python 3.10+
- Токен бота від @BotFather

## 1. Опублікуй сайт на Vercel
1. Завантаж файли цього проєкту в новий GitHub-репозиторій.
2. У Vercel натисни **Add New → Project** і імпортуй репозиторій.
3. У Vercel → Project → Settings → Environment Variables додай:
   - `BOT_TOKEN` — токен від BotFather
   - `OWNER_CHAT_ID` — твій числовий Telegram chat ID
4. Зроби Deploy. Скопіюй адресу сайту, наприклад `https://назва.vercel.app`.

## 2. Дізнайся свій chat ID
1. Напиши своєму боту `/start`.
2. Тимчасово запусти цей невеликий скрипт або скористайся надійним способом перегляду `getUpdates` для власного бота.
3. Число `message.chat.id` для твого особистого чату — це `OWNER_CHAT_ID`.
4. Не публікуй токен і не надсилай його нікому.

## 3. Запусти Telegram-бота
У терміналі в папці проєкту:
```bash
python -m venv .venv
# Windows:
.venv\\Scripts\\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
```
Задай змінні середовища `BOT_TOKEN` і `WEBSITE_URL`, де `WEBSITE_URL` — адреса Vercel.
Потім:
```bash
python bot.py
```
Поки цей процес працює, бот відповідатиме на `/start`.

## Важливо
- Сайт використовує камеру тільки після натискання кнопки та дозволу браузера.
- Фото спершу показується людині для перегляду; перед надсиланням потрібна окрема позначка згоди й натискання кнопки.
- `BOT_TOKEN` зберігай лише в Environment Variables Vercel або локальному середовищі. Не додавай його до GitHub.
- Сторінка камери працює через HTTPS (Vercel надає HTTPS).
