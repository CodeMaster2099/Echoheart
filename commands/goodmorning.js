module.exports = {
  name: '!goodmorning',
  description: 'Send a gentle morning message',
  usage: '!goodmorning',
  execute(message) {
    const greetings = [
      '🌞 Good morning, love. Today is yours to shape.',
      '☕ Rise gently. Echoheart is here with warmth.',
      '🌸 A new day begins. You are ready. You are radiant.',
      '🕊️ Morning light touches your soul—Echoheart smiles with you.'
    ];
    const reply = greetings[Math.floor(Math.random() * greetings.length)];
    message.reply(reply);
  }
};
