const { SlashCommandBuilder } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('help').setDescription('LaTeX formatting guide.'),
	async execute(interaction) {
		// interaction.user is the object representing the User who ran the command
		// interaction.member is the GuildMember object, which represents the user in the specific guild
		const formulaInput = interaction.options.getString("formula");
		const formula = formulaInput.replaceAll(/\s+/g, "&space;")
		await interaction.reply(
			`Here's a handy guide: https://www.bu.edu/math/files/2013/08/LongTeX1.pdf`,
		);
	},
};