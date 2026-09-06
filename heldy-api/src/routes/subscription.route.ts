import { Router, type RequestHandler } from "express";
import { z } from "zod";
import Stripe from "stripe";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";

const router = Router();

const PLAN_LIMITS: Record<string, { max_documents: number; max_storage_mb: number; can_share: boolean; can_emergency: boolean }> = {
  FREE: { max_documents: 50, max_storage_mb: 100, can_share: true, can_emergency: false },
  PRO: { max_documents: 500, max_storage_mb: 2048, can_share: true, can_emergency: true },
  FAMILY: { max_documents: 2000, max_storage_mb: 10000, can_share: true, can_emergency: true },
};

const PRICE_BY_PLAN: Record<string, string> = {
  pro: process.env.STRIPE_PRICE_PRO ?? "",
  family: process.env.STRIPE_PRICE_FAMILY ?? "",
};

const checkoutSchema = z.object({
  plan: z.enum(["pro", "family"]),
});

// ponytail: stripe client is only constructed when a key is present; dev falls back to a mock URL.
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId }, select: { subscriptionTier: true, subscriptionStatus: true, subscriptionEndDate: true } });
    if (!user) {
      res.status(404).json({ success: false, data: null, error: { code: "NOT_FOUND", message: "User not found", details: null } });
      return;
    }
    const tier = user.subscriptionTier;
    ok(res, {
      tier: tier.toLowerCase(),
      status: (user.subscriptionStatus ?? "ACTIVE").toLowerCase(),
      current_period_end: user.subscriptionEndDate,
      plan_limits: PLAN_LIMITS[tier],
    });
  } catch (err) {
    next(err);
  }
});

router.post("/checkout", requireAuth, validate({ body: checkoutSchema }), async (req, res, next) => {
  try {
    const { plan } = req.body;
    let checkoutUrl: string;
    if (stripe && PRICE_BY_PLAN[plan]) {
      const user = await prisma.user.findUnique({ where: { id: req.userId }, select: { email: true } });
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: PRICE_BY_PLAN[plan], quantity: 1 }],
        success_url: `${process.env.APP_URL ?? "https://heldy.com"}/settings?checkout=success`,
        cancel_url: `${process.env.APP_URL ?? "https://heldy.com"}/settings?checkout=cancelled`,
        customer_email: user?.email,
        client_reference_id: req.userId,
        metadata: { userId: req.userId!, plan },
      });
      checkoutUrl = session.url!;
    } else {
      // ponytail: mock checkout when Stripe is not configured (dev) — real URL in prod.
      checkoutUrl = `https://checkout.stripe.com/mock?plan=${plan}`;
    }
    ok(res, { checkout_url: checkoutUrl }, undefined, 201);
  } catch (err) {
    next(err);
  }
});

router.post("/cancel", requireAuth, async (req, res, next) => {
  try {
    const active = await prisma.subscription.findFirst({ where: { userId: req.userId, status: "ACTIVE" } });
    if (active?.stripeSubscriptionId && stripe) {
      await stripe.subscriptions.cancel(active.stripeSubscriptionId);
    }
    await prisma.$transaction([
      prisma.subscription.updateMany({ where: { userId: req.userId, status: "ACTIVE" }, data: { status: "CANCELLED", cancelledAt: new Date() } }),
      prisma.user.update({ where: { id: req.userId }, data: { subscriptionTier: "FREE", subscriptionEndDate: new Date() } }),
    ]);
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

export const webhookHandler: RequestHandler = async (req, res, next) => {
  try {
    if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
      // ponytail: no Stripe configured — accept and ignore.
      ok(res, null);
      return;
    }
    const signature = req.headers["stripe-signature"];
    if (!signature) throw new Error("Missing stripe-signature header");
    const event = stripe.webhooks.constructEvent(req.body as Buffer, signature, process.env.STRIPE_WEBHOOK_SECRET);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.client_reference_id ?? session.metadata?.userId;
      const plan = (session.metadata?.plan ?? "pro").toUpperCase();
      if (userId) {
        await prisma.$transaction([
          prisma.user.update({ where: { id: userId }, data: { subscriptionTier: plan as "PRO" | "FAMILY", subscriptionStatus: "ACTIVE" } }),
          prisma.subscription.upsert({
            where: { stripeSubscriptionId: session.subscription as string },
            update: { status: "ACTIVE", currentPeriodEnd: session.expires_at ? new Date(session.expires_at * 1000) : undefined },
            create: {
              userId,
              stripeSubscriptionId: session.subscription as string,
              stripeCustomerId: session.customer as string,
              planName: plan as "PRO" | "FAMILY",
              status: "ACTIVE",
            },
          }),
        ]);
      }
    }
    ok(res, null);
  } catch (err) {
    next(err);
  }
};

export default router;