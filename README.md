# Epiz Studio Discord Bot
Public fork/customisation of [saiteja-madha/discord-js-bot](https://github.com/saiteja-madha/discord-js-bot) (MIT, see LICENSE/NOTICE) — original bot + original web dashboard, lightly customised for Epiz Studio.
Epiz: epizmc.freedev.app · epizstudio.tawk.help · discord.gg/A6kg7bpdba · LogPass Modrinth · PassMaker Hangar only https://hangar.papermc.io/Epiz/PassMaker
## Dashboard
Original dashboard: `/` selector, `/api/login` + `/api/callback` Discord OAuth, `/manage/:guildId/basic`, `/greeting`, plus new `/manage/:guildId/features` toggle every feature category on/off (saved in MongoDB, enforced for prefix+slash commands).
## Fade redeploy — same env, no changes
Start `npm start`. Env aliases: DISCORD_TOKEN/BOT_TOKEN, CLIENT_ID, CLIENT_SECRET/BOT_SECRET, GUILD_ID, MONGODB_URI/MONGO_CONNECTION, DASHBOARD_URL, SESSION_PASSWORD, PORT, OWNER_IDS.
Discord portal: Server Members + Message Content intents; OAuth redirect exactly `DASHBOARD_URL/api/callback`.
Music needs Lavalink (LAVALINK_HOST); weather/image/Spotify need their API keys.

## Ticket transcripts (Epiz Studio staff only)
Transcripts are hosted on the bot dashboard, not an external service: `/transcript/<48-char random alphanumeric token>` (unguessable, noindex). Private by default — only Epiz Studio owner/staff (guild owner, Administrator/ManageGuild in GUILD_ID guild, or OWNER_IDS) can sign in to the dashboard or view private transcripts; other users get 403 and no session. Panel: `/manage/:guildId/tickets` list/view, toggle private/public, remove ticket. On ticket close the full transcript `.txt` file + staff-only transcript link are sent to the configured ticket logs channel by default. No new env vars; uses existing GUILD_ID, OWNER_IDS, DASHBOARD_URL.
