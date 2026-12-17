import { useEffect } from "react";
import { Link } from "wouter";

// Curadoria da Fonte Viva, 17/12/2026. Revisar ao retirar um artigo do ar.
const sugestoes: Record<number, { href: string; label: string; text: string }> =
  {
    1: {
      href: "/artigos/19",
      text: "",
      label: "Descanse em Deus: A Paz que Excede Todo Entendimento",
    },
    2: {
      href: "/lucas/pelo-caminho/#amostra",
      text: "O que um discípulo pede quando Jesus termina de orar?",
      label: "Ler grátis a reflexão sobre Lucas 11",
    },
    3: {
      href: "/artigos/26",
      text: "",
      label: "Ensinando Fé aos Filhos: O Lar Como Primeira Igreja",
    },
    4: {
      href: "/artigos/32",
      text: "",
      label: "Os Céus Proclamam: Encontrando a Deus na Grandeza da Criação",
    },
    5: {
      href: "/lucas/#dia-1",
      text: "Aplique o método de leitura às duas perguntas de Lucas 10.",
      label: "Ler o dia 1",
    },
    16: {
      href: "/artigos/2",
      text: "",
      label: "O Poder Transformador da Oração",
    },
    18: {
      href: "/artigos/19",
      text: "",
      label: "Descanse em Deus: A Paz que Excede Todo Entendimento",
    },
    19: {
      href: "/lucas/#dia-6",
      text: "Leia o que Jesus diz a Marta sobre tudo o que disputa a atenção dela.",
      label: "Ler o dia 6",
    },
    20: {
      href: "/artigos/32",
      text: "",
      label: "Os Céus Proclamam: Encontrando a Deus na Grandeza da Criação",
    },
    21: {
      href: "/artigos/27",
      text: "",
      label:
        "O Poder do Perdão: Como a Graça de Cristo nos Liberta para Perdoar",
    },
    22: {
      href: "/artigos/33",
      text: "",
      label:
        "A Alegria do Senhor É a Sua Força: Vivendo em Gozo Mesmo na Dificuldade",
    },
    25: {
      href: "/artigos/37",
      text: "",
      label: "Servos uns dos Outros: O Exemplo de Humildade de Jesus",
    },
    26: {
      href: "/artigos/28",
      text: "",
      label:
        "O Casamento como Aliança Sagrada: Construindo um Lar à Imagem de Cristo",
    },
    27: {
      href: "/artigos/37",
      text: "",
      label: "Servos uns dos Outros: O Exemplo de Humildade de Jesus",
    },
    28: {
      href: "/artigos/37",
      text: "",
      label: "Servos uns dos Outros: O Exemplo de Humildade de Jesus",
    },
    29: {
      href: "/artigos/2",
      text: "",
      label: "O Poder Transformador da Oração",
    },
    30: {
      href: "/artigos/5",
      text: "",
      label: "Como Estudar a Bíblia de Forma Eficaz",
    },
    31: {
      href: "/artigos/36",
      text: "",
      label:
        "Confiai no Senhor de Todo o Coração: A Sabedoria de Provérbios para Caminhar em Fé",
    },
    32: {
      href: "/artigos/5",
      text: "",
      label: "Como Estudar a Bíblia de Forma Eficaz",
    },
    33: {
      href: "/artigos/20",
      text: "",
      label: "O Coração Grato: Como a Gratidão Transforma Nossa Fé",
    },
    34: {
      href: "/artigos/19",
      text: "",
      label: "Descanse em Deus: A Paz que Excede Todo Entendimento",
    },
    35: {
      href: "/artigos/5",
      text: "",
      label: "Como Estudar a Bíblia de Forma Eficaz",
    },
    36: {
      href: "/artigos/5",
      text: "",
      label: "Como Estudar a Bíblia de Forma Eficaz",
    },
    37: {
      href: "/lucas/#dia-3",
      text: "Na estrada para Jericó, o cuidado continua depois da primeira ajuda.",
      label: "Ler o dia 3",
    },
    38: {
      href: "/lucas/#dia-5",
      text: "Marta abre a casa. Maria se senta para ouvir. Como você receberia essa visita?",
      label: "Ler o dia 5",
    },
  };
