import { Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import Seo from '../../components/Seo';
import { HappinessScatter, HappinessStats } from '../../components/HappinessScatter';
import { CubaLongRunChart } from '../../components/CubaLongRunChart';
import { getArticleBySlug } from '../../data/articles';
import { useLanguage } from '../../hooks/useLanguage';

function renderInline(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-sm text-teal-700 dark:bg-neutral-800 dark:text-teal-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = href.startsWith('http');
      const isFile = /\.(csv|pdf|xlsx?|png|jpe?g)$/i.test(href);
      if (isFile) {
        return (
          <a
            key={idx}
            href={href}
            download={/\.csv$/i.test(href)}
            className="text-teal-700 underline hover:text-teal-800 dark:text-teal-400"
          >
            {label}
          </a>
        );
      }
      return isExternal ? (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-700 underline hover:text-teal-800 dark:text-teal-400"
        >
          {label}
        </a>
      ) : (
        <Link key={idx} to={href} className="text-teal-700 underline hover:text-teal-800 dark:text-teal-400">
          {label}
        </Link>
      );
    }
    return <Fragment key={idx}>{token}</Fragment>;
  });
}

function MarkdownContent({ content }: { content: string }) {
  const blocks = content.split(/\r?\n\r?\n/);

  return (
    <div className="space-y-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed === '::happiness-scatter') {
          return <HappinessScatter key={idx} />;
        }
        if (trimmed === '::happiness-stats') {
          return <HappinessStats key={idx} />;
        }
        if (trimmed === '::cuba-long-run') {
          return <CubaLongRunChart key={idx} />;
        }

        if (trimmed.startsWith('![')) {
          const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
          if (imgMatch) {
            const [, alt, src] = imgMatch;
            return (
              <figure key={idx} className="my-6 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
                <img src={src} alt={alt} className="w-full h-auto object-cover" loading="lazy" />
                {alt && (
                  <figcaption className="bg-neutral-50 px-4 py-2 text-xs text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
                    {alt}
                  </figcaption>
                )}
              </figure>
            );
          }
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={idx} className="pt-4 text-2xl font-bold text-neutral-900 dark:text-white">
              {renderInline(trimmed.slice(3))}
            </h2>
          );
        }
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="pt-2 text-xl font-semibold text-neutral-900 dark:text-white">
              {renderInline(trimmed.slice(4))}
            </h3>
          );
        }
        if (trimmed.startsWith('```')) {
          const code = trimmed.replace(/^```[^\n]*\n?/, '').replace(/```$/, '');
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-4 text-sm text-neutral-100 dark:border-neutral-800"
            >
              <code>{code}</code>
            </pre>
          );
        }

        const lines = trimmed.split(/\r?\n/);
        if (lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-6">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={idx} className="list-decimal space-y-2 pl-6">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^\d+\.\s/, ''))}</li>
              ))}
            </ol>
          );
        }

        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const isEs = language === 'es';
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
          {isEs ? 'Artículo no encontrado' : 'Article not found'}
        </h1>
        <Link
          to="/articles"
          className="mt-6 inline-flex items-center gap-2 text-teal-700 hover:underline dark:text-teal-400"
        >
          <ArrowLeft className="h-4 w-4" />
          {isEs ? 'Volver a artículos' : 'Back to articles'}
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-white dark:bg-neutral-950">
      <Seo
        title={article.title}
        description={article.summary}
        path={`/articles/${article.slug}`}
        language={language}
        image={article.image || '/portadaweb.png'}
        imageAlt={article.title}
        type="article"
        keywords={article.tags.join(', ')}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: article.title,
          description: article.summary,
          datePublished: article.date,
          url: `https://www.josegellida.com/articles/${article.slug}`,
          author: { '@type': 'Person', name: 'José Gellida', url: 'https://www.josegellida.com' },
          keywords: article.tags.join(', '),
        }}
      />

      <header className="border-b border-neutral-200 bg-neutral-50 py-14 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEs ? 'Todos los artículos' : 'All articles'}
          </Link>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readingTime}
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <MarkdownContent content={article.content} />

        <aside className="mt-12 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
            {isEs ? '¿Quieres profundizar o colaborar?' : 'Want to dive deeper or collaborate?'}
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            {isEs
              ? 'Explora el proyecto completo o escríbeme directamente si tienes dudas técnicas o propuestas.'
              : 'Explore the full project or reach out directly for technical questions or opportunities.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            {article.relatedProjectPath && (
              <Link
                to={article.relatedProjectPath}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-white hover:bg-teal-700"
              >
                {article.relatedProjectLabel || (isEs ? 'Ver proyecto' : 'View project')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-4 py-2 text-neutral-800 hover:border-teal-500 dark:border-neutral-700 dark:text-neutral-200"
            >
              {isEs ? 'Contactar' : 'Contact'}
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
