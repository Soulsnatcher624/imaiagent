import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { status } = await req.json();
  if (!status) return NextResponse.json({ error: "Missing status" }, { status: 400 });

  const resolvedParams = await params;

  const updated = await prisma.order.update({
    where: { id: resolvedParams.id },
    data: { status },
  });

  return NextResponse.json(updated);
}
