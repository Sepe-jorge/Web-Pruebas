function mostrarDireccionRed() {
    document.getElementById("ip").textContent = "192.168.1.2";
}
function GenerarIP() {

    let numero_aleatorio 
    
    numero_aleatorio = Math.random();
    numero_aleatorio = numero_aleatorio * 255;
    numero_aleatorio = Math.floor(numero_aleatorio);
    numero_aleatorio = numero_aleatorio + 2;
    document.getElementById("ip").textContent = "192.168.1." + numero_aleatorio;
}
mostrarPuertaEnlace(); {}