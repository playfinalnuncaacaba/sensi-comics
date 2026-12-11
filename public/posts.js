/*
  ====== COMO POSTAR UMA COMIC NOVA ======
  1. Coloque a imagem da comic na pasta "comics" (png, jpg, gif, webp...)
  2. Copie um bloco { ... } abaixo e cole NO TOPO da lista
  3. Mude id (sem espaço nem acento), titulo, data (ano-mês-dia), imagens, texto e tags
  4. Suba a pasta de novo no Cloudflare. Pronto!

  Dica: "imagens" aceita várias imagens: ["comics/a.png", "comics/b.png"]
  Dica 2: "texto" aceita HTML simples, tipo <b>negrito</b> ou <a href="...">link</a>
*/

const POSTS = [
  {
    id: "o-comeco",
    titulo: "#1 - O começo de tudo",
    data: "2026-12-10",
    hora: "21:13",
    imagens: ["comics/exemplo.svg"],
    texto: "Primeira comic do blog! Isso aqui é só um exemplo — troca pela sua e manda ver. 🎉",
    tags: ["sensi", "primeira"]
  }
];
