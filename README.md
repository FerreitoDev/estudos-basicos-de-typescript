# Conceitos básicos de typescript

Este projeto tem como objetivo ajudar você a aprender os conceitos básicos de TypeScript através de exemplos e exercícios simples.

## Objetivos

- Entender a tipagem estática do TypeScript
- Aprender tipos primitivos, arrays, tuplas e enums
- Usar `interfaces` e `types` para modelar dados
- Trabalhar com `classes` e `modificadores` de acesso
- Escrever funções tipadas e usar `generics`

## Pré-requisitos

- Node.js (versão LTS recomendada)
- npm ou yarn
- Ter o TypeScript instalado globalmente ou no projeto (`npm install -D typescript`)

## Instalação

1. Instale dependências (se houver):

```
npm install
```

2. Compile o projeto TypeScript:

```
npx tsc --project ./
```

3. Execute (exemplo):

```
node dist/index.js
```

> Observação: a estrutura de build pode variar conforme o `tsconfig.json` presente em `aula 01`.

## Estrutura do projeto

- `src/` — código-fonte TypeScript
  - `classes.ts` — exemplos com classes
  - `functions.ts` — funções tipadas
  - `generics.ts` — exemplos de generics
  - `objects.ts` — uso de objetos e interfaces
  - `index.ts` — ponto de entrada / testes rápidos

## Conceitos abordados

- Tipos básicos: `string`, `number`, `boolean`, `null`, `undefined`
- Tipos compostos: arrays, tuplas, enums
- `interfaces` vs `type` aliases
- Classes, herança e modificadores (`public`, `private`, `protected`, `readonly`)
- Funções tipadas, parâmetros opcionais e valores padrão
- `generics` para criar funções e estruturas reutilizáveis
- Uniões (`|`) e interseções (`&`)

## Fonte

Os arquivos foram feitos de baseando em um curso do youtube do canal Felipe Rocha • Full Stack Club
https://www.youtube.com/watch?v=ppDsxbUNtNQ
