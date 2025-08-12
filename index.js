let firstNumber="";
let secondNumber="";
let operator="";

function append(Number){        //append(8)
    if(operator===""){
        firstNumber+=Number;    //firstnumber=8
        document.getElementById('res').value=firstNumber;
    }
    else{
        secondNumber+=Number;
        document.getElementById('res').value=firstNumber+operator+secondNumber;
    }

}
function operate(op){       //operat(+)
    operator=op; 
    document.getElementById('res').value=firstNumber+operator;           //operator=+
}

function calculate(){
    let result;
    switch(operator){
        case '+':
        result=parseInt(firstNumber)+parseInt(secondNumber);
        break;
        case '-':
        result=parseInt(firstNumber)-parseInt(secondNumber);
        break;
        case '*':
        result=parseInt(firstNumber)*parseInt(secondNumber);
        break;
        case '/':
        result=parseInt(firstNumber)/parseInt(secondNumber);
        break;
    }
    document.getElementById('res').value=result;
}
function clearresult(){
    firstNumber="";
    secondNumber="";
    operator="";
    document.getElementById('res').value="";
}
function playSound() {
    let sound = document.getElementById("btnSound");
    sound.currentTime = 0; // restart sound
    sound.play();
}
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", playSound);
});