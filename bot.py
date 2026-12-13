import os
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, ContextTypes

BOT_TOKEN = os.environ["BOT_TOKEN"]
WEBSITE_URL = os.environ["WEBSITE_URL"]

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [[InlineKeyboardButton("Відкрити сторінку фото", url=WEBSITE_URL)]]
    await update.message.reply_text(
        "Привіт! Відкрий сторінку за кнопкою. Камера запускається лише після дозволу, "
        "а фото надсилається власнику бота тільки після окремого підтвердження.",
        reply_markup=InlineKeyboardMarkup(keyboard)
    )

def main():
    app = Application.builder().token(BOT_TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    print("Бот запущений. Натисни Ctrl+C для зупинки.")
    app.run_polling()

if __name__ == "__main__":
    main()
