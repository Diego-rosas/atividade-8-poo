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

class Instrutor{
    registraConclusaoDeAula(aluno) {
        aluno.quantidadeDePraticas += 5;
        aluno.quantidadeDeAulas++; 
        if(aluno.quantidadeDePraticas == 5) {
            aluno.nivelDeHabilidade = 1;           
        } else if (aluno.quantidadeDePraticas == 10) {
            aluno.nivelDeHabilidade = 2;          
        }   else if (aluno.quantidadeDePraticas == 15) {
            aluno.nivelDeHabilidade = 3;
        }
        console.log(`Aula registrada com sucesso para o(a) aluno(a) ${aluno.nome}!`);
    }
}


let aluno1 = new Aluno("Pedro");
let aluno2 = new Aluno("Bia");
let aluno3 = new Aluno("José");

let instrutor = new Instrutor();

console.log("\n----------------------------------------------------------------------");
console.log("                  Dirigir Bem - Escola de Direção                     ");
console.log("           Bem vindos ao acompanhamento de evolução de Alunos         ");
console.log("----------------------------------------------------------------------");

instrutor.registraConclusaoDeAula(aluno1);
aluno1.mostraProgresso();

instrutor.registraConclusaoDeAula(aluno2);
instrutor.registraConclusaoDeAula(aluno2);
aluno2.mostraProgresso();

instrutor.registraConclusaoDeAula(aluno3);
instrutor.registraConclusaoDeAula(aluno3);
instrutor.registraConclusaoDeAula(aluno3);
aluno3.mostraProgresso();