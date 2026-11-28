import PostCard from '@/components/PostCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import Sidebar from '@/components/Sidebar';
import SunOrnament from '@/components/icons/SunOrnament';
import { getAllPosts } from '@/lib/posts';
import { site } from '@/lib/site';

const LOCALE = 'zh-tw';

export const metadata = {
  title: '所有文章（由新到舊）｜Lucky Sun Shine',
  description:
    '由新到舊瀏覽 Lucky Sun Shine 的所有繁體中文文章——能量石、能量景點、開運小物與提升運氣的習慣一次看。',
  alternates: { canonical: '/zh-tw/blog/' },
};

export default function BlogIndexPageZhTw() {
  const posts = getAllPosts(LOCALE);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '所有文章（由新到舊）',
    description: 'Lucky Sun Shine 所有文章，依發佈日期由新到舊排列。',
    url: `${site.url}/zh-tw/blog/`,
    inLanguage: 'zh-TW',
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
    mainEntity: {
      '@type': 'ItemList',
      name: '所有文章（由新到舊）',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: posts.length,
      itemListElement: posts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${site.url}/zh-tw/blog/${p.slug}/`,
        name: p.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10">
        <section className="min-w-0">
          <Breadcrumbs items={[{ name: '所有文章' }]} className="mb-6" locale={LOCALE} />
          <header className="mb-8">
            <p className="text-amber-700 text-xs font-bold tracking-widest">ALL ARTICLES</p>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-extrabold text-ink-900 flex items-center gap-3">
              <SunOrnament className="w-7 h-7 text-amber-500 shrink-0" />
              <span>所有文章（由新到舊）</span>
            </h1>
            <p className="mt-3 text-sm text-ink-700">
              由新到舊排列，從你感興趣的開始讀吧☀️
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-ink-500">{posts.length} 篇文章</span>
            </div>
          </header>

          {posts.length === 0 ? (
            <p className="text-ink-500 text-sm">文章即將推出。</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} locale={LOCALE} />
              ))}
            </div>
          )}
        </section>

        <div className="hidden lg:block">
          <div className="sticky top-24">
            <Sidebar locale={LOCALE} enSlugs={posts.map((p) => p.slug)} />
          </div>
        </div>
      </div>
    </>
  );
}
