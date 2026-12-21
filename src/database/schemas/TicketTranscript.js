const mongoose = require("mongoose");
const crypto = require("crypto");
const Schema = new mongoose.Schema({
  token: { type: String, required: true, unique: true, index: true },
  guildId: { type: String, required: true, index: true },
  channelName: String,
  category: String,
  openedById: String,
  openedByName: String,
  closedById: String,
  closedByName: String,
  reason: String,
  content: { type: String, required: true },
  isPrivate: { type: Boolean, default: true },
}, { timestamps: true });
const Model = mongoose.models.ticketTranscript || mongoose.model("ticketTranscript", Schema);
function makeToken(len = 48) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  while (out.length < len) {
    for (const b of crypto.randomBytes(len)) {
      if (b < 248) out += chars[b % chars.length];
      if (out.length >= len) break;
    }
  }
  return out;
}
async function createTranscript(data) {
  for (let i = 0; i < 5; i++) {
    try { return await Model.create({ ...data, token: makeToken(48), isPrivate: true }); }
    catch (e) { if (e.code !== 11000) throw e; }
  }
  throw new Error("Could not generate unique transcript token");
}
module.exports = { Model, createTranscript, makeToken };
