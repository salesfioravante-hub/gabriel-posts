# Briefing de design: carrossel "Como ler uma cotação: forex e B3"

Documento para passar a outra IA (ou a um designer). Tudo que ela precisa para reproduzir ou continuar o carrossel no padrão do perfil @gabriel.fioravante. Os 10 slides prontos estão na pasta `e3/` do repositório (`e3-01.jpg` a `e3-10.jpg`), e a legenda em `e3/legenda.txt`.

## 1. Contexto

- **Perfil:** @gabriel.fioravante. Trader e professor de cripto, forex e macro. A marca é "macro medida": todo conteúdo parte de um dado real, com fonte e limite declarados.
- **Objetivo do post:** educar o iniciante e, ao mesmo tempo, mostrar que o criador domina forex (Tickmill) e B3 (mini índice e mini dólar, via BFR/XP). Formato: carrossel educativo, "salve este post".
- **Leitor:** quem já abre o gráfico e quer entender o que cada número da cotação quer dizer, no forex e na B3.
- **Voz:** português do Brasil, direta, frases curtas, caixa de sentença. O título afirma o achado, o resto prova. Sem "segredo", "infalível", "sempre", "nunca". Sigla com tradução na primeira menção.
- **Formato:** 1080×1350 px (4:5), 10 slides, exportados em JPEG.

## 2. Sistema visual (v2, aprovado em 19/11/2026)

Referência completa no repositório da marca: `ds/project/README.md` e `ds/project/tokens.json`.

### Cores

| Token | Hex | Uso |
| --- | --- | --- |
| ice / ground | `#E9EEF1` | Fundo da maioria dos slides. Texto sobre cobalto e sobre grafite. |
| ink / text | `#0E1A24` | Texto principal. Fundo do slide de contraste (um por carrossel). |
| cobalt | `#0A47F5` | Marca. Fundo de capa e de CTA, ativo em foco, siglas e números de destaque. |
| cobalt-light | `#6E95FF` | Cobalto legível sobre grafite. |
| muted | `#5B6B78` | Número de página, fonte, texto de apoio. |
| rule | `#C3CCD3` | Filetes de 2 px entre blocos. Única estrutura visual além do texto. |

### Tipografia (Google Fonts)

- **Archivo**, peso 800, `font-stretch: 125%`, tracking −0,02em: títulos e números grandes. Título da capa ~92 px, títulos internos ~64 px, números-imagem até 230–250 px.
- **Geist**: todo o resto (subtítulos 34–36 px, texto de linha 30–36 px, rodapé 26 px). Algarismos tabulares onde há número.
- Nenhum texto abaixo de 26 px.

### Regras de composição

- Cabeçalho de todo slide: "Gabriel Fioravante" em Archivo à esquerda, "n / 10" em muted à direita. Rodapé: `@gabriel.fioravante` à esquerda, fonte ou nota do dado à direita.
- Margens: 80 px em cima, 72 px nas laterais e embaixo.
- Cantos retos. **Sem cartões, sem sombra, sem brilho, sem grade decorativa, sem ícones, sem emoji.**
- Um destaque (cobalto) por slide. Cobalto no fundo da capa e do CTA; grafite em um slide de contraste.
- Quebras de linha de título manuais, até 4 linhas na capa e 2 nos slides internos.
- Descartado e proibido: preto com ciano neon, caixa alta espaçada, prefixo `//`, fonte mono, palavra colorida no meio do título, seta `→`, numeração em conteúdo que não é sequência, gráfico inventado.

## 3. Tipos de slide usados

