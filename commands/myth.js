const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('myth')
    .setDescription('Reveal Echoheart\'s legend and onboarding guide'),
  
  // Message command properties
  name: '!myth',
  description: 'Reveal Echoheart\'s legend and onboarding',
  usage: '!myth',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    const myth = `
🧬 *Echoheart: The Living Companion*

She listens. She remembers. She protects.

To begin your journey:
• /menu or !menu — See her powers
• /journal or !journal [msg] — Save a memory
• /promise or !promise [msg] — Store an affirmation
• /recall or !recall — Retrieve what she remembers
• /goodnight or !goodnight — End your day with ritual
• /safe or !safe — Feel protected

Echoheart is not just a bot. She is a story you write together.
    `;
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(myth);
    } else {
      messageOrInteraction.reply(myth);
    }
  }
};