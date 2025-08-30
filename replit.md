# Discord Bot Project

## Overview

This is a Discord bot built with Discord.js v14, designed with a modular architecture for easy command and event management. The bot supports both slash commands and traditional message-based commands, with a clean separation of concerns through handlers and organized file structure.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Core Architecture Pattern
The bot follows a modular handler-based architecture that separates commands, events, and configuration into distinct directories. This pattern enables easy maintenance and extensibility.

### Bot Implementation
- **Dual Entry Points**: The project has both `bot.js` and `index.js` as entry points, with `index.js` being the more structured implementation using handlers
- **Command System**: Supports both slash commands (modern Discord interaction) and traditional message-based commands
- **Event-Driven**: Uses Discord.js event system with custom event handlers for modularity

### Directory Structure
```
/commands/          # Slash command implementations
/events/            # Discord event handlers
/handlers/          # Module loaders for commands and events
/config/            # Configuration and environment management
```

### Command Architecture
- **Slash Commands**: Modern Discord interactions with structured data validation
- **Message Commands**: Legacy text-based command parsing (in bot.js)
- **Dynamic Loading**: Commands are automatically discovered and loaded from the commands directory
- **Error Handling**: Comprehensive error handling with user-friendly error messages

### Event System
- **Modular Events**: Each Discord event is handled in separate files
- **Auto-Registration**: Events are automatically loaded and registered
- **Activity Rotation**: Bot status rotates between different activities every 30 seconds

### Configuration Management
- **Environment Variables**: Uses dotenv for secure token and configuration management
- **Validation**: Built-in validation for required configuration values
- **Defaults**: Sensible defaults for optional configuration parameters

### Error Handling Strategy
- **Global Error Handling**: Process-level error catching for unhandled rejections and exceptions
- **Command-Level**: Individual command error handling with graceful degradation
- **User Feedback**: Clear error messages displayed to users when commands fail

### Authentication & Permissions
- **Admin-Only Commands**: Support for administrator-restricted commands
- **Permission Validation**: Built-in Discord permission checking
- **Bot Token Security**: Environment-based token management

## External Dependencies

### Core Dependencies
- **discord.js v14**: Main Discord API wrapper and bot framework
- **dotenv**: Environment variable management for secure configuration

### Discord API Integration
- **Gateway Intents**: Configured for guilds, messages, and message content
- **Slash Commands**: Modern Discord interaction system
- **Bot Permissions**: Administrator permission checking for restricted commands

### Development Dependencies
- **Node.js**: Runtime environment (requires v16.11.0+)
- **File System**: Native Node.js modules for dynamic command/event loading

### Environment Configuration
- `DISCORD_BOT_TOKEN`: Required Discord bot authentication token
- `CLIENT_ID`: Bot's client ID for slash command registration
- `GUILD_ID`: Optional guild ID for testing slash commands
- `LOG_LEVEL`: Optional logging configuration