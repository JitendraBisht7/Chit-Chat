const { SlashCommandBuilder } = require('discord.js');
const { User, Service } = require('../../models');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppgetuser')
    .setDescription('Get information and services associated with a user.')
    .addStringOption(option =>
      option.setName('username')
        .setDescription('Optionally search for a specific Chit Chat username')
        .setRequired(false)
    ),
  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    try {
      const searchUsername = interaction.options.getString('username');
      let user;

      if (searchUsername) {
        // Search by username
        user = await User.findOne({
          where: { username: searchUsername },
          include: [{ model: Service, as: 'services' }]
        });

        if (!user) {
          return await interaction.editReply({
            content: `❌ **Not Found**: No Chit Chat user exists with the username \`${searchUsername}\`.`
          });
        }
      } else {
        // Lookup using Discord ID
        user = await User.findOne({
          where: { discordId: interaction.user.id },
          include: [{ model: Service, as: 'services' }]
        });

        if (!user) {
          return await interaction.editReply({
            content: '❌ **Not Linked**: Your Discord profile is not linked to any Chit Chat account.\n\nTry passing a specific \`username\` parameter to search, or link your profile first.'
          });
        }
      }

      const services = user.services || [];
      let serviceListText = '*No services registered for this account.*';

      if (services.length > 0) {
        serviceListText = services.map((s, index) =>
          `**${index + 1}. ${s.name}**\n   *${s.description || 'No description provided.'}*`
        ).join('\n');
      }

      // Mask email for production privacy safeguards
      const maskedEmail = user.email ? user.email.replace(/(.{2})(.*)(@.*)/, '$1***$3') : 'N/A';

      const responseText = `👤 **Chit Chat Account Summary**\n` +
        `====================================\n` +
        `• **Username**: \`${user.username}\`\n` +
        `• **Email Address**: \`${maskedEmail}\`\n` +
        `• **Discord Status**: ${user.discordUsername ? `🟢 Linked to \`@${user.discordUsername}\`` : '🔴 Unlinked'}\n` +
        `• **Member Since**: \`${new Date(user.createdAt).toLocaleDateString()}\`\n\n` +
        `🛠️ **Active Services (${services.length})**\n` +
        `====================================\n` +
        `${serviceListText}`;

      return await interaction.editReply({
        content: responseText
      });
    } catch (error) {
      console.error('[Discord Command: ppgetuser] error:', error);
      return await interaction.editReply({
        content: '❌ **Error**: An unexpected error occurred while fetching profile details.'
      });
    }
  }
};
