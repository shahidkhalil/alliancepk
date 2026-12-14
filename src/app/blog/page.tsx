import type { Metadata } from "next";
import PageWrapper from "@/components/PageWrapper";
import BlogListClient from "@/components/BlogListClient";
import BlogHero from "@/components/BlogHero";
import { fetchBlogsForBuild } from "@/lib/fetchBlogsBuild";

export const metadata: Metadata = {
  title: "Clinic Growth Blog | Houston AI Automation, SEO & Booking | Alliance Tech",
  description:
    "SEO-friendly guides for dental and aesthetic clinics: AI receptionists, patient booking automation, and local growth strategies in Houston, TX and across the US.",
  keywords: [
    "Houston clinic marketing blog",
    "AI receptionist Houston",
    "AI automation for clinics",
    "dental clinic SEO Houston",
    "patient booking automation",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Clinic Growth Blog | Alliance Tech",
    description:
      "AI automation, local SEO, and patient booking insights for clinics in Houston and across the United States.",
    url: "https://alliancetechltd.com/blog",
    type: "website",
  },
};

export default async function BlogPage() {
  const initialPosts = await fetchBlogsForBuild();

  return (
    <PageWrapper>
      <BlogHero />

      <section className="py-14 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-6">
          <BlogListClient initialPosts={initialPosts} />
        </div>
      </section>
    </PageWrapper>
  );
}
