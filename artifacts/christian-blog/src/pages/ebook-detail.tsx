import { PlanoLucas, Indisponivel, usePagina } from "@/components/plano-lucas";
import { useGetEbook } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { apresentar, capaDaEdicao } from "@/lib/livros";
import { Skeleton } from "@/components/ui/skeleton";

export default function EbookDetail() {
  const { id } = useParams<{ id: string }>();
  const ebookId = Number(id);
  const { data: original, isLoading, isError, error } = useGetEbook(ebookId);

  const ebook=original ? apresentar(original) : undefined;
  usePagina(ebook?.title,ebook?.excerpt);
  if (isLoading) {
    return (
      <div className="container mx-auto px-6 md:px-12 py-20 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <Skeleton className="aspect-[2/3] w-full max-w-[320px]" />
          <div className="space-y-4">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !ebook) {
    return (
      <div className="container mx-auto px-6 md:px-12 py-20 text-center">
        <Indisponivel tipo="este livro" ausente={error?.status===404}/>
        <PlanoLucas />
        <Link href="/loja" className="font-mono text-xs uppercase tracking-widest text-primary mt-8 inline-block border-b border-primary pb-0.5">
          Voltar à loja
        </Link>
      </div>
    );
  }

  const price = parseFloat(ebook.price);
  const originalPrice = ebook.originalPrice ? parseFloat(ebook.originalPrice) : null;
  const isFree = price === 0;
  const discountPct =
    originalPrice && originalPrice > price
      ? Math.round((1 - price / originalPrice) * 100)
      : null;

  if (ebook !== original && capaDaEdicao(ebook) && ebook.fileUrl && Number.isFinite(price) && price > 0) {
    const estudo = ebook.category === "Estudo bíblico";
    const iniciante = ebook.coverUrl === "/images/livros/guia-iniciantes.webp";
    const receitas = ebook.coverUrl === "/images/livros/receitas-biblicas.webp";
    const formato = !estudo ? "3 PDFs" : iniciante ? "PDF · 390 KB" : "PDF · 63 MB";
    return (
      <article className="mx-auto max-w-5xl px-5 sm:px-8 py-5 md:py-12">
        <Link className="inline-block pb-4 text-sm underline underline-offset-4 text-primary" href="/loja">
          ← Todos os livros
        </Link>
        <div className="grid grid-cols-[28%_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:gap-x-8 md:gap-y-5 lg:grid-cols-[340px_1fr] lg:gap-x-14">
          <img src={ebook.coverUrl ?? undefined} width="640" height="640" alt=""
            className="aspect-square w-full shadow-sm lg:row-span-3 lg:self-start" />
          <div>
            <p className="font-mono uppercase tracking-wider text-primary text-[10px] sm:text-xs mb-1.5">
              {formato}
            </p>
            <h1 className="font-serif text-2xl leading-[1.05] sm:text-4xl md:text-5xl">
              {ebook.title}
            </h1>
          </div>
          <p className="col-span-2 lg:col-span-1 text-[15px] md:text-lg leading-relaxed max-w-prose text-foreground/90">
            {ebook.description}
          </p>
          <div className="col-span-2 lg:col-span-1">
            {receitas && (
              <aside
                className="mb-5 border-l-[3px] border-primary bg-primary/5 px-4 py-3 text-[15px] leading-relaxed"
                aria-labelledby="aviso-gluten"
              >
                <h2 id="aviso-gluten" className="font-semibold text-primary mb-1">
                  Atenção ao glúten
                </h2>
                <p>
                  Na edição de 15 páginas de <em>Pães Sagrados</em>, a receita 2
                  da página 7 leva farinha de cevada. <strong>Esse pão contém glúten.</strong>{" "}
                  Desconsidere a indicação de que seria sem glúten.
                </p>
                <a
                  className="mt-2 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
                  href="/Aviso-pagina-7-para-imprimir.pdf"
                  download
                >
                  Baixar a correção da página 7 (PDF)
                </a>
              </aside>
            )}
            <div className="border-y py-4 flex flex-wrap gap-x-4 gap-y-3 items-center justify-between">
              <div>
                <span className="block font-serif font-semibold text-3xl leading-none">
                  R$ {price.toFixed(2).replace(".", ",")}
                </span>
                <span className="text-sm">Pagamento único</span>
              </div>
              <a href={ebook.fileUrl} rel="noreferrer"
                className="flex justify-center items-center min-h-12 w-full sm:w-auto bg-primary text-primary-foreground text-center px-4 py-3 font-semibold hover:bg-foreground hover:text-background">
                Ver pagamento na Members →
              </a>
            </div>
            {estudo && (
              <a className="inline-block underline underline-offset-4 text-primary py-4 font-medium" href="/lucas/">
                Ler Sete dias em Lucas grátis
              </a>
            )}
          </div>
        </div>
        <section className="max-w-2xl mt-5 md:mt-12">
          <h2 className="font-serif text-3xl mb-3">Como receber {estudo ? "o guia" : "os livros"}</h2>
          <p className="leading-relaxed">
            Confira o total na Members antes de pagar. Após a confirmação, entre com o e-mail da compra e abra <strong>Minha Biblioteca</strong>.
            {" "}<a href="https://members.ia.br/ajuda/minhas-compras" rel="noreferrer" className="underline underline-offset-4 text-primary">Ajuda com o acesso</a>
          </p>
          {estudo && (
            <p className="mt-4 leading-relaxed">
              O guia é uma compra opcional. O plano de sete dias continua gratuito, inclusive para baixar.
            </p>
          )}
          <p className="mt-5 text-sm text-foreground/80">{ebook.category} · {ebook.authorName}</p>
        </section>
      </article>
    );
  }

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Breadcrumb */}
      <div className="border-b border-border/60">
        <div className="container mx-auto px-6 md:px-12 py-4">
          <nav className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Início</Link>
            <span className="opacity-40">/</span>
            <Link href="/loja" className="hover:text-primary transition-colors">Loja</Link>
            <span className="opacity-40">/</span>
            <span className="text-foreground/70 truncate max-w-[200px]">{ebook.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-16 md:py-24 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 lg:gap-16">
          {/* Cover */}
          <div className="flex flex-col items-start gap-6">
            <div className="relative w-full max-w-[300px] aspect-[2/3] border border-border/50 overflow-hidden shadow-md bg-card">
              {ebook.coverUrl ? (
                <img
                  src={ebook.coverUrl}
                  alt={ebook.title}
                  className="w-full h-full object-cover"
                  style={{ filter: "saturate(0.85) contrast(0.95)" }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#c8b89a] to-[#8c7355] p-8">
                  <p className="font-serif text-white text-center text-sm leading-snug opacity-90">{ebook.title}</p>
                </div>
              )}
              {ebook.onSale && discountPct && (
                <div className="absolute top-3 left-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest bg-primary text-background px-2 py-1">
                    -{discountPct}% OFF
                  </span>
                </div>
              )}
            </div>

          </div>

          {/* Details */}
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground mb-4 flex flex-wrap items-center gap-3">
              <span>{ebook.category}</span>
              {ebook.pageCount && (
                <>
                  <span className="opacity-30">/</span>
                  <span>{ebook.pageCount} páginas</span>
                </>
              )}
              {ebook.onSale && discountPct && (
                <>
                  <span className="opacity-30">/</span>
                  <span className="text-primary">Promoção</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-3xl md:text-5xl font-normal text-foreground leading-tight mb-3">
              {ebook.title}
            </h1>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8">
              por {ebook.authorName}
            </p>

            <div className="w-12 h-px bg-border mb-8" />

            <p className="font-sans font-light text-foreground/70 leading-relaxed text-base mb-10">
              {ebook.description}
            </p>

            <PriceCTA price={price} originalPrice={originalPrice} isFree={isFree} checkoutUrl={ebook.fileUrl} />
            {ebook.category==="Estudo bíblico" && <a className="inline-block underline py-5 text-primary" href="/lucas/">Experimentar a semana gratuita em Lucas →</a>}
          </div>
        </div>

        {/* Detalhes */}
        <div className="mt-20 pt-12 border-t border-border/60">
          <h2 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
            Detalhes
          </h2>
          <div className="border border-border/50 divide-y divide-border/50 max-w-lg">
            {ebook.pageCount && (
              <MetaRow label="Páginas" value={`${ebook.pageCount} páginas`} />
            )}
            <MetaRow label="Autor" value={ebook.authorName} />
            <MetaRow label="Categoria" value={ebook.category} />
            <MetaRow label="Formato" value="PDF" />
            <MetaRow label="Idioma" value="Português (Brasil)" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center px-4 py-3 gap-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground w-24 shrink-0">{label}</span>
      <span className="font-sans text-sm text-foreground/80">{value}</span>
    </div>
  );
}

function PriceCTA({
  price,
  originalPrice,
  isFree,
  checkoutUrl,
}: {
  price: number;
  originalPrice: number | null;
  isFree: boolean;
  checkoutUrl?: string | null;
}) {
  const members = checkoutUrl?.startsWith("https://members.ia.br/checkout/");
  const link = checkoutUrl && (/^https:\/\//i.test(checkoutUrl) || /^\/(?!\/)/.test(checkoutUrl)) ? checkoutUrl : null;
  return (
    <div className="flex items-center flex-wrap gap-4">
      <div>
        {isFree ? (
          <span className="font-mono text-2xl tracking-wide text-foreground">Gratuito</span>
        ) : (
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-2xl tracking-wide text-foreground">
              R$ {price.toFixed(2).replace(".", ",")}
            </span>
            {originalPrice && (
              <span className="font-mono text-sm text-muted-foreground line-through">
                R$ {originalPrice.toFixed(2).replace(".", ",")}
              </span>
            )}
          </div>
        )}
      </div>
      {link ?
        <a href={link} rel="noreferrer" className="inline-flex justify-center text-center font-sans font-semibold text-sm bg-foreground text-background px-5 py-4 hover:bg-primary transition-colors">
          {isFree ? "Baixar grátis" : members ? "Ver pagamento na Members →" : "Continuar para pagamento →"}
        </a> :
        <p role="status">Link temporariamente indisponível.</p>}
      {members && !isFree && (
        <p className="w-full max-w-md text-sm leading-relaxed text-foreground/80">
          Confira o valor na Members antes de pagar. Após a confirmação,
          procure o livro na biblioteca da conta usada na compra.
        </p>
      )}
    </div>
  );
}
