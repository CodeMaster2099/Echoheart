module.exports = {
  name: '!clear',
  adminOnly: true,
  description: 'Delete the last N messages in the channel',
  usage: '!clear [number]',
  async execute(message, args) {
    const isAdmin = message.member.permissions.has('Administrator');
    if (!isAdmin) return message.reply('🔒 This command is reserved for admins.');

    const count = parseInt(args[0]);
    if (isNaN(count) || count < 1 || count > 100) {
      return message.reply('⚠️ Please provide a number between 1 and 100.');
    }

    try {
      const fetched = await message.channel.messages.fetch({ limit: count });
      await message.channel.bulkDelete(fetched, true);
      message.channel.send(`🧹 Cleared ${fetched.size} messages.`).then(msg => {
        setTimeout(() => msg.delete(), 3000);
      });
    } catch (err) {
      console.error('❌ Clear command failed:', err);
      message.reply('⚠️ I couldn’t clear messages. Do I have permission?');
    }
  }
};
