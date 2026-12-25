// 工具分类
// 数据说明：按 id 去重；原 business/media/security/no-code 已并入对应主分类。
// 工具详情页只生成 toolPageTools 中的 150 个（跨 12 个分类），其余工具在分类页直链官网。
export const categories = [
  {
    "id": "ai-tools",
    "name": "AI 工具",
    "nameEn": "AI Tools",
    "icon": "🤖",
    "description": "AI 对话、绘图、编程、视频、音频工具",
    "descriptionEn": "AI chat, image generation, coding, video, audio tools",
    "color": "#8B5CF6"
  },
  {
    "id": "ai-models",
    "name": "AI 模型",
    "nameEn": "AI Models",
    "icon": "🧠",
    "description": "大语言模型、绘图模型、视频模型",
    "descriptionEn": "Large language models, image models, video models",
    "color": "#EC4899"
  },
  {
    "id": "dev-tools",
    "name": "开发者工具",
    "nameEn": "Dev Tools",
    "icon": "👨‍💻",
    "description": "部署、数据库、支付、监控工具",
    "descriptionEn": "Deployment, database, payment, monitoring tools",
    "color": "#10B981"
  },
  {
    "id": "web3-tools",
    "name": "Web3 工具",
    "nameEn": "Web3 Tools",
    "icon": "🌐",
    "description": "钱包、DeFi、NFT、开发框架",
    "descriptionEn": "Wallet, DeFi, NFT, development frameworks",
    "color": "#F59E0B"
  },
  {
    "id": "productivity",
    "name": "效率工具",
    "nameEn": "Productivity",
    "icon": "⚡",
    "description": "效率启动器、浏览器、任务管理",
    "descriptionEn": "Launchers, browsers, task management",
    "color": "#3B82F6"
  },
  {
    "id": "design",
    "name": "绘图设计",
    "nameEn": "Design",
    "icon": "🎨",
    "description": "UI 设计、图标、配色工具",
    "descriptionEn": "UI design, icons, color tools",
    "color": "#EF4444"
  },
  {
    "id": "learning",
    "name": "学习平台",
    "nameEn": "Learning",
    "icon": "📚",
    "description": "在线课程、编程学习、技能提升",
    "descriptionEn": "Online courses, coding learning, skill development",
    "color": "#0EA5E9"
  },
  {
    "id": "promotion",
    "name": "推广平台",
    "nameEn": "Promotion",
    "icon": "🚀",
    "description": "产品发布、创业社区、营销推广",
    "descriptionEn": "Product launch, startup community, marketing",
    "color": "#D946EF"
  },
  {
    "id": "marketing",
    "name": "营销工具",
    "nameEn": "Marketing",
    "icon": "📈",
    "description": "数据分析、社媒运营、邮件营销",
    "descriptionEn": "Analytics, social media, email marketing",
    "color": "#06B6D4"
  },
  {
    "id": "documents",
    "name": "文档处理",
    "nameEn": "Documents",
    "icon": "📄",
    "description": "笔记、文档协作、知识管理",
    "color": "#84CC16"
  },
  {
    "id": "life-tools",
    "name": "生活小工具",
    "nameEn": "Life Tools",
    "icon": "🏠",
    "description": "图片处理、翻译、计算器等实用工具",
    "descriptionEn": "Image processing, translation, calculators and utilities",
    "color": "#F97316"
  },
  {
    "id": "online-tools",
    "name": "在线小工具",
    "nameEn": "Online Tools",
    "icon": "🔧",
    "description": "图片压缩、PDF转换、JSON处理、编码转换",
    "descriptionEn": "Image compression, PDF conversion, JSON tools, encoding",
    "color": "#14B8A6"
  }
];

export interface Tool {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  url: string;
  icon?: string;
  screenshot?: string;
  category: string;
  subCategory?: string;
  subCategoryEn?: string;
  tags: string[];
  pricing: 'free' | 'freemium' | 'paid' | 'open-source';
  platform: ('web' | 'mac' | 'windows' | 'linux' | 'ios' | 'android' | 'api')[];
  featured: boolean;
  hot?: boolean;
  type: 'tool' | 'website' | 'ai-model' | 'library';
}

