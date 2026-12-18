import { MetadataRoute } from "next";
import { categories, tools } from "@/data/tools";
import { prompts } from "@/data/prompts";
import { getPromptShowcaseById } from "@/data/prompt-showcases";
import { githubTopicCollections } from "@/data/github-topics";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/prompts`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/github`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  githubTopicCollections.forEach((topic) => {
    urls.push({
      url: `${SITE_URL}/github/${topic.id}`,
      changeFrequency: "weekly",
      priority: 0.75,
    });
  });

  prompts.forEach((prompt) => {
    if (!getPromptShowcaseById(prompt.id)) return;
    urls.push({
      url: `${SITE_URL}/prompts/${prompt.id}`,
      lastModified: prompt.updatedAt || prompt.createdAt,
      changeFrequency: "monthly",
      priority: prompt.hot ? 0.8 : 0.65,
    });
  });

  tools.slice(0, 150).forEach((tool) => {
    urls.push({
      url: `${SITE_URL}/tool/${tool.id}`,
      changeFrequency: "monthly",
      priority: tool.featured ? 0.72 : 0.58,
    });
  });

  // Category pages
  categories.forEach((category) => {
    urls.push({
      url: `${SITE_URL}/category/${category.id}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  return urls;
}
