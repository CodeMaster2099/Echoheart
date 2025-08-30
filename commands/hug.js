module.exports = {
  name: '!hug',
  description: 'Send a warm virtual hug',
  usage: '!hug',
  execute(message) {
    const hugs = [
      '🤗 A soft hug wraps around you.',
      '🧸 Echoheart offers a gentle embrace.',
      '💞 You are held in warmth and care.',
      '🌈 A hug from the heart—no distance too far.'
    ];
    const reply = hugs[Math.floor(Math.random() * hugs.length)];
    message.reply(reply);
  }
};
