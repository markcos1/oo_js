function Moto(modelo) {
    this.modelo = modelo;
    this.dizOi = function() {
        console.log(this.modelo + " The king road ");
    }
    this. dizFabricante = function() {
        console.log(this.fabricante);
    }
}

function motoDoJoao(modelo, fabricante, kmsRodados, cilindrada) {
    this.fabricante = fabricante;
    this.kmsRodados = kmsRodados;
    this.cilindrada = cilindrada;

    Moto.call(this, modelo );
}

const motoDoJoao1 = new motoDoJoao("StreetBob", "Harley", 10000, 1500); 
motoDoJoao1.dizOi();
motoDoJoao1.dizFabricante();



