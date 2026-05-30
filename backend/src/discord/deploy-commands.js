const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { clientId, guildId, token } = require('../config/discord');

const deployCommands = async () => {
  if (!token || !clientId) {
    console.warn('⚠️ [Discord Deploy] Missing DISCORD_BOT_TOKEN or DISCORD_CLIENT_ID in env. Skipping registration.');
    return;
  }

  const commands = [];
  const commandsPath = path.join(__dirname, 'commands');
  
  if (!fs.existsSync(commandsPath)) {
    console.error(`❌ [Discord Deploy] Commands directory not found at: ${commandsPath}`);
    return;
  }

  const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ('data' in command && 'execute' in command) {
      commands.push(command.data.toJSON());
    } else {
      console.warn(`⚠️ [Discord Deploy] Command at ${filePath} is missing a required "data" or "execute" property.`);
    }
  }

  const rest = new REST().setToken(token);

  try {
    console.log(`[Discord Deploy] Started refreshing ${commands.length} application (/) commands.`);

    let data;
    if (guildId && guildId.trim() !== '') {
      // Guild-specific registration is INSTANT (Highly recommended for testing/dev)
      console.log(`[Discord Deploy] Deploying to target server Guild ID: ${guildId}`);
      data = await rest.put(
        Routes.applicationGuildCommands(clientId, guildId),
        { body: commands }
      );
    } else {
      // Global registration (Can take up to 1 hour to sync globally across all Discord servers)
      console.log('[Discord Deploy] Deploying globally across all Guilds...');
      data = await rest.put(
        Routes.applicationCommands(clientId),
        { body: commands }
      );
    }

    console.log(`[Discord Deploy] Successfully reloaded ${data.length} application (/) commands.`);
  } catch (error) {
    console.error('[Discord Deploy] Error reloading application commands:', error);
  }
};

// Execute if run directly from CLI
if (require.main === module) {
  deployCommands();
}

module.exports = deployCommands;
