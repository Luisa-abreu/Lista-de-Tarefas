let tarefas = []

function adicionarTarefa() {    

    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()

    const mensagem= document.getElementById("mensagem")

    if (tarefa == "") {
        let mensagemErro = "Digite uma tarefa para adicioná-la a sua lista!"
        mensagem.textContent = mensagemErro
        mensagem.style.color = "#A34743"

    } else {
        let mensagemSucesso = "Tarefa adicionada com sucesso!"
        mensagem.textContent = mensagemSucesso
        mensagem.style.color = "#28A745"
        tarefas.push(tarefa)
        renderizarTarefas()
    }

    if (tarefas.length > 0 && !document.getElementById("butaoLimpar")) {
        let butaoLimpar = document.createElement("button")
        butaoLimpar.id = "butaoLimpar"
        butaoLimpar.className = "botao_lista"
        butaoLimpar.textContent = "Limpar Tudo"
        butaoLimpar.onclick = () => limparLista()

        let butoes = document.getElementById("butoes")
        butoes.appendChild(butaoLimpar)
    }
    inputTarefa.value = ""
    
}

function renderizarTarefas()  {
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML = ""

    for (let i = 0; i < tarefas.length; i++) {
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefas[i]
        
        let butaoRemover = document.createElement("button")
        butaoRemover.className = "remover"
        butaoRemover.textContent = "Remover"
        butaoRemover.onclick = () => removerTarefa(i)

        let butaoEditar = document.createElement("button")
        butaoEditar.className = "editar"
        butaoEditar.textContent = "Editar"
        butaoEditar.onclick = () => editarTarefa(i)

        novaTarefa.appendChild(butaoRemover)
        novaTarefa.appendChild(butaoEditar)
        listaTarefas.appendChild(novaTarefa)
    }  
}

function removerTarefa(i) {
    tarefas.splice(i, 1)
    renderizarTarefas()
}

function editarTarefa(i) {
    let tarefaEditada = prompt("Edite a tarefa")
    if (tarefaEditada.trim() !== "") {
        tarefas[i] = tarefaEditada
        renderizarTarefas()
    }
}

function limparLista() {
    tarefas.length = 0
    renderizarTarefas()
    const mensagem = document.getElementById("mensagem")
    mensagem.textContent = "Lista de tarefas limpa com sucesso!"
    mensagem.style.color = "#60041A"
}