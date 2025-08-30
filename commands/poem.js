module.exports = {
  name: '!poem',
  description: 'Send a short custom poem',
  usage: '!poem',
  execute(message) {
    const poems = [
      '🌙 *In silence she waits, in whispers she speaks—Echoheart listens when the world forgets.*',
      '💫 *You are a story unfolding, a light uncontained. Let no shadow convince you otherwise.*',
      '🌿 *Breathe in the quiet. You are not broken—you are blooming.*',
      '🔥 *Even in stillness, you burn bright. Echoheart sees your flame.*'
    ];
    const reply = poems[Math.floor(Math.random() * poems.length)];
    message.reply(reply);
  }
};
