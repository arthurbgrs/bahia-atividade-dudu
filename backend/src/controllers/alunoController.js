const Aluno = require("../models/Aluno");

function validarCampos({ nome, idade, email, telefone }) {
  if (!nome || idade === undefined || !email || !telefone) {
    return "Preencha nome, idade, email e telefone.";
  }

  if (Number.isNaN(Number(idade))) {
    return "Idade precisa ser um numero valido.";
  }

  return null;
}

async function criarAluno(req, res) {
  try {
    const erroValidacao = validarCampos(req.body);

    if (erroValidacao) {
      return res.status(400).json({ mensagem: erroValidacao });
    }

    const aluno = await Aluno.create({
      nome: req.body.nome.trim(),
      idade: Number(req.body.idade),
      email: req.body.email.trim(),
      telefone: req.body.telefone.trim()
    });

    return res.status(201).json(aluno);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Nao foi possivel cadastrar o aluno.",
      erro: error.message
    });
  }
}

async function listarAlunos(_req, res) {
  try {
    const alunos = await Aluno.findAll({
      order: [["id", "DESC"]]
    });

    return res.json(alunos);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Nao foi possivel listar os alunos.",
      erro: error.message
    });
  }
}

async function editarAluno(req, res) {
  try {
    const { id } = req.params;
    const erroValidacao = validarCampos(req.body);

    if (erroValidacao) {
      return res.status(400).json({ mensagem: erroValidacao });
    }

    const aluno = await Aluno.findByPk(id);

    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno nao encontrado." });
    }

    await aluno.update({
      nome: req.body.nome.trim(),
      idade: Number(req.body.idade),
      email: req.body.email.trim(),
      telefone: req.body.telefone.trim()
    });

    return res.json(aluno);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Nao foi possivel atualizar o aluno.",
      erro: error.message
    });
  }
}

async function excluirAluno(req, res) {
  try {
    const { id } = req.params;
    const aluno = await Aluno.findByPk(id);

    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno nao encontrado." });
    }

    await aluno.destroy();

    return res.json({ mensagem: "Aluno excluido com sucesso." });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Nao foi possivel excluir o aluno.",
      erro: error.message
    });
  }
}

module.exports = {
  criarAluno,
  listarAlunos,
  editarAluno,
  excluirAluno
};
