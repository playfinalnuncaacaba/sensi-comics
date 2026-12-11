(function () {
  const POR_PAGINA = 5;
  const AUTOR = "Sensi";
  const MESES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  const DIAS = ["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];

  const posts = (typeof POSTS !== "undefined" ? POSTS : []).slice().sort((a, b) => (b.data + (b.hora || "")).localeCompare(a.data + (a.hora || "")));
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const main = $("principal");

  function dt(p) { const [a, m, d] = p.data.split("-").map(Number); return new Date(a, m - 1, d); }
  function dataLonga(p) { const d = dt(p); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  function link(p) { return `?post=${encodeURIComponent(p.id)}`; }

  function htmlPost(p, completo) {
    const imgs = (p.imagens || []).map(src => `<img class="comic" src="${esc(src)}" alt="${esc(p.titulo)}" loading="lazy">`).join("");
    const tags = (p.tags || []).map(t => `<a href="?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join(", ");
    return `
      <div class="data-post">${dataLonga(p)}</div>
      <div class="post">
        <h3>${completo ? esc(p.titulo) : `<a href="${link(p)}">${esc(p.titulo)}</a>`}${p.incompleta ? ` <span class="selo-incompleta">INCOMPLETA</span>` : ""}</h3>
        ${p.incompleta ? `<div class="aviso-incompleta">🚧 <b>Edição incompleta!</b> Essa HQ ainda está em produção — novas páginas serão adicionadas em breve.</div>` : ""}
        ${imgs}
        ${p.incompleta ? `<div class="aviso-incompleta fim">🚧 <b>Continua...</b> Volte depois pra ver as próximas páginas!</div>` : ""}
        ${p.texto ? `<div class="texto">${p.texto}</div>` : ""}
        <div class="rodape-post">
          Postado por <b>${AUTOR}</b> às <a href="${link(p)}">${esc(p.hora || "00:00")}</a>
          ${tags ? `&nbsp;&bull;&nbsp; Marcadores: ${tags}` : ""}
        </div>
      </div>`;
  }

  function lista(itens, titulo, pagina) {
    if (!itens.length) { main.innerHTML = `<div class="aviso">Nenhuma comic por aqui ainda. Volte em breve!</div>`; return; }
    const total = Math.ceil(itens.length / POR_PAGINA);
    pagina = Math.min(Math.max(1, pagina), total);
    const fatia = itens.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
    const base = new URLSearchParams(location.search);
    const url = (n) => { base.set("p", n); return "?" + base.toString(); };
    main.innerHTML = (titulo ? `<div class="aviso">${titulo}</div>` : "") +
      fatia.map(p => htmlPost(p, false)).join("") +
      `<div class="navegacao">
        <span>${pagina > 1 ? `<a href="${url(pagina - 1)}">&laquo; Postagens mais recentes</a>` : ""}</span>
        <span class="meio"><a href="./">Página inicial</a></span>
        <span>${pagina < total ? `<a href="${url(pagina + 1)}">Postagens mais antigas &raquo;</a>` : ""}</span>
      </div>`;
  }

  function single(id) {
    const i = posts.findIndex(p => p.id === id);
    if (i < 0) { main.innerHTML = `<div class="aviso">Ops! Essa comic não existe (ou fugiu). <a href="./">Voltar</a></div>`; return; }
    const p = posts[i], novo = posts[i - 1], antigo = posts[i + 1];
    document.title = `Sensi Comics: ${p.titulo}`;
    main.innerHTML = htmlPost(p, true) +
      `<div class="navegacao">
        <span>${novo ? `<a href="${link(novo)}">&laquo; Postagem mais recente</a>` : ""}</span>
        <span class="meio"><a href="./">Página inicial</a></span>
        <span>${antigo ? `<a href="${link(antigo)}">Postagem mais antiga &raquo;</a>` : ""}</span>
      </div>`;
  }

  function agrupar() {
    const g = {};
    posts.forEach(p => {
      const d = dt(p), a = d.getFullYear(), m = d.getMonth();
      ((g[a] = g[a] || {})[m] = g[a][m] || []).push(p);
    });
    return g;
  }

  function arquivoCompleto() {
    const g = agrupar();
    let h = `<h3 style="color:#e65c00;font:bold 20px 'Trebuchet MS'">Arquivo completo</h3>`;
    Object.keys(g).sort((a, b) => b - a).forEach(a => {
      Object.keys(g[a]).sort((x, y) => y - x).forEach(m => {
        h += `<p><b>${MESES[m]} de ${a}</b></p><ul class="lista-arquivo">` +
          g[a][m].map(p => `<li><a href="${link(p)}">${esc(p.titulo)}</a> <small>(${dt(p).getDate()}/${+m + 1})</small></li>`).join("") + `</ul>`;
      });
    });
    main.innerHTML = posts.length ? h : `<div class="aviso">Arquivo vazio por enquanto.</div>`;
  }

  function sobre() {
    main.innerHTML = `
      <h3 style="color:#e65c00;font:bold 20px 'Trebuchet MS'">Sobre o Sensi Comics</h3>
      <p>Aqui é onde eu posto minhas comics. Sem algoritmo, sem feed infinito, sem frescura — só um blog à moda antiga.</p>
      <p>Gostou? Volta sempre, conta pros amigos e coloca nos favoritos. 😎</p>
      <p>Total de comics publicadas: <b>${posts.length}</b></p>`;
  }

  function sidebar() {
    const g = agrupar();
    $("arquivo-lateral").innerHTML = Object.keys(g).sort((a, b) => b - a).map(a => {
      const qtd = Object.values(g[a]).reduce((s, v) => s + v.length, 0);
      const meses = Object.keys(g[a]).sort((x, y) => y - x).map(m =>
        `<li><a href="?ano=${a}&mes=${+m + 1}">${MESES[m]}</a> (${g[a][m].length})</li>`).join("");
      return `<li><b>${a}</b> (${qtd})<ul>${meses}</ul></li>`;
    }).join("") || "<li>nada ainda</li>";

    const tags = {};
    posts.forEach(p => (p.tags || []).forEach(t => tags[t] = (tags[t] || 0) + 1));
    $("marcadores").innerHTML = Object.keys(tags).sort().map(t =>
      `<a href="?tag=${encodeURIComponent(t)}">${esc(t)}</a> (${tags[t]})`).join(" ") || "nenhum";

    let n = 1;
    try { n = (+localStorage.getItem("sensi_visitas") || 0) + 1; localStorage.setItem("sensi_visitas", n); } catch (e) {}
    $("contador").innerHTML = String(n).padStart(6, "0").split("").map(c => `<span>${c}</span>`).join("");

    $("ano").textContent = new Date().getFullYear();
    $("aleatoria").onclick = (e) => {
      e.preventDefault();
      if (posts.length) location.href = link(posts[Math.floor(Math.random() * posts.length)]);
    };
  }

  // Roteamento
  const pg = parseInt(params.get("p")) || 1;
  if (params.get("post")) single(params.get("post"));
  else if (params.get("pagina") === "arquivo") arquivoCompleto();
  else if (params.get("pagina") === "sobre") sobre();
  else if (params.get("tag")) {
    const t = params.get("tag");
    lista(posts.filter(p => (p.tags || []).includes(t)), `Mostrando postagens com o marcador <b>${esc(t)}</b>. <a href="./">Mostrar todas</a>`, pg);
  } else if (params.get("ano")) {
    const a = +params.get("ano"), m = +params.get("mes");
    lista(posts.filter(p => dt(p).getFullYear() === a && (!m || dt(p).getMonth() + 1 === m)),
      `Postagens de <b>${m ? MESES[m - 1] + " de " : ""}${a}</b>. <a href="./">Mostrar todas</a>`, pg);
  } else lista(posts, "", pg);

  sidebar();
})();
