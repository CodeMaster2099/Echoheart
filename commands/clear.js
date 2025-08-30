const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Delete the last N messages in the channel')
    .addIntegerOption(option =>
      option.setName('amount')
        .setDescription('Number of messages to delete (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  
  // Message command properties
  name: '!clear',
  adminOnly: true,
  description: 'Delete the last N messages in the channel',
  usage: '!clear [number]',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let isAdmin;
    let count;
    let channel;
    
    if (isSlashCommand) {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      count = messageOrInteraction.options.getInteger('amount');
      channel = messageOrInteraction.channel;
    } else {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      count = parseInt(args[0]);
      channel = messageOrInteraction.channel;
    }
    
    if (!isAdmin) {
      const response = '🔒 This command is reserved for admins.';
      if (isSlashCommand) {
        return await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        return messageOrInteraction.reply(response);
      }
    }

    if (isNaN(count) || count < 1 || count > 100) {
      const response = '⚠️ Please provide a number between 1 and 100.';
      if (isSlashCommand) {
        return await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        return messageOrInteraction.reply(response);
      }
    }

    try {
      const fetched = await channel.messages.fetch({ limit: count });
      await channel.bulkDelete(fetched, true);
      
      const response = `🧹 Cleared ${fetched.size} messages.`;
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        channel.send(response).then(msg => {
          setTimeout(() => msg.delete(), 3000);
        });
      }
    } catch (err) {
      console.error('❌ Clear command failed:', err);
      const response = '⚠️ I couldn\'t clear messages. Do I have permission?';
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        messageOrInteraction.reply(response);
      }
    }
  }
};