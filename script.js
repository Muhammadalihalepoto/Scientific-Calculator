const screen = document.getElementById("screen");

function add(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
}

function backspace(){
    screen.value = screen.value.slice(0,-1);
}

function calculate(){

    try{

        let exp = screen.value;

        exp = exp.replace(/\^/g,"**");

        exp = exp.replace(/sin\(/g,"Math.sin(");
        exp = exp.replace(/cos\(/g,"Math.cos(");
        exp = exp.replace(/tan\(/g,"Math.tan(");
        exp = exp.replace(/sqrt\(/g,"Math.sqrt(");
        exp = exp.replace(/log\(/g,"Math.log10(");
        exp = exp.replace(/ln\(/g,"Math.log(");

        screen.value = Function(
            '"use strict";return (' + exp + ')'
        )();

    }catch{
        screen.value = "Error";
    }
}