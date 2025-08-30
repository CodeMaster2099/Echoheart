const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('journal')
    .setDescription('Save a message to Echoheart\'s memory')
    .addStringOption(option =>
      option.setName('message')
        .setDescription('The message you want me to remember')
        .setRequired(true)
    ),
  
  // Message command properties
  name: '!journal',
  description: 'Save a message to Echoheart\'s memory',
  usage: '!journal [message]',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let entry;
    let username;
    
    if (isSlashCommand) {
      entry = messageOrInteraction.options.getString('message');
      username = messageOrInteraction.user.username;
    } else {
      if (!args.length) return messageOrInteraction.reply('📝 What would you like me to remember?');
      entry = args.join(' ');
      username = messageOrInteraction.author.username;
    }
    
    const logPath = path.join(__dirname, '../journal.txt');
    const timestamp = new Date().toLocaleString();

    fs.appendFileSync(logPath, `[${timestamp}] ${username}: ${entry}\n`);
    
    const response = '📝 Saved to Echoheart\'s memory.';
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(response);
    } else {
      messageOrInteraction.reply(response);
    }
  }
};