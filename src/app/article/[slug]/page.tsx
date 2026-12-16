import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/mockNews";
import { ArticleDetailClient } from "@/components/news/ArticleDetailClient";
import { HeroSkeleton } from "@/components/news/CardSkeleton";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article, 3);

  return <ArticleDetailClient article={article} related={related} />;
}

function ArticleDetailFallback() {
  return (
    <div className="w-full space-y-8">
      <div className="skeleton-shimmer h-9 w-40 rounded-full" />
      <HeroSkeleton />
    </div>
  );
}

export default function ArticleDetailPage({
  params,
}: PageProps<"/article/[slug]">) {
  return (
    <Suspense fallback={<ArticleDetailFallback />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}
