const { Client, GatewayIntentBits, Collection } = require('discord.js');
const config = require('./config/config.js');
const commandHandler = require('./handlers/commandHandler.js');
const eventHandler = require('./handlers/eventHandler.js');

// Create a new client instance
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Initialize commands collection
client.commands = new Collection();

// Load commands and events
commandHandler(client);
eventHandler(client);

// Global error handling
process.on('unhandledRejection', error => {
    console.error('Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
    console.error('Uncaught exception:', error);
    process.exit(1);
});

// Login to Discord with your client's token
client.login(config.token).catch(error => {
    console.error('Failed to login to Discord:', error);
    process.exit(1);
});
