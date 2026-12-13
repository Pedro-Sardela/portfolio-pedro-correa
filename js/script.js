/* =========================================================
   Portfólio – Pedro Henrique Sardela Correa
   JavaScript puro (sem bibliotecas), compartilhado pelas 4 páginas.
   Cada função verifica se os elementos existem antes de agir,
   pois nem toda página tem todos os componentes.
   ========================================================= */

/* ---------- 1. Tema claro / escuro ----------
   A escolha é salva no localStorage para continuar valendo
   quando o usuário trocar de página ou voltar ao site. */
function iniciarTema() {
  const raiz = document.documentElement;
  const botao = document.getElementById("botao-tema");

  // aplica o tema salvo (se houver)
  if (localStorage.getItem("tema") === "claro") {
    raiz.classList.add("tema-claro");
  }

  // ícone mostra o tema para o qual o botão vai trocar
  function atualizarIcone() {
    const claro = raiz.classList.contains("tema-claro");
    botao.textContent = claro ? "🌙" : "☀️";
    botao.setAttribute("aria-label", claro ? "Ativar tema escuro" : "Ativar tema claro");
    botao.title = botao.getAttribute("aria-label");
  }

  if (!botao) return;
  atualizarIcone();

  botao.addEventListener("click", function () {
    raiz.classList.toggle("tema-claro");
    const claro = raiz.classList.contains("tema-claro");
    localStorage.setItem("tema", claro ? "claro" : "escuro");
    atualizarIcone();
  });
}

/* ---------- 2. Menu responsivo (mobile) ----------
   Em telas pequenas o menu fica escondido e o botão ☰ o abre/fecha. */
function iniciarMenuMobile() {
  const botao = document.getElementById("botao-menu");
  const menu = document.getElementById("menu");
  if (!botao || !menu) return;

  botao.addEventListener("click", function () {
    const aberto = menu.classList.toggle("aberto");
    botao.textContent = aberto ? "✕" : "☰";
    botao.setAttribute("aria-expanded", aberto);
  });

  // fecha o menu ao escolher um link
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("aberto");
      botao.textContent = "☰";
      botao.setAttribute("aria-expanded", false);
    });
  });
}

/* ---------- 3. Destaque do item do menu da página atual ----------
   Compara o nome do arquivo da URL com o href de cada link. */
function marcarPaginaAtual() {
  let pagina = window.location.pathname.split("/").pop();
  if (pagina === "") pagina = "index.html"; // raiz do site = Sobre mim

  document.querySelectorAll("#menu a").forEach(function (link) {
    if (link.getAttribute("href") === pagina) {
      link.classList.add("ativo");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------- 4. Efeito de digitação (página Sobre mim) ----------
   Escreve as frases do atributo data-frases letra por letra,
   apaga e passa para a próxima, em ciclo. */
function iniciarDigitacao() {
  const alvo = document.getElementById("digitando");
  if (!alvo) return;

  const frases = alvo.dataset.frases.split("|");
  let indiceFrase = 0;
  let indiceLetra = 0;
  let apagando = false;

  function passo() {
    const frase = frases[indiceFrase];
    indiceLetra += apagando ? -1 : 1;
    alvo.textContent = frase.substring(0, indiceLetra);

    let espera = apagando ? 40 : 80;
    if (!apagando && indiceLetra === frase.length) {
      espera = 1800; // pausa com a frase completa
      apagando = true;
    } else if (apagando && indiceLetra === 0) {
      apagando = false;
      indiceFrase = (indiceFrase + 1) % frases.length;
      espera = 400;
    }
    setTimeout(passo, espera);
  }
  passo();
}

/* ---------- 5. Mostrar / esconder conteúdo ("ver mais") ----------
   Cada botão com data-alvo abre ou fecha o elemento com aquele id. */
function iniciarVerMais() {
  document.querySelectorAll("[data-alvo]").forEach(function (botao) {
    const alvo = document.getElementById(botao.dataset.alvo);
    if (!alvo) return;
    const textoOriginal = botao.textContent;

    botao.addEventListener("click", function () {
      const escondido = alvo.classList.toggle("oculto");
      botao.textContent = escondido ? textoOriginal : "Ver menos ▲";
      botao.setAttribute("aria-expanded", !escondido);
    });
  });
}

/* ---------- 6. Barras de nível (página Formação) ----------
   As barras começam com largura 0 e crescem até o valor de
   data-nivel quando aparecem na tela (IntersectionObserver). */
function iniciarBarrasNivel() {
  const barras = document.querySelectorAll(".nivel__barra");
  if (barras.length === 0) return;

  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.style.width = entrada.target.dataset.nivel + "%";
        observador.unobserve(entrada.target);
      }
    });
  });

  barras.forEach(function (barra) {
    observador.observe(barra);
  });
}

