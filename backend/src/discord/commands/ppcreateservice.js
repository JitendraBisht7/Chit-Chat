const { SlashCommandBuilder } = require('discord.js');
const { User, Service } = require('../../models');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppcreateservice')
    .setDescription('Create a new service associated with your linked account.')
    .addStringOption(option =>
      option.setName('name')
        .setDescription('Enter the name of the service')
        .setRequired(true)
        .setMinLength(2)
        .setMaxLength(100)
    )
    .addStringOption(option =>
      option.setName('description')
        .setDescription('Provide a brief description of the service')
        .setRequired(false)
        .setMaxLength(500)
    ),
  async execute(interaction) {
    await interaction.deferReply({ ephemeral: true });

    try {
      const name = interaction.options.getString('name');
      const description = interaction.options.getString('description') || null;

      // 1. Locate user linked to this Discord profile
      const user = await User.findOne({
        where: { discordId: interaction.user.id }
      });

      if (!user) {
        return await interaction.editReply({
          content: '❌ **Access Denied**: Your Discord account is not linked to a Chit Chat profile.\n\nPlease link your profile by registering via \`/ppcreateuser\` or connecting via the Web UI dashboard first.'
        });
      }

      // 2. Create the service
      const service = await Service.create({
        name,
        description,
        userId: user.id
      });

      return await interaction.editReply({
        content: `✅ **Service Created Successfully!**\n\n* **Service Name**: \`${service.name}\`\n* **Description**: ${service.description || '*None provided*'}\n* **Account Owner**: \`${user.username}\`\n\nThis service has been successfully synchronized and is now visible on your Web UI dashboard!`
      });
    } catch (error) {
      console.error('[Discord Command: ppcreateservice] error:', error);
      return await interaction.editReply({
        content: '❌ **Error**: An unexpected error occurred while creating the service.'
      });
    }
  }
};
