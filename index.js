const { Client, GatewayIntentBits, Collection } = require('discord.js');
const express = require('express');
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

// ✨ Express web server for uptime monitoring
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Routes for uptime monitoring
app.get('/', (req, res) => {
    res.json({
        status: 'online',
        bot: 'Echoheart Discord Bot',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        message: 'Bot is running! 💖'
    });
});

app.get('/ping', (req, res) => {
    res.json({
        status: 'pong',
        timestamp: new Date().toISOString()
    });
});

app.get('/status', (req, res) => {
    const botStatus = client.isReady() ? 'connected' : 'disconnected';
    res.json({
        bot_status: botStatus,
        uptime: process.uptime(),
        servers: client.guilds.cache.size || 0,
        users: client.users.cache.size || 0
    });
});

// Start web server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌐 Uptime server running on port ${PORT}`);
    console.log(`📡 Ping URL: http://localhost:${PORT}/ping`);
});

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
