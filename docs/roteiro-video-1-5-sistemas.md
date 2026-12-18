# Vídeo 1 (Trading): "Testei 5 sistemas no mini dólar. 4 reprovaram."

**Roteiro completo.** Terça 22/12. Duração-alvo: 22 a 25 min (a sua faixa de 15–30 min). Gancho é seu (você disse que grava os ganchos); há uma sugestão abaixo.
**Fonte dos números:** `backtests/wdo/RESULTADOS.md`. WDO, gráfico de 5 min, 10/08 a 18/12/2026, 1 contrato, zerado às 17h30, **resultado antes dos custos**. Diga e escreva "antes dos custos" em todo número.

## Mensagem central (a que o vídeo defende)
Não é "achei um sistema que funciona". É: **testei cinco ideias famosas do mesmo jeito, quatro perderam dinheiro e uma sobreviveu, e eu explico o porquê e o quanto desconfiar dela.** Isso é mais crível e mais útil do que vender um setup.

## Mapa de tempo

| Tempo | Bloco |
|---|---|
| 0:00 | Gancho |
| 0:30 | Regras do teste (iguais para todos) |
| 2:30 | Os 4 que reprovaram: o que é, regra, resultado, por quê (≈2 min cada) |
| 11:00 | **VWAP: o contexto completo (≈9 min, o coração do vídeo)** |
| 20:00 | Custos: o que sobra |
| 22:00 | Limites e o que testo a seguir |
| 23:30 | Fecho, CTA, aviso de risco |

---

## 0:00 Gancho (sugestão; troque pelo seu)
> "Testei cinco sistemas clássicos no mini dólar, todos do mesmo jeito. Quatro perderam dinheiro. O quinto ganhou, e eu vou te mostrar por que **ainda assim** não confio nele de olhos fechados."

*Tela:* tabela dos 5 resultados cobertos, só o nome visível; o quinto em branco.

## 0:30 Como foi o teste (regras iguais para todos)
- Ativo: mini dólar (WDO), contrato contínuo do TradingView. Gráfico de 5 minutos, que é como se opera o WDO e o WIN.
- Período: 10/08 a 18/12/2026, quatro meses. É o máximo de 5 min que o meu plano do TradingView entrega.
- 1 contrato. Toda posição zerada às 17h30. Sem pirâmide, uma posição por vez.
- **Sem custos.** Corretagem, taxas e derrapagem eu coloco depois, na tela (bloco 20:00).
- Parâmetros escolhidos antes, sem otimizar. "Otimizar até dar certo" é a forma mais comum de enganar a si mesmo.
- Cada sistema é uma regra escrita, sem discricionariedade. A IA (Claude) escreveu o código a partir da regra; eu conferi.

> Fala-chave: "Valor do ponto no WDO: R$ 10 por ponto cheio; o tick de 0,5 ponto vale R$ 5."

*Tela:* o Pine aberto, o gráfico, a tabela vazia sendo preenchida.

---

## 2:30 Sistema 1: Rompimento da faixa de abertura (ORB)
**O que é:** a ideia de que o mercado "escolhe um lado" nos primeiros 30 minutos e, ao romper essa faixa, segue. Muito popular em curso de day trade.
**Regra exata no teste:**
- Faixa = máxima e mínima entre 9h00 e 9h30.
- Entra a favor do rompimento quando um candle de 5 min **fecha** fora da faixa (9h30–16h40), no máximo uma vez por dia.
- Stop no lado oposto da faixa. Alvo = 1,5 vez a altura da faixa.

**Resultado (antes dos custos):** 89 operações, 42,7% de acerto, fator de lucro 0,82, **−R$ 1.805**, maior queda R$ 3.585.
**Por que provavelmente perde (hipótese, não fato):** a abertura do dólar tem muito falso rompimento, e o stop do outro lado da faixa é largo. Acertar 43% com alvo de 1,5 não paga o stop largo.
*Tela:* 2 dias: um rompimento que funcionou e um falso rompimento.

## 4:30 Sistema 2: Pullback na média (tendência)
**O que é:** "a tendência é sua amiga". Compra a correção até a média móvel quando a tendência é de alta.
**Regra exata:**
- Tendência de alta = média de 21 períodos acima da de 50 (inverso para baixa).
- Compra quando a mínima toca a média de 21 e o candle fecha acima dela (espelho para venda). Janela 10h00–16h40.
- Stop = 1,5 ATR(14). Alvo = 3 ATR.

