module.exports = {
  name: '!echo',
  description: 'Repeat her words with warmth',
  usage: '!echo [message]',
  execute(message, args) {
    if (!args.length) return message.reply('🔁 What would you like me to echo?');
    const echoed = args.join(' ');
    message.reply(`🔁 You said: "${echoed}"\nEchoheart replies: "I hear you."`);
  }
};
