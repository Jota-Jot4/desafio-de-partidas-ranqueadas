// calculadora de ranked

function calcularNivel(vitorias, derrotas){
   
    let saldo = vitorias - derrotas;
    let nivel;
       
    if (vitorias < 10) {
        nivel = "Ferro"
        
    }else if (vitorias <= 20) {
        nivel = "Bronze";

    }else if (vitorias <= 50) {
        nivel = "Prata";

    }else if (vitorias <= 80) {
        nivel = "Ouro";

    }else if (vitorias <= 90) {
        nivel = "Diamante";

    }else if (vitorias <= 100) {
        nivel = "Lendario"; 

    } else {
        nivel = "Imortal";
        }

return `O Herói tem saldo de ${saldo} e está no nível de ${nivel}`;  

    }

    let resultado = calcularNivel(60, 10);
    console.log(resultado);
    

 