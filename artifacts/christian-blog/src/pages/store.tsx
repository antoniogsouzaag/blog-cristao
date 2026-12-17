import { PlanoLucas, Indisponivel, usePagina } from "@/components/plano-lucas";
import { useListEbooks } from "@workspace/api-client-react";
import { apresentar } from "@/lib/livros";
import { Skeleton } from "@/components/ui/skeleton";
import { EbookCard } from "@/components/ebook-card";

export default function Store() {
  const { data, isLoading, isError } = useListEbooks({});
  usePagina(
    "Livros digitais",
    "Conheça os livros do Fonte Viva e leia gratuitamente o plano de sete dias em Lucas.",
  );
  const livros = (data ?? []).map(apresentar);
  const guias = livros.filter((item) => item.category === "Estudo bíblico");
  const cozinha = livros.filter((item) => item.category === "Culinária");
  const outros = livros.filter(
    (item) => !guias.includes(item) && !cozinha.includes(item),
  );
  const secoes = [
    { titulo: "Estudo bíblico", itens: guias },
    { titulo: "Culinária", itens: cozinha },
    { titulo: "Mais títulos", itens: outros },
  ];

  return (
    <div className="animate-in fade-in duration-1000">
      <header className="container mx-auto px-6 md:px-12 pt-12">
        <h1 className="font-serif text-5xl md:text-6xl">Livros digitais</h1>
        <p className="mt-4 max-w-xl">
          Escolha uma leitura para acompanhar sua Bíblia ou uma coleção de
          receitas para a mesa de casa.
        </p>
        <a
          className="inline-block py-3 underline underline-offset-4 text-primary"
          href="/lucas/"
        >
          Começar com sete dias gratuitos em Lucas →
        </a>
      </header>
      <div className="container mx-auto px-6 md:px-12 py-10 space-y-14">
        {isError ? (
          <Indisponivel tipo="os livros" />
        ) : isLoading ? (
          <LoadingSkeleton />
        ) : livros.length === 0 ? (
          <p>Nenhum livro disponível no momento.</p>
        ) : (
          secoes
            .filter((secao) => secao.itens.length > 0)
            .map((secao) => (
              <section key={secao.titulo}>
                <h2 className="font-serif text-4xl pb-4 mb-8 border-b">
                  {secao.titulo}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
                  {secao.itens.map((ebook) => (
                    <EbookCard key={ebook.id} ebook={ebook} />
                  ))}
                </div>
              </section>
            ))
        )}
        {isError && <PlanoLucas />}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-[2/3] w-full max-w-[240px]" />
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
