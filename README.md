# Plataforma MF | Micro-frontends com Angular 22 e Native Federation

**Português** · [English](README.en.md)

Plataforma de demonstração de arquitetura: um **shell** leve (host) carrega três aplicações Angular
independentes, **catálogo**, **pedidos** e **análises**, sob demanda e em tempo de execução, com
**Native Federation**. Cada remote é construído e pode ser implantado separadamente, mas todos
compartilham um mesmo Angular, um barramento de eventos tipado, sessão, carrinho, i18n e tema.
Interface em **português e inglês** (seletor com bandeiras) e **tema claro e escuro**.

**Demo:** https://portfolio.brunoisaac.dev/angular-microfrontends/
(escolha um perfil na tela de entrada; o perfil define quais micro-frontends você pode abrir).

![Painel de análises no tema escuro](docs/screenshot.png)

## O que está demonstrado

- **Shell + 3 remotes** (`projects/shell`, `catalog`, `orders`, `analytics`), cada um com seu
  `federation.config.mjs`, expondo apenas `./routes`. Todos rodam também de forma isolada.
- **Resiliência**: se um remote falha ao carregar, o shell mostra uma página de recuperação e o resto
  da aplicação continua funcionando ([ADR 0003](docs/adr/0003-resilient-remote-loading.md)).
- **Acesso por perfil** (administrador, gerente, visualizador) com `canMatch` funcional, avaliado antes
  de baixar o remote.
- **Contrato de eventos tipado** (`MfEventMap`) em vez de imports entre remotes. Remotes são lazy, então
  o barramento guarda um histórico limitado; análises e pedidos derivam o estado dele
  ([ADR 0002](docs/adr/0002-event-contract-and-shared-kernel.md)).
- **Biblioteca compartilhada** (`@mf/shared`): contratos, barramento, sessão, carrinho, i18n, tema, toast
  e um kit de UI (ícones SVG, bandeiras, seletor de idioma acessível).
- **Design system** com tokens CSS (`--mf-*`) e tema escuro
  ([ADR 0004](docs/adr/0004-design-tokens-and-theming.md)).
- **Qualidade**: ESLint com regras de template/acessibilidade, Prettier, testes unitários (Vitest) em
  todas as bibliotecas e apps, CI no GitHub Actions.

![Início com atividade em tempo real e diagrama](docs/screenshot-home.png)

## Stack

| Camada       | Tecnologia                                                              |
| ------------ | ----------------------------------------------------------------------- |
| Framework    | Angular 22 (standalone, signals, controle de fluxo nativo, `inject()`)  |
| Federação    | `@angular-architects/native-federation` (ES modules + import maps)      |
| Estado       | Signals, stores com escopo de rota e um barramento de eventos           |
| Estilo       | SCSS com tokens CSS, tema claro e escuro                                |
| Testes       | Vitest via `ng test`                                                    |
| Qualidade    | ESLint (`angular-eslint`), Prettier                                     |

## Estrutura

```
projects/
  shell/       host: layout, login, home, guards, carregamento dos remotes
  catalog/     remote: produtos, filtros, ordenação (porta 4201)
  orders/      remote: carrinho, checkout, histórico (porta 4202)
  analytics/   remote: KPIs, gráfico SVG, ranking (porta 4203)
  shared/      @mf/shared: contratos, barramento, sessão, i18n, tema, UI kit, tokens
scripts/       start-all.mjs (dev) e build-all.mjs (site estático único)
docs/adr/      decisões de arquitetura
```

Todo recurso é lazy (`<feature>.routes.ts` com `loadChildren`/`loadComponent`), sem NgModules, e os
arquivos mantêm o sufixo de tipo (`*.component.ts`, `*.service.ts`).

## Como rodar

```bash
npm install
npm start           # shell em :4200 e remotes em :4201, :4202, :4203
npm test            # testes de todos os projetos
npm run lint
npm run build       # dist/site: shell + remotes em remotes/<nome>/
```

Depois de mexer na biblioteca `shared` ou em algum `federation.config.mjs`, reinicie `npm start`: o dev
server mantém em cache os bundles compartilhados.

`npm run build:cf` gera o mesmo site com `--base-href /angular-microfrontends/`, usado no deploy.

## Decisões de arquitetura

1. [Native Federation em vez de Module Federation do Webpack](docs/adr/0001-native-federation.md)
2. [Contrato de eventos tipado e kernel compartilhado pequeno](docs/adr/0002-event-contract-and-shared-kernel.md)
3. [Um remote com falha não derruba o shell](docs/adr/0003-resilient-remote-loading.md)
4. [Tokens de design como CSS custom properties](docs/adr/0004-design-tokens-and-theming.md)
5. [`Intl` no lugar dos dados de locale do Angular](docs/adr/0005-intl-instead-of-angular-locale-data.md)

## Licença

MIT
