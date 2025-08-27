const carroDoJoao = {
    modelo:'Fiesta',
    fabricante: 'Ford',
    ano: 2020,
    anoFabricacao: 2019,
    acelerar: function(){
        console.log('vruum')
    }
}

const carroDaMaria = {
    modelo:'Ka',
    fabricante: 'Ford',
    ano: 2021,
    anoFabricacao: 2010,
    acelerar: function(){
        console.log('vruum')
    }
}

function Carro(modelo, fabricante, ano, anoFabricacao){
    this.modelo = modelo;
    this.fabricante = fabricante;
    this.ano = ano;
    this.anoFabricacao = anoFabricacao;
    this.acelerar = function(){
        console.log('acelerar')
    }
}

const carroDoJoao2 = new Carro("Fiesta", "Ford", 2020, 2019)
const carroDaMaria2 = new Carro("Ka", "Ford", 2021, 2020)

console.log(carroDoJoao2)
console.log(carroDaMaria2)

const nome = "Matheus"
const idade = 31
const eMaiorDeIdade = true
const conhecimentos = ["html", "css", "javascript"]

const pessoa = {
    nome : nome,
    idade : idade,
    eMaiorDeIdade : eMaiorDeIdade,
    conhecimentos : conhecimentos,
}

console.log(pessoa.nome)
console.log(pessoa['nome'])

pessoa['sobrenome'] = "Fortunato"

if (pessoa['sobrenome']){
    console.log('a pessoa tem um sobrenome')
}

if ('sobrenome' in pessoa){
    console.log('Tem sobrenome')
}

console.log(Object.keys(pessoa).length)
console.log(Object.keys(pessoa))