# Motor

Precisa de Node com Playwright/Chromium, ffmpeg e Python 3 com `numpy`. Para gerar voz, também `piper-tts`.

```bash
cd .claude/skills/curta-mundo-regra/motor
python3 checar_roteiro.py ../roteiros/01-a-sombra.md

# voz (uma vez): baixe pt_BR-faber-medium.onnx e o .onnx.json de
# https://huggingface.co/rhasspy/piper-voices (pasta pt/pt_BR/faber/medium) para fora do repositório
python3 voz.py ../roteiros/01-a-sombra.md meu-video --modelo /caminho/pt_BR-faber-medium.onnx

node render.mjs exemplo --quadros 0,24,150     # só imagens, em exemplo/saida/q
node render.mjs exemplo                        # vídeo completo, em exemplo/saida/video.mp4
```

`PYTHON=/caminho/python` escolhe o Python usado no som. Confira a licença da voz antes de monetizar.

| Arquivo | Função |
|---|---|
| `checar_roteiro.py` | mede tamanho e ritmo do roteiro |
| `voz.py` | narração + `tempos.json` (palavra a palavra, estimado; erro mediano de 0,12 s no exemplo) |
| `motor.js` | boneco, sombra, câmera, chicote, borrão, legenda, papel |
| `som.py` | efeitos e música próprios, mistura em -14 LUFS |
| `render.mjs` | abre o palco, grava os quadros e monta o MP4 |
| `exemplo/episodio.js` | abertura de "A sombra", 21 s em loop: use como modelo |

## Um vídeo novo
`episodio.js` exporta `cenas()`, `eventos()` e, se precisar, `borrao()`.
- Cena: `{ ini, desenha(c, t, tGlobal, duracao), entra: 'chicote', sentido: -1 }`. Sem `entra`, corte seco.
- Tempo sempre por palavra: `T(1, 'desvia')` é a frase 1 do `tempos.json`, contando do zero. Uma linha
  do roteiro com duas frases vira duas entradas.
- Personagem é um objeto de cores com `cabeloFrente`, `cabeloTras` e `detalhe`. Teste a silhueta com `sombra()`.
- Mantenha o que importa acima de y = 1480: a legenda fica em 1560.
- Para o loop, a última cena termina desenhando a primeira com `t = 0`.

## Gravação própria
```bash
python3 alinhar.py ../roteiros/01-a-sombra.md GRAVACAO.wav a-sombra --modelo /caminho/faster-whisper-small --acelera 1.22 --pausa 0.16
```
Acelera sem mudar o tom, encurta os silêncios e grava `voz.wav` e `tempos.json` com o tempo real de cada
palavra (faster-whisper). `--respiro "38:1.0,57:0.7"` mantém pausa maior depois das frases que pedem
silêncio. Confira a duração: o YouTube só aceita Shorts de até 180 s. Opções em `alinhar.py`.

## Vídeo completo de referência: `a-sombra/`
80 frases, cerca de 70 planos. Copie a organização: `pecas.js` (elenco, cenários, objetos), `ato1-3.js`
(uma função por plano), `v2.js` (planos de ação contínua), `cenario.js` (praça, fachadas e vida dos fundos)
e `episodio.js` (junta tudo). `voz.wav` não vai para o repositório; gere com `alinhar.py`.
- Transições (`entra`): `chicote`, `vertical`, `mergulho` (com `ponto: [x, y]`), `flash`, `ponte`.
- `sobre(c, t)`: camada por cima de todas as cenas (ali, o relógio da contagem).
- `trilha()`: música por trecho: `leve, circo, tensa, conta, calma, vitoria, nada`.
- `escuro(c, alfa, furo)`: apaga a tela e deixa um buraco de luz.

