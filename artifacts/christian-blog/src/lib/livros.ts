import type { Ebook } from "@workspace/api-client-react";

// Textos curtos para as três ofertas conferidas na Members. Nunca altera preço, link ou cadastro.
const edicoes: Record<
  string,
  Pick<Ebook, "title" | "description" | "category" | "excerpt" | "coverUrl">
> = {
  "guia-de-estudo-biblico-para-iniciantes": {
    title: "Guia de estudo bíblico para iniciantes",
    coverUrl: "/images/livros/guia-iniciantes.webp",
    category: "Estudo bíblico",
    excerpt: "Três trilhas de leitura para usar com a Bíblia que você já tem.",
    description:
      "Escolha uma das três trilhas de leitura e consulte a visão geral do Antigo e do Novo Testamento. Para usar com a Bíblia que você já tem.",
  },
  "guia-completo-da-biblia-com-imagens": {
    title: "Guia completo da Bíblia com imagens",
    coverUrl: "/images/livros/guia-ilustrado.webp",
    category: "Estudo bíblico",
    excerpt: "Imagens, lugares e datas para consultar ao lado da sua Bíblia.",
    description:
      "Consulte lugares e datas enquanto lê uma passagem. O guia reúne imagens e referências em um PDF de cerca de 63 MB. Confira o espaço no celular antes de baixar.",
  },
  "2345": {
    title: "Receitas Bíblicas e Pães para a Mesa",
    category: "Culinária",
    coverUrl: "/images/livros/receitas-biblicas.webp",
    excerpt: "Inclui receitas com glúten. Três cadernos em PDF.",
    description:
      "Um caderno de receitas e dois de pães para usar na cozinha. Escolha um preparo e confira os ingredientes e o tempo antes de começar.",
  },
};
export function apresentar(item: Ebook): Ebook {
  if (!item.fileUrl) return item;
  try {
    const url = new URL(item.fileUrl);
    const correspondencia = /^\/checkout\/([^/]+)\/?$/.exec(url.pathname);
    const key = correspondencia?.[1];
    if (
      url.origin !== "https://members.ia.br" ||
      url.username || url.password ||
      !key ||
      !Object.hasOwn(edicoes, key)
    )
      return item;
    // Evitar paginação e preços riscados sem comprovação na edição atual.
    return {
      ...item,
      ...edicoes[key],
      originalPrice: null,
      onSale: false,
      pageCount: null,
    };
  } catch {
    return item;
  }
}


// Só a curadoria local utiliza capas quadradas. Livros novos mantêm o formato cadastrado.
export function capaDaEdicao(item: Ebook): boolean {
  return Boolean(item.coverUrl && Object.values(edicoes).some(
    (edicao) => edicao.coverUrl === item.coverUrl,
  ));
}
