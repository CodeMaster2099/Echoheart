const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Temporarily mute a member for 10 minutes')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to mute')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  
  // Message command properties
  name: '!mute',
  adminOnly: true,
  description: 'Temporarily mute a member',
  usage: '!mute @user',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let isAdmin;
    let target;
    
    if (isSlashCommand) {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      target = messageOrInteraction.options.getMember('user');
    } else {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      target = messageOrInteraction.mentions.members.first();
    }
    
    if (!isAdmin) {
      const response = '🔒 This command is reserved for admins.';
      if (isSlashCommand) {
        return await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        return messageOrInteraction.reply(response);
      }
    }

    if (!target) {
      const response = '⚠️ Please mention a user to mute.';
      if (isSlashCommand) {
        return await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        return messageOrInteraction.reply(response);
      }
    }

    try {
      await target.timeout(10 * 60 * 1000); // 10 minutes
      const response = `🔇 ${target.user.username} has been muted for 10 minutes.`;
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: response, ephemeral: true });
        await messageOrInteraction.channel.send(response);
      } else {
        messageOrInteraction.channel.send(response);
      }
    } catch (err) {
      console.error('❌ Mute command failed:', err);
      const response = '⚠️ I couldn\'t mute that user. Do I have permission?';
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        messageOrInteraction.reply(response);
      }
    }
  }
};