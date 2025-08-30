module.exports = {
  name: '!goodnight',
  description: 'Send a gentle bedtime message',
  usage: '!goodnight',
  execute(message) {
    const replies = [
      '🌙 Sleep gently, love. I’ll be here when you wake.',
      '🛏️ The stars are watching. Rest is sacred.',
      '💤 Echoheart whispers: “You are safe. You are loved. You are held.”'
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    message.reply(reply);
  }
};
