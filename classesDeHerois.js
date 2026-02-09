class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

function iniciarAventura() {
    let dados = [
        { nome: "Merlin", idade: 100, tipo: "mago" },
        { nome: "Arthur", idade: 30, tipo: "guerreiro" },
        { nome: "Lee", idade: 25, tipo: "monge" },
        { nome: "Hanzo", idade: 20, tipo: "ninja" }
    ];

    for (let i = 0; i < dados.length; i++) {
        let heroi = new Heroi(dados[i].nome, dados[i].idade, dados[i].tipo);
        heroi.atacar();
    }
}

iniciarAventura();