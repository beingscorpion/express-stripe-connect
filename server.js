import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// ⚠️ Replace with your real Stripe secret key
const stripeSecretKey = process.env.STRIPE_SECRET_KEY || "";
console.log("🔍 Checking for Stripe key...");
console.log("Key found:", !!stripeSecretKey);
console.log("Key starts with:", stripeSecretKey.substring(0, 7) + "...");

if (!stripeSecretKey) {
  throw new Error("❌ Please set STRIPE_SECRET_KEY in your environment variables.");
}

const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2025-08-27.basil", // latest version
});

// Create a new connected account
app.post("/create-account", async (req, res) => {
  try {
    const account = await stripe.accounts.create({
      controller: {
        fees: { payer: "account" },
        losses: { payments: "stripe" },
        stripe_dashboard: { type: "full" },
      },
    });

    res.json({ accountId: account.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create onboarding link
app.post("/create-account-link", async (req, res) => {
  const { accountId } = req.body;
  try {
    const accountLink = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: "http://localhost:3000/failed",
      return_url: "http://localhost:3000/success",
      type: "account_onboarding",
    });
    res.json({ url: accountLink.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running at http://localhost:5000"));
