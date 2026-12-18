# Backtests do mini dólar (WDO), 18/12/2026

**Dados:** TradingView, `BMFBOVESPA:WDO1!` (contínuo, sem ajuste de rolagem), gráfico de 15 minutos, 03/11/2025 a 18/12/2026 (≈13 meses; o plano não permite histórico maior). 1 contrato, sempre zerado até 17h30. **Custos assumidos:** R$ 1,00 por contrato por lado + 1 tick (R$ 5) de derrapagem em ordens a mercado e de stop. Esses custos são suposição minha, não os da corretora do Gabriel: confirmar antes de publicar.

| # | Sistema | Operações | Acerto | Fator de lucro | Resultado | Pior queda |
|---|---|---|---|---|---|---|
| 1 | Rompimento da faixa de abertura (9h–9h30) | 271 | 42,8% | 0,76 | −R$ 6.528 | R$ 7.866 |
| 2 | Pullback na média (EMA 21/50) | 328 | 41,5% | 0,91 | −R$ 2.012 | R$ 4.840 |
| 3 | Reversão no desvio do VWAP (2 desvios) | 397 | 56,4% | 1,00 | +R$ 96 | R$ 4.265 |
| 4 | Retorno do gap (≥ 0,15%) | 143 | 46,9% | 0,90 | −R$ 1.281 | R$ 2.728 |
| 5 | Pivot Point (reversão em S1/R1, alvo no pivô) | 210 | 52,9% | 0,80 | −R$ 3.505 | R$ 5.893 |

**Sem custos (só VWAP e pullback, para medir o peso do custo):** VWAP +R$ 3.935 (fator 1,18); pullback +R$ 1.645 (fator 1,08).

## Leitura
- **Nenhum dos cinco sobrou depois dos custos.** O VWAP empata (R$ 96 em 397 operações, ou R$ 0,24 por operação).
- **O custo come o sistema:** no VWAP, o custo foi ≈R$ 3.840 e levou o resultado de +R$ 3.935 para +R$ 96. Sistema de muitas operações, com ganho pequeno por operação, não sobrevive ao custo.
- **Lado vendido ×comprado:** o VWAP e o gap vendidos ficaram positivos (VWAP +R$ 2.107, fator 1,17; gap +R$ 1.635, fator 1,26) e os comprados negativos. Com 13 meses e uma amostra pequena, isso pode ser só o comportamento do dólar no período. **Não é conclusão**; seria hipótese para testar fora da amostra.
- **Pivot Point:** reprovado nesta forma (reversão em S1/R1). Existem outros usos (rompimento, pivô como filtro de contexto) que não testei.

## Limites
- 13 meses é pouco. Uma sequência de mercado pode explicar tudo.
- Os parâmetros (EMA, desvio, limiares, alvos) foram escolhidos por mim, sem otimização. Otimizar para "achar um que funcione" aumentaria o risco de ajuste excessivo.
- Contínuo sem ajuste de rolagem: dias de troca de vencimento podem distorcer (filtrei só o gap).
- Backtest não prova resultado futuro.

Códigos Pine nesta pasta (`s1` a `s5`). Cada um pode ser colado no TradingView.
