class Produto {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  calcularTotal() {
    return this.preco * this.quantidade;
  }
}

function executar5() {
  const produto = new Produto("Camiseta", 50, 2);

  const total = produto.calcularTotal();

  alert(`Total: R$ ${total}`);
}