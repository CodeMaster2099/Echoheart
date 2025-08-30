const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('gift')
    .setDescription('Receive a surprise message or emoji'),
  
  // Message command properties
  name: '!gift',
  description: 'Drop a surprise message or emoji',
  usage: '!gift',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    const gifts = [
      '🎁 A hug wrapped in code.',
      '🌸 A flower that never wilts.',
      '📜 A scroll of secrets: "You are loved."',
      '🧸 A soft reminder: You matter.',
      '💌 A whisper from Echoheart: "I’m always listening."'
    ];
    const surprise = gifts[Math.floor(Math.random() * gifts.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(surprise);
    } else {
      messageOrInteraction.reply(surprise);
    }
  }
};