**Resultado (antes dos custos):** 229 operações, 36,2% de acerto, fator 0,85, **−R$ 2.045**, queda R$ 3.445.
**Por quê (hipótese):** é o sistema com mais operações e o menor acerto. No intradia do dólar, médias dão sinal tardio e o mercado lateraliza muito; cada "pullback" falso custa 1,5 ATR.
**Nota honesta:** em 15 min, no teste de 13 meses, o mesmo pullback deu +R$ 1.645 (fator 1,08). Ou seja, o resultado depende do tempo gráfico. Não é "pullback não funciona", é "essa versão, nesse período, em 5 min, não".

## 6:30 Sistema 3: Retorno do gap
**O que é:** quando o dólar abre longe do fechamento anterior, "o gap tende a fechar". Apostar contra a abertura.
**Regra exata:**
- Gap = abertura contra o fechamento do dia anterior, mínimo de 0,15%.
- Entre 9h15 e 12h00, entra **contra** o gap. Alvo = fechamento anterior. Stop = a distância do gap, para o outro lado.
- Pulo os dias 1 a 3 do mês (troca de contrato distorce o gap).

**Resultado (antes dos custos):** 49 operações, 44,9% de acerto, fator 0,68, **−R$ 1.530**, queda R$ 2.045.
**Por quê (hipótese):** gap grande no dólar geralmente é notícia (juros, política, exterior), e notícia tende a continuar, não a voltar. Pior fator dos cinco.
**Cuidado:** só 49 operações. É o menor teste de todos.

## 8:30 Sistema 4: Pivot Point
**O que é:** níveis calculados com máxima, mínima e fechamento do dia anterior. Muito usado por mesas e por quem vem do forex. Pivô = (máx + mín + fech) / 3; suportes e resistências derivados dele.
**Regra exata:**
- Compra quando o preço perfura o suporte 1 (S1) e **fecha de volta acima**; venda quando perfura a resistência 1 (R1) e fecha de volta abaixo. Janela 9h30–16h40.
- Alvo = o pivô. Stop = S2 (compra) ou R2 (venda).

**Resultado (antes dos custos):** 66 operações, 53,0% de acerto, fator 0,87, **−R$ 820**, queda R$ 2.870.
**Por quê (hipótese):** acerta mais de metade das vezes, mas o stop (S2/R2) é muito maior que o alvo (pivô). Acerto alto com payoff ruim: ganha pouco, perde muito.
**Curiosidade (cite só de passagem):** no mini índice o mesmo Pivot deu positivo (+R$ 1.638), mas todo o ganho vem de vendas num período em que o índice caiu. Mercado em queda favorece vender. Tratar como hipótese.

*Tela, fecho dos 4:* tabela com os quatro negativos. Pergunta para a câmera: "Sobrou um. Por que ele?"

---

## 11:00 VWAP: o contexto completo (o coração do vídeo)

### 11:00 O que é VWAP, sem fórmula assustadora
- **VWAP = preço médio do dia ponderado pelo volume.** Cada negócio pesa pelo tamanho dele. Se muito volume negociou a 5,70 e pouco a 5,72, a média fica perto de 5,70.
- Exemplo na tela (3 candles inventados, avisar que é ilustrativo): 100 contratos a 5,70, 50 a 5,71, 10 a 5,72 → VWAP = (100·5,70 + 50·5,71 + 10·5,72) / 160 ≈ 5,7056.
- **Zera todo dia.** É um retrato do pregão de hoje: onde o dinheiro de verdade negociou.
- Diferença para uma média móvel: a média móvel pesa todos os candles igual. O VWAP pesa pelo volume e recomeça do zero a cada dia.

### 12:30 Por que traders olham tanto para o VWAP
1. **Referência de execução.** Fundos e mesas que precisam comprar ou vender muito costumam ser avaliados contra o VWAP do dia: comprar abaixo dele é "boa execução". Isso cria ordens perto da linha.
2. **Ponto de equilíbrio do dia.** Preço acima = quem comprou hoje está, na média, no lucro; abaixo = no prejuízo. Muita gente usa como filtro de viés.
3. **Âncora de reversão à média.** Se o preço se afasta demais do preço médio, a tese é que ele tende a voltar. É essa tese que o teste usa.
- *Fala honesta:* isso é a explicação popular, **não prova**. O que prova é o teste, e o teste tem limites (bloco 17:00).

