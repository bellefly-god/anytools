'use client';

import { Header } from '@/components/Header';
import { CategoryNav } from '@/components/CategoryNav';
import { ToolGrid } from '@/components/ToolCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { categories, getToolById, type Tool } from '@/data/tools';
import { categoryGuides } from '@/data/category-guides';
import { githubTopicCollections } from '@/data/github-topics';

interface CategoryClientProps {
  category: typeof categories[0];
  tools: Tool[];
  subCategories: string[];
  activeCategory: string;
}

export function CategoryClient({ category, tools, subCategories, activeCategory }: CategoryClientProps) {
  const { t, lang } = useLanguage();
  const guide = categoryGuides[category.id];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      {/* Hero */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backHome}
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-3xl font-bold">{lang === 'zh' ? category.name : category.nameEn}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {lang === 'zh' ? category.description : (category.descriptionEn || category.description)}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-500">
            {t.totalCollected} {tools.length} {t.toolsCount}
          </p>
        </div>
      </section>

      {/* 分类导语：放在 H1 与卡片之间 */}
      {guide && lang === 'zh' && (
        <section className="border-b border-gray-200 bg-white px-4 py-8 dark:border-gray-800 dark:bg-gray-900 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/50 p-6 dark:border-blue-900/60 dark:from-blue-950/20 dark:via-gray-900 dark:to-emerald-950/10 lg:p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                关于{category.name}：怎么选、适合谁
              </h2>
              <p className="mt-4 text-base leading-8 text-gray-700 dark:text-gray-300">
                {guide.intro}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-white/80 bg-white/80 p-5 dark:border-gray-800 dark:bg-gray-900/70">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    怎么选：3 条实用原则
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {guide.howToChoose.map((item, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl border border-white/80 bg-white/80 p-5 dark:border-gray-800 dark:bg-gray-900/70">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    常见问题
                  </h3>
                  <div className="mt-3 space-y-4">
                    {guide.faq.map((item, index) => (
                      <div key={index}>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                          {item.q}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="font-medium text-gray-900 dark:text-white">相关专题</span>
                {guide.relatedTopics.map((topicId) => {
                  const topic = githubTopicCollections.find((item) => item.id === topicId);
                  if (!topic) return null;
                  return (
                    <Link
                      key={topicId}
                      href={`/github/${topicId}`}
                      className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                    >
                      {topic.title}
                    </Link>
                  );
                })}
                <span className="ml-2 font-medium text-gray-900 dark:text-white">重点工具</span>
                {guide.relatedTools.map((toolId) => {
                  const tool = getToolById(toolId);
                  if (!tool) return null;
                  return (
                    <Link
                      key={toolId}
                      href={`/tool/${toolId}`}
                      className="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
                    >
                      {tool.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Nav */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CategoryNav activeCategory={activeCategory} />
        </div>
      </section>

      {/* Tools */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {subCategories.length > 1 ? (
            <div className="space-y-8">
              {subCategories.map((subCat) => {
                const subTools = tools.filter((t) => 
                  lang === 'zh' ? t.subCategory === subCat : (t.subCategoryEn || t.subCategory) === subCat
                );
                // 获取英文子分类名
                const displaySubCat = lang === 'en' 
                  ? tools.find(t => t.subCategory === subCat)?.subCategoryEn || subCat 
                  : subCat;
                return (
                  <div key={subCat}>
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      {displaySubCat}
                      <span className="text-sm font-normal text-gray-500">
                        ({subTools.length})
                      </span>
                    </h2>
                    <ToolGrid tools={subTools} />
                  </div>
                );
              })}
            </div>
          ) : (
            <ToolGrid tools={tools} />
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400">
            {t.footer}
          </p>
        </div>
      </footer>
    </div>
  );
}
