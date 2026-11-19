# Central de Utilidades

Página Web com quatro ferramentas para resolver cálculos do dia a dia: descontos, parcelas, investimentos e divisão de despesas. Projeto Integrador desenvolvido com **HTML, CSS e JavaScript puro**, sem frameworks ou bibliotecas externas. Todos os cálculos são feitos no navegador e nenhum dado é enviado a servidores.

## Tela inicial

![Tela inicial da Central de Utilidades](img/tela-inicial.png)

A tela inicial reúne cabeçalho com menu (Início, Ferramentas e Sobre), apresentação do projeto, quatro cartões de acesso às ferramentas e rodapé. No computador, o layout ocupa a altura da janela sem barra de rolagem. Em telas pequenas, os cartões passam para uma coluna.

## Ferramentas

| Ferramenta | O que faz | Dados informados |
|---|---|---|
| **Calculadora de Descontos** | Mostra o valor economizado e o preço final | Preço original e percentual de desconto |
| **Calculadora de Parcelas** | Divide a compra em parcelas iguais, sem juros | Valor total e quantidade de parcelas |
| **Simulador de Investimentos** | Calcula saldo final, total investido e rendimento | Valor inicial, aporte mensal, taxa mensal (%) e meses |
| **Divisor de Despesas** | Soma as despesas e calcula o valor por pessoa | Descrição e valor de cada despesa, quantidade de pessoas |

### Regras de cálculo
- **Desconto:** `preço final = preço − (preço × desconto / 100)`.
- **Parcela:** `valor da parcela = total / quantidade de parcelas`.
- **Investimento:** a cada mês, o rendimento é aplicado sobre o saldo acumulado e depois o aporte é somado ao final do mês (laço `for`). O rendimento obtido é o saldo final menos o total investido.
- **Despesas:** cada despesa é um objeto `{ descricao, valor }` guardado em um array. O total é a soma dos valores e o valor por pessoa é `total / pessoas`. A lista e o resultado se atualizam ao adicionar ou remover uma despesa.

### Validações
Todas as ferramentas recusam campos vazios, textos no lugar de números e valores fora do permitido. Exemplos: preço menor ou igual a zero, desconto fora de 0 a 100, parcelas ou pessoas que não sejam inteiros a partir de 1, e valores negativos no investimento. Campos aceitam vírgula ou ponto como separador decimal.

## Organização dos arquivos

```
central-de-utilidades/
├── index.html      # estrutura da página
├── style.css       # estilos e responsividade
├── script.js       # lógica, DOM e eventos
└── img/
    └── tela-inicial.png
```

## Esboço do layout

```
Cabeçalho: [▦ Central de Utilidades]            Início | Ferramentas | Sobre
+----------------------------+--------------------------+
| FORMULÁRIO                 | RESULTADO                |
| rótulo + campo (1 por dado)| linhas "rótulo: valor"   |
| [Botão de ação]            | linha final em destaque  |
+----------------------------+--------------------------+
Descontos : preço original, desconto %     -> original, economia, preço final
Parcelas  : valor total, nº de parcelas    -> total, nº de parcelas, valor da parcela
Investir  : inicial, aporte, taxa %, meses -> saldo final, total investido, rendimento
Despesas  : descrição, valor, [Adicionar]  -> lista com [Remover], nº de pessoas -> total, por pessoa
Rodapé: © 2026 – Central de Utilidades
```

## Como executar

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` em qualquer navegador moderno. Não é preciso instalar nada.

## Enviando para o GitHub

```bash
git add .
git commit -m "first commit"
git push
```
