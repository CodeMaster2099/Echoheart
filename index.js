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

// ✨ Express web server for uptime monitoring and dashboard
const app = express();
const PORT = 5000;
const path = require('path');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes for uptime monitoring
app.get('/ping', (req, res) => {
    res.json({
        status: 'pong',
        timestamp: new Date().toISOString()
    });
});

app.get('/api/status', (req, res) => {
    const botStatus = client.isReady() ? 'connected' : 'disconnected';
    res.json({
        bot_status: botStatus,
        uptime: process.uptime(),
        servers: client.guilds.cache.size || 0,
        users: client.users.cache.size || 0,
        commands: client.commands.size || 0
    });
});

// Bot configuration endpoints
app.post('/api/settings', async (req, res) => {
    try {
        const { status, activity, activityType } = req.body;
        
        if (client.isReady()) {
            // Update bot presence
            await client.user.setPresence({
                status: status,
                activities: activity ? [{
                    name: activity,
                    type: activityType || 2
                }] : []
            });
            
            console.log(`🎭 Bot presence updated: ${status} - ${activity}`);
            res.json({ success: true, message: 'Settings updated successfully' });
        } else {
            res.status(400).json({ success: false, message: 'Bot is not connected' });
        }
    } catch (error) {
        console.error('Failed to update bot settings:', error);
        res.status(500).json({ success: false, message: 'Failed to update settings' });
    }
});

app.post('/api/restart', (req, res) => {
    console.log('🔄 Bot restart requested via dashboard');
    res.json({ success: true, message: 'Restart initiated' });
    
    // Graceful restart after sending response
    setTimeout(() => {
        process.exit(0);
    }, 1000);
});

app.post('/api/clear-logs', (req, res) => {
    console.log('🧹 Logs cleared via dashboard');
    res.json({ success: true, message: 'Logs cleared' });
});

app.get('/api/test-connection', (req, res) => {
    const isConnected = client.isReady();
    const ping = client.ws.ping;
    
    res.json({
        success: isConnected,
        ping: ping,
        status: isConnected ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString()
    });
});

app.get('/api/export-data', (req, res) => {
    const exportData = {
        bot_info: {
            name: 'Echoheart',
            version: '1.0.0',
            uptime: process.uptime(),
            servers: client.guilds.cache.size || 0,
            users: client.users.cache.size || 0,
            commands: client.commands.size || 0
        },
        export_date: new Date().toISOString(),
        status: client.isReady() ? 'connected' : 'disconnected'
    };
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="echoheart-data.json"');
    res.json(exportData);
});

// Start web server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌐 Dashboard running on port ${PORT}`);
    console.log(`📡 Ping URL: http://localhost:${PORT}/ping`);
    console.log(`🎛️ Dashboard: http://localhost:${PORT}`);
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
