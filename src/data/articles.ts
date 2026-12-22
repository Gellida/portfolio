export type ArticlePillar = 'proyectos' | 'datos' | 'docencia';

export interface Article {
  slug: string;
  title: string;
  date: string;
  pillar: ArticlePillar;
  tags: string[];
  summary: string;
  readingTime: string;
  image?: string;
  relatedProjectPath?: string;
  relatedProjectLabel?: string;
  content: string;
}

const rawModules = import.meta.glob('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }

  const [, frontmatterBlock, content] = match;
  const data: Record<string, string> = {};

  for (const line of frontmatterBlock.split(/\r?\n/)) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, content: content.trim() };
}

function parseTags(rawTags?: string): string[] {
  if (!rawTags) return [];
  const cleaned = rawTags.replace(/^\[|\]$/g, '');
  return cleaned
    .split(',')
    .map((tag) => tag.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

export function getAllArticles(includeFuture = false): Article[] {
  const today = new Date().toISOString().slice(0, 10);

  return Object.entries(rawModules)
    .map(([filePath, raw]) => {
      const { data, content } = parseFrontmatter(raw);
      const fallbackSlug = filePath.split('/').pop()?.replace(/\.md$/, '') ?? 'article';
      const pillar = (data.pillar as ArticlePillar) || 'proyectos';

      return {
        slug: data.slug || fallbackSlug,
        title: data.title || fallbackSlug,
        date: data.date || today,
        pillar,
        tags: parseTags(data.tags),
        summary: data.summary || '',
        readingTime: data.readingTime || '4 min',
        image: data.image || undefined,
        relatedProjectPath: data.relatedProjectPath || undefined,
        relatedProjectLabel: data.relatedProjectLabel || undefined,
        content,
      };
    })
    .filter((article) => includeFuture || article.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}
