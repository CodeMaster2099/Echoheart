const { ActivityType } = require('discord.js');

module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`✅ Bot is ready! Logged in as ${client.user.tag}`);
        console.log(`🌐 Connected to ${client.guilds.cache.size} servers`);
        console.log(`👥 Serving ${client.users.cache.size} users`);
        
        // Set bot activity/status
        const activities = [
            { name: 'your commands', type: ActivityType.Listening },
            { name: 'Discord servers', type: ActivityType.Watching },
            { name: 'with Discord.js', type: ActivityType.Playing },
        ];
        
        let activityIndex = 0;
        
        // Set initial activity
        client.user.setActivity(activities[activityIndex]);
        
        // Rotate activities every 30 seconds
        setInterval(() => {
            activityIndex = (activityIndex + 1) % activities.length;
            client.user.setActivity(activities[activityIndex]);
        }, 30000);
        
        // Log some useful information
        console.log('📊 Bot Statistics:');
        console.log(`   • Guilds: ${client.guilds.cache.size}`);
        console.log(`   • Users: ${client.users.cache.size}`);
        console.log(`   • Commands: ${client.commands.size}`);
        console.log('🚀 Bot is fully operational!');
    },
};
