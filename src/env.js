require('dotenv').config();
const e=process.env;
module.exports={token:e.DISCORD_TOKEN||e.BOT_TOKEN,clientId:e.CLIENT_ID||e.BOT_CLIENT_ID,clientSecret:e.CLIENT_SECRET||e.BOT_SECRET,guildId:e.GUILD_ID,mongo:e.MONGODB_URI||e.MONGO_CONNECTION,mongoDb:e.MONGODB_DB||'epiz-studio',port:Number(e.PORT||e.DASHBOARD_PORT||3000),session:e.SESSION_PASSWORD||e.SESSION_SECRET||'epiz-change-me',dashboardUrl:e.DASHBOARD_URL||e.DASHBOARD_BASE_URL||'',ownerIds:(e.OWNER_IDS||'').split(',').filter(Boolean),prefix:e.PREFIX||'!'};
