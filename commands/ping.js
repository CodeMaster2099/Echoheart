const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Replies with Pong and shows bot latency!'),
    
    async execute(interaction) {
        try {
            const sent = await interaction.reply({ 
                content: 'Pinging...', 
                fetchReply: true 
            });
            
            const timeDiff = sent.createdTimestamp - interaction.createdTimestamp;
            const ping = Math.round(interaction.client.ws.ping);
            
            await interaction.editReply(
                `🏓 Pong!\n` +
                `📡 **Roundtrip latency:** ${timeDiff}ms\n` +
                `💓 **Websocket heartbeat:** ${ping}ms`
            );
        } catch (error) {
            console.error('Error executing ping command:', error);
            
            const errorMessage = 'There was an error while executing this command!';
            
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
