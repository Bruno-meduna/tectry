# Folder comercial — Fundição Tecjato

Peça impressa de 8 páginas A4 para a venda de fundidos (série, peça sob desenho e
reposição), seguindo a marca do site: Lexend + Montserrat, azul institucional
`#014076`, azul digital `#0057ff`, hachura diagonal e corte diagonal — os mesmos
tokens de [`app/globals.css`](../../app/globals.css).

| Arquivo | O que é |
| --- | --- |
| `folder-fundicao.html` | Fonte editável. Abrir no Chrome. |
| `tecjato-fundicao-folder.pdf` | PDF gerado a partir do HTML (o que vai para a gráfica). |
| `fontes/` | Lexend e Montserrat em woff2, embutidas para o arquivo não depender de internet. |

As fotos vêm de `public/fotos/` por caminho relativo — mover a pasta quebra as imagens.

## Imprimir / gerar o PDF

Chrome → **Imprimir** → Destino *Salvar como PDF* → Papel **A4** → Margens
**Nenhuma** → marcar **Gráficos de segundo plano**.

Pela linha de comando, o mesmo resultado:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf="print/folder-fundicao/tecjato-fundicao-folder.pdf" "file://$PWD/print/folder-fundicao/folder-fundicao.html"
```

Impressão: 4 folhas A4 frente e verso, grampeado ou dobrado ao meio em caderno A5.
Para gráfica, pedir couché fosco 150 g (miolo) ou 170 g se for folha solta.

## Estrutura (e por quê)

Segue o padrão de *capability brochure* que as fundições e a indústria química usam:
abertura institucional curta, processo, ficha de dados, tabela de materiais, portfólio,
qualidade e, no fim, instrução objetiva do que enviar para cotar.

| Pág. | Conteúdo | Função na venda |
| --- | --- | --- |
| 1 | Capa | Diz em 6 palavras o que vendemos |
| 2 | Por que a nossa fundição | Argumento relacional: a fundição nasceu de uma exigência interna |
| 3 | Processo em 8 etapas | Mostra domínio técnico ao engenheiro |
| 4 | Ficha de capacidades | O que o comprador usa para qualificar fornecedor |
| 5 | Ligas | Onde a conversa técnica começa de verdade |
| 6 | Portfólio | Prova de que já fazemos aquilo |
| 7 | Qualidade e tecnologia | Tira o risco da decisão (qualidade, rastreabilidade) |
| 8 | Como cotar + visita | Próximo passo concreto, não "entre em contato" |

## Dados a levantar antes de imprimir

Tudo que está **destacado em amarelo** no documento é dado que a fundição precisa
confirmar. Nada foi inventado. Checklist para levar à reunião:

**Planta e capacidade (pág. 2 e 4)**
- [ ] Capacidade de fusão — t/mês e kg/h
- [ ] Faixa de peso por peça — mínimo e máximo
- [ ] Fornos — tipo, quantidade e capacidade em kg
- [ ] Processo de moldagem — areia verde, no-bake, shell ou combinação
- [ ] Dimensão máxima de molde/caixa
- [ ] Macharia — processo e peso máximo de macho
- [ ] Capacidade útil do forno de tratamento térmico
- [ ] Usinagem — interna ou parceiro homologado, e quais operações
- [ ] Lote mínimo, prazo de amostra e prazo de série
- [ ] Modelação — interna ou terceirizada, material do modelo e prazo

**Metalurgia (pág. 5)**
- [ ] Quais famílias de liga estão **de fato** em produção hoje
- [ ] Designação/norma de cada uma (ABNT, ASTM, DIN, SAE)
- [ ] Dureza típica entregue (HB ou HRC)

**Qualidade (pág. 7)**
- [ ] Espectrômetro próprio ou laboratório parceiro
- [ ] Ensaios mecânicos — internos ou externos
- [ ] Ensaios não destrutivos disponíveis (LP, ultrassom, raio X)
- [ ] Inspeção visual de 100% — confirmar se é prática real
- [ ] Prazo de arquivamento dos registros e política de certificado por lote
- [ ] Quais das quatro tecnologias da caixa azul já estão em operação — **apagar as que não estão**

**Comercial (pág. 8)**
- [ ] Prazo de resposta a uma cotação
- [ ] Nome, cargo e celular do contato dedicado a fundidos
- [ ] Revisão e mês/ano no rodapé

## O que melhoraria a próxima versão

- **Fotos em alta da fundição**: vazamento com metal correndo, forno, macharia e um
  close de peça acabada. A foto de conjunto da pág. 6 (`Peças_2.avif`, 911 px) está no
  limite para impressão — a 180 mm de largura dá ~128 dpi, contra os 300 dpi ideais.
- **Um caso real**: peça, problema do cliente, liga escolhida, ganho medido em vida útil.
  É o item que mais pesa numa venda relacional e é o único que a concorrência não copia.
- **Versão em inglês**, para exportação — a estrutura já está pronta para traduzir.
- **QR code** na pág. 8 apontando para o WhatsApp comercial.

Antes de mandar para a gráfica: apagar a div `.tarja-rascunho` da capa e conferir que
não sobrou nenhum campo amarelo.
