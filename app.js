//Atividade 8 - POO - Atividade Prática
//Aluno: Diego Rosas
//Data: 21/09/2025
//Atividade prática: 5. Dirigir Bem - Escola de direção

class Aluno{ // Criando a classe aluno
    constructor(nome) { //Criando um construtor que vai receber apenas o nome do aluno como parâmetro.
        this.nome = nome;                   //variável para receber o nome.
        this.nivelDeHabilidade = 0;         //variável para receber o nivel de habilidade dos alunos, iniciada em 0.
        this.quantidadeDeAulas = 0;         //variável para receber a quantidade de aulas assistidas, iniciada em 0.
        this.quantidadeDePraticas = 0;      //variável para receber a quantidade de aulas práticas, iniciada em 0.
    }

    mostraProgresso() {                     //Cria um método para mostrar o progresse dos alunos.
        switch(this.nivelDeHabilidade) {    //Estrutura condicional switch para fazer a lógica do nível de habilidade que cada aluno vai recebe e já imprime o desempenho deles.
            case 1:                         //Caso o aluno tenha 1 ponto de habilidade.
                console.log("Progresso do aluno!");
                console.log("Nome do Aluno: " + this.nome);
                console.log("Nível do aluno: Iniciante");
                console.log("Quantidade de Aulas realizadas: " + this.quantidadeDeAulas);
                console.log("Práticas realizadas: " + this.quantidadeDePraticas);
                console.log();
                break;
            case 2:                         //Caso o aluno tenha 2 pontos de habilidade.
                console.log("Progresso do aluno!");
                console.log("Nome do Aluno: " + this.nome);
                console.log("Nível do aluno: Intermediário");
                console.log("Quantidade de Aulas realizadas: " + this.quantidadeDeAulas);
                console.log("Práticas realizadas: " + this.quantidadeDePraticas);
                console.log();
                break;
            case 3:                         //Caso o aluno tenha 3 pontos de habilidade.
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

class Instrutor{        //Criando a classe Instrutor para separar as responsabilidade e lhe dar o poder de registrar a conclusao das aulas.
    registraConclusaoDeAula(aluno) {             //Método para registrar a copnclusão da aula e distribuir os devidos pontos.
        aluno.quantidadeDePraticas += 5;         //Incrementa +5 na quantidade de práticas para cada chamada do método.
        aluno.quantidadeDeAulas++;               //Incrementa +1 na quantidade de aula para cada chamada do método.
        if(aluno.quantidadeDePraticas == 5) {    //Estrutura condicional if/else if para fazer a lógica dos pontos de habilidade para cada quantidade de praticas feitas.
            aluno.nivelDeHabilidade = 1;           
        } else if (aluno.quantidadeDePraticas == 10) {
            aluno.nivelDeHabilidade = 2;          
        }   else if (aluno.quantidadeDePraticas == 15) {
            aluno.nivelDeHabilidade = 3;
        }
        console.log(`Aula registrada com sucesso para o(a) aluno(a) ${aluno.nome}!`); //Imprime uma mensagem avisando que uma aula foi registrada com sucess.
    }
}


let aluno1 = new Aluno("Pedro");    //Instância o objeto aluno1 e passa o nome "Pedro" como parâmetro.
let aluno2 = new Aluno("Bia");      //Instância o objeto aluno1 e passa o nome "Bia" como parâmetro.
let aluno3 = new Aluno("José");     //Instância o objeto aluno1 e passa o nome "José" como parâmetro.

let instrutor = new Instrutor();    //Instancia um objeto instrutor para poder chamar o método registraConclusaoDeAula().

console.log("\n----------------------------------------------------------------------"); //Imprime um cabelhaço simple apenas para complementar o resultado impresso no terminal.
console.log("                  Dirigir Bem - Escola de Direção                     ");
console.log("           Bem vindos ao acompanhamento de evolução de Alunos         ");
console.log("----------------------------------------------------------------------");

instrutor.registraConclusaoDeAula(aluno1); //Chama o método registraConclusaoDeAula() e passa o aluno1 como parâmetro.
aluno1.mostraProgresso();                  //Chama o método para mostrar o progresso do aluno1.

instrutor.registraConclusaoDeAula(aluno2); //Chama o método registraConclusaoDeAula() e passa o aluno2 como parâmetro.
instrutor.registraConclusaoDeAula(aluno2);
aluno2.mostraProgresso();                   //Chama o método para mostrar o progresso do aluno1.

instrutor.registraConclusaoDeAula(aluno3); //Chama o método registraConclusaoDeAula() e passa o aluno3 como parâmetro.
instrutor.registraConclusaoDeAula(aluno3);
instrutor.registraConclusaoDeAula(aluno3);
aluno3.mostraProgresso();                   //Chama o método para mostrar o progresso do aluno1.