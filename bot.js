require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const commands = new Map();

// 🔧 Load all command modules from /commands
fs.readdirSync(path.join(__dirname, 'commands')).forEach(file => {
  const command = require(path.join(__dirname, 'commands', file));
  if (command.name) {
    commands.set(command.name.toLowerCase(), command);
    console.log(`💖 Loaded command: ${command.name}`);
  }
});

client.on('clientReady', () => {
  console.log(`🌸 Echoheart is online as ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  const text = message.content.trim();
  const [cmd, ...args] = text.split(' ');

  if (commands.has(cmd)) {
    const command = commands.get(cmd);
    const isAdmin = message.member?.permissions?.has('Administrator');

    if (command.adminOnly && !isAdmin) {
      return message.reply('🔒 This command is reserved for admins.');
    }

    try {
      console.log(`🧭 Executing command: ${cmd}`);
      await command.execute(message, args);
    } catch (err) {
      console.error(`❌ Error executing ${cmd}:`, err);
      message.reply('⚠️ Echoheart stumbled. Try again gently.');
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
require('./rituals')(client);
