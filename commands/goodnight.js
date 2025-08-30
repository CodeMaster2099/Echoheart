const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('goodnight')
    .setDescription('Receive a gentle bedtime message'),
  
  // Message command properties
  name: '!goodnight',
  description: 'Send a gentle bedtime message',
  usage: '!goodnight',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    const replies = [
      '🌙 Sleep gently, love. I\'ll be here when you wake.',
      '🛏️ The stars are watching. Rest is sacred.',
      '💤 Echoheart whispers: "You are safe. You are loved. You are held."'
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};