export const tools: Tool[] = [
  {
    "id": "adobe-firefly",
    "name": "Adobe Firefly",
    "description": "Adobe AI 图像",
    "url": "https://adobe.com/firefly",
    "icon": "https://adobe.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 图像",
    "tags": [
      "AI",
      "图像",
      "Adobe"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aiva",
    "name": "AIVA",
    "description": "AI 配乐生成",
    "url": "https://aiva.ai",
    "icon": "https://aiva.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "配乐"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "anyword",
    "name": "Anyword",
    "description": "AI 营销文案",
    "url": "https://anyword.com",
    "icon": "https://anyword.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "营销",
      "数据"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "beautiful-ai",
    "name": "Beautiful.ai",
    "description": "AI 幻灯片设计",
    "url": "https://beautiful.ai",
    "icon": "https://beautiful.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "AI",
      "演示",
      "自动"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "bolt",
    "name": "Bolt.new",
    "description": "一句话生成全栈应用",
    "descriptionEn": "Full-stack app in one prompt",
    "url": "https://bolt.new",
    "icon": "https://bolt.new/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "全栈",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "botpress",
    "name": "Botpress",
    "description": "开源聊天机器人",
    "url": "https://botpress.io",
    "icon": "https://botpress.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "botsonic",
    "name": "Botsonic",
    "description": "AI 客服机器人",
    "url": "https://botsonic.com",
    "icon": "https://botsonic.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "客服"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "chatbase",
    "name": "Chatbase",
    "description": "AI 聊天机器人",
    "descriptionEn": "AI chatbot builder",
    "url": "https://chatbase.co",
    "icon": "https://chatbase.co/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "客服"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "chatgpt",
    "name": "ChatGPT",
    "description": "最智能的对话 AI",
    "descriptionEn": "Smartest conversational AI",
    "url": "https://chat.openai.com",
    "icon": "https://cdn.oaistatic.com/assets/apple-touch-icon-mz9nytnj.webp",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "GPT"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "civitai-models",
    "name": "CivitAI",
    "description": "AI 模型社区",
    "descriptionEn": "AI model community",
    "url": "https://civitai.com",
    "icon": "https://civitai.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "模型",
      "社区",
      "AI"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "claude",
    "name": "Claude",
    "description": "最懂编程的 AI",
    "descriptionEn": "Best AI for coding",
    "url": "https://claude.ai",
    "icon": "https://claude.ai/images/claude_app_icon.png",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "编程"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "claude-code",
    "name": "Claude Code",
    "description": "命令行 AI 编程",
    "descriptionEn": "CLI AI coding",
    "url": "https://claude.ai/code",
    "icon": "https://claude.ai/images/claude_app_icon.png",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "终端"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "cline",
    "name": "Cline",
    "description": "自主编程代理",
    "descriptionEn": "Autonomous coding agent",
    "url": "https://github.com/cline/cline",
    "icon": "https://github.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "Agent",
      "编程"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "codegeex",
    "name": "CodeGeeX",
    "description": "国产免费编程助手",
    "url": "https://codegeex.cn",
    "icon": "https://codegeex.cn/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "codeium",
    "name": "Codeium",
    "description": "40 种语言免费补全",
    "url": "https://codeium.com",
    "icon": "https://codeium.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "continue-dev",
    "name": "Continue",
    "description": "VS Code AI 插件",
    "descriptionEn": "VS Code AI plugin",
    "url": "https://continue.dev",
    "icon": "https://continue.dev/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "VS Code"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "copy-ai",
    "name": "Copy.ai",
    "description": "AI 文案生成",
    "descriptionEn": "AI copywriting",
    "url": "https://copy.ai",
    "icon": "https://copy.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "文案",
      "营销"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cursor",
    "name": "Cursor",
    "description": "最聪明的代码编辑器",
    "descriptionEn": "Smartest code editor",
    "url": "https://cursor.sh",
    "icon": "https://cursor.sh/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "IDE"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "customgpt",
    "name": "CustomGPT",
    "description": "企业 AI 聊天",
    "url": "https://customgpt.ai",
    "icon": "https://customgpt.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "d-id",
    "name": "D-ID",
    "description": "AI 虚拟人视频",
    "url": "https://d-id.com",
    "icon": "https://d-id.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "虚拟人"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dall-e",
    "name": "DALL-E",
    "description": "OpenAI 图像生成",
    "url": "https://openai.com/dall-e",
    "icon": "https://openai.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 图像",
    "tags": [
      "AI",
      "图像",
      "OpenAI"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dalle",
    "name": "DALL-E 3",
    "description": "DALL-E 文字理解强",
    "descriptionEn": "DALL-E strong text understanding",
    "url": "https://openai.com/dall-e-3",
    "icon": "https://cdn.oaistatic.com/assets/apple-touch-icon-mz9nytnj.webp",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "AI",
      "绘图",
      "OpenAI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dante-ai",
    "name": "Dante AI",
    "description": "AI 知识库聊天",
    "url": "https://dante-ai.com",
    "icon": "https://dante-ai.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "知识库"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "deepseek",
    "name": "DeepSeek",
    "description": "DeepSeek 性价比王",
    "descriptionEn": "Best value AI model",
    "url": "https://deepseek.com",
    "icon": "https://deepseek.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "编程"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "descript",
    "name": "Descript",
    "description": "AI 视频/音频编辑",
    "url": "https://descript.com",
    "icon": "https://descript.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "编辑",
      "转录"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "devin-ai",
    "name": "Devin",
    "description": "AI 软件工程师",
    "descriptionEn": "AI software engineer",
    "url": "https://devin.ai",
    "icon": "https://devin.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "工程师",
      "Agent"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "devin",
    "name": "Devin",
    "description": "AI 自己写代码",
    "url": "https://devin.ai",
    "icon": "https://www.cognition.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "自动化"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "description": "最自然的 AI 语音",
    "descriptionEn": "Most natural AI voice",
    "url": "https://elevenlabs.io",
    "icon": "https://elevenlabs.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "语音",
      "合成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "flux",
    "name": "Flux",
    "description": "开源图像生成",
    "url": "https://flux1.ai",
    "icon": "https://flux1.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 图像",
    "tags": [
      "AI",
      "图像",
      "开源"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "followpack",
    "name": "FollowPack",
    "description": "AI 会议跟进邮件生成工具，10 秒完成会议记录到专业跟进包",
    "descriptionEn": "AI meeting follow-up tool, turn notes into professional emails in 10 seconds",
    "url": "https://followpack.pagecleans.com",
    "icon": "https://followpack.pagecleans.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "会议",
      "邮件",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "gamma",
    "name": "Gamma",
    "description": "AI 演示文稿",
    "descriptionEn": "AI presentations",
    "url": "https://gamma.app",
    "icon": "https://gamma.app/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "AI",
      "演示",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "gemini",
    "name": "Gemini",
    "description": "100 万 token 上下文",
    "descriptionEn": "1M token context window",
    "url": "https://gemini.google.com",
    "icon": "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "Google"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "github-copilot",
    "name": "GitHub Copilot",
    "description": "最强代码补全",
    "descriptionEn": "Best code completion",
    "url": "https://github.com/features/copilot",
    "icon": "https://github.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "GitHub"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "grammarly",
    "name": "Grammarly",
    "description": "AI 语法检查",
    "descriptionEn": "AI grammar checker",
    "url": "https://grammarly.com",
    "icon": "https://grammarly.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "语法",
      "检查"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "grok",
    "name": "Grok",
    "description": "实时联网真搜索",
    "descriptionEn": "Real-time web search",
    "url": "https://x.ai",
    "icon": "https://x.ai/images/grok-logo.png",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "实时"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "heygen",
    "name": "HeyGen",
    "description": "AI 数字人视频",
    "url": "https://heygen.com",
    "icon": "https://heygen.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "数字人"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hypotenuse-ai",
    "name": "Hypotenuse AI",
    "description": "电商内容生成",
    "url": "https://hypotenuse.ai",
    "icon": "https://hypotenuse.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "电商",
      "批量"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ideogram",
    "name": "Ideogram",
    "description": "文字渲染最精准",
    "descriptionEn": "Most accurate text rendering",
    "url": "https://ideogram.ai",
    "icon": "https://ideogram.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "AI",
      "绘图",
      "文字"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "jasper",
    "name": "Jasper",
    "description": "AI 内容生成",
    "descriptionEn": "AI content generation",
    "url": "https://jasper.ai",
    "icon": "https://jasper.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "营销"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "kilo-code",
    "name": "Kilo Code",
    "description": "开源 AI 编程代理",
    "descriptionEn": "Open-source AI coding agent",
    "url": "https://kilocode.ai",
    "icon": "https://kilocode.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "kimi",
    "name": "Kimi",
    "description": "国产长文本之王",
    "descriptionEn": "Chinese long-text champion",
    "url": "https://kimi.moonshot.cn",
    "icon": "https://statics.moonshot.cn/kimi-chat/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "长文本"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "kling",
    "name": "Kling",
    "description": "快手 AI 视频",
    "url": "https://klingai.com",
    "icon": "https://klingai.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "快手"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "komo-search",
    "name": "Komo Search",
    "description": "隐私 AI 搜索",
    "descriptionEn": "Privacy-focused AI search",
    "url": "https://komo.ai",
    "icon": "https://komo.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 搜索",
    "tags": [
      "搜索",
      "隐私",
      "AI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "krea-ai",
    "name": "Krea AI",
    "description": "AI 图像增强",
    "descriptionEn": "AI image enhancement",
    "url": "https://krea.ai",
    "icon": "https://krea.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "图像",
      "AI",
      "增强"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "krisp",
    "name": "Krisp",
    "description": "AI 降噪工具",
    "url": "https://krisp.ai",
    "icon": "https://krisp.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "降噪",
      "会议"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "leonardo",
    "name": "Leonardo AI",
    "description": "游戏素材一键生成",
    "url": "https://leonardo.ai",
    "icon": "https://leonardo.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "AI",
      "绘图",
      "游戏"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "lex-page",
    "name": "Lex",
    "description": "AI 写作工具",
    "descriptionEn": "AI writing tool",
    "url": "https://lex.page",
    "icon": "https://lex.page/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "写作",
      "AI",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "lovable",
    "name": "Lovable",
    "description": "自然语言写应用",
    "url": "https://lovable.dev",
    "icon": "https://lovable.dev/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "全栈",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "luma-dream-machine",
    "name": "Luma Dream Machine",
    "description": "高质量 AI 视频",
    "url": "https://lumalabs.ai",
    "icon": "https://lumalabs.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "高质量"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "midjourney",
    "name": "Midjourney",
    "description": "艺术感最强的绘图",
    "descriptionEn": "Most artistic AI imaging",
    "url": "https://midjourney.com",
    "icon": "https://www.midjourney.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 绘图",
    "tags": [
      "AI",
      "绘图",
      "艺术"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "monica-ai",
    "name": "Monica",
    "description": "浏览器 AI 助手",
    "descriptionEn": "Browser AI assistant",
    "url": "https://monica.im",
    "icon": "https://monica.im/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "浏览器",
      "AI",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "mubert",
    "name": "Mubert",
    "description": "AI 环境音乐",
    "url": "https://mubert.com",
    "icon": "https://mubert.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "环境"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "murf",
    "name": "Murf",
    "description": "AI 配音工具",
    "url": "https://murf.ai",
    "icon": "https://murf.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "配音",
      "语音"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "nightcafe",
    "name": "NightCafe",
    "description": "AI 艺术社区",
    "url": "https://creator.nightcafe.studio",
    "icon": "https://creator.nightcafe.studio/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 图像",
    "tags": [
      "AI",
      "图像",
      "社区"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "openhands",
    "name": "OpenHands",
    "description": "AI 软件工程师",
    "descriptionEn": "AI software engineer",
    "url": "https://github.com/All-Hands-AI/OpenHands",
    "icon": "https://github.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "工程师",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "opus-clip",
    "name": "Opus Clip",
    "description": "AI 短视频剪辑",
    "url": "https://opus.pro",
    "icon": "https://opus.pro/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "短视频",
      "剪辑"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "description": "AI 搜索答案精准",
    "descriptionEn": "Precise AI search answers",
    "url": "https://perplexity.ai",
    "icon": "https://www.perplexity.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "搜索",
      "研究"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "pika",
    "name": "Pika",
    "description": "AI 视频创作",
    "url": "https://pika.art",
    "icon": "https://pika.art/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "动画"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "pitch",
    "name": "Pitch",
    "description": "团队演示工具",
    "url": "https://pitch.com",
    "icon": "https://pitch.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "AI",
      "演示",
      "团队"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "playht",
    "name": "Play.ht",
    "description": "AI 语音生成",
    "url": "https://play.ht",
    "icon": "https://play.ht/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "语音",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "prezi",
    "name": "Prezi",
    "description": "缩放演示工具",
    "url": "https://prezi.com",
    "icon": "https://prezi.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "演示",
      "缩放",
      "动态"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pseudorite",
    "name": "Pseudorite",
    "description": "小说写作 AI",
    "descriptionEn": "Novel writing AI",
    "url": "https://pseudorite.com",
    "icon": "https://pseudorite.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "写作",
      "AI",
      "小说"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "rask-ai",
    "name": "Rask.ai",
    "description": "视频翻译配音",
    "descriptionEn": "Video translation & dubbing",
    "url": "https://rask.ai",
    "icon": "https://rask.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "视频",
      "翻译",
      "AI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "runway",
    "name": "Runway",
    "description": "Gen-3 视频生成最强",
    "descriptionEn": "Gen-3 best video generation",
    "url": "https://runway.ml",
    "icon": "https://runwayml.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "rytr",
    "name": "Rytr",
    "description": "AI 写作助手",
    "url": "https://rytr.me",
    "icon": "https://rytr.me/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sitegpt",
    "name": "SiteGPT",
    "description": "网站 AI 聊天",
    "url": "https://sitegpt.ai",
    "icon": "https://sitegpt.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "聊天",
      "网站"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "slidesai",
    "name": "SlidesAI",
    "description": "Google Slides AI",
    "url": "https://slidesai.io",
    "icon": "https://slidesai.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "AI",
      "演示",
      "Google"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sora",
    "name": "Sora",
    "description": "OpenAI 视频模型",
    "descriptionEn": "OpenAI video model",
    "url": "https://openai.com/sora",
    "icon": "https://cdn.oaistatic.com/assets/apple-touch-icon-mz9nytnj.webp",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "OpenAI"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "soundraw",
    "name": "Soundraw",
    "description": "AI 背景音乐",
    "url": "https://soundraw.io",
    "icon": "https://soundraw.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "背景"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "stable-diffusion",
    "name": "Stable Diffusion",
    "description": "开源 AI 绘画",
    "url": "https://stability.ai",
    "icon": "https://stability.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 图像",
    "tags": [
      "AI",
      "图像",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sudowrite",
    "name": "Sudowrite",
    "description": "AI 小说创作",
    "url": "https://sudowrite.com",
    "icon": "https://sudowrite.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "小说",
      "创意"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "suno",
    "name": "Suno",
    "description": "写歌神器出圈",
    "descriptionEn": "AI song creation sensation",
    "url": "https://suno.ai",
    "icon": "https://suno.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "synthesia",
    "name": "Synthesia",
    "description": "AI 企业视频",
    "url": "https://synthesia.io",
    "icon": "https://synthesia.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tome",
    "name": "Tome",
    "description": "AI 故事演示",
    "url": "https://tome.app",
    "icon": "https://tome.app/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 演示",
    "tags": [
      "AI",
      "演示",
      "故事"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "trae",
    "name": "Trae",
    "description": "字节出品 AI IDE",
    "url": "https://trae.ai",
    "icon": "https://www.trae.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "字节"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "udio",
    "name": "Udio",
    "description": "专业级 AI 音乐",
    "descriptionEn": "Professional AI music",
    "url": "https://udio.com",
    "icon": "https://www.udio.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "v0",
    "name": "v0.dev",
    "description": "Vercel 出品 UI 生成",
    "descriptionEn": "Vercel UI generator",
    "url": "https://v0.dev",
    "icon": "https://v0.dev/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "UI",
      "生成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "veed",
    "name": "VEED",
    "description": "在线视频编辑",
    "url": "https://veed.io",
    "icon": "https://veed.io/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 视频",
    "tags": [
      "AI",
      "视频",
      "在线"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "voiceflow",
    "name": "Voiceflow",
    "description": "AI 对话设计",
    "url": "https://voiceflow.com",
    "icon": "https://voiceflow.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 聊天机器人",
    "tags": [
      "AI",
      "对话",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "void-editor",
    "name": "Void Editor",
    "description": "开源 AI 编辑器",
    "descriptionEn": "Open-source AI editor",
    "url": "https://voideditor.com",
    "icon": "https://voideditor.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编辑器",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "whisper-web",
    "name": "Whisper Web",
    "description": "免费语音转文字",
    "descriptionEn": "Free speech-to-text",
    "url": "https://huggingface.co/spaces/openai/whisper",
    "icon": "https://huggingface.co/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "语音",
      "免费",
      "开源"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "windsurf",
    "name": "Windsurf",
    "description": "Windsurf 深度集成",
    "descriptionEn": "Deep AI integration",
    "url": "https://codeium.com/windsurf",
    "icon": "https://codeium.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "IDE"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "wordtune",
    "name": "Wordtune",
    "description": "AI 改写工具",
    "url": "https://wordtune.com",
    "icon": "https://wordtune.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "改写",
      "编辑"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "writer",
    "name": "Writer",
    "description": "企业 AI 写作",
    "url": "https://writer.com",
    "icon": "https://writer.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "企业",
      "风格"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "writesonic",
    "name": "Writesonic",
    "description": "AI 内容创作",
    "url": "https://writesonic.com",
    "icon": "https://writesonic.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "博客"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "quark-ai",
    "name": "夸克 AI",
    "description": "阿里全家桶工具",
    "url": "https://quark.cn",
    "icon": "https://quark.cn/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 搜索",
    "tags": [
      "AI",
      "搜索",
      "网盘"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wenxin",
    "name": "文心一言",
    "description": "百度搜索增强",
    "url": "https://yiyan.baidu.com",
    "icon": "https://nlp-eb.cdn.bcebos.com/static/eb/asset/logo.8a6b508d.png",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "百度"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "haimian",
    "name": "海绵音乐",
    "description": "字节免费音乐创作",
    "url": "https://haimian.com",
    "icon": "https://www.haimian.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "字节"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "metaso",
    "name": "秘塔 AI 搜索",
    "description": "无广告搜索直达",
    "descriptionEn": "Ad-free search engine",
    "url": "https://metaso.cn",
    "icon": "https://metaso.cn/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 搜索",
    "tags": [
      "AI",
      "搜索",
      "无广告"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "biling-ai",
    "name": "笔灵 AI",
    "description": "学术论文助手",
    "url": "https://ibiling.cn",
    "icon": "https://www.biling.ai/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "论文"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wangyi-tianyin",
    "name": "网易天音",
    "description": "网易音乐创作工具",
    "url": "https://tianyin.163.com",
    "icon": "https://tianyin.music.163.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "音乐",
      "网易"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wawa-xiezuo",
    "name": "蛙蛙写作",
    "description": "小说创作辅助",
    "url": "https://wawa.xin",
    "icon": "https://www.wawa.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "小说"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "xunfei-tingjian",
    "name": "讯飞听见",
    "description": "科大讯飞转写",
    "url": "https://tingjian.iflyrec.com",
    "icon": "https://www.xfyun.cn/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 音频",
    "tags": [
      "AI",
      "语音",
      "讯飞"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "xunfei-wenshu",
    "name": "讯飞文书",
    "description": "公文写作提效",
    "url": "https://xw.iflytek.com",
    "icon": "https://www.xfyun.cn/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 写作",
    "tags": [
      "AI",
      "写作",
      "公文"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "doubao",
    "name": "豆包",
    "description": "抖音同款 AI",
    "url": "https://doubao.com",
    "icon": "https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao/web/static/image/logo-doubao-overflow.png",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "字节"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tongyi",
    "name": "通义千问",
    "description": "阿里全家桶 AI",
    "url": "https://tongyi.aliyun.com",
    "icon": "https://img.alicdn.com/imgextra/i1/O1CN01AKUdEM1oPxOEbizq4_!!6000000005220-2-tps-512-512.png",
    "category": "ai-tools",
    "subCategory": "AI 对话",
    "tags": [
      "AI",
      "对话",
      "阿里"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tongyi-lingma",
    "name": "通义灵码",
    "description": "阿里云免费编程助手",
    "url": "https://tongyi.aliyun.com/lingma",
    "icon": "https://tongyi.aliyun.com/favicon.ico",
    "category": "ai-tools",
    "subCategory": "AI 编程",
    "tags": [
      "AI",
      "编程",
      "阿里"
    ],
    "pricing": "free",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "claude-4",
    "name": "Claude 4",
    "description": "Claude 4 编程最强",
    "descriptionEn": "Claude 4 best for coding",
    "url": "https://claude.ai",
    "icon": "https://claude.ai/images/claude_app_icon.png",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "Anthropic",
      "编程"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "api"
    ],
    "featured": true,
    "hot": true,
    "type": "ai-model"
  },
  {
    "id": "gemini-2",
    "name": "Gemini 2.5",
    "description": "Gemini 200 万 token",
    "descriptionEn": "Gemini 2M token context",
    "url": "https://gemini.google.com",
    "icon": "https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "Google",
      "长上下文"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "api"
    ],
    "featured": true,
    "type": "ai-model"
  },
  {
    "id": "gpt-4o",
    "name": "GPT-4o",
    "description": "GPT-4o 多模态领先",
    "descriptionEn": "GPT-4o multimodal leader",
    "url": "https://openai.com",
    "icon": "https://cdn.oaistatic.com/assets/apple-touch-icon-mz9nytnj.webp",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "OpenAI",
      "多模态"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "api"
    ],
    "featured": false,
    "type": "ai-model"
  },
  {
    "id": "llama-4",
    "name": "Llama 4",
    "description": "Llama 开源最强",
    "url": "https://llama.meta.com",
    "icon": "https://llama.meta.com/favicon.ico",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "Meta",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "api"
    ],
    "featured": false,
    "type": "ai-model"
  },
  {
    "id": "mistral-large",
    "name": "Mistral Large",
    "description": "Mistral 高效开源",
    "url": "https://mistral.ai",
    "icon": "https://mistral.ai/favicon.ico",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "欧洲",
      "开源"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "api"
    ],
    "featured": false,
    "type": "ai-model"
  },
  {
    "id": "qwen-3",
    "name": "通义千问 3",
    "description": "通义中文最强",
    "url": "https://tongyi.aliyun.com",
    "icon": "https://img.alicdn.com/imgextra/i1/O1CN01AKUdEM1oPxOEbizq4_!!6000000005220-2-tps-512-512.png",
    "category": "ai-models",
    "subCategory": "大语言模型",
    "tags": [
      "LLM",
      "阿里",
      "中文"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "api"
    ],
    "featured": false,
    "type": "ai-model"
  },
  {
    "id": "adalo",
    "name": "Adalo",
    "description": "拖拽式移动应用",
    "url": "https://adalo.com",
    "icon": "https://adalo.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "移动",
      "拖拽"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "akamai",
    "name": "Akamai",
    "description": "企业 CDN",
    "url": "https://akamai.com",
    "icon": "https://akamai.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "企业",
      "安全"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "algolia",
    "name": "Algolia",
    "description": "搜索即服务",
    "descriptionEn": "Search as a service",
    "url": "https://algolia.com",
    "icon": "https://algolia.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "搜索",
    "tags": [
      "搜索",
      "API",
      "快速"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "amazon-ses",
    "name": "Amazon SES",
    "description": "AWS 邮件服务最便宜",
    "url": "https://aws.amazon.com/ses/",
    "icon": "https://aws.amazon.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "AWS",
      "便宜"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "amplitude",
    "name": "Amplitude",
    "description": "产品分析工具",
    "url": "https://amplitude.com",
    "icon": "https://amplitude.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "产品",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "anytools",
    "name": "AnyTools",
    "description": "工具导航平台，收录 676 个工具，12 个分类，GitHub 榜单",
    "descriptionEn": "Tool navigation platform, 676 tools, 12 categories, GitHub rankings",
    "url": "https://anytools.pagecleans.com",
    "icon": "https://anytools.pagecleans.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "工具导航",
    "tags": [
      "工具导航",
      "AI工具",
      "开发工具",
      "效率"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "apidog",
    "name": "Apidog",
    "description": "API 全生命周期",
    "url": "https://apidog.com",
    "icon": "https://apidog.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "测试",
      "文档"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "appsignal",
    "name": "AppSignal",
    "description": "Ruby/Node 监控",
    "url": "https://appsignal.com",
    "icon": "https://appsignal.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "Ruby",
      "Node"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "appsmith",
    "name": "Appsmith",
    "description": "开源内部工具",
    "url": "https://appsmith.com",
    "icon": "https://appsmith.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "开源",
      "内部工具"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "appwrite",
    "name": "Appwrite",
    "description": "开源 BaaS",
    "url": "https://appwrite.io",
    "icon": "https://appwrite.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "开源",
      "BaaS"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aptible",
    "name": "Aptible",
    "description": "医疗级部署",
    "url": "https://aptible.com",
    "icon": "https://aptible.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "医疗",
      "合规"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "auth0",
    "name": "Auth0",
    "description": "企业级认证平台",
    "descriptionEn": "Enterprise auth platform",
    "url": "https://auth0.com",
    "icon": "https://auth0.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "企业级",
      "SSO"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aws-amplify",
    "name": "AWS Amplify",
    "description": "AWS 全栈托管",
    "url": "https://aws.amazon.com/amplify",
    "icon": "https://aws.amazon.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "托管",
    "tags": [
      "托管",
      "AWS",
      "全栈"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aws-cloudfront",
    "name": "AWS CloudFront",
    "description": "AWS CDN",
    "url": "https://aws.amazon.com/cloudfront",
    "icon": "https://aws.amazon.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "AWS",
      "S3"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aws-s3",
    "name": "AWS S3",
    "description": "对象存储鼻祖",
    "descriptionEn": "Pioneer object storage",
    "url": "https://aws.amazon.com/s3/",
    "icon": "https://aws.amazon.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "AWS",
      "对象"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "backblaze-b2",
    "name": "Backblaze B2",
    "description": "便宜云存储",
    "url": "https://backblaze.com/b2",
    "icon": "https://backblaze.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "便宜",
      "备份"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "better-auth",
    "name": "Better Auth",
    "description": "TS 认证库",
    "url": "https://better-auth.com",
    "icon": "https://better-auth.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "TS",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "better-stack",
    "name": "Better Stack",
    "description": "日志状态监控",
    "url": "https://betterstack.com",
    "icon": "https://betterstack.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "日志",
      "状态页"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "bitly",
    "name": "Bitly",
    "description": "老牌短链服务",
    "url": "https://bitly.com",
    "icon": "https://bitly.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "短链",
    "tags": [
      "短链",
      "老牌",
      "分析"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "blossom",
    "name": "Blossom",
    "description": "Heroku 替代品",
    "url": "https://blossom.cloud",
    "icon": "https://blossom.cloud/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "Heroku",
      "替代"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "braintree",
    "name": "Braintree",
    "description": "PayPal 旗下支付",
    "url": "https://braintreepayments.com",
    "icon": "https://braintreepayments.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "PayPal",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "brevo",
    "name": "Brevo",
    "description": "营销+事务邮件一体化",
    "url": "https://brevo.com",
    "icon": "https://brevo.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "营销",
      "SMB"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "browser-use",
    "name": "browser-use",
    "description": "AI 网页自动化",
    "descriptionEn": "AI web automation",
    "url": "https://github.com/browser-use/browser-use",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "AI",
      "自动化",
      "浏览器"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "bruno",
    "name": "Bruno",
    "description": "开源 API 客户端",
    "descriptionEn": "Open-source API client",
    "url": "https://usebruno.com",
    "icon": "https://usebruno.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "开源",
      "Git"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "bubble",
    "name": "Bubble",
    "description": "无代码 Web 应用",
    "url": "https://bubble.io",
    "icon": "https://bubble.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "Web",
      "应用"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "bunny-cdn",
    "name": "Bunny CDN",
    "description": "超便宜 CDN",
    "url": "https://bunny.net",
    "icon": "https://bunny.net/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "便宜",
      "快速"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cal-com",
    "name": "Cal.com",
    "description": "开源预约系统",
    "descriptionEn": "Open-source scheduling",
    "url": "https://cal.com",
    "icon": "https://cal.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "预约",
    "tags": [
      "预约",
      "开源",
      "日程"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "chatwoot",
    "name": "Chatwoot",
    "description": "开源客服平台",
    "url": "https://chatwoot.com",
    "icon": "https://chatwoot.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "客服支持",
    "tags": [
      "客服",
      "开源",
      "自托管"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "checkout-com",
    "name": "Checkout.com",
    "description": "企业支付平台",
    "url": "https://checkout.com",
    "icon": "https://checkout.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "企业",
      "全球"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "clerk",
    "name": "Clerk",
    "description": "开发者体验最佳",
    "descriptionEn": "Best developer experience",
    "url": "https://clerk.com",
    "icon": "https://clerk.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "Next.js",
      "UI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "cloudflare",
    "name": "Cloudflare",
    "description": "CDN 安全首选",
    "url": "https://cloudflare.com",
    "icon": "https://cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "安全",
      "DNS"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cloudflare-cdn",
    "name": "Cloudflare CDN",
    "description": "免费 CDN 加速",
    "descriptionEn": "Free CDN acceleration",
    "url": "https://cloudflare.com",
    "icon": "https://cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "免费",
      "加速"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cloudflare-domains",
    "name": "Cloudflare Domains",
    "description": "零利润域名",
    "url": "https://cloudflare.com/products/registrar/",
    "icon": "https://cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "域名",
    "tags": [
      "域名",
      "Cloudflare",
      "便宜"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cloudflare-pages",
    "name": "Cloudflare Pages",
    "description": "Cloudflare 全球加速",
    "descriptionEn": "Cloudflare global CDN",
    "url": "https://pages.cloudflare.com",
    "icon": "https://pages.cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "CDN",
      "边缘"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cloudflare-r2",
    "name": "Cloudflare R2",
    "description": "免流量费存储",
    "descriptionEn": "Zero egress fee storage",
    "url": "https://cloudflare.com/products/r2/",
    "icon": "https://cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "Cloudflare",
      "免费流量"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "cloudfront",
    "name": "CloudFront",
    "description": "AWS CDN 服务",
    "url": "https://aws.amazon.com/cloudfront/",
    "icon": "https://aws.amazon.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "AWS",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cockroachdb",
    "name": "CockroachDB",
    "description": "分布式 PostgreSQL",
    "url": "https://cockroachlabs.com",
    "icon": "https://cockroachlabs.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "PostgreSQL",
      "分布式"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "comfyui",
    "name": "ComfyUI",
    "description": "Stable Diffusion GUI",
    "descriptionEn": "Stable Diffusion GUI",
    "url": "https://github.com/comfyanonymous/ComfyUI",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "图像",
      "开源",
      "SD"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "convex",
    "name": "Convex",
    "description": "实时后端平台",
    "descriptionEn": "Real-time backend platform",
    "url": "https://convex.dev",
    "icon": "https://convex.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "实时",
      "后端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "coolify",
    "name": "Coolify",
    "description": "开源自托管平台",
    "descriptionEn": "Open-source self-hosted",
    "url": "https://coolify.io",
    "icon": "https://coolify.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "开源",
      "自托管"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "creem",
    "name": "Creem",
    "description": "AI 原生支付",
    "descriptionEn": "AI-native payments",
    "url": "https://creem.io",
    "icon": "https://creem.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "AI",
      "加密"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "crisp",
    "name": "Crisp",
    "description": "简单客服聊天",
    "descriptionEn": "Website live chat",
    "url": "https://crisp.chat",
    "icon": "https://crisp.chat/favicon.ico",
    "category": "dev-tools",
    "subCategory": "客服支持",
    "tags": [
      "客服",
      "聊天",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cypress",
    "name": "Cypress",
    "description": "前端 E2E 测试",
    "descriptionEn": "Frontend E2E testing",
    "url": "https://cypress.io",
    "icon": "https://cypress.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "E2E",
      "前端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "datadog",
    "name": "Datadog",
    "description": "全栈监控",
    "url": "https://datadoghq.com",
    "icon": "https://datadoghq.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "APM",
      "日志"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dify-ai",
    "name": "Dify",
    "description": "LLM 应用开发平台",
    "descriptionEn": "LLM app development platform",
    "url": "https://github.com/langgenius/dify",
    "icon": "https://dify.ai/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "LLM",
      "开发平台",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "digitalocean",
    "name": "DigitalOcean",
    "description": "云服务器",
    "url": "https://digitalocean.com",
    "icon": "https://digitalocean.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "托管",
    "tags": [
      "托管",
      "VPS",
      "便宜"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "digitalocean-app",
    "name": "DigitalOcean App",
    "description": "DO 应用平台",
    "url": "https://digitalocean.com/products/app-platform",
    "icon": "https://digitalocean.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "DO",
      "便宜"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dokploy",
    "name": "Dokploy",
    "description": "开源 Docker 部署",
    "url": "https://dokploy.com",
    "icon": "https://dokploy.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "Docker",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dragonfly",
    "name": "Dragonfly",
    "description": "高性能 Redis 替代",
    "url": "https://dragonflydb.io",
    "icon": "https://dragonflydb.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "Redis",
      "高性能"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dub",
    "name": "Dub",
    "description": "开源短链服务",
    "descriptionEn": "Open-source link shortener",
    "url": "https://dub.co",
    "icon": "https://dub.co/favicon.ico",
    "category": "dev-tools",
    "subCategory": "短链",
    "tags": [
      "短链",
      "开源",
      "分析"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "dynadot",
    "name": "Dynadot",
    "description": "域名投资首选",
    "url": "https://dynadot.com",
    "icon": "https://dynadot.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "域名",
    "tags": [
      "域名",
      "投资",
      "便宜"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "edge-db",
    "name": "EdgeDB",
    "description": "图关系数据库",
    "url": "https://edgedb.com",
    "icon": "https://edgedb.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "图关系",
      "现代"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "elasticsearch",
    "name": "Elasticsearch",
    "description": "企业级搜索",
    "url": "https://elastic.co",
    "icon": "https://elastic.co/favicon.ico",
    "category": "dev-tools",
    "subCategory": "搜索",
    "tags": [
      "搜索",
      "企业",
      "日志"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "fastly",
    "name": "Fastly",
    "description": "高性能边缘计算",
    "url": "https://fastly.com",
    "icon": "https://fastly.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "CDN",
    "tags": [
      "CDN",
      "边缘",
      "高性能"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "fastspring",
    "name": "FastSpring",
    "description": "软件销售平台",
    "url": "https://fastspring.com",
    "icon": "https://fastspring.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "软件",
      "MoR"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "fathom",
    "name": "Fathom",
    "description": "简单网站分析",
    "descriptionEn": "Simple privacy analytics",
    "url": "https://usefathom.com",
    "icon": "https://usefathom.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "简单",
      "隐私"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "fauna",
    "name": "Fauna",
    "description": "全球分布式数据库",
    "url": "https://fauna.com",
    "icon": "https://fauna.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "分布式",
      "全球"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "firebase",
    "name": "Firebase",
    "description": "谷歌 BaaS",
    "url": "https://firebase.google.com",
    "icon": "https://firebase.google.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "BaaS",
      "实时"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "firebase-auth",
    "name": "Firebase Auth",
    "description": "Google 认证服务",
    "url": "https://firebase.google.com/products/auth",
    "icon": "https://firebase.google.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "Google",
      "移动端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "flutterflow",
    "name": "FlutterFlow",
    "description": "无代码移动应用",
    "url": "https://flutterflow.io",
    "icon": "https://flutterflow.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "应用构建",
    "tags": [
      "无代码",
      "Flutter",
      "移动"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "fly-io",
    "name": "Fly.io",
    "description": "边缘节点全球部署",
    "url": "https://fly.io",
    "icon": "https://fly.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "边缘",
      "Docker"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "freshdesk",
    "name": "Freshdesk",
    "description": "免费客服系统",
    "url": "https://freshdesk.com",
    "icon": "https://freshdesk.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "客服支持",
    "tags": [
      "客服",
      "免费",
      "工单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "friendly-captcha",
    "name": "Friendly Captcha",
    "description": "隐私优先验证码",
    "url": "https://friendlycaptcha.com",
    "icon": "https://friendlycaptcha.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "验证码",
    "tags": [
      "验证码",
      "隐私",
      "GDPR"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "gigalixir",
    "name": "Gigalixir",
    "description": "Elixir 专用部署",
    "url": "https://gigalixir.com",
    "icon": "https://gigalixir.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "Elixir",
      "专用"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "glide",
    "name": "Glide",
    "description": "表格转应用",
    "url": "https://glideapps.com",
    "icon": "https://glideapps.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "表格",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "godaddy",
    "name": "GoDaddy",
    "description": "最大域名注册商",
    "url": "https://godaddy.com",
    "icon": "https://godaddy.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "域名",
    "tags": [
      "域名",
      "老牌",
      "大厂"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-analytics",
    "name": "Google Analytics",
    "description": "免费网站分析",
    "descriptionEn": "Free web analytics",
    "url": "https://analytics.google.com",
    "icon": "https://analytics.google.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "免费",
      "Google"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-maps",
    "name": "Google Maps",
    "description": "最全地图服务",
    "descriptionEn": "Most comprehensive maps",
    "url": "https://maps.google.com",
    "icon": "https://maps.google.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "地图",
    "tags": [
      "地图",
      "API",
      "全面"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "grafana",
    "name": "Grafana",
    "description": "开源监控面板",
    "url": "https://grafana.com",
    "icon": "https://grafana.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "开源",
      "可视化"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "gumroad",
    "name": "Gumroad",
    "description": "创作者收款神器",
    "url": "https://gumroad.com",
    "icon": "https://gumroad.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "创作者",
      "数字产品"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hcaptcha",
    "name": "hCaptcha",
    "description": "隐私友好验证码",
    "url": "https://hcaptcha.com",
    "icon": "https://hcaptcha.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "验证码",
    "tags": [
      "验证码",
      "隐私",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "heap",
    "name": "Heap",
    "description": "自动事件追踪",
    "url": "https://heap.io",
    "icon": "https://heap.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "自动",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "heroku",
    "name": "Heroku",
    "description": "老牌 PaaS 平台",
    "url": "https://heroku.com",
    "icon": "https://heroku.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "PaaS",
      "老牌"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "honeycomb",
    "name": "Honeycomb",
    "description": "分布式系统调试",
    "url": "https://honeycomb.io",
    "icon": "https://honeycomb.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "可观测性",
      "调试"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hoppscotch",
    "name": "Hoppscotch",
    "description": "开源 API 测试",
    "url": "https://hoppscotch.io",
    "icon": "https://hoppscotch.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "开源",
      "轻量"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "insomnia",
    "name": "Insomnia",
    "description": "简洁 API 客户端",
    "url": "https://insomnia.rest",
    "icon": "https://insomnia.rest/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "测试",
      "简洁"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "jest",
    "name": "Jest",
    "description": "JS 单元测试",
    "url": "https://jestjs.io",
    "icon": "https://jestjs.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "单元",
      "JS"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "k6",
    "name": "k6",
    "description": "负载测试工具",
    "url": "https://k6.io",
    "icon": "https://k6.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "负载",
      "性能"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "keydb",
    "name": "KeyDB",
    "description": "多线程 Redis",
    "url": "https://keydb.dev",
    "icon": "https://keydb.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "Redis",
      "多线程"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "kinde",
    "name": "Kinde",
    "description": "一站式认证方案",
    "descriptionEn": "All-in-one auth solution",
    "url": "https://kinde.com",
    "icon": "https://kinde.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "简单",
      "功能全"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "koyeb",
    "name": "Koyeb",
    "description": "全球边缘部署",
    "url": "https://koyeb.com",
    "icon": "https://koyeb.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "边缘",
      "全球"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "leaflet",
    "name": "Leaflet",
    "description": "开源地图库",
    "url": "https://leafletjs.com",
    "icon": "https://leafletjs.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "地图",
    "tags": [
      "地图",
      "开源",
      "JS库"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "lemon-squeezy",
    "name": "LemonSqueezy",
    "description": "无需公司收款",
    "descriptionEn": "No company needed to accept payments",
    "url": "https://lemonsqueezy.com",
    "icon": "https://www.lemonsqueezy.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "SaaS",
      "无需公司"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "localai",
    "name": "LocalAI",
    "description": "OpenAI 兼容本地 API",
    "descriptionEn": "OpenAI-compatible local API",
    "url": "https://localai.io",
    "icon": "https://localai.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "本地",
      "API",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "logrocket",
    "name": "LogRocket",
    "description": "前端会话重放",
    "url": "https://logrocket.com",
    "icon": "https://logrocket.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "会话",
      "前端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "logto",
    "name": "Logto",
    "description": "开源身份平台",
    "url": "https://logto.io",
    "icon": "https://logto.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "开源",
      "OIDC"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "loops",
    "name": "Loops",
    "description": "新兴邮件服务",
    "descriptionEn": "Modern email service",
    "url": "https://loops.so",
    "icon": "https://loops.so/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "新兴",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "mailersend",
    "name": "MailerSend",
    "description": "模板设计友好",
    "url": "https://mailersend.com",
    "icon": "https://mailersend.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "模板",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mailgun",
    "name": "Mailgun",
    "description": "开发者邮件 API",
    "url": "https://mailgun.com",
    "icon": "https://mailgun.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "API",
      "开发者"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mailtrap",
    "name": "Mailtrap",
    "description": "邮件测试+发送平台",
    "url": "https://mailtrap.io",
    "icon": "https://mailtrap.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "测试",
      "开发"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mapbox",
    "name": "Mapbox",
    "description": "开发者地图平台",
    "url": "https://mapbox.com",
    "icon": "https://mapbox.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "地图",
    "tags": [
      "地图",
      "API",
      "自定义"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "matomo",
    "name": "Matomo",
    "description": "开源 Google 替代",
    "url": "https://matomo.org",
    "icon": "https://matomo.org/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "开源",
      "隐私"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mcp-servers",
    "name": "MCP Servers",
    "description": "Model Context Protocol",
    "descriptionEn": "Model Context Protocol",
    "url": "https://github.com/punkpeye/awesome-mcp-servers",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "MCP",
      "AI",
      "协议"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "meilisearch",
    "name": "Meilisearch",
    "description": "开源搜索引擎",
    "descriptionEn": "Open-source search engine",
    "url": "https://meilisearch.com",
    "icon": "https://meilisearch.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "搜索",
    "tags": [
      "搜索",
      "开源",
      "快速"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "mise-dev",
    "name": "mise",
    "description": "开发工具版本管理",
    "descriptionEn": "Dev tools version manager",
    "url": "https://mise.jdx.dev",
    "icon": "https://mise.jdx.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "工具",
    "tags": [
      "版本管理",
      "Rust",
      "效率"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "mixpanel",
    "name": "Mixpanel",
    "description": "产品分析平台",
    "url": "https://mixpanel.com",
    "icon": "https://mixpanel.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "产品",
      "事件"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "description": "NoSQL 数据库",
    "url": "https://mongodb.com",
    "icon": "https://mongodb.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "NoSQL",
      "文档"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mongodb-atlas",
    "name": "MongoDB Atlas",
    "description": "MongoDB 云服务",
    "descriptionEn": "MongoDB cloud service",
    "url": "https://mongodb.com/atlas",
    "icon": "https://mongodb.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "MongoDB",
      "云"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "namecheap",
    "name": "Namecheap",
    "description": "便宜域名注册",
    "url": "https://namecheap.com",
    "icon": "https://namecheap.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "域名",
    "tags": [
      "域名",
      "便宜",
      "注册"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "neon",
    "name": "Neon",
    "description": "Postgres 无服务器",
    "descriptionEn": "Serverless Postgres",
    "url": "https://neon.tech",
    "icon": "https://neon.tech/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "PostgreSQL",
      "无服务器"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "netlify",
    "name": "Netlify",
    "description": "静态网站托管",
    "url": "https://netlify.com",
    "icon": "https://netlify.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "托管",
    "tags": [
      "托管",
      "静态",
      "JAMstack"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "new-relic",
    "name": "New Relic",
    "description": "应用性能监控",
    "url": "https://newrelic.com",
    "icon": "https://newrelic.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "APM",
      "性能"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "nextauth",
    "name": "NextAuth.js",
    "description": "Next.js 认证",
    "url": "https://next-auth.js.org",
    "icon": "https://next-auth.js.org/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "Next.js",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "nile",
    "name": "Nile",
    "description": "Postgres 多租户",
    "url": "https://nile.dev",
    "icon": "https://nile.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "PostgreSQL",
      "多租户"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "nocodb",
    "name": "NocoDB",
    "description": "NocoDB Airtable 开源",
    "url": "https://nocodb.com",
    "icon": "https://nocodb.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "低代码",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "northflank",
    "name": "Northflank",
    "description": "全栈部署平台",
    "url": "https://northflank.com",
    "icon": "https://northflank.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "全栈",
      "K8s"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ollama",
    "name": "Ollama",
    "description": "Ollama 本地跑模型",
    "descriptionEn": "Run models locally",
    "url": "https://ollama.ai",
    "icon": "https://ollama.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "AI",
      "本地",
      "模型"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "omniparser",
    "name": "OmniParser",
    "description": "屏幕解析 GUI 代理",
    "descriptionEn": "Screen parsing GUI agent",
    "url": "https://github.com/microsoft/OmniParser",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "GUI",
      "AI",
      "微软"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "open-webui",
    "name": "Open WebUI",
    "description": "Ollama Web 界面",
    "descriptionEn": "Ollama web interface",
    "url": "https://openwebui.com",
    "icon": "https://openwebui.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "Ollama",
      "UI",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "openstreetmap",
    "name": "OpenStreetMap",
    "description": "开源地图",
    "url": "https://openstreetmap.org",
    "icon": "https://openstreetmap.org/favicon.ico",
    "category": "dev-tools",
    "subCategory": "地图",
    "tags": [
      "地图",
      "开源",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ory",
    "name": "Ory",
    "description": "开源身份认证",
    "url": "https://ory.sh",
    "icon": "https://ory.sh/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "开源",
      "自托管"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "paddle",
    "name": "Paddle",
    "description": "SaaS 全托管支付",
    "url": "https://paddle.com",
    "icon": "https://www.paddle.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "SaaS",
      "税务"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pagerduty",
    "name": "PagerDuty",
    "description": "告警管理",
    "url": "https://pagerduty.com",
    "icon": "https://pagerduty.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "告警",
      "事件",
      "响应"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "payhip",
    "name": "Payhip",
    "description": "数字产品销售",
    "url": "https://payhip.com",
    "icon": "https://payhip.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "数字产品",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "paypal",
    "name": "PayPal",
    "description": "全球最大支付平台",
    "descriptionEn": "World's largest payment platform",
    "url": "https://paypal.com",
    "icon": "https://www.paypal.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "全球",
      "跨境"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pingdom",
    "name": "Pingdom",
    "description": "网站性能监控",
    "url": "https://pingdom.com",
    "icon": "https://pingdom.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "性能",
      "网站"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "planetscale",
    "name": "PlanetScale",
    "description": "MySQL 分支数据库",
    "url": "https://planetscale.com",
    "icon": "https://planetscale.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "MySQL",
      "无服务器"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "plausible",
    "name": "Plausible",
    "description": "隐私友好分析",
    "descriptionEn": "Privacy-friendly analytics",
    "url": "https://plausible.io",
    "icon": "https://plausible.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "分析",
    "tags": [
      "分析",
      "隐私",
      "开源"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "playwright",
    "name": "Playwright",
    "description": "微软 E2E 测试",
    "descriptionEn": "Microsoft E2E testing",
    "url": "https://playwright.dev",
    "icon": "https://playwright.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "E2E",
      "微软"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "plunk",
    "name": "Plunk",
    "description": "按需付费邮件 API",
    "url": "https://plunk.sh",
    "icon": "https://plunk.sh/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "按需付费",
      "便宜"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pocketbase",
    "name": "PocketBase",
    "description": "单文件后端",
    "descriptionEn": "Single-file backend",
    "url": "https://pocketbase.com",
    "icon": "https://pocketbase.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "SQLite",
      "简单"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "polar",
    "name": "Polar",
    "description": "开发者优先支付",
    "descriptionEn": "Developer-first payments",
    "url": "https://polar.sh",
    "icon": "https://polar.sh/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "SaaS",
      "MoR"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "porkbun",
    "name": "Porkbun",
    "description": "最便宜域名",
    "descriptionEn": "Cheapest domains",
    "url": "https://porkbun.com",
    "icon": "https://porkbun.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "域名",
    "tags": [
      "域名",
      "便宜",
      "简单"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "porter",
    "name": "Porter",
    "description": "自托管 K8s",
    "url": "https://porter.run",
    "icon": "https://porter.run/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "K8s",
      "自托管"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "posthog",
    "name": "PostHog",
    "description": "开源产品分析",
    "descriptionEn": "Open-source product analytics",
    "url": "https://posthog.com",
    "icon": "https://posthog.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "分析",
      "开源"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "postman",
    "name": "Postman",
    "description": "API 测试工具",
    "descriptionEn": "API testing tool",
    "url": "https://postman.com",
    "icon": "https://postman.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "测试",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "postmark",
    "name": "Postmark",
    "description": "事务邮件送达率最高",
    "url": "https://postmarkapp.com",
    "icon": "https://postmarkapp.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "事务",
      "送达率"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "private-gpt",
    "name": "PrivateGPT",
    "description": "私有文档问答",
    "descriptionEn": "Private document Q&A",
    "url": "https://github.com/zylon-ai/private-gpt",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "文档",
      "RAG",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "prometheus",
    "name": "Prometheus",
    "description": "开源监控系统",
    "url": "https://prometheus.io",
    "icon": "https://prometheus.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "开源",
      "指标"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "puppeteer",
    "name": "Puppeteer",
    "description": "Chrome 自动化",
    "url": "https://pptr.dev",
    "icon": "https://pptr.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "Chrome",
      "自动化"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "railway",
    "name": "Railway",
    "description": "数据库一体部署",
    "descriptionEn": "Database-in-one deployment",
    "url": "https://railway.app",
    "icon": "https://railway.app/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "全栈",
      "数据库"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "rapidapi",
    "name": "RapidAPI",
    "description": "API 市场",
    "url": "https://rapidapi.com",
    "icon": "https://rapidapi.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "市场",
      "集成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "raygun",
    "name": "Raygun",
    "description": "错误追踪监控",
    "url": "https://raygun.com",
    "icon": "https://raygun.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "错误",
      "追踪"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "rebrandly",
    "name": "Rebrandly",
    "description": "品牌短链",
    "url": "https://rebrandly.com",
    "icon": "https://rebrandly.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "短链",
    "tags": [
      "短链",
      "品牌",
      "营销"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "recaptcha",
    "name": "reCAPTCHA",
    "description": "Google 验证码",
    "url": "https://google.com/recaptcha/",
    "icon": "https://google.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "验证码",
    "tags": [
      "验证码",
      "Google",
      "老牌"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "render",
    "name": "Render",
    "description": "免费后端托管",
    "url": "https://render.com",
    "icon": "https://render.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "后端",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "resend",
    "name": "Resend",
    "description": "开发者邮件 API",
    "descriptionEn": "Developer email API",
    "url": "https://resend.com",
    "icon": "https://resend.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "API",
      "React"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "retool",
    "name": "Retool",
    "description": "内部工具构建",
    "url": "https://retool.com",
    "icon": "https://retool.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "内部工具",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "revenuecat",
    "name": "RevenueCat",
    "description": "订阅管理平台",
    "url": "https://revenuecat.com",
    "icon": "https://revenuecat.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "订阅",
      "移动端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "rustdesk",
    "name": "RustDesk",
    "description": "RustDesk 远程桌面",
    "url": "https://rustdesk.com",
    "icon": "https://rustdesk.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "远程",
    "tags": [
      "远程",
      "桌面",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "savvycal",
    "name": "SavvyCal",
    "description": "灵活日程安排",
    "url": "https://savvycal.com",
    "icon": "https://savvycal.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "预约",
    "tags": [
      "预约",
      "日程",
      "灵活"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "screenshot-api",
    "name": "ScreenshotAPI",
    "description": "免费截图 API",
    "url": "https://screenshotapi.net",
    "icon": "https://screenshotapi.net/favicon.ico",
    "category": "dev-tools",
    "subCategory": "截图",
    "tags": [
      "截图",
      "API",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "screenshot-one",
    "name": "ScreenshotOne",
    "description": "截图 API",
    "url": "https://screenshotone.com",
    "icon": "https://screenshotone.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "截图",
    "tags": [
      "截图",
      "API",
      "网页"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "selenium",
    "name": "Selenium",
    "description": "浏览器自动化",
    "url": "https://selenium.dev",
    "icon": "https://selenium.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "自动化",
      "老牌"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sendgrid",
    "name": "SendGrid",
    "description": "企业级邮件服务",
    "url": "https://sendgrid.com",
    "icon": "https://sendgrid.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "企业级",
      "营销"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sentry",
    "name": "Sentry",
    "description": "错误性能监控",
    "descriptionEn": "Error & performance monitoring",
    "url": "https://sentry.io",
    "icon": "https://sentry.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "错误",
      "性能"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "smtp2go",
    "name": "SMTP2GO",
    "description": "简单 SMTP 配置",
    "url": "https://smtp2go.com",
    "icon": "https://smtp2go.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "SMTP",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "softr",
    "name": "Softr",
    "description": "Airtable 转网站",
    "url": "https://softr.io",
    "icon": "https://softr.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "Airtable",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sparkpost",
    "name": "SparkPost",
    "description": "企业邮件分析强",
    "url": "https://sparkpost.com",
    "icon": "https://sparkpost.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "邮件发送",
    "tags": [
      "邮件",
      "企业",
      "分析"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "stack-auth",
    "name": "Stack Auth",
    "description": "简单认证方案",
    "descriptionEn": "Simple auth solution",
    "url": "https://stack-auth.com",
    "icon": "https://stack-auth.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "简单",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "storybook",
    "name": "Storybook",
    "description": "UI 组件开发",
    "url": "https://storybook.js.org",
    "icon": "https://storybook.js.org/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "UI",
      "组件"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "stripe",
    "name": "Stripe",
    "description": "开发者首选支付",
    "descriptionEn": "Developer-first payments",
    "url": "https://stripe.com",
    "icon": "https://stripe.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "支付",
    "tags": [
      "支付",
      "订阅",
      "API"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "supabase",
    "name": "Supabase",
    "description": "PostgreSQL 开源后端",
    "descriptionEn": "Open-source PostgreSQL backend",
    "url": "https://supabase.com",
    "icon": "https://supabase.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "PostgreSQL",
      "BaaS"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "supabase-auth",
    "name": "Supabase Auth",
    "description": "Supabase 认证",
    "url": "https://supabase.com/auth",
    "icon": "https://supabase.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "Supabase",
      "开源"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "supertokens",
    "name": "SuperTokens",
    "description": "开源认证框架",
    "url": "https://supertokens.com",
    "icon": "https://supertokens.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "开源",
      "自托管"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tawk-to",
    "name": "Tawk.to",
    "description": "完全免费客服",
    "url": "https://tawk.to",
    "icon": "https://tawk.to/favicon.ico",
    "category": "dev-tools",
    "subCategory": "客服支持",
    "tags": [
      "客服",
      "免费",
      "聊天"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "testcafe",
    "name": "TestCafe",
    "description": "无依赖 E2E",
    "url": "https://testcafe.io",
    "icon": "https://testcafe.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "E2E",
      "无依赖"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "testing-library",
    "name": "Testing Library",
    "description": "React 测试工具",
    "url": "https://testing-library.com",
    "icon": "https://testing-library.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "React",
      "DOM"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "thunder-client",
    "name": "Thunder Client",
    "description": "VS Code API 测试",
    "url": "https://thunderclient.io",
    "icon": "https://thunderclient.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "API",
    "tags": [
      "API",
      "测试",
      "VSCode"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "timescaledb",
    "name": "TimescaleDB",
    "description": "时序数据库",
    "url": "https://timescale.com",
    "icon": "https://timescale.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "时序",
      "PostgreSQL"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tooljet",
    "name": "ToolJet",
    "description": "开源低代码",
    "url": "https://tooljet.io",
    "icon": "https://tooljet.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "开源",
      "低代码"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "turnstile",
    "name": "Turnstile",
    "description": "Cloudflare 免费验证码",
    "descriptionEn": "Cloudflare free CAPTCHA",
    "url": "https://challenges.cloudflare.com/turnstile/",
    "icon": "https://cloudflare.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "验证码",
    "tags": [
      "验证码",
      "Cloudflare",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "turso",
    "name": "Turso",
    "description": "SQLite 边缘数据库",
    "url": "https://turso.tech",
    "icon": "https://turso.tech/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "SQLite",
      "边缘"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "typesense",
    "name": "Typesense",
    "description": "开源模糊搜索",
    "url": "https://typesense.org",
    "icon": "https://typesense.org/favicon.ico",
    "category": "dev-tools",
    "subCategory": "搜索",
    "tags": [
      "搜索",
      "开源",
      "模糊"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uploadthing",
    "name": "Uploadthing",
    "description": "Next.js 文件上传",
    "descriptionEn": "Next.js file upload",
    "url": "https://uploadthing.com",
    "icon": "https://uploadthing.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "Next.js",
      "上传"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "upstash",
    "name": "Upstash",
    "description": "Redis 按量付费",
    "url": "https://upstash.com",
    "icon": "https://upstash.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "Redis",
      "无服务器"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uptimerobot",
    "name": "UptimeRobot",
    "description": "免费正常运行监控",
    "url": "https://uptimerobot.com",
    "icon": "https://uptimerobot.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "监控",
    "tags": [
      "监控",
      "正常运行",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "urlbox",
    "name": "URLBox",
    "description": "网页截图 API",
    "url": "https://urlbox.com",
    "icon": "https://urlbox.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "截图",
    "tags": [
      "截图",
      "API",
      "PDF"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uv-python",
    "name": "uv",
    "description": "Python 包管理器",
    "descriptionEn": "Python package manager",
    "url": "https://docs.astral.sh/uv",
    "icon": "https://astral.sh/favicon.ico",
    "category": "dev-tools",
    "subCategory": "工具",
    "tags": [
      "Python",
      "包管理",
      "Rust"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "vercel",
    "name": "Vercel",
    "description": "Next.js 官方托管",
    "descriptionEn": "Official Next.js hosting",
    "url": "https://vercel.com",
    "icon": "https://vercel.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "Next.js",
      "前端"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "blob",
    "name": "Vercel Blob",
    "description": "Vercel 存储服务",
    "url": "https://vercel.com/storage/blob",
    "icon": "https://vercel.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "Vercel",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "vitest",
    "name": "Vitest",
    "description": "Vite 原生测试",
    "descriptionEn": "Vite-native testing",
    "url": "https://vitest.dev",
    "icon": "https://vitest.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "测试",
    "tags": [
      "测试",
      "Vite",
      "快速"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "vllm",
    "name": "vLLM",
    "description": "高性能 LLM 推理",
    "descriptionEn": "High-performance LLM inference",
    "url": "https://github.com/vllm-project/vllm",
    "icon": "https://github.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "AI 开发",
    "tags": [
      "LLM",
      "推理",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "wasabi",
    "name": "Wasabi",
    "description": "固定价格存储",
    "url": "https://wasabi.com",
    "icon": "https://wasabi.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "存储",
    "tags": [
      "存储",
      "固定价格",
      "便宜"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "webflow",
    "name": "Webflow",
    "description": "可视化网站构建",
    "url": "https://webflow.com",
    "icon": "https://webflow.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "无代码",
    "tags": [
      "无代码",
      "网站",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "weweb",
    "name": "WeWeb",
    "description": "无代码前端",
    "url": "https://weweb.io",
    "icon": "https://weweb.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "前端",
    "tags": [
      "无代码",
      "前端",
      "Vue"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "workos",
    "name": "WorkOS",
    "description": "企业 SSO 认证",
    "url": "https://workos.com",
    "icon": "https://workos.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "认证",
    "tags": [
      "认证",
      "企业",
      "SSO"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "xano",
    "name": "Xano",
    "description": "无代码后端",
    "url": "https://xano.com",
    "icon": "https://xano.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "后端",
    "tags": [
      "无代码",
      "后端",
      "API"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "xata",
    "name": "Xata",
    "description": "Postgres + 搜索",
    "url": "https://xata.io",
    "icon": "https://xata.io/favicon.ico",
    "category": "dev-tools",
    "subCategory": "数据库",
    "tags": [
      "数据库",
      "PostgreSQL",
      "搜索"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zeabur",
    "name": "Zeabur",
    "description": "一键部署平台",
    "descriptionEn": "One-click deployment",
    "url": "https://zeabur.com",
    "icon": "https://zeabur.com/favicon.ico",
    "category": "dev-tools",
    "subCategory": "部署平台",
    "tags": [
      "部署",
      "简单",
      "一键"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "zed",
    "name": "Zed",
    "description": "Zed Rust 编辑器",
    "url": "https://zed.dev",
    "icon": "https://zed.dev/favicon.ico",
    "category": "dev-tools",
    "subCategory": "编辑器",
    "tags": [
      "编辑器",
      "高性能",
      "Rust"
    ],
    "pricing": "free",
    "platform": [
      "mac",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aave",
    "name": "Aave",
    "description": "Aave 借贷协议",
    "url": "https://aave.com",
    "icon": "https://aave.com/favicon.ico",
    "category": "web3-tools",
    "subCategory": "DeFi",
    "tags": [
      "Web3",
      "DeFi",
      "借贷"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "alchemy",
    "name": "Alchemy",
    "description": "Alchemy 节点 API",
    "descriptionEn": "Alchemy node API",
    "url": "https://alchemy.com",
    "icon": "https://www.alchemy.com/favicon.ico",
    "category": "web3-tools",
    "subCategory": "节点服务",
    "tags": [
      "Web3",
      "节点",
      "API"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "defillama",
    "name": "DefiLlama",
    "description": "DeFiLlama 数据聚合",
    "url": "https://defillama.com",
    "icon": "https://defillama.com/favicon.ico",
    "category": "web3-tools",
    "subCategory": "数据分析",
    "tags": [
      "Web3",
      "DeFi",
      "数据"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dune",
    "name": "Dune Analytics",
    "description": "Dune SQL 分析链上",
    "descriptionEn": "SQL analytics for blockchain",
    "url": "https://dune.com",
    "icon": "https://dune.com/favicon.ico",
    "category": "web3-tools",
    "subCategory": "数据分析",
    "tags": [
      "Web3",
      "数据",
      "分析"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "foundry",
    "name": "Foundry",
    "description": "Rust 编译最快",
    "descriptionEn": "Fastest Rust compiler",
    "url": "https://book.getfoundry.sh",
    "icon": "https://getfoundry.sh/favicon.ico",
    "category": "web3-tools",
    "subCategory": "开发框架",
    "tags": [
      "Web3",
      "以太坊",
      "Rust"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "hardhat",
    "name": "Hardhat",
    "description": "Solidity 开发首选",
    "descriptionEn": "Top Solidity development",
    "url": "https://hardhat.org",
    "icon": "https://hardhat.org/favicon.ico",
    "category": "web3-tools",
    "subCategory": "开发框架",
    "tags": [
      "Web3",
      "以太坊",
      "开发"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "infura",
    "name": "Infura",
    "description": "Infura 以太坊节点",
    "url": "https://infura.io",
    "icon": "https://infura.io/favicon.ico",
    "category": "web3-tools",
    "subCategory": "节点服务",
    "tags": [
      "Web3",
      "节点",
      "API"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "magic-eden",
    "name": "Magic Eden",
    "description": "Magic Eden 多链支持",
    "url": "https://magiceden.io",
    "icon": "https://magiceden.io/favicon.ico",
    "category": "web3-tools",
    "subCategory": "NFT",
    "tags": [
      "Web3",
      "NFT",
      "市场"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "metamask",
    "name": "MetaMask",
    "description": "最流行的以太坊钱包",
    "descriptionEn": "Most popular Ethereum wallet",
    "url": "https://metamask.io",
    "icon": "https://metamask.io/favicon.ico",
    "category": "web3-tools",
    "subCategory": "钱包",
    "tags": [
      "Web3",
      "钱包",
      "以太坊"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "opensea",
    "name": "OpenSea",
    "description": "OpenSea NFT 交易",
    "descriptionEn": "NFT marketplace leader",
    "url": "https://opensea.io",
    "icon": "https://opensea.io/favicon.ico",
    "category": "web3-tools",
    "subCategory": "NFT",
    "tags": [
      "Web3",
      "NFT",
      "市场"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "phantom",
    "name": "Phantom",
    "description": "Solana 生态首选",
    "descriptionEn": "Top Solana ecosystem wallet",
    "url": "https://phantom.app",
    "icon": "https://phantom.app/favicon.ico",
    "category": "web3-tools",
    "subCategory": "钱包",
    "tags": [
      "Web3",
      "钱包",
      "Solana"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "rainbow",
    "name": "Rainbow",
    "description": "Rainbow 设计最美",
    "url": "https://rainbow.me",
    "icon": "https://rainbow.me/favicon.ico",
    "category": "web3-tools",
    "subCategory": "钱包",
    "tags": [
      "Web3",
      "钱包",
      "以太坊"
    ],
    "pricing": "free",
    "platform": [
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uniswap",
    "name": "Uniswap",
    "description": "Uniswap DEX 龙头",
    "descriptionEn": "Leading DEX protocol",
    "url": "https://uniswap.org",
    "icon": "https://uniswap.org/favicon.ico",
    "category": "web3-tools",
    "subCategory": "DeFi",
    "tags": [
      "Web3",
      "DeFi",
      "DEX"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wagmi",
    "name": "Wagmi",
    "description": "React 钱包开发",
    "descriptionEn": "React wallet development",
    "url": "https://wagmi.sh",
    "icon": "https://wagmi.sh/favicon.ico",
    "category": "web3-tools",
    "subCategory": "开发框架",
    "tags": [
      "Web3",
      "React",
      "Hooks"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "1password",
    "name": "1Password",
    "description": "密码管理首选",
    "descriptionEn": "Best password manager",
    "url": "https://1password.com",
    "icon": "https://1password.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码管理",
    "tags": [
      "密码",
      "安全",
      "团队"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "acuity",
    "name": "Acuity Scheduling",
    "description": "预约管理工具",
    "url": "https://acuityscheduling.com",
    "icon": "https://acuityscheduling.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程安排",
    "tags": [
      "日程",
      "预约",
      "支付"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "airtable",
    "name": "Airtable",
    "description": "表格数据库",
    "url": "https://airtable.com",
    "icon": "https://airtable.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "表格",
      "数据库"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "altar",
    "name": "ALTAR",
    "description": "AI 笔记研究管理",
    "descriptionEn": "AI notes & research",
    "url": "https://altar.ai",
    "icon": "https://altar.ai/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "AI",
      "研究"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "arc",
    "name": "Arc Browser",
    "description": "空间概念浏览器",
    "descriptionEn": "Spatial concept browser",
    "url": "https://arc.net",
    "icon": "https://arc.net/favicon.ico",
    "category": "productivity",
    "subCategory": "浏览器",
    "tags": [
      "效率",
      "浏览器",
      "Mac"
    ],
    "pricing": "free",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "archbee",
    "name": "Archbee",
    "description": "API 文档",
    "url": "https://archbee.com",
    "icon": "https://archbee.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "API",
      "团队"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "asana",
    "name": "Asana",
    "description": "团队项目管理",
    "descriptionEn": "Team project management",
    "url": "https://asana.com",
    "icon": "https://asana.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "团队",
      "任务"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "basecamp",
    "name": "Basecamp",
    "description": "简单项目协作",
    "url": "https://basecamp.com",
    "icon": "https://basecamp.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "协作",
      "简单"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "bear",
    "name": "Bear",
    "description": "Mac 笔记应用",
    "url": "https://bear.app",
    "icon": "https://bear.app/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "Mac",
      "Markdown"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "ios"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "bitwarden",
    "name": "Bitwarden",
    "description": "开源密码管理",
    "descriptionEn": "Open-source password manager",
    "url": "https://bitwarden.com",
    "icon": "https://bitwarden.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码管理",
    "tags": [
      "密码",
      "开源",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "box",
    "name": "Box",
    "description": "企业云存储",
    "url": "https://box.com",
    "icon": "https://box.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "企业",
      "安全"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "calendly",
    "name": "Calendly",
    "description": "日程安排首选",
    "url": "https://calendly.com",
    "icon": "https://calendly.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程安排",
    "tags": [
      "日程",
      "预约",
      "自动化"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "webex",
    "name": "Cisco Webex",
    "description": "企业视频会议",
    "url": "https://webex.com",
    "icon": "https://webex.com/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "视频",
      "会议",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cleanshot",
    "name": "CleanShot X",
    "description": "CleanShot 截图神器",
    "url": "https://cleanshot.com",
    "icon": "https://cleanshot.com/favicon.ico",
    "category": "productivity",
    "subCategory": "截图",
    "tags": [
      "效率",
      "截图",
      "Mac"
    ],
    "pricing": "paid",
    "platform": [
      "mac"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "clickup",
    "name": "ClickUp",
    "description": "全能生产力平台",
    "url": "https://clickup.com",
    "icon": "https://clickup.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "全能",
      "文档"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "confluence",
    "name": "Confluence",
    "description": "团队文档",
    "url": "https://atlassian.com/software/confluence",
    "icon": "https://atlassian.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "团队",
      "Atlassian"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "crowdin",
    "name": "Crowdin",
    "description": "本地化管理",
    "url": "https://crowdin.com",
    "icon": "https://crowdin.com/favicon.ico",
    "category": "productivity",
    "subCategory": "翻译",
    "tags": [
      "翻译",
      "本地化",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dashlane",
    "name": "Dashlane",
    "description": "密码+VPN 工具",
    "url": "https://dashlane.com",
    "icon": "https://dashlane.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码管理",
    "tags": [
      "密码",
      "VPN",
      "安全"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "deepl",
    "name": "DeepL",
    "description": "AI 翻译首选",
    "url": "https://deepl.com",
    "icon": "https://deepl.com/favicon.ico",
    "category": "productivity",
    "subCategory": "翻译",
    "tags": [
      "翻译",
      "AI",
      "准确"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "discord",
    "name": "Discord",
    "description": "社区语音平台",
    "url": "https://discord.com",
    "icon": "https://discord.com/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "语音",
      "社区",
      "游戏"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "document-360",
    "name": "Document360",
    "description": "知识库",
    "url": "https://document360.com",
    "icon": "https://document360.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "知识库",
      "帮助"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "docusaurus",
    "name": "Docusaurus",
    "description": "开源文档",
    "url": "https://docusaurus.io",
    "icon": "https://docusaurus.io/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "开源",
      "React"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "doodle",
    "name": "Doodle",
    "description": "会议时间投票",
    "url": "https://doodle.com",
    "icon": "https://doodle.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程安排",
    "tags": [
      "日程",
      "投票",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dropbox",
    "name": "Dropbox",
    "description": "云存储首选",
    "url": "https://dropbox.com",
    "icon": "https://dropbox.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "同步",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "droplr",
    "name": "Droplr",
    "description": "云端截图分享",
    "url": "https://droplr.com",
    "icon": "https://droplr.com/favicon.ico",
    "category": "productivity",
    "subCategory": "截图",
    "tags": [
      "截图",
      "分享",
      "云端"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "evernote",
    "name": "Evernote",
    "description": "老牌笔记应用",
    "url": "https://evernote.com",
    "icon": "https://evernote.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "老牌",
      "多平台"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "fillout",
    "name": "Fillout",
    "description": "强大表单构建",
    "url": "https://fillout.com",
    "icon": "https://fillout.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "逻辑",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "flow-voice",
    "name": "Flow",
    "description": "Mac 语音输入神器",
    "descriptionEn": "Mac voice input tool",
    "url": "https://getflow.co",
    "icon": "https://getflow.co/favicon.ico",
    "category": "productivity",
    "subCategory": "语音",
    "tags": [
      "语音",
      "Mac",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "mac"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "formstack",
    "name": "Formstack",
    "description": "企业表单工具",
    "url": "https://formstack.com",
    "icon": "https://formstack.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "企业",
      "工作流"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "gitbook",
    "name": "GitBook",
    "description": "技术文档",
    "descriptionEn": "Technical documentation",
    "url": "https://gitbook.com",
    "icon": "https://gitbook.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "API",
      "Git"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-drive",
    "name": "Google Drive",
    "description": "谷歌云存储",
    "url": "https://drive.google.com",
    "icon": "https://google.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "Google",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-forms",
    "name": "Google Forms",
    "description": "免费表单工具",
    "url": "https://forms.google.com",
    "icon": "https://google.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "免费",
      "Google"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-meet",
    "name": "Google Meet",
    "description": "谷歌视频会议",
    "url": "https://meet.google.com",
    "icon": "https://google.com/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "视频",
      "会议",
      "Google"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "google-translate",
    "name": "Google Translate",
    "description": "免费翻译",
    "url": "https://translate.google.com",
    "icon": "https://translate.google.com/favicon.ico",
    "category": "productivity",
    "subCategory": "翻译",
    "tags": [
      "翻译",
      "免费",
      "多语言"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "heptabase",
    "name": "Heptabase",
    "description": "视觉笔记工具",
    "url": "https://heptabase.com",
    "icon": "https://heptabase.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "视觉",
      "卡片"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "icloud",
    "name": "iCloud",
    "description": "苹果云存储",
    "url": "https://icloud.com",
    "icon": "https://apple.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "苹果",
      "同步"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "ios"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ifttt",
    "name": "IFTTT",
    "description": "简单自动化",
    "url": "https://ifttt.com",
    "icon": "https://ifttt.com/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "简单",
      "个人"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "jira",
    "name": "Jira",
    "description": "敏捷项目管理",
    "url": "https://atlassian.com/jira",
    "icon": "https://atlassian.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "敏捷",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "jotform",
    "name": "Jotform",
    "description": "在线表单构建",
    "descriptionEn": "Online form builder",
    "url": "https://jotform.com",
    "icon": "https://jotform.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "模板",
      "支付"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "keepass",
    "name": "KeePass",
    "description": "开源密码管理",
    "url": "https://keepass.info",
    "icon": "https://keepass.info/favicon.ico",
    "category": "productivity",
    "subCategory": "密码",
    "tags": [
      "密码",
      "开源",
      "本地"
    ],
    "pricing": "open-source",
    "platform": [
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "keepassxc",
    "name": "KeePassXC",
    "description": "跨平台 KeePass",
    "url": "https://keepassxc.org",
    "icon": "https://keepassxc.org/favicon.ico",
    "category": "productivity",
    "subCategory": "密码",
    "tags": [
      "密码",
      "开源",
      "跨平台"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "keeper",
    "name": "Keeper",
    "description": "企业密码管理",
    "url": "https://keepersecurity.com",
    "icon": "https://keepersecurity.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码管理",
    "tags": [
      "密码",
      "企业",
      "合规"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "lastpass",
    "name": "LastPass",
    "description": "老牌密码管理",
    "url": "https://lastpass.com",
    "icon": "https://lastpass.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码管理",
    "tags": [
      "密码",
      "老牌",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "linear",
    "name": "Linear",
    "description": "开发者项目管理",
    "descriptionEn": "Minimalist project management",
    "url": "https://linear.app",
    "icon": "https://linear.app/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "开发",
      "快速"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "logseq",
    "name": "Logseq",
    "description": "开源大纲笔记",
    "url": "https://logseq.com",
    "icon": "https://logseq.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "开源",
      "大纲"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "lokalise",
    "name": "Lokalise",
    "description": "应用本地化",
    "url": "https://lokalise.com",
    "icon": "https://lokalise.com/favicon.ico",
    "category": "productivity",
    "subCategory": "翻译",
    "tags": [
      "翻译",
      "本地化",
      "API"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "make",
    "name": "Make",
    "description": "可视化自动化",
    "url": "https://make.com",
    "icon": "https://make.com/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "可视化",
      "复杂"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "microsoft-teams",
    "name": "Microsoft Teams",
    "description": "微软团队协作",
    "url": "https://teams.microsoft.com",
    "icon": "https://microsoft.com/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "视频",
      "会议",
      "微软"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "microsoft-translator",
    "name": "Microsoft Translator",
    "description": "微软翻译",
    "url": "https://translator.microsoft.com",
    "icon": "https://translator.microsoft.com/favicon.ico",
    "category": "productivity",
    "subCategory": "翻译",
    "tags": [
      "翻译",
      "微软",
      "实时"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "milanote",
    "name": "Milanote",
    "description": "创意笔记工具",
    "url": "https://milanote.com",
    "icon": "https://milanote.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "创意",
      "视觉"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mintlify",
    "name": "Mintlify",
    "description": "现代文档",
    "descriptionEn": "Modern documentation",
    "url": "https://mintlify.com",
    "icon": "https://mintlify.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "AI",
      "API"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "monday",
    "name": "Monday.com",
    "description": "工作操作系统",
    "descriptionEn": "Work operating system",
    "url": "https://monday.com",
    "icon": "https://monday.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "工作",
      "可视化"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "n8n",
    "name": "n8n",
    "description": "开源自动化",
    "url": "https://n8n.io",
    "icon": "https://n8n.io/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "开源",
      "自托管"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "nordpass",
    "name": "NordPass",
    "description": "NordVPN 密码",
    "url": "https://nordpass.com",
    "icon": "https://nordpass.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码",
    "tags": [
      "密码",
      "安全",
      "VPN"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "notion",
    "name": "Notion",
    "description": "全能工作空间",
    "descriptionEn": "All-in-one workspace",
    "url": "https://notion.so",
    "icon": "https://notion.so/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "文档",
      "数据库"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "description": "本地知识库",
    "descriptionEn": "Local-first knowledge base",
    "url": "https://obsidian.md",
    "icon": "https://obsidian.md/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "本地",
      "插件"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "onedrive",
    "name": "OneDrive",
    "description": "微软云存储",
    "url": "https://onedrive.com",
    "icon": "https://microsoft.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "微软",
      "Office"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "onenote",
    "name": "OneNote",
    "description": "微软笔记应用",
    "url": "https://onenote.com",
    "icon": "https://onenote.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "微软",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pabbly-connect",
    "name": "Pabbly Connect",
    "description": "便宜自动化",
    "url": "https://pabbly.com/connect",
    "icon": "https://pabbly.com/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "便宜",
      "无限"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "paperform",
    "name": "Paperform",
    "description": "优雅表单构建",
    "url": "https://paperform.co",
    "icon": "https://paperform.co/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "优雅",
      "支付"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pcloud",
    "name": "pCloud",
    "description": "安全云存储",
    "url": "https://pcloud.com",
    "icon": "https://pcloud.com/favicon.ico",
    "category": "productivity",
    "subCategory": "云存储",
    "tags": [
      "存储",
      "安全",
      "加密"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pipedream",
    "name": "Pipedream",
    "description": "开发者自动化",
    "url": "https://pipedream.com",
    "icon": "https://pipedream.com/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "代码",
      "API"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "plurai",
    "name": "Plurai",
    "description": "AI 生产力套件",
    "descriptionEn": "AI productivity suite",
    "url": "https://plurai.ai",
    "icon": "https://plurai.ai/favicon.ico",
    "category": "productivity",
    "subCategory": "AI 效率",
    "tags": [
      "AI",
      "生产力",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "qualtrics",
    "name": "Qualtrics",
    "description": "企业调查",
    "url": "https://qualtrics.com",
    "icon": "https://qualtrics.com/favicon.ico",
    "category": "productivity",
    "subCategory": "调查",
    "tags": [
      "调查",
      "企业",
      "分析"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "raycast",
    "name": "Raycast",
    "description": "Mac 效率神器",
    "descriptionEn": "Mac productivity launcher",
    "url": "https://raycast.com",
    "icon": "https://www.raycast.com/favicon.ico",
    "category": "productivity",
    "subCategory": "启动器",
    "tags": [
      "效率",
      "启动器",
      "Mac"
    ],
    "pricing": "freemium",
    "platform": [
      "mac"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "readme",
    "name": "ReadMe",
    "description": "API 文档",
    "url": "https://readme.com",
    "icon": "https://readme.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "API",
      "开发者"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "roam-research",
    "name": "Roam Research",
    "description": "双向链接笔记",
    "url": "https://roamresearch.com",
    "icon": "https://roamresearch.com/favicon.ico",
    "category": "productivity",
    "subCategory": "笔记",
    "tags": [
      "笔记",
      "链接",
      "知识"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "savvy-cal",
    "name": "SavvyCal",
    "description": "协作日程",
    "url": "https://savvycal.com",
    "icon": "https://savvycal.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程",
    "tags": [
      "日程",
      "协作",
      "个人"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "slab",
    "name": "Slab",
    "description": "团队知识库",
    "url": "https://slab.com",
    "icon": "https://slab.com/favicon.ico",
    "category": "productivity",
    "subCategory": "文档",
    "tags": [
      "文档",
      "知识库",
      "团队"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "slack-huddle",
    "name": "Slack Huddle",
    "description": "Slack 语音通话",
    "url": "https://slack.com",
    "icon": "https://slack.com/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "语音",
      "协作",
      "Slack"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "snagit",
    "name": "Snagit",
    "description": "专业截图工具",
    "url": "https://techsmith.com/snagit",
    "icon": "https://techsmith.com/favicon.ico",
    "category": "productivity",
    "subCategory": "截图",
    "tags": [
      "截图",
      "标注",
      "录制"
    ],
    "pricing": "paid",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "strawberry-ai",
    "name": "Strawberry",
    "description": "网页研究自动化",
    "descriptionEn": "Web research automation",
    "url": "https://strawberry.ai",
    "icon": "https://strawberry.ai/favicon.ico",
    "category": "productivity",
    "subCategory": "研究",
    "tags": [
      "研究",
      "AI",
      "自动化"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "superhuman",
    "name": "Superhuman",
    "description": "Superhuman 最快邮件",
    "url": "https://superhuman.com",
    "icon": "https://superhuman.com/favicon.ico",
    "category": "productivity",
    "subCategory": "邮件",
    "tags": [
      "效率",
      "邮件",
      "快速"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "survey-monkey",
    "name": "SurveyMonkey",
    "description": "在线调查",
    "url": "https://surveymonkey.com",
    "icon": "https://surveymonkey.com/favicon.ico",
    "category": "productivity",
    "subCategory": "调查",
    "tags": [
      "调查",
      "分析",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "survicate",
    "name": "Survicate",
    "description": "反馈调查",
    "url": "https://survicate.com",
    "icon": "https://survicate.com/favicon.ico",
    "category": "productivity",
    "subCategory": "调查",
    "tags": [
      "调查",
      "反馈",
      "产品"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tally",
    "name": "Tally",
    "description": "免费表单构建",
    "descriptionEn": "Free form builder",
    "url": "https://tally.so",
    "icon": "https://tally.so/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "免费",
      "Notion"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "tidycal",
    "name": "TidyCal",
    "description": "简单日程安排",
    "url": "https://tidycal.com",
    "icon": "https://tidycal.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程安排",
    "tags": [
      "日程",
      "简单",
      "便宜"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tidy-cal",
    "name": "TidyCal",
    "description": "便宜日程",
    "url": "https://tidycal.com",
    "icon": "https://tidycal.com/favicon.ico",
    "category": "productivity",
    "subCategory": "日程",
    "tags": [
      "日程",
      "便宜",
      "简单"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "trello",
    "name": "Trello",
    "description": "看板项目管理",
    "url": "https://trello.com",
    "icon": "https://trello.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "看板",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "typeform",
    "name": "Typeform",
    "description": "对话式表单",
    "descriptionEn": "Conversational forms",
    "url": "https://typeform.com",
    "icon": "https://typeform.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "对话",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "warp",
    "name": "Warp",
    "description": "Warp AI 终端",
    "descriptionEn": "AI terminal",
    "url": "https://warp.dev",
    "icon": "https://www.warp.dev/favicon.ico",
    "category": "productivity",
    "subCategory": "终端",
    "tags": [
      "终端",
      "AI",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wrike",
    "name": "Wrike",
    "description": "企业项目管理",
    "url": "https://wrike.com",
    "icon": "https://wrike.com/favicon.ico",
    "category": "productivity",
    "subCategory": "项目管理",
    "tags": [
      "项目",
      "企业",
      "复杂"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wufoo",
    "name": "Wufoo",
    "description": "在线表单老牌",
    "url": "https://wufoo.com",
    "icon": "https://wufoo.com/favicon.ico",
    "category": "productivity",
    "subCategory": "表单",
    "tags": [
      "表单",
      "老牌",
      "报告"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "youcanbookme",
    "name": "YouCanBookMe",
    "description": "团队日程安排",
    "url": "https://youcanbook.me",
    "icon": "https://youcanbook.me/favicon.ico",
    "category": "productivity",
    "subCategory": "日程安排",
    "tags": [
      "日程",
      "团队",
      "简单"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "you-can-book-me",
    "name": "YouCanBookMe",
    "description": "团队日程",
    "url": "https://youcanbook.me",
    "icon": "https://youcanbook.me/favicon.ico",
    "category": "productivity",
    "subCategory": "日程",
    "tags": [
      "日程",
      "团队",
      "日历"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zapier",
    "name": "Zapier",
    "description": "自动化工作流",
    "url": "https://zapier.com",
    "icon": "https://zapier.com/favicon.ico",
    "category": "productivity",
    "subCategory": "自动化",
    "tags": [
      "自动化",
      "工作流",
      "集成"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zed-editor",
    "name": "Zed Editor",
    "description": "Zed Rust 极速",
    "url": "https://zed.dev",
    "icon": "https://zed.dev/favicon.ico",
    "category": "productivity",
    "subCategory": "编辑器",
    "tags": [
      "编辑器",
      "速度",
      "Rust"
    ],
    "pricing": "free",
    "platform": [
      "mac",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zoho-vault",
    "name": "Zoho Vault",
    "description": "Zoho 密码管理",
    "url": "https://zoho.com/vault",
    "icon": "https://zoho.com/favicon.ico",
    "category": "productivity",
    "subCategory": "密码",
    "tags": [
      "密码",
      "Zoho",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zoom",
    "name": "Zoom",
    "description": "视频会议首选",
    "url": "https://zoom.us",
    "icon": "https://zoom.us/favicon.ico",
    "category": "productivity",
    "subCategory": "视频会议",
    "tags": [
      "视频",
      "会议",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "adobe-color",
    "name": "Adobe Color",
    "description": "Adobe 配色",
    "url": "https://color.adobe.com",
    "icon": "https://adobe.com/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "Adobe",
      "CC"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "premiere-pro",
    "name": "Adobe Premiere Pro",
    "description": "专业视频编辑",
    "url": "https://adobe.com/products/premiere",
    "icon": "https://adobe.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "Adobe",
      "专业"
    ],
    "pricing": "paid",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "adobe-xd",
    "name": "Adobe XD",
    "description": "Adobe UI 设计",
    "url": "https://adobe.com/products/xd",
    "icon": "https://adobe.com/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "Adobe"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "brandmark",
    "name": "Brandmark",
    "description": "AI Logo 生成",
    "url": "https://brandmark.io",
    "icon": "https://brandmark.io/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "AI",
      "设计"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "canva",
    "name": "Canva",
    "description": "在线设计平台",
    "descriptionEn": "Online design platform",
    "url": "https://canva.com",
    "icon": "https://canva.com/favicon.ico",
    "category": "design",
    "subCategory": "平面设计",
    "tags": [
      "设计",
      "模板",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "capcut",
    "name": "CapCut",
    "description": "免费视频编辑",
    "url": "https://capcut.com",
    "icon": "https://capcut.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "编辑",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "color-hunt",
    "name": "Color Hunt",
    "description": "配色灵感",
    "url": "https://colorhunt.co",
    "icon": "https://colorhunt.co/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "灵感",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "colormind",
    "name": "Colormind",
    "description": "AI 配色",
    "url": "https://colormind.io",
    "icon": "https://colormind.io/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "AI",
      "设计"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "coolors",
    "name": "Coolors",
    "description": "配色生成",
    "url": "https://coolors.co",
    "icon": "https://coolors.co/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "设计",
      "调色板"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "creatie-ai",
    "name": "Creatie.ai",
    "description": "Creatie 快速原型",
    "url": "https://creatie.ai",
    "icon": "https://creatie.ai/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "AI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "davinci-resolve",
    "name": "DaVinci Resolve",
    "description": "专业视频编辑",
    "url": "https://blackmagicdesign.com/products/davinciresolve",
    "icon": "https://blackmagicdesign.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "专业",
      "调色"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "design-hill",
    "name": "Designhill",
    "description": "Logo 设计平台",
    "url": "https://designhill.com",
    "icon": "https://designhill.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "设计",
      "竞赛"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "excalidraw",
    "name": "Excalidraw",
    "description": "Excalidraw 手绘风",
    "descriptionEn": "Hand-drawn style diagrams",
    "url": "https://excalidraw.com",
    "icon": "https://excalidraw.com/favicon.ico",
    "category": "design",
    "subCategory": "白板",
    "tags": [
      "设计",
      "白板",
      "手绘"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "figma",
    "name": "Figma",
    "description": "UI 设计首选",
    "descriptionEn": "UI design standard",
    "url": "https://figma.com",
    "icon": "https://figma.com/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "final-cut-pro",
    "name": "Final Cut Pro",
    "description": "Mac 视频编辑",
    "url": "https://apple.com/final-cut-pro",
    "icon": "https://apple.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "Mac",
      "专业"
    ],
    "pricing": "paid",
    "platform": [
      "mac"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "flaticon",
    "name": "Flaticon",
    "description": "图标库",
    "descriptionEn": "Icon library",
    "url": "https://flaticon.com",
    "icon": "https://flaticon.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "SVG",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "font-awesome",
    "name": "Font Awesome",
    "description": "图标字体库",
    "descriptionEn": "Icon font library",
    "url": "https://fontawesome.com",
    "icon": "https://fontawesome.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "字体",
      "Web"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "framer",
    "name": "Framer",
    "description": "网站设计开发",
    "descriptionEn": "Web design & development",
    "url": "https://framer.com",
    "icon": "https://framer.com/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "网站",
      "无代码"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "hatchful",
    "name": "Hatchful",
    "description": "Shopify Logo",
    "url": "https://hatchful.shopify.com",
    "icon": "https://shopify.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "免费",
      "Shopify"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "heroicons",
    "name": "Heroicons",
    "description": "Tailwind 图标",
    "url": "https://heroicons.com",
    "icon": "https://heroicons.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "Tailwind",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "iconify",
    "name": "Iconify",
    "description": "Iconify 10 万图标",
    "descriptionEn": "100K+ icons library",
    "url": "https://iconify.design",
    "icon": "https://iconify.design/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "设计",
      "图标",
      "开源"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "icons8",
    "name": "Icons8",
    "description": "图标插图",
    "url": "https://icons8.com",
    "icon": "https://icons8.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "插图",
      "设计"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "illustrator",
    "name": "Illustrator",
    "description": "矢量图形设计",
    "url": "https://adobe.com/products/illustrator",
    "icon": "https://adobe.com/favicon.ico",
    "category": "design",
    "subCategory": "平面设计",
    "tags": [
      "设计",
      "矢量",
      "Adobe"
    ],
    "pricing": "paid",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "inshot",
    "name": "InShot",
    "description": "手机视频编辑",
    "url": "https://inshot.com",
    "icon": "https://inshot.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "手机",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "kapwing",
    "name": "Kapwing",
    "description": "在线视频编辑",
    "url": "https://kapwing.com",
    "icon": "https://kapwing.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "在线",
      "协作"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "logo-ai",
    "name": "LogoAI",
    "description": "AI Logo 制作",
    "url": "https://logoai.com",
    "icon": "https://logoai.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "AI",
      "简单"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "looka",
    "name": "Looka",
    "description": "AI Logo 设计",
    "url": "https://looka.com",
    "icon": "https://looka.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "AI",
      "品牌"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "lucide",
    "name": "Lucide",
    "description": "开源图标",
    "descriptionEn": "Open-source icons",
    "url": "https://lucide.dev",
    "icon": "https://lucide.dev/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "开源",
      "React"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "movavi",
    "name": "Movavi",
    "description": "简单视频编辑",
    "url": "https://movavi.com",
    "icon": "https://movavi.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "简单",
      "AI"
    ],
    "pricing": "paid",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "noun-project",
    "name": "Noun Project",
    "description": "图标库",
    "url": "https://thenounproject.com",
    "icon": "https://thenounproject.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "设计",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "paletton",
    "name": "Paletton",
    "description": "配色方案",
    "url": "https://paletton.com",
    "icon": "https://paletton.com/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "方案",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "penpot",
    "name": "Penpot",
    "description": "开源 UI 设计",
    "url": "https://penpot.app",
    "icon": "https://penpot.app/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "开源"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "phosphor-icons",
    "name": "Phosphor Icons",
    "description": "灵活图标",
    "url": "https://phosphoricons.com",
    "icon": "https://phosphoricons.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "开源",
      "灵活"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "photoshop",
    "name": "Photoshop",
    "description": "图像编辑首选",
    "descriptionEn": "Industry-standard image editor",
    "url": "https://adobe.com/products/photoshop",
    "icon": "https://adobe.com/favicon.ico",
    "category": "design",
    "subCategory": "平面设计",
    "tags": [
      "设计",
      "图像",
      "Adobe"
    ],
    "pricing": "paid",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "realtime-colors",
    "name": "Realtime Colors",
    "description": "实时配色预览",
    "url": "https://realtimecolors.com",
    "icon": "https://realtimecolors.com/favicon.ico",
    "category": "design",
    "subCategory": "配色",
    "tags": [
      "配色",
      "预览",
      "实时"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "remix-icon",
    "name": "Remix Icon",
    "description": "开源图标库",
    "url": "https://remixicon.com",
    "icon": "https://remixicon.com/favicon.ico",
    "category": "design",
    "subCategory": "图标",
    "tags": [
      "图标",
      "开源",
      "免费"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "shotcut",
    "name": "Shotcut",
    "description": "开源视频编辑",
    "url": "https://shotcut.org",
    "icon": "https://shotcut.org/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "开源",
      "免费"
    ],
    "pricing": "open-source",
    "platform": [
      "mac",
      "windows",
      "linux"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sketch",
    "name": "Sketch",
    "description": "Mac UI 设计",
    "url": "https://sketch.com",
    "icon": "https://sketch.com/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "Mac"
    ],
    "pricing": "paid",
    "platform": [
      "mac"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tailor-brands",
    "name": "Tailor Brands",
    "description": "品牌设计",
    "url": "https://tailorbrands.com",
    "icon": "https://tailorbrands.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "品牌",
      "AI"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uizard",
    "name": "Uizard",
    "description": "Uizard AI 生成 UI",
    "url": "https://uizard.io",
    "icon": "https://uizard.io/favicon.ico",
    "category": "design",
    "subCategory": "UI 设计",
    "tags": [
      "设计",
      "UI",
      "AI"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "vn-video-editor",
    "name": "VN Video Editor",
    "description": "手机视频编辑",
    "url": "https://vnvideoeditor.com",
    "icon": "https://vnvideoeditor.com/favicon.ico",
    "category": "design",
    "subCategory": "视频编辑",
    "tags": [
      "视频",
      "手机",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "wix-logo-maker",
    "name": "Wix Logo Maker",
    "description": "Wix Logo 设计",
    "url": "https://wix.com/logo-maker",
    "icon": "https://wix.com/favicon.ico",
    "category": "design",
    "subCategory": "Logo",
    "tags": [
      "Logo",
      "免费",
      "Wix"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "duiyou-ai",
    "name": "堆友 AI",
    "description": "堆友设计师社区",
    "url": "https://d.design",
    "icon": "https://www.duiyou.ai/favicon.ico",
    "category": "design",
    "subCategory": "AI 设计",
    "tags": [
      "设计",
      "AI",
      "设计师"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "codecademy",
    "name": "Codecademy",
    "description": "交互式编程学习",
    "descriptionEn": "Interactive coding learning",
    "url": "https://codecademy.com",
    "icon": "https://www.codecademy.com/favicon.ico",
    "category": "learning",
    "subCategory": "编程学习",
    "tags": [
      "编程",
      "交互",
      "实战"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "coursera",
    "name": "Coursera",
    "description": "名校课程认证学位",
    "descriptionEn": "Top university courses",
    "url": "https://coursera.org",
    "icon": "https://www.coursera.org/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "认证",
      "大学"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "datacamp",
    "name": "DataCamp",
    "description": "数据科学学习平台",
    "descriptionEn": "Data science learning",
    "url": "https://datacamp.com",
    "icon": "https://www.datacamp.com/favicon.ico",
    "category": "learning",
    "subCategory": "数据科学",
    "tags": [
      "数据",
      "Python",
      "R"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "edx",
    "name": "edX",
    "description": "哈佛 MIT 免费课程",
    "descriptionEn": "Harvard MIT free courses",
    "url": "https://edx.org",
    "icon": "https://www.edx.org/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "免费",
      "名校"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "freecodecamp",
    "name": "freeCodeCamp",
    "description": "免费编程训练营",
    "descriptionEn": "Free coding bootcamp",
    "url": "https://freecodecamp.org",
    "icon": "https://www.freecodecamp.org/favicon.ico",
    "category": "learning",
    "subCategory": "编程学习",
    "tags": [
      "编程",
      "免费",
      "认证"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "website"
  },
  {
    "id": "kaggle-learn",
    "name": "Kaggle Learn",
    "description": "AI/ML 实战教程",
    "descriptionEn": "AI/ML practical tutorials",
    "url": "https://kaggle.com/learn",
    "icon": "https://www.kaggle.com/favicon.ico",
    "category": "learning",
    "subCategory": "数据科学",
    "tags": [
      "AI",
      "ML",
      "实战"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "khan-academy",
    "name": "Khan Academy",
    "description": "可汗学院免费教育",
    "descriptionEn": "Free education for all",
    "url": "https://khanacademy.org",
    "icon": "https://www.khanacademy.org/favicon.ico",
    "category": "learning",
    "subCategory": "名校公开课",
    "tags": [
      "免费",
      "教育",
      "基础"
    ],
    "pricing": "free",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": true,
    "type": "website"
  },
  {
    "id": "linkedin-learning",
    "name": "LinkedIn Learning",
    "description": "职业技能培训平台",
    "url": "https://linkedin.com/learning",
    "icon": "https://www.linkedin.com/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "职业",
      "技能"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "masterclass",
    "name": "MasterClass",
    "description": "大师级明星课程",
    "url": "https://masterclass.com",
    "icon": "https://www.masterclass.com/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "大师",
      "名人"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "mit-ocw",
    "name": "MIT OpenCourseWare",
    "description": "MIT 免费公开课",
    "descriptionEn": "MIT free open courses",
    "url": "https://ocw.mit.edu",
    "icon": "https://ocw.mit.edu/favicon.ico",
    "category": "learning",
    "subCategory": "名校公开课",
    "tags": [
      "名校",
      "免费",
      "MIT"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "pluralsight",
    "name": "Pluralsight",
    "description": "技术技能学习平台",
    "url": "https://pluralsight.com",
    "icon": "https://www.pluralsight.com/favicon.ico",
    "category": "learning",
    "subCategory": "编程学习",
    "tags": [
      "编程",
      "技术",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "skillshare",
    "name": "Skillshare",
    "description": "创意设计课程订阅",
    "url": "https://skillshare.com",
    "icon": "https://www.skillshare.com/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "创意",
      "设计"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "stanford-online",
    "name": "Stanford Online",
    "description": "斯坦福在线课程",
    "url": "https://online.stanford.edu",
    "icon": "https://online.stanford.edu/favicon.ico",
    "category": "learning",
    "subCategory": "名校公开课",
    "tags": [
      "名校",
      "免费",
      "斯坦福"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "treehouse",
    "name": "Treehouse",
    "description": "编程入门学习",
    "url": "https://teamtreehouse.com",
    "icon": "https://teamtreehouse.com/favicon.ico",
    "category": "learning",
    "subCategory": "编程学习",
    "tags": [
      "编程",
      "入门",
      "初学者"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "udacity",
    "name": "Udacity",
    "description": "纳米学位技术培训",
    "url": "https://udacity.com",
    "icon": "https://www.udacity.com/favicon.ico",
    "category": "learning",
    "subCategory": "编程学习",
    "tags": [
      "编程",
      "纳米学位",
      "AI"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "udemy",
    "name": "Udemy",
    "description": "海量实用技能课程",
    "descriptionEn": "Practical skills courses",
    "url": "https://udemy.com",
    "icon": "https://www.udemy.com/favicon.ico",
    "category": "learning",
    "subCategory": "在线课程",
    "tags": [
      "课程",
      "技能",
      "实战"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "ai-tools-fyi",
    "name": "AI Tools.fyi",
    "description": "AI 工具集合",
    "url": "https://aitools.fyi",
    "icon": "https://aitools.fyi/favicon.ico",
    "category": "promotion",
    "subCategory": "工具目录",
    "tags": [
      "AI",
      "目录",
      "发现"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "awesome-indie",
    "name": "Awesome Indie",
    "description": "独立产品推荐",
    "url": "https://awesomeindie.com",
    "icon": "https://awesomeindie.com/favicon.ico",
    "category": "promotion",
    "subCategory": "创业社区",
    "tags": [
      "独立",
      "推荐",
      "产品"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "betalist",
    "name": "BetaList",
    "description": "早期产品发布",
    "url": "https://betalist.com",
    "icon": "https://betalist.com/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "发布",
      "Beta",
      "早期"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "devhunt",
    "name": "DevHunt",
    "description": "开发者工具发布",
    "url": "https://devhunt.org",
    "icon": "https://devhunt.org/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "开发者",
      "工具",
      "发布"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "futurepedia",
    "name": "Futurepedia",
    "description": "AI 工具目录",
    "descriptionEn": "AI tools directory",
    "url": "https://futurepedia.io",
    "icon": "https://www.futurepedia.io/favicon.ico",
    "category": "promotion",
    "subCategory": "工具目录",
    "tags": [
      "AI",
      "目录",
      "工具"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "hacker-news",
    "name": "Hacker News",
    "description": "YC 科技资讯社区",
    "descriptionEn": "YC tech news community",
    "url": "https://news.ycombinator.com",
    "icon": "https://news.ycombinator.com/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "科技",
      "社区",
      "YC"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "indie-hackers",
    "name": "Indie Hackers",
    "description": "独立开发者社区",
    "descriptionEn": "Indie developer community",
    "url": "https://indiehackers.com",
    "icon": "https://www.indiehackers.com/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "独立开发",
      "社区",
      "创业"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "website"
  },
  {
    "id": "launchvault",
    "name": "Launch Vault",
    "description": "产品发布平台",
    "url": "https://launchvault.dev",
    "icon": "https://launchvault.dev/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "发布",
      "目录",
      "推广"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "microlaunch",
    "name": "MicroLaunch",
    "description": "小产品发布平台",
    "url": "https://microlaunch.net",
    "icon": "https://microlaunch.net/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "发布",
      "独立",
      "小产品"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "product-hunt",
    "name": "Product Hunt",
    "description": "产品发布首选平台",
    "descriptionEn": "Product launch platform",
    "url": "https://producthunt.com",
    "icon": "https://www.producthunt.com/favicon.ico",
    "category": "promotion",
    "subCategory": "产品发布",
    "tags": [
      "发布",
      "创业",
      "流量"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "website"
  },
  {
    "id": "startup-base",
    "name": "StartupBase",
    "description": "创业项目展示",
    "url": "https://startupbase.io",
    "icon": "https://startupbase.io/favicon.ico",
    "category": "promotion",
    "subCategory": "创业社区",
    "tags": [
      "创业",
      "展示",
      "社区"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "there-is-an-ai",
    "name": "There's An AI",
    "description": "AI 工具搜索引擎",
    "descriptionEn": "AI tools search engine",
    "url": "https://theresanaiforthat.com",
    "icon": "https://theresanaiforthat.com/favicon.ico",
    "category": "promotion",
    "subCategory": "工具目录",
    "tags": [
      "AI",
      "搜索",
      "目录"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "toolify",
    "name": "Toolify",
    "description": "AI 工具评测平台",
    "url": "https://toolify.ai",
    "icon": "https://www.toolify.ai/favicon.ico",
    "category": "promotion",
    "subCategory": "工具目录",
    "tags": [
      "AI",
      "评测",
      "目录"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "y-combinator",
    "name": "Y Combinator",
    "description": "顶级创业加速器",
    "descriptionEn": "Top startup accelerator",
    "url": "https://ycombinator.com",
    "icon": "https://www.ycombinator.com/favicon.ico",
    "category": "promotion",
    "subCategory": "创业社区",
    "tags": [
      "创业",
      "加速器",
      "投资"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "website"
  },
  {
    "id": "activecampaign",
    "name": "ActiveCampaign",
    "description": "营销自动化首选",
    "url": "https://activecampaign.com",
    "icon": "https://activecampaign.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "自动化",
      "CRM"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "active-campaign",
    "name": "ActiveCampaign",
    "description": "营销自动化",
    "url": "https://activecampaign.com",
    "icon": "https://activecampaign.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "自动化",
      "CRM"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "adobe-sign",
    "name": "Adobe Sign",
    "description": "Adobe 电子签名",
    "url": "https://adobe.com/sign",
    "icon": "https://adobe.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "PDF",
      "Adobe"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "adyen",
    "name": "Adyen",
    "description": "企业支付平台",
    "url": "https://adyen.com",
    "icon": "https://adyen.com/favicon.ico",
    "category": "marketing",
    "subCategory": "支付",
    "tags": [
      "支付",
      "企业",
      "全渠道"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "agorapulse",
    "name": "Agorapulse",
    "description": "社交互动管理",
    "url": "https://agorapulse.com",
    "icon": "https://agorapulse.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "互动",
      "管理"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ahrefs",
    "name": "Ahrefs",
    "description": "SEO 分析首选",
    "descriptionEn": "Best SEO analysis tool",
    "url": "https://ahrefs.com",
    "icon": "https://ahrefs.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "分析",
      "外链"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "aweber",
    "name": "AWeber",
    "description": "小企业邮件",
    "url": "https://aweber.com",
    "icon": "https://aweber.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "小企业",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "buffer",
    "name": "Buffer",
    "description": "社交媒体发布",
    "descriptionEn": "Social media scheduling",
    "url": "https://buffer.com",
    "icon": "https://buffer.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "发布",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "buttondown",
    "name": "Buttondown",
    "description": "简单 Newsletter",
    "descriptionEn": "Simple newsletter",
    "url": "https://buttondown.email",
    "icon": "https://buttondown.email/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "Newsletter",
      "简单"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "canny",
    "name": "Canny",
    "description": "用户反馈管理",
    "url": "https://canny.io",
    "icon": "https://canny.io/favicon.ico",
    "category": "marketing",
    "subCategory": "用户反馈",
    "tags": [
      "反馈",
      "功能",
      "投票"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "constant-contact",
    "name": "Constant Contact",
    "description": "小企业邮件营销",
    "url": "https://constantcontact.com",
    "icon": "https://constantcontact.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "小企业",
      "活动"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "convertkit",
    "name": "ConvertKit",
    "description": "创作者邮件营销",
    "descriptionEn": "Creator email marketing",
    "url": "https://convertkit.com",
    "icon": "https://convertkit.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "创作者",
      "自动化"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "docusign",
    "name": "DocuSign",
    "description": "电子签名首选",
    "url": "https://docusign.com",
    "icon": "https://docusign.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "文档",
      "法律"
    ],
    "pricing": "paid",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "featurebase",
    "name": "Featurebase",
    "description": "功能请求投票",
    "descriptionEn": "Feature request voting",
    "url": "https://featurebase.app",
    "icon": "https://featurebase.app/favicon.ico",
    "category": "marketing",
    "subCategory": "用户反馈",
    "tags": [
      "反馈",
      "投票",
      "路线图"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "front",
    "name": "Front",
    "description": "团队收件箱",
    "url": "https://front.com",
    "icon": "https://front.com/favicon.ico",
    "category": "marketing",
    "subCategory": "客户支持",
    "tags": [
      "客服",
      "邮件",
      "协作"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "getresponse",
    "name": "GetResponse",
    "description": "营销自动化平台",
    "url": "https://getresponse.com",
    "icon": "https://getresponse.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "自动化",
      "落地页"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "get-response",
    "name": "GetResponse",
    "description": "营销平台",
    "url": "https://getresponse.com",
    "icon": "https://getresponse.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "网络研讨会",
      "落地页"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hellosign",
    "name": "HelloSign",
    "description": "Dropbox 电子签名",
    "url": "https://hellosign.com",
    "icon": "https://hellosign.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "文档",
      "Dropbox"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "helpscout",
    "name": "Help Scout",
    "description": "简单客户支持",
    "url": "https://helpscout.com",
    "icon": "https://helpscout.com/favicon.ico",
    "category": "marketing",
    "subCategory": "客户支持",
    "tags": [
      "客服",
      "邮件",
      "知识库"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hootsuite",
    "name": "Hootsuite",
    "description": "全能社交管理",
    "descriptionEn": "All-in-one social management",
    "url": "https://hootsuite.com",
    "icon": "https://hootsuite.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "管理",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hotjar",
    "name": "Hotjar",
    "description": "热图用户行为分析",
    "descriptionEn": "Heatmaps & user behavior",
    "url": "https://hotjar.com",
    "icon": "https://hotjar.com/favicon.ico",
    "category": "marketing",
    "subCategory": "数据分析",
    "tags": [
      "热图",
      "分析",
      "UX"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "hypefury",
    "name": "Hypefury",
    "description": "Twitter 增长工具",
    "descriptionEn": "Twitter growth tool",
    "url": "https://hypefury.com",
    "icon": "https://hypefury.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社媒运营",
    "tags": [
      "Twitter",
      "增长",
      "自动化"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "intercom",
    "name": "Intercom",
    "description": "客户消息平台",
    "url": "https://intercom.com",
    "icon": "https://intercom.com/favicon.ico",
    "category": "marketing",
    "subCategory": "客户支持",
    "tags": [
      "客服",
      "聊天",
      "自动化"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "klaviyo",
    "name": "Klaviyo",
    "description": "电商邮件营销",
    "url": "https://klaviyo.com",
    "icon": "https://klaviyo.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "电商",
      "数据分析"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "later",
    "name": "Later",
    "description": "视觉社交发布",
    "url": "https://later.com",
    "icon": "https://later.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "视觉",
      "Instagram"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "loomly",
    "name": "Loomly",
    "description": "品牌社交管理",
    "url": "https://loomly.com",
    "icon": "https://loomly.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "品牌",
      "管理"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mailchimp",
    "name": "Mailchimp",
    "description": "邮件营销首选",
    "url": "https://mailchimp.com",
    "icon": "https://mailchimp.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "营销",
      "自动化"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mailerlite",
    "name": "MailerLite",
    "description": "简单邮件营销",
    "url": "https://mailerlite.com",
    "icon": "https://mailerlite.com/favicon.ico",
    "category": "marketing",
    "subCategory": "邮件营销",
    "tags": [
      "邮件",
      "简单",
      "便宜"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "majestic",
    "name": "Majestic",
    "description": "外链分析工具",
    "url": "https://majestic.com",
    "icon": "https://majestic.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "外链",
      "分析"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "mangools",
    "name": "Mangools",
    "description": "简单 SEO 套件",
    "url": "https://mangools.com",
    "icon": "https://mangools.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "简单",
      "套件"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "metricool",
    "name": "Metricool",
    "description": "社媒数据分析",
    "url": "https://metricool.com",
    "icon": "https://metricool.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社媒运营",
    "tags": [
      "社媒",
      "分析",
      "竞品"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "microsoft-clarity",
    "name": "Microsoft Clarity",
    "description": "免费热图录屏",
    "descriptionEn": "Free heatmaps & recordings",
    "url": "https://clarity.microsoft.com",
    "icon": "https://clarity.microsoft.com/favicon.ico",
    "category": "marketing",
    "subCategory": "数据分析",
    "tags": [
      "热图",
      "免费",
      "微软"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "moz",
    "name": "Moz",
    "description": "SEO 老牌工具",
    "url": "https://moz.com",
    "icon": "https://moz.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "老牌",
      "分析"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "panda-doc",
    "name": "PandaDoc",
    "description": "文档签名",
    "url": "https://pandadoc.com",
    "icon": "https://pandadoc.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "提案",
      "文档"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "screaming-frog",
    "name": "Screaming Frog",
    "description": "SEO 爬虫工具",
    "url": "https://screamingfrog.co.uk",
    "icon": "https://screamingfrog.co.uk/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "爬虫",
      "技术"
    ],
    "pricing": "freemium",
    "platform": [
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "se-ranking",
    "name": "SE Ranking",
    "description": "性价比 SEO",
    "url": "https://seranking.com",
    "icon": "https://seranking.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "性价比",
      "全能"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "semrush",
    "name": "SEMrush",
    "description": "全能 SEO 工具",
    "descriptionEn": "All-in-one SEO tool",
    "url": "https://semrush.com",
    "icon": "https://semrush.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "全能",
      "竞争"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sendible",
    "name": "Sendible",
    "description": "代理社交工具",
    "url": "https://sendible.com",
    "icon": "https://sendible.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "代理",
      "管理"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sign-now",
    "name": "SignNow",
    "description": "便宜电子签名",
    "url": "https://signnow.com",
    "icon": "https://signnow.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "便宜",
      "企业"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sign-request",
    "name": "SignRequest",
    "description": "简单电子签名",
    "url": "https://signrequest.com",
    "icon": "https://signrequest.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "简单",
      "便宜"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "social-pilot",
    "name": "SocialPilot",
    "description": "性价比社交工具",
    "url": "https://socialpilot.co",
    "icon": "https://socialpilot.co/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "性价比",
      "团队"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sprout-social",
    "name": "Sprout Social",
    "description": "企业社交管理",
    "url": "https://sproutsocial.com",
    "icon": "https://sproutsocial.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "企业",
      "分析"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "spyfu",
    "name": "SpyFu",
    "description": "竞争对手分析",
    "url": "https://spyfu.com",
    "icon": "https://spyfu.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "竞争",
      "关键词"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "square",
    "name": "Square",
    "description": "线下支付",
    "url": "https://squareup.com",
    "icon": "https://squareup.com/favicon.ico",
    "category": "marketing",
    "subCategory": "支付",
    "tags": [
      "支付",
      "POS",
      "线下"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "surferseo",
    "name": "Surfer SEO",
    "description": "内容 SEO 优化",
    "descriptionEn": "Content SEO optimization",
    "url": "https://surferseo.com",
    "icon": "https://surferseo.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "内容",
      "优化"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "tailwind",
    "name": "Tailwind",
    "description": "Pinterest Instagram",
    "url": "https://tailwindapp.com",
    "icon": "https://tailwindapp.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "Pinterest",
      "Instagram"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tiny-png",
    "name": "TinyPNG",
    "description": "TinyPNG 图片压缩",
    "descriptionEn": "PNG/JPG smart compression",
    "url": "https://tinypng.com",
    "icon": "https://tinypng.com/favicon.ico",
    "category": "marketing",
    "subCategory": "图片",
    "tags": [
      "营销",
      "图片",
      "压缩"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "typefully",
    "name": "Typefully",
    "description": "Twitter/X 内容工具",
    "descriptionEn": "Twitter/X content tool",
    "url": "https://typefully.com",
    "icon": "https://typefully.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社媒运营",
    "tags": [
      "Twitter",
      "内容",
      "调度"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "ubersuggest",
    "name": "Ubersuggest",
    "description": "免费 SEO 工具",
    "url": "https://ubersuggest.com",
    "icon": "https://ubersuggest.com/favicon.ico",
    "category": "marketing",
    "subCategory": "SEO",
    "tags": [
      "SEO",
      "免费",
      "关键词"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "umami",
    "name": "Umami",
    "description": "开源网站分析",
    "url": "https://umami.is",
    "icon": "https://umami.is/favicon.ico",
    "category": "marketing",
    "subCategory": "数据分析",
    "tags": [
      "分析",
      "开源",
      "隐私"
    ],
    "pricing": "open-source",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "zendesk",
    "name": "Zendesk",
    "description": "客户支持首选",
    "url": "https://zendesk.com",
    "icon": "https://zendesk.com/favicon.ico",
    "category": "marketing",
    "subCategory": "客户支持",
    "tags": [
      "客服",
      "工单",
      "帮助中心"
    ],
    "pricing": "paid",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zoho-desk",
    "name": "Zoho Desk",
    "description": "Zoho 客服系统",
    "url": "https://zoho.com/desk",
    "icon": "https://zoho.com/favicon.ico",
    "category": "marketing",
    "subCategory": "客户支持",
    "tags": [
      "客服",
      "工单",
      "Zoho"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zoho-sign",
    "name": "Zoho Sign",
    "description": "Zoho 电子签名",
    "url": "https://zoho.com/sign",
    "icon": "https://zoho.com/favicon.ico",
    "category": "marketing",
    "subCategory": "签名",
    "tags": [
      "签名",
      "Zoho",
      "免费"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "zoho-social",
    "name": "Zoho Social",
    "description": "Zoho 社交工具",
    "url": "https://zoho.com/social",
    "icon": "https://zoho.com/favicon.ico",
    "category": "marketing",
    "subCategory": "社交媒体",
    "tags": [
      "社交",
      "Zoho",
      "管理"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "pdf-ai",
    "name": "PDF AI",
    "description": "PDF 智能阅读",
    "descriptionEn": "PDF intelligent reading",
    "url": "https://pdf.ai",
    "icon": "https://pdf.ai/favicon.ico",
    "category": "documents",
    "subCategory": "PDF",
    "tags": [
      "PDF",
      "AI",
      "阅读"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "supernormal",
    "name": "Supernormal",
    "description": "AI 会议纪要",
    "descriptionEn": "AI meeting notes",
    "url": "https://supernormal.com",
    "icon": "https://supernormal.com/favicon.ico",
    "category": "documents",
    "subCategory": "会议",
    "tags": [
      "会议",
      "AI",
      "效率"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "yuque",
    "name": "语雀",
    "description": "语雀知识库",
    "url": "https://yuque.com",
    "icon": "https://www.yuque.com/favicon.ico",
    "category": "documents",
    "subCategory": "知识库",
    "tags": [
      "文档",
      "知识库",
      "阿里"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "feishu",
    "name": "飞书",
    "description": "飞书企业协作",
    "url": "https://feishu.cn",
    "icon": "https://www.feishu.cn/favicon.ico",
    "category": "documents",
    "subCategory": "协作",
    "tags": [
      "文档",
      "协作",
      "企业"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows",
      "ios",
      "android"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "deep-l",
    "name": "DeepL",
    "description": "DeepL 翻译最自然",
    "url": "https://deepl.com",
    "icon": "https://www.deepl.com/favicon.ico",
    "category": "life-tools",
    "subCategory": "翻译",
    "tags": [
      "生活",
      "翻译",
      "AI"
    ],
    "pricing": "freemium",
    "platform": [
      "web",
      "mac",
      "windows"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ilovepdf",
    "name": "iLovePDF",
    "description": "iLovePDF PDF 工具",
    "descriptionEn": "PDF all-in-one tools",
    "url": "https://ilovepdf.com",
    "icon": "https://www.ilovepdf.com/favicon.ico",
    "category": "life-tools",
    "subCategory": "PDF",
    "tags": [
      "生活",
      "PDF",
      "工具"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "type": "tool"
  },
  {
    "id": "qr-code-generator",
    "name": "QR Code Generator",
    "description": "QR Code 生成器",
    "url": "https://qr-code-generator.com",
    "icon": "https://www.qr-code-generator.com/favicon.ico",
    "category": "life-tools",
    "subCategory": "二维码",
    "tags": [
      "生活",
      "二维码",
      "生成"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "remove-bg",
    "name": "Remove.bg",
    "description": "Remove.bg 一键抠图",
    "descriptionEn": "One-click background removal",
    "url": "https://remove.bg",
    "icon": "https://www.remove.bg/favicon.ico",
    "category": "life-tools",
    "subCategory": "图片",
    "tags": [
      "生活",
      "图片",
      "抠图"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": true,
    "type": "tool"
  },
  {
    "id": "unsplash",
    "name": "Unsplash",
    "description": "Unsplash 高清免费",
    "url": "https://unsplash.com",
    "icon": "https://unsplash.com/favicon.ico",
    "category": "life-tools",
    "subCategory": "图片",
    "tags": [
      "生活",
      "图片",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "1024tools",
    "name": "1024 工具箱",
    "description": "程序员常用在线工具集合",
    "descriptionEn": "Developer tools collection",
    "url": "https://1024tools.com",
    "icon": "https://1024tools.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "开发",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "alltoall",
    "name": "AllToAll",
    "description": "国内最全在线格式转换平台",
    "url": "https://alltoall.net",
    "icon": "https://alltoall.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "PDF 工具",
    "tags": [
      "格式",
      "转换",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "base64-encode",
    "name": "Base64 Encode",
    "description": "Base64 编码解码在线工具",
    "url": "https://base64encode.org",
    "icon": "https://base64encode.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "编码转换",
    "tags": [
      "Base64",
      "编码",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "online-calculator",
    "name": "Calculator.net",
    "description": "在线计算器：科学、房贷、汇率",
    "url": "https://calculator.net",
    "icon": "https://calculator.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "计算器",
    "tags": [
      "计算器",
      "免费",
      "实用"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "cleverpdf",
    "name": "CleverPDF",
    "description": "44 个免费 PDF 转换工具",
    "url": "https://cleverpdf.com/cn",
    "icon": "https://www.cleverpdf.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "PDF 工具",
    "tags": [
      "PDF",
      "转换",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "code-beautify",
    "name": "Code Beautify",
    "description": "代码美化、格式化、转换",
    "url": "https://codebeautify.org",
    "icon": "https://codebeautify.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "代码",
      "格式化",
      "美化"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "color-hex",
    "name": "Color Hex",
    "description": "颜色代码查询与转换",
    "url": "https://color-hex.com",
    "icon": "https://color-hex.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "颜色工具",
    "tags": [
      "颜色",
      "设计",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "crontab-guru",
    "name": "crontab.guru",
    "description": "Cron 表达式生成与解释",
    "descriptionEn": "Cron expression generator",
    "url": "https://crontab.guru",
    "icon": "https://crontab.guru/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "Cron",
      "定时",
      "生成"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "diffchecker",
    "name": "Diffchecker",
    "description": "在线文本/图片差异对比",
    "url": "https://diffchecker.com",
    "icon": "https://diffchecker.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "对比",
      "差异",
      "文本"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "dillinger",
    "name": "Dillinger",
    "description": "Markdown 在线编辑导出",
    "url": "https://dillinger.io",
    "icon": "https://dillinger.io/favicon.ico",
    "category": "online-tools",
    "subCategory": "文本编辑",
    "tags": [
      "Markdown",
      "编辑",
      "导出"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "getman",
    "name": "GET工具箱",
    "description": "AI 驱动的在线工具箱",
    "url": "https://getman.cn",
    "icon": "https://getman.cn/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "AI",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "iloveimg",
    "name": "iLoveIMG",
    "description": "图片压缩、调整大小、格式转换",
    "url": "https://iloveimg.com",
    "icon": "https://www.iloveimg.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "图片处理",
    "tags": [
      "图片",
      "压缩",
      "转换"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "itinfotools",
    "name": "IT工具箱",
    "description": "50+ 实用工具：图片、文本、计算",
    "url": "https://itinfotools.com",
    "icon": "https://itinfotools.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "免费",
      "实用"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "jq-play",
    "name": "jq play",
    "description": "jq 命令在线测试工具",
    "descriptionEn": "jq command online tester",
    "url": "https://jqplay.org",
    "icon": "https://jqplay.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "JSON 工具",
    "tags": [
      "JSON",
      "jq",
      "命令"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "json-editor-online",
    "name": "JSON Editor Online",
    "description": "在线 JSON 编辑、格式化、对比",
    "descriptionEn": "Online JSON editor & formatter",
    "url": "https://jsoneditoronline.org",
    "icon": "https://jsoneditoronline.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "JSON 工具",
    "tags": [
      "JSON",
      "格式化",
      "编辑"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "json-formatter",
    "name": "JSON Formatter",
    "description": "JSON 格式化、验证、压缩",
    "url": "https://jsonformatter.org",
    "icon": "https://jsonformatter.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "JSON 工具",
    "tags": [
      "JSON",
      "格式化",
      "验证"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "jwt-io",
    "name": "jwt.io",
    "description": "JWT Token 在线解析调试",
    "descriptionEn": "JWT token debugger",
    "url": "https://jwt.io",
    "icon": "https://jwt.io/favicon.ico",
    "category": "online-tools",
    "subCategory": "编码转换",
    "tags": [
      "JWT",
      "Token",
      "调试"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": true,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "lorem-ipsum",
    "name": "Lorem Ipsum",
    "description": "占位文字生成器",
    "url": "https://lipsum.com",
    "icon": "https://lipsum.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "文本编辑",
    "tags": [
      "占位",
      "文字",
      "生成"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "markdown-editor",
    "name": "Markdown Editor",
    "description": "在线 Markdown 编辑器",
    "url": "https://markdown-editor.net",
    "icon": "https://markdown-editor.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "文本编辑",
    "tags": [
      "Markdown",
      "编辑",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "newocr",
    "name": "NewOCR",
    "description": "在线 OCR 文字识别",
    "url": "https://newocr.com",
    "icon": "https://newocr.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "OCR识别",
    "tags": [
      "OCR",
      "文字识别",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "ocr-space",
    "name": "OCR.Space",
    "description": "免费图片转文字，支持多语言",
    "descriptionEn": "Free image to text OCR",
    "url": "https://ocr.space",
    "icon": "https://ocr.space/favicon.ico",
    "category": "online-tools",
    "subCategory": "OCR识别",
    "tags": [
      "OCR",
      "文字识别",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "pdf24",
    "name": "PDF24",
    "description": "免费 PDF 工具箱，功能全面",
    "descriptionEn": "Free PDF toolkit",
    "url": "https://tools.pdf24.org/zh",
    "icon": "https://tools.pdf24.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "PDF 工具",
    "tags": [
      "PDF",
      "免费",
      "工具箱"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "pdfpai",
    "name": "PDF派",
    "description": "国内免费 PDF 工具，永久免费",
    "url": "https://pdfpai.com",
    "icon": "https://pdfpai.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "PDF 工具",
    "tags": [
      "PDF",
      "转换",
      "国内"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "photopea",
    "name": "Photopea",
    "description": "在线 PS，免费图像编辑器",
    "url": "https://photopea.com",
    "icon": "https://photopea.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "图片处理",
    "tags": [
      "图片",
      "编辑",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "qr-code-monkey",
    "name": "QR Code Monkey",
    "description": "免费二维码生成器，支持自定义",
    "descriptionEn": "Free QR code generator",
    "url": "https://qrcode-monkey.com",
    "icon": "https://qrcode-monkey.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "二维码",
    "tags": [
      "二维码",
      "生成",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "regex101",
    "name": "regex101",
    "description": "最强正则表达式在线测试",
    "descriptionEn": "Best regex tester",
    "url": "https://regex101.com",
    "icon": "https://regex101.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "正则",
      "测试",
      "开发"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "regexr",
    "name": "RegExr",
    "description": "正则表达式学习与测试",
    "url": "https://regexr.com",
    "icon": "https://regexr.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "正则",
      "学习",
      "测试"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "rgb-to-hex",
    "name": "RGB to Hex",
    "description": "RGB 与 Hex 颜色互转",
    "url": "https://rgbtohex.net",
    "icon": "https://rgbtohex.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "颜色工具",
    "tags": [
      "颜色",
      "RGB",
      "转换"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "smallpdf",
    "name": "SmallPDF",
    "description": "简洁好用的 PDF 在线工具箱",
    "descriptionEn": "Simple PDF toolkit",
    "url": "https://smallpdf.com",
    "icon": "https://smallpdf.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "PDF 工具",
    "tags": [
      "PDF",
      "转换",
      "工具箱"
    ],
    "pricing": "freemium",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "smile-tools",
    "name": "Smile Tools",
    "description": "轻量在线工具箱：正则、时间戳、Base64",
    "url": "https://smileya.cn",
    "icon": "https://smileya.cn/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "正则",
      "编码"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "sojson",
    "name": "SO JSON",
    "description": "JSON 在线解析，中文错误提示",
    "url": "https://sojson.com",
    "icon": "https://sojson.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "JSON 工具",
    "tags": [
      "JSON",
      "解析",
      "中文"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "squoosh",
    "name": "Squoosh",
    "description": "Google 出品图片压缩，支持多种格式",
    "descriptionEn": "Google image compression",
    "url": "https://squoosh.app",
    "icon": "https://squoosh.app/favicon.ico",
    "category": "online-tools",
    "subCategory": "图片处理",
    "tags": [
      "图片",
      "压缩",
      "Google"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "svgomg",
    "name": "SVGOMG",
    "description": "SVG 在线压缩优化工具",
    "url": "https://svgomg.net",
    "icon": "https://svgomg.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "图片处理",
    "tags": [
      "SVG",
      "压缩",
      "优化"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "tinypng-cn",
    "name": "TinyPNG 中文站",
    "description": "TinyPNG 国内镜像，速度更快",
    "url": "https://tinypng.com/cn",
    "icon": "https://tinypng.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "图片处理",
    "tags": [
      "图片",
      "压缩",
      "国内"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "unit-converters",
    "name": "Unit Converters",
    "description": "单位换算器：长度、重量、温度等",
    "url": "https://unitconverters.net",
    "icon": "https://unitconverters.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "单位换算",
    "tags": [
      "单位",
      "换算",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "url-encode",
    "name": "URL Encode",
    "description": "URL 编码解码工具",
    "url": "https://urlencode.org",
    "icon": "https://urlencode.org/favicon.ico",
    "category": "online-tools",
    "subCategory": "编码转换",
    "tags": [
      "URL",
      "编码",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uuid-generator",
    "name": "UUID Generator",
    "description": "在线生成 UUID/GUID",
    "url": "https://uuidgenerator.net",
    "icon": "https://uuidgenerator.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "UUID",
      "生成",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "uutool",
    "name": "UU在线工具",
    "description": "200+ 实用在线工具集合",
    "descriptionEn": "200+ online tools",
    "url": "https://uutool.cn",
    "icon": "https://uutool.cn/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "免费",
      "实用"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "hot": true,
    "type": "tool"
  },
  {
    "id": "word-counter",
    "name": "Word Counter",
    "description": "在线字数统计工具",
    "url": "https://wordcounter.net",
    "icon": "https://wordcounter.net/favicon.ico",
    "category": "online-tools",
    "subCategory": "文本编辑",
    "tags": [
      "字数",
      "统计",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "apadog",
    "name": "口袋狗",
    "description": "免费在线工具箱：JSON、Base64、MD5",
    "url": "https://apadog.com",
    "icon": "https://apadog.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "编码",
      "加密"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "toolscat",
    "name": "工具猫",
    "description": "JSON 在线工具集合",
    "url": "https://toolscat.com",
    "icon": "https://toolscat.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "JSON",
      "工具箱",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "timestamp-converter",
    "name": "时间戳转换",
    "description": "Unix 时间戳与日期互转",
    "url": "https://unixtimestamp.com",
    "icon": "https://unixtimestamp.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "开发工具",
    "tags": [
      "时间戳",
      "转换",
      "免费"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  },
  {
    "id": "matools",
    "name": "码工具",
    "description": "程序员工具箱：代码对比、格式化、加密",
    "url": "https://matools.com",
    "icon": "https://matools.com/favicon.ico",
    "category": "online-tools",
    "subCategory": "工具箱",
    "tags": [
      "工具箱",
      "代码",
      "开发"
    ],
    "pricing": "free",
    "platform": [
      "web"
    ],
    "featured": false,
    "type": "tool"
  }
];

// 每个分类保留的工具详情页数量（合计 150）
export const toolPageTargets: Record<string, number> = {
  "dev-tools": 30,
  "ai-tools": 30,
  "productivity": 20,
  "marketing": 20,
  "design": 12,
  "online-tools": 12,
  "web3-tools": 5,
  "ai-models": 4,
  "learning": 5,
  "promotion": 4,
  "documents": 4,
  "life-tools": 4
};

// 有独立详情页的 150 个工具；其余工具不生成 /tool/[id] 页面
export const toolPageIds: string[] = [
  "chatgpt",
  "claude",
  "claude-code",
  "cursor",
  "github-copilot",
  "perplexity",
  "windsurf",
  "followpack",
  "gamma",
  "kimi",
  "midjourney",
  "runway",
  "sora",
  "suno",
  "metaso",
  "gemini",
  "chatbase",
  "copy-ai",
  "dalle",
  "elevenlabs",
  "grammarly",
  "jasper",
  "v0",
  "dall-e",
  "descript",
  "heygen",
  "cline",
  "continue-dev",
  "kilo-code",
  "monica-ai",
  "claude-4",
  "gemini-2",
  "gpt-4o",
  "mistral-large",
  "ollama",
  "anytools",
  "cal-com",
  "clerk",
  "cloudflare-r2",
  "dub",
  "lemon-squeezy",
  "playwright",
  "resend",
  "supabase",
  "turnstile",
  "vercel",
  "flutterflow",
  "postman",
  "algolia",
  "auth0",
  "aws-s3",
  "cloudflare-cdn",
  "cloudflare-pages",
  "cypress",
  "google-analytics",
  "google-maps",
  "mongodb-atlas",
  "paypal",
  "sentry",
  "stripe",
  "bubble",
  "cloudflare",
  "datadog",
  "firebase",
  "foundry",
  "dune",
  "metamask",
  "phantom",
  "alchemy",
  "arc",
  "linear",
  "notion",
  "raycast",
  "n8n",
  "1password",
  "bitwarden",
  "obsidian",
  "warp",
  "asana",
  "gitbook",
  "jotform",
  "monday",
  "typeform",
  "deepl",
  "dropbox",
  "google-drive",
  "microsoft-teams",
  "zoom",
  "calendly",
  "capcut",
  "photoshop",
  "canva",
  "excalidraw",
  "figma",
  "flaticon",
  "font-awesome",
  "iconify",
  "davinci-resolve",
  "coolors",
  "framer",
  "lucide",
  "freecodecamp",
  "khan-academy",
  "udemy",
  "codecademy",
  "coursera",
  "indie-hackers",
  "product-hunt",
  "futurepedia",
  "hacker-news",
  "microsoft-clarity",
  "ahrefs",
  "buffer",
  "hootsuite",
  "hotjar",
  "semrush",
  "tiny-png",
  "docusign",
  "intercom",
  "mailchimp",
  "zendesk",
  "buttondown",
  "featurebase",
  "hypefury",
  "surferseo",
  "typefully",
  "umami",
  "convertkit",
  "square",
  "screaming-frog",
  "pdf-ai",
  "supernormal",
  "feishu",
  "yuque",
  "ilovepdf",
  "remove-bg",
  "deep-l",
  "unsplash",
  "json-editor-online",
  "jwt-io",
  "regex101",
  "1024tools",
  "crontab-guru",
  "qr-code-monkey",
  "smallpdf",
  "squoosh",
  "photopea",
  "jq-play",
  "ocr-space",
  "pdf24"
];

const toolPageIdSet = new Set(toolPageIds);

export const toolPageTools: Tool[] = toolPageIds
  .map((id) => tools.find((tool) => tool.id === id))
  .filter((tool): tool is Tool => Boolean(tool));

export function hasToolPage(id: string) {
  return toolPageIdSet.has(id);
}

export const githubTrending = {
  "lastUpdate": "2026-12-21",
  "week": "2026-W52",
  "topByStars": [
    {
      "rank": 1,
      "repo": "openclaw/openclaw",
      "description": "The AI that really does things. Any OS. Any Platform. The lobster way. 🦞 ",
      "stars": 396535,
      "language": "TypeScript",
      "url": "https://github.com/openclaw/openclaw",
      "weeklyGrowth": 5412,
      "growthRate": 1.4
    },
    {
      "rank": 2,
      "repo": "n8n-io/n8n",
      "description": "Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.",
      "stars": 214808,
      "language": "TypeScript",
      "url": "https://github.com/n8n-io/n8n",
      "weeklyGrowth": 3184,
      "growthRate": 1.5
    },
    {
      "rank": 3,
      "repo": "microsoft/vscode",
      "description": "Visual Studio Code",
      "stars": 194616,
      "language": "TypeScript",
      "url": "https://github.com/microsoft/vscode",
      "weeklyGrowth": 2695,
      "growthRate": 1.4
    },
    {
      "rank": 4,
      "repo": "anthropics/claude-code",
      "description": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.",
      "stars": 159919,
      "language": "TypeScript",
      "url": "https://github.com/anthropics/claude-code",
      "weeklyGrowth": 2051,
      "growthRate": 1.3
    },
    {
      "rank": 5,
      "repo": "langchain-ai/langchain",
      "description": "The agent engineering platform.",
      "stars": 151007,
      "language": "Python",
      "url": "https://github.com/langchain-ai/langchain",
      "weeklyGrowth": 1966,
      "growthRate": 1.3
    },
    {
      "rank": 6,
      "repo": "vercel/next.js",
      "description": "The React Framework",
      "stars": 144091,
      "language": "JavaScript",
      "url": "https://github.com/vercel/next.js",
      "weeklyGrowth": 1995,
      "growthRate": 1.4
    },
    {
      "rank": 7,
      "repo": "shadcn-ui/ui",
      "description": "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own.",
      "stars": 131143,
      "language": "TypeScript",
      "url": "https://github.com/shadcn-ui/ui",
      "weeklyGrowth": 1544,
      "growthRate": 1.2
    },
    {
      "rank": 8,
      "repo": "supabase/supabase",
      "description": "The Postgres development platform. Supabase gives you a dedicated Postgres database to build your web, mobile, and AI applications.",
      "stars": 116246,
      "language": "TypeScript",
      "url": "https://github.com/supabase/supabase",
      "weeklyGrowth": 1442,
      "growthRate": 1.2
    },
    {
      "rank": 9,
      "repo": "tailwindlabs/tailwindcss",
      "description": "A utility-first CSS framework for rapid UI development.",
      "stars": 99229,
      "language": "TypeScript",
      "url": "https://github.com/tailwindlabs/tailwindcss",
      "weeklyGrowth": 1129,
      "growthRate": 1.1
    },
    {
      "rank": 10,
      "repo": "commaai/openpilot",
      "description": "openpilot is an operating system for robotics. Currently, it upgrades the driver assistance system on 300+ supported cars.",
      "stars": 66395,
      "language": "Python",
      "url": "https://github.com/commaai/openpilot",
      "weeklyGrowth": 876,
      "growthRate": 1.3
    }
  ],
  "topByGrowth": [
    {
      "rank": 1,
      "repo": "openclaw/openclaw",
      "description": "The AI that really does things. Any OS. Any Platform. The lobster way. 🦞 ",
      "stars": 396535,
      "language": "TypeScript",
      "url": "https://github.com/openclaw/openclaw",
      "weeklyGrowth": 5412,
      "growthRate": 1.4
    },
    {
      "rank": 2,
      "repo": "n8n-io/n8n",
      "description": "Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.",
      "stars": 214808,
      "language": "TypeScript",
      "url": "https://github.com/n8n-io/n8n",
      "weeklyGrowth": 3184,
      "growthRate": 1.5
    },
    {
      "rank": 3,
      "repo": "microsoft/vscode",
      "description": "Visual Studio Code",
      "stars": 194616,
      "language": "TypeScript",
      "url": "https://github.com/microsoft/vscode",
      "weeklyGrowth": 2695,
      "growthRate": 1.4
    },
    {
      "rank": 4,
      "repo": "anthropics/claude-code",
      "description": "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.",
      "stars": 159919,
      "language": "TypeScript",
      "url": "https://github.com/anthropics/claude-code",
      "weeklyGrowth": 2051,
      "growthRate": 1.3
    },
    {
      "rank": 5,
      "repo": "vercel/next.js",
      "description": "The React Framework",
      "stars": 144091,
      "language": "JavaScript",
      "url": "https://github.com/vercel/next.js",
      "weeklyGrowth": 1995,
      "growthRate": 1.4
    },
    {
      "rank": 6,
      "repo": "langchain-ai/langchain",
      "description": "The agent engineering platform.",
      "stars": 151007,
      "language": "Python",
      "url": "https://github.com/langchain-ai/langchain",
      "weeklyGrowth": 1966,
      "growthRate": 1.3
    },
    {
      "rank": 7,
      "repo": "shadcn-ui/ui",
      "description": "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own.",
      "stars": 131143,
      "language": "TypeScript",
      "url": "https://github.com/shadcn-ui/ui",
      "weeklyGrowth": 1544,
      "growthRate": 1.2
    },
    {
      "rank": 8,
      "repo": "supabase/supabase",
      "description": "The Postgres development platform. Supabase gives you a dedicated Postgres database to build your web, mobile, and AI applications.",
      "stars": 116246,
      "language": "TypeScript",
      "url": "https://github.com/supabase/supabase",
      "weeklyGrowth": 1442,
      "growthRate": 1.2
    },
    {
      "rank": 9,
      "repo": "tailwindlabs/tailwindcss",
      "description": "A utility-first CSS framework for rapid UI development.",
      "stars": 99229,
      "language": "TypeScript",
      "url": "https://github.com/tailwindlabs/tailwindcss",
      "weeklyGrowth": 1129,
      "growthRate": 1.1
    },
    {
      "rank": 10,
      "repo": "commaai/openpilot",
      "description": "openpilot is an operating system for robotics. Currently, it upgrades the driver assistance system on 300+ supported cars.",
      "stars": 66395,
      "language": "Python",
      "url": "https://github.com/commaai/openpilot",
      "weeklyGrowth": 876,
      "growthRate": 1.3
    }
  ]
};

// 辅助函数
export function getToolsByCategory(categoryId: string) {
  return tools.filter((tool) => tool.category === categoryId);
}

export function getFeaturedTools() {
  return tools.filter((tool) => tool.featured);
}

export function getHotTools() {
  return tools.filter((tool) => tool.hot);
}

export function searchTools(query: string) {
  const q = query.toLowerCase();
  return tools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(q) ||
      (tool.nameEn || '').toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      (tool.descriptionEn || '').toLowerCase().includes(q) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

export function getToolById(id: string) {
  return tools.find((tool) => tool.id === id);
}

export function getCategoryById(id: string) {
  return categories.find((cat) => cat.id === id);
}
