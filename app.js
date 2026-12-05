// Vaga Perfeita — app de demonstração, só no navegador (localStorage).
// Não há servidor: o código de e-mail é mostrado na tela para teste.
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };

  var telas = ["tela-entrar", "tela-cadastro", "tela-codigo", "tela-painel"];

  var vagas = [
    { titulo: "Analista de RH jr", empresa: "Magalu", cidade: "São Paulo", match: 89, status: "Em análise", classe: "etiqueta-analise", palavras: ["recrutamento", "seleção", "entrevista", "RH", "pessoas"] },
    { titulo: "Assistente Administrativo", empresa: "Renner", cidade: "São Paulo", match: 82, status: "Candidatou-se", classe: "", palavras: ["organização", "planilhas", "atendimento", "rotinas administrativas"] },
    { titulo: "Auxiliar de Logística", empresa: "Ambev", cidade: "Guarulhos", match: 76, status: "Candidatou-se", classe: "", palavras: ["logística", "estoque", "expedição", "organização"] },
    { titulo: "Atendente de Loja", empresa: "Shopee", cidade: "Osasco", match: 71, status: "Em análise", classe: "etiqueta-analise", palavras: ["atendimento", "vendas", "cliente", "comunicação"] },
    { titulo: "Jovem Aprendiz — Administrativo", empresa: "Itaú", cidade: "São Paulo", match: 68, status: "Entrevista marcada", classe: "etiqueta-entrevista", palavras: ["aprendizagem", "organização", "planilhas", "comunicação"] }
  ];

  var codigoAtual = "";
  var nomeAtual = "";
  var emailAtual = "";

  function mostrarTela(id) {
    telas.forEach(function (t) {
      var el = $(t);
      if (el) el.hidden = (t !== id);
    });
    window.scrollTo(0, 0);
  }

  function gerarCodigo() {
    var codigo = "";
    for (var i = 0; i < 6; i++) codigo += Math.floor(Math.random() * 10);
    return codigo;
  }

  // ---- Tema claro / escuro ----
  var botaoTema = $("botao-tema");
  function aplicarTema(escuro) {
    document.body.classList.toggle("escuro", escuro);
    botaoTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
    botaoTema.setAttribute("aria-pressed", String(escuro));
    try { localStorage.setItem("vp-tema", escuro ? "escuro" : "claro"); } catch (e) {}
  }
  try {
    if (localStorage.getItem("vp-tema") === "escuro") aplicarTema(true);
  } catch (e) {}
  botaoTema.addEventListener("click", function () {
    aplicarTema(!document.body.classList.contains("escuro"));
  });

  // ---- Entrada ----
  $("botao-linkedin").addEventListener("click", function () {
    $("aviso-linkedin").hidden = false;
  });
  $("botao-email").addEventListener("click", function () {
    mostrarTela("tela-cadastro");
    $("campo-nome").focus();
  });
  $("voltar-entrar").addEventListener("click", function () {
    mostrarTela("tela-entrar");
  });

  // ---- Cadastro por e-mail ----
  $("form-cadastro").addEventListener("submit", function (evento) {
    evento.preventDefault();
    var nome = $("campo-nome").value.trim();
    var email = $("campo-email").value.trim();
    var erro = $("erro-cadastro");

    if (nome.length < 2) {
      erro.textContent = "Informe seu nome.";
      erro.hidden = false;
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      erro.textContent = "Informe um e-mail válido.";
      erro.hidden = false;
      return;
    }
    erro.hidden = true;
    nomeAtual = nome;
    emailAtual = email;
    codigoAtual = gerarCodigo();
    $("email-destino").textContent = email;
    $("codigo-demo").textContent = codigoAtual;
    $("erro-codigo").hidden = true;
    $("campo-codigo").value = "";
    mostrarTela("tela-codigo");
    $("campo-codigo").focus();
  });

  $("voltar-cadastro").addEventListener("click", function () {
    mostrarTela("tela-cadastro");
  });
  $("reenviar-codigo").addEventListener("click", function () {
    codigoAtual = gerarCodigo();
    $("codigo-demo").textContent = codigoAtual;
    $("erro-codigo").hidden = true;
    $("campo-codigo").value = "";
    $("campo-codigo").focus();
  });
  $("copiar-codigo").addEventListener("click", function () {
    var codigo = $("codigo-demo").textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(codigo).then(function () {
        $("copiar-codigo").textContent = "Copiado!";
        setTimeout(function () { $("copiar-codigo").textContent = "Copiar código"; }, 1500);
      });
    }
  });

  // Aceita só números no campo do código.
  $("campo-codigo").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 6);
  });

  // ---- Código -> painel ----
  $("form-codigo").addEventListener("submit", function (evento) {
    evento.preventDefault();
    var digitado = $("campo-codigo").value.trim();
    if (digitado !== codigoAtual) {
      $("erro-codigo").hidden = false;
      return;
    }
    $("erro-codigo").hidden = true;
    try {
      localStorage.setItem("vp-usuario", JSON.stringify({ nome: nomeAtual, email: emailAtual }));
    } catch (e) {}
    entrarNoPainel();
  });

  function entrarNoPainel() {
    $("nome-usuario").textContent = nomeAtual.split(" ")[0] || "você";
    renderizarVagas();
    renderizarSelectVagas();
    mostrarTela("tela-painel");
  }

  $("botao-sair").addEventListener("click", function () {
    try { localStorage.removeItem("vp-usuario"); } catch (e) {}
    nomeAtual = "";
    emailAtual = "";
    codigoAtual = "";
    mostrarTela("tela-entrar");
  });

  // ---- Vagas ----
  function renderizarVagas() {
    var lista = $("lista-vagas");
    lista.innerHTML = "";
    vagas.forEach(function (v) {
      var li = document.createElement("li");
      li.innerHTML =
        '<div class="vaga-linha"><div><strong></strong><span></span></div>' +
        '<strong class="vaga-match"></strong></div>' +
        '<p style="margin:.3rem 0 0">Status: <span class="etiqueta ' + v.classe + '"></span></p>';
      li.querySelector("strong").textContent = v.titulo;
      li.querySelector("span").textContent = v.empresa + " · " + v.cidade;
      li.querySelector(".vaga-match").textContent = v.match + "%";
      li.querySelector(".etiqueta").textContent = v.status;
      lista.appendChild(li);
    });
  }

  function renderizarSelectVagas() {
    var select = $("select-vaga");
    select.innerHTML = "";
    vagas.forEach(function (v, i) {
      var opt = document.createElement("option");
      opt.value = i;
      opt.textContent = v.titulo + " — " + v.empresa + " · " + v.cidade;
      select.appendChild(opt);
    });
  }

  // ---- Analisador de currículo ----
  $("botao-analisar").addEventListener("click", function () {
    var texto = $("texto-curriculo").value.trim();
    var resultado = $("resultado-analise");
    if (texto.length < 50) {
      resultado.innerHTML = "<p><strong>Cole um texto maior</strong> para analisar — pelo menos umas 3 ou 4 linhas do seu currículo.</p>";
      resultado.hidden = false;
      return;
    }

    var textoBaixo = texto.toLowerCase();
    var pontos = 40;
    var dicas = [];

    if (texto.length > 400) pontos += 15; else dicas.push("Amplie um pouco o currículo: descreva suas experiências com mais detalhes.");
    if (/experi|trabalh|atuou|atuo/.test(textoBaixo)) pontos += 10; else dicas.push("Inclua uma seção de experiência, mesmo que seja estágio, voluntariado ou projeto.");
    if (/\d+\s?%|\d+\s?(clientes|vendas|pessoas|projetos)/.test(textoBaixo)) pontos += 10; else dicas.push("Mostre resultados com números quando puder: ex.: “atendi 30 clientes por dia”.");
    if (/curso|forma|gradua|ensino/.test(textoBaixo)) pontos += 10; else dicas.push("Inclua sua formação e cursos.");
    if (/habilidade|excel|ingl|comunica|organiza/.test(textoBaixo)) pontos += 10; else dicas.push("Liste habilidades ligadas à vaga: organização, comunicação, planilhas, atendimento.");
    if (textoBaixo.split(/\s+/).length > 250) pontos += 5;

    var nota = Math.min(100, pontos);
    if (dicas.length === 0) dicas.push("Currículo bem completo! Revise só a ortografia antes de enviar.");

    resultado.innerHTML =
      "<p><strong>Sua nota: " + nota + " de 100</strong></p>" +
      "<p>Dicas para melhorar:</p><ul>" +
      dicas.map(function (d) { return "<li></li>"; }).join("") +
      "</ul>";
    var itens = resultado.querySelectorAll("li");
    dicas.forEach(function (d, i) { itens[i].textContent = d; });
    resultado.hidden = false;
  });

  // ---- Adaptar para uma vaga ----
  $("botao-adaptar").addEventListener("click", function () {
    var vaga = vagas[Number($("select-vaga").value) || 0];
    var resultado = $("resultado-adaptacao");
    resultado.innerHTML =
      "<p><strong>Para: " + vaga.titulo + " — " + vaga.empresa + "</strong></p>" +
      "<p>Destaque estas palavras no seu currículo:</p><ul>" +
      vaga.palavras.map(function () { return "<li></li>"; }).join("") +
      "</ul>" +
      "<p>Exemplo de frase para o resumo: “Profissional organizado(a), com experiência em " +
      vaga.palavras[0] + " e foco em " + vaga.palavras[1] + ", buscando uma oportunidade como " +
      vaga.titulo + ".”</p>" +
      "<p>Compatibilidade estimada após adaptar: <strong>" + Math.min(98, vaga.match + 6) + "%</strong></p>";
    var itens = resultado.querySelectorAll("li");
    vaga.palavras.forEach(function (p, i) { itens[i].textContent = p; });
    resultado.hidden = false;
  });

  // ---- Sessão salva: entra direto no painel ----
  try {
    var salvo = JSON.parse(localStorage.getItem("vp-usuario") || "null");
    if (salvo && salvo.nome) {
      nomeAtual = salvo.nome;
      emailAtual = salvo.email || "";
      entrarNoPainel();
    }
  } catch (e) {
    mostrarTela("tela-entrar");
  }
})();
