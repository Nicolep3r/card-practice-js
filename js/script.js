//Arrays
const numeros =["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const palos = ["✦", "❤", "♣︎", "♠︎"];
//Valores random 
let randomIndexPalo = Math.floor(Math.random()*palos.length);
let randomIndexNumeros = Math.floor(Math.random()*numeros.length);
console.log(numeros[randomIndexPalo]);
console.log(palos[randomIndexPalo]);
//Manipulacion de DOM HTML - Defini para que quede mas corto 
let divTop=document.querySelector("#div-top");
let divBottom=document.querySelector("#div-bottom");

divTop.textContent = palos[randomIndexPalo];
divBottom.textContent = palos[randomIndexPalo];
document.querySelector("#div-number").textContent = numeros[randomIndexNumeros];


if (divTop.textContent === "❤" || divTop.textContent === "✦") {
    divTop.style.color = "red";
    divBottom.style.color = "red";
}else{
    divTop.style.color = "black";
    divBottom.style.color = "black";
}

/*Functionss 
function recorrerValoresNum(valorNum) {
    let aleatorio = Math.floor(Math.random()*valorNum.length);
    let primerNumero = 
    primerNumero.textContent = valorNum[aleatorio];
}

function recorrerPalos(valoresPalos) {
    
    let simbolo = document.querySelector("#div-number");
    simbolo.
}*/