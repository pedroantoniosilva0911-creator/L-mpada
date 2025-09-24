"use strict"

const lampada = document.getElementById("lampada")
let idInterval 

function lampadaInteira(){
    return lampada.src.includes ("ligada")
}

function ligarLampada(){
    if(lampadaInteira()){
        lampada.src = "ligada.jpg"
    }
}

function desligarLampada(){
 if(lampadaInteira()){
        lampada.src = "desligada.jpg"
    }
}

function quebrarLampada(){
        lampada.src = "quebrada.jpg"
}

function piscarSetTimeOut(){
    var intervalo = 0
    var contador = 0

    while(contador<10){
        intervalo += 300; setTimeout(desligarLampada, intervalo);
        intervalo += 300; setTimeout(ligarLampada, intervalo);
        contador++;
    }
}

function piscarSetInterval(){
    serInterval(ligarLampada, 500)
    serInterval(desligarLampada, 1000)
}

function lampadaDesligada(){
    return lampada.src.includes("desligada")
}

function trocarimagem(){
    if(lampadaDesligada()){
        ligarLampada()
    }
    else{
        desligarLampada()
    }
}

 function pararPiscar(){
 clearInterval(idInterval)
}

function piscarLampada(){

 const piscar = document.getElementById("piscar")
    if (piscar.textContent == "Piscar") {
        idInterval = setInterval(trocarimagem, 1000)
        piscar.textContent = "Parar"
    } else{
        pararPiscar()
        piscar.textContent = "Piscar"
    }
}


document.getElementById("ligar").addEventListener("click", ligarLampada)
document.getElementById("desligar").addEventListener("click", desligarLampada)
document.getElementById("piscar").addEventListener("click", piscarLampada)


lampada.addEventListener("mouseover", ligarLampada)
lampada.addEventListener("mouseout", desligarLampada)
lampada.addEventListener("dblclick", quebrarLampada)