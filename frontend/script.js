const API_URL = "http://localhost:3000/alunos";

const form = document.getElementById("aluno-form");
const idInput = document.getElementById("aluno-id");
const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const emailInput = document.getElementById("email");
const telefoneInput = document.getElementById("telefone");
const salvarBtn = document.getElementById("salvar-btn");
const cancelarBtn = document.getElementById("cancelar-btn");
const recarregarBtn = document.getElementById("recarregar-btn");
const listaAlunos = document.getElementById("lista-alunos");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, isError = false) {
  mensagem.textContent = texto;
  mensagem.style.color = isError ? "#a12d2f" : "#8e3f20";
}

function limparFormulario() {
  form.reset();
  idInput.value = "";
  salvarBtn.textContent = "Cadastrar aluno";
  cancelarBtn.classList.add("hidden");
}

function obterDadosFormulario() {
  return {
    nome: nomeInput.value.trim(),
    idade: Number(idadeInput.value),
    email: emailInput.value.trim(),
    telefone: telefoneInput.value.trim()
  };
}

function prepararEdicao(aluno) {
  idInput.value = aluno.id;
  nomeInput.value = aluno.nome;
  idadeInput.value = aluno.idade;
  emailInput.value = aluno.email;
  telefoneInput.value = aluno.telefone;
  salvarBtn.textContent = "Salvar alteracoes";
  cancelarBtn.classList.remove("hidden");
  mostrarMensagem(`Editando o aluno ${aluno.nome}.`);
  nomeInput.focus();
}

async function carregarAlunos() {
  try {
    listaAlunos.innerHTML = '<p class="vazio">Carregando alunos...</p>';

    const response = await fetch(API_URL);
    const alunos = await response.json();

    if (!response.ok) {
      throw new Error(alunos.mensagem || "Erro ao carregar alunos.");
    }

    if (!Array.isArray(alunos) || alunos.length === 0) {
      listaAlunos.innerHTML = '<p class="vazio">Nenhum aluno cadastrado ainda.</p>';
      return;
    }

    listaAlunos.innerHTML = alunos
      .map(
        (aluno) => `
          <article class="card-aluno">
            <h3>${aluno.nome}</h3>
            <p><strong>Idade:</strong> ${aluno.idade}</p>
            <p><strong>Email:</strong> ${aluno.email}</p>
            <p><strong>Telefone:</strong> ${aluno.telefone}</p>
            <div class="acoes-card">
              <button type="button" class="editar-btn" data-id="${aluno.id}">Editar</button>
              <button type="button" class="excluir-btn" data-id="${aluno.id}">Excluir</button>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelectorAll(".editar-btn").forEach((botao) => {
      botao.addEventListener("click", () => {
        const aluno = alunos.find((item) => item.id === Number(botao.dataset.id));
        prepararEdicao(aluno);
      });
    });

    document.querySelectorAll(".excluir-btn").forEach((botao) => {
      botao.addEventListener("click", async () => {
        const confirmou = window.confirm("Deseja realmente excluir este aluno?");

        if (!confirmou) {
          return;
        }

        await excluirAluno(botao.dataset.id);
      });
    });
  } catch (error) {
    listaAlunos.innerHTML = `<p class="vazio">${error.message}</p>`;
    mostrarMensagem(error.message, true);
  }
}

async function criarAluno(dados) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  });

  const resultado = await response.json();

  if (!response.ok) {
    throw new Error(resultado.mensagem || "Erro ao cadastrar aluno.");
  }

  mostrarMensagem("Aluno cadastrado com sucesso.");
}

async function atualizarAluno(id, dados) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  });

  const resultado = await response.json();

  if (!response.ok) {
    throw new Error(resultado.mensagem || "Erro ao atualizar aluno.");
  }

  mostrarMensagem("Aluno atualizado com sucesso.");
}

async function excluirAluno(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  const resultado = await response.json();

  if (!response.ok) {
    throw new Error(resultado.mensagem || "Erro ao excluir aluno.");
  }

  mostrarMensagem("Aluno excluido com sucesso.");

  if (idInput.value === String(id)) {
    limparFormulario();
  }

  await carregarAlunos();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const dados = obterDadosFormulario();

    if (idInput.value) {
      await atualizarAluno(idInput.value, dados);
    } else {
      await criarAluno(dados);
    }

    limparFormulario();
    await carregarAlunos();
  } catch (error) {
    mostrarMensagem(error.message, true);
  }
});

cancelarBtn.addEventListener("click", () => {
  limparFormulario();
  mostrarMensagem("Edicao cancelada.");
});

recarregarBtn.addEventListener("click", carregarAlunos);

carregarAlunos();
