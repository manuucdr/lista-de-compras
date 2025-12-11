const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAll");
const lista = document.getElementById("lista");
const titulo = document.getElementById("tituloLista");

addBtn.addEventListener("click", adicionarItem);
clearAllBtn.addEventListener("click", limparTudo);

function adicionarItem() {
    const itemTexto = document.getElementById("item").value.trim();

    if (itemTexto === "") {
        alert("Digite um item!");
        return;
    }

    titulo.textContent = `Lista de compras:`;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = itemTexto;

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "btn-small";
    btnEditar.onclick = () => editarItem(span);

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "btn-small";
    btnExcluir.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(btnEditar);
    li.appendChild(btnExcluir);

    lista.appendChild(li);

    document.getElementById("item").value = "";
}

function editarItem(span) {
    const novoTexto = prompt("Editar item:", span.textContent);
    if (novoTexto && novoTexto.trim() !== "") {
        span.textContent = novoTexto.trim();
    }
}

function limparTudo() {
    lista.innerHTML = "";
    alert("Todos os itens foram excluídos.");
}
