---
name: curta-mundo-regra
description: Cria shorts verticais AVULSOS (não são série) de ~2 min em português, no formato "Nesta cidade / Neste mundo, toda pessoa...", com uma regra absurda, narrador criança, pistas plantadas, virada e final que emenda no começo. Inclui método de roteiro, roteiros originais, regras de animação 2D e motor de render (Canvas + Playwright + ffmpeg). Use quando pedirem "vídeo no estilo mundo com uma regra", "roteiro nessa pegada", "curta avulso 2D", ou um dos roteiros da pasta. Não use para o cartoon 3D do SKILL.md da raiz.
---

# Curta avulso: "mundo com uma regra"

> **NÃO É CONTEÚDO DE SÉRIE.** Cada vídeo é uma história fechada. Não há episódio 1, continuação
> nem gancho para o próximo. Nada aqui entra em cronologia, elenco ou cânone de outro projeto.
> Título, descrição e nome de arquivo nunca levam "ep.", "parte" ou número de temporada.
> Os números em `roteiros/` só ordenam os arquivos.

Esta skill é independente da skill 3D da raiz do repositório: não compartilha código, elenco nem visual.

## Arquivos
| Arquivo | Para quê |
|---|---|
| `referencias/analise.md` | O que foi medido em 4 vídeos de referência e por que prende |
| `referencias/roteiro.md` | Método de roteiro. **Leia antes de escrever** |
| `referencias/animacao.md` | Visual, câmera, legenda e som. **Leia antes de animar** |
| `roteiros/` | 3 roteiros originais completos e um banco de ideias |
| `motor/` | Voz, animação, som e render, com exemplo funcionando |

## Ordem de trabalho com o dono do canal
Combinado, sempre nesta ordem:
1. Claude escreve o roteiro e manda **logo**, uma frase por linha, pronto para copiar. Nada fica na frente disso.
2. A pessoa grava e manda a voz.
3. Claude acelera a voz em **22%** (`alinhar.py --acelera 1.22`), sem mudar o tom.
4. Claude monta o episódio inteiro em cima dessa voz e entrega em qualidade máxima, com título e descrição.

## Passo a passo
1. **Ideia.** Pegue uma do `roteiros/banco-de-ideias.md` ou invente. Apresente regra + virada em
   2 linhas. Se a pessoa disse "pode fazer", escolha e siga.
2. **Roteiro.** Escreva de trás para frente, conforme `referencias/roteiro.md`. Salve em
   `roteiros/NN-nome.md` com a seção `## Narração`, uma fala por linha.
3. **Confira:** `python3 motor/checar_roteiro.py roteiros/NN-nome.md`. Ele mede tamanho e ritmo.
   As perguntas de história da checklist são suas, o script não julga isso.
4. **Aprovação.** Mostre o roteiro antes de animar, a menos que já tenham mandado ir direto.
5. **Voz.** `motor/voz.py` gera a narração e o tempo de cada palavra. Gravação própria também
   serve, desde que vire um `tempos.json` igual. A voz trava antes da animação.
6. **Animação.** Copie `motor/exemplo/` para `motor/<nome>/` e escreva as cenas em `episodio.js`,
   presas às palavras com `T(frase, 'palavra')`, nunca a segundos digitados.
7. **Quadros de teste**, depois vídeo inteiro (comandos em `motor/LEIAME.md`). Olhe as imagens.
8. **Entrega.** MP4 1080x1920, 30 fps, por volta de -14 LUFS, com o último quadro igual ao primeiro.

## Regras que não mudam
- Copie a **estrutura**, nunca a história, o elenco, as falas ou os planos dos vídeos de referência.
  Fora de uso: clone no espaço, dente com letra, cachorro-cometa e habilidade trocada ao dormir.
- Elenco é livre por vídeo. Caio e Nico, dos roteiros prontos, são só atores: um vídeo nunca
  depende de o público ter visto outro.
- Uma regra por mundo. Precisou de uma segunda para resolver o final? Reescreva o final.
- Toda virada tem pista mostrada antes. Quem revê o vídeo precisa conseguir achar.
- Sem "se inscreve", sem moral da história, sem logo de abertura.
