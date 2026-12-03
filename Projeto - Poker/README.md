# Mesa de Volume (tema poker)

## Como executar
Abrir o `index.html` no Chrome/Edge/Firefox (ou usar Live Server no VS Code). Clicar em "Iniciar tom de teste".

## Regra do jogo
1. Digitar a **senha da rodada** no teclado (libera UMA jogada). Ela gira a cada jogada:
   Rodada 1: A K Q J | Rodada 2: K Q J A | Rodada 3: Q J A K | Rodada 4: J A K Q | depois repete.
   - Nas rodadas **pares (2 e 4)** as teclas só valem com **Shift** apertado.
   - **Errar uma tecla zera o pote.**
2. Clicar nas fichas (1, 5, 10, 25) para montar o **pote**, sempre em **ordem crescente** (não pode clicar numa ficha menor que a última; iguais podem).
3. Escolher a carta. Rodadas ímpares: **preta soma**, **vermelha subtrai**. Rodadas pares: **inverte**.
4. Segurar o botão ALL-IN e **soltar entre 2 e 3 segundos**. Fora dessa janela, a jogada é cancelada.
5. Toda jogada cobra um **ante de 2 fichas**: novo volume = volume (+ ou -) pote - 2.

## Mecânicas
- M1 Mouse: fichas em ordem crescente e pote.
- M2 Teclado: senha que gira por rodada, com Shift nas pares; erro zera o pote.
- M3 Tempo: janela de 2 a 3 s.
- M4 Livre: carta que inverte de efeito por rodada + ante (cálculo).

## Arquitetura
- `index.html` estrutura | `css/style.css` aparência
- `js/state.js` estado único + aplicarVolume | `js/audio.js` som
- `js/mechanics.js` as 4 mecânicas | `js/app.js` tela e botões

## Segurança do áudio
Começa parado, volume inicial 30, ganho máximo 0.2, botão "Parar som" sempre visível.

## Roteiro dos desafios (volume inicial 30, primeira jogada = rodada 1)
A) 67: pote 39 (fichas 1,1,1,1,10,25), preta (30+39-2). B) 23: pote 5, vermelha (30-5-2). C) Fold e Fold de novo. D) de 10 a 90 com fichas + teclado + tempo (varias jogadas, lembrando das rodadas pares).
