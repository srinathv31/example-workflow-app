import { start } from "workflow/api";
import { handleOrder } from "../../../workflow/order/order";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { correlationId } = await request.json();

  // Executes asynchronously and doesn't block your app
  const run = await start(handleOrder, [correlationId]);

  return NextResponse.json({
    message: "Order workflow started",
    runId: run.runId,
  });
}
