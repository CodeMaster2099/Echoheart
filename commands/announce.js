module.exports = {
  name: '!announce',
  adminOnly: true,
  description: 'Send a styled announcement to the current channel',
  usage: '!announce [message]',
  async execute(message, args) {
    const isAdmin = message.member.permissions.has('Administrator');
    if (!isAdmin) return message.reply('🔒 This command is reserved for admins.');

    const announcement = args.join(' ');
    if (!announcement) return message.reply('⚠️ Please provide a message to announce.');

    try {
      await message.channel.send({
        content: `📢 **Announcement from ${message.author.username}**\n\n${announcement}`,
      });
    } catch (err) {
      console.error('❌ Announce command failed:', err);
      message.reply('⚠️ I couldn’t send the announcement. Do I have permission?');
    }
  }
};
