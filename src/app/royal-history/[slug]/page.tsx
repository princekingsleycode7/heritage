import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/landing/nav";
import { Footer } from "@/components/landing/footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { RoyalStoryClient } from "@/components/landing/royal-story-client";
import { ROYALS, royalBySlug } from "@/lib/royals";

export function generateStaticParams() {
  return ROYALS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = royalBySlug(slug);
  if (!story) return { title: "Not found — Imperial Treasures" };
  return {
    title: `${story.title} — Imperial Treasures`,
    description: story.seoCaption,
    openGraph: {
      title: `${story.title} — Imperial Treasures`,
      description: story.seoCaption,
      images: [{ url: story.hero.src }],
    },
  };
}

export default async function RoyalStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!royalBySlug(slug)) notFound();

  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cosmic text-cream">
        <div aria-hidden className="grain-overlay" />
        <Nav />
        <main className="flex-1">
          <RoyalStoryClient slug={slug} />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