export function PlanoLucas({
  postId,
  compact = false,
}: {
  postId?: number;
  compact?: boolean;
}) {
  const item = postId ? sugestoes[postId] : null;
  const interno = item?.href.startsWith("/artigos/");
  if (interno && item)
    return (
      <aside className="my-10 border-y py-6" aria-label="Continue lendo">
        <p className="text-sm font-semibold text-primary mb-3">
          Continue lendo
        </p>
        <Link
          className="font-serif text-2xl underline underline-offset-4"
          href={item.href}
        >
          {item.label}
        </Link>
      </aside>
    );
  return (
    <aside
      aria-label="Leitura guiada gratuita"
      className="bg-[#153e36] text-[#fffaf0] mx-auto max-w-6xl my-8 grid items-stretch sm:grid-cols-[1fr_36%]"
    >
      <div className="p-6 md:p-10 self-center">
        <p className="text-[#f6c881] font-mono uppercase tracking-widest text-xs">
          Leitura gratuita
        </p>
        <h2 className="font-serif text-4xl md:text-5xl mt-3 mb-3 leading-tight">
          {postId === 2 ? "Uma pergunta sobre oração" : "Sete dias em Lucas"}
        </h2>
        <p className="max-w-lg text-base leading-relaxed">
          {item?.text ||
            "Comece com a história do bom samaritano. Um trecho, uma pergunta e um gesto por dia. Sem cadastro."}
        </p>
        {/* A leitura é um documento estático. Sair da navegação da aplicação é intencional. */}
        <a
          href={item?.href || "/lucas/"}
          className="inline-flex bg-[#f6c881] text-[#153e36] hover:bg-white font-semibold rounded px-5 py-3 text-sm mt-5 leading-relaxed"
        >
          {item?.label || "Abrir o plano gratuito"}{" "}
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      <img
        src="/lucas/caminho.webp"
        alt=""
        width="1080"
        height="720"
        className="w-full h-full max-h-64 sm:max-h-none object-cover object-center"
        loading={compact ? "lazy" : "eager"}
      />
    </aside>
  );
}

export function Indisponivel({
  tipo,
  ausente = false,
}: {
  tipo: string;
  ausente?: boolean;
}) {
  return (
    <div role="status" className="max-w-3xl mx-auto px-4 py-6 text-center">
      <p className="text-lg">
        {ausente
          ? "Não encontramos " + tipo + "."
          : "Não foi possível carregar " + tipo + " agora."}
      </p>
      {!ausente && (
        <button
          type="button"
          className="my-2 underline py-3 underline-offset-4"
          onClick={() => window.location.reload()}
        >
          Tentar de novo
        </button>
      )}
    </div>
  );
}

// Restaura os metadados anteriores ao mudar de página na aplicação.
export function usePagina(
  titulo?: string,
  descricao?: string,
  ocultar = false,
) {
  useEffect(() => {
    if (!titulo) return;
    const anterior = document.title;
    const completo = titulo + " | Fonte Viva";
    document.title = completo;
    const itens: Array<[string, string | undefined]> = [
      ['meta[name="description"]', descricao],
      ['meta[property="og:title"]', completo],
      ['meta[property="og:description"]', descricao],
      ['meta[name="twitter:title"]', completo],
      ['meta[name="twitter:description"]', descricao],
      ['meta[name="robots"]', ocultar ? "noindex, follow" : undefined],
    ];
    const originais = itens.map(([seletor, valor]) => {
      const el = document.querySelector<HTMLMetaElement>(seletor);
      const antes = el?.content;
      if (el && valor) el.content = valor;
      return () => {
        if (el && antes !== undefined) el.content = antes;
      };
    });
    return () => {
      document.title = anterior;
      originais.forEach((fn) => fn());
    };
  }, [titulo, descricao, ocultar]);
}
