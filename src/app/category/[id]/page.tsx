import { getToolsByCategory, getCategoryById, categories } from '@/data/tools';
import type { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site';
import { notFound } from 'next/navigation';
import { CategoryClient } from './CategoryClient';
import { categoryGuides } from '@/data/category-guides';

interface CategoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    id: category.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const category = getCategoryById(id);
  if (!category) notFound();

  const title = `${category.name} · ${category.nameEn}`;
  const guide = categoryGuides[id];
  const description = guide ? `${guide.intro.slice(0, 110)}…` : category.description;
  const url = absoluteUrl(`/category/${category.id}`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary', title, description },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params;
  const category = getCategoryById(id);
  
  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(id);

  // 按子分类分组
  const subCategories = [...new Set(tools.map((t) => t.subCategory).filter(Boolean))];

  return (
    <CategoryClient 
      category={category} 
      tools={tools} 
      subCategories={subCategories as string[]}
      activeCategory={id}
    />
  );
}
