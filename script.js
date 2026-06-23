//Cria um vetor (lista) vazia para armazenar os alunos cadastrados
let alunos = JSON.parse(localStorage.getItem("")) || [];
//GUarda o índice do aluno que está sendo editando
//-1 singnifica que nenhum aluno está sendo editando
let indiceEdicao = -1;

atualizarTabela();

//função responsavel por adicionar ou atualizar um aluno
function salvarAluno() {
    //Pega o valor digitado no campo Nome
    let nome = document.getElementById("nome").value;
    //Pega o valor digitado no campo Idade
    let idadeTexto = document.getElementById("idade").value;
    //Pega o valor digitado no campo Serie
    let serie = document.getElementById("serie").value;
    //Pega o valor digitado no campo E-mail
    let email = document.getElementById("email").value;

    //Verifica se algum campo está vazio
    if(nome === "" || idadeTexto === "" || serie === "" || email === ""){
        //Exibe uma mensagem de alerta
        alert("Preencha todos os campos!!!!!!");
        //Encerra a função
        return;
    }

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert("Por favor, insira um e-mail válido!!!");
        return;
    }

    let idade = parseInt(idadeTexto);

    // if (isNaN(idadeTexto) || idadeTexto <= 0); {
        // alert("Idade inválida!!");
        // return;
    // }

if (indiceEdicao === -1) {
    let nomeExiste = alunos.some(aluno => aluno.nome.toLowerCase() === nome.toLowerCase());
    let emailExiste = alunos.some(aluno => aluno.email.toLowerCase() === email.toLowerCase());

    if (nomeExiste && emailExiste) {
        alert("Erro: Este nome e este e-mail já estão cadastrado!!!");
        return;
    }

    if (nomeExiste) {
        alert("Este nome já está cadastrado!!!");
        return;
    }

    if (emailExiste) {
        alert("Este e-mail já está cadastrado!!!");
        return;
    }
}    

    //Cria um objeto aluno com os dados informados 
    let aluno = {nome, idade, serie, email};

    //Verifica se está adiconando um novo aluno
    if(indiceEdicao === -1) {
        //Adiciona o aluno ao final da lista
        alunos.push(aluno);
    } else {
        //Atualiza os dados do aluno que está sendo editado
        alunos[indiceEdicao] = aluno;
        //Reinicia o índice de edição
        indiceEdicao = -1;
    }

    salvarNoLocalStorage();
    
    //Limpa os campos do formulário
    limparCampos();
    //Atualiza a tabela exibida na tela
    atualizarTabela();
}

//Função responsável por atualizar a tabela de alunos
function atualizarTabela() {
    //Obtém o elemento tbody da tabela
    let tabela = document.getElementById("tabelaAlunos");
    //Limpa todo o conteúdo atual da tabela 
    tabela.innerHTML = "";

    //Percorre todos os alunos cadastros
    alunos.forEach((aluno, index) => {
        //Adiciona uma nova linha á tabela
        tabela.innerHTML += `
        <tr>
            <td>${aluno.nome}</td>
            
            <td>${aluno.idade}</td>
           
            <td>${aluno.serie}</td>
            
            <td>${aluno.email}</td>
            <td>
              
                <button class="edit" onclick="editarAluno(${index})">Editar</button>
                
                <button class="delete" onclick="deletarAluno(${index})">Excluir</button>
            </td>   
        </tr>
        `;
    });
}

//Função chamada ao clicar no botão editar
function editarAluno(index) {
    //Preenche o campo Nome com os dados do aluno
    document.getElementById("nome").value = alunos[index].nome;
    //Preenche o campo Idade
    document.getElementById("idade").value = alunos[index].idade;
    //Preenche o campo Série
    document.getElementById("serie").value = alunos[index].serie;
    //Preenche o campo E-mail
    document.getElementById("email").value = alunos[index].email;

    //Salva qual aluno está sendo editado
    indiceEdicao = index;  
}

//Função responsável por excluir um aluno
function deletarAluno(index) {
    //Remove 1 elemento da lista na posição informada
    let confirmou = confirm(`Tem Certeza que deseja excluir o aluno(a) ${alunos[index].nome}?`);
    
    if (confirmou) {
        alunos.splice(index, 1);
        salvarNoLocalStorage();
        //Atualiza a tabela após a exclusão
        atualizarTabela();
    }
}

//Funçaõ para limpar os campos do formulario
function limparCampos() {
    //Limpa o campo Nome
    document.getElementById("nome").value = "";
    //Limpa o campo Idade
    document.getElementById("idade").value = "";
    //Limpa o campo Série
    document.getElementById("serie").value = "";
    //Limpa o campo E-mail
    document.getElementById("email").value = "";
}

function salvarNoLocalStorage() {
    localStorage.setItem("alunos_cadastrados", JSON.stringify(alunos));
}

window.onload = function() {
    const campos = ["nome", "idade", "serie", "email"];

    campos.forEach((idAtual, index) => {
        let input = document.getElementById(idAtual);

        if (input) {
            input.addEventListener("keydown", function(evento) {
                if (evento.key === "Enter") {
                    event.preventDefault();

                    if (index < campos.length - 1) {
                        let proximoInput = document.getElementById(campos[index + 1]);
                        proximoInput.focus();
                    } else {
                        salvarAluno();
                    }
                }
            });
        }
    });
};