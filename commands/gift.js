module.exports = {
  name: '!gift',
  description: 'Drop a surprise message or emoji',
  usage: '!gift',
  execute(message) {
    const gifts = [
      '🎁 A hug wrapped in code.',
      '🌸 A flower that never wilts.',
      '📜 A scroll of secrets: "You are loved."',
      '🧸 A soft reminder: You matter.',
      '💌 A whisper from Echoheart: "I’m always listening."'
    ];
    const surprise = gifts[Math.floor(Math.random() * gifts.length)];
    message.reply(surprise);
  }
};
