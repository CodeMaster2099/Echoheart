const cron = require('node-cron');

module.exports = {
  name: '!admin',
  adminOnly: true,
  description: 'Run advanced admin commands',
  usage: '!admin [action] [args]',
  async execute(message, args) {
    const isAdmin = message.member?.permissions?.has('Administrator');
    if (!isAdmin) return message.reply('🔒 This command is reserved for admins.');

    const action = args[0];
    const target = message.mentions.members?.first();
    const channelMention = message.mentions.channels?.first();
    const rest = args.slice(1).join(' ');

    switch (action) {
      case 'mirror': {
        const source = message.channel;
        try {
          await message.guild.channels.create({
            name: `${source.name}-clone`,
            type: source.type,
            topic: source.topic,
            permissionOverwrites: source.permissionOverwrites.cache.map(po => ({
              id: po.id,
              allow: po.allow,
              deny: po.deny
            }))
          });
          message.reply(`🪞 Cloned channel: #${source.name}`);
        } catch (err) {
          console.error('❌ Mirror failed:', err);
          message.reply('⚠️ Could not mirror this channel.');
        }
        break;
      }

      case 'pulse': {
        const interval = args[1]; // e.g. '*/5 * * * *'
        const pulseMsg = args.slice(2).join(' ');
        if (!interval || !pulseMsg) return message.reply('⚠️ Provide a cron interval and message.');
        try {
          cron.schedule(interval, () => {
            message.channel.send(`🕰️ Echoheart pulse: ${pulseMsg}`);
          });
          message.reply(`🕰️ Pulse scheduled: "${pulseMsg}" every "${interval}"`);
        } catch (err) {
          console.error('❌ Pulse failed:', err);
          message.reply('⚠️ Invalid cron format.');
        }
        break;
      }

case 'bless': {
  const roleName = args.slice(1).join(' ').trim(); // supports multi-word roles
  if (!target || !roleName) return message.reply('⚠️ Mention a user and role name.');

  const role = message.guild.roles.cache.find(r => r.name.toLowerCase() === roleName.toLowerCase());
  if (!role) return message.reply(`⚠️ Role "${roleName}" not found. Check spelling and case.`);

  try {
    await target.roles.add(role);
    message.reply(`🎖️ ${target.user.username} has been blessed with the "${role.name}" role.`);
  } catch (err) {
    console.error('❌ Bless failed:', err);
    message.reply('⚠️ Could not bless the user. Do I have permission to manage roles?');
  }
  break;
}

      case 'veil': {
        if (!channelMention) return message.reply('⚠️ Mention a channel to veil.');
        try {
          await channelMention.permissionOverwrites.edit(message.guild.roles.everyone, {
            ViewChannel: false
          });
          message.reply(`🫥 Channel #${channelMention.name} is now veiled.`);
        } catch (err) {
          console.error('❌ Veil failed:', err);
          message.reply('⚠️ Could not veil the channel.');
        }
        break;
      }

      case 'lock': {
        try {
          await message.channel.permissionOverwrites.edit(message.guild.roles.everyone, {
            SendMessages: false
          });
          message.channel.send('🔒 This space is now silent.');
        } catch (err) {
          console.error('❌ Lock failed:', err);
          message.reply('⚠️ Could not lock the channel.');
        }
        break;
      }

      case 'unlock': {
        try {
          await message.channel.permissionOverwrites.edit(message.guild.roles.everyone, {
            SendMessages: true
          });
          message.channel.send('🔓 The silence has lifted.');
        } catch (err) {
          console.error('❌ Unlock failed:', err);
          message.reply('⚠️ Could not unlock the channel.');
        }
        break;
      }

      case 'rewrite': {
        const categoryName = args[1];
        const newName = args[2];
        const category = message.guild.channels.cache.find(c => c.name === categoryName && c.type === 4);
        if (!category || !newName) return message.reply('⚠️ Provide a valid category and new name.');
        try {
          await category.setName(newName);
          message.reply(`🧬 Category "${categoryName}" rewritten as "${newName}".`);
        } catch (err) {
          console.error('❌ Rewrite failed:', err);
          message.reply('⚠️ Could not rewrite the category.');
        }
        break;
      }

      default:
        message.reply('❓ Unknown admin action. Try: mirror, pulse, bless, veil, lock, unlock, rewrite');
    }
  }
};
