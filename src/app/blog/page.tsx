import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBlogPosts } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Pet Health & Care Blog | Veterinarian-Reviewed Guides Hyderabad",
  description:
    "Original, doctor-reviewed pet care articles on emergency first aid, dog & cat vaccinations, orthopaedic surgery, and preventive health in Hyderabad.",
  alternates: { canonical: "https://drvenkysanimalhospital.com/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pet Health & Care Blog", path: "/blog" },
        ])}
      />
      <div className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Pet Health & Care Blog" }]} />
          <div className="max-w-3xl space-y-3 mb-12">
            <Badge variant="emerald">Doctor-Reviewed Pet Education</Badge>
            <h1 className="text-3xl font-extrabold text-slate-900 sm:text-5xl">
              Pet Health &amp; Care Blog
            </h1>
            <p className="text-base text-slate-600 sm:text-lg">
              Evidence-based veterinary guides authored and medically reviewed by
              our clinical team in Hyderabad.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <Badge variant="blue" className="mb-3">
                    {post.category}
                  </Badge>
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#0077C8] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>By {post.author_name}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0077C8]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
