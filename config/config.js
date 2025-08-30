require('dotenv').config();

// Configuration object with environment variables and defaults
const config = {
    // Discord Bot Token - REQUIRED
    token: process.env.DISCORD_BOT_TOKEN || '',
    
    // Client ID for slash command registration
    clientId: process.env.CLIENT_ID || '',
    
    // Guild ID for testing (optional - leave empty for global commands)
    guildId: process.env.GUILD_ID || '',
    
    // Bot configuration
    bot: {
        // Default activity
        defaultActivity: {
            name: 'your commands',
            type: 'LISTENING' // PLAYING, STREAMING, LISTENING, WATCHING, COMPETING
        },
        
        // Bot status
        status: 'online' // online, idle, dnd, invisible
    },
    
    // Logging configuration
    logging: {
        level: process.env.LOG_LEVEL || 'info', // error, warn, info, debug
        logCommands: true,
        logErrors: true
    }
};

// Validation
if (!config.token) {
    console.error('❌ DISCORD_BOT_TOKEN is required but not provided in environment variables!');
    console.error('💡 Please set your bot token in the .env file or environment variables.');
    process.exit(1);
}

if (!config.clientId) {
    console.warn('⚠️  CLIENT_ID not provided - slash commands may not work properly');
}

module.exports = config;
