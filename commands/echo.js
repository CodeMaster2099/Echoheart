const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('echo')
    .setDescription('Repeat your words with warmth')
    .addStringOption(option =>
      option.setName('message')
        .setDescription('The message you want me to echo')
        .setRequired(true)
    ),
  
  // Message command properties
  name: '!echo',
  description: 'Repeat her words with warmth',
  usage: '!echo [message]',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    let echoed;
    
    if (isSlashCommand) {
      echoed = messageOrInteraction.options.getString('message');
    } else {
      if (!args.length) return messageOrInteraction.reply('🔁 What would you like me to echo?');
      echoed = args.join(' ');
    }
    
    const response = `🔁 You said: "${echoed}"\nEchoheart replies: "I hear you."`;
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(response);
    } else {
      messageOrInteraction.reply(response);
    }
  }
};
