# Canal Gabriel Fioravante: identidade visual do YouTube

Mesmo sistema do Instagram: gelo `#E9EEF1`, grafite `#0E1A24`, cobalto `#0A47F5`, cobalto claro `#6E95FF`. Títulos em Archivo 800 largura 125%, texto em Geist. Marca: **GF.** (monograma com ponto final, que é o "ponto" do preço e fecha a frase). Sem gradiente, sem sombra, sem ícone de gráfico genérico.

Arquivos prontos em `out/`, fontes editáveis em `src/` (HTML). Para gerar de novo: `node render.js`.

| Arquivo | Tamanho | Onde usar |
|---|---|---|
| `avatar.png` | 800×800 | Foto do canal (YouTube corta em círculo; a marca já cabe) |
| `banner.png` | 2560×1440 | Banner. Tudo importante está na área segura central de 1546×423 |
| `watermark.png` | 300×300 | Marca d'água dos vídeos (Studio > Personalização > Marca) |
| `logo-claro.png` / `logo-escuro.png` | 1600×480, transparente | Logo horizontal para fundo claro e escuro |
| `thumb-cobalt.png`, `thumb-ice.png`, `thumb-ink.png` | 1280×720 | Modelos de miniatura. Texto à esquerda, o seu rosto à direita |
| `abertura.png` | 1920×1080 | Cartela de abertura do vídeo |
| `tela-final.png` | 1920×1080 | Tela final: círculo = inscrição, dois retângulos = vídeos. Posicione os elementos do YouTube sobre eles |
| `terco-inferior.png` | 1920×1080, transparente | Seu nome na tela, em cima do vídeo |
| `shorts-capa.png` | 1080×1920 | Capa de Shorts |

## Regras de miniatura
- Máximo de 3 elementos: 1 número ou palavra grande, 1 frase curta (até 5 palavras), seu rosto. Sem prints de gráfico cheio de números.
- Uma cor de fundo por série: cobalto para tema geral, gelo para tutorial, grafite para trading ao vivo e IA. Troque o texto; mantenha posição e fonte.
- Texto legível no celular: se não lê com a miniatura do tamanho de um selo, corte palavras.

## Texto do canal (cole em Personalização > Informações básicas)

**Nome:** Gabriel Fioravante

**Handle sugerido:** @gabrielfioravante (confira se está livre; o do Instagram é @gabriel.fioravante)

**Descrição:**
Economia, geopolítica, cripto, trading e inteligência artificial aplicada ao mercado financeiro, com processo e prática. Sou trader e professor. Aqui eu mostro como eu testo ideias, como leio o mercado e como uso IA para trabalhar melhor.

Vídeos novos toda semana. Playlists: Economia e geopolítica · Cripto · Trading · IA no mercado.

Instagram: @gabriel.fioravante

Conteúdo educacional, sem recomendação de investimento. Operar contratos futuros, forex e criptoativos envolve risco de perdas, inclusive acima do capital investido. Resultados passados não garantem resultados futuros.

**Palavras-chave do canal:** trading, day trade, mini dólar, mini índice, forex, bitcoin, cripto, economia, geopolítica, inteligência artificial, backtest, mercado financeiro

> Atenção: se for citar Tickmill ou BFR em vídeo ou na descrição, valem as mesmas regras do Instagram: um parceiro por vídeo, dado da Tickmill "segundo a Tickmill", aviso de risco na descrição.

## Quatro playlists (os quatro pilares)
1. **Economia e geopolítica:** o que move o dólar, o juro, o petróleo e a bolsa, e como guerras, eleições e decisões de bancos centrais chegam ao preço, em linguagem de operador.
2. **Cripto:** Bitcoin e o resto, com método.
3. **Trading:** processo, backtest, risco e rotina.
4. **IA no mercado:** como usar IA para pesquisar, testar e organizar o trabalho.

## Padrão de título
`[Número ou verbo] + [mercado/ferramenta] + [resultado ou pergunta]`. Exemplos: "4 sistemas de backtest no mini dólar: o que sobrou", "Como eu uso IA para testar uma ideia de trade em 20 minutos".

## Marca com foto (18/12/2026)
Avatar, logos claro/escuro e banner agora usam a foto de perfil do Gabriel com a faixa "GF." (classe `.pm` em `src/base.css`).
- Foto-fonte: `src/assets/gabriel-1200.png` (fica fora do git, `.gitignore`), recorte da foto original em alta resolução enviada pelo Gabriel em 18/12/2026. Para trocar a foto, substituir esse arquivo e rodar `node render.js`.
- Thumbnails (cobalt, ice, ink): foto à direita (520 px, recorte `src/assets/gabriel-thumb.png`, fora do git), número + frase à esquerda. Texto de exemplo: "5 sistemas no mini dólar".
- Watermark, abertura, tela final, terço inferior e shorts seguem com o monograma "GF." (leitura em tamanho pequeno).
