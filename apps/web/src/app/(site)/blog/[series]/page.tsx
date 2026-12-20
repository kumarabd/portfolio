import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allSeries, getSeries } from "@/lib/blog";

type Props = { params: Promise<{ series: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allSeries().map((s) => ({ series: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSeries((await params).series);
  if (!s) return { title: "Writing" };
  const url = `/blog/${s.slug}/`;
  // a series shares its first post's preview card
  const images = s.posts[0] ? [{ url: `/og/${s.slug}/${s.posts[0].slug}.png`, width: 1200, height: 630, alt: s.title }] : [];
  return {
    title: `${s.title} — Abishek Kumar`,
    description: s.summary,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Abishek Kumar", title: s.title, description: s.summary, images },
    twitter: { card: "summary_large_image", title: s.title, description: s.summary, images },
  };
}

export default async function SeriesPage({ params }: Props) {
  const s = getSeries((await params).series);
  if (!s) notFound();
  return (
    <main className="doc">
      <Link href="/blog" className="back-link">&larr; All writing</Link>
      <h1>{s.title}</h1>
      <p className="lede">{s.summary}</p>
      <ol className="post-list roomy">
        {s.posts.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/blog/${s.slug}/${p.slug}`}>
              <span className="n">{i + 1}</span>
              <span className="t">{p.title}<small>{p.verdict || p.summary}</small></span>
              <span className="m">{p.when}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
