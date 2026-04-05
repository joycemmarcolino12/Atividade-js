class Usuario {
  #senha;

  constructor(nome, senha) {
    this.nome = nome;
    this.#senha = senha;
  }

  verificarSenha(senhaDigitada) {
    if (senhaDigitada === this.#senha) {
      alert("Acesso permitido");
    } else {
      alert("Senha incorreta");
    }
  }
}

function executar8() {
  const user = new Usuario("Joyce", "1234");

  const tentativa = prompt("Digite a senha:");

  user.verificarSenha(tentativa);
}