// INTEGRANTES:
// Gabriel Ardito Manes | RM: 568318
// João Antonio Sarracine Faedrich de Souza | RM: 567407
// João Pedro Gonzales Camargo | RM: 568166

/* QUESTÃO 1 - Como declarar uma variável com valor undefined, vazio e com valor em JavaScript? 
Exemplifique e demonstre a saída do valor da variavel! */

// Aqui declaramos uma variavel indefinida:
var VinhoTinto 
console.log(typeof VinhoTinto)
// Aqui declaramos uma variavel vazia
var VinhoBranco = " "
console.log(VinhoBranco)
// Aqui declaramos uma variavel com valor
var VinhoRose = "Vinheiro Agnello"
console.log(VinhoRose)

// QUESTÃO 2 - Como usar o operador os operadores( != , ==, >= ) em JavaScript? Exemplifique e demonstre a saída!

// Primeiro declaramos as variaveis, inclusive queremos elas constante ate o final do codigo
const a = 10
const b = 20
const c = 10

// Depois printamos para ver os resultados se deu verdadeiro ou falso
console.log(c == a)
console.log(a == b)
console.log(b >= a)
console.log(b != b)
console.log(a <= b)
console.log(c != a)

/* QUESTÃO 3 -  Escreva um programa(usando Switch case) que calcula o índice de massa corporal (IMC) de uma pessoa 
e exibe uma mensagem indicando se ela está abaixo, no peso ideal ou acima do peso. Considere as 
seguintes faixas de IMC: abaixo de 18,5 (abaixo do peso), entre 18,5 e 24,9 (peso ideal) e acima de 24,9 
(acima do peso). Exemplifique e demonstre a saída! */

//Primeiro calculamos o IMC
let peso = 70
let altura = 1.75

//Após declaramos a variavel do IMC
let IMC = peso /(altura**2)
console.log("Seu IMC é de =", IMC)

//Agora usamos o switch case para identificar o IMC do usuario
switch(true){
    case IMC <= 18.5:
        console.log("Abaixo do peso")
        break;
    case IMC <= 24.9 && IMC > 18.5:
        console.log("Peso ideal")
        break;
    case IMC > 24.9:
        console.log("Acima do peso")
        break;
    default:
        console.log("Nenhuma das opções, IMC invalido")
}

/*QUESTÃO 4 - Faça um programa que que faça uma repetição até 50 (usando for )apresentando a mensagem no a mensagem no
console, o valor é:*/

// Aqui está o laço de repetição 'for' indo até 50.
for(let x = 0; x <= 50; x++){
    console.log('O valor é igual a', x )
}

/*QUESTÃO 5 - Crie um programa que receba um nome de usuário e uma senha e verifique se eles correspondem aos
dados de um usuário cadastrado. Considere que o usuário cadastrado possui nome de usuário "admin" e
senha "1234". O programa deve exibir uma mensagem indicando se o login foi realizado com sucesso ou
se houve falha de autenticação. Exemplifique e demonstre a saída! */

//Definimos o usuário
const user = 'admin'
//Definimos a senha
const senha = 1234

//Testamos se a senha e o usuário são iguais as que queremos, caso sim login realizado com sucesso
if( user === 'admin' && senha === 1234){
    console.log('Login realizado com sucesso!')
}
//Caso não, falha na autentificação
else{
    console.log('Falha na autentificação')
}

/*QUESTÃO 6- Vamos criar um programa que calcule a média de 7 notas e exiba uma mensagem indicando se o aluno
foi aprovado ou reprovado. Considere que a média mínima para aprovação é 6. Exemplifique e demonstre
a saída! */ 

//Definimos as notas
let n1 = 7.0
let n2 = 8.0
let n3 = 9.0
let n4 = 9.0
let n5 = 10.0
let n6 = 9.0
let n7 = 1.0

//Calculamos a média das notas
let media = (n1+n2+n3+n4+n5+n6+n7)/7

//Caso a média das notas seja abaixo de 6 o vinho não vai para o mercado
if(media <6){
    console.log('Vinho reprovado!')
}
//Caso a média seja maior que 6 o vinho vai para o mercado
else{
    console.log('Vinho Aprovado!')
}

/*QUESTÃO 7- Crie um programa que declare a variável como String depois converta para float e em seguida apresente o tipo da variável.*/
//Declarando variável
var string ="6940"
//Convertendo para float
console.log(typeof parseFloat(string));

/*QUESTÃO 8- CONVERTA de float para int usando parseInt OS SEGUINTES NÚMEROS.*/
//A) 30.345
//Declarando variável
var float1 = 30.345
//Convertendo para int
console.log(parseInt(float1));
//B) 154.666
//Declarando variável
var float2 = 154.666
//Convertendo para int
console.log(parseInt(float2));
//C) 50.888
//Declarando variável
var float3 = 50.888
//Convertendo para int
console.log(parseInt(float3));
//D) 089.52
//Declarando variável
var float4 = 89.52
//Convertendo para int
console.log(parseInt(float4));

/*Questão 9-CONVERTA de String para float usando parseFloat OS SEGUINTES NÚMEROS*/
//A) 30.345 
//Declarando variável
var string1 = "30.345"
//Convertendo para float
console.log(parseFloat(string1));
//B) 154.666
//Declarando variável
var string2 = "154.666"
//Convertendo para float
console.log(parseFloat(string2));
//C) 50.888
//Declarando variável
var string3 = "50.888"
//Convertendo para float
console.log(parseFloat(string3));
//D) 089.52
//Declarando variável
var string4 = "89.52"
//Convertendo para float
console.log(parseFloat(string4));