/* ---------- 7. Filtro de projetos (página Portfólio) ----------
   Mostra só os cartões cuja data-categoria contém o filtro escolhido. */
function iniciarFiltroProjetos() {
  const botoes = document.querySelectorAll(".filtro");
  const projetos = document.querySelectorAll(".projeto");
  if (botoes.length === 0) return;

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const filtro = botao.dataset.filtro;

      botoes.forEach(function (b) {
        b.classList.remove("ativo");
      });
      botao.classList.add("ativo");

      projetos.forEach(function (projeto) {
        const categorias = projeto.dataset.categoria.split(" ");
        const mostrar = filtro === "todos" || categorias.includes(filtro);
        projeto.style.display = mostrar ? "" : "none";
      });
    });
  });
}

/* ---------- 8. Formulário de contato ----------
   Validação feita em JavaScript (o atributo novalidate no HTML
   desliga a validação nativa do navegador). Se estiver tudo certo,
   o envio é simulado: os campos são limpos e um modal é exibido. */
function iniciarFormulario() {
  const form = document.getElementById("form-contato");
  if (!form) return;

  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const mensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador");
  const LIMITE = 500;

  // formato usuario@dominio.com (aceita subdomínios, ex.: a@b.com.br)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  // mostra ou limpa a mensagem de erro de um campo
  function definirErro(campo, texto) {
    const grupo = campo.parentElement;
    grupo.classList.toggle("invalido", texto !== "");
    grupo.querySelector(".mensagem-erro").textContent = texto;
    campo.setAttribute("aria-invalid", texto !== "");
  }

  // regras de cada campo; retorna true se o campo é válido
  function validarNome() {
    const valor = nome.value.trim();
    if (valor === "") return definirErro(nome, "Informe seu nome."), false;
    if (valor.length < 3) return definirErro(nome, "O nome deve ter pelo menos 3 letras."), false;
    definirErro(nome, "");
    return true;
  }

  function validarEmail() {
    const valor = email.value.trim();
    if (valor === "") return definirErro(email, "Informe seu e-mail."), false;
    if (!regexEmail.test(valor)) {
      return definirErro(email, "E-mail inválido. Exemplo: usuario@dominio.com"), false;
    }
    definirErro(email, "");
    return true;
  }

  function validarMensagem() {
    const valor = mensagem.value.trim();
    if (valor === "") return definirErro(mensagem, "Escreva sua mensagem."), false;
    if (valor.length < 10) {
      return definirErro(mensagem, "A mensagem deve ter pelo menos 10 caracteres."), false;
    }
    definirErro(mensagem, "");
    return true;
  }

  // valida cada campo quando o usuário sai dele
  nome.addEventListener("blur", validarNome);
  email.addEventListener("blur", validarEmail);
  mensagem.addEventListener("blur", validarMensagem);

  // contador de caracteres da mensagem
  mensagem.addEventListener("input", function () {
    contador.textContent = mensagem.value.length + "/" + LIMITE;
  });

  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // impede o envio real (não há servidor)

    // valida todos (sem parar no primeiro) para mostrar todos os erros
    const valido = [validarNome(), validarEmail(), validarMensagem()].every(Boolean);

    if (!valido) {
      // leva o foco ao primeiro campo com erro
      form.querySelector(".invalido input, .invalido textarea").focus();
      return;
    }

    // simulação do envio
    const primeiroNome = nome.value.trim().split(" ")[0];
    form.reset();
    contador.textContent = "0/" + LIMITE;
    abrirModal("Mensagem enviada com sucesso!", "Obrigado, " + primeiroNome + "! Responderei assim que possível.");
  });
}

/* ---------- 9. Modal de confirmação ---------- */
function abrirModal(titulo, texto) {
  const modal = document.getElementById("modal");
  if (!modal) return;
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-texto").textContent = texto;
  modal.classList.add("aberto");
  document.getElementById("modal-fechar").focus();
}

function iniciarModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;

  function fechar() {
    modal.classList.remove("aberto");
  }

  document.getElementById("modal-fechar").addEventListener("click", fechar);

  // fecha ao clicar fora da caixa ou ao apertar Esc
  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) fechar();
  });
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") fechar();
  });
}

/* ---------- 10. Ano atual no rodapé ---------- */
function atualizarAno() {
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
}

/* ---------- Inicialização ----------
   Executa tudo depois que o HTML terminou de carregar. */
document.addEventListener("DOMContentLoaded", function () {
  iniciarTema();
  iniciarMenuMobile();
  marcarPaginaAtual();
  iniciarDigitacao();
  iniciarVerMais();
  iniciarBarrasNivel();
  iniciarFiltroProjetos();
  iniciarFormulario();
  iniciarModal();
  atualizarAno();
});
