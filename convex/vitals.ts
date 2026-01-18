
import { query, mutation } from "convex/server";
import { v } from "convex/values";

export const list = query({
  args: { 
    type: v.string(),
    userId: v.string() // tokenIdentifier
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("vitals")
      .withIndex("by_user_type", (q) => q.eq("userId", args.userId).eq("type", args.type))
      .order("desc")
      .collect();
  },
});

export const add = mutation({
  args: { 
    type: v.string(), 
    value: v.string(), 
    date: v.string(), 
    time: v.string(),
    userId: v.string()
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("vitals", { ...args });
  },
});

export const remove = mutation({
  args: { id: v.id("vitals") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
