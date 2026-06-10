const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const porta = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: process.env.MYSQLHOST || "localhost",
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD || "12345",
  database: process.env.MYSQLDATABASE || "catalogoflores",
  port: process.env.MYSQLPORT || 3306,
});

db.connect((erro) => {
  if (erro) {
    console.log("Erro ao conectar ao MySQL:", erro);
  } else {
    console.log("Conectado ao MySQL!");
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/flores", (req, res) => {
  const sql = "SELECT * FROM flores ORDER BY id DESC";

  db.query(sql, (erro, resultados) => {
    if (erro) {
      return res.status(500).send(erro);
    }

    res.json(resultados);
  });
});

app.post("/flores", (req, res) => {
  const { nome, categoria, descricao, preco } = req.body;

  const sql = `
        INSERT INTO flores (nome, categoria, descricao, preco)
        VALUES (?, ?, ?, ?)
    `;

  db.query(sql, [nome, categoria, descricao, preco], (erro) => {
    if (erro) {
      return res.status(500).send(erro);
    }

    res.send("Flor cadastrada!");
  });
});

app.delete("/flores/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM flores WHERE id = ?";

  db.query(sql, [id], (erro) => {
    if (erro) {
      return res.status(500).send(erro);
    }

    res.send("Flor deletada!");
  });
});

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});
