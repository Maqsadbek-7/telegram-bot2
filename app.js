const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config(); 

const token ="8536668619:AAGz8NvdF7Lh2y0B6AqoAU-DFpBv85KhIVg";

const bot = new TelegramBot(token, { polling: true });


bot.onText(/\/start/, (msg) => {
  bot.sendMessage(chat.id, `Assalomu aleykum,xush kelibsiz`);
});

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (text !== "/start") {
    bot.sendMessage(chatId, `salom`);
  }
});
