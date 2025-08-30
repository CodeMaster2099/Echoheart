const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('promise')
    .setDescription('Store a personal affirmation for safekeeping')
    .addStringOption(option =>
      option.setName('message')
        .setDescription('The affirmation or promise you want me to hold')
        .setRequired(true)
    ),
  
  // Message command properties
  name: '!promise',
  description: 'Store a personal affirmation',
  usage: '!promise [message]',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let entry;
    let username;
    
    if (isSlashCommand) {
      entry = messageOrInteraction.options.getString('message');
      username = messageOrInteraction.user.username;
    } else {
      if (!args.length) return messageOrInteraction.reply('💌 What promise should I hold?');
      entry = args.join(' ');
      username = messageOrInteraction.author.username;
    }

    const logPath = path.join(__dirname, '../promises.txt');
    const timestamp = new Date().toLocaleString();
    const saved = `[${timestamp}] ${username}: ${entry}\n`;

    fs.appendFileSync(logPath, saved);
    
    const response = '💌 Promise saved. I\'ll hold it close.';
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(response);
    } else {
      messageOrInteraction.reply(response);
    }
  }
};