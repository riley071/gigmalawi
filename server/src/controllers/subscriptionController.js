const crypto = require("crypto");
const prisma = require("../config/prisma");

const PLANS = {
  STARTER: { name: "Starter", amount: 0 },
  GROWTH: { name: "Growth", amount: 15000 },
  PRO: { name: "Pro", amount: 35000 },
};

const getPlans = (req, res) => {
  res.json(
    Object.entries(PLANS).map(([id, plan]) => ({
      id,
      name: plan.name,
      amount: plan.amount,
      currency: "MWK",
      interval: "monthly",
    })),
  );
};

const getMySubscription = async (req, res) => {
  const subscription = await prisma.subscription.findFirst({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
  });
  res.json(subscription || null);
};

const createCheckout = async (req, res) => {
  const planId = String(req.body.plan || "").toUpperCase();
  const plan = PLANS[planId];
  if (!plan || plan.amount === 0) {
    return res.status(400).json({ message: "Choose a paid plan to continue." });
  }

  const checkoutReference = `GM-${crypto.randomUUID()}`;
  const subscription = await prisma.subscription.create({
    data: {
      userId: req.user.id,
      plan: planId,
      amount: plan.amount,
      checkoutReference,
      status: "PENDING",
    },
  });

  res.status(201).json({
    message: "Checkout intent created. Connect PayChangu using this reference.",
    checkoutReference,
    subscriptionId: subscription.id,
    provider: "PAYCHANGU",
    status: "PENDING",
    redirectUrl: null,
  });
};

const getAdminSubscriptions = async (req, res) => {
  const subscriptions = await prisma.subscription.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, fullName: true, email: true, role: true } },
    },
  });
  res.json(subscriptions);
};

module.exports = {
  getPlans,
  getMySubscription,
  createCheckout,
  getAdminSubscriptions,
};
