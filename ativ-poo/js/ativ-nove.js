class Veiculo {
  constructor(marca, ano) {
    this.marca = marca;
    this.ano = ano;
  }

  info() {
    alert(`Marca: ${this.marca} - Ano: ${this.ano}`);
  }
}

class Carro extends Veiculo {
  constructor(marca, ano, portas) {
    super(marca, ano);
    this.portas = portas;
  }
}

class Moto extends Veiculo {
  constructor(marca, ano, cilindradas) {
    super(marca, ano);
    this.cilindradas = cilindradas;
  }
}

function executar9() {
  const carro = new Carro("Toyota", 2022, 4);
  const moto = new Moto("Honda", 2020, 600);

  carro.info();
  moto.info();
}