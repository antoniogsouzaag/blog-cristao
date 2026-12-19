import { Indisponivel, usePagina } from "@/components/plano-lucas";
import { type Post, useListFeaturedPosts, useListRecentPosts, useListEbooks } from "@workspace/api-client-react";
import { PostCard } from "@/components/post-card";
import { EbookCard } from "@/components/ebook-card";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function DestaquePrincipal({ post, loading }: { post?: Post; loading: boolean }) {
  const buttonClass =
    "inline-flex min-h-12 items-center bg-primary px-4 py-3 sm:px-6 text-primary-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <section
      aria-label="Leitura em destaque"
      aria-busy={loading}
      className="relative isolate flex min-h-[clamp(24rem,66svh,35rem)] flex-col justify-end bg-foreground text-background dark:bg-background dark:text-foreground lg:min-h-[clamp(30rem,70svh,43.75rem)]"
    >
      <picture className="absolute inset-0 -z-20">
        <source type="image/webp" srcSet="/images/hero-banner.webp" />
        <img
          src="/images/hero-banner.png"
          alt=""
          width={1408}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-[42%_60%] saturate-[.72] md:object-[center_65%]"
        />
      </picture>
      <div
        className="absolute inset-0 -z-10 bg-linear-to-t from-[#1e1510]/95 via-[#1e1510]/65 to-[#1e1510]/35 lg:via-[#1e1510]/25 lg:to-[#1e1510]/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 hidden bg-linear-to-r from-[#211711]/80 via-[#211711]/65 to-transparent to-85% lg:block"
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 py-8 sm:py-10 md:px-12 md:py-14">
        {loading ? (
          <div className="max-w-xl space-y-5" aria-hidden="true">
            <Skeleton className="h-5 w-40 bg-white/20" />
            <Skeleton className="h-20 bg-white/20 md:h-32" />
            <Skeleton className="h-12 w-4/5 bg-white/20" />
            <Skeleton className="h-11 w-48 bg-white/20" />
          </div>
        ) : (
          <div className="max-w-xl [overflow-wrap:anywhere] lg:max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-widest">
              {post?.category?.name && (
                <span className="border border-current/50 px-2.5 py-1">
                  {post.category.name}
                </span>
              )}
              <span>{post ? "Em destaque" : "Leitura gratuita"}</span>
            </div>
            <h2 className="mb-4 text-balance font-serif text-[clamp(2rem,9.6vw,2.25rem)] font-normal leading-[1.08] sm:text-5xl lg:text-6xl">
              {post?.title ?? "Sete dias em Lucas"}
            </h2>
            <p className="line-clamp-4 max-w-xl text-pretty text-base leading-relaxed sm:text-lg sm:leading-relaxed">
              {post?.excerpt ?? "Comece com a história do bom samaritano. Um trecho, uma pergunta e um gesto por dia. Sem cadastro."}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-widest sm:gap-x-7 sm:text-[11px]">
              {post && (
                <Link
                  href={`/artigos/${post.id}`}
                  className={buttonClass}
                  data-testid="link-hero-featured"
                >
                  <span>Ler artigo<span className="hidden min-[375px]:inline"> completo</span></span>
                </Link>
              )}
              <a
                href="/lucas/"
                className={post
                  ? "inline-flex min-h-11 items-center underline decoration-current/50 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4"
                  : buttonClass}
              >
                {post ? "Sete dias em Lucas" : "Abrir o plano gratuito"}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const { data: featuredPosts, isLoading: isLoadingFeatured, isError: falhouDestaque } = useListFeaturedPosts();
  const { data: recentPosts, isLoading: isLoadingRecent, isError: falhouAcervo } = useListRecentPosts();
  const { data: featuredEbooks, isLoading: isLoadingEbooks, isError: falhouLoja } = useListEbooks({ featured: true });

  usePagina("Reflexões e planos de leitura bíblica","Leia Lucas 10 em sete dias e explore artigos, devocionais e estudos bíblicos do Fonte Viva.");
  const destaques = featuredPosts?.slice(0, 4) ?? [];
  const [primaryFeatured, ...secondaryFeatured] = destaques;
  const umDestaque = secondaryFeatured.length === 1;
  const recentes = recentPosts?.filter(post => !destaques.some(item => item.id === post.id));
  const sortedRecent = recentes
    ? [...recentes].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    : undefined;

  return (
    <div>
      <h1 className="sr-only">Fonte Viva • Leituras e estudos bíblicos</h1>

      <DestaquePrincipal post={primaryFeatured} loading={isLoadingFeatured} />

      {secondaryFeatured.length > 0 && (
        <section className="border-b border-border/60">
          <div className="container mx-auto px-6 md:px-12">
            <div className="border-b border-border/60 py-8 flex flex-wrap gap-3 items-baseline justify-between">
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-foreground tracking-tight">Destaques</h2>
              <Link href="/artigos" className="font-mono text-[10px] uppercase tracking-widest text-primary border-b border-transparent hover:border-primary transition-colors">
                Ver Todos
              </Link>
            </div>
            <div className={cn(
              "grid grid-cols-1 divide-y divide-border/60 md:divide-x md:divide-y-0",
              secondaryFeatured.length === 2 && "md:grid-cols-2",
              secondaryFeatured.length === 3 && "md:grid-cols-3",
            )}>
              {secondaryFeatured.map((post) => (
                <article
                  key={post.id}
                  className={cn(
                    "group relative min-w-0 py-8 first:pl-0 last:pr-0 md:px-8 md:py-10",
                    umDestaque && post.imageUrl && "md:grid md:grid-cols-[2fr_3fr] md:items-center md:gap-x-12",
                  )}
                >
                  {post.imageUrl && (
                    <div className={cn("mb-5 aspect-[3/2] w-full overflow-hidden border border-border/50", umDestaque && "md:mb-0")}>
                      <img
                        loading="lazy"
                        decoding="async"
                        src={post.imageUrl}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                        style={{ filter: "saturate(0.8) contrast(0.92)" }}
                      />
                    </div>
                  )}
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/75">
                      {post.category?.name && (
                        <>
                          <span className="text-primary">{post.category.name}</span>
                          <span aria-hidden="true" className="opacity-40">/</span>
                        </>
                      )}
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}
                      </time>
                    </div>
                    <h3 className={cn(
                      "mb-3 font-serif leading-tight text-foreground transition-colors group-hover:text-primary",
                      umDestaque ? "text-3xl lg:text-4xl" : "text-2xl",
                    )}>
                      <Link href={`/artigos/${post.id}`}>
                        <span className="absolute inset-0" />
                        {post.title}
                      </Link>
                    </h3>
                    <p className={cn("line-clamp-3 max-w-xl text-sm leading-relaxed text-foreground/75", umDestaque && "lg:text-base lg:leading-relaxed")}>
                      {post.excerpt}
                    </p>
                  </div>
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
