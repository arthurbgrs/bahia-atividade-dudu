const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const dbConfig = require("./config/dbConfig");
const ensureDatabase = require("./database/ensureDatabase");
const alunoRoutes = require("./routes/alunoRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(alunoRoutes);

app.get("/", (_req, res) => {
  res.json({ mensagem: "API de alunos em funcionamento." });
});

async function iniciarServidor() {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  } catch (error) {
    if (error.code === "ECONNREFUSED") {
      console.error(
        `Nao foi possivel conectar ao MySQL em ${dbConfig.host}:${dbConfig.port}. Verifique se o servico do MySQL esta ligado.`
      );
      return;
    }

    if (error.code === "ER_ACCESS_DENIED_ERROR") {
      console.error(
        "Usuario ou senha do MySQL invalidos. Ajuste as credenciais em src/config/dbConfig.js."
      );
      return;
    }

    console.error("Erro ao conectar com o banco de dados:", error.message);
  }
}

iniciarServidor();
