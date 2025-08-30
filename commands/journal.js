const fs = require('fs');
const path = require('path');

module.exports = {
  name: '!journal',
  description: 'Save a message to Echoheart’s memory',
  usage: '!journal [message]',
  execute(message, args) {
    if (!args.length) return message.reply('📝 What would you like me to remember?');
    const entry = args.join(' ');
    const logPath = path.join(__dirname, '../journal.txt');
    const timestamp = new Date().toLocaleString();

    fs.appendFileSync(logPath, `[${timestamp}] ${message.author.username}: ${entry}\n`);
    message.reply('📝 Saved to Echoheart’s memory.');
  }
};
