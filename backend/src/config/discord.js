const { Client, GatewayIntentBits, Collection } = require('discord.js');
require('dotenv').config();

// Create a new client instance
const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// A collection to store slash commands
client.commands = new Collection();

module.exports = {
  client,
  token: process.env.DISCORD_BOT_TOKEN,
  clientId: process.env.DISCORD_CLIENT_ID,
  guildId: process.env.DISCORD_GUILD_ID
};
