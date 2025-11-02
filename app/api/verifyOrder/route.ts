import crypto from "crypto";
import { NextResponse } from "next/server";
const generatedSignature = (
  razorpayOrderId: string,
  razorpayPaymentId: string
) => {
  const key_secret = process.env.RAZORPAY_SECRET_ID as string;

  const sig = crypto
    .createHmac("sha256", key_secret)
    .update(razorpayOrderId + "|" + razorpayPaymentId)
    .digest("hex");
  return sig;
};

export async function POST(req: Request) {
  const { orderId, razorpayPaymentId, razorpaySignature } = await req.json();

  const signature = generatedSignature(orderId, razorpayPaymentId);
  if (signature !== razorpaySignature) {
    return NextResponse.json(
      { message: "payment verification failed", isOk: false },
      { status: 400 }
    );
  }
  return NextResponse.json(
    { message: "payment verified successfully", isOk: true },
    { status: 200 }
  );
}
