const {REST,Routes}=require('discord.js');const env=require('./env');const {commands}=require('./commands');
(async()=>{if(!env.token||!env.clientId||!env.guildId){console.error('Set DISCORD_TOKEN, CLIENT_ID, GUILD_ID');process.exit(1)}await new REST().setToken(env.token).put(Routes.applicationGuildCommands(env.clientId,env.guildId),{body:commands});console.log('Registered '+commands.length)})();
