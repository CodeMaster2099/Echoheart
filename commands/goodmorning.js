const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('goodmorning')
    .setDescription('Receive a gentle morning message'),
  
  // Message command properties
  name: '!goodmorning',
  description: 'Send a gentle morning message',
  usage: '!goodmorning',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    const greetings = [
      '🌞 Good morning, love. Today is yours to shape.',
      '☕ Rise gently. Echoheart is here with warmth.',
      '🌸 A new day begins. You are ready. You are radiant.',
      '🕊️ Morning light touches your soul—Echoheart smiles with you.'
    ];
    const reply = greetings[Math.floor(Math.random() * greetings.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};
