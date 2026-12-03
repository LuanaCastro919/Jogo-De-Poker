// APP: liga os botões do HTML às funções e atualiza a tela.
function mostrarMensagem(texto) {
  document.getElementById("mensagem").textContent = texto;
}

function atualizarInterface() {
  document.getElementById("volumeAtual").textContent = estado.volume;
  document.getElementById("barraCheia").style.width = estado.volume + "%";
  document.getElementById("pote").textContent = estado.pote;
  document.getElementById("acoes").textContent = estado.acoes;
  document.getElementById("alvoAtual").textContent = (estado.alvo === null) ? "-" : estado.alvo;
  document.getElementById("estadoMute").textContent = estado.mutado ? " MUDO (volume guardado: " + estado.volume + ")" : "";
  document.getElementById("cartaAtual").textContent = (estado.cor === "preta") ? "♠ preta" : "♥ vermelha";

  const senhaEl = document.getElementById("statusSenha");
  if (estado.liberado) {
    senhaEl.textContent = "Status: liberada";
    senhaEl.className = "liberado";
  } else {
    senhaEl.textContent = "Status: trancada (letras certas: " + posicaoSenha + "/" + senhaDaRodada().length + ") | Rodada " + (senhaAtual + 1);
    senhaEl.className = "bloqueado";
  }

  // histórico: mostra as 5 últimas
  const lista = document.getElementById("listaHistorico");
  lista.innerHTML = "";
  const inicio = Math.max(0, estado.historico.length - 5);
  for (let i = inicio; i < estado.historico.length; i++) {
    const item = document.createElement("li");
    item.appendChild(document.createTextNode(estado.historico[i]));
    lista.appendChild(item);
  }
}

function alternarMute() {
  estado.mutado = !estado.mutado;
  contarAcao();
  atualizarAudio();
  atualizarInterface();
}

function comecarDesafio() {
  const alvo = Number(document.getElementById("alvo").value);
  if (document.getElementById("alvo").value === "" || !Number.isInteger(alvo) || alvo < 0 || alvo > 100) {
    alert("Digite um número inteiro de 0 a 100.");
    return;
  }
  estado.alvo = alvo;
  estado.inicio = Date.now();
  estado.acoes = 0;
  atualizarInterface();
}

function reiniciar() {
  pararAudio();
  Object.assign(estado, estadoInicial());   // volta tudo ao começo sem recarregar a página
  posicaoSenha = 0;
  senhaAtual = 0;
  ultimaFicha = 0;
  cancelar();
  mostrarMensagem("Mesa reiniciada.");
  atualizarInterface();
}

// ligação dos botões (eventos da Aula 2 e 3)
document.getElementById("btnIniciar").onclick = iniciarAudio;
document.getElementById("btnParar").onclick = pararAudio;
document.getElementById("btnMute").onclick = alternarMute;
document.getElementById("btnLimparPote").onclick = limparPote;
document.getElementById("btnPreta").onclick = function () { escolherCor("preta"); };
document.getElementById("btnVermelha").onclick = function () { escolherCor("vermelha"); };
document.getElementById("btnAlvo").onclick = comecarDesafio;
document.getElementById("btnReiniciar").onclick = reiniciar;

const botaoAllin = document.getElementById("btnAllin");
botaoAllin.onmousedown = comecarSegurar;
botaoAllin.onmouseup = soltar;
botaoAllin.onmouseleave = cancelar;

criarFichas();
atualizarInterface();
