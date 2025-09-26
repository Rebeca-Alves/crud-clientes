var clienteEditando = null;

document.getElementById("formCliente").addEventListener("submit", function (event) {
    event.preventDefault();
    const cliente = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value
    };

    if (clienteEditando) {
        editarCliente(clienteEditando.id, cliente);
    } else {
        cadastrarCliente(cliente);
    }

    document.getElementById("formCliente").reset();
    clienteEditando = null;
    document.getElementById("btnSalvar").textContent = "Registrar";

});

function cadastrarCliente(cliente) {
    fetch("http://localhost:8080/api/clientes", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(cliente)
    }).then(response => response.json())
        .then(data => {
            alert("Cliente registrado!");
            listarClientes();
            console.log(data);
        }).catch(error => {
            console.error(error);
            alert("Erro");
        });
}

function editarCliente(id, cliente){
    fetch(`http://localhost:8080/api/clientes/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(cliente)
    }).then(res => res.json()).then
    (data => { alert("editado!");
        listarClientes();
            console.log(data);
    }).catch(error => console.error(error));
}

function listarClientes(){
    fetch("http://localhost:8080/api/clientes")
    .then(response => response.json())
    .then(clientes => {
        var ul = document.getElementById("listaClientes");
        ul.innerHTML = "";
        clientes.forEach(c => {
            var li = document.createElement("li");
            li.textContent = `${c.nome} - ${c.idade} anos`;

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.onclick = () => {
                document.getElementById("nome").value = c.nome;
                document.getElementById("idade").value = c.idade;
                clienteEditando = c;
                document.getElementById("btnSalvar").textContent = "Editar";
            }

            const btnDeletar = document.createElement("button");
            btnDeletar.textContent = "Deletar";
            btnDeletar.onclick = () => deletarCliente(c.id);

            li.appendChild(btnEditar);
            li.appendChild(btnDeletar);
            ul.appendChild(li);
        });
    }).catch(error => alert(error));
}

function deletarCliente(id){
    fetch(`http://localhost:8080/api/clientes/${id}`, {
        method: "DELETE"
    }).then(() => {
        alert("deletado!");
        listarClientes();
    }).catch(err => console.error(err));
}

listarClientes();