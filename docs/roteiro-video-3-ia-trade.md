# Vídeo 3 (IA para o trading): 3 usos da IA no day trade, com demonstração ao vivo

**Título de trabalho:** "3 jeitos de usar IA no day trade (e 1 que vai te quebrar)".
Alternativas: "Usei o Claude para testar uma ideia de trade em 20 minutos. O que ele acertou e errou." · "IA no day trade: o que ajuda de verdade e o que é furada".
**Sábado 26/12.** Duração-alvo: 18 a 22 min. Formato: **você na tela, com o Claude aberto, executando cada ponto ao vivo.** Gancho é seu.
**Importante:** a IA do vídeo é o Claude. Ele aparece como ferramenta, não como guru: o vídeo mostra também onde ele **erra** e o que você precisa conferir. Isso diferencia o canal.

## Pesquisa: o que os concorrentes fazem e onde está a lacuna

**O que encontrei (até 18/12/2026):**
- **Brasil, texto/guia:** o *Sistema Quant* tem um guia de "ChatGPT e Claude para estudar seus dados de mercado" com exemplos de WIN/WDO: você exporta o histórico de operações em CSV e pergunta win rate por horário, setup, piores trades. Conteúdo de prompts para day trade também existe (checklist pré-trade, gestão de risco, limite de perda diária, diagnóstico emocional), com o aviso de que o maior erro é usar IA para prever preço.
- **Fora, vídeo:** os vídeos em inglês sobre "Claude + trading" giram em torno de **Claude escrevendo Pine Script, robôs e backtests** (ex.: "Claude Trading Skill", "How to Build an AI Trading Bot with Claude", "I Let Claude Build 1,000 Trading Bots. Do Any Actually Work?", que usa comissão e derrapagem reais).
- **Boas práticas técnicas:** quem audita código de backtest escrito por IA aponta os mesmos erros: entrada no próprio candle do sinal (viés de antecipação), custo zero, stop checado só no fechamento, parâmetro otimizado até a curva ficar bonita. Regra repetida: *peça o código que mede, não o número pronto*.
- **Não encontrei** canal brasileiro de vídeo que mostre IA aplicada especificamente a WIN/WDO **com a tela aberta e com erro incluído**. (Limite da pesquisa: não consegui listar canais no YouTube diretamente; baseei-me em guias, artigos e resultados de busca. Vale 15 min seus no YouTube para confirmar antes de gravar.)

**A lacuna que seu vídeo ocupa:** o brasileiro com mini índice e mini dólar, mostrado de ponta a ponta, **com os erros da IA à vista**. Os concorrentes ou ensinam prompt em texto, ou mostram robô em mercado americano.

## Os 3 pontos escolhidos (e por que esses)

| # | Uso | Por que entra | Risco que você precisa mostrar |
|---|---|---|---|
| 1 | **Transformar uma ideia de trade em teste (código) e auditar o teste** | É o que mais economiza horas, e é o que você já fez no vídeo 1 | A IA "esquece" custo, valor do ponto e rolagem; antecipação de sinal |
| 2 | **Analisar o seu diário de operações** | Responde "onde eu perco dinheiro?" com seu dado, sem achismo | Correlação não é causa; amostra pequena; dado enviesado |
| 3 | **Preparar o pré-mercado: calendário, notícias, cenários "se/então"** | Poupa 30 min por dia e reduz operar às cegas em dia de dado | A IA pode errar data/hora/número; não é previsão |

**O que ficou de fora de propósito:** "peça à IA o sinal de compra do dia". É o uso mais comum e o mais perigoso; entra como o **anti-exemplo** no bloco final.

## Mapa de tempo

| Tempo | Bloco |
|---|---|
| 0:00 | Gancho |
| 0:30 | Regra de ouro: a IA não opera, ela te dá velocidade |
| 2:00 | **Ponto 1:** ideia → código → auditoria (≈7 min, demo) |
| 9:30 | **Ponto 2:** diário de operações (≈5 min, demo) |
| 14:30 | **Ponto 3:** pré-mercado (≈4 min, demo) |
| 18:30 | O que NÃO fazer + onde a IA errou hoje |
| 20:00 | Fecho, CTA, aviso |

