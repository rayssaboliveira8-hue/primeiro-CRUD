const form = document.getElementById("formCadastro");
const inputNome = document.getElementById("nome");
const listaAlunos = document.getElementById("listaAlunos");

let alunos = [];
let indiceEdicao = null;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomeDigitado = inputNome.value.trim();

  if (nomeDigitado === "") {
    alert("Digite um nome válido.");
    return;
  }

  if (indiceEdicao === null) {
    // CREATE
    alunos.push(nomeDigitado);
  } else {
    // UPDATE
    alunos[indiceEdicao] = nomeDigitado;
    indiceEdicao = null;
  }

  inputNome.value = "";
  renderizarLista();
});

// READ
function renderizarLista() {
  listaAlunos.innerHTML = "";

  alunos.forEach(function (aluno, indice) {
    listaAlunos.innerHTML += `
      <li>
        <span>${aluno}</span>

        <div class="acoes">
          <button onclick="editarAluno(${indice})">
            Editar
          </button>

          <button onclick="excluirAluno(${indice})">
            Excluir
          </button>
        </div>
      </li>
    `;
  });
}

function editarAluno(indice) {
  inputNome.value = alunos[indice];
  indiceEdicao = indice;
}

function excluirAluno(indice) {
  alunos.splice(indice, 1);
  renderizarLista();
}