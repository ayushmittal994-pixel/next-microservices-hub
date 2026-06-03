import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { movieName, price } = body;
    console.log(`Processing payment for ${movieName}`);

    return NextResponse.json(
      {
        success: true,
        transactionId: "TXN_" + Math.random().toString(36).substring(2, 9),
        message: `Payment completed successfully for ${movieName} of ${price}`,
      },
      {
        status: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payment Processing failed!!" },
      { status: 500 }
    );
  }
}

// OPTIONS method handle karna zaroori hai CORS preflight ke liye
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}