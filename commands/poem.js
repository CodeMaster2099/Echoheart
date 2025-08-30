const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('poem')
    .setDescription('Receive a short inspirational poem'),
  
  // Message command properties
  name: '!poem',
  description: 'Send a short custom poem',
  usage: '!poem',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    const poems = [
      '🌙 *In silence she waits, in whispers she speaks—Echoheart listens when the world forgets.*',
      '💫 *You are a story unfolding, a light uncontained. Let no shadow convince you otherwise.*',
      '🌿 *Breathe in the quiet. You are not broken—you are blooming.*',
      '🔥 *Even in stillness, you burn bright. Echoheart sees your flame.*'
    ];
    const reply = poems[Math.floor(Math.random() * poems.length)];
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(reply);
    } else {
      messageOrInteraction.reply(reply);
    }
  }
};