---

## 0:00 Gancho (sugestão)
> "Eu uso uma IA para testar ideias, revisar meus erros e me preparar para o pregão. E hoje vou te mostrar três usos ao vivo, **incluindo onde ela erra**, porque se ninguém te mostra isso você vai acabar confiando no número errado."

## 0:30 A regra de ouro (30 s de fala, fica na tela)
- **A IA não prevê o mercado. Ela acelera o seu trabalho e te questiona.**
- Peça **código ou conta**, nunca o resultado "de cabeça". Número sem código que rodou foi escrito, não calculado.
- Dê as regras em cinco linhas: entrada, saída, stop, custos e quando a ordem executa. O que você não disser, a IA preenche com a suposição mais conveniente.
- Você confere. Sempre.

---

## 2:00 PONTO 1: Da ideia ao teste, e a auditoria do teste

**O que a IA faz bem:** transforma uma regra escrita em código de backtest (Pine Script, Python) em minutos, e depois critica o próprio código.

### Demo (ao vivo)
1. **Você escreve a ideia em português**, de forma crua. Exemplo (é o VWAP do vídeo de terça):
   > "No mini dólar, em gráfico de 5 min, entre 10h e 16h40: compro quando o candle fecha abaixo da banda inferior do VWAP de 2 desvios; vendo quando fecha acima da superior. Alvo no VWAP, stop de 1,5 ATR. Zero tudo às 17h30. Escreva em Pine Script v5."
2. O Claude devolve o código. **Cole no TradingView e rode** (mostre o gráfico).
3. **Agora a auditoria.** Cole este prompt:
   > "Revise o código que você escreveu. Responda: (1) em qual candle cada ordem é executada? (2) qual custo por operação está embutido? (3) qual é o valor de cada ponto no WDO? (4) que erros de antecipação (look-ahead) podem existir? (5) o contrato contínuo tem problema de rolagem? Mostre as linhas do código que respondem cada item."
4. **Mostre o que ele pegou e o que você precisa conferir.** Pontos reais deste trabalho para citar (aconteceram nos testes do vídeo 1):
   - **Custo zero por padrão.** O código sai sem comissão nem derrapagem. Sem a auditoria, o resultado "bruto" parece real.
   - **Valor do ponto.** Se você não disser, a IA assume e pode errar: no WDO o ponto vale R$ 10; no WIN, R$ 0,20. Errar isso multiplica o resultado por 50.
   - **Contrato contínuo sem ajuste de rolagem** distorce dias de troca de vencimento.
   - **Amostra:** o plano do TradingView entrega ~4 meses de 5 min. A IA não tem como saber disso; você tem.

### Perguntas que você sempre faz (coloque na tela como lista)
1. Em qual candle a ordem é executada? (o ideal é o seguinte ao sinal)
2. Qual é o custo de cada operação, ida e volta? Se for zero, coloque.
3. Quais dados estão sendo usados e quem os escolheu?
4. Stop e alvo são checados dentro do candle (máxima e mínima) ou só no fechamento?
5. Quantas operações? (menos de 100 = não confie)

### Ponto de honestidade (fala)
> "O Claude escreveu o teste do vídeo de terça. Mas **quem decidiu** as regras, os horários e quando confiar no número fui eu. E eu só confiei depois de conferir cinco operações na mão contra o gráfico."

*Dica de edição:* mostre uma conferência manual (um trade da lista do TradingView contra o gráfico). É a imagem que ensina o hábito.

---

## 9:30 PONTO 2: Auditar o seu próprio diário de operações

**O que a IA faz bem:** olha centenas de operações de uma vez e acha padrão que você não vê.