## Nada fica parado
As referências têm de 6% a 23% da tela em movimento a cada quadro. Antes de entregar, meça e procure 15% ou mais.
- `leva(c, u, t)` + `levaT: [antes, depois]` na cena: um objeto passa por cima do corte e leva o olho para o plano seguinte.
- `vivo('fundo1 fundo2', (c, t) => ...)`: bandeiras, nuvens, gente e poeira que se mexem sozinhas naquele fundo.
- Boneco respira e pisca sozinho (`quieto: 1` desliga). A câmera flutua (`mao: 0` desliga).
- Expressões fortes: `susto`, `suor`, `boca: 'grito' | 'aflita'`.
- O quadro 1 já começa no meio da ação. Parado só de propósito, no silêncio que antecede a virada.

## Som das transições
Um chiado em todo corte cansa. O motor deixa a maioria das trocas em silêncio e solta um sopro grave e macio
no máximo a cada 7 s, nunca junto de outro efeito. Na cena, `som: null` cala e `som: 'ar2'` força.
Prefira o som do que se vê na tela (borracha, estouro, passo) a som de transição.
- `node render.mjs PASTA --so-som`: refaz só o áudio. `--ate 25`: vídeo só dos primeiros 25 s.

## `o-balao/`
Vídeo completo, 86 frases, voz gravada em dois pedaços. Em `pecas.js`: `balao()` (com volume), `corda()`, `amarrado()`
(boneco com balões no pulso), `cacho()`, `fileira()` (casas em camadas), `sala()`, `escrita()` (letra de mão, `torta: 1`
treme), `envelope()`, `papel()`, `torreAtras()`, `porta()` e `nuvemEmVolta()` (moldura de tudo que é lembrança ou
imaginação). Em `ato3.js`, `ceuTorre(n)` controla a descida inteira com um número só, de 0 a 7.
- Se a gravação vier cortada, peça só o pedaço que falta, junte com `ffmpeg concat` num silêncio e alinhe de novo.
- Todo cenário guardado por `fundo(nome)` precisa ter sempre o mesmo desenho: o render usa várias páginas.

## `o-contador/`
Vídeo completo, 89 frases, voz acelerada em 22 %. Em `pecas.js`: `braco()` (braço com relógio digital grande), `com()`
(o mesmo relógio, pequeno, no boneco inteiro), `ate()` e `bracoSolto()` (a mão chega exatamente num ponto: guidão, colo,
botão), `caminhao()`, `bike()` com `pedal()`, `radio()`, `sofa()` e `rua()` (0 dia, 1 fim de tarde). Em `ato3.js`,
`ciclista()` mostra como prender mãos e pés nos objetos.
- Busto com zoom perto de 1: confira se a barra da roupa não aparece no pé da tela.
- Nunca some um `braco()` grande a um boneco inteiro na mesma cena: ele fica com três braços. Use `busto()`.
- O relógio não pode ficar na altura da legenda (y entre 1480 e 1620).

## `o-nome/`
Vídeo completo, 112 frases, voz acelerada em 22 %. É o acabamento mais novo: comece os próximos por ele.
- `export const luxo = 1` no `episodio.js` liga a sombra suave de rosto e pescoço; `sobre(c, t)` põe brilho macio e poeira no
  ar por cima da cena, zerado nas pontas para o laço fechar.
- Em `pecas.js`: `some()`, `bon()` e `bus()` apagam qualquer desenho dos pés para cima, com contorno tracejado (`baixo: 1`
  faz aparecer a partir dos pés); `sopro()` é a palavra inteira que voa e se lê; `grita()`, `bal()`, `brilho()`, `vidro()`.
- Pessoa de costas precisa de versão própria (`BENE_C`): sem bolso, sem botão e com nuca.
- Letreiro de cenário atrás de rosto meio transparente vaza na cara: pare o corte antes dos olhos.
- Texto de nome perto da cabeça ou da borda: suba o texto ou espalhe as pessoas.
- Sons novos em `som.py`: `telefone`, `microfonia`, `gole`, `latido`, `folego`, `sussurro`, `areia`, `vapor`, `assombra`,
  `chaves`, `magia`.

