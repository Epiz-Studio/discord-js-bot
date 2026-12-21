require('dotenv').config();
const { REST, Routes } = require('discord.js');
const { commands } = require('./commands');
(async () => {
  const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;
  if (!DISCORD_TOKEN || !CLIENT_ID || !GUILD_ID) { console.error('Set DISCORD_TOKEN, CLIENT_ID, GUILD_ID in .env'); process.exit(1); }
  const rest = new REST().setToken(DISCORD_TOKEN);
  await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), { body: commands });
  console.log(`Registered ${commands.length} Epiz Studio commands`);
})();
