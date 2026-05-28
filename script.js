let contador = 1;

function adicionartarefa(){
    const inputElement = document.getElementById('nova_tarefa');
    const mensagemElement = document.getElementById('mensagem');
    const listadeTarefas = document.getElementById('lista_tarefas');
    const botaoLimpar = document.getElementById('botaolimpar'); 

    let tarefa = inputElement.value;
    let mensagem, cor

    if(tarefaValida(tarefa)) { 
        let novaTarefa = document.createElement('li');
        novaTarefa.textContent = contador+"° "+tarefa;
        listadeTarefas.appendChild(novaTarefa);

        contador++;

        mensagem = "Adicionado com Sucesso!";
        cor = 'green';

        botaoLimpar.style.display = 'inline-block';
    } else {
        mensagem = "Tarefa inválida, redigite!";
        cor = 'red';
    }

    mensagemElement.textContent = mensagem;
    mensagemElement.style.color = cor;

    inputElement.value = '';
    inputElement.focus();
}

function tarefaValida(tarefa){
    return tarefa.trim().length >= 5;
}

function limparLista() {
    const listadeTarefas = document.getElementById('lista_tarefas');
    const mensagemElement = document.getElementById('mensagem');
    const inputElement = document.getElementById('nova_tarefa');
    const botaoLimpar = document.getElementById('botaolimpar'); 

    listadeTarefas.innerHTML = '';
    contador = 1;
    mensagemElement.textContent = '';
    
    botaoLimpar.style.display = 'none';

    inputElement.value = '';
    inputElement.focus();
}