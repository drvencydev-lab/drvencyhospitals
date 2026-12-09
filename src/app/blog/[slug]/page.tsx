import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, PhoneCall, ShieldCheck } from "lucide-react";
import { getBlogPostBySlug, getSiteConfig } from "@/lib/cms/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: {
      canonical: `https://drvenkysanimalhospital.com/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, { business }] = await Promise.all([
    getBlogPostBySlug(slug),
    getSiteConfig(),
  ]);
  if (!post) notFound();

  const paragraphs = post.content.split("\n\n");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd data={buildArticleSchema(post, business)} />

      <article className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Breadcrumbs
            items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
          />

          <Badge variant="blue" className="mb-4">
            {post.category}
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl leading-tight">
            {post.title}
          </h1>

          {/* Author & Medical Reviewer Attribution (GEO / E-E-A-T) */}
          <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
            <div>
              <span className="font-semibold text-slate-900">Author:</span>{" "}
              {post.author_name} ({post.author_credentials})
            </div>
            <div className="flex items-center gap-1.5 text-[#117A00]">
              <ShieldCheck className="h-4 w-4" />
              <span>
                <strong>Medically Reviewed:</strong> {post.reviewer_name} (
                {post.reviewer_credentials})
              </span>
            </div>
          </div>

          {/* AEO Direct Answer */}
          {post.direct_answer && (
            <div className="mt-6 rounded-2xl border border-[#0077C8]/25 bg-[#EFF6FF]/70 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#005A99] mb-1">
                Quick Summary
              </p>
              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {post.direct_answer}
              </p>
            </div>
          )}

          {/* Article Body */}
          <div className="mt-8 space-y-5 text-slate-700 leading-relaxed">
            {paragraphs.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="text-2xl font-bold text-slate-900 pt-4"
                  >
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              if (block.startsWith("### ")) {
                return (
                  <h3
                    key={i}
                    className="text-lg font-bold text-slate-900 pt-2"
                  >
                    {block.replace("### ", "")}
                  </h3>
                );
              }
              if (block.startsWith("- ")) {
                const items = block.split("\n").map((l) => l.replace(/^- /, ""));
                return (
                  <ul key={i} className="list-disc pl-6 space-y-1.5 text-sm sm:text-base">
                    {items.map((li, j) => (
                      <li key={j}>{li.replace(/\*\*/g, "")}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-sm sm:text-base">
                  {block.replace(/\*/g, "")}
                </p>
              );
            })}
          </div>

          {/* Authoritative References */}
          {post.references_list && post.references_list.length > 0 && (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
                Authoritative Veterinary References
              </h2>
              <ul className="space-y-2 text-sm">
                {post.references_list.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0077C8] hover:underline"
                    >
                      <span>{ref.title}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                Need a Veterinary Consultation in Hyderabad?
              </h2>
              <p className="text-xs text-slate-300">
                Open 24/7 in Sun City, Bandlaguda Jagir.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${business.phone_href}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-bold text-white"
              >
                <PhoneCall className="h-4 w-4" />
                {business.phone_display}
              </a>
              <Link
                href="/book-appointment"
                className="rounded-xl bg-[#169A00] px-4 py-2.5 text-sm font-bold text-white"
              >
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
