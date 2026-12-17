import { PlanoLucas, Indisponivel, usePagina } from "@/components/plano-lucas";
import { useListFeaturedPosts, useListRecentPosts, useListEbooks } from "@workspace/api-client-react";
import { PostCard } from "@/components/post-card";
import { EbookCard } from "@/components/ebook-card";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredPosts, isError: falhouDestaque } = useListFeaturedPosts();
  const { data: recentPosts, isLoading: isLoadingRecent, isError: falhouAcervo } = useListRecentPosts();
  const { data: featuredEbooks, isLoading: isLoadingEbooks, isError: falhouLoja } = useListEbooks({ featured: true });

  usePagina("Reflexões e planos de leitura bíblica","Leia Lucas 10 em sete dias e explore artigos, devocionais e estudos bíblicos do Fonte Viva.");
  const secondaryFeatured = featuredPosts?.slice(0, 3) || [];
  const recentes = recentPosts?.filter(post => !secondaryFeatured.some(item => item.id === post.id));
  const sortedRecent = recentes
    ? [...recentes].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    : undefined;

  return (
    <div className="animate-in fade-in duration-1000">
      <h1 className="sr-only">Fonte Viva • Leituras e estudos bíblicos</h1>

      <div className="px-4 md:px-10"><PlanoLucas /></div>

      {/* Secondary Featured — below the banner */}
      {secondaryFeatured.length > 0 && (
        <section className="border-b border-border/60">
          <div className="container mx-auto px-6 md:px-12">
            <div className="border-b border-border/60 py-8 flex items-baseline justify-between">
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground tracking-tight">Destaques</h2>
              <Link href="/artigos" className="font-mono text-[10px] uppercase tracking-widest text-primary border-b border-transparent hover:border-primary transition-colors">
                Ver Todos
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/60">
              {secondaryFeatured.map((post) => (
                <article key={post.id} className="group relative py-8 md:py-10 md:px-8 first:pl-0 last:pr-0">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                    {post.category && (
                      <span className="text-primary/80">{post.category.name}</span>
                    )}
                    <span className="opacity-40">/</span>
                    <span>{new Date(post.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}</span>
                  </div>
                  {post.imageUrl && (
                    <div className="aspect-[3/2] w-full overflow-hidden mb-4 border border-border/50">
                      <img
                        loading="lazy" decoding="async" src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ filter: "saturate(0.8) contrast(0.92)" }}
                      />
                    </div>
                  )}
                  <h3 className="font-serif text-xl leading-snug text-foreground group-hover:text-primary transition-colors mb-2">
                    <Link href={`/artigos/${post.id}`}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="font-sans text-sm font-light text-foreground/60 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* Sem duplicar os destaques na segunda grade. */}
      {(isLoadingRecent || falhouAcervo || !recentPosts?.length || !!sortedRecent?.length) && (
      <section className="container mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="border-b border-border/60 pb-6 mb-12 flex flex-wrap gap-4 justify-between items-end">
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground tracking-tight">Publicações Recentes</h2>
          <Link
            href="/artigos"
            className="font-mono text-[10px] uppercase tracking-widest text-primary border-b border-transparent hover:border-primary transition-colors shrink-0"
            data-testid="link-ver-arquivo"
          >
            Ver Arquivo Completo
          </Link>
        </div>

        {isLoadingRecent ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : falhouAcervo ? (
          <Indisponivel tipo="os artigos" />
        ) : sortedRecent && sortedRecent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {sortedRecent.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground font-serif italic">Ainda não há publicações.</p>
        )}
      </section>

      )}
      {/* Ebook Promo Section */}
      {(isLoadingEbooks || (featuredEbooks && featuredEbooks.length > 0)) && (
        <section className="border-t border-b border-border/60 bg-[#f5f0e8] dark:bg-card/60">
          <div className="container mx-auto px-6 md:px-12 py-16 md:py-20">
            <div className="border-b border-border/60 pb-6 mb-12 flex flex-wrap gap-4 justify-between items-end">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground block mb-3">
                  Acervo Fonte Viva
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground tracking-tight">
                  Livros em destaque
                </h2>
              </div>
              <Link
                href="/loja"
                className="font-mono text-[10px] uppercase tracking-widest text-primary border-b border-transparent hover:border-primary transition-colors shrink-0"
              >
                Ver Todos os Títulos
              </Link>
            </div>

            {isLoadingEbooks ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-4">
                    <div className="aspect-[2/3] max-w-[220px] bg-border/20 animate-pulse" />
                    <div className="h-3 w-1/3 bg-border/20 animate-pulse" />
                    <div className="h-5 w-3/4 bg-border/20 animate-pulse" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
                {featuredEbooks?.slice(0, 3).map((ebook) => (
                  <EbookCard key={ebook.id} ebook={ebook} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {!falhouAcervo && !falhouDestaque && !falhouLoja && (
      <section className="border-t border-border/60 bg-[#f5f0e8] dark:bg-card/60">
        <div className="container mx-auto px-6 md:px-12 py-16 md:py-20 max-w-2xl">
          <LeadCaptureForm />
        </div>
      </section>)}
    </div>
  );
}
