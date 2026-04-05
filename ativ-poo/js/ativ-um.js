

//Atividade 1
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar() {
    alert(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

function executar1() {
  const nome = prompt("Digite seu nome:");
  const idade = prompt("Digite sua idade:");

  const pessoa = new Pessoa(nome, idade);
  pessoa.apresentar();
}