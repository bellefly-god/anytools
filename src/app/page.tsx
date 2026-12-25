'use client';

import Link from 'next/link';
import { ArrowRight, FolderKanban, Sparkles, Layers, Wrench } from 'lucide-react';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { CategoryGrid } from '@/components/CategoryNav';
import { ToolGrid } from '@/components/ToolCard';
import { githubTopicCollections } from '@/data/github-topics';
import { categories, getFeaturedTools, tools } from '@/data/tools';
import { useLanguage } from '@/contexts/LanguageContext';

const homeTopicIds = ['ai-agents', 'mcp', 'browser-automation'];

export default function HomePage() {
  const { t, lang } = useLanguage();
  const featuredTools = getFeaturedTools().slice(0, 8);
  const homeTopics = homeTopicIds
    .map((id) => githubTopicCollections.find((topic) => topic.id === id))
    .filter(Boolean);

  const entryCards = [
    {
      href: '#categories',
      icon: <Wrench className="h-5 w-5" />,
      title: lang === 'zh' ? '工具库' : 'Tool directory',
      desc:
        lang === 'zh'
          ? `${tools.length} 个工具，按 ${categories.length} 个分类整理；有详情页的工具可看平台、价格和同类推荐，其余卡片直链官网。`
          : `${tools.length} tools across ${categories.length} categories. Tools with detail pages show platforms, pricing, and related picks; others link straight to the official site.`,
      cta: lang === 'zh' ? '按分类浏览工具' : 'Browse categories',
    },
    {
      href: '/github',
      icon: <FolderKanban className="h-5 w-5" />,
      title: lang === 'zh' ? 'GitHub 专题' : 'GitHub topics',
      desc:
        lang === 'zh'
          ? 'MCP、AI Skills、AI Rules、AI Agents、浏览器自动化、RAG 六个专题，每个专题 10–14 个已核验仓库，附选型建议。'
          : 'Six curated topics — MCP, AI skills, AI rules, AI agents, browser automation, and RAG — each with 10–14 verified repositories and selection notes.',
      cta: lang === 'zh' ? '查看全部专题' : 'View all topics',
    },
    {
      href: '#featured',
      icon: <Layers className="h-5 w-5" />,
      title: lang === 'zh' ? '精选工具' : 'Featured tools',
      desc:
        lang === 'zh'
          ? '从 12 个分类各挑 2 个高频工具，共 24 个精选；首页先放 8 个，减少选择成本。'
          : 'Two frequently used tools from each of the 12 categories, 24 featured picks in total; the homepage shows eight to reduce choice overload.',
      cta: lang === 'zh' ? '看首页 8 个精选' : 'See eight picks',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-950 dark:to-gray-900">
      <Header />

      <section className="overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.18),_transparent_30%),linear-gradient(to_bottom,_rgba(255,255,255,0.96),_rgba(248,250,252,0.96))] py-16 px-4 sm:px-6 lg:px-8 dark:bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.20),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.16),_transparent_30%),linear-gradient(to_bottom,_rgba(3,7,18,0.96),_rgba(10,15,28,0.96))]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/85 px-4 py-1.5 text-sm text-blue-700 backdrop-blur-sm dark:border-blue-900 dark:bg-blue-950/25 dark:text-blue-300">
              <Sparkles className="h-4 w-4" />
              {lang === 'zh' ? 'AI 工具、MCP 与 GitHub 热门专题' : 'AI tools, MCP, and trending GitHub topics'}
            </div>
            <h1 className="mx-auto max-w-5xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
              {t.heroTitle}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-400 sm:text-xl">
              {lang === 'zh'
                ? 'AnyTools 收口成一个更清楚的开发者资源入口：按分类找工具，按专题看 GitHub 项目，只保留工具与专题两条主线。'
                : 'AnyTools is now a cleaner developer resource hub: find tools by category and explore GitHub projects by topic, with two clear paths instead of a mixed feed.'}
            </p>

            <div className="mx-auto mt-10 max-w-4xl">
              <SearchBar />
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="#categories"
                className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
              >
                {lang === 'zh' ? '按分类找工具' : 'Browse tools by category'}
              </Link>
              <Link
                href="/github"
                className="rounded-full border border-gray-200 bg-white/90 px-5 py-2.5 text-sm text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/20"
              >
                {lang === 'zh' ? 'GitHub 专题' : 'GitHub topics'}
              </Link>
              <Link
                href="#featured"
                className="rounded-full border border-gray-200 bg-white/90 px-5 py-2.5 text-sm text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/20"
              >
                {lang === 'zh' ? '精选工具' : 'Featured tools'}
              </Link>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              {t.totalTools}{' '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">{tools.length}</span> {t.tools}
              {' · '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">{categories.length}</span> {t.categories}
              {' · '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">{githubTopicCollections.length}</span>{' '}
              {lang === 'zh' ? '个专题' : 'topics'}
            </p>
          </div>
        </div>
      </section>

      {/* 3 个入口 */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {entryCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-3xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-900"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                  {card.icon}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {card.desc}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 group-hover:text-blue-700 dark:text-blue-400">
                  {card.cta}
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8 个精选 */}
      <section id="featured" className="scroll-mt-20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {lang === 'zh' ? '精选工具：先从这 8 个开始' : 'Featured tools: start with these eight'}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {lang === 'zh'
                  ? `全站共 ${getFeaturedTools().length} 个精选，每个分类 2 个；首页只展示 8 个，避免信息过载。`
                  : `${getFeaturedTools().length} featured picks in total, two per category; the homepage shows eight to keep things focused.`}
              </p>
            </div>
            <Link
              href="#categories"
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              {lang === 'zh' ? '浏览全部分类' : 'Browse all categories'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ToolGrid tools={featuredTools} />
        </div>
      </section>

      {/* 3 个专题 */}
      <section className="bg-gradient-to-r from-slate-50 to-blue-50/40 py-10 px-4 dark:from-gray-900/40 dark:to-blue-950/10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {lang === 'zh' ? 'GitHub 专题：3 个先看' : 'GitHub topics: three to start with'}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {lang === 'zh'
                  ? '每个专题 10–14 个已核验仓库，附“适合谁”和选型建议；完整 6 个专题在 GitHub 频道。'
                  : 'Each topic has 10–14 verified repositories with audience notes and selection guidance; all six live in the GitHub section.'}
              </p>
            </div>
            <Link
              href="/github"
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              {lang === 'zh' ? '查看全部 6 个专题' : 'View all six topics'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {homeTopics.map((topic) => (
              <Link
                key={topic!.id}
                href={`/github/${topic!.id}`}
                className="rounded-3xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-900"
              >
                <div className="mb-3 flex items-center gap-2 text-blue-700 dark:text-blue-300">
                  <FolderKanban className="h-5 w-5" />
                  <span className="font-semibold">
                    {lang === 'zh' ? topic!.title : topic!.titleEn}
                  </span>
                </div>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {lang === 'zh' ? topic!.summary : topic!.summaryEn}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topic!.searchTerms.slice(0, 3).map((term) => (
                    <span
                      key={term}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12 个分类 */}
      <section id="categories" className="scroll-mt-20 bg-gray-50 py-10 px-4 dark:bg-gray-900/50 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t.allCategories}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {lang === 'zh'
                ? '6 个主分类带导语、选型建议和 FAQ；每个分类页都直链相关专题与重点工具。'
                : 'Six main categories include intros, selection tips, and FAQs; every category links to related topics and key tools.'}
            </p>
          </div>
          <CategoryGrid />
        </div>
      </section>
    </div>
  );
}
