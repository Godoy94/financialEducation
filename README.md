# Educação Financeira

[![CI](https://github.com/Godoy94/financialEducation/actions/workflows/ci.yml/badge.svg)](https://github.com/Godoy94/financialEducation/actions/workflows/ci.yml)

Calculadora que sugere um salário mensal a partir do custo fixo. O projeto nasceu como exercício de HTML, CSS e JavaScript e hoje existe em três versões, com a mesma conta, os mesmos textos de resultado e a mesma cara.

**Aplicação publicada:** https://financial-education-two.vercel.app (a versão React)

## O que a aplicação faz

A pessoa informa o nome e o custo fixo mensal. O salário sugerido é o custo multiplicado por três, em reais (`pt-BR`).

- Nome em branco, ou só com espaços, vira **Visitante**.
- Custo vazio entra como zero.
- Custo zero continua zero, e a tela não trata isso como erro.
- Texto que não é número também entra como zero, e a tela avisa isso.
- Número negativo é aceito e multiplicado por três.
- Os campos aceitam `2500`, `2500.50` e o formato brasileiro `2.500,00`.
- Depois de calcular, os campos são esvaziados.
- **Limpar** apaga campos e resultado.

O texto do resultado continua o da versão original: “Olá, {nome}, seu salário mensal deveria ser {valor}”.

## As três versões

Cada pasta é um projeto à parte, com o próprio `package.json`. Dá para instalar, rodar e testar uma sem mexer nas outras.

| Pasta | Stack | Como sobe | Endereço |
| --- | --- | --- | --- |
| `react/` | React 19, TypeScript, Vite, Tailwind CSS | `npm run dev` | http://localhost:5173 |
| `vue/` | Vue 3, TypeScript, Vite, Tailwind CSS | `npm run dev` | http://localhost:5174 |
| `angular/` | Angular 22, componentes standalone, TypeScript, Tailwind CSS | `npm run dev` | http://localhost:4200 |

A frase da introdução cita o framework daquela pasta. O resto da tela, a conta e os recados são os mesmos. As fontes Fraunces e Source Sans 3 vão no build, e os desenhos do porquinho e das notas são os SVG que já estavam no repositório.

## Capturas de tela

A interface abaixo é a das três versões. A única diferença visível no texto é o nome do framework na introdução.

### Desktop

Custo de R$ 2.500,00. O salário sugerido é R$ 7.500,00.

![Calculadora no desktop com a saudação para Maria e o valor R$ 7.500,00](docs/desktop.png)

### Celular

A mesma tela em largura de celular, com um custo de R$ 1.500,50 e salário sugerido de R$ 4.501,50.

![Calculadora no celular com a saudação para Ana e o valor R$ 4.501,50](docs/mobile.png)

## Como executar

É preciso Node.js 20 ou superior. Os comandos abaixo usam o que vem com o Node 22.

```bash
cd react
npm install
npm run dev
```

Troque `react` por `vue` ou `angular` para abrir as outras. `npm run preview`, no React e no Vue, serve a pasta gerada pelo build.

Na raiz, depois de instalar as três, estes atalhos passam por todas:

```bash
npm test
npm run build
```

## Testes

`npm test` dentro de cada pasta cobre a conta e os fluxos da tela.

A conta em si: nome vazio, custo vazio, zero, negativo, texto que não é número, formato brasileiro e a formatação em reais.

A tela: calcular com nome e custo, esvaziar os campos, usar Visitante, avisar quando o custo não foi lido, calcular de novo por cima do resultado anterior e limpar tudo.

São 25 testes em cada versão. `npm run build` gera a pasta publicada: `react/dist`, `vue/dist` e `angular/dist/angular`.

## Integração contínua

O workflow em `.github/workflows/ci.yml` roda em todo pull request e também no `master`. Para React, Vue e Angular, ele instala com `npm ci`, roda os testes e gera o build. O selo no topo aponta para esse workflow.

## Publicação na Vercel

O site que já estava no ar continua sendo a versão React. O `vercel.json` da raiz aponta a instalação, o build e a pasta publicada para `react/`:

| Configuração | Valor |
| --- | --- |
| Instalação | `npm ci --include=dev --prefix react` |
| Build | `npm run build --prefix react` |
| Pasta publicada | `react/dist` |

O framework fica em branco de propósito: o Vite não está mais na raiz, e a Vercel procuraria um `index.html` que não existe ali. A instalação pede as dependências de desenvolvimento porque o build usa o TypeScript e o Vite, que não entram num `npm ci` de produção.

Não há API nem servidor próprio.

## Autoria

Repositório de Gustavo Godoy ([Godoy94](https://github.com/Godoy94/financialEducation)).
