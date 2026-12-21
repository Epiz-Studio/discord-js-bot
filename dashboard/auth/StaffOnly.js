// Only Epiz Studio owner/staff may sign in or manage anything.
const EPIZ_GUILD_ID = process.env.GUILD_ID || "1545757525557649510";
async function isEpizStaff(client, userId) {
  if (!client || !userId) return false;
  const owners = (process.env.OWNER_IDS || "").split(",").map(s => s.trim()).filter(Boolean);
  if (owners.includes(String(userId))) return true;
  const guild = client.guilds?.cache?.get(EPIZ_GUILD_ID);
  if (!guild) return false;
  if (guild.ownerId === String(userId)) return true;
  const member = await guild.members.fetch(String(userId)).catch(() => null);
  if (!member) return false;
  return member.permissions.has("Administrator") || member.permissions.has("ManageGuild");
}
async function StaffOnly(req, res, next) {
  if (!req.session?.user?.id) {
    const state = Math.random().toString(36).substring(5);
    if (req.client.states) req.client.states[state] = req.originalUrl;
    return res.redirect(`/api/login?state=${state}`);
  }
  if (await isEpizStaff(req.client, req.session.user.id)) return next();
  return res.status(403).send("Epiz Studio staff only. Access denied.");
}
module.exports = { StaffOnly, isEpizStaff, EPIZ_GUILD_ID };
