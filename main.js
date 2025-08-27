const motoDoJoao = {
    modelo: 'StreetBob',
    fabricante: 'Harley',
    kmsRodados: 10000,
    cilindrada: 1500,
    acelerar: function() {
        console.log("vrum");
    } 
    
}

const motoDaMaria = {
    modelo: 'Fazer',
    fabricante: 'Yahamaha',
    kmsRodados: 20000,
    cilindrada: 250,
    acelerar: function() {
        console.log("vrum");
    } 
}

const motoDoMarcos = {
    modelo: 'Custom',
    fabricante: 'RoyalEinfield',
    kmsRodados: 5000,
    cilindrada: 900,
    acelerar: function() {
        console.log("vrum");
    }
}

function Moto(modelo, fabricante, kmsRodados, cilindrada) {
    this.modelo = modelo;
    this.fabricante = fabricante;
    this.kmsRodados = kmsRodados;
    this.cilindrada = cilindrada;
    this.acelerar = function() {
        console.log("acelerar");
    } 


}

const motoDoJoao2 = new Moto("StreetBob", "Harley", 10000, 1500);
const motoDaMaria2 = new Moto("Fazer", "Yahamaha", 20000, 250);
const motoDoMarcos2 = new Moto("Custom", "RoyalEinfield", 5000, 900);


console.log(motoDoJoao2);
console.log(motoDaMaria2);
console.log(motoDoMarcos2);



console.log(motoDoJoao2 instanceof Moto);
console.log(motoDaMaria2 instanceof Moto);
console.log(motoDoMarcos2 instanceof Moto);