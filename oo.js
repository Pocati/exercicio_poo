function Animal(nome, especie, idade) {
    this.nome = nome;
    this.especie = especie;
    let _idade = idade;

    this.getIdade = function() {
        return _idade;
    };

    this.setIdade = function(valor) {
        if (typeof valor === 'number' && valor > 0) {
            _idade = valor;
        }
    };

    this.emitirSom = function() {
        console.log(`${this.nome} faz um som genérico...`);
    };
}

function Cachorro(nome, idade, raca) {
    Animal.call(this, nome, "Cachorro", idade);
    this.raca = raca;

    this.emitirSom = function() {
        console.log(`${this.nome} está latindo: Au Au!`);
    };

    this.envelhecer = function() {
        const novaIdade = this.getIdade() + 1;
        this.setIdade(novaIdade);
    };
}

function Gato(nome, idade, cor) {
    Animal.call(this, nome, "Gato", idade);
    this.cor = cor;

    this.emitirSom = function() {
        console.log(`${this.nome} está miando: Miau!`);
    };

    this.envelhecer = function() {
        const novaIdade = this.getIdade() + 2; // envelhece mais rápido 
    };
}

// Instâncias
const cachorro1 = new Cachorro("Rex", 3, "Labrador");
const cachorro2 = new Cachorro("Pandora", 5, "Pastor Alemão");
const gato1 = new Gato("Mimi", 2, "Preto");

cachorro1.emitirSom();
cachorro1.envelhecer();
console.log(cachorro1.getIdade());

cachorro2.emitirSom();
console.log(cachorro2.getIdade());

gato1.emitirSom();
gato1.envelhecer();
console.log(gato1.getIdade());
