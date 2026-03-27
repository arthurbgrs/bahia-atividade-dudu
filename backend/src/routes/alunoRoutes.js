const express = require("express");
const {
  criarAluno,
  listarAlunos,
  editarAluno,
  excluirAluno
} = require("../controllers/alunoController");

const router = express.Router();

router.post("/alunos", criarAluno);
router.get("/alunos", listarAlunos);
router.put("/alunos/:id", editarAluno);
router.delete("/alunos/:id", excluirAluno);

module.exports = router;
