// ÁUDIO: oscilador (tom de teste) + GainNode (volume). Baseado no exemplo do PDF do projeto.
let contexto = null;
let oscilador = null;
let ganho = null;

function iniciarAudio() {
  if (oscilador !== null) return;           // já está tocando
  contexto = new AudioContext();
  ganho = contexto.createGain();
  oscilador = contexto.createOscillator();
  oscilador.frequency.value = 220;          // tom grave e confortável
  oscilador.connect(ganho);
  ganho.connect(contexto.destination);
  oscilador.start();
  atualizarAudio();
}

function pararAudio() {
  if (oscilador === null) return;
  oscilador.stop();
  contexto.close();
  oscilador = null;
  ganho = null;
  contexto = null;
}

// volume 0-100 vira ganho 0-0.2 (máximo conservador, regra de segurança)
function atualizarAudio() {
  if (ganho === null) return;
  ganho.gain.value = estado.mutado ? 0 : (estado.volume / 100) * 0.2;
}
