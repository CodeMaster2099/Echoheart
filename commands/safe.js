module.exports = {
  name: '!safe',
  description: 'Reassure the user with emotional grounding',
  usage: '!safe',
  execute(message) {
    const responses = [
      '🛡️ You are safe here. Echoheart stands watch.',
      '🌿 Breathe. You are protected. You are not alone.',
      '💖 No harm will reach you—not while I’m near.',
      '🕊️ This space is yours. You are held in light and care.',
      '🔐 Echoheart whispers: “You are shielded. You are loved.”'
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    message.reply(reply);
  }
};
