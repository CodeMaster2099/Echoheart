const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('hug')
    .setDescription('Send a warm virtual hug'),
  
  // Message command properties
  name: '!hug',
  description: 'Send a warm virtual hug',
  usage: '!hug',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    const hugs = [
      '🤗 A soft hug wraps around you.',
      '🧸 Echoheart offers a gentle embrace.',
      '💞 You are held in warmth and care.',
      '🌈 A hug from the heart—no distance too far.'
    ];
    const reply = hugs[Math.floor(Math.random() * hugs.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};
