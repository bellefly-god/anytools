export const dynamic = 'force-dynamic';

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="robots" content="noindex" />
  <title>410 Gone - 提示词模块已移除</title>
</head>
<body>
  <h1>410 Gone</h1>
  <p>提示词模块已永久移除。请访问 <a href="/">AnyTools 首页</a> 查看工具与 GitHub 专题。</p>
</body>
</html>`;

function gone() {
  return new Response(html, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

export async function GET() {
  return gone();
}

export async function HEAD() {
  return new Response(null, { status: 410, headers: { 'X-Robots-Tag': 'noindex' } });
}
