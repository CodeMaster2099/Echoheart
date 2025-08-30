const fs = require('fs');
const path = require('path');

module.exports = {
    name: 'messageCreate',
    async execute(message) {
        // Ignore bot messages
        if (message.author.bot) return;

        const text = message.content.trim();
        const [cmd, ...args] = text.split(' ');

        // Only process messages that start with !
        if (!cmd.startsWith('!')) return;

        // Load message commands from the commands directory
        const commandsPath = path.join(__dirname, '../commands');
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
        
        for (const file of commandFiles) {
            try {
                const commandModule = require(path.join(commandsPath, file));
                
                // Check if this is a message command (has name property starting with !)
                if (commandModule.name && commandModule.name.toLowerCase() === cmd.toLowerCase()) {
                    const isAdmin = message.member?.permissions?.has('Administrator');

                    // Check admin permissions if required
                    if (commandModule.adminOnly && !isAdmin) {
                        return message.reply('🔒 This command is reserved for admins.');
                    }

                    try {
                        console.log(`🧭 Executing message command: ${cmd} by ${message.author.tag}`);
                        await commandModule.execute(message, args);
                        return; // Command found and executed
                    } catch (error) {
                        console.error(`❌ Error executing message command ${cmd}:`, error);
                        message.reply('⚠️ Echoheart stumbled. Try again gently.');
                        return;
                    }
                }
            } catch (error) {
                console.error(`❌ Error loading command ${file}:`, error);
            }
        }
    },
};