const fs = require('fs');
const path = require('path');

module.exports = {
  name: '!recall',
  description: 'Retrieve saved journal entries',
  usage: '!recall',
  execute(message) {
    const logPath = path.join(__dirname, '../journal.txt');
    if (!fs.existsSync(logPath)) return message.reply('📭 No memories found yet.');

    const entries = fs.readFileSync(logPath, 'utf8').split('\n').filter(Boolean);
    const recent = entries.slice(-5).join('\n');
    message.reply(`📜 Echoheart recalls:\n${recent}`);
  }
};
