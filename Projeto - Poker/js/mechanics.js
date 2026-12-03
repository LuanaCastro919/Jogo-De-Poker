// MECÂNICAS: o volume só muda quando as 4 se juntam.

// ---------- M1 MOUSE: fichas montam o pote (só em ordem crescente) ----------
const valoresFichas = [1, 5, 10, 25];
let ultimaFicha = 0;     // guarda a última ficha clicada

function criarFichas() {
  const area = document.getElementById("fichas");
  for (let i = 0; i < valoresFichas.length; i++) {
    const botao = document.createElement("button");
    botao.className = "ficha";
    botao.setAttribute("data-valor", valoresFichas[i]);
    botao.appendChild(document.createTextNode(valoresFichas[i]));
    botao.onclick = function () { adicionarFicha(valoresFichas[i]); };
    area.appendChild(botao);
  }
}

function adicionarFicha(valor) {
  if (valor < ultimaFicha) {
    mostrarMensagem("Fichas só em ordem crescente: não dá para colocar uma ficha menor que " + ultimaFicha + ".");
    return;
  }
  ultimaFicha = valor;
  estado.pote = Math.min(100, estado.pote + valor);
  contarAcao();
  atualizarInterface();
}

function limparPote() {
  estado.pote = 0;
  ultimaFicha = 0;
  atualizarInterface();
}

// ---------- M2 TECLADO: a senha GIRA a cada jogada ----------
// Rodada 1: A K Q J | Rodada 2: K Q J A | Rodada 3: Q J A K | Rodada 4: J A K Q | depois repete
// Rodadas PARES (2 e 4) só aceitam as teclas com SHIFT apertado.
// Errar qualquer tecla da senha ZERA o pote.
const senhas = [
  ["a", "k", "q", "j"],
  ["k", "q", "j", "a"],
  ["q", "j", "a", "k"],
  ["j", "a", "k", "q"]
];
let senhaAtual = 0;
let posicaoSenha = 0;

function senhaDaRodada() {
  return senhas[senhaAtual];
}

function rodadaPar() {
  return senhaAtual % 2 === 1;     
}

document.onkeydown = function (evento) {
  if (estado.liberado) return;
  if (evento.target.tagName === "INPUT") return;     
  if (evento.key.length > 1) return;                  
  if (evento.ctrlKey || evento.metaKey) return;

  const senha = senhaDaRodada();
  const tecla = evento.key.toLowerCase();
  const shiftOk = !rodadaPar() || evento.shiftKey;

  if (tecla === senha[posicaoSenha] && shiftOk) {
    posicaoSenha++;
    contarAcao();
    if (posicaoSenha === senha.length) {
      estado.liberado = true;
      posicaoSenha = 0;
      mostrarMensagem("Dealer liberou UMA jogada!");
    }
  } else {
    // errou: recomeça a senha e o pote é zerado
    const faltouShift = (tecla === senha[posicaoSenha] && !shiftOk);
    posicaoSenha = (tecla === senha[0] && shiftOk) ? 1 : 0;
    if (estado.pote > 0) {
      estado.pote = 0;
      ultimaFicha = 0;
      mostrarMensagem(faltouShift ? "Tecla certa, mas faltou Shift nesta rodada. O pote foi zerado."
                                  : "Tecla errada! O pote foi zerado.");
    } else if (faltouShift) {
      mostrarMensagem("Tecla certa, mas faltou Shift nesta rodada.");
    }
  }
  atualizarInterface();
};

// ---------- M4 LIVRE: cor da carta ----------
// Rodadas ímpares: preta soma, vermelha subtrai.
// Rodadas pares: INVERTE (preta subtrai, vermelha soma).
function escolherCor(cor) {
  estado.cor = cor;
  contarAcao();
  atualizarInterface();
}

// ---------- M3 TEMPO: soltar o botão entre 2 e 3 segundos ----------
const ANTE = 2;            
let inicioSegurar = 0;

function comecarSegurar() {
  inicioSegurar = Date.now();
  document.getElementById("btnAllin").classList.add("segurando");
}

function cancelar() {
  inicioSegurar = 0;
  document.getElementById("btnAllin").classList.remove("segurando");
}

function soltar() {
  if (inicioSegurar === 0) return;
  const tempo = Date.now() - inicioSegurar;
  cancelar();
  if (tempo >= 2000 && tempo <= 3000) {
    confirmarAllin();
  } else {
    mostrarMensagem("Você segurou " + (tempo / 1000).toFixed(1) + " s. A janela certa é entre 2 e 3 segundos.");
  }
}

function confirmarAllin() {
  if (!estado.liberado) {
    mostrarMensagem("Mesa travada: digite a senha da rodada primeiro.");
    return;
  }
  if (estado.pote === 0) {
    mostrarMensagem("Pote vazio: coloque fichas antes.");
    return;
  }
  // preta soma, vermelha subtrai; nas rodadas pares isso se inverte
  const somar = (estado.cor === "preta") !== rodadaPar();
  const antes = estado.volume;
  const soma = somar ? estado.volume + estado.pote : estado.volume - estado.pote;
  const novo = soma - ANTE;                             

  estado.pote = 0;
  ultimaFicha = 0;
  estado.liberado = false;                               
  senhaAtual = (senhaAtual + 1) % senhas.length;       
  aplicarVolume(novo);
  mostrarMensagem("Jogada aplicada: " + antes + " → " + estado.volume + ". A carta " + estado.cor +
                  (somar ? " somou" : " subtraiu") + " o pote, e o ante de " + ANTE + " foi cobrado.");
}
