import { MetadataRoute } from "next";
import { categories, toolPageTools } from "@/data/tools";
import { githubTopicCollections } from "@/data/github-topics";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const urls: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/github`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // GitHub 专题（6 个）
  githubTopicCollections.forEach((topic) => {
    urls.push({
      url: `${SITE_URL}/github/${topic.id}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  });

  // 工具分类（12 个）
  categories.forEach((category) => {
    urls.push({
      url: `${SITE_URL}/category/${category.id}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  // 只输出有独立详情页的 150 个工具
  toolPageTools.forEach((tool) => {
    urls.push({
      url: `${SITE_URL}/tool/${tool.id}`,
      lastModified,
      changeFrequency: "monthly",
      priority: tool.featured ? 0.7 : 0.58,
    });
  });

  return urls;
}
