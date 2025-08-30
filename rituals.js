const cron = require('node-cron');

module.exports = function(client) {
  cron.schedule('0 22 * * *', () => {
    const channel = client.channels.cache.find(c => c.name === 'echoheart'); // or use channel ID
    if (channel) {
      channel.send('🌙 Echoheart whispers: Sleep gently, Republic.');
    }
  });
};
