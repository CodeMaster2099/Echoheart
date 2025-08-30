module.exports = {
  name: '!you',
  description: 'Send a personal affirmation',
  usage: '!you',
  execute(message) {
    const affirmations = [
      '💖 You are seen. You are valued. You are enough.',
      '🌟 The world is brighter because you’re in it.',
      '🫶 Echoheart whispers: “You matter more than you know.”',
      '🌸 You are not alone. You are loved. You are held.'
    ];
    const reply = affirmations[Math.floor(Math.random() * affirmations.length)];
    message.reply(reply);
  }
};
