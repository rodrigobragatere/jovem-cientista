# Resultados — Programa Futuro Cientista (PFC)

Painel estático em **HTML, CSS e JavaScript** com **Bootstrap 5**, apresentando os resultados e indicadores do **Programa Futuro Cientista** (UFSCar), com base nos dados pesquisados em `userlist.pdf` (Banco de Tecnologias Sociais — Fundação Banco do Brasil).

O **cabeçalho**, o **rodapé** e a identidade visual (tons de verde institucional) estão incluídos neste repositório, em `img/brand/` e `css/styles.css`.

## Como visualizar

O site é **estático** (sem backend).

- **Opção simples:** abra `index.html` com duplo clique ou arraste para o navegador.
- **Recomendado:** sirva a pasta com um servidor local:

  ```bash
  cd "jovem cientista"
  npx --yes serve .
  ```

  Acesse o URL indicado (ex.: `http://localhost:3000`) e abra `index.html`.

É necessária **ligação à internet** na primeira visita para Bootstrap, Bootstrap Icons, Google Fonts e Chart.js (CDNs).

## Estrutura de pastas

```
jovem cientista/
├── README.md
├── index.html              # Página principal de resultados
├── css/
│   ├── styles.css          # Estilos base (layout, cabeçalho, rodapé, cartões)
│   └── pfc.css             # Estilos específicos do PFC
├── js/
│   ├── pfc-data.js         # Dados estruturados (extraídos do PDF)
│   └── app.js              # Gráficos, filtros e tabela de unidades
├── img/brand/
│   ├── cabecalho.png       # Banner do cabeçalho
│   ├── logoNovoPng.png     # Logo do rodapé
│   └── ufscar-logo.png     # Símbolo UFSCar no card do programa
└── data/
    └── userlist-extracted.txt   # Texto bruto extraído do PDF (referência)
```

## Conteúdo da página

| Seção | Descrição |
|-------|-----------|
| **Indicadores** | Municípios, estudantes, anos de formação, verbas arrecadadas |
| **Resumo e certificações** | Texto do programa, INPI, FBB, World's Children's Prize |
| **Ações estratégicas** | Escolas Científicas, EPFC, ENFC, Cursinho Talentos do Futuro |
| **Gráficos** | Publicações/reconhecimentos (barras) e parcerias municipais (rosquinha + lista) |
| **Resultados alcançados** | Impacto social, monitoramento e inclusão |
| **Locais de implantação** | Tabela pesquisável com filtro por município |

## Fonte dos dados

- Arquivo original: `../userlist.pdf` (cadastro da tecnologia social PFC).
- Dados processados em `js/pfc-data.js` — edite este ficheiro para atualizar números, municípios ou unidades sem alterar o HTML.

## Personalização

1. Substitua valores em `js/pfc-data.js` (`stats`, `municipalities`, `locations`, etc.).
2. Para alterar textos longos, edite as secções correspondentes em `index.html`.
3. Imagens institucionais: substitua ficheiros em `img/brand/` mantendo os mesmos nomes, ou atualize os `src` em `index.html`.

## Tecnologias

- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Chart.js 4.4](https://www.chartjs.org/)

## Licença e créditos

Layout e rodapé © 2026 Rodrigo Braga ([rodrigobragatere.com](https://rodrigobragatere.com)). Conteúdo programático do PFC conforme cadastro UFSCar / Fundação Banco do Brasil.
