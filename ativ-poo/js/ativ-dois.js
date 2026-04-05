class Carro {
  constructor(marca, modelo, velocidade) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = velocidade;
  }

  acelerar() {
    this.velocidade += 40;
  }

  frear() {
    this.velocidade -= 20;
  }

  mostrarVelocidade() {
    alert(`Velocidade atual: ${this.velocidade} km/h`);
  }


}

function executar2() {
  const carro = new Carro("Toyota", "Corolla", 0);

  carro.acelerar(); 
  carro.acelerar();  
  carro.frear();   

  carro.mostrarVelocidade();
}