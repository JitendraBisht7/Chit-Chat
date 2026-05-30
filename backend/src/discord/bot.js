const fs = require('fs');
const path = require('path');
const { Events } = require('discord.js');
const { client, token } = require('../config/discord');

/**
 * Initializes and logs in the Discord Bot client.
 */
const initBot = async () => {
  if (!token || token.trim() === '') {
    console.warn('⚠️ [Discord Bot] DISCORD_BOT_TOKEN is blank. Bot registration is skipped.');
    return;
  }

  // 1. Populate the Command registry Collection
  const commandsPath = path.join(__dirname, 'commands');
  if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const command = require(filePath);
      if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
      }
    }
    console.log(`[Discord Bot] Loaded ${client.commands.size} command modules.`);
  } else {
    console.warn('[Discord Bot] Commands folder not found.');
  }

  // 2. Register Startup event listener
  client.once(Events.ClientReady, (readyClient) => {
    console.log(`🟢 [Discord Bot] Successfully logged in as: ${readyClient.user.tag}`);
  });

  // 3. Register Slash Command execution event listener
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      console.error(`⚠️ [Discord Bot] No command module matching '${interaction.commandName}' was found.`);
      return;
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`❌ [Discord Bot] Error executing command '${interaction.commandName}':`, error);
      
      const errorMsg = '❌ There was an error while executing this command. Please try again.';
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({ content: errorMsg, ephemeral: true });
      } else {
        await interaction.reply({ content: errorMsg, ephemeral: true });
      }
    }
  });

  // 4. Log in to Gateway
  try {
    await client.login(token);
  } catch (error) {
    console.error('❌ [Discord Bot] Failed to log in to Discord gateway:', error.message);
  }
};

module.exports = {
  initBot
};
