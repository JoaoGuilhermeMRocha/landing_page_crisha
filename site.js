// Crisha Móveis Planejados. Sem JavaScript a página continua inteira:
// os produtos aparecem todos abertos (modo lista) e os links usam os valores escritos no HTML.
const site = window.SITE || {};
const calmo = matchMedia("(prefers-reduced-motion: reduce)");

// Contatos e textos vindos do config.js. Botão com data-msg leva a mensagem própria dele.
function preencherContatos() {
  const wa = (msg) => site.whatsapp && `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg || site.mensagem || "")}`;
  const links = {
    instagram: site.instagram && `https://instagram.com/${site.instagram}`,
    telefone: site.whatsapp && `tel:+${site.whatsapp}`,
    mapa: site.endereco && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.endereco)}`,
  };
  for (const a of document.querySelectorAll("[data-link]")) {
    const href = a.dataset.link === "whatsapp" ? wa(a.dataset.msg) : links[a.dataset.link];
    if (href) a.href = href;
  }
  const textos = { ...site, instagram: site.instagram && `@${site.instagram}` };
  for (const el of document.querySelectorAll("[data-campo]")) {
    const valor = textos[el.dataset.campo];
    if (valor) el.textContent = valor;
  }
  // Blocos que só aparecem quando o campo está preenchido (cidade, endereço, horário)
  for (const el of document.querySelectorAll("[data-se]")) el.hidden = !site[el.dataset.se];
  for (const ano of document.querySelectorAll("[data-ano]")) ano.textContent = new Date().getFullYear();
}

// Cabeçalho ganha fundo ao rolar; menu do celular
function cabecalho() {
  const topo = document.querySelector("[data-cabecalho]");
  const botao = document.querySelector("[data-menu-botao]");
  const menu = document.querySelector("[data-menu]");
  const aberto = () => menu.classList.contains("aberto");
  const atualizar = () => topo.classList.toggle("rolado", scrollY > 24 || aberto());
  addEventListener("scroll", atualizar, { passive: true });
  atualizar();

  function alternar(abrir) {
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
    atualizar();
  }
  botao.addEventListener("click", () => alternar(!aberto()));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternar(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && aberto()) { alternar(false); botao.focus(); } });
  matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) alternar(false); });
}

// Peças que sobem quando entram na tela
function revelar() {
  const itens = document.querySelectorAll(".rv");
  if (calmo.matches || !("IntersectionObserver" in window)) { itens.forEach((el) => el.classList.add("visivel")); return; }
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  itens.forEach((el) => obs.observe(el));
}

// WhatsApp flutuante some quando um botão grande de WhatsApp já está na tela
function waFlutuante() {
  const botao = document.querySelector("[data-wa-flutuante]");
  if (!botao || !("IntersectionObserver" in window)) return;
  const visiveis = new Set();
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
    botao.classList.toggle("oculto", visiveis.size > 0);
  });
  document.querySelectorAll("[data-cta-grande]").forEach((el) => obs.observe(el));
}

// Produtos em janelas: uma aberta por vez. Sem JavaScript fica data-modo="lista" (tudo aberto).
function janelas() {
  const sec = document.querySelector("[data-projetos]");
  if (!sec) return;
  const artigos = [...sec.querySelectorAll("[data-proj]")];
  const celular = matchMedia("(max-width: 899.98px)");
  let atual = artigos[0].dataset.proj;

  function aplicar() {
    for (const a of artigos) {
      const aberto = a.dataset.proj === atual;
      a.classList.toggle("aberta", aberto);
      a.querySelector(".proj__aba").setAttribute("aria-expanded", String(aberto));
      a.querySelector(".proj__corpo").inert = !aberto; // fechado não pega foco
    }
  }

  function abrir(nome) {
    if (artigos.some((a) => a.dataset.proj === nome)) atual = nome;
    aplicar();
  }

  sec.addEventListener("click", (e) => {
    const botao = e.target.closest(".proj__aba");
    if (!botao) return;
    const art = botao.closest("[data-proj]");
    if (art.dataset.proj === atual) return;
    abrir(art.dataset.proj);
    // No celular a janela de cima fecha e a página sobe: traz a que abriu para a vista
    if (celular.matches) setTimeout(() => {
      const y = botao.getBoundingClientRect().top;
      if (y < 70 || y > innerHeight * .5) botao.scrollIntoView({ block: "start", behavior: calmo.matches ? "auto" : "smooth" });
    }, calmo.matches ? 0 : 560);
  });

  sec.dataset.modo = "janelas";
  aplicar();
}

// Armário da abertura: abre ao carregar; a cada clique fecha, troca a foto e abre de novo
function armario() {
  const caixa = document.querySelector("[data-armario]");
  if (!caixa) return;
  const fotos = [...caixa.querySelectorAll(".armario__fundo img")];
  const botao = caixa.querySelector("[data-armario-botao]");
  const legenda = caixa.querySelector("[data-armario-legenda]");
  const espera = (ms) => new Promise((ok) => setTimeout(ok, calmo.matches ? 0 : ms));
  // Não abre sem a foto pronta, mas também não fica preso se a internet falhar
  const pronta = (img) => { img.loading = "eager"; return Promise.race([img.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 2500))]); };
  let atual = 0, ocupado = true;

  async function abrir() {
    await pronta(fotos[atual]);
    caixa.classList.add("aberto");
    fotos[(atual + 1) % fotos.length].loading = "eager"; // adianta a próxima
    await espera(900);
    ocupado = false;
  }
  async function trocar() {
    if (ocupado) return;
    ocupado = true;
    caixa.classList.remove("aberto");
    await espera(820);
    fotos[atual].classList.remove("ativa");
    atual = (atual + 1) % fotos.length;
    fotos[atual].classList.add("ativa");
    legenda.textContent = fotos[atual].alt;
    abrir();
  }
  botao.hidden = false;
  botao.addEventListener("click", trocar);
  caixa.querySelector(".armario__caixa").addEventListener("click", trocar);
  espera(350).then(abrir);
}

preencherContatos();
cabecalho();
armario();
revelar();
waFlutuante();
janelas();
