
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    tokenIdentifier: v.string(), // For unique auth identification
    subscriptionStatus: v.string(), // "basic" | "premium"
    plan: v.string(), // "free" | "monthly" | "yearly"
    razorpayCustomerId: v.optional(v.string()),
  }).index("by_token", ["tokenIdentifier"]),

  vitals: defineTable({
    type: v.string(), 
    value: v.string(),
    date: v.string(),
    time: v.string(),
    userId: v.string(),
  }).index("by_user_type", ["userId", "type"]),

  conditions: defineTable({
    conditionId: v.string(),
    userId: v.string(),
  }).index("by_user", ["userId"]),

  records: defineTable({
    title: v.string(),
    category: v.string(),
    date: v.string(),
    imageUrl: v.string(),
    isBookmarked: v.boolean(),
    userId: v.string(),
  }).index("by_user", ["userId"]),
  
  payments: defineTable({
    userId: v.string(),
    razorpayOrderId: v.string(),
    razorpayPaymentId: v.optional(v.string()),
    status: v.string(), // "created" | "paid" | "failed"
    amount: v.number(),
  }).index("by_order", ["razorpayOrderId"]),
});
