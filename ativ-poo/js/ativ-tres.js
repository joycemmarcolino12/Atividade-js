class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo += valor;
  }

  sacar(valor) {
    if (valor > this.saldo) {
      alert("Saldo insuficiente");
    } else {
      this.saldo -= valor;
    }
  }

  verSaldo() {
    alert(`Saldo atual: R$ ${this.saldo}`);
  }
}

function executar3() {
  const conta = new ContaBancaria("Joyce", 100);

  conta.depositar(50); // 150
  conta.sacar(30);     // 120
  conta.verSaldo();    // mostra 120
}