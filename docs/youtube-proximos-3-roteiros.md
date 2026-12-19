# Próximos 3 vídeos (semana 28/12 a 03/01): ideias e esqueleto

Criado em 19/12/2026. Rascunho: **confirmar no domingo (27/12)**, quando a notícia da semana pode trocar o vídeo de Economia. Ajustes ao rascunho anterior do calendário, com o motivo:
- "IA para resumir a agenda macro" **saiu**: já é o ponto 3 do vídeo 3. Repetir queima o tema.
- "O que olhar em 2027" **saiu**: o vídeo 2 já cobre. Trocado por algo prático, com gancho de data (1º de janeiro).
- Enquadramento: o que prova o método fica em tela; avisos concentrados em um slide e no aviso final (padrão do vídeo 1).

---

## 4. TRADING · ter 29/12
**Título:** "Mini índice: 3 dos 5 sistemas fecharam no azul. O VWAP repete?"
(alternativas: "Os mesmos 5 sistemas no mini índice" · "Dólar x índice: o mesmo sistema funciona nos dois?")

**Por que este:** os 5 testes já estão rodados (`backtests/wdo/RESULTADOS.md`, seção WIN). Custo de produção baixo, continuidade direta do vídeo 1, e um número forte para a abertura.

**Dados prontos (WIN, 5 min, 10/08–18/12/2026, 1 contrato R$ 0,20/ponto, bruto):** VWAP +R$ 2.359 (fator 1,15) · Pivot +R$ 1.638 · Gap +R$ 1.092 · ORB −R$ 1.907 · Pullback −R$ 2.215.

**Gancho (seu):** "Cinco sistemas, outro ativo. Três fecharam positivos. Dois deles perdiam no dólar."

**Estrutura (~15 min):**
1. 0:00 Gancho + resumo de 30 s do vídeo 1 (quem não viu entende).
2. 0:45 O que muda no WIN: R$ 0,20 por ponto, horário, volatilidade, rolagem de 2 em 2 meses.
3. 2:00 Os 5 resultados, um a um, com a tela do TradingView (reuse o formato do deck do vídeo 1).
4. 9:00 **Slide-herói:** tabela WDO x WIN lado a lado.
5. 11:00 VWAP no WIN: comprado +R$ 585, vendido +R$ 1.774; o que se repete e o que muda.
6. 13:00 Próximo teste: "em que horário cada sistema funciona" (gancho para a série).
7. 14:00 Custos (suas palavras) · CTA BFR · aviso de risco.

**Honestidade mínima (uma frase, no slide do Pivot e do Gap):** o período teve o índice em queda (−R$ 1.089 comprado e segurando), e o ganho do Pivot vem só das vendas (+R$ 2.464; compras −R$ 826); o do Gap, só das compras. Sem essa frase o espectador conclui que "Pivot funciona", e os dados não sustentam isso. Pode ser dita em 10 segundos.
**Pendente:** prints reais do TradingView; criar deck `v4` (posso gerar). Custos: sua fala.
**CTA:** BFR (B3). Sem Tickmill.

---

## 5. ECONOMIA & POLÍTICA · qua 30/12
**Título:** "O que muda em 1º de janeiro de 2027 no seu bolso: LCI, LCA, imposto e salário"
(alternativas: "2027 começa com imposto novo: o que fazer com sua renda fixa" · "5 mudanças que entram em vigor em janeiro")

**Por que este:** tem data (1/1), é prático, atende o investidor de renda fixa (ponte natural para a BFR) e não repete o vídeo 2, que foi macro. Plano B: "2026 em 5 gráficos" (dados já levantados em `docs/youtube-dados-economia-2026.md`).

**Gancho (seu):** "A partir de 1º de janeiro, LCI e LCA novas deixam de ser isentas. Veja o que isso muda e quem não precisa se preocupar."

**Estrutura (~14 min):**
1. LCI, LCA, CRI, CRA, LIG: IR de 5% na fonte para o que for emitido a partir de 1/1/2027; o que foi emitido até 31/12/2026 mantém a isenção. **Exemplo numérico simples** (R$ 100 de rendimento → R$ 5 de IR), marcado como exemplo.
2. Reforma tributária: começa em 1/1 (STF manteve, 7 a 3); CBS substitui PIS/Cofins; transição até 2033. Explicar só o que muda no consumo, sem projeção de preço.
3. Salário mínimo R$ 1.743 (decreto pendente) e o que ele move (benefícios).
4. Escala 5x2: 42 h agora, 40 h em 16/12/2027.
5. Imposto Seletivo (2/2) e Trabuco na Fazenda (janeiro).
6. Checklist do espectador: "o que conferir na sua carteira antes de 31/12" (data de emissão do título!). Não é recomendação de investimento.

**A conferir antes de gravar:** lista exata de produtos da Lei 15.588 (FIIs/Fiagros: **não** afirmar); regra de transição de títulos já emitidos e de reinvestimento; decreto do salário mínimo; se o Orçamento foi sancionado. Tudo com fonte e data na tela.
**Cuidado de compliance:** não comparar rentabilidade de produtos nem sugerir "migre para X". Só explicar a regra e a data.
**CTA:** BFR (renda fixa/assessoria XP). Validar o texto com a compliance.

---

## 6. IA PARA O TRADING · sáb 02/01
**Título:** "Montei meu plano de trading de 2027 com IA: regras, risco e diário"
(alternativas: "Plano de trading 2027 em 30 minutos, com IA" · "A IA fez minha calculadora de risco")

**Por que este:** gancho de virada de ano (pico de interesse em "plano"), tela gravada, e **gera uma isca digital**: o modelo do plano (planilha/PDF) vira captura de contatos para os seus lançamentos. Não repete o vídeo 3 (aquele é backtest, diário e pré-mercado; este é plano e risco).

**Gancho (seu):** "Em 30 minutos eu saio com regras de risco, um diário e uma meta de processo para 2027, tudo escrito com a IA. E mostro onde ela exagera."

**Estrutura (tela, ~18 min):**
1. Meta de **processo**, não de reais: quantas operações, qual setup, quando parar. (Prompt: "me faça perguntas até a regra ficar testável".)
2. Regras de risco: perda máxima por dia/semana, risco por operação, tamanho de posição. A IA gera a **calculadora de risco** (planilha ou HTML) ao vivo; você confere uma conta na mão.
3. Diário: reaproveitar o modelo de CSV do vídeo 3, com os campos novos (setup, horário, emoção, seguiu o plano?).
4. Revisão: calendário de revisão (mensal/trimestral) e o prompt de revisão com "desafie minha conclusão".
5. Onde a IA exagera (ex.: metas de retorno irreais, regras sem base): mostrar um exemplo real da gravação.
6. Entrega: "o modelo está na descrição" (isca digital).

**Pendente (posso produzir):** modelo do plano (planilha) e a calculadora de risco, ambos com "dados de exemplo". **Cuidado:** não prometer resultado; plano reduz erro, não garante lucro.
**CTA:** a seu critério (Tickmill se a calculadora usar forex/CFD; senão sem parceiro). Um parceiro só.

---

## Shorts do vídeo 2 (para esta semana, gravados no mesmo dia)
1. "Em 1º de janeiro LCI/LCA nova paga 5% de IR" (30 s; **só depois de conferir a lista de produtos**).
2. "A IFI diz que o ajuste não basta: 21,6 x 42,7 bilhões" (30 s; slide IFI).
3. "Dólar no fim de 2027: de R$ 5,30 a R$ 6,00, por quê" (30 s; slide de projeções).