| Tipo | Fundo | Estrutura |
| --- | --- | --- |
| `cover` | cobalto | Título em 3 a 4 linhas, subtítulo, número grande (imagem) com legenda de uma linha. |
| `gloss` | gelo | Título de 2 linhas, filete, 3 linhas de glossário: chave grande em cobalto (Archivo) à esquerda; à direita um rótulo em semibold e a explicação em muted. Filete de 2 px entre linhas. |
| `facts` | gelo | Título, 3 linhas com nome + detalhe em muted à esquerda e valor grande em Archivo à direita, nota curta abaixo. |
| `calc` | gelo | Título, gráfico real de candles com entrada/alvo/stop, tabela de 4 linhas (rótulo em muted, valor em Geist). |
| `contrast` | grafite | Dois blocos, cada um com legenda, número enorme em Archivo (ice) e frase curta. |
| `method` | gelo | Tabela "De onde vêm os números": rótulo em muted, texto à direita. |
| `cta` | cobalto | Frase de ação em 3 linhas, sub, aviso de risco e fonte no pé. |

## 4. Conteúdo, slide a slide (textos exatos)

Datas das cotações: EUR/USD de 02/12/2026; **WDO e WIN de 19/11/2026, pendentes de atualização** (ver seção 6).

**1. Capa (`cover`)**
- Título: "Forex e B3:" / "como ler" / "uma cotação."
- Sub: "O EUR/USD e o mini dólar mostram o mesmo preço de formas diferentes. Veja as duas leituras."
- Número grande: **1,08381**
- Legenda do número: "EUR/USD, em dólares por euro. No mini dólar da B3, o preço é 5.933,5, em reais por US$ 1.000."
- Rodapé direito: "Fonte: TradingView"

**2. Forex: lendo o EUR/USD (`gloss`)**
- Título: "Forex: lendo" / "EUR/USD 1,08381."
- Linhas: **EUR** | moeda base | "É a moeda que você compra ou vende." · **USD** | moeda de cotação | "É a moeda em que o preço é expresso." · **1,08381** | o preço | "Quantos dólares valem 1 euro."
- Rodapé: "EUR/USD, 02/12/2026"

**3. B3: lendo WDO e WIN (`gloss`)**
- Título: "B3: lendo" / "WDO e WIN."
- Linhas: **WDO** | mini dólar | "Contrato futuro de US$ 10 mil, negociado na B3." · **5.933,5** | o preço do WDO | "Reais por US$ 1.000. É o mesmo que dizer que o dólar vale R$ 5,9335." · **WIN** | mini índice | "Contrato futuro do Ibovespa. O preço é em pontos: 167.595."
- Rodapé: "WDO e WIN, 19/11/2026"

**4. O menor movimento (`gloss`)**
- Título: "O menor movimento" / "de cada mercado."
- Linhas: **0,0001** | 1 pip no EUR/USD | "A quarta casa decimal. De 1,08381 para 1,08481 são 10 pips." · **0,5** | 1 tick no WDO | "De 5.933,5 para 5.934,0. É o menor passo do mini dólar." · **5** | 1 tick no WIN | "De 167.595 para 167.600. É o menor passo do mini índice."
- Rodapé: "Cotações: TradingView"

**5. Quanto vale o movimento (`facts`)**
- Título: "Quanto vale" / "esse movimento."
- Linhas: "EUR/USD, 1 lote" (100.000 unidades, por pip) → **US$ 10** · "WDO, 1 contrato" (US$ 10.000, por ponto) → **R$ 10** · "WIN, 1 contrato" (pontos do índice, por ponto) → **R$ 0,20**
- Nota: "No WDO, 1 tick (0,5 ponto) vale R$ 5. No WIN, 1 tick (5 pontos) vale R$ 1."
- Rodapé: "Corretoras e bolsa podem cobrar custos à parte"

**6. Uma operação, duas leituras (`calc`)**
- Título: "Uma operação," / "duas leituras."
- Gráfico: candles reais de 5 min do EUR/USD de 22/10/2026, com linhas de entrada 1,12316, alvo 1,12494 e stop 1,12138 (stop de 17,8 pips). Não inventar candles.
- Tabela: EUR/USD | "0,56 lote × 17,8 pips ≈ US$ 100" · WDO | "1 contrato × 10 pontos = R$ 100" · WIN | "1 contrato × 100 pontos = R$ 20" · Regra | "risco = pontos do stop × valor do ponto"
- Rodapé: "Stops dos exemplos: didáticos"

