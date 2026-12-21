const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const cfg = require('./config');

const embed = (title, description) => new EmbedBuilder().setTitle(title).setDescription(description).setColor(cfg.colour)
  .setFooter({ text: 'Epiz Studio · epizmc.freedev.app · epizstudio.tawk.help' });

const defs = [
  ['help', 'Epiz Studio help links', () => embed('Epiz Studio help',
    `Website: ${cfg.links.website}\nHelp centre: ${cfg.links.help}\nPlugin help: #${cfg.channels.pluginHelp}\nBug reports: #${cfg.channels.bugReports}\nSupport: ${cfg.supportEmail}`)],
  ['logpass', 'LogPass info and install help', () => embed('LogPass',
    `Custom login accounts for Paper, separate from Minecraft usernames.\nDownload: ${cfg.links.logpass}\nInstall/troubleshooting: ${cfg.links.help}/article/install-logpass-and-troubleshooting\nFirst account (console): \`/pass create <username> <password>\`, then in game \`/pass setspawn\`.` )],
  ['passmaker', 'PassMaker info (Hangar only)', () => embed('PassMaker — Hangar only',
    `Self-service LogPass sign-up pages. Requires LogPass.\n**Hangar only:** ${cfg.links.passmaker}\nInstall/troubleshooting: ${cfg.links.help}/article/install-passmaker-and-troubleshooting\nSupport: ${cfg.passmakerEmail}`)],
  ['launcher', 'Epiz Launcher info', () => embed('Epiz Launcher',
    `Windows 10/11 launcher, client and Paper server host.\nDownload + SHA-256: ${cfg.links.website}\nTroubleshooting: ${cfg.links.help}/article/epiz-launcher-troubleshooting`)],
  ['bug', 'How to report a bug', () => embed('Report a bug',
    `Post in #${cfg.channels.bugReports} with: plugin/launcher + version, Minecraft/Paper version, what happened vs expected, console errors/logs (no passwords), steps to reproduce.\nPrivate/account issues: #${cfg.channels.ticket} or ${cfg.supportEmail}`)],
  ['support', 'Contact Epiz Studio support', () => embed('Support',
    `Help centre: ${cfg.links.help}\nWebsite chat: ${cfg.links.website} (bottom-right)\nEmail: ${cfg.supportEmail}\nDiscord: ${cfg.links.discord}`)],
  ['showcase', 'Showcase channel rules', () => embed('Showcase',
    `Share screenshots/videos in #${cfg.channels.showcase}. No spam or self-promo without staff OK.`)],
];

const commands = defs.map(([name, description]) => new SlashCommandBuilder().setName(name).setDescription(description).toJSON());
commands.push(new SlashCommandBuilder().setName('ping').setDescription('Check the bot is alive').toJSON());

async function handle(interaction) {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'ping') return interaction.reply({ content: `Pong — ${interaction.client.ws.ping}ms`, ephemeral: true });
  const def = defs.find(([name]) => name === interaction.commandName);
  if (def) return interaction.reply({ embeds: [def[2]()] });
}
module.exports = { commands, handle };
