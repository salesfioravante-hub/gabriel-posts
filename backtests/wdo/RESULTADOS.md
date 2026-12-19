# Backtests do mini dólar (WDO), 18/12/2026, gráfico de 5 minutos, sem custos

**Dados:** TradingView, `BMFBOVESPA:WDO1!` (contínuo, sem ajuste de rolagem), **5 minutos**, de 10/08/2026 a 18/12/2026 (≈4 meses; é o máximo de 5 min que o plano do TradingView entrega). 1 contrato, zerado até 17h30. **Sem custos** (corretagem, taxas e derrapagem entram depois, no vídeo). Resultado = **bruto, antes dos custos**.

| # | Sistema | Operações | Acerto | Fator de lucro | Resultado bruto | Pior queda |
|---|---|---|---|---|---|---|
| 1 | Rompimento da faixa de abertura (9h–9h30) | 89 | 42,7% | 0,82 | −R$ 1.805 | R$ 3.585 |
| 2 | Pullback na média (EMA 21/50) | 229 | 36,2% | 0,85 | −R$ 2.045 | R$ 3.445 |
| 3 | **Reversão no desvio do VWAP (2 desvios)** | 206 | 49,5% | **1,37** | **+R$ 3.510** | **R$ 1.065** |
| 4 | Retorno do gap (≥ 0,15%) | 49 | 44,9% | 0,68 | −R$ 1.530 | R$ 2.045 |
| 5 | Pivot Point (reversão em S1/R1, alvo no pivô) | 66 | 53,0% | 0,87 | −R$ 820 | R$ 2.870 |

**VWAP por lado:** comprado +R$ 1.160 (fator 1,27); vendido +R$ 2.350 (fator 1,45).

## Verificação cruzada (gráfico de 15 min, 03/11/2025 a 18/12/2026, ≈13 meses, sem custos)
- VWAP: +R$ 3.935, fator 1,18, 397 operações. Segue positivo com amostra maior, mas o fator cai.
- Pullback: +R$ 1.645, fator 1,08. Positivo em 15 min, negativo em 5 min: o resultado muda com o tempo gráfico.

## Leitura (honesta)
- **Só o VWAP ficou positivo**, nos dois tempos gráficos, nos dois lados e com a menor queda. ORB, pullback, gap e Pivot ficaram negativos em 5 minutos.
- **4 meses é amostra pequena.** O VWAP precisa de mais dados antes de qualquer promessa. O fator 1,37 é do período, não é garantia.
- **O resultado é bruto.** No teste anterior (15 min), custos de R$ 1 por lado + 1 tick tiraram quase todo o lucro do VWAP. Ao inserir os custos no vídeo, o resultado muda muito: mostre isso.
- Parâmetros escolhidos por mim, sem otimização (EMA 21/50, 2 desvios, stop 1,5 ATR, alvos fixos). Não otimizar até achar um que funcione: isso é ajuste excessivo.
- Contínuo sem ajuste de rolagem: dias de troca de vencimento podem distorcer.
- Backtest não prova resultado futuro.

Códigos Pine nesta pasta (`s1` a `s5`), já com custo zerado. Cole no TradingView, escolha `BMFBOVESPA:WDO1!` em 5 minutos e ajuste Propriedades > Comissão/derrapagem para mostrar os custos.

---

# Mini índice (WIN), 5 minutos, sem custos, 10/08/2026 a 18/12/2026

Mesmos sistemas e parâmetros, com os limiares em pontos escalados (faixa mínima da abertura 90 pontos; distância mínima do pivô 150 pontos). 1 contrato (R$ 0,20 por ponto). Códigos em `backtests/win/`.

| # | Sistema | Operações | Acerto | Fator de lucro | Resultado bruto | Pior queda |
|---|---|---|---|---|---|---|
| 1 | Rompimento da faixa de abertura | 89 | 43,8% | 0,83 | −R$ 1.907 | R$ 4.772 |
| 2 | Pullback na média | 259 | 34,7% | 0,87 | −R$ 2.215 | R$ 4.130 |
| 3 | **Reversão no desvio do VWAP** | 261 | 47,1% | **1,15** | **+R$ 2.359** | R$ 1.884 |
| 4 | Retorno do gap (≥ 0,15%) | 68 | 48,5% | 1,20 | +R$ 1.092 | R$ 2.963 |
| 5 | Pivot Point | 79 | 49,4% | 1,25 | +R$ 1.638 | R$ 2.485 |

- **Gap no WIN (rodado em 19/12/2026):** 68 operações, fator 1,20, **+R$ 1.092** antes dos custos, queda R$ 2.963. Comprado +R$ 1.567 (31 operações, fator 1,99); vendido −R$ 475 (37 operações, fator 0,88). Ao contrário do dólar (−R$ 1.530), o gap ficou positivo no índice, mas o ganho vem só das compras de gap de baixa, a amostra é pequena (68) e o período teve o índice em queda. Tratar como hipótese. Sem filtro de dia de rolagem (o WDO pula os dias 1 a 3; o WIN rola de dois em dois meses e não tem filtro equivalente no código), então gaps de troca de contrato podem ter entrado. O arquivo `backtests/win/s4-gap.pine` estava sem a linha de entrada e não compilava; foi corrigido antes desta rodada.
- **VWAP:** positivo nos dois lados (comprado +R$ 585, vendido +R$ 1.774). Fator menor que no dólar (1,15 contra 1,37).
- **Pivot Point:** positivo no WIN, negativo no WDO. Todo o ganho vem do **vendido** (+R$ 2.464, fator 1,89, 39 operações); o comprado perdeu R$ 826. Amostra pequena e limiar escolhido por mim. Tratar como hipótese, não como resultado.
- **ORB e pullback:** negativos também no WIN.
- O mesmo período (ago a dez/2026) tem o índice em queda (−R$ 1.089 comprando e segurando 1 contrato), o que pode favorecer o lado vendido nos testes.
