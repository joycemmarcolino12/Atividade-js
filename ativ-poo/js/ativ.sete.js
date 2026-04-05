class Livro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }
}

function executar7() {
  const livro1 = new Livro("Dom Casmurro", "Machado de Assis");
  const livro2 = new Livro("1984", "George Orwell");
  const livro3 = new Livro("O Hobbit", "Tolkien");

  const livros = [livro1, livro2, livro3];

  for (let livro of livros) {
    alert(`Livro: ${livro.titulo} - Autor: ${livro.autor}`);
  }
}