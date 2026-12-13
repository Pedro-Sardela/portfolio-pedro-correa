// =====================================================
// Portfólio - Pedro Henrique Sardela Correa
// Arquivo JavaScript usado por todas as páginas do site
// =====================================================


// ---------- 1. Tema claro / escuro ----------

var botaoTema = document.getElementById("botao-tema");

// se o usuário já escolheu o tema claro antes, aplica de novo
// (o localStorage guarda a escolha mesmo trocando de página)
if (localStorage.getItem("tema") == "claro") {
  document.body.classList.add("tema-claro");
}

botaoTema.addEventListener("click", function () {
  // toggle: adiciona a classe se não tiver, remove se tiver
  document.body.classList.toggle("tema-claro");

  // salva a escolha
  if (document.body.classList.contains("tema-claro")) {
    localStorage.setItem("tema", "claro");
  } else {
    localStorage.setItem("tema", "escuro");
  }
});


// ---------- 2. Menu do celular ----------
// Em telas pequenas o menu fica escondido e o botão ☰ mostra/esconde

var botaoMenu = document.getElementById("botao-menu");
var menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});


// ---------- 3. Botão "Ver mais" (página Sobre mim) ----------
// Mostra ou esconde o restante das atividades da experiência

var botaoVerMais = document.getElementById("botao-ver-mais");

// só executa se o botão existir na página atual
if (botaoVerMais != null) {
  var maisAtividades = document.getElementById("mais-atividades");

  botaoVerMais.addEventListener("click", function () {
    if (maisAtividades.style.display == "block") {
      maisAtividades.style.display = "none";
      botaoVerMais.textContent = "Ver mais ▼";
    } else {
      maisAtividades.style.display = "block";
      botaoVerMais.textContent = "Ver menos ▲";
    }
  });
}


// ---------- 4. Filtro de projetos (página Portfólio) ----------
// Cada cartão tem um atributo data-categoria (ex.: "backend").
// Ao clicar num filtro, mostramos só os cartões daquela categoria.

var botoesFiltro = document.querySelectorAll(".filtro");
var projetos = document.querySelectorAll(".projeto");

for (var i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].addEventListener("click", function () {
    var filtroEscolhido = this.getAttribute("data-filtro");

    // marca o botão clicado e desmarca os outros
    for (var j = 0; j < botoesFiltro.length; j++) {
      botoesFiltro[j].classList.remove("ativo");
    }
    this.classList.add("ativo");

    // mostra ou esconde cada projeto
    for (var k = 0; k < projetos.length; k++) {
      var categoria = projetos[k].getAttribute("data-categoria");

      if (filtroEscolhido == "todos" || categoria.includes(filtroEscolhido)) {
        projetos[k].style.display = "flex";
      } else {
        projetos[k].style.display = "none";
      }
    }
  });
}


// ---------- 5. Formulário de contato (página Contato) ----------

var formulario = document.getElementById("form-contato");

if (formulario != null) {
  formulario.addEventListener("submit", function (evento) {
    // impede o envio de verdade (o site não tem servidor)
    evento.preventDefault();

    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var mensagem = document.getElementById("mensagem").value.trim();

    // limpa os erros da tentativa anterior
    document.getElementById("erro-nome").textContent = "";
    document.getElementById("erro-email").textContent = "";
    document.getElementById("erro-mensagem").textContent = "";

    var tudoCerto = true;

    // valida o nome
    if (nome == "") {
      document.getElementById("erro-nome").textContent = "Informe seu nome.";
      tudoCerto = false;
    }

    // valida o e-mail: precisa estar preenchido e no formato usuario@dominio.com
    // a expressão regular verifica: texto + @ + texto + . + texto
    var formatoEmail = /^\S+@\S+\.\S+$/;

    if (email == "") {
      document.getElementById("erro-email").textContent = "Informe seu e-mail.";
      tudoCerto = false;
    } else if (!formatoEmail.test(email)) {
      document.getElementById("erro-email").textContent = "E-mail inválido. Exemplo: usuario@dominio.com";
      tudoCerto = false;
    }

    // valida a mensagem
    if (mensagem == "") {
      document.getElementById("erro-mensagem").textContent = "Escreva sua mensagem.";
      tudoCerto = false;
    }

    // se tudo estiver certo, "envia": limpa os campos e mostra a confirmação
    if (tudoCerto) {
      formulario.reset();
      document.getElementById("modal").style.display = "flex";
    }
  });

  // botão "Fechar" do modal de confirmação
  document.getElementById("fechar-modal").addEventListener("click", function () {
    document.getElementById("modal").style.display = "none";
  });
}
