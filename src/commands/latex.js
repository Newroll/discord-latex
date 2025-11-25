const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('latex').setDescription('Generates LaTeX.').addStringOption((option) => option.setName('formula').setDescription('Your formula').setRequired(true)),
	async execute(interaction) {
		// interaction.user is the object representing the User who ran the command
		// interaction.member is the GuildMember object, which represents the user in the specific guild
		const formulaInput = interaction.options.getString("formula");
		const formula = formulaInput.replaceAll(/\s+/g, "&space;")
		await interaction.reply(
			`https://latex.codecogs.com/png.image?\\dpi{300}{\\color{White}${formula}}`,
		);
	},
};