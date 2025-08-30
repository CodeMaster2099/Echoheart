const fs = require('fs');
const path = require('path');

module.exports = (client) => {
    const eventsPath = path.join(__dirname, '../events');
    
    // Check if events directory exists
    if (!fs.existsSync(eventsPath)) {
        console.error('❌ Events directory not found!');
        return;
    }
    
    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    console.log('📂 Loading events...');
    let eventCount = 0;
    
    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);
        
        try {
            const event = require(filePath);
            
            // Validate event structure
            if (!event.name || !event.execute) {
                console.warn(`⚠️  Event ${file} is missing required name or execute function`);
                continue;
            }
            
            // Register the event
            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args));
            } else {
                client.on(event.name, (...args) => event.execute(...args));
            }
            
            console.log(`✅ Loaded event: ${event.name}`);
            eventCount++;
            
        } catch (error) {
            console.error(`❌ Error loading event ${file}:`, error);
        }
    }
    
    console.log(`📊 Loaded ${eventCount} events total`);
};
