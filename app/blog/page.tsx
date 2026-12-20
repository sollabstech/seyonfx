import type { Metadata } from "next";
import PageBanner, { MixedLine } from "@/components/PageBanner";
import BlogListing from "@/components/blog/BlogListing";

export const metadata: Metadata = {
  title: "Blog",
  description: "Market analysis, trading tips, investment ideas and learning resources from SEYON Investing.",
};

export default function BlogPage() {
  return (
    <>
      <PageBanner
        eyebrow="OUR BLOG"
        line1="Insights for"
        line2="Smarter Investing"
        line3={<MixedLine plain="in Every" gold="Market" />}
        description="Market analysis, trading tips and investment ideas from our experts to help you make informed decisions."
      />
      <BlogListing />
    </>
  );
}
