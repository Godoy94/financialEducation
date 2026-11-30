# Educação Financeira

Calculadora que sugere um salário mensal a partir do custo fixo. O projeto nasceu como exercício de HTML, CSS e JavaScript e foi reescrito em React, preservando a mesma conta e os mesmos textos de resultado.

**Aplicação publicada:** https://financial-education-two.vercel.app

## O que a aplicação faz

A pessoa informa o nome e o custo fixo mensal. O salário sugerido é o custo multiplicado por três, em reais (`pt-BR`).

- Nome em branco vira **Visitante**.
- Custo vazio entra como zero.
- Texto que não é número também entra como zero, e a tela avisa isso.
- Os campos aceitam `2500`, `2500.50` e o formato brasileiro `2.500,00`.
- Depois de calcular, os campos são esvaziados.
- **Limpar** apaga campos e resultado.

O texto do resultado continua o da versão original: “Olá, {nome}, seu salário mensal deveria ser {valor}”.

## Capturas de tela

### Desktop

Custo de R$ 2.500,00. O salário sugerido é R$ 7.500,00.

![Calculadora no desktop com a saudação para Maria e o valor R$ 7.500,00](docs/desktop.png)

### Celular

A mesma tela em largura de celular, com um custo de R$ 1.500,50 e salário sugerido de R$ 4.501,50.

![Calculadora no celular com a saudação para Ana e o valor R$ 4.501,50](docs/mobile.png)

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Fontes Fraunces e Source Sans 3, servidas pelo próprio build
- Publicação estática na Vercel

A versão original usava HTML5, CSS3, Bootstrap 4 e JavaScript puro. Os desenhos do porquinho e das notas são os arquivos SVG que já estavam no repositório.

## Como executar

É preciso Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O Vite abre em http://localhost:5173.

```bash
npm test
npm run build
npm run preview
```

`npm test` verifica o nome vazio, o custo inválido e a multiplicação por três. `npm run build` gera a pasta `dist`. `npm run preview` serve essa pasta.

## Publicação na Vercel

O `vercel.json` deixa o projeto existente na Vercel com o build estático do Vite:

| Configuração | Valor |
| --- | --- |
| Framework | Vite |
| Instalação | `npm install` |
| Build | `npm run build` |
| Pasta publicada | `dist` |

Não há API nem servidor próprio. A Vercel entrega o `index.html` e os arquivos gerados pelo Vite.

## Autoria

Repositório de Gustavo Godoy ([Godoy94](https://github.com/Godoy94/financialEducation)).
