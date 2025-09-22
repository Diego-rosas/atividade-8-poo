//Atividade 8 - POO - Atividade Prática
//Aluno: Diego Rosas
//Data: 21/09/2025
//Atividade prática: 5. Dirigir Bem - Escola de direção

class Aluno{
    constructor(nome) {
        this.nome = nome;
        this.nivelDeHabilidade = 0;
        this.quantidadeDeAulas = 0;
        this.quantidadeDePraticas = 0;
    }

    registraConclusaoDeAula() {
        this.quantidadeDePraticas += 5;
        if(this.quantidadeDePraticas == 5) {
            this.nivelDeHabilidade = 1;
            this.quantidadeDeAulas = 1;
        } else if (this.quantidadeDePraticas == 10) {
            this.nivelDeHabilidade = 2;
            this.quantidadeDeAulas = 2;
        }   else if (this.quantidadeDePraticas == 15) {
            this.nivelDeHabilidade = 3;
            this.quantidadeDeAulas = 3;
        }
        console.log("Aula registrada com sucesso!");
    }

    mostraProgresso() {
        switch(this.nivelDeHabilidade) {
            case 1:
                console.log("Progresso do aluno!");
                console.log("Nome do Aluno: " + this.nome);
                console.log("Nível do aluno: Iniciante");
                console.log("Quantidade de Aulas realizadas: " + this.quantidadeDeAulas);
                console.log("Práticas realizadas: " + this.quantidadeDePraticas);
                console.log();
                break;
            case 2:
                console.log("Progresso do aluno!");
                console.log("Nome do Aluno: " + this.nome);
                console.log("Nível do aluno: Intermediário");
                console.log("Quantidade de Aulas realizadas: " + this.quantidadeDeAulas);
                console.log("Práticas realizadas: " + this.quantidadeDePraticas);
                console.log();
                break;
            case 3:
                console.log("Progresso do aluno!");
                console.log("Nome do Aluno: " + this.nome);
                console.log("Nível do aluno: Avançado" );
                console.log("Quantidade de Aulas realizadas: " + this.quantidadeDeAulas);
                console.log("Práticas realizadas: " + this.quantidadeDePraticas);
                console.log();
                break;
        }
    }
}

let aluno1 = new Aluno("Pedro");
let aluno2 = new Aluno("Bia");
let aluno3 = new Aluno("José");


console.log("\n----------------------------------------------------------------------");
console.log("                  Dirigir Bem - Escola de Direção                     ");
console.log("           Bem vindos ao acompanhamento de evolução de Alunos         ");
console.log("----------------------------------------------------------------------");

aluno1.registraConclusaoDeAula();
aluno1.mostraProgresso();

aluno2.registraConclusaoDeAula();
aluno2.registraConclusaoDeAula();
aluno2.mostraProgresso();

aluno3.registraConclusaoDeAula();
aluno3.registraConclusaoDeAula();
aluno3.registraConclusaoDeAula();
aluno3.mostraProgresso();