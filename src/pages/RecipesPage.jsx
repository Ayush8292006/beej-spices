import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import recipesData from '../data/recipes.json';
import productsData from '../data/products.json';
import { usePageSeo, buildBreadcrumbSchema } from '../utils/seo';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';

export function RecipesPage() {
  const { slug } = useParams();
  const activeRecipe = slug ? recipesData.find((r) => r.slug === slug) : null;

  usePageSeo({
    title: activeRecipe ? activeRecipe.title : 'Recipes & Spice Guide',
    description: activeRecipe
      ? activeRecipe.excerpt
      : 'Everyday recipes, tadka techniques, and spice storage guides from the Beej kitchen.',
    path: activeRecipe ? `/recipes/${activeRecipe.slug}` : '/recipes',
    jsonLd: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Recipes', path: '/recipes' },
      ...(activeRecipe ? [{ name: activeRecipe.title, path: `/recipes/${activeRecipe.slug}` }] : []),
    ]),
  });

  if (activeRecipe) {
    const linkedSpices = productsData.filter((p) =>
      activeRecipe.featuredSpices.includes(p.slug)
    );

    return (
      <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link to="/recipes" className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-terracotta">
            <ArrowLeft className="w-4 h-4" /> Back to Recipes
          </Link>

          <article className="rounded-[16px] bg-white border border-forest/10 p-6 sm:p-10 shadow-card space-y-6">
            <div>
              <p className="eyebrow text-soil">{activeRecipe.category}</p>
              <h1 className="heading-xl font-serif text-forest mt-1">{activeRecipe.title}</h1>
              <p className="text-xs text-ink-subtle mt-2 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activeRecipe.readTime}
              </p>
            </div>

            <MediaFrame
              src={activeRecipe.image}
              alt={activeRecipe.title}
              placeholderLabel={activeRecipe.imageLabel || 'Image coming soon'}
              aspect="aspect-[16/9]"
              rounded="rounded-[12px]"
            />

            <p className="text-base text-ink-muted leading-relaxed">{activeRecipe.excerpt}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="rounded-[12px] bg-ivory p-5 border border-forest/10">
                <h2 className="font-serif font-semibold text-lg text-forest mb-3">Ingredients</h2>
                <ul className="space-y-2 text-sm text-ink-muted list-disc pl-4">
                  {activeRecipe.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] bg-ivory p-5 border border-forest/10">
                <h2 className="font-serif font-semibold text-lg text-forest mb-3">Method</h2>
                <ol className="space-y-2.5 text-sm text-ink-muted list-decimal pl-4">
                  {activeRecipe.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ol>
              </div>
            </div>
          </article>

          {linkedSpices.length > 0 && (
            <section className="space-y-4">
              <h2 className="heading-lg font-serif text-forest">Spices used in this recipe</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {linkedSpices.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="bg-ivory texture-paper min-h-screen py-10 sm:py-14">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow text-soil mb-1.5">From the Beej Kitchen</p>
          <h1 className="heading-xl font-serif text-forest">Recipes & Spice Care</h1>
          <p className="mt-2 text-sm sm:text-base text-ink-muted">
            Practical cooking notes, bloom-your-tadka tips, and wholesome everyday recipes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recipesData.map((r) => (
            <Link
              key={r.id}
              to={`/recipes/${r.slug}`}
              className="group rounded-[14px] bg-white border border-forest/10 p-4 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all"
            >
              <div>
                <MediaFrame
                  src={r.image}
                  alt={r.title}
                  placeholderLabel={r.imageLabel || 'Image coming soon'}
                  aspect="aspect-[16/9]"
                  rounded="rounded-[12px]"
                />
                <div className="mt-4 flex items-center justify-between text-xs font-bold text-sage uppercase tracking-wider">
                  <span>{r.category}</span>
                  <span className="text-ink-subtle font-normal">{r.readTime}</span>
                </div>
                <h2 className="mt-1.5 font-serif font-semibold text-xl text-forest group-hover:text-terracotta">
                  {r.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{r.excerpt}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-forest">
                Read recipe <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
