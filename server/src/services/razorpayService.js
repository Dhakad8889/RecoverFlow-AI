import Razorpay from "razorpay";
import { env } from "../config/env.js";

const razorpay = new Razorpay({
  key_id: env.razorpayKeyId,
  key_secret: env.razorpayKeySecret,
});

// Creates a hosted payment link for a failed/abandoned transaction (test mode by default).
export async function createRecoveryLink({ amount, customerName, customerEmail, referenceId }) {
  return razorpay.paymentLink.create({
    amount: Math.round(amount * 100), // paise
    currency: "INR",
    customer: { name: customerName, email: customerEmail },
    reference_id: referenceId,
    description: "Complete your payment",
    notify: { sms: true, email: true },
  });
}

export async function getPaymentLinkStatus(paymentLinkId) {
  return razorpay.paymentLink.fetch(paymentLinkId);
}
