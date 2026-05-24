import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getListeningData } from "@/lib/spotify";
import { analyzePersonality } from "@/lib/personality";

export async function POST() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken || !session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const listeningData = await getListeningData(session.accessToken);
    const result = analyzePersonality(listeningData);

    const personality = await prisma.listeningPersonality.upsert({
      where: { userId: session.user.id },
      update: {
        ...result,
        analyzedAt: new Date(),
      },
      create: {
        userId: session.user.id,
        ...result,
      },
    });

    return NextResponse.json({ personality });
  } catch (error) {
    console.error("Analysis failed:", error);
    return NextResponse.json(
      { error: "Failed to analyze listening history" },
      { status: 500 }
    );
  }
}
