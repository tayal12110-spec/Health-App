
import { query, mutation } from "convex/server";
import { v } from "convex/values";

export const list = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const records = await ctx.db
      .query("records")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    
    return records.sort((a, b) => b._creationTime - a._creationTime);
  },
});

export const add = mutation({
  args: {
    title: v.string(),
    category: v.string(),
    date: v.string(),
    imageUrl: v.string(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("records", {
      ...args,
      isBookmarked: false,
    });
  },
});

export const toggleBookmark = mutation({
  args: { id: v.id("records") },
  handler: async (ctx, args) => {
    const record = await ctx.db.get(args.id);
    if (record) {
      await ctx.db.patch(args.id, { isBookmarked: !record.isBookmarked });
    }
  },
});
