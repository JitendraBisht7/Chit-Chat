const { SlashCommandBuilder } = require('discord.js');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { User } = require('../../models');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ppcreateuser')
    .setDescription('Register a new user in the database and automatically link your Discord profile.')
    .addStringOption(option =>
      option.setName('username')
        .setDescription('Choose a unique username (3-30 characters)')
        .setRequired(true)
        .setMinLength(3)
        .setMaxLength(30)
    )
    .addStringOption(option =>
      option.setName('email')
        .setDescription('Enter your email address')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('password')
        .setDescription('Choose a secure password (min 6 characters)')
        .setRequired(true)
        .setMinLength(6)
    ),
  async execute(interaction) {
    // CRITICAL SECURITY: Ephemeral ensures inputs (like password) and replies are visible only to the invoking user
    await interaction.deferReply({ ephemeral: true });

    try {
      const username = interaction.options.getString('username');
      const email = interaction.options.getString('email');
      const password = interaction.options.getString('password');

      // Basic regex verification for email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return await interaction.editReply({
          content: '❌ **Error**: Please enter a valid email address.'
        });
      }

      // Check if this Discord user is already linked to an account
      const existingLink = await User.findOne({
        where: { discordId: interaction.user.id }
      });

      if (existingLink) {
        return await interaction.editReply({
          content: `⚠️ **Already Linked**: Your Discord profile is already connected to the account: **${existingLink.username}**.`
        });
      }

      // Check if chosen username or email is already taken
      const duplicateCheck = await User.findOne({
        where: {
          [Op.or]: [{ username }, { email }]
        }
      });

      if (duplicateCheck) {
        const field = duplicateCheck.username.toLowerCase() === username.toLowerCase() ? 'Username' : 'Email';
        return await interaction.editReply({
          content: `❌ **Error**: The specified **${field}** is already registered by another member.`
        });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create new user profile linked with Discord credentials
      await User.create({
        username,
        email,
        password: hashedPassword,
        discordId: interaction.user.id,
        discordUsername: interaction.user.username
      });

      return await interaction.editReply({
        content: `🎉 **Success!** Account **${username}** has been registered and successfully linked to your Discord handle.\n\nYou can now log in via the Web UI dashboard or create services using \`/ppcreateservice\` here!`
      });
    } catch (error) {
      console.error('[Discord Command: ppcreateuser] error:', error);
      return await interaction.editReply({
        content: '❌ **Error**: An unexpected error occurred while registering your profile.'
      });
    }
  }
};
