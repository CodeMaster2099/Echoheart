module.exports = {
  name: '!mute',
  adminOnly: true,
  description: 'Temporarily mute a member',
  usage: '!mute @user',
  async execute(message, args) {
    const isAdmin = message.member.permissions.has('Administrator');
    if (!isAdmin) return message.reply('🔒 This command is reserved for admins.');

    const target = message.mentions.members.first();
    if (!target) return message.reply('⚠️ Please mention a user to mute.');

    try {
      await target.timeout(10 * 60 * 1000); // 10 minutes
      message.channel.send(`🔇 ${target.user.username} has been muted for 10 minutes.`);
    } catch (err) {
      console.error('❌ Mute command failed:', err);
      message.reply('⚠️ I couldn’t mute that user. Do I have permission?');
    }
  }
};
