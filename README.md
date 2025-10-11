#  Vinheria Agnello — Projeto CP1 Web/Dev

##  Integrantes
- **Gabriel Ardito Manes** — RM 568318  
- **João Antonio Sarracine Faedrich de Souza** — RM 567407  
- **João Pedro Gonzales Camargo** — RM 568166  

---

##  Descrição do Projeto
O projeto **Vinheria Agnello** foi desenvolvido para a avaliação **CP1 da disciplina de Web/Dev**.  
O objetivo é demonstrar na prática o uso de **HTML**, **CSS** e **JavaScript**, aplicando conceitos fundamentais como variáveis, operadores, estruturas condicionais, loops e conversão de tipos.

A ideia é apresentar uma página simples representando uma vinheria fictícia, onde cada exercício em JavaScript utiliza o tema do vinho como exemplo prático para facilitar o aprendizado e deixar o projeto mais criativo e divertido.

---

##  Estrutura de Pastas
```
Vinheria-Agnello/
│
├── index.html               # Estrutura principal da página
│
├── src/
│   ├── css/
│   │   └── style.css        # Arquivo de estilos
│   └── js/
│       └── script.js        # Código JavaScript com as questões
│
└── README.md                # Documentação do projeto
```

---

##  index.html
O arquivo **index.html** define a estrutura principal do site, com título e integração dos arquivos de estilo e script.

```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>=CP1- WEB/DEV</title>
    <link rel="stylesheet" href="/src/css/style.css">
</head>
<body>
    <h1><i>Vinheria Agnello</i></h1>
    <script src="/src/js/script.js"></script>
</body>
</html>
```

---

##  script.js
O arquivo **script.js** contém todas as questões propostas no exercício da CP1, aplicadas com o tema da Vinheria Agnello.

---

###  Questão 1 — Declaração de Variáveis
Demonstra como declarar uma variável **indefinida**, **vazia** e **com valor** em JavaScript.

```javascript
var VinhoTinto;
console.log(typeof VinhoTinto);

var VinhoBranco = " ";
console.log(VinhoBranco);

var VinhoRose = "Vinheria Agnello";
console.log(VinhoRose);
```

---

###  Questão 2 — Operadores de Comparação
Uso dos operadores `==`, `!=`, `>=`, `<=` e comparação entre variáveis.

```javascript
const uvaRoxa = 10;
const uvaVerde = 20;
const garrafa = 10;

console.log(garrafa == uvaRoxa);
console.log(uvaRoxa == uvaVerde);
console.log(uvaVerde >= uvaRoxa);
console.log(uvaVerde != uvaVerde);
console.log(uvaRoxa <= uvaVerde);
console.log(garrafa != uvaRoxa);
```

---

###  Questão 3 — Cálculo de IMC com Switch Case
Calcula o IMC de uma pessoa e exibe uma mensagem de acordo com o resultado.

```javascript
let peso = 70;
let altura = 1.75;
let IMC = peso / (altura ** 2);
console.log("Seu IMC é de =", IMC);

switch (true) {
    case IMC <= 18.5:
        console.log("Abaixo do peso, beba mais vinho!");
        break;
    case IMC <= 24.9 && IMC > 18.5:
        console.log("Peso ideal, está bebendo vinho na quantidade certa!");
        break;
    case IMC > 24.9:
        console.log("Acima do peso, está bebendo vinho demais!");
        break;
    default:
        console.log("IMC inválido");
}
```

---

###  Questão 4 — Estrutura de Repetição (for)
Cria um laço de repetição até 50, exibindo uma mensagem no console.

```javascript
for (let x = 0; x <= 50; x++) {
    console.log('Compre', x, 'garrafas de vinho.');
}
```

---

###  Questão 5 — Login Simples
Verifica usuário e senha e informa se o login foi bem-sucedido.

```javascript
const user = 'admin';
const senha = 1234;

if (user === 'admin' && senha === 1234) {
    console.log('Login realizado com sucesso, compre vinhos!');
} else {
    console.log('Falha na autentificação, ainda não é possível comprar vinho!');
}
```

---

###  Questão 6 — Cálculo de Média
Calcula a média de 7 notas e determina se o “vinho” foi aprovado ou reprovado.

```javascript
let n1 = 7.0, n2 = 8.0, n3 = 9.0, n4 = 9.0, n5 = 10.0, n6 = 9.0, n7 = 1.0;
let media = (n1 + n2 + n3 + n4 + n5 + n6 + n7) / 7;

if (media < 6) {
    console.log('Vinho reprovado!');
} else {
    console.log('Vinho aprovado!');
}
```

---

###  Questão 7 — Conversão String → Float
Converte uma string para número decimal.

```javascript
var vinhos = "6940";
console.log(typeof parseFloat(vinhos));
```

---

###  Questão 8 — Conversão Float → Inteiro
Converte números decimais em inteiros usando `parseInt`.

```javascript
var vinho1 = 30.345;
console.log(parseInt(vinho1));

var vinho2 = 154.666;
console.log(parseInt(vinho2));

var vinho3 = 50.888;
console.log(parseInt(vinho3));

var vinho4 = 89.52;
console.log(parseInt(vinho4));
```

---

###  Questão 9 — Conversão String → Float
Converte números armazenados como string para float.

```javascript
var uva1 = "30.345";
console.log(parseFloat(uva1));

var uva2 = "154.666";
console.log(parseFloat(uva2));

var uva3 = "50.888";
console.log(parseFloat(uva3));

var uva4 = "89.52";
console.log(parseFloat(uva4));
```

---

##  Conceitos Trabalhados
- Declaração de variáveis (`var`, `let`, `const`)
- Operadores de comparação (`==`, `!=`, `>=`, `<=`)
- Estruturas condicionais (`if`, `else`, `switch`)
- Estruturas de repetição (`for`)
- Conversão de tipos (`parseInt`, `parseFloat`)
- Cálculos e expressões aritméticas
- Interpretação lógica e aplicação de contexto

---

##  Como Executar
1. Baixe o projeto ou clone o repositório.  
2. Abra o arquivo `index.html` em qualquer navegador.  
3. Pressione `F12` e abra o **Console** para visualizar os resultados do JavaScript.

---

##  Conclusão
O projeto **Vinheria Agnello** demonstrou o uso prático de conceitos fundamentais de **JavaScript**, integrando lógica de programação com um tema leve e criativo.  
Cada exercício foi desenvolvido com clareza e propósito didático, consolidando o aprendizado em estruturas básicas e manipulação de dados.

---
