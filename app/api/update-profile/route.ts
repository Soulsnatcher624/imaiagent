import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { image } = await req.json();

  await prisma.user.update({
    where: { email: session.user.email! },
    data: { image },
  });

  return NextResponse.json({ success: true });
}
