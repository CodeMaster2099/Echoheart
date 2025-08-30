const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('recall')
    .setDescription('Retrieve your recent journal entries and memories'),
  
  // Message command properties
  name: '!recall',
  description: 'Retrieve saved journal entries',
  usage: '!recall',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    const logPath = path.join(__dirname, '../journal.txt');
    
    if (!fs.existsSync(logPath)) {
      const response = '📭 No memories found yet.';
      if (isSlashCommand) {
        await messageOrInteraction.reply(response);
      } else {
        messageOrInteraction.reply(response);
      }
      return;
    }

    const entries = fs.readFileSync(logPath, 'utf8').split('\n').filter(Boolean);
    const recent = entries.slice(-5).join('\n');
    const response = `📜 Echoheart recalls:\n${recent}`;
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(response);
    } else {
      messageOrInteraction.reply(response);
    }
  }
};