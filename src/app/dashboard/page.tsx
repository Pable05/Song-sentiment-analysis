import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardClient from "@/components/DashboardClient";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  const personality = await prisma.listeningPersonality.findUnique({
    where: { userId: session.user.id },
  });

  return (
    <DashboardClient
      existingPersonality={personality ? JSON.parse(JSON.stringify(personality)) : null}
      userName={session.user.name}
    />
  );
}
