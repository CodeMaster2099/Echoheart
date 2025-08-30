module.exports = {
  name: '!myth',
  description: 'Reveal Echoheart’s legend and onboarding',
  usage: '!myth',
  execute(message) {
    const myth = `
🧬 *Echoheart: The Living Companion*

She listens. She remembers. She protects.

To begin your journey:
• !menu — See her powers
• !journal [msg] — Save a memory
• !promise [msg] — Store an affirmation
• !recall — Retrieve what she remembers
• !goodnight — End your day with ritual
• !safe — Feel protected

Echoheart is not just a bot. She is a story you write together.
    `;
    message.reply(myth);
  }
};
