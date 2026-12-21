const {Client,GatewayIntentBits,ActivityType,REST,Routes}=require('discord.js');
const env=require('./env');const {handle,commands}=require('./commands');const db=require('./db');
if(!env.token){console.error('Missing DISCORD_TOKEN/BOT_TOKEN');process.exit(1)}
const client=new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMembers,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent,GatewayIntentBits.GuildVoiceStates,GatewayIntentBits.GuildMessageReactions]});
client.once('ready',async()=>{console.log(`Epiz Studio bot online as ${client.user.tag} · ${commands.length} commands`);client.user.setActivity('epizstudio.tawk.help',{type:ActivityType.Watching});
 if(env.clientId&&env.guildId&&process.env.AUTO_DEPLOY!=='false'){try{await new REST().setToken(env.token).put(Routes.applicationGuildCommands(env.clientId,env.guildId),{body:commands});console.log('Slash commands deployed')}catch(e){console.error('Deploy failed',e.message)}}
 try{require('../dashboard/app').launch(client)}catch(e){console.error('Dashboard failed',e.message)}});
client.on('interactionCreate',i=>handle(i));
client.on('guildMemberAdd',async m=>{try{const s=await db.getSettings(m.guild.id);if(s.autorole)await m.roles.add(s.autorole).catch(()=>{});const ch=s.welcomeChannel&&m.guild.channels.cache.get(s.welcomeChannel);if(ch)ch.send((s.welcomeMessage||'Welcome {user} to {server}!').replace('{user}',`<@${m.id}>`).replace('{server}',m.guild.name));const counter=s.counterChannel&&m.guild.channels.cache.get(s.counterChannel);if(counter)counter.setName('members-'+m.guild.memberCount).catch(()=>{})}catch(e){console.error(e)}});
client.on('guildMemberRemove',async m=>{try{const s=await db.getSettings(m.guild.id);const ch=s.farewellChannel&&m.guild.channels.cache.get(s.farewellChannel);if(ch)ch.send((s.farewellMessage||'{user} left {server}').replace('{user}',m.user.tag).replace('{server}',m.guild.name))}catch(e){}});
const spam=new Map();
client.on('messageCreate',async msg=>{if(msg.author.bot||!msg.guild)return;try{const p=await db.getProfile(msg.guild.id,msg.author.id);p.xp=(p.xp||0)+5;const lvl=Math.floor(Math.sqrt(p.xp/100));if(lvl>p.level){p.level=lvl;msg.channel.send(`🎉 <@${msg.author.id}> level ${lvl}`).catch(()=>{})}await p.save();
 const s=await db.getSettings(msg.guild.id);const a=s.automod||{};let bad=false;
 if(a.invites&&/discord\.(gg|com\/invite)/i.test(msg.content))bad=true;
 if(a.links&&/https?:\/\//i.test(msg.content)&&!msg.member.permissions.has('ManageMessages'))bad=true;
 if(a.caps&&msg.content.length>10&&msg.content===msg.content.toUpperCase())bad=true;
 if(a.spam){const now=Date.now();const arr=(spam.get(msg.author.id)||[]).filter(t=>now-t<5000);arr.push(now);spam.set(msg.author.id,arr);if(arr.length>5)bad=true}
 if(bad){await msg.delete().catch(()=>{});msg.channel.send(`⚠️ <@${msg.author.id}> automod`).then(m=>setTimeout(()=>m.delete().catch(()=>{}),4000))}
 if(a.autodelete)setTimeout(()=>msg.delete().catch(()=>{}),Number(a.autodelete)*1000);
}catch(e){}});
db.connectDb().finally(()=>client.login(env.token));
