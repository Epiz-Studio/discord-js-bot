const express = require("express");
const router = express.Router();
const { Model } = require("@schemas/TicketTranscript");
const { isEpizStaff } = require("../auth/StaffOnly");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Transcript hosted on bot website. Private by default: staff login required.
// Public only if staff toggle it public in panel; URL token is 48 random alphanumerics.
router.get("/:token", async (req, res) => {
  if (!/^[A-Za-z0-9]{32,}$/.test(req.params.token)) return res.status(404).send("Not found");
  const t = await Model.findOne({ token: req.params.token }).lean().catch(() => null);
  if (!t) return res.status(404).send("Transcript not found");
  if (t.isPrivate) {
    const uid = req.session?.user?.id;
    if (!uid) {
      const state = Math.random().toString(36).substring(5);
      if (req.client.states) req.client.states[state] = req.originalUrl;
      return res.redirect(`/api/login?state=${state}`);
    }
    if (!(await isEpizStaff(req.client, uid))) return res.status(403).send("Epiz Studio staff only. This transcript is private.");
  }
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.send(`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Epiz Studio Ticket Transcript</title><style>body{font-family:system-ui,sans-serif;max-width:900px;margin:40px auto;padding:0 16px;background:#111;color:#eee}pre{white-space:pre-wrap;background:#1c1c1c;padding:16px;border-radius:8px}a{color:#7dd87d}</style></head><body><h1>Epiz Studio — Ticket Transcript</h1><p>${esc(t.channelName)} · ${esc(t.category || "Default")} · Opened by ${esc(t.openedByName || "Unknown")} · Closed by ${esc(t.closedByName || "Unknown")} · ${t.isPrivate ? "Private" : "Public"}</p><pre>${esc(t.content)}</pre></body></html>`);
});
module.exports = router;
