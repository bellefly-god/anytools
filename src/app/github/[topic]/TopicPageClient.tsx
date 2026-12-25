'use client';

import Link from 'next/link';
import { ArrowLeft, ExternalLink, Tag } from 'lucide-react';
import { Header } from '@/components/Header';
import { type GitHubTopicCollection } from '@/data/github-topics';
import { categories, getToolById, hasToolPage } from '@/data/tools';
import { useLanguage } from '@/contexts/LanguageContext';

export function TopicPageClient({ topic }: { topic: GitHubTopicCollection }) {
  const { lang } = useLanguage();
  const relatedCategories = topic.relatedCategories
    .map((id) => categories.find((category) => category.id === id))
    .filter(Boolean);
  const relatedTools = topic.relatedTools
    .map((id) => getToolById(id))
    .filter((tool) => tool && hasToolPage(tool.id));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <section className="border-b border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/github"
            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'zh' ? '返回 GitHub 专题' : 'Back to GitHub topics'}
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl dark:text-white">
            {lang === 'zh' ? topic.title : topic.titleEn}
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-600 dark:text-gray-400">
            {lang === 'zh' ? topic.intro : topic.introEn}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {topic.searchTerms.map((term) => (
              <span
                key={term}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 对比 / 选型段 + 内链 */}
      <section className="px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-cyan-50/50 p-6 dark:border-blue-900/60 dark:from-blue-950/20 dark:via-gray-900 dark:to-cyan-950/10">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {lang === 'zh' ? '怎么选：先看这几个维度' : 'How to choose'}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-700 dark:text-gray-300">
              {lang === 'zh' ? topic.selectionGuide : topic.selectionGuideEn}
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              {lang === 'zh' ? '相关分类' : 'Related categories'}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedCategories.map((category) => (
                <Link
                  key={category!.id}
                  href={`/category/${category!.id}`}
                  className="rounded-full bg-gray-100 px-3 py-1.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-blue-950/30 dark:hover:text-blue-300"
                >
                  {category!.icon} {lang === 'zh' ? category!.name : category!.nameEn}
                </Link>
              ))}
            </div>

            <h2 className="mt-5 text-base font-semibold text-gray-900 dark:text-white">
              {lang === 'zh' ? '延伸工具' : 'Related tools'}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedTools.map((tool) => (
                <Link
                  key={tool!.id}
                  href={`/tool/${tool!.id}`}
                  className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:border-blue-300 hover:text-blue-700 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-800 dark:hover:text-blue-300"
                >
                  {tool!.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {lang === 'zh' ? `收录仓库（${topic.repos.length}）` : `Curated repositories (${topic.repos.length})`}
            </h2>
            <span className="text-sm text-gray-500">
              {lang === 'zh' ? '已核验仓库可访问' : 'Verified repositories'}
            </span>
          </div>

          <div className="space-y-5">
            {topic.repos.map((repo) => (
              <article
                key={repo.repo}
                className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950/30 dark:text-blue-300">
                        {lang === 'zh' ? repo.category : (repo.categoryEn || repo.category)}
                      </span>
                      {repo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="truncate text-xl font-semibold text-gray-900 dark:text-white">
                      {repo.repo}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                      {lang === 'zh' ? repo.description : (repo.descriptionEn || repo.description)}
                    </p>
                    <div className="mt-4 rounded-2xl bg-gray-50 p-4 dark:bg-gray-950/70">
                      <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                        <Tag className="h-4 w-4" />
                        {lang === 'zh' ? '适合谁' : 'Best for'}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {lang === 'zh' ? repo.audience : (repo.audienceEn || repo.audience)}
                      </p>
                    </div>
                  </div>

                  <div className="flex lg:w-48 lg:justify-end">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                      {lang === 'zh' ? '打开仓库' : 'Open repo'}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