## `a-chuva/`
"A chuva" (112 frases, 155 s). Roteiro em `roteiros/05-a-chuva.md`. O que há de novo para reaproveitar em `pecas.js`:
- `coisa(c, nome, x, y, z, rot, { ouro, a })`: 24 objetos centrados (meia, chave, concha, piano, berço, foto...). `ouro` = brilho dourado, só para o que é da vó.
- `chuva(c, g, {...})`: objetos caindo em laço. O mesmo `seed` dá sempre a mesma chuva.
- `quintal(c, g, tom)`: 0 dia, 1 tempestade, 2 manhã de garoa, 3 noite. Dois tons sobrepostos com `globalAlpha` fazem o céu mudar.
- `planta` + `topo`: casa e pessoas vistas de cima. `PASSOS` guarda o caminho das pegadas.
- `ruaPortas`: quatro portas que abrem, com gente dentro (escala até .57 para a cabeça caber no vão).
- `caderno`, `prateleira`, `geladeira`, `bilhete`, `praia`, `pano` (toldo ou lençol esticado entre duas mãos).
- `som.py`: trovão, louça, piano, onda, ronco, garoa e o clima `caixinha` (caixinha de música: o tema das lembranças).
- Laço: a meia cobre a tela inteira na sala de aula e recua até a pose exata do quadro 0. O céu usa o relógio `g - duração`.

## `o-medo/`

Sexto curta (2min21, 100 frases). O que ele acrescenta ao motor:

- `bicho()` em `pecas.js`: personagem peludo com boca, braços, asa, capacete e "tesouros" no pelo; as pistas da mãe (nó verde, brincos, pano de prato) já estão nele desde a primeira cena.
- Bicicleta de lado (`bikeL`, `pedala`, com garupa) e de frente (`frente`), ladeira de lado (`morro`), vindo para a lente (`ladeiraF`) e em primeira pessoa (`ladeiraD`).
- `ruaL(c, g, v, tom)`: rua lateral que corre; `tom` 1 = fim de tarde.
- Surpresa protegida: a câmera fecha no Caio antes de a mãe soltar o banco; quem assiste descobre junto com ele.
- Para trocar poucas cenas sem refazer tudo: mova `saida/q`, use `--quadros`, copie os quadros novos por cima e rode só o `ffmpeg` (o `--quadros` apaga a pasta `q`).

## `o-botao/`

Sétimo curta (2min25, 106 frases). O que ele acrescenta ao motor:

- `com(v, on)` põe o botão no peito de qualquer personagem (1 aceso, 0 apagado); `bu()` é o busto com botão. Depois de "Apertei" o do Caio fica cinza, sem comentário: é pista para quem assiste de novo. De costas, use `CAIO_C` (sem botão).
- `REG.cenas` + `passado(c, G)`: redesenha qualquer instante do filme. Serve para voltar a fita (frases 52 a 55 e final) com `fita()` por cima. `REG.volta = 1` cala as onomatopeias.
- `campo` (padaria, gol, pão gigante com parafusos `n`), `esquina` / `esquina0` (com e sem a marca de pneu), `via` (rua em perspectiva), `janelaO`, `placar`, `onibus`, `punho`.
- `pancada()`: queda sem ninguém ser atingido em cena (olhar para cima, sombra, clarão, só o objeto no chão).
- Quem senta usa `senta()` do `ato3.js`, que põe a sombra embaixo dos pés.

## `o-segredo/`

Curta avulso "O segredo" (segredo vira pedra na mochila). Peças que dá para reaproveitar:

