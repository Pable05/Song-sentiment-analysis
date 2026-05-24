import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PersonalityCard from "@/components/PersonalityCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;

  const personality = await prisma.listeningPersonality.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!personality) {
    return { title: "Not Found" };
  }

  const name = personality.user.name || "Someone";
  const title = `${name} is "${personality.personalityType}" | Sonalityfy`;
  const description = personality.tagline;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: `/api/og/${id}`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/api/og/${id}`],
    },
  };
}

export default async function PersonalityPage({ params }: PageProps) {
  const { id } = await params;

  const personality = await prisma.listeningPersonality.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!personality) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col items-center px-6 py-12">
      <PersonalityCard
        personality={JSON.parse(JSON.stringify(personality))}
        userName={personality.user.name}
        showShare={true}
      />
    </div>
  );
}
