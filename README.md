# Epiz Studio Discord Bot (private)

Customised for the Epiz Studio Discord server. Intended home: private repo `Epiz-Studio/discord-js-bot`.

> Note: a GitHub fork of a public repo cannot be made private. This is a private copy/customisation instead. Upstream inspiration: [saiteja-madha/discord-js-bot](https://github.com/saiteja-madha/discord-js-bot) (MIT, Copyright (c) 2025 Saiteja Madha — see NOTICE). No upstream code was copied into this package after an execution-risk check on the clone; this is a clean, small discord.js v14 bot with Epiz commands. Say the word if you want the full upstream feature set (moderation/music/ticketing) imported instead.

## Epiz links
- Website: https://epizmc.freedev.app
- Help centre: https://epizstudio.tawk.help
- Discord: https://discord.gg/A6kg7bpdba
- LogPass: https://modrinth.com/plugin/logpass
- PassMaker: Hangar only — https://hangar.papermc.io/Epiz/PassMaker (no Modrinth listing yet; only display Modrinth when it comes out)
- Support: epizmc@atomicmail.io · PassMaker: passmaker@atomicmail.io

## Channels it points people to
- 🐛・bug-reports — template: plugin/launcher + version, Minecraft/Paper version, what happened vs expected, console errors (no passwords), steps to reproduce. Private/account issues → create-a-ticket.
- 🔌・plugin-help — help centre + website chat first.
- 🌟・showcase — screenshots/videos, no spam/self-promo without staff OK.
- Staff announcements and hidden antispam channels are left alone.

## Commands (slash)
`/help` `/logpass` `/passmaker` `/launcher` `/bug` `/support` `/showcase` `/ping`

## Setup
1. Node 18+. `npm install`
2. Copy `.env.example` to `.env`, fill `DISCORD_TOKEN`, `CLIENT_ID`, `GUILD_ID` (Epiz Studio guild). Never commit `.env` or the token.
3. Enable Message Content intent only if you add message-content features.
4. `npm run deploy` (registers guild slash commands), then `npm start`.
