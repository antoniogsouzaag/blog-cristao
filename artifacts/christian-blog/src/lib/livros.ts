import type { Ebook } from "@workspace/api-client-react";

// Textos curtos para as três ofertas conferidas na Members. Nunca altera preço, link ou cadastro.
const edicoes: Record<
  string,
  Pick<Ebook, "title" | "description" | "category" | "excerpt">
> = {
  "guia-de-estudo-biblico-para-iniciantes": {
    title: "Guia de estudo bíblico para iniciantes",
    category: "Estudo bíblico",
    excerpt: "Para quem quer começar a estudar com a própria Bíblia. Um PDF leve, com cerca de 390 KB.",
    description:
      "Um guia em PDF para quem está começando a estudar a Bíblia. O arquivo tem cerca de 390 KB. Use com a tradução que você já tem. Se preferir praticar antes de comprar, experimente a semana gratuita em Lucas.",
  },
  "guia-completo-da-biblia-com-imagens": {
    title: "Guia completo da Bíblia com imagens",
    category: "Estudo bíblico",
    excerpt: "Guia com imagens em PDF. O arquivo tem cerca de 63 MB.",
    description:
      "Um guia de consulta com imagens em PDF. O arquivo tem cerca de 63 MB. Verifique se há espaço disponível em seu dispositivo antes de baixar.",
  },
  "2345": {
    title: "100 Receitas Bíblicas, Pães Sagrados e Pães sem Glúten",
    category: "Culinária",
    excerpt: "Três PDFs. Um volume de receitas e dois cadernos de pães.",
    description:
      "Você recebe três PDFs em uma única compra. A coleção reúne 100 Receitas Bíblicas e os cadernos Pães Sagrados e Pães sem Glúten.",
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
