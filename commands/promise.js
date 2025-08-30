const fs = require('fs');
const path = require('path');

module.exports = {
  name: '!promise',
  description: 'Store a personal affirmation',
  usage: '!promise [message]',
  execute(message, args) {
    if (!args.length) return message.reply('💌 What promise should I hold?');

    const entry = args.join(' ');
    const logPath = path.join(__dirname, '../journal.txt');
    const timestamp = new Date().toLocaleString();
    const saved = `[${timestamp}] ${message.author.username}: ${entry}\n`;

    fs.appendFileSync(logPath, saved);
    message.reply('💌 Promise saved. I’ll hold it close.');
  }
};
