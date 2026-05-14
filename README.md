# Dev Journey

Este é um projeto de jogo do tipo idle clicker focado na evolução da carreira de um desenvolvedor. O jogador começa acumulando experiência (XP) de forma manual e, gradualmente, automatiza esse processo adquirindo novas tecnologias e melhorias.

O jogo foi desenvolvido com Vue 3, Vite, TypeScript, Tailwind CSS e Pinia, aplicando conceitos matemáticos de progressão incremental e mecânicas de prestígio.

## Funcionalidades principais

- Sistema de progressão através de acúmulo de XP e evolução de nível.
- Aquisição de tecnologias que geram XP de forma automatizada e contínua.
- Mecânica de prestígio avançada, permitindo reiniciar o progresso atual em troca de bônus e multiplicadores permanentes.
- Cálculo de progresso offline, mantendo a evolução mesmo quando o aplicativo está fechado.
- Interface responsiva com suporte a temas e feedback visual instantâneo.

## Pré-requisitos

Para rodar o projeto localmente, é necessário ter instalado:
- Node.js (versão 18 ou superior recomendada)
- Um gerenciador de pacotes (npm, yarn, pnpm ou bun)

## Instalação e execução local

1. Clone este repositório para o seu computador:
```bash
git clone https://github.com/KaioJAS/dev-journey-idle-clicker.git
```

2. Acesse o diretório do projeto:
```bash
cd dev-journey-idle-clicker
```

3. Instale as dependências necessárias:
```bash
npm install
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível no seu navegador, por padrão no endereço `http://localhost:5173`.

## Gerando a versão de produção

Para compilar o código em uma versão otimizada pronta para implantação (deploy), utilize o comando:

```bash
npm run build
```

Os arquivos estáticos finais serão criados na pasta `dist`. Caso queira visualizar localmente como ficou o build final, execute:

```bash
npm run preview
```
