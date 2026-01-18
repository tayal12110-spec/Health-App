
import { query, mutation } from "convex/server";
import { v } from "convex/values";

export const getUserConditions = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const results = await ctx.db
      .query("conditions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    return results.map(r => r.conditionId);
  },
});

export const updateConditions = mutation({
  args: { 
    conditionIds: v.array(v.string()),
    userId: v.string()
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("conditions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    
    for (const item of existing) {
      await ctx.db.delete(item._id);
    }
    
    for (const id of args.conditionIds) {
      await ctx.db.insert("conditions", { conditionId: id, userId: args.userId });
    }
  },
});