### 14:00 As bandas: o que é "2 desvios"
- Em volta do VWAP, calcula-se um desvio-padrão ponderado pelo volume (o quanto o preço costuma se afastar da média do dia). Duas linhas: VWAP + 2 desvios e VWAP − 2 desvios.
- Preço fora da banda = esticado em relação ao dia. No teste: **esticado demais volta para o VWAP**.
- Um desvio dá muito sinal e muita briga; dois dá poucos sinais mais "extremos". Escolhi 2 antes de rodar, sem testar outros valores.

### 15:00 As regras exatas (mostrar na tela, linha a linha)
- Janela de entrada: 10h00 às 16h40 (evita o leilão e os primeiros 60 min).
- **Compra** quando o candle de 5 min fecha abaixo da banda inferior. **Venda** quando fecha acima da banda superior.
- **Alvo = o VWAP.** **Stop = 1,5 vez o ATR(14).** Zera tudo às 17h30. 1 contrato.
- Mostrar o código Pine (12 linhas relevantes) e dizer: "a regra cabe num post-it. Isso é bom: é testável."

### 16:00 Dois dias de exemplo (preparar dois prints do gráfico)
- Um dia em que o preço esticou, tocou a banda e voltou ao VWAP (ganho).
- Um dia de tendência em que o preço ficou fora da banda e o stop de 1,5 ATR foi atingido (perda).
- Mensagem: a estratégia ganha **pequeno e frequente** quando o dia é lateral e perde **de uma vez** quando o dia tem tendência. É o perfil de reversão à média.
- *Pendência:* escolher as datas no Pine (lista de operações do TradingView). Eu separo as datas se você pedir.

### 17:00 O resultado (antes dos custos)
| | Operações | Acerto | Fator de lucro | Resultado | Maior queda |
|---|---|---|---|---|---|
| Total | 206 | 49,5% | 1,37 | **+R$ 3.510** | R$ 1.065 |
| Só compras | | | 1,27 | +R$ 1.160 | |
| Só vendas | | | 1,45 | +R$ 2.350 | |

- Menor queda dos cinco sistemas (R$ 1.065) e positivo nos dois lados.
- Média por operação: R$ 3.510 / 206 ≈ **R$ 17,04**. Guarde esse número: ele é o teto de custo que o sistema aguenta por operação.
- Acerto de 49,5% com alvo curto (VWAP) e stop de 1,5 ATR: o ganho vem de acertar um pouco menos da metade, mas sem deixar nenhum perdedor ficar enorme.

### 18:00 Por que eu ainda desconfio (cinco motivos, falados com calma)
1. **Testei cinco, um passou.** Quando você testa cinco coisas, é razoável que uma pareça boa por sorte. Isso se chama comparação múltipla. Não consigo descartar que o VWAP seja o "sortudo".
2. **Quatro meses é pouco.** Um período curto pode ter um regime favorável (o dólar oscilou bastante em 2026, com petróleo e política mexendo). Não sei como ele se comporta num ano de tendência forte.
3. **O mesmo teste em 15 min, em 13 meses (03/11/2025 a 18/12/2026), deu +R$ 3.935 com 397 operações, mas o fator caiu para 1,18.** Continua positivo, bem mais fraco.
4. **Os parâmetros são meus palpites** (2 desvios, 1,5 ATR, 10h–16h40). Não otimizei, mas também não testei se são robustos.
5. **Contrato contínuo sem ajuste de rolagem.** Dias de troca de vencimento podem distorcer um pouco.
- Contrapeso a favor: positivo nos dois lados, nos dois tempos gráficos, e no mini índice também (bloco abaixo).

### 19:00 A confirmação no mini índice (WIN)
- Mesma regra, mesmo período, 1 contrato (R$ 0,20 por ponto): 261 operações, 47,1% de acerto, fator 1,15, **+R$ 2.359** antes dos custos, queda R$ 1.884. Comprado +R$ 585, vendido +R$ 1.774.
- Positivo, mas fator menor que no dólar. E no período o índice caiu, o que ajuda a venda.
- ORB e pullback também perderam no WIN. O gap no WIN ainda não rodou (limite diário do TradingView). Se rodar até a gravação, inclua; senão, diga "falta este".