### Preparação (30 s de fala)
- Exporte do home broker/plataforma o histórico (CSV) com: data, hora, ativo, lado, resultado, e **uma coluna "setup"** que você preenche (tipo de entrada).
- **Histórico completo**: ganhos **e** perdas. Só mandar os melhores trades vicia a análise.
- Limpe: tire ordens canceladas e operações de simulador.
- Anonimize: não envie dado pessoal.

### Demo (ao vivo, arquivo de exemplo)
> *Use um CSV de exemplo (ou o seu, com valores borrados). **Não** mostre conta real sem querer.*
1. Anexe o CSV e peça:
   > "Tenho N operações no WIN e WDO (anexo). Calcule: win rate, payoff (ganho médio / perda média), resultado por faixa de horário (9–10h, 10–12h, 12–14h, 14–17h), resultado por setup, e os 10 piores trades. Mostre as contas e o código que usou."
2. **O que mostrar na resposta:** tabela por horário e por setup, e os piores trades.
3. **Segunda pergunta, a mais importante:**
   > "Desafie a conclusão. Com esse número de operações, a diferença entre as faixas de horário é estatisticamente relevante ou pode ser sorte? Qual amostra mínima eu precisaria?"
4. **Terceira, risco e disciplina:**
   > "Em quais dias eu operei mais de X vezes ou perdi mais de Y? O que aconteceu na operação seguinte a uma perda? Há sinal de overtrading ou de operar para recuperar?"

### O que a IA pode e não pode te dizer (fala)
- **Pode:** "você perde dinheiro depois das 14h" e "sua perda média é três vezes seu ganho médio".
- **Não pode:** dizer **por que**. Hora é correlação, não causa: pode ser cansaço, pode ser menos volatilidade, pode ser sorte.
- **O que fazer:** transformar o achado em **regra testada à frente**. Por exemplo, "nas próximas 50 operações não opero depois das 14h" e comparar depois com 100–200 operações novas.
- **Erro comum a mostrar:** se você pergunta "meu setup é bom, certo?" esperando confirmação, a IA tende a concordar. Peça que **discorde**.

---

## 14:30 PONTO 3: Pré-mercado, o resumo do dia que não te deixa operar às cegas

**O que a IA faz bem:** resume muito texto (calendário, notícias, atas) e organiza em "se acontecer X, então atenção a Y".

### Demo (ao vivo)
1. Mostre o **calendário do dia** (fonte: TradingView ou site de calendário econômico) e peça:
   > "Hoje é [data]. Estes são os eventos (cole a lista ou o link). Para cada um: horário de Brasília, país, importância, e por que importa para o mini dólar e o mini índice. Ordene por horário. Marque o que **eu preciso conferir** na fonte oficial."
2. Cole 2 ou 3 manchetes e peça:
   > "Resuma em 5 linhas o que mudou desde ontem para dólar, juros e petróleo. Separe fato de interpretação. Diga o que você não sabe."
3. Peça os **cenários condicionais** (não previsão):
   > "Monte um quadro: se o dado sair acima da expectativa, o que costuma acontecer com DXY e dólar/real? Se sair abaixo? Diga que isso é padrão histórico, não garantia."
4. **Conferência (mostre!):** abra a fonte oficial e confira **horário e número** de um evento. Mostre que a IA pode errar fuso, data e valor.

### Fala-chave
> "Eu uso a IA para **não esquecer** o que vem no dia e entender o contexto. A decisão de operar ou não operar continua na minha mão. E o horário do dado eu confirmo sempre na fonte."

### Cuidado que você fala em voz alta
- A IA **não tem acesso a preço em tempo real** a não ser que você conecte uma ferramenta. Se ela te der "o dólar está em tal valor", pergunte de onde veio. Sem fonte, ignore.
- Fed, Copom, payroll, CPI, IPCA: **sempre** confirmar data e hora na fonte oficial.

---

## 18:30 O que NÃO fazer, e onde a IA errou hoje

