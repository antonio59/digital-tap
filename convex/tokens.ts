import { v } from "convex/values"
import { internalMutation } from "./_generated/server"

const TOKEN_LIMIT = 5
const TOKEN_WINDOW_MS = 24 * 60 * 60 * 1000

// Mints a single-use action token. Internal only — the public Convex API
// cannot call it. /api/voter-token invokes it with the Convex deploy key.
// The rate-limit key is a SHA-256 hash of the caller IP, computed at the
// edge so the raw IP is never stored.
export const issue = internalMutation({
  args: {
    key: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.key.length === 0 || args.key.length > 128) {
      return { success: false, error: "Invalid request" }
    }

    const now = Date.now()
    const rl = await ctx.db
      .query("rateLimits")
      .withIndex("by_key", (q) => q.eq("key", args.key))
      .first()

    if (rl && now - rl.windowStart < TOKEN_WINDOW_MS && rl.count >= TOKEN_LIMIT) {
      return { success: false, error: "Too many requests. Please try again tomorrow." }
    }
    if (!rl || now - rl.windowStart >= TOKEN_WINDOW_MS) {
      if (rl) {
        await ctx.db.patch(rl._id, { windowStart: now, count: 1 })
      } else {
        await ctx.db.insert("rateLimits", { key: args.key, windowStart: now, count: 1 })
      }
    } else {
      await ctx.db.patch(rl._id, { count: rl.count + 1 })
    }

    const tokenId = await ctx.db.insert("voterTokens", { used: false })
    return { success: true, token: tokenId }
  },
})