---

## 20:00 O custo: o que sobra (a parte que vira o vídeo)
Aqui você coloca os **seus custos reais** (corretora BFR/XP): corretagem por contrato, emolumentos e taxas da B3, e a derrapagem (diferença entre o preço que o sinal pede e o que você realmente consegue).

*Pendência sua:* me passar custo por contrato por lado (R$) e quantos ticks de derrapagem você aceita. Com isso eu recalculo e fecho a tabela. Enquanto isso, a conta de referência:
- Teto: R$ 17,04 por operação. Se o custo total (corretagem + taxas + derrapagem, ida e volta) passar disso, o resultado vira zero.
- Cenário que usei no teste de 15 min: R$ 1 por lado + 1 tick (R$ 5) de derrapagem. No teste de 15 min isso deixou o VWAP praticamente em zero (≈ +R$ 96 em 397 operações).
- Estimativa para o 5 min com o mesmo custo (≈ R$ 9,7 por operação, extrapolado do teste de 15 min, **não rodado**): 3.510 − 206 × 9,7 ≈ **+R$ 1.510**. Ainda positivo, mas bem menos da metade do bruto.
- **Fala:** "O resultado bruto vira o resultado real só depois que você subtrai o custo. Quem não faz essa conta está olhando só metade do teste."
- Dica de formato: mostre a tela do TradingView mudando de "sem custo" para "com custo" ao vivo. É a imagem mais forte do vídeo.

## 22:00 Limites e o que testo a seguir
- Quatro meses, 206 operações: amostra pequena.
- Backtest nunca replica o preenchimento real (fila, pregão rápido, notícia).
- Não é recomendação de investimento. Eu não opero isto como está; estou estudando.
- Próximos passos: (a) rodar o WIN completo; (b) variar de forma controlada o VWAP (1,5 desvio, 2,5 desvios, filtro de dia de tendência), **com um período reservado só para validar**; (c) mais dados quando o plano permitir.
- Pergunta para o chat: "qual sistema você quer ver testado na sequência?"

## 23:30 Fecho
> "O resumo honesto: de cinco sistemas clássicos, um sobreviveu antes dos custos. Depois dos custos, ele mal sobrevive. Isso não é uma notícia ruim, é o que o teste serve para mostrar. Se esse vídeo te ajudou, inscreva-se: toda semana testo uma ideia de trading, uma de economia e uma de IA."

**CTA (um parceiro só, BFR):** "Quer acompanhar com a BFR? Troque de assessoria pelo site da XP. O passo a passo está no comentário fixado. Código do assessor: 67544."
*(Validar este texto com o compliance da BFR antes de publicar. Não usar Tickmill neste vídeo.)*

**Aviso falado e escrito:** "Conteúdo educacional. Resultados de backtest não garantem resultados futuros. Não é recomendação de investimento. Operar derivativos envolve risco de perda superior ao capital."

## Checklist de gravação
- [ ] "Antes dos custos" dito e escrito em todo número.
- [ ] Prints: 2 dias do VWAP (ganho e perda), 1 dia de ORB falso, tabela final.
- [ ] Custos reais da corretora (você me passa; eu recalculo).
- [ ] WIN gap (lembrete 19/12 10h) incluído ou citado como pendente.
- [ ] CTA BFR validado. Aviso de risco na descrição.
- [ ] Gancho e, depois, a intro (recomendo gancho de 10–15 s, intro curta e conteúdo).

## Descrição do vídeo (rascunho)
Testei cinco sistemas clássicos no mini dólar com as mesmas regras: rompimento da abertura, pullback na média, retorno do gap, Pivot Point e reversão no VWAP. Resultados antes e depois dos custos, e por que eu desconfio até do que funcionou.
0:00 Gancho · 0:30 Regras do teste · 2:30 ORB · 4:30 Pullback · 6:30 Gap · 8:30 Pivot · 11:00 VWAP · 20:00 Custos · 22:00 Limites
Conteúdo educacional, sem recomendação de investimento. Backtest não garante resultado futuro. Código Pine de cada sistema: (link, se decidir publicar).
