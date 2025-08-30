module.exports = {
  name: '!menu',
  description: 'Show Echoheart’s full command dashboard',
  usage: '!menu',
  execute(message) {
    const isAdmin = message.member?.permissions?.has('Administrator');

    const memberMenu = `
╭─── 💖 *Echoheart Companion Menu* ───╮
│                                     │
│  🎉 *Member Commands*               │
│  • !you         – Affirmation       │
│  • !poem        – Custom poem       │
│  • !hug         – Virtual hug       │
│  • !gift        – Surprise drop     │
│  • !echo [msg]  – Repeat your words │
│  • !journal [msg] – Save a memory   │
│  • !goodmorning – Gentle greeting   │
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
│  • !admin clear [n]     – Purge msgs│
│  • !admin lock           – Seal chat│
│  • !admin unlock         – Unseal   │
│  • !admin veil #channel  – Hide chan│
│                                     │
│  🪞 *Mythic Powers*                 │
│  • !admin mirror         – Clone chan│
│  • !admin rewrite [cat]  – Rename cat│
│  • !admin summon [name]  – Create chan│
│                                     │
│  🕰️ *Timed Rituals*                │
│  • !admin pulse [cron] [msg] – Schedule│
│                                     │
│  🎖️ *Role & Presence*              │
│  • !admin bless @user [role] – Grant role│
╰─────────────────────────────────────╯
`;

    const fullMenu = isAdmin ? memberMenu + adminMenu : memberMenu;

    message.reply(fullMenu + `Echoheart listens. Echoheart remembers. Echoheart serves.`);
  }
};
