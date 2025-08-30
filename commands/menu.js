const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  // Slash command data
  data: new SlashCommandBuilder()
    .setName('menu')
    .setDescription('Show Echoheart\'s full command dashboard'),
  
  // Message command properties
  name: '!menu',
  description: 'Show Echoheart\'s full command dashboard',
  usage: '!menu',
  
  async execute(messageOrInteraction, args) {
    // Handle both slash commands and message commands
    const isSlashCommand = messageOrInteraction.isChatInputCommand && messageOrInteraction.isChatInputCommand();
    
    let isAdmin;
    if (isSlashCommand) {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
    } else {
      isAdmin = messageOrInteraction.member?.permissions?.has('Administrator');
    }

    const memberMenu = `
╭─── 💖 *Echoheart Companion Menu* ───╮
│                                     │
│  🎉 *Member Commands*               │
│  • /you or !you     – Affirmation   │
│  • /poem or !poem   – Custom poem   │
│  • /hug or !hug     – Virtual hug   │
│  • /gift or !gift   – Surprise drop │
│  • /echo or !echo   – Repeat words  │
│  • /journal or !journal – Save memory│
│  • /goodmorning or !goodmorning     │
│                                     │
│  🧠 *Coming Soon*                   │
│  • !memory      – Recall a moment   │
│  • !safe        – Emotional anchor  │
│  • !promise     – Store affirmations│
╰─────────────────────────────────────╯
`;

    const adminMenu = `
╭─── 🛠️ *Echoheart Admin Console* ───╮
│                                     │
│  🔧 *Server Control*                │
│  • /clear or !clear [n] – Purge msgs│
│  • /announce – Send announcements   │
│  • !admin lock          – Seal chat │
│  • !admin unlock        – Unseal    │
│  • !admin veil #channel – Hide chan │
│                                     │
│  🪞 *Mythic Powers*                 │
│  • !admin mirror        – Clone chan│
│  • !admin rewrite [cat] – Rename cat│
│  • !admin summon [name] – Create chan│
│                                     │
│  🕰️ *Timed Rituals*                │
│  • !admin pulse [cron] [msg] – Schedule│
│                                     │
│  🎖️ *Role & Presence*              │
│  • !admin bless @user [role] – Grant role│
╰─────────────────────────────────────╯
`;

    const fullMenu = isAdmin ? memberMenu + adminMenu : memberMenu;
    const response = fullMenu + `Echoheart listens. Echoheart remembers. Echoheart serves.`;
    
    if (isSlashCommand) {
      await messageOrInteraction.reply(response);
    } else {
      messageOrInteraction.reply(response);
    }
  }
};