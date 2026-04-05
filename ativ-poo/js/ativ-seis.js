class Aluno {
  constructor(nome, nota1, nota2) {
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }

  calcularMedia() {
    const media = (this.nota1 + this.nota2) / 2;

    if (media >= 7) {
      alert(`${this.nome} foi Aprovado com média ${media}`);
    } else {
      alert(`${this.nome} foi Reprovado com média ${media}`);
    }
  }
}

function executar6() {
  const aluno = new Aluno("Joyce", 8, 6);

  aluno.calcularMedia();
}