- `leva(c, v, pose, m, cor)` / `bm(...)`: boneco ou busto com mochila de tamanho `m`; `torto(lado, força)` é a pose de quem carrega peso (0 = em pé).
- `pedra(c, x, y, r, cor, nome, giro)` e `virapo(...)` (pedra virando pó, `u` de 0 a 1).
- `ponte(c, g, { a, xb, falta, meio, cai })`: ponte de corda. `a` é quanto afundou, `falta` são as tábuas caídas, `meio(c, Y)` desenha quem está em cima usando `Y(x)` como chão, então ninguém flutua.
- `passarela`, `borda`, `vale`, `dentro` (mochila por dentro), `binoc`, `bancoP`, `muro` + `festa` (a festa fica à direita do muro, na mesma rua).
- A altura da ponte é o placar da história: desce nas tábuas, sobe a cada confissão (`nota1` a `nota7` sobem junto).
- "Tá pesado?" aparece três vezes com o mesmo enquadramento (`taPesado`, `tp`, `tp2`); na última, quem pergunta é o Caio.
- Laço: a câmera anda até a festa e volta; `cidade(c, tt)` com `tt = 0` é igual no primeiro e no último quadro.
- Cuidado com abreviação de dia da semana na tela: escreva "SEXTA" por inteiro.

## `a-mega/`

"A Mega da Virada". Curta avulso. O que há de novo e dá para reaproveitar:

- `vila`, `casa`, `CASAS`: rua com portas numeradas (dia, tarde, noite, luz acesa por casa, porta aberta). Os números são pista: aparecem desde o primeiro quadro.
- `mansao`, `castelo`, `iate`, `jacare`, `conta`, `escovaO`, `aviao`, `muroA`: os sonhos. `magica` faz aparecer e sumir.
- `ceia(c, g, quem)`: três mesas compridas com exatamente 32 cadeiras; `quem(fila, lugar)` devolve quem senta. `cad` tem um símbolo por dono.
- `bil`, `dobrado`, `bolaN`, `placarS`, `globo`: sorteio genérico, sem marca oficial. O placar fica fora da câmera para não sair da tela no zoom.
- `mesa(c, x, y, z, rot, calco)`: mesa bamba com o papelzinho no pé. `rb(v, cor)` põe roupão em qualquer personagem. `fogos` no céu.
- Sons novos: bamba, ding, tlim, mosca, pedregulho, bolinhas, risada, fogo.
- Cuidado: não use `borrao` em cima de um `treme` (vira imagem dupla).

## `a-placa/`

"A placa". Curta avulso. O que há de novo e dá para reaproveitar:

- `estrada(c, g, d, tom)` (de frente, andando) e `lado(c, g, d, tom)` (de lado). `tom`: 0 dia, 1 tarde dourada, 2 imaginação roxa.
- `placa`, `portico`, `chega`, `vira`: placa de estrada com texto que cabe sozinho, chega de longe e gira para trocar a frase. Em pista, use `portico` (poste no asfalto fica errado).
- `carro` (de lado), `frente` (bancos da frente), `tras` (banco de trás), `vista` e `painel` (pelo para-brisa). Todo mundo com `cinto`. `tras` aceita `fora` (o que passa na janela) e `maos`.
- `cobertor(c, x, y, k)`: k vai de 1 a 0 e mostra o travesseiro de boné. `picole(c, x, y, z, k, r)`: k é o quanto derreteu.
- `vaca` (quatro patas) e `vacaP` (em pé, batendo palma), `monstro`, `formiga`, `posto` (placa do banheiro trocável), `bomba`, `senta` no meio-fio.
- Sons novos: muu, vira, desafina, pingo.
- Cuidado: objeto na mão de um braço levantado precisa de giro `Math.PI`, senão fica de cabeça para baixo.

## Conferência de encaixe (obrigatória antes de entregar)
Olhe um quadro grande de **cada** cena (480 px ou mais), não só a folha de miniaturas.
- Corda, coleira ou fio nasce num ponto do corpo, nunca em número digitado: `ancora()` no pulso (`mao`/`maoE`) ou no
  tornozelo (`tornD`/`tornE`), com `pulseira()` por cima. As duas pontas têm que estar presas ou sair da tela.
- Mão que segura algo encosta nele: calcule o ângulo do braço até o ponto. E a mão aparece, não some atrás da cabeça.
- Ninguém flutua fora da cadeira, pisa fora do chão ou fica cortado na borda sem motivo.
- Efeito escrito (BUM, plop) não tampa rosto nem o objeto da piada, e cabe inteiro na tela.
- O mesmo objeto fica no mesmo lugar em todas as cenas.
