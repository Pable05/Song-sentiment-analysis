import { ImageResponse } from "@vercel/og";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const personality = await prisma.listeningPersonality.findUnique({
    where: { id },
    include: { user: true },
  });

  if (!personality) {
    return new Response("Not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #2d1b69 100%)",
          fontFamily: "sans-serif",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "40px",
          }}
        >
          <div style={{ fontSize: 80, marginBottom: 16, display: "flex" }}>
            {personality.personalityEmoji}
          </div>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              marginBottom: 8,
              display: "flex",
              background: "linear-gradient(90deg, #1DB954, #1ed760)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {personality.personalityType}
          </div>
          <div
            style={{
              fontSize: 24,
              opacity: 0.8,
              marginBottom: 32,
              display: "flex",
            }}
          >
            {personality.tagline}
          </div>
          <div
            style={{
              display: "flex",
              gap: 32,
              marginBottom: 32,
            }}
          >
            {[
              { label: "Energy", value: personality.energy },
              { label: "Vibe", value: personality.valence },
              { label: "Dance", value: personality.danceability },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: "16px 24px",
                }}
              >
                <div style={{ fontSize: 36, fontWeight: 700, display: "flex" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 14, opacity: 0.7, display: "flex" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 16,
              opacity: 0.5,
              display: "flex",
            }}
          >
            {personality.user.name
              ? `${personality.user.name}'s Music Personality`
              : "My Music Personality"}{" "}
            • sonalityfy
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
