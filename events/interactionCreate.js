module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        // Handle slash commands
        if (interaction.isChatInputCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);

            if (!command) {
                console.error(`❌ No command matching ${interaction.commandName} was found.`);
                return await interaction.reply({
                    content: 'Command not found!',
                    ephemeral: true
                });
            }

            try {
                console.log(`🔧 Executing command: ${interaction.commandName} by ${interaction.user.tag}`);
                await command.execute(interaction);
            } catch (error) {
                console.error('❌ Error executing command:', error);
                
                const errorMessage = 'There was an error while executing this command!';
                
                try {
                    if (interaction.replied || interaction.deferred) {
                        await interaction.followUp({ content: errorMessage, ephemeral: true });
                    } else {
                        await interaction.reply({ content: errorMessage, ephemeral: true });
                    }
                } catch (followUpError) {
                    console.error('❌ Failed to send error message:', followUpError);
                }
            }
        }
        
        // Handle other interaction types (buttons, select menus, etc.)
        else if (interaction.isButton()) {
            console.log(`🔘 Button interaction: ${interaction.customId} by ${interaction.user.tag}`);
            // Add button handling logic here if needed
        }
        
        else if (interaction.isStringSelectMenu()) {
            console.log(`📋 Select menu interaction: ${interaction.customId} by ${interaction.user.tag}`);
            // Add select menu handling logic here if needed
        }
    },
};
