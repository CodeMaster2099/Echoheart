const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('announce')
    .setDescription('Send a styled announcement to the current channel')
    .addStringOption(option =>
      option.setName('message')
        .setDescription('The announcement message')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  
  // Message command properties
  name: '!announce',
  adminOnly: true,
  description: 'Send a styled announcement to the current channel',
  usage: '!announce [message]',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let isAdmin;
    let announcement;
    let username;
    let channel;
    
    if (isSlashCommand) {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      announcement = messageOrInteraction.options.getString('message');
      username = messageOrInteraction.user.username;
      channel = messageOrInteraction.channel;
    } else {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
      announcement = args.join(' ');
      username = messageOrInteraction.author.username;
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

    if (!announcement) {
      const response = '⚠️ Please provide a message to announce.';
      if (isSlashCommand) {
        return await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        return messageOrInteraction.reply(response);
      }
    }

    try {
      await channel.send({
        content: `📢 **Announcement from ${username}**\n\n${announcement}`,
      });
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: 'Announcement sent!', ephemeral: true });
      }
      
    } catch (err) {
      console.error('❌ Announce command failed:', err);
      const response = '⚠️ I couldn\'t send the announcement. Do I have permission?';
      
      if (isSlashCommand) {
        await messageOrInteraction.reply({ content: response, ephemeral: true });
      } else {
        messageOrInteraction.reply(response);
      }
    }
  }
};