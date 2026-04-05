class Animal {
  constructor(nome) {
    this.nome = nome;
  }

  falar() {
    alert("Som genérico");
  }
}

class Cachorro extends Animal {
  falar() {
    alert("Au Au");
  }
}

class Gato extends Animal {
  falar() {
    alert("Miau");
  }
}

function executar4() {
  const cachorro = new Cachorro("Rex");
  const gato = new Gato("Mimi");

  cachorro.falar();
  gato.falar();
}