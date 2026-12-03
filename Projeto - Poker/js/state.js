// ESTADO GLOBAL: um único objeto guarda tudo. Todas as mecânicas mudam ESTE volume.
function estadoInicial() {
  return {
    volume: 30,         
    mutado: false,
    pote: 0,             
    cor: "preta",        
    liberado: false,     
    acoes: 0,
    inicio: null,        
    alvo: null,
    historico: []
  };
}
const estado = estadoInicial();

function aplicarVolume(novoVolume) {
  const valor = Math.round(Math.max(0, Math.min(100, novoVolume)));
  estado.volume = valor;
  estado.mutado = false;
  estado.acoes++;
  estado.historico.push(valor + " às " + new Date().toLocaleTimeString());
  atualizarAudio();
  atualizarInterface();
  verificarAlvo();
}

function contarAcao() {
  estado.acoes++;
}

function verificarAlvo() {
  if (estado.alvo !== null && estado.volume === estado.alvo) {
    const segundos = ((Date.now() - estado.inicio) / 1000).toFixed(1);
    alert("Alvo " + estado.alvo + " atingido!\nAções: " + estado.acoes + "\nTempo: " + segundos + " s");
    estado.alvo = null;
    atualizarInterface();
  }
}
