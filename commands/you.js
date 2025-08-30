const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('you')
    .setDescription('Receive a personal affirmation'),
  
  // Message command properties
  name: '!you',
  description: 'Send a personal affirmation',
  usage: '!you',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    const affirmations = [
      '💖 You are seen. You are valued. You are enough.',
      '🌟 The world is brighter because you’re in it.',
      '🫶 Echoheart whispers: “You matter more than you know.”',
      '🌸 You are not alone. You are loved. You are held.'
    ];
    const reply = affirmations[Math.floor(Math.random() * affirmations.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};
