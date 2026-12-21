# Epiz Studio Discord Bot + Web Dashboard
Public repo Epiz-Studio/discord-js-bot. Multipurpose bot covering all saiteja-madha/discord-js-bot feature categories (MIT, see LICENSE/NOTICE), clean Epiz-customised implementation — not a verbatim upstream copy.
Epiz: epizmc.freedev.app · epizstudio.tawk.help · discord.gg/A6kg7bpdba · LogPass Modrinth · PassMaker Hangar only https://hangar.papermc.io/Epiz/PassMaker
## Features
Epiz commands, admin/settings, automod, welcome/farewell/autorole/counters, moderation/warnings, information/utility/polls/reminders, fun/anime/image/social, economy/shop, XP/rank/leaderboards, giveaways, tickets, suggestions, invites, stats, music queue, owner.
## Dashboard (webpage management)
`/` home, `/api/login` + `/api/callback` Discord OAuth, `/manage`, `/manage/:guildId` settings form, `/logout`, `/health`, 404/500.
## Fade host
Start: `npm start` (auto-deploys slash commands, starts dashboard on PORT)
Env: DISCORD_TOKEN (or BOT_TOKEN), CLIENT_ID, CLIENT_SECRET (or BOT_SECRET), GUILD_ID=1545757525557649510, MONGODB_URI (or MONGO_CONNECTION), MONGODB_DB=epiz-studio, PORT, DASHBOARD_URL (public dashboard URL, OAuth redirect = DASHBOARD_URL/api/callback), SESSION_PASSWORD, OWNER_IDS.
Discord Developer Portal: enable Server Members + Message Content intents; OAuth redirect add DASHBOARD_URL/api/callback.
Music audio playback needs LAVALINK_HOST; queue commands work without it.
