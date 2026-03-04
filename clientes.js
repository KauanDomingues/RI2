function Telefone(ddd, numero){ //define Telefone
    this.ddd = ddd,
    this.numero = numero,

    Object.defineProperty(this, 'descricao', { // Formata saída
        get: function() {
            return `\n-----------------------\nTelefone:\nDDD: ${this.ddd}\nNúmero: ${this.numero}`}
    })

    Object.defineProperties(this, {
        'setDdd': { set: function(novoDdd) { this.ddd = novoDdd}},
        'setNumero': {set: function(novoNumero) {this.numero = novoNumero}},

        'getDdd': {get: function() {return this.ddd}},
        'getNumero': {get: function() {return this.numero}},
    })
}

function Endereco(rua, numero, cidade, estado){ //define Endereco
    this.rua = rua,
    this.numero = numero,
    this.cidade = cidade,
    this.estado = estado,

    Object.defineProperty(this, 'descricao', { // Formata saída
        get: function() {
            return `
-----------------------
Endereço:
Rua: ${this.rua}
Número: ${this.numero}
Cidade: ${this.cidade}
Estado: ${this.estado}
-----------------------`}
        })

    Object.defineProperties(this, { //getters/setter upper e lower case
        'setRua': {set: function(novaRua) {this.rua = novaRua}},
        'setNumero': {set: function(novoNumero) {this.numero = novoNumero}},
        'setCidade': {set: function(novaCidade) {this.cidade = novaCidade}},
        'setEstado': {set: function(novoEstado) {this.estado = novoEstado}},

        'getRuaUpperCase': {get: function() {return String(this.rua).toUpperCase()}},
        'getRuaLowerCase': {get: function() {return String(this.rua).toLowerCase()}},

        'getNumero': {get: function() {return this.numero}},

        'getCidadeUpperCase': {get: function() {return String(this.cidade).toUpperCase()}},
        'getCidadeLowerCase': {get: function() {return String(this.cidade).toLowerCase()}},

        'getEstado': {get: function() {return this.estado}}
    })
}

function Cliente(nome, telefone, email, endereco){ // Define Cliente
    this.nome = nome,
    this.telefone = telefone,
    this.email = email,
    this.endereco = endereco,

    Object.defineProperty(this, 'descricao', { // Formata saída
        get: function() {
            return `
-----------------------
Informações do Cliente:
${this.nome}
${this.email}
-----------------------${this.telefone.descricao}${this.endereco.descricao}`}
    })

    Object.defineProperties(this, { //getters/setter upper e lower case
        'setNome': {set: function(novoNome) {this.nome = novoNome}},
        'setTelefone': {set: function(novoTelefone) {this.telefone = novoTelefone}},
        'setEmail': {set: function(novoEmail) {this.email = novoEmail}},
        'setEndereco': {set: function(novoEndereco) {this.endereco = novoEndereco}},

        'getNomeUpperCase': {get: function() {return String(this.nome).toUpperCase()}},
        'getNomeLowerCase': {get: function() {return String(this.nome).toLowerCase()}},

        'getTelefone': {get: function() {return this.telefone}},

        'getEmailUpperCase': {get: function() {return String(this.Email).toUpperCase()}},
        'getEmailLowerCase': {get: function() {return String(this.Email).toLowerCase()}},

        'getEndereco': {get: function() {return this.endereco}}
    })
}

// Função para ordenação por nome

function ordenarPorNome(nomes){
    return nomes.sort((a, b) => a.nome.localeCompare(b.nome));
}

// Testes

let telefone1 = new Telefone(17, 985820123)
let endereco1 = new Endereco("R. São João", 123, "São José do Rio Preto", "SP")
let cliente1 = new Cliente("Maria Paula", telefone1, "mariapaula32@email.com", endereco1)

let telefone2 = new Telefone(97, 963478523)
let endereco2 = new Endereco("Av. Maracas", 143, "Itamarati", "AM")
let cliente2 = new Cliente("Claudio Vieira", telefone2, "claudiov12@email.com", endereco2)

let telefone3 = new Telefone(91, 30155527)
let endereco3 = new Endereco("Av. Nª Sra. de Nazaré", 404, "Belém", "PA")
let cliente3 = new Cliente("Julia Fonseca", telefone3, "jufonseca75@email.com", endereco3)

let ordenado = ordenarPorNome([cliente1, cliente2, cliente3])
ordenado.forEach(cliente => {
    console.log(cliente.descricao)
})