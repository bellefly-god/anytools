import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getToolById, hasToolPage, toolPageTools } from '@/data/tools';
import { ToolDetailClient } from './ToolDetailClient';
import { absoluteUrl } from '@/lib/site';

type ToolPageProps = {
  params: Promise<{ id: string }>;
};

// 只生成白名单内的 150 个工具页；其余 /tool/* 直接 404，避免薄页被收录
export const dynamicParams = false;

export async function generateStaticParams() {
  return toolPageTools.map((tool) => ({ id: tool.id }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { id } = await params;
  const tool = getToolById(id);

  if (!tool || !hasToolPage(id)) {
    return {
      title: '工具未找到',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = `${tool.name}：${tool.description}。查看平台支持、价格模式、标签与官网入口。`;

  return {
    title: `${tool.name} 工具详情`,
    description,
    alternates: {
      canonical: absoluteUrl(`/tool/${tool.id}`),
    },
    openGraph: {
      title: `${tool.name} | AnyTools`,
      description,
      url: absoluteUrl(`/tool/${tool.id}`),
      type: 'article',
      images: tool.icon ? [{ url: tool.icon, alt: tool.name }] : undefined,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { id } = await params;
  const tool = getToolById(id);

  if (!tool || !hasToolPage(id)) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    url: tool.url,
    applicationCategory: tool.category,
    inLanguage: 'zh-CN',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolDetailClient tool={tool} />
    </>
  );
}