**7. Spread (`contrast`, fundo grafite)**
- Título: "O mesmo spread" / "pesa diferente."
- Bloco 1: "Forex: 1 pip de spread, stop de 17,8 pips" → **5,6%** "do risco do trade vai para o custo."
- Bloco 2: "Forex: 1 pip de spread, stop de 89,2 pips" → **1,1%** "do risco do trade vai para o custo."
- Rodapé: "Spread de 1 pip: exemplo hipotético"

**8. Vencimento (`gloss`)**
- Título: "Forex não vence." / "Futuro vence."
- Linhas: **EUR/USD** | sem vencimento | "O par de moedas à vista não tem data para acabar." · **WIN** | vence a cada 2 meses | "Nos meses pares, na quarta-feira mais próxima do dia 15." · **WDO** | vence todo mês | "No primeiro dia útil do mês do contrato."
- Rodapé: "Confira as datas do contrato na B3"

**9. Método (`method`)**
- Título: "De onde vêm" / "os números."
- Linhas: Cotações | "EUR/USD 1,08381 em 02/12/2026. WDO 5.933,5 e WIN 167.595 em 19/11/2026. TradingView." · Pip e tick | "Definições usuais do mercado e especificações dos contratos da B3." · Valor do ponto | "EUR/USD: US$ 10 por pip no lote padrão. WDO: R$ 10 por ponto. WIN: R$ 0,20 por ponto." · Exemplo | "Candles do EUR/USD de 22/10/2026. Os stops de WDO e WIN e o spread de 1 pip são hipotéticos."

**10. CTA (`cta`)**
- Título: "Leu a cotação?" / "Agora calcule" / "o risco."
- Sub: "Salve este post."
- Aviso no pé: "Conteúdo educacional, sem recomendação de investimento. Operar cripto e forex envolve risco de perda total do capital. Rentabilidade passada não garante resultado futuro."
- Rodapé direito: "Fonte: TradingView"

## 5. Legenda do post

Está em `e3/legenda.txt`. Resumo da estrutura: pergunta de abertura, 4 tópicos (forex, WDO, WIN, vencimento), fórmula do risco com os 3 exemplos, aviso de que stops e spread são hipotéticos, "Salve este post.", fonte com datas, aviso de risco de futuros ("perdas superiores ao valor investido") e hashtags `#forex #b3 #minidolar #miniindice #trading`.

## 6. Pendências e regras de dado

- **Atualizar WDO (5.933,5) e WIN (167.595):** são de 19/11/2026. Trocar pelas cotações do dia da postagem e refazer as datas dos slides 1, 3, 9 e da legenda. Se o preço do WDO mudar, o equivalente em reais por dólar (slide 3) muda junto (preço ÷ 1.000), e os exemplos de tick (slide 4) devem partir do novo preço.
- **Conferir as especificações dos contratos na B3** antes de publicar: R$ 10 por ponto no WDO (tick 0,5), R$ 0,20 por ponto no WIN (tick 5), vencimentos do slide 8. Foram escritas a partir das regras públicas da B3, sem consulta no dia.
- **CTA neutro** ("Salve este post"). O post mistura o público da Tickmill (forex) e o da BFR (B3), e a regra é nunca pôr os dois links no mesmo post. Opção: trocar por CTA da BFR.
- **Compliance:** aviso de risco no último slide; nada de print de lucro, promessa de retorno ou "viva de trade". Exemplos de stop e spread sempre rotulados como hipotéticos. Todo número do texto vem de cálculo ou de fonte citada, não de memória.
- **Publicação:** nunca publicar sem autorização explícita do Gabriel no chat, depois da apresentação do post.
