require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const { handle } = require('./commands');
const { connectDb } = require('./db');
if (!process.env.DISCORD_TOKEN) { console.error('Missing DISCORD_TOKEN in .env'); process.exit(1); }
const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.once('ready', () => { console.log(`Epiz Studio bot online as ${client.user.tag}`); client.user.setActivity('epizstudio.tawk.help', { type: ActivityType.Watching }); });
client.on('interactionCreate', (i) => handle(i).catch((e) => { console.error(e); if (i.isRepliable() && !i.replied) i.reply({ content: 'Something went wrong — try #🔌・plugin-help', ephemeral: true }).catch(() => {}); }));
connectDb().catch(e=>console.error('MongoDB error',e.message)).finally(()=>client.login(process.env.DISCORD_TOKEN));
