
import { mutation, query } from "convex/server";
import { v } from "convex/values";

export const createOrder = mutation({
  args: { userId: v.string(), amount: v.number() },
  handler: async (ctx, args) => {
    // In a real app, you'd call Razorpay API here. 
    // For this simulation, we generate a mock order ID.
    const orderId = `order_${Math.random().toString(36).slice(2, 11)}`;
    
    await ctx.db.insert("payments", {
      userId: args.userId,
      razorpayOrderId: orderId,
      status: "created",
      amount: args.amount,
    });

    return orderId;
  },
});

export const verifyPayment = mutation({
  args: { 
    orderId: v.string(), 
    paymentId: v.string(), 
    signature: v.string() 
  },
  handler: async (ctx, args) => {
    const payment = await ctx.db
      .query("payments")
      .withIndex("by_order", (q) => q.eq("razorpayOrderId", args.orderId))
      .unique();

    if (!payment) throw new Error("Order not found");

    // Update payment status
    await ctx.db.patch(payment._id, {
      razorpayPaymentId: args.paymentId,
      status: "paid",
    });

    // Upgrade user subscription
    const user = await ctx.db.get(payment.userId as any);
    if (user) {
      await ctx.db.patch(user._id, {
        subscriptionStatus: "premium",
        plan: "yearly",
      });
    }

    return { success: true };
  },
});
