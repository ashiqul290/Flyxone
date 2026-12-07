import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { SafeImage } from '../components/SafeImage';
import { useCatalog } from '../context/CatalogContext';
import { IMG_HERO } from '../data/seedPartA';

export function BlogPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { catalog } = useCatalog();
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (slug) {
    const post = catalog.blogPosts.find((p) => p.slug === slug);
    if (!post) {
      return (
        <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
          <PageMeta title="Article Not Found" description="Blog article not found." />
          <h1 className="font-headline text-[28px] font-bold text-on-surface">Article Not Found</h1>
          <Link to="/blog" className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold">
            Back to Blog
          </Link>
        </section>
      );
    }

    return (
      <>
        <PageMeta title={post.title} description={post.excerpt} />
        <PageHero
          kicker={`${post.category} · ${post.publishedAt} · ${post.readTime}`}
          title={post.title}
          subtitle={post.excerpt}
          imageUrl={post.imageUrl}
          imageAlt={post.title}
          breadcrumbs={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}
        />
        <article className="py-16 bg-surface">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
            {post.content.map((para, i) => (
              <p key={i} className="font-body text-[16px] leading-[28px] text-on-surface">
                {para}
              </p>
            ))}
            <div className="pt-8 border-t border-outline-variant flex items-center justify-between">
              <Link to="/blog" className="font-body text-[14px] font-semibold text-secondary hover:text-primary">
                ← All Articles
              </Link>
              <Link to="/contact" className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold">
                Ask an Advisor
              </Link>
            </div>
          </div>
        </article>
        <CtaSection />
      </>
    );
  }

  const categories = ['All', ...Array.from(new Set(catalog.blogPosts.map((p) => p.category)))];
  const visible =
    selectedCategory === 'All'
      ? catalog.blogPosts
      : catalog.blogPosts.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="Travel & Visa Blog"
        description="Guides and insights on visa documentation, studying abroad, Umrah preparation, and Russian & Japanese language learning."
      />

      <PageHero
        kicker="Flyxone Insights"
        title="Travel, Visa & Study Abroad Guides"
        subtitle="Practical, compliance-focused articles written by Flyxone advisors and language instructors."
        imageUrl={IMG_HERO}
        imageAlt="Flyxone editorial travel articles"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((post) => (
              <article
                key={post.slug}
                className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <SafeImage
                    src={post.imageUrl}
                    alt={post.title}
                    fallbackTitle={post.category}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-3">
                    <div className="text-[12px] font-body text-secondary font-semibold">
                      {post.category} · {post.publishedAt} · {post.readTime}
                    </div>
                    <h2 className="font-headline text-[21px] leading-[28px] font-semibold text-on-surface">
                      {post.title}
                    </h2>
                    <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-secondary hover:text-primary"
                  >
                    <span>Read Article</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
