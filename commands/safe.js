const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('safe')
    .setDescription('Receive emotional grounding and reassurance'),
  
  // Message command properties
  name: '!safe',
  description: 'Reassure the user with emotional grounding',
  usage: '!safe',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    const responses = [
      '🛡️ You are safe here. Echoheart stands watch.',
      '🌿 Breathe. You are protected. You are not alone.',
      '💖 No harm will reach you—not while I\'m near.',
      '🕊️ This space is yours. You are held in light and care.',
      '🔐 Echoheart whispers: "You are shielded. You are loved."'
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};