let contexto = null;
let oscilador = null;
let ganho = null;

function iniciarAudio() {
  if (oscilador !== null) return;           
  contexto = new AudioContext();
  ganho = contexto.createGain();
  oscilador = contexto.createOscillator();
  oscilador.frequency.value = 220;          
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


function atualizarAudio() {
  if (ganho === null) return;
  ganho.gain.value = estado.mutado ? 0 : (estado.volume / 100) * 0.2;
}
