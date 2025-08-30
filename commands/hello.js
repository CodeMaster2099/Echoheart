const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('hello')
        .setDescription('Greets the user with a friendly message!')
        .addStringOption(option =>
            option.setName('name')
                .setDescription('Your name (optional)')
                .setRequired(false)
        ),
    
    async execute(interaction) {
        try {
            const name = interaction.options.getString('name');
            const user = interaction.user;
            
            let greeting;
            if (name) {
                greeting = `👋 Hello there, ${name}! Nice to meet you!`;
            } else {
                greeting = `👋 Hello there, ${user.displayName || user.username}! How are you doing today?`;
            }
            
            await interaction.reply({
                content: greeting,
                ephemeral: false
            });
            
        } catch (error) {
            console.error('Error executing hello command:', error);
            
            const errorMessage = 'There was an error while executing this command!';
            
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
