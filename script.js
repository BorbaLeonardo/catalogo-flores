async function carregarFlores() {
  const resposta = await fetch("/flores");
  const flores = await resposta.json();

  const lista = document.getElementById("listaFlores");
  lista.innerHTML = "";

  flores.forEach((flor) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
            <div class="tag">Nova</div>
            <h3>${flor.nome}</h3>
            <p><strong>Categoria:</strong> ${flor.categoria}</p>
            <p>${flor.descricao}</p>
            <p><strong>Preço:</strong> R$ ${Number(flor.preco).toFixed(2)}</p>
            <button onclick="excluirFlor(${flor.id})">
                Excluir
            </button>
        `;

    lista.appendChild(card);
  });
}

async function cadastrarFlor() {
  const nome = document.getElementById("nome").value;
  const categoria = document.getElementById("categoria").value;
  const descricao = document.getElementById("descricao").value;
  const preco = document.getElementById("preco").value;

  if (!nome || !categoria || !descricao || !preco) {
    alert("Preencha todos os campos.");
    return;
  }

  await fetch("/flores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nome,
      categoria,
      descricao,
      preco,
    }),
  });

  document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("preco").value = "";

  carregarFlores();
}

async function excluirFlor(id) {
  await fetch(`/flores/${id}`, {
    method: "DELETE",
  });

  carregarFlores();
}
carregarFlores();
