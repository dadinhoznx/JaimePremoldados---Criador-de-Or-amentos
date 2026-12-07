# Orçamentos – Jaime Premoldados

Programa de desktop (Windows) para criar orçamentos / propostas comerciais com o modelo da empresa.

## Funcionalidades
- Orçamento no layout da empresa, com cálculo automático de subtotais, mão de obra e total por opção de frete
- Catálogo de produtos (cadastrar, editar, excluir, buscar e ordenar por nome ou valor)
- Orçamentos salvos (abrir, excluir e usar como modelo)
- Exportação em PDF (A4)
- Dados salvos localmente em `Documentos\Orçamentos Jaime`

## Tecnologias
HTML, CSS e JavaScript puro + [Electron](https://www.electronjs.org/) (empacotado com electron-builder).

## Como rodar
```bash
npm install
npm start
```

## Como gerar o .exe (Windows)
```bash
npm install
npm run build
```
O executável portátil fica na pasta `dist/`. (Ou dê duplo clique em `gerar-exe.bat`.)

## Observação
O cabeçalho em `index.html` contém os dados da empresa (CNPJ, endereço, telefone). Edite-os se for reutilizar o projeto.