### O anti-exemplo (3 min, fala + tela)
- **"Qual o sinal de compra para amanhã?"** Mostre o Claude recusando/qualificando, ou mostre a resposta e explique por que ela não vale: sem base de dados, sem teste, sem custo. IA generativa foi feita para soar convincente, não para estar certa sobre o futuro.
- **Seguir o resultado de backtest da IA sem rodar o código.**
- **Mandar só os trades vencedores** para "achar o padrão".
- **Usar a IA para validar o que você já quer acreditar.**
- **Colocar dinheiro por causa de um número que a IA te deu sem fonte.**

### "Onde a IA errou hoje" (segmento fixo do canal)
Mostre **um erro real** que apareceu na gravação (valor do ponto, uma data, uma conta). É o segmento que constrói confiança. **Não encene**: se não houve erro, diga "hoje não achei erro, mas a conferência levou X minutos".

## 20:00 Fecho
> "Resumo: use a IA para **testar** ideias, **auditar** seus erros e **preparar** o dia. Não use para adivinhar o amanhã. Nos próximos vídeos eu mostro mais fluxos assim, com erros incluídos. Se você quiser o roteiro dos meus prompts, comenta 'prompts'."

**CTA:** convite para inscrição + pergunta ao chat. **Parceiro: nenhum neste vídeo** (sugestão; se quiser, BFR, nunca os dois). A palavra "prompts" no comentário só é útil se você de fato entregar o material; se não, tire.

**Aviso falado e escrito:** "Conteúdo educacional. IA pode errar. Confira dados e horários nas fontes oficiais. Não é recomendação de investimento."

## Prompts prontos para a gravação (copie e cole)
1. **Auditoria de backtest:** "Revise este código. Em qual candle cada ordem é executada? Qual custo está embutido? Qual o valor de cada ponto? Há antecipação de sinal? O stop e o alvo são checados na máxima/mínima? Mostre as linhas."
2. **Estatística do diário:** "Tenho N operações (CSV anexo). Calcule win rate, payoff, expectativa, resultado por horário, por setup e os 10 piores. Mostre o código. Depois diga se a diferença entre horários é relevante estatisticamente."
3. **Desafio:** "Discorde de mim. Se meu setup X está perdendo, o que os dados mostram? O que eu estou deixando de ver?"
4. **Pré-mercado:** "Hoje é [data]. Eventos: [lista]. Horário de Brasília, importância, impacto no WDO/WIN. Marque o que preciso conferir na fonte oficial. Separe fato de interpretação."
5. **Cenários:** "Se o dado vier acima/abaixo, o que costuma ocorrer com DXY e dólar/real? Isso é padrão histórico. Diga a incerteza."

## Checklist de gravação
- [ ] Claude aberto no tema do canal, sem nenhuma informação pessoal visível (conta, saldo, e-mail).
- [ ] CSV de exemplo pronto (pode ser fictício; avisar "dados de exemplo").
- [ ] Código do VWAP (do vídeo de terça) pronto para colar.
- [ ] Calendário do dia aberto em fonte oficial para conferir.
- [ ] 1 erro real do Claude capturado e mostrado.
- [ ] Aviso de risco na descrição.

## Pontos em aberto
- Confirmar no YouTube (15 min) a ausência de canal brasileiro com IA + WIN/WDO.
- Se você quiser o ponto 3 com notícias reais ao vivo, o Claude precisa de uma fonte ligada (calendário/notícias); sem isso, você cola o texto. Posso preparar o material do pré-mercado do dia da gravação.
- A cota diária do TradingView limita testes ao vivo; faça os backtests do vídeo **antes** e mostre o resultado, rodando só o que for rápido.

## Descrição do vídeo (rascunho)
Três usos de IA no day trade, ao vivo, com os erros incluídos: 1) transformar uma ideia em teste e auditar o código, 2) analisar seu diário de operações, 3) preparar o pré-mercado. Também: o que não fazer.
Conteúdo educacional. IA pode errar. Não é recomendação de investimento.
