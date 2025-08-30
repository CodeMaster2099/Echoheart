# Echoheart Discord Bot - Hosting Setup Guide

## Bot Description
**Echoheart** is an emotional support Discord bot with 18 commands, a web dashboard, and built-in uptime monitoring. It's designed to provide comfort, affirmations, and positive interactions in Discord servers.

## Features
- 18 emotional support commands (hugs, poems, affirmations, etc.)
- Web dashboard for monitoring and configuration
- Both slash commands (/command) and message commands (!command)
- Built-in uptime monitoring endpoints
- Admin moderation tools
- Journal system for users

## System Requirements
- **Node.js**: v16.11.0 or higher
- **Memory**: 512MB RAM minimum
- **Storage**: ~50MB for bot files
- **Network**: Port 5000 for web dashboard
- **OS**: Linux/Windows/macOS

## Installation Instructions

### 1. Download Files
You'll need these files from the bot:
```
├── index.js (main bot file)
├── bot.js (alternative entry point)
├── commands/ (18 command files)
├── events/ (3 event handlers)
├── handlers/ (command & event loaders)
├── config/ (configuration)
├── public/ (web dashboard files)
├── journal.txt (user data storage)
└── rituals.js (morning/night routines)
```

### 2. Install Dependencies
```bash
npm install discord.js@^14.22.1 dotenv@^17.2.1 express@^5.1.0 node-cron@^4.2.1
```

### 3. Environment Setup
Create a `.env` file with:
```
DISCORD_BOT_TOKEN=your_actual_bot_token_here
CLIENT_ID=your_bot_client_id (optional)
GUILD_ID=your_test_server_id (optional)
LOG_LEVEL=info
```

### 4. Discord Bot Setup
1. Go to https://discord.com/developers/applications
2. Create new application named "Echoheart"
3. Go to "Bot" section
4. Create bot and copy token to `.env` file
5. Enable these intents:
   - Message Content Intent ✅
   - Server Members Intent ✅
   - Presence Intent ✅

### 5. Bot Permissions
Invite bot with these permissions:
- Send Messages
- Use Slash Commands
- Manage Messages (for admin commands)
- Timeout Members (for mute command)
- Read Message History
- Add Reactions

### 6. Start the Bot
```bash
node index.js
```

## Web Dashboard
- Access at: `http://localhost:5000`
- Shows bot statistics and status
- Allows configuration changes
- Uptime monitoring endpoint at `/ping`

## Commands Available
**Member Commands:**
- `/you` - Personal affirmations
- `/poem` - Inspirational poems  
- `/hug` - Virtual hugs
- `/gift` - Surprise messages
- `/echo` - Repeat messages
- `/journal` - Save memories
- `/hello` - Greeting
- `/ping` - Bot latency
- `/goodmorning` - Morning routine
- `/goodnight` - Night routine
- `/menu` - Command list
- `/promise` - Daily promises
- `/myth` - Mythology facts
- `/safe` - Safety affirmations
- `/recall` - Memory recall

**Admin Commands:**
- `/announce` - Send announcements
- `/clear` - Delete messages  
- `/mute` - Timeout users

## Resource Usage
- **CPU**: Low (event-driven)
- **RAM**: ~100-200MB during operation
- **Bandwidth**: Minimal (text-based commands)
- **Storage**: Journal file grows with user data

## Troubleshooting
1. **Bot offline**: Check token in .env file
2. **Commands not working**: Verify bot permissions
3. **Dashboard not loading**: Check port 5000 availability
4. **Slash commands missing**: Add CLIENT_ID to .env

## Security Notes
- Keep bot token private and secure
- Review all code before hosting
- Bot only reads/sends text messages
- No file uploads or external API calls
- Journal data stored locally in text file

## Support
- Bot is community-maintained
- Open source and safe to review
- Well-commented code for easy modification

---
**Bot Creator:** IsahDavies (Discord Community)  
**Bot Type:** Emotional Support & Utility  
**Last Updated:** August 2025