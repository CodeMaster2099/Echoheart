const fs = require('fs');
const path = require('path');

module.exports = (client) => {
    const commandsPath = path.join(__dirname, '../commands');
    
    // Check if commands directory exists
    if (!fs.existsSync(commandsPath)) {
        console.error('❌ Commands directory not found!');
        return;
    }
    
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    console.log('📂 Loading commands...');
    
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        
        try {
            const command = require(filePath);
            
            // Validate command structure
            if (!command.data || !command.execute) {
                console.warn(`⚠️  Command ${file} is missing required data or execute function`);
                continue;
            }
            
            // Set a new item in the Collection with the key as the command name and the value as the exported module
            client.commands.set(command.data.name, command);
            console.log(`✅ Loaded command: ${command.data.name}`);
            
        } catch (error) {
            console.error(`❌ Error loading command ${file}:`, error);
        }
    }
    
    console.log(`📊 Loaded ${client.commands.size} commands total`);
};
