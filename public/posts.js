/*
  ====== COMO POSTAR UMA COMIC NOVA ======
  1. Coloque a imagem da comic na pasta "comics" (png, jpg, gif, webp...)
  2. Copie um bloco { ... } abaixo e cole NO TOPO da lista
  3. Mude id (sem espaço nem acento), titulo, data (ano-mês-dia), hora, imagens, texto e tags
  4. Se a comic ainda não acabou, coloque  incompleta: true  que o site mostra o aviso
  5. Mande pro GitHub — o site atualiza sozinho!

  Dica: "imagens" aceita várias páginas: ["comics/a.png", "comics/b.png"]
*/

const POSTS = [
  {
    id: "sensi-curtas-1",
    titulo: "Sensi Curtas #1",
    data: "2026-12-10",
    hora: "13:20",
    imagens: ["comics/curta-1.png"],
    texto: "Primeira das Sensi Curtas: historinhas rápidas pra ler num piscar de olhos.",
    tags: ["sensi curtas"]
  },
  {
    id: "apresentacao-de-personagens",
    titulo: "Apresentação de personagens",
    data: "2026-12-10",
    hora: "11:47",
    imagens: ["comics/personagens.png"],
    texto: "Conheça a galera do Sensi!",
    tags: ["extras"]
  },
  {
    id: "sensi-edicao-4",
    titulo: "Sensi Edição 4",
    data: "2026-12-10",
    hora: "11:21",
    incompleta: true,
    imagens: ["comics/edicao-4-pg1.png"],
    texto: "Página 1 da edição 4. As próximas páginas ainda estão sendo desenhadas!",
    tags: ["sensi edições"]
  },
  {
    id: "sensi-edicao-3",
    titulo: "Sensi Edição 3",
    data: "2026-12-10",
    hora: "11:20",
    imagens: ["comics/edicao-3-pg1.png", "comics/edicao-3-pg2.png"],
    texto: "Edição 3, em duas páginas.",
    tags: ["sensi edições"]
  },
  {
    id: "sensi-edicao-2",
    titulo: "Sensi Edição 2",
    data: "2026-12-09",
    hora: "20:20",
    imagens: ["comics/edicao-2.png"],
    texto: "",
    tags: ["sensi edições"]
  },
  {
    id: "sensi-edicao-1",
    titulo: "Sensi Edição 1",
    data: "2026-12-09",
    hora: "19:56",
    imagens: ["comics/edicao-1.png"],
    texto: "Onde tudo começou.",
    tags: ["sensi edições"]
  }
];
